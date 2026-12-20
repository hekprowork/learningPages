# 第九章 章內練習題（Exercises）

<PracticeProgress total="13" prefix="elec-ch9-exercise-" />

> 本頁依 Sedra & Smith《Microelectronic Circuits》第 8 版第九章（Differential and Multistage Amplifiers）各節 `EXERCISE` 區塊整理，提供繁體中文與英文雙語題幹與課本參考答案（`Ans.`）。

<PracticeCard id="elec-ch9-exercise-9-2" title="Exercise 9.2｜MOS 差動對電流完全轉向電壓" type="exercise" source="Sedra/Smith 8e p.583 (PDF 613), Exercise 9.2" topic="MOS 差動對">

**中文題幹：** 對 Example 9.1 指定的 MOS 差動對，求：

(a) 使 $Q_1$ 導通全部電流 $I$ 的 $v_{id}$ 值，及對應的 $v_{D1}$、$v_{D2}$ 與 $v_O$。
(b) 使 $Q_2$ 導通全部電流 $I$ 的 $v_{id}$ 值，及對應的 $v_{D1}$、$v_{D2}$ 與 $v_O$。
(c) 對應的差動輸出電壓 $v_O$ 範圍。

**Original (EN):** 9.2 For the MOS differential pair specified in Example 9.1 find (a) the value of $v_{id}$ that causes $Q_1$ to conduct the entire current $I$, and the corresponding values of $v_{D1}$, $v_{D2}$, and $v_O$; (b) the value of $v_{id}$ that causes $Q_2$ to conduct the entire current $I$, and the corresponding values of $v_{D1}$, $v_{D2}$, and $v_O$; (c) the corresponding range of the differential output voltage $v_O$.

<template #solution>

