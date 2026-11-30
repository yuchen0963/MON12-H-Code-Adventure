import os
import random
import secrets
import threading
from collections import OrderedDict

from flask import Flask, jsonify, render_template, request, session


# ======================= 規則核心 (原 rules.py) =======================
"""規則模組:由原 Python 版 (第H組第一周py.py) 抽出,不含 GUI,供 Flask 呼叫。"""

GOAL = 19
VERSION = "規則版本 r1:依《第H組第一周py.py》實作;期中報告尚未核對,差異見 README"
BOARD = ["start", "normal", "quiz", "lucky", "quiz", "quiz", "trap", "quiz", "lucky", "normal",
         "quiz", "quiz", "trap", "quiz", "quiz", "lucky", "quiz", "trap", "quiz", "goal"]
QUESTIONS = [  # (題目, A, B, C, D, 答案)
    ("Python 中用來輸出文字的函式是?", "input()", "print()", "len()", "type()", "B"),
    ("Python 中的單行註解使用哪個符號?", "//", "--", "#", "/* */", "C"),
    ("len('Hello') 的結果是?", "4", "6", "5", "錯誤", "C"),
    ("下列哪一個是 Python 的「串列 (list)」寫法?", "[1, 2, 3]", "(1, 2, 3)", "{1, 2, 3}", "<1, 2, 3>", "A"),
    ("Python 的字典 (dict) 是以什麼方式儲存資料?", "索引順序", "鍵值對 (key-value)", "先進先出", "二進位", "B"),
    ("HTTP 網頁協定預設使用的連接埠是?", "21", "25", "443", "80", "D"),
    ("DNS 的主要功能是?", "加密網路資料", "將網域名稱轉成 IP 位址", "防止病毒入侵", "加快硬碟速度", "B"),
    ("IP 位址在網路中的作用是?", "識別網路上的裝置位置", "儲存網頁資料", "播放影音", "壓縮檔案", "A"),
    ("CPU 的中文全名是?", "圖形處理器", "隨機存取記憶體", "中央處理器", "電源供應器", "C"),
    ("關於 RAM,下列敘述何者正確?", "斷電後資料仍會保留", "斷電後資料會消失", "容量一定比硬碟大", "只能用來顯示畫面", "B"),
    ("下列哪一個屬於「儲存裝置」?", "SSD 固態硬碟", "滑鼠", "螢幕", "顯示卡", "A"),
    ("二進位數字 1010 轉成十進位是多少?", "8", "12", "9", "10", "D"),
    ("堆疊 (Stack) 的存取原則是?", "後進先出 (LIFO)", "先進先出 (FIFO)", "隨機存取", "由小到大", "A"),
    ("佇列 (Queue) 的存取原則是?", "後進先出 (LIFO)", "先進先出 (FIFO)", "由大到小", "只能取最後一個", "B"),
    ("使用二元搜尋法的前提條件是?", "資料必須是文字", "資料量要小於 10 筆", "資料必須已排序", "資料不能重複", "C"),
]
POINTS = 10
TOPIC = ["Python"] * 5 + ["網路"] * 3 + ["硬體"] * 3 + ["資料結構與演算法"] * 4
EXPLAIN = ["print() 負責輸出,input() 是輸入。", "Python 單行註解用 #。", "'Hello' 有 5 個字元,len() 回傳長度。",
           "list 用方括號 [],() 是 tuple,{} 是 set/dict。", "dict 以 key-value 對應存取。",
           "HTTP 預設 80,HTTPS 才是 443。", "DNS 把網域名稱解析成 IP 位址。", "IP 位址用來識別網路上的裝置位置。",
           "CPU = 中央處理器,負責運算。", "RAM 是揮發性記憶體,斷電資料消失。", "SSD 是儲存裝置;滑鼠、螢幕是輸入輸出。",
           "1010₂ = 8 + 2 = 10。", "Stack 後進先出 (LIFO)。", "Queue 先進先出 (FIFO)。", "二元搜尋法要求資料已排序。"]
LUCKY = [("撿到寶箱!", "score", 5), ("程式一次執行成功!", "score", 10),
         ("順風加速!", "move", 2), ("找到捷徑!", "move", 3)]
