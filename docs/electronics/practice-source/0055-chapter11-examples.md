# 第十一章 例題與影片例題（Examples & Video Examples）

<PracticeProgress total="16" prefix="elec-ch11-example-" />

> 本頁依 Sedra & Smith《Microelectronic Circuits》第 8 版第十一章（Feedback）整理，收錄 12 道正文例題（Examples 11.1–11.12）與 4 道影片例題（Video Examples VE11.1–VE11.4），提供繁體中文與英文雙語題幹。

<PracticeCard id="elec-ch11-example-11-1" title="Example 11.1｜非反相運算放大器回授迴路" type="example" source="Sedra/Smith 8e p.787 (PDF 817), Example 11.1" topic="基本回授概念">

**中文題幹：** Fig. 11.4(a) 的非反相運算放大器組態直接實作了 Fig. 11.1 的回授迴路。(a) 假設運算放大器輸入電阻無限大、輸出電阻為零，求回授因子 $\beta$ 與理想閉迴路增益 $A_f$。(b) 求達成理想閉迴路增益 $10\,\text{V/V}$ 所需的 $\beta$ 與 $R_2/R_1$。(c) 若開迴路增益 $A = 10^4\,\text{V/V}$，求迴路增益、回授量、實際 $A_f$ 與其相對理想值的百分比誤差。

**Original (EN):** Example 11.1 For the noninverting op-amp configuration (Fig. 11.4(a)): (a) assume ideal $R_i = \infty, R_o = 0$, find $\beta$ and ideal $A_f$; (b) find $\beta$ and $R_2/R_1$ for ideal $A_f = 10\,\text{V/V}$; (c) if $A = 10^4\,\text{V/V}$, find loop gain, amount of feedback, actual $A_f$, and percentage deviation.

<template #solution>

詳解見課本 p.787–789。

</template>
</PracticeCard>

<PracticeCard id="elec-ch11-example-11-2" title="Example 11.2｜負回授線性化放大器轉移特性" type="example" source="Sedra/Smith 8e p.793 (PDF 823), Example 11.2" topic="負回授優點">

**中文題幹：** 已知可用放大器的電壓轉移特性如 Fig. 11.7(a) 所示，設計一組總增益為 $200\,\text{V/V}$ 且在輸入訊號高達 $5\,\text{mV}$ 時仍維持線性轉移特性的放大器。

**Original (EN):** Example 11.2 Given amplifiers with the voltage transfer characteristic of Fig. 11.7(a), design an amplifier with a gain of $200\,\text{V/V}$ and a linear transfer characteristic for input signals up to $5\,\text{mV}$.

<template #solution>

將一級增益 $100$ 的放大器與另一級施以負回授（閉迴路增益 $2$）的放大器級聯。詳解見課本 p.793–794。

</template>
</PracticeCard>

<PracticeCard id="elec-ch11-example-11-3" title="Example 11.3｜MOS 串並回授電壓放大器迴路增益" type="example" source="Sedra/Smith 8e p.799 (PDF 829), Example 11.3" topic="串並回授">

**中文題幹：** 對 Fig. 11.9(b) 的串並回授放大器（忽略 MOSFET 之 $r_o$）：(a) 求 $\beta$ 與理想閉迴路增益 $A_f$；(b) 求理想閉迴路增益為 $10\,\text{V/V}$ 所需的 $R_2/R_1$（若 $R_1 = 1\,\text{k}\Omega$，求 $R_2$）；(c) 求迴路增益 $A\beta$；(d) 若 $g_{m1} = g_{m2} = 4\,\text{mA/V}$、$R_{D1} = R_{D2} = 10\,\text{k}\Omega$，求 $A\beta$、$A$ 與 $A_f$。

**Original (EN):** Example 11.3 For the series–shunt feedback amplifier of Fig. 11.9(b) (neglect $r_o$): (a) find $\beta$ and ideal $A_f$; (b) find $R_2/R_1$ for ideal $A_f = 10\,\text{V/V}$ (and $R_2$ for $R_1 = 1\,\text{k}\Omega$); (c) find $A\beta$; (d) for $g_{m1} = g_{m2} = 4\,\text{mA/V}$ and $R_{D1} = R_{D2} = 10\,\text{k}\Omega$, find $A\beta$, $A$, and $A_f$.

<template #solution>

詳解見課本 p.799–801。

</template>
</PracticeCard>

<PracticeCard id="elec-ch11-example-11-4" title="Example 11.4｜含輸入輸出電阻之非反相運算放大器回授分析" type="example" source="Sedra/Smith 8e p.801 (PDF 831), Example 11.4" topic="串並回授">

