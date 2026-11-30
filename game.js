// 程式冒險島 3D:場景 / 模型 / 動畫鏡頭 / 事件演出 / HUD / API / 主流程 (單檔)
// Three.js:優先用 static/vendor/three.module.js,沒有就從 CDN 載入
let _T;
try { _T = await import('/static/vendor/three.module.js'); }
catch (e) { _T = await import('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js'); }
const THREE = _T;

// ===== scene =====
const PC = ['#e74c3c', '#3498db', '#27ae60', '#f39c12'];
const TN = { start: '起點', normal: '一般', quiz: '問答', lucky: '幸運', trap: '陷阱', goal: '城堡' };
const SY = { start: '⚑', normal: '·', quiz: '?', lucky: '★', trap: '▲', goal: '城' };
const TC = { start: 0x8a9a9a, normal: 0x66727c, quiz: 0x3aa0d8, lucky: 0xe8c547, trap: 0xe8704a, goal: 0xa070d0 };
const R = new THREE.WebGLRenderer({ antialias: true, canvas: document.getElementById('c') });
R.shadowMap.enabled = true; R.setPixelRatio(Math.min(devicePixelRatio, 2));
const sc = new THREE.Scene(); sc.background = new THREE.Color(0x0e1822); sc.fog = new THREE.Fog(0x0e1822, 32, 70);
const cam = new THREE.PerspectiveCamera(40, 1, .1, 100);
sc.add(new THREE.HemisphereLight(0x9ec5ff, 0x1a2230, .9));
const sun = new THREE.DirectionalLight(0xffffff, 1.6); sun.position.set(-8, 14, 8); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
Object.assign(sun.shadow.camera, { left: -10, right: 10, top: 10, bottom: -10 }); sc.add(sun);
const rim = new THREE.DirectionalLight(0x5ad0ff, .7); rim.position.set(8, 6, -10); sc.add(rim);
const mat = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .8, ...o });
const base = new THREE.Mesh(new THREE.CylinderGeometry(9.5, 10, .5, 48), mat(0x1d2a36)); base.position.y = -.4; base.receiveShadow = true; sc.add(base);
const hub = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, .2, 32), mat(0x2c4a5e, { emissive: 0x0a2a3a })); hub.position.y = -.05; sc.add(hub); // 分數槽
const tp = i => { const a = i / 20 * Math.PI * 2 + Math.PI / 2; return new THREE.Vector3(7 * Math.cos(a), .125, 7 * Math.sin(a)); };
const off = i => new THREE.Vector3(i % 2 ? .28 : -.28, 0, i > 1 ? .28 : -.28);
const tiles = [];
const board = new THREE.Group(); sc.add(board);
let gateMat = null;
const lightGate = () => gateMat && gateMat.emissive.setHex(0xaa66ff);
function label(num, t) {
  const c = document.createElement('canvas'); c.width = 160; c.height = 80; const x = c.getContext('2d');
  x.fillStyle = '#000a'; x.fillRect(0, 0, 160, 80); x.fillStyle = '#fff'; x.textAlign = 'center';
  x.font = 'bold 34px sans-serif'; x.fillText(String(num), 80, 36); x.font = '24px sans-serif'; x.fillText(SY[t] + TN[t], 80, 68);
  const tex = new THREE.CanvasTexture(c); tex.magFilter = THREE.NearestFilter;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex })); s.scale.set(1.2, .6, 1); return s;
}
function buildBoard(types) {
  board.clear(); tiles.length = 0;
  const glow = new THREE.MeshStandardMaterial({ color: 0x66e6ff, emissive: 0x2299bb });
  types.forEach((t, i) => {
    const g = new THREE.BoxGeometry(1.4, .25, 1.4), m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: TC[t], roughness: .5, emissive: 0 }));
    m.position.copy(tp(i)); m.position.y = 0; m.receiveShadow = true;
    m.add(new THREE.LineSegments(new THREE.EdgesGeometry(g), new THREE.LineBasicMaterial({ color: 0x9fe8ff })));  // 亮邊
    board.add(m); tiles.push(m);
    const l = label(i, t); l.position.copy(tp(i)); l.position.y = 1.15; board.add(l);
    if (i < types.length - 1) { // 導光條 (電路狀連線)
      const a = tp(i), b = tp(i + 1), s = new THREE.Mesh(new THREE.BoxGeometry(.12, .05, Math.max(.1, a.distanceTo(b) - 1.4)), glow);
      s.position.copy(a).add(b).multiplyScalar(.5); s.position.y = .13; s.lookAt(b.x, .13, b.z); board.add(s);
    }
  });
  const a = 19 / 20 * Math.PI * 2 + Math.PI / 2, tg = new THREE.Vector3(-Math.sin(a), 0, Math.cos(a));
  gateMat = mat(0x6a4a90, { emissive: 0 });
  [-.85, .85].forEach(s => { const p = new THREE.Mesh(new THREE.BoxGeometry(.25, 1.6, .25), gateMat); p.position.copy(tp(19)).addScaledVector(tg, s); p.position.y = .9; board.add(p); });
  const lt = new THREE.Mesh(new THREE.BoxGeometry(2.1, .25, .3), gateMat); lt.position.copy(tp(19)); lt.position.y = 1.8; lt.rotation.y = -(a + Math.PI / 2); board.add(lt);
}
// 旗布、浮塵、後景浮島與浮橋
const flagG = new THREE.PlaneGeometry(1.2, .7, 8, 2), flag = new THREE.Mesh(flagG, mat(0xff9a4a, { side: 2 })); flag.position.set(.65, 2.3, 0);
const pole = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, 2.6, 8), mat(0x8899aa)); pole.position.y = 1.3; sc.add(pole, flag);
const N = 90, dp = new Float32Array(N * 3); for (let i = 0; i < N; i++) { dp[i * 3] = (Math.random() - .5) * 18; dp[i * 3 + 1] = Math.random() * 6; dp[i * 3 + 2] = (Math.random() - .5) * 18; }
const dust = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(dp, 3)), new THREE.PointsMaterial({ color: 0x7fd8ff, size: .07, transparent: true, opacity: .6 })); sc.add(dust);
const deco = new THREE.Group(), dm = mat(0x2a3b4a, { roughness: 1 }); sc.add(deco);
[[-14, -3, -12, 3], [15, -2, -10, 2.5], [0, -4, -19, 4]].forEach(([x, y, z, r]) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r * .7, .8, 6), dm); m.position.set(x, y, z); deco.add(m); });
{ const a = new THREE.Vector3(-7, -.3, -7), b = new THREE.Vector3(-13, -2.8, -11), br = new THREE.Mesh(new THREE.BoxGeometry(.6, .1, a.distanceTo(b)), dm); br.position.copy(a).add(b).multiplyScalar(.5); br.lookAt(b); deco.add(br); }
let low = false;
function ambient(t) {
  const p = flagG.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i); p.setZ(i, Math.sin(t / 250 + x * 3) * .08 * (x + .6)); } p.needsUpdate = true;
  if (!low) { const a = dust.geometry.attributes.position; for (let i = 0; i < N; i++) { let y = a.getY(i) + .003; if (y > 6) y = 0; a.setY(i, y); } a.needsUpdate = true; }
}
function setLowPerf(on) {
  low = on; R.shadowMap.enabled = !on; sun.castShadow = !on; R.setPixelRatio(on ? 1 : Math.min(devicePixelRatio, 2));
  if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } sun.shadow.mapSize.set(on ? 512 : 1024, on ? 512 : 1024);
  dust.visible = !on; deco.visible = !on; sc.traverse(o => { if (o.material) o.material.needsUpdate = true; });
}

