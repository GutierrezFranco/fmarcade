import * as THREE from 'three';
import { Sky } from 'three/examples/jsm/objects/Sky.js';
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const rnd = (a, b) => a + Math.random()*(b - a);

/* ---------- utilidades de texturas procedurales ---------- */
function cnv(w, h){ const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function tex(c, rep, srgb){ const t = new THREE.CanvasTexture(c); if (srgb !== false) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } return t; }
function normalFrom(hc, strength){ // mapa de normales a partir de un canvas de alturas (gris)
  const w = hc.width, h = hc.height, src = hc.getContext('2d').getImageData(0, 0, w, h).data;
  const out = cnv(w, h), og = out.getContext('2d'), id = og.createImageData(w, h), d = id.data;
  const H = (x, y) => src[(((y + h) % h)*w + ((x + w) % w))*4]/255;
  for (let y=0;y<h;y++) for (let x=0;x<w;x++){
    const dx = (H(x+1,y) - H(x-1,y))*strength, dy = (H(x,y+1) - H(x,y-1))*strength;
    let nx = -dx, ny = -dy, nz = 1; const l = Math.hypot(nx, ny, nz); nx/=l; ny/=l; nz/=l;
    const i = (y*w + x)*4; d[i] = (nx*.5+.5)*255; d[i+1] = (ny*.5+.5)*255; d[i+2] = (nz*.5+.5)*255; d[i+3] = 255;
  }
  og.putImageData(id, 0, 0); return out;
}
function speckle(g, w, h, n, cols, rmin, rmax, a0, a1){ for (let i=0;i<n;i++){ g.globalAlpha = rnd(a0 || .2, a1 || .7); g.fillStyle = cols[Math.random()*cols.length|0]; g.beginPath(); g.arc(Math.random()*w, Math.random()*h, rnd(rmin, rmax), 0, 6.283); g.fill(); } g.globalAlpha = 1; }
function noiseCanvas(w, h, base, cols, n, rmax){ const c = cnv(w, h), g = c.getContext('2d'); g.fillStyle = base; g.fillRect(0, 0, w, h); speckle(g, w, h, n, cols, .4, rmax); return c; }

function gravel(){
  const S = 1024, c = cnv(S, S), g = c.getContext('2d'), hc = cnv(S, S), hg = hc.getContext('2d');
  g.fillStyle = '#7d6c52'; g.fillRect(0, 0, S, S); hg.fillStyle = '#000'; hg.fillRect(0, 0, S, S);
  speckle(g, S, S, 20000, ['#6a5a43','#8e7c60','#5c4e3a','#9b8a6c'], .5, 2.2, .3, .7);
  const cols = ['#9a9187','#857c71','#b0a89c','#6f675e','#a08a6c','#8b7355','#c2b8a8','#5d564e'];
  for (let i=0;i<9000;i++){
    const x = Math.random()*S, y = Math.random()*S, r = rnd(1.5, 6.5)*(Math.random() < .08 ? 1.8 : 1), e = rnd(.6, 1), a = Math.random()*3.14;
    for (const [ox, oy] of [[0,0],[S,0],[-S,0],[0,S],[0,-S]]) {
      const X = x + ox, Y = y + oy; if (X < -20 || X > S+20 || Y < -20 || Y > S+20) continue;
      g.save(); g.translate(X + r*.35, Y + r*.35); g.rotate(a); g.scale(1, e); g.fillStyle = 'rgba(30,22,14,.45)'; g.beginPath(); g.arc(0, 0, r, 0, 6.283); g.fill(); g.restore();
      g.save(); g.translate(X, Y); g.rotate(a); g.scale(1, e);
      const gr = g.createRadialGradient(-r*.35, -r*.35, r*.1, 0, 0, r); const cc = cols[i % cols.length]; gr.addColorStop(0, '#e8e2d8'); gr.addColorStop(.25, cc); gr.addColorStop(1, '#3f3830');
      g.fillStyle = gr; g.beginPath(); g.arc(0, 0, r, 0, 6.283); g.fill(); g.restore();
      hg.save(); hg.translate(X, Y); hg.rotate(a); hg.scale(1, e); const hr = hg.createRadialGradient(0, 0, 0, 0, 0, r); hr.addColorStop(0, '#fff'); hr.addColorStop(1, '#000'); hg.fillStyle = hr; hg.beginPath(); hg.arc(0, 0, r, 0, 6.283); hg.fill(); hg.restore();
    }
  }
  return {map: tex(c, [70, 70]), normal: tex(normalFrom(hc, 3), [70, 70], false)};
}

