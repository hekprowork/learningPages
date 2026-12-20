# 第十五章 章內練習（Exercises）

<PracticeProgress total="16" prefix="elec-ch15-exercise-" />

> 本頁依 Sedra & Smith《Microelectronic Circuits》第 8 版第十五章正文內 `EXERCISE` / `EXERCISES` 整理，收錄 16 道重點章內練習，提供繁體中文與英文雙語題幹。

<PracticeCard id="elec-ch15-exercise-15-1" title="Exercise 15.1｜正弦振盪器極點頻率與增益條件" type="exercise" source="Sedra/Smith 8e p.1069 (PDF 1099), Exercise 15.1" topic="正弦振盪器">

**中文題幹：** 一正弦振盪器由增益為 $2$ 的放大器與二階帶通濾波器組成回授迴路。求在 $1\,\text{kHz}$ 產生維持振盪所需的濾波器極點頻率與中心頻率增益。

**Original (EN):** Exercise 15.1 Consider a sinusoidal oscillator formed by an amplifier of gain $2$ and a second-order bandpass filter in a feedback loop. Find the pole frequency and center-frequency gain needed for sustained oscillations at $1\,\text{kHz}$.

<template #solution>

**Ans.** $1\,\text{kHz}$；$0.5$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch15-exercise-15-2" title="Exercise 15.2｜LCR 振盪器頻率與起振判斷" type="exercise" source="Sedra/Smith 8e p.1073 (PDF 1103), Exercise 15.2" topic="正弦振盪器">

**中文題幹：** 對 Fig. 15.2(a) 振盪器，設 $r_1 = 10\,\text{k}\Omega$、$r_2 = 100\,\Omega$、$R = 10\,\text{k}\Omega$、$C = 10\,\text{nF}$、$L = 0.1\,\text{mH}$。求振盪頻率 $\omega_0$，並判斷是否滿足起振條件。

**Original (EN):** Exercise 15.2 For Fig. 15.2(a) with $r_1 = 10\,\text{k}\Omega$, $r_2 = 100\,\Omega$, $R = 10\,\text{k}\Omega$, $C = 10\,\text{nF}$, and $L = 0.1\,\text{mH}$, find $\omega_0$ and whether the oscillation condition is satisfied.

<template #solution>

**Ans.** $10^6\,\text{rad/s}$；是，因 $r_2 > 0$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch15-exercise-15-3" title="Exercise 15.3｜LCR 振盪器頻率靈敏度" type="exercise" source="Sedra/Smith 8e p.1073 (PDF 1103), Exercise 15.3" topic="正弦振盪器">

**中文題幹：** 對 Fig. 15.2(a) 振盪器，求下列情況所造成的 $\omega_0$ 百分比變化：(a) $L$ 增加 $1\%$；(b) $C$ 增加 $1\%$；(c) $R$ 增加 $1\%$。

**Original (EN):** Exercise 15.3 For Fig. 15.2(a), find the percentage change in $\omega_0$ when (a) $L$ increases by $1\%$, (b) $C$ increases by $1\%$, and (c) $R$ increases by $1\%$.

<template #solution>

**Ans.** (a) $-0.5\%$；(b) $-0.5\%$；(c) $0\%$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch15-exercise-15-5" title="Exercise 15.5｜Wien 電橋振盪器極點、頻率與限幅振幅" type="exercise" source="Sedra/Smith 8e p.1078 (PDF 1108), Exercise 15.5" topic="RC 振盪器">

**中文題幹：** 對 Fig. 15.7 電路：(a) 忽略限幅電路，求閉迴路極點位置；(b) 求振盪頻率；(c) 加入限幅電路後，求輸出正弦波振幅（設二極體壓降為 $0.7\,\text{V}$）。

**Original (EN):** Exercise 15.5 For Fig. 15.7: (a) neglecting the limiter, find closed-loop poles; (b) find oscillation frequency; (c) with the limiter, find output sine-wave amplitude (diode drop $0.7\,\text{V}$).

<template #solution>

