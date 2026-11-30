# 程式冒險島 3D (Flask + Three.js)

## 檔案
```
app.py             Flask 主程式 (app = Flask(__name__)):規則核心 + JSON API
requirements.txt   flask、gunicorn
templates/index.html   介面 (HUD、設定/結算/規則視窗)
static/game.js         Three.js 場景、模型、動畫、鏡頭、事件演出
README.md
```
## Windows 本機執行
```
py -m pip install -r requirements.txt
py app.py
```
用 Chrome 開 http://127.0.0.1:5000 。Three.js 預設從 CDN (r160) 載入,**需要連網**;要離線,請把 `three.module.js` (r160) 放到 `static/vendor/three.module.js`,程式會優先使用它。

## 部署到 Render
把以上檔案放在 repo 最外層。Build Command:`pip install -r requirements.txt`;Start Command:
`gunicorn app:app --workers 1 --threads 4 --bind 0.0.0.0:$PORT`
**workers 必須是 1** (遊戲狀態存在記憶體;每位訪客以 cookie 各一局,服務重啟或休眠後進行中的局會消失)。可設環境變數 `SECRET_KEY`。

## 玩法
輸入 2~4 位玩家 → 擲骰子 → 棋偶逐格行走 → 問答格題卡升起,點答案後按「送出答案」(答錯顯示重點,不扣分) → 首位抵達城堡即結束,**以總分判勝** (同分先到者勝)。Esc 或「跳過動畫」可對齊最新狀態;可切頂視、關自動運鏡、開低效能模式。

## 規則來源與差異
只比對了 `第H組第一周py.py`;**期中報告 PDF 尚未比對**,「報告」欄請組員核對,互斥時請告知再改。
| 項目 | 程式實作 (原函式) | 報告 |
|---|---|---|
| 人數/起點 | 2~4 人,位置 0、分 0 (`create_player`) | 待確認 |
| 地圖 | 20 格,0 起點、19 城堡 (`init_board`) | 待確認 |
| 移動 | 六面骰;超過終點停在 19,後退不低於 0 (`move_player`) | 待確認 |
| 問答 | 15 題,答對 +10、答錯 0 (`load_questions`) | 待確認 |
| 幸運 | +5、+10、前進 2、前進 3 (`load_events`) | 待確認 |
| 陷阱 | -5、-3、後退 2、暫停 1 回合;事件移動不連鎖 | 待確認 |
| 終局/平手 | 首到城堡觸發;總分最高者勝,同分先到者勝,仍同分依玩家順序 (`calculate_winner`) | 待確認 |
本版新增:題目主題標示、錯題記錄、答錯解說重點。

## 驗證狀況與未完成
- 後端:我用暫時的測試檔 (未附在交付中) 驗證過 13 項,全部通過,涵蓋先到城堡但分低仍輸、同分判定、暫停、答錯不扣分、200 局隨機局合法結束、重送/過時/錯誤行動者被拒、非法選項被拒 (無 eval)、公開題目不含答案、重開歸零、訪客互不干擾。
- 前端:`game.js` 只通過語法檢查,**沒有在瀏覽器實測,沒有截圖**;3D 畫面、三段演出、1280×720 與 390×844 版面都未驗證。
- 未做:像素風材質、階梯狀題台、題庫難度分級。
