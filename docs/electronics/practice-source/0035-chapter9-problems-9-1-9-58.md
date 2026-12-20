# 第九章 Problems 9.1–9.58

<PracticeProgress total="116" prefix="elec-ch9-problem-9-" />

> 本頁依 Sedra & Smith《Microelectronic Circuits》第 8 版第九章（Differential and Multistage Amplifiers）原文整理，提供繁體中文與英文雙語題幹，並內嵌教材裁切之電路圖（`Figure P9.x`）。

<PracticeCard id="elec-ch9-problem-9-1" title="Problem 9.1｜NMOS 差動對偏壓與輸入共模範圍" type="exercise" source="Sedra/Smith 8e p.654 (PDF 684), Problem 9.1" topic="MOS 差動對">

**中文題幹：** 如 Fig. 9.2 所示施加共模電壓 $V_{CM}$ 的 NMOS 差動對，設 $V_{DD} = V_{SS} = 1.0\,\text{V}$、$k'_n = 0.4\,\text{mA/V}^2$、$(W/L)_{1,2} = 10$、$V_{tn} = 0.4\,\text{V}$、$I = 0.16\,\text{mA}$、$R_D = 5\,\text{k}\Omega$，忽略通道長度調變。 (a) 求各電晶體的 $V_{OV}$ 與 $V_{GS}$。 (b) 當 $V_{CM} = 0$ 時，求 $V_S$、$I_{D1}$、$I_{D2}$、$V_{D1}$、$V_{D2}$ 與 $V_O$。 (c) 對 $V_{CM} = +0.4\,\text{V}$ 重複 (b)。 (d) 對 $V_{CM} = -0.1\,\text{V}$ 重複 (b)。 (e) 使 $Q_1$ 與 $Q_2$ 維持飽和區的最高 $V_{CM}$ 為何？ (f) 若電流源 $I$ 至少需要 $0.2\,\text{V}$ 方能正常運作，$V_S$ 及 $V_{CM}$ 的最低允許值為何？ (g) 輸入共模範圍為何？

**Original (EN):** 9.1 For an NMOS differential pair with a common-mode voltage $V_{CM}$ applied, as shown in Fig. 9.2, let $V_{DD} = V_{SS} = 1.0\,\text{V}$, $k'_n = 0.4\,\text{mA/V}^2$, $(W/L)_{1,2} = 10$, $V_{tn} = 0.4\,\text{V}$, $I = 0.16\,\text{mA}$, $R_D = 5\,\text{k}\Omega$, and neglect channel-length modulation. (a) Find $V_{OV}$ and $V_{GS}$ for each transistor. (b) For $V_{CM} = 0$, find $V_S$, $I_{D1}$, $I_{D2}$, $V_{D1}$, $V_{D2}$, and $V_O$. (c) Repeat (b) for $V_{CM} = +0.4\,\text{V}$. (d) Repeat (b) for $V_{CM} = -0.1\,\text{V}$. (e) What is the highest value of $V_{CM}$ for which $Q_1$ and $Q_2$ remain in saturation? (f) If current source $I$ requires a minimum voltage of $0.2\,\text{V}$ to operate properly, what is the lowest value allowed for $V_S$ and hence for $V_{CM}$? (g) What is the input common-mode range?

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-2" title="Problem 9.2｜PMOS 差動放大器偏壓與共模範圍" type="exercise" source="Sedra/Smith 8e p.654–655 (PDF 684–685), Problem 9.2" topic="MOS 差動對">

**中文題幹：** 對 Fig. P9.2 的 PMOS 差動放大器，設 $V_{tp} = -0.4\,\text{V}$ 且 $k'_p W/L = 5\,\text{mA/V}^2$，忽略通道長度調變。 (a) 當 $V_{G1} = V_{G2} = 0\,\text{V}$ 時，求 $Q_1$ 與 $Q_2$ 各自的 $|V_{OV}|$ 與 $V_{SG}$，並求 $V_S$、$V_{D1}$、$V_{D2}$ 與 $V_O$。 (b) 若電流源至少需要 $0.2\,\text{V}$，求輸入共模範圍。

**Original (EN):** 9.2 For the PMOS differential amplifier shown in Fig. P9.2, let $V_{tp} = -0.4\,\text{V}$ and $k'_p W/L = 5\,\text{mA/V}^2$. Neglect channel-length modulation. (a) For $V_{G1} = V_{G2} = 0\,\text{V}$, find $|V_{OV}|$ and $V_{SG}$ for each of $Q_1$ and $Q_2$. Also find $V_S$, $V_{D1}$, $V_{D2}$, and $V_O$. (b) If the current source requires a minimum voltage of $0.2\,\text{V}$, find the input common-mode range.

![Figure P9.2 PMOS 差動放大器](../assets/images/ch9-fig-p9-2.png)

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-3" title="Problem 9.3｜NMOS 差動對電流分配與截止電壓" type="exercise" source="Sedra/Smith 8e p.655 (PDF 685), Problem 9.3" topic="MOS 差動對">

**中文題幹：** 對 Problem 9.1 的差動放大器，設 $v_{G2} = 0$ 且 $v_{G1} = v_{id}$。求對應下列各情況的 $v_{id}$ 值，並求各情況下的 $v_S$、$v_{D1}$、$v_{D2}$ 與 $v_O$： (a) $i_{D1} = i_{D2} = 0.08\,\text{mA}$； (b) $i_{D1} = 0.12\,\text{mA}$ 且 $i_{D2} = 0.04\,\text{mA}$； (c) $i_{D1} = 0.16\,\text{mA}$ 且 $i_{D2} = 0$（$Q_2$ 恰好截止）； (d) $i_{D1} = 0.04\,\text{mA}$ 且 $i_{D2} = 0.12\,\text{mA}$； (e) $i_{D1} = 0$（$Q_1$ 恰好截止）且 $i_{D2} = 0.16\,\text{mA}$。

**Original (EN):** 9.3 For the differential amplifier specified in Problem 9.1 let $v_{G2} = 0$ and $v_{G1} = v_{id}$. Find the value of $v_{id}$ that corresponds to each of the following situations: (a) $i_{D1} = i_{D2} = 0.08\,\text{mA}$; (b) $i_{D1} = 0.12\,\text{mA}$ and $i_{D2} = 0.04\,\text{mA}$; (c) $i_{D1} = 0.16\,\text{mA}$ and $i_{D2} = 0$ ($Q_2$ just cuts off); (d) $i_{D1} = 0.04\,\text{mA}$ and $i_{D2} = 0.12\,\text{mA}$; (e) $i_{D1} = 0\,\text{mA}$ ($Q_1$ just cuts off) and $i_{D2} = 0.16\,\text{mA}$. For each case, find $v_S$, $v_{D1}$, $v_{D2}$, and $v_O$.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-4" title="Problem 9.4｜PMOS 差動對完整電流切換範圍" type="exercise" source="Sedra/Smith 8e p.655 (PDF 685), Problem 9.4" topic="MOS 差動對">

**中文題幹：** 對 Problem 9.2 指定的差動放大器，設 $v_{G2} = 0$ 且 $v_{G1} = v_{id}$。求將偏壓電流完全切換至一側所需的 $v_{id}$ 範圍，並給出範圍兩端共源極節點電壓、各汲極電壓與 $v_O$。

**Original (EN):** SIM 9.4 For the differential amplifier specified in Problem 9.2, let $v_{G2} = 0$ and $v_{G1} = v_{id}$. Find the range of $v_{id}$ needed to steer the bias current from one side of the pair to the other. At each end of this range, give the value of the voltage at the common-source terminal, the drain voltages, and $v_O$.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-5" title="Problem 9.5｜大訊號微差輸入的電壓增益估算" type="exercise" source="Sedra/Smith 8e p.655 (PDF 685), Problem 9.5" topic="MOS 差動對">

**中文題幹：** 考慮 Problem 9.1 的差動放大器（$G_2$ 接地且 $v_{G1} = v_{id}$）。調整 $v_{id}$ 使 $i_{D1} = 0.09\,\text{mA}$ 且 $i_{D2} = 0.07\,\text{mA}$，求對應的 $v_{GS2}$、$v_S$、$v_{GS1}$ 與 $v_{id}$。差動輸出電壓 $v_O$ 與電壓增益 $v_O/v_{id}$ 各為何？使 $i_{D1} = 0.07\,\text{mA}$ 且 $i_{D2} = 0.09\,\text{mA}$ 的 $v_{id}$ 值為何？

**Original (EN):** 9.5 Consider the differential amplifier specified in Problem 9.1 with $G_2$ grounded and $v_{G1} = v_{id}$. Let $v_{id}$ be adjusted to the value that causes $i_{D1} = 0.09\,\text{mA}$ and $i_{D2} = 0.07\,\text{mA}$. Find the corresponding values of $v_{GS2}$, $v_S$, $v_{GS1}$, and hence $v_{id}$. What is the difference output voltage $v_O$? What is the voltage gain $v_O/v_{id}$? What value of $v_{id}$ results in $i_{D1} = 0.07\,\text{mA}$ and $i_{D2} = 0.09\,\text{mA}$?

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-6" title="Problem 9.6｜含電流鏡偏壓的 MOS 差動對設計" type="exercise" source="Sedra/Smith 8e p.655 (PDF 685), Problem 9.6" topic="MOS 差動對">

**中文題幹：** 設計 Fig. P9.6 電路，使 $v_{G1} = v_{G2} = 0\,\text{V}$ 時 $Q_1$ 與 $Q_2$ 汲極直流電壓皆為 $0\,\text{V}$。所有電晶體操作在 $V_{OV} = 0.15\,\text{V}$ 下，製程參數為 $V_{tn} = 0.35\,\text{V}$ 與 $\mu_n C_{ox} = 400\,\mu\text{A/V}^2$，忽略通道長度調變。決定 $R$、$R_D$ 與 $Q_1, Q_2, Q_3, Q_4$ 的 $W/L$ 比值。此設計的輸入共模電壓範圍為何？

