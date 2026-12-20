# 第十三章 Problems 13.1–13.35

<PracticeProgress total="70" prefix="elec-ch13-problem-13-" />

> 本頁依 Sedra & Smith《Microelectronic Circuits》第 8 版第十三章（Operational-Amplifier Circuits）原文整理，提供繁體中文與英文雙語題幹，並內嵌教材裁切之電路圖（`Figure P13.x`）。

<PracticeCard id="elec-ch13-problem-13-1" title="Problem 13.1｜兩級 CMOS 運算放大器的輸入共模與輸出範圍" type="exercise" source="Sedra/Smith 8e p.995 (PDF 1025), Problem 13.1" topic="兩級 CMOS 運算放大器">

**中文題幹：** Fig. 13.1 的某兩級 CMOS 運算放大器設計採用 $\pm 1.5\text{-V}$ 電源。所有電晶體均操作在大小為 $0.2\,\text{V}$ 的過驅動電壓下，製程提供 $V_{tn} = |V_{tp}| = 0.4\,\text{V}$ 的元件。求輸入共模範圍與 $v_O$ 的允許輸出範圍。

**Original (EN):** 13.1 A particular design of the two-stage CMOS operational amplifier of Fig. 13.1 utilizes $\pm 1.5\text{-V}$ power supplies. All transistors are operated at overdrive voltages of $0.2\text{-V}$ magnitude. The process technology provides devices with $V_{tn} = |V_{tp}| = 0.4\,\text{V}$. Find the input common-mode range and the range allowed for $v_O$.

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-2" title="Problem 13.2｜兩級 CMOS 運算放大器增益與輸出電阻" type="exercise" source="Sedra/Smith 8e p.995 (PDF 1025), Problem 13.2" topic="兩級 CMOS 運算放大器">

**中文題幹：** Fig. 13.1 的 CMOS 運算放大器採用 Appendix K 的 $0.18\text{-}\mu\text{m}$ 製程，其中 $V_{An}' = 5\,\text{V}/\mu\text{m}$ 且 $|V_{Ap}'| = 6\,\text{V}/\mu\text{m}$。若所有元件通道長度皆為 $0.3\,\mu\text{m}$，$Q_1$ 與 $Q_2$ 操作在大小為 $0.15\,\text{V}$ 的過驅動電壓下，且 $Q_6$ 操作在 $V_{OV} = 0.2\,\text{V}$，求 $A_1$、$A_2$ 與 $A_v$。此外，當第二級偏壓在 $0.3\,\text{mA}$ 時，決定運算放大器的輸出電阻；若使用此運算放大器構成單位增益電壓放大器，預期的輸出電阻為何？

**Original (EN):** 13.2 The CMOS op amp of Fig. 13.1 is fabricated in the $0.18\text{-}\mu\text{m}$ process of Appendix K for which $V_{An}' = 5\,\text{V}/\mu\text{m}$ and $|V_{Ap}'| = 6\,\text{V}/\mu\text{m}$. Find $A_1$, $A_2$, and $A_v$ if all devices are $0.3\,\mu\text{m}$ long, $Q_1$ and $Q_2$ are operated at overdrive voltages of $0.15\text{-V}$ magnitude, and $Q_6$ is operated at $V_{OV} = 0.2\,\text{V}$. Also, determine the op-amp output resistance obtained when the second stage is biased at $0.3\,\text{mA}$. What do you expect the output resistance of a unity-gain voltage amplifier to be, using this op amp?

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-3" title="Problem 13.3｜達指定開迴路直流增益的過驅動電壓設計" type="exercise" source="Sedra/Smith 8e p.995 (PDF 1025), Problem 13.3" topic="兩級 CMOS 運算放大器">

**中文題幹：** Fig. 13.1 的 CMOS 運算放大器採用所有元件 $|V_A'| = 6\,\text{V}/\mu\text{m}$ 的製程。若所有電晶體皆具有 $L = 0.5\,\mu\text{m}$ 且操作在相等的過驅動電壓下，求為獲得 $500\,\text{V/V}$ 直流開迴路增益所需的過驅動電壓大小。

**Original (EN):** D 13.3 The CMOS op amp of Fig. 13.1 is fabricated in a process for which $|V_A'|$ for all devices is $6\,\text{V}/\mu\text{m}$. If all transistors have $L = 0.5\,\mu\text{m}$ and are operated at equal overdrive voltages, find the magnitude of the overdrive voltage required to obtain a dc open-loop gain of $500\,\text{V/V}$.

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-4" title="Problem 13.4｜消除系統偏移電壓的兩級 CMOS 完整分析" type="exercise" source="Sedra/Smith 8e p.995 (PDF 1025), Problem 13.4" topic="兩級 CMOS 運算放大器">

**中文題幹：** 考慮 Fig. 13.1 的電路，元件尺寸（$W/L$，單位 $\mu\text{m}/\mu\text{m}$）為：$Q_1 = 36$, $Q_2 = 36$, $Q_3 = 6$, $Q_4 = 6$, $Q_5 = 30$, $Q_6 = w$, $Q_7 = 45$, $Q_8 = 6$。設 $I_{\text{REF}} = 40\,\mu\text{A}$、所有元件 $|V_t| = 0.45\,\text{V}$、$\mu_n C_{ox} = 390\,\mu\text{A/V}^2$、$\mu_p C_{ox} = 70\,\mu\text{A/V}^2$、所有元件 $|V_A| = 5\,\text{V}$、$V_{DD} = V_{SS} = 1\,\text{V}$。決定能確保運算放大器無系統偏移電壓的 $Q_6$ 尺寸 $W/L = w$。接著以表格列出所有元件的 $I_D$、$|V_{OV}|$、$|V_{GS}|$ 與 $r_o$。並求 $A_1$、$A_2$、功率消耗、直流開迴路電壓增益、輸入共模範圍與輸出電壓範圍。忽略 $V_A$ 對偏壓電流的影響。

