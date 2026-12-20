# 第八章 Problems 8.1–8.49

<PracticeProgress total="49" prefix="elec-ch8-problem-8-" />

> 本頁依 Sedra & Smith《Microelectronic Circuits》第 8 版第八章（Building Blocks of Integrated-Circuit Amplifiers）原文整理，提供繁體中文與英文雙語題幹，並內嵌教材裁切之電路圖（`Figure P8.x`）。

<PracticeCard id="elec-ch8-problem-8-1" title="Problem 8.1｜基本 NMOS 電流鏡設計" type="homework" source="Sedra/Smith 8e p.562 (PDF 592), Problem 8.1" topic="IC 偏壓與電流鏡">

**中文題幹：** 使用兩顆匹配的 MOS 電晶體，參數為 $W/L = 10$、$k'_n = 400\,\mu\text{A/V}^2$、$V_{tn} = 0.5\,\text{V}$，設計 Fig. 8.1 電路以提供 $I_O = 80\,\mu\text{A}$。假設 $V_{DD} = 1.8\,\text{V}$ 且忽略通道長度調變效應。求所需的電阻值 $R$，以及 $Q_2$ 維持在飽和區時 $V_O$ 的最小值。

**Original (EN):** D 8.1 Using two matched MOS transistors with $W/L = 10$, $k'_n = 400\,\mu\text{A/V}^2$, and $V_{tn} = 0.5\,\text{V}$, design the circuit in Fig. 8.1 to provide $I_O = 80\,\mu\text{A}$. Assume $V_{DD} = 1.8\,\text{V}$ and neglect the effect of channel-length modulation. Specify the value required for $R$ and the minimum value that $V_O$ can have while $Q_2$ still operates in saturation.

