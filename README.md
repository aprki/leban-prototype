# 樂伴 Prototype

依照產品 spec 製作的 mobile-first 可操作 prototype。核心推薦、優惠、報名、好友動態、同行成員與安心查結果皆為示意資料；「活動優惠」中的官方活動頁籤可由本機 server 讀取臺北市文化局文化快遞公開資料。另可選擇連線 OpenAI Responses API 或 Google Gemini API，讓 LLM 解析自然語句並從本地示意活動中整理最多 3 個推薦。

## 啟動

不需安裝任何套件，只要電腦有 Node.js：

```bash
npm run dev
```

接著開啟 <http://127.0.0.1:4173>。直接開啟 `index.html` 仍可使用基本 demo，但無法使用官方活動來源與 LLM server proxy。

## 官方活動來源

在「活動優惠」切換到「官方活動」，會透過本機 server 讀取[臺北市文化局文化快遞資訊](https://data.taipei/dataset/detail?id=9a7af75b-9abd-4ac1-b359-685fbd7dac23)，依使用者常活動地區顯示最多 12 筆仍在期間內的臺北市活動。資料在記憶體快取 15 分鐘；來源暫時失敗時不影響原本的示意活動。

官方資料沒有提供的高齡資格、步行距離、無障礙與活動量會直接標示「主辦單位未提供」，不會由 AI 補寫。這些官方活動目前只提供瀏覽與前往主辦資訊，不加入 LLM 推薦或示範報名。

## 連線 LLM

1. 用 `npm run dev` 啟動本機 server。
2. App 進入「我的」→「LLM 連線」。
3. 選擇 OpenAI 或 Google Gemini，輸入對應的 API key 後儲存。
4. 回到首頁，用語音示意或文字搜尋活動。

OpenAI 預設模型為 `gpt-5.6-luna`，也可選擇 `gpt-5.6-terra` 或 `gpt-5.6-sol`；Gemini 這版先固定使用穩定版 `gemini-2.5-flash`。模型只會從前端提供的本地活動清單選擇；活動事實仍以資料卡內容為準。

也可在啟動 server 前設定環境變數：OpenAI 使用 `OPENAI_API_KEY`／`OPENAI_MODEL`，Gemini 使用 `GEMINI_API_KEY`／`GEMINI_MODEL`。若要在兩組 key 同時存在時指定 Gemini，再設定 `LLM_PROVIDER=gemini`。

### API key 安全邊界

- Key 只送到 `127.0.0.1` 上的 Node server，保留於 process memory。
- 不寫入 `localStorage`、檔案、log 或 Git；關閉 server 後即消失。
- `.env`、`.env.*` 已由 `.gitignore` 排除。
- 此入口只供本機 prototype 測試。正式部署應使用 server-side secret、使用者驗證、用量限制與 key 輪替，不應讓使用者在公開網頁輸入共用平台 key。
- 呼叫 OpenAI 或 Gemini API 可能產生費用，依帳戶與實際用量計算。

官方參考：[OpenAI Responses API](https://developers.openai.com/api/reference/responses/create)、[OpenAI API Keys](https://platform.openai.com/api-keys)、[Gemini Generate Content](https://ai.google.dev/api/generate-content)、[Gemini API Keys](https://aistudio.google.com/apikey)。

## 建議測試路徑

1. 歡迎頁選「開始設定」或「我先逛逛」。
2. 首頁按麥克風，完成語音示意搜尋；若已連線 LLM，確認推薦理由與排序。
3. 查看「銀髮手機攝影散步」，走完三步示範報名。
4. 選擇加入同行小組或自己去，再到「行程」找集合資訊。
5. 從首頁「好友動態」或「我的」進入好友頁，查看好友公開的活動。
6. 到「好友管理」接受或婉拒邀請，再測試送出邀請、解除好友、封鎖與解除封鎖。
7. 開啟活動分享總開關，再逐場公開「銀髮手機攝影散步」；確認好友只會看到活動名稱、日期與一般場地。
8. 回到「行程」選擇「邀請好友一起去」，確認送出前會預覽分享範圍。
9. 關閉活動分享總開關，確認所有活動立即對好友隱藏並清除逐場選擇，但指定好友邀請仍獨立保留。
10. 到「活動優惠」切換免費、敬老與限時分類。
11. 到「安心查」依序測試補助登記、健康傳言與不明轉傳三種案例。
12. 到「我的」修改興趣、行動偏好與家人權限。

好友、邀請、逐場分享與封鎖目前都是本機示意狀態，沒有真實帳號或跨裝置同步。依 Prototype spec，正式登入、OTP、身分驗證與即時通訊仍不在這一版範圍內。

狀態會保留在瀏覽器的 `localStorage`。可在「我的」頁底部重設全部示範資料。

## 檢查

```bash
npm run check
```

完整私有版另有 `test-prototype.mjs`，可執行 `npm run check:browser` 透過 Chrome DevTools Protocol 跑瀏覽器流程測試；它預期本機已有開在 `9222` port 的 headless Chrome 測試工作階段。
