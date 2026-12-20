# 第十一章 章內練習題（Exercises）

<PracticeProgress total="13" prefix="elec-ch11-exercise-" />

> 本頁依 Sedra & Smith《Microelectronic Circuits》第 8 版第十一章（Feedback）各節 `EXERCISE(S)` 區塊整理，提供繁體中文與英文雙語題幹與課本參考答案（`Ans.`）。

<PracticeCard id="elec-ch11-exercise-11-1" title="Exercise 11.1｜低開迴路增益非反相運算放大器回授特性" type="exercise" source="Sedra/Smith 8e p.789 (PDF 819), Exercise 11.1" topic="基本回授概念">

**中文題幹：** 對 $A = 100\,\text{V/V}$ 重做 Example 11.1 的 (b) 至 (f) 小題。

**Original (EN):** 11.1 Repeat Example 11.1 (b) to (f) for $A = 100\,\text{V/V}$.

<template #solution>

課本參考答案（Ans.）：(b) $0.1\,\text{V/V},\ 9$；(c) $10,\ 11$ 或 $20.8\,\text{dB},\ 9.091\,\text{V/V},\ -9.1\%$；(d) $0.09\,\text{V/V},\ 10.11$；(e) $10\,\text{V},\ 0.9\,\text{V},\ 0.1\,\text{V}$；(f) $2.44\%$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch11-exercise-11-3" title="Exercise 11.3｜負回授降低增益溫度敏感度" type="exercise" source="Sedra/Smith 8e p.791 (PDF 821), Exercise 11.3" topic="負回授優點">

**中文題幹：** 某放大器標稱增益 $A = 1000\,\text{V/V}$，在 $25^\circ\text{C}$ 至 $75^\circ\text{C}$ 變化時增益變動 $10\%$。若須藉由負回授將變動限制在 $0.1\%$，最大可能的閉迴路增益為何？若將三個此類回授放大器級聯，整體增益與增益變動率為何？

**Original (EN):** 11.3 An amplifier ($A = 1000\,\text{V/V}$) exhibits $10\%$ gain change from $25^\circ\text{C}$ to $75^\circ\text{C}$. To constrain change to $0.1\%$ using negative feedback, what is the largest closed-loop gain? If three are cascaded, what are overall gain and variability?

<template #solution>

課本參考答案（Ans.）：$10\,\text{V/V}$；$1000\,\text{V/V}$，最大變動率 $0.3\%$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch11-exercise-11-4" title="Exercise 11.4｜單極點回授放大器頻寬延伸" type="exercise" source="Sedra/Smith 8e p.792 (PDF 822), Exercise 11.4" topic="負回授優點">

**中文題幹：** Example 11.1 的非反相運算放大器開迴路低頻增益為 $10^4\,\text{V/V}$、單極點 $3\text{-dB}$ 頻率為 $100\,\text{Hz}$。當 $R_1 = 1\,\text{k}\Omega$、$R_2 = 9\,\text{k}\Omega$ 時，求閉迴路低頻增益與高頻 $3\text{-dB}$ 頻率。

**Original (EN):** 11.4 For the noninverting op-amp circuit of Example 11.1 with $A_0 = 10^4\,\text{V/V}$, $f_{3\text{dB}} = 100\,\text{Hz}$, $R_1 = 1\,\text{k}\Omega$, and $R_2 = 9\,\text{k}\Omega$, find closed-loop low-frequency gain and upper $3\text{-dB}$ frequency.

<template #solution>

課本參考答案（Ans.）：$9.99\,\text{V/V}$；$100.1\,\text{kHz}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch11-exercise-11-6" title="Exercise 11.6｜含 $R_{id}$ 與 $r_o$ 運算放大器閉迴路頻寬" type="exercise" source="Sedra/Smith 8e p.816 (PDF 846), Exercise 11.6" topic="串並回授系統分析">

**中文題幹：** 若 Example 11.5 中的運算放大器高頻以 $-20\,\text{dB/decade}$ 衰減且 $f_{3\text{dB}} = 1\,\text{kHz}$，求閉迴路增益 $V_o/V_s$ 的 $3\text{-dB}$ 頻率。