**Original (EN):** D 9.6 Design the circuit in Fig. P9.6 to obtain a dc voltage of $0\,\text{V}$ at each of the drains of $Q_1$ and $Q_2$ when $v_{G1} = v_{G2} = 0\,\text{V}$. Operate all transistors at $V_{OV} = 0.15\,\text{V}$ and assume that for the process technology in which the circuit is fabricated, $V_{tn} = 0.35\,\text{V}$ and $\mu_n C_{ox} = 400\,\mu\text{A/V}^2$. Neglect channel-length modulation. Determine the values of $R$, $R_D$, and the $W/L$ ratios of $Q_1$, $Q_2$, $Q_3$, and $Q_4$. What is the input common-mode voltage range for your design?

![Figure P9.6 電流鏡偏壓 NMOS 差動對](../assets/images/ch9-fig-p9-6.png)

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-7" title="Problem 9.7｜維持線性度下的高輸入振幅設計" type="exercise" source="Sedra/Smith 8e p.655 (PDF 685), Problem 9.7" topic="MOS 差動對">

**中文題幹：** Exercise 9.3 答案表顯示，隨著差動對最大輸入訊號增加，須藉由提高 $V_{OV}$ 以維持相同的線性度。若 $|v_{id}|_{\max} = 230\,\text{mV}$，利用該表數據決定所需的 $V_{OV}$ 以及對應的 $W/L$ 與 $g_m$。

**Original (EN):** 9.7 The table providing the answers to Exercise 9.3 shows that as the maximum input signal to be applied to the differential pair is increased, linearity is maintained at the same level by operating at a higher $V_{OV}$. If $|v_{id}|_{\max}$ is to be $230\,\text{mV}$, use the data in the table to determine the required $V_{OV}$ and the corresponding values of $W/L$ and $g_m$.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-8" title="Problem 9.8｜非線性項限制下的最大輸入與電流變化" type="exercise" source="Sedra/Smith 8e p.655 (PDF 685), Problem 9.8" topic="MOS 差動對">

**中文題幹：** 利用 Eq. (9.23) 證明，若包含 $v_{id}^2$ 的項必須限制在最大值 $k$ 以內，則最大可能的電晶體電流相對變化率為 $\dfrac{\Delta I_{\max}}{I/2} = 2\sqrt{k(1-k)}$，且對應的最大輸入為 $v_{id,\max} = 2 V_{OV} \sqrt{k}$。針對 $k = 0.01, 0.1, 0.2$ 計算兩個式子的值。

**Original (EN):** 9.8 Use Eq. (9.23) to show that if the term involving $v_{id}^2$ is to be kept to a maximum value of $k$ then the maximum possible fractional change in the transistor current is given by $\dfrac{\Delta I_{\max}}{I/2} = 2\sqrt{k(1-k)}$ and the corresponding maximum value of $v_{id}$ is given by $v_{id,\max} = 2 V_{OV} \sqrt{k}$. Evaluate both expressions for $k = 0.01, 0.1,$ and $0.2$.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-9" title="Problem 9.9｜由完全切換電壓反推過驅動電壓與偏壓電流" type="exercise" source="Sedra/Smith 8e p.655 (PDF 685), Problem 9.9" topic="MOS 差動對">

**中文題幹：** 以電流源 $I = 100\,\mu\text{A}$ 偏壓的某 MOS 差動放大器在施加 $v_{id} = 0.25\,\text{V}$ 時電流會完全切換至單側。當 $v_{id} = 0$ 時，$Q_1$ 與 $Q_2$ 操作在多大的過驅動電壓？若要使完全切換電壓提高至 $0.5\,\text{V}$，偏壓電流 $I$ 須改為多少？

**Original (EN):** 9.9 A MOS differential amplifier biased with a current source $I = 100\,\mu\text{A}$ is found to switch currents completely to one side of the pair when a difference signal $v_{id} = 0.25\,\text{V}$ is applied. At what overdrive voltage will each of $Q_1$ and $Q_2$ be operating when $v_{id} = 0$? If $v_{id}$ for full current switching is to be $0.5\,\text{V}$, what must the bias current $I$ be changed to?

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-10" title="Problem 9.10｜指定轉導與過驅動電壓的差動對設計" type="exercise" source="Sedra/Smith 8e p.655–656 (PDF 685–686), Problem 9.10" topic="MOS 差動對">

**中文題幹：** 設計 Fig. 9.5 的 MOS 差動放大器使其操作於 $V_{OV} = 0.2\,\text{V}$ 並提供 $g_m = 2\,\text{mA/V}$。指定 $W/L$ 比值與偏壓電流。製程參數為 $V_t = 0.5\,\text{V}$ 與 $\mu_n C_{ox} = 400\,\mu\text{A/V}^2$。

**Original (EN):** D 9.10 Design the MOS differential amplifier of Fig. 9.5 to operate at $V_{OV} = 0.2\,\text{V}$ and to provide a transconductance $g_m$ of $2\,\text{mA/V}$. Specify the $W/L$ ratios and the bias current. The technology available provides $V_t = 0.5\,\text{V}$ and $\mu_n C_{ox} = 400\,\mu\text{A/V}^2$.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-11" title="Problem 9.11｜指定電流比值所需的差動輸入電壓" type="exercise" source="Sedra/Smith 8e p.656 (PDF 686), Problem 9.11" topic="MOS 差動對">

**中文題幹：** 對 Fig. 9.5 的 MOS 差動對，以 $V_{OV}$ 表示滿足下列條件的 $v_{id} = v_{G1} - v_{G2}$： (a) 使 $i_{D1}$ 較平衡值 $I/2$ 增加 $10\%$； (b) 使 $i_{D1}/i_{D2} = 1.0, 2.0, 1.1, 1.01, 20$。

**Original (EN):** *9.11 For the MOS differential pair in Fig. 9.5, specify the value of $v_{id} = v_{G1} - v_{G2}$, in terms of $V_{OV}$, that (a) causes $i_{D1}$ to increase by $10\%$ above its equilibrium value of $I/2$. (b) makes $i_{D1}/i_{D2} = 1.0; 2.0; 1.1; 1.01; 20$.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-12" title="Problem 9.12｜NMOS 差動放大器小訊號增益計算" type="exercise" source="Sedra/Smith 8e p.656 (PDF 686), Problem 9.12" topic="MOS 差動對">

**中文題幹：** 某 NMOS 差動放大器操作於 $I = 0.2\,\text{mA}$、$W/L = 12.5$、$\mu_n C_{ox} = 400\,\mu\text{A/V}^2$、$V_A = 5\,\text{V}$ 與 $R_D = 20\,\text{k}\Omega$。求 $V_{OV}$、$g_m$、$r_o$ 與 $A_d$。

**Original (EN):** 9.12 An NMOS differential amplifier is operated at a bias current $I$ of $0.2\,\text{mA}$ and has a $W/L$ ratio of $12.5$, $\mu_n C_{ox} = 400\,\mu\text{A/V}^2$, $V_A = 5\,\text{V}$, and $R_D = 20\,\text{k}\Omega$. Find $V_{OV}$, $g_m$, $r_o$, and $A_d$.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-13" title="Problem 9.13｜滿足線性度與增益規格的 NMOS 差動對設計" type="exercise" source="Sedra/Smith 8e p.656 (PDF 686), Problem 9.13" topic="MOS 差動對">

**中文題幹：** 設計一個 NMOS 差動放大器，使其在高達 $0.1\,\text{V}$ 的差動輸入電壓下仍能將 Eq. (9.23) 根號內的非線性項限制在 $0.04$ 以下。需要 $g_m = 2\,\text{mA/V}$，且在最大輸入時提供 $1\,\text{V}$ 的差動輸出訊號。求所需的 $V_{OV}$、$I$、$R_D$ 與 $W/L$（設 $\mu_n C_{ox} = 200\,\mu\text{A/V}^2$、$\lambda = 0$）。

**Original (EN):** D 9.13 Design an NMOS differential amplifier to operate with a differential input voltage that can be as high as $0.1\,\text{V}$ while keeping the nonlinear term under the square root in Eq. (9.23) to a maximum of $0.04$. A transconductance of $2\,\text{mA/V}$ is needed, and the amplifier must provide a differential output signal of $1\,\text{V}$ when the input is at its maximum value. Find the required values of $V_{OV}$, $I$, $R_D$, and $W/L$. Assume that the technology available has $\mu_n C_{ox} = 200\,\mu\text{A/V}^2$ and $\lambda = 0$.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-14" title="Problem 9.14｜±1 V 電源與功耗限制下的 MOS 差動對設計" type="exercise" source="Sedra/Smith 8e p.656 (PDF 686), Problem 9.14" topic="MOS 差動對">

**中文題幹：** 設計採用 $\pm 1\text{-V}$ 電源且平衡態功耗不超過 $1\,\text{mW}$ 的 MOS 差動放大器。差動電壓增益 $A_d = 10\,\text{V/V}$，輸出共模直流電壓為 $0.2\,\text{V}$。假設 $\mu_n C_{ox} = 400\,\mu\text{A/V}^2$ 並忽略厄利效應。指定 $I$、$R_D$ 與 $W/L$。

**Original (EN):** D 9.14 Design a MOS differential amplifier to operate from $\pm 1\text{-V}$ power supplies and dissipate no more than $1\,\text{mW}$ in the equilibrium state. The differential voltage gain $A_d$ is to be $10\,\text{V/V}$ and the output common-mode dc voltage is to be $0.2\,\text{V}$. (Note: This is the dc voltage at the drains.) Assume $\mu_n C_{ox} = 400\,\mu\text{A/V}^2$ and neglect the Early effect. Specify $I$, $R_D$, and $W/L$.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-15" title="Problem 9.15｜低壓 ±0.6 V MOS 差動放大器設計" type="exercise" source="Sedra/Smith 8e p.656 (PDF 686), Problem 9.15" topic="MOS 差動對">

**中文題幹：** 設計採用 $\pm 0.6\text{-V}$ 電源且平衡態功耗不超過 $0.3\,\text{mW}$ 的 MOS 差動放大器。選定 $V_{OV}$ 使將電流完全切換至單側的 $v_{id} = 0.2\,\text{V}$。差動電壓增益 $A_d = 8\,\text{V/V}$，設 $k'_n = 500\,\mu\text{A/V}^2$ 並忽略厄利效應。指定 $I$、$R_D$ 與 $W/L$。

