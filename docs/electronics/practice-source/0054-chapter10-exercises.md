# 第十章 章內練習題（Exercises）

<PracticeProgress total="13" prefix="elec-ch10-exercise-" />

> 本頁依 Sedra & Smith《Microelectronic Circuits》第 8 版第十章（Frequency Response）各節 `EXERCISE(S)` 區塊整理，提供繁體中文與英文雙語題幹與課本參考答案（`Ans.`）。

<PracticeCard id="elec-ch10-exercise-10-2" title="Exercise 10.2｜NMOS 轉態頻率 $f_T$ 計算" type="exercise" source="Sedra/Smith 8e p.680 (PDF 710), Exercise 10.2" topic="高頻元件模型">

**中文題幹：** 計算 Exercise 10.1 中 n 通道 MOSFET 的轉態頻率 $f_T$。假設操作電流為 $100\,\mu\text{A}$ 且 $k'_n = 500\,\mu\text{A/V}^2$。

**Original (EN):** 10.2 Calculate $f_T$ for the n-channel MOSFET whose capacitances were found in Exercise 10.1. Assume operation at $100\,\mu\text{A}$ and that $k'_n = 500\,\mu\text{A/V}^2$.

<template #solution>

課本參考答案（Ans.）：$57.5\,\text{GHz}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch10-exercise-10-6" title="Exercise 10.6｜CS 放大器負載減半對 $A_M$ 與 $f_H$ 的影響" type="exercise" source="Sedra/Smith 8e p.691 (PDF 721), Exercise 10.6" topic="高頻響應">

**中文題幹：** 對 Example 10.1 指定的 CS 放大器，當負載電阻降至 $10\,\text{k}\Omega$ 時，求 $A_M$ 與 $f_H$ 的新數值。

**Original (EN):** 10.6 For the CS amplifier specified in Example 10.1, find the values of $A_M$ and $f_H$ that result when the load resistance is reduced to $10\,\text{k}\Omega$.

<template #solution>

課本參考答案（Ans.）：$-13.3\,\text{V/V}$；$86.9\,\text{MHz}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch10-exercise-10-11" title="Exercise 10.11｜開路時間常數法計算增益頻寬積" type="exercise" source="Sedra/Smith 8e p.708 (PDF 738), Exercise 10.11" topic="開路時間常數法">

**中文題幹：** 對 Example 10.5 中的 CS 放大器，使用開路時間常數法求得的 $f_H$ 來計算增益頻寬積（GBW）。已知 $g_m = 2\,\text{mA/V}$、$R'_L = 10\,\text{k}\Omega$。

**Original (EN):** 10.11 For the CS amplifier in Example 10.5, using the value of $f_H$ determined by the method of open-circuit time constants, find the gain-bandwidth product. Recall that $g_m = 2\,\text{mA/V}$ and $R'_L = 10\,\text{k}\Omega$.

<template #solution>

課本參考答案（Ans.）：$\text{GBW} = 1.14\,\text{GHz}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch10-exercise-10-12" title="Exercise 10.12｜CS 放大器增益與頻寬權衡" type="exercise" source="Sedra/Smith 8e p.708 (PDF 738), Exercise 10.12" topic="開路時間常數法">

**中文題幹：** 為交換增益以提升頻寬，設計者在 Example 10.5 的 CS 放大器輸出端並聯負載電阻，使 $R'_L$ 減半。求新的 $|A_M|$、$f_H$ 與增益頻寬積。

**Original (EN):** 10.12 As a way to trade gain for bandwidth, the designer of the CS amplifier in Example 10.5 connects a load resistor at the output that results in halving the value of $R'_L$. Find the new values of $|A_M|$, $f_H$, and the gain-bandwidth product.

<template #solution>

課本參考答案（Ans.）：$10\,\text{V/V}$；$96.5\,\text{MHz}$；$0.965\,\text{GHz}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch10-exercise-10-14" title="Exercise 10.14｜主動負載 BJT CE 放大器高頻分析" type="exercise" source="Sedra/Smith 8e p.710 (PDF 740), Exercise 10.14" topic="開路時間常數法">

**中文題幹：** 考慮以 pnp 電晶體作為負載電流源的主動負載 CE 放大器，偏壓電流 $1\,\text{mA}$。參數為 $\beta(\text{npn}) = 200$、$V_{An} = 130\,\text{V}$、$|V_{Ap}| = 50\,\text{V}$、$C_\pi = 16\,\text{pF}$、$C_\mu = 0.3\,\text{pF}$、$C_L = 5\,\text{pF}$，訊號源內阻 $36\,\text{k}\Omega$。求：(a) $A_M$；(b) 米勒法之 $C_{\text{in}}$ 與 $f_H$；(c) 開路時間常數法之 $f_H$；(d) $f_z$；(e) 增益頻寬積。

