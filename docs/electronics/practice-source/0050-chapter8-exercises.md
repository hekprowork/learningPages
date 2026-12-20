# 第八章 章內練習題（Exercises）

<PracticeProgress total="16" prefix="elec-ch8-exercise-" />

> 本頁依 Sedra & Smith《Microelectronic Circuits》第 8 版第八章（Building Blocks of Integrated-Circuit Amplifiers）各節 `EXERCISE(S)` 區塊整理，提供繁體中文與英文雙語題幹與課本參考答案（`Ans.`）。

<PracticeCard id="elec-ch8-exercise-8-1" title="Exercise D8.1｜降低 MOS 電流源輸出變動率" type="exercise" source="Sedra/Smith 8e p.506 (PDF 536), Exercise D8.1" topic="IC 偏壓與電流鏡">

**中文題幹：** 在 Example 8.1 的電流源電路中，要求當輸出電壓變化 $\Delta V_O = 1\,\text{V}$ 時，對應的輸出電流變化 $\Delta I_O$ 降至 $I_O$ 的 $1\%$。假設 $Q_1$ 與 $Q_2$ 維持匹配，應將兩者的元件尺寸調整為何？

**Original (EN):** D8.1 In the current source of Example 8.1, it is required to reduce the change in output current, $\Delta I_O$, corresponding to a change in output voltage, $\Delta V_O$, of $1\,\text{V}$ to $1\%$ of $I_O$. What should the dimensions of $Q_1$ and $Q_2$ be changed to? Assume that $Q_1$ and $Q_2$ are to remain matched.

![Figure 8.1（Example 8.1）](../assets/images/ch8-fig-8-1.png)

<template #solution>

課本參考答案（Ans.）：$L = 5\,\mu\text{m}$；$W = 50\,\mu\text{m}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch8-exercise-8-2" title="Exercise D8.2｜MOS 電流轉向電路尺寸設計" type="exercise" source="Sedra/Smith 8e p.509 (PDF 539), Exercise D8.2" topic="IC 偏壓與電流鏡">

**中文題幹：** 在 Fig. 8.4 的電流轉向電路中，設 $V_{DD} = V_{SS} = 1.5\,\text{V}$、$V_{tn} = 0.6\,\text{V}$、$V_{tp} = -0.6\,\text{V}$，所有通道長度皆為 $1\,\mu\text{m}$，$k'_n = 200\,\mu\text{A/V}^2$、$k'_p = 80\,\mu\text{A/V}^2$ 且 $\lambda = 0$。若 $I_{\text{REF}} = 10\,\mu\text{A}$，求所有電晶體的寬度以獲得 $I_2 = 60\,\mu\text{A}$、$I_3 = 20\,\mu\text{A}$ 與 $I_5 = 80\,\mu\text{A}$；且 $Q_2$ 汲極電壓須可降至負電源以上 $0.2\,\text{V}$，$Q_5$ 汲極電壓須可升至正電源以下 $0.2\,\text{V}$。

**Original (EN):** D8.2 For the circuit of Fig. 8.4, let $V_{DD} = V_{SS} = 1.5\,\text{V}$, $V_{tn} = 0.6\,\text{V}$, $V_{tp} = -0.6\,\text{V}$, all channel lengths $= 1\,\mu\text{m}$, $k'_n = 200\,\mu\text{A/V}^2$, $k'_p = 80\,\mu\text{A/V}^2$, and $\lambda = 0$. For $I_{\text{REF}} = 10\,\mu\text{A}$, find the widths of all transistors to obtain $I_2 = 60\,\mu\text{A}$, $I_3 = 20\,\mu\text{A}$, and $I_5 = 80\,\mu\text{A}$. The voltage at the drain of $Q_2$ must be allowed to go down to within $0.2\,\text{V}$ of the negative supply, and the voltage at the drain of $Q_5$ must be allowed to go up to within $0.2\,\text{V}$ of the positive supply.

![Figure 8.4](../assets/images/ch8-fig-8-4.png)

<template #solution>

課本參考答案（Ans.）：$W_1 = 2.5\,\mu\text{m}$；$W_2 = 15\,\mu\text{m}$；$W_3 = 5\,\mu\text{m}$；$W_4 = 12.5\,\mu\text{m}$；$W_5 = 50\,\mu\text{m}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch8-exercise-8-4" title="Exercise D8.4｜基本 BJT 電流源設計" type="exercise" source="Sedra/Smith 8e p.512 (PDF 542), Exercise D8.4" topic="IC 偏壓與電流鏡">