**Original (EN):** D 9.15 Design a MOS differential amplifier to operate from $\pm 0.6\text{-V}$ supplies and dissipate no more than $0.3\,\text{mW}$ in its equilibrium state. Select the value of $V_{OV}$ so that the value of $v_{id}$ that steers the current from one side of the pair to the other is $0.2\,\text{V}$. The differential voltage gain $A_d$ is to be $8\,\text{V/V}$. Assume $k'_n = 500\,\mu\text{A/V}^2$ and neglect the Early effect. Specify the required values of $I$, $R_D$, and $W/L$.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-16" title="Problem 9.16｜47 kΩ 負載差動放大器參數與最低電源電壓" type="exercise" source="Sedra/Smith 8e p.656 (PDF 686), Problem 9.16" topic="MOS 差動對">

**中文題幹：** 汲極電阻均為 $R_D = 47\,\text{k}\Omega$ 的 NMOS 差動放大器具有差動增益 $A_d = 20\,\text{V/V}$。 (a) 兩電晶體的 $g_m$ 為何？ (b) 若各電晶體操作於 $V_{OV} = 0.2\,\text{V}$，$I$ 必須為多少？ (c) $v_{id} = 0$ 時，各 $R_D$ 兩端的直流壓降為何？ (d) 若以平衡方式施加峰對峰值 $20\,\text{mV}$ 正弦波 $v_{id}$ 並疊加於 $V_{CM} = 0.5\,\text{V}$，各汲極正弦訊號峰值為何？ (e) 為確保 $Q_1$ 與 $Q_2$ 始終工作在飽和區，$V_{DD}$ 最低須為多少？（設 $V_t = 0.5\,\text{V}$。）

**Original (EN):** 9.16 An NMOS differential amplifier with equal drain resistors, $R_D = 47\,\text{k}\Omega$, has a differential gain $A_d$ of $20\,\text{V/V}$. (a) What is the value of $g_m$ for each of the two transistors? (b) If each of the two transistors is operating at an overdrive voltage $V_{OV} = 0.2\,\text{V}$, what must the value of $I$ be? (c) For $v_{id} = 0$, what is the dc voltage across each $R_D$? (d) If $v_{id}$ is $20\text{-mV}$ peak-to-peak sine wave applied in a balanced manner but superimposed on $V_{CM} = 0.5\,\text{V}$, what is the peak of the sine-wave signal at each drain? (e) What is the lowest value that $V_{DD}$ must have to ensure saturation-mode operation for $Q_1$ and $Q_2$ at all times? Assume $V_t = 0.5\,\text{V}$.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-17" title="Problem 9.17｜差動對與共源放大器的偏壓電流及功耗比較" type="exercise" source="Sedra/Smith 8e p.656 (PDF 686), Problem 9.17" topic="MOS 差動對">

**中文題幹：** 某 MOS 差動放大器設計成其差動增益 $A_d$ 等於共源放大器的電壓增益；兩者使用相同的 $R_D$ 與電源電壓，且所有電晶體具有相同的 $W/L$ 比值。差動對的偏壓電流 $I$ 相對於 CS 放大器的 $I_D$ 應為多少？兩電路的功耗比為何？

**Original (EN):** 9.17 A MOS differential amplifier is designed to have a differential gain $A_d$ equal to the voltage gain obtained from a common-source amplifier. Both amplifiers utilize the same values of $R_D$ and supply voltages, and all the transistors have the same $W/L$ ratios. What must the bias current $I$ of the differential pair be relative to the bias current $I_D$ of the CS amplifier? What is the ratio of the power dissipation of the two circuits?

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-18" title="Problem 9.18｜同增益同功耗下差動對與共源放大器寬度比較" type="exercise" source="Sedra/Smith 8e p.656 (PDF 686), Problem 9.18" topic="MOS 差動對">

**中文題幹：** 某差動放大器設計成與共源放大器具有相同的電壓增益、相同的 $R_D$ 與電源電壓，且靜態功耗相同，所有電晶體通道長度亦相同。差動對電晶體的寬度 $W$ 相對於 CS 電晶體寬度必須為多少？

**Original (EN):** 9.18 A differential amplifier is designed to have a differential voltage gain equal to the voltage gain of a common-source amplifier. Both amplifiers use the same values of $R_D$ and supply voltages and are designed to dissipate equal amounts of power in their equilibrium or quiescent state. As well, all the transistors use the same channel length. What must the width $W$ of the differential-pair transistors be relative to the width of the CS transistor?

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-19" title="Problem 9.19｜二極體連接 PMOS 負載 MOS 差動放大器" type="exercise" source="Sedra/Smith 8e p.656–657 (PDF 686–687), Problem 9.19" topic="MOS 差動對">

**中文題幹：** Fig. P9.19 顯示以二極體連接 PMOS 電晶體 $Q_3$ 與 $Q_4$ 作為汲極負載的 MOS 差動放大器。設 $Q_1, Q_2$ 匹配且 $Q_3, Q_4$ 匹配。 (a) 畫出差動半電路並推導 $A_d$ 以 $g_{m1,2}, g_{m3,4}, r_{o1,2}, r_{o3,4}$ 表示的式子。 (b) 忽略輸出電阻 $r_o$ 的影響，求 $A_d$ 以 $\mu_n, \mu_p, (W/L)_{1,2}, (W/L)_{3,4}$ 表示的式子。 (c) 若 $\mu_n = 4\mu_p$ 且四顆電晶體通道長度相同，求使 $A_d = 10\,\text{V/V}$ 的 $W_{1,2}/W_{3,4}$。

**Original (EN):** D 9.19 Figure P9.19 shows a MOS differential amplifier with the drain resistors $R_D$ implemented using diode-connected PMOS transistors, $Q_3$ and $Q_4$. Let $Q_1$ and $Q_2$ be matched, and $Q_3$ and $Q_4$ be matched. (a) Find the differential half-circuit and use it to derive an expression for $A_d$ in terms of $g_{m1,2}$, $g_{m3,4}$, $r_{o1,2}$, and $r_{o3,4}$. (b) Neglecting the effect of the output resistances $r_o$, find $A_d$ in terms of $\mu_n$, $\mu_p$, $(W/L)_{1,2}$ and $(W/L)_{3,4}$. (c) If $\mu_n = 4\mu_p$ and all four transistors have the same channel length, find $(W_{1,2}/W_{3,4})$ that results in $A_d = 10\,\text{V/V}$.

![Figure P9.19 二極體連接 PMOS 負載差動放大器](../assets/images/ch9-fig-p9-19.png)

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-20" title="Problem 9.20｜源極退化電阻 RS 的差動半電路增益" type="exercise" source="Sedra/Smith 8e p.657 (PDF 687), Problem 9.20" topic="MOS 差動對">

**中文題幹：** 畫出 Fig. P9.20 差動放大器的差動半電路，並推導差動增益 $A_d = v_{od}/v_{id}$ 以 $g_m, R_D, R_S$ 表示的式子（忽略厄利效應）。當 $R_S = 0$ 時增益為何？多大的 $R_S$（以 $1/g_m$ 表示）會使增益減半？

**Original (EN):** 9.20 Find the differential half-circuit for the differential amplifier shown in Fig. P9.20 and use it to derive an expression for the differential gain $A_d = v_{od}/v_{id}$ in terms of $g_m$, $R_D$, and $R_S$. Neglect the Early effect. What is the gain with $R_S = 0$? What is the value of $R_S$ (in terms of $1/g_m$) that reduces the gain to half this value?

![Figure P9.20 具源極退化電阻之 MOS 差動對](../assets/images/ch9-fig-p9-20.png)

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-21" title="Problem 9.21｜以三極體區 MOSFET 實現可調源極退化電阻" type="exercise" source="Sedra/Smith 8e p.657 (PDF 687), Problem 9.21" topic="MOS 差動對">

**中文題幹：** Fig. P9.20 的電阻 $R_S$ 可如 Fig. P9.21 所示以操作在三極體區的 MOSFET $Q_3$ 實現，並由閘極電壓 $V_C$ 控制。 (a) 當 $v_{G1} = v_{G2} = 0\,\text{V}$ 且 $Q_1, Q_2$ 在飽和區時，以 $V_{OV}$ 與 $V_t$ 表示源極直流電壓。 (b) 在 (a) 的情況下，$Q_3$ 流過多少電流？以 $V_C, V_{OV}, V_t$ 表示 $Q_3$ 的過驅動電壓 $V_{OV3}$。 (c) 當施加小訊號 $v_{G1} = +v_{id}/2, v_{G2} = -v_{id}/2$ 時，以 $V_{OV3}$ 表示 $Q_3$ 的電阻 $r_{DS} = R_S$；若三顆電晶體 $W/L$ 相同，以 $V_{OV}, V_{OV3}, g_{m1,2}$ 表示 $R_S$。 (d) 求使 (i) $R_S = 1/g_{m1,2}$ 與 (ii) $R_S = 0.5/g_{m1,2}$ 的 $V_{OV3}$ 與 $V_C$。

**Original (EN):** *9.21 The resistance $R_S$ in the circuit of Fig. P9.20 can be implemented by using a MOSFET operated in the triode region, as shown in Fig. P9.21. Here $Q_3$ implements $R_S$, with the value of $R_S$ determined by the voltage $V_C$ at the gate of $Q_3$. (a) With $v_{G1} = v_{G2} = 0\,\text{V}$, and assuming that $Q_1$ and $Q_2$ are operating in saturation, what dc voltages appear at the sources of $Q_1$ and $Q_2$? Express these in terms of the overdrive voltage $V_{OV}$ at which each of $Q_1$ and $Q_2$ operates, and $V_t$. (b) For the situation in (a), what current flows in $Q_3$? What overdrive voltage $V_{OV3}$ is $Q_3$ operating at, in terms of $V_C$, $V_{OV}$, and $V_t$? (c) Now consider the case $v_{G1} = +v_{id}/2$ and $v_{G2} = -v_{id}/2$, where $v_{id}$ is a small signal. Convince yourself that $Q_3$ now conducts current and operates in the triode region with a small $v_{DS}$. What resistance $r_{DS}$ does it have, expressed in terms of the overdrive voltage $V_{OV3}$ at which it is operating? This is the resistance $R_S$. Now if all three transistors have the same $W/L$, express $R_S$ in terms of $V_{OV}$, $V_{OV3}$, and $g_{m1,2}$. (d) Find $V_{OV3}$ and hence $V_C$ that result in (i) $R_S = 1/g_{m1,2}$; (ii) $R_S = 0.5/g_{m1,2}$.

