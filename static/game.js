// 程式冒險島 3D:場景 / 模型 / 動畫鏡頭 / 事件演出 / HUD / API / 主流程 (單檔)
// Three.js:優先用 static/vendor/three.module.js,沒有就從 CDN 載入
let _T;
try { _T = await import('/static/vendor/three.module.js'); }
catch (e) { _T = await import('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js'); }
const THREE = _T;

// ===== scene =====
const PC = ['#ff6b8b', '#6bb8ff', '#6be3a0', '#ffc46b'];
const TN = { start: '起點', normal: '一般', quiz: '問答', lucky: '幸運', trap: '陷阱', goal: '城堡' };
const SY = { start: '⚑', normal: '·', quiz: '?', lucky: '★', trap: '▲', goal: '城' };
const TC = { start: 0xc9d2f5, normal: 0xe0d6ff, quiz: 0x93d9ff, lucky: 0xffe595, trap: 0xffa3bf, goal: 0xcaa6ff };
const R = new THREE.WebGLRenderer({ antialias: true, canvas: document.getElementById('c') });
R.shadowMap.enabled = true; R.setPixelRatio(Math.min(devicePixelRatio, 2));
const sc = new THREE.Scene(); sc.background = new THREE.Color(0x1b1140); sc.fog = new THREE.Fog(0x1b1140, 32, 70);
const cam = new THREE.PerspectiveCamera(40, 1, .1, 100);
sc.add(new THREE.HemisphereLight(0xffd9f2, 0x4a3a8a, 1.0));
const sun = new THREE.DirectionalLight(0xfff1e6, 1.5); sun.position.set(-8, 14, 8); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
Object.assign(sun.shadow.camera, { left: -10, right: 10, top: 10, bottom: -10 }); sc.add(sun);
const rim = new THREE.DirectionalLight(0xff9ad5, .9); rim.position.set(8, 6, -10); sc.add(rim);
const mat = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .8, ...o });
const base = new THREE.Mesh(new THREE.CylinderGeometry(9.5, 10, .5, 48), mat(0x44327f)); base.position.y = -.4; base.receiveShadow = true; sc.add(base);
const hub = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, .2, 32), mat(0x7a5cc0, { emissive: 0x3a1a6a })); hub.position.y = -.05; sc.add(hub); // 分數槽
const tp = i => { const a = i / 20 * Math.PI * 2 + Math.PI / 2; return new THREE.Vector3(7 * Math.cos(a), .125, 7 * Math.sin(a)); };
const off = i => new THREE.Vector3(i % 2 ? .28 : -.28, 0, i > 1 ? .28 : -.28);
const tiles = [];
const board = new THREE.Group(); sc.add(board);
let gateMat = null;
const lightGate = () => gateMat && gateMat.emissive.setHex(0xff8fd0);
function label(num, t) {
  const c = document.createElement('canvas'); c.width = 160; c.height = 80; const x = c.getContext('2d');
  x.fillStyle = '#3a2578cc'; x.fillRect(0, 0, 160, 80); x.fillStyle = '#fff'; x.textAlign = 'center';
  x.font = 'bold 34px sans-serif'; x.fillText(String(num), 80, 36); x.font = '24px sans-serif'; x.fillText(SY[t] + TN[t], 80, 68);
  const tex = new THREE.CanvasTexture(c); tex.magFilter = THREE.NearestFilter;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex })); s.scale.set(1.2, .6, 1); return s;
}
function rbox(w, d, h, r) { // 圓角厚片
  const s = new THREE.Shape(), x = -w / 2, y = -d / 2, bt = .02;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + d - r); s.quadraticCurveTo(x + w, y + d, x + w - r, y + d);
  s.lineTo(x + r, y + d); s.quadraticCurveTo(x, y + d, x, y + d - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  const dep = h - 2 * bt, g = new THREE.ExtrudeGeometry(s, { depth: dep, bevelEnabled: true, bevelSize: bt, bevelThickness: bt, bevelSegments: 2, curveSegments: 8 });
  g.rotateX(-Math.PI / 2); g.translate(0, -dep / 2, 0); return g;
}
function buildBoard(types) {
  board.clear(); tiles.length = 0;
  const glow = new THREE.MeshStandardMaterial({ color: 0xffc2ee, emissive: 0xd060b0 });
  types.forEach((t, i) => {
    const g = rbox(1.4, 1.4, .25, .3), m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: TC[t], roughness: .45, emissive: 0 }));
    m.position.copy(tp(i)); m.position.y = 0; m.receiveShadow = true;
    board.add(m); tiles.push(m);
    const l = label(i, t); l.position.copy(tp(i)); l.position.y = 1.15; board.add(l);
    if (i < types.length - 1) { // 導光條 (電路狀連線)
      const a = tp(i), b = tp(i + 1), s = new THREE.Mesh(new THREE.BoxGeometry(.12, .05, Math.max(.1, a.distanceTo(b) - 1.4)), glow);
      s.position.copy(a).add(b).multiplyScalar(.5); s.position.y = .13; s.lookAt(b.x, .13, b.z); board.add(s);
    }
  });
  const a = 19 / 20 * Math.PI * 2 + Math.PI / 2, tg = new THREE.Vector3(-Math.sin(a), 0, Math.cos(a));
  gateMat = mat(0xb694ff, { emissive: 0 });
  [-.85, .85].forEach(s => { const p = new THREE.Mesh(new THREE.BoxGeometry(.25, 1.6, .25), gateMat); p.position.copy(tp(19)).addScaledVector(tg, s); p.position.y = .9; board.add(p); });
  const lt = new THREE.Mesh(new THREE.BoxGeometry(2.1, .25, .3), gateMat); lt.position.copy(tp(19)); lt.position.y = 1.8; lt.rotation.y = -(a + Math.PI / 2); board.add(lt);
}
// 旗布、浮塵、後景浮島與浮橋
const flagG = new THREE.PlaneGeometry(1.2, .7, 8, 2), flag = new THREE.Mesh(flagG, mat(0xff9ad5, { side: 2 })); flag.position.set(.65, 2.3, 0);
const pole = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, 2.6, 8), mat(0xe8dcff)); pole.position.y = 1.3; sc.add(pole, flag);
const N = 90, dp = new Float32Array(N * 3); for (let i = 0; i < N; i++) { dp[i * 3] = (Math.random() - .5) * 18; dp[i * 3 + 1] = Math.random() * 6; dp[i * 3 + 2] = (Math.random() - .5) * 18; }
const dust = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(dp, 3)), new THREE.PointsMaterial({ color: 0xffe6ff,
