# 第十三章 章內練習（Exercises）

<PracticeProgress total="16" prefix="elec-ch13-exercise-" />

> 本頁依 Sedra & Smith《Microelectronic Circuits》第 8 版第十三章正文內 `EXERCISE` / `EXERCISES` 整理，收錄 16 道重點章內練習（含設計題與解析題），提供繁體中文與英文雙語題幹。

<PracticeCard id="elec-ch13-exercise-13-1" title="Exercise 13.1｜兩級 CMOS Op Amp 的輸入共模範圍與輸出擺幅" type="exercise" source="Sedra/Smith 8e p.940 (PDF 970), Exercise 13.1" topic="兩級 CMOS Op Amp">

**中文題幹：** Fig. 13.1 的兩級 CMOS 運算放大器採用 $\pm 1.65\,\text{V}$ 電源，除 $Q_6$ 與 $Q_7$ 外所有電晶體皆操作於 $|V_{OV}| = 0.3\,\text{V}$，$Q_6$ 與 $Q_7$ 操作於 $|V_{OV}| = 0.5\,\text{V}$，且 $V_{tn} = |V_{tp}| = 0.5\,\text{V}$。求輸入共模範圍與 $v_o$ 的容許範圍；若接成單位增益組態，求容許的輸出電壓範圍。

**Original (EN):** Exercise 13.1 For a two-stage CMOS op amp (Fig. 13.1) with $\pm 1.65\text{-V}$ supplies, $|V_{OV}| = 0.3\,\text{V}$ for all devices except $Q_6, Q_7$ ($0.5\,\text{V}$), and $V_{tn} = |V_{tp}| = 0.5\,\text{V}$, find the input common-mode range, allowed range for $v_o$, and allowed output range in a unity-gain configuration.

<template #solution>

