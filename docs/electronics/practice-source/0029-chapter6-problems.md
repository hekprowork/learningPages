# 第六章 Problems 6.1–6.69

<PracticeProgress :total="69" prefix="elec-ch6-problem-6-" />

> 本頁依 Sedra & Smith《Microelectronic Circuits》第 8 版第六章（Bipolar Junction Transistors, BJTs）章末習題編目，收錄 **69 題**（Problems 6.1–6.69）。題幹以繁體中文重新整理並標註頁碼來源、關鍵參數與裁切電路圖（`Figure P6.x`），不逐字複製教材英文原文。

<PracticeCard id="elec-ch6-problem-6-1" title="Problem 6.1｜六組 NPN 端點電壓與操作區判斷" type="homework" source="Sedra/Smith 8e p.355 (PDF 385), Problem 6.1" topic="BJT 元件結構與物理">

**題意整理：** 依據課本 p.355 表格所測得的 6 組 NPN 電晶體端點電壓 $(E, B, C)$，分別判斷每組情況下電晶體處於哪種操作模式。

![Table P6.1](../assets/images/ch6-table-p6-1.png)

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-2" title="Problem 6.2｜由集極電流比較飽和電流與接面面積" type="homework" source="Sedra/Smith 8e p.355 (PDF 385), Problem 6.2" topic="BJT 元件結構與物理">

**題意整理：** 同製程但接面面積不同的兩顆電晶體，在 $v_{BE} = 0.75\,\text{V}$ 時集極電流分別為 $0.4\,\text{mA}$ 與 $2\,\text{mA}$。求兩者的 $I_S$ 與相對接面面積比。

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-3" title="Problem 6.3｜接面面積放大 32 倍之 BJT 電流與電壓" type="homework" source="Sedra/Smith 8e p.355 (PDF 385), Problem 6.3" topic="BJT 元件結構與物理">

**題意整理：** 某小型 BJT 在 $v_{BE} = 30V_T$ 下導通 $i_C = 100\,\mu\text{A}$。求其 $I_S$；若同製程中射極接面面積大 32 倍的電晶體操作於主動區，求其 $I_S$、$v_{BE} = 30V_T$ 時的電流，以及 $i_C = 1\,\text{mA}$ 時的 $v_{BE}$。

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-4" title="Problem 6.4｜不同射極面積之 $v_{BE}$ 差值" type="homework" source="Sedra/Smith 8e p.355 (PDF 385), Problem 6.4" topic="BJT 元件結構與物理">

**題意整理：** 兩顆 BJT 的 EBJ 面積分別為 $A_{E1} = 100\,\mu\text{m}\times 100\,\mu\text{m}$ 與 $A_{E2} = 0.4\,\mu\text{m}\times 0.4\,\mu\text{m}$。在主動區導通相等集極電流時，求兩者 $v_{BE}$ 的差值。

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-5" title="Problem 6.5｜不同飽和電流 BJT 之集極電流比較" type="homework" source="Sedra/Smith 8e p.355 (PDF 385), Problem 6.5" topic="BJT 元件結構與物理">

**題意整理：** 兩顆 BJT 的飽和電流分別為 $I_S = 10^{-13}\,\text{A}$ 與 $10^{-17}\,\text{A}$。求在 $v_{BE} = 700\,\text{mV}$ 主動區下的各自集極電流；並求較大 EBJ 元件欲提供與較小元件在 $700\,\text{mV}$ 時相等電流所需的 $v_{BE}$。

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-6" title="Problem 6.6｜新舊 IC 製程 NPN 的 $v_{BE}$ 比較" type="homework" source="Sedra/Smith 8e p.355–356 (PDF 385–386), Problem 6.6" topic="BJT 元件結構與物理">

**題意整理：** 舊製程 NPN 典型 $I_S = 2\times 10^{-15}\,\text{A}$，新製程典型 $I_S = 2\times 10^{-18}\,\text{A}$。在主動區建立 $i_C = 0.5\,\text{mA}$ 時，分別計算兩者所需的 $v_{BE}$。

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-7" title="Problem 6.7｜指數關係換算電流與基射極壓降" type="homework" source="Sedra/Smith 8e p.356 (PDF 386), Problem 6.7" topic="BJT 元件結構與物理">

**題意整理：** 某 NPN 在 $i_C = 2\,\text{mA}$ 時 $v_{BE} = 0.76\,\text{V}$。求 $v_{BE} = 0.70\,\text{V}$ 時的電流，以及 $i_C = 4\,\mu\text{A}$ 時的 $v_{BE}$。

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-8" title="Problem 6.8｜由基極與集極電流求 $\beta$ 與 $\alpha$" type="homework" source="Sedra/Smith 8e p.356 (PDF 386), Problem 6.8" topic="BJT 元件結構與物理">

**題意整理：** 某 BJT 在主動區時 $i_B = 10\,\mu\text{A}$、$i_C = 900\,\mu\text{A}$，求 $\beta$ 與 $\alpha$。

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-9" title="Problem 6.9｜由 $\alpha$ 換算 $\beta$ 對照" type="homework" source="Sedra/Smith 8e p.356 (PDF 386), Problem 6.9" topic="BJT 元件結構與物理">

