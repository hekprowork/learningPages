# 第七章 例題與影片例題（Examples & Video Examples）

<PracticeProgress total="16" prefix="elec-ch7-example-" />

> 本頁依 Sedra & Smith《Microelectronic Circuits》第 8 版第七章（Transistor Amplifiers）整理，收錄 12 道正文例題（Examples 7.1–7.12）與 4 道影片例題（Video Examples VE 7.1–VE 7.4）。題幹均以繁體中文重新整理並保留完整參數、單位與課本頁碼參照。

<PracticeCard id="elec-ch7-example-7-1" title="Example 7.1｜MOS 放大器工作點、增益與最大擺幅" type="example" source="Sedra/Smith 8e p.373 (PDF 403), Example 7.1" topic="MOS 小訊號放大器">

**題意整理：** Fig. 7.4(a) 的 NMOS 放大器參數為 $V_t = 0.4\,\text{V}$、$k'_n = 0.4\,\text{mA/V}^2$、$W/L = 10$、$\lambda = 0$，電路參數為 $V_{DD} = 1.8\,\text{V}$、$R_D = 17.5\,\text{k}\Omega$、$V_{GS} = 0.6\,\text{V}$。

(a) 當 $v_{gs} = 0$ 時，求 $V_{OV}$、$I_D$、$V_{DS}$ 與電壓增益 $A_v$。
(b) 求汲極端允許的最大對稱訊號擺幅，以及輸入正弦訊號 $v_{gs}$ 的最大允許振幅。

![Figure 7.4](../assets/images/ch7-fig-7-4.png)

<template #solution>

(a) $V_{OV} = 0.6 - 0.4 = 0.2\,\text{V}$，$I_D = \frac{1}{2}(0.4)(10)(0.2)^2 = 0.08\,\text{mA}$，$V_{DS} = 1.8 - 17.5(0.08) = 0.4\,\text{V} > V_{OV}$（飽和區成立）。增益 $A_v = -k_n V_{OV} R_D = -(4)(0.2)(17.5) = -14\,\text{V/V}$。

(b) 向下距飽和邊界僅 $0.4 - 0.2 = 0.2\,\text{V}$，故最大對稱擺幅為 $\pm 0.2\,\text{V}$；對應輸入振幅約 $0.2/14 \approx 14.3\,\text{mV}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-example-7-2" title="Example 7.2｜BJT 放大器增益與線性操作範圍" type="example" source="Sedra/Smith 8e p.377 (PDF 407), Example 7.2" topic="BJT 小訊號放大器">

**題意整理：** 某 BJT 放大器具有 $I_S = 10^{-15}\,\text{A}$、$R_C = 6.8\,\text{k}\Omega$、$V_{CC} = 10\,\text{V}$。

(a) 求使電晶體操作於 $V_{CE} = 3.2\,\text{V}$ 所需的 $V_{BE}$ 與對應 $I_C$。
(b) 求此工作點的電壓增益 $A_v$；若疊加峰值 $5\,\text{mV}$ 的正弦波於 $V_{BE}$，求輸出正弦波振幅。
(c) 求使電晶體推至飽和邊界（$v_{CE} = 0.3\,\text{V}$）所需的正 $v_{BE}$ 增量。
(d) 求使電晶體進入距截止 $1\%$ 處（$v_{CE} = 0.99 V_{CC}$）所需的負 $v_{BE}$ 增量。

<template #solution>

(a) $I_C = (10 - 3.2)/6.8\,\text{k}\Omega = 1\,\text{mA}$，$V_{BE} = V_T\ln(I_C/I_S) \approx 0.69\,\text{V}$。

(b) $A_v = -I_C R_C / V_T = -(1)(6.8)/0.025 = -272\,\text{V/V}$；線性假設下輸出峰值約 $272\times 5\,\text{mV} = 1.36\,\text{V}$。

(c)(d) 詳解推導見課本 p.377–378。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-example-7-3" title="Example 7.3｜汲閘回授偏壓 MOSFET 放大器分析" type="example" source="Sedra/Smith 8e p.388 (PDF 418), Example 7.3" topic="MOS 小訊號模型">

**題意整理：** Fig. 7.16(a) 為以汲閘電阻 $R_G$ 偏壓的分離式 MOSFET 放大器（輸入與輸出均經大耦合電容連接負載 $R_L$）。已知 $V_t = 1.5\,\text{V}$、$k'_n(W/L) = 0.25\,\text{mA/V}^2$、$V_A = 50\,\text{V}$。忽略耦合電容交流阻抗，求小訊號電壓增益、輸入電阻與最大允許輸入訊號。

![Figure 7.16](../assets/images/ch7-fig-7-16.png)

<template #solution>