**中文題幹：** Fig. 11.13(a) 串並回授放大器的運算放大器具有輸入電阻 $R_{id}$、開路電壓增益 $\mu$ 與輸出電阻 $r_o$。求 $\beta$、理想 $A_f = V_o/V_s$ 與迴路增益 $A\beta$。對 $\mu = 10^4\,\text{V/V}$、$R_{id} = 100\,\text{k}\Omega$、$r_o = 1\,\text{k}\Omega$、$R_L = 2\,\text{k}\Omega$、$R_1 = 1\,\text{k}\Omega$、$R_2 = 100\,\text{k}\Omega$、$R_s = 10\,\text{k}\Omega$ 求數值。

**Original (EN):** Example 11.4 In Fig. 11.13(a), the op amp has $R_{id}$, $\mu$, and $r_o$. Find $\beta$, ideal $A_f = V_o/V_s$, and $A\beta$. Evaluate for $\mu = 10^4\,\text{V/V}$, $R_{id} = 100\,\text{k}\Omega$, $r_o = 1\,\text{k}\Omega$, $R_L = 2\,\text{k}\Omega$, $R_1 = 1\,\text{k}\Omega$, $R_2 = 100\,\text{k}\Omega$, and $R_s = 10\,\text{k}\Omega$.

<template #solution>

詳解見課本 p.801–802。

</template>
</PracticeCard>

<PracticeCard id="elec-ch11-example-ve-11-1" title="Video Example VE11.1｜三級 MOS 回授放大器設計" type="example" source="Sedra/Smith 8e p.803 (PDF 833), Video Example VE11.1" topic="串並回授">

**中文題幹：** Fig. VE11.1 為三級串並回授放大器（feedback triple），三顆 MOSFET 皆偏壓於 $g_m = 5\,\text{mA/V}$（忽略 $r_o$）。(a) 選擇 $R_F$ 使理想閉迴路增益為 $10\,\text{V/V}$；(b) 求迴路增益 $A\beta$ 與實際 $A_f$，以及相對理想值的百分比誤差。

**Original (EN):** Video Example VE11.1 Figure VE11.1 shows a series–shunt feedback triple with all three MOSFETs biased at $g_m = 5\,\text{mA/V}$ (neglect $r_o$). (a) Select $R_F$ for ideal $A_f = 10\,\text{V/V}$. (b) Determine $A\beta$, actual $A_f$, and percentage deviation.

</PracticeCard>

<PracticeCard id="elec-ch11-example-11-5" title="Example 11.5｜以系統化回授法分析非反相運算放大器" type="example" source="Sedra/Smith 8e p.810 (PDF 840), Example 11.5" topic="串並回授系統分析">

**中文題幹：** 對 Fig. 11.17(a) 的非反相運算放大器組態，考慮運算放大器的有限 $R_{id}$ 與非零 $r_o$，使用系統化回授分析法求 $A$、$\beta$、理想與實際的 $A_f$、輸入電阻 $R_{\text{in}}$ 與輸出電阻 $R_{\text{out}}$。

**Original (EN):** Example 11.5 Analyze the noninverting op-amp configuration (Fig. 11.17(a)) using the systematic feedback method taking both $R_{id}$ and $r_o$ into account. Find $A$, $\beta$, ideal and actual $A_f$, $R_{\text{in}}$, and $R_{\text{out}}$.

<template #solution>

詳解見課本 p.810–813。

</template>
</PracticeCard>

<PracticeCard id="elec-ch11-example-11-6" title="Example 11.6｜以系統化回授法分析雙 MOSFET 串並回授放大器" type="example" source="Sedra/Smith 8e p.813 (PDF 843), Example 11.6" topic="串並回授系統分析">

**中文題幹：** 對 Example 11.3 的雙 MOSFET 串並回授放大器（Fig. 11.18(a)），改用系統化回授分析程序求電壓增益 $V_o/V_s$、輸入電阻 $R_{\text{in}}$ 與輸出電阻 $R_{\text{out}}$，並與 Example 11.3 的結果比較。

**Original (EN):** Example 11.6 Reanalyze the series–shunt feedback amplifier of Fig. 11.18(a) (same as Example 11.3) using the systematic feedback procedure to find $V_o/V_s$, $R_{\text{in}}$, and $R_{\text{out}}$, and compare with Example 11.3.

<template #solution>

詳解見課本 p.813–815。

</template>
</PracticeCard>

