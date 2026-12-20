# 第七章 Problems 7.1–7.138

<PracticeProgress :total="138" prefix="elec-ch7-problem-7-" />

> 本頁依 Sedra & Smith《Microelectronic Circuits》第 8 版第七章（Transistor Amplifiers）章末習題編目，收錄 **138 題**（Problems 7.1–7.138）。題幹以繁體中文重新整理並標註頁碼來源、關鍵參數與裁切電路圖（`Figure P7.x`），不逐字複製教材英文原文。

<PracticeCard id="elec-ch7-problem-7-1" title="Problem 7.1｜MOS 放大器 VTC 主動區端點" type="homework" source="Sedra/Smith 8e p.475 (PDF 505), Problem 7.1" topic="放大器基本原理">

**題意整理：** Fig. 7.2(a) 的 MOS 放大器參數為 $V_{DD} = 3\,\text{V}$、$V_t = 0.5\,\text{V}$、$k_n = 10\,\text{mA/V}^2$、$R_D = 15\,\text{k}\Omega$。求 VTC 主動區線段（AB）兩端點座標。

![Figure 7.2](../assets/images/ch7-fig-7-2.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-2" title="Problem 7.2｜指定 VTC 轉折點求 $R_D$" type="homework" source="Sedra/Smith 8e p.475 (PDF 505), Problem 7.2" topic="放大器基本原理">

**題意整理：** Fig. 7.2(a) 設 $V_{DD} = 3\,\text{V}$、$k_n = 5\,\text{mA/V}^2$，欲使端點 B 位於 $V_{DS} = 0.3\,\text{V}$，求 $R_D$；若將電晶體換成 $k_n$ 加倍的元件，求新的 $R_D$。

![Figure 7.2](../assets/images/ch7-fig-7-2.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-3" title="Problem 7.3｜MOS 偏壓點 Q 與負向輸出擺幅" type="homework" source="Sedra/Smith 8e p.475 (PDF 505), Problem 7.3" topic="放大器基本原理">

**題意整理：** 參考 Fig. 7.3，欲偏壓於 $V_{OV} = 0.2\,\text{V}$、$V_{DS} = 1\,\text{V}$（$V_{DD} = 3\,\text{V}, V_t = 0.5\,\text{V}, k_n = 10\,\text{mA/V}^2$）。求 $R_D$、端點 B 座標、小訊號電壓增益、最大允許負向輸出擺幅及對應輸入峰值。

![Figure 7.3](../assets/images/ch7-fig-7-3.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-4" title="Problem 7.4｜由增益反推 MOS 偏壓點" type="homework" source="Sedra/Smith 8e p.475 (PDF 505), Problem 7.4" topic="放大器基本原理">

**題意整理：** Fig. 7.4(a) 在 $V_{DD} = 2\,\text{V}$ 時最大增益量值為 $14\,\text{V/V}$。求使電壓增益為 $-12\,\text{V/V}$ 的 $V_{OV}$ 與 $V_{DS}$。

![Figure 7.4](../assets/images/ch7-fig-7-4.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-5" title="Problem 7.5｜MOS 放大器 VTC、增益與失真誤差" type="homework" source="Sedra/Smith 8e p.475 (PDF 505), Problem 7.5" topic="放大器基本原理">

**題意整理：** Fig. 7.4(a) 設 $V_{DD} = 5\,\text{V}$、$R_D = 24\,\text{k}\Omega$、$k'_n(W/L) = 1\,\text{mA/V}^2$、$V_t = 1\,\text{V}$。(a) 求端點 A、B 座標。(b) 在 $V_{OV} = 0.5\,\text{V}$ 下求 Q 點座標、$I_D$ 與增量增益 $A_v$。(c) 求維持飽和的最大輸入正弦波振幅、輸出振幅及與小訊號增益的百分比差異。

![Figure 7.4](../assets/images/ch7-fig-7-4.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-6" title="Problem 7.6｜由直流與小訊號量測反推 MOS 參數" type="homework" source="Sedra/Smith 8e p.475 (PDF 505), Problem 7.6" topic="放大器基本原理">

**題意整理：** 某 NMOS 放大器 $R_D = 20\,\text{k}\Omega$。實測 $V_{RD} = 2\,\text{V}$、$V_{GS} = 0.75\,\text{V}$，小訊號增益為 $-16\,\text{V/V}$。求 $V_t$；若 $k'_n = 400\,\mu\text{A/V}^2$，求 $W/L$。

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-7" title="Problem 7.7｜MOS 負向輸出擺幅與增益權衡" type="homework" source="Sedra/Smith 8e p.475 (PDF 505), Problem 7.7" topic="放大器基本原理">

**題意整理：** 證明維持飽和時最大負向輸出峰值滿足 $\hat{v}_o = (V_{DS}-V_{OV})/(1 + 1/|A_v|)$。對 $V_{DD}=5\,\text{V}, V_{OV}=0.5\,\text{V}$ 列出 $V_{DS}=1, 1.5, 2, 2.5\,\text{V}$ 的 $A_v, \hat{v}_o, \hat{v}_i$；若 $k'_n(W/L)=1\,\text{mA/V}^2$，求 $V_{DS}=1\,\text{V}$ 時的 $I_D, R_D$。

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-8" title="Problem 7.8｜指定輸出擺幅下最大增益 MOS 設計" type="homework" source="Sedra/Smith 8e p.475 (PDF 505), Problem 7.8" topic="放大器基本原理">

**題意整理：** 設計 Fig. 7.4(a) 在 $V_{DD} = 2\,\text{V}$、$V_{OV} \simeq 0.2\,\text{V}$ 下允許至少 $\pm 0.2\,\text{V}$ 輸出擺幅並最大化增益。求 $V_{DS}$、增益與對應 $\hat{v}_{gs}$，以及 $I_D=100\,\mu\text{A}, k'_n=400\,\mu\text{A/V}^2$ 時的 $R_D$ 與 $W/L$。

![Figure 7.4](../assets/images/ch7-fig-7-4.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-9" title="Problem 7.9｜二極體接法 NMOS 負載線性放大器" type="homework" source="Sedra/Smith 8e p.475–476 (PDF 505–506), Problem 7.9" topic="放大器基本原理">

**題意整理：** Fig. P7.9 以二極體接法 $Q_2$ 取代 $R_D$。證明 $Q_1$ 在 $V_{t1} \le v_I \le v_O + V_{t1}$ 區間處於飽和區並推導線性輸出 $v_O$ 公式；若 $(W/L)_1 = 50/0.5$、$(W/L)_2 = 5/0.5$，求電壓增益。

![Figure P7.9 二極體負載 NMOS 放大器](../assets/images/ch7-fig-p7-9.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-10" title="Problem 7.10｜CE 放大器增益與最大負向擺幅" type="homework" source="Sedra/Smith 8e p.476 (PDF 506), Problem 7.10" topic="放大器基本原理">

**題意整理：** Fig. 7.6 的 BJT 放大器操作於 $V_{CC} = +3\,\text{V}$、$V_{CE} = +0.5\,\text{V}$。求電壓增益、不進入飽和的最大負向輸出擺幅與對應最大輸入訊號。

![Figure 7.6](../assets/images/ch7-fig-7-6.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-11" title="Problem 7.11｜不同集極偏壓電流下增益與擺幅表" type="homework" source="Sedra/Smith 8e p.476 (PDF 506), Problem 7.11" topic="放大器基本原理">

**題意整理：** Fig. 7.6 設 $V_{CC} = +5\,\text{V}$、$R_C = 1\,\text{k}\Omega$。在 $I_C = 0.5, 1, 2.5, 4, 4.5\,\text{mA}$ 下分別求 $V_{CE}$、電壓增益與最大正／負向輸出擺幅。

![Figure 7.6](../assets/images/ch7-fig-7-6.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-12" title="Problem 7.12｜指定輸入峰值下最大化輸出擺幅" type="homework" source="Sedra/Smith 8e p.476 (PDF 506), Problem 7.12" topic="放大器基本原理">

**題意整理：** Fig. 7.6 設 $V_{CC} = +3\,\text{V}$、輸入峰值 $\hat{v}_{be} = 5\,\text{mV}$。求在 $v_{CE} \ge 0.3\,\text{V}$ 下可獲得最大輸出振幅的偏壓點 $V_{CE}$、輸出峰值與增益。

![Figure 7.6](../assets/images/ch7-fig-7-6.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-13" title="Problem 7.13｜低壓 BJT 放大器增益極限比較" type="homework" source="Sedra/Smith 8e p.476 (PDF 506), Problem 7.13" topic="放大器基本原理">

**題意整理：** 對 $V_{CC} = 1.0, 1.5, 2.0, 3.0\,\text{V}$（$V_{CE\text{sat}} = 0.3\,\text{V}$），分別求最大可能增益、偏壓於 $V_{CE} = V_{CC}/2$ 時的增益，以及需保留 $0.4\,\text{V}$ 負向擺幅時的偏壓 $V_{CE}$ 與增益。

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-14" title="Problem 7.14｜最小供電電壓 $V_{CC}$ 公式與數值" type="homework" source="Sedra/Smith 8e p.476 (PDF 506), Problem 7.14" topic="放大器基本原理">

**題意整理：** 證明 Fig. 7.6 需提供峰值 $P$ 輸出與增益 $A_v$ 時的最小供電電壓為 $V_{CC} = V_{CE\text{sat}} + P + |A_v|V_T$，並計算題列 7 組 $(A_v, P)$（情況 a–g）所需取至 $0.5\,\text{V}$ 的 $V_{CC}$。

![Figure 7.6](../assets/images/ch7-fig-7-6.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-15" title="Problem 7.15｜戴維寧等效轉換求 CE 增益" type="homework" source="Sedra/Smith 8e p.476–477 (PDF 506–507), Problem 7.15" topic="放大器基本原理">

**題意整理：** Fig. P7.15 的 BJT 偏壓於 $I_C = 0.2\,\text{mA}$。利用戴維寧等效將輸出級轉化為 Fig. 7.6 形式後求電壓增益。

![Figure P7.15 含分壓負載 CE 放大器](../assets/images/ch7-fig-p7-15.png)

![Figure 7.6](../assets/images/ch7-fig-7-6.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-16" title="Problem 7.16｜PNP 放大器電壓轉移特性曲線" type="homework" source="Sedra/Smith 8e p.477 (PDF 507), Problem 7.16" topic="放大器基本原理">

**題意整理：** 繪製並標註 Fig. P7.16 中 PNP 放大器之電壓轉移特性曲線（VTC）。

![Figure P7.16 PNP 放大器電路](../assets/images/ch7-fig-p7-16.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-17" title="Problem 7.17｜含 Early 效應之 BJT 電壓增益推導" type="homework" source="Sedra/Smith 8e p.477 (PDF 507), Problem 7.17" topic="放大器基本原理">

**題意整理：** 考量 Early 效應推導修正後的 CE 電壓增益式 $A_v = -\frac{(V_{CC}-V_{CE})/V_T}{1 + (V_{CC}-V_{CE})/(V_A+V_{CE})}$，並比較 $V_{CC}=5\,\text{V}, V_{CE}=2\,\text{V}, V_A=50\,\text{V}$ 下忽略與計入 Early 效應的增益。

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-18" title="Problem 7.18｜指數模型與小訊號近似比較" type="homework" source="Sedra/Smith 8e p.477 (PDF 507), Problem 7.18" topic="放大器基本原理">

**題意整理：** Fig. 7.6 設 $V_{CC}=3\,\text{V}, R_C=2\,\text{k}\Omega, V_C=+1\,\text{V}$。求 $I_C$ 與小訊號增益，並針對 $\Delta v_{BE} = +5\,\text{mV}$ 與 $-5\,\text{mV}$ 分別用指數公式與小訊號增益計算 $\Delta v_O$。

![Figure 7.6](../assets/images/ch7-fig-7-6.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-19" title="Problem 7.19｜CE 放大器完整設計與波形分析" type="homework" source="Sedra/Smith 8e p.477 (PDF 507), Problem 7.19" topic="放大器基本原理">

**題意整理：** 針對 Fig. 7.6（$V_{CC}=+3\,\text{V}, I_S=10^{-15}\,\text{A}, \beta=100$），依序求最大理論增益、實現 $-60\,\text{V/V}$ 所需的 $V_{CE}$、$I_C=0.5\,\text{mA}$ 所需的 $R_C$ 與 $V_{BE}$、疊加 $5\,\text{mV}$ 峰值正弦訊號後的 $v_{ce}, i_c, I_B, i_b$、輸入電阻及關聯波形圖。

![Figure 7.6](../assets/images/ch7-fig-7-6.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-20" title="Problem 7.20｜由增益式導出轉導 $g_m$" type="homework" source="Sedra/Smith 8e p.477 (PDF 507), Problem 7.20" topic="放大器基本原理">

**題意整理：** 利用小訊號增益公式 Eq. (7.20) 推導 BJT 轉導 $g_m$ 的表示式，並計算 $I_C = 0.5\,\text{mA}$ 時的 $g_m$。

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-21" title="Problem 7.21｜BJT 圖解負載線分析" type="homework" source="Sedra/Smith 8e p.477–478 (PDF 507–508), Problem 7.21" topic="放大器基本原理">

**題意整理：** 參考 Fig. P7.21（$\beta=100, V_{CC}=5\,\text{V}, R_C=1\,\text{k}\Omega$），繪出 $i_B=10, 20, 30, 40\,\mu\text{A}$ 之 $i_C\text{–}v_{CE}$ 曲線與負載線。求 $i_B$ 在 $10$–$40\,\mu\text{A}$ 擺動時的輸出峰對峰值，以及偏壓於 $V_{CE}=V_{CC}/2$（$V_{BE}=0.7\,\text{V}, R_B=100\,\text{k}\Omega$）所需的 $I_C, I_B, V_{BB}$。

![Figure P7.21 CE 圖解分析電路](../assets/images/ch7-fig-p7-21.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-22" title="Problem 7.22｜含 Early 效應之圖解負載線求解" type="homework" source="Sedra/Smith 8e p.478 (PDF 508), Problem 7.22" topic="放大器基本原理">

**題意整理：** 針對 $\beta=100, V_A=100\,\text{V}$ 的 NPN 繪出 $i_B=20, 50, 80, 100\,\mu\text{A}$ 特性曲線與 $V_{CC}=10\,\text{V}, R_C=1\,\text{k}\Omega$ 負載線；聯立求解 $I_B=50\,\mu\text{A}$ 時的 $V_{CE}, I_C$ 及疊加 $30\,\mu\text{A}$ 正弦基極訊號的輸出成分。

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-23" title="Problem 7.23｜MOS 二次諧波失真公式推導" type="homework" source="Sedra/Smith 8e p.478 (PDF 508), Problem 7.23" topic="小訊號操作與模型">

**題意整理：** 將 $v_{gs} = V_{gs}\sin\omega t$ 代入 MOSFET 汲極電流式，證明二次諧波失真百分比為 $\frac{1}{4}(V_{gs}/V_{OV})\times 100\%$。當 $V_{gs} = 10\,\text{mV}$ 時，求使失真低於 $1\%$ 的最小 $V_{OV}$。

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-24" title="Problem 7.24｜MOS 小訊號近似與失真計算" type="homework" source="Sedra/Smith 8e p.478 (PDF 508), Problem 7.24" topic="小訊號操作與模型">

**題意整理：** Fig. 7.10 設 $V_{DD}=2\,\text{V}, R_D=15\,\text{k}\Omega, V_t=0.5\,\text{V}, k'_n=0.4\,\text{mA/V}^2, W/L=12.5, V_{GS}=0.7\,\text{V}, \lambda=0$。求 $I_D, V_{DS}, g_m, A_v$，以及輸入 $v_{gs}=0.015\sin\omega t$ 時的 $v_{ds}$、$v_{DS}$ 範圍與二次諧波失真百分比。

![Figure 7.10](../assets/images/ch7-fig-7-10.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-25" title="Problem 7.25｜MOS 含通道長度調變之增益計算" type="homework" source="Sedra/Smith 8e p.478 (PDF 508), Problem 7.25" topic="小訊號操作與模型">

**題意整理：** Fig. 7.10 設 $V_t=0.4\,\text{V}, k_n=10\,\text{mA/V}^2, V_{GS}=0.6\,\text{V}, V_{DD}=1.8\,\text{V}, R_D=6.8\,\text{k}\Omega$。求 $I_D, V_{DS}, g_m, A_v$，以及計入 $\lambda = 0.2\,\text{V}^{-1}$ 時的 $r_o$ 與修正後增益。

![Figure 7.10](../assets/images/ch7-fig-7-10.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-26" title="Problem 7.26｜指定增益與輸出擺幅之 NMOS 設計" type="homework" source="Sedra/Smith 8e p.478 (PDF 508), Problem 7.26" topic="小訊號操作與模型">

**題意整理：** 設計 Fig. 7.10（$V_{DD}=1.8\,\text{V}, R_D=10\,\text{k}\Omega$）使其提供 $0.2\,\text{V}$ 輸出峰值與 $-10\,\text{V/V}$ 增益且儘量靠近飽和區邊緣。求 $g_m, V_{OV}, I_D$；若 $k'_n=380\,\mu\text{A/V}^2, V_t=0.4\,\text{V}$，求 $W/L$ 與 $V_{GS}$。

![Figure 7.10](../assets/images/ch7-fig-7-10.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-27" title="Problem 7.27｜NMOS 轉導與輸出電阻計算" type="homework" source="Sedra/Smith 8e p.478 (PDF 508), Problem 7.27" topic="小訊號操作與模型">

**題意整理：** 某 NMOS 參數為 $\mu_n C_{ox}=400\,\mu\text{A/V}^2, W/L=20, V_t=0.5\,\text{V}, V_A=5\,\text{V}$。分別求 (a) $V_{GS}=0.75\,\text{V}$ 與 (b) $I_D=0.5\,\text{mA}$ 時的 $g_m$ 與 $r_o$。

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-28" title="Problem 7.28｜MOS 小訊號參數表補齊" type="homework" source="Sedra/Smith 8e p.478–479 (PDF 508–509), Problem 7.28" topic="小訊號操作與模型">

**題意整理：** 依據課本 p.479 表格（假設 $\mu_n=500\,\text{cm}^2/\text{V}\cdot\text{s}, \mu_p=250\,\text{cm}^2/\text{V}\cdot\text{s}, C_{ox}=0.4\,\text{fF}/\mu\text{m}^2$），盡可能補齊 12 組 MOS（a–l）的所有欄位與 $g_m$。

![Table P7.28](../assets/images/ch7-table-p7-28.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-29" title="Problem 7.29｜指定 $g_m$ 與 $I_D$ 之 NMOS 寬度設計" type="homework" source="Sedra/Smith 8e p.478 (PDF 508), Problem 7.29" topic="小訊號操作與模型">

**題意整理：** 某 NMOS 製程參數為 $\mu_n C_{ox}=400\,\mu\text{A/V}^2, V_t=0.5\,\text{V}, V'_A=6\,\text{V}/\mu\text{m}, L=0.5\,\mu\text{m}$。欲在 $I_D=0.25\,\text{mA}$ 下獲得 $g_m=2\,\text{mA/V}$，求 $W, r_o$ 與 $V_{GS}$。

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-30" title="Problem 7.30｜T 模型分析源極與汲極雙輸出" type="homework" source="Sedra/Smith 8e p.479 (PDF 509), Problem 7.30" topic="小訊號操作與模型">

**題意整理：** 將 Fig. P7.30 中的 NMOS 換成 T 等效模型（$\lambda=0$），推導電壓增益 $v_s/v_i$ 與 $v_d/v_i$。

![Figure P7.30 源汲雙輸出 NMOS 電路](../assets/images/ch7-fig-p7-30.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-31" title="Problem 7.31｜電流源偏壓 CS 放大器增益" type="homework" source="Sedra/Smith 8e p.479 (PDF 509), Problem 7.31" topic="小訊號操作與模型">

**題意整理：** Fig. P7.31 中 NMOS 的 $|V_t|=0.8\,\text{V}, V_A=20\,\text{V}$ 且 $V_D=1\,\text{V}$。求 $v_o/v_i$；若偏壓電流 $I$ 增至 $1\,\text{mA}$，求新的 $V_D$ 與增益。（對應影片例題 VE 7.1）

![Figure P7.31 電流源偏壓 CS 電路](../assets/images/ch7-fig-p7-31.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-32" title="Problem 7.32｜0.18-μm NMOS 與 PMOS 小訊號參數比較" type="homework" source="Sedra/Smith 8e p.479 (PDF 509), Problem 7.32" topic="小訊號操作與模型">

**題意整理：** 某 $0.18\,\mu\text{m}$ CMOS 製程參數為 $V_{tn}=-V_{tp}=0.5\,\text{V}, \mu_n C_{ox}=400\,\mu\text{A/V}^2, \mu_p C_{ox}=100\,\mu\text{A/V}^2, V_{An}=5L, |V_{Ap}|=6L$。比較兩顆 $W/L=5/0.5$、$I_D=100\,\mu\text{A}$ 的 NMOS 與 PMOS 之 $g_m, r_o$ 及 $|V_{OV}|$。

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-33" title="Problem 7.33｜離散 CS 放大器完整直流與小訊號分析" type="homework" source="Sedra/Smith 8e p.479–480 (PDF 509–510), Problem 7.33" topic="小訊號操作與模型">

**題意整理：** 參考 Fig. P7.33（$V_t=1\,\text{V}, k_n=4\,\text{mA/V}^2, V_A=100\,\text{V}$）。(a) 驗證 $V_{GS}=1.5\,\text{V}, I_D=0.5\,\text{mA}, V_D=+7.0\,\text{V}$。(b) 求 $g_m, r_o$。(c) 繪出小訊號等效電路。(d) 求 $R_{\text{in}}, v_{gs}/v_{\text{sig}}, v_o/v_{gs}, v_o/v_{\text{sig}}$。

![Figure P7.33 離散 CS 放大器電路](../assets/images/ch7-fig-p7-33.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-34" title="Problem 7.34｜BJT 指數式與小訊號近似誤差表" type="homework" source="Sedra/Smith 8e p.480 (PDF 510), Problem 7.34" topic="小訊號操作與模型">

**題意整理：** 針對主動區 BJT，當 $v_{be}$ 為 $\pm 1, \pm 2, \pm 5, \pm 8, \pm 10, \pm 12\,\text{mV}$ 時，分別以指數特性與小訊號近似計算 $i_c/I_C$，整理誤差表並說明小訊號近似有效範圍。

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-35" title="Problem 7.35｜BJT 小訊號增益與指數驗證" type="homework" source="Sedra/Smith 8e p.480 (PDF 510), Problem 7.35" topic="小訊號操作與模型">

**題意整理：** 射極接地 NPN 在 $V_{BE}=0.700\,\text{V}$ 時 $I_C=1\,\text{mA}$，集極經 $2\,\text{k}\Omega$ 接 $+5\,\text{V}$。求 $V_C$；當 $v_{BE}$ 升至 $705\,\text{mV}$ 時以指數式求 $i_C, v_C, v_{be}, v_c$ 與增益，並與 $-g_m R_C$ 比較。

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-36" title="Problem 7.36｜BJT 小訊號參數 $g_m, r_\pi, r_e$" type="homework" source="Sedra/Smith 8e p.480 (PDF 510), Problem 7.36" topic="小訊號操作與模型">

**題意整理：** 某 BJT 設 $\beta=100$，分別計算操作在 $I_C=0.4\,\text{mA}$ 與 $40\,\mu\text{A}$ 時的 $g_m, r_\pi, r_e$。

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-37" title="Problem 7.37｜PNP 小訊號參數與輸出振幅" type="homework" source="Sedra/Smith 8e p.480 (PDF 510), Problem 7.37" topic="小訊號操作與模型">

**題意整理：** 某 PNP 操作於 $I_C=0.5\,\text{mA}, \beta=100$。求 $g_m, r_e, r_\pi$；若集極接 $5\,\text{k}\Omega$ 且基射極施加 $5\,\text{mV}$ 峰值訊號，求輸出電壓。

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-38" title="Problem 7.38｜指定 $g_m$ 與輸入電阻之最小 $\beta$" type="homework" source="Sedra/Smith 8e p.480 (PDF 510), Problem 7.38" topic="小訊號操作與模型">

**題意整理：** 設計 BJT 放大器使其 $g_m=20\,\text{mA/V}$ 且基極輸入電阻至少 $4000\,\Omega$。求所需的集極偏壓電流與電晶體最小容許 $\beta$。

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-39" title="Problem 7.39｜$\beta$ 與電流漂移下輸入電阻範圍" type="homework" source="Sedra/Smith 8e p.480 (PDF 510), Problem 7.39" topic="小訊號操作與模型">

**題意整理：** 某電晶體標稱 $g_m=40\,\text{mA/V}$，$\beta$ 介於 $60$ 至 $150$ 且偏壓電流允許 $\pm 10\%$ 誤差。求基極看入的輸入電阻極值。

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-40" title="Problem 7.40｜BJT 放大器瞬時波形表示式" type="homework" source="Sedra/Smith 8e p.480 (PDF 510), Problem 7.40" topic="小訊號操作與模型">

**題意整理：** Fig. 7.21 中 $V_{CC}=3\,\text{V}, R_C=2\,\text{k}\Omega, V_C=1\,\text{V}, \beta=100$。疊加 $v_{be}=0.005\sin\omega t\,\text{V}$ 後，寫出 $i_C(t), v_C(t), i_B(t)$ 的總瞬時表示式與電壓增益。

![Figure 7.21](../assets/images/ch7-fig-7-21.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-41" title="Problem 7.41｜最大化集極訊號之偏壓條件證明" type="homework" source="Sedra/Smith 8e p.481 (PDF 511), Problem 7.41" topic="小訊號操作與模型">

**題意整理：** 對固定 $V_{CC}$ 與最大線性輸入 $\hat{V}_{be}$ 的 Fig. 7.21 電路，證明最大化輸出擺幅的條件為 $R_C I_C = (V_{CC}-0.3)/(1+\hat{V}_{be}/V_T)$；並計算 $V_{CC}=3\,\text{V}, \hat{V}_{be}=5\,\text{mV}$ 下的 $V_C$、輸出振幅與增益。

![Figure 7.21](../assets/images/ch7-fig-7-21.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-42" title="Problem 7.42｜七顆 BJT 小訊號參數表補齊" type="homework" source="Sedra/Smith 8e p.481 (PDF 511), Problem 7.42" topic="小訊號操作與模型">

**題意整理：** 依據課本 p.481 表格，補齊七顆電晶體（a–g）缺少的 $\alpha, \beta, I_C, I_E, I_B, g_m, r_e, r_\pi$ 欄位。

![Table P7.42](../assets/images/ch7-table-p7-42.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-43" title="Problem 7.43｜繪製四種 BJT 小訊號等效模型" type="homework" source="Sedra/Smith 8e p.481 (PDF 511), Problem 7.43" topic="小訊號操作與模型">

**題意整理：** 某 BJT 主動區操作於 $I_C=0.5\,\text{mA}, \beta=100, V_A=100\,\text{V}$。畫出 Figs. 7.26 與 7.28 四種小訊號等效模型並標註所有元件數值。

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-44" title="Problem 7.44｜由 T 模型驗證基極輸入電阻 $r_\pi$" type="homework" source="Sedra/Smith 8e p.481 (PDF 511), Problem 7.44" topic="小訊號操作與模型">

**題意整理：** 利用 Fig. 7.27(a) 的 T 模型，證明從基極看向射極之間的輸入電阻等於 $r_\pi$。

![Figure 7.27](../assets/images/ch7-fig-7-27.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-45" title="Problem 7.45｜兩組 T 模型集極電流等價證明" type="homework" source="Sedra/Smith 8e p.481 (PDF 511), Problem 7.45" topic="小訊號操作與模型">

**題意整理：** 證明 Fig. 7.27(b) T 模型所產生的集極電流與 Fig. 7.27(a) 模型相等。

![Figure 7.27](../assets/images/ch7-fig-7-27.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-46" title="Problem 7.46｜混合 $\pi$ 模型增量等效性" type="homework" source="Sedra/Smith 8e p.481 (PDF 511), Problem 7.46" topic="小訊號操作與模型">

**題意整理：** 證明 Fig. 7.25(b) 的混合 $\pi$ 模型為 Fig. 6.5(d) 大訊號模型的增量線性化版本。

![Figure 7.25](../assets/images/ch7-fig-7-25.png)

![Figure 6.5](../assets/images/ch6-fig-6-5.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-47" title="Problem 7.47｜T 模型增量等效性" type="homework" source="Sedra/Smith 8e p.481 (PDF 511), Problem 7.47" topic="小訊號操作與模型">

**題意整理：** 證明 Fig. 7.27(b) 的 T 模型為 Fig. 6.5(b) 大訊號模型的增量線性化版本。

![Figure 7.27](../assets/images/ch7-fig-7-27.png)

![Figure 6.5](../assets/images/ch6-fig-6-5.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-48" title="Problem 7.48｜共基極放大器直流與增益" type="homework" source="Sedra/Smith 8e p.481 (PDF 511), Problem 7.48" topic="小訊號操作與模型">

**題意整理：** Fig. P7.48 假設 $\beta$ 很大。求直流集極電壓 $V_C$ 與 $r_e$，並以 Fig. 7.27(b) T 模型求解電壓增益 $v_c/v_i$。

![Figure P7.48 共基極放大器電路](../assets/images/ch7-fig-p7-48.png)

![Figure 7.27](../assets/images/ch7-fig-7-27.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-49" title="Problem 7.49｜由輸出反推基極小訊號" type="homework" source="Sedra/Smith 8e p.481 (PDF 511), Problem 7.49" topic="小訊號操作與模型">

**題意整理：** Fig. 7.24 設 $R_C=5\,\text{k}\Omega, g_m=20\,\text{mA/V}, \beta=100$。若集極測得 $0.5\,\text{V}$ 峰對峰值，求 $v_{be}$ 與 $i_b$ 的峰對峰值。

![Figure 7.24](../assets/images/ch7-fig-7-24.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-50" title="Problem 7.50｜含訊號源內阻之 CE 增益推導" type="homework" source="Sedra/Smith 8e p.481–482 (PDF 511–512), Problem 7.50" topic="小訊號操作與模型">

**題意整理：** 對 Fig. P7.50 以混合 $\pi$ 模型求 $R_{\text{in}}, v_\pi/v_{\text{sig}}, v_o/v_\pi$，並證明整體增益 $v_o/v_{\text{sig}} = -\beta R_C / (r_\pi + R_{\text{sig}})$。

![Figure P7.50 含源內阻 CE 電路](../assets/images/ch7-fig-p7-50.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-51" title="Problem 7.51｜二極體接法 BJT 小訊號電阻" type="homework" source="Sedra/Smith 8e p.482 (PDF 512), Problem 7.51" topic="小訊號操作與模型">

**題意整理：** 利用 Fig. 7.27(b) T 模型證明 Fig. P7.51 的二極體接法 BJT 小訊號電阻等於 $r_e$。

![Figure P7.51 二極體接法 BJT](../assets/images/ch7-fig-p7-51.png)

![Figure 7.27](../assets/images/ch7-fig-7-27.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-52" title="Problem 7.52｜射極隨耦器公式推導" type="homework" source="Sedra/Smith 8e p.482 (PDF 512), Problem 7.52" topic="小訊號操作與模型">

**題意整理：** 將 Fig. P7.52 的 BJT 換為 T 模型，證明 $R_{\text{in}} = (\beta+1)(r_e+R_e)$ 與 $v_o/v_i = R_e/(R_e+r_e)$。

![Figure P7.52 射極隨耦器電路](../assets/images/ch7-fig-p7-52.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-53" title="Problem 7.53｜電流源偏壓 CB 放大器分析" type="homework" source="Sedra/Smith 8e p.482 (PDF 512), Problem 7.53" topic="小訊號操作與模型">

**題意整理：** 針對 Fig. P7.53（$\alpha = 0.99$）畫出含數值之完整 T 模型小訊號等效電路，並求輸入電阻 $R_{\text{in}}$ 與整體電壓增益 $v_o/v_{\text{sig}}$。

![Figure P7.53 電流源偏壓 CB 電路](../assets/images/ch7-fig-p7-53.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-54" title="Problem 7.54｜PNP 共射極放大器分析" type="homework" source="Sedra/Smith 8e p.482–483 (PDF 512–513), Problem 7.54" topic="小訊號操作與模型">

**題意整理：** Fig. P7.54 的 BJT 設 $\beta = 200$。求直流集極電壓，以混合 $\pi$ 模型（忽略 $r_o$）求 $R_{ib}, R_{\text{in}}, v_o/v_{\text{sig}}$，以及產生 $\pm 0.3\,\text{V}$ 輸出所需的 $v_{\text{sig}}$ 與 $v_b$。

![Figure P7.54 PNP CE 放大器](../assets/images/ch7-fig-p7-54.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-55" title="Problem 7.55｜BJT 內稟增益極限" type="homework" source="Sedra/Smith 8e p.483 (PDF 513), Problem 7.55" topic="小訊號操作與模型">

**題意整理：** 使用 Fig. 7.26(a) 增強型混合 $\pi$ 模型求空載下 BJT 可達的最大電壓增益式，並計算 $V_A=20\,\text{V}$ 與 $120\,\text{V}$ 時的數值。

![Figure 7.26](../assets/images/ch7-fig-7-26.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-56" title="Problem 7.56｜75-Ω 阻抗匹配 CB 放大器" type="homework" source="Sedra/Smith 8e p.483 (PDF 513), Problem 7.56" topic="小訊號操作與模型">

**題意整理：** 將 Fig. 7.31(a) 電阻同乘倍率 $n$ 使輸入電阻匹配至 $75\,\Omega$，求對應的電壓增益變化。

![Figure 7.31](../assets/images/ch7-fig-7-31.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-57" title="Problem 7.57｜100-Ω 匹配 CB 放大器設計" type="homework" source="Sedra/Smith 8e p.483 (PDF 513), Problem 7.57" topic="小訊號操作與模型">

**題意整理：** 採用 $\pm 5\,\text{V}$ 電源與 Fig. 7.31(a) 架構匹配 $100\,\Omega$ 訊號源，並在 $v_{be}\le 5\,\text{mV}$ 下最大化增益與輸出擺幅。求 $R_E, R_C$ 與實際整體增益。

![Figure 7.31](../assets/images/ch7-fig-7-31.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-58" title="Problem 7.58｜相分裂器雙輸出增益推導" type="homework" source="Sedra/Smith 8e p.483 (PDF 513), Problem 7.58" topic="小訊號操作與模型">

**題意整理：** Fig. P7.58 假設 $\beta$ 很大。求直流集極電流 $I_C$，以 T 模型證明 $v_{o1}/v_i = R_E/(R_E+r_e)$ 與 $v_{o2}/v_i = -\alpha R_C/(R_E+r_e)$ 並計算數值；若 $v_{o1}$ 接地求 $v_{o2}/v_i$。

![Figure P7.58 相分裂器放大器電路](../assets/images/ch7-fig-p7-58.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-59" title="Problem 7.59｜雙埠放大器整體電壓與電流增益" type="homework" source="Sedra/Smith 8e p.483 (PDF 513), Problem 7.59" topic="放大器基本組態">

**題意整理：** 某放大器 $R_{\text{in}}=200\,\text{k}\Omega, A_{vo}=100\,\text{V/V}, R_o=200\,\Omega$，接於 $20\,\text{k}\Omega$ 訊號源與 $2\,\text{k}\Omega$ 負載間。求整體電壓增益 $G_v$ 與電流增益。

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-60" title="Problem 7.60｜指定損耗規格之雙埠放大器參數" type="homework" source="Sedra/Smith 8e p.483 (PDF 513), Problem 7.60" topic="放大器基本組態">

**題意整理：** 某放大器接 $10\,\text{k}\Omega$ 源與 $1\,\text{k}\Omega$ 負載，需滿足輸入損耗不逾 $5\%$、負載減半至 $0.5\,\text{k}\Omega$ 時輸出變動不逾 $5\%$ 且標稱 $G_v=100\,\text{V/V}$。求 $R_{\text{in}}, A_{vo}, R_o$ 規格。

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-61" title="Problem 7.61｜由短路轉導求整體電壓增益" type="homework" source="Sedra/Smith 8e p.483–484 (PDF 513–514), Problem 7.61" topic="放大器基本組態">

**題意整理：** 某放大器 $R_{\text{in}}=100\,\text{k}\Omega, G_{m}=10\,\text{mA/V}, R_o=100\,\text{k}\Omega$。求開路增益 $A_{vo}$，以及接 $R_{\text{sig}}=R_L=100\,\text{k}\Omega$ 時的整體增益 $G_v$。

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-62" title="Problem 7.62｜替代雙埠等效電路證明" type="homework" source="Sedra/Smith 8e p.484 (PDF 514), Problem 7.62" topic="放大器基本組態">

**題意整理：** 參考 Fig. P7.62 替代等效電路，證明 $G_{vo} = \frac{R_i}{R_i+R_{\text{sig}}}A_{vo}$ 以及 $G_v = G_{vo}\frac{R_L}{R_L+R_{\text{out}}}$。

![Figure P7.62 放大器替代雙埠模型](../assets/images/ch7-fig-p7-62.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-63" title="Problem 7.63｜含內部回授之非單向放大器分析" type="homework" source="Sedra/Smith 8e p.484–485 (PDF 514–515), Problem 7.63" topic="放大器基本組態">

**題意整理：** 針對 Fig. P7.63 推導含回授電阻 $R_f$ 的 $R_{\text{in}}, A_{vo}, R_o$ 表示式；再代入 $R_1=100\,\text{k}\Omega, R_f=1\,\text{M}\Omega, g_m=100\,\text{mA/V}, R_2=100\,\Omega, R_L=1\,\text{k}\Omega, R_{\text{sig}}=100\,\text{k}\Omega$ 比較有無 $R_f$ 的差異。

![Figure P7.63 非單向放大器等效模型](../assets/images/ch7-fig-p7-63.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-64" title="Problem 7.64｜CS 放大器整體電壓增益" type="homework" source="Sedra/Smith 8e p.485 (PDF 515), Problem 7.64" topic="放大器基本組態">

**題意整理：** 某 CS 放大器由 $1\,\text{M}\Omega$ 訊號源驅動並接 $20\,\text{k}\Omega$ 負載。若 $g_m=2\,\text{mA/V}, R_D=20\,\text{k}\Omega$，求整體增益 $G_v$。

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-65" title="Problem 7.65｜CS 放大器參數與輸入振幅" type="homework" source="Sedra/Smith 8e p.485 (PDF 515), Problem 7.65" topic="放大器基本組態">

**題意整理：** 某 CS 放大器 $\mu_n C_{ox}=400\,\mu\text{A/V}^2, W/L=10, I_D=0.5\,\text{mA}, R_D=10\,\text{k}\Omega$。求 $R_{\text{in}}, A_{vo}, R_o$，以及接 $10\,\text{k}\Omega$ 負載時的 $G_v$ 與輸出 $0.5\,\text{V}$ 峰值所需的 $\hat{v}_{\text{sig}}$。

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-66" title="Problem 7.66｜指定增益之 CS 放大器偏壓設計" type="homework" source="Sedra/Smith 8e p.485 (PDF 515), Problem 7.66" topic="放大器基本組態">

**題意整理：** 某 CS 放大器操作於 $V_{OV}=0.2\,\text{V}$，負載 $R_L=10\,\text{k}\Omega$ 且取 $R_D=2R_L$。欲得 $G_v=-10\,\text{V/V}$，求 $g_m, I_D$；若將 $R_D$ 減為 $R_L$ 則 $G_v$ 變為何？

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-67" title="Problem 7.67｜兩級串接 CS 放大器增益" type="homework" source="Sedra/Smith 8e p.485 (PDF 515), Problem 7.67" topic="放大器基本組態">

**題意整理：** 兩級相同 CS 放大器（$I_D=0.2\,\text{mA}, V_{OV}=0.2\,\text{V}, R_D=10\,\text{k}\Omega$）串接，$R_{\text{sig}}=100\,\text{k}\Omega, R_L=10\,\text{k}\Omega$。繪出等效電路並求整體增益 $G_v$。

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-68" title="Problem 7.68｜CE 放大器輸入輸出與線性振幅" type="homework" source="Sedra/Smith 8e p.485–486 (PDF 515–516), Problem 7.68" topic="放大器基本組態">

**題意整理：** 某 CE 放大器 $\beta=160, I_C=0.4\,\text{mA}, R_C=10\,\text{k}\Omega$。求 $R_{\text{in}}, R_o, A_{vo}$；接 $R_{\text{sig}}=10\,\text{k}\Omega, R_L=15\,\text{k}\Omega$（p.485 前段 $10\,\text{k}\Omega$）時求 $A_v, G_v$，以及 $\hat{v}_{be}\le 5\,\text{mV}$ 下的最大 $\hat{v}_{\text{sig}}$ 與負載輸出電壓。

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-69" title="Problem 7.69｜$\beta$ 變異對 CE 增益穩定度影響" type="homework" source="Sedra/Smith 8e p.485 (PDF 515), Problem 7.69" topic="放大器基本組態">

**題意整理：** 設 $R'_L=R_L\|R_C=10\,\text{k}\Omega, R_{\text{sig}}=10\,\text{k}\Omega, I_C=1\,\text{mA}$, 標稱 $\beta=100$。(a) 求標稱 $|G_v|$。(b) 求 $\beta\in[50,150]$ 的 $|G_v|$ 範圍。(c) 求維持 $|G_v|$ 在 $\pm 20\%$ 內允許的 $\beta$ 範圍。(d) 若無法限制 $\beta$，求可達成 $\pm 20\%$ 穩定度的 $I_C$ 與新標稱 $|G_v|$。

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-70" title="Problem 7.70｜兩級串接 CE 放大器增益" type="homework" source="Sedra/Smith 8e p.485 (PDF 515), Problem 7.70" topic="放大器基本組態">

**題意整理：** 兩級相同 CE 放大器（$I_C=0.2\,\text{mA}, \beta=120, R_C=10\,\text{k}\Omega$）串接，$R_{\text{sig}}=10\,\text{k}\Omega, R_L=10\,\text{k}\Omega$。繪出等效電路並求整體電壓增益 $v_{o2}/v_{\text{sig}}$。

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-71" title="Problem 7.71｜源極退化電阻估算" type="homework" source="Sedra/Smith 8e p.485 (PDF 515), Problem 7.71" topic="放大器基本組態">

**題意整理：** 某 CS 放大器原本 $g_m=5\,\text{mA/V}$，源極串入電阻 $R_s$ 後有效轉導降至 $2.5\,\text{mA/V}$。估算 $R_s$。

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-72" title="Problem 7.72｜以 $R_s$ 降低 CS 增益設計" type="homework" source="Sedra/Smith 8e p.485 (PDF 515), Problem 7.72" topic="放大器基本組態">

**題意整理：** 某 NMOS CS 放大器 $g_m=4\,\text{mA/V}$、增益為 $-20\,\text{V/V}$。欲將整體增益降至 $-10\,\text{V/V}$，求源極需串入的電阻 $R_s$。

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-73" title="Problem 7.73｜由源極退化前後增益反推參數" type="homework" source="Sedra/Smith 8e p.485 (PDF 515), Problem 7.73" topic="放大器基本組態">

**題意整理：** 某 CS 放大器串入 $R_s=200\,\Omega$ 時增益為 $-10\,\text{V/V}$，將 $R_s$ 短路後增益加倍。求 $g_m, R_D$，以及欲得 $-16\,\text{V/V}$ 增益所需的 $R_s$。

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-74" title="Problem 7.74｜含射極電阻 CE 放大器分析" type="homework" source="Sedra/Smith 8e p.485–486 (PDF 515–516), Problem 7.74" topic="放大器基本組態">

**題意整理：** 某 CE 放大器 $\beta=100, I_C=0.5\,\text{mA}, R_C=15\,\text{k}\Omega, R_e=200\,\Omega$。求 $R_{\text{in}}, A_{vo}, R_o$；接 $R_{\text{sig}}=10\,\text{k}\Omega, R_L=15\,\text{k}\Omega$ 時求 $A_v, G_v$ 及 $\hat{v}_{be}\le 5\,\text{mV}$ 下的 $\hat{v}_{\text{sig}}$ 與負載輸出。

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-75" title="Problem 7.75｜指定輸入電阻與線性度之含 $R_e$ CE 設計" type="homework" source="Sedra/Smith 8e p.486 (PDF 516), Problem 7.75" topic="放大器基本組態">

**題意整理：** 設計含 $R_e$ 之 CE 放大器（$\beta=74$），使其 $R_{\text{in}}=50\,\text{k}\Omega$，並在 $R_{\text{sig}}=50\,\text{k}\Omega, \hat{v}_{\text{sig}}=0.1\,\text{V}$ 下維持 $\hat{v}_\pi=5\,\text{mV}$。求 $R_e, I_C$ 及總集極電阻 $10\,\text{k}\Omega$ 時的 $G_v$ 與輸出峰值。

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-76" title="Problem 7.76｜以 $R_e$ 改善 CE 增益對 $\beta$ 穩定度" type="homework" source="Sedra/Smith 8e p.486 (PDF 516), Problem 7.76" topic="放大器基本組態">

**題意整理：** 某 CE 放大器 $R_{\text{sig}}=10\,\text{k}\Omega, R_C\|R_L=10\,\text{k}\Omega, I_C=1\,\text{mA}, \beta\in[50,150]$（標稱 $100$）。先求無 $R_e$ 時 $|G_v|$ 的標稱值與範圍，再選取 $R_e$ 使 $|G_v|$ 誤差控制在 $\pm 20\%$ 內並求新 $|G_v|$ 範圍。

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-77" title="Problem 7.77｜CG 放大器輸入電阻與增益" type="homework" source="Sedra/Smith 8e p.486 (PDF 516), Problem 7.77" topic="放大器基本組態">

**題意整理：** 某 CG 放大器 $g_m=5\,\text{mA/V}, R_D=R_L=5\,\text{k}\Omega, R_{\text{sig}}=250\,\Omega$。求 $R_{\text{in}}$ 與整體增益 $G_v$，以及欲使 $R_{\text{in}}$ 匹配 $R_{\text{sig}}$ 時偏壓電流 $I_D$ 需調整的倍率。

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-78" title="Problem 7.78｜由串聯電阻推算 CG 之 $g_m$" type="homework" source="Sedra/Smith 8e p.486 (PDF 516), Problem 7.78" topic="放大器基本組態">

**題意整理：** 某 CG 放大器在 $R_{\text{sig}}=100\,\Omega$ 時 $G_v=12\,\text{V/V}$；在訊號源串入 $100\,\Omega$ 後 $G_v$ 降至 $10\,\text{V/V}$。求 $g_m$，以及 $I_D=0.25\,\text{mA}$ 時對應的過驅動電壓。

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-79" title="Problem 7.79｜50-Ω 阻抗匹配 CB 放大器" type="homework" source="Sedra/Smith 8e p.486 (PDF 516), Problem 7.79" topic="放大器基本組態">

**題意整理：** 某 CB 放大器 $R_L=R_C=5\,\text{k}\Omega, R_{\text{sig}}=50\,\Omega$（$\alpha\simeq 1$）。求使 $R_{\text{in}}=R_{\text{sig}}$ 所需的 $I_C$ 及整體電壓增益。

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-80" title="Problem 7.80｜電流驅動 CB 放大器輸出" type="homework" source="Sedra/Smith 8e p.486 (PDF 516), Problem 7.80" topic="放大器基本組態">

**題意整理：** 針對 Fig. P7.80（設 $R_{\text{sig}}\gg r_e, \alpha\simeq 1$），求輸出電壓 $v_o$ 的表示式。

![Figure P7.80 電流驅動 CB 電路](../assets/images/ch7-fig-p7-80.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-81" title="Problem 7.81｜CB 放大器整體增益與線性振幅" type="homework" source="Sedra/Smith 8e p.486 (PDF 516), Problem 7.81" topic="放大器基本組態">

**題意整理：** 某 CB 放大器偏壓於 $I_E=0.2\,\text{mA}$，$R_C=R_L=10\,\text{k}\Omega, R_{\text{sig}}=0.5\,\text{k}\Omega$（$\alpha\simeq 1$）。求整體增益 $G_v$，以及基射極小訊號振幅限於 $10\,\text{mV}$ 時的 $v_{\text{sig}}$ 與 $v_o$。

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-82" title="Problem 7.82｜源極隨耦器輸出電阻與偏壓設計" type="homework" source="Sedra/Smith 8e p.486 (PDF 516), Problem 7.82" topic="放大器基本組態">

**題意整理：** 某源極隨耦器驅動標稱 $2\,\text{k}\Omega$（變動範圍 $1.5$–$5\,\text{k}\Omega$）之負載，要求輸出電壓穩定在標稱值 $\pm 10\%$ 以內。求最大允許輸出電阻，以及 $k_n=10\,\text{mA/V}^2$ 時所需的 $I_D$ 與 $V_{OV}$。

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-83" title="Problem 7.83｜源極隨耦器線性擺幅偏壓設計" type="homework" source="Sedra/Smith 8e p.486 (PDF 516), Problem 7.83" topic="放大器基本組態">

**題意整理：** 某源極隨耦器需向 $2\,\text{k}\Omega$ 負載提供 $0.5\,\text{V}$ 峰值正弦訊號，且 $\hat{v}_{gs}\le 50\,\text{mV}$。若 $k_n=5\,\text{mA/V}^2$，求最低允許 $I_D$、正負峰值處電流以及所需 $\hat{v}_{\text{sig}}$。

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-84" title="Problem 7.84｜射極隨耦器最小偏壓電流設計" type="homework" source="Sedra/Smith 8e p.487 (PDF 517), Problem 7.84" topic="放大器基本組態">

**題意整理：** 某射極隨耦器（$\beta=100$）需向 $2\,\text{k}\Omega$ 負載提供 $0.5\,\text{V}$ 峰值訊號且 $\hat{v}_{be}\le 5\,\text{mV}$。求最低 $I_E$、正負峰值處電流，以及 $R_{\text{sig}}=200\,\text{k}\Omega$ 時的 $G_v$ 與所需 $\hat{v}_{\text{sig}}$。

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-85" title="Problem 7.85｜射極隨耦器雙埠與級間分析" type="homework" source="Sedra/Smith 8e p.487 (PDF 517), Problem 7.85" topic="放大器基本組態">

**題意整理：** 某射極隨耦器 $I_C=5\,\text{mA}, \beta=200, R_{\text{sig}}=10\,\text{k}\Omega, R_L=200\,\Omega$。求 $R_{\text{in}}, v_b/v_{\text{sig}}, v_o/v_{\text{sig}}$、$\hat{v}_{be}\le 10\,\text{mV}$ 時的振幅，以及利用 $G_{vo}, R_{\text{out}}$ 驗證並計算 $R_L=150\,\Omega$ 的 $G_v$。

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-86" title="Problem 7.86｜由輸出電阻變化推算射極隨耦增益" type="homework" source="Sedra/Smith 8e p.487 (PDF 517), Problem 7.86" topic="放大器基本組態">

**題意整理：** 某射極隨耦器在 $R_{\text{sig}}=10\,\text{k}\Omega$ 時輸出電阻為 $125\,\Omega$，將 $R_{\text{sig}}$ 加倍後輸出電阻升至 $225\,\Omega$。求接 $R_{\text{sig}}=10\,\text{k}\Omega$ 與 $R_L=1\,\text{k}\Omega$ 時的整體電壓增益。

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-87" title="Problem 7.87｜Darlington 隨耦器增益與輸出電阻" type="homework" source="Sedra/Smith 8e p.487 (PDF 517), Problem 7.87" topic="放大器基本組態">

**題意整理：** Fig. 7.48(b) 的 Darlington 隨耦器設 $I_{C2}=10\,\text{mA}, \beta_1=\beta_2=100, R_{\text{sig}}=1\,\text{M}\Omega, R_L=1\,\text{k}\Omega$。求 $G_{vo}, R_{\text{out}}, G_v$。

![Figure 7.48](../assets/images/ch7-fig-7-48.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-88" title="Problem 7.88｜通用三組態 BJT 放大器公式推導" type="homework" source="Sedra/Smith 8e p.487 (PDF 517), Problem 7.88" topic="放大器基本組態">

**題意整理：** 針對 Fig. P7.88（忽略 Early 效應）：(a) 求 $v_e/v_{\text{sig}}$ 與 $v_c/v_{\text{sig}}$。(b) 若 X 端接地、$v_{\text{sig}}$ 改接至 Y 端，求新的 $v_c/v_{\text{sig}}$ 表示式。

![Figure P7.88 通用 BJT 放大器組態](../assets/images/ch7-fig-p7-88.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-89" title="Problem 7.89｜Early 效應修正 CE 放大器增益" type="homework" source="Sedra/Smith 8e p.487 (PDF 517), Problem 7.89" topic="放大器基本組態">

**題意整理：** 某 CE 放大器（$R_C=10\,\text{k}\Omega, I_C=1\,\text{mA}, V_A=125\,\text{V}$）忽略 Early 效應時算得 $G_v=-100\,\text{V/V}$。計入 $r_o$ 後重新估算增益。

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-90" title="Problem 7.90｜含 $r_o$ 之源極隨耦器增益推導" type="homework" source="Sedra/Smith 8e p.487 (PDF 517), Problem 7.90" topic="放大器基本組態">

**題意整理：** 證明計入 $r_o$ 後源極隨耦器增益為 $G_v = \frac{R_L\|r_o}{(R_L\|r_o) + 1/g_m}$。若空載時 $G_v=0.98$、接 $R_L=500\,\Omega$ 後增益減半，反推 $g_m$ 與 $r_o$。

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-91" title="Problem 7.91｜偏壓電流與 $r_o$ 對 CE 增益影響" type="homework" source="Sedra/Smith 8e p.487 (PDF 517), Problem 7.91" topic="放大器基本組態">

**題意整理：** 設 $R_{\text{sig}}=10\,\text{k}\Omega, R_C\|R_L=10\,\text{k}\Omega, \beta=100, V_A=25\,\text{V}$。計入 $r_o$ 後計算 $I_C=0.1, 0.2, 0.5, 1.0, 1.25\,\text{mA}$ 時的 $|G_v|$，並求達成 $|G_v|=50\,\text{V/V}$ 的 $I_C$。

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-92" title="Problem 7.92｜單電源四電阻 MOS 偏壓設計" type="homework" source="Sedra/Smith 8e p.487 (PDF 517), Problem 7.92" topic="放大器偏壓設計">

**題意整理：** 採 Fig. 7.50(c) 架構與 $9\,\text{V}$ 電源（$V_t=0.7\,\text{V}, \lambda=0, k_n=5\,\text{mA/V}^2$），設計 $I_D=0.2\,\text{mA}$ 且 $R_S, R_D$ 各跨約三分之一電源電壓（較大閘極電阻取 $22\,\text{M}\Omega$）。求四個電阻值與飽和邊際。（對應影片例題 VE 7.2）

![Figure 7.50](../assets/images/ch7-fig-7-50.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-93" title="Problem 7.93｜雙電源 MOS 偏壓設計" type="homework" source="Sedra/Smith 8e p.488 (PDF 518), Problem 7.93" topic="放大器偏壓設計">

**題意整理：** 採 Fig. 7.50(e) 與 $\pm 5\,\text{V}$ 電源（$V_t=0.7\,\text{V}, \lambda=0, k_n=5\,\text{mA/V}^2, R_G=10\,\text{M}\Omega$），設計 $I_D=0.2\,\text{mA}$ 且 $V_D$ 位於截止與三極區邊界中點。求 $R_S, R_D$。

![Figure 7.50](../assets/images/ch7-fig-7-50.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-94" title="Problem 7.94｜製程誤差與短路故障對偏壓電流影響" type="homework" source="Sedra/Smith 8e p.488 (PDF 518), Problem 7.94" topic="放大器偏壓設計">

**題意整理：** Fig. 7.50(c) 若因故障使 $R_S=0$（$V_{DD}=15\,\text{V}, R_{G1}=10\,\text{M}\Omega, R_{G2}=5.1\,\text{M}\Omega, k_n\in[0.2,0.3]\,\text{mA/V}^2, V_t\in[1.0,1.5]\,\text{V}$），求 $V_G$ 與極端 $I_D$ 範圍；並設計 $R_S$ 限制最大 $I_D\le 1.5\,\text{mA}$。

![Figure 7.50](../assets/images/ch7-fig-7-50.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-95" title="Problem 7.95｜$k_n$ 變異對固定閘壓含 $R_S$ 偏壓影響" type="homework" source="Sedra/Smith 8e p.488 (PDF 518), Problem 7.95" topic="放大器偏壓設計">

**題意整理：** Fig. 7.50(c) 設 $V_G=4\,\text{V}, R_S=15\,\text{k}\Omega, V_t=0.7\,\text{V}, k_n=2\,\text{mA/V}^2$。求偏壓電流 $I_D$，以及 $k_n$ 升高 $50\%$ 時的電流增加百分比。

![Figure 7.50](../assets/images/ch7-fig-7-50.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-96" title="Problem 7.96｜門檻電壓下降對偏壓影響" type="homework" source="Sedra/Smith 8e p.488 (PDF 518), Problem 7.96" topic="放大器偏壓設計">

**題意整理：** Fig. 7.50(c) 設 $V_G=5\,\text{V}, R_S=2\,\text{k}\Omega, k_n=2\,\text{mA/V}^2$，測得 $V_S=2\,\text{V}$。求 $V_t$；若換成 $V_t$ 低 $0.5\,\text{V}$ 的元件，求新的 $V_S$ 與 $I_D$。

![Figure 7.50](../assets/images/ch7-fig-7-50.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-97" title="Problem 7.97｜雙電源 MOS 最大增益偏壓設計" type="homework" source="Sedra/Smith 8e p.488 (PDF 518), Problem 7.97" topic="放大器偏壓設計">

**題意整理：** 設計 Fig. 7.50(e)（$V_t=0.6\,\text{V}, k_n=5\,\text{mA/V}^2, V_{DD}=V_{SS}=3\,\text{V}, I_D=0.4\,\text{mA}$），在允許 $1.2\,\text{V}$ 峰對峰擺幅下最大化增益與 $R_D$。

![Figure 7.50](../assets/images/ch7-fig-7-50.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-98" title="Problem 7.98｜PMOS 四電阻分壓偏壓設計" type="homework" source="Sedra/Smith 8e p.488 (PDF 518), Problem 7.98" topic="放大器偏壓設計">

**題意整理：** 設計 Fig. P7.98 的 PMOS 偏壓（$I_D=1\,\text{mA}, V_D=3\,\text{V}$、距三極區邊界 $1\,\text{V}$、分壓電流 $10\,\mu\text{A}$）。分別對 (a) $|V_t|=1\,\text{V}, k'_p W/L=0.5\,\text{mA/V}^2$ 與 (b) $|V_t|=2\,\text{V}, k'_p W/L=1.25\,\text{mA/V}^2$ 求所有電阻與節點電壓。

![Figure P7.98 PMOS 四電阻偏壓電路](../assets/images/ch7-fig-p7-98.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-99" title="Problem 7.99｜電流對 $K$ 的靈敏度函數推導" type="homework" source="Sedra/Smith 8e p.488 (PDF 518), Problem 7.99" topic="放大器偏壓設計">

**題意整理：** (a) 證明固定 $V_t$ 下 $S_K^{I_D} = 1/(1+2\sqrt{KI_D}R_S)$。(b) 對 $K=100\,\mu\text{A/V}^2\pm 10\%, V_t=1\,\text{V}$，設計 $R_S$ 使 $I_D=100\,\mu\text{A}\pm 1\%$ 並求 $V_{GS}, V_{SS}$。(c) 改用 $V_{SS}=5\,\text{V}$ 求 $R_S$ 與電流變異。

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-100" title="Problem 7.100｜電流對 $V_t$ 的靈敏度函數推導" type="homework" source="Sedra/Smith 8e p.489 (PDF 519), Problem 7.100" topic="放大器偏壓設計">

**題意整理：** (a) 證明固定 $V_{GS}$ 時 $S_{V_t}^{I_D} = -2V_t/V_{OV}$ 並求 $V_t=0.5\,\text{V}\pm 5\%, V_{OV}=0.25\,\text{V}$ 的電流變異。(b) 證明含 $R_S$ 時 $S_{V_t}^{I_D} = -2V_t/(V_{OV}+2I_D R_S)$，並求限制變異在 $\pm 5\%$ 內所需的 $I_D R_S, V_G, R_S$。

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-101" title="Problem 7.101｜MOS 汲極回授偏壓工作點比較" type="homework" source="Sedra/Smith 8e p.489 (PDF 519), Problem 7.101" topic="放大器偏壓設計">

**題意整理：** Fig. 7.52 設 $R_G=10\,\text{M}\Omega, R_D=5\,\text{k}\Omega, V_{DD}=5\,\text{V}$。分別求 (a) $V_t=0.7\,\text{V}, k_n=5\,\text{mA/V}^2$ 與 (b) $V_t=1.5\,\text{V}, k_n=10\,\text{mA/V}^2$ 時的 $V_D$ 與 $V_G$。

![Figure 7.52](../assets/images/ch7-fig-7-52.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-102" title="Problem 7.102｜回授偏壓汲極電阻設計" type="homework" source="Sedra/Smith 8e p.489 (PDF 519), Problem 7.102" topic="放大器偏壓設計">

**題意整理：** 參考 Fig. 7.52（$V_{DD}=3\,\text{V}, V_t=0.75\,\text{V}, k_n=3.2\,\text{mA/V}^2$），求建立 $I_D=0.2\,\text{mA}$ 所需的 $R_D$。

![Figure 7.52](../assets/images/ch7-fig-7-52.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-103" title="Problem 7.103｜分壓式汲極回授偏壓設計" type="homework" source="Sedra/Smith 8e p.489 (PDF 519), Problem 7.103" topic="放大器偏壓設計">

**題意整理：** 設計 Fig. P7.103（$V_{DD}=3\,\text{V}, V_t=0.8\,\text{V}, k_n=4\,\text{mA/V}^2, \lambda=0$），偏壓在 $I_D=0.5\,\text{mA}$ 且允許 $1\,\text{V}$ 負向擺幅；最大回授電阻採 $13\,\text{M}\Omega$，求 $R_D, R_{G1}, R_{G2}$。

![Figure P7.103 分壓回授 NMOS 電路](../assets/images/ch7-fig-p7-103.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-104" title="Problem 7.104｜固定 $V_{BE}$ BJT 偏壓之敏感度" type="homework" source="Sedra/Smith 8e p.489 (PDF 519), Problem 7.104" topic="放大器偏壓設計">

**題意整理：** Fig. 7.53(a)（$V_{CC}=3\,\text{V}, R_C=2\,\text{k}\Omega, I_C=1\,\text{mA}$ 時 $V_{BE}=0.710\,\text{V}$）。求 $R_{B1}/R_{B2}$，並分析兩電阻各含 $\pm 1\%$ 誤差時的 $V_{BE}, I_C, V_{CE}$ 範圍。

![Figure 7.53](../assets/images/ch7-fig-7-53.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-105" title="Problem 7.105｜固定 $I_B$ BJT 偏壓之 $\beta$ 誤差" type="homework" source="Sedra/Smith 8e p.489 (PDF 519), Problem 7.105" topic="放大器偏壓設計">

**題意整理：** Fig. 7.53(b)（$V_{CC}=3\,\text{V}, R_C=2\,\text{k}\Omega$, 標稱 $\beta=100$、範圍 $50$–$150$）。求使標稱 $I_C=1\,\text{mA}$ 的 $R_B$，以及對應的 $I_C$ 與 $V_{CE}$ 範圍。

![Figure 7.53](../assets/images/ch7-fig-7-53.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-106" title="Problem 7.106｜單電源四電阻 BJT 偏壓設計" type="homework" source="Sedra/Smith 8e p.489 (PDF 519), Problem 7.106" topic="放大器偏壓設計">

**題意整理：** 採 Fig. 7.54(a) 與 $9\,\text{V}$ 電源平均分配 $R_C, V_{CE}, R_E$（$I_C=0.5\,\text{mA}$, 最小 $\beta=80$, 分壓電流約 $I_E/10$）。選用 $5\%$ 標準電阻，再以 $\beta=80$ 驗算最終 $V_B, V_E, V_C, I_C$。

![Figure 7.54](../assets/images/ch7-fig-7-54.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-107" title="Problem 7.107｜BJT 單電源偏壓替代設計" type="homework" source="Sedra/Smith 8e p.490 (PDF 520), Problem 7.107" topic="放大器偏壓設計">

**題意整理：** 改以最小 $\beta=80$ 直接起算重做 Problem 7.106（$V_{CC}=9\,\text{V}, I_C=0.5\,\text{mA}$, 分壓電流約 $I_C/10$），選用 $5\%$ 標準電阻並求最終 $I_E, I_C, V_B, V_C$。

![Figure 7.54（Problem 7.106）](../assets/images/ch7-fig-7-54.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-108" title="Problem 7.108｜限制 $I_E$ 漂移的 $R_B/R_E$ 比值設計" type="homework" source="Sedra/Smith 8e p.490 (PDF 520), Problem 7.108" topic="放大器偏壓設計">

**題意整理：** 針對 Fig. 7.54(a)（標稱 $\beta=100$、範圍 $50$–$150$），求使 $I_E$ 穩定在 $\pm 5\%$ 內的最大 $R_B/R_E$ 與對應 $V_{BB}$；並在 $V_{CC}=5\,\text{V}, I_E=0.5\,\text{mA}, V_{CE}=1.0\,\text{V}$ 下求所有電阻並驗證。

![Figure 7.54](../assets/images/ch7-fig-7-54.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-109" title="Problem 7.109｜雙電源 BJT 偏壓設計" type="homework" source="Sedra/Smith 8e p.490 (PDF 520), Problem 7.109" topic="放大器偏壓設計">

**題意整理：** Fig. 7.55 採 $\pm 1.5\,\text{V}$ 電源（$I_C=0.2\,\text{mA}, V_C-V_E=1\,\text{V}$, 最小 $\beta=50$, $R_B$ 壓降限於 $R_E$ 壓降十分之一）。選用 $5\%$ 標準電阻並驗算 $\beta=\infty$ 與 $\beta=50$ 的工作點。

![Figure 7.55](../assets/images/ch7-fig-7-55.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-110" title="Problem 7.110｜雙電源高溫漂移 BJT 偏壓分析" type="homework" source="Sedra/Smith 8e p.490 (PDF 520), Problem 7.110" topic="放大器偏壓設計">

**題意整理：** Fig. 7.55 採 $\pm 3\,\text{V}$ 電源與 $R_B=0$（$I_E=0.2\,\text{mA}, \beta=50$），在允許 $\pm 1\,\text{V}$ 擺幅下求 $R_E, R_C$；再估算溫度從 $25^\circ\text{C}$ 升至 $125^\circ\text{C}$ 時的集極電流變異百分比。

![Figure 7.55](../assets/images/ch7-fig-7-55.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-111" title="Problem 7.111｜集極回授偏壓設計與 $\beta$ 漂移" type="homework" source="Sedra/Smith 8e p.490 (PDF 520), Problem 7.111" topic="放大器偏壓設計">

**題意整理：** 採 Fig. 7.56 與 $3\,\text{V}$ 電源（$I_E=0.5\,\text{mA}$, 標稱 $\beta=100$, 擺幅 $\pm 1\,\text{V}$）並選用 $5\%$ 標準電阻，分別驗算 $\beta=50$ 與 $\beta=150$ 時的 $I_E$ 與允許擺幅。

![Figure 7.56](../assets/images/ch7-fig-7-56.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-112" title="Problem 7.112｜改良型雙電阻回授偏壓設計" type="homework" source="Sedra/Smith 8e p.490 (PDF 520), Problem 7.112" topic="放大器偏壓設計">

**題意整理：** 先以 $3\,\text{V}$ 電源設計 Fig. 7.56（$I_C=1\,\text{mA}, V_C=V_{CC}/2, \beta=100$）並比較 $\beta=\infty$；再改用 Fig. P7.112 加入 $R_{B2}$（流經電流等於 $I_B$），求 $\beta=100$ 與 $\beta=\infty$ 下的 $V_C, I_C$。

![Figure P7.112 改良型雙電阻回授偏壓](../assets/images/ch7-fig-p7-112.png)

![Figure 7.56](../assets/images/ch7-fig-7-56.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-113" title="Problem 7.113｜高增益電流源負載 BJT 偏壓設計" type="homework" source="Sedra/Smith 8e p.490 (PDF 520), Problem 7.113" topic="放大器偏壓設計">

**題意整理：** 設計 Fig. P7.113（$\beta=100$）中的電流源 $I$ 與 $R_B$，使 $I_C=0.5\,\text{mA}$ 且 $V_C=1.5\,\text{V}$。

![Figure P7.113 電流源負載 BJT 電路](../assets/images/ch7-fig-p7-113.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-114" title="Problem 7.114｜BJT 恆流源公式推導" type="homework" source="Sedra/Smith 8e p.491 (PDF 521), Problem 7.114" topic="放大器偏壓設計">

**題意整理：** 證明 Fig. P7.114 恆流源輸出電流滿足 $I_O = \alpha\frac{V_{CC}[R_2/(R_1+R_2)]-V_{BE}}{R_E+(R_1\|R_2)/(\beta+1)}$。

![Figure P7.114 BJT 恆流源電路](../assets/images/ch7-fig-p7-114.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-115" title="Problem 7.115｜$V_{BE}$ 補償型恆流源設計" type="homework" source="Sedra/Smith 8e p.491 (PDF 521), Problem 7.115" topic="放大器偏壓設計">

**題意整理：** 針對 Fig. P7.115（完全匹配且 $\beta=\infty$），推導當 $R_1=R_2$ 時 $I_O = V_{CC}/(2R_E)$ 與 $V_{BE}$ 無關；並對 $V_{CC}=10\,\text{V}, V_{BE}=0.7\,\text{V}$ 設計 $I_O=0.5\,\text{mA}$ 與最低集極電壓。

![Figure P7.115 $V_{BE}$ 補償恆流源](../assets/images/ch7-fig-p7-115.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-116" title="Problem 7.116｜PNP 簡易電流源設計" type="homework" source="Sedra/Smith 8e p.491 (PDF 521), Problem 7.116" topic="放大器偏壓設計">

**題意整理：** 參考 Fig. P7.116（$|V_{BE}|=0.7\,\text{V}$），求產生 $I_O\simeq 0.5\,\text{mA}$ 的電阻 $R$，以及集極允許的最高電壓。

![Figure P7.116 PNP 簡易電流源](../assets/images/ch7-fig-p7-116.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-117" title="Problem 7.117｜含 $r_o$ 之 CS 放大器整體增益" type="homework" source="Sedra/Smith 8e p.491 (PDF 521), Problem 7.117" topic="離散電晶體放大器">

**題意整理：** 某 CS 放大器 $g_m=5\,\text{mA/V}, r_o=50\,\text{k}\Omega, R_D=10\,\text{k}\Omega, R_{G1}\|R_{G2}=10\,\text{M}\Omega, R_{\text{sig}}=1\,\text{M}\Omega, R_L=20\,\text{k}\Omega$，求整體增益 $G_v$。

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-118" title="Problem 7.118｜離散 CS 放大器完整分析與源極退化" type="homework" source="Sedra/Smith 8e p.491 (PDF 521), Problem 7.118" topic="離散電晶體放大器">

**題意整理：** Fig. 7.57(a) 設 $V_t=0.75\,\text{V}, V_A=50\,\text{V}, V_{DD}=5\,\text{V}, R_{G1}=750\,\text{k}\Omega, R_{G2}=500\,\text{k}\Omega, R_D=10\,\text{k}\Omega, R_S=4\,\text{k}\Omega, R_{\text{sig}}=100\,\text{k}\Omega, R_L=10\,\text{k}\Omega$。驗證 $I_D=0.25\,\text{mA}, V_{OV}=0.25\,\text{V}$ 並求 $k_n, V_D, R_{\text{in}}, G_v$、最大飽和輸入峰值，以及將輸入容量加倍所需的未旁路源極電阻 $R$。

![Figure 7.57](../assets/images/ch7-fig-7-57.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-119" title="Problem 7.119｜PMOS 離散 CS 放大器設計" type="homework" source="Sedra/Smith 8e p.491–492 (PDF 521–522), Problem 7.119" topic="離散電晶體放大器">

**題意整理：** Fig. P7.119 的 PMOS 參數為 $V_{tp}=-0.75\,\text{V}$、$|V_A|$ 很大。(a) 選 $R_S$ 使 $I_D=0.5\,\text{mA}, |V_{OV}|=0.25\,\text{V}$。(b) 選 $R_D$ 使 $G_v=-12\,\text{V/V}$。(c) 求維持飽和的最大 $\hat{v}_{\text{sig}}$ 與輸出。(d) 若限 $\hat{v}_{\text{sig}}=50\,\text{mV}$，求可提升的最大 $R_D$ 與新增益。

![Figure P7.119 PMOS 離散 CS 放大器](../assets/images/ch7-fig-p7-119.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-120" title="Problem 7.120｜同軸電纜匹配之 CS-CG 放大鏈" type="homework" source="Sedra/Smith 8e p.492 (PDF 522), Problem 7.120" topic="離散電晶體放大器">

**題意整理：** Fig. P7.120 以 CS 級 $Q_1$、$50\,\Omega$ 同軸電纜與 CG 級 $Q_2$ 放大脈衝訊號。要求 $Q_2$ 輸入電阻匹配 $50\,\Omega$，求 $g_{m2}$、$Q_1$ 汲極電流與電壓脈衝振幅，以及產生 $1\,\text{V}$ 輸出所需的 $R_D$。

![Figure P7.120 同軸電纜 CS-CG 放大器](../assets/images/ch7-fig-p7-120.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-121" title="Problem 7.121｜多功能三端 NMOS 放大器分析" type="homework" source="Sedra/Smith 8e p.492 (PDF 522), Problem 7.121" topic="離散電晶體放大器">

**題意整理：** Fig. P7.121 設 $V_t=0.8\,\text{V}, k_n=5\,\text{mA/V}^2, V_A=40\,\text{V}$。設計 $R_S, R_D, R_G$ 使 $I_D=0.4\,\text{mA}$、汲極擺幅達 $\pm 0.8\,\text{V}$ 且 $R_{\text{in}}=10\,\text{M}\Omega$；再分別依 X/Y/Z 端接地條件計算 CS、源極隨耦與 CG 三組態增益與輸出電阻。

![Figure P7.121 多功能三端 NMOS 電路](../assets/images/ch7-fig-p7-121.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-122" title="Problem 7.122｜源極隨耦接 CG 級聯分析" type="homework" source="Sedra/Smith 8e p.493 (PDF 523), Problem 7.122" topic="離散電晶體放大器">

**題意整理：** Fig. P7.122 設兩顆 NMOS 皆為 $g_m=5\,\text{mA/V}$ 且 $r_o$ 很大。分別求 (a) 源極隨耦的開路增益與輸出電阻、(b) CG 的輸入電阻與增益，以及 (c) 兩者級聯的整體增益 $v_o/v_i$。

![Figure P7.122 源極隨耦與 CG 級聯](../assets/images/ch7-fig-p7-122.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-123" title="Problem 7.123｜MOS 反相回授放大器分析" type="homework" source="Sedra/Smith 8e p.493 (PDF 523), Problem 7.123" topic="離散電晶體放大器">

**題意整理：** Fig. P7.123 設 $V_t=0.6\,\text{V}, k_n=5\,\text{mA/V}^2, V_A=60\,\text{V}$。(a) 在 $V_{OV}=0.2\,\text{V}$ 下求 $V_D, I_D, R_D$。(b) 求 $g_m, r_o$。(c) 證明閉迴路增益式 $v_o/v_{\text{sig}} = -\frac{R_2/R_1}{1 + \frac{1+R_2/R_1}{g_m(R_D\|r_o\|R_2)(1-1/g_mR_2)}}$ 並求數值。

![Figure P7.123 MOS 反相回授放大器](../assets/images/ch7-fig-p7-123.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-124" title="Problem 7.124｜MOS 非反相回授放大器分析" type="homework" source="Sedra/Smith 8e p.493–494 (PDF 523–524), Problem 7.124" topic="離散電晶體放大器">

**題意整理：** Fig. P7.124 設 $V_t=0.6\,\text{V}, k_n=5\,\text{mA/V}^2$（忽略 Early 效應）。求 $V_{OV}=0.2\,\text{V}$ 下之 $V_D, I_D, R_D, g_m$，並證明 $v_o/v_{\text{sig}}$ 與 $R_{\text{in}}$ 表示式後代入計算數值。

![Figure P7.124 MOS 非反相回授放大器](../assets/images/ch7-fig-p7-124.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-125" title="Problem 7.125｜離散 CE 放大器完整分析" type="homework" source="Sedra/Smith 8e p.494 (PDF 524), Problem 7.125" topic="離散電晶體放大器">

**題意整理：** Fig. 7.58(a) 設 $V_{CC}=9\,\text{V}, R_{B1}=120\,\text{k}\Omega, R_{B2}=62\,\text{k}\Omega, R_E=4.7\,\text{k}\Omega, R_C=10\,\text{k}\Omega, \beta=100, R_{\text{sig}}=5\,\text{k}\Omega, R_L=5\,\text{k}\Omega$。求 $I_C, R_{\text{in}}$ 與整體增益 $v_o/v_{\text{sig}}$。

![Figure 7.58](../assets/images/ch7-fig-7-58.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-126" title="Problem 7.126｜離散 CE 放大器標準電阻設計" type="homework" source="Sedra/Smith 8e p.494 (PDF 524), Problem 7.126" topic="離散電晶體放大器">

**題意整理：** 採 Fig. 7.58(a) 架構與 $15\,\text{V}$ 電源，在 $R_{\text{sig}}=R_L=2\,\text{k}\Omega$ 間設計 $G_v\simeq -40\,\text{V/V}$、$I_E\simeq 2\,\text{mA}$、分壓電流約 $I_E/10$、$V_B\simeq V_{CC}/3$（$\beta=100$），並選用 $5\%$ 標準電阻。

![Figure 7.58](../assets/images/ch7-fig-7-58.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-127" title="Problem 7.127｜電阻位準放大 3 倍對 CE 增益影響" type="homework" source="Sedra/Smith 8e p.494 (PDF 524), Problem 7.127" topic="離散電晶體放大器">

**題意整理：** 將 Problem 7.125 各電阻放大約 3 倍至 $R_{B1}=360\,\text{k}\Omega, R_{B2}=180\,\text{k}\Omega, R_E=15\,\text{k}\Omega, R_C=30\,\text{k}\Omega$（$V_{CC}=9\,\text{V}, R_{\text{sig}}=R_L=5\,\text{k}\Omega, \beta=100$），重算增益並評析改善效果。

![Figure 7.58（Problem 7.125）](../assets/images/ch7-fig-7-58.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-128" title="Problem 7.128｜電流源偏壓 CE 放大器設計" type="homework" source="Sedra/Smith 8e p.494 (PDF 524), Problem 7.128" topic="離散電晶體放大器">

**題意整理：** 設計 Fig. P7.128（$V_{CC}=5\,\text{V}, \beta=100$）滿足 $R_{\text{in}}\simeq 10\,\text{k}\Omega$、$R_B$ 直流壓降約 $0.2\,\text{V}$、並在 $\hat{v}_{be}=5\,\text{mV}$ 且 $V_{CB}\ge -0.4\,\text{V}$ 下最大化開路增益。求 $I, R_B, R_C$（$5\%$ 標準值）與 $R_{\text{sig}}=R_L=20\,\text{k}\Omega$ 時的整體增益。

![Figure P7.128 電流源偏壓 CE 電路](../assets/images/ch7-fig-p7-128.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-129" title="Problem 7.129｜雙電源 CE 放大器設計" type="homework" source="Sedra/Smith 8e p.494–495 (PDF 524–525), Problem 7.129" topic="離散電晶體放大器">

**題意整理：** Fig. P7.129 設 $\beta=100$。求使 $I_E\simeq 0.2\,\text{mA}$ 的 $R_E$、使 $V_C\simeq +0.5\,\text{V}$ 的 $R_C$，以及 $R_L=10\,\text{k}\Omega$ 時的整體電壓增益。（對應影片例題 VE 7.3）

![Figure P7.129 雙電源 CE 放大器](../assets/images/ch7-fig-p7-129.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-130" title="Problem 7.130｜兩級級聯離散 CE 放大器分析" type="homework" source="Sedra/Smith 8e p.495 (PDF 525), Problem 7.130" topic="離散電晶體放大器">

**題意整理：** Fig. P7.130 設 $V_{CC}=15\,\text{V}, R_1=100\,\text{k}\Omega, R_2=47\,\text{k}\Omega, R_E=3.9\,\text{k}\Omega, R_C=6.8\,\text{k}\Omega, \beta=100, R_{\text{sig}}=5\,\text{k}\Omega, R_L=2\,\text{k}\Omega$。依序求直流工作點、小訊號等效電路、$R_{\text{in1}}, v_{b1}/v_{\text{sig}}, R_{\text{in2}}, v_{b2}/v_{b1}, v_o/v_{b2}$ 與整體增益 $v_o/v_{\text{sig}}$。

![Figure P7.130 兩級級聯離散 CE 放大器](../assets/images/ch7-fig-p7-130.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-131" title="Problem 7.131｜含未旁路 $R_e$ 之電流源偏壓 CE" type="homework" source="Sedra/Smith 8e p.495 (PDF 525), Problem 7.131" topic="離散電晶體放大器">

**題意整理：** Fig. P7.131 設 $\beta=100$。求 $R_{\text{in}}$ 與增益 $v_o/v_{\text{sig}}$，以及 $\hat{v}_{be}\le 5\,\text{mV}$ 下的最大輸入與對應輸出訊號。（對應影片例題 VE 7.4）

![Figure P7.131 含未旁路電阻 CE 電路](../assets/images/ch7-fig-p7-131.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-132" title="Problem 7.132｜集極回授含 $R_e$ 之 CE 放大器" type="homework" source="Sedra/Smith 8e p.496 (PDF 526), Problem 7.132" topic="離散電晶體放大器">

**題意整理：** Fig. P7.132 設 $\beta=100$。求直流集極電流與集極電壓，並以 T 模型畫出小訊號等效電路計算 $v_o/v_i$。

![Figure P7.132 回授含射極電阻 CE 電路](../assets/images/ch7-fig-p7-132.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-133" title="Problem 7.133｜匹配 75-Ω 之離散 CB 放大器設計" type="homework" source="Sedra/Smith 8e p.496 (PDF 526), Problem 7.133" topic="離散電晶體放大器">

**題意整理：** 針對 Fig. P7.133（$\beta=100$），求使 $R_{\text{in}}=R_{\text{sig}}=75\,\Omega$ 所需的偏壓電流 $I$ 與對應的電壓增益 $v_o/v_{\text{sig}}$。

![Figure P7.133 匹配 75-Ω 離散 CB 電路](../assets/images/ch7-fig-p7-133.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-134" title="Problem 7.134｜射極隨耦器對 $\beta$ 範圍之變化" type="homework" source="Sedra/Smith 8e p.496 (PDF 526), Problem 7.134" topic="離散電晶體放大器">

**題意整理：** 針對 Fig. P7.134 的射極隨耦器，分別在 $\beta=80$ 與 $\beta=180$ 下求 $I_E, V_E, V_B$、輸入電阻 $R_{\text{in}}$ 與整體增益 $v_o/v_{\text{sig}}$。

![Figure P7.134 射極隨耦器電路](../assets/images/ch7-fig-p7-134.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-135" title="Problem 7.135｜PNP 射極隨耦器完整分析" type="homework" source="Sedra/Smith 8e p.496 (PDF 526), Problem 7.135" topic="離散電晶體放大器">

**題意整理：** 針對 Fig. P7.135 的 PNP 射極隨耦器（$\beta=100$, 忽略 $r_o$），求直流射極電流、輸入電阻 $R_{\text{in}}$、電壓增益 $v_o/v_{\text{sig}}$、電流增益 $i_o/i_i$ 與輸出電阻 $R_{\text{out}}$。

![Figure P7.135 PNP 射極隨耦器](../assets/images/ch7-fig-p7-135.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-136" title="Problem 7.136｜自舉射極隨耦器優勢比較" type="homework" source="Sedra/Smith 8e p.497 (PDF 527), Problem 7.136" topic="離散電晶體放大器">

**題意整理：** 針對 Fig. P7.136 自舉隨耦器（$\beta=100$），求 $I_E, g_m, r_e, r_\pi$；並以 T 模型比較電容 $C_B$ 短路與開路兩種情況下的 $R_{\text{in}}$ 與 $v_o/v_{\text{sig}}$。

![Figure P7.136 自舉射極隨耦器](../assets/images/ch7-fig-p7-136.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-137" title="Problem 7.137｜雙級串接射極隨耦器分析" type="homework" source="Sedra/Smith 8e p.497 (PDF 527), Problem 7.137" topic="離散電晶體放大器">

**題意整理：** Fig. P7.137 設 $\beta_1=50, \beta_2=100, V_{BE}=0.7\,\text{V}$。求兩級射極電流與 $V_{B1}, V_{B2}$；接 $R_L=1\,\text{k}\Omega$ 時求 $v_o/v_{b2}, R_{ib2}, R_{\text{in}}, v_{e1}/v_{b1}$，以及 $R_{\text{sig}}=100\,\text{k}\Omega$ 時的 $v_{b1}/v_{\text{sig}}$ 與整體增益。

![Figure P7.137 雙級射極隨耦器電路](../assets/images/ch7-fig-p7-137.png)

</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-138" title="Problem 7.138｜射極退化拓展 CE 頻寬計算" type="homework" source="Sedra/Smith 8e p.497 (PDF 527), Problem 7.138" topic="離散電晶體放大器">

**題意整理：** 某 CE 放大器中頻增益 $|A_M|=100\,\text{V/V}$、下截止頻率 $f_L=100\,\text{Hz}$、上截止頻率 $f_H=500\,\text{kHz}$、$I_C=1\,\text{mA}$。已知加入 $R_e$ 會使 $f_L, A_M$ 下降且 $f_H$ 提升 $(1+g_m R_e)$ 倍，求使 $f_H \ge 2\,\text{MHz}$ 所需的 $R_e$ 與新 $f_L, A_M$。

</PracticeCard>
