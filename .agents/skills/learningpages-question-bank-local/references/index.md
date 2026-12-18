# 題庫路由

快照：2026-12-18；基準版本 c5a70e29785aea4a51abd4d54911922732bbdfe4，另包含固態電子 CH4–8、電子學 CH4–6 與工程數學 CH4 題庫更新。

共 1,890 張唯一題卡。電子學 CH4 新增 137 題（8 道例題、4 道影片例題、34 道章內練習與 91 道章末習題）；教材的影片與章末題答案屬線上補充，未取得者不另行臆造。電子學 CH5–6 各新增 56 道自編題，題號不對應教材原題。固態電子 CH4–8 共 206 題（22 道例題、153 道章末習題與 31 道 Self Quiz），有疑義的原題條件於題卡標示。CH5、CH6 章末習題分別新增 93、78 張；題目與同卡圖表引用已逐卡核對。工程數學 Chapter 3 新增 18 張題卡；Chapter 4 新增 22 張級數解題卡（含 2 張補充推導）。課本附錄 D 提供奇數題答案，本次未轉載解答；未重新驗證全題庫的所有解答。

TSV 欄位：chapter、id、title、type、topic、source、repo_path。用 `rg` 搜尋候選題，按命中列的 `repo_path` 讀 GitHub 原始題卡；同一來源檔只讀一次。索引只用於定位，不可直接依導航文字出題。

## 電路學

參考檔：circuits.tsv

- CH1：59 題
- CH2：117 題
- CH3：119 題
- CH4：134 題
- CH5：119 題（26 題例題與練習、93 題章末習題）
- CH6：108 題（30 題例題與練習、78 題章末習題）
- CH7：123 題
- CH8：111 題

## 電子學

參考檔：electronics.tsv 與 `docs/electronics/practice-source/index.tsv`。使用 `node scripts/question-index.js find --subject electronics` 查詢合併索引。

- CH1：112 題
- CH2：162 題
- CH3：47 題
- CH4：137 題
- CH5：56 道自編題（12 例題、20 練習、24 綜合習題）
- CH6：56 道自編題（12 例題、20 練習、24 綜合習題）

## 工程數學

參考檔：engineering-math.tsv

- CH1：76 題
- CH2：30 題
- CH3：18 題
- CH4：22 題

## 固態電子導論

參考檔：solid-state.tsv

- CH1：25 題
- CH2：19 題
- CH3：34 題
- CH4：36 題
- CH5：62 題
- CH6：47 題
- CH7：35 題
- CH8：26 題

## 原始檔

- 電路學：docs/circuits/practice/0001–0008（CH1–8）。
- 電子學：docs/electronics/practice-source/ 是題卡，practice 工作簿整合／導向頁不重複計入；CH1 112、CH2 162、CH3 47、CH4 137、CH5 56、CH6 56 張。
- 工數：docs/engineering-math/practice/0001-chapter1-examples.md、0002-chapter2-examples.md、0003-textbook-examples.md（CH1–2）、0004-chapter3-examples.md（CH3）、0005-chapter4-examples.md（CH4）。
- 固態：docs/solid-state/practice/0001-textbook-problems.md（CH1）、0003-chapter2-problems.md（CH2）、0004-chapter3-problems.md（CH3）、0005–0009（CH4–8）。

GitHub：https://github.com/hekprowork/learningPages/blob/main/<repo_path>。
網站路徑：移除 docs/，.md 改 .html；電子學 practice-source 改 practice，CH3–6 分別以 chapter3-workbook、chapter4-workbook、chapter5-workbook、chapter6-workbook 為整合入口。

例：找電子學 Example 1.3 時查 electronics.tsv 的 source 欄；找電路學 Problem 2.55 時查 circuits.tsv 題名／來源；找工數積分因子時查 engineering-math.tsv 主題／題名。讀取內容分頁後再出題。

