import * as THREE from 'three';
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { SMAAPass } from 'three/examples/jsm/postprocessing/SMAAPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { buildGuns, brassGeo } from './guns.js';
import { buildWorld, buildMaterials, rnd } from './world.js';

const $ = id => document.getElementById(id);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const RAD = Math.PI/180, G = 9.81, BASE = (window.FMT && window.FMT.base) || 'tiro/';
const ROOM = c => 'fmtiro-' + c;

/* ---------- datos reales de cada arma ---------- */
const WEAP = {
  pistola: {name:'Glock 17 · 9 mm',            cap:17, action:'semi', mv:360, k:.0021, moa:4,  zero:15,  pellets:1, kick:{p:.075, y:.025, z:.06, r:.05}, rl:[1.5, 1.9], ads:1.15, flash:.16, brass:'pistola'},
  escopeta:{name:'Remington 870 · calibre 12', cap:5,  action:'pump', mv:400, k:.006,  moa:0,  zero:0,   pellets:9, spread:.011, kick:{p:.17, y:.04, z:.11, r:.06}, rl:[.48, .48], ads:1.1, flash:.32, brass:'escopeta'},
  rifle:   {name:'AR-15 · 5.56 mm',            cap:30, action:'semi', auto:true, rate:.08, mv:910, k:.0014, moa:2, zero:50, pellets:1, kick:{p:.032, y:.012, z:.035, r:.02}, rl:[2.1, 2.5], ads:1.3, flash:.2, brass:'rifle'},
  sniper:  {name:'Remington 700 · .308 · 8x',  cap:5,  action:'bolt', mv:830, k:.001,  moa:.5, zero:100, pellets:1, kick:{p:.15, y:.03, z:.1, r:.05}, rl:[2.8, 2.8], ads:8, flash:.3, brass:'sniper'}
};

/* ---------- audio realista: capas de disparo + reverberación del polígono ---------- */
function makeAudio(){
  const ac = new (window.AudioContext || window.webkitAudioContext)();
  const comp = ac.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 6; comp.attack.value = .002; comp.release.value = .2; comp.connect(ac.destination);
  const master = ac.createGain(); master.gain.value = .9; master.connect(comp);
  const n = ac.sampleRate*1.2, nb = ac.createBuffer(1, n, ac.sampleRate), ch = nb.getChannelData(0); for (let i=0;i<n;i++) ch[i] = Math.random()*2 - 1;
  // respuesta de impulso: techo (cerca), paredes, bermas laterales y berma del fondo
  const len = ac.sampleRate*3, ir = ac.createBuffer(2, len, ac.sampleRate);
  for (let c=0;c<2;c++){ const d = ir.getChannelData(c);
    for (let i=0;i<len;i++){ const t = i/ac.sampleRate; d[i] = (Math.random()*2 - 1)*Math.pow(1 - t/3, 4)*.22; }
    for (const [e, a] of [[.009, .8], [.017 + c*.004, .6], [.11 + c*.01, .55], [.13, .4], [1.3, .3], [1.36, .2]]) { const k = Math.floor(e*ac.sampleRate); for (let j=0;j<1400;j++) d[k+j] += (Math.random()*2 - 1)*a*Math.exp(-j/(260 + e*900)); } }
  const conv = ac.createConvolver(); conv.buffer = ir; const wet = ac.createGain(); wet.gain.value = .5; conv.connect(wet).connect(master);
  const out = (pan, rv) => { const g = ac.createGain(), p = ac.createStereoPanner ? ac.createStereoPanner() : null; if (p) { p.pan.value = pan || 0; g.connect(p).connect(master); } else g.connect(master); const s = ac.createGain(); s.gain.value = rv === undefined ? 1 : rv; g.connect(s).connect(conv); return g; };
  function nz(t, dur, vol, type, f, q, o, f2){ const s = ac.createBufferSource(); s.buffer = nb; s.playbackRate.value = rnd(.85, 1.15); const fl = ac.createBiquadFilter(); fl.type = type; fl.frequency.setValueAtTime(f, t); if (f2) fl.frequency.exponentialRampToValueAtTime(f2, t + dur); if (q) fl.Q.value = q; const g = ac.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0005, t + dur); s.connect(fl).connect(g).connect(o || out()); s.start(t, Math.random()*.5); s.stop(t + dur + .05); }
  function os(t, f1, f2, dur, vol, type, o){ const x = ac.createOscillator(), g = ac.createGain(); x.type = type || 'sine'; x.frequency.setValueAtTime(f1, t); x.frequency.exponentialRampToValueAtTime(f2, t + dur); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0005, t + dur); x.connect(g).connect(o || out()); x.start(t); x.stop(t + dur + .05); }
  const P = {pistola:[.9, 2600, 700, .16, 95, 0], escopeta:[1.25, 1800, 350, .3, 62, 0], rifle:[.95, 4200, 900, .13, 120, 1], sniper:[1.4, 3600, 600, .36, 72, 1]};
  const A = {ac,
    shot(w){ const t = ac.currentTime + .005, [v, f1, f2, d, th, sup] = P[w], o = out(0, 1.1);
      if (sup) nz(t, .012, 1.6*v, 'highpass', 4000, 0, o);
      nz(t, .008, 1.4*v, 'highpass', 2000, 0, o);
      nz(t, d, 1.3*v, 'lowpass', f1, .7, o, f2);
      nz(t + .002, d*1.6, .5*v, 'bandpass', 500, .6, o, 180);
      os(t, th, 28, .2, 1.1*v, 'sine', o); os(t, th*1.6, 40, .09, .4*v, 'triangle', o);
      if (w === 'pistola' || w === 'rifle') { nz(t + .045, .035, .35, 'bandpass', 2600, 3); os(t + .045, 900, 300, .03, .1, 'square'); } },
    dry(){ const t = ac.currentTime; nz(t, .025, .5, 'bandpass', 3500, 5); },
    rack(w){ const t = ac.currentTime, b = w === 'sniper' ? [0, .18, .36, .5] : w === 'escopeta' ? [0, .2] : [0, .14];
      for (const dt of b) { nz(t + dt, .07, .6, 'bandpass', 1400 + Math.random()*900, 2.5); os(t + dt, 260, 120, .06, .22, 'square'); } },
    mag(end){ const t = ac.currentTime; nz(t, .06, .5, 'bandpass', end ? 2600 : 1500, 3); os(t, end ? 420 : 240, 140, .05, .22, 'square'); if (end) nz(t + .12, .04, .4, 'bandpass', 3000, 4); },
    shell(){ const t = ac.currentTime; nz(t, .05, .4, 'bandpass', 1100, 2); os(t, 300, 180, .05, .15, 'square'); },
    ding(dist, x){ const t = ac.currentTime, v = 1.5/(1 + dist/30), o = out(clamp(x/12, -1, 1), .7); for (const [m, d] of [[1, 2.2], [2.32, 1.5], [4.25, 1], [6.8, .6], [9.6, .35]]) os(t, 470*m, 470*m*.996, d, .2*v, 'sine', o); nz(t, .03, .9*v, 'highpass', 3500, 0, o); },
    thunk(dist, x){ const t = ac.currentTime, v = 1/(1 + dist/20), o = out(clamp(x/12, -1, 1)); nz(t, .12, .8*v, 'lowpass', 700, 0, o); },
    glass(x){ const t = ac.currentTime, o = out(clamp(x/12, -1, 1)); nz(t, .35, .8, 'highpass', 3000, 0, o); for (let i=0;i<9;i++) os(t + Math.random()*.2, rnd(2400, 7000), 2000, .14, .1, 'sine', o); },
    can(x){ const t = ac.currentTime, o = out(clamp(x/12, -1, 1)); for (const f of [800, 1350, 2100]) os(t, f, f*.9, .25, .18, 'sine', o); nz(t, .05, .6, 'bandpass', 2500, 2, o); },
    clay(){ const t = ac.currentTime; nz(t, .25, .8, 'highpass', 1500); },
    trap(){ const t = ac.currentTime; nz(t, .18, .5, 'lowpass', 500); os(t, 120, 60, .15, .3, 'triangle'); },
    brass(kind){ const t = ac.currentTime, f = kind === 'escopeta' ? rnd(900, 1300) : rnd(3600, 6200), v = kind === 'escopeta' ? .1 : .07; os(t, f, f*.97, kind === 'escopeta' ? .05 : .08, v, 'sine', out(.3, .2)); },
    whiz(){ const t = ac.currentTime; nz(t, .08, .15, 'bandpass', 5000, 8); }
  };
  return A;
}