**Original (EN):** 13.4 Consider the circuit in Fig. 13.1 with the device geometries $W/L$ ($\mu\text{m}/\mu\text{m}$): $Q_1 = 36$, $Q_2 = 36$, $Q_3 = 6$, $Q_4 = 6$, $Q_5 = 30$, $Q_6 = w$, $Q_7 = 45$, $Q_8 = 6$. Let $I_{\text{REF}} = 40\,\mu\text{A}$, $|V_t|$ for all devices $= 0.45\,\text{V}$, $\mu_n C_{ox} = 390\,\mu\text{A/V}^2$, $\mu_p C_{ox} = 70\,\mu\text{A/V}^2$, $|V_A|$ for all devices $= 5\,\text{V}$, $V_{DD} = V_{SS} = 1\,\text{V}$. Determine the size of $Q_6$, $W/L$, that will ensure that the op amp will not have a systematic offset voltage. Then, for all devices, evaluate $I_D$, $|V_{OV}|$, $|V_{GS}|$, and $r_o$. Provide your results in a table. Also find $A_1$, $A_2$, the power consumption, the dc open-loop voltage gain, the input common-mode range, and the output voltage range. Neglect the effect of $V_A$ on the bias currents.

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-5" title="Problem 13.5｜滿足 CMRR 規格的最小通道長度設計" type="exercise" source="Sedra/Smith 8e p.995 (PDF 1025), Problem 13.5" topic="兩級 CMOS 運算放大器">

**中文題幹：** 設計 Fig. 13.1 的兩級 CMOS 運算放大器以提供約 $72\,\text{dB}$ 的 CMRR。若所有電晶體均操作在 $0.15\,\text{V}$ 的相等過驅動電壓且具有相等的通道長度，求所需的最小通道長度。此製程的 $|V_A'| = 15\,\text{V}/\mu\text{m}$。實際達到的直流增益為何？

**Original (EN):** D 13.5 Design the two-stage CMOS op amp in Fig. 13.1 to provide a CMRR of about $72\,\text{dB}$. If all the transistors are operated at equal overdrive voltages of $0.15\,\text{V}$ and have equal channel lengths, find the minimum required channel length. For this technology, $|V_A'| = 15\,\text{V}/\mu\text{m}$. What is the dc gain realized?

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-6" title="Problem 13.6｜米勒補償電容與極點、零點頻率" type="exercise" source="Sedra/Smith 8e p.995 (PDF 1025), Problem 13.6" topic="兩級 CMOS 運算放大器">

**中文題幹：** 某兩級 CMOS 運算放大器具有 $G_{m1} = 0.8\,\text{mA/V}$、$G_{m2} = 2.4\,\text{mA/V}$、$C_1 = 0.1\,\text{pF}$ 與 $C_2 = 0.8\,\text{pF}$。求可提供 $160\,\text{MHz}$ 單位增益頻率的 $C_C$ 值，並決定 $f_{P2}$ 與 $f_Z$ 的數值。

**Original (EN):** 13.6 A two-stage CMOS op amp has $G_{m1} = 0.8\,\text{mA/V}$, $G_{m2} = 2.4\,\text{mA/V}$, $C_1 = 0.1\,\text{pF}$, and $C_2 = 0.8\,\text{pF}$. Find the value of $C_C$ that will provide a unity-gain frequency of $160\,\text{MHz}$. Also, determine the values of $f_{P2}$ and $f_Z$.

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-7" title="Problem 13.7｜米勒補償前後的波德圖與極點分離" type="exercise" source="Sedra/Smith 8e p.995 (PDF 1025), Problem 13.7" topic="兩級 CMOS 運算放大器">

**中文題幹：** 對 Fig. 13.1 的 CMOS 放大器（其等效電路如 Fig. 13.2 所示），設 $G_{m1} = 1\,\text{mA/V}$、$R_1 = 40\,\text{k}\Omega$、$C_1 = 0.1\,\text{pF}$、$G_{m2} = 1.5\,\text{mA/V}$、$R_2 = 20\,\text{k}\Omega$ 與 $C_2 = 1\,\text{pF}$。 (a) 求直流增益。 (b) 未接 $C_C$ 時，求兩個極點的角頻率（rad/s）並繪出增益大小的波德圖。 (c) 接上 $C_C$ 後，求 $\omega_{P2}$；接著求使單位增益頻率 $\omega_t$ 至少低於 $\omega_{P2}$ 兩個八度音程的 $C_C$ 值。針對此 $C_C$ 值，求 $\omega_{P1}$ 與 $\omega_Z$，並繪出增益大小的波德圖。

**Original (EN):** 13.7 For the CMOS amplifier in Fig. 13.1, whose equivalent circuit is shown in Fig. 13.2, let $G_{m1} = 1\,\text{mA/V}$, $R_1 = 40\,\text{k}\Omega$, $C_1 = 0.1\,\text{pF}$, $G_{m2} = 1.5\,\text{mA/V}$, $R_2 = 20\,\text{k}\Omega$, and $C_2 = 1\,\text{pF}$. (a) Find the dc gain. (b) Without $C_C$ connected, find the frequencies of the two poles in radians per second and sketch a Bode plot for the gain magnitude. (c) With $C_C$ connected, find $\omega_{P2}$. Then find the value of $C_C$ that will result in a unity-gain frequency $\omega_t$ at least two octaves below $\omega_{P2}$. For this value of $C_C$, find $\omega_{P1}$ and $\omega_Z$ and sketch a Bode plot for the gain magnitude.

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-8" title="Problem 13.8｜50 MHz 單位增益頻率的補償電容與偏壓電流估算" type="exercise" source="Sedra/Smith 8e p.995 (PDF 1025), Problem 13.8" topic="兩級 CMOS 運算放大器">

**中文題幹：** 採用 Fig. 13.1 拓撲的某 CMOS 運算放大器具有 $g_{m1} = g_{m2} = 1\,\text{mA/V}$、$g_{m6} = 3\,\text{mA/V}$，節點 $D_1$ 至地的總電容為 $0.2\,\text{pF}$，輸出節點至地的總電容為 $3\,\text{pF}$。求使 $f_t = 50\,\text{MHz}$ 的 $C_C$ 值，並驗證 $f_t$ 低於 $f_Z$ 與 $f_{P2}$。假設所有電晶體皆滿足 $|V_{OV}| = 0.2\,\text{V}$，估計 $Q_1$ 與 $Q_6$ 的偏壓汲極電流。