// ===== models =====
const CHAR = ['程式探險員', 'AI 機器人', '駭客貓', '教學機器人'];
const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .55, ...o });
function mkPawn(i) {
  const g = new THREE.Group(), m = M(PC[i]), dk = M(0x24323f), glow = M(0x66e6ff, { emissive: 0x2299bb });
  const body = new THREE.Mesh(new THREE.CylinderGeometry(.2, .28, .5, 16), m); body.position.y = .25;
  const head = new THREE.Group(); head.position.y = .72;
  const add = (geo, mt, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, mt); o.position.set(x, y, z); head.add(o); };
  if (i === 0) { add(new THREE.SphereGeometry(.2, 16, 12), M(0xffd9b0)); add(new THREE.CylinderGeometry(.27, .27, .04, 16), m, 0, .12, 0); add(new THREE.CylinderGeometry(.14, .16, .14, 16), m, 0, .2, 0); }
  else if (i === 1) { add(new THREE.BoxGeometry(.38, .32, .32), m); add(new THREE.BoxGeometry(.3, .08, .02), glow, 0, .03, .17); add(new THREE.CylinderGeometry(.02, .02, .2, 8), dk, 0, .26, 0); add(new THREE.SphereGeometry(.05, 8, 8), glow, 0, .38, 0); }
  else if (i === 2) { add(new THREE.SphereGeometry(.21, 16, 12), dk); add(new THREE.ConeGeometry(.08, .2, 4), m, -.12, .22, 0); add(new THREE.ConeGeometry(.08, .2, 4), m, .12, .22, 0); add(new THREE.BoxGeometry(.34, .07, .04), glow, 0, .03, .19); }
  else { add(new THREE.OctahedronGeometry(.25), m); add(new THREE.BoxGeometry(.5, .04, .5), dk, 0, .27, 0); }
  g.add(body, head);
  const limbs = [[-.3, .5], [.3, .5], [-.12, .05], [.12, .05]].map(([x, y], k) => { // 四肢樞軸
    const p = new THREE.Group(); p.position.set(x, y, 0);
    const l = new THREE.Mesh(new THREE.BoxGeometry(.1, k < 2 ? .3 : .25, .1), m); l.position.y = -.12; p.add(l); g.add(p); return p;
  });
  g.traverse(o => { o.castShadow = true; }); g.userData = { head, limbs }; return g;
}
function mkCard(topic) { // 題卡:以底邊為鉸鏈翻起
  const c = document.createElement('canvas'); c.width = 256; c.height = 192; const x = c.getContext('2d');
  x.fillStyle = '#10324a'; x.fillRect(0, 0, 256, 192); x.strokeStyle = '#66e6ff'; x.lineWidth = 6; x.strokeRect(6, 6, 244, 180);
  x.fillStyle = '#fff'; x.textAlign = 'center'; x.font = 'bold 64px sans-serif'; x.fillText('?', 128, 90); x.font = '28px sans-serif'; x.fillText(topic || '問答', 128, 150);
  const mats = [0, 1, 2, 3, 4, 5].map(k => k === 4 ? M(0xffffff, { map: new THREE.CanvasTexture(c), emissive: 0x112233 }) : M(0x1c3a52));
  const pivot = new THREE.Group(), card = new THREE.Mesh(new THREE.BoxGeometry(1.1, .82, .05), mats); card.position.y = .41; pivot.add(card); return pivot;
}
const mkChip = delta => new THREE.Mesh(new THREE.CylinderGeometry(.2, .2, .08, 20), M(delta > 0 ? 0xffd34a : 0xcc3333, { emissive: 0x442200 }));