![Figure P9.21 MOSFET 實現可調 RS](../assets/images/ch9-fig-p9-21.png)

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-22" title="Problem 9.22｜雙三極體 MOSFET 實現源極退化電阻" type="exercise" source="Sedra/Smith 8e p.657–658 (PDF 687–688), Problem 9.22" topic="MOS 差動對">

**中文題幹：** Fig. P9.22 以兩顆操作於三極體區且匹配的 MOSFET $Q_3, Q_4$ 串聯實現 $R_S = r_{DS3} + r_{DS4}$。假設 $Q_1, Q_2$ 匹配且於 $I/2$ 下操作在 $V_{OV}$。 (a) 當 $v_{G1} = v_{G2} = 0\,\text{V}$ 時，求 $Q_1, Q_2$ 源極直流電壓、$Q_3, Q_4$ 電流與過驅動電壓，並以 $(W/L)_{1,2}, (W/L)_{3,4}, g_{m1,2}$ 表示 $r_{DS}$ 與 $R_S$。 (b) 當施加小訊號 $v_{G1} = v_{id}/2, v_{G2} = -v_{id}/2$ 時，以 $g_{m1,2}, R_D, (W/L)_{1,2}, (W/L)_{3,4}$ 表示電壓增益 $A_d = v_o/v_{id}$。

**Original (EN):** *9.22 The circuit of Fig. P9.22 shows an effective way of implementing the resistance $R_S$ needed for the circuit in Fig. P9.20. Here $R_S$ is realized as the series equivalent of two MOSFETs $Q_3$ and $Q_4$ that are operated in the triode region, thus, $R_S = r_{DS3} + r_{DS4}$. Assume that $Q_1$ and $Q_2$ are matched and operate in saturation at an overdrive voltage $V_{OV}$ that corresponds to a drain bias current of $I/2$. Also, assume that $Q_3$ and $Q_4$ are matched. (a) With $v_{G1} = v_{G2} = 0\,\text{V}$, what dc voltages appear at the sources of $Q_1$ and $Q_2$? What current flows through $Q_3$ and $Q_4$? At what overdrive voltages are $Q_3$ and $Q_4$ operating? Find an expression for $r_{DS}$ for each of $Q_3$ and $Q_4$ and hence for $R_S$ in terms of $(W/L)_{1,2}$, $(W/L)_{3,4}$, and $g_{m1,2}$. (b) Now with $v_{G1} = v_{id}/2$ and $v_{G2} = -v_{id}/2$, where $v_{id}$ is a small signal, find an expression of the voltage gain $A_d = v_o/v_{id}$ in terms of $g_{m1,2}$, $R_D$, $(W/L)_{1,2}$, and $(W/L)_{3,4}$.

![Figure P9.22 雙三極體 MOSFET 源極退化電路](../assets/images/ch9-fig-p9-22.png)

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-23" title="Problem 9.23｜主動負載 MOS 差動放大器設計" type="exercise" source="Sedra/Smith 8e p.658 (PDF 688), Problem 9.23" topic="MOS 差動對">

**中文題幹：** Fig. P9.23 顯示主動負載差動放大器（未畫出決定汲極直流電壓的偏壓電路）。設計使滿足：(a) $A_d = 25\,\text{V/V}$；(b) $I_{\text{REF}} = I = 200\,\mu\text{A}$；(c) $Q_1, Q_2$ 閘極直流電壓 $+0.4\,\text{V}$；(d) $Q_3, Q_4, Q_5$ 閘極直流電壓 $-0.4\,\text{V}$。製程參數為 $\mu_n C_{ox} = 4\mu_p C_{ox} = 400\,\mu\text{A/V}^2$、$V_{tn} = |V_{tp}| = 0.4\,\text{V}$、$V_{An} = |V_{Ap}| = 5\,\text{V}$。指定 $R$、所有電晶體的 $W/L$、$I_D$ 與 $|V_{GS}|$（直流計算忽略通道長度調變）。

**Original (EN):** D *9.23 Figure P9.23 shows a circuit for a differential amplifier with an active load. Here $Q_1$ and $Q_2$ form the differential pair, while the current source transistors $Q_4$ and $Q_5$ form the active loads for $Q_1$ and $Q_2$, respectively. The dc bias circuit that establishes an appropriate dc voltage at the drains of $Q_1$ and $Q_2$ is not shown. It is required to design the circuit to meet the following specifications: (a) Differential gain $A_d = 25\,\text{V/V}$. (b) $I_{\text{REF}} = I = 200\,\mu\text{A}$. (c) The dc voltage at the gates of $Q_1$ and $Q_2$ is $+0.4\,\text{V}$. (d) The dc voltage at the gates of $Q_3$, $Q_4$, and $Q_5$ is $-0.4\,\text{V}$. The technology available is specified as follows: $\mu_n C_{ox} = 4\mu_p C_{ox} = 400\,\mu\text{A/V}^2$; $V_{tn} = |V_{tp}| = 0.4\,\text{V}$, $V_{An} = |V_{Ap}| = 5\,\text{V}$. Specify the required value of $R$ and the $W/L$ ratios for all transistors. Also specify $I_D$ and $|V_{GS}|$ at which each transistor is operating. For dc bias calculations you may neglect channel-length modulation.

![Figure P9.23 主動負載 MOS 差動放大器](../assets/images/ch9-fig-p9-23.png)

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-24" title="Problem 9.24｜W/L 兩倍嚴重失配下的差動對分析" type="exercise" source="Sedra/Smith 8e p.658 (PDF 688), Problem 9.24" topic="MOS 差動對">

**中文題幹：** 某設計錯誤導致 Fig. P9.24 電路嚴重失配，$Q_2$ 的 $W/L$ 為 $Q_1$ 的兩倍。若 $v_{id}$ 為小正弦訊號，求：(a) $I_{D1}$ 與 $I_{D2}$；(b) $Q_1, Q_2$ 各自的 $V_{OV}$；(c) 以 $R_D, I, V_{OV}$ 表示的差動增益 $A_d$。

**Original (EN):** *9.24 A design error has resulted in a gross mismatch in the circuit of Fig. P9.24. Specifically, $Q_2$ has twice the $W/L$ ratio of $Q_1$. If $v_{id}$ is a small sine-wave signal, find: (a) $I_{D1}$ and $I_{D2}$. (b) $V_{OV}$ for each of $Q_1$ and $Q_2$. (c) The differential gain $A_d$ in terms of $R_D$, $I$, and $V_{OV}$.

![Figure P9.24 嚴重失配的 MOS 差動對](../assets/images/ch9-fig-p9-24.png)

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-25" title="Problem 9.25｜疊接 MOS 差動放大器 600 V/V 設計" type="exercise" source="Sedra/Smith 8e p.658 (PDF 688), Problem 9.25" topic="MOS 差動對">

**中文題幹：** 對 Fig. 9.13(a) 的疊接差動放大器，證明若所有電晶體通道長度相同、操作於相同的 $|V_{OV}|$ 且 $V'_{An} = |V'_{Ap}| = |V'_A|$，則差動增益為 $A_d = 2(|V_A|/|V_{OV}|)^2$。接著設計此放大器以達到 $600\,\text{V/V}$ 增益（設 $|V_{OV}| = 0.15\,\text{V}$、$|V'_A| = 5\,\text{V}/\mu\text{m}$、$V_{DD} = V_{SS} = 0.9\,\text{V}$），指定通道長度 $L$；若平衡態功耗限制在 $0.6\,\text{mW}$ 且欲使 $g_m$ 盡可能大，應選用何種偏壓電流 $I$？

**Original (EN):** D 9.25 For the cascode differential amplifier of Fig. 9.13(a), show that if all transistors have the same channel length and are operated at the same $|V_{OV}|$ and assuming that $V'_{An} = |V'_{Ap}| = |V'_A|$, the differential gain $A_d$ is given by $A_d = 2(|V_A|/|V_{OV}|)^2$. Now design the amplifier to obtain a differential gain of $600\,\text{V/V}$. Use $|V_{OV}| = 0.15\,\text{V}$. If $|V'_A| = 5\,\text{V}/\mu\text{m}$, specify the required channel length $L$. If $g_m$ is to be as high as possible but the power dissipation in the amplifier (in equilibrium) is to be limited to $0.6\,\text{mW}$, what bias current $I$ would you use? Let $V_{DD} = V_{SS} = 0.9\,\text{V}$.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-26" title="Problem 9.26｜BJT 差動放大器射極與輸出電壓" type="exercise" source="Sedra/Smith 8e p.658 (PDF 688), Problem 9.26" topic="BJT 差動對">

**中文題幹：** 對 Fig. 9.15(a) 的差動放大器，設 $I = 0.2\,\text{mA}$、$V_{CC} = V_{EE} = 1.5\,\text{V}$、$V_{CM} = -0.5\,\text{V}$、$R_C = 5\,\text{k}\Omega$ 與 $\beta = 100$。假設 BJT 在 $i_C = 1\,\text{mA}$ 時 $v_{BE} = 0.7\,\text{V}$。求射極電壓與輸出電壓。