**Original (EN):** 13.8 A CMOS op amp with the topology in Fig. 13.1 has $g_{m1} = g_{m2} = 1\,\text{mA/V}$, $g_{m6} = 3\,\text{mA/V}$, the total capacitance between node $D_1$ and ground is $0.2\,\text{pF}$, and the total capacitance between the output node and ground is $3\,\text{pF}$. Find the value of $C_C$ that results in $f_t = 50\,\text{MHz}$, and verify that $f_t$ is lower than $f_Z$ and $f_{P2}$. Estimate the bias drain currents in $Q_1$ and $Q_6$ assuming $|V_{OV}| = 0.2\,\text{V}$ for all transistors.

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-9" title="Problem 13.9｜串聯調零電阻提升相位邊限" type="exercise" source="Sedra/Smith 8e p.995–996 (PDF 1025–1026), Problem 13.9" topic="兩級 CMOS 運算放大器">

**中文題幹：** Fig. 13.1 的某兩級 CMOS 運算放大器具有 $G_{m1} = 1.5\,\text{mA/V}$ 與 $G_{m2} = 2\,\text{mA/V}$，輸出節點總電容為 $1\,\text{pF}$，直流增益為 $70\,\text{dB}$。使用未串聯電阻 $R$ 的米勒補償電容 $C_C$ 時，放大器呈現均勻的 $-20\,\text{dB/decade}$ 增益滾降且單位增益頻率 $f_t$ 為 $100\,\text{MHz}$。 (a) $C_C$ 必須為多少？ (b) 估計極點頻率 $f_{P1}$、$f_{P2}$ 與右半平面零點頻率 $f_Z$。 (c) 所得相位邊限為何？ (d) 為提高相位邊限而在 $C_C$ 串聯一電阻 $R$，求使 $f_Z = \infty$ 的 $R$ 值及所得相位邊限。 (e) 若進一步增大 $R$ 使零點移入左半平面以提供相位超前，求達到 $85^\circ$ 相位邊限所需的 $R$ 值。

**Original (EN):** 13.9 A particular design of the two-stage CMOS op amp of Fig. 13.1 has $G_{m1} = 1.5\,\text{mA/V}$ and $G_{m2} = 2\,\text{mA/V}$. The total capacitance at the output node is $1\,\text{pF}$ and the dc gain is $70\,\text{dB}$. While utilizing a Miller compensation capacitor $C_C$ without a series resistance $R$, the amplifier is made to have a uniform $-20\text{-dB/decade}$ gain rolloff with a unity-gain frequency $f_t$ of $100\,\text{MHz}$. (a) What must the value of $C_C$ be? (b) What do you estimate the frequencies of the poles, $f_{P1}$ and $f_{P2}$, and of the right-half-plane zero, $f_Z$, to be? (c) What is the phase margin obtained? (d) To increase the phase margin, a resistance $R$ is connected in series with $C_C$. What is the value of $R$ that results in $f_Z = \infty$, and what is the resulting phase margin? (e) If $R$ is increased further, until it moves the zero into the left half-plane and thus introduces phase lead, what value of $R$ is needed to obtain a phase margin of $85^\circ$?

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-10" title="Problem 13.10｜增加負載電容時的外加補償電容調整" type="exercise" source="Sedra/Smith 8e p.996 (PDF 1026), Problem 13.10" topic="兩級 CMOS 運算放大器">

**中文題幹：** 以 Fig. 13.2 模型化的某兩級 CMOS 運算放大器，在 $C_C = 0.8\,\text{pF}$ 與 $C_2 = 0.5\,\text{pF}$ 下內部補償至 $f_t = 150\,\text{MHz}$ 時具有 $70^\circ$ 相位邊限。若在輸出端與 $C_2$ 並聯額外的 $2\,\text{pF}$ 負載電容，必須在 $C_C$ 兩端並聯多大的外加補償電容才能維持相同的相位邊限？所得的新單位增益頻率為何？

**Original (EN):** 13.10 A two-stage CMOS op amp modeled by Fig. 13.2 is internally compensated for $70^\circ$ phase margin at a unity-gain frequency $f_t = 150\,\text{MHz}$ with $C_C = 0.8\,\text{pF}$ and $C_2 = 0.5\,\text{pF}$. If an additional load capacitance of $2\,\text{pF}$ is added to the output in parallel with $C_2$, what value of additional external compensation capacitance must be added in parallel with $C_C$ to maintain the same phase margin? What is the resulting unity-gain frequency?

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-11" title="Problem 13.11｜兩級 CMOS 放大器頻率補償與調零電阻設計" type="exercise" source="Sedra/Smith 8e p.996 (PDF 1026), Problem 13.11" topic="兩級 CMOS 運算放大器">

**中文題幹：** Figs. 13.1 與 13.2 的某 CMOS 放大器實現具有 $G_{m1} = 0.3\,\text{mA/V}$、$G_{m2} = 0.6\,\text{mA/V}$、$r_{o2} = r_{o4} = 222\,\text{k}\Omega$、$r_{o6} = r_{o7} = 111\,\text{k}\Omega$ 與 $C_2 = 1\,\text{pF}$。 (a) 求直流增益。 (b) 求第二極點頻率 $f_{P2}$。 (c) 求與 $C_C$ 串聯時可使傳輸零點位於 $s = \infty$ 的電阻 $R$ 值。 (d) 在 (c) 中已接上 $R$ 的條件下，求在單位增益組態中能提供 $80^\circ$ 相位邊限且使 $f_t$ 最高的 $C_C$ 值；達到的 $f_t$ 與對應主極點頻率 $f_{P1}$ 各為何？ (e) 應將 $C_C$ 改為多少才能使 $f_t$ 加倍？在新的 $f_t$ 下，第二極點引入的相移為何？若要將此額外相移降至 $10^\circ$ 以維持 $80^\circ$ 相位邊限，應將 $R$ 改為多少？