TRAP = [("程式出現 Bug!", "score", -5), ("忘了存檔,損失進度!", "score", -3),
        ("遇到無限迴圈,被拖回去!", "move", -2), ("電腦當機了…暫停一回合", "skip", 1)]


def new_game(names, seed=None):
    return {"rng": random.Random(seed), "version": 0, "cur": 0, "phase": "roll", "pending": None,
            "used": set(), "finisher": None, "winner": None, "seen": set(),
            "players": [{"name": n, "pos": 0, "score": 0, "skip": 0, "wrong": []} for n in names]}


def apply_score(g, i, delta, ev, at):
    p = g["players"][i]
    real = max(-p["score"], delta)  # 分數不低於 0
    p["score"] += real
    ev.append({"t": "score", "p": i, "delta": real, "at": at})


def move_player(p, steps):
    """超過終點停在終點,後退不低於起點。"""
    p["pos"] = max(0, min(p["pos"] + steps, GOAL))


def grade_answer(idx, choice):
    return choice == QUESTIONS[idx][5]


def finish_castle(g):
    """城堡只是結束觸發:總分最高者勝,同分先抵達者勝,仍同分依玩家順序。"""
    if g["finisher"] is None:
        g["finisher"] = g["cur"]
    top = max(q["score"] for q in g["players"])
    cands = [k for k, q in enumerate(g["players"]) if q["score"] == top]
    g["winner"] = g["finisher"] if g["finisher"] in cands else cands[0]
    g["phase"] = "over"


def _end_turn(g, ev):
    p = g["players"][g["cur"]]
    if p["pos"] >= GOAL:
        finish_castle(g)
        ev.append({"t": "end", "text": f"🏰 {p['name']} 抵達城堡,遊戲結束"})
    else:
        g["cur"] = (g["cur"] + 1) % len(g["players"])
        g["phase"] = "roll"
    return ev


def roll(g):
    i, rng, ev = g["cur"], g["rng"], []
    p = g["players"][i]
    if p["skip"] > 0:
        p["skip"] -= 1
        ev.append({"t": "skip", "p": i, "text": f"⏸ {p['name']} 被暫停,本回合跳過"})
        return _end_turn(g, ev)
    d, a = rng.randint(1, 6), p["pos"]
    move_player(p, d)
    ev.append({"t": "move", "p": i, "from": a, "to": p["pos"], "dice": d,
               "text": f"{p['name']} 擲出 {d},第 {a} 格 → 第 {p['pos']} 格"})
    tile = BOARD[p["pos"]]
    if tile == "quiz":
        left = [k for k in range(len(QUESTIONS)) if k not in g["used"]]
        if not left:
            g["used"].clear(); left = list(range(len(QUESTIONS)))
        g["pending"] = rng.choice(left); g["used"].add(g["pending"]); g["phase"] = "answer"
        ev.append({"t": "quiz", "p": i, "tile": p["pos"], "topic": TOPIC[g["pending"]], "text": "❓ 問答格,題板升起"})
        return ev
    if tile in ("lucky", "trap"):
        text, kind, v = rng.choice(LUCKY if tile == "lucky" else TRAP)
        ev.append({"t": "note", "text": ("🍀 幸運!" if tile == "lucky" else "⚠️ 陷阱!") + text})
        at = p["pos"]
        if kind == "score":
            apply_score(g, i, v, ev, at)
        elif kind == "move":  # 事件移動不再連鎖觸發新格子
            b = p["pos"]; move_player(p, v)
            ev.append({"t": "shift", "p": i, "from": b, "to": p["pos"], "text": f"{'前進' if v > 0 else '後退'} {abs(v)} 格"})
        else:
            p["skip"] += v
    return _end_turn(g, ev)


def answer(g, choice):
    i, p = g["cur"], g["players"][g["cur"]]
    q = QUESTIONS[g["pending"]]
    right = q[5]; ev = []
    ok = grade_answer(g["pending"], choice)
    text = "答對了!+%d 分 🎉" % POINTS if ok else f"答錯了!正確答案 {right}. {q['ABCD'.index(right) + 1]}(答錯不扣分)"
    if not ok:
        p["wrong"].append(q[0])
    ev.append({"t": "answer", "p": i, "ok": ok, "at": p["pos"], "text": text,
               "explain": None if ok else EXPLAIN[g["pending"]]})
    if ok:
        apply_score(g, i, POINTS, ev, p["pos"])
    g["pending"] = None
    return _end_turn(g, ev)