**Original (EN):** 9.26 For the differential amplifier of Fig. 9.15(a) let $I = 0.2\,\text{mA}$, $V_{CC} = V_{EE} = 1.5\,\text{V}$, $V_{CM} = -0.5\,\text{V}$, $R_C = 5\,\text{k}\Omega$, and $\beta = 100$. Assume that the BJTs have $v_{BE} = 0.7\,\text{V}$ at $i_C = 1\,\text{mA}$. Find the voltage at the emitters and at the outputs.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-27" title="Problem 9.27｜npn 差動對大訊號切換電壓計算" type="exercise" source="Sedra/Smith 8e p.659 (PDF 689), Problem 9.27" topic="BJT 差動對">

**中文題幹：** 一個 $I = 0.2\,\text{mA}$、$V_{CC} = V_{EE} = 1.5\,\text{V}$、$R_C = 5\,\text{k}\Omega$ 的 npn 差動放大器使用 $\beta = 100$ 且 $i_C = 1\,\text{mA}$ 時 $v_{BE} = 0.7\,\text{V}$ 的 BJT。若 $v_{B2} = 0$，求 $v_{B1} = +0.5\,\text{V}$ 與 $v_{B1} = -0.5\,\text{V}$ 時的 $V_E, V_{C1}, V_{C2}$（設電流源至少需 $0.3\,\text{V}$ 壓降）。

**Original (EN):** 9.27 An npn differential amplifier with $I = 0.2\,\text{mA}$, $V_{CC} = V_{EE} = 1.5\,\text{V}$, and $R_C = 5\,\text{k}\Omega$ utilizes BJTs with $\beta = 100$ and $v_{BE} = 0.7\,\text{V}$ at $i_C = 1\,\text{mA}$. If $v_{B2} = 0$, find $V_E$, $V_{C1}$, and $V_{C2}$ obtained with $v_{B1} = +0.5\,\text{V}$, and with $v_{B1} = -0.5\,\text{V}$. Assume that the current source requires a minimum of $0.3\,\text{V}$ for proper operation.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-28" title="Problem 9.28｜npn 差動對輸入共模範圍" type="exercise" source="Sedra/Smith 8e p.659 (PDF 689), Problem 9.28" topic="BJT 差動對">

**中文題幹：** 一個 $I = 0.2\,\text{mA}$、$V_{CC} = V_{EE} = 1.5\,\text{V}$、$R_C = 5\,\text{k}\Omega$ 的 npn 差動放大器使用 $\beta = 100$ 且 $i_C = 1\,\text{mA}$ 時 $v_{BE} = 0.7\,\text{V}$ 的 BJT。假設偏壓電流由簡易電流源提供且所有電晶體在主動區至少需 $v_{CE} = 0.3\,\text{V}$，求輸入共模範圍。

**Original (EN):** 9.28 An npn differential amplifier with $I = 0.2\,\text{mA}$, $V_{CC} = V_{EE} = 1.5\,\text{V}$, and $R_C = 5\,\text{k}\Omega$ utilizes BJTs with $\beta = 100$ and $v_{BE} = 0.7\,\text{V}$ at $i_C = 1\,\text{mA}$. Assuming that the bias current is obtained by a simple current source and that all transistors require a minimum $v_{CE}$ of $0.3\,\text{V}$ for operation in the active mode, find the input common-mode range.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-29" title="Problem 9.29｜Exercise 9.7 輸入 -0.3 V 變體" type="exercise" source="Sedra/Smith 8e p.659 (PDF 689), Problem 9.29" topic="BJT 差動對">

**中文題幹：** 將輸入改為 $-0.3\,\text{V}$，重複 Exercise 9.7。

**Original (EN):** 9.29 Repeat Exercise 9.7 for an input of $-0.3\,\text{V}$.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-30" title="Problem 9.30｜20 μA 低電流 npn 差動對分析" type="exercise" source="Sedra/Smith 8e p.659 (PDF 689), Problem 9.30" topic="BJT 差動對">

**中文題幹：** 某 npn 差動對在 $i_C = 1\,\text{mA}$ 時 $v_{BE} = 690\,\text{mV}$、$\beta = 50$，且在 $v_{CE} < 0.3\,\text{V}$ 時離開主動區。集極電阻 $R_C = 82\,\text{k}\Omega$、電源 $\pm 1.2\,\text{V}$，偏壓電流 $I = 20\,\mu\text{A}$ 由簡易電流源提供。 (a) 當 $v_{B1} = v_{B2} = V_{CM} = 0\,\text{V}$ 時，求 $V_E, V_{C1}, V_{C2}$。 (b) 求輸入共模範圍。 (c) 若 $v_{B2} = 0$，求使 $Q_1$ 電流增加 $10\%$ 的 $v_{B1}$。

**Original (EN):** 9.30 An npn differential pair employs transistors for which $v_{BE} = 690\,\text{mV}$ at $i_C = 1\,\text{mA}$, and $\beta = 50$. The transistors leave the active mode at $v_{CE} < 0.3\,\text{V}$. The collector resistors $R_C = 82\,\text{k}\Omega$, and the power supplies are $\pm 1.2\,\text{V}$. The bias current $I = 20\,\mu\text{A}$ and is supplied with a simple current source. (a) For $v_{B1} = v_{B2} = V_{CM} = 0\,\text{V}$, find $V_E$, $V_{C1}$, and $V_{C2}$. (b) Find the input common-mode range. (c) If $v_{B2} = 0$, find the value of $v_{B1}$ that increases the current in $Q_1$ by $10\%$.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-31" title="Problem 9.31｜電源漣波對 BJT 差動放大器輸出的影響" type="exercise" source="Sedra/Smith 8e p.659 (PDF 689), Problem 9.31" topic="BJT 差動對">

**中文題幹：** 考慮施加共模電壓 $V_{CM}$ 的 BJT 差動放大器（Fig. 9.15(a)）。若電源電壓 $V_{CC}$ 含有小振幅、120 Hz 的漣波成分 $v_r$（即變為 $V_{CC} + v_r$），求集極電壓 $v_{C1}, v_{C2}$ 及差動輸出 $v_{od} = v_{C2} - v_{C1}$ 中的漣波成分，並評論差動放大器對此電源漣波的響應。

**Original (EN):** 9.31 Consider the BJT differential amplifier when fed with a common-mode voltage $V_{CM}$ as shown in Fig. 9.15(a). As is often the case, the supply voltage $V_{CC}$ may not be pure dc but might include a ripple component $v_r$ of small amplitude and a frequency of $120\,\text{Hz}$ (see Section 4.6). Thus the supply voltage becomes $V_{CC} + v_r$. Find the ripple component of the collector voltages, $v_{c1}$ and $v_{c2}$, as well as of the difference output voltage $v_{od} = v_{c2} - v_{c1}$. Comment on the differential amplifier response to this undesirable power-supply ripple.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-32" title="Problem 9.32｜滿足 ±0.75 V 共模範圍的 BJT 差動對設計" type="exercise" source="Sedra/Smith 8e p.659 (PDF 689), Problem 9.32" topic="BJT 差動對">

**中文題幹：** 考慮 Fig. 9.14 的差動放大器（設 BJT $\beta$ 很大）： (a) 在 BJT 保持 $v_{CB} = 0$ 主動區的前提下，最大可施加的輸入共模訊號為何？ (b) 若 $V_{CC} = 1.5\,\text{V}$，為允許 $\pm 0.75\,\text{V}$ 的共模輸入訊號應選擇何種 $IR_C$ 值？ (c) 針對 (b) 的 $IR_C$，在 $I$ 平分時每顆電晶體基極電流不超過 $1\,\mu\text{A}$ 的限制下選用最大可能的 $I$ 與 $R_C$（設 $\beta = 100$）。

**Original (EN):** D 9.32 Consider the differential amplifier of Fig. 9.14 and let the BJT $\beta$ be very large: (a) What is the largest input common-mode signal that can be applied while the BJTs remain comfortably in the active region with $v_{CB} = 0$? (b) If the available power supply $V_{CC}$ is $1.5\,\text{V}$, what value of $IR_C$ should you choose in order to allow a common-mode input signal of $\pm 0.75\,\text{V}$? (c) For the value of $IR_C$ found in (b), select values for $I$ and $R_C$. Use the largest possible value for $I$ subject to the constraint that the base current of each transistor (when $I$ divides equally) should not exceed $1\,\mu\text{A}$. Let $\beta = 100$.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-33" title="Problem 9.33｜BJT 差動對大訊號非線性失真評估" type="exercise" source="Sedra/Smith 8e p.659 (PDF 689), Problem 9.33" topic="BJT 差動對">

**中文題幹：** 針對 $v_{id} = 2, 5, 8, 10, 20, 30, 40\,\text{mV}$，計算 Fig. 9.14 差動放大器中射極電流歸一化變化量 $\Delta i_{E1}/I = (i_{E1} - I/2)/I$，並以表格列出 $(\Delta i_{E1}/I)/v_{id}$ 隨 $v_{id}$ 的變化，評論差動對作為放大器的線性度。

**Original (EN):** 9.33 To gain insight into the possibility of nonlinear distortion resulting from large differential input signals applied to the differential amplifier of Fig. 9.14, evaluate the normalized change in the current $i_{E1}$, $\Delta i_{E1}/I = (i_{E1} - I/2)/I$, for differential input signals $v_{id}$ of $2, 5, 8, 10, 20, 30,$ and $40\,\text{mV}$. Use a table to show the ratio $(\Delta i_{E1}/I)/v_{id}$, which represents the proportional transconductance gain of the differential pair, versus $v_{id}$. Comment on the linearity of the differential pair as an amplifier.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-34" title="Problem 9.34｜1 mA BJT 差動放大器設計與最大共模電壓" type="exercise" source="Sedra/Smith 8e p.659 (PDF 689), Problem 9.34" topic="BJT 差動對">

**中文題幹：** 設計 Fig. 9.14 電路，使其在 $v_{id} = 10\,\text{mV}$ 時提供 $1\,\text{V}$ 的差動輸出電壓 $v_o$（可用電流源 $1\,\text{mA}$、電源 $\pm 5\,\text{V}$）。為使電路正常運作，最大可能的輸入共模電壓為何？（設 $\alpha \simeq 1$。）