**Original (EN):** D 13.11 A particular implementation of the CMOS amplifier of Figs. 13.1 and 13.2 provides $G_{m1} = 0.3\,\text{mA/V}$, $G_{m2} = 0.6\,\text{mA/V}$, $r_{o2} = r_{o4} = 222\,\text{k}\Omega$, $r_{o6} = r_{o7} = 111\,\text{k}\Omega$, and $C_2 = 1\,\text{pF}$. (a) Find the dc gain. (b) Find the frequency of the second pole, $f_{P2}$. (c) Find the value of the resistance $R$ that, when placed in series with $C_C$, causes the transmission zero to be located at $s = \infty$. (d) With $R$ in place, as in (c), find the value of $C_C$ that results in the highest possible value of $f_t$ while providing a phase margin of $80^\circ$ in a unity-gain configuration. What value of $f_t$ is realized? What is the corresponding frequency of the dominant pole $f_{P1}$? (e) To what value should $C_C$ be changed to double the value of $f_t$? At the new value of $f_t$, what is the phase shift introduced by the second pole? To reduce this excess phase shift to $10^\circ$ and thus obtain an $80^\circ$ phase margin, as before, what value should $R$ be changed to?

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-12" title="Problem 13.12｜由單位增益頻率與過驅動電壓估計迴轉率" type="exercise" source="Sedra/Smith 8e p.996 (PDF 1026), Problem 13.12" topic="兩級 CMOS 運算放大器">

**中文題幹：** 某兩級 CMOS 運算放大器的第一級電晶體 $Q_1$ 與 $Q_2$ 各操作在 $0.2\,\text{V}$ 的過驅動電壓下，且具有均勻 $-20\,\text{dB/decade}$ 頻率響應與 $50\,\text{MHz}$ 單位增益頻率。預期此放大器的迴轉率（slew rate）為何？若 $Q_1$ 與 $Q_2$ 各偏壓於 $50\,\mu\text{A}$，$C_C$ 必須為多少？

**Original (EN):** 13.12 A two-stage CMOS op amp has each of its first-stage transistors $Q_1$ and $Q_2$ operating at an overdrive voltage of $0.2\,\text{V}$. The op amp has a uniform $-20\text{-dB/decade}$ frequency response with a unity-gain frequency of $50\,\text{MHz}$. What do you expect the slew rate of this amplifier to be? If each of $Q_1$ and $Q_2$ is biased at $50\,\mu\text{A}$, what must the value of $C_C$ be?

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-13" title="Problem 13.13｜單一第二極點與 80° 相位邊限" type="exercise" source="Sedra/Smith 8e p.996 (PDF 1026), Problem 13.13" topic="兩級 CMOS 運算放大器">

**中文題幹：** 某 $f_t = 1\,\text{MHz}$ 的運算放大器具有 $80^\circ$ 相位邊限。若額外相移來自單一第二極點，求此極點的頻率。

**Original (EN):** 13.13 An op amp with $f_t = 1\,\text{MHz}$ has a phase margin of $80^\circ$. If the excess phase shift is due to a second single pole, what is the frequency of this pole?

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-14" title="Problem 13.14｜重合第二、第三極點與 80° 相位邊限" type="exercise" source="Sedra/Smith 8e p.996 (PDF 1026), Problem 13.14" topic="兩級 CMOS 運算放大器">

**中文題幹：** 某 $f_t = 1\,\text{MHz}$ 的運算放大器具有 $80^\circ$ 相位邊限。若此運算放大器具有幾乎重合的第二與第三極點，求其頻率。

**Original (EN):** 13.14 An op amp with $f_t = 1\,\text{MHz}$ has a phase margin of $80^\circ$. If the op amp has nearly coincident second and third poles, what is their frequency?

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-15" title="Problem 13.15｜指定閉迴路增益下的主極點設計" type="exercise" source="Sedra/Smith 8e p.996 (PDF 1026), Problem 13.15" topic="兩級 CMOS 運算放大器">

**中文題幹：** 某直流增益 $100\,\text{dB}$、第二極點位於 $5\,\text{MHz}$ 的運算放大器，若要在閉迴路增益 $100$ 下達到 $85^\circ$ 相位邊限，所需主極點頻率為何？在閉迴路增益 $50$ 下所得的相位邊限為何？

**Original (EN):** D *13.15 For an op amp with $100\,\text{dB}$ dc gain whose second pole is at $5\,\text{MHz}$, what dominant-pole frequency is required for $85^\circ$ phase margin with a closed-loop gain of $100$? What is the resulting phase margin at a closed-loop gain of $50$?

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-16" title="Problem 13.16｜米勒放大器輸入端所需電阻位準" type="exercise" source="Sedra/Smith 8e p.996 (PDF 1026), Problem 13.16" topic="兩級 CMOS 運算放大器">

**中文題幹：** 某內部補償運算放大器具有 $f_t = 5\,\text{MHz}$ 與直流增益 $10^5$（註：原文印為 $10$，通常指 $10^5$），並在增益為 $-1000$ 的反相放大級周圍採用米勒補償。若晶片空間最多僅容納 $50\text{-pF}$ 電容，米勒放大器輸入端必須達到何種電阻位準方能完成補償？

**Original (EN):** 13.16 An internally compensated op amp having an $f_t$ of $5\,\text{MHz}$ and dc gain of $10^5$ utilizes Miller compensation around an inverting amplifier stage with a gain of $-1000$. If space exists for at most a $50\text{-pF}$ capacitor, what resistance level must be reached at the input of the Miller amplifier for compensation to be possible?

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-17" title="Problem 13.17｜積分器運算放大器模型波德圖比較" type="exercise" source="Sedra/Smith 8e p.996 (PDF 1026), Problem 13.17" topic="兩級 CMOS 運算放大器">

**中文題幹：** 考慮 Fig. 13.3 的積分器運算放大器模型。設 $G_{m1} = 2\,\text{mA/V}$、$C_C = 100\,\text{pF}$，繪出並標註開迴路增益大小的波德圖，並與具有相同單位增益頻率及 $92\,\text{dB}$ 直流增益的低通 STC 電路波德圖比較。

**Original (EN):** 13.17 Consider the integrator op-amp model shown in Fig. 13.3. For $G_{m1} = 2\,\text{mA/V}$, $C_C = 100\,\text{pF}$, sketch and label a Bode plot for the magnitude of the open-loop gain. Compare this to the Bode plot of a lowpass STC circuit having the same unity-gain frequency and a dc gain of $92\,\text{dB}$.

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-18" title="Problem 13.18｜全功率頻寬與單位增益頻寬估算" type="exercise" source="Sedra/Smith 8e p.996 (PDF 1026), Problem 13.18" topic="兩級 CMOS 運算放大器">