export function buildMaterials(L){
  const M = {};
  const stip = normalFrom(noiseCanvas(256, 256, '#808080', ['#ffffff','#000000'], 5000, 1.3), 1.6);
  const brush = (() => { const c = cnv(256, 256), g = c.getContext('2d'); g.fillStyle = '#808080'; g.fillRect(0,0,256,256); for (let i=0;i<500;i++){ g.strokeStyle = Math.random() < .5 ? 'rgba(255,255,255,.15)' : 'rgba(0,0,0,.15)'; g.beginPath(); const y = Math.random()*256; g.moveTo(0, y); g.lineTo(256, y + rnd(-1,1)); g.stroke(); } return normalFrom(c, .8); })();
  const stipT = tex(stip, [6, 6], false), brushT = tex(brush, [2, 2], false);
  M.polymer = new THREE.MeshStandardMaterial({color: 0x17181a, roughness: .72, metalness: .02, normalMap: brushT, normalScale: new THREE.Vector2(.15, .15)});
  M.polymerStip = new THREE.MeshStandardMaterial({color: 0x161719, roughness: .88, metalness: 0, normalMap: stipT, normalScale: new THREE.Vector2(.9, .9)});
  M.nitride = new THREE.MeshStandardMaterial({color: 0x1d1f22, roughness: .38, metalness: .85, normalMap: brushT, normalScale: new THREE.Vector2(.25, .25)});
  M.blued = new THREE.MeshPhysicalMaterial({color: 0x15171c, roughness: .26, metalness: .92, clearcoat: .4, clearcoatRoughness: .2});
  M.barrelSteel = new THREE.MeshStandardMaterial({color: 0x2a2c30, roughness: .3, metalness: .95});
  M.steelBright = new THREE.MeshStandardMaterial({color: 0x9a9da3, roughness: .22, metalness: 1});
  M.anod = new THREE.MeshStandardMaterial({color: 0x202226, roughness: .55, metalness: .55, normalMap: brushT, normalScale: new THREE.Vector2(.1, .1)});
  M.anodMatte = new THREE.MeshStandardMaterial({color: 0x1a1b1d, roughness: .7, metalness: .4, side: THREE.DoubleSide});
  M.fde = new THREE.MeshStandardMaterial({color: 0x8a7656, roughness: .8, metalness: 0, normalMap: stipT, normalScale: new THREE.Vector2(.3, .3)});
  M.rubber = new THREE.MeshStandardMaterial({color: 0x0e0e0f, roughness: .95});
  M.dark = new THREE.MeshStandardMaterial({color: 0x0a0a0b, roughness: .6, metalness: .5});
  M.bore = new THREE.MeshBasicMaterial({color: 0x030303});
  M.white = new THREE.MeshBasicMaterial({color: 0xf4f4ee});
  M.brassBright = new THREE.MeshStandardMaterial({color: 0xd8b25a, metalness: 1, roughness: .2});
  M.lens = new THREE.MeshPhysicalMaterial({color: 0x8fb0d0, metalness: 0, roughness: .02, transparent: true, opacity: .1, clearcoat: 1, depthWrite: false});
  const wd = L.wood;
  M.walnut = new THREE.MeshPhysicalMaterial({map: wd.map, roughnessMap: wd.rough, bumpMap: wd.bump, bumpScale: 1.5, color: 0x7a4a2a, roughness: .55, clearcoat: .6, clearcoatRoughness: .25});
  M.walnutDark = new THREE.MeshStandardMaterial({color: 0x2a170c, roughness: .8});
  M.brass = new THREE.MeshStandardMaterial({color: 0xc99a45, metalness: 1, roughness: .28});
  M.hull = new THREE.MeshStandardMaterial({color: 0xa31d18, roughness: .55});
  return M;
}

