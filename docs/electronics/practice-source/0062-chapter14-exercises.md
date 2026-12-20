# 第十四章 章內練習（Exercises）

<PracticeProgress total="14" prefix="elec-ch14-exercise-" />

> 本頁依 Sedra & Smith《Microelectronic Circuits》第 8 版第十四章正文內 `EXERCISE` / `EXERCISES` 整理，收錄 14 道重點章內練習，提供繁體中文與英文雙語題幹。

<PracticeCard id="elec-ch14-exercise-14-1" title="Exercise 14.1｜濾波器傳輸比與衰減量（dB）換算" type="exercise" source="Sedra/Smith 8e p.1009 (PDF 1039), Exercise 14.1" topic="濾波器規格">

**中文題幹：** 求對應下列濾波器傳輸比（$1, 0.99, 0.9, 0.8, 0.7, 0.5, 0.1, 0$）的近似衰減量（單位 dB）。

**Original (EN):** Exercise 14.1 Find approximate values of attenuation (in dB) corresponding to filter transmissions of $1, 0.99, 0.9, 0.8, 0.7, 0.5, 0.1, 0$.

<template #solution>

**Ans.** $0, 0.1, 1, 2, 3, 6, 20, \infty\,\text{dB}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch14-exercise-14-2" title="Exercise 14.2｜通帶與止帶規格換算 $A_{\max}$ 與 $A_{\min}$" type="exercise" source="Sedra/Smith 8e p.1009 (PDF 1039), Exercise 14.2" topic="濾波器規格">

**中文題幹：** 若通帶傳輸大小的變化須限制在 $10\%$ 以內，且止帶傳輸不得超過通帶傳輸的 $1\%$，求 $A_{\max}$ 與 $A_{\min}$。

**Original (EN):** Exercise 14.2 If the variation in passband transmission magnitude is limited to $10\%$ and stopband transmission is no greater than $1\%$ of passband transmission, find $A_{\max}$ and $A_{\min}$.

<template #solution>

**Ans.** $A_{\max} = 0.9\,\text{dB}$；$A_{\min} = 40\,\text{dB}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch14-exercise-14-3" title="Exercise 14.3｜傳輸零點位置與濾波器類型判別" type="exercise" source="Sedra/Smith 8e p.1014 (PDF 1044), Exercise 14.3" topic="濾波器轉移函數">

**中文題幹：** 求分子多項式為下列各式之三階濾波器的傳輸零點位置與濾波器類型：(a) $K$；(b) $Ks$；(c) $Ks^2$；(d) $Ks^3$。

**Original (EN):** Exercise 14.3 Find the transmission zero locations and type of third-order filter whose numerator polynomial is: (a) $K$, (b) $Ks$, (c) $Ks^2$, (d) $Ks^3$.

<template #solution>

**Ans.** (a) 三個零點在 $s = \infty$，低通；(b) 一個零點在 $s = 0$、兩個在 $s = \infty$，帶通；(c) 兩個在 $s = 0$、一個在 $s = \infty$，帶通；(d) 三個在 $s = 0$，高通。

</template>
</PracticeCard>

<PracticeCard id="elec-ch14-exercise-14-6" title="Exercise 14.6｜一階低通濾波器通帶邊緣與止帶衰減" type="exercise" source="Sedra/Smith 8e p.1017 (PDF 1047), Exercise 14.6" topic="一階濾波器">

**中文題幹：** 對 Example 14.2 設計的低通濾波器，假設 $A_{\max} = 3\,\text{dB}$。求通帶邊緣頻率 $\omega_p$；若止帶邊緣為 $\omega_s = 3\omega_p$，求最小止帶衰減 $A_{\min}$。

**Original (EN):** Exercise 14.6 For the low-pass filter of Example 14.2 with $A_{\max} = 3\,\text{dB}$, find $\omega_p$ and the minimum stopband attenuation $A_{\min}$ if $\omega_s = 3\omega_p$.

<template #solution>

**Ans.** $10^5\,\text{rad/s}$；$10\,\text{dB}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch14-exercise-D14-7" title="Exercise D14.7｜一階主動高通濾波器設計" type="exercise" source="Sedra/Smith 8e p.1017 (PDF 1047), Exercise D14.7" topic="一階濾波器">