**Original (EN):** 10.14 Consider a bipolar active-loaded CE amplifier having the load current source implemented with a pnp transistor, operating at $1\,\text{mA}$, with $\beta(\text{npn}) = 200$, $V_{An} = 130\,\text{V}$, $|V_{Ap}| = 50\,\text{V}$, $C_\pi = 16\,\text{pF}$, $C_\mu = 0.3\,\text{pF}$, $C_L = 5\,\text{pF}$, and $R_{\text{sig}} = 36\,\text{k}\Omega$. Find (a) $A_M$, (b) $C_{\text{in}}$ and $f_H$ via Miller effect, (c) $f_H$ via open-circuit time constants, (d) $f_z$, (e) gain-bandwidth product.

<template #solution>

課本參考答案（Ans.）：(a) $-176\,\text{V/V}$；(b) $450\,\text{pF},\ 80.6\,\text{kHz}$；(c) $73.5\,\text{kHz}$；(d) $21.2\,\text{GHz}$；(e) $12.9\,\text{MHz}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch10-exercise-10-15" title="Exercise 10.15｜CG 放大器改用疊接負載的高頻代價" type="exercise" source="Sedra/Smith 8e p.716 (PDF 746), Exercise 10.15" topic="共閘與疊接高頻響應">

**中文題幹：** 為了提高 Example 10.6 中 CG 放大器的中頻增益，設計者改用疊接電流源作為負載，使 $R_L$ 提高 $g_m r_o = 40$ 倍（達 $800\,\text{k}\Omega$）。求 $R_{\text{in}}$、中頻增益與 $f_H$，並說明結果的意義。

**Original (EN):** 10.15 To raise the midband gain of the CG amplifier in Example 10.6, a cascode current source is used for the load, raising $R_L$ by $g_m r_o = 40$ to $800\,\text{k}\Omega$. Find $R_{\text{in}}$, midband gain, and $f_H$. Comment on the results.

<template #solution>

課本參考答案（Ans.）：$20\,\text{k}\Omega$；$20\,\text{V/V}$；$12.7\,\text{MHz}$。中頻增益雖提升約 $21$ 倍，但頻寬 $f_H$ 卻下降約 $20.7$ 倍，完全喪失了 CG 放大器的高頻優勢。

</template>
</PracticeCard>

<PracticeCard id="elec-ch10-exercise-10-16" title="Exercise 10.16｜MOS 疊接與 CS 放大器增益頻寬比較" type="exercise" source="Sedra/Smith 8e p.722 (PDF 752), Exercise 10.16" topic="共閘與疊接高頻響應">

**中文題幹：** 比較 CS 與疊接放大器的增益與頻寬：假設兩者皆由較大的 $R_{\text{sig}}$ 驅動（僅保留含 $R_{\text{sig}}$ 的時間常數項），電晶體操作條件相同，且 $R_L = r_o$、$g_m r_o = 40$。求：(a) 疊接對 CS 的低頻增益比；(b) 若 $C_{gd} = 0.25 C_{gs}$，求 $f_H$ 之比；(c) 增益頻寬積 $f_t$ 之比。

**Original (EN):** 10.16 Contrast the gain and bandwidth of a CS amplifier and a cascode amplifier driven by a large $R_{\text{sig}}$ with $R_L = r_o$ and $g_m r_o = 40$. Find (a) low-frequency gain ratio, (b) $f_H$ ratio for $C_{gd} = 0.25 C_{gs}$, (c) $f_t$ ratio.

<template #solution>

課本參考答案（Ans.）：$2$；$3.6$；$7.2$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch10-exercise-10-17" title="Exercise 10.17｜雙極性疊接與 CE 放大器性能比較" type="exercise" source="Sedra/Smith 8e p.723 (PDF 753), Exercise 10.17" topic="共閘與疊接高頻響應">

**中文題幹：** 評估加上疊接對 Exercise 10.14 中 CE 放大器性能的影響。規格為 $I = 1\,\text{mA}$、$\beta = 200$、$r_o = 130\,\text{k}\Omega$、$C_\pi = 16\,\text{pF}$、$C_\mu = 0.3\,\text{pF}$、$C_{cs1} = C_{cs2} = 0$、$C_L = 5\,\text{pF}$、$R_{\text{sig}} = 36\,\text{k}\Omega$、$R_L = 50\,\text{k}\Omega$。求 $R_{\text{in}}$、$A_0$、$R_{o1}$、$R_{\text{in2}}$、$R_o$、$A_M$、$f_H$ 與 GBW；並求若要使 $f_H = 1\,\text{MHz}$，$C_L$ 須降至多少？

