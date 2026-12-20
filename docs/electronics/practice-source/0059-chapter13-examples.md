# 第十三章 例題（Examples）

<PracticeProgress total="5" prefix="elec-ch13-example-" />

> 本頁依 Sedra & Smith《Microelectronic Circuits》第 8 版第十三章（Building Blocks of Integrated-Circuit Amplifiers / IC Op Amps）整理，收錄正文例題（Examples 13.1–13.5），提供繁體中文與英文雙語題幹。

<PracticeCard id="elec-ch13-example-13-1" title="Example 13.1｜兩級 CMOS 運算放大器設計" type="example" source="Sedra/Smith 8e p.951 (PDF 981), Example 13.1" topic="兩級 CMOS Op Amp">

**中文題幹：** 設計一組兩級 CMOS 運算放大器以達成 $1000\,\text{V/V}$ 的直流增益。假設採用 $0.3\text{-}\mu\text{m}$ 製程：$V_{tn} = |V_{tp}| = 0.5\,\text{V}$、$k'_n = 200\,\mu\text{A/V}^2$、$k'_p = 80\,\mu\text{A/V}^2$、$V'_{An} = |V'_{Ap}| = 8\,\text{V/}\mu\text{m}$，$V_{DD} = V_{SS} = 1.65\,\text{V}$。所有元件取通道長度 $L = 1\,\mu\text{m}$ 且具有相同的 $|V_{OV}|$；設 $I = 200\,\mu\text{A}$、$I_{D6} = 0.5\,\text{mA}$。求各電晶體的 $W/L$、輸入共模範圍、最大輸出擺幅、$R_{in}$、$R_o$，以及可達成的 CMRR 與 PSRR。

**Original (EN):** Example 13.1 Design the two-stage CMOS op amp to obtain a dc gain of $1000\,\text{V/V}$ using a $0.3\text{-}\mu\text{m}$ process ($V_{tn} = |V_{tp}| = 0.5\,\text{V}$, $k'_n = 200\,\mu\text{A/V}^2$, $k'_p = 80\,\mu\text{A/V}^2$, $V'_{An} = |V'_{Ap}| = 8\,\text{V/}\mu\text{m}$, $V_{DD} = V_{SS} = 1.65\,\text{V}$). Use $L = 1\,\mu\text{m}$ for all devices, equal $|V_{OV}|$, $I = 200\,\mu\text{A}$, and $I_{D6} = 0.5\,\text{mA}$. Specify $W/L$ ratios for all transistors, input common-mode range, maximum output swing, $R_{in}$, $R_o$, CMRR, and PSRR.

<template #solution>

詳解見課本 p.951–953。

</template>
</PracticeCard>

<PracticeCard id="elec-ch13-example-13-2" title="Example 13.2｜摺疊式共源共柵（Folded-Cascode）CMOS Op Amp 設計" type="example" source="Sedra/Smith 8e p.962 (PDF 992), Example 13.2" topic="摺疊式共源共柵 Op Amp">

**中文題幹：** 考慮 Fig. 13.10 的 CMOS 摺疊式共源共柵運算放大器設計，設 $I = 200\,\mu\text{A}$、$I_B = 150\,\mu\text{A}$，所有電晶體 $|V_{OV}| = 0.2\,\text{V}$、$L = 0.4\,\mu\text{m}$，負載電容 $C_L = 2\,\text{pF}$。採用 $0.18\text{-}\mu\text{m}$ 製程參數（NMOS：$k'_n = 387\,\mu\text{A/V}^2$、$V'_{An} = 5\,\text{V/}\mu\text{m}$；PMOS：$k'_p = 86\,\mu\text{A/V}^2$、$|V'_{Ap}| = 6\,\text{V/}\mu\text{m}$），$V_{DD} = 1.8\,\text{V}$、$V_{SS} = 0\,\text{V}$、$|V_t| = 0.5\,\text{V}$。求各電晶體的 $I_D$、$g_m$、$r_o$ 與 $W/L$，並求容許 $V_{ICM}$ 範圍、輸出電壓擺幅、$A_v$、$f_t$、$f_p$、迴轉率 $\text{SR}$ 與總功耗。