**中文題幹：** 某放大器的迴轉率為 $10\,\text{V}/\mu\text{s}$，則在 $\pm 5\,\text{V}$ 輸出下的全功率頻寬（參見 Example 2.9）為何？若其為 $|V_{OV1}| = 0.2\,\text{V}$ 的兩級 CMOS 運算放大器，預期的單位增益頻寬 $\omega_t$ 為何？

**Original (EN):** 13.18 For an amplifier with a slew rate of $10\,\text{V}/\mu\text{s}$, what is the full-power bandwidth (see Example 2.9) for outputs of $\pm 5\,\text{V}$? What unity-gain bandwidth, $\omega_t$, would you expect if the topology is a two-stage CMOS op amp with $|V_{OV1}| = 0.2\,\text{V}$?

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-19" title="Problem 13.19｜兩級 CMOS 運算放大器完整補償設計" type="exercise" source="Sedra/Smith 8e p.996 (PDF 1026), Problem 13.19" topic="兩級 CMOS 運算放大器">

**中文題幹：** 某類似 Fig. 13.1 的兩級 CMOS 運算放大器輸出節點至地電容為 $0.7\,\text{pF}$。若希望在單位增益組態下達到 $f_t = 100\,\text{MHz}$ 與 $72^\circ$ 相位邊限，$g_{m6}$ 必須設為多少？若 $|V_{OV6}| = 0.2\,\text{V}$，偏壓電流 $I_{D6}$ 為何？假設於補償電容 $C_C$ 串聯一電阻 $R$ 並調整使傳輸零點位於無窮遠，$R$ 應為多少？若第一級操作在 $|V_{OV1}| = 0.15\,\text{V}$，所得迴轉率為何？若第一級偏壓電流 $I = 100\,\mu\text{A}$，所需的 $C_C$ 值為何？

**Original (EN):** D 13.19 A two-stage CMOS op amp similar to that in Fig. 13.1 is found to have a capacitance between the output node and ground of $0.7\,\text{pF}$. If it is desired to have a unity-gain bandwidth $f_t$ of $100\,\text{MHz}$ with a phase margin of $72^\circ$ in a unity-gain configuration, what must $g_{m6}$ be set to? If $|V_{OV6}| = 0.2\,\text{V}$, what is the bias current $I_{D6}$? Assume that a resistance $R$ is connected in series with the frequency-compensation capacitor $C_C$ and adjusted to place the transmission zero at infinity. What value should $R$ have? If the first stage is operated at $|V_{OV1}| = 0.15\,\text{V}$, what is the value of slew rate obtained? If the first-stage bias current $I = 100\,\mu\text{A}$, what is the required value of $C_C$?

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-20" title="Problem 13.20｜指定 70° 相位邊限的最大容許負載電容" type="exercise" source="Sedra/Smith 8e p.996 (PDF 1026), Problem 13.20" topic="兩級 CMOS 運算放大器">

**中文題幹：** Fig. 13.1 的某 CMOS 運算放大器設計為提供 $G_{m1} = 0.5\,\text{mA/V}$ 與 $G_{m2} = 2\,\text{mA/V}$。 (a) 求使 $f_t = 80\,\text{MHz}$ 的 $C_C$ 值。 (b) 為達成 $70^\circ$ 相位邊限，$C_2$ 的最大值為何？

**Original (EN):** D 13.20 A CMOS op amp with the topology shown in Fig. 13.1 is designed to provide $G_{m1} = 0.5\,\text{mA/V}$ and $G_{m2} = 2\,\text{mA/V}$. (a) Find the value of $C_C$ that results in $f_t = 80\,\text{MHz}$. (b) What is the maximum value that $C_2$ can have while achieving a $70^\circ$ phase margin?

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-21" title="Problem 13.21｜含串聯電阻 R 時的最大容許 C2" type="exercise" source="Sedra/Smith 8e p.996–997 (PDF 1026–1027), Problem 13.21" topic="兩級 CMOS 運算放大器">

**中文題幹：** Fig. 13.1 拓撲並在 $C_C$ 串聯一電阻 $R$ 的某 CMOS 運算放大器設計為提供 $G_{m1} = 0.8\,\text{mA/V}$ 與 $G_{m2} = 2\,\text{mA/V}$。 (a) 求使 $f_t = 100\,\text{MHz}$ 的 $C_C$ 值。 (b) 當 $R = 500\,\Omega$ 時，為在單位增益組態下獲得至少 $60^\circ$ 的相位邊限，$C_2$ 的最大允許值為何？

**Original (EN):** D 13.21 A CMOS op amp with the topology shown in Fig. 13.1 but with a resistance $R$ included in series with $C_C$ is designed to provide $G_{m1} = 0.8\,\text{mA/V}$ and $G_{m2} = 2\,\text{mA/V}$. (a) Find the value of $C_C$ that results in $f_t = 100\,\text{MHz}$. (b) For $R = 500\,\Omega$, what is the maximum allowed value of $C_2$ for which a phase margin of at least $60^\circ$ is obtained in a unity-gain configuration?

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-22" title="Problem 13.22｜非反相組態閉迴路頻寬證明" type="exercise" source="Sedra/Smith 8e p.997 (PDF 1027), Problem 13.22" topic="兩級 CMOS 運算放大器">

**中文題幹：** 回顧當主極點在 $\omega_b$、直流增益為 $A_0$ 的放大器用於回授因子為 $\beta$ 的回授放大器時，閉迴路頻寬為 $\omega_b(1 + A_0\beta)$。當具有均勻 $-20\,\text{dB/decade}$ 頻率響應、單位增益頻率為 $f_t$ 的運算放大器接成理想直流增益為 $1/\beta$ 的非反相組態時，證明閉迴路放大器頻寬約為 $\beta f_t$。

**Original (EN):** 13.22 Recall that when an amplifier having a dominant pole at $\omega_b$ and gain $A_0$ is used in a feedback amplifier with feedback factor $\beta$, the bandwidth of the closed-loop amplifier is $\omega_b(1 + A_0\beta)$. When an op amp having a uniform $-20\text{-dB/decade}$ frequency response with unity-gain frequency $f_t$ is used in a noninverting configuration with a dc gain ideally $1/\beta$, show that the bandwidth of the closed-loop amplifier is approximately $\beta f_t$.

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-23" title="Problem 13.23｜由迴轉率與單位增益頻寬反推輸入級尺寸" type="exercise" source="Sedra/Smith 8e p.997 (PDF 1027), Problem 13.23" topic="兩級 CMOS 運算放大器">

