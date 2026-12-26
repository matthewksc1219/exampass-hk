# 考牌通 ExamPass HK

免費香港考牌及公開考試模擬練習 WebApp（PWA）：25 科原創練習題連解析、計時模擬、錯題簿、收藏、溫習室、進度保存，繁體中文／简体中文／English 三語介面，一般／進階雙模式，手機底部五分頁，可加到主畫面離線溫習。

**免費、任何人可用、冇廣告、免登入。** 進度只儲存在你部裝置嘅瀏覽器（localStorage），唔上傳、唔追蹤。

👉 線上使用：https://matthewksc1219.github.io/exampass-hk/

## 科目（25 科，共 1,110 條原創題）

- **保險與強積金**：IIQE 卷一／卷二／卷三／卷五、強積金中介人資格考試
- **金融證券**：HKSI LE 卷一／卷七／卷八
- **地產**：地產代理資格考試（EAQE）、營業員資格考試（SQE）
- **公務員考試**：BLNST 基本法及香港國安法測試、CRE 能力傾向測試
- **駕駛及客運**：駕駛考試甲部筆試、的士及網約車綜合筆試
- **海事與無人機**：遊樂船隻二級操作人證明書、民航處小型無人機（SUA）進階操作理論
- **職業安全及專業牌照**：衞生經理及衞生督導員、保安人員許可證 QASRS、建造業平安卡、急救證書基礎理論、註冊電業工程人員 A 級基礎
- **新增科目（每科 15 題起步，如實標題數）**：物業管理人牌照基礎、註冊氣體裝置技工基礎、導遊及領隊基礎、強制驗窗計劃合資格人士基礎

原有 21 科每科 50 題（按範疇分章、難度分級、含情境題），新增 4 科每科 15 題。

## 功能

- 練習模式：逐題作答，即時對錯同解析，收藏、廣東話朗讀題目同解析（裝置語音，聲線視裝置而定）
- 程度診斷＋個人溫習計劃：入考試日期自動倒數、每日一小步任務、報名提醒
- 掌握度儀表：弱項一覽、錯因分類（概念未熟／睇漏條件／計算出錯）、1／3／7 日間隔重溫到期提醒
- 全真模擬（練習版）：計時、標記回顧、題號導航、交卷前檢查清單、成績報告同錯題紙列印／存 PDF；題數時限係本站練習設定，唔係官方規格
- 錯題簿：答錯自動入簿，重做答啱自動移除，可列印匯出
- 溫習室：今日一小步、考綱範疇對照表（核實日期）、考綱核對清單、修訂日誌、FAQ
- AI 教練（自帶 Key，最多 5 個）：本地 Ollama／LM Studio 私隱優先，Key 只存裝置、匯出剔除、傳送前預覽、無 Key 本機分析照用、額度用完降級本機
- 實用工具：原創交通標誌圖解、強積金供款計算機（積金局公式，標核實日期）；印花稅未核實官方數字前唔出數字版
- 每日一題、成就徽章（只升不跌）、分享成績卡、離線題包下載、進度匯出／匯入跨裝置接續（匯出剔除 Key）
- 進階模式：混合隨機組卷、按章節練習、範疇弱項分析
- 無障礙：大字／特大字、高對比、減少動畫、鍵盤操作
- PWA：manifest＋service worker，首次開啟需要網絡，之後基本版面同題庫可離線使用；有新版本會溫和提示更新

## 誠實標示

- 本站係**非官方**練習工具，同任何考試主辦機構無關；「考牌通 ExamPass HK」係工作名，商標未正式查冊。
- 題目全部**原創**，按考綱概念編寫，**唔係 exam dumps**，亦唔保證同真題相同；練習分數唔代表官方合格標準。
- 報名資格、費用、考綱、時限同考試安排，一律以主辦機構最新公布為準。
- 介面三語齊全；題庫目前以繁體中文為主，简体／英文題目分批補上。

## 本地運行

任何靜態伺服器即可，例如：

```bash
python3 -m http.server 8000
# 開 http://localhost:8000
```

## 授權

MIT License，免費任何人可用。詳見 [LICENSE](LICENSE)。

---

# ExamPass HK

A free Hong Kong licensing-exam practice WebApp (PWA): 1,110 original questions with explanations across 25 subjects, timed mocks, a wrong-question book, bookmarks, a study room and saved progress. Trilingual UI (Traditional Chinese / Simplified Chinese / English), simple & advanced modes, mobile five-tab layout, add-to-home-screen offline study.

**Free for everyone, no ads, no sign-up.** Progress is stored only in your browser (localStorage) — no upload, no tracking.

👉 Live: https://matthewksc1219.github.io/exampass-hk/

Unofficial practice tool, unaffiliated with any exam organiser. All questions are original — not exam dumps — and practice scores are not official pass marks. Registration, syllabuses and arrangements follow each organiser's latest announcement. The UI is fully trilingual; the question bank is currently mainly Traditional Chinese, with Simplified/English questions being added in batches.

MIT licensed — free for everyone. See [LICENSE](LICENSE).
