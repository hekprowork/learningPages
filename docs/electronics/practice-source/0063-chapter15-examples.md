# 第十五章 例題（Examples）

<PracticeProgress total="2" prefix="elec-ch15-example-" />

> 本頁依 Sedra & Smith《Microelectronic Circuits》第 8 版第十五章（Signal Generators and Waveform-Shaping Circuits）整理，收錄正文例題（Examples 15.1–15.2），提供繁體中文與英文雙語題幹。

<PracticeCard id="elec-ch15-example-15-1" title="Example 15.1｜LCR 帶通回授正弦振盪器分析（迴路增益法）" type="example" source="Sedra/Smith 8e p.1070 (PDF 1100), Example 15.1" topic="正弦振盪器">

**中文題幹：** Fig. 15.2(a) 展示將二階 LCR 帶通濾波器置於正增益放大器回授路徑中所構成的正弦振盪器。假設運算放大器理想，求振盪頻率 $\omega_0$ 以及振盪啟動的條件。

**Original (EN):** Example 15.1 Fig. 15.2(a) shows a sinusoidal oscillator formed by placing a second-order LCR bandpass filter in the feedback path of a positive-gain amplifier. Assuming an ideal op amp, find the oscillation frequency $\omega_0$ and the condition for oscillations to start.

<template #solution>

切開回授迴路得 $A(s) = 1 + \frac{r_2}{r_1}$；令 $\text{Im}[A(j\omega)\beta(j\omega)] = 0$ 得 $\omega_0 = 1/\sqrt{LC}$，並由 $|A\beta| > 1$ 得 $r_2 > 0$。詳解見課本 p.1070–1071。

</template>
</PracticeCard>

<PracticeCard id="elec-ch15-example-15-2" title="Example 15.2｜LCR 帶通回授正弦振盪器分析（特徵方程式法）" type="example" source="Sedra/Smith 8e p.1072 (PDF 1102), Example 15.2" topic="正弦振盪器">

**中文題幹：** 使用替代分析法（直接寫出迴路方程式並求特徵方程式）求 Fig. 15.2(a) 電路的振盪頻率 $\omega_0$ 與維持振盪的條件。

**Original (EN):** Example 15.2 Use the alternative analysis method to find the oscillation frequency $\omega_0$ and the condition for sustained oscillation of the circuit in Fig. 15.2(a).

<template #solution>

由特徵方程式 $s^2 - s\frac{r_2}{r_1 CR} + \frac{1}{LC} = 0$ 代入 $s = j\omega$，得 $\omega_0 = 1/\sqrt{LC}$ 與 $r_2 = 0$（維持等幅振盪）。詳解見課本 p.1072。

</template>
</PracticeCard>