// ===== anim =====
const ctl = { skip: false, auto: true, top: false, busy: false };
const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
const anim = (ms, fn) => new Promise(res => {
  if (ctl.skip || ms <= 0) { fn(1); return res(); }
  const t0 = performance.now();
  (function f(n) { const t = Math.min(1, (n - t0) / ms); fn(ease(t)); if (t < 1 && !ctl.skip) requestAnimationFrame(f); else { fn(1); res(); } })(t0);
});
let camP = new THREE.Vector3(0, 30, 30), camL = new THREE.Vector3();
const setCam = (p, l) => { camP.copy(p); camL.copy(l); };
const homeView = () => { const d = 19 * Math.max(1, 1.3 / cam.aspect); return ctl.top ? [new THREE.Vector3(0, d * 1.05, .01), new THREE.Vector3()] : [new THREE.Vector3(0, d * .7, d * .7), new THREE.Vector3()]; };
function camTo(p, l, ms) { const p0 = camP.clone(), l0 = camL.clone(); return anim(ms, t => { camP.lerpVectors(p0, p, t); camL.lerpVectors(l0, l, t); }); }
const goHome = ms => { const [p, l] = homeView(); return camTo(p, l, ms); };
const applyCam = () => { cam.position.copy(camP); cam.lookAt(camL); };
function fit() {
  const s = document.getElementById('stage'); R.setSize(s.clientWidth, s.clientHeight, false);
  cam.aspect = s.clientWidth / s.clientHeight; cam.updateProjectionMatrix();
  if (!ctl.busy) { const [p, l] = homeView(); setCam(p, l); }
}

