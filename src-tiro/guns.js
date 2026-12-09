// Modelos de armas a escala real (metros), armados con siluetas laterales extruidas.
// Convención: la línea de mira está en y = 0; el arma apunta hacia -z; el origen está en la parte trasera de la mira.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

function shape(pts, holes) {
  const s = new THREE.Shape(pts.map(p => new THREE.Vector2(p[0], p[1])));
  for (const h of holes || []) s.holes.push(new THREE.Path(h.map(p => new THREE.Vector2(p[0], p[1]))));
  return s;
}
// extruye un perfil lateral (X = hacia adelante, Y = arriba) con ancho w, centrado en x = 0
function ext(pts, w, mat, bevel, holes) {
  const b = bevel === undefined ? Math.min(.0018, w*.12) : bevel;
  const g = new THREE.ExtrudeGeometry(shape(pts, holes), {depth: Math.max(.0005, w - 2*b), bevelEnabled: b > 0, bevelThickness: b, bevelSize: b, bevelSegments: 2, curveSegments: 10});
  g.translate(0, 0, -Math.max(.0005, w - 2*b)/2); g.rotateY(Math.PI/2); g.computeVertexNormals();
  const m = new THREE.Mesh(g, mat); m.castShadow = true; return m;
}
// cilindro a lo largo del eje del arma: desde X = x0 hasta X = x1 (hacia adelante), a altura y
function tube(r0, r1, x0, x1, y, mat, seg, open) {
  const g = new THREE.CylinderGeometry(r1, r0, x1 - x0, seg || 20, 1, !!open);
  g.rotateX(-Math.PI/2); g.translate(0, y, -(x0 + x1)/2);
  const m = new THREE.Mesh(g, mat); m.castShadow = true; return m;
}
function lathe(prof, x0, y, mat, seg) { // prof: [[r, dx]...] perfil de revolución a lo largo del eje
  const g = new THREE.LatheGeometry(prof.map(p => new THREE.Vector2(p[0], p[1])), seg || 24);
  g.rotateX(-Math.PI/2); g.translate(0, y, -x0);
  const m = new THREE.Mesh(g, mat); m.castShadow = true; return m;
}
function box(w, h, l, mat, x, y, X) { // X = posición hacia adelante del centro
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, l), mat); m.position.set(x, y, -X); m.castShadow = true; return m;
}