/* ---------- mundo ---------- */
export function buildWorld(renderer, scene, L, Q){
  const W = {targets: [], hittables: [], updaters: [], flags: []};
  const hit = (m, kind, t) => { m.userData.kind = kind; if (t) m.userData.t = t; W.hittables.push(m); return m; };

  // cielo físico + luz solar + entorno HDR (reflejos e iluminación reales)
  const sky = new Sky(); sky.scale.setScalar(4500); scene.add(sky);
  const su = sky.material.uniforms; su.turbidity.value = 2.6; su.rayleigh.value = 2.4; su.mieCoefficient.value = .004; su.mieDirectionalG.value = .82;
  const sunDir = new THREE.Vector3().setFromSphericalCoords(1, THREE.MathUtils.degToRad(90 - 32), THREE.MathUtils.degToRad(325));
  su.sunPosition.value.copy(sunDir);
  const pm = new THREE.PMREMGenerator(renderer);
  if (L.hdr) { const env = pm.fromEquirectangular(L.hdr).texture; scene.environment = env; scene.environmentIntensity = .75; }
  else { const sc = new THREE.Scene(); sc.add(sky.clone()); scene.environment = pm.fromScene(sc).texture; }
  scene.fog = new THREE.FogExp2(0xbfd0de, .0021);
  const hemi = new THREE.HemisphereLight(0xcfe2ff, 0x5a4a35, .25); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff1dc, 3.8); sun.position.copy(sunDir).multiplyScalar(200).add(new THREE.Vector3(0, 0, -60));
  sun.castShadow = Q >= 1; sun.shadow.mapSize.set(Q >= 2 ? 4096 : 2048, Q >= 2 ? 4096 : 2048);
  Object.assign(sun.shadow.camera, {left: -85, right: 85, top: 105, bottom: -105, near: 20, far: 600}); sun.shadow.bias = -.0004; sun.shadow.normalBias = .03;
  sun.target.position.set(0, 0, -60); scene.add(sun, sun.target);
  W.sun = sun;

  // suelo: pasto real + pista de grava con relieve
  const grassTex = L.grass; grassTex.wrapS = grassTex.wrapT = THREE.RepeatWrapping; grassTex.repeat.set(120, 120); grassTex.colorSpace = THREE.SRGBColorSpace; grassTex.anisotropy = 8;
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(1600, 1600, 1, 1), new THREE.MeshStandardMaterial({map: grassTex, color: 0x9aa070, roughness: 1}));
  ground.rotation.x = -Math.PI/2; ground.receiveShadow = true; scene.add(ground); hit(ground, 'grass');
  const gv = gravel();
  const laneMat = new THREE.MeshStandardMaterial({map: gv.map, normalMap: gv.normal, normalScale: new THREE.Vector2(1.2, 1.2), roughness: .97});
  const lane = new THREE.Mesh(new THREE.PlaneGeometry(20, 212), laneMat); lane.rotation.x = -Math.PI/2; lane.position.set(0, .01, -103); lane.receiveShadow = true; scene.add(lane); hit(lane, 'dirt');
  gv.map.repeat.set(7, 72); gv.normal.repeat.set(7, 72);

  // bermas laterales y de fondo con tierra y pasto
  const bermMat = new THREE.MeshStandardMaterial({map: grassTex.clone(), color: 0x8c8a62, roughness: 1});
  bermMat.map.repeat.set(30, 3);
  function berm(len, h, top, bottom){ const s = new THREE.Shape([new THREE.Vector2(-bottom/2, 0), new THREE.Vector2(bottom/2, 0), new THREE.Vector2(top/2, h), new THREE.Vector2(-top/2, h)]);
    const g = new THREE.ExtrudeGeometry(s, {depth: len, bevelEnabled: false, steps: 1}); const p = g.attributes.position; for (let i=0;i<p.count;i++) if (p.getY(i) > .1) p.setY(i, p.getY(i) + rnd(-.25, .25)); g.computeVertexNormals(); return g; }
  for (const sx of [-1, 1]) { const b = new THREE.Mesh(berm(205, 4.2, 3, 12), bermMat); b.position.set(sx*19, 0, -2); b.rotation.y = Math.PI; b.castShadow = b.receiveShadow = true; scene.add(b); hit(b, 'berm'); }
  { const b = new THREE.Mesh(berm(60, 13, 8, 34), bermMat); b.rotation.y = Math.PI/2; b.position.set(-30, 0, -228); b.castShadow = b.receiveShadow = true; scene.add(b); hit(b, 'berm'); }

  // colinas lejanas
  { const g = new THREE.PlaneGeometry(2400, 2400, 120, 120); g.rotateX(-Math.PI/2); const p = g.attributes.position;
    for (let i=0;i<p.count;i++){ const x = p.getX(i), z = p.getZ(i), d = Math.hypot(x, z + 100); const k = THREE.MathUtils.smoothstep(d, 260, 700); p.setY(i, k*(40*Math.sin(x*.004) + 30*Math.cos(z*.005 + 1) + 25*Math.sin((x + z)*.009) + 55) - 1); }
    g.computeVertexNormals(); const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({map: grassTex.clone(), color: 0x7f8f5a, roughness: 1})); m.material.map.repeat.set(200, 200); m.receiveShadow = false; scene.add(m); }

  // árboles (pinos y frondosos) instanciados
  { const pine = [], leafy = [];
    const pg = [new THREE.CylinderGeometry(.18, .32, 4, 7).translate(0, 2, 0)];
    for (let i=0;i<5;i++) { const c = new THREE.ConeGeometry(2.6 - i*.42, 3.2, 14, 3); const p = c.attributes.position; for (let j=0;j<p.count;j++) if (p.getY(j) < 1.5) { const k = rnd(.8, 1.25); p.setX(j, p.getX(j)*k); p.setZ(j, p.getZ(j)*k); p.setY(j, p.getY(j) - rnd(0, .35)); } pg.push(c.translate(0, 3.2 + i*1.8, 0)); }
    const lg = [new THREE.CylinderGeometry(.22, .38, 4.5, 7).translate(0, 2.25, 0)];
    for (let i=0;i<7;i++) { const s = new THREE.IcosahedronGeometry(rnd(1.6, 2.4), 2); const p = s.attributes.position; for (let j=0;j<p.count;j++) p.setXYZ(j, p.getX(j)*rnd(.85,1.15), p.getY(j)*rnd(.8,1.1), p.getZ(j)*rnd(.85,1.15)); s.translate(rnd(-1.6,1.6), rnd(4.8,7.5), rnd(-1.6,1.6)); lg.push(s); }
    const colorize = (geos, trunkCol, leafCol) => geos.map((g, i) => { g = g.index ? g.toNonIndexed() : g; const n = g.attributes.position.count, c = new Float32Array(n*3), col = new THREE.Color(i === 0 ? trunkCol : leafCol); for (let j=0;j<n;j++){ const v = i === 0 ? 1 : rnd(.75, 1.15); c[j*3] = col.r*v; c[j*3+1] = col.g*v; c[j*3+2] = col.b*v; } g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.deleteAttribute('uv'); g.computeVertexNormals(); return g; });
    const pineG = mergeGeometries(colorize(pg, 0x4a3524, 0x22381f)), leafG = mergeGeometries(colorize(lg, 0x4d3a2a, 0x3d5525));
    const mat = new THREE.MeshStandardMaterial({vertexColors: true, roughness: .95});
    const N = Q >= 2 ? 220 : 120, pI = new THREE.InstancedMesh(pineG, mat, N), lI = new THREE.InstancedMesh(leafG, mat, N);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), pos = new THREE.Vector3();
    for (let i=0;i<N;i++) for (const I of [pI, lI]) {
      let x, z; do { x = rnd(-160, 160); z = rnd(40, -330); } while (Math.abs(x) < 28 && z > -250);
      const k = rnd(.8, 1.7); q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rnd(0, 6.28)); sc.set(k, k*rnd(.85, 1.25), k); pos.set(x, 0, z);
      m4.compose(pos, q, sc); I.setMatrixAt(i, m4);
    }
    pI.castShadow = lI.castShadow = Q >= 2; scene.add(pI, lI); }

  // pasto 3D con viento (alrededor de la pista)
  W.grassU = {time: {value: 0}, wind: {value: 1}};
  if (Q >= 1) {
    const bl = new THREE.PlaneGeometry(.045, .32, 1, 4); const bp = bl.attributes.position;
    for (let i=0;i<bp.count;i++){ const y = bp.getY(i) + .16; bp.setY(i, y); bp.setX(i, bp.getX(i)*(1 - y/.32*.9)); }
    bl.computeVertexNormals();
    const gm = new THREE.MeshStandardMaterial({color: 0x6f8a3c, roughness: .9, side: THREE.DoubleSide});
    gm.onBeforeCompile = sh => { sh.uniforms.time = W.grassU.time; sh.uniforms.wind = W.grassU.wind;
      sh.vertexShader = 'uniform float time; uniform float wind;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
        vec4 ip = instanceMatrix * vec4(0.,0.,0.,1.); float hh = position.y / .32;
        transformed.x += sin(time*1.7 + ip.x*.35 + ip.z*.27) * .09 * hh * hh * wind;
        transformed.z += cos(time*1.3 + ip.z*.4) * .03 * hh * hh * wind;`); };
    const N = Q >= 2 ? 60000 : 22000, gi = new THREE.InstancedMesh(bl, gm, N), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), pos = new THREE.Vector3(), col = new THREE.Color();
    for (let i=0;i<N;i++){
      let x, z; const sd = Math.random() < .5 ? -1 : 1; if (Math.random() < .72) { x = sd*rnd(9.7, 13.6); z = rnd(-2.5, -205); } else { x = sd*rnd(25.5, 60); z = rnd(10, -200); }
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rnd(0, 6.28)); const k = rnd(.6, 1.5); sc.set(k, k*rnd(.7, 1.4), k); pos.set(x, 0, z);
      m4.compose(pos, q, sc); gi.setMatrixAt(i, m4); col.setHSL(rnd(.2, .27), rnd(.35, .55), rnd(.22, .4)); gi.setColorAt(i, col);
    }
    scene.add(gi);
  }

  // puesto de tiro techado
  const conc = tex(noiseCanvas(512, 512, '#9a9893', ['#8a8883','#aaa8a2','#7d7b76','#b5b3ad'], 9000, 2.2), [3, 3]);
  const concMat = new THREE.MeshStandardMaterial({map: conc, roughness: .95});
  { const pad = new THREE.Mesh(new THREE.BoxGeometry(12, .12, 5), concMat); pad.position.set(0, .06, .3); pad.receiveShadow = true; scene.add(pad); hit(pad, 'concrete'); }
  const steelMat = new THREE.MeshStandardMaterial({color: 0x5b6168, roughness: .5, metalness: .7});
  for (const [x, z] of [[-5.8, 2.6], [5.8, 2.6], [-5.8, -1.9], [5.8, -1.9]]) { const p = new THREE.Mesh(new THREE.BoxGeometry(.18, 3.3, .18), steelMat); p.position.set(x, 1.65, z); p.castShadow = true; scene.add(p); }
  { const rc = cnv(64, 512), rg = rc.getContext('2d'); for (let y=0;y<512;y++){ const v = 140 + 60*Math.sin(y/512*Math.PI*24); rg.fillStyle = `rgb(${v},${v},${v + 4})`; rg.fillRect(0, y, 64, 1); }
    const rn = tex(normalFrom(rc, 2.5), [1, 1], false), roof = new THREE.Mesh(new THREE.BoxGeometry(12.4, .05, 5.4), new THREE.MeshStandardMaterial({color: 0x9aa1a8, metalness: .8, roughness: .4, normalMap: rn}));
    roof.position.set(0, 3.32, .35); roof.rotation.x = -.04; roof.castShadow = true; scene.add(roof); }
  for (const x of [-5.8, 5.8]) { const w = new THREE.Mesh(new THREE.BoxGeometry(.06, 2.4, 4.4), new THREE.MeshStandardMaterial({map: L.wood.map, color: 0xb08a62, roughness: .8})); w.position.set(x, 1.2, .35); w.castShadow = w.receiveShadow = true; scene.add(w); }
  // mesa, bolsas de arena, cajas de munición
  const tableMat = new THREE.MeshStandardMaterial({map: L.wood.map, roughnessMap: L.wood.rough, color: 0xc19a6b, roughness: .7});
  { const t = new THREE.Mesh(new THREE.BoxGeometry(1.8, .05, .75), tableMat); t.position.set(0, .82, -.8); t.castShadow = t.receiveShadow = true; scene.add(t);
    for (const x of [-.82, .82]) for (const z of [-.45, -1.05]) { const l = new THREE.Mesh(new THREE.BoxGeometry(.06, .8, .06), tableMat); l.position.set(x, .41, z); l.castShadow = true; scene.add(l); } }
  const sandTex = tex(noiseCanvas(256, 256, '#8c7c5c', ['#7a6b4e','#9c8c6c','#6d5f45'], 4000, 1.4), [2, 1]);
  for (const [x, z, r] of [[-.55, -.95, .2], [.55, -.95, -.15]]) { const s = new THREE.Mesh(new THREE.CapsuleGeometry(.08, .22, 6, 12), new THREE.MeshStandardMaterial({map: sandTex, roughness: 1})); s.rotation.set(0, r, Math.PI/2); s.scale.set(1, 1, .7); s.position.set(x, .9, z); s.castShadow = true; scene.add(s); }
  { const bt = cnv(256, 128), bg = bt.getContext('2d'); bg.fillStyle = '#2f4f2a'; bg.fillRect(0, 0, 256, 128); bg.fillStyle = '#e8d9a0'; bg.font = '900 34px Arial'; bg.fillText('9mm LUGER', 18, 54); bg.font = '700 22px Arial'; bg.fillText('50 CARTRIDGES · 124 GR FMJ', 14, 92);
    const bm = new THREE.MeshStandardMaterial({map: tex(bt), roughness: .8}); for (const [x, z] of [[.15, -.62], [.3, -.66]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(.13, .05, .08), bm); b.position.set(x, .87, z); b.rotation.y = rnd(-.3, .3); b.castShadow = true; scene.add(b); } }

  // carteles de distancia
  function sign(txt, x, z){ const c = cnv(256, 128), g = c.getContext('2d'); g.fillStyle = '#f0efe8'; g.fillRect(0, 0, 256, 128); g.strokeStyle = '#1f1f1f'; g.lineWidth = 10; g.strokeRect(5, 5, 246, 118); g.fillStyle = '#1a1a1a'; g.font = '900 72px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, 128, 68);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1.1, .55), new THREE.MeshStandardMaterial({map: tex(c), roughness: .8})); m.position.set(x, 1, z); m.castShadow = true; scene.add(m);
    const p = new THREE.Mesh(new THREE.BoxGeometry(.07, .8, .07), tableMat); p.position.set(x, .4, z - .04); p.castShadow = true; scene.add(p); }
  for (const d of [7, 10, 15, 25, 50, 100, 150, 200]) sign(d + ' m', 12.2, -d);

  // banderas de viento
  function flag(x, z){ const pole = new THREE.Mesh(new THREE.CylinderGeometry(.03, .04, 4.5, 8), steelMat); pole.position.set(x, 2.25, z); pole.castShadow = true; scene.add(pole);
    const fg = new THREE.PlaneGeometry(1.2, .55, 12, 4); fg.translate(.6, 0, 0); const base = fg.attributes.position.array.slice();
    const fm = new THREE.Mesh(fg, new THREE.MeshStandardMaterial({color: 0xe0522c, roughness: .8, side: THREE.DoubleSide})); fm.position.set(x, 4.15, z); fm.castShadow = true; scene.add(fm);
    W.flags.push({m: fm, g: fg, base}); }
  flag(13.5, -25); flag(-13.5, -100); flag(13.5, -175);

  /* ---------- blancos ---------- */
  const lumber = new THREE.MeshStandardMaterial({map: L.wood.map, color: 0xd9b88a, roughness: .85});
  const paintSteel = () => { const c = cnv(256, 256), g = c.getContext('2d'); g.fillStyle = '#eeebe2'; g.fillRect(0, 0, 256, 256); speckle(g, 256, 256, 400, ['#d6d2c6','#fbf9f2','#c9c4b6'], 1, 3); const t = tex(c); t.userData = {c, g}; return t; };
  const frameSteel = new THREE.MeshStandardMaterial({color: 0x3e4247, roughness: .6, metalness: .7});

  // siluetas de papel IPSC sobre cartón
  function ipscZone(u, v){ const x = u, y = 1 - v;
    const head = x > .36 && x < .64 && y > .02 && y < .2, body = y >= .2 && y < .985 && x > .06 + (y < .3 ? (.3 - y)*1.8 : 0) && x < .94 - (y < .3 ? (.3 - y)*1.8 : 0);
    if (!head && !body) return 0;
    if ((x > .43 && x < .57 && y > .07 && y < .14) || (x > .36 && x < .64 && y > .3 && y < .62)) return 5;
    if ((x > .25 && x < .75 && y > .22 && y < .8) || head) return 3; return 1; }
  function ipscTex(){ const c = cnv(360, 540), g = c.getContext('2d');
    g.fillStyle = '#b8936a'; g.fillRect(0, 0, 360, 540); speckle(g, 360, 540, 1600, ['#a7825a','#c9a57a','#9c7a54'], .5, 1.3);
    g.strokeStyle = 'rgba(120,90,60,.35)'; for (let x=0;x<360;x+=9){ g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 540); g.stroke(); }
    const P = (u, v) => [u*360, v*540];
    g.fillStyle = '#c9a476'; g.strokeStyle = '#4a3520'; g.lineWidth = 2;
    g.beginPath(); g.rect(...P(.36, .02), .28*360, .18*540); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(...P(.24, .2)); g.lineTo(...P(.76, .2)); g.lineTo(...P(.94, .3)); g.lineTo(...P(.94, .985)); g.lineTo(...P(.06, .985)); g.lineTo(...P(.06, .3)); g.closePath(); g.fill(); g.stroke();
    g.setLineDash([6, 5]); g.strokeStyle = 'rgba(74,53,32,.75)'; g.lineWidth = 1.6;
    g.strokeRect(.25*360, .22*540, .5*360, .58*540); g.strokeRect(.36*360, .3*540, .28*360, .32*540); g.strokeRect(.43*360, .07*540, .14*360, .07*540); g.setLineDash([]);
    g.fillStyle = 'rgba(74,53,32,.6)'; g.font = '700 24px Arial'; g.textAlign = 'center'; g.fillText('A', 180, .48*540); g.fillText('C', .31*360, .72*540); g.fillText('D', .14*360, .92*540);
    const t = tex(c); t.userData = {c, g}; return t; }
  function ipsc(x, d){
    const grp = new THREE.Group(); grp.position.set(x, 0, -d); scene.add(grp);
    for (const sx of [-1, 1]) { const p = new THREE.Mesh(new THREE.BoxGeometry(.045, 1.9, .045), lumber); p.position.set(sx*.33, .95, 0); p.castShadow = p.receiveShadow = true; grp.add(p); hit(p, 'wood'); }
    const t = ipscTex(), face = new THREE.Mesh(new THREE.BoxGeometry(.6, .9, .004), [lumber, lumber, lumber, lumber, new THREE.MeshStandardMaterial({map: t, roughness: .95}), new THREE.MeshStandardMaterial({color: 0xa88560, roughness: .95})]);
    face.position.set(0, 1.42, .025); face.castShadow = face.receiveShadow = true; grp.add(face);
    const T = {kind: 'paper', name: 'Silueta IPSC ' + d + ' m', d, face, tex: t, zone: ipscZone, wob: 0, wv: 0, holes: []};
    hit(face, 'paper', T); W.targets.push(T);
    W.updaters.push(dt => { T.wv += (-T.wob*60 - T.wv*5)*dt; T.wob += T.wv*dt; face.rotation.x = T.wob*.05; });
  }
  ipsc(-2.4, 7); ipsc(2.2, 10); ipsc(-4.4, 15); ipsc(4.6, 25);
  // blanco de anillos a 25 m
  { const grp = new THREE.Group(); grp.position.set(-1, 0, -25); scene.add(grp);
    for (const sx of [-1, 1]) { const p = new THREE.Mesh(new THREE.BoxGeometry(.045, 1.9, .045), lumber); p.position.set(sx*.33, .95, 0); p.castShadow = true; grp.add(p); hit(p, 'wood'); }
    const c = cnv(512, 512), g = c.getContext('2d'); g.fillStyle = '#f2efe6'; g.fillRect(0, 0, 512, 512);
    g.fillStyle = '#111'; g.beginPath(); g.arc(256, 256, 160, 0, 6.283); g.fill();
    for (let i=1;i<=9;i++){ const r = 240*(1 - (i - 1)/10); g.strokeStyle = r > 160 ? '#111' : '#eee'; g.lineWidth = 2; g.beginPath(); g.arc(256, 256, r, 0, 6.283); g.stroke(); g.fillStyle = r > 160 ? '#111' : '#eee'; g.font = '700 16px Arial'; g.fillText(String(i + 1 > 10 ? 10 : i), 256 + r - 18, 252); }
    const t = tex(c); t.userData = {c, g};
    const face = new THREE.Mesh(new THREE.BoxGeometry(.55, .55, .004), [lumber, lumber, lumber, lumber, new THREE.MeshStandardMaterial({map: t, roughness: .95}), lumber]); face.position.set(0, 1.45, .025); face.castShadow = true; grp.add(face);
    const T = {kind: 'paper', name: 'Blanco de anillos 25 m', d: 25, face, tex: t, ring: true, zone: (u, v) => { const r = Math.hypot(u - .5, v - .5)/.5*240; return r > 240 ? 0 : Math.max(1, Math.min(10, 10 - Math.floor(r/24))); }, wob: 0, wv: 0, holes: []};
    hit(face, 'paper', T); W.targets.push(T); }

  // rack de 6 platos que caen (con cronómetro)
  { const grp = new THREE.Group(); grp.position.set(0, 0, -15); scene.add(grp);
    const bar = new THREE.Mesh(new THREE.BoxGeometry(2.1, .1, .08), frameSteel); bar.position.set(0, .72, 0); bar.castShadow = true; grp.add(bar); hit(bar, 'steelframe');
    for (const sx of [-1, 1]) { const l = new THREE.Mesh(new THREE.BoxGeometry(.06, .72, .5), frameSteel); l.position.set(sx*1.02, .36, 0); l.castShadow = true; grp.add(l); }
    const R = {plates: [], t0: 0, running: false, done: 0};
    for (let i=0;i<6;i++){ const piv = new THREE.Group(); piv.position.set(-.85 + i*.34, .77, .05); grp.add(piv);
      const tx = paintSteel(), pl = new THREE.Mesh(new THREE.CylinderGeometry(.1, .1, .012, 28), [frameSteel, new THREE.MeshStandardMaterial({map: tx, roughness: .6, metalness: .2}), frameSteel]);
      pl.rotation.x = Math.PI/2; pl.position.y = .11; pl.castShadow = true; piv.add(pl);
      const P = {kind: 'plate', piv, pl, tex: tx, down: false, ang: 0, av: 0, d: 15, r: .1, name: 'Plato'}; R.plates.push(P); hit(pl, 'steel', P); W.targets.push(P); }
    W.rack = R;
    W.updaters.push(dt => { for (const P of R.plates) { const tgt = P.down ? -1.45 : 0; P.av += ((tgt - P.ang)*90 - P.av*9)*dt; P.ang += P.av*dt; P.piv.rotation.x = P.ang; } }); }
  // árbol de duelo (las paletas cambian de lado)
  { const grp = new THREE.Group(); grp.position.set(6.5, 0, -20); scene.add(grp);
    const post = new THREE.Mesh(new THREE.BoxGeometry(.08, 1.9, .08), frameSteel); post.position.y = .95; post.castShadow = true; grp.add(post); hit(post, 'steelframe');
    const base = new THREE.Mesh(new THREE.BoxGeometry(1, .06, .5), frameSteel); base.position.y = .03; grp.add(base);
    for (let i=0;i<6;i++){ const side = i % 2 ? 1 : -1, piv = new THREE.Group(); piv.position.set(0, .65 + i*.2, 0); grp.add(piv);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(.25, .025, .02), frameSteel); arm.position.x = .13; piv.add(arm);
      const tx = paintSteel(), pd = new THREE.Mesh(new THREE.CylinderGeometry(.075, .075, .012, 24), [frameSteel, new THREE.MeshStandardMaterial({map: tx, roughness: .6, metalness: .2}), frameSteel]);
      pd.rotation.x = Math.PI/2; pd.position.x = .32; pd.castShadow = true; piv.add(pd);
      const P = {kind: 'paddle', piv, pl: pd, tex: tx, side, ang: side > 0 ? 0 : Math.PI, d: 20, r: .075, name: 'Árbol de duelo'}; piv.rotation.y = P.ang; hit(pd, 'steel', P); W.targets.push(P); }
    W.updaters.push(dt => { for (const T of W.targets) if (T.kind === 'paddle') { const tgt = T.side > 0 ? 0 : Math.PI; T.ang += (tgt - T.ang)*Math.min(1, dt*12); T.piv.rotation.y = T.ang; } }); }
  // poppers que caen y se levantan solos
  for (const [x, d] of [[-7, 12], [-8.2, 13]]) { const grp = new THREE.Group(); grp.position.set(x, 0, -d); scene.add(grp);
    const piv = new THREE.Group(); grp.add(piv);
    const s = new THREE.Shape(); s.moveTo(-.1, 0); s.lineTo(.1, 0); s.lineTo(.07, .7); s.absarc(0, .82, .15, -.4, Math.PI + .4, false); s.lineTo(-.07, .7); s.closePath();
    const g = new THREE.ExtrudeGeometry(s, {depth: .012, bevelEnabled: false}); g.translate(0, 0, -.006);
    const tx = paintSteel(), pm2 = new THREE.Mesh(g, new THREE.MeshStandardMaterial({map: tx, roughness: .6, metalness: .2})); pm2.castShadow = true; piv.add(pm2);
    const base = new THREE.Mesh(new THREE.BoxGeometry(.4, .05, .4), frameSteel); base.position.y = .025; grp.add(base);
    const P = {kind: 'popper', piv, pl: pm2, tex: tx, down: false, ang: 0, av: 0, t: 0, d, r: .15, name: 'Popper'}; hit(pm2, 'steel', P); W.targets.push(P);
    W.updaters.push(dt => { if (P.down) { P.t -= dt; if (P.t <= 0) P.down = false; } const tgt = P.down ? -1.5 : 0; P.av += ((tgt - P.ang)*60 - P.av*7)*dt; P.ang += P.av*dt; piv.rotation.x = P.ang; }); }
  // gongs de acero colgados de cadenas (50-200 m)
  for (const [x, d, r] of [[-6, 50, .3], [4, 100, .4], [-2.5, 150, .5], [8, 200, .6]]) {
    const grp = new THREE.Group(); grp.position.set(x, 0, -d); scene.add(grp);
    const span = r*2 + .9;
    for (const sx of [-1, 1]) { const l = new THREE.Mesh(new THREE.BoxGeometry(.09, 2.6, .09), frameSteel); l.position.set(sx*span/2, 1.3, 0); l.castShadow = true; grp.add(l); hit(l, 'steelframe'); }
    const top = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, span + .1, 10), frameSteel); top.rotation.z = Math.PI/2; top.position.y = 2.6; top.castShadow = true; grp.add(top);
    const piv = new THREE.Group(); piv.position.y = 2.6; grp.add(piv);
    for (const sx of [-1, 1]) { const ch = new THREE.Mesh(new THREE.CylinderGeometry(.008, .008, .55, 5), frameSteel); ch.position.set(sx*r*.6, -.27, 0); piv.add(ch); }
    const tx = paintSteel(), pl = new THREE.Mesh(new THREE.CylinderGeometry(r, r, .02, 40), [frameSteel, new THREE.MeshStandardMaterial({map: tx, roughness: .6, metalness: .2}), frameSteel]);
    pl.rotation.x = Math.PI/2; pl.position.y = -.55 - r; pl.castShadow = true; piv.add(pl);
    const P = {kind: 'gong', piv, pl, tex: tx, ang: 0, av: 0, d, r, name: 'Gong ' + d + ' m'}; hit(pl, 'steel', P); W.targets.push(P);
    W.updaters.push(dt => { P.av += (-Math.sin(P.ang)*9.81/(.55 + r) - P.av*.35)*dt; P.ang += P.av*dt; piv.rotation.x = -P.ang; }); }
  // botellas y latas sobre tambores
  const bottleG = new THREE.LatheGeometry([[0,0],[.036,0],[.038,.01],[.038,.18],[.03,.21],[.014,.25],[.013,.31],[.015,.32],[0,.32]].map(p => new THREE.Vector2(p[0], p[1])), 20);
  const canG = new THREE.CylinderGeometry(.033, .033, .122, 20).translate(0, .061, 0);
  const glassG = new THREE.MeshPhysicalMaterial({color: 0x2e7a3a, roughness: .05, transmission: .6, thickness: .01, transparent: true, opacity: .85});
  const glassB = new THREE.MeshPhysicalMaterial({color: 0x7a4513, roughness: .05, transmission: .6, thickness: .01, transparent: true, opacity: .85});
  const canM = new THREE.MeshStandardMaterial({color: 0xc0201a, metalness: .8, roughness: .3});
  const barrelM = new THREE.MeshStandardMaterial({color: 0x23466b, metalness: .5, roughness: .6});
  W.breakables = [];
  for (const [bx, bz] of [[-8.5, 20], [-7.3, 20], [8.8, 30]]) {
    const br = new THREE.Mesh(new THREE.CylinderGeometry(.29, .29, .88, 24), barrelM); br.position.set(bx, .44, -bz); br.castShadow = br.receiveShadow = true; scene.add(br); hit(br, 'metal');
    for (let i=0;i<3;i++){ const isCan = (i + Math.round(bx)) % 3 === 0, m = new THREE.Mesh(isCan ? canG : bottleG, isCan ? canM : (i === 1 ? glassB : glassG));
      m.position.set(bx + (i - 1)*.16, .88, -bz); m.castShadow = true; scene.add(m);
      const P = {kind: isCan ? 'can' : 'bottle', m, home: m.position.clone(), dead: 0, v: new THREE.Vector3(), av: new THREE.Vector3(), d: bz, name: isCan ? 'Lata' : 'Botella'}; hit(m, isCan ? 'can' : 'bottle', P); W.breakables.push(P); W.targets.push(P); } }
  // casilla del lanzaplatos (trap)
  { const h = new THREE.Mesh(new THREE.BoxGeometry(1.8, .9, 1.6), concMat); h.position.set(0, .45, -17); h.castShadow = h.receiveShadow = true; scene.add(h); hit(h, 'concrete'); }
  W.clayG = new THREE.CylinderGeometry(.055, .045, .026, 20);
  W.clayM = new THREE.MeshStandardMaterial({color: 0xff5f14, roughness: .7});

  W.update = (dt, t, wind) => {
    W.grassU.time.value = t; W.grassU.wind.value = .4 + Math.abs(wind)*.35;
    for (const f of W.flags) { const p = f.g.attributes.position, a = p.array, s = Math.min(1, .25 + Math.abs(wind)/4);
      for (let i=0;i<p.count;i++){ const x = f.base[i*3]; a[i*3+2] = Math.sin(t*6 + x*5)*.08*x*s; a[i*3+1] = f.base[i*3+1] - (1 - s)*x*.5; }
      p.needsUpdate = true; f.g.computeVertexNormals(); f.m.rotation.y = wind >= 0 ? 0 : Math.PI; }
    for (const u of W.updaters) u(dt);
  };
  return W;
}
