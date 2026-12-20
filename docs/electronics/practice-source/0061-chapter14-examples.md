# 第十四章 例題（Examples）

<PracticeProgress total="5" prefix="elec-ch14-example-" />

> 本頁依 Sedra & Smith《Microelectronic Circuits》第 8 版第十四章（Filters and Tuned Amplifiers）整理，收錄正文例題（Examples 14.1–14.3、14.5–14.6），提供繁體中文與英文雙語題幹。

<PracticeCard id="elec-ch14-example-14-1" title="Example 14.1｜由極零點求濾波器階數、類型與轉移函數" type="example" source="Sedra/Smith 8e p.1013 (PDF 1043), Example 14.1" topic="濾波器轉移函數">

**中文題幹：** 已知一濾波器的極點為 $s = -1$ 與 $s = -0.5 \pm j0.7$，零點為 $s = \infty$ 與 $s = \pm j1.2$，且直流傳輸增益為 $1$。求濾波器階數 $N$、類型與轉移函數 $T(s)$。

**Original (EN):** Example 14.1 Give the order $N$, type, and transfer function $T(s)$ of a filter having poles $s = -1, -0.5 \pm j0.7$, zeros $s = \infty, \pm j1.2$, and unity dc transmission.

<template #solution>

此為三階低通濾波器（$N = 3$）：$T(s) = K \frac{s^2 + 1.44}{s^3 + 2s^2 + 1.74s + 0.74}$；由 $T(0) = 1$ 得 $K = 0.74/1.44 \approx 0.514$。詳解見課本 p.1013–1014。

</template>
</PracticeCard>

<PracticeCard id="elec-ch14-example-14-2" title="Example 14.2｜一階主動低通濾波器設計" type="example" source="Sedra/Smith 8e p.1016 (PDF 1046), Example 14.2" topic="一階濾波器">

**中文題幹：** 假設運算放大器為理想，試證 Fig. 14.8 電路實現一階低通濾波器。設計該電路使其極點頻率 $\omega_0 = 10^5\,\text{rad/s}$、直流增益大小為 $10\,\text{V/V}$，並使用 $1\,\text{nF}$ 電容。

**Original (EN):** Example 14.2 Assuming an ideal op amp, show that the circuit in Fig. 14.8 realizes a first-order low-pass filter. Design the circuit for $\omega_0 = 10^5\,\text{rad/s}$ and dc-gain magnitude $10\,\text{V/V}$ using a $1\text{-nF}$ capacitor.

<template #solution>

$T(s) = -\frac{R_2/R_1}{1 + s C_2 R_2}$。取 $C_2 = 1\,\text{nF}$，得 $R_2 = 10\,\text{k}\Omega$、$R_1 = 1\,\text{k}\Omega$。詳解見課本 p.1016。

</template>
</PracticeCard>

<PracticeCard id="elec-ch14-example-14-3" title="Example 14.3｜巴特沃斯（Butterworth）低通濾波器設計" type="example" source="Sedra/Smith 8e p.1025 (PDF 1055), Example 14.3" topic="巴特沃斯濾波器">

**中文題幹：** 求滿足下列低通規格的巴特沃斯轉移函數：$f_p = 10\,\text{kHz}$、$A_{\max} = 1\,\text{dB}$、$f_s = 15\,\text{kHz}$、$A_{\min} = 25\,\text{dB}$、直流增益為 $1$。

**Original (EN):** Example 14.3 Find the Butterworth transfer function meeting the low-pass specifications: $f_p = 10\,\text{kHz}$, $A_{\max} = 1\,\text{dB}$, $f_s = 15\,\text{kHz}$, $A_{\min} = 25\,\text{dB}$, and dc gain $= 1$.

<template #solution>

$\varepsilon = 0.5088$；$N = 8$ 時 $A(\omega_s) = 22.3\,\text{dB}$ 不足，$N = 9$ 時 $A(\omega_s) = 25.8\,\text{dB}$，故選 $N = 9$。詳解見課本 p.1025–1026。

</template>
</PracticeCard>

<PracticeCard id="elec-ch14-example-14-5" title="Example 14.5｜Antoniou 低通陷波濾波器設計" type="example" source="Sedra/Smith 8e p.1039 (PDF 1069), Example 14.5" topic="主動二階濾波器">

**中文題幹：** 試證選擇 $R_{52} = \infty$ 可使 Fig. 14.22(c) 實現低通陷波濾波器（$\omega_n > \omega_0$）。設計該電路以獲得 $\omega_0 = 10^5\,\text{rad/s}$、$\omega_n = 1.2 \times 10^5\,\text{rad/s}$、$Q = 5$ 與直流增益 $5\,\text{V/V}$。

**Original (EN):** Example 14.5 Show that Fig. 14.22(c) realizes a low-pass notch filter ($\omega_n > \omega_0$) when $R_{52} = \infty$. Design the circuit for $\omega_0 = 10^5\,\text{rad/s}$, $\omega_n = 1.2 \times 10^5\,\text{rad/s}$, $Q = 5$, and dc gain of $5\,\text{V/V}$.

<template #solution>

詳解見課本 p.1039–1040。

</template>
</PracticeCard>

<PracticeCard id="elec-ch14-example-14-6" title="Example 14.6｜Tow-Thomas 雙二階陷波濾波器設計" type="example" source="Sedra/Smith 8e p.1046 (PDF 1076), Example 14.6" topic="雙積分迴路濾波器">

**中文題幹：** 試證令 $R_1 = R_3 = \infty$ 可使 Fig. 14.26 的 Tow-Thomas 雙二階電路實現陷波濾波器。求陷波頻率，並設計該電路使其達到 $\omega_0 = 10^5\,\text{rad/s}$、$\omega_n = 1.2 \times 10^5\,\text{rad/s}$、$Q = 5$ 與直流增益 $-5\,\text{V/V}$。

**Original (EN):** Example 14.6 Show that the Tow-Thomas biquad (Fig. 14.26) realizes a notch filter when $R_1 = R_3 = \infty$. Find the notch frequency and design the circuit for $\omega_0 = 10^5\,\text{rad/s}$, $\omega_n = 1.2 \times 10^5\,\text{rad/s}$, $Q = 5$, and dc gain of $-5\,\text{V/V}$.

<template #solution>

詳解見課本 p.1046–1047。

</template>
</PracticeCard>
