# 第十二章 章內練習題（Exercises）

<PracticeProgress total="12" prefix="elec-ch12-exercise-" />

> 本頁依 Sedra & Smith《Microelectronic Circuits》第 8 版第十二章（Output Stages and Power Amplifiers）各節 `EXERCISE(S)` 區塊整理，提供繁體中文與英文雙語題幹與課本參考答案（`Ans.`）。

<PracticeCard id="elec-ch12-exercise-12-1" title="Exercise D12.1｜A 類射極跟隨器最大輸出擺幅設計" type="exercise" source="Sedra/Smith 8e p.893 (PDF 923), Exercise D12.1" topic="A 類輸出級">

**中文題幹：** 對 Fig. 12.3 射極跟隨器，設 $V_{CC} = 15\,\text{V}$、$V_{CE\text{sat}} = 0.2\,\text{V}$、$V_{BE} = 0.7\,\text{V}$（恆定）且 $\beta$ 很大。求能使 $R_L = 1\,\text{k}\Omega$ 獲得最大輸出擺幅的電阻 $R$、對應的輸出擺幅與 $Q_1$ 最小／最大射極電流。

**Original (EN):** D12.1 For Fig. 12.3 ($V_{CC} = 15\,\text{V}$, $V_{CE\text{sat}} = 0.2\,\text{V}$, $V_{BE} = 0.7\,\text{V}$, high $\beta$, $R_L = 1\,\text{k}\Omega$), find $R$ for maximum output swing, the swing, and $Q_1$ min/max emitter currents.

<template #solution>

課本參考答案（Ans.）：$0.97\,\text{k}\Omega$；$-14.8\,\text{V}$ 至 $+14.8\,\text{V}$；$0$ 至 $29.6\,\text{mA}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch12-exercise-12-2" title="Exercise 12.2｜A 類射極跟隨器小訊號增益變化" type="exercise" source="Sedra/Smith 8e p.893 (PDF 923), Exercise 12.2" topic="A 類輸出級">

**中文題幹：** 在 Exercise 12.1 的射極跟隨器中（$I = 14.8\,\text{mA}$、$R_L = 1\,\text{k}\Omega$），考慮 $v_o$ 介於 $-10\,\text{V}$ 至 $+10\,\text{V}$。設 $Q_1$ 在 $i_C = 1\,\text{mA}$ 時 $v_{BE} = 0.6\,\text{V}$ 且 $\alpha \simeq 1$。求 $v_o = -10\,\text{V}$、$0\,\text{V}$、$+10\,\text{V}$ 對應的 $v_i$ 與各點的小訊號電壓增益 $v_o/v_i$。

**Original (EN):** 12.2 For the emitter follower of Exercise 12.1 ($I = 14.8\,\text{mA}$, $R_L = 1\,\text{k}\Omega$), with $v_o \in [-10, +10]\,\text{V}$ and $v_{BE} = 0.6\,\text{V}$ at $i_C = 1\,\text{mA}$, find $v_i$ and small-signal gain $v_o/v_i$ at $v_o = -10, 0, +10\,\text{V}$.

</PracticeCard>

<PracticeCard id="elec-ch12-exercise-12-3" title="Exercise 12.3｜A 類射極跟隨器功率與效率" type="exercise" source="Sedra/Smith 8e p.896 (PDF 926), Exercise 12.3" topic="A 類輸出級">

**中文題幹：** 對 Fig. 12.3 射極跟隨器，設 $V_{CC} = 10\,\text{V}$、$I = 100\,\text{mA}$、$R_L = 100\,\Omega$。若輸出為峰值 $8\,\text{V}$ 的正弦波，求：(a) 負載功率；(b) 電源提供的平均功率；(c) 功率轉換效率（忽略 $Q_3$ 與 $R$ 損耗）。

**Original (EN):** 12.3 For Fig. 12.3 ($V_{CC} = 10\,\text{V}$, $I = 100\,\text{mA}$, $R_L = 100\,\Omega$) with an $8\text{-V}$-peak sinusoidal output, find (a) load power, (b) average supply power, (c) power-conversion efficiency.

<template #solution>

課本參考答案（Ans.）：$0.32\,\text{W}$；$2\,\text{W}$；$16\%$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch12-exercise-12-4" title="Exercise 12.4｜B 類輸出級功率、效率與最大耗散" type="exercise" source="Sedra/Smith 8e p.901 (PDF 931), Exercise 12.4" topic="B 類輸出級">

**中文題幹：** 對 Fig. 12.6 B 類輸出級，設 $V_{CC} = 6\,\text{V}$、$R_L = 4\,\Omega$。若輸出為峰值 $4.5\,\text{V}$ 的正弦波，求：(a) 輸出功率；(b) 各電源平均功率；(c) 功率效率；(d) 輸入端供給的峰值電流（$\beta_N = \beta_P = 50$）；(e) 每顆電晶體須能安全耗散的最大功率。