**題意整理：** 分別計算 $\alpha = 0.5, 0.8, 0.9, 0.95, 0.98, 0.99, 0.995, 0.999$ 所對應的 $\beta$ 值。

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-10" title="Problem 6.10｜由 $\beta$ 換算 $\alpha$ 對照" type="homework" source="Sedra/Smith 8e p.356 (PDF 386), Problem 6.10" topic="BJT 元件結構與物理">

**題意整理：** 分別計算 $\beta = 1, 2, 10, 20, 50, 100, 200, 500, 1000$ 所對應的 $\alpha$ 值。

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-11" title="Problem 6.11｜$\alpha$ 微小變化對 $\beta$ 敏感度證明" type="homework" source="Sedra/Smith 8e p.356 (PDF 386), Problem 6.11" topic="BJT 元件結構與物理">

**題意整理：** 當 $\alpha$ 接近 1 時，證明 $\Delta\beta / \beta \simeq \beta (\Delta\alpha / \alpha)$。對標稱 $\beta = 100$ 的元件，求 $\beta$ 下降 $10\%$ 時對應的 $\alpha$ 百分比變化。

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-12" title="Problem 6.12｜固定基極電流偏壓之離散性評估" type="homework" source="Sedra/Smith 8e p.356 (PDF 386), Problem 6.12" topic="BJT 元件結構與物理">

**題意整理：** 某 NPN 的 $\beta$ 範圍為 $50$ 至 $200$，射極接地、集極接 $+10\,\text{V}$，基極注入固定 $10\,\mu\text{A}$。求可能的 $i_C$ 與 $i_E$ 範圍，以及最大耗散功率。

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-13" title="Problem 6.13｜固定 $v_{BE}$ 偏壓之電流範圍" type="homework" source="Sedra/Smith 8e p.356 (PDF 386), Problem 6.13" topic="BJT 元件結構與物理">

**題意整理：** 某 BJT 的 $I_S = 2\times 10^{-15}\,\text{A}$、$\beta$ 介於 $50$ 至 $200$。在主動區固定 $v_{BE} = 0.700\,\text{V}$ 時，求預期的 $i_C, i_B, i_E$ 範圍。

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-14" title="Problem 6.14｜固定射極電流反推參數" type="homework" source="Sedra/Smith 8e p.356 (PDF 386), Problem 6.14" topic="BJT 元件結構與物理">

**題意整理：** 某批 BJT 在主動區固定 $i_E = 1\,\text{mA}$ 時，測得基極電流分別為 $10\,\mu\text{A}, 20\,\mu\text{A}, 50\,\mu\text{A}$。分別求對應的 $i_C, \beta, \alpha$。

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-15" title="Problem 6.15｜五顆 NPN 主動區量測表補完" type="homework" source="Sedra/Smith 8e p.356 (PDF 386), Problem 6.15" topic="BJT 元件結構與物理">

**題意整理：** 依據課本 p.356 表格中五顆 NPN（a–e）在主動區的量測值，補齊缺少的端點電流以及 $\alpha, \beta, I_S$。

![Table P6.15](../assets/images/ch6-table-p6-15.png)

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-16" title="Problem 6.16｜建立四種 NPN 主動區等效模型" type="homework" source="Sedra/Smith 8e p.356 (PDF 386), Problem 6.16" topic="BJT 元件結構與物理">

**題意整理：** 某 NPN 主動區操作於 $i_C = 1\,\text{mA}$、$v_{BE} = 0.7\,\text{V}$、$i_B = 10\,\mu\text{A}$。據此畫出對應 Fig. 6.5(a)–(d) 四種形式的大訊號等效模型並標註數值。

![Figure 6.5](../assets/images/ch6-fig-6-5.png)

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-17" title="Problem 6.17｜含射極電流源之 NPN 模型分析" type="homework" source="Sedra/Smith 8e p.356 (PDF 386), Problem 6.17" topic="BJT 元件結構與物理">

**題意整理：** 利用 Fig. 6.5(b) 模型分析基極接地、集極經 $2\,\text{k}\Omega$ 接 $3\,\text{V}$、射極接抽離 $1\,\text{mA}$ 電流源的 NPN 電路。已知 $\beta = 100$、$I_S = 5\times 10^{-15}\,\text{A}$，求射極電壓、集極電壓與基極電流。

![Figure 6.5](../assets/images/ch6-fig-6-5.png)

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-18" title="Problem 6.18｜共射極偏壓電阻設計" type="homework" source="Sedra/Smith 8e p.356 (PDF 386), Problem 6.18" topic="BJT 元件結構與物理">

**題意整理：** 參考 Fig. 6.5(d) 與 Fig. 6.6(b)，已知 $\beta = 50$、$I_S = 5\times 10^{-15}\,\text{A}$、$V_{CC} = 5\,\text{V}$。計算使 $I_C = 0.5\,\text{mA}$ 且 $V_{CE} = 1\,\text{V}$ 所需的 $R_B$ 與 $R_C$。

![Figure 6.5](../assets/images/ch6-fig-6-5.png)

![Figure 6.6](../assets/images/ch6-fig-6-6.png)

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-19" title="Problem 6.19｜EBJ 與 CBJ 順偏特性比較" type="homework" source="Sedra/Smith 8e p.356 (PDF 386), Problem 6.19" topic="BJT 元件結構與物理">