**中文題幹：** 假設可用 BJT 的飽和電流 $I_S = 10^{-15}\,\text{A}$、$\beta = 100$、$V_A = 50\,\text{V}$，設計 Fig. 8.9 電流源電路於 $V_O = 2\,\text{V}$ 時提供 $I_O = 0.5\,\text{mA}$，電源 $V_{CC} = 5\,\text{V}$。求 $I_{\text{REF}}$、$R$ 與 $V_{O\min}$，並求 $V_O = 5\,\text{V}$ 時的輸出電流。

**Original (EN):** D8.4 Assuming the availability of BJTs with scale currents $I_S = 10^{-15}\,\text{A}$, $\beta = 100$, and $V_A = 50\,\text{V}$, design the current-source circuit of Fig. 8.9 to provide an output current $I_O = 0.5\,\text{mA}$ at $V_O = 2\,\text{V}$. The power supply $V_{CC} = 5\,\text{V}$. Give the values of $I_{\text{REF}}$, $R$, and $V_{O\min}$. Also, find $I_O$ at $V_O = 5\,\text{V}$.

![Figure 8.9](../assets/images/ch8-fig-8-9.png)

<template #solution>

課本參考答案（Ans.）：$0.497\,\text{mA}$；$8.71\,\text{k}\Omega$；$0.3\,\text{V}$；$0.53\,\text{mA}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch8-exercise-8-5" title="Exercise 8.5｜N 輸出 BJT 電流鏡證明" type="exercise" source="Sedra/Smith 8e p.514 (PDF 544), Exercise 8.5" topic="IC 偏壓與電流鏡">

**中文題幹：** Fig. E8.5 顯示一個 $N$ 輸出的電流鏡。假設所有電晶體匹配且具有有限 $\beta$，並忽略有限輸出電阻效應，證明各輸出電流滿足：

$$
I_1 = I_2 = \cdots = I_N = \frac{I_{\text{REF}}}{1 + (N+1)/\beta}
$$

**Original (EN):** 8.5 Figure E8.5 shows an $N$-output current mirror. Assuming that all transistors are matched and have finite $\beta$ and ignoring the effect of finite output resistances, show that $I_1 = I_2 = \cdots = I_N = \dfrac{I_{\text{REF}}}{1 + (N+1)/\beta}$.

![Figure E8.5](../assets/images/ch8-fig-e8-5.png)

</PracticeCard>

<PracticeCard id="elec-ch8-exercise-8-6" title="Exercise D8.6｜MOS 電流鏡輸入／輸出電阻與誤差" type="exercise" source="Sedra/Smith 8e p.518 (PDF 548), Exercise D8.6" topic="IC 偏壓與電流鏡">

**中文題幹：** Fig. 8.12(a) 電流鏡中的 MOSFET 通道長度相等，$\mu_n C_{ox} = 400\,\mu\text{A/V}^2$、$V'_A = 20\,\text{V}/\mu\text{m}$。若輸入偏壓電流為 $100\,\mu\text{A}$，求 $W_1$、$W_2$、$L_1$ 與 $L_2$，使理想短路電流增益為 $5\,\text{A/A}$、輸入電阻為 $1\,\text{k}\Omega$、輸出電阻為 $40\,\text{k}\Omega$。預期的電流轉換比百分比誤差為何？

**Original (EN):** D8.6 The MOSFETs in the current mirror of Fig. 8.12(a) have equal channel lengths, $\mu_n C_{ox} = 400\,\mu\text{A/V}^2$, and $V'_A = 20\,\text{V}/\mu\text{m}$. If the input bias current is $100\,\mu\text{A}$, find $W_1$, $W_2$, $L_1$, and $L_2$ to obtain a short-circuit current gain that is ideally $5\,\text{A/A}$, an input resistance of $1\,\text{k}\Omega$, and an output resistance of $40\,\text{k}\Omega$. What is the expected percentage error in the current transfer ratio?

![Figure 8.12](../assets/images/ch8-fig-8-12.png)

<template #solution>

課本參考答案（Ans.）：$12.5\,\mu\text{m}$；$62.5\,\mu\text{m}$；$1\,\mu\text{m}$；$1\,\mu\text{m}$；$-0.5\%$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch8-exercise-8-7" title="Exercise 8.7｜0.18-μm NMOS 內稟增益隨電流變化" type="exercise" source="Sedra/Smith 8e p.523 (PDF 553), Exercise 8.7" topic="基本增益單元">

