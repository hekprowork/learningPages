# 第九章 例題與影片例題（Examples & Video Examples）

<PracticeProgress total="11" prefix="elec-ch9-example-" />

> 本頁依 Sedra & Smith《Microelectronic Circuits》第 8 版第九章（Differential and Multistage Amplifiers）整理，收錄 8 道正文例題（Examples 9.1–9.8）與 3 道影片例題（Video Examples VE9.1、VE9.2、VE9.4），提供繁體中文與英文雙語題幹。

<PracticeCard id="elec-ch9-example-9-1" title="Example 9.1｜MOS 差動對共模輸入範圍分析" type="example" source="Sedra/Smith 8e p.579 (PDF 609), Example 9.1" topic="MOS 差動對">

**中文題幹：** 對於 Fig. 9.2 施加共模電壓 $V_{CM}$ 的 MOS 差動對，設 $V_{DD} = V_{SS} = 1.5\,\text{V}$、$k'_n(W/L) = 4\,\text{mA/V}^2$、$V_t = 0.5\,\text{V}$、$I = 0.4\,\text{mA}$、$R_D = 2.5\,\text{k}\Omega$，忽略通道長度調變，且假設電流源 $I$ 至少需要 $0.4\,\text{V}$ 才能正常工作。

(a) 求每顆電晶體的 $V_{OV}$ 與 $V_{GS}$。
(b) 當 $V_{CM} = 0$ 時，求 $V_S$、$I_{D1}$、$I_{D2}$、$V_{D1}$、$V_{D2}$ 與 $V_O$。
(c) 當 $V_{CM} = +1\,\text{V}$ 時重做 (b)。
(d) 當 $V_{CM} = -0.2\,\text{V}$ 時重做 (b)。
(e) $V_{CM}$ 的最高允許值為何？
(f) $V_{CM}$ 的最低允許值為何？

**Original (EN):** Example 9.1 For the MOS differential pair with a common-mode voltage $V_{CM}$ applied, as shown in Fig. 9.2, let $V_{DD} = V_{SS} = 1.5\,\text{V}$, $k'_n(W/L) = 4\,\text{mA/V}^2$, $V_t = 0.5\,\text{V}$, $I = 0.4\,\text{mA}$, and $R_D = 2.5\,\text{k}\Omega$, and neglect channel-length modulation. Assume that the current source $I$ requires a minimum voltage of $0.4\,\text{V}$ to operate properly. (a) Find $V_{OV}$ and $V_{GS}$ for each transistor. (b) For $V_{CM} = 0$, find $V_S$, $I_{D1}$, $I_{D2}$, $V_{D1}$, $V_{D2}$, and $V_O$. (c) Repeat (b) for $V_{CM} = +1\,\text{V}$. (d) Repeat (b) for $V_{CM} = -0.2\,\text{V}$. (e) What is the highest permitted value of $V_{CM}$? (f) What is the lowest value allowed for $V_{CM}$?

<template #solution>

(a) $I_{D1} = I_{D2} = I/2 = 0.2\,\text{mA}$，故 $V_{OV} = 0.316\,\text{V}$、$V_{GS} = 0.82\,\text{V}$。(b) $V_{CM} = 0$ 時，$V_S = -0.82\,\text{V}$、$V_{D1} = V_{D2} = 1\,\text{V}$、$V_O = 0\,\text{V}$。完整詳解見課本 p.579–580。

</template>
</PracticeCard>

<PracticeCard id="elec-ch9-example-9-2" title="Example 9.2｜MOS 差動放大器半電路與差動增益" type="example" source="Sedra/Smith 8e p.591 (PDF 621), Example 9.2" topic="MOS 差動對">

**中文題幹：** 畫出 Fig. 9.11(a) 差動放大器的差動半電路。假設 $Q_1$ 與 $Q_2$ 完全匹配且忽略 $r_o$，求差動電壓增益 $A_d = v_{od}/v_{id}$。

**Original (EN):** Example 9.2 Give the differential half-circuit of the differential amplifier shown in Fig. 9.11(a). Assume that $Q_1$ and $Q_2$ are perfectly matched. Neglecting $r_o$, determine the differential voltage gain $A_d = v_{od}/v_{id}$.

<template #solution>

因電路對稱且對稱軸穿過 $R_L$ 中央，差動半電路在汲極與接地之間接有 $R_L/2$ 與 $R_D$ 並聯。詳解見課本 p.591–592。