**Ans.** $-1.35\,\text{V}$ to $0.55\,\text{V}$；$-1.15\,\text{V}$ to $+1.15\,\text{V}$；$-1.15\,\text{V}$ to $+0.55\,\text{V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch13-exercise-13-2" title="Exercise 13.2｜兩級 CMOS Op Amp 增益與輸出電阻" type="exercise" source="Sedra/Smith 8e p.942 (PDF 972), Exercise 13.2" topic="兩級 CMOS Op Amp">

**中文題幹：** Fig. 13.1 的 CMOS 運算放大器以 Appendix K 的 $0.13\text{-}\mu\text{m}$ 製程製作，所有元件 $L = 0.5\,\mu\text{m}$、$|V_{OV1}| = 0.2\,\text{V}$、$V_{OV6} = 0.3\,\text{V}$。求 $A_1$、$A_2$、$A_v$，以及當第二級偏壓電流為 $0.1\,\text{mA}$ 時的輸出電阻 $R_o$。

**Original (EN):** Exercise 13.2 The CMOS op amp of Fig. 13.1 is fabricated in the $0.13\text{-}\mu\text{m}$ process of Appendix K. Find $A_1$, $A_2$, and $A_v$ if all devices have $L = 0.5\,\mu\text{m}$, $|V_{OV1}| = 0.2\,\text{V}$, and $V_{OV6} = 0.3\,\text{V}$. Also find $R_o$ when the second stage is biased at $0.1\,\text{mA}$.

<template #solution>

**Ans.** $-13.6\,\text{V/V}$；$-9.1\,\text{V/V}$；$124\,\text{V/V}$；$13.6\,\text{k}\Omega$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch13-exercise-13-3" title="Exercise 13.3｜單位增益緩衝器閉迴路輸出電阻推導" type="exercise" source="Sedra/Smith 8e p.942 (PDF 972), Exercise 13.3" topic="兩級 CMOS Op Amp">

**中文題幹：** 若將 Fig. 13.1 的 CMOS 運算放大器接成單位增益緩衝器，試證其閉迴路輸出電阻為 $R_{out} \approx \frac{1}{g_{m6}[g_{m1}(r_{o2} \parallel r_{o4})]}$。

**Original (EN):** Exercise 13.3 If the CMOS op amp in Fig. 13.1 is connected as a unity-gain buffer, show that the closed-loop output resistance is given by $R_{out} \approx 1 / \{g_{m6}[g_{m1}(r_{o2} \parallel r_{o4})]\}$.

<template #solution>

利用回授關係 $R_{out} = R_o / (1 + A_v) \approx r_{o6} / [g_{m1}(r_{o2} \parallel r_{o4}) g_{m6} r_{o6}] = 1 / \{g_{m6}[g_{m1}(r_{o2} \parallel r_{o4})]\}$ 即可證得。

</template>
</PracticeCard>

<PracticeCard id="elec-ch13-exercise-13-4" title="Exercise D13.4｜補償電容 $C_C$ 與極零點頻率" type="exercise" source="Sedra/Smith 8e p.945 (PDF 975), Exercise D13.4" topic="頻率補償">

**中文題幹：** 考慮第 9 章 Example 9.6 運算放大器的頻率響應：設 $C_1 = 0.1\,\text{pF}$、$C_2 = 2\,\text{pF}$、$G_{m1} = 0.35\,\text{mA/V}$、$G_{m2} = 1\,\text{mA/V}$。求使單位增益頻率 $f_t = 20\,\text{MHz}$ 所需的 $C_C$，並驗證 $f_t$ 低於 $f_z$ 與 $f_{P2}$。

**Original (EN):** Exercise D13.4 For the op amp in Example 9.6 ($C_1 = 0.1\,\text{pF}$, $C_2 = 2\,\text{pF}$, $G_{m1} = 0.35\,\text{mA/V}$, $G_{m2} = 1\,\text{mA/V}$), find $C_C$ so that $f_t = 20\,\text{MHz}$ and verify that $f_t < f_z$ and $f_t < f_{P2}$.

<template #solution>

**Ans.** $C_C = 2.8\,\text{pF}$；$f_z = 57\,\text{MHz}$；$f_{P2} = 80\,\text{MHz}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch13-exercise-13-5" title="Exercise 13.5｜米勒補償串聯電阻消除零點與相位邊限" type="exercise" source="Sedra/Smith 8e p.948 (PDF 978), Exercise 13.5" topic="頻率補償">

**中文題幹：** 某一組 Figs. 13.1 與 13.2 的 CMOS 放大器具有 $G_{m1} = 1\,\text{mA/V}$、$G_{m2} = 2\,\text{mA/V}$、$r_{o2} = r_{o4} = 100\,\text{k}\Omega$、$r_{o6} = r_{o7} = 40\,\text{k}\Omega$ 與 $C_2 = 1\,\text{pF}$。(a) 求使 $f_t = 100\,\text{MHz}$ 的 $C_C$ 及開迴路 3-dB 頻率；(b) 求與 $C_C$ 串聯以將傳輸零點移至無窮大頻率所需的電阻 $R$；(c) 在 (b) 的條件下求第二極點頻率、在 $f = f_t$ 處的額外相位落後與相位邊限。

**Original (EN):** Exercise 13.5 A CMOS amplifier (Figs. 13.1 and 13.2) has $G_{m1} = 1\,\text{mA/V}$, $G_{m2} = 2\,\text{mA/V}$, $r_{o2} = r_{o4} = 100\,\text{k}\Omega$, $r_{o6} = r_{o7} = 40\,\text{k}\Omega$, and $C_2 = 1\,\text{pF}$. (a) Find $C_C$ for $f_t = 100\,\text{MHz}$ and the 3-dB frequency. (b) Find series resistor $R$ to move the zero to $\infty$. (c) Find $f_{P2}$, excess phase lag at $f_t$, and phase margin.

<template #solution>

**Ans.** (a) $1.6\,\text{pF}$；$50\,\text{kHz}$；(b) $500\,\Omega$；(c) $318\,\text{MHz}$；$17.4^\circ$；$72.6^\circ$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch13-exercise-13-7" title="Exercise 13.7｜70° 相位邊限的補償電容設計" type="exercise" source="Sedra/Smith 8e p.955 (PDF 985), Exercise 13.7" topic="頻率補償">

**中文題幹：** 一兩級 CMOS 運算放大器接成單位增益回授，負載電容 $C_2 = 15\,\text{pF}$，$I = 0.3\,\text{mA}$，$I_{D6} = 0.5\,\text{mA}$，所有元件 $|V_{OV}| = 0.25\,\text{V}$ 且 $L = 0.4\,\mu\text{m}$。估計 $f_t$ 並求提供 $70^\circ$ 相位邊限所需的 $C_C$（假設已串聯電阻消除零點 $\omega_z$ 的影響）。

**Original (EN):** Exercise 13.7 A two-stage CMOS op amp in unity-gain feedback has $C_2 = 15\,\text{pF}$, $I = 0.3\,\text{mA}$, $I_{D6} = 0.5\,\text{mA}$, $|V_{OV}| = 0.25\,\text{V}$, and $L = 0.4\,\mu\text{m}$. Estimate $f_t$ and find $C_C$ for $70^\circ$ phase margin (assuming a series resistor eliminates $\omega_z$).

<template #solution>

**Ans.** $42\,\text{MHz}$；$12.5\,\text{pF}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch13-exercise-13-8" title="Exercise 13.8｜偏壓電流鏡電晶體尺寸設計" type="exercise" source="Sedra/Smith 8e p.955 (PDF 985), Exercise 13.8" topic="偏壓電路">

**中文題幹：** 假設 Fig. 13.1 所有電晶體皆採用 Appendix K 的 $0.18\text{-}\mu\text{m}$ CMOS 參數且 $L = 0.6\,\mu\text{m}$，PMOS 電流鏡 $|V_{OV5,7,8}| = 0.5\,\text{V}$。求 $W_5$、$W_7$ 與 $W_8$ 使其滿足 $I = I_{D7}/2 = 10 I_{\text{REF}} = 0.2\,\text{mA}$；若 $V_{DD} = V_{SS} = 1\,\text{V}$，求取代 $I_{\text{REF}}$ 所需的電阻值。

**Original (EN):** Exercise 13.8 In Fig. 13.1 ($0.18\text{-}\mu\text{m}$ CMOS, $L = 0.6\,\mu\text{m}$, $|V_{OV5,7,8}| = 0.5\,\text{V}$), find $W_5$, $W_7$, and $W_8$ so that $I = I_{D7}/2 = 10 I_{\text{REF}} = 0.2\,\text{mA}$. Replace $I_{\text{REF}}$ with a resistor assuming $V_{DD} = V_{SS} = 1\,\text{V}$.

<template #solution>

**Ans.** $11\,\mu\text{m}$；$22\,\mu\text{m}$；$1.1\,\mu\text{m}$；$50\,\text{k}\Omega$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch13-exercise-13-10" title="Exercise 13.10｜摺疊式共源共柵 Op Amp 共模與輸出範圍" type="exercise" source="Sedra/Smith 8e p.959 (PDF 989), Exercise 13.10" topic="摺疊式共源共柵 Op Amp">

**中文題幹：** Fig. 13.10 的摺疊式共源共柵運算放大器採用 $\pm 1.65\,\text{V}$ 電源，所有電晶體 $|V_{OV}| = 0.3\,\text{V}$，且 $V_{tn} = |V_{tp}| = 0.5\,\text{V}$。求輸入共模範圍與容許的輸出電壓 $v_o$ 範圍。

**Original (EN):** Exercise 13.10 For the folded-cascode op amp of Fig. 13.10 with $\pm 1.65\text{-V}$ supplies, $|V_{OV}| = 0.3\,\text{V}$ for all transistors, and $V_{tn} = |V_{tp}| = 0.5\,\text{V}$, find the input common-mode range and the allowed range for $v_o$.

<template #solution>

**Ans.** $-0.55\,\text{V}$ to $+1.85\,\text{V}$；$-0.55\,\text{V}$ to $+1.05\,\text{V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch13-exercise-13-11" title="Exercise 13.11｜摺疊式共源共柵 Op Amp 增益與輸出電阻" type="exercise" source="Sedra/Smith 8e p.961 (PDF 991), Exercise 13.11" topic="摺疊式共源共柵 Op Amp">

**中文題幹：** Figs. 13.9 與 13.10 的 CMOS 運算放大器製程具有 $V'_{An} = |V'_{Ap}| = 20\,\text{V/}\mu\text{m}$。若所有元件通道長度為 $1\,\mu\text{m}$、$|V_{OV}| = 0.2\,\text{V}$、$I = 240\,\mu\text{A}$ 與 $I_B = 150\,\mu\text{A}$，求電壓增益與輸出電阻 $R_o$。

**Original (EN):** Exercise 13.11 The CMOS op amp of Figs. 13.9 and 13.10 has $V'_{An} = |V'_{Ap}| = 20\,\text{V/}\mu\text{m}$, $L = 1\,\mu\text{m}$, $|V_{OV}| = 0.2\,\text{V}$, $I = 240\,\mu\text{A}$, and $I_B = 150\,\mu\text{A}$. Find the voltage gain and $R_o$.

<template #solution>

**Ans.** $16{,}000\,\text{V/V}$；$13.3\,\text{M}\Omega$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch13-exercise-13-12" title="Exercise 13.12｜軌對軌（Rail-to-Rail）輸入級操作範圍" type="exercise" source="Sedra/Smith 8e p.965 (PDF 995), Exercise 13.12" topic="摺疊式共源共柵 Op Amp">

**中文題幹：** Fig. 13.12 中所有電晶體皆工作於 $|V_{OV}| = 0.3\,\text{V}$、$|V_t| = 0.7\,\text{V}$，$V_{DD} = V_{SS} = 2.5\,\text{V}$。求：(a) NMOS 輸入級的操作範圍；(b) PMOS 輸入級的操作範圍；(c) 兩者同時工作的重疊範圍；(d) 整體輸入共模範圍。

**Original (EN):** Exercise 13.12 For Fig. 13.12 with $|V_{OV}| = 0.3\,\text{V}$, $|V_t| = 0.7\,\text{V}$, and $V_{DD} = V_{SS} = 2.5\,\text{V}$, find (a) NMOS stage operating range, (b) PMOS stage operating range, (c) overlap range, and (d) total input common-mode range.

<template #solution>

**Ans.** (a) $-1.2\,\text{V}$ to $+2.9\,\text{V}$；(b) $-2.9\,\text{V}$ to $+1.2\,\text{V}$；(c) $-1.2\,\text{V}$ to $+1.2\,\text{V}$；(d) $-2.9\,\text{V}$ to $+2.9\,\text{V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch13-exercise-13-13" title="Exercise 13.13｜寬擺幅電流鏡偏壓電壓推導" type="exercise" source="Sedra/Smith 8e p.966 (PDF 996), Exercise 13.13" topic="偏壓電路">

**中文題幹：** 試證若 Fig. E13.13 中電晶體 $Q_5$ 的 $W/L$ 為 Fig. 13.13(b) 寬擺幅電流鏡電晶體的四分之一，且兩電路採用相同的 $I_{\text{REF}}$，則產生的電壓 $V_5$ 為 $V_t + 2V_{OV}$。

**Original (EN):** Exercise 13.13 Show that if $Q_5$ in Fig. E13.13 has a $W/L$ ratio equal to one-quarter that of the transistors in Fig. 13.13(b) with the same $I_{\text{REF}}$, then $V_5 = V_t + 2V_{OV}$.

<template #solution>

因 $(W/L)_5 = \frac{1}{4}(W/L)$，在相同電流 $I_{\text{REF}}$ 下其過驅動電壓變為 $2V_{OV}$，故 $V_5 = V_{GS5} = V_t + 2V_{OV}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch13-exercise-D13-15" title="Exercise D13.15｜雙載子多路偏壓電流鏡設計" type="exercise" source="Sedra/Smith 8e p.969 (PDF 999), Exercise D13.15" topic="偏壓電路">

**中文題幹：** 設計 Fig. 13.14 電路以產生 $I_5 = 10\,\mu\text{A}$、$I_6 = 5\,\mu\text{A}$、$I_7 = 20\,\mu\text{A}$ 與 $I_8 = 10\,\mu\text{A}$。指定 $Q_5$–$Q_8$ 相對於 $Q_2$ 與 $Q_3$ 的射極面積比，並求 $R_5$–$R_8$（沿用 Exercise 13.14 的 $R_2, R_3, R_4$，忽略基極電流）。

**Original (EN):** Exercise D13.15 Design the circuit in Fig. 13.14 to generate $I_5 = 10\,\mu\text{A}$, $I_6 = 5\,\mu\text{A}$, $I_7 = 20\,\mu\text{A}$, and $I_8 = 10\,\mu\text{A}$. Specify emitter area ratios and resistor values $R_5$–$R_8$, neglecting base currents.

<template #solution>

**Ans.** $A_{E5} = A_{E2}$, $A_{E6} = 0.5 A_{E2}$, $A_{E7} = 2 A_{E3}$, $A_{E8} = A_{E3}$；$1.73\,\text{k}\Omega$、$3.46\,\text{k}\Omega$、$10\,\text{k}\Omega$、$20\,\text{k}\Omega$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch13-exercise-13-16" title="Exercise 13.16｜741 輸入級偏壓電流" type="exercise" source="Sedra/Smith 8e p.983 (PDF 1013), Exercise 13.16" topic="741 運算放大器">

**中文題幹：** 在 741 輸入級中，若 $I_{\text{REF}} = 19\,\mu\text{A}$，求 $Q_1$、$Q_2$、$Q_3$ 與 $Q_4$ 各電晶體的偏壓電流。

**Original (EN):** Exercise 13.16 If $I_{\text{REF}} = 19\,\mu\text{A}$, find the bias current for each of $Q_1$, $Q_2$, $Q_3$, and $Q_4$.

<template #solution>

**Ans.** 各為 $9.5\,\mu\text{A}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch13-exercise-13-21" title="Exercise 13.21｜741 輸入級輸出電阻" type="exercise" source="Sedra/Smith 8e p.986 (PDF 1016), Exercise 13.21" topic="741 運算放大器">

**中文題幹：** 求 741 輸入級的 $R_{o4}$；假設主動負載具相同輸出電阻，求輸入級總輸出電阻 $R_{o1}$。已知 $I = 9.5\,\mu\text{A}$、$V_{An} = 125\,\text{V}$、$V_{Ap} = 50\,\text{V}$、$\beta_N = 200$、$\beta_P = 50$。

**Original (EN):** Exercise 13.21 Find $R_{o4}$ and total input-stage output resistance $R_{o1}$ (assuming equal active-load output resistance) for $I = 9.5\,\mu\text{A}$, $V_{An} = 125\,\text{V}$, $V_{Ap} = 50\,\text{V}$, $\beta_N = 200$, and $\beta_P = 50$.

<template #solution>

**Ans.** $R_{o4} = 10.5\,\text{M}\Omega$；$R_{o1} = 5.3\,\text{M}\Omega$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch13-exercise-13-23" title="Exercise 13.23｜741 輸入級輸出阻抗與 CMRR" type="exercise" source="Sedra/Smith 8e p.989 (PDF 1019), Exercise 13.23" topic="741 運算放大器">

**中文題幹：** 參考 Fig. 13.27，假設 $Q_6$ 與 $Q_7$ 基極近似為交流接地。求 $R_{o6}$、$R_{o4}$ 與 $R_o$。已知 $V_{An} = 125\,\text{V}$、$|V_{Ap}| = 50\,\text{V}$、$I_{C6,7} = 19\,\mu\text{A}$、$R_4 = 5\,\text{k}\Omega$。

**Original (EN):** Exercise 13.23 Refer to Fig. 13.27 (bases of $Q_6, Q_7$ at signal ground). Find $R_{o6}$, $R_{o4}$, and $R_o$ using $V_{An} = 125\,\text{V}$, $|V_{Ap}| = 50\,\text{V}$, $I_{C6,7} = 19\,\mu\text{A}$, and $R_4 = 5\,\text{k}\Omega$.

<template #solution>

**Ans.** $R_{o6} = 2.63\,\text{M}\Omega$；$R_{o4} = 31.6\,\text{M}\Omega$；$R_o = 2.43\,\text{M}\Omega$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch13-exercise-D13-26" title="Exercise D13.26｜741 輸出級靜態電流與負載電流" type="exercise" source="Sedra/Smith 8e p.993 (PDF 1023), Exercise D13.26" topic="741 運算放大器">

**中文題幹：** 對 Fig. 13.30 的 741 輸出級電路，求使 $Q_N$ 與 $Q_P$ 靜態電流為 $I_Q = 0.4\,\text{mA}$ 所需的 $I_{\text{REF}}$。假設面積比例為 $I_{SN}/I_{S10} = 10$、$I_{SP}/I_{S11} = 2$，且 $I = 10\,\mu\text{A}$。若輸出流出至負載的電流 $i_L = 10\,\text{mA}$，求 $i_P$ 與 $i_N$。

**Original (EN):** Exercise D13.26 In Fig. 13.30, find $I_{\text{REF}}$ for $I_Q = 0.4\,\text{mA}$ with $I_{SN}/I_{S10} = 10$, $I_{SP}/I_{S11} = 2$, and $I = 10\,\mu\text{A}$. If $i_L = 10\,\text{mA}$ out of the amplifier, find $i_P$ and $i_N$.

<template #solution>

**Ans.** $I_{\text{REF}} = 10\,\mu\text{A}$；$i_P \approx 10.2\,\text{mA}$，$i_N \approx 0.2\,\text{mA}$。

</template>
</PracticeCard>