**Original (EN):** D 9.34 Design the circuit of Fig. 9.14 to provide a differential output voltage $v_o$ of $1\,\text{V}$ when the differential input signal is $10\,\text{mV}$. A current source of $1\,\text{mA}$ and a positive supply of $\pm 5\,\text{V}$ are available. What is the largest possible input common-mode voltage for the circuit to operate as required? Assume $\alpha \simeq 1$.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-35" title="Problem 9.35｜BJT 差動對轉換曲線與增益線性度繪製" type="exercise" source="Sedra/Smith 8e p.659 (PDF 689), Problem 9.35" topic="BJT 差動對">

**中文題幹：** 對 Fig. 9.14 電路（設 $\alpha = 1$、$IR_C = 5\,\text{V}$），利用 Eqs. (9.48) 與 (9.49) 計算 $v_{id} = 2, 5, 10, 15, 20, 25, 30, 35, 40\,\text{mV}$ 時的 $i_{C1}, i_{C2}$ 與 $v_{od} = v_{C2} - v_{C1}$。繪製 $v_{od}$ 對 $v_{id}$ 以及增益 $(v_o/v_{id})$ 對 $v_{id}$ 的關係圖，並評論放大器的線性度。

**Original (EN):** *9.35 For the circuit in Fig. 9.14, assuming $\alpha = 1$ and $IR_C = 5\,\text{V}$, use Eqs. (9.48) and (9.49) to find $i_{C1}$ and $i_{C2}$, and hence determine $v_{od} = v_{C2} - v_{C1}$ for input differential signals $v_{id} = v_{B1} - v_{B2}$ of $2\,\text{mV}, 5\,\text{mV}, 10\,\text{mV}, 15\,\text{mV}, 20\,\text{mV}, 25\,\text{mV}, 30\,\text{mV}, 35\,\text{mV},$ and $40\,\text{mV}$. Plot $v_{od}$ versus $v_{id}$, and hence comment on the amplifier linearity. As another way of visualizing linearity, determine the gain $(v_o/v_{id})$ versus $v_{id}$. Comment on the resulting graph.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-36" title="Problem 9.36｜射極面積兩倍失配的 BJT 差動對平衡電壓" type="exercise" source="Sedra/Smith 8e p.659 (PDF 689), Problem 9.36" topic="BJT 差動對">

**中文題幹：** 在使用 $0.6\text{-mA}$ 射極偏壓電流源的差動放大器中，一顆 BJT 的射極接面面積為另一顆的兩倍。當差動輸入為零伏特時，集極電流各為多少？須施加多大的差動輸入才能使兩集極電流相等？（設 $\alpha = 1$。）

**Original (EN):** 9.36 In a differential amplifier using a $0.6\text{-mA}$ emitter bias current source, the two BJTs are not matched. Rather, one has twice the emitter junction area of the other. For a differential input signal of zero volts, what do the collector currents become? What difference input is needed to equalize the collector currents? Assume $\alpha = 1$.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-37" title="Problem 9.37｜射極退化電阻 Re 的線性化效果比較" type="exercise" source="Sedra/Smith 8e p.659 (PDF 689), Problem 9.37" topic="BJT 差動對">

**中文題幹：** 探討加入射極退化電阻 $R_e$（Fig. 9.17）對差動對轉換特性的線性化效果。設 $I = 200\,\mu\text{A}$、電晶體在 $i_C = 1\,\text{mA}$ 時 $v_{BE} = 690\,\text{mV}$ 且 $\alpha \simeq 1$。 (a) 無 $R_e$ 時，求 $v_{id} = 0$ 的 $V_{BE}$。 (b) 無 $R_e$ 時，用大訊號模型求 $v_{id} = 20\,\text{mV}$ 的 $i_{C1}$ 與 $i_{C2}$。 (c) 求在 $v_{id} = 200\,\text{mV}$ 時仍得到與 (b) 相同 $i_{C1}, i_{C2}$ 的 $R_e$ 值。 (d) 分別計算有無 $R_e$ 時的等效轉導 $G_m = (i_{C1} - i_{C2})/v_{id}$；$G_m$ 縮減了幾倍？此倍率與 $v_{id}$ 放大倍率有何關係？

**Original (EN):** *9.37 This problem explores the linearization of the transfer characteristics of the differential pair achieved by including emitter-degeneration resistances $R_e$ in the emitters (see Fig. 9.17). Consider the case $I = 200\,\mu\text{A}$ with the transistors exhibiting $v_{BE} = 690\,\text{mV}$ at $i_C = 1\,\text{mA}$ and assume $\alpha \simeq 1$. (a) With no emitter resistances $R_e$, what value of $V_{BE}$ results when $v_{id} = 0$? (b) With no emitter resistances $R_e$, use the large-signal model to find $i_{C1}$ and $i_{C2}$ when $v_{id} = 20\,\text{mV}$. (c) Now find the value of $R_e$ that will result in the same $i_{C1}$ and $i_{C2}$ as in (b) but with $v_{id} = 200\,\text{mV}$. Use the large-signal model. (d) Calculate the effective transconductance $G_m$ as the ratio of the difference current, $(i_{C1} - i_{C2})$, to $v_{id}$ in the cases without and with the $R_e$'s. By what factor is $G_m$ reduced? How does this factor relate to the increase in $v_{id}$? Comment.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-38" title="Problem 9.38｜BJT 差動對轉導與差動輸入電阻" type="exercise" source="Sedra/Smith 8e p.660 (PDF 690), Problem 9.38" topic="BJT 差動對">

**中文題幹：** 某 BJT 差動放大器使用 $200\text{-}\mu\text{A}$ 偏壓電流。各元件的 $g_m$ 為何？若 $\beta = 160$，差動輸入電阻為何？

**Original (EN):** 9.38 A BJT differential amplifier uses a $200\text{-}\mu\text{A}$ bias current. What is the value of $g_m$ of each device? If $\beta$ is $160$, what is the differential input resistance?

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-39" title="Problem 9.39｜基本 BJT 差動放大器增益與輸入電阻設計" type="exercise" source="Sedra/Smith 8e p.660 (PDF 690), Problem 9.39" topic="BJT 差動對">

**中文題幹：** 設計 Fig. 9.18 的基本 BJT 差動放大器電路，使其差動輸入電阻至少 $50\,\text{k}\Omega$、差動電壓增益為 $80\,\text{V/V}$（電晶體 $\beta \ge 100$）。指定 $I$ 與 $R_C$。

**Original (EN):** D 9.39 Design the basic BJT differential amplifier circuit of Fig. 9.18 to provide a differential input resistance of at least $50\,\text{k}\Omega$ and a differential voltage gain of $80\,\text{V/V}$. The transistor $\beta$ is specified to be at least $100$. Specify $I$ and $R_C$.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-40" title="Problem 9.40｜BJT 差動半電路等效與增益計算" type="exercise" source="Sedra/Smith 8e p.660 (PDF 690), Problem 9.40" topic="BJT 差動對">

**中文題幹：** 對施加總差動訊號 $10\,\text{mV}$ 的差動放大器，其對應 CE 半電路的等效輸入訊號為何？若射極電流源 $I = 200\,\mu\text{A}$，半電路的 $r_e$ 為何？若每集極負載電阻為 $5\,\text{k}\Omega$，半電路增益、各集極訊號輸出電壓大小與兩集極間輸出電壓大小各為何？

**Original (EN):** 9.40 For a differential amplifier to which a total difference signal of $10\,\text{mV}$ is applied, what is the equivalent signal to its corresponding CE half-circuit? If the emitter current source $I$ is $200\,\mu\text{A}$, what is $r_e$ of the half-circuit? For a load resistance of $5\,\text{k}\Omega$ in each collector, what is the half-circuit gain? What magnitude of signal output voltage would you expect at each collector? Between the two collectors?

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-41" title="Problem 9.41｜含射極電阻 BJT 差動對小訊號分析" type="exercise" source="Sedra/Smith 8e p.660 (PDF 690), Problem 9.41" topic="BJT 差動對">

**中文題幹：** 某 BJT 差動放大器由 $0.5\text{-mA}$ 定電流源偏壓，每射極含一 $400\text{-}\Omega$ 電阻，集極經 $10\text{-k}\Omega$ 電阻接至 $V_{CC}$。兩基極間施加 $0.2\,\text{V}$ 差動輸入訊號。 (a) 求各 BJT 的射極訊號電流 $i_e$ 與訊號電壓 $v_{be}$。 (b) 各 BJT 的總射極電流為何？ (c) 各集極的訊號電壓為何？（設 $\alpha = 1$。） (d) 自兩集極間取輸出時的電壓增益為何？

**Original (EN):** 9.41 A BJT differential amplifier is biased from a $0.5\text{-mA}$ constant-current source and includes a $400\text{-}\Omega$ resistor in each emitter. The collectors are connected to $V_{CC}$ via $10\text{-k}\Omega$ resistors. A differential input signal of $0.2\,\text{V}$ is applied between the two bases. (a) Find the signal current in the emitters ($i_e$) and the signal voltage $v_{be}$ for each BJT. (b) What is the total emitter current in each BJT? (c) What is the signal voltage at each collector? Assume $\alpha = 1$. (d) What is the voltage gain realized when the output is taken between the two collectors?

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-42" title="Problem 9.42｜線性度與輸入電阻雙重限制之 BJT 差動對設計" type="exercise" source="Sedra/Smith 8e p.660 (PDF 690), Problem 9.42" topic="BJT 差動對">

**中文題幹：** 設計一個 BJT 差動放大器將 $0.2\,\text{V}$ 差動輸入放大為 $2\,\text{V}$ 差動輸出。為確保線性度，各基-射極接面間訊號振幅必須限制在最大 $5\,\text{mV}$，且差動輸入電阻至少 $400\,\text{k}\Omega$（BJT 滿足 $\beta > 100$）。畫出電路組態並指定所有元件值。