</template>
</PracticeCard>

<PracticeCard id="elec-ch9-example-ve-9-1" title="Video Example VE9.1｜MOS 差動放大器設計" type="example" source="Sedra/Smith 8e p.592 (PDF 622), Video Example VE9.1" topic="MOS 差動對">

**中文題幹：** 設計一組工作於 $\pm 1\,\text{V}$ 電源的 MOS 差動放大器，平衡態功率消耗不超過 $1\,\text{mW}$。選擇 $V_{OV}$ 使電流完全轉向一側所需的差動輸入 $v_{id}$ 為 $0.25\,\text{V}$，差動電壓增益 $A_d = 10\,\text{V/V}$。假設 $k'_n = 400\,\mu\text{A/V}^2$ 且忽略 Early 效應，求所需的 $I$、$R_D$ 與 $W/L$。（相關章末習題：Problem 9.15）

**Original (EN):** Video Example VE 9.1 Design a MOS differential amplifier to operate from $\pm 1\text{-V}$ supplies and dissipate no more than $1\,\text{mW}$ in its equilibrium state. Select the value of $V_{OV}$ so that the value of $v_{id}$ that steers the current from one side of the pair to the other is $0.25\,\text{V}$. The differential voltage gain $A_d$ is to be $10\,\text{V/V}$. Assume $k'_n = 400\,\mu\text{A/V}^2$ and neglect the Early effect. Specify the required values of $I$, $R_D$, and $W/L$.

</PracticeCard>

<PracticeCard id="elec-ch9-example-9-3" title="Example 9.3｜BJT 差動放大器差動輸入電阻與增益" type="example" source="Sedra/Smith 8e p.607 (PDF 637), Example 9.3" topic="BJT 差動對">

**中文題幹：** Fig. 9.23 差動放大器使用 $\beta = 100$ 的電晶體。評估下列項目：

(a) 差動輸入電阻 $R_{id}$。
(b) 整體差動電壓增益 $v_{od}/v_{\text{sig}}$（忽略 $r_o$ 效應）。

**Original (EN):** Example 9.3 The differential amplifier in Fig. 9.23 uses transistors with $\beta = 100$. Evaluate the following: (a) The input differential resistance $R_{id}$. (b) The overall differential voltage gain $v_{od}/v_{\text{sig}}$ (neglect the effect of $r_o$).

<template #solution>

詳解見課本 p.607–608。

</template>
</PracticeCard>

<PracticeCard id="elec-ch9-example-ve-9-2" title="Video Example VE9.2｜BJT 差動放大器設計" type="example" source="Sedra/Smith 8e p.608 (PDF 638), Video Example VE9.2" topic="BJT 差動對">

**中文題幹：** 設計一組 BJT 差動放大器，將 $0.1\,\text{V}$ 的差動輸入訊號放大為 $2\,\text{V}$ 的差動輸出訊號。為確保線性度，限制每個基射極接面的訊號振幅最大為 $5\,\text{mV}$，且差動輸入電阻至少須達 $100\,\text{k}\Omega$。可用 BJT 的 $\beta \ge 100$。繪出電路組態並指定所有元件值。

**Original (EN):** Video Example VE 9.2 Design a BJT differential amplifier to amplify a differential input signal of $0.1\,\text{V}$ and provide a differential output signal of $2\,\text{V}$. To ensure adequate linearity, it is required to limit the signal amplitude across each base-emitter junction to a maximum of $5\,\text{mV}$. Another design requirement is that the differential input resistance must be at least $100\,\text{k}\Omega$. The BJTs available are specified to have $\beta \ge 100$. Give the circuit configuration and specify the values of all its components.

</PracticeCard>

<PracticeCard id="elec-ch9-example-9-4" title="Example 9.4｜MOS 差動放大器偏壓電流源設計與 CMRR" type="example" source="Sedra/Smith 8e p.613 (PDF 643), Example 9.4" topic="共模拒斥">

**中文題幹：** 設計供應 MOS 差動放大器偏壓電流的電流源，目標達成 $\text{CMRR} = 100\,\text{dB}$。假設 $Q_1$ 與 $Q_2$ 唯一的失配來源為 $W/L$ 比值的 $2\%$ 失配，且 $I = 200\,\mu\text{A}$。