**中文題幹：** 某類似 Fig. 13.1 的兩級 CMOS 運算放大器具有 $60\,\text{V}/\mu\text{s}$ 迴轉率與 $60\,\text{MHz}$ 單位增益頻寬 $f_t$。 (a) 估計輸入級電晶體的過驅動電壓。 (b) 若第一級偏壓電流 $I = 120\,\mu\text{A}$，必須使用多大的 $C_C$？ (c) 若製程的 $\mu_p C_{ox} = 60\,\mu\text{A/V}^2$，$Q_1$ 與 $Q_2$ 的 $W/L$ 比值為何？

**Original (EN):** 13.23 A two-stage CMOS op amp resembling that in Fig. 13.1 is found to have a slew rate of $60\,\text{V}/\mu\text{s}$ and a unity-gain bandwidth $f_t$ of $60\,\text{MHz}$. (a) Estimate the value of the overdrive voltage at which the input-stage transistors are operating. (b) If the first-stage bias current $I = 120\,\mu\text{A}$, what value of $C_C$ must be used? (c) For a process for which $\mu_p C_{ox} = 60\,\mu\text{A/V}^2$, what $W/L$ ratio applies for $Q_1$ and $Q_2$?

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-24" title="Problem 13.24｜NMOS 輸入級兩級 CMOS 運算放大器繪製" type="exercise" source="Sedra/Smith 8e p.997 (PDF 1027), Problem 13.24" topic="兩級 CMOS 運算放大器">

**中文題幹：** 繪出具有 Fig. 13.1 結構但於輸入級（即 $Q_1$ 與 $Q_2$）採用 NMOS 電晶體的兩級 CMOS 放大器電路。

**Original (EN):** D 13.24 Sketch the circuit of a two-stage CMOS amplifier having the structure of Fig. 13.1 but utilizing NMOS transistors in the input stage (i.e., $Q_1$ and $Q_2$).

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-25" title="Problem 13.25｜兩級 CMOS 運算放大器 PSRR 公式推導與設計" type="exercise" source="Sedra/Smith 8e p.997 (PDF 1027), Problem 13.25" topic="兩級 CMOS 運算放大器">

**中文題幹：** (a) 證明所有電晶體皆具有相同通道長度且操作在相等 $|V_{OV}|$ 之 CMOS 兩級運算放大器的 PSRR 為 $\text{PSRR} = \dfrac{2 V_A}{V_{OV}}$。 (b) 當 $|V_{OV}| = 0.15\,\text{V}$ 時，若欲達到 $72\,\text{dB}$ 的 PSRR，所需的最小通道長度為何？已知此製程的 $|V_A'| = 15\,\text{V}/\mu\text{m}$。

**Original (EN):** D 13.25 (a) Show that the PSRR of a CMOS two-stage op amp for which all transistors have the same channel length and are operated at equal $|V_{OV}|$ is given by $\text{PSRR} = \dfrac{2 V_A}{V_{OV}}$. (b) For $|V_{OV}| = 0.15\,\text{V}$, what is the minimum channel length required to obtain a PSRR of $72\,\text{dB}$? For the technology available, $|V_A'| = 15\,\text{V}/\mu\text{m}$.

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-26" title="Problem 13.26｜摺疊疊接運算放大器的功耗限制與電流分配" type="exercise" source="Sedra/Smith 8e p.997 (PDF 1027), Problem 13.26" topic="摺疊疊接 CMOS 運算放大器">

**中文題幹：** Fig. 13.9 的運算放大器電路採用 $\pm 1\text{-V}$ 電源操作。若電路消耗功率限制在 $1\,\text{mW}$，求允許的最大 $I_B$ 值。若採用此值，且要求 $Q_1$ 與 $Q_2$ 各自的偏壓電流為 $Q_3$ 與 $Q_4$ 各自偏壓電流的四倍，求 $I$、$I_{D1,2}$ 與 $I_{D3,4}$。

**Original (EN):** D 13.26 The op-amp circuit of Fig. 13.9 is operated from $\pm 1\text{-V}$ power supplies. If the power dissipated in the circuit is to be limited to $1\,\text{mW}$, find the maximum value of $I_B$ allowed. If this value is used, and each of $Q_1$ and $Q_2$ is to be biased at a current four times that used for each of $Q_3$ and $Q_4$, find the value of $I$, $I_{D1,2}$, and $I_{D3,4}$.

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-27" title="Problem 13.27｜摺疊疊接偏壓電壓最佳化與擺幅範圍" type="exercise" source="Sedra/Smith 8e p.997 (PDF 1027), Problem 13.27" topic="摺疊疊接 CMOS 運算放大器">

**中文題幹：** 對採用 $\pm 1\,\text{V}$ 電源的 Fig. 13.10 摺疊疊接運算放大器，求使 $V_{ICM}$ 與 $v_O$ 允許範圍最大化的 $V_{\text{BIAS1}}$、$V_{\text{BIAS2}}$ 與 $V_{\text{BIAS3}}$ 值。假設所有電晶體均操作在 $0.15\,\text{V}$ 的相等過驅動電壓下，所有元件 $|V_t| = 0.4\,\text{V}$。指明 $V_{ICM}$ 與 $v_O$ 的最大範圍。

**Original (EN):** D 13.27 For the folded-cascode op amp in Fig. 13.10 utilizing power supplies of $\pm 1\,\text{V}$, find the values of $V_{\text{BIAS1}}$, $V_{\text{BIAS2}}$, and $V_{\text{BIAS3}}$ to maximize the allowable range of $V_{ICM}$ and $v_O$. Assume that all transistors are operated at equal overdrive voltages of $0.15\,\text{V}$. Assume $|V_t|$ for all devices is $0.4\,\text{V}$. Specify the maximum range of $V_{ICM}$ and of $v_O$.

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-28" title="Problem 13.28｜摺疊疊接運算放大器各元件 W/L 設計" type="exercise" source="Sedra/Smith 8e p.997 (PDF 1027), Problem 13.28" topic="摺疊疊接 CMOS 運算放大器">