**Original (EN):** 11.6 If the op amp of Example 11.5 has a uniform $-20\text{-dB/decade}$ high-frequency rolloff with $f_{3\text{dB}} = 1\,\text{kHz}$, find the $3\text{-dB}$ frequency of the closed-loop gain $V_o/V_s$.

<template #solution>

課本參考答案（Ans.）：$60.1\,\text{kHz}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch11-exercise-11-9" title="Exercise D11.9｜回授電流放大器設計" type="exercise" source="Sedra/Smith 8e p.819 (PDF 849), Exercise D11.9" topic="並串回授">

**中文題幹：** 某回授電流放大器要求理想閉迴路增益為 $10\,\text{A/A}$，求所需的回授因子 $\beta$。若開迴路放大器增益為 $1000\,\text{A/A}$、輸入電阻 $1\,\text{k}\Omega$、輸出電阻 $100\,\text{k}\Omega$，求實際的閉迴路增益、輸入電阻與輸出電阻。

**Original (EN):** D11.9 A feedback current amplifier is to have ideal closed-loop gain $10\,\text{A/A}$. Find $\beta$. If open-loop $A = 1000\,\text{A/A}$, $R_i = 1\,\text{k}\Omega$, $R_o = 100\,\text{k}\Omega$, find actual closed-loop gain, $R_{\text{in}}$, and $R_{\text{out}}$.

<template #solution>

課本參考答案（Ans.）：$0.1\,\text{A/A}$；$9.9\,\text{A/A}$；$9.9\,\Omega$；$10.1\,\text{M}\Omega$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch11-exercise-11-10" title="Exercise 11.10｜串串回授轉導放大器降低增益影響" type="exercise" source="Sedra/Smith 8e p.825 (PDF 855), Exercise 11.10" topic="串串回授">

**中文題幹：** 在 Example 11.7 的電路中，若將增益 $\mu$ 由 $1000\,\text{V/V}$ 降至 $100\,\text{V/V}$，求新的 $A$、$A_f$、$R_{\text{in}}$ 與 $R_{\text{out}}$。

**Original (EN):** 11.10 If in Example 11.7 the gain $\mu$ is reduced from $1000\,\text{V/V}$ to $100\,\text{V/V}$, find the new values of $A$, $A_f$, $R_{\text{in}}$, and $R_{\text{out}}$.

<template #solution>

課本參考答案（Ans.）：$64.9\,\text{mA/V}$；$0.985\,\text{mA/V}$；$6.7\,\text{M}\Omega$；$4\,\text{M}\Omega$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch11-exercise-11-11" title="Exercise D11.11｜串串回授轉導加倍設計" type="exercise" source="Sedra/Smith 8e p.825 (PDF 855), Exercise D11.11" topic="串串回授">

**中文題幹：** 若要將 Example 11.7 回授轉導放大器的理想 $A_f$ 加倍，應將 $R_F$ 改為多少？此時 $A$ 與 $A_f$ 為何？

**Original (EN):** D11.11 To double the ideal $A_f$ of the feedback transconductance amplifier in Example 11.7, what value should $R_F$ be changed to? What would $A$ and $A_f$ become?

<template #solution>

