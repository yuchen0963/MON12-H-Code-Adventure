<!DOCTYPE html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>程式冒險島</title>
<style>
:root{--bg:#e6eff5;--bg2:#d3e3ed;--panel:#ffffffd9;--text:#12202b;--muted:#53667a;--line:#bcd0dc;--accent:#067f93;--accent2:#7b5cff;--on-accent:#ffffff;--warn:#c4560a;--glow:rgba(6,127,147,.32);color-scheme:light;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#0a1016;--bg2:#101c26;--panel:#14212cd9;--text:#e6f1f6;--muted:#8fa6b5;--line:#2a3d4c;--accent:#2ed3e6;--accent2:#9b86ff;--on-accent:#04161a;--warn:#ff9a3c;--glow:rgba(46,211,230,.38);color-scheme:dark}}
:root[data-theme="dark"]{--bg:#0a1016;--bg2:#101c26;--panel:#14212cd9;--text:#e6f1f6;--muted:#8fa6b5;--line:#2a3d4c;--accent:#2ed3e6;--accent2:#9b86ff;--on-accent:#04161a;--warn:#ff9a3c;--glow:rgba(46,211,230,.38);color-scheme:dark}
html{scroll-padding-top:env(safe-area-inset-top,0px);background:var(--bg)}
*{box-sizing:border-box}
body{margin:0;min-height:100vh;color:var(--text);font:15px/1.55 "Microsoft JhengHei","PingFang TC","Noto Sans TC",sans-serif;background:radial-gradient(900px 520px at 12% -8%,var(--glow),transparent 62%),radial-gradient(760px 520px at 105% 8%,rgba(155,134,255,.2),transparent 60%),linear-gradient(var(--bg),var(--bg2)) fixed}
body::before{content:"";position:fixed;inset:0;pointer-events:none;opacity:.22;background:repeating-linear-gradient(0deg,transparent 0 31px,var(--line) 31px 32px),repeating-linear-gradient(90deg,transparent 0 31px,var(--line) 31px 32px);-webkit-mask-image:linear-gradient(#000,transparent 70%);mask-image:linear-gradient(#000,transparent 70%)}
#app{position:relative}
h1,h2,h3{margin:0}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.wrap{max-width:1120px;margin:0 auto;padding:16px;display:flex;gap:16px;flex-wrap:wrap;align-items:flex-start}
.board{flex:1 1 520px;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;padding:12px;background:var(--panel);border:1px solid var(--line);border-radius:20px;box-shadow:0 10px 40px -12px var(--glow);backdrop-filter:blur(6px)}
.tile{--t:130,150,165;aspect-ratio:1.05;border:2px solid rgba(var(--t),.55);border-radius:14px;padding:4px 6px;background:linear-gradient(160deg,rgba(var(--t),.32),rgba(var(--t),.06)),var(--panel);display:flex;flex-direction:column;align-items:center;justify-content:space-between;min-width:0;position:relative}
.tile b{position:absolute;top:4px;left:7px;font-size:11px;color:var(--muted)}
.tile .ic{font-size:clamp(18px,4vw,30px);line-height:1;margin-top:10px}
.tile span{font-weight:700;font-size:clamp(11px,2.2vw,14px)}
.tile.quiz{--t:46,160,230}.tile.lucky{--t:240,190,40}.tile.trap{--t:240,100,60}.tile.goal{--t:150,90,220;box-shadow:0 0 18px rgba(150,90,220,.45)}.tile.start{--t:60,190,130}
.tile.here{border-color:var(--accent);animation:pulse 1.6s ease-in-out infinite}
@keyframes pulse{50%{box-shadow:0 0 0 4px var(--glow),0 0 22px var(--glow)}}
.tks{display:flex;flex-wrap:wrap;gap:2px;justify-content:center;min-height:28px}
.tk{display:inline-flex;width:26px;height:26px;border-radius:50%;background:var(--c);font:15px/1 "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif;align-items:center;justify-content:center;border:2px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.35);font-style:normal}
@keyframes hop{0%{transform:translateY(0)}40%{transform:translateY(-12px) scale(1.25)}100%{transform:translateY(0)}}
.tk.hop{animation:hop .22s ease-out}
@keyframes pop{from{transform:translateY(14px) scale(.96);opacity:0}}
@media (prefers-reduced-motion:reduce){.tk.hop,.tile.here,.dlg{animation:none}.confetti{display:none}}
.side{flex:1 1 300px;display:flex;flex-direction:column;gap:12px}
.hd h1,.setup h1{font-size:28px;font-weight:800;background:linear-gradient(90deg,var(--accent),var(--accent2));-webkit-background-clip:text;background-clip:text;color:transparent}
.hd p{margin:0;color:var(--muted);font-size:13px}
.card{background:var(--panel);border:1px solid var(--line);border-radius:16px;padding:12px 14px;backdrop-filter:blur(6px);box-shadow:0 6px 24px -16px #000}
.pl{padding:6px 8px;border:2px solid transparent;border-radius:12px;display:flex;justify-content:space-between;align-items:center;gap:8px}
.pl.pp{display:grid;grid-template-columns:auto 1fr auto;gap:10px}
.pl.cur{border-color:var(--accent);background:linear-gradient(90deg,var(--glow),transparent)}
.av{display:inline-flex;width:34px;height:34px;border-radius:50%;background:var(--c);align-items:center;justify-content:center;font-size:20px;border:2px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.3);flex:none}
.pn{font-weight:700}.pn small{color:var(--warn);margin-left:4px}
.bar{height:6px;background:var(--line);border-radius:6px;overflow:hidden;margin-top:4px}.bar i{display:block;height:100%;border-radius:6px}
.ps{text-align:right;line-height:1.2}.ps b{font-size:20px}.ps small{display:block;color:var(--muted);font-size:11px}
.turn{text-align:center;font-weight:800;font-size:17px}
.dice{font-size:64px;line-height:1.1;text-align:center;filter:drop-shadow(0 4px 10px var(--glow))}
button{font:inherit;cursor:pointer}
button:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.primary{background:linear-gradient(135deg,var(--accent),var(--accent2));color:var(--on-accent);border:0;border-radius:12px;padding:13px;font-weight:800;font-size:17px;width:100%;box-shadow:0 6px 18px -8px var(--glow)}
.primary:active:not(:disabled){transform:translateY(1px)}
.primary:disabled{opacity:.45;cursor:not-allowed;box-shadow:none}
.ghost{background:transparent;color:var(--text);border:2px solid var(--line);border-radius:12px;padding:10px 14px}
.log{height:170px;overflow:auto;font-size:13px;color:var(--muted)}
.log div{padding:3px 0;border-bottom:1px dashed var(--line)}
.ov{position:fixed;inset:0;background:rgba(3,10,16,.66);backdrop-filter:blur(3px);display:flex;align-items:center;justify-content:center;padding:16px;z-index:20;overflow:auto}
.ov[hidden]{display:none}
.dlg{background:var(--bg);border:1px solid var(--line);border-radius:18px;padding:20px;max-width:450px;width:100%;box-shadow:0 20px 60px -10px #000;animation:pop .18s ease-out}
.opt{display:block;width:100%;text-align:left;margin:7px 0;padding:11px 14px;border:2px solid var(--line);border-radius:12px;background:var(--panel);color:var(--text)}
.opt:hover{border-color:var(--accent)}
.opt.sel{border-color:var(--accent);background:linear-gradient(90deg,var(--glow),transparent)}
.banner{padding:10px 14px;border-radius:12px;font-weight:800;margin:10px 0}
.banner.good{background:rgba(39,174,96,.2);border:2px solid #27ae60}
.banner.bad{background:rgba(231,76,60,.16);border:2px solid #e74c3c}
.tip{background:rgba(46,160,230,.13);border-left:4px solid var(--accent);padding:8px 12px;border-radius:8px;margin:8px 0 12px}
.err{color:var(--warn);min-height:1.5em;margin:4px 0}
.row{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
.row>*{flex:1}
input[type=text]{flex:1;width:100%;padding:9px 12px;border:2px solid var(--line);border-radius:10px;background:var(--panel);color:var(--text);font:inherit;margin:4px 0}
.setup{max-width:460px;margin:34px auto;padding:22px}
.chips{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0 12px}
.chips span{font-size:12px;padding:3px 10px;border-radius:99px;border:1px solid var(--line);color:var(--muted)}
.nm{display:flex;gap:10px;align-items:center}
.seg button{flex:1}
.seg .on{border-color:var(--accent);background:linear-gradient(90deg,var(--glow),transparent)}
.confetti{position:fixed;inset:0;pointer-events:none;overflow:hidden}
.confetti i{position:absolute;top:-30px;font-style:normal;font-size:22px;animation:fall linear forwards}
@keyframes fall{to{transform:translateY(110vh) rotate(540deg)}}
</style>
</head>
<body>
<div id="app"></div>
<div id="ov" class="ov" hidden></div>
<script>
const GOAL = 19, COLORS = ["#e74c3c", "#3498db", "#27ae60", "#f39c12"];
const TILE = {start:["🚩","起點"], normal:["🌿","一般"], quiz:["❓","問答"], lucky:["🍀","幸運"], trap:["⚠️","陷阱"], goal:["🏰","終點城堡"]};
const AV = ["🤖","🐱","🦊","🐧"], FACES = ["⚀","⚁","⚂","⚃","⚄","⚅"];
let G = null;
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/* ---------- A. 初始化類 ---------- */
function initBoard() {
  return "start normal quiz lucky quiz quiz trap quiz lucky normal quiz quiz trap quiz quiz lucky quiz trap quiz goal".split(" ");
}
function loadQuestions() {
  const q = (t, o, a, e) => ({q: t, o, a, e, pts: 10});
  return [
    // Python
    q("Python 中用來輸出文字的函式是？", ["input()", "print()", "len()", "type()"], 1, "print() 把內容輸出到螢幕；input() 是讀取使用者輸入。"),
    q("Python 中的單行註解使用哪個符號？", ["//", "--", "#", "/* */"], 2, "Python 用 # 開頭表示註解，// 是 C、Java 的寫法。"),
    q("len('Hello') 的結果是？", ["4", "6", "5", "錯誤"], 2, "len() 回傳字元個數，Hello 有 5 個字元。"),
    q("下列哪一個是 Python 的「串列 (list)」寫法？", ["[1, 2, 3]", "(1, 2, 3)", "{1, 2, 3}", "<1, 2, 3>"], 0, "串列用中括號；小括號是 tuple，大括號是 set 或 dict。"),
    q("Python 的字典 (dict) 是以什麼方式儲存資料？", ["索引順序", "鍵值對 (key-value)", "先進先出", "二進位"], 1, "字典用鍵 (key) 找到對應的值 (value)。"),
    q("下列哪一個是 Python 的迴圈關鍵字？", ["for", "if", "def", "import"], 0, "for 和 while 用來重複執行程式；if 是條件判斷。"),
    q("type(3.14) 的結果是哪一種型別？", ["int", "str", "float", "bool"], 2, "含小數點的數字是浮點數 float。"),
    q("7 // 2 的結果是？", ["3.5", "3", "4", "1"], 1, "// 是整數除法（取商），7 // 2 = 3。"),
    q("'a' + 'b' 的結果是？", ["ab", "a b", "錯誤", "ba"], 0, "+ 可以把兩個字串接在一起。"),
    q("range(3) 會產生哪些數字？", ["1, 2, 3", "0, 1, 2", "0, 1, 2, 3", "3"], 1, "range(3) 從 0 開始，不含 3，所以是 0、1、2。"),
    // 網路
    q("HTTP 網頁協定預設使用的連接埠是？", ["21", "25", "443", "80"], 3, "HTTP 預設 80，HTTPS 預設 443。"),
    q("DNS 的主要功能是？", ["加密網路資料", "將網域名稱轉成 IP 位址", "防止病毒入侵", "加快硬碟速度"], 1, "DNS 像電話簿，把網址轉成電腦找得到的 IP。"),
    q("IP 位址在網路中的作用是？", ["識別網路上的裝置位置", "儲存網頁資料", "播放影音", "壓縮檔案"], 0, "IP 位址像門牌，讓資料知道要送到哪台裝置。"),
    q("HTTPS 和 HTTP 最大的差別是？", ["速度一定較快", "傳輸過程有加密", "只能用在手機", "不需要網址"], 1, "HTTPS 使用 TLS 加密，能降低資料被竊聽的風險。"),
    q("路由器 (Router) 的主要功能是？", ["連接不同網路並轉送封包", "儲存網頁", "產生電力", "加速 CPU"], 0, "路由器負責在不同網路之間找路並轉送資料。"),
    q("IPv4 位址由幾個位元組成？", ["16", "32", "64", "128"], 1, "IPv4 是 32 位元，常寫成四組 0~255 的數字。"),
    // 硬體
    q("CPU 的中文全名是？", ["圖形處理器", "隨機存取記憶體", "中央處理器", "電源供應器"], 2, "CPU 是 Central Processing Unit，負責執行指令與運算。"),
    q("關於 RAM，下列敘述何者正確？", ["斷電後資料仍會保留", "斷電後資料會消失", "容量一定比硬碟大", "只能用來顯示畫面"], 1, "RAM 是暫存用的揮發性記憶體，斷電後資料就會消失。"),
    q("下列哪一個屬於「儲存裝置」？", ["SSD 固態硬碟", "滑鼠", "螢幕", "顯示卡"], 0, "SSD 和硬碟用來長期保存資料；滑鼠是輸入、螢幕是輸出裝置。"),
    q("GPU（顯示卡）最擅長處理什麼？", ["圖形與平行運算", "網路連線", "供電", "散熱"], 0, "GPU 擅長同時處理大量簡單運算，常用於繪圖與 AI。"),
    q("1 byte 等於幾個 bit？", ["4", "8", "16", "10"], 1, "1 byte = 8 bits。"),
    q("主機板的主要功能是？", ["連接各零件並讓它們溝通", "只負責顯示畫面", "只儲存檔案", "提供網路服務"], 0, "CPU、記憶體、硬碟等都要透過主機板互相連接。"),
    // 資料結構與演算法
    q("二進位數字 1010 轉成十進位是多少？", ["8", "12", "9", "10"], 3, "1010 = 8 + 2 = 10。"),
    q("十進位 5 轉成二進位是？", ["110", "101", "111", "100"], 1, "5 = 4 + 1，所以是 101。"),
    q("堆疊 (Stack) 的存取原則是？", ["後進先出 (LIFO)", "先進先出 (FIFO)", "隨機存取", "由小到大"], 0, "像疊盤子，最後放上去的最先拿走。"),
    q("佇列 (Queue) 的存取原則是？", ["後進先出 (LIFO)", "先進先出 (FIFO)", "由大到小", "只能取最後一個"], 1, "像排隊，先到的人先被服務。"),
    q("使用二元搜尋法的前提條件是？", ["資料必須是文字", "資料量要小於 10 筆", "資料必須已排序", "資料不能重複"], 2, "二元搜尋每次取中間值比較，必須在已排序的資料上才成立。"),
    q("Python 串列第一個元素的索引是？", ["0", "1", "-1", "2"], 0, "Python 的索引從 0 開始；-1 代表最後一個。"),
    q("下列哪一個是排序演算法？", ["Bubble Sort（氣泡排序）", "DNS", "HTTP", "SSD"], 0, "氣泡排序反覆比較相鄰元素並交換位置。"),
    q("遞迴 (recursion) 指的是什麼？", ["函式呼叫自己", "程式執行兩次", "用迴圈取代函式", "刪除變數"], 0, "遞迴讓函式把問題拆小後呼叫自己，需有結束條件。"),
    // 資訊安全
    q("防火牆的主要作用是？", ["過濾進出網路的流量", "加快硬碟速度", "增加記憶體", "製作簡報"], 0, "防火牆依規則允許或阻擋網路連線。"),
    q("下列哪一個是較安全的密碼習慣？", ["使用生日當密碼", "全部用 123456", "長度夠長且混合字元", "每個網站都用同一組"], 2, "密碼越長、越混合大小寫數字符號越難被猜中，也不要重複使用。")
  ];
}
function loadEvents() {
  return {
    lucky: [
      {text:"撿到寶箱！", type:"score", value:5}, {text:"程式一次執行成功！", type:"score", value:10},
      {text:"順風加速！", type:"move", value:2}, {text:"找到捷徑！", type:"move", value:3}],
    trap: [
      {text:"程式出現 Bug！", type:"score", value:-5}, {text:"忘了存檔，損失進度！", type:"score", value:-3},
      {text:"遇到無限迴圈，被拖回去！", type:"move", value:-2}, {text:"電腦當機了…暫停一回合", type:"skip", value:1}]
  };
}
function createPlayer(name, color) { return {name, color, pos:0, score:0, skip:0, right:0}; }
function newGameState(names) {
  const ev = loadEvents();
  return {board:initBoard(), questions:loadQuestions(), used:new Set(), lucky:ev.lucky, trap:ev.trap,
    players:names.map((n, i) => createPlayer(n, COLORS[i])), cur:0, finisher:null, arrived:[], ending:false, over:false, busy:false, dice:"-", logs:[]};
}

/* ---------- B. 骰子與移動類 ---------- */
function rollDice() { return Math.floor(Math.random() * 6) + 1; }
function movePlayer(p, steps) { p.pos = Math.max(0, Math.min(p.pos + steps, GOAL)); }
function getTileType(pos) { return G.board[pos]; }

/* ---------- D. 分數與狀態類 ---------- */
function addScore(p, pts) { p.score += pts; }
function deductScore(p, pts) { p.score = Math.max(0, p.score - pts); }
function checkSkipTurn(p) { if (p.skip > 0) { p.skip--; return true; } return false; }
function checkReachGoal(p) {
  if (p.pos >= GOAL) { if (!G.arrived.includes(p)) G.arrived.push(p); G.finisher = G.arrived[0]; return true; }
  return false;
}

/* ---------- C. 格子事件類 ---------- */
function pickQuestion() {
  if (G.used.size >= G.questions.length) G.used.clear();
  const pool = G.questions.map((_, i) => i).filter(i => !G.used.has(i));
  const idx = pool[Math.floor(Math.random() * pool.length)];
  G.used.add(idx);
  const base = G.questions[idx];
  const order = [0, 1, 2, 3].sort(() => Math.random() - 0.5);  // 每次打亂選項，避免背答案位置
  return {...base, o:order.map(i => base.o[i]), a:order.indexOf(base.a)};
}
function checkAnswer(q, i) { return i === q.a; }
function applyEventEffect(p, ev) {
  if (ev.type === "score") { ev.value >= 0 ? addScore(p, ev.value) : deductScore(p, -ev.value); }
  else if (ev.type === "move") movePlayer(p, ev.value);
  else if (ev.type === "skip") p.skip += ev.value;
}
function describeEffect(ev) {
  const v = ev.value;
  if (ev.type === "score") return `分數 ${v > 0 ? "+" : ""}${v}`;
  if (ev.type === "move") return `${v > 0 ? "前進" : "後退"} ${Math.abs(v)} 格`;
  return `暫停 ${v} 回合`;
}
const pick = arr => arr[Math.floor(Math.random() * arr.length)];
function triggerLucky(p) { const ev = pick(G.lucky); applyEventEffect(p, ev); log(`🍀 幸運！${ev.text}（${describeEffect(ev)}）`); return ev; }
function triggerTrap(p) { const ev = pick(G.trap); applyEventEffect(p, ev); log(`⚠️ 陷阱！${ev.text}（${describeEffect(ev)}）`); return ev; }

function showOverlay(html, bind) {
  const ov = $("ov");
  ov.innerHTML = `<div class="dlg" role="dialog" aria-modal="true">${html}</div>`;
  const h = ov.querySelector("h2, h3");
  if (h) ov.firstChild.setAttribute("aria-label", h.textContent);   // 給讀屏軟體的視窗名稱
  ov.hidden = false;
  $("app").inert = true;   // 背景無法用 Tab、滑鼠或讀屏軟體操作
  bind && bind(ov);
  (ov.querySelector(".opt.sel") || ov.querySelector("button")).focus();   // 鍵盤使用者從視窗內開始操作
}
function closeOverlay() { $("ov").hidden = true; $("ov").innerHTML = ""; $("app").inert = false; }

function triggerQuiz(p, done) {
  const q = pickQuestion();
  let sel = -1, msg = "";
  const L = "ABCD";
  const head = `<p style="margin:0;color:${p.color};font-weight:700">【${esc(p.name)}】請回答（答對 +${q.pts} 分）</p><h3 style="margin:8px 0">${esc(q.q)}</h3>`;
  function ask() {
    showOverlay(head + q.o.map((t, i) => `<button class="opt${i === sel ? " sel" : ""}" data-i="${i}">${L[i]}. ${esc(t)}</button>`).join("")
      + `<div class="err" role="alert">${msg}</div><button class="primary" id="sub">送出答案</button>`, ov => {
      ov.querySelectorAll(".opt").forEach(b => b.onclick = () => { sel = +b.dataset.i; msg = ""; ask(); });
      $("sub").onclick = () => { if (sel < 0) { msg = "請先選擇一個答案！"; ask(); } else confirmStep(); };
    });
  }
  function confirmStep() {
    showOverlay(head + `<p>你選擇的是 <b>${L[sel]}. ${esc(q.o[sel])}</b></p><p>確定要送出這個答案嗎？</p>
      <div class="row"><button class="ghost" id="no">重新選擇</button><button class="primary" id="yes">確定送出</button></div>`, () => {
      $("no").onclick = ask;
      $("yes").onclick = result;
    });
  }
  function result() {
    const ok = checkAnswer(q, sel);
    let text;
    if (ok) { addScore(p, q.pts); p.right++; text = `答對了！獲得 ${q.pts} 分 🎉`; log(`✅ 問答答對，+${q.pts} 分`); }
    else { text = `答錯了！正確答案是 ${L[q.a]}. ${esc(q.o[q.a])}（答錯不扣分）`; log(`❌ 問答答錯，正確答案 ${L[q.a]}`); }
    render();
    showOverlay(head + `<div class="banner ${ok ? "good" : "bad"}">${text}</div>${q.e ? `<p class="tip">💡 ${esc(q.e)}</p>` : ""}<button class="primary" id="ok">確定</button>`, () => {
      $("ok").onclick = () => { closeOverlay(); done(); };
    });
  }
  ask();
}

function showEvent(p, type, done) {
  const old = p.pos;
  const ev = type === "lucky" ? triggerLucky(p) : triggerTrap(p);
  const target = p.pos;
  p.pos = old;   // 先停在原位,按「確定」後再走到新位置
  render();
  showOverlay(`<h3>${type === "lucky" ? "🍀 幸運格" : "⚠️ 陷阱格"}</h3><p><b>${esc(ev.text)}</b></p><p>${describeEffect(ev)}</p><button class="primary" id="ok">確定</button>`, () => {
    $("ok").onclick = async () => { closeOverlay(); if (target !== old) await walkTo(p, target); done(); };
  });
}
function handleTileEvent(p, type, done) {
  if (type === "quiz") { triggerQuiz(p, done); return; }
  if (type === "lucky" || type === "trap") { showEvent(p, type, done); return; }
  if (type === "goal") log("🏰 抵達終點城堡！");
  else log("這是一般格，什麼事都沒發生。");
  done();
}

/* ---------- E. 回合與流程控制類 ---------- */
function nextPlayer() { G.cur = (G.cur + 1) % G.players.length; }
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function walkTo(p, target) {   // 一格一格走到目標,前進或後退都適用;減少動態時加快速度,但仍保留逐格
  const delay = matchMedia("(prefers-reduced-motion: reduce)").matches ? 100 : 220;
  const dir = target > p.pos ? 1 : -1;
  G.hop = p;
  while (p.pos !== target) { p.pos += dir; render(); await sleep(delay); }
  G.hop = null;
  render();
}
async function playTurn() {
  if (G.over || G.busy) return;
  if (Date.now() - (G.lastRoll || 0) < 400) return;   // 防止連點誤觸下一位玩家
  G.lastRoll = Date.now();
  const p = G.players[G.cur];
  if (checkSkipTurn(p)) {   // 被暫停:顯示提示,按「確定」才換人,避免連點穿透到下一位玩家
    log(`⏸ ${p.name} 被暫停，本回合跳過。`);
    G.busy = true; render();
    const t0 = Date.now();
    showOverlay(`<h3>⏸ 本回合暫停</h3><p><b>${esc(p.name)}</b> 被暫停，本回合跳過。</p><button class="primary" id="ok">確定</button>`, () => {
      $("ok").onclick = () => { if (Date.now() - t0 < 400) return; closeOverlay(); advanceTurn(); };
    });
    return;
  }
  G.busy = true;
  const d = rollDice(), old = p.pos;
  movePlayer(p, d);
  const target = p.pos;
  G.dice = d;
  log(`—— ${p.name} 擲出 ${d}，從第 ${old} 格到第 ${target} 格`);
  p.pos = old;
  await walkTo(p, target);
  handleTileEvent(p, getTileType(p.pos), () => finishTurn(p));
}
function finishTurn(p) {
  if (checkReachGoal(p) && !G.ending) {
    G.ending = true;
    log(`🏰 ${p.name} 率先抵達城堡！本輪還沒行動的玩家各有最後一次機會。`);
  }
  advanceTurn();
}
function advanceTurn() {  // 進入最後一輪後,等本輪最後一位玩家行動完才結算,確保每人回合數相同
  if (G.ending && G.cur === G.players.length - 1) { endGame(); return; }
  nextPlayer();
  G.busy = false;
  render();
}
function endGame() {
  G.over = true; G.busy = true;
  render();
  showFinalResult(G.players, calculateWinner(G.players, G.finisher));
}

/* ---------- F. 顯示與結算類 ---------- */
function rankPlayers(players) {  // 同分依序比:先抵達終點 > 答對題數 > 目前位置 > 玩家順序
  const order = p => G.arrived.includes(p) ? G.arrived.indexOf(p) : 99;
  return [...players].sort((a, b) => b.score - a.score || order(a) - order(b) || b.right - a.right || b.pos - a.pos || players.indexOf(a) - players.indexOf(b));
}
function calculateWinner(players) { return rankPlayers(players)[0]; }
function confetti() {   // 結算時的彩帶(減少動態模式下不顯示)
  return `<div class="confetti" aria-hidden="true">${Array.from({length: 26}, () => `<i style="left:${Math.random() * 100}%;animation-duration:${2.5 + Math.random() * 2.5}s;animation-delay:${Math.random() * 1.2}s">${["🎉","✨","⭐","🎊"][Math.floor(Math.random() * 4)]}</i>`).join("")}</div>`;
}
function showFinalResult(players, winner) {
  const rank = rankPlayers(players);
  showOverlay(`<h2>🏆 勝利者：${esc(winner.name)}</h2>
    <p>${esc(G.finisher.name)} 率先抵達終點城堡，其他人補完本輪後，以總分決勝負。</p>
    ${rank.map((p, i) => `<div class="pl"><span>${["🥇","🥈","🥉","▫️"][i]} ${AV[players.indexOf(p)]} ${esc(p.name)}</span><b>${p.score} 分（答對 ${p.right} 題）</b></div>`).join("")}
    <p style="color:var(--muted);font-size:13px">同分時依序比較：先抵達終點、答對題數、目前位置。</p>
    <div class="row"><button class="primary" id="again">再玩一局</button></div>`, () => {
    $("again").onclick = () => { closeOverlay(); showSetup(); };
    $("ov").insertAdjacentHTML("beforeend", confetti());
  });
}
function log(t) { G.logs.push(t); }
function render() {
  const board = G.board.map((t, i) => {
    const r = Math.floor(i / 5), c0 = i % 5, c = r % 2 ? 4 - c0 : c0;
    const tk = G.players.map((p, k) => p.pos === i ? `<i class="tk${G.hop === p ? " hop" : ""}" style="--c:${p.color}" title="${esc(p.name)}">${AV[k]}</i>` : "").join("");
    const here = !G.over && G.players[G.cur].pos === i ? " here" : "";
    return `<div class="tile ${t}${here}" style="grid-row:${r + 1};grid-column:${c + 1}"><b>${i}</b><em class="ic" style="font-style:normal">${TILE[t][0]}</em><span>${TILE[t][1]}</span><div class="tks">${tk}</div></div>`;
  }).join("");
  const cur = G.players[G.cur];
  const players = G.players.map((p, i) => `<div class="pl pp${i === G.cur && !G.over ? " cur" : ""}">
    <span class="av" style="--c:${p.color}">${AV[i]}</span>
    <div><div class="pn">${esc(p.name)}${i === G.cur && !G.over ? " ▶" : ""}${p.skip > 0 ? " <small>暫停</small>" : ""}</div><div class="bar"><i style="width:${Math.round(p.pos / GOAL * 100)}%;background:${p.color}"></i></div></div>
    <div class="ps"><b>${p.score}</b> 分<small>第 ${p.pos} 格</small></div></div>`).join("");
  $("app").innerHTML = `<div class="wrap"><div class="board" aria-label="地圖">${board}</div>
    <div class="side"><div class="hd"><h1>🏝 程式冒險島</h1><p>電腦知識冒險・擲骰、答題、搶先入城</p></div>
      <div class="card">${players}</div>
      <div class="card"><div class="turn">${AV[G.cur]} 輪到：${esc(cur.name)}${G.ending && !G.over ? "（最後一輪）" : ""}</div>
        <div class="dice" aria-live="polite"><span aria-hidden="true">${G.dice === "-" ? "🎲" : FACES[G.dice - 1]}</span><span class="sr">骰子點數 ${G.dice}</span></div>
        <button class="primary" id="roll" ${G.busy || G.over ? "disabled" : ""}>擲骰子</button></div>
      <div class="card log" id="log">${G.logs.slice(-40).map(l => `<div>${esc(l)}</div>`).join("")}</div>
    </div></div>`;
  $("roll").onclick = playTurn;
  $("log").scrollTop = $("log").scrollHeight;
  if ($("ov").hidden && !G.busy && !G.over) $("roll").focus({preventScroll: true});
}
function startGame(names) {
  G = newGameState(names);
  log("遊戲開始！有人抵達城堡後，其他人補完本輪，總分最高者獲勝。");
  render();
}

/* ---------- 設定畫面與進入點 ---------- */
function showSetup() {
  let n = 2;
  const names = [1, 2, 3, 4].map(k => `玩家${k}`);
  const draw = () => {
    $("app").innerHTML = `<div class="setup card"><h1>🏝 程式冒險島</h1>
      <p style="color:var(--muted);margin:6px 0">擲骰前進、挑戰電腦知識，有人抵達城堡後，其他人補完本輪，總分最高者獲勝。</p>
      <div class="chips"><span>⌨️ 程式</span><span>🌐 網路</span><span>🖥 硬體</span><span>📚 演算法</span><span>🔐 資安</span></div>
      <div class="row seg">${[2, 3, 4].map(k => `<button class="ghost${k === n ? " on" : ""}" data-n="${k}">${k} 人</button>`).join("")}</div>
      ${[0, 1, 2, 3].map(i => `<label class="nm"><span class="av" style="--c:${COLORS[i]}">${AV[i]}</span><input type="text" maxlength="10" id="n${i}" value="${esc(names[i])}" aria-label="玩家 ${i + 1} 名稱" ${i >= n ? "disabled" : ""}></label>`).join("")}
      <div class="row"><button class="primary" id="go">開始遊戲</button></div></div>`;
    document.querySelectorAll(".seg button").forEach(b => b.onclick = () => { names.forEach((_, i) => names[i] = $("n" + i).value); n = +b.dataset.n; draw(); });
    $("go").onclick = () => startGame([...Array(n).keys()].map(i => $("n" + i).value.trim() || `玩家${i + 1}`));
  };
  draw();
}
$("ov").addEventListener("keydown", e => {   // 視窗開啟時,Tab 不會跑到背後的畫面
  if (e.key !== "Tab") return;
  const f = [...$("ov").querySelectorAll("button:not([disabled])")];
  if (!f.length) return;
  const i = f.indexOf(document.activeElement);
  if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
  else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
});
showSetup();
</script>
</body>
</html>