**Original (EN):** 10.17 Evaluate the effect of cascoding on the CE amplifier of Exercise 10.14 with $I = 1\,\text{mA}$, $\beta = 200$, $r_o = 130\,\text{k}\Omega$, $C_\pi = 16\,\text{pF}$, $C_\mu = 0.3\,\text{pF}$, $C_{cs1} = C_{cs2} = 0$, $C_L = 5\,\text{pF}$, $R_{\text{sig}} = 36\,\text{k}\Omega$, $R_L = 50\,\text{k}\Omega$. Find $R_{\text{in}}$, $A_0$, $R_{o1}$, $R_{\text{in2}}$, $R_o$, $A_M$, $f_H$, GBW, and the $C_L$ needed for $f_H = 1\,\text{MHz}$.

<template #solution>

課本參考答案（Ans.）：$5\,\text{k}\Omega$；$5200\,\text{V/V}$；$130\,\text{k}\Omega$；$35\,\Omega$；$26\,\text{M}\Omega$；$-244\,\text{V/V}$；$470\,\text{kHz}$；$114.7\,\text{MHz}$；$C_L$ 須降至 $1.41\,\text{pF}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch10-exercise-10-19" title="Exercise 10.19｜以開路時間常數估算源極跟隨器 $f_H$" type="exercise" source="Sedra/Smith 8e p.729 (PDF 759), Exercise 10.19" topic="跟隨器高頻響應">

**中文題幹：** 在 Example 10.8 中，雖然不存在主極點，仍使用開路時間常數法估算源極跟隨器的 $f_H$。（提示：$\omega_H = 1/b_1$。）

**Original (EN):** 10.19 In Example 10.8, even though a dominant pole does not exist, use the method of open-circuit time constants to obtain an estimate for $f_H$. (Hint: $\omega_H = 1/b_1$.)

<template #solution>

課本參考答案（Ans.）：$f_H = 1.53\,\text{GHz}$（比精確值 $1.86\,\text{GHz}$ 低約 $18\%$）。

</template>
</PracticeCard>

<PracticeCard id="elec-ch10-exercise-10-21" title="Exercise 10.21｜MOS 差動放大器高頻響應" type="exercise" source="Sedra/Smith 8e p.732 (PDF 762), Exercise 10.21" topic="差動放大器高頻響應">

**中文題幹：** Fig. 10.26(a) 的 MOSFET 差動放大器偏壓電流 $I = 0.8\,\text{mA}$，$W/L = 100$、$k'_n = 0.2\,\text{mA/V}^2$、$V_A = 20\,\text{V}$、$C_{gs} = 50\,\text{fF}$、$C_{gd} = 10\,\text{fF}$、$C_{db} = 10\,\text{fF}$、$R_D = 5\,\text{k}\Omega$、每側負載電容 $100\,\text{fF}$。求：(a) $V_{OV}$ 與 $g_m$；(b) 差動增益 $A_d$；(c) $R_{\text{sig}}$ 很小時估算 $f_H$；(d) 對稱由 $20\,\text{k}\Omega$ 訊號源驅動（各閘極串接 $10\,\text{k}\Omega$）時用開路時間常數估算 $f_H$。

**Original (EN):** 10.21 A MOSFET differential amplifier (Fig. 10.26(a)) has $I = 0.8\,\text{mA}$, $W/L = 100$, $k'_n = 0.2\,\text{mA/V}^2$, $V_A = 20\,\text{V}$, $C_{gs} = 50\,\text{fF}$, $C_{gd} = 10\,\text{fF}$, $C_{db} = 10\,\text{fF}$, $R_D = 5\,\text{k}\Omega$, and $C_L = 100\,\text{fF}$ per drain. Find (a) $V_{OV}, g_m$, (b) $A_d$, (c) $f_H$ for small $R_{\text{sig}}$, (d) $f_H$ for $R_{\text{sig}} = 20\,\text{k}\Omega$.

<template #solution>