**Original (EN):** D 9.42 Design a BJT differential amplifier to amplify a differential input signal of $0.2\,\text{V}$ and provide a differential output signal of $2\,\text{V}$. To ensure adequate linearity, it is required to limit the signal amplitude across each base-emitter junction to a maximum of $5\,\text{mV}$. Another design requirement is that the differential input resistance be at least $400\,\text{k}\Omega$. The BJTs available are specified to have $\beta > 100$. Give the circuit configuration and specify the values of all its components.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-43" title="Problem 9.43｜±2.5 V、1 mW 功耗限制 BJT 差動放大器設計" type="exercise" source="Sedra/Smith 8e p.660 (PDF 690), Problem 9.43" topic="BJT 差動對">

**中文題幹：** 設計如 Fig. 9.18 的雙極性差動放大器，採用 $\pm 2.5\,\text{V}$ 電源、差動增益 $60\,\text{V/V}$ 且靜態功耗不超過 $1\,\text{mW}$。 (a) 指定 $I$ 與 $R_C$，集極直流電壓為何？ (b) 若 $\beta = 100$，輸入差動電阻為何？ (c) 當 $v_{id} = 10\,\text{mV}$ 時，各集極訊號電壓為何？ (d) 在 (c) 的情況下，最大允許的輸入共模電壓 $V_{CM}$ 為何？（保持主動區須 $v_B$ 不超過 $v_C$ 達 $0.4\,\text{V}$ 以上。）

**Original (EN):** D 9.43 Design a bipolar differential amplifier such as that in Fig. 9.18 to operate from $\pm 2.5\,\text{V}$ power supplies and to provide differential gain of $60\,\text{V/V}$. The power dissipation in the quiescent state should not exceed $1\,\text{mW}$. (a) Specify the values of $I$ and $R_C$. What dc voltage appears at the collectors? (b) If $\beta = 100$, what is the input differential resistance? (c) For $v_{id} = 10\,\text{mV}$, what is the signal voltage at each of the collectors? (d) For the situation in (c), what is the maximum allowable value of the input common-mode voltage, $V_{CM}$? Recall that to maintain an npn BJT in active mode, $v_B$ should not exceed $v_C$ by more than $0.4\,\text{V}$.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-44" title="Problem 9.44｜輸入共模範圍與差動增益的權衡推導" type="exercise" source="Sedra/Smith 8e p.660 (PDF 690), Problem 9.44" topic="BJT 差動對">

**中文題幹：** 探討 Fig. 9.14 雙極性差動放大器輸入共模範圍與差動增益之間的權衡（輸入為 $v_{B1,2} = v_{CM} \pm v_{id}/2$）。 (a) 考慮 $v_{BC} \le 0.4\,\text{V}$，證明當 $v_{id}$ 峰值為 $\hat{v}_{id}$ 時，最大共模電壓為 $V_{CM\max} = V_{CC} + 0.4 - \frac{1}{2} A_d (V_T + \hat{v}_{id})$。 (b) 當 $V_{CC} = 2.5\,\text{V}$、$\hat{v}_{id} = 10\,\text{mV}$、$A_d = 50\,\text{V/V}$ 時，求 $V_{CM\max}$、峰值輸出 $v_{od}$ 與所需的 $IR_C$；若靜態總功耗限制在 $1\,\text{mW}$（含負電源 $-V_{EE} = -2.5\,\text{V}$），求 $I$ 與 $R_C$。 (c) 若要求 $V_{CM\max} = \pm 1\,\text{V}$ 且其餘條件不變，最高可達的增益 $A_d$ 為何？

**Original (EN):** D *9.44 In this problem we explore the trade-off between input common-mode range and differential gain in the design of the bipolar differential BJT amplifier. Consider the bipolar differential amplifier in Fig. 9.14 with the input voltages $v_{B1,2} = v_{CM} \pm v_{id}/2$. (a) Bearing in mind that for a BJT to remain in the active mode, $v_{BC}$ should not exceed $0.4\,\text{V}$, show that when $v_{id}$ has a peak $\hat{v}_{id}$, the maximum input common-mode voltage $V_{CM\max}$ is given by $V_{CM\max} = V_{CC} + 0.4 - \frac{1}{2} A_d (V_T + \hat{v}_{id})$. (b) For the case $V_{CC} = 2.5\,\text{V}$ and $\hat{v}_{id} = 10\,\text{mV}$, use the relationship above to determine $V_{CM\max}$ for the case $A_d = 50\,\text{V/V}$. Also find the peak output signal $\hat{v}_{od}$ and the required value of $IR_C$. Now if the power dissipation in the circuit is to be limited to $1\,\text{mW}$ in the quiescent state (i.e., with $v_{id} = 0$), find $I$ and $R_C$. (Remember to include the power drawn from the negative power supply $-V_{EE} = -2.5\,\text{V}$.) (c) If $V_{CM\max}$ is to be $\pm 1\,\text{V}$, and all other conditions remain the same, what maximum gain $A_d$ is achievable?

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-45" title="Problem 9.45｜BJT 差動對總集極電壓波形繪製" type="exercise" source="Sedra/Smith 8e p.660 (PDF 690), Problem 9.45" topic="BJT 差動對">

**中文題幹：** 對 Fig. 9.14 的差動放大器，設 $V_{CC} = \pm 5\,\text{V}$ 且 $IR_C = 4\,\text{V}$。求差動增益 $A_d$，並針對 $v_{B1} = 1 + 0.005\sin(\omega t)$、$v_{B2} = 1 - 0.005\sin(\omega t)$ 繪製並標註總集極電壓 $v_{C1}, v_{C2}$ 與輸出 $v_o$ 的波形。

**Original (EN):** 9.45 For the differential amplifier of Fig. 9.14, let $V_{CC} = \pm 5\,\text{V}$ and $IR_C = 4\,\text{V}$. Find the differential gain $A_d$. Sketch and clearly label the waveforms for the total collector voltages $v_{C1}$ and $v_{C2}$ and for $v_o$ for the case: $v_{B1} = 1 + 0.005\sin(\omega t)$, $v_{B2} = 1 - 0.005\sin(\omega t)$.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-46" title="Problem 9.46｜pnp 主動負載雙極性差動放大器增益" type="exercise" source="Sedra/Smith 8e p.660 (PDF 690), Problem 9.46" topic="BJT 差動對">

**中文題幹：** 考慮將集極電阻 $R_C$ 替換為 pnp 簡易電流源的雙極性差動放大器。繪出電路與差動半電路；若所有電晶體 $V_A = 25\,\text{V}$，求達到的差動電壓增益。

**Original (EN):** 9.46 Consider a bipolar differential amplifier in which the collector resistors $R_C$ are replaced with simple current sources implemented using pnp transistors. Sketch the circuit and give its differential half-circuit. If $V_A = 25\,\text{V}$ for all transistors, find the differential voltage gain achieved.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-47" title="Problem 9.47｜兩種射極退化 BJT 差動放大器比較" type="exercise" source="Sedra/Smith 8e p.661 (PDF 691), Problem 9.47" topic="BJT 差動對">

**中文題幹：** 對 Fig. P9.47 所示的兩種射極退化差動放大器，各畫出差動半電路並推導 $A_d$ 與 $R_{id}$ 的表示式。靜態時（$v_{id} = 0$）偏壓電流源兩端的直流電壓各為何？因此哪一種電路允許較大的負向 $V_{CM}$？

**Original (EN):** 9.47 For each of the emitter-degenerated differential amplifiers shown in Fig. P9.47, find the differential half-circuit and derive expressions for the differential gain $A_d$ and differential input resistance $R_{id}$. For each circuit, what dc voltage appears across the bias current source(s) in the quiescent state (i.e., with $v_{id} = 0$)? Hence, which of the two circuits will allow a larger negative $V_{CM}$?

![Figure P9.47 兩種射極退化差動放大器](../assets/images/ch9-fig-p9-47.png)

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-48" title="Problem 9.48｜集極間跨接負載電阻 RL 的差動增益" type="exercise" source="Sedra/Smith 8e p.661 (PDF 691), Problem 9.48" topic="BJT 差動對">

**中文題幹：** 考慮除集極電阻 $R_C$ 外，另於兩集極間跨接負載電阻 $R_L$ 的雙極性差動放大器。差動增益 $A_d$ 變為多少？

**Original (EN):** 9.48 Consider a bipolar differential amplifier that, in addition to the collector resistances $R_C$, has a load resistance $R_L$ connected between the two collectors. What does the differential gain $A_d$ become?

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-49" title="Problem 9.49｜由直流壓降求射極退化 BJT 差動增益" type="exercise" source="Sedra/Smith 8e p.661 (PDF 691), Problem 9.49" topic="BJT 差動對">

**中文題幹：** 如 Fig. P9.47(a) 在各射極串聯 $R_e$ 並以定電流 $I$ 偏壓的雙極性差動放大器，兩輸入端接地時量得各 $R_e$ 上直流壓降為 $3 V_T$，各 $R_C$ 上直流壓降為 $80 V_T$。預期的差動電壓增益 $A_d$ 為何？

**Original (EN):** 9.49 A bipolar differential amplifier having resistance $R_e$ inserted in series with each emitter [as in Fig. P9.47(a)] is biased with a constant current $I$. When both input terminals are grounded, the dc voltage measured across each $R_e$ is found to be $3 V_T$ and that measured across each $R_C$ is found to be $80 V_T$. What differential voltage gain $A_d$ do you expect the amplifier to have?

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-50" title="Problem 9.50｜含訊號源電阻 Rsig 的整體差動增益" type="exercise" source="Sedra/Smith 8e p.661 (PDF 691), Problem 9.50" topic="BJT 差動對">

**中文題幹：** 某具射極退化電阻 $R_e$ 的雙極性差動放大器如 Fig. P9.50 所示饋入訊號。推導整體差動電壓增益 $G_v = v_{od}/v_{\text{sig}}$。若 $R_{\text{sig}}$ 使 $v_{id} = 0.5 v_{\text{sig}}$，以 $R_C, r_e, R_e, \alpha$ 表示 $G_v$；若 $\beta$ 加倍，$G_v$ 增加多少倍？