**Original (EN):** Example 13.2 Consider the design of the CMOS folded-cascode op amp in Fig. 13.10 with $I = 200\,\mu\text{A}$, $I_B = 150\,\mu\text{A}$, $|V_{OV}| = 0.2\,\text{V}$, $L = 0.4\,\mu\text{m}$, and $C_L = 2\,\text{pF}$ in the $0.18\text{-}\mu\text{m}$ process (NMOS: $k'_n = 387\,\mu\text{A/V}^2$, $V'_{An} = 5\,\text{V/}\mu\text{m}$; PMOS: $k'_p = 86\,\mu\text{A/V}^2$, $|V'_{Ap}| = 6\,\text{V/}\mu\text{m}$), $V_{DD} = 1.8\,\text{V}$, $V_{SS} = 0\,\text{V}$, $|V_t| = 0.5\,\text{V}$. Find $I_D$, $g_m$, $r_o$, $W/L$ for all transistors, $V_{ICM}$ range, output swing, $A_v$, $f_t$, $f_p$, $\text{SR}$, and power dissipation.

<template #solution>

詳解見課本 p.962–964。

</template>
</PracticeCard>

<PracticeCard id="elec-ch13-example-13-3" title="Example 13.3｜雙載子運算放大器輸入級的輸入電阻與電壓增益" type="example" source="Sedra/Smith 8e p.973 (PDF 1003), Example 13.3" topic="雙載子 Op Amp">

**中文題幹：** 求 Fig. 13.18 輸入級的輸入電阻 $R_{id}$ 與電壓增益。假設 $V_{ICM} = 0.8\,\text{V}$ 使 $Q_3$–$Q_4$ 截止，$Q_5$ 提供 $10\,\mu\text{A}$，$Q_7$–$Q_{10}$ 各偏壓於 $10\,\mu\text{A}$，且四顆共源共柵電晶體皆工作於主動區。第二級輸入電阻 $R_i = 2\,\text{M}\Omega$，射極退化電阻 $R_7 = R_8 = 20\,\text{k}\Omega$、$R_9 = R_{10} = 30\,\text{k}\Omega$，元件參數為 $\beta_n = 40$、$\beta_p = 10$、$V_{An} = 30\,\text{V}$、$|V_{Ap}| = 20\,\text{V}$。

**Original (EN):** Example 13.3 Find the input resistance and voltage gain of the input stage shown in Fig. 13.18. Let $V_{ICM} = 0.8\,\text{V}$ so that $Q_3$–$Q_4$ are off, $Q_5$ supplies $10\,\mu\text{A}$, each of $Q_7$–$Q_{10}$ is biased at $10\,\mu\text{A}$, and all four cascode transistors operate in active mode. Given $R_i = 2\,\text{M}\Omega$, $R_7 = R_8 = 20\,\text{k}\Omega$, $R_9 = R_{10} = 30\,\text{k}\Omega$, $\beta_n = 40$, $\beta_p = 10$, $V_{An} = 30\,\text{V}$, $|V_{Ap}| = 20\,\text{V}$.

<template #solution>

詳解見課本 p.973–975。

</template>
</PracticeCard>

<PracticeCard id="elec-ch13-example-13-4" title="Example 13.4｜共模回授（CMF）電路分析" type="example" source="Sedra/Smith 8e p.978 (PDF 1008), Example 13.4" topic="共模回授">

**中文題幹：** 分析 Fig. 13.21 雙載子運算放大器第二級中的共模回授（CMF）電路如何利用負回授抑制輸出共模電壓 $V_{CM}$ 的偏移，並維持 $Q_7$–$Q_{10}$ 工作於主動區。

**Original (EN):** Example 13.4 Analyze the common-mode feedback (CMF) circuit in Fig. 13.21 (p.977–978) to verify how negative feedback minimizes changes in $V_{CM}$ and keeps transistors $Q_7$–$Q_{10}$ in the active region.

<template #solution>

詳解見課本 p.977–978。

</template>
</PracticeCard>

<PracticeCard id="elec-ch13-example-13-5" title="Example 13.5｜741 運算放大器輸入級的 CMRR" type="example" source="Sedra/Smith 8e p.986 (PDF 1016), Example 13.5" topic="741 運算放大器">

**中文題幹：** 求 741 運算放大器輸入級的共模拒斥比（CMRR）。假設電路完全對稱，僅在電流鏡負載存在不匹配，使電流鏡的電流轉移比產生誤差而變為 $(1 - \varepsilon_M)$。

**Original (EN):** Example 13.5 Find the CMRR of the 741 input stage. Assume that the circuit is balanced except for mismatches in the current-mirror load that result in an error in the mirror's current-transfer ratio, so that the ratio becomes $(1 - \varepsilon_M)$.

<template #solution>

詳解見課本 p.986–987。

</template>
</PracticeCard>