**題意整理：** 某 NPN 的 CBJ 面積為 EBJ 的 100 倍，且 $I_S = 10^{-15}\,\text{A}$。求兩接面分別順偏導通 $1\,\text{mA}$ 時的壓降，以及分別施予 $0.5\,\text{V}$ 順偏電壓時的電流。

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-20" title="Problem 6.20｜NPN 飽和區雙接面電流分析" type="homework" source="Sedra/Smith 8e p.357 (PDF 387), Problem 6.20" topic="BJT 元件結構與物理">

**題意整理：** 使用 Fig. 6.9 模型，設 $I_S = 10^{-15}\,\text{A}$、$v_{BE} = 0.7\,\text{V}$、$\beta = 100$、$I_{SC}/I_S = 100$。分別針對 $v_{CE} = 0.4, 0.3, 0.2\,\text{V}$ 求 $v_{BC}, i_{BC}, i_{BE}, i_B, i_C, i_C/i_B$，並求出使 $i_C = 0$ 的 $v_{CE}$。

![Figure 6.9](../assets/images/ch6-fig-6-9.png)

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-21" title="Problem 6.21｜飽和壓降 $V_{CE\text{sat}}$ 公式推導" type="homework" source="Sedra/Smith 8e p.357 (PDF 387), Problem 6.21" topic="BJT 元件結構與物理">

**題意整理：** 利用 Eqs. (6.14)–(6.16) 推導 $V_{CE\text{sat}} = V_T \ln\!\left[(I_{SC}/I_S)\frac{1+\beta_{\text{forced}}}{1-\beta_{\text{forced}}/\beta}\right]$。對 $\beta = 100$、CBJ 面積為 EBJ 的 100 倍之元件，計算 $\beta_{\text{forced}} = 50, 10, 5, 1, 0$ 時的 $V_{CE\text{sat}}$。

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-22" title="Problem 6.22｜PNP 大訊號模型節點分析" type="homework" source="Sedra/Smith 8e p.357 (PDF 387), Problem 6.22" topic="BJT 元件結構與物理">

**題意整理：** 參考 Fig. 6.11(b) 模型，設 PNP 的 $I_S = 10^{-15}\,\text{A}$、$\beta = 40$。射極接地、基極抽出 $10\,\mu\text{A}$、集極經 $10\,\text{k}\Omega$ 接 $-5\,\text{V}$，求集極電壓、射極電流與基極電壓。

![Figure 6.11](../assets/images/ch6-fig-6-11.png)

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-23" title="Problem 6.23｜PNP 射基極壓降與電流關係" type="homework" source="Sedra/Smith 8e p.357 (PDF 387), Problem 6.23" topic="BJT 元件結構與物理">

**題意整理：** 某 PNP 在 $i_C = 0.1\,\text{mA}$ 時 $v_{EB} = 0.6\,\text{V}$。估算 $i_C = 1\,\text{mA}$ 與 $i_C = 10\,\text{mA}$ 時的 $v_{EB}$。

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-24" title="Problem 6.24｜射極定電流偏壓對 $\beta$ 之不敏感度" type="homework" source="Sedra/Smith 8e p.357 (PDF 387), Problem 6.24" topic="BJT 元件結構與物理">

**題意整理：** 某 PNP 基極接地、集極接 $-1.0\,\text{V}$，射極注入 $1\,\text{mA}$。若 $\beta = 20$、$I_S = 10^{-15}\,\text{A}$，求基極與集極電流及方向、射極電壓；若換成 $\beta = 200$ 則集極電流變為多少？

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-25" title="Problem 6.25｜PNP 功率電晶體接面面積比較" type="homework" source="Sedra/Smith 8e p.357 (PDF 387), Problem 6.25" topic="BJT 元件結構與物理">

**題意整理：** 某 PNP 功率電晶體操作在 $V_{EC} = 5\,\text{V}$、$I_E = 5\,\text{A}$、$V_{EB} = 0.8\,\text{V}$、$\beta = 20$。求其 $I_S$，並與 $i_C = 1\,\text{mA}$ 時 $v_{EB} = 0.70\,\text{V}$ 的小訊號元件比較 EBJ 面積倍率。

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-26" title="Problem 6.26｜補齊 PNP 兩種大訊號等效模型" type="homework" source="Sedra/Smith 8e p.357 (PDF 387), Problem 6.26" topic="BJT 元件結構與物理">

**題意整理：** 對照 Fig. 6.5 中 NPN 的四種大訊號等效電路，補齊 Fig. 6.11 中尚未繪出的另兩種 PNP 等效模型。

![Figure 6.5](../assets/images/ch6-fig-6-5.png)

![Figure 6.11](../assets/images/ch6-fig-6-11.png)

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-27" title="Problem 6.27｜PNP 飽和區等效電路" type="homework" source="Sedra/Smith 8e p.357 (PDF 387), Problem 6.27" topic="BJT 元件結構與物理">

**題意整理：** 類比 Fig. 6.9 的 NPN 飽和模型，畫出 PNP 電晶體在飽和區的等效電路。

![Figure 6.9](../assets/images/ch6-fig-6-9.png)

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-28" title="Problem 6.28｜四組 BJT 電路量測反推" type="homework" source="Sedra/Smith 8e p.357 (PDF 387), Problem 6.28" topic="BJT 電流-電壓特性">