請依課本 Fig. 7.16(a)（p.388–392）先求直流工作點（$I_D$、$V_D$）與 $g_m$、$r_o$，再利用含回授電阻 $R_G$ 的混合 $\pi$ 模型計算 $A_v$ 與 $R_{\text{in}}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-example-ve-7-1" title="Video Example VE 7.1｜MOS 放大器偏壓電流與增益" type="example" source="Sedra/Smith 8e p.393 (PDF 423), Video Example VE 7.1" topic="MOS 小訊號模型">

**題意整理：** Fig. VE7.1 的 NMOS 電晶體具有 $|V_t| = 0.5\,\text{V}$ 與 $V_A = 50\,\text{V}$，操作於 $V_D = 1\,\text{V}$。求電壓增益 $v_o/v_i$；若偏壓電流 $I$ 增至 $1\,\text{mA}$，$V_D$ 與增益各變為多少？（相關章末習題：Problem 7.31）

![Figure VE7.1](../assets/images/ch7-fig-ve7-1.png)

<template #solution>

請搭配課本 Fig. VE7.1（p.393）與官方解題影片分析。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-example-7-4" title="Example 7.4｜源極輸入共閘極（CG）放大器 T 模型分析" type="example" source="Sedra/Smith 8e p.395 (PDF 425), Example 7.4" topic="MOS T 等效模型">

**題意整理：** Fig. 7.19(a) 的 MOSFET 以恆流源 $I$ 偏壓並操作於飽和區，輸入訊號 $v_i$ 經大電容耦合至源極，輸出自汲極經耦合電容取出。忽略通道長度調變效應，利用 T 等效模型求輸入電阻 $R_{\text{in}}$ 與電壓增益 $v_o/v_i$。

![Figure 7.19](../assets/images/ch7-fig-7-19.png)

<template #solution>

將直流恆流源開路並代換 MOSFET T 模型（p.395–396），可得 $R_{\text{in}} = 1/g_m$ 與非反相電壓增益 $v_o/v_i = g_m (R_D \parallel R_L)$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-example-7-5" title="Example 7.5｜BJT 放大器五步驟小訊號分析" type="example" source="Sedra/Smith 8e p.408 (PDF 438), Example 7.5" topic="BJT 混合 π 模型">

**題意整理：** 分析 Fig. 7.29(a) 的 BJT 放大器（假設 $\beta = 100$，忽略 Early 效應），依照五步驟分析流程求小訊號電壓增益 $v_o/v_i$。

![Figure 7.29 (a)–(b)](../assets/images/ch7-fig-7-29a.png)

![Figure 7.29 (c)–(d)](../assets/images/ch7-fig-7-29b.png)

<template #solution>

步驟一（直流分析）：$I_B = (3 - 0.7)/100 = 0.023\,\text{mA}$，$I_C = 2.3\,\text{mA}$。接著計算 $g_m$、$r_\pi$，消除直流電源並以混合 $\pi$ 模型代換即可求得 $v_o/v_i$。（完整圖解見課本 p.408–410。）

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-example-7-6" title="Example 7.6｜三角波輸入下的最大線性振幅與波形" type="example" source="Sedra/Smith 8e p.410 (PDF 440), Example 7.6" topic="BJT 小訊號波形">

**題意整理：** 延續 Example 7.5，假設輸入 $v_i$ 為三角波。依小訊號近似上限（$v_{be} \le 10\,\text{mV}$），先求 $v_i$ 的最大允許峰值，再描繪 $v_{be}(t)$、$i_c(t)$ 與 $v_c(t)$ 的總量波形。

![Figure 7.29 (a)–(b)（Example 7.5）](../assets/images/ch7-fig-7-29a.png)

![Figure 7.29 (c)–(d)（Example 7.5）](../assets/images/ch7-fig-7-29b.png)

<template #solution>

令 $v_{be}$ 峰對峰值為 $20\,\text{mV}$，反推得最大輸入峰值約 $0.91\,\text{V}$。總量波形為直流偏壓點疊加對應小訊號分量（詳見課本 p.410–412）。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-example-7-7" title="Example 7.7｜射極耦合共基極（CB）放大器 T 模型分析" type="example" source="Sedra/Smith 8e p.413 (PDF 443), Example 7.7" topic="BJT T 等效模型">

**題意整理：** 分析 Fig. 7.31(a) 的 BJT 放大器（訊號經大耦合電容饋入射極，直流由雙電源與 $R_E$、$R_C$ 建立），利用 T 模型求小訊號電壓增益與各節點訊號波形。

![Figure 7.31](../assets/images/ch7-fig-7-31.png)

<template #solution>