// ===== fx =====
async function highlight(pw) { await anim(160, t => pw.scale.setScalar(1 + .25 * Math.sin(t * Math.PI))); pw.scale.setScalar(1); }
async function walk(pw, p, from, to) { // 逐格行走,經過的格子亮起
  const st = Math.sign(to - from); if (!st) return;
  for (let k = from + st; k !== to + st; k += st) {
    const a = tp(k - st).add(off(p)), b = tp(k).add(off(p)); tiles[k].material.emissive.setHex(0x33aacc);
    await anim(220, t => { pw.position.lerpVectors(a, b, t); pw.position.y = a.y + Math.sin(t * Math.PI) * .35; pw.userData.limbs.forEach((l, j) => { l.rotation.x = Math.sin(t * Math.PI) * .9 * (j % 2 ? 1 : -1); }); });
  }
  pw.userData.limbs.forEach(l => { l.rotation.x = 0; }); tiles.forEach(t => t.material.emissive.setHex(0));
}
let card = null;
const closeCard = () => { if (card) { sc.remove(card); card = null; } };
async function raiseCard(at, topic) {
  closeCard(); card = mkCard(topic); card.position.copy(tp(at)); card.rotation.x = -Math.PI / 2; sc.add(card);
  await anim(600, t => { card.rotation.x = -Math.PI / 2 * (1 - t); card.position.y = .13 + .3 * t; });
}
async function ripple(at) {
  const r = new THREE.Mesh(new THREE.RingGeometry(.2, .3, 32), new THREE.MeshBasicMaterial({ color: 0xff7a3a, transparent: true, side: 2 }));
  r.rotation.x = -Math.PI / 2; r.position.copy(tp(at)); r.position.y = .3; sc.add(r);
  await anim(700, t => { r.scale.setScalar(1 + t * 4); r.material.opacity = 1 - t; }); sc.remove(r);
}
async function chipFly(at, delta) {
  const c = mkChip(delta), a = tp(at).setY(1), b = new THREE.Vector3(0, .3, 0); sc.add(c);
  await anim(600, t => c.position.lerpVectors(a, b, t)); sc.remove(c);
}

// ===== hud =====
const $ = id => document.getElementById(id);
const el = (tag, txt, o = {}) => Object.assign(document.createElement(tag), { textContent: txt, ...o });
const log = t => { $('log').append(el('div', t)); $('log').scrollTop = 1e9; };
const msg = t => { $('msg').textContent = t; };
function reset() { $('log').replaceChildren(); msg(''); $('dice').textContent = '🎲 -'; $('over').classList.add('hide'); }
function showOver(S) {
  $('ot').textContent = '🏆 勝利者:' + S.players[S.winner].name;
  $('rk').replaceChildren(...S.ranking.map((r, i) => el('div', `第 ${i + 1} 名:${r.name}  ${r.score} 分(答錯 ${r.wrong} 題)`)),
    el('div', `(${S.players[S.finisher].name} 率先抵達城堡,但以總分判勝)`));
  $('over').classList.remove('hide');
}
function render(S, ui) { // ui: {busy, sel, onRoll, onPick, onSubmit}
  const cur = S.players[S.cur], over = S.phase === 'over';
  $('players').replaceChildren(...S.players.map((p, i) => {
    const d = el('div', `${i === S.cur && !over ? '▶ ' : ''}${i + 1}. ${p.name}(${CHAR[i]})  位置 ${p.pos}  分數 ${p.score}${p.skip ? '  (暫停)' : ''}`, { className: 'pl' + (i === S.cur ? ' cur' : '') });
    d.style.borderLeft = '6px solid ' + PC[i]; return d;
  }));
  $('turn').textContent = over ? '遊戲結束' : `輪到:${cur.name}(${S.phase === 'roll' ? '請擲骰' : '請作答'})`;
  $('next').textContent = over ? '下一步:查看排行,可再玩一局' : S.phase === 'roll' ? '下一步:按「擲骰子」' : '下一步:選一個答案,再按「送出答案」';
  $('ver').textContent = S.note;
  const A = $('actions'); A.replaceChildren();
  if (S.phase === 'roll') A.append(el('button', cur.skip ? '本回合暫停,按此跳過' : '🎲 擲骰子', { disabled: ui.busy, onclick: ui.onRoll }));
  if (S.phase === 'answer') {
    A.append(el('div', `[${S.question.topic}] ${S.question.text}`, { style: 'font-weight:bold;margin:6px 0' }));
    for (const [k, v] of Object.entries(S.question.options))
      A.append(el('button', `${k}. ${v}`, { disabled: ui.busy, className: ui.sel === k ? 'sel' : '', style: 'display:block;width:100%;text-align:left', onclick: () => ui.onPick(k) }));
    A.append(el('button', '送出答案', { disabled: ui.busy || !ui.sel, onclick: ui.onSubmit }));
  }
  const b = A.querySelector('button:not(:disabled)'); if (b) b.focus({ preventScroll: true });
  if (over && !ui.busy) showOver(S);
}

// ===== api =====
const J = async (u, b) => (await fetch(u, b ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) } : {})).json();
const newGame = names => J('/api/new', { names });
const restartGame = () => J('/api/restart', {});
const getState = () => J('/api/state');
const postAction = b => J('/api/action', b);

// ===== main =====
let S = null, sel = null, aid = 0; const pawns = [];