/* ======================= arranque ======================= */
export async function start(){
  const prog = t => { const s = $('st'); if (s) s.textContent = t; };
  prog('Cargando el polígono 3D…');
  const renderer = new THREE.WebGLRenderer({antialias: false, powerPreference: 'high-performance', stencil: false});
  let Q = 2; // calidad: 2 alta, 1 media, 0 baja (se ajusta sola)
  if (/SMART-TV|SmartTV|Tizen|Web0S|webOS|BRAVIA|AFT|CrKey/i.test(navigator.userAgent)) Q = 1;
  const FIXQ = /[?&]hq/.test(location.search);
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, Q >= 2 ? 1.25 : 1));
  renderer.setSize(innerWidth, innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = .9;
  renderer.shadowMap.enabled = Q >= 1; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  $('gl').appendChild(renderer.domElement);

  // recursos reales (HDR de una cantera para luz/reflejos, pasto y madera fotográficos)
  const tl = new THREE.TextureLoader(), ld = (u) => new Promise(r => tl.load(BASE + u, r, undefined, () => r(null)));
  const [hdr, grass, wmap, wbump, wrough] = await Promise.all([
    new Promise(r => new RGBELoader().load(BASE + 'quarry_01_1k.hdr', t => { t.mapping = THREE.EquirectangularReflectionMapping; r(t); }, undefined, () => r(null))),
    ld('grass.jpg'), ld('wood_d.jpg'), ld('wood_b.jpg'), ld('wood_r.jpg')]);
  for (const t of [wmap, wbump, wrough]) if (t) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; }
  if (wmap) wmap.colorSpace = THREE.SRGBColorSpace;
  const L = {hdr, grass: grass || new THREE.Texture(), wood: {map: wmap, bump: wbump, rough: wrough}};
  prog('Armando el polígono…');

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, innerWidth/innerHeight, .015, 5000);
  camera.position.set(0, 1.62, .15); camera.rotation.order = 'YXZ'; scene.add(camera);
  const MAT = buildMaterials(L);
  const W = buildWorld(renderer, scene, L, Q);
  const GUN = buildGuns({mats: MAT});
  const rig = new THREE.Group(); camera.add(rig);
  const gunMeshes = new Set(); for (const k in GUN) GUN[k].g.traverse(o => { if (o.material) gunMeshes.add(o); });
  scene.traverse(o => { if (!o.material) return; for (const m of [].concat(o.material)) if (m.envMapIntensity !== undefined) m.envMapIntensity = gunMeshes.has(o) ? .9 : .4; });
  for (const k in GUN) { GUN[k].g.visible = false; rig.add(GUN[k].g); }
  // luz de relleno para el arma (como la luz del techo del puesto)
  const gunLight = new THREE.PointLight(0xfff2e0, 1.2, 2, 2); gunLight.position.set(.3, .4, .2); camera.add(gunLight);

  // posproceso: bloom para fogonazos y destellos, viñeta + grano de película, antialiasing
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = {enabled: false, resolution: new THREE.Vector2()};
  const film = new ShaderPass({uniforms: {tDiffuse: {value: null}, time: {value: 0}, vig: {value: .35}, grain: {value: .035}, ca: {value: 0}},
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader: `uniform sampler2D tDiffuse; uniform float time, vig, grain, ca; varying vec2 vUv;
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)) + time)*43758.5453); }
      void main(){ vec2 d = vUv - .5; vec4 c = texture2D(tDiffuse, vUv);
        if (ca > 0.) { c.r = texture2D(tDiffuse, vUv + d*ca).r; c.b = texture2D(tDiffuse, vUv - d*ca).b; }
        c.rgb *= 1. - vig*dot(d, d)*1.6; c.rgb += (h(vUv*1000.) - .5)*grain; gl_FragColor = c; }`});
  composer.addPass(film);
  let smaa = null; if (Q >= 2) { smaa = new SMAAPass(innerWidth*renderer.getPixelRatio(), innerHeight*renderer.getPixelRatio()); composer.addPass(smaa); }
  composer.addPass(new OutputPass());
  function resize(){ renderer.setSize(innerWidth, innerHeight); composer.setSize(innerWidth, innerHeight); camera.aspect = innerWidth/innerHeight; camera.updateProjectionMatrix(); }
  addEventListener('resize', resize);

  /* ---------- efectos ---------- */
  const glow = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); const r = g.createRadialGradient(64,64,0,64,64,64); r.addColorStop(0,'rgba(255,255,240,1)'); r.addColorStop(.18,'rgba(255,220,140,.95)'); r.addColorStop(.45,'rgba(255,140,40,.45)'); r.addColorStop(1,'rgba(255,90,0,0)'); g.fillStyle = r; g.fillRect(0,0,128,128); return new THREE.CanvasTexture(c); })();
  const star = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); g.translate(128,128); for (let i=0;i<7;i++){ g.rotate(Math.PI*2/7 + rnd(-.2,.2)); const L2 = rnd(70, 125); const gr = g.createLinearGradient(0,0,L2,0); gr.addColorStop(0,'rgba(255,250,220,1)'); gr.addColorStop(.5,'rgba(255,180,70,.7)'); gr.addColorStop(1,'rgba(255,100,0,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(0,-7); g.lineTo(L2,0); g.lineTo(0,7); g.fill(); } return new THREE.CanvasTexture(c); })();
  const smokeT = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); for (let i=0;i<40;i++){ const x = 64 + rnd(-26,26), y = 64 + rnd(-26,26), r = rnd(14, 36); const gr = g.createRadialGradient(x,y,0,x,y,r); gr.addColorStop(0,'rgba(255,255,255,.18)'); gr.addColorStop(1,'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0,0,128,128); } return new THREE.CanvasTexture(c); })();
  const holeT = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); const r = g.createRadialGradient(32,32,2,32,32,30); r.addColorStop(0,'rgba(5,4,3,1)'); r.addColorStop(.25,'rgba(20,16,12,.95)'); r.addColorStop(.5,'rgba(60,50,40,.5)'); r.addColorStop(1,'rgba(60,50,40,0)'); g.fillStyle = r; g.fillRect(0,0,64,64); return new THREE.CanvasTexture(c); })();
  const fl1 = new THREE.Sprite(new THREE.SpriteMaterial({map: glow, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, color: 0xffffff}));
  const fl2 = new THREE.Sprite(new THREE.SpriteMaterial({map: star, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true}));
  fl1.visible = fl2.visible = false; fl1.renderOrder = fl2.renderOrder = 10; scene.add(fl1, fl2);
  const muzzleLight = new THREE.PointLight(0xffa850, 0, 12, 2); scene.add(muzzleLight);
  const parts = [];
  function smoke(p, size, life, vel, col, op){ const s = new THREE.Sprite(new THREE.SpriteMaterial({map: smokeT, color: col || 0xd9d9d9, transparent: true, depthWrite: false, opacity: op || .55})); s.position.copy(p); s.scale.setScalar(size*.3); s.material.rotation = rnd(0, 6); scene.add(s); parts.push({o: s, kind: 'smoke', life, max: life, size, v: vel || new THREE.Vector3(0, .25, 0), op: op || .55}); }
  const sparkG = new THREE.BufferGeometry(), SPN = 600, spPos = new Float32Array(SPN*3), spVel = new Float32Array(SPN*3), spLife = new Float32Array(SPN); let spI = 0;
  sparkG.setAttribute('position', new THREE.BufferAttribute(spPos, 3));
  const sparks = new THREE.Points(sparkG, new THREE.PointsMaterial({color: 0xffc060, size: .05, sizeAttenuation: true, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false})); sparks.frustumCulled = false; scene.add(sparks);
  for (let i=0;i<SPN;i++) spPos[i*3+1] = -999;
  function sparkBurst(p, n, sp){ for (let k=0;k<n;k++){ const i = spI++ % SPN; spPos[i*3] = p.x; spPos[i*3+1] = p.y; spPos[i*3+2] = p.z; spVel[i*3] = rnd(-1,1)*sp; spVel[i*3+1] = rnd(-.2,1.2)*sp; spVel[i*3+2] = rnd(0,1.4)*sp; spLife[i] = rnd(.15, .45); } }
  const chipG = new THREE.BoxGeometry(.02, .008, .02);
  function debris(p, mat, n, sp, size){ for (let i=0;i<n;i++){ const m = new THREE.Mesh(chipG, mat); m.scale.setScalar(size || 1); m.position.copy(p); m.castShadow = true; scene.add(m); parts.push({o: m, kind: 'chip', life: rnd(1, 2.5), max: 2, v: new THREE.Vector3(rnd(-1,1), rnd(.4, 1.8), rnd(-.2, 1.2)).multiplyScalar(sp), spin: new THREE.Vector3(rnd(-15,15), rnd(-15,15), rnd(-15,15))}); } }
  const decals = [], decalG = new THREE.PlaneGeometry(1, 1), decalM = new THREE.MeshBasicMaterial({map: holeT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4});
  function decal(h, size){ const n = h.face ? h.face.normal.clone().transformDirection(h.object.matrixWorld) : new THREE.Vector3(0, 1, 0); const m = new THREE.Mesh(decalG, decalM); m.position.copy(h.point).addScaledVector(n, .003); m.lookAt(h.point.clone().add(n)); m.rotateZ(rnd(0, 6)); m.scale.setScalar(size); scene.add(m); decals.push(m); if (decals.length > 250) scene.remove(decals.shift()); }
  const brassG = {}, brassM = {pistola: MAT.brass, rifle: MAT.brass, sniper: MAT.brass, escopeta: MAT.hull};
  for (const k of ['pistola', 'rifle', 'sniper', 'escopeta']) brassG[k] = brassGeo(k);
  const shells = [];
  function eject(w, gun){ const m = new THREE.Mesh(brassG[w], brassM[w]); m.castShadow = true; const p = new THREE.Vector3(); gun.ej.getWorldPosition(p); m.position.copy(p); m.quaternion.copy(camera.quaternion); m.rotateZ(Math.PI/2);
    const q = camera.quaternion, right = new THREE.Vector3(1, 0, 0).applyQuaternion(q), up = new THREE.Vector3(0, 1, 0).applyQuaternion(q), back = new THREE.Vector3(0, 0, 1).applyQuaternion(q);
    const v = right.multiplyScalar(rnd(1.8, 3.2)).add(up.multiplyScalar(rnd(1.4, 2.6))).add(back.multiplyScalar(rnd(.2, 1.1)));
    scene.add(m); shells.push({m, v, spin: new THREE.Vector3(rnd(-25,25), rnd(-25,25), rnd(-25,25)), b: 0, rest: false, kind: w}); if (shells.length > 160) scene.remove(shells.shift().m); }
  const groundAt = (x, z) => (Math.abs(x) < 6 && z > -2.2 && z < 2.8) ? .12 : (Math.abs(x) < .9 && z < -.425 && z > -1.175) ? .845 : 0;

  /* ---------- cámara del blanco (PIP) ---------- */
  const spotCam = new THREE.PerspectiveCamera(20, 4/3, .05, 400); let spot = null;
  function showSpot(T, p){ const tp = p.clone(), back = T.kind === 'paper' ? 2.2 : 2.5 + (T.r || .3)*5; spotCam.position.set(tp.x + .5, tp.y + .25, tp.z + back); spotCam.lookAt(tp); spot = {until: performance.now() + 3000}; }

  /* ---------- estado de las armas (cargador + recámara) ---------- */
  const S = {}; for (const k in WEAP) S[k] = {mag: WEAP[k].cap, ch: 1, spent: false, lock: false, rl: 0, rlEnd: null, mode: WEAP[k].auto ? 'auto' : 'semi'};
  let cur = 'pistola', adsHeld = false, adsK = 0, trigger = false, lastShot = 0, stats = {shots: 0, hits: 0, score: 0}, A = null, conn = null, started = false;
  const audio = new Proxy({}, {get: (o, k) => (...a) => { if (A && A[k]) A[k](...a); }});
  function audioOn(){ try { if (!A) A = makeAudio(); if (A.ac.state === 'suspended') A.ac.resume(); } catch(e) {} }
  addEventListener('keydown', audioOn); addEventListener('click', audioOn); addEventListener('touchstart', audioOn); addEventListener('pointerdown', audioOn);
  const sendSt = () => { if (conn && conn.open) { const s = S[cur], w = WEAP[cur]; conn.send({t:'st', w: cur, ammo: s.mag + s.ch, mag: s.mag, ch: s.ch, rack: needRack(), rl: s.rl > 0, lock: s.lock, mode: s.mode, cal: calStep}); } };
  const needRack = () => { const s = S[cur], a = WEAP[cur].action; return (a === 'pump' || a === 'bolt') ? (s.spent || (s.ch === 0 && s.mag > 0)) : (s.lock && s.mag > 0); };

  /* ---------- puntería: calibración de 5 puntos (pistola de luz) ---------- */
  const ndc = {x: 0, y: 0}, ndcT = {x: 0, y: 0}, aimDir = new THREE.Vector3(0, 0, -1), aimE = new THREE.Euler(0, 0, 0, 'YXZ');
  let lastO = null, ref = null, CM = null, lastRaw = [0, 0], calStep = -1, calPts = [], aimY = 0, aimP = 0, camY = 0, camP = 0, downT = 0, breath = 1;
  const CALP = [[0, 0], [-.78, .72], [.78, .72], [.78, -.72], [-.78, -.72]];
  function hp(o){ const Al = o.a*RAD, B = o.b*RAD, v = [-Math.cos(B)*Math.sin(Al), Math.cos(Al)*Math.cos(B), Math.sin(B)]; return [Math.atan2(v[0], v[1]), Math.asin(clamp(v[2], -1, 1))]; }
  function onOri(o){ lastO = o; const r = hp(o); if (!ref) ref = r; let dh = r[0] - ref[0]; while (dh > Math.PI) dh -= 2*Math.PI; while (dh < -Math.PI) dh += 2*Math.PI;
    const x = dh, y = r[1] - ref[1]; lastRaw = [x, y];
    const u = CM ? CM[0]*x + CM[1]*y + CM[2] : x/.42, v = CM ? CM[3]*x + CM[4]*y + CM[5] : y/.30; ndcT.x = clamp(u, -1.4, 1.4); ndcT.y = clamp(v, -1.4, 1.4); }
  function solve(P){ const Sm = [[0,0,0],[0,0,0],[0,0,0]], bu = [0,0,0], bv = [0,0,0];
    for (const q of P) { const r = [q[0], q[1], 1]; for (let i=0;i<3;i++) { for (let j=0;j<3;j++) Sm[i][j] += r[i]*r[j]; bu[i] += r[i]*q[2]; bv[i] += r[i]*q[3]; } }
    const [a,b,c] = Sm[0], [d,e,f] = Sm[1], [g,h,k] = Sm[2], det = a*(e*k - f*h) - b*(d*k - f*g) + c*(d*h - e*g); if (Math.abs(det) < 1e-10) return null;
    const I = [[e*k-f*h, c*h-b*k, b*f-c*e], [f*g-d*k, a*k-c*g, c*d-a*f], [d*h-e*g, b*g-a*h, a*e-b*d]].map(r => r.map(x => x/det));
    const mul = B => [0,1,2].map(i => I[i][0]*B[0] + I[i][1]*B[1] + I[i][2]*B[2]); return mul(bu).concat(mul(bv)); }
  function showCal(){ const t = $('calt'), m = $('calm'); if (calStep < 0) { t.classList.add('hidden'); m.classList.add('hidden'); return; }
    const [x, y] = CALP[calStep]; t.style.left = ((x + 1)/2*innerWidth) + 'px'; t.style.top = ((1 - y)/2*innerHeight) + 'px'; t.classList.remove('hidden'); m.classList.remove('hidden');
    m.innerHTML = 'CALIBRACIÓN ' + (calStep + 1) + '/5<br><span>Apuntá con el celu al círculo como si fuera un arma y tocá MARCAR</span>'; }
  function startCal(){ calStep = 0; calPts = []; $('help').classList.add('hidden'); adsHeld = false; showCal(); sendSt(); }
  function calShot(){ if (!lastO) return; if (calStep === 0) { ref = hp(lastO); lastRaw = [0, 0]; }
    calPts.push([lastRaw[0], lastRaw[1], CALP[calStep][0], CALP[calStep][1]]); audio.dry(); calStep++;
    if (calStep >= 5) { const m = solve(calPts); calStep = -1; if (m) { CM = m; toast('✅ Calibrado: la bala va donde apuntás'); } else { CM = null; toast('No salió, tocá CALIBRAR de nuevo'); } }
    showCal(); sendSt(); }

  /* ---------- balística: proyectiles con gravedad, resistencia del aire y viento ---------- */
  let wind = rnd(-3.5, 3.5), windT = 0, windNow = wind;
  const theta = {};
  function simDrop(w, dist){ const Wp = WEAP[w]; let x = 0, y = -GUN[w].h, vx = Wp.mv, vy = 0, t = 0; const dt = .0005;
    while (x < dist && t < 3) { const v = Math.hypot(vx, vy); vx += -Wp.k*v*vx*dt; vy += (-G - Wp.k*v*vy)*dt; x += vx*dt; y += vy*dt; t += dt; } return y; }
  for (const w in WEAP) { const z = WEAP[w].zero; if (!z) { theta[w] = 0; continue; } let lo = -.02, hi = .02; for (let i=0;i<40;i++){ const m = (lo + hi)/2; const Wp = WEAP[w]; let x = 0, y = -GUN[w].h, vx = Wp.mv*Math.cos(m), vy = Wp.mv*Math.sin(m), t = 0; const dt = .0005; while (x < z && t < 3) { const v = Math.hypot(vx, vy); vx += -Wp.k*v*vx*dt; vy += (-G - Wp.k*v*vy)*dt; x += vx*dt; y += vy*dt; t += dt; } if (y > 0) hi = m; else lo = m; } theta[w] = (lo + hi)/2; }
  const bullets = [], ray = new THREE.Raycaster(), seg = new THREE.Vector3();
  function launch(w){ const Wp = WEAP[w], q = new THREE.Quaternion().setFromEuler(aimE), right = new THREE.Vector3(1, 0, 0).applyQuaternion(q), up = new THREE.Vector3(0, 1, 0).applyQuaternion(q);
    const origin = camera.getWorldPosition(new THREE.Vector3()).addScaledVector(up, -GUN[w].h);
    for (let i=0;i<Wp.pellets;i++){
      const sd = Wp.pellets > 1 ? Wp.spread : Wp.moa*.000291/2.3, r1 = Math.sqrt(-2*Math.log(Math.random() || 1e-9))*sd, th = Math.random()*6.283;
      const d = aimDir.clone().addScaledVector(up, theta[w] + Math.sin(th)*r1).addScaledVector(right, Math.cos(th)*r1).normalize();
      bullets.push({p: origin.clone(), v: d.multiplyScalar(Wp.mv*rnd(.99, 1.01)), w, t: 0, first: i === 0, dist: 0}); } }
  function stepBullets(dt){
    for (const b of bullets) {
      if (b.dead) continue; const Wp = WEAP[b.w]; let left = dt;
      while (left > 0 && !b.dead) { const h = Math.min(.0025, left); left -= h;
        const rv = new THREE.Vector3(b.v.x - windNow, b.v.y, b.v.z), v = rv.length();
        b.v.x += -Wp.k*v*rv.x*h; b.v.y += (-G - Wp.k*v*rv.y)*h; b.v.z += -Wp.k*v*rv.z*h;
        seg.copy(b.v).multiplyScalar(h); const L2 = seg.length();
        ray.set(b.p, seg.clone().normalize()); ray.far = L2;
        const hits = ray.intersectObjects(W.hittables, false), hh = hits.find(x => x.object.visible && !(x.object.userData.t && x.object.userData.t.dead));
        if (hh) { b.dead = true; impact(hh, b); break; }
        b.p.add(seg); b.t += h; b.dist += L2;
        if (b.t > 2.5 || b.p.y < -2) b.dead = true;
      } }
    for (let i=bullets.length-1;i>=0;i--) if (bullets[i].dead) bullets.splice(i, 1);
  }
  function impact(h, b){
    const o = h.object, kind = o.userData.kind, T = o.userData.t, p = h.point, dist = camera.position.distanceTo(p), tof = b.t;
    if (window.__hits) window.__hits.push([kind, +p.x.toFixed(3), +p.y.toFixed(3), +p.z.toFixed(3)]);
    const info = Math.round(dist) + ' m · ' + Math.round(tof*1000) + ' ms · ' + Math.round(b.v.length()) + ' m/s';
    const credit = (pts, txt, col) => { stats.hits++; stats.score += pts; updHud(); if (b.first) shotInfo(txt + ' · +' + pts + ' · ' + info, col || '#8dff9a'); };
    if (kind === 'paper') {
      const z = T.zone(h.uv.x, h.uv.y), c = T.tex.userData.g, cw = T.tex.userData.c.width, chh = T.tex.userData.c.height, x = h.uv.x*cw, y = (1 - h.uv.y)*chh;
      const rpx = (b.w === 'escopeta' ? .0095 : b.w === 'pistola' ? .009 : b.w === 'rifle' ? .0056 : .0078)/(T.ring ? .55 : .6)*cw/2;
      c.fillStyle = 'rgba(250,245,235,.5)'; c.beginPath(); c.arc(x, y, rpx*1.8, 0, 6.3); c.fill(); c.fillStyle = '#0b0805'; c.beginPath(); c.arc(x, y, rpx, 0, 6.3); c.fill(); T.tex.needsUpdate = true;
      T.wv += .8; debris(p, new THREE.MeshStandardMaterial({color: 0xcaa77a}), 2, .5, .5); T.holes.push([h.uv.x, h.uv.y]);
      if (z > 0) credit(z, T.ring ? '🎯 ' + z + ' puntos' : z === 5 ? '🎯 Zona A' : z === 3 ? 'Zona C' : 'Zona D', z >= 5 ? '#8dff9a' : '#ffd25a');
      else if (b.first) { shotInfo('Cartón (fuera de zona) · ' + info, '#ff9a8a'); updHud(); }
      if (b.first) showSpot(T, T.face.getWorldPosition(new THREE.Vector3()));
      return;
    }
    if (kind === 'steel') {
      const lp = T.pl.worldToLocal(p.clone()), c = T.tex.userData.g, u = .5 + lp.x/(2*T.r), v = .5 + lp.z/(2*T.r);
      c.fillStyle = 'rgba(95,95,98,.9)'; c.beginPath(); c.arc(u*256, v*256, rnd(7, 11), 0, 6.3); c.fill(); for (let i=0;i<10;i++){ const a = rnd(0, 6.28), r = rnd(8, 22); c.fillRect(u*256 + Math.cos(a)*r, v*256 + Math.sin(a)*r, 2, 2); } T.tex.needsUpdate = true;
      sparkBurst(p, 26, 4); smoke(p, .4, .7, new THREE.Vector3(0, .1, .4), 0xb0b0b0, .4);
      setTimeout(() => audio.ding(dist, p.x), dist/343*1000);
      const push = WEAP[b.w].mv > 600 ? 1.6 : 1;
      if (T.kind === 'gong') { T.av += 1.1*push; credit(Math.round(T.d/10), '🔔 ' + T.name); showSpot(T, p); }
      else if (T.kind === 'plate') { if (!T.down) { T.down = true; T.av = -6; const R = W.rack; if (!R.running) { R.running = true; R.t0 = performance.now() - tof*1000; } R.done++; credit(1, '🍽 Plato ' + R.done + '/6');
          if (R.done >= 6) { const t = (performance.now() - R.t0)/1000; R.running = false; setTimeout(() => toast('⏱ Rack completo: ' + t.toFixed(2) + ' s'), 400); setTimeout(() => { for (const P of R.plates) P.down = false; R.done = 0; }, 3500); } } }
      else if (T.kind === 'paddle') { T.side *= -1; credit(1, '↔ Árbol de duelo'); }
      else if (T.kind === 'popper') { if (!T.down && lp.y > .45) { T.down = true; T.t = 4; T.av = -5; credit(2, '⬇ Popper volteado'); } else credit(0, T.down ? 'Popper' : 'Popper (pegale arriba para voltearlo)', '#ffd25a'); }
      return;
    }
    if (kind === 'bottle' || kind === 'can') {
      if (T.dead) return; T.dead = 4;
      if (kind === 'bottle') { o.visible = false; for (let i=0;i<26;i++){ const m = new THREE.Mesh(new THREE.TetrahedronGeometry(rnd(.006, .02)), o.material); m.position.copy(p); scene.add(m); parts.push({o: m, kind: 'chip', life: rnd(1.2, 2.5), max: 2, v: new THREE.Vector3(rnd(-1.5,1.5), rnd(.5, 2.5), rnd(-2, .5)).multiplyScalar(1.4), spin: new THREE.Vector3(rnd(-20,20), rnd(-20,20), rnd(-20,20))}); } audio.glass(p.x); }
      else { T.v.set(rnd(-1, 1), rnd(2, 4), -rnd(2, 5)); T.av.set(rnd(-15, 15), rnd(-15, 15), rnd(-15, 15)); audio.can(p.x); }
      credit(2, kind === 'bottle' ? '🍾 Botella' : '🥫 Lata');
      return;
    }
    if (kind === 'clay') { const C = o.userData.c; if (!C || C.dead) return; C.dead = true; o.visible = false; debris(o.position, W.clayM, 16, 3.2, .8); smoke(o.position, .9, 1.2, new THREE.Vector3(windNow*.3, .2, 0), 0xff9a60, .5); audio.clay(); credit(5, '💥 Plato roto'); return; }
    // suelo, bermas, madera, hormigón, estructuras
    const soil = kind === 'dirt' || kind === 'grass' || kind === 'berm';
    if (soil) { smoke(p, .9, 1.6, new THREE.Vector3(windNow*.25, .35, 0), 0x9b8564, .55); debris(p, new THREE.MeshStandardMaterial({color: 0x6e5c45}), 6, 1.6, .8); decal(h, .03); }
    else if (kind === 'wood') { debris(p, new THREE.MeshStandardMaterial({color: 0xd9b88a}), 5, 1.4, .6); decal(h, .015); smoke(p, .25, .6, null, 0xd8c8a8, .35); }
    else { sparkBurst(p, 10, 2.5); decal(h, .02); smoke(p, .3, .6, null, 0xaaaaaa, .35); if (kind === 'steelframe' || kind === 'metal') setTimeout(() => audio.thunk(dist, p.x), dist/343*1000); }
    if (b.first) { updHud(); shotInfo('Fallaste · impacto a ' + Math.round(dist) + ' m', '#ff9a8a'); }
  }

  /* ---------- acciones del arma ---------- */
  const rec = {p: 0, vp: 0, y: 0, vy: 0, z: 0, vz: 0, r: 0, vr: 0, slide: 0, rack: 0};
  function fire(){
    const s = S[cur], Wp = WEAP[cur], g = GUN[cur];
    if (s.rl > 0) return;
    if (s.ch !== 1 || s.spent) { audio.dry(); s.dryT = performance.now(); updHud(); return; }
    s.ch = 0; lastShot = performance.now(); stats.shots++;
    audio.shot(cur); launch(cur);
    if (Wp.action === 'semi') { ejectSoon(cur); if (s.mag > 0) { s.mag--; s.ch = 1; } else s.lock = true; rec.slide = 1; }
    else s.spent = true;
    // retroceso con física de resorte
    const k = Wp.kick, ads = adsK > .5 ? .8 : 1;
    rec.vp += k.p*rnd(.85, 1.15)*16*ads; rec.vy += k.y*rnd(-1, 1)*16; rec.vz += k.z*30; rec.vr += k.r*rnd(-1, 1)*30;
    // fogonazo + luz + humo
    const mp = new THREE.Vector3(); g.muz.getWorldPosition(mp); const fwd = aimDir.clone();
    const sc = Wp.flash*(adsK > .5 ? .7 : 1);
    fl1.position.copy(mp).addScaledVector(fwd, sc*.25); fl2.position.copy(mp).addScaledVector(fwd, sc*.35); fl1.scale.setScalar(sc*rnd(.8, 1.2)); fl2.scale.setScalar(sc*1.4*rnd(.8, 1.2)); fl2.material.rotation = rnd(0, 6.28);
    fl1.visible = fl2.visible = !(cur === 'sniper' && adsK > .85); flashT = .045; muzzleLight.position.copy(mp).addScaledVector(fwd, .2); muzzleLight.intensity = 60;
    if (!(cur === 'sniper' && adsK > .5)) for (let i=0;i<(cur === 'escopeta' ? 4 : 2);i++) smoke(mp.clone().addScaledVector(fwd, .1 + i*.12), cur === 'escopeta' ? .35 : .18, 2.2, fwd.clone().multiplyScalar(rnd(.4, 1.2)).add(new THREE.Vector3(windNow*.2, .15, 0)), 0xdedede, .4);
    if (cur === 'sniper' && adsK > .85) { const f = $('flash'); f.style.transition = 'none'; f.style.opacity = .18; void f.offsetWidth; f.style.transition = 'opacity .25s'; f.style.opacity = 0; }
    sendSt(); updHud();
  }
  let flashT = 0;
  function ejectSoon(w){ setTimeout(() => eject(w, GUN[w]), 25); }
  function rack(){
    const s = S[cur], Wp = WEAP[cur];
    if (s.rl > 0) return;
    if (Wp.action === 'pump' || Wp.action === 'bolt') {
      if (!s.spent && s.ch === 1) return;
      audio.rack(cur); rec.rack = 1;
      if (s.spent) { s.spent = false; setTimeout(() => eject(cur, GUN[cur]), Wp.action === 'bolt' ? 160 : 110); }
      if (s.mag > 0) { s.mag--; s.ch = 1; }
    } else if (s.lock && s.mag > 0) { s.lock = false; s.mag--; s.ch = 1; audio.rack(cur); rec.slide = 1; }
    sendSt(); updHud();
  }
  function reload(){
    const s = S[cur], Wp = WEAP[cur];
    if (s.rl > 0 || s.mag >= Wp.cap) return;
    if (Wp.action === 'pump') { const n = Wp.cap - s.mag; s.rl = n*Wp.rl[0] + .2; s.rlShells = n; s.rlNext = .2 + Wp.rl[0]; }
    else { s.rl = s.lock || (s.ch === 0 && !s.spent) ? Wp.rl[1] : Wp.rl[0]; audio.mag(false); }
    sendSt(); updHud();
  }
  function setWeapon(w){ if (!WEAP[w]) return; cur = w; for (const k in GUN) GUN[k].g.visible = k === w; $('ammoW').textContent = WEAP[w].name; rec.vz += 1.5; audio.mag(true); clayT = 2.5; sendSt(); updHud(); toast(WEAP[w].name); }

  /* ---------- HUD ---------- */
  let toastT = 0, shotT = 0;
  function toast(s){ const t = $('toast'); t.textContent = s; t.style.opacity = 1; clearTimeout(toastT); toastT = setTimeout(() => { t.style.opacity = 0; }, 1600); }
  function shotInfo(s, c){ const e = $('shot'); e.textContent = s; e.style.color = c || '#fff'; e.style.opacity = 1; clearTimeout(shotT); shotT = setTimeout(() => { e.style.opacity = 0; }, 3200); }
  function updHud(){
    const s = S[cur], Wp = WEAP[cur];
    $('ammoN').textContent = s.rl > 0 ? '· · ·' : s.mag + (s.ch && !s.spent ? ' + 1' : ' + 0');
    $('ammoW').textContent = Wp.name + (Wp.auto ? ' · ' + (s.mode === 'auto' ? 'AUTOMÁTICO' : 'SEMI') : '');
    const pct = stats.shots ? Math.round(stats.hits/stats.shots*100) : 0;
    $('stats').innerHTML = 'PUNTOS ' + stats.score + '<br>TIROS ' + stats.shots + ' · IMPACTOS ' + stats.hits + ' · ' + pct + '%';
    const n = $('need'); let msg = '';
    if (s.rl > 0) msg = 'Recargando…';
    else if (needRack()) msg = Wp.action === 'bolt' ? '⇦ Cerrojo: tirón seco del celu hacia vos' : Wp.action === 'pump' ? '⇦ Bombeá: tirón seco del celu hacia vos' : '⇦ Soltá la corredera: tirón del celu';
    else if (s.mag + s.ch === 0 || s.lock) msg = (Wp.action === 'semi' ? 'Corredera trabada atrás · ' : 'Sin munición · ') + 'apuntá al piso para recargar';
    n.textContent = msg; n.classList.toggle('hidden', !msg);
  }

  /* ---------- platos de tiro (trap, salen alejándose) ---------- */
  const clays = []; let clayT = 3;
  function launchClay(){ const m = new THREE.Mesh(W.clayG, W.clayM); m.castShadow = true; m.position.set(0, 1.1, -17); scene.add(m);
    const a = rnd(-.45, .45), sp = rnd(24, 28), el = rnd(.22, .36), c = {m, v: new THREE.Vector3(Math.sin(a)*sp*Math.cos(el), Math.sin(el)*sp, -Math.cos(a)*sp*Math.cos(el)), dead: false};
    m.userData = {kind: 'clay', c}; W.hittables.push(m); clays.push(c); audio.trap(); toast('¡PULL!'); }

  /* ---------- red ---------- */
  function onData(d){
    if (d.t === 'o') onOri(d);
    else if (d.t === 'cal') startCal();
    else if (d.t === 'fire') { if (calStep >= 0) { if (d.v) calShot(); trigger = false; return; } trigger = !!d.v; if (trigger) fire(); }
    else if (d.t === 'ads') adsHeld = !!d.v;
    else if (d.t === 'rack') rack();
    else if (d.t === 'reload') reload();
    else if (d.t === 'w') setWeapon(d.w);
    else if (d.t === 'mode') { const s = S[cur]; if (WEAP[cur].auto) { s.mode = s.mode === 'auto' ? 'semi' : 'auto'; audio.dry(); toast(s.mode === 'auto' ? 'Modo AUTOMÁTICO' : 'Modo SEMIAUTOMÁTICO'); sendSt(); updHud(); } }
  }
  const ABC = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; let peer = null;
  function host(){ const code = Array.from({length: 4}, () => ABC[Math.random()*ABC.length|0]).join(''); peer = new Peer(ROOM(code));
    peer.on('open', () => { $('code').textContent = code; $('qr').innerHTML = ''; new QRCode($('qr'), {text: location.origin + location.pathname + '?c=' + code, width: 180, height: 180}); $('st').textContent = 'Escaneá el QR con la cámara del celu'; });
    peer.on('error', e => { if (e.type === 'unavailable-id') { peer.destroy(); host(); } else $('st').textContent = 'Error de conexión (' + e.type + '). Recargá.'; });
    peer.on('connection', c => c.on('open', () => { conn = c; ref = null; c.on('data', onData); c.on('close', () => { if (conn === c) { conn = null; toast('Se desconectó el celu'); } });
      begin(); $('help').classList.remove('hidden'); setTimeout(() => { $('help').classList.add('hidden'); if (!CM && calStep < 0) startCal(); }, 9000); sendSt(); })); }
  if (typeof Peer !== 'undefined') host(); else $('st').textContent = 'No cargó la conexión. Recargá.';
  function begin(){ if (started) return; started = true; audioOn(); $('lobby').classList.add('hidden'); for (const id of ['stats', 'ammo', 'wind']) $(id).classList.remove('hidden'); setWeapon('pistola'); }
  addEventListener('mousemove', e => { if (conn) return; ndcT.x = e.clientX/innerWidth*2 - 1; ndcT.y = -(e.clientY/innerHeight*2 - 1); });
  addEventListener('mousedown', e => { if (conn) return; begin(); if (e.button === 2) adsHeld = true; else { trigger = true; fire(); } });
  addEventListener('mouseup', e => { if (conn) return; if (e.button === 2) adsHeld = false; else trigger = false; });
  addEventListener('contextmenu', e => e.preventDefault());
  addEventListener('keydown', e => { if (conn && !/^[1-4]$/.test(e.key)) return; if (e.key === 'r' || e.key === 'R') reload(); if (e.code === 'Space') rack(); if (e.key === 'b' || e.key === 'B') onData({t: 'mode'}); const w = {1: 'pistola', 2: 'escopeta', 3: 'rifle', 4: 'sniper'}[e.key]; if (w) { begin(); setWeapon(w); } });
  { let s = ''; for (let i=-5;i<=5;i++) if (i) { s += '<circle cx="' + i*24 + '" cy="0" r="2.4" fill="#000"/>'; if (i > 0) s += '<circle cx="0" cy="' + i*24 + '" r="2.4" fill="#000"/>'; else s += '<circle cx="0" cy="' + i*24 + '" r="2.4" fill="#000"/>'; }
    $('mils').innerHTML = s + '<line x1="-170" y1="0" x2="-6" y2="0" stroke="#000" stroke-width="1.3"/><line x1="6" y1="0" x2="170" y2="0" stroke="#000" stroke-width="1.3"/><line x1="0" y1="-170" x2="0" y2="-6" stroke="#000" stroke-width="1.3"/><line x1="0" y1="6" x2="0" y2="170" stroke="#000" stroke-width="1.3"/><circle cx="0" cy="0" r="1.6" fill="#c00"/>'; }

  /* ---------- bucle principal ---------- */
  let prevRaw = performance.now(), fpsRaw = 16, fpsShow = 60, prev = performance.now(), fpsAcc = 0, fpsN = 0, tuned = 0, time = 0;
  const tmp = new THREE.Vector3(), qRel = new THREE.Quaternion(), eRel = new THREE.Euler(0, 0, 0, 'YXZ'), qRec = new THREE.Quaternion(), eRec = new THREE.Euler(), vA = new THREE.Vector3(), vB = new THREE.Vector3();
  function loop(now){
    const dt = Math.min(.05, (now - prev)/1000) || .016; prev = now; time += dt;
    // calidad adaptativa: si la tele no da, baja detalle
    fpsAcc += dt; fpsN++; fpsRaw = .9*fpsRaw + .1*((now - prevRaw) || 16); prevRaw = now; fpsShow = 1000/fpsRaw;
    if (fpsAcc > 3) { const ft = fpsAcc/fpsN; fpsAcc = 0; fpsN = 0;
      if (ft > .036 && tuned < 3 && !FIXQ) { tuned++; if (tuned === 1) { if (smaa) smaa.enabled = false; bloom.resolution.set(innerWidth/2, innerHeight/2); renderer.setPixelRatio(1); } else if (tuned === 2) { renderer.shadowMap.enabled = false; scene.traverse(o => { if (o.material) o.material.needsUpdate = true; }); bloom.enabled = false; } else { renderer.setPixelRatio(.75); } composer.setSize(innerWidth, innerHeight); } }
    const Wp = WEAP[cur], s = S[cur], g = GUN[cur];
    // viento con ráfagas
    windT -= dt; if (windT <= 0) { windT = rnd(6, 14); wind = clamp(wind + rnd(-1.5, 1.5), -4.5, 4.5); }
    windNow += (wind + Math.sin(time*.7)*.6 - windNow)*dt*.5;
    $('wind').textContent = 'Viento ' + Math.abs(windNow).toFixed(1) + ' m/s ' + (windNow > 0 ? '→' : '←');
    W.update(dt, time, windNow);
    // recarga
    if (s.rl > 0) {
      s.rl -= dt;
      if (Wp.action === 'pump') { s.rlNext -= dt; if (s.rlNext <= 0 && s.mag < Wp.cap) { s.mag++; s.rlNext = Wp.rl[0]; audio.shell(); sendSt(); updHud(); } if (s.mag >= Wp.cap) s.rl = 0; }
      if (s.rl <= 0) { s.rl = 0; if (Wp.action !== 'pump') { const wasEmpty = s.lock || (s.ch === 0 && !s.spent); s.mag = Wp.cap; audio.mag(true);
          if (Wp.action === 'semi' && wasEmpty) { s.lock = false; s.mag--; s.ch = 1; setTimeout(() => audio.rack(cur), 150); rec.slide = 1; } }
        sendSt(); updHud(); } }
    if (trigger && Wp.auto && s.mode === 'auto' && now - lastShot > Wp.rate*1000) fire();
    if (conn && calStep < 0 && lastRaw[1] < -.85) { downT += dt; if (downT > .35 && s.rl <= 0) { reload(); downT = -1; } } else if (lastRaw[1] > -.6) downT = 0;
    // puntería y resorte del retroceso
    const sm = 1 - Math.exp(-dt*30); ndc.x += (ndcT.x - ndc.x)*sm; ndc.y += (ndcT.y - ndc.y)*sm;
    adsK += ((adsHeld && calStep < 0 ? 1 : 0) - adsK)*(1 - Math.exp(-dt*11));
    const scoped = !!g.scope && adsK > .85;
    if (scoped) breath = Math.max(0, breath - dt/7); else breath = Math.min(1, breath + dt/3);
    for (const [x, v, K, C] of [['p', 'vp', 140, 16], ['y', 'vy', 150, 18], ['z', 'vz', 260, 24], ['r', 'vr', 160, 18]]) { rec[v] += (-K*rec[x] - C*rec[v])*dt; rec[x] += rec[v]*dt; }
    rec.slide *= Math.exp(-dt*28); rec.rack *= Math.exp(-dt*6);
    const sway = scoped ? .00045 + (1 - breath)*.0022 : .0007*(1 - adsK*.4);
    const swY = Math.sin(time*.9)*sway + Math.sin(time*2.3)*sway*.35, swP = Math.sin(time*1.3 + 1)*sway*.8 + Math.sin(time*.45)*sway*.6;
    const tanV = Math.tan(30*RAD), tanH = tanV*camera.aspect;
    aimY = Math.atan(ndc.x*tanH) + swY + rec.y*.5; aimP = Math.atan(ndc.y*tanV) + swP + rec.p;
    const follow = scoped ? 1 : .08 + .22*adsK;
    camY += (aimY*follow - camY)*(scoped ? 1 : 1 - Math.exp(-dt*6)); camP += ((aimP - (scoped ? 0 : rec.p*.6))*follow - camP)*(scoped ? 1 : 1 - Math.exp(-dt*6));
    camera.rotation.set(camP + rec.p*.15, -camY, rec.r*.06);
    const fov = 60/(1 + (Wp.ads - 1)*(scoped ? 1 : adsK*.999)); if (Math.abs(camera.fov - fov) > .01) { camera.fov = fov; camera.updateProjectionMatrix(); }
    aimE.set(aimP, -aimY, 0, 'YXZ'); aimDir.set(0, 0, -1).applyEuler(aimE);
    // el arma se mueve con tu mano: en la mira, la línea de mira pasa exacto por donde apuntás
    eRel.set(aimP - camP - rec.p*.15, -(aimY - camY), 0, 'YXZ'); qRel.setFromEuler(eRel);
    eRec.set(rec.p*1.2 + (s.rl > 0 ? .55 : 0), (1 - adsK)*g.rot, rec.r*.5 + (s.rl > 0 ? .4 : 0)); qRec.setFromEuler(eRec);
    vA.set(g.hip[0], g.hip[1], g.hip[2]); vB.set(g.ads[0], g.ads[1], g.ads[2]).applyQuaternion(qRel);
    g.rlK = (g.rlK || 0) + ((s.rl > 0 ? 1 : 0) - (g.rlK || 0))*(1 - Math.exp(-dt*9));
    g.g.position.copy(vA).lerp(vB, adsK); g.g.position.z += rec.z*.06; g.g.position.y -= g.rlK*.09;
    g.g.quaternion.copy(qRel).multiply(qRec);
    g.g.visible = !scoped; if (g.stock) for (const m of g.stock) m.visible = adsK < .6;
    if (g.slide) g.slide.position.z = (s.lock ? 1 : rec.slide)*g.travel;
    if (g.pump) g.pump.position.z = Math.sin(Math.min(1, rec.rack)*Math.PI)*g.travel;
    if (g.bolt) { const k = Math.sin(Math.min(1, rec.rack)*Math.PI); g.bolt.position.z = k*g.travel + (cur === 'rifle' ? rec.slide*.03 : 0); if (cur === 'sniper') g.bolt.rotation.z = (s.spent ? .9 : k > .05 ? .9 : 0)*-1*0; }
    // HUD de mira
    const hipDot = adsK < .5 && started && calStep < 0;
    $('dot').classList.toggle('hidden', !hipDot);
    if (hipDot) { tmp.copy(aimDir).multiplyScalar(80).add(camera.position).project(camera); const d = $('dot').style; d.left = ((tmp.x + 1)/2*innerWidth) + 'px'; d.top = ((1 - tmp.y)/2*innerHeight) + 'px'; }
    const rd = $('red'), showRed = !!g.redDot && adsK > .75;
    rd.classList.toggle('hidden', !showRed);
    if (showRed) { tmp.copy(aimDir).multiplyScalar(80).add(camera.position).project(camera); rd.style.left = ((tmp.x + 1)/2*innerWidth) + 'px'; rd.style.top = ((1 - tmp.y)/2*innerHeight) + 'px'; }
    $('scope').classList.toggle('hidden', !scoped); $('mils').classList.toggle('hidden', !scoped);
    if (scoped) { const sc = $('scope').style; sc.setProperty('--sx', (50 + rec.y*60) + '%'); sc.setProperty('--sy', (50 - rec.p*80) + '%'); }
    film.uniforms.time.value = time; film.uniforms.ca.value = scoped ? .012 : 0; film.uniforms.vig.value = scoped ? 0 : .35 + adsK*.25;
    // fogonazo
    if (flashT > 0) { flashT -= dt; if (flashT <= 0) fl1.visible = fl2.visible = false; }
    muzzleLight.intensity *= Math.exp(-dt*45);
    // proyectiles
    stepBullets(dt);
    // platos de tiro
    if (cur === 'escopeta' && started && calStep < 0) { clayT -= dt; if (clayT <= 0) { launchClay(); clayT = rnd(3.5, 5); } }
    for (const c of clays) { if (c.dead) continue; c.v.y -= G*dt; c.v.x += (windNow - c.v.x)*.02*dt; c.m.position.addScaledVector(c.v, dt); c.m.rotation.y += dt*30; if (c.m.position.y < 0) { c.dead = true; c.m.visible = false; } }
    for (let i=clays.length-1;i>=0;i--) if (clays[i].dead && !clays[i].m.visible) { const k = W.hittables.indexOf(clays[i].m); if (k >= 0) W.hittables.splice(k, 1); scene.remove(clays[i].m); clays.splice(i, 1); }
    // botellas/latas que vuelan y vuelven
    for (const B of W.breakables) { if (!B.dead) continue; B.dead -= dt;
      if (B.kind === 'can' && B.dead > 0) { B.v.y -= G*dt; B.m.position.addScaledVector(B.v, dt); B.m.rotation.x += B.av.x*dt; B.m.rotation.z += B.av.z*dt; if (B.m.position.y < .06) { B.m.position.y = .06; B.v.multiplyScalar(.3); B.v.y = Math.abs(B.v.y)*.4; } }
      if (B.dead <= 0) { B.dead = 0; B.m.visible = true; B.m.position.copy(B.home); B.m.rotation.set(0, 0, 0); } }
    // partículas
    for (const p of parts) { p.life -= dt;
      if (p.kind === 'smoke') { const k = 1 - p.life/p.max; p.o.position.addScaledVector(p.v, dt); p.v.multiplyScalar(1 - dt*.8); p.o.scale.setScalar(p.size*(.3 + k*1.8)); p.o.material.opacity = Math.max(0, p.op*(1 - k)*(k < .1 ? k*10 : 1)); }
      else { p.v.y -= G*dt; p.o.position.addScaledVector(p.v, dt); p.o.rotation.x += p.spin.x*dt; p.o.rotation.y += p.spin.y*dt; const gy = groundAt(p.o.position.x, p.o.position.z); if (p.o.position.y < gy + .005) { p.o.position.y = gy + .005; p.v.multiplyScalar(.3); p.v.y = Math.abs(p.v.y)*.25; p.spin.multiplyScalar(.5); } }
      if (p.life <= 0) scene.remove(p.o); }
    for (let i=parts.length-1;i>=0;i--) if (parts[i].life <= 0) parts.splice(i, 1);
    for (let i=0;i<SPN;i++) if (spLife[i] > 0) { spLife[i] -= dt; spVel[i*3+1] -= G*dt; spPos[i*3] += spVel[i*3]*dt; spPos[i*3+1] += spVel[i*3+1]*dt; spPos[i*3+2] += spVel[i*3+2]*dt; if (spLife[i] <= 0) spPos[i*3+1] = -999; }
    sparkG.attributes.position.needsUpdate = true;
    // vainas con rebote y sonido
    for (const sh of shells) { if (sh.rest) continue; sh.v.y -= G*dt; sh.m.position.addScaledVector(sh.v, dt); sh.m.rotation.x += sh.spin.x*dt; sh.m.rotation.y += sh.spin.y*dt; sh.m.rotation.z += sh.spin.z*dt;
      const gy = groundAt(sh.m.position.x, sh.m.position.z) + .005;
      if (sh.m.position.y < gy && sh.v.y < 0) { sh.m.position.y = gy; if (sh.b < 3) { audio.brass(sh.kind); sh.b++; } sh.v.y = -sh.v.y*.35; sh.v.x *= .55; sh.v.z *= .55; sh.spin.multiplyScalar(.45);
        if (Math.abs(sh.v.y) < .25) { sh.rest = true; sh.m.rotation.set(Math.PI/2, rnd(0, 6.28), 0, 'YXZ'); } } }
    // render
    if (window.__noRender) { requestAnimationFrame(loop); return; }
    renderer.setScissorTest(false); renderer.setViewport(0, 0, innerWidth, innerHeight);
    composer.render(dt);
    const sf = $('spotf');
    if (spot && now < spot.until && !scoped) {
      const w = Math.round(innerWidth*.27), h = Math.round(w*.75); sf.style.width = (w + 6) + 'px'; sf.style.height = (h + 6) + 'px'; sf.classList.remove('hidden');
      g.g.visible = false; renderer.setScissorTest(true); renderer.setScissor(21, 21, w, h); renderer.setViewport(21, 21, w, h); spotCam.aspect = w/h; spotCam.updateProjectionMatrix();
      renderer.render(scene, spotCam); renderer.setScissorTest(false); g.g.visible = true;
    } else sf.classList.add('hidden');
    requestAnimationFrame(loop);
  }
  prog('Escaneá el QR con la cámara del celu'); if (peer && peer.open) $('st').textContent = 'Escaneá el QR con la cámara del celu';
  requestAnimationFrame(loop);
  window.__tiro = {get fps(){ return fpsShow; }, ndc, renderer, scene, onData, setWeapon, fire, rack, reload, get stats(){ return stats; }, camera, S, ndcT, startCal, get calStep(){ return calStep; }, get CM(){ return CM; }, get cur(){ return cur; }, begin, setAds: v => { adsHeld = v; }, setTrig: v => { trigger = v; if (v) fire(); }, W, theta, get Q(){ return Q; }, get tuned(){ return tuned; }};
}
start();