export function buildGuns(T) {
  // T: texturas/materiales compartidos
  const M = T.mats;
  const G = {};

  /* ---------------- Glock 17 (9 mm) ---------------- */
  {
    const g = new THREE.Group(), slide = new THREE.Group();
    // corredera
    slide.add(ext([[0,-.034],[.186,-.034],[.186,-.013],[.18,-.0062],[.006,-.0062],[0,-.0105]], .0255, M.nitride));
    for (let i=0;i<7;i++) slide.add(box(.0262, .021, .0011, M.dark, 0, -.02, .009 + i*.0042));
    for (let i=0;i<5;i++) slide.add(box(.0262, .016, .0011, M.dark, 0, -.022, .15 + i*.004));
    // ventana de expulsión y cañón visible
    slide.add(box(.004, .0085, .042, M.bore, .0112, -.0105, .083));
    slide.add(box(.012, .007, .040, M.barrelSteel, .004, -.011, .083));
    // miras: alza con muesca y guión con punto blanco
    for (const sx of [-.0046, .0046]) slide.add(box(.0034, .0062, .007, M.nitride, sx, -.0031, .012));
    slide.add(box(.0034, .0052, .0035, M.nitride, 0, -.0034, .176));
    { const d = new THREE.Mesh(new THREE.CircleGeometry(.0017, 16), M.white); d.position.set(0, -.0019, -.1741); slide.add(d); }
    for (const sx of [-.0046, .0046]) { const u = new THREE.Mesh(new THREE.PlaneGeometry(.0012, .004), M.white); u.position.set(sx*.55, -.0035, -.0084); slide.add(u); }
    slide.add(tube(.0058, .0058, .186, .1868, -.0215, M.barrelSteel, 18));
    { const b = new THREE.Mesh(new THREE.CircleGeometry(.0046, 16), M.bore); b.position.set(0, -.0215, -.1869); slide.add(b); }
    g.add(slide);
    // armazón de polímero con guardamonte y empuñadura inclinada 22°
    const frame = [[.004,-.0335],[.17,-.0335],[.17,-.046],[.119,-.046],[.119,-.051],[.117,-.071],[.11,-.079],[.074,-.079],[.067,-.074],[.063,-.09],[.057,-.105],[.05,-.12],[.043,-.139],[.04,-.146],[-.022,-.146],[-.026,-.139],[-.018,-.1],[-.01,-.065],[-.006,-.052],[-.017,-.045],[-.015,-.039],[.004,-.039]];
    g.add(ext(frame, .0285, M.polymer, .002, [[[.107,-.05],[.107,-.071],[.076,-.071],[.07,-.061],[.07,-.05]]]));
    g.add(ext([[-.023,-.1],[.06,-.1],[.044,-.142],[-.024,-.142]], .0302, M.polymerStip, .0015));
    g.add(box(.028, .006, .066, M.polymer, 0, -.149, .009));
    for (let i=0;i<3;i++) g.add(box(.0288, .0022, .014, M.dark, 0, -.039 - .0035*i, .155 - i*.002));
    { const t = ext([[.086,-.05],[.09,-.05],[.088,-.068],[.083,-.066]], .006, M.polymer, .001); g.add(t); }
    g.add(box(.0292, .005, .009, M.nitride, 0, -.041, .062));
    const muz = new THREE.Object3D(); muz.position.set(0, -.0215, -.19); g.add(muz);
    const ej = new THREE.Object3D(); ej.position.set(.014, -.012, -.08); g.add(ej);
    G.pistola = {g, slide, muz, ej, h:.0215, hip:[.16, -.17, -.42], ads:[0, 0, -.48], rot:-.05, travel:.045};
  }

  /* ---------------- Remington 870 (calibre 12) ---------------- */
  {
    const g = new THREE.Group(), pump = new THREE.Group();
    g.add(ext([[0,-.012],[.2,-.012],[.2,-.06],[.165,-.064],[.045,-.064],[0,-.058]], .0325, M.blued, .002));
    g.add(box(.004, .02, .065, M.bore, .0163, -.03, .11));
    g.add(ext([[.035,-.064],[.13,-.064],[.125,-.071],[.11,-.088],[.06,-.088],[.04,-.072]], .018, M.blued, .0015, [[[.105,-.068],[.1,-.082],[.07,-.082],[.065,-.068]]]));
    g.add(ext([[.084,-.066],[.088,-.066],[.085,-.081],[.081,-.079]], .006, M.blued, .001));
    g.add(tube(.0108, .0103, .19, .67, -.022, M.blued, 24));
    { const b = new THREE.Mesh(new THREE.CircleGeometry(.0092, 18), M.bore); b.position.set(0, -.022, -.6705); g.add(b); }
    g.add(box(.0075, .0022, .47, M.blued, 0, -.0095, .435));
    for (let i=0;i<14;i++) g.add(box(.0045, .0028, .004, M.blued, 0, -.0118, .22 + i*.032));
    { const bead = new THREE.Mesh(new THREE.SphereGeometry(.0021, 12, 8), M.brassBright); bead.position.set(0, -.0028, -.662); g.add(bead); }
    g.add(tube(.0112, .0112, .19, .6, -.047, M.blued, 20));
    g.add(tube(.0125, .0125, .598, .615, -.047, M.blued, 20));
    pump.add(ext([[.29,-.032],[.47,-.032],[.475,-.04],[.475,-.063],[.468,-.068],[.295,-.068],[.29,-.06]], .046, M.walnut, .006));
    for (let i=0;i<9;i++) pump.add(box(.0465, .002, .004, M.walnutDark, 0, -.05, .31 + i*.018));
    g.add(pump);
    const stock = [ext([[0,-.016],[-.03,-.018],[-.33,-.032],[-.36,-.034],[-.36,-.152],[-.33,-.154],[-.13,-.094],[-.085,-.098],[-.055,-.125],[-.03,-.122],[-.022,-.09],[0,-.064]], .041, M.walnut, .005), ext([[-.36,-.033],[-.385,-.033],[-.385,-.153],[-.36,-.153]], .043, M.rubber, .004)];
    for (const m of stock) g.add(m);
    const muz = new THREE.Object3D(); muz.position.set(0, -.022, -.675); g.add(muz);
    const ej = new THREE.Object3D(); ej.position.set(.02, -.03, -.11); g.add(ej);
    G.escopeta = {g, stock, pump, muz, ej, h:.022, hip:[.155, -.175, -.20], ads:[0, 0, -.2], rot:-.035, travel:.085};
  }

  /* ---------------- AR-15 con punto rojo (5.56) ---------------- */
  {
    const g = new THREE.Group(), bolt = new THREE.Group();
    const Y = -.068; // eje del cañón
    // receptor superior + riel picatinny
    g.add(ext([[0,-.044],[.185,-.044],[.185,-.085],[.012,-.085],[0,-.078]], .0285, M.anod, .0016));
    for (let i=0;i<44;i++) g.add(box(.021, .0034, .0052, M.anod, 0, -.0418, .008 + i*.0099));
    g.add(box(.003, .012, .045, M.bore, .0145, -.066, .1));
    g.add(box(.002, .013, .05, M.anod, .0158, -.066, .1));
    g.add(tube(.0055, .0055, .02, .045, -.074, M.anod, 12).translateX(.017));
    bolt.add(ext([[-.03,-.05],[.01,-.05],[.01,-.056],[-.03,-.056]], .05, M.anod, .002)); g.add(bolt);
    // guardamanos flotante octogonal con ranuras M-LOK
    { const h = tube(.0225, .0225, .185, .45, Y + .003, M.anod, 8); h.rotation.z = Math.PI/8; g.add(h); }
    for (const sx of [-1, 1]) for (let i=0;i<5;i++) g.add(box(.002, .006, .03, M.bore, sx*.0205, Y + .003, .22 + i*.045));
    g.add(tube(.0085, .0082, .45, .58, Y, M.blued, 16));
    g.add(tube(.0105, .0105, .58, .624, Y, M.blued, 16));
    for (let i=0;i<4;i++) { const s = box(.0022, .022, .028, M.bore, 0, Y, .6); s.rotation.z = i*Math.PI/4; s.position.set(0, Y, -.603); g.add(s); }
    { const b = new THREE.Mesh(new THREE.CircleGeometry(.0068, 14), M.bore); b.position.set(0, Y, -.6245); g.add(b); }
    // receptor inferior, brocal, guardamonte y empuñadura
    g.add(ext([[.005,-.085],[.16,-.085],[.16,-.1],[.125,-.104],[.125,-.135],[.07,-.135],[.07,-.104],[.04,-.104],[.005,-.098]], .0275, M.anod, .0016));
    g.add(ext([[.035,-.104],[.07,-.104],[.07,-.12],[.06,-.126],[.03,-.122]], .02, M.anod, .0012, [[[.065,-.107],[.065,-.119],[.04,-.118],[.04,-.107]]]));
    g.add(ext([[.012,-.098],[.04,-.1],[.022,-.19],[-.012,-.19],[-.008,-.17]], .029, M.polymerStip, .003));
    // cargador PMAG curvo (color arena)
    g.add(ext([[.073,-.133],[.122,-.133],[.128,-.17],[.142,-.25],[.153,-.288],[.094,-.296],[.085,-.255],[.078,-.18]], .0225, M.fde, .0025));
    g.add(ext([[.09,-.29],[.157,-.284],[.159,-.297],[.092,-.304]], .027, M.fde, .002));
    // tubo del buffer y culata M4
    const stock = [tube(.0145, .0145, -.24, .0, -.07, M.anod, 20), ext([[-.12,-.05],[-.27,-.052],[-.275,-.06],[-.275,-.155],[-.255,-.158],[-.2,-.1],[-.125,-.088]], .036, M.polymer, .004), ext([[-.275,-.058],[-.288,-.058],[-.288,-.157],[-.275,-.157]], .038, M.rubber, .003)];
    for (const m of stock) g.add(m);
    // punto rojo: tubo abierto con montura (la retícula se ve por la mira)
    g.add(tube(.0195, .0195, .03, .1, 0, M.anodMatte, 28, true));
    g.add(tube(.0145, .0145, .03, .1, 0, M.anodMatte, 28, true));
    { const rg = new THREE.RingGeometry(.0145, .0195, 28); rg.rotateY(Math.PI); const r1 = new THREE.Mesh(rg, M.anodMatte); r1.position.z = -.03; g.add(r1); const r2 = new THREE.Mesh(rg.clone().rotateY(Math.PI), M.anodMatte); r2.position.z = -.1; g.add(r2); }
    { const lens = new THREE.Mesh(new THREE.CircleGeometry(.0145, 28), M.lens); lens.position.z = -.099; g.add(lens); }
    g.add(box(.022, .022, .05, M.anodMatte, 0, -.028, .065));
    { const t = new THREE.Mesh(new THREE.CylinderGeometry(.0065, .0065, .01, 14), M.anodMatte); t.position.set(0, .024, -.065); g.add(t); }
    const muz = new THREE.Object3D(); muz.position.set(0, Y, -.63); g.add(muz);
    const ej = new THREE.Object3D(); ej.position.set(.018, -.066, -.1); g.add(ej);
    G.rifle = {g, stock, bolt, muz, ej, h:.068, hip:[.15, -.15, -.2], ads:[0, 0, -.2], rot:-.03, travel:.03, redDot:true};
  }

  /* ---------------- Remington 700 + mira 3-9x40 (.308) ---------------- */
  {
    const g = new THREE.Group(), bolt = new THREE.Group();
    const Y = -.046;
    g.add(ext([[-.39,-.048],[-.12,-.04],[-.02,-.054],[.2,-.06],[.56,-.064],[.565,-.072],[.56,-.088],[.16,-.096],[.13,-.108],[.04,-.108],[0,-.1],[-.035,-.118],[-.065,-.165],[-.095,-.163],[-.085,-.118],[-.12,-.108],[-.36,-.175],[-.39,-.176]], .044, M.walnut, .007));
    g.add(ext([[-.39,-.047],[-.41,-.047],[-.41,-.177],[-.39,-.177]], .046, M.rubber, .004));
    g.add(ext([[.035,-.104],[.13,-.104],[.125,-.111],[.11,-.13],[.06,-.13],[.042,-.112]], .016, M.blued, .0012, [[[.105,-.108],[.1,-.124],[.07,-.124],[.064,-.108]]]));
    g.add(tube(.0172, .0172, -.025, .2, Y, M.blued, 24));
    g.add(lathe([[0,0],[.0125,0],[.0125,.03],[.0095,.46],[.0092,.475],[0,.475]], .2, Y, M.blued, 24));
    { const b = new THREE.Mesh(new THREE.CircleGeometry(.0038, 12), M.bore); b.position.set(0, Y, -.6755); g.add(b); }
    // cerrojo con manija y bocha
    bolt.add(tube(.0105, .0105, -.06, -.02, Y, M.steelBright, 18));
    { const arm = new THREE.Mesh(new THREE.CylinderGeometry(.0034, .0034, .055, 10), M.steelBright); arm.rotation.z = Math.PI/2 - .55; arm.position.set(.028, Y - .012, .02); arm.castShadow = true; bolt.add(arm);
      const knob = new THREE.Mesh(new THREE.SphereGeometry(.0095, 16, 12), M.steelBright); knob.position.set(.052, Y - .027, .02); knob.castShadow = true; bolt.add(knob); }
    g.add(bolt);
    // mira telescópica
    g.add(tube(.0152, .0152, -.04, .22, 0, M.anodMatte, 32));
    g.add(lathe([[.0152,0],[.026,.05],[.0265,.1],[.0255,.103],[0,.103]], .22, 0, M.anodMatte, 32));
    g.add(lathe([[0,0],[.0205,0],[.021,.06],[.0152,.08]], -.12, 0, M.anodMatte, 32));
    { const l1 = new THREE.Mesh(new THREE.CircleGeometry(.024, 32), M.lens); l1.position.z = -.323; g.add(l1); }
    { const e = new THREE.Mesh(new THREE.CylinderGeometry(.0108, .0108, .026, 20), M.anodMatte); e.position.set(0, .026, -.1025); g.add(e);
      const w = new THREE.Mesh(new THREE.CylinderGeometry(.0108, .0108, .026, 20), M.anodMatte); w.rotation.z = Math.PI/2; w.position.set(.026, 0, -.1025); g.add(w); }
    for (const X of [.015, .165]) { g.add(tube(.0185, .0185, X - .008, X + .008, 0, M.blued, 24)); g.add(box(.012, .03, .016, M.blued, 0, -.022, X)); }
    g.add(box(.014, .006, .22, M.blued, 0, -.031, .09));
    const muz = new THREE.Object3D(); muz.position.set(0, Y, -.68); g.add(muz);
    const ej = new THREE.Object3D(); ej.position.set(.02, Y + .005, -.05); g.add(ej);
    G.sniper = {g, bolt, muz, ej, h:.046, hip:[.155, -.17, -.22], ads:[0, 0, -.2], rot:-.03, travel:.075, scope:true};
  }

  for (const k in G) G[k].g.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  /* ---------------- manos con guantes y antebrazos (el arma en tu mano) ---------------- */
  const glove = new THREE.MeshStandardMaterial({color: 0x2a2b2d, roughness: .85, metalness: .05});
  const glove2 = new THREE.MeshStandardMaterial({color: 0x3a3b36, roughness: .9});
  const sleeve = new THREE.MeshStandardMaterial({color: 0x2e3236, roughness: .97});
  const P = (l, y, X) => new THREE.Vector3(l, y, -X);
  function hand(par, l, y, X, w, h, len, rx, rz){ const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, len, 3, Math.min(w, h, len)*.38), glove); m.position.copy(P(l, y, X)); m.rotation.set(rx || 0, 0, rz || 0); m.castShadow = true; par.add(m);
    for (let i=0;i<4;i++) { const k = new THREE.Mesh(new RoundedBoxGeometry(w*.3, h*.2, len*.22, 2, .003), glove2); k.position.set(m.position.x + (l >= 0 ? -1 : 1)*w*.42, m.position.y + h*(.32 - i*.21), m.position.z - len*.05); k.rotation.copy(m.rotation); par.add(k); }
    return m; }
  function limb(par, a, b, r, mat){ const A = P(...a), B = P(...b), d = B.clone().sub(A), L = d.length();
    const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, L, 6, 14), mat); m.position.copy(A).addScaledVector(d, .5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); m.castShadow = true; par.add(m); return m; }
  { const g = G.pistola.g; // agarre a dos manos (isósceles)
    hand(g, .006, -.103, .014, .05, .086, .07, -.38);
    hand(g, -.03, -.1, .02, .03, .08, .075, -.38);
    limb(g, [-.02, -.047, .035], [-.02, -.05, .1], .0085, glove);
    limb(g, [.03, -.145, -.03], [.15, -.33, -.38], .03, sleeve);
    limb(g, [-.038, -.142, -.025], [-.16, -.33, -.38], .03, sleeve); }
  { const g = G.rifle.g, Y = -.068;
    hand(g, .003, -.14, .016, .048, .08, .065, -.3);
    limb(g, [.022, -.18, -.01], [.17, -.31, -.3], .031, sleeve);
    hand(g, -.004, Y - .016, .33, .06, .046, .09, 0, .25);
    limb(g, [-.022, Y - .04, .31], [-.19, -.3, .02], .03, sleeve); }
  { const g = G.escopeta.g, pump = G.escopeta.pump;
    hand(g, .003, -.1, -.045, .05, .075, .07, -.5);
    limb(g, [.022, -.13, -.07], [.17, -.29, -.34], .031, sleeve);
    hand(pump, -.003, -.066, .38, .062, .048, .1, 0, .25);
    limb(pump, [-.024, -.085, .36], [-.19, -.3, .05], .03, sleeve); }
  { const g = G.sniper.g;
    hand(g, .003, -.135, -.065, .05, .075, .07, -.6);
    limb(g, [.022, -.165, -.09], [.17, -.31, -.37], .031, sleeve);
    hand(g, -.004, -.104, .3, .062, .046, .09, 0, .25);
    limb(g, [-.022, -.12, .28], [-.19, -.3, 0], .03, sleeve); }
  return G;
}

// vainas servidas por calibre
export function brassGeo(kind) {
  const P = {
    pistola: [[0,0],[.005,0],[.005,.001],[.0048,.0012],[.0049,.019],[.0047,.019],[0,.019]],
    rifle:   [[0,0],[.0048,0],[.0048,.001],[.0046,.0013],[.0047,.036],[.0031,.039],[.0031,.045],[0,.045]],
    sniper:  [[0,0],[.006,0],[.006,.0012],[.0057,.0016],[.0059,.039],[.0043,.043],[.0043,.051],[0,.051]],
    escopeta:[[0,0],[.0104,0],[.0104,.002],[.0101,.003],[.0101,.07],[0,.07]]
  }[kind];
  const g = new THREE.LatheGeometry(P.map(p => new THREE.Vector2(p[0], p[1])), 12);
  g.translate(0, -P[P.length-1][1]/2, 0);
  return g;
}