**題意整理：** Fig. P6.28 假設所有電晶體 $\beta$ 非常大。依據圖上已標示的量測值，求出其餘標註的電壓與電流。

![Figure P6.28 四組 BJT 電路](../assets/images/ch6-fig-p6-28.png)

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-29" title="Problem 6.29｜由實測節點電壓反推 $\beta$" type="homework" source="Sedra/Smith 8e p.358 (PDF 388), Problem 6.29" topic="BJT 電流-電壓特性">

**題意整理：** 依據 Fig. P6.29 三組電路 (a)–(c) 上標示的實測電壓值，分別求出每顆電晶體的 $\beta$。

![Figure P6.29 三組 BJT 測 β 電路](../assets/images/ch6-fig-p6-29.png)

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-30" title="Problem 6.30｜簡易 NPN $\beta$ 量測電路設計" type="homework" source="Sedra/Smith 8e p.358 (PDF 388), Problem 6.30" topic="BJT 電流-電壓特性">

**題意整理：** Fig. P6.30 使用 $V_{CC} = 3\,\text{V}$ 與滿刻度 $50\,\mu\text{A}$ 的低內阻電流表 M 量測 $\beta$。假設 $I_E = 1\,\text{mA}$ 時 $V_{BE} = 0.7\,\text{V}$，求使電阻電流為 $1\,\text{mA}$ 的 $R_C$，以及指針在滿刻度、$1/5$ 刻度與 $1/10$ 刻度時對應的 $\beta$。

![Figure P6.30 簡易 β 量測電路](../assets/images/ch6-fig-p6-30.png)

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-31" title="Problem 6.31｜降壓電源之習題 6.13 重算" type="homework" source="Sedra/Smith 8e p.358 (PDF 388), Problem 6.31" topic="BJT 電流-電壓特性">

**題意整理：** 將 Exercise 6.13 的雙電源改降至 $\pm 3\,\text{V}$，重新完成分析與設計。

![Figure E6.13（Exercise 6.13）](../assets/images/ch6-fig-e6-13.png)

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-32" title="Problem 6.32｜PNP 雙電源偏壓電阻設計" type="homework" source="Sedra/Smith 8e p.358 (PDF 388), Problem 6.32" topic="BJT 電流-電壓特性">

**題意整理：** 設計 Fig. P6.32 電路使射極電流為 $0.5\,\text{mA}$、集極電壓為 $-0.5\,\text{V}$。已知 $I_E = 1\,\text{mA}$ 時 $v_{EB} = 0.7\,\text{V}$ 且 $\beta = 100$，求 $R_E, R_C$ 以及維持集極電流不變時 $R_C$ 可增加的最大值。

![Figure P6.32 PNP 偏壓電路](../assets/images/ch6-fig-p6-32.png)

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-33" title="Problem 6.33｜標準電阻誤差對 Example 6.2 影響" type="homework" source="Sedra/Smith 8e p.358 (PDF 388), Problem 6.33" topic="BJT 電流-電壓特性">

**題意整理：** 若將 Example 6.2 的設計值換成 Appendix J 中最接近的 $5\%$ 標準電阻 $5.1\,\text{k}\Omega$ 與 $6.8\,\text{k}\Omega$，採近似假設（$V_{BE} \simeq 0.7\,\text{V}, \alpha \simeq 1$）估算集極電流與集極電壓。

![Figure 6.15（Example 6.2）](../assets/images/ch6-fig-6-15.png)

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-34" title="Problem 6.34｜VE 6.1 對應偏壓設計" type="homework" source="Sedra/Smith 8e p.359 (PDF 389), Problem 6.34" topic="BJT 電流-電壓特性">

**題意整理：** 設計 Fig. VE6.1 電路使 $I_C = 0.5\,\text{mA}$ 且 $V_C = 0\,\text{V}$。已知電晶體在 $i_C = 1\,\text{mA}$ 時 $v_{BE} = 0.7\,\text{V}$ 且 $\beta = 100$。（對應影片例題 VE 6.1）

![Figure VE6.1](../assets/images/ch6-fig-ve6-1.png)

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-35" title="Problem 6.35｜四組 BJT 直流工作點計算" type="homework" source="Sedra/Smith 8e p.359 (PDF 389), Problem 6.35" topic="BJT 電流-電壓特性">

**題意整理：** 針對 Fig. P6.35 的四組電路 (a)–(d)，假設 $\beta = 50$ 且 $|V_{BE}| = 0.7\,\text{V}$，分別求出射極、基極與集極的電壓及電流。

![Figure P6.35 四組 BJT 偏壓電路](../assets/images/ch6-fig-p6-35.png)

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-36" title="Problem 6.36｜反向漏電流 $I_{CBO}$ 隨溫度變化" type="homework" source="Sedra/Smith 8e p.359 (PDF 389), Problem 6.36" topic="BJT 電流-電壓特性">

**題意整理：** 某小型電晶體在 $25^\circ\text{C}$ 時測得 $I_{CBO} = 10\,\text{nA}$，推估溫度升至 $125^\circ\text{C}$ 時的 $I_{CBO}$。

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-37" title="Problem 6.37｜含 $I_{CBO}$ 之 NPN 模型分析" type="homework" source="Sedra/Smith 8e p.359 (PDF 389), Problem 6.37" topic="BJT 電流-電壓特性">