def public(g):
    """只輸出公開資訊;題目不含答案。"""
    q = None
    if g["pending"] is not None:
        t = QUESTIONS[g["pending"]]
        q = {"text": t[0], "topic": TOPIC[g["pending"]], "options": dict(zip("ABCD", t[1:5]))}
    rank = None
    if g["phase"] == "over":
        order = sorted(range(len(g["players"])), key=lambda k: (-g["players"][k]["score"], k != g["finisher"]))
        rank = [{"name": g["players"][k]["name"], "score": g["players"][k]["score"], "wrong": len(g["players"][k]["wrong"])} for k in order]
    return {"version": g["version"], "cur": g["cur"], "phase": g["phase"], "board": BOARD,
            "players": g["players"], "question": q, "finisher": g["finisher"],
            "winner": g["winner"], "ranking": rank, "note": VERSION}


# ======================= Flask =======================
app = Flask(__name__)
app.secret_key = os.environ.get("SECRET_KEY") or secrets.token_hex(16)

GAMES = OrderedDict()  # 每位訪客 (cookie) 各自一局,存在記憶體中
LOCK = threading.Lock()
MAX_GAMES = 500


def get_game():
    return GAMES.get(session.get("sid"))


@app.get("/")
def index():
    return render_template("index.html")


@app.post("/api/new")
def new():
    b = request.get_json(silent=True) or {}
    raw = b.get("names", [])
    if not isinstance(raw, list):
        return jsonify(ok=False, error="需要 2~4 位玩家"), 400
    names = [str(n).strip()[:12] or f"玩家{i + 1}" for i, n in enumerate(raw)][:4]
    if len(names) < 2:
        return jsonify(ok=False, error="需要 2~4 位玩家"), 400
    seed = b.get("seed") if isinstance(b.get("seed"), int) else None  # 測試用固定骰序
    with LOCK:
        sid = session.get("sid") or secrets.token_hex(8)
        session["sid"] = sid
        GAMES[sid] = new_game(names, seed)
        GAMES.move_to_end(sid)
        while len(GAMES) > MAX_GAMES:
            GAMES.popitem(last=False)
        return jsonify(ok=True, state=public(GAMES[sid]))


@app.post("/api/restart")
def restart():
    with LOCK:
        g = get_game()
        if not g:
            return jsonify(ok=False, error="尚未開局"), 404
        sid = session["sid"]
        GAMES[sid] = new_game([p["name"] for p in g["players"]])
        return jsonify(ok=True, state=public(GAMES[sid]))


@app.get("/api/state")
def state():
    g = get_game()
    if not g:
        return jsonify(ok=False, error="尚未開局"), 404
    return jsonify(ok=True, state=public(g))


@app.post("/api/action")
def action():
    b = request.get_json(silent=True) or {}
    with LOCK:
        g = get_game()
        if not g:
            return jsonify(ok=False, error="尚未開局"), 404

        def fail(msg, code=400):
            return jsonify(ok=False, error=msg, state=public(g)), code

        if b.get("version") != g["version"]:
            return fail("畫面已過時,已同步最新狀態", 409)
        if b.get("actor") != g["cur"]:  # 驗證行動者
            return fail("還沒輪到這位玩家", 409)
        aid = b.get("action_id")
        if not isinstance(aid, str) or aid in g["seen"]:
            return fail("重複的操作已被拒絕", 409)
        t = b.get("type")
        if t == "roll" and g["phase"] == "roll":
            ev = roll(g)
        elif t == "answer" and g["phase"] == "answer":
            if b.get("choice") not in ("A", "B", "C", "D"):  # 僅接受固定選項,不執行任何輸入
                return fail("無效的選項")
            ev = answer(g, b["choice"])
        else:
            return fail("目前階段不能執行這個操作")
        g["seen"].add(aid)
        g["version"] += 1
        return jsonify(ok=True, events=ev, state=public(g))


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=int(os.environ.get("PORT", 5000)), debug=False)