<PracticeCard id="elec-ch11-example-ve-11-2" title="Video Example VE11.2｜電流鏡負載差動放大器串並回授設計" type="example" source="Sedra/Smith 8e p.815 (PDF 845), Video Example VE11.2" topic="串並回授系統分析">

**中文題幹：** 處理 Fig. VE11.2 的串並回授放大器：電流鏡負載差動放大器搭配分壓回授網路 $(R_1, R_2)$，滿足 $R_1 + R_2 = 1\,\text{M}\Omega$，元件操作於 $|V_{OV}| = 0.2\,\text{V}$ 且 $|V_A| = 5\,\text{V}$，輸入訊號源直流分量為零。

**Original (EN):** Video Example VE 11.2 Design and analyze the series–shunt feedback amplifier of Fig. VE11.2 with $R_1 + R_2 = 1\,\text{M}\Omega$, $|V_{OV}| = 0.2\,\text{V}$, $|V_A| = 5\,\text{V}$, and zero dc input component.

</PracticeCard>

<PracticeCard id="elec-ch11-example-11-7" title="Example 11.7｜串串回授轉導放大器（Op Amp + MOSFET）" type="example" source="Sedra/Smith 8e p.822 (PDF 852), Example 11.7" topic="串串回授">

**中文題幹：** Fig. 11.23(a) 顯示由運算放大器與 NMOS 電晶體構成的串串回授轉導放大器，透過回授電阻 $R_F$ 感測輸出電流 $I_o$ 並回授電壓至輸入端相減。利用系統化回授分析法分析 $A$、$\beta$、$A_f$、$R_{\text{in}}$ 與 $R_{\text{out}}$。

**Original (EN):** Example 11.7 Analyze the series–series feedback transconductance amplifier of Fig. 11.23(a) using an op amp and an NMOS transistor with feedback resistor $R_F$.

<template #solution>

詳解見課本 p.822–825。

</template>
</PracticeCard>

<PracticeCard id="elec-ch11-example-11-8" title="Example 11.8｜BJT 三級串串回授轉導放大器（MC1553）" type="example" source="Sedra/Smith 8e p.825 (PDF 855), Example 11.8" topic="串串回授">

**中文題幹：** 分析 Fig. 11.24(a) 的三級 BJT 串串回授轉導放大器（MC1553 之部分電路），由 $R_{E1}$、$R_F$、$R_{E2}$ 組成回授網路並感測 $Q_3$ 的射極電流 $I_{e3}$ 作為輸出量。

**Original (EN):** Example 11.8 Analyze the BJT feedback triple transconductance amplifier (part of MC1553) in Fig. 11.24(a) with series–series feedback formed by $R_{E1}$, $R_F$, and $R_{E2}$.

<template #solution>

詳解見課本 p.825–830。

</template>
</PracticeCard>

<PracticeCard id="elec-ch11-example-ve-11-3" title="Video Example VE11.3｜回授轉導放大器設計與系統分析" type="example" source="Sedra/Smith 8e p.830 (PDF 860), Video Example VE11.3" topic="串串回授">

**中文題幹：** Fig. P11.45(a) 的回授轉導放大器使用高輸入電阻、增益 $\mu$ 的差動電壓放大器與 $g_m = 4\,\text{mA/V}$、$r_o = 25\,\text{k}\Omega$ 的 MOSFET。設計使其理想閉迴路轉導為 $5\,\text{mA/V}$ 且輸出電阻 $R_{\text{out}} = 4\,\text{M}\Omega$，求所需的 $R_F$、$\mu$ 與實際閉迴路轉導。

**Original (EN):** Video Example VE 11.3 Design the feedback transconductance amplifier of Fig. P11.45(a) ($g_m = 4\,\text{mA/V}$, $r_o = 25\,\text{k}\Omega$) for ideal closed-loop transconductance $5\,\text{mA/V}$ and $R_{\text{out}} = 4\,\text{M}\Omega$. Find $R_F$, $\mu$, and actual closed-loop transconductance.

</PracticeCard>

<PracticeCard id="elec-ch11-example-11-9" title="Example 11.9｜並並回授轉阻放大器" type="example" source="Sedra/Smith 8e p.833 (PDF 863), Example 11.9" topic="並並回授">

**中文題幹：** 分析 Fig. 11.27(a) 的並並回授轉阻放大器：在增益 $\mu$、輸入電阻 $R_{id}$、輸出電阻 $r_o$ 的電壓放大器負回授路徑接上電阻 $R_F$。