**題意整理：** 在 Fig. 6.19(a) 的 NPN 模型中加入 $I_{CBO}$ 電流源（忽略 $r_o$），寫出端電流 $i_B, i_C, i_E$ 的關係式，並求基極開路、射極接地、集極接正電源時的射極與集極電流。

![Figure 6.19](../assets/images/ch6-fig-6-19.png)

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-38" title="Problem 6.38｜固定射極電流之 $v_{BE}$ 溫度效應" type="homework" source="Sedra/Smith 8e p.359 (PDF 389), Problem 6.38" topic="BJT 電流-電壓特性">

**題意整理：** 某 BJT 固定 $I_E = 1\,\text{mA}$，在 $25^\circ\text{C}$ 時 $V_{BE} = 0.70\,\text{V}$。估算 $0^\circ\text{C}$ 與 $100^\circ\text{C}$ 時的 $V_{BE}$。

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-39" title="Problem 6.39｜PNP 溫度變化對電壓與電流影響" type="homework" source="Sedra/Smith 8e p.359 (PDF 389), Problem 6.39" topic="BJT 電流-電壓特性">

**題意整理：** 某 PNP 在 $20^\circ\text{C}$、$I_E = 0.5\,\text{mA}$ 時 $v_{EB} = 692\,\text{mV}$。(a) 升溫至 $50^\circ\text{C}$ 且電流不變時求 $v_{EB}$。(b) 若固定 $v_{EB} = 700\,\text{mV}$，分別求 $20^\circ\text{C}$ 與 $50^\circ\text{C}$ 時的射極電流。

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-40" title="Problem 6.40｜$i_C\text{–}v_{BE}$ 導通門檻斜率比" type="homework" source="Sedra/Smith 8e p.359 (PDF 389), Problem 6.40" topic="BJT 電流-電壓特性">

**題意整理：** 某電晶體在 $i_C = 10\,\text{mA}$ 時 $v_{BE} = 0.7\,\text{V}$。求 $v_{BE} = 0.5\,\text{V}$ 時的電流，並比較 $v_{BE} = 700\,\text{mV}$ 與 $500\,\text{mV}$ 處 $i_C\text{–}v_{BE}$ 曲線的斜率比值。

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-41" title="Problem 6.41｜含 Early 效應之輸出特性曲線" type="homework" source="Sedra/Smith 8e p.359 (PDF 389), Problem 6.41" topic="BJT 電流-電壓特性">

**題意整理：** 利用 Eq. (6.18) 繪製 $I_S = 10^{-15}\,\text{A}$、$V_A = 100\,\text{V}$ 的 NPN 在 $v_{BE} = 0.65, 0.70, 0.72, 0.73, 0.74\,\text{V}$ 下、$v_{CE}$ 至 $15\,\text{V}$ 的 $i_C\text{–}v_{CE}$ 曲線。

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-42" title="Problem 6.42｜射極節點溫度漂移分析" type="homework" source="Sedra/Smith 8e p.359–360 (PDF 389–390), Problem 6.42" topic="BJT 電流-電壓特性">

**題意整理：** Fig. P6.42 中 $I = 1.1\,\text{mA}$，$25^\circ\text{C}$ 時 $i_E = 1\,\text{mA}$ 對應 $v_{BE} = 680\,\text{mV}$ 且 $\beta = 100$。求 $R_1, R_2$ 的電流、節點 E 的電壓；若 $v_{BE}$ 溫度係數為 $-2\,\text{mV}/^\circ\text{C}$，求 $v_E$ 的溫度係數與 $75^\circ\text{C}$ 時的 $v_E$。

![Figure P6.42 射極隨耦偏壓電路](../assets/images/ch6-fig-p6-42.png)

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-43" title="Problem 6.43｜由輸出曲線斜率求 $r_o$ 與 $V_A$" type="homework" source="Sedra/Smith 8e p.359–360 (PDF 389–390), Problem 6.43" topic="BJT 電流-電壓特性">

**題意整理：** 某 NPN 在 $v_{BE} = 680\,\text{mV}$、$I_C = 0.5\,\text{mA}$ 時，$i_C\text{–}v_{CE}$ 曲線斜率為 $0.5\times 10^{-5}\,\text{S}$。求輸出電阻 $r_o$、Early 電壓 $V_A$，以及改在 $5\,\text{mA}$ 下操作時的 $r_o$。

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-44" title="Problem 6.44｜不同集極電流下之輸出電阻" type="homework" source="Sedra/Smith 8e p.360 (PDF 390), Problem 6.44" topic="BJT 電流-電壓特性">

**題意整理：** 某 BJT 的 Early 電壓為 $40\,\text{V}$。分別求操作於 $1\,\text{mA}$ 與 $100\,\mu\text{A}$ 時的輸出電阻。

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-45" title="Problem 6.45｜兩點量測反推 Early 電壓" type="homework" source="Sedra/Smith 8e p.360 (PDF 390), Problem 6.45" topic="BJT 電流-電壓特性">