**中文題幹：** 設計 Fig. E14.7 電路以實現 3-dB 頻率為 $10^4\,\text{rad/s}$、高頻增益為 $10\,\text{V/V}$ 的高通濾波器。使用 $R_1 = 10\,\text{k}\Omega$。

**Original (EN):** Exercise D14.7 Design Fig. E14.7 to realize a high-pass filter with 3-dB frequency $10^4\,\text{rad/s}$ and high-frequency gain $10\,\text{V/V}$, using $R_1 = 10\,\text{k}\Omega$.

<template #solution>

**Ans.** $R_2 = 100\,\text{k}\Omega$；$C_1 = 10\,\text{nF}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch14-exercise-14-11" title="Exercise 14.11｜五階巴特沃斯濾波器止帶衰減" type="exercise" source="Sedra/Smith 8e p.1026 (PDF 1056), Exercise 14.11" topic="巴特沃斯濾波器">

**中文題幹：** 對直流傳輸為 $1$、3-dB 頻寬為 $10\,\text{kHz}$ 的五階巴特沃斯低通濾波器，求在 $30\,\text{kHz}$ 處的衰減量。

**Original (EN):** Exercise 14.11 For a fifth-order Butterworth low-pass filter with unity dc transmission and $10\text{-kHz}$ 3-dB bandwidth, find the attenuation at $30\,\text{kHz}$.

<template #solution>

**Ans.** $47.7\,\text{dB}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch14-exercise-D14-12" title="Exercise D14.12｜巴特沃斯濾波器階數決定" type="exercise" source="Sedra/Smith 8e p.1026 (PDF 1056), Exercise D14.12" topic="巴特沃斯濾波器">

**中文題幹：** 決定滿足 $A_{\max} = 1\,\text{dB}$、$\omega_s/\omega_p = 1.5$ 與 $A_{\min} = 30\,\text{dB}$ 的巴特沃斯濾波器階數 $N$。

**Original (EN):** Exercise D14.12 Determine the order $N$ of a Butterworth filter with $A_{\max} = 1\,\text{dB}$, $\omega_s/\omega_p = 1.5$, and $A_{\min} = 30\,\text{dB}$.

<template #solution>

**Ans.** $N = 11$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch14-exercise-14-13" title="Exercise 14.13｜三階巴特沃斯濾波器極點與轉移函數" type="exercise" source="Sedra/Smith 8e p.1026 (PDF 1056), Exercise 14.13" topic="巴特沃斯濾波器">

**中文題幹：** 求 $\omega_p = 1\,\text{rad/s}$、$A_{\max} = 3\,\text{dB}$（$\varepsilon = 1$）且直流增益為 $1$ 的三階巴特沃斯濾波器極點與轉移函數。

**Original (EN):** Exercise 14.13 Find the poles and transfer function of a third-order Butterworth filter with $\omega_p = 1\,\text{rad/s}$, $A_{\max} = 3\,\text{dB}$ ($\varepsilon = 1$), and unity dc gain.

<template #solution>

**Ans.** 極點：$s = -1$ 與一對 $\omega_0 = 1\,\text{rad/s}, Q = 1$ 的共軛複極點；$T(s) = \frac{1}{(s+1)(s^2+s+1)}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch14-exercise-D14-14" title="Exercise D14.14｜七階契比雪夫（Chebyshev）濾波器衰減" type="exercise" source="Sedra/Smith 8e p.1029 (PDF 1059), Exercise D14.14" topic="契比雪夫濾波器">

**中文題幹：** 求通帶漣波為 $0.5\,\text{dB}$ 的七階契比雪夫濾波器在 $\omega = 2\omega_p$ 處的衰減量。若允許通帶漣波增至 $1\,\text{dB}$，止帶衰減增加多少？

**Original (EN):** Exercise D14.14 Find the attenuation at $\omega = 2\omega_p$ for a seventh-order Chebyshev filter with $0.5\text{-dB}$ passband ripple. If ripple increases to $1\,\text{dB}$, by how much does stopband attenuation increase?

<template #solution>

**Ans.** $64.9\,\text{dB}$；增加 $3.3\,\text{dB}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch14-exercise-D14-15" title="Exercise D14.15｜契比雪夫與巴特沃斯階數比較" type="exercise" source="Sedra/Smith 8e p.1029 (PDF 1059), Exercise D14.15" topic="契比雪夫濾波器">

