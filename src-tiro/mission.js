// Modo MISIÓN: shooter de arcade sobre rieles (estilo Time Crisis / Razing Storm)
// La cámara te lleva de cobertura en cobertura; los enemigos te apuntan (aro rojo) y tenés que bajarlos o cubrirte.
import * as THREE from 'three';
import { Sky } from 'three/examples/jsm/objects/Sky.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { cnv, tex, normalFrom, speckle, rnd } from './world.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const damp = (a, b, k, dt) => a + (b - a)*(1 - Math.exp(-k*dt));
const pick = a => a[Math.random()*a.length|0];
const $ = id => document.getElementById(id);

export function buildMission(ctx){
  const {renderer, L, Q, audio, fx, api} = ctx;
  const scene = new THREE.Scene();
  const M = {scene, hittables: [], breakables: [], flags: [], timeScale: 1, coverIn: false, active: false, mode: 'mision',
    cam: {pos: V(0, 1.65, 16), yaw: 0, pitch: 0, coverK: 0, shake: 0, bob: 0, gunDown: 0}};
  const H = (m, kind) => { m.userData.kind = kind; M.hittables.push(m); return m; };
  const unhit = m => { const i = M.hittables.indexOf(m); if (i >= 0) M.hittables.splice(i, 1); };

  /* ================= ambiente: atardecer industrial ================= */
  const sky = new Sky(); sky.scale.setScalar(4500); scene.add(sky);
  const su = sky.material.uniforms; su.turbidity.value = 7; su.rayleigh.value = 2.2; su.mieCoefficient.value = .006; su.mieDirectionalG.value = .86;
  const sunDir = new THREE.Vector3().setFromSphericalCoords(1, THREE.MathUtils.degToRad(90 - 11), THREE.MathUtils.degToRad(40));
  su.sunPosition.value.copy(sunDir);
  const pm = new THREE.PMREMGenerator(renderer);
  if (L.hdr) scene.environment = pm.fromEquirectangular(L.hdr).texture;
  scene.fog = new THREE.FogExp2(0xb59a84, .0075);
  scene.add(new THREE.HemisphereLight(0xffd9b8, 0x3b3128, .35));
  const sun = new THREE.DirectionalLight(0xffc28a, 3.4); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, {left: -40, right: 40, top: 40, bottom: -40, near: 1, far: 300}); sun.shadow.bias = -.0005; sun.shadow.normalBias = .03;
  scene.add(sun, sun.target); M.sun = sun;
  const explLight = new THREE.PointLight(0xff8a3a, 0, 40, 2); scene.add(explLight);

  /* ================= texturas ================= */
  function asphalt(light){ const S = 512, c = cnv(S, S), g = c.getContext('2d'), h = cnv(S, S), hg = h.getContext('2d');
    g.fillStyle = light ? '#77736c' : '#3d3c3a'; g.fillRect(0, 0, S, S); hg.fillStyle = '#808080'; hg.fillRect(0, 0, S, S);
    speckle(g, S, S, 14000, light ? ['#6a665f','#858179','#5f5b55'] : ['#2f2e2c','#4a4845','#555350','#34332f'], .4, 1.6, .3, .8);
    speckle(hg, S, S, 9000, ['#9a9a9a','#666'], .4, 1.4, .4, .9);
    for (let i=0;i<7;i++){ g.globalAlpha = .25; g.fillStyle = '#1c1b1a'; g.beginPath(); g.ellipse(rnd(0,S), rnd(0,S), rnd(20,60), rnd(10,30), rnd(0,3), 0, 6.3); g.fill(); }
    g.globalAlpha = .6; g.strokeStyle = '#1e1d1c'; hg.strokeStyle = '#2a2a2a'; for (let i=0;i<10;i++){ let x = rnd(0,S), y = rnd(0,S); g.lineWidth = hg.lineWidth = rnd(.8, 2); g.beginPath(); hg.beginPath(); g.moveTo(x, y); hg.moveTo(x, y); for (let k=0;k<8;k++){ x += rnd(-30,30); y += rnd(-30,30); g.lineTo(x, y); hg.lineTo(x, y); } g.stroke(); hg.stroke(); }
    g.globalAlpha = 1; return {map: tex(c, [1, 1]), normal: tex(normalFrom(h, 2), [1, 1], false)}; }
  function corrugated(col, rust){ const c = cnv(256, 256), g = c.getContext('2d'), h = cnv(64, 256), hg = h.getContext('2d');
    g.fillStyle = col; g.fillRect(0, 0, 256, 256);
    for (let x=0;x<256;x++){ const v = Math.sin(x/256*Math.PI*16); g.fillStyle = `rgba(${v > 0 ? '255,255,255' : '0,0,0'},${Math.abs(v)*.07})`; g.fillRect(x, 0, 1, 256); }
    if (rust) for (let i=0;i<40;i++){ const x = rnd(0,256), y = rnd(0,256), l = rnd(20,90); const gr = g.createLinearGradient(x, y, x, y + l); gr.addColorStop(0, 'rgba(120,60,25,.55)'); gr.addColorStop(1, 'rgba(120,60,25,0)'); g.fillStyle = gr; g.fillRect(x, y, rnd(2,7), l); }
    speckle(g, 256, 256, 600, ['rgba(0,0,0,.4)','rgba(255,255,255,.3)'], .5, 1.5);
    for (let x=0;x<64;x++){ const v = 128 + 120*Math.sin(x/64*Math.PI*4); hg.fillStyle = `rgb(${v},${v},${v})`; hg.fillRect(x, 0, 1, 256); }
    return {map: tex(c, [1, 1]), normal: tex(normalFrom(h, 3), [4, 1], false)}; }
  const asph = asphalt(false), conc = asphalt(true);
  asph.map.repeat.set(90, 90); asph.normal.repeat.set(90, 90); conc.map.repeat.set(10, 12); conc.normal.repeat.set(10, 12);
  const matAsph = new THREE.MeshStandardMaterial({map: asph.map, normalMap: asph.normal, roughness: .92});
  const matConc = new THREE.MeshStandardMaterial({map: conc.map, normalMap: conc.normal, roughness: .9});
  const matJersey = new THREE.MeshStandardMaterial({map: (() => { const t = asphalt(true).map; t.repeat.set(2, 1); return t; })(), color: 0xd6d1c4, roughness: .95});
  const steel = new THREE.MeshStandardMaterial({color: 0x5b6168, roughness: .5, metalness: .7});
  const steelDark = new THREE.MeshStandardMaterial({color: 0x2c3035, roughness: .55, metalness: .6});
  const yellowPaint = new THREE.MeshStandardMaterial({color: 0xe0b21a, roughness: .6});

  /* ================= escenario ================= */
  { const g = new THREE.Mesh(new THREE.PlaneGeometry(900, 900), matAsph); g.rotation.x = -Math.PI/2; g.receiveShadow = true; scene.add(g); H(g, 'dirt'); }
  // línea amarilla del camino y marca de helipuerto
  { const lm = new THREE.MeshStandardMaterial({color: 0xd9b23a, roughness: .8});
    for (let z=-92; z>-200; z-=6){ const l = new THREE.Mesh(new THREE.PlaneGeometry(.15, 3), lm); l.rotation.x = -Math.PI/2; l.position.set(0, .012, z); scene.add(l); }
    const c = cnv(512, 512), g = c.getContext('2d'); g.strokeStyle = '#e8e4d8'; g.lineWidth = 22; g.beginPath(); g.arc(256, 256, 230, 0, 6.3); g.stroke(); g.fillStyle = '#e8e4d8'; g.font = '900 300px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('H', 256, 270);
    const hp = new THREE.Mesh(new THREE.PlaneGeometry(22, 22), new THREE.MeshStandardMaterial({map: tex(c), transparent: true, roughness: .8})); hp.rotation.x = -Math.PI/2; hp.position.set(0, .013, -238); scene.add(hp); }

  const contCols = [0x8f2b22, 0x24507a, 0x2f6b3a, 0xb8621f, 0x6d6d6d, 0x7a2f5a];
  const contTex = contCols.map(c => corrugated('#' + new THREE.Color(c).getHexString(), true));
  function container(x, z, ry, ci, y){ const t = contTex[ci % contTex.length];
    const m = new THREE.Mesh(new THREE.BoxGeometry(2.44, 2.59, 6.06), new THREE.MeshStandardMaterial({map: t.map, normalMap: t.normal, roughness: .6, metalness: .35}));
    m.position.set(x, (y || 0) + 1.295, z); m.rotation.y = ry || 0; m.castShadow = m.receiveShadow = true; scene.add(m); H(m, 'metal');
    for (const s of [-1, 1]) { const r = new THREE.Mesh(new THREE.BoxGeometry(2.5, .12, .12), steelDark); r.position.set(0, s*1.24, 3.0); m.add(r); const r2 = r.clone(); r2.position.z = -3.0; m.add(r2); }
    return m; }
  const crateTex = (() => { const c = cnv(256, 256), g = c.getContext('2d'); if (L.wood.map && L.wood.map.image) g.drawImage(L.wood.map.image, 0, 0, 256, 256); else { g.fillStyle = '#a07848'; g.fillRect(0, 0, 256, 256); }
    g.fillStyle = 'rgba(70,45,20,.35)'; g.fillRect(0, 0, 256, 256); g.strokeStyle = 'rgba(40,25,10,.9)'; g.lineWidth = 6; for (let i=1;i<5;i++){ g.beginPath(); g.moveTo(0, i*51); g.lineTo(256, i*51); g.stroke(); }
    g.fillStyle = '#7a5530'; g.fillRect(0, 0, 256, 22); g.fillRect(0, 234, 256, 22); g.fillRect(0, 0, 22, 256); g.fillRect(234, 0, 22, 256);
    g.save(); g.translate(128, 128); g.rotate(Math.atan2(212, 212)); g.fillRect(-150, -11, 300, 22); g.restore();
    g.fillStyle = 'rgba(20,20,20,.75)'; g.font = '900 30px Arial'; g.textAlign = 'center'; g.fillText('FRÁGIL', 128, 70); return tex(c); })();
  const crateMat = new THREE.MeshStandardMaterial({map: crateTex, roughness: .85});
  function crate(x, y, z, s, ry){ const m = new THREE.Mesh(new THREE.BoxGeometry(s, s, s), crateMat); m.position.set(x, y + s/2, z); m.rotation.y = ry || 0; m.castShadow = m.receiveShadow = true; scene.add(m); H(m, 'wood'); return m; }
  function jersey(x, z, ry, len){ const s = new THREE.Shape([new THREE.Vector2(-.3, 0), new THREE.Vector2(.3, 0), new THREE.Vector2(.2, .2), new THREE.Vector2(.1, .81), new THREE.Vector2(-.1, .81), new THREE.Vector2(-.2, .2)]);
    const gm = new THREE.ExtrudeGeometry(s, {depth: len || 3, bevelEnabled: true, bevelSize: .02, bevelThickness: .02, bevelSegments: 1}); gm.translate(0, 0, -(len || 3)/2); gm.rotateY(Math.PI/2);
    const m = new THREE.Mesh(gm, matJersey); m.position.set(x, 0, z); m.rotation.y = ry || 0; m.castShadow = m.receiveShadow = true; scene.add(m); H(m, 'concrete');
    const st = new THREE.Mesh(new THREE.PlaneGeometry((len || 3)*.9, .12), new THREE.MeshStandardMaterial({color: 0xd03a2a, roughness: .7})); st.position.set(0, .6, .156); st.rotation.x = -.16; m.add(st); return m; }
  function pallet(x, z, ry){ const g = new THREE.Group(); for (let i=0;i<5;i++){ const b = new THREE.Mesh(new THREE.BoxGeometry(1.2, .022, .1), crateMat); b.position.set(0, .13, -.5 + i*.25); g.add(b); } for (const xx of [-.55, 0, .55]) { const b = new THREE.Mesh(new THREE.BoxGeometry(.1, .1, 1.2), crateMat); b.position.set(xx, .06, 0); g.add(b); } g.position.set(x, 0, z); g.rotation.y = ry || 0; g.traverse(o => o.castShadow = true); scene.add(g); return g; }

  // barriles explosivos
  const barrelTex = (() => { const c = cnv(256, 128), g = c.getContext('2d'); g.fillStyle = '#a3241b'; g.fillRect(0, 0, 256, 128); for (const y of [30, 98]) { g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, y - 3, 256, 6); }
    g.save(); g.translate(64, 64); g.rotate(Math.PI/4); g.fillStyle = '#f0c419'; g.fillRect(-22, -22, 44, 44); g.restore(); g.fillStyle = '#111'; g.font = '900 26px Arial'; g.textAlign = 'center'; g.fillText('🔥', 64, 74); g.font = '900 16px Arial'; g.fillStyle = '#f2e6d0'; g.fillText('INFLAMABLE', 180, 70);
    speckle(g, 256, 128, 300, ['rgba(60,20,10,.6)','rgba(0,0,0,.5)'], .5, 2); return tex(c); })();
  const barrelMat = new THREE.MeshStandardMaterial({map: barrelTex, roughness: .5, metalness: .4});
  const barrelG = new THREE.CylinderGeometry(.29, .29, .88, 20);
  function barrel(x, z){ const m = new THREE.Mesh(barrelG, barrelMat); m.position.set(x, .44, z); m.castShadow = true; scene.add(m);
    const B = {m, hp: 2, dead: false, burn: 0};
    m.userData.onHit = (h, b, dmg) => { if (B.dead) return false; B.hp -= dmg; fx.sparkBurst(h.point, 8, 2); if (B.hp <= 0) { B.dead = true; setTimeout(() => boom(B), 60); } else { B.burn = 1.2; } return true; };
    H(m, 'barrel'); M.barrels.push(B); return B; }
  M.barrels = [];
  function boom(B){ if (!B.m.visible) return; B.m.visible = false; unhit(B.m); explode(B.m.position.clone().setY(.6), 4.5, true); }

  // cerco perimetral
  { const c = cnv(128, 128), g = c.getContext('2d'); g.strokeStyle = '#9aa0a6'; g.lineWidth = 3; for (let i=-128;i<256;i+=16){ g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 128, 128); g.stroke(); g.beginPath(); g.moveTo(i + 128, 0); g.lineTo(i, 128); g.stroke(); }
    const t = tex(c, [1, 1]); const fm = new THREE.MeshStandardMaterial({map: t, alphaTest: .5, transparent: false, side: THREE.DoubleSide, metalness: .6, roughness: .5});
    function fence(x1, z1, x2, z2){ const len = Math.hypot(x2 - x1, z2 - z1), tt = t.clone(); tt.repeat.set(len/1.2, 2); tt.needsUpdate = true; const m = new THREE.Mesh(new THREE.PlaneGeometry(len, 2.4), fm.clone()); m.material.map = tt; m.position.set((x1 + x2)/2, 1.2, (z1 + z2)/2); m.rotation.y = -Math.atan2(z2 - z1, x2 - x1); scene.add(m);
      for (let k=0;k<=len;k+=3){ const p = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, 2.6, 6), steel); p.position.set(x1 + (x2 - x1)*k/len, 1.3, z1 + (z2 - z1)*k/len); p.castShadow = true; scene.add(p); } }
    fence(-26, 10, -3.5, 10); fence(3.5, 10, 26, 10); fence(-26, 10, -26, -44); fence(26, 10, 26, -44); }

  // ---------- patio ----------
  M.coverJersey1 = jersey(0, -.25, 0, 3.2);
  container(-9, -19, 0, 0); container(-9, -19, 0, 1, 2.59); container(7.5, -21, Math.PI/2, 2); container(13.5, -31, 0, 3); container(-15, -33, Math.PI/2, 4); container(-19, -8, 0.1, 5);
  crate(-3.2, 0, -14, 1.1, .2); crate(-4.4, 0, -14.2, 1.1, .5); crate(3.4, 0, -15, 1.1, -.1); crate(4.6, 0, -15.3, 1.1, .3); crate(10, 0, -8, 1.2, .4);
  pallet(-6, -6, .3); pallet(5, -4, -.2);
  barrel(-5.6, -16.5); barrel(-5, -17.2); barrel(-6.1, -17.4); barrel(9.2, -26); barrel(9.8, -25.4);
  // cobertura 2: pila de cajas frente al galpón
  crate(3, 0, -27.3, 1.15, 0); crate(4.2, 0, -27.4, 1.15, .1); crate(1.8, 0, -27.2, 1.15, -.1);
  container(-10, -38, 0, 1); barrel(-6.5, -40); barrel(-6, -40.6); jersey(9, -40, .3, 3);

  // ---------- galpón ----------
  const wallT = corrugated('#7e8b92', true), wallM = new THREE.MeshStandardMaterial({map: wallT.map, normalMap: wallT.normal, roughness: .55, metalness: .5, side: THREE.DoubleSide});
  wallT.map.repeat.set(8, 2); wallT.normal.repeat.set(32, 2);
  function wall(x, y, z, w, h, d){ const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wallM); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; scene.add(m); H(m, 'metal'); return m; }
  wall(-10, 4.5, -45, 12, 9, .3); wall(10, 4.5, -45, 12, 9, .3); wall(0, 7.5, -45, 8, 3, .3);
  wall(-16, 4.5, -65, .3, 9, 40); wall(16, 4.5, -65, .3, 9, 40);
  wall(-6.5, 4.5, -85, 19, 9, .3); wall(11, 4.5, -85, 10, 9, .3); wall(3, 6.5, -85, 6, 5, .3);
  { const r = new THREE.Mesh(new THREE.BoxGeometry(32.6, .35, 40.6), wallM); r.position.set(0, 9.15, -65); r.castShadow = true; scene.add(r); }
  { const f = new THREE.Mesh(new THREE.PlaneGeometry(32, 40), matConc); f.rotation.x = -Math.PI/2; f.position.set(0, .015, -65); f.receiveShadow = true; scene.add(f); H(f, 'concrete'); }
  { const c = cnv(512, 128), g = c.getContext('2d'); g.fillStyle = '#e8e2d2'; g.fillRect(0, 0, 512, 128); g.fillStyle = '#b3261e'; g.fillRect(0, 0, 512, 18); g.fillRect(0, 110, 512, 18); g.fillStyle = '#1d1d1d'; g.font = '900 64px Arial'; g.textAlign = 'center'; g.fillText('DEPÓSITO 7', 256, 86);
    const s = new THREE.Mesh(new THREE.PlaneGeometry(6, 1.5), new THREE.MeshStandardMaterial({map: tex(c), roughness: .7})); s.position.set(0, 7.6, -44.8); scene.add(s); }
  // persiana levantada
  { const p = new THREE.Mesh(new THREE.BoxGeometry(8.2, .6, .5), steelDark); p.position.set(0, 6.2, -44.9); scene.add(p); }
  // columnas, luces de techo y pasarela
  for (const x of [-7, 7]) for (const z of [-55, -65, -75]) { const c = new THREE.Mesh(new THREE.BoxGeometry(.3, 9, .3), yellowPaint); c.position.set(x, 4.5, z); c.castShadow = true; scene.add(c); H(c, 'metal'); }
  { const lm = new THREE.MeshStandardMaterial({color: 0x222222, emissive: 0xfff0d0, emissiveIntensity: 3});
    for (const x of [-8, 0, 8]) for (const z of [-52, -64, -76]) { const l = new THREE.Mesh(new THREE.BoxGeometry(1.6, .08, .3), lm); l.position.set(x, 8.7, z); scene.add(l); } }
  { const inner = new THREE.PointLight(0xffe2b8, 40, 40, 1.6); inner.position.set(0, 7.5, -64); scene.add(inner); }
  { const cw = new THREE.Mesh(new THREE.BoxGeometry(5, .15, 34), new THREE.MeshStandardMaterial({color: 0x4a4f55, roughness: .6, metalness: .6})); cw.position.set(-13.4, 4, -66); cw.castShadow = cw.receiveShadow = true; scene.add(cw); H(cw, 'metal');
    for (let z=-49; z>=-83; z-=2) { const p = new THREE.Mesh(new THREE.BoxGeometry(.05, 1.05, .05), yellowPaint); p.position.set(-10.95, 4.6, z); scene.add(p); }
    for (const y of [4.6, 5.1]) { const r = new THREE.Mesh(new THREE.BoxGeometry(.06, .06, 34), yellowPaint); r.position.set(-10.95, y, -66); scene.add(r); }
    for (const z of [-50, -60, -70, -80]) { const l = new THREE.Mesh(new THREE.BoxGeometry(.2, 4, .2), steel); l.position.set(-11.2, 2, z); l.castShadow = true; scene.add(l); }
    const st = new THREE.Mesh(new THREE.BoxGeometry(1.4, .2, 8), steel); st.position.set(-9.8, 2, -45.5 - 4); st.rotation.x = Math.atan2(4, 8); st.position.set(-9.8, 2, -49 + 4); }
  // cobertura 3 (adentro) y pilas de cajas
  crate(-.7, 0, -56.4, 1.15, 0); crate(.5, 0, -56.3, 1.15, .1); crate(1.7, 0, -56.4, 1.15, -.05);
  crate(6, 0, -66, 1.3, .2); crate(6, 1.3, -66, 1.2, .1); crate(7.3, 0, -66.3, 1.3, -.2);
  crate(-5, 0, -71, 1.3, 0); crate(-6.3, 0, -71.2, 1.3, .2); crate(-5.6, 1.3, -71.1, 1.2, .3);
  crate(9, 0, -78, 1.3, .1); crate(-3, 0, -80, 1.1, 0); barrel(-2.2, -64); barrel(-1.7, -64.6); barrel(3.5, -75); barrel(4.1, -75.5);
  // montacargas
  { const fk = new THREE.Group(), y = new THREE.MeshStandardMaterial({color: 0xd9a21b, roughness: .5});
    const b = new THREE.Mesh(new RoundedBoxGeometry(1.2, 1.1, 2, 3, .1), y); b.position.y = .85; fk.add(b);
    const cab = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.2, .08), steelDark); cab.position.set(0, 2, .3); fk.add(cab);
    for (const sx of [-.5, .5]) { const p = new THREE.Mesh(new THREE.BoxGeometry(.06, 2.4, .06), steelDark); p.position.set(sx, 1.5, -.3); fk.add(p); const m = new THREE.Mesh(new THREE.BoxGeometry(.1, 2.6, .1), steelDark); m.position.set(sx*.8, 1.3, -1.05); fk.add(m); const f = new THREE.Mesh(new THREE.BoxGeometry(.12, .05, 1.1), steel); f.position.set(sx*.4, .15, -1.6); fk.add(f); }
    for (const [sx, sz] of [[-.6, .6], [.6, .6], [-.6, -.7], [.6, -.7]]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(.28, .28, .22, 16), new THREE.MeshStandardMaterial({color: 0x111111, roughness: .9})); w.rotation.z = Math.PI/2; w.position.set(sx, .28, sz); fk.add(w); }
    fk.position.set(-7.5, 0, -60); fk.rotation.y = .6; fk.traverse(o => { if (o.isMesh) { o.castShadow = true; H(o, 'metal'); } }); scene.add(fk); }

  // ---------- camino y helipuerto ----------
  for (let z=-95; z>-200; z-=13) { container(-12 - rnd(0, 3), z, rnd(-.1, .1), (z|0) & 7, 0); if (Math.random() < .5) container(-12 - rnd(0, 3), z, rnd(-.1, .1), 3, 2.59); container(12 + rnd(0, 3), z - 6, rnd(-.1, .1), 5 + ((z|0) & 3), 0); }
  for (let z=-100; z>-200; z-=25) for (const sx of [-1, 1]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(.08, .12, 8, 8), steel); p.position.set(sx*7, 4, z); p.castShadow = true; scene.add(p); const a = new THREE.Mesh(new THREE.BoxGeometry(1.6, .08, .25), steel); a.position.set(sx*6.3, 8, z); scene.add(a); }
  M.coverBoss = jersey(0, -206.3, 0, 3.2); jersey(-3.3, -206, .25, 3); jersey(3.3, -206, -.25, 3);
  barrel(-9, -228); barrel(-8.4, -228.5); barrel(10, -232); container(-24, -245, .3, 0); container(24, -240, -.4, 2); container(-20, -262, 1.2, 4);
  // ciudad de fondo
  { const bm = new THREE.MeshStandardMaterial({color: 0x4a4744, roughness: 1});
    for (let i=0;i<40;i++){ const w = rnd(15, 40), h = rnd(20, 70), d = rnd(15, 40), a = rnd(0, Math.PI*2), r = rnd(320, 520); const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), bm); b.position.set(Math.sin(a)*r, h/2, Math.cos(a)*r - 120); scene.add(b); } }

  /* ================= efectos propios ================= */
  const ringT = (() => { const c = cnv(128, 128), g = c.getContext('2d'); g.strokeStyle = '#ff2a1a'; g.lineWidth = 9; g.beginPath(); g.arc(64, 64, 52, 0, 6.3); g.stroke(); g.lineWidth = 3; g.beginPath(); g.arc(64, 64, 38, 0, 6.3); g.stroke();
    for (let i=0;i<4;i++){ g.save(); g.translate(64, 64); g.rotate(i*Math.PI/2); g.fillStyle = '#ff2a1a'; g.beginPath(); g.moveTo(0, -62); g.lineTo(-8, -48); g.lineTo(8, -48); g.fill(); g.restore(); } return new THREE.CanvasTexture(c); })();
  const fireT = fx.glow;
  const fires = [];
  function explode(p, radius, dmgEnemies, small){
    audio.boom(p.distanceTo(M.cam.pos)); explLight.position.copy(p).y += 1; explLight.intensity = 400; M.cam.shake = Math.max(M.cam.shake, clamp(9/(p.distanceTo(M.cam.pos) + 2), .15, 1.2));
    for (let i=0;i<(small ? 6 : 14);i++){ const s = new THREE.Sprite(new THREE.SpriteMaterial({map: fireT, color: pick([0xffd080, 0xff9a40, 0xff6a20]), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false}));
      s.position.copy(p).add(V(rnd(-.6, .6), rnd(-.2, .8), rnd(-.6, .6))); scene.add(s); fires.push({s, life: rnd(.5, .9), max: .9, size: rnd(2, 4)*radius/4, v: V(rnd(-2, 2), rnd(1, 4), rnd(-2, 2))}); }
    if (!small) { for (let i=0;i<6;i++) fx.smoke(p.clone().add(V(rnd(-1, 1), rnd(0, 1.5), rnd(-1, 1))), rnd(3, 5), rnd(3, 5), V(rnd(-.4, .4), rnd(1, 2), rnd(-.4, .4)), 0x2b2724, .75); fx.debris(p, steelDark, 12, 6, 2.5); }
    fx.sparkBurst(p, small ? 25 : 60, small ? 5 : 9);
    if (dmgEnemies) { for (const E of enemies) if (!E.dead && E.root.position.distanceTo(p) < radius) E.hit(99, 'blast', p);
      for (const B of M.barrels) if (!B.dead && B.m.position.distanceTo(p) < radius*.8) { B.dead = true; setTimeout(() => boom(B), 180 + Math.random()*200); }
      if (p.distanceTo(M.cam.pos) < 3.2) player.hurt('¡TE ALCANZÓ LA EXPLOSIÓN!'); }
  }
  const tracers = [];
  function tracer(a, b){ const g = new THREE.BufferGeometry().setFromPoints([a, b]); const l = new THREE.Line(g, new THREE.LineBasicMaterial({color: 0xffd27a, transparent: true, opacity: .9, blending: THREE.AdditiveBlending})); scene.add(l); tracers.push({l, life: .07}); }
  function enemyFlash(p){ const s = new THREE.Sprite(new THREE.SpriteMaterial({map: fireT, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false})); s.position.copy(p); s.scale.setScalar(.6); scene.add(s); fires.push({s, life: .06, max: .06, size: .6, v: V(0, 0, 0)}); }

  /* ================= HUD ================= */
  const hud = document.createElement('div'); hud.id = 'mhud';
  hud.innerHTML = `<style>
    #mhud{position:fixed;inset:0;pointer-events:none;z-index:4;font-family:system-ui,Arial;color:#fff;display:none}
    #mhud .tl{position:absolute;left:22px;top:16px;text-shadow:0 2px 6px #000}
    #mhud .lifes{display:flex;gap:6px;margin-top:6px}#mhud .lifes i{width:26px;height:12px;border-radius:3px;background:#ff3b2f;box-shadow:0 0 8px #ff3b2f}#mhud .lifes i.off{background:#3a1512;box-shadow:none}
    #mhud .score{font:900 34px system-ui;letter-spacing:1px}#mhud .combo{font:800 18px system-ui;color:#ffd25a;min-height:22px}
    #mhud .ban{position:absolute;left:0;right:0;top:36%;text-align:center;font:900 64px system-ui;letter-spacing:3px;text-shadow:0 4px 18px #000,0 0 30px rgba(255,80,40,.5);opacity:0;transition:opacity .25s,transform .25s;transform:scale(1.2)}
    #mhud .ban.on{opacity:1;transform:scale(1)}#mhud .ban small{display:block;font:700 24px system-ui;letter-spacing:1px;color:#ffd9a0}
    #mhud .boss{position:absolute;left:50%;top:18px;transform:translateX(-50%);width:46%;display:none;text-align:center;font:900 16px system-ui;letter-spacing:2px;text-shadow:0 2px 6px #000}
    #mhud .boss div{height:14px;margin-top:6px;border:2px solid #fff;border-radius:4px;background:rgba(0,0,0,.4);overflow:hidden}#mhud .boss b{display:block;height:100%;width:100%;background:linear-gradient(90deg,#ff3b2f,#ffb02f);transition:width .15s}
    #mhud .dmg{position:absolute;inset:0;background:radial-gradient(ellipse at center,rgba(255,0,0,0) 40%,rgba(200,0,0,.75) 100%);opacity:0;transition:opacity .4s}
    #mhud .slow{position:absolute;inset:0;background:radial-gradient(ellipse at center,rgba(40,90,140,0) 45%,rgba(20,50,90,.55) 100%);opacity:0;transition:opacity .4s}
    #mhud .cov{position:absolute;left:50%;bottom:26px;transform:translateX(-50%);font:900 22px system-ui;letter-spacing:2px;padding:8px 18px;border-radius:10px;background:rgba(0,0,0,.45);opacity:0;transition:opacity .2s}
    #mhud .pop{position:absolute;font:900 22px system-ui;color:#ffd25a;text-shadow:0 2px 6px #000;transform:translate(-50%,-50%);transition:transform .9s,opacity .9s}
    #mhud .res{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);background:rgba(10,12,16,.82);border:2px solid #ff8a2a;border-radius:18px;padding:28px 46px;text-align:center;font:700 24px system-ui;display:none;line-height:1.6}
    #mhud .res h2{margin:0 0 8px;font:900 46px system-ui;color:#ffb02f}#mhud .res .rk{font:900 90px system-ui;color:#ffd25a;line-height:1}
  </style><div class="dmg"></div><div class="slow"></div><div class="tl"><div class="score">0</div><div class="lifes"></div><div class="combo"></div></div>
  <div class="boss"><span>HELICÓPTERO DE ATAQUE</span><div><b></b></div></div><div class="ban"></div><div class="cov">A CUBIERTO</div><div class="res"></div>`;
  document.body.appendChild(hud);
  const q = s => hud.querySelector(s);
  let banT = 0;
  function banner(t, sub, dur){ const b = q('.ban'); b.innerHTML = t + (sub ? '<small>' + sub + '</small>' : ''); b.classList.add('on'); clearTimeout(banT); banT = setTimeout(() => b.classList.remove('on'), (dur || 1.6)*1000); }
  function popup(p, txt, col){ const v = p.clone().project(api.camera); if (v.z > 1) return; const e = document.createElement('div'); e.className = 'pop'; e.textContent = txt; if (col) e.style.color = col;
    e.style.left = ((v.x + 1)/2*innerWidth) + 'px'; e.style.top = ((1 - v.y)/2*innerHeight) + 'px'; hud.appendChild(e); requestAnimationFrame(() => { e.style.transform = 'translate(-50%,-160%)'; e.style.opacity = 0; }); setTimeout(() => e.remove(), 1000); }
  function bossBar(on, k, name){ const b = q('.boss'); b.style.display = on ? 'block' : 'none'; if (name) b.querySelector('span').textContent = name; if (k !== undefined) b.querySelector('b').style.width = (clamp(k, 0, 1)*100) + '%'; }

  /* ================= jugador ================= */
  const player = {lives: 5, max: 6, score: 0, combo: 0, comboT: 0, inv: 0, shots: 0, hits: 0, heads: 0, kills: 0, t0: 0, hurtN: 0, dead: false,
    hurt(msg, who){ if (this.inv > 0 || this.dead || !M.active) return; this.lives--; this.hurtN++; this.inv = 1.3; this.combo = 0; M.cam.shake = 1; audio.hurt(); api.hurtPhone(who); if (M.duo && who != null) msg = (msg ? msg + ' · ' : '') + '¡LE DIERON AL JUGADOR ' + (who + 1) + '!';
      const d = q('.dmg'); d.style.transition = 'none'; d.style.opacity = 1; void d.offsetWidth; d.style.transition = 'opacity .9s'; d.style.opacity = 0;
      if (msg) banner(msg, null, 1); updLives(); if (this.lives <= 0) gameOver(); },
    add(pts, p, txt){ this.combo++; this.comboT = 2.2; const mult = 1 + Math.min(4, Math.floor(this.combo/4)); this.score += pts*mult; q('.score').textContent = this.score.toLocaleString('es-AR');
      q('.combo').textContent = this.combo > 1 ? 'COMBO x' + this.combo + (mult > 1 ? '  ·  PUNTOS x' + mult : '') : ''; if (p) popup(p, (txt ? txt + ' ' : '') + '+' + pts*mult, txt && /HEAD|CABEZA/.test(txt) ? '#ff6a4a' : null); }};
  function updLives(){ q('.lifes').innerHTML = Array.from({length: Math.max(player.max, player.lives)}, (_, i) => '<i class="' + (i < player.lives ? '' : 'off') + '"></i>').join(''); }

  /* ================= enemigos ================= */
  const EM = {fabric: new THREE.MeshStandardMaterial({color: 0x24272c, roughness: .95}), vest: new THREE.MeshStandardMaterial({color: 0x3a4133, roughness: .9}), helmet: new THREE.MeshStandardMaterial({color: 0x30352b, roughness: .6, metalness: .2}),
    visor: new THREE.MeshStandardMaterial({color: 0x220000, emissive: 0xff1e0e, emissiveIntensity: 3}), boot: new THREE.MeshStandardMaterial({color: 0x121212, roughness: .8}), gun: new THREE.MeshStandardMaterial({color: 0x141518, roughness: .45, metalness: .6}),
    armor: new THREE.MeshStandardMaterial({color: 0x5e5c45, roughness: .45, metalness: .55}), yellow: new THREE.MeshStandardMaterial({color: 0xe8c21e, roughness: .7, emissive: 0x302400}),
    shirt: new THREE.MeshStandardMaterial({color: 0xe9e6dc, roughness: .9}), jeans: new THREE.MeshStandardMaterial({color: 0x34507a, roughness: .9}), skin: new THREE.MeshStandardMaterial({color: 0xc99a7c, roughness: .7}), hair: new THREE.MeshStandardMaterial({color: 0x2a1b12, roughness: .9}),
    pack: new THREE.MeshStandardMaterial({color: 0x55602f, roughness: .9})};
  const EG = {thigh: new THREE.CapsuleGeometry(.078, .3, 4, 10), shin: new THREE.CapsuleGeometry(.064, .3, 4, 10), boot: new RoundedBoxGeometry(.13, .11, .28, 2, .03), pelvis: new RoundedBoxGeometry(.34, .2, .22, 2, .05),
    chest: new RoundedBoxGeometry(.36, .48, .22, 3, .06), vest: new RoundedBoxGeometry(.41, .36, .28, 3, .05), head: new THREE.SphereGeometry(.105, 16, 12), helmet: new THREE.SphereGeometry(.128, 16, 10, 0, Math.PI*2, 0, Math.PI*.55),
    visor: new RoundedBoxGeometry(.17, .045, .05, 2, .015), upper: new THREE.CapsuleGeometry(.056, .22, 4, 10), fore: new THREE.CapsuleGeometry(.05, .2, 4, 10), hand: new THREE.SphereGeometry(.05, 10, 8), pouch: new RoundedBoxGeometry(.09, .1, .06, 2, .015),
    recv: new THREE.BoxGeometry(.05, .085, .42), barrel: new THREE.CylinderGeometry(.012, .012, .32, 8), mag: new THREE.BoxGeometry(.03, .16, .06), stock: new THREE.BoxGeometry(.04, .1, .2), tube: new THREE.CylinderGeometry(.055, .055, .8, 12), hair: new THREE.SphereGeometry(.11, 14, 10, 0, Math.PI*2, 0, Math.PI*.5)};
  const enemies = [];
  M.enemies = enemies;

  function soldier(kind){
    const civ = kind === 'hostage', heavy = kind === 'heavy';
    const root = new THREE.Group(), hips = new THREE.Group(), torso = new THREE.Group(), head = new THREE.Group();
    root.add(hips); hips.position.y = .95; hips.add(torso); torso.position.y = .06;
    const parts = [];
    const mesh = (g, m, par, x, y, z, part) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; par.add(o); if (part) { o.userData.part = part; parts.push(o); } return o; };
    const legs = [];
    for (const sx of [-1, 1]) { const th = new THREE.Group(); th.position.set(sx*.1, 0, 0); hips.add(th);
      mesh(EG.thigh, civ ? EM.jeans : EM.fabric, th, 0, -.22, 0, 'limb'); const kn = new THREE.Group(); kn.position.y = -.45; th.add(kn);
      mesh(EG.shin, civ ? EM.jeans : EM.fabric, kn, 0, -.21, 0, 'limb'); mesh(EG.boot, EM.boot, kn, 0, -.44, .05, 'limb'); legs.push({th, kn}); }
    mesh(EG.pelvis, civ ? EM.jeans : EM.fabric, hips, 0, 0, 0, 'body');
    mesh(EG.chest, civ ? EM.shirt : EM.fabric, torso, 0, .26, 0, 'body');
    if (!civ) { mesh(EG.vest, heavy ? EM.armor : kind === 'carrier' ? EM.yellow : EM.vest, torso, 0, .27, 0, 'body'); for (const px of [-.11, 0, .11]) mesh(EG.pouch, EM.vest, torso, px, .2, .16);
      if (heavy) { const sh = mesh(new RoundedBoxGeometry(.2, .1, .26, 2, .04), EM.armor, torso, -.24, .5, 0, 'body'); const sh2 = sh.clone(); sh2.position.x = .24; torso.add(sh2); sh2.userData.part = 'body'; parts.push(sh2); }
      if (kind === 'rpg' || kind === 'carrier') mesh(new RoundedBoxGeometry(.3, .38, .16, 2, .05), EM.pack, torso, 0, .3, -.2, 'body'); }
    head.position.y = .62; torso.add(head);
    mesh(EG.head, civ ? EM.skin : EM.fabric, head, 0, 0, 0, 'head');
    let helmet = null;
    if (civ) mesh(EG.hair, EM.hair, head, 0, .02, -.01, 'head');
    else { helmet = mesh(EG.helmet, heavy ? EM.armor : EM.helmet, head, 0, .03, -.005, 'head'); if (heavy) helmet.scale.set(1.08, 1.15, 1.1); mesh(EG.visor, EM.visor, head, 0, .005, .088, 'head'); }
    const arms = [];
    for (const sx of [-1, 1]) { const sh = new THREE.Group(); sh.position.set(sx*.23, .46, 0); torso.add(sh);
      mesh(EG.upper, civ ? EM.shirt : EM.fabric, sh, 0, -.15, 0, 'limb'); const el = new THREE.Group(); el.position.y = -.3; sh.add(el);
      mesh(EG.fore, civ ? EM.shirt : EM.fabric, el, 0, -.14, 0, 'limb'); mesh(EG.hand, civ ? EM.skin : EM.boot, el, 0, -.29, 0, 'limb'); arms.push({sh, el}); }
    let gun = null, muz = new THREE.Object3D();
    if (!civ && kind !== 'carrier') { gun = new THREE.Group(); torso.add(gun);
      if (kind === 'rpg') { mesh(EG.tube, EM.pack, gun, 0, 0, .05).rotation.x = Math.PI/2; const w = mesh(new THREE.ConeGeometry(.08, .22, 10), EM.armor, gun, 0, 0, .52); w.rotation.x = Math.PI/2; muz.position.set(0, 0, .6); }
      else { mesh(EG.recv, EM.gun, gun, 0, 0, .05); const br = mesh(EG.barrel, EM.gun, gun, 0, .015, .4); br.rotation.x = Math.PI/2; mesh(EG.mag, EM.gun, gun, 0, -.1, .1).rotation.x = .25; mesh(EG.stock, EM.gun, gun, 0, -.02, -.22); muz.position.set(0, .015, .57);
        if (heavy) { gun.scale.set(1.6, 1.6, 1.2); } }
      gun.add(muz); }
    if (heavy) root.scale.setScalar(1.18);
    const ring = new THREE.Sprite(new THREE.SpriteMaterial({map: ringT, depthTest: false, transparent: true, sizeAttenuation: false})); ring.renderOrder = 20; ring.visible = false; ring.position.set(0, 1.25, 0); root.add(ring);
    root.traverse(o => { if (o.isMesh) o.receiveShadow = false; });
    return {root, hips, torso, head, legs, arms, gun, muz, helmet, parts, ring};
  }

  const SPEC = {rifle: {hp: 3, tele: 1.75, cool: [2.2, 4.2], speed: 4.2, pts: 100}, heavy: {hp: 18, tele: 1.4, cool: [1.8, 3], speed: 1.3, pts: 600},
    rpg: {hp: 3, tele: 2.3, cool: [4.5, 6.5], speed: 3.8, pts: 200}, grenade: {hp: 3, tele: 1.1, cool: [5.5, 7.5], speed: 4, pts: 150}, carrier: {hp: 2, tele: 99, cool: [99, 99], speed: 5.2, pts: 300}, hostage: {hp: 1, tele: 99, cool: [99, 99], speed: 2, pts: 0}};
  let teleCount = 0;
  function spawn(o){
    const kind = o.type || 'rifle', sp = SPEC[kind], B = soldier(kind);
    const from = V(...(o.from || o.to)), to = V(...o.to);
    B.root.position.copy(from); scene.add(B.root);
    const E = Object.assign(B, {kind, sp, hp: sp.hp, dead: false, state: o.from ? 'run' : 'pop', to, crouch: o.crouch ? 1 : 0, wantCrouch: !!o.crouch, t: 0, cool: rnd(.4, 1.3) + (o.wait || 0), tele: 0, flinch: 0, fall: 0, fv: 0, ph: rnd(0, 6), aimK: 0, hitT: 0, onTop: o.to[1] > .1, hold: null, captor: null, side: o.side || 0, gone: 0, fallDir: 1, lastP: from.clone()});
    if (E.state === 'pop') { E.crouch = 1; E.popT = o.delay || 0; }
    for (const pm of E.parts) { pm.userData.onHit = (h, b, dmg) => E.hit(dmg, pm.userData.part, h.point, b); H(pm, 'enemy'); }
    E.hit = (dmg, part, p, b) => {
      if (E.dead) return false;
      if (E.kind === 'hostage') { if (part !== 'blast') { player.hurt('¡NO LE DISPARES AL REHÉN!'); fx.smoke(p, .25, .5, V(0, .2, 0), 0x6a0b0b, .6); } return true; }
      let d = dmg*(part === 'head' ? (E.kind === 'heavy' ? 2.5 : 4) : part === 'limb' ? .7 : 1);
      E.hp -= d; E.flinch = 1; E.hitT = .12;
      if (p) { if (part === 'head' && E.helmet) fx.sparkBurst(p, 6, 2); fx.smoke(p, .22, .45, V(0, .3, 0), 0x5a0a0a, .55); }
      if (E.state === 'tele' && E.tele < E.sp.tele*.9 && E.kind !== 'heavy') { E.state = 'idle'; E.cool = rnd(.5, .9); E.ring.visible = false; teleCount = Math.max(0, teleCount - 1); }
      if (E.hp <= 0) die(E, part, p); else if (E.kind === 'heavy') { audio.thunk(4, 0); if (p) popup(p, '¡BLINDADO!', '#9ad0ff'); }
      return true; };
    enemies.push(E); return E;
  }
  function die(E, part, p){
    E.dead = true; E.state = 'dead'; if (E.ring.visible) { E.ring.visible = false; teleCount = Math.max(0, teleCount - 1); }
    for (const pm of E.parts) unhit(pm);
    E.fallDir = Math.random() < .75 ? 1 : -1; E.fv = 0; player.kills++;
    const head = part === 'head'; if (head) player.heads++;
    const pts = E.sp.pts + (head ? 50 : 0); player.add(pts, p || E.root.position.clone().setY(1.6), head ? 'HEADSHOT' : null);
    if (head && E.helmet) { const hm = E.helmet; const wp = new THREE.Vector3(); hm.getWorldPosition(wp); E.head.remove(hm); hm.position.copy(wp); scene.add(hm); flying.push({o: hm, v: V(rnd(-1.5, 1.5), rnd(3, 5), rnd(-3, -1)), s: V(rnd(-12, 12), rnd(-12, 12), rnd(-12, 12)), life: 3}); }
    if (E.kind === 'carrier') { const w = Math.random() < .55 ? 'rifle' : 'escopeta'; api.giveWeapon(w, w === 'rifle' ? 90 : 24); banner(w === 'rifle' ? '¡AMETRALLADORA!' : '¡ESCOPETA!', w === 'rifle' ? '90 balas · automática' : '24 cartuchos · bombeá con el celu', 1.6); audio.pickup(); }
    if (E.hold) { const h = E.hold; h.captor = null; h.state = 'free'; h.t = 0; player.lives = Math.min(player.max, player.lives + 1); updLives(); banner('¡REHÉN A SALVO!', '+1 VIDA', 1.6); audio.pickup(); }
    if (E.kind === 'heavy') { M.cam.shake = .5; banner('¡BLINDADO ABATIDO!', null, 1.2); }
  }
  const flying = [];

  // granadas y cohetes enemigos
  const projectiles = [];
  const grenG = new THREE.SphereGeometry(.055, 12, 10), grenM = new THREE.MeshStandardMaterial({color: 0x3c4a2a, roughness: .6});
  const blinkT = fx.glow;
  function throwGrenade(E){ const p0 = E.root.position.clone().add(V(0, 1.7*E.root.scale.y, 0)); const tgt = M.cam.pos.clone(); tgt.y = 0; const dir = tgt.clone().sub(p0).setY(0); const dist = dir.length(); dir.normalize(); const land = p0.clone().addScaledVector(dir, Math.max(2, dist - 7.5)).setY(.06);
    const T = 1.9, v = land.clone().sub(p0).divideScalar(T); v.y = (land.y - p0.y + .5*9.81*T*T)/T;
    const m = new THREE.Mesh(grenG, grenM); m.position.copy(p0); m.castShadow = true; scene.add(m);
    const bl = new THREE.Sprite(new THREE.SpriteMaterial({map: blinkT, color: 0xff2a1a, blending: THREE.AdditiveBlending, depthTest: false, transparent: true})); bl.scale.setScalar(.35); bl.renderOrder = 19; m.add(bl);
    const P = {kind: 'grenade', m, v, fuse: 3.1, bl, done: false};
    m.userData.onHit = () => { if (P.done) return false; P.done = true; scene.remove(m); unhit(m); explode(m.position.clone(), 3.5, true); player.add(80, m.position, '¡GRANADA!'); return true; };
    H(m, 'grenade'); projectiles.push(P); banner('¡GRANADA!', 'dispárale antes de que explote', 1.2); audio.whiz(); }
  const rocketG = (() => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CylinderGeometry(.045, .045, .5, 10), new THREE.MeshStandardMaterial({color: 0x56603a, roughness: .6})); b.rotation.x = Math.PI/2; g.add(b);
    const n = new THREE.Mesh(new THREE.ConeGeometry(.045, .16, 10), new THREE.MeshStandardMaterial({color: 0x222, metalness: .5})); n.rotation.x = Math.PI/2; n.position.z = .33; g.add(n); return g; })();
  function fireRocket(from, speed, big){ const m = rocketG.clone(); m.position.copy(from); if (big) m.scale.setScalar(1.6); scene.add(m);
    const fl = new THREE.Sprite(new THREE.SpriteMaterial({map: fireT, color: 0xffa040, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false})); fl.scale.setScalar(.7); fl.position.z = -.35; m.add(fl);
    const who = pickTgt(), tgt = M.cam.pos.clone().add(V(who == null ? rnd(-.3, .3) : (who ? .5 : -.5), -.2, 0)); const P = {kind: 'rocket', m, v: tgt.clone().sub(from).normalize().multiplyScalar(speed), speed, done: false, smokeT: 0, who};
    m.lookAt(tgt);
    m.traverse(o => { if (o.isMesh) { o.userData.onHit = () => { if (P.done) return false; P.done = true; scene.remove(m); m.traverse(x => unhit(x)); explode(m.position.clone(), 2.5, true); player.add(120, m.position, '¡COHETE DERRIBADO!'); return true; }; H(o, 'rocket'); } });
    projectiles.push(P); audio.rocket(); return P; }

  /* ================= helicóptero ================= */
  function makeHeli(){
    const g = new THREE.Group(), body = new THREE.Group(); g.add(body);
    const paint = new THREE.MeshStandardMaterial({color: 0x2c3136, roughness: .45, metalness: .5}), glass = new THREE.MeshPhysicalMaterial({color: 0x10161c, roughness: .05, metalness: .6, clearcoat: 1}), dark = steelDark;
    const hull = new THREE.Mesh(new THREE.CapsuleGeometry(1.05, 2.6, 8, 18), paint); hull.rotation.x = Math.PI/2; hull.scale.set(1, 1, .9); body.add(hull);
    const nose = new THREE.Mesh(new THREE.SphereGeometry(.98, 18, 12, 0, Math.PI*2, 0, Math.PI*.5), glass); nose.rotation.x = Math.PI/2; nose.position.set(0, .1, 1.55); nose.scale.set(.95, 1, .8); body.add(nose);
    const boom = new THREE.Mesh(new THREE.CylinderGeometry(.18, .42, 5.2, 12), paint); boom.rotation.x = Math.PI/2; boom.position.set(0, .35, -4.1); body.add(boom);
    const fin = new THREE.Mesh(new THREE.BoxGeometry(.1, 1.4, .8), paint); fin.position.set(0, .95, -6.4); fin.rotation.x = -.35; body.add(fin);
    const stab = new THREE.Mesh(new THREE.BoxGeometry(1.6, .06, .45), paint); stab.position.set(0, .4, -5.8); body.add(stab);
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(.15, .25, .55, 10), dark); mast.position.y = 1.25; body.add(mast);
    const rotor = new THREE.Group(); rotor.position.y = 1.55; body.add(rotor);
    for (let i=0;i<4;i++){ const bl = new THREE.Mesh(new THREE.BoxGeometry(.28, .04, 5.6), dark); bl.position.z = 2.8; const arm = new THREE.Group(); arm.rotation.y = i*Math.PI/2; arm.add(bl); rotor.add(arm); }
    const disc = new THREE.Mesh(new THREE.CircleGeometry(5.6, 40), new THREE.MeshBasicMaterial({color: 0x111111, transparent: true, opacity: .16, depthWrite: false, side: THREE.DoubleSide})); disc.rotation.x = -Math.PI/2; rotor.add(disc);
    const trot = new THREE.Group(); trot.position.set(.12, 1, -6.45); body.add(trot);
    for (let i=0;i<2;i++){ const b = new THREE.Mesh(new THREE.BoxGeometry(.03, 1.3, .1), dark); b.rotation.x = i*Math.PI/2; trot.add(b); }
    for (const sx of [-1, 1]) { const sk = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, 3.6, 8), dark); sk.rotation.x = Math.PI/2; sk.position.set(sx*.95, -1.35, .2); body.add(sk);
      for (const z of [-.8, 1]) { const st = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, .6, 6), dark); st.position.set(sx*.85, -1.08, z); st.rotation.z = sx*.3; body.add(st); }
      const pod = new THREE.Mesh(new THREE.CylinderGeometry(.2, .2, 1.1, 12), dark); pod.rotation.x = Math.PI/2; pod.position.set(sx*1.55, -.35, .5); body.add(pod);
      const stub = new THREE.Mesh(new THREE.BoxGeometry(.6, .08, .4), paint); stub.position.set(sx*1.2, -.25, .5); body.add(stub); }
    const gunner = soldier('rifle'); gunner.root.position.set(1.0, -1.05, .3); gunner.root.rotation.y = Math.PI/2; gunner.legs.forEach(l => { l.th.rotation.x = -1.5; l.kn.rotation.x = 1.5; }); gunner.hips.position.y = .62; body.add(gunner.root);
    const mg = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, 1, 8), dark); mg.rotation.z = Math.PI/2; mg.position.set(1.65, 0, .3); body.add(mg);
    const muz = new THREE.Object3D(); muz.position.set(2.2, 0, .3); body.add(muz);
    const beacon = new THREE.Sprite(new THREE.SpriteMaterial({map: blinkT, color: 0xff2020, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false})); beacon.position.set(0, 1.1, -3); beacon.scale.setScalar(.8); body.add(beacon);
    const ring = new THREE.Sprite(new THREE.SpriteMaterial({map: ringT, depthTest: false, transparent: true, sizeAttenuation: false})); ring.renderOrder = 20; ring.visible = false; ring.position.set(1.4, 0, .3); body.add(ring);
    g.traverse(o => { if (o.isMesh) o.castShadow = true; });
    scene.add(g); g.visible = false;
    const HL = {g, body, rotor, trot, muz, beacon, ring, hp: 1, max: 1, vel: V(0, 0, 0), target: V(0, 20, -100), alive: false, dying: 0, t: 0, atk: null, atkT: 3, smokeT: 0, name: '', hitFlash: 0, spin: 0};
    const hitParts = []; g.traverse(o => { if (o.isMesh && o !== disc) { o.userData.onHit = (h, b, dmg) => HL.damage(dmg, h.point); hitParts.push(o); } });
    HL.enable = on => { for (const o of hitParts) { unhit(o); if (on) H(o, 'heli'); } };
    HL.damage = (dmg, p) => { if (!HL.alive || HL.dying) return false; HL.hp -= dmg; fx.sparkBurst(p, 5, 3); HL.hitFlash = .06; player.add(10, null); bossBar(true, HL.hp/HL.max);
      if (HL.ring.visible && HL.atk && HL.atk.t < HL.atk.tele*.9 && Math.random() < .12) { HL.ring.visible = false; HL.atk = null; HL.atkT = 1.2; }
      if (HL.hp <= 0) heliDown(HL); return true; };
    return HL;
  }
  function heliDown(HL){ HL.dying = 1; HL.ring.visible = false; HL.atk = null; HL.enable(false); bossBar(false); explode(HL.g.position.clone(), 6, true); player.add(HL.pts || 2000, HL.g.position.clone(), '¡DERRIBADO!'); M.slowFor(3.2, .22); audio.rotorLevel(0); }
  const heli = makeHeli();

  /* ================= recorrido (rieles) ================= */
  const STAGES = [
    {type: 'intro', pos: [0, 1.65, 17], look: [0, 1.5, -20], dur: 3.2},
    {type: 'move', pts: [[0, 1.65, 17], [0, 1.65, 9], [0, 1.65, .55]], speed: 4.2, look: [0, 1.4, -20]},
    {type: 'fight', name: 'PATIO', peek: [0, 1.65, .55], cover: [0, .72, .95], look: [0, 1.3, -20], waves: [
      [{to: [-3.2, 0, -15], crouch: 1}, {from: [-17, 0, -24], to: [-11, 0, -14.8]}, {to: [3.9, 0, -16], crouch: 1, delay: .6}],
      [{from: [-2, 0, -44], to: [-6.5, 0, -18.6], crouch: 1}, {from: [4, 0, -44], to: [7.2, 0, -17.6]}, {to: [13.5, 2.59, -30]}, {type: 'rpg', from: [16, 0, -44], to: [2.6, 0, -37], crouch: 1, wait: 1.5}],
      [{type: 'carrier', from: [-22, 0, -27], to: [20, 0, -27]}, {from: [0, 0, -44], to: [1, 0, -24]}, {type: 'grenade', to: [-9, 5.18, -19]}, {to: [4.6, 0, -16.4], crouch: 1, delay: .5}]]},
    {type: 'move', pts: [[0, 1.65, .55], [2.4, 1.65, .4], [3.6, 1.65, -8], [3.3, 1.65, -18], [3, 1.65, -26.2]], speed: 4.6, look: [0, 1.6, -45]},
    {type: 'fight', name: 'DEPÓSITO', peek: [3, 1.65, -26.2], cover: [3, .74, -25.7], look: [0, 2.2, -45], waves: [
      [{from: [0, 0, -55], to: [-2.5, 0, -47.5]}, {from: [1, 0, -55], to: [2.8, 0, -47.8], crouch: 1}, {to: [-6.2, 0, -40.5], crouch: 1}],
      [{to: [-7, 9.3, -45.4], wait: .5}, {to: [8, 9.3, -45.4], wait: 1.2}, {type: 'grenade', from: [-1, 0, -58], to: [-1, 0, -48]}, {from: [-16, 0, -33], to: [-4.8, 0, -38.4], crouch: 1}],
      [{type: 'hostage', from: [0, 0, -58], to: [.6, 0, -45.8]}, {type: 'rpg', to: [9, 0, -41.4], crouch: 1, wait: 1}, {from: [20, 0, -38], to: [8.4, 0, -39.4], crouch: 1}]]},
    {type: 'move', pts: [[3, 1.65, -26.2], [1.6, 1.65, -36], [0, 1.65, -44], [0, 1.65, -50], [.5, 1.65, -55.3]], speed: 4.8, look: [0, 2.5, -75]},
    {type: 'fight', name: 'ADENTRO', peek: [.5, 1.65, -55.3], cover: [.5, .74, -54.8], look: [0, 2.6, -72], waves: [
      [{to: [-12.4, 4.07, -76]}, {to: [-12.4, 4.07, -81], wait: .8}, {to: [6.3, 0, -64.6], crouch: 1}],
      [{type: 'carrier', from: [-14, 0, -82], to: [14, 0, -72]}, {from: [3, 0, -92], to: [-5.4, 0, -69.6], crouch: 1}, {type: 'grenade', to: [-12.4, 4.07, -79]}, {to: [9.2, 0, -76.6], crouch: 1}],
      [{type: 'heavy', from: [3, 0, -92], to: [1.5, 0, -63.5]}, {to: [-12.4, 4.07, -77.5], wait: 1.5}, {from: [-14, 0, -82], to: [-3.2, 0, -78.6], crouch: 1}]]},
    {type: 'move', pts: [[.5, 1.65, -55.3], [2.6, 1.65, -66], [3, 1.65, -80], [3, 1.65, -88]], speed: 5.2, look: [3, 1.7, -100]},
    {type: 'run', pts: [[3, 1.65, -88], [1.5, 1.65, -100], [-1.5, 1.65, -125], [1.5, 1.65, -150], [-1, 1.65, -175], [0, 1.65, -195], [0, 1.65, -204.7]], speed: 5.6, look: 'path'},
    {type: 'boss', name: 'HELIPUERTO', peek: [0, 1.65, -204.7], cover: [0, .72, -204.25], look: [0, 6, -240]},
    {type: 'end'}];
  STAGES.forEach(s => { if (s.pts) { s.curve = new THREE.CatmullRomCurve3(s.pts.map(p => V(...p)), false, 'centripetal'); s.len = s.curve.getLength(); } });

  let si = -1, st = null, sT = 0, wave = -1, waveDelay = 0, lookP = V(0, 1.5, -20), runHeliPhase = 0;
  const cam = M.cam;
  function setLook(p){ lookP.copy(p); }
  function next(){
    si++; st = STAGES[si]; sT = 0; if (!st) return;
    // limpiar cuerpos de la zona anterior
    for (let i=enemies.length-1;i>=0;i--) if (enemies[i].dead) { scene.remove(enemies[i].root); enemies.splice(i, 1); }
    if (st.type === 'intro') { cam.pos.set(...st.pos); setLook(V(...st.look)); banner('OPERACIÓN DEPÓSITO 7', M.duo ? 'Modo 2 jugadores · cada uno se cubre con su celu' : 'Entrá, limpiá la zona y salí vivo', 3); }
    if (st.type === 'move' || st.type === 'run') { st.u = 0; if (st.look !== 'path') setLook(V(...st.look)); }
    if (st.type === 'fight') { wave = -1; waveDelay = .4; setLook(V(...st.look)); banner(st.name, si === 2 ? 'Bajá el celu (o mantené CUBRIRSE) para cubrirte y recargar' : null, 2); }
    if (st.type === 'run') { runHeliPhase = 0; banner('¡CORRÉ!', null, 1); }
    if (st.type === 'boss') { setLook(V(...st.look)); bossStart(); }
    if (st.type === 'end') finish(true);
  }

  /* ---------- lógica de enemigos por cuadro ---------- */
  const tmpV = V(0, 0, 0), up = V(0, 1, 0);
  function camHidden(t){ return cam.coverK > .55 || !!(M.duo && t != null && M.coverOf && M.coverOf[t]); }
  const pickTgt = () => M.duo ? (Math.random()*2|0) : null;
  function enemyShoot(E){
    const mp = new THREE.Vector3(); E.muz.getWorldPosition(mp); enemyFlash(mp); const dist = mp.distanceTo(cam.pos); audio.enemyShot(dist, clamp((mp.x - cam.pos.x)/15, -1, 1));
    if (E.kind === 'rpg') { fireRocket(mp, 15); return; }
    if (E.kind === 'grenade') { throwGrenade(E); return; }
    const who = pickTgt(), tgt = cam.pos.clone().add(V(who == null ? rnd(-.4, .4) : (who ? .5 : -.5), rnd(-.3, .2), 0));
    if (camHidden(who)) { const cp = cam.pos.clone().add(V(rnd(-.5, .5), -.25, -.55)); tracer(mp, cp); fx.sparkBurst(cp, 10, 2); audio.ric(); }
    else { tracer(mp, tgt); player.hurt(E.kind === 'heavy' ? '¡ESCOPETAZO!' : null, who); }
  }
  function updEnemy(E, dt){
    const R = E.root, toCam = tmpV.copy(cam.pos).sub(R.position); toCam.y = 0; const faceCam = Math.atan2(toCam.x, toCam.z);
    E.flinch = Math.max(0, E.flinch - dt*5); E.hitT = Math.max(0, E.hitT - dt);
    if (E.dead) {
      E.fv += dt*7; const k = clamp(E.fall + E.fv*dt, 0, 1); E.fall = k;
      R.rotation.x = -E.fallDir*1.45*k*k; E.hips.position.y = .95 - .25*k; for (const l of E.legs) { l.th.rotation.x = -.5*k; l.kn.rotation.x = .9*k; } for (const a of E.arms) a.sh.rotation.x = -2.2*k;
      if (E.onTop && k >= 1 && E.gone === 0) { E.gone = 1; }
      return; }
    E.t += dt;
    if (E.kind === 'hostage') {
      if (E.state === 'free') { E.t += dt; const away = V(E.root.position.x + (E.root.position.x < 0 ? -1 : 1)*10, 0, E.root.position.z); moveTo(E, away, 4.5, dt); if (E.t > 3.5) { E.dead = true; E.root.visible = false; for (const pm of E.parts) unhit(pm); } return; }
      if (E.state === 'run') { if (moveTo(E, E.to, 1.6, dt)) { E.state = 'held'; } }
      R.rotation.y = damp(R.rotation.y, faceCam, 6, dt); for (const a of E.arms) { a.sh.rotation.x = -.2; a.sh.rotation.z = (a.sh.position.x > 0 ? 1 : -1)*-.25; }
      return; }
    // llegada
    if (E.state === 'run') { E.aimK = damp(E.aimK, 0, 8, dt); const arrived = moveTo(E, E.to, E.sp.speed, dt);
      if (arrived) { if (E.kind === 'carrier') { E.dead = true; E.root.visible = false; for (const pm of E.parts) unhit(pm); return; } E.state = 'idle'; } }
    else if (E.state === 'pop') { E.popT -= dt; if (E.popT <= 0) E.state = 'idle'; }
    else { R.rotation.y = damp(R.rotation.y, faceCam, 7, dt);
      if (E.kind === 'heavy' && toCam.length() > 7.5 && E.state !== 'tele') { moveTo(E, cam.pos.clone().setY(0), E.sp.speed, dt, true); }
      if (E.state === 'idle') { E.crouch = damp(E.crouch, E.wantCrouch ? 1 : 0, 6, dt); E.aimK = damp(E.aimK, E.wantCrouch ? .3 : .6, 5, dt); E.cool -= dt;
        if (E.cool <= 0 && teleCount < (st && (st.type === 'boss' || si <= 2) ? 1 : 2) && M.active && player.lives > 0) { E.state = 'tele'; E.tele = 0; teleCount++; E.ring.visible = true; audio.lock(); } }
      else if (E.state === 'tele') { E.crouch = damp(E.crouch, 0, 9, dt); E.aimK = damp(E.aimK, 1, 9, dt); E.tele += dt; const k = E.tele/E.sp.tele;
        E.ring.scale.setScalar(.2 - .13*k); E.ring.material.opacity = .5 + .5*Math.abs(Math.sin(E.tele*(8 + 10*k)));
        if (k >= 1) { E.ring.visible = false; teleCount = Math.max(0, teleCount - 1); enemyShoot(E); E.state = 'idle'; E.cool = rnd(...E.sp.cool); } } }
    // pose
    const c = E.crouch; E.hips.position.y = .95 - .37*c;
    if (E.state !== 'run') for (const l of E.legs) { l.th.rotation.x = damp(l.th.rotation.x, -1.25*c, 10, dt); l.kn.rotation.x = damp(l.kn.rotation.x, 2.1*c, 10, dt); }
    const elev = Math.atan2(cam.pos.y - (R.position.y + 1.4), Math.max(1, toCam.length()));
    E.torso.rotation.x = .25*c - elev*E.aimK*.8 + E.flinch*-.35; E.torso.rotation.z = E.flinch*.15*Math.sin(E.t*40);
    const [aL, aR] = E.arms, ak = E.aimK;
    if (E.kind === 'carrier') { aL.sh.rotation.x = Math.sin(E.ph)*.8; aR.sh.rotation.x = -Math.sin(E.ph)*.8; }
    else { aR.sh.rotation.x = -.5 - 1*ak; aR.el.rotation.x = -.9 + .5*ak; aR.sh.rotation.z = .15; aL.sh.rotation.x = -.7 - .8*ak; aL.sh.rotation.z = -.5 + .1*ak; aL.el.rotation.x = -.7 + .2*ak; }
    if (E.gun) { if (E.kind === 'rpg') { E.gun.position.set(.18, .56 - .05*(1 - ak), -.02); E.gun.rotation.set(.6*(1 - ak), 0, 0); }
      else { E.gun.position.set(.07, .3 + .14*ak, .26); E.gun.rotation.set(.55*(1 - ak), 0, 0); } }
    E.head.rotation.x = -elev*.5;
  }
  function moveTo(E, to, speed, dt, keepFacing){
    const R = E.root, d = tmpV.copy(to).sub(R.position); d.y = 0; const L2 = d.length();
    // subir/bajar a plataformas: teletransporte suave de altura
    R.position.y = damp(R.position.y, to.y, 4, dt);
    if (L2 < .08) { R.position.x = to.x; R.position.z = to.z; return true; }
    const step = Math.min(L2, speed*dt); R.position.addScaledVector(d.normalize(), step);
    if (!keepFacing) R.rotation.y = damp(R.rotation.y, Math.atan2(d.x, d.z), 10, dt);
    E.ph += dt*speed*2.6; const s = Math.sin(E.ph);
    for (let i=0;i<2;i++){ const l = E.legs[i], sg = i ? 1 : -1; l.th.rotation.x = sg*s*.75 - .15; l.kn.rotation.x = .25 + Math.max(0, -sg*Math.cos(E.ph))*1.1; }
    E.crouch = damp(E.crouch, 0, 8, dt); E.hips.position.y = .95 + Math.abs(Math.cos(E.ph))*.04;
    return false;
  }

  /* ---------- oleadas ---------- */
  function waveAlive(){ return enemies.some(E => !E.dead && E.kind !== 'hostage' && E.kind !== 'carrier'); }
  function startWave(list){
    let lastCaptor = null;
    for (const o of list) {
      if (o.type === 'hostage') { const h = spawn(o); const cap = spawn({type: 'rifle', from: [o.from[0] + .45, 0, o.from[2] - .35], to: [o.to[0] + .45, 0, o.to[2] - .35]}); cap.hold = h; h.captor = cap; lastCaptor = cap; continue; }
      setTimeout(() => { if (M.active) spawn(o); }, (o.delay || 0)*1000 + Math.random()*250);
    }
  }

  /* ---------- jefe: helicóptero ---------- */
  let bossPhase = 0;
  function bossStart(){
    bossPhase = 0; heli.g.visible = true; heli.alive = true; heli.dying = 0; heli.max = heli.hp = 80; heli.pts = 5000; heli.enable(true); api.giveAll('rifle', 150);
    heli.g.position.set(-60, 30, -280); heli.target.set(-6, 11, -238); heli.atkT = 3.5; audio.rotorLevel(1);
    bossBar(true, 1, 'HELICÓPTERO DE ATAQUE'); banner('¡HELICÓPTERO!', 'Te tiraron una AMETRALLADORA · cubrite cuando te apunte', 2.6); audio.music(2);
    setTimeout(() => { if (M.active && st && st.type === 'boss') startWave([{from: [-20, 0, -250], to: [-8.4, 0, -229.4], crouch: 1}, {from: [20, 0, -250], to: [9.4, 0, -233.4], crouch: 1}]); }, 5000);
  }
  function heliAttack(HL, dt, inRun){
    if (!HL.alive || HL.dying) return;
    if (!HL.atk) { HL.atkT -= dt; if (HL.atkT <= 0) { const type = Math.random() < (inRun ? .5 : .45) ? 'rockets' : 'gun'; HL.atk = {type, t: 0, tele: type === 'gun' ? 1.6 : 1.2, n: 0}; HL.ring.visible = true; audio.lock(); if (type === 'gun') banner('¡TE APUNTA!', inRun ? 'disparale rápido' : 'cubrite', .9); } return; }
    const A = HL.atk; A.t += dt;
    if (A.t < A.tele) { HL.ring.scale.setScalar(.3 - .18*A.t/A.tele); HL.ring.material.opacity = .5 + .5*Math.abs(Math.sin(A.t*14)); return; }
    HL.ring.visible = false;
    if (A.type === 'gun') { if (A.n === 0) { const mp = new THREE.Vector3(); HL.muz.getWorldPosition(mp); for (let i=0;i<6;i++) setTimeout(() => { tracer(mp, cam.pos.clone().add(V(rnd(-1.5, 1.5), rnd(-1, .5), 0))); enemyFlash(mp); audio.enemyShot(30, 0); }, i*70);
        const who = pickTgt(); if (camHidden(who)) { for (let i=0;i<8;i++) fx.sparkBurst(cam.pos.clone().add(V(rnd(-1.5, 1.5), -.3, -.6)), 5, 2); audio.ric(); } else player.hurt('¡TE AMETRALLÓ!', who); A.n = 1; }
      if (A.t > A.tele + .6) { HL.atk = null; HL.atkT = rnd(2.2, 3.6); } }
    else { if (A.n < 3 && A.t > A.tele + A.n*.55) { const mp = new THREE.Vector3(); HL.body.localToWorld(mp.set((A.n % 2 ? 1 : -1)*1.55, -.35, 1.1)); fireRocket(mp, inRun ? 9 : 13, true); A.n++; }
      if (A.n >= 3 && A.t > A.tele + 2) { HL.atk = null; HL.atkT = rnd(2.4, 3.8); } }
  }
  function updHeli(HL, dt){
    if (!HL.g.visible) return;
    HL.t += dt; HL.rotor.rotation.y += dt*28; HL.trot.rotation.x += dt*40; HL.beacon.material.opacity = (HL.t % 1) < .15 ? 1 : .1;
    if (HL.dying) { HL.dying += dt; HL.vel.y -= 9.81*dt*.6; HL.spin += dt*5; HL.g.rotation.y += HL.spin*dt; HL.g.position.addScaledVector(HL.vel, dt);
      HL.smokeT -= dt; if (HL.smokeT <= 0) { HL.smokeT = .05; fx.smoke(HL.g.position.clone(), 2.5, 3, V(0, 1, 0), 0x1d1b1a, .7); }
      if (HL.g.position.y < 1 && HL.dying < 99) { HL.dying = 99; HL.g.visible = false; explode(HL.g.position.clone().setY(1), 8, true); explode(HL.g.position.clone().add(V(2, 1, 1)), 6, false); M.cam.shake = 1.4; HL.alive = false; }
      return; }
    const d = tmpV.copy(HL.target).sub(HL.g.position); HL.vel.addScaledVector(d, dt*1.2).multiplyScalar(1 - dt*1.1); HL.g.position.addScaledVector(HL.vel, dt);
    const look = cam.pos.clone().sub(HL.g.position); const yaw = Math.atan2(look.x, look.z); HL.g.rotation.y = damp(HL.g.rotation.y, yaw - (HL.side || .9), 2, dt);
    const lv = HL.vel.clone().applyAxisAngle(up, -HL.g.rotation.y); HL.body.rotation.z = damp(HL.body.rotation.z, clamp(-lv.x*.05, -.4, .4), 3, dt); HL.body.rotation.x = damp(HL.body.rotation.x, clamp(lv.z*.04, -.3, .3), 3, dt);
    if (HL.hp < HL.max*.5) { HL.smokeT -= dt; if (HL.smokeT <= 0) { HL.smokeT = HL.hp < HL.max*.25 ? .06 : .15; fx.smoke(HL.body.localToWorld(V(0, .9, -1.5)), 1.6, 2.4, V(0, .6, 0), 0x222020, .6); } }
    audio.rotorLevel(clamp(30/(HL.g.position.distanceTo(cam.pos) + 5), .15, 1));
  }

  /* ---------- fin / game over ---------- */
  let contT = 0;
  function gameOver(){ player.dead = true; M.active = false; teleCount = 0; for (const E of enemies) E.ring.visible = false; heli.ring.visible = false; contT = 10; audio.music(0);
    banner('GAME OVER', 'Disparale a la pantalla para CONTINUAR', 99); api.toast('¿Continuar?'); }
  function cont(){ player.dead = false; player.lives = 5; player.score = Math.floor(player.score/2); q('.score').textContent = player.score.toLocaleString('es-AR'); updLives(); M.active = true; banner('¡CONTINUAR!', null, 1.2); audio.music(st && st.type === 'boss' ? 2 : 1); }
  function finish(win){
    M.active = false; audio.music(0); audio.rotorLevel(0); bossBar(false);
    const t = (performance.now() - player.t0)/1000, acc = player.shots ? player.hits/player.shots : 0;
    const bonus = Math.round(acc*5000) + player.lives*1000 + Math.max(0, Math.round((420 - t)*10));
    player.score += bonus; const s = player.score, rk = s > 40000 ? 'S' : s > 28000 ? 'A' : s > 18000 ? 'B' : s > 10000 ? 'C' : 'D';
    const r = q('.res'); r.style.display = 'block';
    r.innerHTML = `<h2>${win ? 'MISIÓN CUMPLIDA' : 'FIN'}</h2><div class="rk">${rk}</div>PUNTOS <b>${s.toLocaleString('es-AR')}</b><br>Bajas ${player.kills} · Headshots ${player.heads}<br>Precisión ${Math.round(acc*100)}% · Tiempo ${Math.floor(t/60)}:${String(Math.round(t % 60)).padStart(2, '0')}<br>Vidas perdidas ${player.hurtN}<br><small style="opacity:.7">Bono ${bonus.toLocaleString('es-AR')} · Disparale a la pantalla para jugar de nuevo</small>`;
    try { const best = +localStorage.getItem('fmtiro_best') || 0; if (s > best) { localStorage.setItem('fmtiro_best', s); r.innerHTML += '<br><b style="color:#7dff9a">¡NUEVO RÉCORD!</b>'; } else r.innerHTML += '<br><small>Récord: ' + best.toLocaleString('es-AR') + '</small>'; } catch(e) {}
    M.ended = true;
  }

  /* ---------- cámara lenta ---------- */
  let slowT = 0, slowK = 1;
  M.slowFor = (sec, k) => { slowT = sec; slowK = k; audio.slow(true); };

  /* ================= API ================= */
  M.start = () => {
    for (const E of enemies) scene.remove(E.root); enemies.length = 0; for (const P of projectiles) scene.remove(P.m); projectiles.length = 0;
    for (const B of M.barrels) { B.dead = false; B.hp = 2; if (!B.m.visible) { B.m.visible = true; H(B.m, 'barrel'); } }
    heli.g.visible = false; heli.alive = false; heli.dying = 0; heli.enable(false); heli.g.rotation.set(0, 0, 0); heli.spin = 0; heli.vel.set(0, 0, 0);
    Object.assign(player, {lives: 5, score: 0, combo: 0, inv: 0, shots: 0, hits: 0, heads: 0, kills: 0, hurtN: 0, dead: false, t0: performance.now()});
    q('.score').textContent = '0'; q('.combo').textContent = ''; q('.res').style.display = 'none'; bossBar(false); updLives(); teleCount = 0; M.ended = false;
    hud.style.display = 'block'; si = -1; M.active = true; slowT = 0; M.timeScale = 1; audio.music(1); api.giveAll('pistola');
    next();
  };
  M.skipTo = n => { for (const E of enemies) scene.remove(E.root); enemies.length = 0; si = n - 1; cam.pos.set(...(STAGES[n].peek || STAGES[n].pts[0])); next(); };
  M.heli = heli;
  M.stop = () => { M.active = false; hud.style.display = 'none'; audio.music(0); audio.rotorLevel(0); audio.slow(false); };
  M.onShot = () => { player.shots++; if (M.ended) { M.start(); return false; } if (player.dead) { cont(); return false; } return true; };
  M.onHitCount = () => { player.hits++; };
  M.canFire = () => M.duo ? !(M.coverOf && M.coverOf[api.curPlayer()]) && cam.coverK < .15 : cam.coverK < .15;
  M.groundAt = (x, z) => 0;
  M.update = (dt, t) => {
    // sombra sigue al jugador
    sun.target.position.copy(cam.pos).add(V(0, 0, -18)); sun.position.copy(sunDir).multiplyScalar(110).add(sun.target.position);
    explLight.intensity *= Math.exp(-dt*7);
    for (const f of fires) { f.life -= dt; const k = 1 - f.life/f.max; f.s.position.addScaledVector(f.v, dt); f.s.scale.setScalar(f.size*(.4 + k*1.2)); f.s.material.opacity = Math.max(0, 1 - k); if (f.life <= 0) scene.remove(f.s); }
    for (let i=fires.length-1;i>=0;i--) if (fires[i].life <= 0) fires.splice(i, 1);
    for (const tr of tracers) { tr.life -= dt; tr.l.material.opacity = Math.max(0, tr.life/.07); if (tr.life <= 0) { scene.remove(tr.l); tr.l.geometry.dispose(); } }
    for (let i=tracers.length-1;i>=0;i--) if (tracers[i].life <= 0) tracers.splice(i, 1);
    for (const f of flying) { f.life -= dt; f.v.y -= 9.81*dt; f.o.position.addScaledVector(f.v, dt); f.o.rotation.x += f.s.x*dt; f.o.rotation.y += f.s.y*dt; if (f.o.position.y < .1) { f.o.position.y = .1; f.v.multiplyScalar(.4); f.v.y = Math.abs(f.v.y)*.3; } }
    for (const B of M.barrels) if (B.burn > 0 && !B.dead) { B.burn -= dt; if (Math.random() < .3) fx.smoke(B.m.position.clone().add(V(0, .5, 0)), .4, 1, V(0, 1, 0), 0x333333, .5); if (B.burn <= 0) { B.dead = true; boom(B); } }
    if (!st) return;
    sT += dt; player.inv = Math.max(0, player.inv - dt); player.comboT -= dt; if (player.comboT <= 0 && player.combo) { player.combo = 0; q('.combo').textContent = ''; }
    if (player.dead) { contT -= dt; const b = q('.ban'); b.innerHTML = 'GAME OVER<small>Disparale a la pantalla para CONTINUAR · ' + Math.max(0, Math.ceil(contT)) + '</small>'; b.classList.add('on'); if (contT <= 0) { player.dead = false; finish(false); } }
    // cámara lenta
    if (slowT > 0) { slowT -= dt/Math.max(.05, M.timeScale); M.timeScale = damp(M.timeScale, slowK, 6, dt/Math.max(.05, M.timeScale)); if (slowT <= 0) audio.slow(false); }
    else M.timeScale = damp(M.timeScale, 1, 4, dt/Math.max(.05, M.timeScale));
    q('.slow').style.opacity = clamp((1 - M.timeScale)*1.4, 0, 1); renderer.domElement.style.filter = M.timeScale < .85 ? 'saturate(.55) contrast(1.12)' : '';
    // etapas
    const ty = st.type;
    let wantPos = null, coverAllowed = false;
    if (ty === 'intro') { wantPos = V(...st.pos); if (sT > st.dur) next(); }
    else if (ty === 'move' || ty === 'run') {
      st.u = Math.min(1, st.u + st.speed*dt/st.len); wantPos = st.curve.getPointAt(st.u);
      cam.bob += dt*st.speed*1.9; wantPos.y += Math.sin(cam.bob*2)*.035; wantPos.x += Math.sin(cam.bob)*.025;
      if (st.look === 'path') { const a = st.curve.getPointAt(Math.min(1, st.u + .04)); setLook(a.setY(1.55)); }
      if (ty === 'run') runEvents(dt);
      if (st.u >= 1) next(); }
    else if (ty === 'fight' || ty === 'boss') {
      coverAllowed = M.active; const peek = V(...st.peek), cov = V(...st.cover);
      wantPos = peek.lerp(cov, cam.coverK);
      if (ty === 'fight' && M.active) {
        if (wave < 0 || (!waveAlive() && waveDelay <= 0 && wave < st.waves.length)) { if (wave >= 0 && wave + 1 >= st.waves.length) { banner('¡DESPEJADO!', null, 1); wave = 99; waveDelay = 1.4; } else { wave++; waveDelay = 1.1; startWave(st.waves[wave]); } }
        if (!waveAlive()) waveDelay -= dt; if (wave === 99 && waveDelay <= 0) next(); }
      if (ty === 'boss') { heliBoss(dt); } }
    if (wantPos) cam.pos.copy(wantPos);
    // cobertura (bajar el celu o mantener CUBRIRSE)
    const wantCover = coverAllowed && M.coverIn;
    cam.coverK = damp(cam.coverK, wantCover ? 1 : 0, wantCover ? 10 : 12, dt/Math.max(.05, M.timeScale));
    const cv = q('.cov'); cv.style.opacity = cam.coverK > .6 && !M.duo ? 1 : 0; cv.textContent = api.reloading() ? 'A CUBIERTO · RECARGANDO' : 'A CUBIERTO';
    if (!M.duo && (cam.coverK > .6 || (!coverAllowed && M.coverIn))) api.coverReload();
    // mirar hacia el objetivo
    const dl = lookP.clone().sub(cam.pos); const yaw = Math.atan2(dl.x, -dl.z), pitch = Math.atan2(dl.y, Math.hypot(dl.x, dl.z));
    let dy = yaw - cam.yaw; while (dy > Math.PI) dy -= 2*Math.PI; while (dy < -Math.PI) dy += 2*Math.PI;
    cam.yaw += dy*(1 - Math.exp(-dt*(ty === 'run' ? 3 : 2.4))); cam.pitch = damp(cam.pitch, pitch, 2.4, dt);
    cam.shake = Math.max(0, cam.shake - dt*2.2);
    // enemigos y proyectiles
    for (const E of enemies) updEnemy(E, dt);
    for (const E of enemies) if (E.kind === 'hostage' && E.captor && !E.captor.dead) { const c = E.captor; c.root.position.copy(E.root.position).add(V(.42, 0, -.32).applyAxisAngle(up, E.root.rotation.y)); c.root.rotation.y = E.root.rotation.y; if (c.state === 'run') c.state = E.state === 'held' ? 'idle' : 'run'; }
    for (const P of projectiles) { if (P.done) continue;
      if (P.kind === 'grenade') { P.fuse -= dt; P.bl.material.opacity = (P.fuse % .4) < .2 ? 1 : .2; if (P.m.position.y > .06) { P.v.y -= 9.81*dt; P.m.position.addScaledVector(P.v, dt); P.m.rotation.x += dt*9; } else { P.m.position.y = .06; P.v.set(0, 0, 0); }
        if (P.fuse <= 0) { P.done = true; scene.remove(P.m); unhit(P.m); explode(P.m.position.clone(), 3.5, true); if (P.m.position.distanceTo(cam.pos.clone().setY(0)) < 10) player.hurt('¡GRANADA!'); } }
      else { P.m.position.addScaledVector(P.v, dt); P.smokeT -= dt; if (P.smokeT <= 0) { P.smokeT = .03; fx.smoke(P.m.position.clone(), .4, 1.2, V(0, .2, 0), 0xcfcfcf, .5); }
        if (P.m.position.distanceTo(cam.pos) < 1.3) { P.done = true; scene.remove(P.m); P.m.traverse(x => unhit(x));
          if (camHidden(P.who)) { explode(cam.pos.clone().add(V(0, -.2, -1.6)), 1, false, true); } else { explode(cam.pos.clone().add(V(0, -.3, -2.2)), 1, false, true); player.hurt('¡COHETE!', P.who); } } } }
    for (let i=projectiles.length-1;i>=0;i--) if (projectiles[i].done) projectiles.splice(i, 1);
    updHeli(heli, dt);
  };

  function runEvents(dt){
    // helicóptero que aparece en la corrida: todo se pone en cámara lenta y hay que llenarlo de tiros
    const u = st.u;
    if (runHeliPhase === 0 && u > .14) { runHeliPhase = 1; heli.g.visible = true; heli.alive = true; heli.dying = 0; heli.max = heli.hp = 32; heli.pts = 3000; heli.enable(true); heli.g.position.copy(cam.pos).add(V(45, 22, -60)); heli.side = .6; audio.rotorLevel(.8); audio.music(2); }
    if (runHeliPhase === 1) { heli.target.copy(cam.pos).add(V(12, 7.5, -24)); if (heli.g.position.distanceTo(heli.target) < 9) { runHeliPhase = 2; M.slowFor(10, .3); banner('¡CÁMARA LENTA!', 'Llenalo de tiros antes de que te liquide', 1.8); bossBar(true, 1, 'HELICÓPTERO'); heli.atkT = 1.5; } }
    if (runHeliPhase === 2) { heli.target.copy(cam.pos).add(V(10 + Math.sin(sT)*3, 7 + Math.sin(sT*.7)*1.5, -22)); heliAttack(heli, dt, true);
      if (heli.dying) runHeliPhase = 4; else if (slowT <= 0) { runHeliPhase = 3; heli.ring.visible = false; heli.atk = null; bossBar(false); banner('SE ESCAPÓ…', 'Va a volver', 1.4); heli.enable(false); } }
    if (runHeliPhase === 3) { heli.target.copy(cam.pos).add(V(60, 35, -120)); if (heli.g.position.distanceTo(cam.pos) > 90) { heli.g.visible = false; heli.alive = false; runHeliPhase = 5; audio.rotorLevel(0); } }
    if (runHeliPhase === 4 && !heli.alive) runHeliPhase = 5;
  }
  function heliBoss(dt){
    if (!heli.alive) { if (sT > 2 && !M.ended && bossPhase !== 9) { bossPhase = 9; setTimeout(() => { if (st && st.type === 'boss') next(); }, 3500); } return; }
    const k = heli.hp/heli.max, t = sT;
    heli.target.set(Math.sin(t*.35)*(k < .5 ? 16 : 11), 10 + Math.sin(t*.6)*3 - (k < .5 ? 2 : 0), -236 + Math.cos(t*.27)*6);
    if (M.active) heliAttack(heli, dt, false);
    if (k < .5 && bossPhase === 0) { bossPhase = 1; banner('¡ESTÁ DAÑADO!', 'seguí dándole', 1.2); startWave([{from: [-24, 0, -255], to: [-9.6, 0, -228.6], crouch: 1}, {type: 'rpg', from: [22, 0, -255], to: [10.6, 0, -232.6], crouch: 1, wait: 1}]); }
  }

  updLives();
  return M;
}