**Ans.** (a) $(10^5/16)(0.015 \pm j)$；(b) $1\,\text{kHz}$；(c) $21.36\,\text{V}$（峰對峰值）。

</template>
</PracticeCard>

<PracticeCard id="elec-ch15-exercise-15-6" title="Exercise 15.6｜電位器振幅控制 Wien 電橋振盪器" type="exercise" source="Sedra/Smith 8e p.1079 (PDF 1109), Exercise 15.6" topic="RC 振盪器">

**中文題幹：** 對 Fig. 15.8 電路，求：(a) 振盪恰好開始時的電位器 $P$ 設定；(b) 振盪頻率。

**Original (EN):** Exercise 15.6 For Fig. 15.8, find (a) the potentiometer $P$ setting at which oscillations just start and (b) the oscillation frequency.

<template #solution>

**Ans.** (a) 接地端 $20\,\text{k}\Omega$；(b) $1\,\text{kHz}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch15-exercise-15-7" title="Exercise 15.7｜相移振盪器迴路增益推導" type="exercise" source="Sedra/Smith 8e p.1080 (PDF 1110), Exercise 15.7" topic="RC 振盪器">

**中文題幹：** 考慮 Fig. 15.10 無限幅電路之相移振盪器。於 X 點切開迴路，以符號形式推導迴路增益 $A\beta = V_o(j\omega)/V_x(j\omega)$。

**Original (EN):** Exercise 15.7 Consider Fig. 15.10 without the limiter. Break the loop at X and find the loop gain $A\beta = V_o(j\omega)/V_x(j\omega)$ in symbolic form.

<template #solution>

**Ans.** $A\beta = \frac{R_f/R}{4 + j(3\omega CR - 1/\omega CR)}$（符號形式依課本 p.1080）。

</template>
</PracticeCard>

<PracticeCard id="elec-ch15-exercise-15-8" title="Exercise 15.8｜相移振盪器頻率與最小 $R_f$" type="exercise" source="Sedra/Smith 8e p.1080 (PDF 1110), Exercise 15.8" topic="RC 振盪器">

**中文題幹：** 利用 Exercise 15.7 的結果，求 Fig. 15.10 電路的振盪頻率 $f_0$ 與起振所需的最小 $R_f$。

**Original (EN):** Exercise 15.8 Use Exercise 15.7 to find $f_0$ and the minimum required $R_f$ for oscillations to start in Fig. 15.10.

<template #solution>

**Ans.** $\omega_0 = 1/(\sqrt{3}CR)$；$R_f > 12R$；$f_0 = 574.3\,\text{Hz}$；$R_f = 120\,\text{k}\Omega$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch15-exercise-15-9" title="Exercise 15.9｜正交/正弦整形振盪器" type="exercise" source="Sedra/Smith 8e p.1083 (PDF 1113), Exercise 15.9" topic="RC 振盪器">

**中文題幹：** 使用 $C = 16\,\text{nF}$，求 Fig. 15.13 產生 $1\text{-kHz}$ 正弦波所需的 $R$。若二極體壓降為 $0.7\,\text{V}$，求輸出正弦波峰對峰振幅。

**Original (EN):** Exercise 15.9 Using $C = 16\,\text{nF}$, find $R$ for Fig. 15.13 to produce $1\text{-kHz}$ sine waves. If diode drop is $0.7\,\text{V}$, find the peak-to-peak amplitude.

<template #solution>