**中文題幹：** 設計一低通濾波器滿足 $f_p = 1\,\text{kHz}$、$A_{\max} = 1\,\text{dB}$、$f_s = 1.5\,\text{kHz}$、$A_{\min} = 50\,\text{dB}$。(a) 求契比雪夫濾波器所需階數與多餘的止帶衰減量；(b) 對巴特沃斯濾波器重複上述問題。

**Original (EN):** Exercise D14.15 For a low-pass filter with $f_p = 1\,\text{kHz}$, $A_{\max} = 1\,\text{dB}$, $f_s = 1.5\,\text{kHz}$, $A_{\min} = 50\,\text{dB}$, find required order and excess stopband attenuation for (a) Chebyshev and (b) Butterworth.

<template #solution>

**Ans.** (a) $N = 8$，$5\,\text{dB}$；(b) $N = 16$，$0.5\,\text{dB}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch14-exercise-D14-16" title="Exercise D14.16｜被動 LCR 二階最大平坦低通濾波器" type="exercise" source="Sedra/Smith 8e p.1034 (PDF 1064), Exercise D14.16" topic="LCR 濾波器">

**中文題幹：** 利用 Fig. 14.19(b) 電路實現 3-dB 頻率為 $100\,\text{kHz}$ 的二階最大平坦低通濾波器。

**Original (EN):** Exercise D14.16 Use Fig. 14.19(b) to realize a second-order maximally flat low-pass filter with a 3-dB frequency of $100\,\text{kHz}$.

<template #solution>

**Ans.** 取 $R = 1\,\text{k}\Omega$，得 $C = 1125\,\text{pF}$、$L = 2.25\,\text{mH}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch14-exercise-D14-17" title="Exercise D14.17｜被動 LCR 帶通濾波器設計" type="exercise" source="Sedra/Smith 8e p.1034 (PDF 1064), Exercise D14.17" topic="LCR 濾波器">

**中文題幹：** 利用 Fig. 14.19(c) 電路設計中心頻率為 $10^5\,\text{rad/s}$、3-dB 頻寬為 $10^3\,\text{rad/s}$ 的帶通濾波器。

**Original (EN):** Exercise D14.17 Use Fig. 14.19(c) to design a bandpass filter with center frequency $10^5\,\text{rad/s}$ and 3-dB bandwidth $10^3\,\text{rad/s}$.

<template #solution>

**Ans.** 取 $R = 100\,\text{k}\Omega$，得 $C = 10\,\text{nF}$、$L = 10\,\text{mH}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch14-exercise-D14-18" title="Exercise D14.18｜Antoniou 電感模擬電路設計" type="exercise" source="Sedra/Smith 8e p.1040 (PDF 1070), Exercise D14.18" topic="主動二階濾波器">

**中文題幹：** 利用 Fig. 14.20(a) 的 Antoniou 電感模擬電路實現 $100\,\text{mH}$ 的等效電感。

**Original (EN):** Exercise D14.18 Use the Antoniou inductance-simulation circuit (Fig. 14.20a) to realize an inductance of $100\,\text{mH}$.

<template #solution>

**Ans.** 取 $C = 1\,\text{nF}$，得 $R_1 = R_2 = R_3 = R_5 = 10\,\text{k}\Omega$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch14-exercise-D14-20" title="Exercise D14.20｜KHN 雙積分迴路高通與帶通濾波器設計" type="exercise" source="Sedra/Smith 8e p.1044 (PDF 1074), Exercise D14.20" topic="雙積分迴路濾波器">

**中文題幹：** 設計 KHN 電路以實現 $f_0 = 10\,\text{kHz}$、$Q = 2$ 的高通函數，取 $C = 1\,\text{nF}$。求高頻增益與第一積分器輸出端同時可得的帶通中心頻率增益。

**Original (EN):** Exercise D14.20 Design the KHN circuit to realize a high-pass function with $f_0 = 10\,\text{kHz}$ and $Q = 2$, choosing $C = 1\,\text{nF}$. Find the high-frequency gain and the bandpass center-frequency gain at the first integrator output.

<template #solution>

**Ans.** $R = 15.9\,\text{k}\Omega$；$R_1 = R_2 = R_3 = 10\,\text{k}\Omega$（任意）；$R_4 = 30\,\text{k}\Omega$；高通增益 $1.5\,\text{V/V}$；帶通增益 $3\,\text{V/V}$。

</template>
</PracticeCard>