**中文題幹：** 對 Figs. 13.9 與 13.10 的摺疊疊接運算放大器電路，偏壓電流 $I = 400\,\mu\text{A}$、$I_B = 250\,\mu\text{A}$，所有電晶體均操作在 $0.2\,\text{V}$ 過驅動電壓下。採用 Appendix K 的 $0.13\text{-}\mu\text{m}$ CMOS 製程（$k'_n = 511\,\mu\text{A/V}^2$、$k'_p = 128\,\mu\text{A/V}^2$），求所有元件的 $W/L$ 比值。

**Original (EN):** D 13.28 For the folded-cascode op-amp circuit of Figs. 13.9 and 13.10 with bias currents $I = 400\,\mu\text{A}$ and $I_B = 250\,\mu\text{A}$, and with all transistors operated at overdrive voltages of $0.2\,\text{V}$, find the $W/L$ ratios for all devices. Assume the $0.13\text{-}\mu\text{m}$ CMOS technology of Appendix K having $k'_n = 511\,\mu\text{A/V}^2$ and $k'_p = 128\,\mu\text{A/V}^2$.

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-29" title="Problem 13.29｜摺疊疊接參數與閉迴路增益、輸出電阻" type="exercise" source="Sedra/Smith 8e p.997 (PDF 1027), Problem 13.29" topic="摺疊疊接 CMOS 運算放大器">

**中文題幹：** 考慮 Fig. 13.10 疊接運算放大器的某設計，其中 $I = 200\,\mu\text{A}$ 且 $I_B = 150\,\mu\text{A}$。假設所有電晶體操作在 $|V_{OV}| = 0.2\,\text{V}$，且所有元件 $|V_A| = 5\,\text{V}$。求 $G_m$、$R_o$ 與 $A_v$。此外，若將運算放大器接成 Fig. P13.29 所示的回授組態，求閉迴路放大器的電壓增益與輸出電阻。

**Original (EN):** 13.29 Consider a design of the cascode op amp of Fig. 13.10 for which $I = 200\,\mu\text{A}$ and $I_B = 150\,\mu\text{A}$. Assume that all transistors are operated at $|V_{OV}| = 0.2\,\text{V}$ and that for all devices, $|V_A| = 5\,\text{V}$. Find $G_m$, $R_o$, and $A_v$. Also, if the op amp is connected in the feedback configuration shown in Fig. P13.29, find the voltage gain and output resistance of the closed-loop amplifier.

![Figure P13.29 摺疊疊接回授放大器組態](../assets/images/ch13-fig-p13-29.png)

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-30" title="Problem 13.30｜摺疊疊接迴轉率、相位邊限與負載電容調整" type="exercise" source="Sedra/Smith 8e p.997 (PDF 1027), Problem 13.30" topic="摺疊疊接 CMOS 運算放大器">

**中文題幹：** 考慮負載為 $10\text{-pF}$ 電容的 Fig. 13.9 摺疊疊接運算放大器。為達到至少 $10\,\text{V}/\mu\text{s}$ 的迴轉率，偏壓電流 $I_B$ 應為多少？若輸入級電晶體的偏壓電流為 $Q_3$ 與 $Q_4$ 各自偏壓電流的三倍，求 $I$ 值。若輸入級電晶體操作在 $0.15\,\text{V}$ 過驅動電壓下，達到的單位增益頻寬為何？若兩個非主極點位於相同的 $50\,\text{MHz}$ 頻率，單位增益組態下的相位邊限為何？若要求達到 $75^\circ$ 相位邊限，必須將 $f_t$ 降至多少？$C_L$ 應增加多少？新的 $SR$ 值為何？

**Original (EN):** D 13.30 Consider the folded-cascode op amp of Fig. 13.9 when loaded with a $10\text{-pF}$ capacitance. What should the bias current $I_B$ be to obtain a slew rate of at least $10\,\text{V}/\mu\text{s}$? If the input-stage transistors are biased at a current three times that at which each of $Q_3$ and $Q_4$ is biased, find the value of $I$. If the input-stage transistors are operated at overdrive voltages of $0.15\,\text{V}$, what is the unity-gain bandwidth realized? If the two nondominant poles have the same frequency of $50\,\text{MHz}$, what is the phase margin obtained in a unity-gain configuration? If it is required to have a phase margin of $75^\circ$, what must $f_t$ be reduced to? By what amount should $C_L$ be increased? What is the new value of $SR$?

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-31" title="Problem 13.31｜I < IB 時的摺疊疊接迴轉率" type="exercise" source="Sedra/Smith 8e p.997 (PDF 1027), Problem 13.31" topic="摺疊疊接 CMOS 運算放大器">

**中文題幹：** 對 Fig. 13.9 摺疊疊接運算放大器的某設計而言，若 $I < I_B$，所得的迴轉率為何？

**Original (EN):** 13.31 For a particular design of the folded-cascode op amp in Fig. 13.9, $I < I_B$. What slew rate is obtained?

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-32" title="Problem 13.32｜負載電容串聯電阻產生零點的頻率補償" type="exercise" source="Sedra/Smith 8e p.997–998 (PDF 1027–1028), Problem 13.32" topic="摺疊疊接 CMOS 運算放大器">

**中文題幹：** 如 Fig. P13.32 所示，摺疊疊接放大器透過串聯電阻 $R_s$ 連接至其電容性負載 $C_L$。求頻率響應 $V_o/V_{id}$ 與 $V_f/V_{id}$。證明 $V_f/V_{id}$ 在 $f = \dfrac{1}{2\pi R_s C_L}$ 處有一個零點。此技術如何應用於頻率補償？

**Original (EN):** 13.32 A folded-cascode amplifier is connected to its capacitive load $C_L$ through a series resistor $R_s$ as shown in Fig. P13.32. Find the frequency responses $V_o/V_{id}$ and $V_f/V_{id}$. Show that $V_f/V_{id}$ has a zero at $f = \dfrac{1}{2\pi R_s C_L}$. How may this technique be used in frequency compensation?

![Figure P13.32 串聯電阻補償摺疊疊接電路](../assets/images/ch13-fig-p13-32.png)

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-33" title="Problem 13.33｜80 dB 增益、20 MHz 摺疊疊接運算放大器設計" type="exercise" source="Sedra/Smith 8e p.997–998 (PDF 1027–1028), Problem 13.33" topic="摺疊疊接 CMOS 運算放大器">