**Ans.** $10\,\text{k}\Omega$；$3.6\,\text{V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch15-exercise-15-10" title="Exercise 15.10｜Colpitts 振盪器諧振導納" type="exercise" source="Sedra/Smith 8e p.1087 (PDF 1117), Exercise 15.10" topic="LC 振盪器">

**中文題幹：** 對 Fig. 15.14(a) 的 Colpitts 振盪器，試證電晶體汲極與源極之間看到的調諧電路導納 $Y$ 在 $\omega = \omega_0$ 時為零。

**Original (EN):** Exercise 15.10 For the Colpitts oscillator in Fig. 15.14(a), show that the admittance $Y$ seen between drain and source is zero at $\omega = \omega_0$.

<template #solution>

在 $\omega_0 = 1/\sqrt{L C_{eq}}$（其中 $C_{eq} = C_1 C_2 / (C_1 + C_2)$）時，並聯 LC 網路的電抗無窮大，故導納 $Y = 0$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch15-exercise-D15-11" title="Exercise D15.11｜MOSFET Colpitts 振盪器設計" type="exercise" source="Sedra/Smith 8e p.1087 (PDF 1117), Exercise D15.11" topic="LC 振盪器">

**中文題幹：** 使用 $g_m = 5\,\text{mA/V}$ 的 MOSFET 設計工作於 $\omega_0 = 10^6\,\text{rad/s}$ 的 Colpitts 振盪器。取 $C_1 = 0.01\,\mu\text{F}$、電感品質因數 $Q = 100$、負載電阻 $100\,\text{k}\Omega$ 且 $r_o = 100\,\text{k}\Omega$。求 $C_2$ 與 $L$。

**Original (EN):** Exercise D15.11 Design a Colpitts oscillator ($\omega_0 = 10^6\,\text{rad/s}$, $g_m = 5\,\text{mA/V}$, $C_1 = 0.01\,\mu\text{F}$, coil $Q = 100$, load $100\,\text{k}\Omega$, $r_o = 100\,\text{k}\Omega$). Find $C_2$ and $L$.

<template #solution>

**Ans.** $C_2 = 0.42\,\mu\text{F}$；$L = 102\,\mu\text{H}$（實務上可取略小的 $C_2$ 以確保振幅成長）。

</template>
</PracticeCard>

<PracticeCard id="elec-ch15-exercise-D15-12" title="Exercise D15.12｜交叉耦合 LC 振盪器設計" type="exercise" source="Sedra/Smith 8e p.1089 (PDF 1119), Exercise D15.12" topic="LC 振盪器">

**中文題幹：** 設計工作於 $\omega_0 = 10\,\text{Grad/s}$ 的交叉耦合振盪器。可用 IC 電感為 $L = 10\,\text{nH}$、$Q = 10$；若電晶體 $r_o = 10\,\text{k}\Omega$，求所需電容 $C$ 與 $Q_1, Q_2$ 的最小跨導 $g_m$。

**Original (EN):** Exercise D15.12 Design a cross-coupled oscillator for $\omega_0 = 10\,\text{Grad/s}$ with $L = 10\,\text{nH}$, $Q = 10$, and $r_o = 10\,\text{k}\Omega$. Find $C$ and minimum required $g_m$.

<template #solution>

**Ans.** $1\,\text{pF}$；$1.1\,\text{mA/V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch15-exercise-D15-14" title="Exercise D15.14｜反相雙穩態（Schmitt 觸發）電路設計" type="exercise" source="Sedra/Smith 8e p.1097 (PDF 1127), Exercise D15.14" topic="雙穩態與波形產生">

**中文題幹：** Fig. 15.21(a) 雙穩態電路的運算放大器輸出飽和電壓為 $\pm 13\,\text{V}$。設計該電路以獲得 $\pm 5\,\text{V}$ 的臨界電壓；取 $R_1 = 10\,\text{k}\Omega$，求 $R_2$。

**Original (EN):** Exercise D15.14 The op amp in Fig. 15.21(a) saturates at $\pm 13\,\text{V}$. Design for $\pm 5\text{-V}$ thresholds; for $R_1 = 10\,\text{k}\Omega$, find $R_2$.

<template #solution>

**Ans.** $R_2 = 16\,\text{k}\Omega$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch15-exercise-D15-15" title="Exercise D15.15｜非反相雙穩態電路設計" type="exercise" source="Sedra/Smith 8e p.1097 (PDF 1127), Exercise D15.15" topic="雙穩態與波形產生">

**中文題幹：** 若 Fig. 15.22(a) 的運算放大器輸出飽和位準為 $\pm 10\,\text{V}$，設計該電路以獲得 $\pm 5\,\text{V}$ 臨界值，並給出合適元件值。

**Original (EN):** Exercise D15.15 If the op amp in Fig. 15.22(a) has $\pm 10\text{-V}$ saturation levels, design for $\pm 5\text{-V}$ thresholds with suitable component values.

<template #solution>

**Ans.** 可選 $R_1 = 10\,\text{k}\Omega$、$R_2 = 20\,\text{k}\Omega$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch15-exercise-15-16" title="Exercise 15.16｜非反相雙穩態三角波輸入輸出" type="exercise" source="Sedra/Smith 8e p.1097 (PDF 1127), Exercise 15.16" topic="雙穩態與波形產生">

**中文題幹：** 考慮具非反相轉移特性的雙穩態電路，設 $L_+ = -L_- = 10\,\text{V}$、$V_{TH} = -V_{TL} = 5\,\text{V}$。若輸入 $v_i$ 為平均值 $0\,\text{V}$、峰值 $10\,\text{V}$、週期 $1\,\text{ms}$ 的三角波，說明輸出 $v_o$ 波形並求 $v_i$ 與 $v_o$ 過零點之間的時間差。

**Original (EN):** Exercise 15.16 For a noninverting bistable with $L_+ = -L_- = 10\,\text{V}$ and $V_{TH} = -V_{TL} = 5\,\text{V}$, driven by a $0\text{-V}$ average, $10\text{-V}$ peak, $1\text{-ms}$ period triangle wave, find $v_o$ and the zero-crossing delay.

<template #solution>

**Ans.** $v_o$ 為平均值 $0\,\text{V}$、振幅 $10\,\text{V}$、週期 $1\,\text{ms}$ 的方波，延遲 $125\,\mu\text{s}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch15-exercise-15-17" title="Exercise 15.17｜非穩定多諧振盪器頻率計算" type="exercise" source="Sedra/Smith 8e p.1100 (PDF 1130), Exercise 15.17" topic="雙穩態與波形產生">

**中文題幹：** 對 Fig. 15.23(b) 電路，設運算放大器飽和電壓為 $\pm 10\,\text{V}$、$R_1 = 100\,\text{k}\Omega$、$R_2 = R = 1\,\text{M}\Omega$、$C = 0.01\,\mu\text{F}$。求振盪頻率。

**Original (EN):** Exercise 15.17 For Fig. 15.23(b) with $\pm 10\text{-V}$ saturation, $R_1 = 100\,\text{k}\Omega$, $R_2 = R = 1\,\text{M}\Omega$, and $C = 0.01\,\mu\text{F}$, find the oscillation frequency.

<template #solution>

**Ans.** $274\,\text{Hz}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch15-exercise-D15-19" title="Exercise D15.19｜三角波與方波產生器設計" type="exercise" source="Sedra/Smith 8e p.1101 (PDF 1131), Exercise D15.19" topic="雙穩態與波形產生">

**中文題幹：** 考慮 Fig. 15.24(a) 電路（雙穩態由 Fig. 15.22a 實現），設飽和電壓 $\pm 10\,\text{V}$、$C = 0.01\,\mu\text{F}$、$R_1 = 10\,\text{k}\Omega$。求 $R$ 與 $R_2$ 使振盪頻率為 $1\,\text{kHz}$ 且三角波峰對峰振幅為 $10\,\text{V}$。

**Original (EN):** Exercise D15.19 In Fig. 15.24(a) using Fig. 15.22(a), with $\pm 10\text{-V}$ saturation, $C = 0.01\,\mu\text{F}$, and $R_1 = 10\,\text{k}\Omega$, find $R$ and $R_2$ for $1\text{-kHz}$ oscillation and $10\text{-V}_{pp}$ triangular wave.

<template #solution>

**Ans.** $R = 50\,\text{k}\Omega$；$R_2 = 20\,\text{k}\Omega$。

</template>
</PracticeCard>