課本參考答案（Ans.）：(a) $+0.45\,\text{V}$、$0.5\,\text{V}$、$1.5\,\text{V}$、$+1\,\text{V}$；(b) $-0.45\,\text{V}$、$1.5\,\text{V}$、$0.5\,\text{V}$、$-1\,\text{V}$；(c) $+1\,\text{V}$ 至 $-1\,\text{V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch9-exercise-9-3" title="Exercise 9.3｜MOS 差動對線性區間與過驅電壓權衡" type="exercise" source="Sedra/Smith 8e p.587 (PDF 617), Exercise 9.3" topic="MOS 差動對">

**中文題幹：** 某 MOS 差動對操作於偏壓電流 $I = 0.4\,\text{mA}$，$\mu_n C_{ox} = 0.2\,\text{mA/V}^2$。若 MOSFET 分別操作於 $V_{OV} = 0.2$、$0.3$ 與 $0.4\,\text{V}$，求所需的 $W/L$、轉導 $g_m$，以及使 $\bigl((v_{id}/2)/V_{OV}\bigr)^2 \le 0.1$ 的最大 $|v_{id}|$。

**Original (EN):** 9.3 A MOS differential pair is operated at a bias current $I$ of $0.4\,\text{mA}$. If $\mu_n C_{ox} = 0.2\,\text{mA/V}^2$, find the required values of $W/L$ and the resulting $g_m$ if the MOSFETs are operated at $V_{OV} = 0.2$, $0.3$, and $0.4\,\text{V}$. For each value, give the maximum $|v_{id}|$ for which $((v_{id}/2)/V_{OV})^2$ is limited to $0.1$.

<template #solution>

課本參考答案（Ans.）：$V_{OV} = 0.2\,\text{V}$：$W/L = 50$、$g_m = 2\,\text{mA/V}$、$|v_{id}|_{\max} = 126\,\text{mV}$；$0.3\,\text{V}$：$22.2$、$1.33\,\text{mA/V}$、$190\,\text{mV}$；$0.4\,\text{V}$：$12.5$、$1\,\text{mA/V}$、$253\,\text{mV}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch9-exercise-9-5" title="Exercise 9.5｜主動負載 CMOS 差動放大器" type="exercise" source="Sedra/Smith 8e p.593 (PDF 623), Exercise 9.5" topic="MOS 差動對">

**中文題幹：** Fig. 9.12(a) 的差動放大器以 $0.18\,\mu\text{m}$ CMOS 製程製作，$\mu_n C_{ox} = 4\mu_p C_{ox} = 400\,\mu\text{A/V}^2$、$|V_t| = 0.5\,\text{V}$、$|V'_A| = 10\,\text{V}/\mu\text{m}$。若 $I = 200\,\mu\text{A}$，所有電晶體通道長度為最小值的兩倍且操作於 $|V_{OV}| = 0.2\,\text{V}$，求 $Q_1$–$Q_4$ 的 $W/L$ 與差動電壓增益 $A_d$。

**Original (EN):** 9.5 The differential amplifier of Fig. 9.12(a) is fabricated in a $0.18\,\mu\text{m}$ CMOS technology for which $\mu_n C_{ox} = 4\mu_p C_{ox} = 400\,\mu\text{A/V}^2$, $|V_t| = 0.5\,\text{V}$, and $|V'_A| = 10\,\text{V}/\mu\text{m}$. If the bias current $I = 200\,\mu\text{A}$ and all transistors have a channel length twice the minimum and are operating at $|V_{OV}| = 0.2\,\text{V}$, find $W/L$ for each of $Q_1$, $Q_2$, $Q_3$, and $Q_4$, and determine the differential voltage gain $A_d$.

<template #solution>

課本參考答案（Ans.）：$(W/L)_{1,2} = 12.5$；$(W/L)_{3,4} = 50$；$A_d = 18\,\text{V/V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch9-exercise-9-6" title="Exercise 9.6｜CMOS 疊接差動放大器增益" type="exercise" source="Sedra/Smith 8e p.595 (PDF 625), Exercise 9.6" topic="MOS 差動對">

**中文題幹：** Fig. 9.13(a) 的 CMOS 疊接差動放大器採用與 Exercise 9.5 相同的 $0.18\,\mu\text{m}$ 製程參數與偏壓條件（$I = 200\,\mu\text{A}$、通道長度兩倍最小值、$|V_{OV}| = 0.2\,\text{V}$）。求 $Q_1$–$Q_8$ 的 $W/L$ 與差動電壓增益 $A_d$。

**Original (EN):** 9.6 The CMOS cascode differential amplifier of Fig. 9.13(a) is fabricated in a $0.18\,\mu\text{m}$ technology for which $\mu_n C_{ox} = 4\mu_p C_{ox} = 400\,\mu\text{A/V}^2$, $|V_t| = 0.5\,\text{V}$, and $|V'_A| = 10\,\text{V}/\mu\text{m}$. If the bias current $I = 200\,\mu\text{A}$, and all transistors have a channel length twice the minimum and are operating at $|V_{OV}| = 0.2\,\text{V}$, find $W/L$ for each of $Q_1$ to $Q_8$, and determine the differential voltage gain $A_d$.

<template #solution>

課本參考答案（Ans.）：$(W/L)_{1,2,3,4} = 12.5$；$(W/L)_{5,6,7,8} = 50$；$A_d = 648\,\text{V/V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch9-exercise-9-8" title="Exercise 9.8｜BJT 差動放大器共模輸入範圍" type="exercise" source="Sedra/Smith 8e p.598 (PDF 628), Exercise 9.8" topic="BJT 差動對">

**中文題幹：** 求雙極性差動放大器的輸入共模範圍：電源為 $\pm 2.5\,\text{V}$，由基本電流源提供 $0.4\,\text{mA}$ 恆流（正常工作最低需 $0.3\,\text{V}$），集極電阻 $R_C = 5\,\text{k}\Omega$。

**Original (EN):** 9.8 Determine the input common-mode range for a bipolar differential amplifier operating from $\pm 2.5\text{-V}$ power supplies and biased with a simple current source that delivers a constant current of $0.4\,\text{mA}$ and requires a minimum of $0.3\,\text{V}$ for its proper operation. The collector resistances $R_C = 5\,\text{k}\Omega$.

<template #solution>

課本參考答案（Ans.）：$-1.5\,\text{V}$ 至 $+1.9\,\text{V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch9-exercise-9-10" title="Exercise 9.10｜BJT 差動對交流與直流分析" type="exercise" source="Sedra/Smith 8e p.609 (PDF 639), Exercise 9.10" topic="BJT 差動對">

**中文題幹：** 對 Fig. 9.18 電路，設 $I = 1\,\text{mA}$、$V_{CC} = 15\,\text{V}$、$R_C = 10\,\text{k}\Omega$、$\alpha \simeq 1$，輸入電壓為 $v_{B1} = 5 + 0.005\sin(2\pi\times 1000 t)\,\text{V}$ 與 $v_{B2} = 5 - 0.005\sin(2\pi\times 1000 t)\,\text{V}$。若在 $1\,\text{mA}$ 時 $v_{BE} = 0.7\,\text{V}$，求：(a) 射極電壓；(b) $g_m$；(c) 兩集極電流 $i_{C1}$、$i_{C2}$；(d) 兩集極電壓 $v_{C1}$、$v_{C2}$；(e) 差動輸出 $v_{C2} - v_{C1}$；(f) $1000\,\text{Hz}$ 訊號增益。

**Original (EN):** 9.10 For the circuit in Fig. 9.18, let $I = 1\,\text{mA}$, $V_{CC} = 15\,\text{V}$, $R_C = 10\,\text{k}\Omega$, with $\alpha = 1$, and $v_{B1} = 5 + 0.005\sin 2\pi\times 1000t\,\text{V}$, $v_{B2} = 5 - 0.005\sin 2\pi\times 1000t\,\text{V}$. Find (a) emitter voltage, (b) $g_m$, (c) $i_C$ for each transistor, (d) $v_C$ for each transistor, (e) $v_{C2} - v_{C1}$, (f) gain.

<template #solution>

課本參考答案（Ans.）：(a) $4.317\,\text{V}$；(b) $20\,\text{mA/V}$；(c) $i_{C1} = 0.5 + 0.1\sin(2\pi\cdot 1000t)\,\text{mA}$，$i_{C2} = 0.5 - 0.1\sin(2\pi\cdot 1000t)\,\text{mA}$；(d) $v_{C1} = 10 - \sin(2\pi\cdot 1000t)\,\text{V}$，$v_{C2} = 10 + \sin(2\pi\cdot 1000t)\,\text{V}$；(e) $2\sin(2\pi\cdot 1000t)\,\text{V}$；(f) $200\,\text{V/V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch9-exercise-9-11" title="Exercise 9.11｜MOS 差動對差動／共模增益與 CMRR" type="exercise" source="Sedra/Smith 8e p.613 (PDF 643), Exercise 9.11" topic="共模拒斥">

**中文題幹：** 某 MOS 差動對偏壓電流 $0.8\,\text{mA}$，$W/L = 100$、$\mu_n C_{ox} = 0.2\,\text{mA/V}^2$、$R_D = 5\,\text{k}\Omega$、$R_{SS} = 25\,\text{k}\Omega$。求差動增益、汲極電阻有 $1\%$ 失配時的共模增益與 CMRR。

**Original (EN):** 9.11 A MOS differential pair operated at a bias current of $0.8\,\text{mA}$ employs transistors with $W/L = 100$ and $\mu_n C_{ox} = 0.2\,\text{mA/V}^2$, using $R_D = 5\,\text{k}\Omega$ and $R_{SS} = 25\,\text{k}\Omega$. Find the differential gain, the common-mode gain when the drain resistances have a $1\%$ mismatch, and the CMRR.

<template #solution>

課本參考答案（Ans.）：$20\,\text{V/V}$；$0.001\,\text{V/V}$；$86\,\text{dB}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch9-exercise-9-13" title="Exercise 9.13｜單端輸出 MOS 差動放大器 CMRR" type="exercise" source="Sedra/Smith 8e p.616 (PDF 646), Exercise 9.13" topic="共模拒斥">

**中文題幹：** 對 Exercise 9.11 的 MOS 差動放大器，若改採單端輸出，求差動增益、共模增益與 CMRR。

**Original (EN):** 9.13 For the MOS differential amplifier considered in Exercise 9.11, find the differential gain, the common-mode gain, and the CMRR obtained if the output is taken single-endedly.

<template #solution>

課本參考答案（Ans.）：$10\,\text{V/V}$；$0.1\,\text{V/V}$；$40\,\text{dB}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch9-exercise-9-14" title="Exercise 9.14｜主動負載 BJT 差動放大器與 CMRR" type="exercise" source="Sedra/Smith 8e p.619 (PDF 649), Exercise 9.14" topic="共模拒斥">

**中文題幹：** 某雙極性差動放大器使用基本 CE 電流源提供 $I = 200\,\mu\text{A}$，並以 pnp 電流源作為負載。所有電晶體 $\beta = 100$、$|V_A| = 10\,\text{V}$。求 $g_m$、$R_C$、$|A_d|$、$R_{id}$、$R_{EE}$、CMRR（若兩負載電晶體 $r_o$ 有 $1\%$ 失配）與 $R_{icm}$。

**Original (EN):** 9.14 A bipolar differential amplifier uses a simple CE current source to supply $I = 200\,\mu\text{A}$ and simple pnp current-source loads. For all transistors, $\beta = 100$ and $|V_A| = 10\,\text{V}$. Find $g_m$, $R_C$, $|A_d|$, $R_{id}$, $R_{EE}$, CMRR (if load $r_o$'s have $1\%$ mismatch), and $R_{icm}$.

<template #solution>

課本參考答案（Ans.）：$4\,\text{mA/V}$；$100\,\text{k}\Omega$；$200\,\text{V/V}$；$50\,\text{k}\Omega,\ 50\,\text{k}\Omega$；$86\,\text{dB}$；$1.68\,\text{M}\Omega$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch9-exercise-9-16" title="Exercise 9.16｜BJT 差動放大器直流失調電壓與電流" type="exercise" source="Sedra/Smith 8e p.626 (PDF 656), Exercise 9.16" topic="直流失調">

**中文題幹：** 某 BJT 差動放大器採用 $\beta = 100$（匹配度 $10\%$ 以內）、面積匹配度 $10\%$ 以內，以及集極電阻匹配度 $2\%$ 以內。若直流偏壓電流 $I = 100\,\mu\text{A}$，求 $V_{OS}$、$I_B$ 與 $I_{OS}$。

**Original (EN):** 9.16 For a BJT differential amplifier utilizing transistors having $\beta = 100$, matched to $10\%$ or better, areas matched to $10\%$ or better, and collector resistors matched to $2\%$ or better, find $V_{OS}$, $I_B$, and $I_{OS}$. The dc bias current $I$ is $100\,\mu\text{A}$.

<template #solution>

課本參考答案（Ans.）：$2.55\,\text{mV}$；$0.5\,\mu\text{A}$；$50\,\text{nA}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch9-exercise-9-17" title="Exercise 9.17｜電流鏡負載 MOS 差動放大器分析" type="exercise" source="Sedra/Smith 8e p.631 (PDF 661), Exercise 9.17" topic="電流鏡負載差動放大器">

**中文題幹：** Fig. 9.31(a) 的電流鏡負載 MOS 差動放大器規格為：$(W/L)_n = 100$、$(W/L)_p = 200$、$\mu_n C_{ox} = 2\mu_p C_{ox} = 0.2\,\text{mA/V}^2$、$V_{An} = |V_{Ap}| = 20\,\text{V}$、$I = 0.8\,\text{mA}$。計算 $G_{md}$、$R_o$ 與 $A_d$。

**Original (EN):** 9.17 A current-mirror-loaded MOS differential amplifier of Fig. 9.31(a) has $(W/L)_n = 100$, $(W/L)_p = 200$, $\mu_n C_{ox} = 2\mu_p C_{ox} = 0.2\,\text{mA/V}^2$, $V_{An} = |V_{Ap}| = 20\,\text{V}$, and $I = 0.8\,\text{mA}$. Calculate $G_{md}$, $R_o$, and $A_d$.

<template #solution>

課本參考答案（Ans.）：$4\,\text{mA/V}$；$25\,\text{k}\Omega$；$100\,\text{V/V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch9-exercise-9-19" title="Exercise 9.19｜電流鏡負載差動放大器共模增益與 CMRR" type="exercise" source="Sedra/Smith 8e p.640 (PDF 670), Exercise 9.19" topic="電流鏡負載差動放大器">

**中文題幹：** 對 Exercise 9.17 指定的電流鏡負載 MOS 差動放大器，設 $R_{SS} = 25\,\text{k}\Omega$。利用 Exercise 9.17 的結果計算 $|A_{cm}|$ 與 CMRR。

**Original (EN):** 9.19 For the current-mirror-loaded MOS differential amplifier specified in Exercise 9.17, let $R_{SS} = 25\,\text{k}\Omega$. Calculate $|A_{cm}|$ and CMRR. Use the results of Exercise 9.17.

<template #solution>

課本參考答案（Ans.）：$0.005\,\text{V/V}$；$20{,}000$ 或 $86\,\text{dB}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch9-exercise-9-22" title="Exercise 9.22｜雙極性多級放大器電流傳遞係數" type="exercise" source="Sedra/Smith 8e p.653 (PDF 683), Exercise 9.22" topic="多級放大器">

**中文題幹：** 利用 Example 9.8 中求得的輸入電阻值，計算七個電流傳遞係數，並據此求得整體電流增益與電壓增益。

**Original (EN):** 9.22 Use the values of input resistance found in Example 9.8 to evaluate the seven current-transmission factors and hence the overall current gain and voltage gain.

<template #solution>

課本參考答案（Ans.）：七個電流傳遞係數依序為 $101,\ 0.0492,\ 100,\ 0.0126,\ 100,\ 0.8879,\ 100\,\text{A/A}$；整體電流增益為 $55599\,\text{A/A}$；電壓增益為 $8257\,\text{V/V}$。

</template>
</PracticeCard>