**Original (EN):** 12.4 For the class B output stage (Fig. 12.6, $V_{CC} = 6\,\text{V}$, $R_L = 4\,\Omega$, $4.5\text{-V}$-peak output), find (a) output power, (b) average power per supply, (c) efficiency, (d) peak input current ($\beta_N = \beta_P = 50$), (e) max dissipation per transistor.

<template #solution>

課本參考答案（Ans.）：(a) $2.53\,\text{W}$；(b) $2.15\,\text{W}$；(c) $59\%$；(d) $22.1\,\text{mA}$；(e) $0.91\,\text{W}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch12-exercise-12-5" title="Exercise 12.5｜提高 AB 類靜態電流對線性度與功耗的影響" type="exercise" source="Sedra/Smith 8e p.906 (PDF 936), Exercise 12.5" topic="AB 類輸出級">

**中文題幹：** 對 Example 12.4 的 AB 類輸出級：(a) 求靜態功率消耗；(b) 若 $I_Q$ 增至 $10\,\text{mA}$，求 $v_o = 0$ 與 $|v_o| = 10\,\text{V}$ 時的 $v_o/v_i$ 與變化百分比；(c) 求 (b) 中的靜態功耗。

**Original (EN):** 12.5 For Example 12.4: (a) find quiescent dissipation; (b) if $I_Q$ increases to $10\,\text{mA}$, find $v_o/v_i$ at $0$ and $\pm 10\,\text{V}$ and percentage change; (c) find quiescent dissipation for (b).

<template #solution>

課本參考答案（Ans.）：(a) $60\,\text{mW}$；(b) $0.988$ 至 $1.00$（變化 $1.2\%$，對照 Example 12.4 的 $6\%$）；(c) $300\,\text{mW}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch12-exercise-12-6" title="Exercise 12.6｜AB 類輸出級最大正負輸出電流" type="exercise" source="Sedra/Smith 8e p.909 (PDF 939), Exercise 12.6" topic="AB 類輸出級">

**中文題幹：** 對 Example 12.5 電路，求 $v_o = +10\,\text{V}$ 與 $v_o = -10\,\text{V}$ 時的 $i_N$ 與 $i_P$。

**Original (EN):** 12.6 For the circuit of Example 12.5, find $i_N$ and $i_P$ for $v_o = +10\,\text{V}$ and $v_o = -10\,\text{V}$.

<template #solution>

課本參考答案（Ans.）：$100.1\,\text{mA},\ 0.1\,\text{mA}$；$0.8\,\text{mA},\ 100.8\,\text{mA}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch12-exercise-12-7" title="Exercise 12.7｜BJT 溫度漂移對集極電流的影響" type="exercise" source="Sedra/Smith 8e p.909 (PDF 939), Exercise 12.7" topic="AB 類輸出級">

**中文題幹：** 若固定 $v_{BE}$，溫度每上升 $1^\circ\text{C}$ 集極電流約增加 $g_m \times 2\,\text{mV}$。對操作於 $I_C = 10\,\text{mA}$ 的元件，求溫度上升 $5^\circ\text{C}$ 時造成的集極電流變化量。

**Original (EN):** 12.7 If $v_{BE}$ is held constant, $i_C$ increases by approximately $g_m \times 2\,\text{mV}$ per $1^\circ\text{C}$ rise. For $I_C = 10\,\text{mA}$, find $\Delta i_C$ for a $5^\circ\text{C}$ rise.

<template #solution>

課本參考答案（Ans.）：$4\,\text{mA}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch12-exercise-12-8" title="Exercise 12.8｜$V_{BE}$ 倍增器端電壓與電流關係" type="exercise" source="Sedra/Smith 8e p.911 (PDF 941), Exercise 12.8" topic="AB 類輸出級">

**中文題幹：** 考慮 $R_1 = R_2 = 1.2\,\text{k}\Omega$ 的 $V_{BE}$ 倍增器，電晶體於 $I_C = 1\,\text{mA}$ 時 $V_{BE} = 0.6\,\text{V}$ 且 $\beta$ 很大。(a) 求端電壓為 $1.2\,\text{V}$ 時須供給的電流 $I$；(b) 求端電壓相對 $1.2\,\text{V}$ 改變 $+50, +100, +200, -50, -100, -200\,\text{mV}$ 時的電流 $I$。

**Original (EN):** 12.8 For a $V_{BE}$ multiplier with $R_1 = R_2 = 1.2\,\text{k}\Omega$, $V_{BE} = 0.6\,\text{V}$ at $I_C = 1\,\text{mA}$, high $\beta$: (a) find $I$ for $1.2\,\text{V}$; (b) find $I$ for $\pm 50, \pm 100, \pm 200\,\text{mV}$ changes.