課本參考答案（Ans.）：(a) $0.2\,\text{V},\ 4\,\text{mA/V}$；(b) $18.2\,\text{V/V}$；(c) $292\,\text{MHz}$；(d) $53.7\,\text{MHz}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch10-exercise-10-23" title="Exercise 10.23｜電流鏡負載 BJT 差動放大器主極點" type="exercise" source="Sedra/Smith 8e p.741 (PDF 771), Exercise 10.23" topic="差動放大器高頻響應">

**中文題幹：** 某電流鏡負載雙極性差動放大器偏壓於 $I = 1\,\text{mA}$，電晶體 $|V_A| = 100\,\text{V}$，輸出節點總電容為 $2\,\text{pF}$。求差動電壓增益的直流值與高頻主極點頻率。

**Original (EN):** 10.23 A bipolar current-mirror-loaded differential amplifier is biased with $I = 1\,\text{mA}$ and $|V_A| = 100\,\text{V}$. Total output capacitance is $2\,\text{pF}$. Find the dc value and dominant high-frequency pole of the differential voltage gain.

<template #solution>

課本參考答案（Ans.）：$2000\,\text{V/V}$；$0.8\,\text{MHz}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch10-exercise-10-24" title="Exercise 10.24｜源極退化對 CS 放大器頻寬的影響" type="exercise" source="Sedra/Smith 8e p.744 (PDF 774), Exercise 10.24" topic="寬頻組態">

**中文題幹：** 考慮 CS 放大器：$g_m = 2\,\text{mA/V}$、$r_o = 20\,\text{k}\Omega$、$R_L = 20\,\text{k}\Omega$、$R_{\text{sig}} = 20\,\text{k}\Omega$、$C_{gs} = 20\,\text{fF}$、$C_{gd} = 5\,\text{fF}$、$C_L = 5\,\text{fF}$。(a) 求 $A_M$、開路時間常數法之 $f_H$ 與 GBW；(b) 若源極串接電阻 $R_s$ 使 $g_m R_s = 2$，重做 (a)。

**Original (EN):** 10.24 For a CS amplifier with $g_m = 2\,\text{mA/V}$, $r_o = 20\,\text{k}\Omega$, $R_L = 20\,\text{k}\Omega$, $R_{\text{sig}} = 20\,\text{k}\Omega$, $C_{gs} = 20\,\text{fF}$, $C_{gd} = 5\,\text{fF}$, and $C_L = 5\,\text{fF}$: (a) find $A_M$, $f_H$, and GBW; (b) repeat with $g_m R_s = 2$.

<template #solution>

課本參考答案（Ans.）：(a) $-20\,\text{V/V},\ 61.2\,\text{MHz},\ 1.22\,\text{GHz}$；(b) $-10\,\text{V/V},\ 109\,\text{MHz},\ 1.1\,\text{GHz}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch10-exercise-10-27" title="Exercise 10.27｜CE 放大器低頻時間常數與零點" type="exercise" source="Sedra/Smith 8e p.764 (PDF 794), Exercise 10.27" topic="低頻響應">

**中文題幹：** 某共射極放大器具有 $C_{C1} = C_E = C_{C2} = 1\,\mu\text{F}$、$R_B = 100\,\text{k}\Omega$、$R_{\text{sig}} = 5\,\text{k}\Omega$、$g_m = 40\,\text{mA/V}$、$r_\pi = 2.5\,\text{k}\Omega$、$R_E = 5\,\text{k}\Omega$、$R_C = 8\,\text{k}\Omega$、$R_L = 5\,\text{k}\Omega$。求各電容對應的時間常數並估算 $f_L$，同時計算 $C_E$ 引入的傳輸零點頻率並說明其對 $f_L$ 的影響。

**Original (EN):** 10.27 A CE amplifier has $C_{C1} = C_E = C_{C2} = 1\,\mu\text{F}$, $R_B = 100\,\text{k}\Omega$, $R_{\text{sig}} = 5\,\text{k}\Omega$, $g_m = 40\,\text{mA/V}$, $r_\pi = 2.5\,\text{k}\Omega$, $R_E = 5\,\text{k}\Omega$, $R_C = 8\,\text{k}\Omega$, and $R_L = 5\,\text{k}\Omega$. Find each capacitor's time constant, estimate $f_L$, and find the zero due to $C_E$.

<template #solution>

課本參考答案（Ans.）：$\tau_{C1} = 7.44\,\text{ms}$；$\tau_{CE} = 0.071\,\text{ms}$；$\tau_{C2} = 13\,\text{ms}$；$f_L = 2.28\,\text{kHz}$；$f_z = 31.8\,\text{Hz}$（遠小於 $f_L$，影響可忽略）。

</template>
</PracticeCard>
