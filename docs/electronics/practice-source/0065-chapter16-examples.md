# 第十六章 例題（Examples）

<PracticeProgress total="3" prefix="elec-ch16-example-" />

> 本頁依 Sedra & Smith《Microelectronic Circuits》第 8 版第十六章（CMOS Digital Logic Circuits）整理，收錄正文例題（Examples 16.1–16.3），提供繁體中文與英文雙語題幹。

<PracticeCard id="elec-ch16-example-16-1" title="Example 16.1｜CMOS 複合邏輯閘合成" type="example" source="Sedra/Smith 8e p.1120 (PDF 1150), Example 16.1" topic="CMOS 邏輯電路">

**中文題幹：** 合成一組實現布林函數 $Y = \overline{A + B(C + D)}$ 的 CMOS 邏輯電路（分別構建下拉網路 PDN 與上拉網路 PUN）。

**Original (EN):** Example 16.1 Synthesize a CMOS logic circuit that implements the Boolean function $Y = \overline{A + B(C + D)}$.

<template #solution>

PDN：$A$ 與 $[B \text{ 串聯 } (C \parallel D)]$ 並聯。PUN：$A$ 與 $[B \parallel (C \text{ 串聯 } D)]$ 串聯。詳解見課本 p.1120–1121。

</template>
</PracticeCard>

<PracticeCard id="elec-ch16-example-16-2" title="Example 16.2｜電阻負載 MOS 反相器靜態特性分析" type="example" source="Sedra/Smith 8e p.1128 (PDF 1158), Example 16.2" topic="數位邏輯反相器">

**中文題幹：** 對 Fig. 16.12(a) 的簡單電阻負載 MOS 反相器：(a) 忽略通道長度調變（$\lambda = 0$），推導 $V_{OH}$、$V_{OL}$、$V_{IL}$、$V_{IH}$ 與 $V_M$ 的表示式，並以 $V_{DD}$、$V_t$ 與 $V_x = 1/(k_n R_D)$ 表示；(b) 說明 $V_x$ 如何作為設計參數，求使 $V_M = V_{DD}/2$ 的 $V_x$ 值；(c) 計算各項參數與反相器性能的數值結果。

**Original (EN):** Example 16.2 For the resistively loaded MOS inverter (Fig. 16.12a): (a) neglecting $\lambda$, derive expressions for $V_{OH}$, $V_{OL}$, $V_{IL}$, $V_{IH}$, and $V_M$ in terms of $V_{DD}$, $V_t$, and $k_n R_D = 1/V_x$; (b) find $V_x$ for $V_M = V_{DD}/2$; (c) compute numerical values for the inverter parameters.

<template #solution>

詳解見課本 p.1128–1130。

</template>
</PracticeCard>

<PracticeCard id="elec-ch16-example-16-3" title="Example 16.3｜CMOS 反相器靜態特性與設計" type="example" source="Sedra/Smith 8e p.1140 (PDF 1170), Example 16.3" topic="CMOS 反相器">

**中文題幹：** 考慮以 $65\text{-nm}$ 製程製作的 CMOS 反相器：$V_{DD} = 1.0\,\text{V}$、$V_{tn} = |V_{tp}| = 0.35\,\text{V}$、$\mu_n = 5.4 \mu_p$、$\mu_n C_{ox} = 540\,\mu\text{A/V}^2$，且 $L = 65\,\text{nm}$、$(W/L)_n = 1.5$。(a) 求使 $V_M = V_{DD}/2 = 0.5\,\text{V}$ 的 $W_p$ 與矽面積；(b) 對匹配情況求 $V_{OH}$、$V_{OL}$、$V_{IH}$、$V_{IL}$、$NM_L$ 與 $NM_H$，並求在 $v_I = V_{IH}$ 與 $v_I = V_{IL}$ 時的最壞情況輸出位準。

**Original (EN):** Example 16.3 For a $65\text{-nm}$ CMOS inverter ($V_{DD} = 1.0\,\text{V}$, $V_{tn} = |V_{tp}| = 0.35\,\text{V}$, $\mu_n = 5.4\mu_p$, $\mu_n C_{ox} = 540\,\mu\text{A/V}^2$, $L = 65\,\text{nm}$, $(W/L)_n = 1.5$): (a) find $W_p$ for $V_M = 0.5\,\text{V}$ and the silicon area; (b) find $V_{OH}$, $V_{OL}$, $V_{IH}$, $V_{IL}$, $NM_L$, $NM_H$, and worst-case $V_{OL}$ and $V_{OH}$.

<template #solution>

詳解見課本 p.1140–1141。

</template>
</PracticeCard>