function sync() {
  if (!S) return;
  S.players.forEach((p, i) => pawns[i].position.copy(tp(p.pos)).add(off(i)));
  if (S.phase !== 'answer') closeCard();
  render(S, { busy: ctl.busy, sel, onRoll: () => act({ type: 'roll' }), onPick: k => { sel = k; sync(); }, onSubmit: () => act({ type: 'answer', choice: sel }) });
}
const canCam = () => ctl.auto && !ctl.skip && !ctl.top;
async function play(evs) { // 依伺服器事件順序播放
  for (const e of evs) {
    if (e.text) log(e.text);
    if (e.t === 'move' || e.t === 'shift') {
      if (e.dice) $('dice').textContent = '🎲 ' + e.dice;
      await highlight(pawns[e.p]);
      const w = walk(pawns[e.p], e.p, e.from, e.to);
      await (canCam() ? Promise.all([camTo(tp(e.to).multiplyScalar(.6).add(new THREE.Vector3(0, 9, 9)), tp(e.to).multiplyScalar(.5), 400), w]) : w);
    } else if (e.t === 'quiz') {
      if (canCam()) await camTo(tp(e.tile).add(new THREE.Vector3(0, 1.4, 3.2)), tp(e.tile).add(new THREE.Vector3(0, .5, 0)), 400);
      await raiseCard(e.tile, e.topic);
    } else if (e.t === 'score') { if (e.delta < 0) await ripple(e.at); await chipFly(e.at, e.delta); }
    else if (e.t === 'answer') msg(e.text + (e.explain ? '\n重點:' + e.explain : ''));
    else if (e.t === 'end') { lightGate(); ctl.top = true; await goHome(500); await anim(900, () => { }); }
  }
  if (!ctl.top) { if (ctl.skip) { const [p, l] = homeView(); setCam(p, l); } else if (ctl.auto) await goHome(400); }
}
async function act(body) {
  if (ctl.busy || !S) return;
  ctl.busy = true; ctl.skip = false; sync(); msg('');
  let j;
  try { j = await postAction({ ...body, actor: S.cur, version: S.version, action_id: `a${++aid}-${Date.now()}` }); }
  catch (e) { j = { ok: false, error: '連線失敗,已重新同步' }; try { const r = await getState(); if (r.ok) j.state = r.state; } catch (_) { } }
  if (!j.ok) { msg(j.error); if (j.state) S = j.state; }
  else {
    sel = null;
    try { await play(j.events); } catch (e) { console.error(e); msg('動畫發生錯誤,已對齊最新狀態'); }
    S = j.state;
  }
  ctl.busy = false; ctl.skip = false; sync();
}
async function begin(state) {
  S = state; sel = null; ctl.top = false; buildBoard(S.board);
  pawns.forEach(p => sc.remove(p)); pawns.length = 0;
  S.players.forEach((_, i) => { const p = mkPawn(i); sc.add(p); pawns.push(p); });
  $('setup').classList.add('hide'); reset(); fit(); ctl.busy = true; ctl.skip = false; sync();
  setCam(new THREE.Vector3(0, 45, 45), new THREE.Vector3()); await goHome(2500); // 開場全景緩推,可跳過
  ctl.busy = false; ctl.skip = false; sync();
}
$('go').onclick = async () => {
  const names = [...document.querySelectorAll('#setup input')].slice(0, +$('cnt').value).map((x, i) => x.value.trim() || `玩家${i + 1}`);
  const j = await newGame(names); if (j.ok) begin(j.state); else msg(j.error);
};
$('again').onclick = async () => { const j = await restartGame(); if (j.ok) begin(j.state); };
$('change').onclick = () => { $('over').classList.add('hide'); $('setup').classList.remove('hide'); };
$('sk').onclick = () => { ctl.skip = true; };
$('au').onchange = e => { ctl.auto = e.target.checked; };
$('lp').onchange = e => { setLowPerf(e.target.checked); fit(); };
$('vw').onclick = () => { ctl.top = !ctl.top; goHome(400); };
$('ru').onclick = () => $('rules').classList.remove('hide'); $('rc').onclick = () => $('rules').classList.add('hide');
addEventListener('keydown', e => { if (e.key === 'Escape') ctl.skip = true; });
document.addEventListener('visibilitychange', () => { if (document.hidden) ctl.skip = true; }); // 背景分頁:直接對齊狀態
addEventListener('resize', fit);
R.setAnimationLoop(() => {
  ambient(performance.now()); applyCam();
  if (S && pawns[S.cur] && !ctl.busy) pawns[S.cur].userData.head.position.y = .72 + Math.sin(performance.now() / 300) * .04;
  R.render(sc, cam);
});
fit();