**Original (EN):** 9.50 A bipolar differential amplifier with emitter-degeneration resistances $R_e$ and $R_e$ is fed with the arrangement shown in Fig. P9.50. Derive an expression for the overall differential voltage gain $G_v = v_{od}/v_{\text{sig}}$. If $R_{\text{sig}}$ is of such a value that $v_{id} = 0.5 v_{\text{sig}}$, find the gain $G_v$ in terms of $R_C$, $r_e$, $R_e$, and $\alpha$. Now if $\beta$ is doubled, by what factor does $G_v$ increase?

![Figure P9.50 差動放大器對稱訊號源饋入](../assets/images/ch9-fig-p9-50.png)

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-51" title="Problem 9.51｜含 Rsig 與 RL 的 BJT 差動放大器增益" type="exercise" source="Sedra/Smith 8e p.661 (PDF 691), Problem 9.51" topic="BJT 差動對">

**中文題幹：** 某差動放大器由 $I = 0.2\,\text{mA}$ 偏壓，$R_C = 20\,\text{k}\Omega$，兩集極間跨接 $R_L = 40\,\text{k}\Omega$。若依 Fig. P9.50 以 $R_{\text{sig}} = 80\,\text{k}\Omega$ 饋入訊號，求整體電壓增益（設 $\beta = 160$）。

**Original (EN):** 9.51 A particular differential amplifier operates from an emitter current source $I = 0.2\,\text{mA}$. Each of the collector resistances $R_C = 20\,\text{k}\Omega$ and a load resistance $R_L = 40\,\text{k}\Omega$ is connected between the two collectors. If the amplifier is fed in the manner shown in Fig. P9.50 with $R_{\text{sig}} = 80\,\text{k}\Omega$, find the overall voltage gain. Let $\beta = 160$.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-52" title="Problem 9.52｜單端輸出退化差動放大器分析" type="exercise" source="Sedra/Smith 8e p.661 (PDF 691), Problem 9.52" topic="BJT 差動對">

**中文題幹：** 假設 $\beta = 100$，求 Fig. P9.52 放大器的電壓增益與輸入電阻。

**Original (EN):** 9.52 Find the voltage gain and the input resistance of the amplifier shown in Fig. P9.52 assuming $\beta = 100$.

![Figure P9.52 退化 BJT 差動放大器](../assets/images/ch9-fig-p9-52.png)

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-53" title="Problem 9.53｜雙電流源偏壓退化 BJT 差動放大器" type="exercise" source="Sedra/Smith 8e p.662 (PDF 692), Problem 9.53" topic="BJT 差動對">

**中文題幹：** 假設 $\beta = 100$，求 Fig. P9.53 放大器的電壓增益與輸入電阻。

**Original (EN):** 9.53 Find the voltage gain and input resistance of the amplifier in Fig. P9.53 assuming that $\beta = 100$.

![Figure P9.53 雙電流源退化差動放大器](../assets/images/ch9-fig-p9-53.png)

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-54" title="Problem 9.54｜CC-CB 串接與差動對兩種視角的增益驗證" type="exercise" source="Sedra/Smith 8e p.662 (PDF 692), Problem 9.54" topic="BJT 差動對">

**中文題幹：** 以兩種不同方式推導 Fig. P9.54 電路的小訊號電壓增益 $v_o/v_i$： (a) 視為差動放大器； (b) 視為共集極級 $Q_1$ 與共基極級 $Q_2$ 的串接。假設兩 BJT 匹配且具電流增益 $\alpha$，忽略厄利效應，驗證兩種方法結果相同。

**Original (EN):** 9.54 Derive an expression for the small-signal voltage gain $v_o/v_i$ of the circuit shown in Fig. P9.54 in two different ways: (a) as a differential amplifier (b) as a cascade of a common-collector stage $Q_1$ and a common-base stage $Q_2$. Assume that the BJTs are matched and have a current gain $\alpha$, and neglect the Early effect. Verify that both approaches lead to the same result.

![Figure P9.54 CC-CB 串接/差動放大器](../assets/images/ch9-fig-p9-54.png)

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-55" title="Problem 9.55｜NMOS 差動對 1% 電阻失配的 CMRR" type="exercise" source="Sedra/Smith 8e p.662 (PDF 692), Problem 9.55" topic="共模拒斥比（CMRR）">

**中文題幹：** 某 NMOS 差動對由 $I = 0.2\,\text{mA}$、輸出電阻 $R_{SS} = 100\,\text{k}\Omega$ 的電流源偏壓，$R_D = 12\,\text{k}\Omega$、$k'_n W/L = 5\,\text{mA/V}^2$ 且 $r_o$ 很大。若採差動輸出且汲極電阻具 $1\%$ 失配，求 $|A_d|$、$|A_{cm}|$ 與 CMRR。

**Original (EN):** SIM 9.55 An NMOS differential pair is biased by a current source $I = 0.2\,\text{mA}$ having an output resistance $R_{SS} = 100\,\text{k}\Omega$. The amplifier has drain resistances $R_D = 12\,\text{k}\Omega$, using transistors with $k'_n W/L = 5\,\text{mA/V}^2$, and $r_o$ that is large. If the output is taken differentially and there is a $1\%$ mismatch between the drain resistances, find $|A_d|$, $|A_{cm}|$, and CMRR.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-56" title="Problem 9.56｜PMOS 差動對 2% 電阻失配的 CMRR" type="exercise" source="Sedra/Smith 8e p.662 (PDF 692), Problem 9.56" topic="共模拒斥比（CMRR）">

**中文題幹：** 對 Fig. P9.2 的差動放大器，設 $Q_1, Q_2$ 具 $k'_p(W/L) = 5\,\text{mA/V}^2$，偏壓電流源輸出電阻為 $50\,\text{k}\Omega$。若採差動輸出且汲極電阻失配 $2\%$，求 $|V_{OV}|$、$g_m$、$|A_d|$、$|A_{cm}|$ 與 CMRR（dB）。

**Original (EN):** 9.56 For the differential amplifier shown in Fig. P9.2, let $Q_1$ and $Q_2$ have $k'_p(W/L) = 5\,\text{mA/V}^2$, and assume that the bias current source has an output resistance of $50\,\text{k}\Omega$. Find $|V_{OV}|$, $g_m$, $|A_d|$, $|A_{cm}|$, and the CMRR (in dB) obtained with the output taken differentially. The drain resistances are known to have a mismatch of $2\%$.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-57" title="Problem 9.57｜單電源 2 V 電阻偏壓差動對分析" type="exercise" source="Sedra/Smith 8e p.662–663 (PDF 692–693), Problem 9.57" topic="共模拒斥比（CMRR）">

**中文題幹：** Fig. P9.57 的差動放大器使用電阻 $R_{SS}$ 建立 $0.02\text{-mA}$ 直流偏壓電流，採單電源 $2\,\text{V}$。電晶體 $Q_1, Q_2$ 具 $k'_n W/L = 1\,\text{mA/V}^2$、$V_t = 0.4\,\text{V}$ 與 $\lambda = 0$。 (a) 求所需的 $V_{CM}$。 (b) 求使 $A_d = 15\,\text{V/V}$ 的 $R_D$。 (c) 決定汲極直流電壓。 (d) 決定單端輸出共模增益 $\Delta V_{D1}/\Delta V_{CM}$（提示：須計入 $1/g_m$）。 (e) 利用 (d) 結果求使 $Q_1, Q_2$ 進入三極體區的 $V_{CM}$ 變化量。

**Original (EN):** SIM D *9.57 The differential amplifier in Fig. P9.57 utilizes a resistor $R_{SS}$ to establish a $0.02\text{-mA}$ dc bias current. Note that this amplifier uses a single $2\text{-V}$ supply and thus the dc common-mode voltage cannot be zero. Transistors $Q_1$ and $Q_2$ have $k'_n W/L = 1\,\text{mA/V}^2$, $V_t = 0.4\,\text{V}$, and $\lambda = 0$. (a) Find the required value of $V_{CM}$. (b) Find the value of $R_D$ that results in a differential gain $A_d$ of $15\,\text{V/V}$. (c) Determine the dc voltage at the drains. (d) Determine the single-ended-output common-mode gain $\Delta V_{D1}/\Delta V_{CM}$. (Hint: You need to take $1/g_m$ into account.) (e) Use the common-mode gain found in (d) to find the change in $V_{CM}$ that results in $Q_1$ and $Q_2$ entering the triode region.

![Figure P9.57 單電源電阻偏壓差動對](../assets/images/ch9-fig-p9-57.png)

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-58" title="Problem 9.58｜同時含 RD 與 gm 失配的共模增益補償" type="exercise" source="Sedra/Smith 8e p.663 (PDF 693), Problem 9.58" topic="共模拒斥比（CMRR）">

**中文題幹：** 當 MOS 差動放大器的汲極電阻具失配 $\Delta R_D$ 且 $Q_1, Q_2$ 轉導同時具失配 $\Delta g_m$ 時，共模增益可寫為 $A_{cm} \simeq \left(\dfrac{R_D}{2 R_{SS}}\right)\left(\dfrac{\Delta g_m}{g_m} + \dfrac{\Delta R_D}{R_D}\right)$。在 $R_D = 5\,\text{k}\Omega$、$R_{SS} = 50\,\text{k}\Omega$ 的差動放大器中，測得共模增益為 $0.002\,\text{V/V}$。求必須改變其中一顆汲極電阻的百分比才能使 $A_{cm}$ 歸零。

**Original (EN):** 9.58 It can be shown that if the drain resistors of a MOS differential amplifier have a mismatch $\Delta R_D$ and if simultaneously the transconductances of $Q_1$ and $Q_2$ have a mismatch $\Delta g_m$, the common-mode gain is given by $A_{cm} \simeq \left(\dfrac{R_D}{2 R_{SS}}\right)\left(\dfrac{\Delta g_m}{g_m} + \dfrac{\Delta R_D}{R_D}\right)$. In a MOS differential amplifier for which $R_D = 5\,\text{k}\Omega$ and $R_{SS} = 50\,\text{k}\Omega$, the common-mode gain is found to be $0.002\,\text{V/V}$. Find the percentage change required in one of the two drain resistors to reduce $A_{cm}$ to zero (or close to zero).

</PracticeCard>