**Original (EN):** Example 11.9 Analyze the shunt–shunt feedback transresistance amplifier of Fig. 11.27(a) with voltage amplifier $(\mu, R_{id}, r_o)$ and feedback resistor $R_F$.

<template #solution>

詳解見課本 p.833–836。

</template>
</PracticeCard>

<PracticeCard id="elec-ch11-example-11-10" title="Example 11.10｜並串回授電流放大器" type="example" source="Sedra/Smith 8e p.839 (PDF 869), Example 11.10" topic="並串回授">

**中文題幹：** 分析 Fig. 11.30(a) 的並串回授電流放大器：由反相電壓放大器 $\mu$ 級聯 MOSFET $Q$ 組成，回授網路 $(R_1, R_2)$ 感測 $Q$ 的源極電流並回授至輸入節點與 $I_s$ 混合。

**Original (EN):** Example 11.10 Analyze the shunt–series feedback current amplifier of Fig. 11.30(a) formed by cascading an inverting voltage amplifier $\mu$ with MOSFET $Q$ and feedback network $(R_1, R_2)$.

<template #solution>

詳解見課本 p.839–841。

</template>
</PracticeCard>

<PracticeCard id="elec-ch11-example-ve-11-4" title="Video Example VE11.4｜雙 NMOS 並串回授電流放大器系統分析" type="example" source="Sedra/Smith 8e p.842 (PDF 872), Video Example VE11.4" topic="並串回授">

**中文題幹：** Fig. VE11.4 回授電流放大器使用兩顆相同的 NMOS 電晶體（於 $I_D = 0.1\,\text{mA}$ 時 $V_{OV} = 0.2\,\text{V}$，$V_t = 0.5\,\text{V}$、$V_A = 10\,\text{V}$）。(a) 若 $I_s$ 無直流分量，證明 $Q_1, Q_2$ 皆操作於 $0.1\,\text{mA}$ 並求輸入直流電壓；(b) 求理想 $A_f = I_o/I_s$ 與 $\beta$；(c) 求 $g_m, r_o$；(d) 求 $A$ 電路與 $R_i, A, R_o$。

**Original (EN):** Video Example VE 11.4 For the feedback current amplifier in Fig. VE11.4 (two identical NMOS, $V_{OV} = 0.2\,\text{V}$ at $I_D = 0.1\,\text{mA}$, $V_t = 0.5\,\text{V}$, $V_A = 10\,\text{V}$): (a) show both operate at $0.1\,\text{mA}$ and find dc input voltage; (b) find ideal $A_f = I_o/I_s$ and $\beta$; (c) find $g_m, r_o$; (d) find the $A$ circuit.

</PracticeCard>

<PracticeCard id="elec-ch11-example-11-11" title="Example 11.11｜回授穩定性與臨界回授因子" type="example" source="Sedra/Smith 8e p.845–846 (PDF 875–876), Example 11.11" topic="穩定性與頻率補償">

**中文題幹：** 求特定多極點放大器在負回授下維持穩定的最大允許回授因子 $\beta_{cr}$ 與對應的最小閉迴路增益。

**Original (EN):** Example 11.11 Determine the maximum allowable feedback factor $\beta_{cr}$ and corresponding minimum closed-loop gain for stable performance.

<template #solution>

$\beta_{cr} = 0.008$；最小穩定閉迴路增益為 $\dfrac{10^3}{1 + 10^3 \times 0.008} = 111.1$。詳解見課本 p.845–846。

</template>
</PracticeCard>

<PracticeCard id="elec-ch11-example-11-12" title="Example 11.12｜運算放大器米勒補償電容設計" type="example" source="Sedra/Smith 8e p.862 (PDF 892), Example 11.12" topic="穩定性與頻率補償">

**中文題幹：** 考慮開迴路轉移函數如 Fig. 11.38 所示的運算放大器，欲進行頻率補償使其在任何電阻回授增益下（$\beta \le 1$）皆保持穩定。假設補償級參數為 $C_1 = 100\,\text{pF}$、$C_2 = 5\,\text{pF}$、$g_m = 40\,\text{mA/V}$，極點 $f_{p1}$ 與 $f_{p2}$ 分別由該級輸入與輸出電路造成，求所需的補償電容值。

**Original (EN):** Example 11.12 Compensate the op amp with open-loop transfer function of Fig. 11.38 to be stable for $\beta \le 1$, given $C_1 = 100\,\text{pF}$, $C_2 = 5\,\text{pF}$, and $g_m = 40\,\text{mA/V}$.

<template #solution>

詳解見課本 p.862–864。

</template>
</PracticeCard>