先由直流電路（Fig. 7.31b）求 $I_E \approx 0.93\,\text{mA}$、$I_C \approx 0.92\,\text{mA}$、$V_C \approx -5.4\,\text{V}$，再以 BJT T 模型求得輸入電阻 $r_e$ 與電壓增益（詳見課本 p.413–415）。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-example-7-8" title="Example 7.8｜共射極（CE）放大器特徵參數計算" type="example" source="Sedra/Smith 8e p.425 (PDF 455), Example 7.8" topic="基本放大器組態">

**題意整理：** 某 CE 放大器使用 $\beta = 100$ 的 BJT，偏壓於 $I_C = 1\,\text{mA}$，集極電阻 $R_C = 5\,\text{k}\Omega$。

1. 求特徵參數 $R_{\text{in}}$、$R_o$ 與空載增益 $A_{vo}$。
2. 若接上源電阻 $R_{\text{sig}} = 5\,\text{k}\Omega$ 與負載 $R_L = 5\,\text{k}\Omega$，求 $A_v$ 與總電壓增益 $G_v$。
3. 若限制 $v_\pi \le 5\,\text{mV}$，求對應的 $v_{\text{sig}}$ 與 $v_o$。

<template #solution>

$g_m = 40\,\text{mA/V}$，$r_\pi = 2.5\,\text{k}\Omega$。因此 $R_{\text{in}} = 2.5\,\text{k}\Omega$、$A_{vo} = -200\,\text{V/V}$、$R_o = 5\,\text{k}\Omega$。接上 $R_L = 5\,\text{k}\Omega$ 後 $A_v = -200 \times \frac{5}{5+5} = -100\,\text{V/V}$，$G_v = \frac{2.5}{2.5+5}(-100) = -33.3\,\text{V/V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-example-7-9" title="Example 7.9｜具射極退化電阻 Re 的 CE 放大器" type="example" source="Sedra/Smith 8e p.433 (PDF 463), Example 7.9" topic="射極退化">

**題意整理：** 延續 Example 7.8 的 CE 放大器，欲加入未旁路射極電阻 $R_e$ 使輸入電阻提升至 $R_{\text{in}} = 4 R_{\text{sig}} = 20\,\text{k}\Omega$。求所需的 $R_e$，以及加入 $R_e$ 後的 $A_{vo}$、$R_o$、$A_v$、$G_v$，與限制 $v_\pi = 5\,\text{mV}$ 時的 $v_{\text{sig}}$ 與 $v_o$。

<template #solution>

由 $R_{\text{in}} = (\beta+1)(r_e + R_e) = 20\,\text{k}\Omega$（$r_e = 25\,\Omega$）得 $R_e = 175\,\Omega$。此時 $A_{vo} = -5000/(25+175) = -25\,\text{V/V}$、$R_o = 5\,\text{k}\Omega$、$A_v = -12.5\,\text{V/V}$、$G_v = \frac{20}{25}(-12.5) = -10\,\text{V/V}$。當 $v_\pi = 5\,\text{mV}$ 時，$v_{\text{sig}} = 50\,\text{mV}$、$v_o = 0.5\,\text{V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-example-7-10" title="Example 7.10｜射極隨耦器緩衝放大器設計" type="example" source="Sedra/Smith 8e p.443 (PDF 473), Example 7.10" topic="隨耦器緩衝級">

**題意整理：** 設計 Fig. 7.47 的射極隨耦器緩衝放大器。求所需的偏壓電流 $I_E$ 與電晶體最小 $\beta$；若限制 $v_\pi \le 5\,\text{mV}$，求最大允許 $v_{\text{sig}}$。並求當 $v_s = 200\,\text{mV}$ 且負載 $R_L$ 分別改為 $2\,\text{k}\Omega$ 與 $0.5\,\text{k}\Omega$ 時的輸出訊號電壓。

![Figure 7.47](../assets/images/ch7-fig-7-47.png)

<template #solution>

為取得輸出電阻 $R_o = r_e = 10\,\Omega$，需偏壓於 $I_E = V_T / r_e = 25\,\text{mV}/10\,\Omega = 2.5\,\text{mA}$。（其餘步驟與 $\beta_{\min}$ 見課本 p.443–444。）

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-example-7-11" title="Example 7.11｜古典三分法 MOSFET 偏壓電路設計" type="example" source="Sedra/Smith 8e p.451 (PDF 481), Example 7.11" topic="MOSFET 偏壓技術">

**題意整理：** 以單電源 $V_{DD} = 15\,\text{V}$ 設計 Fig. 7.50(c) 的古典四電阻 MOSFET 偏壓電路，目標 $I_D = 0.5\,\text{mA}$、$k_n = 1\,\text{mA/V}^2$，並使 $R_D$、電晶體 $V_{DS}$ 與 $R_S$ 各分配約三分之一的電源電壓。

![Figure 7.50](../assets/images/ch7-fig-7-50.png)

<template #solution>

取 $V_D = +10\,\text{V}$、$V_S = +5\,\text{V}$，得 $R_D = (15-10)/0.5 = 10\,\text{k}\Omega$、$R_S = 5/0.5 = 10\,\text{k}\Omega$。由 $I_D = 0.5 = \frac{1}{2}(1)V_{OV}^2$ 得 $V_{OV} = 1\,\text{V}$，加上 $V_t$ 後求得 $V_G$ 並選取分壓電阻 $R_{G1} = 8\,\text{M}\Omega$、$R_{G2} = 7\,\text{M}\Omega$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-example-ve-7-2" title="Video Example VE 7.2｜9-V 電源古典 MOS 偏壓設計" type="example" source="Sedra/Smith 8e p.454 (PDF 484), Video Example VE 7.2" topic="MOSFET 偏壓技術">

**題意整理：** 採用 Fig. 7.50(c) 古典偏壓架構與 $9\,\text{V}$ 電源（$V_t = 1\,\text{V}$、$\lambda = 0$、$k_n = 2\,\text{mA/V}^2$）。設計使 $I_D = 1\,\text{mA}$ 且 $R_S$、$R_D$ 各跨約三分之一電源電壓，並將 $R_{G1}$、$R_{G2}$ 中較大者選為 $22\,\text{M}\Omega$。求四個電阻值（兩位有效數字）以及汲極電壓距飽和區邊界的餘裕。（相關章末習題：Problem 7.107）

![Figure 7.50](../assets/images/ch7-fig-7-50.png)

<template #solution>

請搭配課本 Fig. 7.50(c)（p.450）與官方解題影片分析。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-example-7-12" title="Example 7.12｜BJT 古典分壓偏壓與基極電流修正" type="example" source="Sedra/Smith 8e p.457 (PDF 487), Example 7.12" topic="BJT 偏壓技術">

**題意整理：** 設計 $12\,\text{V}$ 電源供電的 BJT 古典分壓偏壓電路，目標 $I_E = 1\,\text{mA}$ 且分壓支路電流約為 $0.1 I_E = 0.1\,\text{mA}$。計入非零基極電流的影響後，調整 $R_E$ 使 $I_E$ 維持在標稱值 $1\,\text{mA}$。

<template #solution>

初步忽略 $I_B$ 得 $R_1 + R_2 = 120\,\text{k}\Omega$（$R_1 = 80\,\text{k}\Omega$、$R_2 = 40\,\text{k}\Omega$）。計入 $I_B$ 導致 $I_E$ 偏低後，將 $R_E$ 由 $3.3\,\text{k}\Omega$ 下修至 $3\,\text{k}\Omega$，使修正後 $I_E = 1.01\,\text{mA} \approx 1\,\text{mA}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-example-ve-7-3" title="Video Example VE 7.3｜分離式共射極放大器設計與分析" type="example" source="Sedra/Smith 8e p.466 (PDF 496), Video Example VE 7.3" topic="分離式放大器設計">

**題意整理：** 在 Fig. VE7.3 電路中（$\beta = 100$，$v_{\text{sig}}$ 為零平均小正弦訊號）：

(a) 求使直流射極電流約為 $0.5\,\text{mA}$ 的 $R_E$。
(b) 求使直流集極電壓約為 $+0.5\,\text{V}$ 的 $R_C$。
(c) 當 $R_L = 10\,\text{k}\Omega$ 時，繪出小訊號等效電路並求總電壓增益。（相關章末習題：Problem 7.129）

![Figure VE7.3](../assets/images/ch7-fig-ve7-3.png)

<template #solution>

請搭配課本 Fig. VE7.3（p.466）與官方解題影片分析。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-example-ve-7-4" title="Video Example VE 7.4｜恆流源偏壓 CE 射極退化放大器" type="example" source="Sedra/Smith 8e p.468 (PDF 498), Video Example VE 7.4" topic="分離式放大器設計">

**題意整理：** Fig. VE7.4 的 BJT（$\beta = 100$）以恆流源偏壓。求輸入電阻 $R_{\text{in}}$ 與總電壓增益 $v_o/v_{\text{sig}}$。若限制 $v_{be}$ 振幅不超過 $5\,\text{mV}$，求最大允許輸入訊號與對應輸出訊號。（相關章末習題：Problem 7.131）

![Figure VE7.4](../assets/images/ch7-fig-ve7-4.png)

<template #solution>

請搭配課本 Fig. VE7.4（p.468）與官方解題影片分析。

</template>
</PracticeCard>