**中文題幹：** 設計 Fig. 13.10 的摺疊疊接電路，使其在 $C_L = 10\,\text{pF}$ 時提供 $80\,\text{dB}$ 電壓增益與 $20\,\text{MHz}$ 單位增益頻率。設 $I_B = I$ 且所有元件操作在相同的 $|V_{OV}|$。採用 $|V_A| = 12\,\text{V}$ 的電晶體。求所需的過驅動電壓與偏壓電流，以及達到的迴轉率。並針對 Appendix K 的 $0.25\text{-}\mu\text{m}$ CMOS 製程（$k'_n = 267\,\mu\text{A/V}^2$、$k'_p = 93\,\mu\text{A/V}^2$），指定所使用的 11 顆電晶體各自的 $W/L$。

**Original (EN):** D *13.33 Design the folded-cascode circuit of Fig. 13.10 to provide voltage gain of $80\,\text{dB}$ and a unity-gain frequency of $20\,\text{MHz}$ when $C_L = 10\,\text{pF}$. Design for $I_B = I$, and operate all devices at the same $|V_{OV}|$. Utilize transistors for which $|V_A|$ is specified to be $12\,\text{V}$. Find the required overdrive voltages and bias currents. What slew rate is achieved? Also, for the $0.25\text{-}\mu\text{m}$ CMOS technology of Appendix K in which $k'_n = 267\,\mu\text{A/V}^2$ and $k'_p = 93\,\mu\text{A/V}^2$, specify the required $W/L$ of each of the 11 transistors used.

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-34" title="Problem 13.34｜PMOS 輸入差動對之互補摺疊疊接電路" type="exercise" source="Sedra/Smith 8e p.998 (PDF 1028), Problem 13.34" topic="摺疊疊接 CMOS 運算放大器">

**中文題幹：** 繪出與 Fig. 13.10 互補的電路，亦即使用 $p$ 通道輸入差動對的摺疊疊接運算放大器。

**Original (EN):** D 13.34 Sketch the circuit that is complementary to that in Fig. 13.10, that is, one that uses an input $p$-channel differential pair.

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-35" title="Problem 13.35｜提升摺疊疊接迴轉率的動態輔助電路" type="exercise" source="Sedra/Smith 8e p.998–999 (PDF 1028–1029), Problem 13.35" topic="摺疊疊接 CMOS 運算放大器">

**中文題幹：** 本題介紹 Fig. 13.10 摺疊疊接運算放大器的一項附加電路，用來改善迴轉期間的情況：防止 $Q_1$ 與 $Q_2$ 進入三極體區，並增加可對 $C_L$ 充電的電流以提高迴轉率。如 Fig. P13.35 所示（為簡化省略電流鏡電路），新增了三顆電晶體：$Q_{14}$ 由定電流源（$20\,\mu\text{A}$）偏壓以建立 $Q_9$ 與 $Q_{10}$ 的直流電流；假設 $Q_9$ 與 $Q_{10}$ 各自的 $W/L$ 比值為 $Q_{14}$ 的 10 倍。另外兩顆新增電晶體 $Q_{12}$ 與 $Q_{13}$ 為二極體連接，平時處於截止狀態。 (a) 當 $V_{id} = 0$ 時，求 $Q_1, Q_2, Q_3, Q_4, Q_{14}, Q_9, Q_{10}$ 各自的偏壓電流。此外，依圖示直流電壓並假設 $V_{tn} = |V_{tp}| = 0.45\,\text{V}$ 且所有導通元件皆操作於 $|V_{OV}| = 0.15\,\text{V}$，證明 $Q_{12}$ 與 $Q_{13}$ 處於截止狀態。 (b) 對使 $Q_2$ 截止且 $Q_1$ 導通全部偏壓電流（$320\,\mu\text{A}$）的輸入差動訊號，$Q_{12}$ 導通（而 $Q_{13}$ 仍截止）。注意到 $Q_{12}$ 的汲極電流會疊加至流經 $Q_{14}$ 的 $20\,\mu\text{A}$，求此時流經 $Q_{10}$ 並進入 $C_L$ 的電流。相較於沒有 $Q_{12}$ 時，迴轉率增加了幾倍？並估計迴轉暫態期間 $Q_1$ 汲極的電壓。

**Original (EN):** **13.35 This problem presents a very interesting addition to the folded-cascode op-amp circuit of Fig. 13.10, designed to deal with the situation during amplifier slewing. In particular, the additional circuitry does two things: It prevents $Q_1$ and $Q_2$ from going into the triode region, and it increases the current available to charge $C_L$ and thus increases the slew rate. The circuit is shown in Fig. P13.35 (with the current-mirror circuit omitted, for simplicity). Observe that three transistors are added: $Q_{14}$, which is biased by a constant-current source ($20\,\mu\text{A}$), establishes the dc currents in $Q_9$ and $Q_{10}$. Assume with respect to $Q_9$ and $Q_{10}$ that each has a $W/L$ ratio 10 times that of $Q_{14}$. The other two additional transistors are $Q_{12}$ and $Q_{13}$, which are diode connected and are normally cut off. (a) For $V_{id} = 0$, find the bias current in each of $Q_1$, $Q_2$, $Q_3$, $Q_4$, $Q_{14}$, $Q_9$, and $Q_{10}$. Also, for the dc voltages shown, and assuming $V_{tn} = |V_{tp}| = 0.45\,\text{V}$ and that all conducting devices are operating at $|V_{OV}| = 0.15\,\text{V}$, show that $Q_{12}$ and $Q_{13}$ will be cut off. (b) For an input differential signal that causes $Q_2$ to turn off and $Q_1$ to conduct the entire bias current ($320\,\mu\text{A}$), $Q_{12}$ turns on (while $Q_{13}$ remains off). Noting that the drain current of $Q_{12}$ adds to the $20\,\mu\text{A}$ flowing through $Q_{14}$, find the current that now flows through $Q_{10}$ and onto $C_L$. By what factor does the slew rate increase relative to the value without $Q_{12}$ present? Also give an approximate estimate of the voltage at the drain of $Q_1$ during the slewing transient.

![Figure P13.35 摺疊疊接迴轉率增強電路](../assets/images/ch13-fig-p13-35.png)

</PracticeCard>