**中文題幹：** 某共源極（CS）放大器採用 $L = 0.36\,\mu\text{m}$、$W/L = 10$ 的 NMOS 電晶體，製程為 $0.18\,\mu\text{m}$ CMOS，參數為 $\mu_n C_{ox} = 387\,\mu\text{A/V}^2$、$V'_A = 5\,\text{V}/\mu\text{m}$。分別求 $I_D = 10\,\mu\text{A}$、$100\,\mu\text{A}$ 與 $1\,\text{mA}$ 時的 $g_m$ 與 $A_0$。

**Original (EN):** 8.7 A CS amplifier utilizes an NMOS transistor with $L = 0.36\,\mu\text{m}$ and $W/L = 10$; it was fabricated in a $0.18\,\mu\text{m}$ CMOS process for which $\mu_n C_{ox} = 387\,\mu\text{A/V}^2$ and $V'_A = 5\,\text{V}/\mu\text{m}$. Find the values of $g_m$ and $A_0$ obtained at $I_D = 10\,\mu\text{A}$, $100\,\mu\text{A}$, and $1\,\text{mA}$.

<template #solution>

課本參考答案（Ans.）：$0.28\,\text{mA/V},\ 50\,\text{V/V}$；$0.88\,\text{mA/V},\ 15.8\,\text{V/V}$；$2.78\,\text{mA/V},\ 5\,\text{V/V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch8-exercise-8-8" title="Exercise 8.8｜主動負載 CMOS CS 放大器" type="exercise" source="Sedra/Smith 8e p.527 (PDF 557), Exercise 8.8" topic="基本增益單元">

**中文題幹：** Fig. 8.16(a) 的 CMOS 共源極放大器以 $0.18\,\mu\text{m}$ 製程製作，所有電晶體尺寸皆為 $W/L = 7.2\,\mu\text{m}/0.36\,\mu\text{m}$，$k'_n = 387\,\mu\text{A/V}^2$、$k'_p = 86\,\mu\text{A/V}^2$、$I_{\text{REF}} = 100\,\mu\text{A}$、$V'_{An} = 5\,\text{V}/\mu\text{m}$、$|V'_{Ap}| = 6\,\text{V}/\mu\text{m}$。求 $g_{m1}$、$r_{o1}$、$r_{o2}$ 與電壓增益。

**Original (EN):** 8.8 A CMOS common-source amplifier such as that in Fig. 8.16(a), fabricated in a $0.18\,\mu\text{m}$ technology, has $W/L = 7.2\,\mu\text{m}/0.36\,\mu\text{m}$ for all transistors, $k'_n = 387\,\mu\text{A/V}^2$, $k'_p = 86\,\mu\text{A/V}^2$, $I_{\text{REF}} = 100\,\mu\text{A}$, $V'_{An} = 5\,\text{V}/\mu\text{m}$, and $|V'_{Ap}| = 6\,\text{V}/\mu\text{m}$. Find $g_{m1}$, $r_{o1}$, $r_{o2}$, and the voltage gain.

![Figure 8.16](../assets/images/ch8-fig-8-16.png)

<template #solution>

課本參考答案（Ans.）：$1.24\,\text{mA/V}$；$18\,\text{k}\Omega$；$21.6\,\text{k}\Omega$；$-12.2\,\text{V/V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch8-exercise-8-9" title="Exercise 8.9｜主動負載 CE 放大器" type="exercise" source="Sedra/Smith 8e p.527 (PDF 557), Exercise 8.9" topic="基本增益單元">

**中文題幹：** 考慮以 pnp 電晶體實作恆流源 $I$ 的主動負載共射極（CE）放大器。設 $I = 0.1\,\text{mA}$、npn 與 pnp 的 $|V_A| = 50\,\text{V}$ 且 $\beta = 100$。求 $R_{\text{in}}$、各電晶體之 $r_o$、$g_m$、$A_0$ 與放大器電壓增益。

**Original (EN):** 8.9 Consider the active-loaded CE amplifier when the constant-current source $I$ is implemented with a pnp transistor. Let $I = 0.1\,\text{mA}$, $|V_A| = 50\,\text{V}$ (for both the npn and the pnp transistors), and $\beta = 100$. Find $R_{\text{in}}$, $r_o$ (for each transistor), $g_m$, $A_0$, and the amplifier voltage gain.

<template #solution>

課本參考答案（Ans.）：$25\,\text{k}\Omega$；$0.5\,\text{M}\Omega$；$4\,\text{mA/V}$；$2000\,\text{V/V}$；$-1000\,\text{V/V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch8-exercise-8-14" title="Exercise 8.14｜源極退化 CS 放大器開路與負載增益" type="exercise" source="Sedra/Smith 8e p.535 (PDF 565), Exercise 8.14" topic="共閘與共基放大器">

**中文題幹：** 已知源極退化（source degeneration）會使 CS 放大器的轉導由 $g_m$ 降至約 $g_m / (1 + g_m R_s)$，並將輸出電阻提高約相同倍率，則開路電壓增益 $A_{vo}$ 會如何變化？當輸出接上負載電阻 $R_L$ 時，求 $A_v$ 的表示式。

**Original (EN):** 8.14 Given that source degeneration reduces the transconductance of a CS amplifier from $g_m$ to approximately $g_m / (1 + g_m R_s)$ and increases its output resistance by approximately the same factor, what happens to the open-circuit voltage gain $A_{vo}$? Now, find an expression for $A_v$ when a load resistance $R_L$ is connected to the output.

<template #solution>

課本參考答案（Ans.）：$A_{vo}$ 維持不變於 $-g_m r_o$（量值 $g_m r_o$）；$A_v = \dfrac{-g_m r_o R_L}{R_L + (1 + g_m R_s) r_o}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch8-exercise-8-18" title="Exercise 8.18｜射極退化 CE 放大器輸出電阻" type="exercise" source="Sedra/Smith 8e p.539 (PDF 569), Exercise 8.18" topic="共閘與共基放大器">

**中文題幹：** 某共射極（CE）放大器偏壓於 $I_C = 0.1\,\text{mA}$，射極串接 $1\,\text{k}\Omega$ 電阻。設 $\beta = 100$、$V_A = 20\,\text{V}$。求此輸出電阻，以及不含退化電阻時的輸出電阻。

**Original (EN):** 8.18 Find the output resistance of a CE amplifier biased at $I_C = 0.1\,\text{mA}$ and having a resistance of $1\,\text{k}\Omega$ connected in its emitter. Let $\beta = 100$ and $V_A = 20\,\text{V}$. What is the value of the output resistance without degeneration?

<template #solution>

課本參考答案（Ans.）：$1\,\text{M}\Omega$；$200\,\text{k}\Omega$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch8-exercise-8-19" title="Exercise D8.19｜疊接電流源通道長度減半的影響" type="exercise" source="Sedra/Smith 8e p.545 (PDF 575), Exercise D8.19" topic="疊接放大器">

**中文題幹：** 若將 Example 8.4 中 $Q_3$ 與 $Q_4$ 的 $L$ 減半，同時調整 $W/L$ 以維持 $I_D$ 與 $V_{OV}$ 不變，求新的 $R_o$ 與 $W/L$。（提示：計算所需 $W/L$ 時須注意 $|V_A|$ 已改變。）

**Original (EN):** D8.19 If in Example 8.4, $L$ of each of $Q_3$ and $Q_4$ is halved while $W/L$ is changed to allow $I_D$ and $V_{OV}$ to remain unchanged, find the new values of $R_o$ and $W/L$. [Hint: In computing the required $(W/L)$, note that $|V_A|$ has changed.]

![Figure 8.30（Example 8.4）](../assets/images/ch8-fig-8-30.png)

<template #solution>

課本參考答案（Ans.）：$126\,\text{k}\Omega$；$20.3$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch8-exercise-8-20" title="Exercise 8.20｜CMOS 疊接放大器過驅電壓與輸出擺幅" type="exercise" source="Sedra/Smith 8e p.545 (PDF 575), Exercise 8.20" topic="疊接放大器">

**中文題幹：** 考慮 Fig. 8.31 疊接放大器，輸入直流分量 $V_I = 0.7\,\text{V}$，$V_{G2} = 1.0\,\text{V}$、$V_{G3} = 0.8\,\text{V}$、$V_{G4} = 1.1\,\text{V}$、$V_{DD} = 1.8\,\text{V}$。若所有元件匹配（$k_{n1} = k_{n2} = k_{p3} = k_{p4}$）且 $|V_t| = 0.5\,\text{V}$，求四顆電晶體的操作過驅電壓與允許的輸出電壓範圍。

**Original (EN):** 8.20 Consider the cascode amplifier of Fig. 8.31 with the dc component at the input, $V_I = 0.7\,\text{V}$, $V_{G2} = 1.0\,\text{V}$, $V_{G3} = 0.8\,\text{V}$, $V_{G4} = 1.1\,\text{V}$, and $V_{DD} = 1.8\,\text{V}$. If all devices are matched (i.e., if $k_{n1} = k_{n2} = k_{p3} = k_{p4}$) and have equal $|V_t|$ of $0.5\,\text{V}$, what is the overdrive voltage at which the four transistors are operating? What is the allowable voltage range at the output?

![Figure 8.31](../assets/images/ch8-fig-8-31.png)

<template #solution>

課本參考答案（Ans.）：$0.2\,\text{V}$；$0.5\,\text{V}$ 至 $1.3\,\text{V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch8-exercise-8-21" title="Exercise 8.21｜CMOS 疊接放大器輸出電阻與增益" type="exercise" source="Sedra/Smith 8e p.545 (PDF 575), Exercise 8.21" topic="疊接放大器">

**中文題幹：** Fig. 8.31 的疊接放大器操作於 $0.2\,\text{mA}$，所有元件的 $|V_{OV}| = 0.2\,\text{V}$ 且 $|V_A| = 2\,\text{V}$。求 $g_{m1}$、放大器輸出電阻 $R_{on}$、電流源輸出電阻 $R_{op}$、整體輸出電阻與實現的電壓增益。

**Original (EN):** 8.21 The cascode amplifier in Fig. 8.31 is operated at a current of $0.2\,\text{mA}$ with all devices operating at $|V_{OV}| = 0.2\,\text{V}$. All devices have $|V_A| = 2\,\text{V}$. Find $g_{m1}$, the output resistance of the amplifier, $R_{on}$, and the output resistance of the current source, $R_{op}$. Also find the overall output resistance and the voltage gain realized.

![Figure 8.31](../assets/images/ch8-fig-8-31.png)

<template #solution>

課本參考答案（Ans.）：$2\,\text{mA/V}$；$200\,\text{k}\Omega,\ 200\,\text{k}\Omega$；$100\,\text{k}\Omega$；$-200\,\text{V/V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch8-exercise-8-23" title="Exercise 8.23｜BJT 疊接放大器最大電壓增益表示式" type="exercise" source="Sedra/Smith 8e p.549 (PDF 579), Exercise 8.23" topic="疊接放大器">

**中文題幹：** 求 Fig. 8.34 的 BJT 疊接放大器所能達成的最大電壓增益表示式。

**Original (EN):** 8.23 Find an expression for the maximum voltage gain achieved in the amplifier of Fig. 8.34.

![Figure 8.34](../assets/images/ch8-fig-8-34.png)

<template #solution>

課本參考答案（Ans.）：$|A_{v,\max}| = g_{m1}\bigl(\beta_2 r_{o2} \parallel \beta_3 r_{o3}\bigr)$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch8-exercise-8-24" title="Exercise 8.24｜BJT 疊接放大器數值分析" type="exercise" source="Sedra/Smith 8e p.549 (PDF 579), Exercise 8.24" topic="疊接放大器">

**中文題幹：** Fig. 8.34 的 BJT 疊接放大器偏壓於 $0.2\,\text{mA}$。假設 npn 電晶體 $\beta = 100$、$V_A = 5\,\text{V}$，pnp 電晶體 $\beta = 50$、$|V_A| = 4\,\text{V}$。求 $R_{on}$、$R_{op}$ 與 $A_v$，並利用 Exercise 8.23 結果求最大可達增益。

**Original (EN):** 8.24 Consider the BJT cascode amplifier of Fig. 8.34 when biased at a current of $0.2\,\text{mA}$. Assuming that npn transistors have $\beta = 100$ and $V_A = 5\,\text{V}$ and that pnp transistors have $\beta = 50$ and $|V_A| = 4\,\text{V}$, find $R_{on}$, $R_{op}$, and $A_v$. Use the result of Exercise 8.23 to determine the maximum achievable gain.

![Figure 8.34](../assets/images/ch8-fig-8-34.png)

<template #solution>

課本參考答案（Ans.）：$1.67\,\text{M}\Omega$；$0.762\,\text{M}\Omega$；$-4186\,\text{V/V}$；$-5714\,\text{V/V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch8-exercise-8-27" title="Exercise 8.27｜Wilson 與基本 BJT 電流鏡比較" type="exercise" source="Sedra/Smith 8e p.556 (PDF 586), Exercise 8.27" topic="改良型電流鏡">

**中文題幹：** 設 $\beta = 100$、$r_o = 100\,\text{k}\Omega$，評估有限 $\beta$ 造成的電流轉換比誤差與輸出電阻，並比較 Wilson 電流鏡與基本電流鏡。

**Original (EN):** 8.27 For $\beta = 100$ and $r_o = 100\,\text{k}\Omega$, contrast the Wilson mirror and the simple mirror by evaluating the current transfer-ratio error due to finite $\beta$, and the output resistance.

<template #solution>

課本參考答案（Ans.）：電流轉換比誤差：Wilson 為 $0.02\%$，基本電流鏡為 $2\%$；輸出電阻：Wilson 為 $5\,\text{M}\Omega$，基本電流鏡為 $100\,\text{k}\Omega$。

</template>
</PracticeCard>