**Original (EN):** Example 9.4 In this example we consider the design of the current source that supplies the bias current of a MOS differential amplifier. Imagine we have to achieve a CMRR of $100\,\text{dB}$ and assume that the only source of mismatch between $Q_1$ and $Q_2$ is a $2\%$ mismatch in their $W/L$ ratios. Let $I = 200\,\mu\text{A}$...

<template #solution>

詳解見課本 p.613–614。

</template>
</PracticeCard>

<PracticeCard id="elec-ch9-example-9-5" title="Example 9.5｜BJT 差動放大器共模增益與 CMRR" type="example" source="Sedra/Smith 8e p.618 (PDF 648), Example 9.5" topic="共模拒斥">

**中文題幹：** 對 Example 9.3 分析的差動放大器，設偏壓電流源輸出電阻為 $R_{EE} = 200\,\text{k}\Omega$。評估：

(a) 若兩集極電阻精確度在 $\pm 1\%$ 以內，最差情況下的共模增益。
(b) 以 dB 表示的 CMRR。
(c) 共模輸入電阻（假設 $V_A = 100\,\text{V}$）。

**Original (EN):** Example 9.5 For the differential amplifier analyzed in Example 9.3, let the bias-current source have an output resistance $R_{EE} = 200\,\text{k}\Omega$. Evaluate: (a) the worst-case common-mode gain if the two collector resistances are accurate to within $\pm 1\%$. (b) the CMRR in dB. (c) the input common-mode resistance (assuming the Early voltage $V_A = 100\,\text{V}$).

<template #solution>

詳解見課本 p.618–619。

</template>
</PracticeCard>

<PracticeCard id="elec-ch9-example-ve-9-4" title="Video Example VE9.4｜電流鏡負載 MOS 差動放大器設計" type="example" source="Sedra/Smith 8e p.639 (PDF 669), Video Example VE9.4" topic="電流鏡負載差動放大器">

**中文題幹：** 設計 Fig. 9.32(a) 的電流鏡負載 MOS 差動放大器以獲得 $50\,\text{V/V}$ 的差動增益。製程參數為 $\mu_n C_{ox} = 4\mu_p C_{ox} = 400\,\mu\text{A/V}^2$、$|V_t| = 0.5\,\text{V}$、$|V'_A| = 20\,\text{V}/\mu\text{m}$，採用 $\pm 1\,\text{V}$ 電源，偏壓電流 $I = 200\,\mu\text{A}$，所有元件皆操作於 $|V_{OV}| = 0.2\,\text{V}$ 且通道長度相同。

(a) 求四顆電晶體的 $W/L$ 比值。
(b) 指定所有電晶體所需的通道長度。
(c) 若 $V_{ICM} = 0$，求 $v_O$ 的允許範圍。
(d) 若 $I$ 由同樣操作於相同 $V_{OV}$ 的基本 NMOS 電流源提供，求允許的最低共模輸入電壓。

**Original (EN):** Video Example VE9.4 Design the current-mirror-loaded differential MOS amplifier of Fig. 9.32(a) to obtain a differential gain of $50\,\text{V/V}$. The technology available provides $\mu_n C_{ox} = 4\mu_p C_{ox} = 400\,\mu\text{A/V}^2$, $|V_t| = 0.5\,\text{V}$, and $|V'_A| = 20\,\text{V}/\mu\text{m}$ and operates from $\pm 1\text{-V}$ supplies. Use a bias current $I = 200\,\mu\text{A}$ and operate all devices at $|V_{OV}| = 0.2\,\text{V}$. Assume all transistors have the same channel length. (a) Find the $W/L$ ratios of the four transistors. (b) Specify the channel length required of all transistors. (c) If $V_{ICM} = 0$, what is the allowable range of $v_O$?

</PracticeCard>

<PracticeCard id="elec-ch9-example-9-6" title="Example 9.6｜兩級 CMOS 運算放大器分析" type="example" source="Sedra/Smith 8e p.642 (PDF 672), Example 9.6" topic="多級放大器">