![Figure 8.1](../assets/images/ch8-fig-8-1.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-2" title="Problem 8.2｜MOS 電流源與輸出電阻" type="homework" source="Sedra/Smith 8e p.562 (PDF 592), Problem 8.2" topic="IC 偏壓與電流鏡">

**中文題幹：** 設 $V_{DD} = 1.2\,\text{V}$、$I_{\text{REF}} = 10\,\mu\text{A}$，設計 Fig. 8.1 電路以獲得標稱輸出電流 $60\,\mu\text{A}$。若 $Q_1$ 與 $Q_2$ 通道長度均為 $0.4\,\mu\text{m}$，$W_1 = 1\,\mu\text{m}$、$V_t = 0.4\,\text{V}$、$k'_n = 400\,\mu\text{A/V}^2$，求 $R$ 與 $W_2$。$V_O$ 的最低允許值為何？若此製程的 Early 電壓為 $V'_A = 6\,\text{V}/\mu\text{m}$，求電流源輸出電阻，以及 $V_O$ 改變 $+0.2\,\text{V}$ 時輸出電流的變化量。

**Original (EN):** 8.2 [VE 8.1] For $V_{DD} = 1.2\,\text{V}$ and using $I_{\text{REF}} = 10\,\mu\text{A}$, it is required to design the circuit of Fig. 8.1 to obtain an output current whose nominal value is $60\,\mu\text{A}$. Find $R$ and $W_2$ if $Q_1$ and $Q_2$ have equal channel lengths of $0.4\,\mu\text{m}$, $W_1 = 1\,\mu\text{m}$, $V_t = 0.4\,\text{V}$, and $k'_n = 400\,\mu\text{A/V}^2$. What is the lowest possible value of $V_O$? Assuming that for this process technology, the Early voltage $V'_A = 6\,\text{V}/\mu\text{m}$, find the output resistance of the current source. Also, find the change in output current resulting from a $+0.2\,\text{V}$ change in $V_O$.

![Figure 8.1](../assets/images/ch8-fig-8-1.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-3" title="Problem 8.3｜限制變動率之電流源設計" type="homework" source="Sedra/Smith 8e p.562 (PDF 592), Problem 8.3" topic="IC 偏壓與電流鏡">

**中文題幹：** 使用 $V_{DD} = 1.8\,\text{V}$ 與一對匹配的 MOSFET，設計 Fig. 8.1 電流源電路以提供標稱值 $150\,\mu\text{A}$ 的輸出電流。假設標稱輸出電流在 $V_O \simeq V_{GS}$ 時取得。電路須能在 $V_O$ 介於 $0.3\,\text{V}$ 至 $V_{DD}$ 間工作，且此範圍內 $I_O$ 的變化須限制在標稱值的 $10\%$ 以內。求所需的 $R$ 與元件尺寸。製程參數為 $\mu_n C_{ox} = 400\,\mu\text{A/V}^2$、$V'_A = 10\,\text{V}/\mu\text{m}$、$V_t = 0.5\,\text{V}$。

**Original (EN):** D 8.3 Using $V_{DD} = 1.8\,\text{V}$ and a pair of matched MOSFETs, design the current-source circuit of Fig. 8.1 to provide an output current of $150\,\mu\text{A}$ nominal value. To simplify matters, assume that the nominal value of the output current is obtained at $V_O \simeq V_{GS}$. The circuit must operate for $V_O$ in the range of $0.3\,\text{V}$ to $V_{DD}$ and the change in $I_O$ over this range must be limited to $10\%$ of the nominal value of $I_O$. Find the required value of $R$ and the device dimensions. For the fabrication-process technology used, $\mu_n C_{ox} = 400\,\mu\text{A/V}^2$, $V'_A = 10\,\text{V}/\mu\text{m}$, and $V_t = 0.5\,\text{V}$.

![Figure 8.1](../assets/images/ch8-fig-8-1.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-4" title="Problem 8.4｜PMOS 電流源設計" type="homework" source="Sedra/Smith 8e p.562 (PDF 592), Problem 8.4" topic="IC 偏壓與電流鏡">

**中文題幹：** 繪出 Fig. 8.1 電流源電路的 $p$ 通道對應版本，令 $Q_1$ 與 $Q_2$ 源極接至 $V_{DD}$。設 $V_{DD} = 1.3\,\text{V}$、$|V_t| = 0.4\,\text{V}$、$Q_1$ 與 $Q_2$ 匹配，且 $\mu_p C_{ox} = 80\,\mu\text{A/V}^2$。求元件 $W/L$ 比值與設定 $I_{\text{REF}}$ 的電阻值，使標稱輸出電流為 $50\,\mu\text{A}$，且電路在 $V_O$ 高達 $1.1\,\text{V}$ 時仍正常工作。忽略通道長度調變。

**Original (EN):** D 8.4 Sketch the $p$-channel counterpart of the current-source circuit of Fig. 8.1. Let the sources of $Q_1$ and $Q_2$ be connected to $V_{DD}$. Let $V_{DD} = 1.3\,\text{V}$, $|V_t| = 0.4\,\text{V}$, $Q_1$ and $Q_2$ be matched, and $\mu_p C_{ox} = 80\,\mu\text{A/V}^2$. Find the device $W/L$ ratios and the value of the resistor that sets the value of $I_{\text{REF}}$ so that a nominally $50\,\mu\text{A}$ output current is obtained. The current source is required to operate for $V_O$ as high as $1.1\,\text{V}$. Neglect channel-length modulation.

![Figure 8.1](../assets/images/ch8-fig-8-1.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-5" title="Problem 8.5｜0.18-μm NMOS 電流鏡模擬與計算" type="homework" source="Sedra/Smith 8e p.562 (PDF 592), Problem 8.5" topic="IC 偏壓與電流鏡">

**中文題幹：** 使用基本 NMOS 電流鏡實作電流源，參數為 $I_{\text{REF}} = 25\,\mu\text{A}$、$L_1 = L_2 = 0.54\,\mu\text{m}$、$W_1 = 1.74\,\mu\text{m}$、$W_2 = 4W_1$，採用 Appendix K Table K.1 之 $0.18\,\mu\text{m}$ CMOS 製程參數。求 $V_{OV}$、$I_{O\text{nominal}}$、$V_{CS\min}$ 與 $R_o$；並求 $V_O = 0.2\,\text{V}$、$0.7\,\text{V}$、$1.2\,\text{V}$、$1.7\,\text{V}$ 時的 $I_O$。

**Original (EN):** SIM D 8.5 A current source is implemented using the basic NMOS current mirror with $I_{\text{REF}} = 25\,\mu\text{A}$, $L_1 = L_2 = 0.54\,\mu\text{m}$, $W_1 = 1.74\,\mu\text{m}$, and $W_2 = 4W_1$. The circuit is fabricated in the $0.18\,\mu\text{m}$ CMOS technology with the parameters given in Table K.1 (Appendix K). Determine $V_{OV}$, $I_{O\text{nominal}}$, $V_{CS\min}$, and $R_o$. Also, find $I_O$ for $V_O = 0.2\,\text{V}$, $0.7\,\text{V}$, $1.2\,\text{V}$, and $1.7\,\text{V}$.

![Table K.1 CMOS 製程典型參數（Appendix K）](../assets/images/appendix-table-k-1.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-6" title="Problem 8.6｜電流導向電路分析" type="homework" source="Sedra/Smith 8e p.562 (PDF 592), Problem 8.6" topic="IC 偏壓與電流鏡">

**中文題幹：** 對 Fig. P8.6 的電流導向（current-steering）電路，以 $I_{\text{REF}}$ 與元件 $W/L$ 比值表示輸出電流 $I_O$。

**Original (EN):** 8.6 For the current-steering circuit of Fig. P8.6, find $I_O$ in terms of $I_{\text{REF}}$ and device $W/L$ ratios.

![Figure P8.6 電流導向電路](../assets/images/ch8-fig-p8-6.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-7" title="Problem 8.7｜CMOS 電流導向電路設計" type="homework" source="Sedra/Smith 8e p.562 (PDF 592), Problem 8.7" topic="IC 偏壓與電流鏡">

**中文題幹：** Fig. P8.7 的電流導向電路採用 $\mu_n C_{ox} = 400\,\mu\text{A/V}^2$、$\mu_p C_{ox} = 100\,\mu\text{A/V}^2$、$V_{tn} = 0.5\,\text{V}$、$V_{tp} = -0.5\,\text{V}$、$V'_{An} = 6\,\text{V}/\mu\text{m}$、$|V'_{Ap}| = 6\,\text{V}/\mu\text{m}$ 的 CMOS 製程。若所有元件 $L = 0.5\,\mu\text{m}$，設計電路使 $I_{\text{REF}} = 20\,\mu\text{A}$、$I_2 = 80\,\mu\text{A}$、$I_3 = I_4 = 50\,\mu\text{A}$、$I_5 = 100\,\mu\text{A}$。使用最小可能元件寬度，使電流源 $Q_2$ 能在汲極電壓高達 $+0.8\,\text{V}$ 時運作，電流槽 $Q_5$ 能在汲極電壓低至 $-0.8\,\text{V}$ 時運作。求所有元件寬度、$R$ 值，以及 $Q_2$ 與 $Q_5$ 的輸出電阻。

**Original (EN):** D 8.7 The current-steering circuit of Fig. P8.7 is fabricated in a CMOS technology for which $\mu_n C_{ox} = 400\,\mu\text{A/V}^2$, $\mu_p C_{ox} = 100\,\mu\text{A/V}^2$, $V_{tn} = 0.5\,\text{V}$, $V_{tp} = -0.5\,\text{V}$, $V'_{An} = 6\,\text{V}/\mu\text{m}$, and $|V'_{Ap}| = 6\,\text{V}/\mu\text{m}$. If all devices have $L = 0.5\,\mu\text{m}$, design the circuit so that $I_{\text{REF}} = 20\,\mu\text{A}$, $I_2 = 80\,\mu\text{A}$, $I_3 = I_4 = 50\,\mu\text{A}$, and $I_5 = 100\,\mu\text{A}$. Use the minimum possible device widths needed to operate the current source $Q_2$ with voltages at its drain as high as $+0.8\,\text{V}$ and to operate the current sink $Q_5$ with voltages at its drain as low as $-0.8\,\text{V}$. Specify the widths of all devices and the value of $R$. Find the output resistance of the current source $Q_2$ and the output resistance of the current sink $Q_5$.

![Figure P8.7 電流導向電路](../assets/images/ch8-fig-p8-7.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-8" title="Problem 8.8｜三電晶體 PMOS 電流鏡組合" type="homework" source="Sedra/Smith 8e p.563 (PDF 593), Problem 8.8" topic="IC 偏壓與電流鏡">

**中文題幹：** 一個 PMOS 電流鏡由三顆 PMOS 電晶體組成，一顆接成二極體形式，兩顆作為輸出。所有電晶體均有 $|V_t| = 0.6\,\text{V}$、$k'_p = 100\,\mu\text{A/V}^2$、$L = 1.0\,\mu\text{m}$，但寬度分別為 $10\,\mu\text{m}$、$20\,\mu\text{m}$ 與 $40\,\mu\text{m}$。當二極體接法的電晶體由 $100\,\mu\text{A}$ 電流源供應時，可得到幾種不同的輸出電流？若改為兩顆接成二極體形式、第三顆作為輸出，重複上述分析，並列出每種可能輸入組合的輸出電流與所得的 $V_{SG}$。

**Original (EN):** *8.8 A PMOS current mirror consists of three PMOS transistors, one diode connected and two used as current outputs. All transistors have $|V_t| = 0.6\,\text{V}$, $k'_p = 100\,\mu\text{A/V}^2$, and $L = 1.0\,\mu\text{m}$ but three different widths, namely, $10\,\mu\text{m}$, $20\,\mu\text{m}$, and $40\,\mu\text{m}$. When the diode-connected transistor is supplied from a $100\,\mu\text{A}$ source, how many different output currents are available? Repeat with two of the transistors, diodes connected and the third used to provide current output. For each possible input-diode combination, give the values of the output currents and of the $V_{SG}$ that results.

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-9" title="Problem 8.9｜基本 BJT 電流鏡分析" type="homework" source="Sedra/Smith 8e p.563 (PDF 593), Problem 8.9" topic="IC 偏壓與電流鏡">

**中文題幹：** 考慮 Fig. 8.7 標稱電流轉移比為 1 的 BJT 電流鏡，電晶體參數為 $I_S = 6\times 10^{-18}\,\text{A}$、$\beta = 100$、$V_A = 35\,\text{V}$。當 $I_{\text{REF}} = 100\,\mu\text{A}$、$V_O = 2\,\text{V}$ 時求 $I_O$；並求輸出電阻，以及 $V_O$ 改變 $1.0\,\text{V}$ 時所造成之 $I_O$ 變化量。

**Original (EN):** 8.9 Consider the BJT current mirror of Fig. 8.7 with a nominal current transfer ratio of unity. Let the transistors have $I_S = 6\times 10^{-18}\,\text{A}$, $\beta = 100$, and $V_A = 35\,\text{V}$. For $I_{\text{REF}} = 100\,\mu\text{A}$, find $I_O$ when $V_O = 2\,\text{V}$. Also, find the output resistance and the change in $I_O$ resulting from $V_O$ changing by $1.0\,\text{V}$.

![Figure 8.7](../assets/images/ch8-fig-8-7.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-10" title="Problem 8.10｜Early 效應對 BJT 電流鏡的影響" type="homework" source="Sedra/Smith 8e p.563 (PDF 593), Problem 8.10" topic="IC 偏壓與電流鏡">

**中文題幹：** 考慮 Fig. 8.7 中 $Q_1$ 與 $Q_2$ 匹配且 $I_{\text{REF}} = 0.2\,\text{mA}$ 的基本 BJT 電流鏡。忽略有限 $\beta$ 效應，求 $V_O$ 由 $0.5\,\text{V}$ 變至 $3\,\text{V}$ 時 $I_O$ 的絕對變化量與百分比變化。Early 電壓為 $50\,\text{V}$。

**Original (EN):** 8.10 Consider the basic BJT current mirror of Fig. 8.7 when $Q_1$ and $Q_2$ are matched and $I_{\text{REF}} = 0.2\,\text{mA}$. Neglecting the effect of finite $\beta$, find the change in $I_O$, both as an absolute value and as a percentage, corresponding to $V_O$ changing from $0.5\,\text{V}$ to $3\,\text{V}$. The Early voltage is $50\,\text{V}$.

![Figure 8.7](../assets/images/ch8-fig-8-7.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-11" title="Problem 8.11｜BJT 電流鏡寬電流範圍特性" type="homework" source="Sedra/Smith 8e p.563 (PDF 593), Problem 8.11" topic="IC 偏壓與電流鏡">

**中文題幹：** 考慮 Fig. 8.7 基本雙極性電流鏡，$Q_1$ 與 $Q_2$ 為相同元件且 $I_S = 10^{-17}\,\text{A}$。 (a) 假設電晶體 $\beta$ 非常高且忽略 Early 效應，求 $I_{\text{REF}}$ 由 $10\,\mu\text{A}$ 增至 $10\,\text{mA}$ 時 $V_{BE}$ 與 $I_O$ 的範圍（假設 $Q_2$ 保持主動區）。 (b) 考量有限 $\beta$ 效應求 $I_O$ 範圍；假設在 $0.1\,\text{mA}$ 至 $5\,\text{mA}$ 間 $\beta = 100$，在 $I_C \simeq 10\,\text{mA}$ 與 $I_C \simeq 10\,\mu\text{A}$ 時 $\beta = 50$。列出 $I_{\text{REF}} = 10\,\mu\text{A}$、$0.1\,\text{mA}$、$1\,\text{mA}$、$10\,\text{mA}$ 對應的 $I_O$。

**Original (EN):** 8.11 Consider the basic bipolar current mirror of Fig. 8.7 for the case in which $Q_1$ and $Q_2$ are identical devices having $I_S = 10^{-17}\,\text{A}$. (a) Assuming the transistor $\beta$ is very high, find the range of $V_{BE}$ and $I_O$ corresponding to $I_{\text{REF}}$ increasing from $10\,\mu\text{A}$ to $10\,\text{mA}$. Assume that $Q_2$ remains in the active mode, and neglect the Early effect. (b) Find the range of $I_O$ corresponding to $I_{\text{REF}}$ in the range of $10\,\mu\text{A}$ to $10\,\text{mA}$, taking into account the finite $\beta$. Assume that $\beta$ remains constant at $100$ over the current range $0.1\,\text{mA}$ to $5\,\text{mA}$ but that at $I_C \simeq 10\,\text{mA}$ and at $I_C \simeq 10\,\mu\text{A}$, $\beta = 50$. Specify $I_O$ corresponding to $I_{\text{REF}} = 10\,\mu\text{A}$, $0.1\,\text{mA}$, $1\,\text{mA}$, and $10\,\text{mA}$. Note that $\beta$ variation with current causes the current transfer ratio to vary.

![Figure 8.7](../assets/images/ch8-fig-8-7.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-12" title="Problem 8.12｜不同面積比之 BJT 電流鏡" type="homework" source="Sedra/Smith 8e p.563 (PDF 593), Problem 8.12" topic="IC 偏壓與電流鏡">

**中文題幹：** 考慮 Fig. 8.7 基本 BJT 電流鏡，其中 $Q_2$ 面積為 $Q_1$ 的 $m$ 倍。證明電流轉移比由 Eq. (8.19) 給出。若規定 $\beta$ 最小值為 $50$，且要求有限 $\beta$ 造成的誤差不超過 $10\%$，則最大可能的電流轉移比 $m$ 為何？

**Original (EN):** 8.12 Consider the basic BJT current mirror of Fig. 8.7 for the case in which $Q_2$ has $m$ times the area of $Q_1$. Show that the current transfer ratio is given by Eq. (8.19). If $\beta$ is specified to be a minimum of $50$, what is the largest current transfer ratio $m$ possible if the error introduced by the finite $\beta$ is limited to $10\%$?

![Figure 8.7](../assets/images/ch8-fig-8-7.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-13" title="Problem 8.13｜PNP 基本電流鏡" type="homework" source="Sedra/Smith 8e p.563 (PDF 593), Problem 8.13" topic="IC 偏壓與電流鏡">

**中文題幹：** 繪出 Fig. 8.7 基本電流鏡的 $pnp$ 版本電路。若 $pnp$ 電晶體的 $\beta = 50$ 且兩顆電晶體完全相同，忽略 Early 效應，求電流增益（轉移比）$I_O / I_{\text{REF}}$。

**Original (EN):** D 8.13 Give the circuit for the $pnp$ version of the basic current mirror of Fig. 8.7. If $\beta$ of the $pnp$ transistor is $50$, what is the current gain (or transfer ratio) $I_O/I_{\text{REF}}$ for the case of identical transistors, neglecting the Early effect?

![Figure 8.7](../assets/images/ch8-fig-8-7.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-14" title="Problem 8.14｜PNP 電流源設計" type="homework" source="Sedra/Smith 8e p.563 (PDF 593), Problem 8.14" topic="IC 偏壓與電流鏡">

**中文題幹：** Fig. P8.14 的電流源電路使用一對匹配的 $pnp$ 電晶體，參數為 $I_S = 10^{-15}\,\text{A}$、$\beta = 50$、$|V_A| = 50\,\text{V}$。設計該電路使其在 $V_O = 1\,\text{V}$ 時提供 $I_O = 1\,\text{mA}$。求所需的 $I_{\text{REF}}$ 與 $R$ 值。電流源正常運作時 $V_O$ 的最大允許值為何？當 $V_O$ 由最大正值變至 $-5\,\text{V}$ 時，$I_O$ 的變化量為何？（提示：將 Eq. (8.21) 改寫為題中公式。）

**Original (EN):** D 8.14 The current-source circuit of Fig. P8.14 uses a pair of matched $pnp$ transistors having $I_S = 10^{-15}\,\text{A}$, $\beta = 50$, and $|V_A| = 50\,\text{V}$. Design the circuit to provide an output current $I_O = 1\,\text{mA}$ at $V_O = 1\,\text{V}$. What values of $I_{\text{REF}}$ and $R$ are needed? What is the maximum allowed value of $V_O$ while the current source continues to operate properly? What change occurs in $I_O$ corresponding to $V_O$ changing from the maximum positive value to $-5\,\text{V}$? Hint: Adapt Eq. (8.21) for this case as: $I_O = I_{\text{REF}}\left[\dfrac{1 + \frac{3 - V_O - V_{EB}}{|V_A|}}{1 + \frac{2}{\beta}}\right]$

![Figure P8.14 PNP 電流源電路](../assets/images/ch8-fig-p8-14.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-15" title="Problem 8.15｜多組 BJT 電流鏡直流節點分析" type="homework" source="Sedra/Smith 8e p.563 (PDF 593), Problem 8.15" topic="IC 偏壓與電流鏡">

**中文題幹：** 求 Fig. P8.15 電路中所有節點的電壓與所有支路的電流。假設 $|V_{BE}| = 0.7\,\text{V}$ 且 $\beta = \infty$。

**Original (EN):** 8.15 [VE 8.2] Find the voltages at all nodes and the currents through all branches in the circuit of Fig. P8.15. Assume $|V_{BE}| = 0.7\,\text{V}$ and $\beta = \infty$.

![Figure P8.15 多組電流鏡電路](../assets/images/ch8-fig-p8-15.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-16" title="Problem 8.16｜互補電流鏡直流分析" type="homework" source="Sedra/Smith 8e p.564 (PDF 594), Problem 8.16" topic="IC 偏壓與電流鏡">

**中文題幹：** 對 Fig. P8.16 電路，令 $|V_{BE}| = 0.7\,\text{V}$、$\beta = \infty$。分別針對 (a) $R = 10\,\text{k}\Omega$ 與 (b) $R = 100\,\text{k}\Omega$，求 $I, V_1, V_2, V_3, V_4, V_5$。

**Original (EN):** 8.16 For the circuit in Fig. P8.16, let $|V_{BE}| = 0.7\,\text{V}$ and $\beta = \infty$. Find $I, V_1, V_2, V_3, V_4$, and $V_5$ for (a) $R = 10\,\text{k}\Omega$ and (b) $R = 100\,\text{k}\Omega$.

![Figure P8.16 互補電流鏡電路](../assets/images/ch8-fig-p8-16.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-17" title="Problem 8.17｜多重電流鏡電路設計" type="homework" source="Sedra/Smith 8e p.564 (PDF 594), Problem 8.17" topic="IC 偏壓與電流鏡">

**中文題幹：** 利用 Fig. 8.10 的概念，以 $\pm 3\,\text{V}$ 電源設計多重電流鏡電路，產生 $0.1\,\text{mA}$、$0.2\,\text{mA}$、$0.4\,\text{mA}$ 的供應電流（source currents）與 $0.3\,\text{mA}$、$0.5\,\text{mA}$、$1\,\text{mA}$ 的吸收電流（sink currents）。假設 BJT 的 $|V_{BE}| \simeq 0.7\,\text{V}$ 且 $\beta$ 很大。電路的總耗散功率為何？

**Original (EN):** D 8.17 Using the ideas embodied in Fig. 8.10, design a multiple-mirror circuit using power supplies of $\pm 3\,\text{V}$ to create source currents of $0.1\,\text{mA}$, $0.2\,\text{mA}$, and $0.4\,\text{mA}$ and sink currents of $0.3\,\text{mA}$, $0.5\,\text{mA}$, and $1\,\text{mA}$. Assume that the BJTs have $|V_{BE}| \simeq 0.7\,\text{V}$ and large $\beta$. What is the total power dissipated in your circuit?

![Figure 8.10](../assets/images/ch8-fig-8-10.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-18" title="Problem 8.18｜電流傳輸器分析" type="homework" source="Sedra/Smith 8e p.564 (PDF 594), Problem 8.18" topic="IC 偏壓與電流鏡">

**中文題幹：** Fig. P8.18 電路稱為電流傳輸器（current conveyor）。 (a) 假設 Y 端接至電壓 $V$、電流 $I$ 強迫注入 X 端，且 Z 端接至使 $Q_5$ 保持主動區的電壓，證明流過 Y 端的電流等於 $I$、X 端電壓等於 $V$、流過 Z 端的電流等於 $I$（假設 $\beta$ 很大、對應電晶體匹配且全在主動區）。 (b) 若 Y 端接地，證明 X 端呈現虛接地。此時若 X 端經由 $10\,\text{k}\Omega$ 電阻接至 $+5\,\text{V}$ 電源，流過 Z 端的電流為何？

**Original (EN):** *8.18 The circuit shown in Fig. P8.18 is known as a **current conveyor**. (a) Assuming that Y is connected to a voltage $V$, a current $I$ is forced into X, and terminal Z is connected to a voltage that keeps $Q_5$ in the active region, show that a current equal to $I$ flows through terminal Y, that a voltage equal to $V$ appears at terminal X, and that a current equal to $I$ flows through terminal Z. Assume $\beta$ to be large, corresponding transistors are matched, and all transistors are operating in the active region. (b) With Y connected to ground, show that a virtual ground appears at X. Now, if X is connected to a $+5\,\text{V}$ supply through a $10\,\text{k}\Omega$ resistor, what current flows through Z?

![Figure P8.18 電流傳輸器電路](../assets/images/ch8-fig-p8-18.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-19" title="Problem 8.19｜基極電流補償電流鏡" type="homework" source="Sedra/Smith 8e p.564 (PDF 594), Problem 8.19" topic="IC 偏壓與電流鏡">

**中文題幹：** 對 Fig. 8.11 基極電流補償電流鏡，設三顆電晶體匹配且在 $V_{BE} = 0.7\,\text{V}$ 時集極電流為 $1\,\text{mA}$。當 $I_{\text{REF}} = 100\,\mu\text{A}$ 且 $\beta = 100$ 時，節點 $x$ 的電壓為何？若 $I_{\text{REF}}$ 增至 $1\,\text{mA}$，$V_x$ 改變多少？兩種情況下在 $V_O = V_X$ 時得到的 $I_O$ 各為何？分別給出實際與理想值的百分比誤差，以及維持正常電流源運作的最低輸出電壓。

**Original (EN):** 8.19 For the base-current-compensated mirror of Fig. 8.11, let the three transistors be matched and specified to have a collector current of $1\,\text{mA}$ at $V_{BE} = 0.7\,\text{V}$. For $I_{\text{REF}}$ of $100\,\mu\text{A}$ and assuming $\beta = 100$, what will the voltage at node $x$ be? If $I_{\text{REF}}$ is increased to $1\,\text{mA}$, what is the change in $V_x$? What is the value of $I_O$ obtained with $V_O = V_X$ in both cases? Give the percentage difference between the actual and ideal value of $I_O$ in each case. What is the lowest voltage at the output for which proper current-source operation is maintained?

![Figure 8.11](../assets/images/ch8-fig-8-11.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-20" title="Problem 8.20｜多輸出基極電流補償鏡" type="homework" source="Sedra/Smith 8e p.564 (PDF 594), Problem 8.20" topic="IC 偏壓與電流鏡">

**中文題幹：** 將 Fig. 8.11 電流鏡電路延伸為 $n$ 組輸出。求輸入至各輸出的電流轉移比 $I_O / I_{\text{REF}}$。若要求與理想值 1 的偏差控制在 $0.2\%$ 以內，對於 $\beta = 100$ 的 BJT，最大輸出組數為何？

**Original (EN):** D 8.20 Extend the current-mirror circuit of Fig. 8.11 to $n$ outputs. What is the resulting current transfer ratio from the input to each output, $I_O/I_{\text{REF}}$? If the deviation from unity is to be kept at $0.2\%$ or less, what is the maximum possible number of outputs for BJTs with $\beta = 100$?

![Figure 8.11](../assets/images/ch8-fig-8-11.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-21" title="Problem 8.21｜補償電流鏡之輸入電阻" type="homework" source="Sedra/Smith 8e p.564 (PDF 594), Problem 8.21" topic="IC 偏壓與電流鏡">

**中文題幹：** 對 Fig. 8.11 基極電流補償電流鏡，證明參考電流源所見的增量輸入電阻約為 $2V_T / I_{\text{REF}}$，並求 $I_{\text{REF}} = 100\,\mu\text{A}$ 時的 $R_{\text{in}}$。（提示：$Q_3$ 的工作電流為 $I_{E3} = 2I_C / \beta$，以 T 模型取代各電晶體並忽略 $r_o$。）

**Original (EN):** *8.21 For the base-current-compensated mirror of Fig. 8.11, show that the incremental input resistance (seen by the reference current source) is approximately $2V_T/I_{\text{REF}}$. Evaluate $R_{\text{in}}$ for $I_{\text{REF}} = 100\,\mu\text{A}$. (Hint: $Q_3$ is operating at a current $I_{E3} = 2I_C/\beta$, where $I_C$ is the operating current of each of $Q_1$ and $Q_2$. Replace each transistor with its T model and neglect $r_o$.)

![Figure 8.11](../assets/images/ch8-fig-8-11.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-22" title="Problem 8.22｜MOS 電流鏡小訊號參數" type="homework" source="Sedra/Smith 8e p.564 (PDF 594), Problem 8.22" topic="IC 偏壓與電流鏡">

**中文題幹：** Fig. 8.12(a) 電流鏡的 MOSFET 通道長度均為 $0.5\,\mu\text{m}$，$W_1 = 5\,\mu\text{m}$、$W_2 = 30\,\mu\text{m}$、$\mu_n C_{ox} = 500\,\mu\text{A/V}^2$、$V'_A = 6\,\text{V}/\mu\text{m}$。若輸入偏壓電流為 $25\,\mu\text{A}$，求 $R_{\text{in}}$、$A_{is}$ 與 $R_o$。

**Original (EN):** 8.22 The MOSFETs in the current mirror of Fig. 8.12(a) have equal channel lengths of $0.5\,\mu\text{m}$, $W_1 = 5\,\mu\text{m}$, $W_2 = 30\,\mu\text{m}$, $\mu_n C_{ox} = 500\,\mu\text{A/V}^2$, and $V'_A = 6\,\text{V}/\mu\text{m}$. If the input bias current is $25\,\mu\text{A}$, find $R_{\text{in}}$, $A_{is}$, and $R_o$.

![Figure 8.12](../assets/images/ch8-fig-8-12.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-23" title="Problem 8.23｜MOS 電流鏡小訊號規格設計" type="homework" source="Sedra/Smith 8e p.564 (PDF 594), Problem 8.23" topic="IC 偏壓與電流鏡">

**中文題幹：** Fig. 8.12(a) 電流鏡的 MOSFET 通道長度相等，$\mu_n C_{ox} = 400\,\mu\text{A/V}^2$、$V'_A = 20\,\text{V}/\mu\text{m}$。若輸入偏壓電流為 $200\,\mu\text{A}$，求 $W_1, W_2, L$ 使標稱短路電流增益為 $4$、輸入電阻為 $500\,\Omega$、輸出電阻為 $20\,\text{k}\Omega$。由通道長度調變造成的電流轉移比預期誤差為何？

**Original (EN):** D 8.23 The MOSFETs in the current mirror of Fig. 8.12(a) have equal channel lengths, $\mu_n C_{ox} = 400\,\mu\text{A/V}^2$ and $V'_A = 20\,\text{V}/\mu\text{m}$. If the input bias current is $200\,\mu\text{A}$, find $W_1, W_2$, and $L$ to obtain a nominal short-circuit current gain of $4$, an input resistance of $500\,\Omega$, and an output resistance of $20\,\text{k}\Omega$. What is the expected error in the current transfer ratio due to channel-length modulation?

![Figure 8.12](../assets/images/ch8-fig-8-12.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-24" title="Problem 8.24｜含電流鏡負載之 CS 放大器" type="homework" source="Sedra/Smith 8e p.564–565 (PDF 594–595), Problem 8.24" topic="IC 偏壓與電流鏡">

**中文題幹：** Fig. P8.24 顯示一個利用電流鏡 $Q_2\text{–}Q_3$ 的放大器。$Q_1$ 為共源極放大器，輸入為 $v_I = V_{GS} + v_i$。求輸出電壓 $v_O$ 的小訊號成分及小訊號電壓增益 $v_o / v_i$；另以 $g_{m2}$ 表示二極體接法電晶體 $Q_2$ 的小訊號電阻，求 $Q_1$ 汲極對地的總電阻與 CS 放大器 $Q_1$ 的電壓增益。忽略所有 $r_o$。

**Original (EN):** 8.24 Figure P8.24 shows an amplifier utilizing a current mirror $Q_2\text{–}Q_3$. Here $Q_1$ is a common-source amplifier fed with $v_I = V_{GS} + v_i$, where $V_{GS}$ is the gate-to-source dc bias voltage of $Q_1$ and $v_i$ is a small signal to be amplified. Find the signal component of the output voltage $v_O$ and hence the small-signal voltage gain $v_o/v_i$. Also, find the small-signal resistance of the diode-connected transistor $Q_2$ in terms of $g_{m2}$, and hence the total resistance between the drain of $Q_1$ and ground. What is the voltage gain of the CS amplifier $Q_1$? Neglect all $r_o$'s.

![Figure P8.24 含電流鏡負載之 CS 放大器](../assets/images/ch8-fig-p8-24.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-25" title="Problem 8.25｜BJT 電流鏡小訊號模型分析" type="homework" source="Sedra/Smith 8e p.565 (PDF 595), Problem 8.25" topic="IC 偏壓與電流鏡">

**中文題幹：** 仿照 Section 8.2.5 分析 MOS 電流鏡的方式，分析 Fig. P8.25 的 BJT 電流鏡以求小訊號輸入電阻 $R_{\text{in}}$、短路電流增益 $A_{is} \equiv i_o / i_i$ 與輸出電阻 $R_o$。假設 $Q_1, Q_2$ 的 $\beta$ 相同，且 $Q_2$ 的 EBJ 面積為 $Q_1$ 的 $m$ 倍，$r_{o1} \gg 1/g_{m1}$。證明題中所列三式，並針對 $I = 0.1\,\text{mA}$、$m = 5$、$\beta = 100$、$V_A = 30\,\text{V}$ 計算數值。

**Original (EN):** *8.25 In a manner parallel to the one used for the MOS current mirror in Section 8.2.5, analyze the BJT mirror circuit in Fig. P8.25 to determine its small-signal input resistance $R_{\text{in}}$, short-circuit current gain $A_{is} \equiv i_o/i_i$, and output resistance $R_o$. To do this, replace each of $Q_1$ and $Q_2$ with its hybrid-$\pi$ model. Let $Q_1$ and $Q_2$ have the same $\beta$, but let the EBJ area of $Q_2$ be $m$ times that of $Q_1$. Assuming that $r_{o1} \gg 1/g_{m1}$, show that $R_{\text{in}} \simeq 1/[g_{m1}(1 + \frac{m+1}{\beta})]$, $A_{is} = \frac{m}{1 + \frac{m+1}{\beta}}$, $R_o = r_{o2}$. Find the values of $R_{\text{in}}$, $A_{is}$, and $R_o$ for the case $I = 0.1\,\text{mA}$, $m = 5$, $\beta = 100$, and $V_A = 30\,\text{V}$.

![Figure P8.25 BJT 電流鏡小訊號分析](../assets/images/ch8-fig-p8-25.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-26" title="Problem 8.26｜二極體接法電晶體的小訊號電阻" type="homework" source="Sedra/Smith 8e p.565 (PDF 595), Problem 8.26" topic="IC 偏壓與電流鏡">

**中文題幹：** 求 Fig. P8.26 中每顆二極體接法電晶體的增量（小訊號）電阻。假設直流偏壓電流 $I = 0.2\,\text{mA}$。對 MOSFET 設 $k'_n = 400\,\mu\text{A/V}^2$、$W/L = 10$；忽略兩元件之 $r_o$。

**Original (EN):** 8.26 Find the incremental (i.e., small-signal) resistance of each of the diode-connected transistors shown in Fig. P8.26. Assume that the dc bias current $I = 0.2\,\text{mA}$. For the MOSFET, let $\mu_n C_{ox} = 400\,\mu\text{A/V}^2$ and $W/L = 10$. Neglect $r_o$ for both devices.

![Figure P8.26 二極體接法電晶體](../assets/images/ch8-fig-p8-26.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-27" title="Problem 8.27｜CE 放大器小訊號參數表" type="homework" source="Sedra/Smith 8e p.565 (PDF 595), Problem 8.27" topic="基本增益單元">

**中文題幹：** 對 Fig. 8.13(b) 的 CE 放大器，當 $I = 20\,\mu\text{A}$、$200\,\mu\text{A}$ 與 $2\,\text{mA}$ 時求 $g_m, r_\pi, r_o, A_0$。假設 $\beta = 100$（隨 $I$ 不變）且 $V_A = 16\,\text{V}$，結果以表格呈現。

**Original (EN):** 8.27 Find $g_m, r_\pi, r_o$, and $A_0$ for the CE amplifier of Fig. 8.13(b) when operated at $I = 20\,\mu\text{A}$, $200\,\mu\text{A}$, and $2\,\text{mA}$. Assume $\beta = 100$ and remains constant as $I$ is varied, and that $V_A = 16\,\text{V}$. Present your results in a table.

![Figure 8.13](../assets/images/ch8-fig-8-13.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-28" title="Problem 8.28｜CE 放大器輸入電阻與整體增益" type="homework" source="Sedra/Smith 8e p.565 (PDF 595), Problem 8.28" topic="基本增益單元">

**中文題幹：** 考慮 Fig. 8.13(b) 的 CE 放大器，$I = 0.5\,\text{mA}$、$\beta = 200$、$V_A = 30\,\text{V}$。求 $R_{\text{in}}, A_{vo}, R_o$。若欲透過改變 $I$ 將 $R_{\text{in}}$ 提高為 5 倍（假設 $\beta$ 不變），需要多大的 $I$？新的 $A_{vo}$ 與 $R_o$ 為何？若放大器由 $R_{\text{sig}} = 10\,\text{k}\Omega$ 的訊號源驅動並接上 $200\,\text{k}\Omega$ 負載，求整體電壓增益 $v_o / v_{\text{sig}}$。

**Original (EN):** 8.28 Consider the CE amplifiers of Fig. 8.13(b) for the case of $I = 0.5\,\text{mA}$, $\beta = 200$, and $V_A = 30\,\text{V}$. Find $R_{\text{in}}$, $A_{vo}$, and $R_o$. If you needed to raise $R_{\text{in}}$ by a factor of $5$ by changing $I$, what value of $I$ is required, assuming that $\beta$ remains unchanged? What are the new values of $A_{vo}$ and $R_o$? If the amplifier is fed with a signal source having $R_{\text{sig}} = 10\,\text{k}\Omega$ and is connected to a load of $200\,\text{k}\Omega$ resistance, find the overall voltage gain, $v_o/v_{\text{sig}}$.

![Figure 8.13](../assets/images/ch8-fig-8-13.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-29" title="Problem 8.29｜NMOS 本質增益與尺寸計算" type="homework" source="Sedra/Smith 8e p.565 (PDF 595), Problem 8.29" topic="基本增益單元">

**中文題幹：** 某製程的 NMOS 電晶體參數為 $k'_n = 400\,\mu\text{A/V}^2$、$V'_A = 10\,\text{V}/\mu\text{m}$、$L = 0.4\,\mu\text{m}$，工作在 $V_{OV} = 0.2\,\text{V}$。求其本質增益。若需要 $1\,\text{mA/V}$ 的轉導，$I_D$ 與 $W$ 應為多少？

**Original (EN):** 8.29 Find the intrinsic gain of an NMOS transistor fabricated in a process for which $k'_n = 400\,\mu\text{A/V}^2$ and $V'_A = 10\,\text{V}/\mu\text{m}$. The transistor has a $0.4\,\mu\text{m}$ channel length and is operated at $V_{OV} = 0.2\,\text{V}$. If a $1\,\text{mA/V}$ transconductance is required, what must $I_D$ and $W$ be?

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-30" title="Problem 8.30｜汲極電流對本質增益的影響" type="homework" source="Sedra/Smith 8e p.565 (PDF 595), Problem 8.30" topic="基本增益單元">

**中文題幹：** 某 NMOS 電晶體在 $I_D = 100\,\mu\text{A}$ 時本質增益為 $40\,\text{V/V}$。求 $I_D = 25\,\mu\text{A}$ 與 $I_D = 400\,\mu\text{A}$ 時的本質增益，以及各電流下 $g_m$ 相較於 $100\,\mu\text{A}$ 時的倍率變化。

**Original (EN):** 8.30 An NMOS transistor fabricated in a certain process is found to have an intrinsic gain of $40\,\text{V/V}$ when operated at an $I_D$ of $100\,\mu\text{A}$. Find the intrinsic gain for $I_D = 25\,\mu\text{A}$ and $I_D = 400\,\mu\text{A}$. For each of these currents, find the factor by which $g_m$ changes from its value at $I_D = 100\,\mu\text{A}$.

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-31" title="Problem 8.31｜指定本質增益與轉導的 NMOS 設計" type="homework" source="Sedra/Smith 8e p.565–566 (PDF 595–596), Problem 8.31" topic="基本增益單元">

**中文題幹：** 某 $0.18\,\mu\text{m}$ 製程 NMOS 的 $k'_n = 400\,\mu\text{A/V}^2$、$V'_A = 5\,\text{V}/\mu\text{m}$。要求本質增益為 $25\,\text{V/V}$ 且 $g_m = 1\,\text{mA/V}$。若採用 $V_{OV} = 0.2\,\text{V}$，求所需的 $L, W/L$ 與偏壓電流 $I$。

**Original (EN):** D 8.31 Consider an NMOS transistor fabricated in a $0.18\,\mu\text{m}$ technology for which $k'_n = 400\,\mu\text{A/V}^2$ and $V'_A = 5\,\text{V}/\mu\text{m}$. It is required to obtain an intrinsic gain of $25\,\text{V/V}$ and a $g_m$ of $1\,\text{mA/V}$. Using $V_{OV} = 0.2\,\text{V}$, find the required values of $L, W/L$, and the bias current $I$.

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-32" title="Problem 8.32｜PMOS 電流源負載 CS 放大器" type="homework" source="Sedra/Smith 8e p.566 (PDF 596), Problem 8.32" topic="基本增益單元">

**中文題幹：** 繪出使用 PMOS 作為放大元件之電流源負載 CS 放大器電路（假設只有單一 $+1.8\,\text{V}$ 直流電源）。若電晶體工作在 $|V_{OV}| = 0.3\,\text{V}$，汲極允許的最高瞬時電壓為何？

**Original (EN):** D 8.32 Sketch the circuit for a current-source-loaded CS amplifier that uses a PMOS transistor for the amplifying device. Assume the availability of a single $+1.8\,\text{V}$ dc supply. If the transistor is operated with $|V_{OV}| = 0.3\,\text{V}$, what is the highest instantaneous voltage allowed at the drain?

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-33" title="Problem 8.33｜NMOS 與 NPN 轉導比較" type="homework" source="Sedra/Smith 8e p.566 (PDF 596), Problem 8.33" topic="基本增益單元">

**中文題幹：** 一個過驅動電壓為 $0.25\,\text{V}$ 的 NMOS 電晶體，要求其 $g_m$ 等於工作在 $I_C = 50\,\mu\text{A}$ 的 $npn$ 電晶體。$I_D$ 應為多少？所實現的 $g_m$ 為何？

**Original (EN):** 8.33 An NMOS transistor operated with an overdrive voltage of $0.25\,\text{V}$ is required to have a $g_m$ equal to that of an $npn$ transistor operated at $I_C = 50\,\mu\text{A}$. What must $I_D$ be? What value of $g_m$ is realized?

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-34" title="Problem 8.34｜0.13-μm NMOS 參數計算" type="homework" source="Sedra/Smith 8e p.566 (PDF 596), Problem 8.34" topic="基本增益單元">

**中文題幹：** 某 $L = 0.5\,\mu\text{m}$ 的 NMOS 採用 Appendix K Table K.1 之 $0.13\,\mu\text{m}$ 製程，工作在 $V_{OV} = 0.15\,\text{V}$、$I_D = 50\,\mu\text{A}$。求 $g_m, r_o, A_0$ 以及所需寬度 $W$。

**Original (EN):** 8.34 For an NMOS transistor with $L = 0.5\,\mu\text{m}$ fabricated in the $0.13\,\mu\text{m}$ process specified in Table K.1 in Appendix K, find $g_m, r_o$, and $A_0$ if the device is operated with $V_{OV} = 0.15\,\text{V}$ and $I_D = 50\,\mu\text{A}$. Also, find the required device width $W$.

![Table K.1 CMOS 製程典型參數（Appendix K）](../assets/images/appendix-table-k-1.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-35" title="Problem 8.35｜0.18-μm NMOS 參數計算" type="homework" source="Sedra/Smith 8e p.566 (PDF 596), Problem 8.35" topic="基本增益單元">

**中文題幹：** 某 $L = 0.54\,\mu\text{m}$ 的 NMOS 採用 Appendix K Table K.1 之 $0.18\,\mu\text{m}$ 製程，工作在 $I_D = 200\,\mu\text{A}$、$V_{OV} = 0.2\,\text{V}$。求 $g_m, r_o, A_0$ 以及寬度 $W$。

**Original (EN):** 8.35 For an NMOS transistor with $L = 0.54\,\mu\text{m}$ fabricated in the $0.18\,\mu\text{m}$ process specified in Table K.1 in Appendix K, find $g_m, r_o$, and $A_0$ obtained when the device is operated at $I_D = 200\,\mu\text{A}$ with $V_{OV} = 0.2\,\text{V}$. Also, find $W$.

![Table K.1 CMOS 製程典型參數（Appendix K）](../assets/images/appendix-table-k-1.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-36" title="Problem 8.36｜BJT 與 MOSFET 基本增益單元比較表" type="homework" source="Sedra/Smith 8e p.566 (PDF 596), Problem 8.36" topic="基本增益單元">

**中文題幹：** 填入下表。BJT 設 $\beta = 100, V_A = 40\,\text{V}$；MOSFET 設 $\mu_n C_{ox} = 400\,\mu\text{A/V}^2, W/L = 40, V_A = 10\,\text{V}$。比較 $I_C$ 或 $I_D$ 為 $1\,\text{mA}$ 與 $0.5\,\text{mA}$ 時的 $g_m (\text{mA/V})$、$r_o (\text{k}\Omega)$、$A_0 (\text{V/V})$ 與 $R_{\text{in}} (\text{k}\Omega)$。

**Original (EN):** 8.36 Fill in the table below. For the BJT, let $\beta = 100$ and $V_A = 40\,\text{V}$. For the MOSFET, let $\mu_n C_{ox} = 400\,\mu\text{A/V}^2$, $W/L = 40$, and $V_A = 10\,\text{V}$.

| Parameter | BJT ($I_C=1\,\text{mA}$) | BJT ($I_C=0.5\,\text{mA}$) | MOSFET ($I_D=1\,\text{mA}$) | MOSFET ($I_D=0.5\,\text{mA}$) |
| --- | --- | --- | --- | --- |
| $g_m\,(\text{mA/V})$ | | | | |
| $r_o\,(\text{k}\Omega)$ | | | | |
| $A_0\,(\text{V/V})$ | | | | |
| $R_{\text{in}}\,(\text{k}\Omega)$ | | | | |

![Table P8.36](../assets/images/ch8-table-p8-36.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-37" title="Problem 8.37｜指定本質增益求偏壓電流" type="homework" source="Sedra/Smith 8e p.566 (PDF 596), Problem 8.37" topic="基本增益單元">

**中文題幹：** 某 CS 放大器使用 $L = 0.54\,\mu\text{m}$、$W/L = 10$ 的 NMOS，採用 $\mu_n C_{ox} = 400\,\mu\text{A/V}^2$、$V'_A = 5\,\text{V}/\mu\text{m}$ 的 $0.18\,\mu\text{m}$ CMOS 製程。欲使 $A_0 = 20\,\text{V/V}$，電晶體偏壓電流為何？

**Original (EN):** 8.37 A CS amplifier utilizes an NMOS transistor with $L = 0.54\,\mu\text{m}$ and $W/L = 10$. It was fabricated in a $0.18\,\mu\text{m}$ CMOS process for which $\mu_n C_{ox} = 400\,\mu\text{A/V}^2$ and $V'_A = 5\,\text{V}/\mu\text{m}$. What is the bias current of the transistor for which $A_0 = 20\,\text{V/V}$?

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-38" title="Problem 8.38｜不同汲極電流下之轉導與本質增益" type="homework" source="Sedra/Smith 8e p.566 (PDF 596), Problem 8.38" topic="基本增益單元">

**中文題幹：** 某 CS 放大器使用 $L = 0.36\,\mu\text{m}$、$W/L = 10$ 的 NMOS，採用 $\mu_n C_{ox} = 400\,\mu\text{A/V}^2$、$V'_A = 5\,\text{V}/\mu\text{m}$ 的 $0.18\,\mu\text{m}$ CMOS 製程。求 $I_D = 20\,\mu\text{A}$、$200\,\mu\text{A}$ 與 $2\,\text{mA}$ 時的 $g_m$ 與 $A_0$。

**Original (EN):** 8.38 A CS amplifier utilizes an NMOS transistor with $L = 0.36\,\mu\text{m}$ and $W/L = 10$. It was fabricated in a $0.18\,\mu\text{m}$ CMOS process for which $\mu_n C_{ox} = 400\,\mu\text{A/V}^2$ and $V'_A = 5\,\text{V}/\mu\text{m}$. Find the values of $g_m$ and $A_0$ obtained at $I_D = 20\,\mu\text{A}$, $200\,\mu\text{A}$, and $2\,\text{mA}$.

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-39" title="Problem 8.39｜0.18-μm NMOS 設計與操作點權衡" type="homework" source="Sedra/Smith 8e p.566 (PDF 596), Problem 8.39" topic="基本增益單元">

**中文題幹：** 某 NMOS 採用 Appendix K Table K.1 之 $0.18\,\mu\text{m}$ 製程，通道長度為最小值的兩倍，工作於 $V_{OV} = 0.25\,\text{V}$ 與 $I_D = 10\,\mu\text{A}$。 (a) 求 $g_m, r_o, A_0$。 (b) 若 $I_D$ 增至 $100\,\mu\text{A}$，求 $V_{OV}, g_m, r_o, A_0$。 (c) 若重新設計 $W$ 使在 $I_D = 100\,\mu\text{A}$ 時仍為 $V_{OV} = 0.25\,\text{V}$，求 $g_m, r_o, A_0$。 (d) 若將 (c) 的元件操作在 $10\,\mu\text{A}$，求 $V_{OV}, g_m, r_o, A_0$。 (e) 哪種設計與操作條件分別得到最低與最高的 $A_0$？若這兩種情況維持 $W/L$ 不變而將 $L$ 放大 10 倍，增益各為何？

**Original (EN):** D 8.39 An NMOS transistor is fabricated in the $0.18\,\mu\text{m}$ process whose parameters are given in Table K.1 in Appendix K. The device has a channel length twice the minimum and is operated at $V_{OV} = 0.25\,\text{V}$ and $I_D = 10\,\mu\text{A}$. (a) What values of $g_m, r_o$, and $A_0$ are obtained? (b) If $I_D$ is increased to $100\,\mu\text{A}$, what do $V_{OV}, g_m, r_o$, and $A_0$ become? (c) If the device is redesigned with a new value of $W$ so that it operates at $V_{OV} = 0.25\,\text{V}$ for $I_D = 100\,\mu\text{A}$, what do $g_m, r_o$, and $A_0$ become? (d) If the redesigned device in (c) is operated at $10\,\mu\text{A}$, find $V_{OV}, g_m, r_o$, and $A_0$. (e) Which designs and operating conditions produce the lowest and highest values of $A_0$? What are these values? In each of these two cases, if $W/L$ is held at the same value but $L$ is made $10$ times larger, what gains result?

![Table K.1 CMOS 製程典型參數（Appendix K）](../assets/images/appendix-table-k-1.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-40" title="Problem 8.40｜NMOS 寬度與本質增益計算" type="homework" source="Sedra/Smith 8e p.566 (PDF 596), Problem 8.40" topic="基本增益單元">

**中文題幹：** 某 CMOS 製程的 $k'_n = 400\,\mu\text{A/V}^2$、$V'_A = 6\,\text{V}/\mu\text{m}$。NMOS 通道長度為 $0.5\,\mu\text{m}$，過驅動電壓為 $0.15\,\text{V}$。求 $A_0$；若欲在 $I_D = 50\,\mu\text{A}$ 下工作，所需寬度 $W$ 與 $g_m, r_o$ 各為何？

**Original (EN):** D 8.40 Find $A_0$ for an NMOS transistor fabricated in a CMOS process for which $k'_n = 400\,\mu\text{A/V}^2$ and $V'_A = 6\,\text{V}/\mu\text{m}$. The transistor has a $0.5\,\mu\text{m}$ channel length and is operated with an overdrive voltage of $0.15\,\text{V}$. What must $W$ be for the NMOS transistor to operate at $I_D = 50\,\mu\text{A}$? Also, find the values of $g_m$ and $r_o$.

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-41" title="Problem 8.41｜0.13-μm CMOS 放大器設計" type="homework" source="Sedra/Smith 8e p.566 (PDF 596), Problem 8.41" topic="基本增益單元">

**中文題幹：** Fig. 8.15(a) 電路採用 Appendix K Table K.1 之 $0.13\,\mu\text{m}$ CMOS 製程，$V_{DD} = 1.3\,\text{V}$。兩顆電晶體的 $L = 0.4\,\mu\text{m}$，工作於 $I_D = 100\,\mu\text{A}$ 與 $|V_{OV}| = 0.15\,\text{V}$。求所需的 $V_G, (W/L)_1, (W/L)_2$ 與 $A_v$。

**Original (EN):** D 8.41 The circuit in Fig. 8.15(a) is fabricated in the $0.13\,\mu\text{m}$ CMOS process whose parameters are specified in Table K.1 (Appendix K). The supply voltage $V_{DD} = 1.3\,\text{V}$. The two transistors have $L = 0.4\,\mu\text{m}$ and are to be operated at $I_D = 100\,\mu\text{A}$ and $|V_{OV}| = 0.15\,\text{V}$. Find the required values of $V_G$, $(W/L)_1$, $(W/L)_2$, and $A_v$.

![Figure 8.15](../assets/images/ch8-fig-8-15.png)

![Table K.1 CMOS 製程典型參數（Appendix K）](../assets/images/appendix-table-k-1.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-42" title="Problem 8.42｜指定增益的 0.18-μm CMOS 放大器設計" type="homework" source="Sedra/Smith 8e p.566 (PDF 596), Problem 8.42" topic="基本增益單元">

**中文題幹：** Fig. 8.15(a) 電路採用 Appendix K Table K.1 之 $0.18\,\mu\text{m}$ CMOS 製程，$V_{DD} = 1.8\,\text{V}$。設計電路以獲得電壓增益 $A_v = -20\,\text{V/V}$；兩元件使用相同通道長度 $L$，工作於 $I = 100\,\mu\text{A}$ 與 $|V_{OV}| = 0.2\,\text{V}$。求 $V_G, L, (W/L)_1, (W/L)_2$。

**Original (EN):** D 8.42 The circuit in Fig. 8.15(a) is fabricated in the $0.18\,\mu\text{m}$ CMOS process whose parameters are specified in Table K.1 (Appendix K). $V_{DD} = 1.8\,\text{V}$. Design the circuit to obtain a voltage gain $A_v = -20\,\text{V/V}$. Use devices of equal length $L$ operating at $I = 100\,\mu\text{A}$ and $|V_{OV}| = 0.2\,\text{V}$. Determine the required values of $V_G, L, (W/L)_1$, and $(W/L)_2$.

![Figure 8.15](../assets/images/ch8-fig-8-15.png)

![Table K.1 CMOS 製程典型參數（Appendix K）](../assets/images/appendix-table-k-1.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-43" title="Problem 8.43｜兩級串接 CS 放大器" type="homework" source="Sedra/Smith 8e p.566–567 (PDF 596–597), Problem 8.43" topic="基本增益單元">

**中文題幹：** Fig. P8.43 顯示一個由兩級共源極串接而成的 IC MOS 放大器。假設 $V_{An} = |V_{Ap}|$，且偏壓電流源輸出電阻等於 $Q_1, Q_2$ 的輸出電阻，以 $Q_1, Q_2$ 的 $g_m$ 與 $r_o$ 推導整體電壓增益表示式。若 $Q_1, Q_2$ 工作於相等的 $|V_{OV}|$，且 $|V_A| = 4\,\text{V}$、目標增益為 $300\,\text{V/V}$，求所需的 $|V_{OV}|$。

**Original (EN):** 8.43 Figure P8.43 shows an IC MOS amplifier formed by cascading two common-source stages. Assuming that $V_{An} = |V_{Ap}|$ and that the biasing current sources have output resistances equal to those of $Q_1$ and $Q_2$, find an expression for the overall voltage gain in terms of $g_m$ and $r_o$ of $Q_1$ and $Q_2$. If $Q_1$ and $Q_2$ are to be operated at equal overdrive voltages, $|V_{OV}|$, find the required value of $|V_{OV}|$ if $|V_A| = 4\,\text{V}$ and the gain required is $300\,\text{V/V}$.

![Figure P8.43 兩級串接 CS 放大器](../assets/images/ch8-fig-p8-43.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-44" title="Problem 8.44｜回授偏壓 CS 放大器分析" type="homework" source="Sedra/Smith 8e p.567 (PDF 597), Problem 8.44" topic="基本增益單元">

**中文題幹：** Fig. P8.44 中的 NMOS 參數為 $V_t = 0.5\,\text{V}$、$k'_n W/L = 2\,\text{mA/V}^2$、$V_A = 20\,\text{V}$。 (a) 忽略回授網路直流電流與通道長度調變求 $V_{GS}$，再求回授網路直流電流與 $V_{DS}$，並驗證忽略該電流的合理性。 (b) 求小訊號電壓增益 $v_o / v_i$、電晶體維持飽和時最大輸出正弦波峰值及對應輸入訊號。 (c) 求小訊號輸入電阻 $R_{\text{in}}$。

**Original (EN):** *8.44 The NMOS transistor in the circuit of Fig. P8.44 has $V_t = 0.5\,\text{V}$, $k'_n W/L = 2\,\text{mA/V}^2$, and $V_A = 20\,\text{V}$. (a) Neglecting the dc current in the feedback network and the effect of channel-length modulation, find $V_{GS}$. Then find the dc current in the feedback network and $V_{DS}$. Verify that you were justified in neglecting the current in the feedback network when you found $V_{GS}$. (b) Find the small-signal voltage gain, $v_o/v_i$. What is the peak of the largest output sine-wave signal that is possible while the NMOS transistor remains in saturation? What is the corresponding input signal? (c) Find the small-signal input resistance $R_{\text{in}}$.

![Figure P8.44 回授偏壓 CS 放大器](../assets/images/ch8-fig-p8-44.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-45" title="Problem 8.45｜CMOS 主動負載放大器與電阻負載比較" type="homework" source="Sedra/Smith 8e p.567 (PDF 597), Problem 8.45" topic="基本增益單元">

**中文題幹：** Fig. 8.16(a) 的 CMOS 放大器採用 Appendix K Table K.1 之 $0.13\,\mu\text{m}$ 製程，所有電晶體 $L = 0.4\,\mu\text{m}$、$V_{OV} = 0.15\,\text{V}$、$I_{\text{REF}} = 100\,\mu\text{A}$、$V_{DD} = 1.3\,\text{V}$。 (a) 求 $v_I$ 直流分量與各電晶體 $W/L$ 比值。 (b) 求小訊號電壓增益。 (c) 求近似線性操作下允許的輸出訊號擺幅範圍。 (d) 若將電流源負載改為 Fig. 8.16(b) 中接至 $V'_{DD}$ 的電阻 $R_D$，求使 $I_D$、電壓增益與輸出擺幅維持不變的 $R_D$ 與 $V'_{DD}$。

**Original (EN):** SIM 8.45 The CMOS amplifier in Fig. 8.16(a) is fabricated in the $0.13\,\mu\text{m}$ CMOS process whose parameters are specified in Table K.1 (Appendix K). All transistors have $L = 0.4\,\mu\text{m}$ and are operated at $V_{OV} = 0.15\,\text{V}$, $I_{\text{REF}} = 100\,\mu\text{A}$ and $V_{DD} = 1.3\,\text{V}$. (a) Find the dc component of $v_I$ and the $W/L$ ratios of the transistors. (b) Determine the small-signal voltage gain. (c) What is the allowable range of signal swing at the output for almost-linear operation? (d) If the current-source load is replaced with a resistance $R_D$ connected to a power supply $V'_{DD}$ as shown in Fig. 8.16(b), find the values of $R_D$ and $V'_{DD}$ so that $I_D$, the voltage gain, and the output signal swing remain unchanged.

![Figure 8.16](../assets/images/ch8-fig-8-16.png)

![Table K.1 CMOS 製程典型參數（Appendix K）](../assets/images/appendix-table-k-1.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-46" title="Problem 8.46｜指定增益與輸出電阻之 CMOS 放大器設計" type="homework" source="Sedra/Smith 8e p.567 (PDF 597), Problem 8.46" topic="基本增益單元">

**中文題幹：** 考慮 Fig. 8.16(a) 的 CMOS 放大器，製程參數為 $k'_n = 4k'_p = 400\,\mu\text{A/V}^2$、$|V_t| = 0.5\,\text{V}$、$|V_A| = 5\,\text{V}$。求 $I_{\text{REF}}$ 與 $(W/L)_1$ 使電壓增益為 $-20\,\text{V/V}$、輸出電阻為 $50\,\text{k}\Omega$。若 $Q_2$ 與 $Q_3$ 匹配且與 $Q_1$ 工作於相同過驅動電壓，其 $W/L$ 比值為何？

**Original (EN):** D 8.46 Consider the CMOS amplifier of Fig. 8.16(a) when fabricated with a process for which $k'_n = 4k'_p = 400\,\mu\text{A/V}^2$, $|V_t| = 0.5\,\text{V}$, and $|V_A| = 5\,\text{V}$. Find $I_{\text{REF}}$ and $(W/L)_1$ to obtain a voltage gain of $-20\,\text{V/V}$ and an output resistance of $50\,\text{k}\Omega$. Recall that $Q_2$ and $Q_3$ are matched. If $Q_2$ and $Q_3$ are to be operated at the same overdrive voltage as $Q_1$, what must their $W/L$ ratios be?

![Figure 8.16](../assets/images/ch8-fig-8-16.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-47" title="Problem 8.47｜0.13-μm CMOS 放大器擺幅與增益設計" type="homework" source="Sedra/Smith 8e p.567 (PDF 597), Problem 8.47" topic="基本增益單元">

**中文題幹：** 利用 Appendix K Table K.1 之 $0.13\,\mu\text{m}$ 製程設計 Fig. 8.16(a) CMOS 放大器（$V_{DD} = 1.3\,\text{V}$）。輸出電壓須能擺幅至距電源軌約 $0.2\,\text{V}$（即 $0.2\,\text{V}$ 至 $1.1\,\text{V}$），電壓增益約 $10\,\text{V/V}$，直流偏壓電流 $50\,\mu\text{A}$，所有元件通道長度相同且為 $0.13\,\mu\text{m}$ 的整數倍。求所需 $L$、$W/L$ 比值及實際增益；若增益須提高為 2 倍，新的 $L$ 與總閘極面積增幅為何？

**Original (EN):** D 8.47 Design the CMOS amplifier of Fig. 8.16(a) utilizing the $0.13\,\mu\text{m}$ process whose parameters are specified in Table K.1 (Appendix K). The output voltage must be able to swing to within approximately $0.2\,\text{V}$ of the power-supply rails (i.e., from $0.2\,\text{V}$ to $1.1\,\text{V}$), and the voltage gain must be about $10\,\text{V/V}$. Design for a dc bias current of $50\,\mu\text{A}$, and use devices with the same channel length. If the channel length is an integer multiple of the minimum $0.13\,\mu\text{m}$, what channel length is needed and what $W/L$ ratios are required? What gain is achieved? If it is required to raise the gain by a factor of $2$, what channel length would be required, and by what factor does the total gate area of the circuit increase? $V_{DD} = 1.3\,\text{V}$.

![Figure 8.16](../assets/images/ch8-fig-8-16.png)

![Table K.1 CMOS 製程典型參數（Appendix K）](../assets/images/appendix-table-k-1.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-48" title="Problem 8.48｜CMOS 反相放大器分析" type="homework" source="Sedra/Smith 8e p.567–568 (PDF 597–598), Problem 8.48" topic="基本增益單元">

**中文題幹：** Fig. P8.48 中的 MOSFET 匹配，$k'_n(W/L)_1 = k'_p(W/L)_2 = 1\,\text{mA/V}^2$、$|V_t| = 0.5\,\text{V}$、$R = 1\,\text{M}\Omega$。 (a) 當 G 與 D 開路時求 $I_{D1}, I_{D2}$。 (b) 設 $r_o = \infty$，求 G 至 D 的電壓增益。 (c) 考慮有限 $r_o$（$|V_A| = 20\,\text{V}$），求 G 至 D 的電壓增益與 G 端輸入電阻。 (d) 若 G 端經大耦合電容由內阻 $20\,\text{k}\Omega$ 的訊號源 $v_{\text{sig}}$ 驅動，求 $v_d / v_{\text{sig}}$。 (e) $Q_1, Q_2$ 維持飽和區時輸出訊號範圍為何？

**Original (EN):** *8.48 The MOSFETs in the circuit of Fig. P8.48 are matched, having $k'_n(W/L)_1 = k'_p(W/L)_2 = 1\,\text{mA/V}^2$ and $|V_t| = 0.5\,\text{V}$. The resistance $R = 1\,\text{M}\Omega$. (a) For G and D open, what are the drain currents $I_{D1}$ and $I_{D2}$? (b) For $r_o = \infty$, what is the voltage gain of the amplifier from G to D? (Hint: Replace the transistors with their small-signal models.) (c) For finite $r_o$ ($|V_A| = 20\,\text{V}$), what is the voltage gain from G to D and the input resistance at G? (d) If G is driven (through a large coupling capacitor) from a source $v_{\text{sig}}$ having a resistance of $20\,\text{k}\Omega$, find the voltage gain $v_d/v_{\text{sig}}$. (e) For what range of output signals do $Q_1$ and $Q_2$ remain in the saturation region?

![Figure P8.48 CMOS 放大器電路](../assets/images/ch8-fig-p8-48.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-49" title="Problem 8.49｜主動負載 CE 放大器分析" type="homework" source="Sedra/Smith 8e p.568 (PDF 598), Problem 8.49" topic="基本增益單元">

**中文題幹：** Fig. P8.49 中 $Q_1$ 操作為 CE 放大器，由電流鏡 $Q_2\text{–}Q_3$ 的輸出電晶體 $Q_2$ 提供主動負載（$Q_1$ 偏壓電路未繪出）。 (a) 忽略 $Q_2, Q_3$ 基極電流，假設 $V_{BE} \simeq 0.7\,\text{V}$ 且 $Q_2$ 面積為 $Q_3$ 的 5 倍，求 $I$。 (b) 若 $Q_1, Q_2$ 的 $|V_A| = 20\,\text{V}$，求 $r_{o1}, r_{o2}$ 與 $Q_1$ 集極總電阻。 (c) 假設 $\beta_1 = 50$，求 $r_{\pi 1}, g_{m1}$。 (d) 求 $R_{\text{in}}, A_v, R_o$。

**Original (EN):** 8.49 Transistor $Q_1$ in Fig. P8.49 is operating as a CE amplifier with an active load provided by transistor $Q_2$, which is the output transistor in a current mirror formed by $Q_2$ and $Q_3$. (Note that the biasing arrangement for $Q_1$ is not shown.) (a) Neglecting the finite base currents of $Q_2$ and $Q_3$, and assuming that their $V_{BE} \simeq 0.7\,\text{V}$ and that $Q_2$ has five times the area of $Q_3$, find the value of $I$. (b) If $Q_1$ and $Q_2$ are specified to have $|V_A| = 20\,\text{V}$, find $r_{o1}$ and $r_{o2}$ and hence the total resistance at the collector of $Q_1$. (c) Find $r_{\pi 1}$ and $g_{m1}$ assuming that $\beta_1 = 50$. (d) Find $R_{\text{in}}, A_v$, and $R_o$.

![Figure P8.49 主動負載 CE 放大器](../assets/images/ch8-fig-p8-49.png)

</PracticeCard>