課本參考答案（Ans.）：$500\,\Omega$；$982.7\,\text{mA/V}$；$1.996\,\text{mA/V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch11-exercise-11-12" title="Exercise D11.12｜三級 BJT 回授轉導放大器調整" type="exercise" source="Sedra/Smith 8e p.830 (PDF 860), Exercise D11.12" topic="串串回授">

**中文題幹：** 對 Example 11.8 分析的 Fig. 11.24(a) 三級回授放大器，調整 $R_F$ 使理想閉迴路轉導 $I_o/V_s = 100\,\text{mA/V}$。求新的 $R_F$，以及若輸出取自 $Q_3$ 集極時的理想電壓增益。

**Original (EN):** D11.12 For the feedback triple in Fig. 11.24(a) (Example 11.8), modify $R_F$ to obtain ideal $I_o/V_s = 100\,\text{mA/V}$. Find $R_F$ and ideal voltage gain at the collector of $Q_3$.

<template #solution>

課本參考答案（Ans.）：$800\,\Omega$；$-60\,\text{V/V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch11-exercise-11-13" title="Exercise 11.13｜三級 BJT 回授放大器迴路增益" type="exercise" source="Sedra/Smith 8e p.830 (PDF 860), Exercise 11.13" topic="串串回授">

**中文題幹：** 求 Fig. 11.24(a) 回授放大器的迴路增益：設 $V_s = 0$，在 $Q_1$ 集極與 $Q_2$ 基極間斷開迴路，在 $Q_2$ 基極施加測試電壓 $V_t$ 並在 $Q_1$ 集極接地端接上 $r_{\pi 2}$，求 $A\beta = -V_r/V_t$。

**Original (EN):** 11.13 Determine the loop gain of Fig. 11.24(a) by setting $V_s = 0$, breaking the loop between $C_1$ and $B_2$, applying $V_t$, and terminating $C_1$ in $r_{\pi 2}$.

<template #solution>

課本參考答案（Ans.）：$A\beta = 249.2$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch11-exercise-11-18" title="Exercise 11.18｜單極點回授極點移動" type="exercise" source="Sedra/Smith 8e p.849 (PDF 879), Exercise 11.18" topic="穩定性與頻率補償">

**中文題幹：** 某運算放大器低頻增益 $10^5$、單極點位於 $100\,\text{Hz}$，在 $\beta = 0.01$ 的負回授迴路下操作。求回授使極點移動的倍率與新頻率；若調整 $\beta$ 使標稱閉迴路增益為 $+1$，極點移至何頻率？

**Original (EN):** 11.18 An op amp with $A_0 = 10^5$ and single pole at $100\,\text{Hz}$ operates with $\beta = 0.01$. Find the pole shift factor and new frequency, and the frequency when closed-loop gain is $+1$.

<template #solution>

課本參考答案（Ans.）：$1001$；$100.1\,\text{kHz}$；$10\,\text{MHz}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch11-exercise-11-19" title="Exercise 11.19｜雙極點放大器回授阻尼與平坦響應" type="exercise" source="Sedra/Smith 8e p.851 (PDF 881), Exercise 11.19" topic="穩定性與頻率補償">

**中文題幹：** 某低頻增益 $100$、極點位於 $10^4\,\text{rad/s}$ 與 $10^6\,\text{rad/s}$ 的放大器加入負回授 $\beta$。求：(a) 兩閉迴路極點重合時的 $\beta$ 與 $Q$ 值；(b) 達成最大平坦響應時的 $\beta$ 與低頻閉迴路增益。

**Original (EN):** 11.19 An amplifier ($A_0 = 100$, poles at $10^4$ and $10^6\,\text{rad/s}$) uses negative feedback $\beta$. Find $\beta$ and $Q$ when poles coincide, and $\beta$ and low-frequency closed-loop gain for maximally flat response.

<template #solution>

課本參考答案（Ans.）：$0.245$；$0.5$；$0.5$；$1.96\,\text{V/V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch11-exercise-11-21" title="Exercise 11.21｜單極點運算放大器相位邊界" type="exercise" source="Sedra/Smith 8e p.854 (PDF 884), Exercise 11.21" topic="穩定性與頻率補償">

**中文題幹：** 某理想單極點運算放大器 $A_0 = 10^5$、$f_P = 10\,\text{Hz}$，接成標稱低頻閉迴路增益為 $100$ 的非反相組態。求 $|A\beta| = 1$ 的頻率與相位邊界（phase margin）。

**Original (EN):** 11.21 For a single-pole op amp ($A_0 = 10^5$, $f_P = 10\,\text{Hz}$) configured for noninverting gain $100$, find the frequency where $|A\beta| = 1$ and the phase margin.

<template #solution>

課本參考答案（Ans.）：$10^4\,\text{Hz}$；$90^\circ$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch11-exercise-11-23" title="Exercise 11.23｜45° 相位邊界對應之回授因子" type="exercise" source="Sedra/Smith 8e p.858 (PDF 888), Exercise 11.23" topic="穩定性與頻率補償">

**中文題幹：** 對開迴路增益頻率響應如 Fig. 11.38 所示的放大器，求使相位邊界達 $45^\circ$ 的 $\beta$ 值與對應閉迴路增益。

**Original (EN):** 11.23 For the amplifier of Fig. 11.38, find $\beta$ for a $45^\circ$ phase margin and the corresponding closed-loop gain.

<template #solution>

課本參考答案（Ans.）：$10^{-4}$；$80\,\text{dB}$。

</template>
</PracticeCard>