**中文題幹：** 考慮 Fig. 9.37 的兩級 CMOS 放大器，元件幾何尺寸（單位 $\mu\text{m}$）為：$Q_1, Q_2: 10/0.4$；$Q_3, Q_4: 2.5/0.4$；$Q_5, Q_7, Q_8: 20/0.4$；$Q_6: 5/0.4$。設 $I_{\text{REF}} = 100\,\mu\text{A}$、$V_{tn} = 0.5\,\text{V}$、$V_{tp} = -0.5\,\text{V}$、$\mu_n C_{ox} = 400\,\mu\text{A/V}^2$、$\mu_p C_{ox} = 100\,\mu\text{A/V}^2$、所有元件 $|V_A| = 5\,\text{V}$、$V_{DD} = V_{SS} = 1\,\text{V}$。求各元件的 $I_D$、$|V_{OV}|$、$|V_{GS}|$、$g_m$ 與 $r_o$，並求 $A_1$、$A_2$、直流開迴路電壓增益、輸入共模範圍與輸出電壓範圍。

**Original (EN):** Example 9.6 Consider the circuit in Fig. 9.37 with device geometries (in $\mu\text{m}$): $Q_1, Q_2 = 10/0.4$; $Q_3, Q_4 = 2.5/0.4$; $Q_5, Q_7, Q_8 = 20/0.4$; $Q_6 = 5/0.4$. Let $I_{\text{REF}} = 100\,\mu\text{A}$, $V_{tn} = 0.5\,\text{V}$, $V_{tp} = -0.5\,\text{V}$, $\mu_n C_{ox} = 400\,\mu\text{A/V}^2$, $\mu_p C_{ox} = 100\,\mu\text{A/V}^2$, $|V_A| = 5\,\text{V}$ (all devices), and $V_{DD} = V_{SS} = 1\,\text{V}$. For all devices, evaluate $I_D$, $|V_{OV}|$, $|V_{GS}|$, $g_m$, and $r_o$. Also find $A_1$, $A_2$, the dc open-loop voltage gain, the input common-mode range, and the output voltage range.

<template #solution>

$I = I_{\text{REF}} = 100\,\mu\text{A}$，$Q_1$–$Q_4$ 各流 $50\,\mu\text{A}$，$Q_6$、$Q_7$ 各流 $100\,\mu\text{A}$。完整表格與計算見課本 p.642–644。

</template>
</PracticeCard>

<PracticeCard id="elec-ch9-example-9-7" title="Example 9.7｜雙極性運算放大器直流偏壓分析" type="example" source="Sedra/Smith 8e p.646 (PDF 676), Example 9.7" topic="多級放大器">

**中文題幹：** 對 Fig. 9.38 的雙極性運算放大器電路進行直流偏壓分析（將兩輸入端接地，如 Fig. 9.39）。

(a) 進行近似直流分析（假設 $\beta \gg 1$、$|V_{BE}| \simeq 0.7\,\text{V}$ 且忽略 Early 效應），計算電路中各處的直流電流與電壓（$Q_6$ 面積為 $Q_3$ 與 $Q_9$ 的四倍）。
(b) 計算此電路的靜態功率消耗。

**Original (EN):** Example 9.7 In this example, we analyze the dc bias of the bipolar op-amp circuit of Fig. 9.38. To that end, Fig. 9.39 shows the circuit with the two input terminals connected to ground. (a) Perform an approximate dc analysis (assuming $\beta \gg 1$, $|V_{BE}| \simeq 0.7\,\text{V}$, and neglecting the Early effect) to calculate the dc currents and voltages everywhere in the circuit. (b) Calculate the quiescent power dissipation in this circuit.

<template #solution>

詳解見課本 p.646–647。

</template>
</PracticeCard>

<PracticeCard id="elec-ch9-example-9-8" title="Example 9.8｜雙極性運算放大器小訊號增益與阻抗分析" type="example" source="Sedra/Smith 8e p.648 (PDF 678), Example 9.8" topic="多級放大器">

**中文題幹：** 利用 Example 9.7 算出的直流偏壓量，分析 Fig. 9.38 雙極性運算放大器電路以求取輸入電阻、電壓增益與輸出電阻（假設 $\beta = 100$）。

**Original (EN):** Example 9.8 Use the dc bias quantities evaluated in Example 9.7 to analyze the circuit in Fig. 9.38 to determine the input resistance, the voltage gain, and the output resistance.

<template #solution>

$Q_1$、$Q_2$ 射極電流為 $0.25\,\text{mA}$，得 $r_{e1} = r_{e2} = 100\,\Omega$、$r_{\pi} = 10.1\,\text{k}\Omega$、$R_{id} = 20.2\,\text{k}\Omega$；第二級輸入電阻 $R_{i2} = 5.05\,\text{k}\Omega$。完整推導見課本 p.648–650。

</template>
</PracticeCard>