**題意整理：** 實測某小訊號電晶體在固定 $v_{BE} = 710\,\text{mV}$ 時，$v_{CE} = 5\,\text{V}$ 對應 $i_C = 1.1\,\text{mA}$，$v_{CE} = 15\,\text{V}$ 對應 $i_C = 1.3\,\text{mA}$。求近飽和電流、$i_C = 1.2\,\text{mA}$ 時的 $v_{CE}$、Early 電壓 $V_A$ 與對應的輸出電阻。

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-46" title="Problem 6.46｜PNP 對應之 Early 效應模型" type="homework" source="Sedra/Smith 8e p.360 (PDF 390), Problem 6.46" topic="BJT 電流-電壓特性">

**題意整理：** 仿照 Fig. 6.19 中的 NPN 模型，繪出對應的 PNP 大訊號等效電路模型。

![Figure 6.19](../assets/images/ch6-fig-6-19.png)

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-47" title="Problem 6.47｜直流 $\beta$ 與增量 $\beta_{ac}$ 區別" type="homework" source="Sedra/Smith 8e p.360 (PDF 390), Problem 6.47" topic="BJT 電流-電壓特性">

**題意整理：** 某 BJT 操作於 $i_B = 10\,\mu\text{A}, i_C = 1.0\,\text{mA}$；固定 $v_{CE}$ 下 $i_B$ 減少 $1.0\,\mu\text{A}$ 時 $i_C$ 減少 $0.08\,\text{mA}$。求直流 $\beta$ 與增量 $\beta_{ac}$；若 $i_B$ 由 $10\,\mu\text{A}$ 增至 $12\,\mu\text{A}$ 且 $v_{CE}$ 由 $8\,\text{V}$ 升至 $10\,\text{V}$（$V_A = 100\,\text{V}$），求新的 $i_C$。

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-48" title="Problem 6.48｜切換 NPN 操作模式之基極電壓" type="homework" source="Sedra/Smith 8e p.360 (PDF 390), Problem 6.48" topic="BJT 電流-電壓特性">

**題意整理：** Fig. P6.48 中 $V_{CC} = 5\,\text{V}$、$R_C = 10\,\text{k}\Omega$、$R_B = 100\,\text{k}\Omega$、$\beta = 50$、$V_{BE} \simeq 0.7\,\text{V}$。求使元件處於 (a) 主動區且 $V_C = 2\,\text{V}$、(b) 飽和區邊緣、(c) 深飽和區且 $\beta_{\text{forced}} = 10$ 所需的 $V_{BB}$。

![Figure P6.48 簡單 NPN 反相偏壓電路](../assets/images/ch6-fig-p6-48.png)

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-49" title="Problem 6.49｜飽和區強迫 $\beta$ 與功耗最佳化設計" type="homework" source="Sedra/Smith 8e p.360 (PDF 390), Problem 6.49" topic="BJT 電流-電壓特性">

**題意整理：** 參考 Fig. P6.48 令 $V_{BB} = V_{CC}$，利用 Fig. 6.21 飽和模型推導 $\beta_{\text{forced}}$ 與 $V_{CC}, R_B/R_C$ 的關係式及總功耗公式。當 $V_{CC} = 5\,\text{V}$ 時，選用 $1\%$ 標準電阻使 $\beta_{\text{forced}}$ 最接近 $10$ 且總功耗不超過 $20\,\text{mW}$。

![Figure 6.21](../assets/images/ch6-fig-6-21.png)

![Figure P6.48](../assets/images/ch6-fig-p6-48.png)

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-50" title="Problem 6.50｜PNP 飽和驗證與臨界基極電阻" type="homework" source="Sedra/Smith 8e p.360 (PDF 390), Problem 6.50" topic="BJT 電流-電壓特性">

**題意整理：** Fig. P6.50 的 PNP 參數為 $\beta = 50$。驗證其操作於飽和區並求 $\beta_{\text{forced}}$ 與 $V_C$；並求欲使其回到飽和區邊緣所需增加的 $R_B$ 值。

![Figure P6.50 PNP 飽和判斷電路](../assets/images/ch6-fig-p6-50.png)

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-51" title="Problem 6.51｜不同基極電壓下之 NPN 節點電壓" type="homework" source="Sedra/Smith 8e p.361 (PDF 391), Problem 6.51" topic="BJT 直流電路分析">

**題意整理：** Fig. P6.51 的電晶體 $\beta$ 很大。分別針對 $V_B = +2.0\,\text{V}, +1.7\,\text{V}, 0\,\text{V}$，求 $V_E$ 與 $V_C$。（對應影片例題 VE 6.2）

![Figure P6.51 NPN 雙電阻偏壓電路](../assets/images/ch6-fig-p6-51.png)

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-52" title="Problem 6.52｜維持主動區之最高基極電壓" type="homework" source="Sedra/Smith 8e p.361 (PDF 391), Problem 6.52" topic="BJT 直流電路分析">

**題意整理：** 承 Fig. P6.51（$\beta$ 很大），求電晶體維持主動區的最高 $V_B$，以及使其進入飽和區且 $\beta_{\text{forced}} = 3$ 時的 $V_B$。

![Figure P6.51](../assets/images/ch6-fig-p6-51.png)

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-53" title="Problem 6.53｜雙電源 NPN 全區間模式分析" type="homework" source="Sedra/Smith 8e p.361 (PDF 391), Problem 6.53" topic="BJT 直流電路分析">