<template #solution>

課本參考答案（Ans.）：(a) $1.5\,\text{mA}$；(b) $3.24,\ 7.93,\ 55.18,\ 0.85,\ 0.59,\ 0.43\,\text{mA}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch12-exercise-12-13" title="Exercise 12.13｜回授降低 AB 類輸出電阻" type="exercise" source="Sedra/Smith 8e p.921 (PDF 951), Exercise 12.13" topic="CMOS 輸出級">

**中文題幹：** 在 Fig. 12.21(b) 電路中，$g_m = 50\,\text{mA/V}$。求使 $R_{\text{out}} = 1\,\Omega$ 所需的增益 $\mu$，以及 $V_{OV1} = 300\,\text{mV}$ 時所需的偏壓電流 $I$。

**Original (EN):** 12.13 In Fig. 12.21(b), $g_m = 50\,\text{mA/V}$. Find $\mu$ for $R_{\text{out}} = 1\,\Omega$, and bias current $I$ for $V_{OV1} = 300\,\text{mV}$.

<template #solution>

課本參考答案（Ans.）：$20\,\text{V/V}$；$7.5\,\text{mA}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch12-exercise-12-14" title="Exercise 12.14｜CMOS 推挽輸出級靜態點輸出電阻" type="exercise" source="Sedra/Smith 8e p.921 (PDF 951), Exercise 12.14" topic="CMOS 輸出級">

**中文題幹：** Fig. 12.23 電路對 $R_L = 100\,\Omega$ 提供高達 $|v_o| = 2\,\text{V}$ 的輸出擺幅。求等於最大輸出電流 $10\%$ 的靜態電流 $I_Q$，以及 $\mu = 10\,\text{V/V}$、$V_{OV1,2} = 300\,\text{mV}$ 時的靜態輸出電阻。

**Original (EN):** 12.14 Fig. 12.23 delivers $|v_o| = 2\,\text{V}$ to $R_L = 100\,\Omega$. Find $I_Q = 10\%$ of max output current, and quiescent output resistance for $\mu = 10\,\text{V/V}$ and $V_{OV1,2} = 300\,\text{mV}$.

<template #solution>

課本參考答案（Ans.）：$2\,\text{mA}$；$3.75\,\Omega$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch12-exercise-12-15" title="Exercise 12.15｜D 類 PWM 比較器工作週期與平均電壓" type="exercise" source="Sedra/Smith 8e p.923 (PDF 953), Exercise 12.15" topic="D 類功率放大器">

**中文題幹：** 考慮 Fig. 12.24(a) 比較器，三角波 $v_T$ 峰值為 $\pm 10\,\text{V}$，比較器輸出準位為 $\pm 10\,\text{V}$。當 $v_A$ 為下列直流電壓時，求工作週期 $D$ 與輸出平均電壓：(a) $0\,\text{V}$；(b) $+5\,\text{V}$；(c) $+10\,\text{V}$；(d) $-5\,\text{V}$；(e) $-10\,\text{V}$。

**Original (EN):** 12.15 For the comparator of Fig. 12.24(a) ($v_T$ and output levels $\pm 10\,\text{V}$), find duty ratio $D$ and average output voltage for $v_A =$ (a) $0$, (b) $+5$, (c) $+10$, (d) $-5$, (e) $-10\,\text{V}$.

<template #solution>

課本參考答案（Ans.）：(a) $50\%,\ 0\,\text{V}$；(b) $75\%,\ +5\,\text{V}$；(c) $100\%,\ +10\,\text{V}$；(d) $25\%,\ -5\,\text{V}$；(e) $0\%,\ -10\,\text{V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch12-exercise-12-16" title="Exercise 12.16｜D 類放大器切換頻率與濾波衰減" type="exercise" source="Sedra/Smith 8e p.923 (PDF 953), Exercise 12.16" topic="D 類功率放大器">

**中文題幹：** 若音訊訊號 $v_A$ 頻譜為 $20\,\text{Hz}$ 至 $20\,\text{kHz}$，合適的切換頻率 $f_s$ 為何？若低通濾波器為二階、通帶邊緣在 $20\,\text{kHz}$ 且增益以 $40\,\text{dB/decade}$ 衰減，則頻率 $f_s$ 的 PWM 成分會受到多少衰減？

**Original (EN):** 12.16 For an audio signal ($20\,\text{Hz}$–$20\,\text{kHz}$), what is an appropriate switching frequency $f_s$? For a second-order LPF ($20\,\text{kHz}$ edge, $40\,\text{dB/decade}$), what attenuation does the $f_s$ PWM component encounter?

<template #solution>

課本參考答案（Ans.）：$200\,\text{kHz}$；$40\,\text{dB}$。

</template>
</PracticeCard>