**題意整理：** Fig. P6.53 假設 $\beta$ 很大。分別求 $V_B = -1, 0, +1\,\text{V}$ 時的 $V_E, V_C$；並求射極電流降為 $V_B=0$ 時十分之一的 $V_B$、臨界導通（$v_{BE}=0.5\,\text{V}$）的 $V_B$、飽和邊緣的 $V_B$，以及 $\beta_{\text{forced}}=1.5$ 時的 $V_B$。

![Figure P6.53 雙電源 NPN 偏壓電路](../assets/images/ch6-fig-p6-53.png)

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-54" title="Problem 6.54｜雙電流源偏壓 NPN 邊界分析" type="homework" source="Sedra/Smith 8e p.361 (PDF 391), Problem 6.54" topic="BJT 直流電路分析">

**題意整理：** Fig. P6.54 假設 $\alpha \simeq 1$、導通邊緣 $v_{BE} = 0.5\,\text{V}$。求 $V_B = 0\,\text{V}$ 時的 $V_E, V_C$，以及進入截止與飽和的臨界 $V_B$ 與對應節點電壓。

![Figure P6.54 雙電流源 BJT 電路](../assets/images/ch6-fig-p6-54.png)

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-55" title="Problem 6.55｜分壓偏壓設計與有限 $\beta$ 誤差" type="homework" source="Sedra/Smith 8e p.361 (PDF 391), Problem 6.55" topic="BJT 直流電路分析">

**題意整理：** 在 Fig. P6.51 中以跨接 $5\,\text{V}$ 的分壓網路產生 $V_B = 1.5\,\text{V}$（忽略基極電流、分壓電流設為 $0.1\,\text{mA}$）。完成設計後，改以 $\beta = 100$ 重算集極電流與集極電壓。

![Figure P6.51](../assets/images/ch6-fig-p6-51.png)

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-56" title="Problem 6.56｜由單一量測值反推 PNP 所有參數" type="homework" source="Sedra/Smith 8e p.361 (PDF 391), Problem 6.56" topic="BJT 直流電路分析">

**題意整理：** 實測 Fig. P6.56 的射極電壓為 $1.0\,\text{V}$。假設 $|V_{BE}| = 0.7\,\text{V}$，求出 $V_B, I_B, I_E, I_C, V_C, \beta$ 與 $\alpha$。（對應影片例題 VE 6.3）

![Figure P6.56 PNP 雙電源電路](../assets/images/ch6-fig-p6-56.png)

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-57" title="Problem 6.57｜PNP 雙電阻偏壓與標準值選用" type="homework" source="Sedra/Smith 8e p.362 (PDF 392), Problem 6.57" topic="BJT 直流電路分析">

**題意整理：** 使用 $\alpha \simeq 1$ 的 PNP 與 $\pm 2\,\text{V}$ 電源設計兩電阻偏壓，使 $V_B = 0\,\text{V}, I_E = 0.5\,\text{mA}, V_{BC} = 1\,\text{V}$。求理想 $R_E, R_C$，改選 $5\%$ 標準電阻後重算實際 $I_E$ 與 $V_{BC}$。

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-58" title="Problem 6.58｜基極電阻放大對節點電壓影響" type="homework" source="Sedra/Smith 8e p.362 (PDF 392), Problem 6.58" topic="BJT 直流電路分析">

**題意整理：** Fig. P6.58 中 $\beta = 40$，求 $V_B, V_E, V_C$。若 $R_B$ 增至 $100\,\text{k}\Omega$，求新的節點電壓；並求此時需多大的 $\beta$ 才能使電壓恢復原值。

![Figure P6.58 PNP 基極電阻偏壓電路](../assets/images/ch6-fig-p6-58.png)

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-59" title="Problem 6.59｜主動區驗證與最大集極電阻" type="homework" source="Sedra/Smith 8e p.362 (PDF 392), Problem 6.59" topic="BJT 直流電路分析">

**題意整理：** 在 Fig. P6.58 中改設 $\beta = 50$，求 $V_B, V_E, V_C$ 並驗證電晶體處於主動區；並求維持主動區時 $R_C$ 的最大值。

![Figure P6.58](../assets/images/ch6-fig-p6-58.png)

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-60" title="Problem 6.60｜集極回授偏壓隨 $R_B$ 變化" type="homework" source="Sedra/Smith 8e p.362 (PDF 392), Problem 6.60" topic="BJT 直流電路分析">

**題意整理：** Fig. P6.60 設 $\beta = 100$，分別針對 $R_B = 100\,\text{k}\Omega, 10\,\text{k}\Omega, 1\,\text{k}\Omega$ 求出 $V_B, V_E, V_C$。

![Figure P6.60 回授偏壓 NPN 電路](../assets/images/ch6-fig-p6-60.png)

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-61" title="Problem 6.61｜五組 BJT 節點電壓與電流（$\beta = \infty$）" type="homework" source="Sedra/Smith 8e p.362–363 (PDF 392–393), Problem 6.61" topic="BJT 直流電路分析">

**題意整理：** 針對 Fig. P6.61 的五組電路 (a)–(e)，假設 $\beta$ 很大，分別求出所有標註的節點電壓與支路電流。

![Figure P6.61 (a)(b) 電路](../assets/images/ch6-fig-p6-61a.png)

![Figure P6.61 (c)–(e) 電路](../assets/images/ch6-fig-p6-61b.png)

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-62" title="Problem 6.62｜五組 BJT 節點分析（$\beta = 100$）" type="homework" source="Sedra/Smith 8e p.363 (PDF 393), Problem 6.62" topic="BJT 直流電路分析">

**題意整理：** 承 Problem 6.61（Fig. P6.61），改用有限 $\beta = 100$ 重新求出所有標註的節點電壓與支路電流。

![Figure P6.61 (a)–(b)](../assets/images/ch6-fig-p6-61a.png)

![Figure P6.61 (c)–(e)](../assets/images/ch6-fig-p6-61b.png)

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-63" title="Problem 6.63｜限制 $\beta$ 漂移之強健偏壓設計" type="homework" source="Sedra/Smith 8e p.363 (PDF 393), Problem 6.63" topic="BJT 直流電路分析">

**題意整理：** 設計 Fig. P6.63 使標稱 $\beta = 100$ 時 $I_E = 1\,\text{mA}$ 且 $V_C = -1\,\text{V}$。當 $\beta$ 在 $50$ 至 $150$ 間變動時，$I_E$ 誤差須控制在 $\pm 10\%$ 以內且 $R_B$ 盡可能大。求取整至千歐姆的 $R_B, R_E, R_C$ 與全範圍下的 $I_C, V_C$ 範圍。

![Figure P6.63 PNP 強健偏壓電路](../assets/images/ch6-fig-p6-63.png)

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-64" title="Problem 6.64｜PNP 集極電阻與 $\beta$ 倍增影響" type="homework" source="Sedra/Smith 8e p.363 (PDF 393), Problem 6.64" topic="BJT 直流電路分析">

**題意整理：** Fig. P6.64 的 PNP 設 $\beta = 50$，求使 $V_C = +2\,\text{V}$ 所需的 $R_C$；若改換成 $\beta = 100$ 的元件，求新的 $V_C$。

![Figure P6.64 簡易 PNP 電路](../assets/images/ch6-fig-p6-64.png)

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-65" title="Problem 6.65｜四電阻分壓偏壓設計" type="homework" source="Sedra/Smith 8e p.363 (PDF 393), Problem 6.65" topic="BJT 直流電路分析">

**題意整理：** 設計 Fig. P6.65 使 $I_E = 0.2\,\text{mA}$、$V_E = +2\,\text{V}$、$V_C = +5\,\text{V}$、$I_{B2} = 0.1\,\text{mA}$。假設 $V_{BE} = 0.7\,\text{V}$、$\beta = 100$，並選用 $5\%$ 標準電阻。

![Figure P6.65 四電阻分壓偏壓電路](../assets/images/ch6-fig-p6-65.png)

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-66" title="Problem 6.66｜雙級直接耦合 BJT 電路分析" type="homework" source="Sedra/Smith 8e p.364 (PDF 394), Problem 6.66" topic="BJT 直流電路分析">

**題意整理：** 針對 Fig. P6.66 雙級電路，分別在 (a) $\beta = \infty$ 與 (b) $\beta = 100$ 條件下求標註節點電壓 $V_1$ 至 $V_5$。

![Figure P6.66 雙級直接耦合電路](../assets/images/ch6-fig-p6-66.png)

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-67" title="Problem 6.67｜三級直接耦合 BJT 電路設計" type="homework" source="Sedra/Smith 8e p.364 (PDF 394), Problem 6.67" topic="BJT 直流電路分析">

**題意整理：** 先假設 $\beta = \infty$ 設計 Fig. P6.67 使 $Q_1, Q_2, Q_3$ 射極電流分別為 $0.5, 0.5, 1\,\text{mA}$，且 $V_3 = 0, V_5 = -2\,\text{V}, V_7 = 1\,\text{V}$；選用最接近的 $5\%$ 標準電阻後，以 $\beta = 100$ 求實際 $V_3$ 至 $V_7$。

![Figure P6.67 三級直接耦合電路](../assets/images/ch6-fig-p6-67.png)

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-68" title="Problem 6.68｜VE 6.4 對應基射極電壓分析" type="homework" source="Sedra/Smith 8e p.364 (PDF 394), Problem 6.68" topic="BJT 直流電路分析">

**題意整理：** 參考 Fig. VE6.4（$\beta = 50$），分別求輸入 $v_I = 0, -2, +2.5, +5\,\text{V}$ 時的 $V_B$ 與 $V_E$。（對應影片例題 VE 6.4）

![Figure VE6.4](../assets/images/ch6-fig-ve6-4.png)

</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-69" title="Problem 6.69｜三組飽和假設驗證與強迫 $\beta$" type="homework" source="Sedra/Smith 8e p.364 (PDF 394), Problem 6.69" topic="BJT 直流電路分析">

**題意整理：** Fig. P6.69 所有電晶體的最小 $\beta$ 為 $50$。先假設全部處於飽和區求解集極電壓與 $\beta_{\text{forced}}$，再驗證該假設是否成立。

![Figure P6.69 三組多電晶體飽和電路](../assets/images/ch6-fig-p6-69.png)

</PracticeCard>
