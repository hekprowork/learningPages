# 第十二章 Problems 12.1–12.55

<PracticeProgress total="55" prefix="elec-ch12-problem-12-" />

> 本頁依 Sedra & Smith《Microelectronic Circuits》第 8 版第十二章（Output Stages and Power Amplifiers）原文整理，提供繁體中文與英文雙語題幹，並內嵌教材裁切之電路圖（`Figure P12.x`）。

<PracticeCard id="elec-ch12-problem-12-1" title="Problem 12.1｜A 類射極隨耦器輸出擺幅與面積比" type="exercise" source="Sedra/Smith 8e p.928 (PDF 958), Problem 12.1" topic="A 類輸出級">

**中文題幹：** 依 Fig. 12.3 電路偏壓的 A 類射極隨耦器使用 $V_{CC} = 10\,\text{V}$、$R = R_L = 1\,\text{k}\Omega$，所有電晶體（含 $Q_3$）皆相同。假設 $V_{BE} = 0.7\,\text{V}$、$V_{CE\text{sat}} = 0.3\,\text{V}$ 且 $\beta$ 很大。線性操作下輸出電壓的上下限及對應輸入為何？若 $Q_3$ 射基接面面積改為 $Q_2$ 的兩倍或一半，上述數值如何改變？

**Original (EN):** 12.1 A class A emitter follower, biased using the circuit shown in Fig. 12.3, uses $V_{CC} = 10\,\text{V}$, $R = R_L = 1\,\text{k}\Omega$, with all transistors (including $Q_3$) identical. Assume $V_{BE} = 0.7\,\text{V}$, $V_{CE\text{sat}} = 0.3\,\text{V}$, and $\beta$ to be very large. For linear operation, what are the upper and lower limits of output voltage, and the corresponding inputs? How do these values change if the emitter-base junction area of $Q_3$ is made twice as big as that of $Q_2$? Half as big?

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-2" title="Problem 12.2｜A 類 NMOS 源極隨耦器擺幅" type="exercise" source="Sedra/Smith 8e p.928 (PDF 958), Problem 12.2" topic="A 類輸出級">

**中文題幹：** 依 Fig. 12.3 架構以 NMOS 電晶體組成源極隨耦器。三顆電晶體完全相同，$V_t = 0.5\,\text{V}$、$\mu_n C_{ox} W/L = 20\,\text{mA/V}^2$；$V_{CC} = 2.5\,\text{V}$、$R = R_L = 1\,\text{k}\Omega$。求線性操作下的輸出電壓上下限與對應輸入電壓。

**Original (EN):** 12.2 A source-follower circuit using NMOS transistors is constructed following the pattern shown in Fig. 12.3. All three transistors used are identical, with $V_t = 0.5\,\text{V}$ and $\mu_n C_{ox} W/L = 20\,\text{mA/V}^2$; $V_{CC} = 2.5\,\text{V}$, $R = R_L = 1\,\text{k}\Omega$. For linear operation, what are the upper and lower limits of the output voltage, and the corresponding inputs?

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-3" title="Problem 12.3｜最小功耗 A 類射極隨耦器設計" type="exercise" source="Sedra/Smith 8e p.928 (PDF 958), Problem 12.3" topic="A 類輸出級">

**中文題幹：** 使用 Fig. 12.3 的隨耦器組態與 $\pm 5\text{-V}$ 電源，設計可在 $200\text{-}\Omega$ 負載產生 $\pm 3\text{-V}$ 輸出且總電源電流最小的電路。提供四顆相同高 $\beta$ 的 BJT 與任選一顆電阻；請選用標準 $5\%$ 誤差電阻值並求負電源抽出的最大功率。

**Original (EN):** D 12.3 Using the follower configuration shown in Fig. 12.3 with $\pm 5\text{-V}$ supplies, provide a design capable of $\pm 3\text{-V}$ outputs with a $200\text{-}\Omega$ load, using the smallest possible total supply current. You are provided with four identical, high-$\beta$ BJTs and a resistor of your choice. Select a standard resistor value of $5\%$ tolerance, and specify the maximum power drawn from the negative supply.

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-4" title="Problem 12.4｜A 類隨耦器電流變動與增量增益" type="exercise" source="Sedra/Smith 8e p.928 (PDF 958), Problem 12.4" topic="A 類輸出級">

**中文題幹：** 使用 Fig. 12.3 電路與 $V_{CC} = 10\,\text{V}$ 設計輸出範圍 $\pm 5\,\text{V}$ 的射極隨耦器，要求在負載電阻低至 $100\,\Omega$ 時射極隨耦電晶體的電流變化倍率不超過 10 倍。求所需的 $R$ 值；並在 $100\text{-}\Omega$ 負載下求 $v_O = +5, 0, -5\,\text{V}$ 時的增量電壓增益與該範圍內增益的百分比變化。

**Original (EN):** D 12.4 An emitter follower using the circuit of Fig. 12.3, for which the output voltage range is $\pm 5\,\text{V}$, is required using $V_{CC} = 10\,\text{V}$. The circuit is to be designed such that the current variation in the emitter-follower transistor is no greater than a factor of $10$, for load resistances as low as $100\,\Omega$. What is the value of $R$ required? Find the incremental voltage gain of the resulting follower at $v_O = +5, 0$, and $-5\,\text{V}$, with a $100\text{-}\Omega$ load. What is the percentage change in gain over this range of $v_O$?

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-5" title="Problem 12.5｜16-Ω 負載 A 類輸出級偏壓與效率" type="exercise" source="Sedra/Smith 8e p.928 (PDF 958), Problem 12.5" topic="A 類輸出級">

**中文題幹：** Fig. 12.3 的 A 類射極隨耦器使用 $\pm 10\text{-V}$ 電源驅動 $16\text{-}\Omega$ 負載，輸出為峰值 $5\,\text{V}$ 的正弦波。若要求增量增益維持在 1 的 $2\%$ 以內，偏壓電流 $I$ 應為多少？所得功率轉換效率為何？

**Original (EN):** D 12.5 The class A emitter follower in Fig. 12.3 is to operate from $\pm 10\,\text{V}$ supplies and drive a $16\text{-}\Omega$ load with a sinusoid with $5\text{-V}$ peak amplitude. If the incremental gain is to remain within $2\%$ of unity, what must be the bias current $I$? What is the resulting efficiency?

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-6" title="Problem 12.6｜方波輸入下 A 類隨耦器功耗分析" type="exercise" source="Sedra/Smith 8e p.928–929 (PDF 958–959), Problem 12.6" topic="A 類輸出級">

**中文題幹：** 考慮 $R_L = V_{CC}/I$ 的 Fig. 12.3 隨耦器，受方波驅動使輸出在 $+V_{CC}$ 與 $-V_{CC}$ 間切換（忽略 $V_{CE\text{sat}}$）。繪出類似 Fig. 12.5 的 $v_O, i_{C1}, p_{D1}$ 波形，並對峰值 $\pm V_{CC}/2$ 的方波重複繪製。求兩種情況下 $Q_1$ 的平均功耗，並分別與同峰值正弦波的結果比較。

**Original (EN):** *12.6 Consider the operation of the follower circuit of Fig. 12.3 for which $R_L = V_{CC}/I$, when driven by a square wave such that the output ranges from $+V_{CC}$ to $-V_{CC}$ (ignoring $V_{CE\text{sat}}$). For this situation, sketch the equivalent of Fig. 12.5 for $v_O, i_{C1}$, and $p_{D1}$. Repeat for a square-wave output that has peak levels of $\pm V_{CC}/2$. What is the average power dissipation in $Q_1$ in each case? Compare these results to those for sine waves of peak amplitude $V_{CC}$ and $V_{CC}/2$, respectively.

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-7" title="Problem 12.7｜電流源電晶體 Q2 平均功率損耗" type="exercise" source="Sedra/Smith 8e p.929 (PDF 959), Problem 12.7" topic="A 類輸出級">

**中文題幹：** 考慮 Problem 12.6 的情境，分別針對 $\pm V_{CC}$ 與 $\pm \frac{1}{2}V_{CC}$ 方波輸出以及相同峰對峰值的正弦波輸出，求電流源電晶體 $Q_2$ 的平均功率損耗。

**Original (EN):** 12.7 Consider the situation described in Problem 12.6. For square-wave outputs having $\pm V_{CC}$ levels and $\pm \frac{1}{2}V_{CC}$ levels, and for sine waves of the same peak-to-peak values, find the average power loss in the current-source transistor $Q_2$.

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-8" title="Problem 12.8｜不同電源電壓下之 A 類效率" type="exercise" source="Sedra/Smith 8e p.929 (PDF 959), Problem 12.8" topic="A 類輸出級">

**中文題幹：** 重新考慮 Exercise 12.3 中電源電壓 $V_{CC}$ 變化的情形：$V_{CC} = 16\,\text{V}, 12\,\text{V}, 10\,\text{V}, 8\,\text{V}$（假設 $V_{CE\text{sat}} \approx 0$）。求每種情況的功率轉換效率。

**Original (EN):** 12.8 Reconsider the situation described in Exercise 12.3 for variation in $V_{CC}$—specifically for $V_{CC} = 16\,\text{V}$, $12\,\text{V}$, $10\,\text{V}$, and $8\,\text{V}$. Assume $V_{CE\text{sat}}$ is nearly zero. What is the power-conversion efficiency in each case?

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-9" title="Problem 12.9｜A 類最小電源與半幅效率" type="exercise" source="Sedra/Smith 8e p.929 (PDF 959), Problem 12.9" topic="A 類輸出級">

**中文題幹：** Fig. 12.3 的射極隨耦器設計用於跨負載 $R_L$ 提供 $\pm V$ 的最大輸出擺幅。忽略飽和電壓，求所需的最小 $V_{CC}$ 與 $I$。若輸出為峰值振幅 $V/2$ 的正弦波，所得的功率轉換效率為何？

**Original (EN):** D 12.9 The emitter-follower output stage of Fig. 12.3 is designed to provide a maximum output swing of $\pm V$ volts, across the load $R_L$. Neglecting the saturation voltage, what are the minimum required values of $V_{CC}$ and $I$? Now, if the output voltage is a sine wave of peak amplitude $(V/2)$, what is the power-conversion efficiency realized?

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-10" title="Problem 12.10｜B 類輸出級交越失真峰值損耗" type="exercise" source="Sedra/Smith 8e p.929 (PDF 959), Problem 12.10" topic="B 類輸出級">

**中文題幹：** 考慮互補型 BJT B 類輸出級電路。在何種輸入訊號振幅下，交越失真會造成 $20\%$ 的峰值振幅損失？

**Original (EN):** 12.10 Consider the circuit of a complementary-BJT class B output stage. For what amplitude of input signal does the crossover distortion represent a $20\%$ loss in peak amplitude?

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-11" title="Problem 12.11｜具負回授的 B 類輸出級轉移特性" type="exercise" source="Sedra/Smith 8e p.929 (PDF 959), Problem 12.11" topic="B 類輸出級">

**中文題幹：** 考慮 Fig. P12.11 中含 B 類輸出級的回授組態，設放大器增益 $A_0 = 20\,\text{V/V}$、$|V_{BE}| = 0.7\,\text{V}$。推導 $v_O$ 對 $v_I$ 的表示式，繪製轉移特性曲線 $v_O\text{–}v_I$，並與無回授情況比較。

**Original (EN):** 12.11 Consider the feedback configuration with a class B output stage shown in Fig. P12.11. Let the amplifier gain $A_0 = 20\,\text{V/V}$. Derive an expression for $v_O$ versus $v_I$, assuming that $|V_{BE}| = 0.7\,\text{V}$. Sketch the transfer characteristic $v_O$ versus $v_I$, and compare it with that without feedback.

![Figure P12.11 具負回授的 B 類輸出級](../assets/images/ch12-fig-p12-11.png)

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-12" title="Problem 12.12｜MOSFET B 類輸出級交越分析" type="exercise" source="Sedra/Smith 8e p.929 (PDF 959), Problem 12.12" topic="B 類輸出級">

**中文題幹：** 考慮 Fig. P12.12 使用 MOSFET 的 B 類輸出級，設 $|V_t| = 0.5\,\text{V}$、$\mu C_{ox} W/L = 2\,\text{mA/V}^2$。當輸入為 $10\,\text{kHz}$、峰值 $5\,\text{V}$ 的正弦波且負載電阻很大時，預期輸出峰值為何？交越區間佔正弦波週期的比例為何？在何種負載電阻值下輸出峰值會降至輸入的一半？

**Original (EN):** SIM 12.12 Consider the class B output stage, using MOSFETs, shown in Fig. P12.12. Let the devices have $|V_t| = 0.5\,\text{V}$ and $\mu C_{ox} W/L = 2\,\text{mA/V}^2$. With a $10\text{-kHz}$ sine-wave input of $5\text{-V}$ peak and a high value of load resistance, what peak output would you expect? What fraction of the sine-wave period does the crossover interval represent? For what value of load resistor is the peak output voltage reduced to half the input?

![Figure P12.12 MOSFET B 類輸出級](../assets/images/ch12-fig-p12-12.png)

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-13" title="Problem 12.13｜B 類輸出級輸出功率與效率" type="exercise" source="Sedra/Smith 8e p.929 (PDF 959), Problem 12.13" topic="B 類輸出級">

**中文題幹：** 考慮互補型 BJT B 類輸出級，忽略有限 $V_{BE}$ 與 $V_{CE\text{sat}}$。對 $\pm 5\text{-V}$ 電源與 $8\text{-}\Omega$ 負載，求最大可用正弦波輸出功率、對應電源功率與功率轉換效率。若輸出振幅減半，求新的輸出功率、電源功率與效率。

**Original (EN):** 12.13 Consider the complementary-BJT class B output stage and neglect the effects of finite $V_{BE}$ and $V_{CE\text{sat}}$. For $\pm 5\text{-V}$ power supplies and an $8\text{-}\Omega$ load resistance, what is the maximum sine-wave output power available? What supply power corresponds? What is the power-conversion efficiency? For output signals of half this amplitude, find the output power, the supply power, and the power-conversion efficiency.

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-14" title="Problem 12.14｜B 類最大功耗與最小安全負載設計" type="exercise" source="Sedra/Smith 8e p.930 (PDF 960), Problem 12.14" topic="B 類輸出級">

**中文題幹：** 某 B 類輸出級使用 $\pm 10\text{-V}$ 電源。假設電晶體接近理想，求最大功率轉換效率與最大元件耗散各自對應的輸出電壓。若每顆輸出元件額定功耗為 $5\,\text{W}$ 且採用 2 倍安全係數，在 (a) 恆於滿幅度輸出操作與 (b) 允許於半幅度輸出操作下，求最小容許負載電阻及各自的最大可能輸出功率。

**Original (EN):** D 12.14 A class B output stage operates from $\pm 10\text{-V}$ supplies. Assuming relatively ideal transistors, what is the output voltage for maximum power-conversion efficiency? What is the output voltage for maximum device dissipation? If each of the output devices is individually rated for $5\text{-W}$ dissipation, and a factor-of-2 safety margin is to be used, what is the smallest value of load resistance that can be tolerated, if operation is always at full output voltage? If operation is allowed at half the full output voltage, what is the smallest load permitted? What is the greatest possible output power available in each case?

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-15" title="Problem 12.15｜10-W B 類音響輸出級設計" type="exercise" source="Sedra/Smith 8e p.930 (PDF 960), Problem 12.15" topic="B 類輸出級">

**中文題幹：** 某 B 類輸出級須對 $8\text{-}\Omega$ 負載提供 $10\,\text{W}$ 平均功率，電源電壓須比對應峰值正弦輸出電壓高 $2\,\text{V}$。求所需電源電壓（無條件進位至整數伏特）、各電源峰值電流、總電源功率、功率轉換效率，以及正弦波輸入下每顆電晶體的最大可能功耗。

**Original (EN):** D 12.15 A class B output stage is required to deliver an average power of $10\,\text{W}$ into an $8\text{-}\Omega$ load. The power supply should be $2\,\text{V}$ greater than the corresponding peak sine-wave output voltage. Determine the power-supply voltage required (to the nearest volt in the appropriate direction), the peak current from each supply, the total supply power, and the power-conversion efficiency. Also, determine the maximum possible power dissipation in each transistor for a sine-wave input.

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-16" title="Problem 12.16｜方波輸出下的 B 類效率與功耗" type="exercise" source="Sedra/Smith 8e p.930 (PDF 960), Problem 12.16" topic="B 類輸出級">

**中文題幹：** 考慮採用 $\pm V_{SS}$ 電源、跨負載 $R_L$ 產生振幅 $V_o$ 方波的 B 類 BJT 輸出級（忽略有限 $V_{BE}$ 與 $V_{CE\text{sat}}$）。求負載功率、電源功率、功率轉換效率、最大可達效率與對應 $V_o$、最大可用負載功率，以及電晶體功耗達峰值時的 $V_o$ 與對應效率。

**Original (EN):** 12.16 Consider the class B BJT output stage with a square-wave output voltage of amplitude $V_o$ across a load $R_L$ and employing power supplies $\pm V_{SS}$. Neglecting the effects of finite $V_{BE}$ and $V_{CE\text{sat}}$, determine the load power, the supply power, the power-conversion efficiency, the maximum attainable power-conversion efficiency and the corresponding value of $V_o$, and the maximum available load power. Also find the value of $V_o$ at which the power dissipation in the transistors reaches its peak, and the corresponding value of power-conversion efficiency.

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-17" title="Problem 12.17｜B 類小訊號電壓增益對輸入關係圖" type="exercise" source="Sedra/Smith 8e p.930 (PDF 960), Problem 12.17" topic="B 類輸出級">

**中文題幹：** 繪出 Fig. 12.6 的 B 類輸出級小訊號電壓增益隨輸入 $v_I$（包含正、負值）變化的圖形。

**Original (EN):** 12.17 Sketch a graph for the small-signal voltage gain of the class B circuit of Fig. 12.6 as a function of $v_I$, for $v_I$ both positive and negative.

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-18" title="Problem 12.18｜AB 類輸出級靜態輸出電阻與增益" type="exercise" source="Sedra/Smith 8e p.930 (PDF 960), Problem 12.18" topic="AB 類輸出級">

**中文題幹：** 如 Fig. 12.10 的 AB 類輸出級使用 $I_S = 10^{-15}\,\text{A}$ 的電晶體，偏壓於靜態電流 $I_Q = 1\,\text{mA}$。若 $R_L = 100\,\Omega$，求 $V_{BB}$、在 $v_I = 0$ 處的輸出電阻 $R_{\text{out}}$ 與對應小訊號電壓增益；以及當 $v_O = 10\,\text{V}$ 時的增量增益。

**Original (EN):** 12.18 A class AB output stage, such as that in Fig. 12.10, utilizing transistors with $I_S = 10^{-15}\,\text{A}$, is biased at a quiescent current $I_Q = 1\,\text{mA}$. Find $V_{BB}$, the output resistance $R_{\text{out}}$ at $v_I = 0$, and the corresponding small-signal voltage gain. The load resistance $R_L = 100\,\Omega$. What does the incremental gain become when $v_O = 10\,\text{V}$?

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-19" title="Problem 12.19｜AB 類輸出級最小靜態電流設計" type="exercise" source="Sedra/Smith 8e p.930 (PDF 960), Problem 12.19" topic="AB 類輸出級">

**中文題幹：** 設計 AB 類 BJT 輸出級的靜態電流，使負載大於 $50\,\Omega$ 時原點附近的增量電壓增益大於 $0.97\,\text{V/V}$。假設 BJT 在 $100\,\text{mA}$ 時 $V_{BE} = 0.7\,\text{V}$，求所需的 $V_{BB}$。

**Original (EN):** D 12.19 Design the quiescent current of a class AB BJT output stage so that the incremental voltage gain for $v_I$ in the vicinity of the origin is in excess of $0.97\,\text{V/V}$ for loads larger than $50\,\Omega$. Assume that the BJTs have $V_{BE}$ of $0.7\,\text{V}$ at a current of $100\,\text{mA}$ and determine the value of $V_{BB}$ required.

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-20" title="Problem 12.20｜限制 AB 類增益變化率的偏壓設計" type="exercise" source="Sedra/Smith 8e p.930 (PDF 960), Problem 12.20" topic="AB 類輸出級">

**中文題幹：** Fig. 12.10 的 AB 類輸出級驅動 $R_L = 100\,\Omega$ 負載。當 $i_L$ 由 $0$ 變至 $50\,\text{mA}$ 時，需多大的靜態電流 $I_Q$ 才能將小訊號電壓增益變化限制在 $2\%$ 以內？

**Original (EN):** D 12.20 A class AB output stage, such as that in Fig. 12.10, drives a load resistance $R_L$ of $100\,\Omega$. What bias current $I_Q$ will serve to limit the variation in the small-signal voltage gain to $2\%$ as $i_L$ changes from $0$ to $50\,\text{mA}$?

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-21" title="Problem 12.21｜AB 類輸出級輸入電阻比較" type="exercise" source="Sedra/Smith 8e p.930 (PDF 960), Problem 12.21" topic="AB 類輸出級">

**中文題幹：** 對 Example 12.4 的 AB 類輸出級結果表新增兩欄：從 $v_I$ 抽出的總輸入電流 $i_I\,(\text{mA})$，以及大訊號輸入電阻 $R_{\text{in}} = v_I/i_I$。假設 $\beta_N = \beta_P = 49$，並將 $R_{\text{in}}$ 與使用電阻反射規則所得的近似值比較。

**Original (EN):** 12.21 For the class AB output stage considered in Example 12.4, add two columns to the table of results as follows: the total input current drawn from $v_I$ ($i_I$, mA); and the large-signal input resistance $R_{\text{in}} = v_I/i_I$. Assume $\beta_N = \beta_P = 49$. Compare the values of $R_{\text{in}}$ to the approximate value obtained using the resistance-reflection rule.

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-22" title="Problem 12.22｜AB 類靜態功耗與線性誤差權衡" type="exercise" source="Sedra/Smith 8e p.930 (PDF 960), Problem 12.22" topic="AB 類輸出級">

**中文題幹：** 探討 Fig. 12.10 AB 類輸出級中增加 $I_Q$ 改善線性度與增加靜態功耗的權衡。定義非線性誤差 $\epsilon$ 為 $v_O = 0$ 處增量增益與 1 的最大偏差。 (a) 證明 $\epsilon = \dfrac{V_T/2I_Q}{R_L + (V_T/2I_Q)} \simeq \dfrac{V_T}{2I_Q R_L}$（當 $2I_Q R_L \gg V_T$）。 (b) 若使用 $\pm V_{CC}$ 電源，求靜態功耗 $P_D$。 (c) 證明在給定 $V_{CC}$ 與 $R_L$ 下，靜態功耗與增益誤差之乘積為常數。 (d) 對 $V_{CC} = 10\,\text{V}$ 與 $R_L = 100\,\Omega$，求 $\epsilon = 5\%, 2\%, 1\%$ 時的 $P_D$ 與 $I_Q$。

**Original (EN):** 12.22 In this problem we investigate an important trade-off in the design of the class AB output stage of Fig. 12.10: Increasing the quiescent current $I_Q$ reduces the nonlinearity of the transfer characteristic at the expense of increased quiescent power dissipation. As a measure of nonlinearity, we use the maximum deviation from unity of the stage incremental gain, which occurs at $v_O = 0$, namely, $\epsilon$. (a) Show that $\epsilon$ is given by $\dfrac{V_T/2I_Q}{R_L + (V_T/2I_Q)}$, which for $2I_Q R_L \gg V_T$ can be approximated by $\epsilon \simeq V_T/2I_Q R_L$. (b) If the stage is operated from power supplies of $\pm V_{CC}$, find the quiescent power dissipation, $P_D$. (c) Show that for given $V_{CC}$ and $R_L$, the product of the quiescent power dissipation and the gain error is a constant given by $\epsilon P_D = V_T(V_{CC}/R_L)$. (d) For $V_{CC} = 10\,\text{V}$ and $R_L = 100\,\Omega$, find the required values of $P_D$ and $I_Q$ if $\epsilon$ is to be $5\%$, $2\%$, and $1\%$.

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-23" title="Problem 12.23｜單電源電容耦合 AB 類輸出級" type="exercise" source="Sedra/Smith 8e p.931 (PDF 961), Problem 12.23" topic="AB 類輸出級">

**中文題幹：** 類似 Fig. 12.10 但改用單一 $+10\text{-V}$ 電源、偏壓在 $V_I = 6\,\text{V}$ 並電容耦合至 $100\text{-}\Omega$ 負載的 AB 類輸出級。電晶體在 $10\,\text{mA}$ 時 $|V_{BE}| = 0.7\,\text{V}$ 且 $V_{BB} = 1.3\,\text{V}$。求靜態電流、使輸出由 $0$ 階躍至 $-1\,\text{V}$ 所需的輸入階躍，以及（假設飽和電壓為零）最大可能的正向與負向輸出階躍。

**Original (EN):** *12.23 A class AB output stage, resembling that in Fig. 12.10 but utilizing a single supply of $+10\,\text{V}$ and biased at $V_I = 6\,\text{V}$, is capacitively coupled to a $100\text{-}\Omega$ load. For transistors for which $|V_{BE}| = 0.7\,\text{V}$ at $10\,\text{mA}$ and for a bias voltage $V_{BB} = 1.3\,\text{V}$, what quiescent current results? For a step change in output from $0$ to $-1\,\text{V}$, what input step is required? Assuming transistor-saturation voltages of zero, find the largest possible positive-going and negative-going steps at the output.

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-24" title="Problem 12.24｜二極體偏壓 AB 類元件面積比設計" type="exercise" source="Sedra/Smith 8e p.931 (PDF 961), Problem 12.24" topic="AB 類電路偏壓">

**中文題幹：** 考慮 Fig. 12.13 二極體偏壓的 AB 類電路，設 $I_{\text{BIAS}} = 200\,\mu\text{A}$。忽略偏壓二極體的小訊號電阻，求確保靜態輸出電阻不超過 $5\,\Omega$ 所需的輸出元件相對於偏壓元件之面積比 $n$。

**Original (EN):** D 12.24 Consider the diode-biased class AB circuit of Fig. 12.13. For $I_{\text{BIAS}} = 200\,\mu\text{A}$, find the relative size ($n$) that should be used for the output devices (in comparison to the biasing devices) to ensure that an output resistance of $5\,\Omega$ or less is obtained in the quiescent state. Neglect the small-signal resistance of the biasing diodes.

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-25" title="Problem 12.25｜二極體偏壓 AB 類擺幅對稱化設計" type="exercise" source="Sedra/Smith 8e p.931 (PDF 961), Problem 12.25" topic="AB 類電路偏壓">

**中文題幹：** Fig. 12.13 的 AB 類輸出級使用與輸出電晶體接面面積相同的二極體。設 $V_{CC} = 10\,\text{V}$、$I_{\text{BIAS}} = 2\,\text{mA}$、$R_L = 50\,\Omega$、$\beta_N = 50$ 與 $|V_{CE\text{sat}}| = 0\,\text{V}$。求靜態電流及最大正、負輸出電位。若不改變 $I_{\text{BIAS}}$，欲使正負輸出峰值相等，需要多大的 $\beta_N$？若維持 $\beta_N = 50$，需要多大的 $I_{\text{BIAS}}$？此時 $I_Q$ 為何？

**Original (EN):** D *12.25 A class AB output stage using a two-diode bias network as shown in Fig. 12.13 utilizes diodes having the same junction area as the output transistors. For $V_{CC} = 10\,\text{V}$, $I_{\text{BIAS}} = 2\,\text{mA}$, $R_L = 50\,\Omega$, $\beta_N = 50$, and $|V_{CE\text{sat}}| = 0\,\text{V}$, what is the quiescent current? What are the largest possible positive and negative output signal levels? To achieve a positive peak output level equal to the negative peak level, what value of $\beta_N$ is needed if $I_{\text{BIAS}}$ is not changed? What value of $I_{\text{BIAS}}$ is needed if $\beta_N$ is held at $50$? For this value, what does $I_Q$ become?

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-26" title="Problem 12.26｜AB 類小訊號等效射極隨耦器證明" type="exercise" source="Sedra/Smith 8e p.931 (PDF 961), Problem 12.26" topic="AB 類電路偏壓">

**中文題幹：** 忽略 $D_1, D_2$ 小訊號電阻與 $r_o$，以 hybrid-$\pi$ 模型取代 Fig. 12.13 中的 $Q_N$ 與 $Q_P$，證明 AB 類輸出級在小訊號觀點下等效於一顆 $r_\pi = r_{\pi N} \parallel r_{\pi P}$、$g_m = g_{mN} + g_{mP}$、$r_e = r_{eN} \parallel r_{eP}$ 與 $\beta = (g_{mN} + g_{mP})(r_{\pi N} \parallel r_{\pi P})$ 的射極隨耦器，進而證明 $\dfrac{v_o}{v_i} = \dfrac{R_L}{R_L + (r_{eN} \parallel r_{eP})}$ 與 $R_{\text{in}} = (\beta + 1)[R_L + (r_{eN} \parallel r_{eP})]$。

**Original (EN):** D 12.26 Evaluate the small-signal input resistance and small-signal voltage gain of the class AB output stage in Fig. 12.13. To simplify matters, assume the small-signal resistances of $D_1$ and $D_2$ to be negligibly small. Replace each of $Q_N$ and $Q_P$ with its hybrid-$\pi$ model and neglect $r_o$. Hence show that the class AB stage is equivalent, from a small-signal point of view, to an emitter-follower transistor whose $r_\pi = r_{\pi N} \parallel r_{\pi P}$ and $g_m = g_{mN} + g_{mP}$, and hence $r_e = r_{eN} \parallel r_{eP}$ and $\beta = (g_{mN} + g_{mP})(r_{\pi N} \parallel r_{\pi P})$. Now show that $\dfrac{v_o}{v_i} = \dfrac{R_L}{R_L + (r_{eN} \parallel r_{eP})}$ and $R_{\text{in}} = (\beta + 1)[R_L + (r_{eN} \parallel r_{eP})]$.

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-27" title="Problem 12.27｜含 CE 驅動級的 AB 類電壓增益" type="exercise" source="Sedra/Smith 8e p.931 (PDF 961), Problem 12.27" topic="AB 類電路偏壓">

**中文題幹：** Fig. P12.27 顯示一個加入共射極電晶體 $Q_3$ 以提高電壓增益並降低 $v_i$ 驅動電流的 AB 類輸出級。忽略 $D_1, D_2$ 小訊號電阻，利用 Problem 12.26 的結論求小訊號電壓增益 $v_o/v_i$。

**Original (EN):** 12.27 Figure P12.27 shows a class AB output stage with a common-emitter transistor added to increase the voltage gain and reduce the current that $v_i$ has to supply. Neglecting the small-signal resistances of $D_1$ and $D_2$, find the small-signal voltage gain $v_o/v_i$. (Hint: Use the expressions for voltage gain and input resistance of the class AB stage without $Q_3$ given in the statement for Problem 12.26.)

![Figure P12.27 含 CE 驅動級的 AB 類輸出級](../assets/images/ch12-fig-p12-27.png)

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-28" title="Problem 12.28｜含 CE 驅動級的 AB 類輸出電阻" type="exercise" source="Sedra/Smith 8e p.931 (PDF 961), Problem 12.28" topic="AB 類電路偏壓">

**中文題幹：** 求 Fig. P12.27 中 AB 類輸出級的輸出電阻 $R_{\text{out}}$ 表示式（忽略 $D_1, D_2$ 小訊號電阻，並假設供應 $I_{\text{BIAS}}$ 的電流源輸出電阻為 $R_{\text{BIAS}}$；$Q_N, Q_P$ 等效為單一電晶體 $r_\pi = r_{\pi N} \parallel r_{\pi P}$、$r_e = r_{eN} \parallel r_{eP}$、$g_m = g_{mN} + g_{mP}$）。

**Original (EN):** 12.28 Find an expression for the output resistance $R_{\text{out}}$ of the class AB output stage in Fig. P12.27. Toward that end, neglect the small-signal resistance of each of $D_1$ and $D_2$ and assume the current source supplying $I_{\text{BIAS}}$ has an output resistance $R_{\text{BIAS}}$. Transistors $Q_N$ and $Q_P$ are equivalent to a single transistor with $r_\pi = r_{\pi N} \parallel r_{\pi P}$, $r_e = r_{eN} \parallel r_{eP}$, and $g_m = g_{mN} + g_{mP}$.

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-29" title="Problem 12.29｜熱失控與熱耦合失效分析" type="exercise" source="Sedra/Smith 8e p.931–932 (PDF 961–962), Problem 12.29" topic="AB 類電路偏壓">

**中文題幹：** Fig. 12.13 二極體偏壓 AB 類輸出級使用與輸出電晶體面積相同的二極體。在室溫 $20^\circ\text{C}$ 下 $I_Q = 1\,\text{mA}$ 且 $|V_{BB}| = 0.6\,\text{V}$。因製造疏失遺漏了輸出與偏壓元件間的熱耦合，導致輸出電晶體升溫至 $70^\circ\text{C}$ 而偏壓元件維持 $20^\circ\text{C}$。考量 $I_S$ 每 $^\circ\text{C}$ 增加約 $14\%$ 且 $V_T = kT/q$ 隨溫度變化（假設 $\beta_N$ 不變），求新的 $I_Q$ 值。若電源為 $\pm 20\,\text{V}$，額外耗散多少功率？若每瓦額外功耗再使溫度上升 $10^\circ\text{C}$，造成的額外溫升與電流增加為何？

**Original (EN):** **12.29 A class AB output stage using a two-diode bias network as shown in Fig. 12.13 utilizes diodes having the same junction area as the output transistors. At a room temperature of about $20^\circ\text{C}$ the quiescent current is $1\,\text{mA}$ and $|V_{BE}| = 0.6\,\text{V}$. Through a manufacturing error, the thermal coupling between the output transistors and the biasing diode-connected transistors is omitted. After some output activity, the output devices heat up to $70^\circ\text{C}$ while the biasing devices remain at $20^\circ\text{C}$. Thus, while the $V_{BB}$ of each device remains unchanged, the quiescent current in the output devices increases. To calculate the new current value, recall that there are two effects: $I_S$ increases by about $14\%/^\circ\text{C}$ and $V_T = kT/q$ changes, where $T = 273^\circ + \text{temperature in }^\circ\text{C}$, and $V_T = 25\,\text{mV}$ only at $20^\circ\text{C}$. However, you may assume that $\beta_N$ remains almost constant. This assumption is based on the fact that $\beta$ increases with temperature but decreases with current. What is the new value of $I_Q$? If the power supply is $\pm 20\,\text{V}$, what additional power is dissipated? If thermal runaway occurs, and the temperature of the output transistors increases by $10^\circ\text{C}$ for every watt of additional power dissipation, what additional temperature rise and current increase result?

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-30" title="Problem 12.30｜200-mA 峰值電流之 V_BE 倍增器設計" type="exercise" source="Sedra/Smith 8e p.932 (PDF 962), Problem 12.30" topic="AB 類電路偏壓">

**中文題幹：** 針對峰值正輸出電流 $200\,\text{mA}$ 的情境重做 Example 12.6，採用相同的安全係數設計方法，列出選用的 $R_1$ 與 $R_2$ 值。

**Original (EN):** D 12.30 Repeat Example 12.6 for the situation in which the peak positive output current is $200\,\text{mA}$. Use the same general approach to safety margins. What are the values of $R_1$ and $R_2$ you have chosen?

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-31" title="Problem 12.31｜V_BE 倍增器端電壓對電流變化" type="exercise" source="Sedra/Smith 8e p.932 (PDF 962), Problem 12.31" topic="AB 類電路偏壓">

**中文題幹：** 一個使用相等電阻的 $V_{BE}$ 倍增器設計於標稱端電流 $1\,\text{mA}$ 下工作，其中一半電流流過偏壓電阻網路（初始假設 $\beta = \infty$，在 $1\,\text{mA}$ 時 $V_{BE} = 0.7\,\text{V}$）。 (a) 求所需電阻值與端電壓。 (b) 當端電流增至 $2\,\text{mA}$ 時求端電壓（$\beta = \infty$）。 (c) 端電流增至 $20\,\text{mA}$ 時重複 (b)。 (d) 改採較實際的 $\beta = 100$ 重複 (c)。

**Original (EN):** **12.31 A $V_{BE}$ multiplier is designed with equal resistances for nominal operation at a terminal current of $1\,\text{mA}$, with half the current flowing in the bias network. The initial design is based on $\beta = \infty$ and $V_{BE} = 0.7\,\text{V}$ at $1\,\text{mA}$. (a) Find the required resistor values and the terminal voltage. (b) Find the terminal voltage that results when the terminal current increases to $2\,\text{mA}$. Assume $\beta = \infty$. (c) Repeat (b) for the case the terminal current becomes $20\,\text{mA}$. (d) Repeat (c) using the more realistic value of $\beta = 100$.

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-32" title="Problem 12.32｜V_BE 倍增器增量電阻推導" type="exercise" source="Sedra/Smith 8e p.932 (PDF 962), Problem 12.32" topic="AB 類電路偏壓">

**中文題幹：** 以 hybrid-$\pi$ 小訊號模型（忽略 $r_o$）取代 $V_{BE}$ 倍增器中的電晶體，證明兩端點間增量電阻為 $r = \dfrac{r_\pi + (R_1 \parallel R_2)}{1 + g_m (R_1 \parallel R_2)} \cdot \dfrac{R_1 + R_2}{R_1}$。針對 $R_1 = R_2 = 1.2\,\text{k}\Omega$、$I_C = 1\,\text{mA}$、$\beta = 100$ 計算 $r$。

**Original (EN):** *12.32 By replacing the transistor in the $V_{BE}$ multiplier by its hybrid-$\pi$ small-signal model (with $r_o$ neglected), show that the incremental resistance between the two terminals of the multiplier is given by $r = \dfrac{R_1 + R_2}{R_1} \dfrac{r_\pi + (R_1 \parallel R_2)}{1 + g_m(R_1 \parallel R_2)}$. Evaluate $r$ for the case $R_1 = R_2 = 1.2\,\text{k}\Omega$, with the transistor operating at $I_C = 1\,\text{mA}$ and having $\beta = 100$.

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-33" title="Problem 12.33｜Fig. 12.16 電路輸入電流計算" type="exercise" source="Sedra/Smith 8e p.932 (PDF 962), Problem 12.33" topic="AB 類電路偏壓">

**中文題幹：** 利用 Exercise 12.9 的解答，求 Fig. 12.16 電路在 $v_I = 0$ 與 $\pm 10\,\text{V}$、負載為無窮大與 $100\,\Omega$ 時的輸入電流。

**Original (EN):** 12.33 Use the results given in the answer to Exercise 12.9 to determine the input current of the circuit in Fig. 12.16 for $v_I = 0$ and $\pm 10\,\text{V}$ with infinite and $100\text{-}\Omega$ loads.

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-34" title="Problem 12.34｜Fig. 12.16 輸出電阻推導" type="exercise" source="Sedra/Smith 8e p.932 (PDF 962), Problem 12.34" topic="AB 類電路偏壓">

**中文題幹：** 假設上下兩半電路完全匹配，證明 Fig. 12.16 電路在 $v_I = 0$ 附近由零內阻訊號源驅動時的輸出電阻為 $R_{\text{out}} = \frac{1}{2}[r_{e3} + R_3 + (r_{e1} + R_1)/(\beta_3 + 1)]$。

**Original (EN):** 12.34 For the circuit in Fig. 12.16, operated near $v_I = 0$ and fed with a signal source having zero resistance, show that the output resistance is given by $R_{\text{out}} = \frac{1}{2}\left[r_{e3} + R_3 + (r_{e1} + R_1)/(\beta_3 + 1)\right]$. Assume that the top and bottom halves of the circuit are perfectly matched.

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-35" title="Problem 12.35｜雙層射極隨耦器 AB 類設計" type="exercise" source="Sedra/Smith 8e p.932 (PDF 962), Problem 12.35" topic="AB 類電路偏壓">

**中文題幹：** 考慮 Fig. 12.16 電路，$Q_1, Q_2$ 匹配，$Q_3, Q_4$ 匹配且接面面積為前者的 3 倍，$R_3 = R_4$。設 $V_{CC} = 10\,\text{V}$，求 $R_1$ 至 $R_4$ 使 $Q_3$（與 $Q_4$）在 $v_I = \pm 5\,\text{V}$ 時能提供至少 $10\,\text{mA}$ 基極電流，且 $Q_1, Q_2$ 電流變動倍率至多 2 倍。$Q_3$ 靜態電流為 $40\,\text{mA}$，$\beta_{1,2} \ge 150$、$\beta_{3,4} \ge 50$，$Q_1, Q_2$ 在 $10\,\text{mA}$ 時 $|V_{BE}| = 0.7\,\text{V}$。估計 $v_I = 0$ 附近由零內阻訊號源驅動時的輸出電阻，並求 $v_I = +1\,\text{V}$、負載 $2\,\Omega$ 時的輸出電壓。

**Original (EN):** D ***12.35 Consider the circuit of Fig. 12.16 in which $Q_1$ and $Q_2$ are matched, and $Q_3$ and $Q_4$ are matched but have three times the junction area of the others. Resistors $R_3$ and $R_4$ also are matched. For $V_{CC} = 10\,\text{V}$, find values for resistors $R_1$ through $R_4$ that allow for a base current of at least $10\,\text{mA}$ in $Q_3$ (and $Q_4$) at $v_I = +5\,\text{V}$ ($v_I = -5\,\text{V}$), when a load demands it, with at most a 2-to-1 variation in currents in $Q_1$ (and $Q_2$). The quiescent current in $Q_3$ is to be $40\,\text{mA}$. Let $\beta_{1,2} \ge 150$ and $\beta_{3,4} \ge 50$. For input voltages around $0\,\text{V}$, estimate the output resistance of the overall follower driven by a source having zero resistance. For an input voltage of $+1\,\text{V}$ and a load resistance of $2\,\Omega$, what output voltage results? $Q_1$ and $Q_2$ have $|V_{BE}|$ of $0.7\,\text{V}$ at a current of $10\,\text{mA}$.

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-36" title="Problem 12.36｜AB 類半電路對稱分析" type="exercise" source="Sedra/Smith 8e p.932 (PDF 962), Problem 12.36" topic="AB 類電路偏壓">

**中文題幹：** Fig. P12.36 為 Fig. 12.16 AB 類電路的變形，所有四顆電晶體匹配且 $\beta = 100$，但 $Q_{3,4}$ 射極面積為 $Q_{1,2}$ 的 10 倍。 (a) 当 $v_I = 0$ 時求 $Q_3, Q_4$ 靜態電流、輸入電流 $i_I$ 與輸出電壓 $v_O$。 (b) 利用半電路對稱性（負載為 $2R_L$、所得輸入/輸出電阻分別為 $2R_{\text{in}}$ 與 $2R_{\text{out}}$），求 $R_{\text{in}}$、$v_o/v_i$ 與 $R_{\text{out}}$（假設訊號源內阻為零）。

**Original (EN):** 12.36 Figure P12.36 shows a variant of the class AB circuit of Fig. 12.16. Assume that all four transistors are matched with $\beta = 100$ except that the emitter area of $Q_{3,4}$ is $10$ times that of $Q_{1,2}$. (a) For $v_I = 0$, find the quiescent current in $Q_3$ and $Q_4$, the input current $i_I$, and the output voltage $v_O$. (b) Since the circuit has perfect symmetry, the small-signal performance around $v_I = 0$ can be determined by considering either the top or bottom half of the circuit only. In this case, the load on the half-circuit must be $2R_L$, the input resistance found is $2R_{\text{in}}$, and the output resistance found is $2R_{\text{out}}$. Using this approach, find $R_{\text{in}}$, $v_o/v_i$, and $R_{\text{out}}$ (assuming that the circuit is fed with a zero-resistance source).

![Figure P12.36 AB 類變形電路](../assets/images/ch12-fig-p12-36.png)

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-37" title="Problem 12.37｜達靈頓複合電晶體特性證明" type="exercise" source="Sedra/Smith 8e p.933 (PDF 963), Problem 12.37" topic="AB 類電路偏壓">

**中文題幹：** 對 Fig. 12.17 的達靈頓（Darlington）組態，證明當 $\beta_1 \gg 1$ 且 $\beta_2 \gg 1$ 時： (a) 等效複合 $\beta \simeq \beta_1\beta_2$； (b) 若複合電流為 $I_C$，則 $I_{C2} \simeq I_C$ 且 $I_{C1} \simeq I_C/\beta_2$； (c) $V_{BE} \simeq 2V_T\ln(I_C/I_S) - V_T\ln(\beta_2)$； (d) 等效 $r_\pi \simeq 2\beta_1\beta_2(V_T/I_C)$； (e) 等效 $g_m \simeq I_C/(2V_T)$。

**Original (EN):** 12.37 For the Darlington configuration shown in Fig. 12.17, show that for $\beta_1 \gg 1$ and $\beta_2 \gg 1$: (a) The equivalent composite transistor has $\beta \simeq \beta_1\beta_2$. (b) If the composite transistor is operated at a current $I_C$, then $Q_2$ will be operating at a collector current approximately equal to $I_C$, and $Q_1$ will be operating at a collector current approximately equal to $I_C/\beta_2$. (c) The composite transistor has a base-emitter voltage $V_{BE} \simeq 2V_T\ln(I_C/I_S) - V_T\ln(\beta_2)$, where $I_S$ is the saturation current of each of $Q_1$ and $Q_2$. (d) The composite transistor has an equivalent $r_\pi \simeq 2\beta_1\beta_2(V_T/I_C)$. (e) The composite transistor has an equivalent $g_m \simeq I_C/(2V_T)$.

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-38" title="Problem 12.38｜達靈頓放大器直流與小訊號分析" type="exercise" source="Sedra/Smith 8e p.933 (PDF 963), Problem 12.38" topic="AB 類電路偏壓">

**中文題幹：** Fig. P12.38 中電晶體的 $V_{BE} = 0.7\,\text{V}$、$\beta = 100$。 (a) 求 $Q_1, Q_2$ 的直流集極電流。 (b) 求輸入訊號 $v_i$ 造成的小訊號電流 $i_c$ 及電壓增益 $v_o/v_i$。 (c) 求輸入電阻 $R_{\text{in}}$。

**Original (EN):** *12.38 For the circuit in Fig. P12.38 in which the transistors have $V_{BE} = 0.7\,\text{V}$ and $\beta = 100$: (a) Find the dc collector current for each of $Q_1$ and $Q_2$. (b) Find the small-signal current $i_c$ that results from an input signal $v_i$, and hence find the voltage gain $v_o/v_i$. (c) Find the input resistance $R_{\text{in}}$.

![Figure P12.38 達靈頓放大器電路](../assets/images/ch12-fig-p12-38.png)

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-39" title="Problem 12.39｜複合 NPN-PNP 射極隨耦器分析" type="exercise" source="Sedra/Smith 8e p.933 (PDF 963), Problem 12.39" topic="AB 類電路偏壓">

**中文題幹：** Fig. P12.39 中 BJT 參數為 $\beta_P = 10$、$\beta_N = 100$、$|V_{BE}| = 0.7\,\text{V}$ 與 $|V_A| = 100\,\text{V}$。 (a) 求各電晶體直流集極電流與 $V_C$。 (b) 以 hybrid-$\pi$ 模型取代 BJT，證明 $\dfrac{v_o}{v_i} \simeq \dfrac{1}{1 + \frac{r_{e1}}{r_{o2}} + \frac{r_{e1}}{(\beta_2+1)(R_B \parallel R_F)}}$。 (c) 求 $v_o/v_i$ 與 $R_{\text{in}}$ 數值。

**Original (EN):** SIM **12.39 The BJTs in the circuit of Fig. P12.39 have $\beta_P = 10$, $\beta_N = 100$, $|V_{BE}| = 0.7\,\text{V}$, and $|V_A| = 100\,\text{V}$. (a) Find the dc collector current of each transistor and the value of $V_C$. (b) Replacing each BJT with its hybrid-$\pi$ model, show that $\dfrac{v_o}{v_i} \simeq \dfrac{1}{1 + \frac{r_{e1}}{r_{o2}} + \frac{r_{e1}}{(\beta_2+1)(R_B \parallel R_F)}}$. (c) Find the values of $v_o/v_i$ and $R_{\text{in}}$.

![Figure P12.39 複合隨耦器電路](../assets/images/ch12-fig-p12-39.png)

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-40" title="Problem 12.40｜複合電晶體 AB 類輸出級設計" type="exercise" source="Sedra/Smith 8e p.933 (PDF 963), Problem 12.40" topic="AB 類電路偏壓">

**中文題幹：** 考慮 Fig. 12.19 的複合電晶體 AB 類輸出級：$Q_2, Q_4$ 匹配（$10\,\text{mA}$ 時 $V_{BE} = 0.7\,\text{V}$、$\beta = 100$）；$Q_1, Q_5$ 在 $1\,\text{mA}$ 時 $V_{BE} = 0.7\,\text{V}$、$\beta = 100$；$Q_3$ 在 $1\,\text{mA}$ 時 $V_{EB} = 0.7\,\text{V}$、$\beta = 10$。使用 $V_{CC} = 15\,\text{V}$ 設計 $Q_2, Q_4$ 靜態電流為 $1\,\text{mA}$、$I_{\text{BIAS}}$ 為 $Q_1$ 待機基極電流的 100 倍、$Q_5$ 電流為相關電阻電流的 9 倍。求 $1\text{-k}\Omega$ 負載下產生 $\pm 10\,\text{V}$ 輸出所需的輸入電壓。

**Original (EN):** D **12.40 Consider the compound-transistor class AB output stage shown in Fig. 12.19 in which $Q_2$ and $Q_4$ are matched transistors with $V_{BE} = 0.7\,\text{V}$ at $10\,\text{mA}$ and $\beta = 100$, $Q_1$ and $Q_5$ have $V_{BE} = 0.7\,\text{V}$ at $1\text{-mA}$ currents and $\beta = 100$, and $Q_3$ has $V_{EB} = 0.7\,\text{V}$ at a $1\text{-mA}$ current and $\beta = 10$. Design the circuit for a quiescent current of $1\,\text{mA}$ in $Q_2$ and $Q_4$, $I_{\text{BIAS}}$ that is $100$ times the standby base current in $Q_1$, and a current in $Q_5$ that is nine times that in the associated resistors. Find the values of the input voltage required to produce outputs of $\pm 10\,\text{V}$ for a $1\text{-k}\Omega$ load. Use $V_{CC}$ of $15\,\text{V}$.

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-41" title="Problem 12.41｜G 類（Class G）雙電源輸出級分析" type="exercise" source="Sedra/Smith 8e p.933–934 (PDF 963–964), Problem 12.41" topic="AB 類電路偏壓">

**中文題幹：** Fig. P12.41 顯示 G 類（class G）輸出級，除正常電源 $\pm V_{CC1}$ 外還配置較高電源 $\pm V_{CC2}$。設 $V_{CC1} = 35\,\text{V}$、$V_{CC2} = 70\,\text{V}$、$V_{Z1} = 3.3\,\text{V}$、$V_{BE}$ 倍增器電壓 $V_{BB} = 1.2\,\text{V}$。 (a) 求 $Q_3$ 導通時 $v_I$ 的正臨界值。 (b) 若 $95\%$ 時間 $v_I$ 在 $30\,\text{V}$ 附近、僅 $5\%$ 時間在 $65\,\text{V}$ 附近，利用 Eq. (12.19) 估算電晶體平均功耗 $P_D$，並與採用固定 $\pm 70\,\text{V}$ 電源的 AB 類輸出級比較。

**Original (EN):** *12.41 Figure P12.41 shows a variant on the class AB amplifier known as class G. Here, in addition to the normal power supply $\pm V_{CC1}$, the circuit is equipped with a higher voltage supply $\pm V_{CC2}$. The latter supply is utilized only infrequently. Let $V_{CC1} = 35\,\text{V}$, $V_{CC2} = 70\,\text{V}$, $V_{Z1} = 3.3\,\text{V}$, and the voltage of the $V_{BE}$ multiplier $V_{BB} = 1.2\,\text{V}$. (a) Find the positive threshold value of $v_I$ at which $Q_3$ is turned on. (b) If for $95\%$ of the time $v_I$ is in the vicinity of $30\,\text{V}$ and only $5\%$ of the time it is in the vicinity of $65\,\text{V}$, use Eq. (12.19) to estimate the average power dissipated in the transistors, $P_D$. Compare to the value of $P_D$ dissipated in a class AB stage operated from a $\pm 70\,\text{V}$ supply.

![Figure P12.41 G 類雙電源輸出級](../assets/images/ch12-fig-p12-41.png)

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-42" title="Problem 12.42｜AB 類輸出短路保護電阻設計" type="exercise" source="Sedra/Smith 8e p.934 (PDF 964), Problem 12.42" topic="AB 類電路偏壓">

**中文題幹：** Fig. P12.42 顯示具短路保護功能的 AB 類輸出級。求使輸出電流達 $100\,\text{mA}$ 時 $Q_5$ 導通並吸收全部 $2\text{-mA}$ 偏壓電流（奪走 $Q_1$ 基極電流）所需的 $R_{E1}$。對 $Q_5$ 設 $I_S = 10^{-14}\,\text{A}$；若正常峰值輸出電流為 $60\,\text{mA}$，求 $R_{E1}$ 跨壓與 $Q_5$ 集極電流。

**Original (EN):** 12.42 Figure P12.42 shows a class AB output stage equipped with protection against the effect of short-circuiting the output while the stage is sourcing current. Find the value of $R_{E1}$ that causes $Q_5$ to turn on and absorb all of the $2\text{-mA}$ bias current when the output current being sourced reaches $100\,\text{mA}$, robbing $Q_1$ of its base current. For $Q_5$, $I_S = 10^{-14}\,\text{A}$. If the normal peak output current is $60\,\text{mA}$, find the voltage drop across $R_{E1}$ and the collector current of $Q_5$.

![Figure P12.42 AB 類短路保護電路](../assets/images/ch12-fig-p12-42.png)

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-43" title="Problem 12.43｜不串接於輸出端的限流保護設計" type="exercise" source="Sedra/Smith 8e p.934 (PDF 964), Problem 12.43" topic="AB 類電路偏壓">

**中文題幹：** Fig. P12.43 電路在短路或異常時限制 $Q_3$ 的輸出電流，且優點是感測電阻 $R$ 不直接位於輸出路徑。求使輸出電流達 $150\,\text{mA}$ 時 $Q_5$ 導通並吸收全部 $I_{\text{BIAS}} = 2\,\text{mA}$ 所需的 $R$。對 $Q_5$ 設 $I_S = 10^{-14}\,\text{A}$；若正常峰值輸出電流為 $75\,\text{mA}$，求 $R$ 跨壓與 $Q_5$ 集極電流。

**Original (EN):** D 12.43 The circuit shown in Fig. P12.43 limits the output current from $Q_3$ in the event of a short circuit or other mishap. It has the advantage that the current-sensing resistor $R$ does not appear directly at the output. Find the value of $R$ that causes $Q_5$ to turn on and absorb all of $I_{\text{BIAS}} = 2\,\text{mA}$, when the current being sourced reaches $150\,\text{mA}$. For $Q_5$, $I_S = 10^{-14}\,\text{A}$. If the normal peak output current is $75\,\text{mA}$, find the voltage drop across $R$ and the collector current in $Q_5$.

![Figure P12.43 改良型限流保護電路](../assets/images/ch12-fig-p12-43.png)

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-44" title="Problem 12.44｜CMOS 源極隨耦器輸出級分析" type="exercise" source="Sedra/Smith 8e p.934 (PDF 964), Problem 12.44" topic="CMOS 輸出級">

**中文題幹：** 對 Fig. 12.20 的源極隨耦器，假設 $V_{DD} = V_{SS} = 2.5\,\text{V}$、所有電晶體 $k_n = 50\,\text{mA/V}^2$ 與 $V_{tn} = 0.5\,\text{V}$。若 $I = 15\,\text{mA}$ 且 $R_L = 150\,\Omega$，求 $v_O = +1, 0, -1\,\text{V}$ 時的 $i_{D1}, v_I$ 與增量增益。

**Original (EN):** 12.44 For the source follower in Fig. 12.20, assume $V_{DD} = V_{SS} = 2.5\,\text{V}$ with all transistors having $k_n = 50\,\text{mA/V}^2$ and $V_{tn} = 0.5\,\text{V}$. If $I = 15\,\text{mA}$ and $R_L = 150\,\Omega$, find the drain current $i_{D1}$, input voltage $v_I$, and incremental gain corresponding to $v_O = +1\,\text{V}$, $0\,\text{V}$, and $-1\,\text{V}$.

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-45" title="Problem 12.45｜5-Ω 輸出電阻偏壓電流比較" type="exercise" source="Sedra/Smith 8e p.934–935 (PDF 964–965), Problem 12.45" topic="CMOS 輸出級">

**中文題幹：** 假設 $V_{OV1} = 350\,\text{mV}$，Fig. 12.20 在空載時需多大的偏壓電流 $I$ 才能確保輸出電阻僅為 $5\,\Omega$？將此電流與 Fig. 12.3 射極隨耦器達成相同輸出電阻所需的電流比較。

**Original (EN):** 12.45 What bias current $I$ is required in Fig. 12.20 to ensure that the output resistance is only $5\,\Omega$ with no load current, assuming $V_{OV1} = 350\,\text{mV}$? Compare this to the current $I$ required to achieve the same output resistance for the emitter follower in Fig. 12.3.

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-46" title="Problem 12.46｜CMOS AB 類輸出級電壓擺幅" type="exercise" source="Sedra/Smith 8e p.935 (PDF 965), Problem 12.46" topic="CMOS 輸出級">

**中文題幹：** Fig. 12.23 的 AB 類輸出級使用兩顆匹配電晶體 $k_n = k_p = 250\,\text{mA/V}^2$ 與 $\pm 2.5\text{-V}$ 電源。若須提供 $\pm 20\,\text{mA}$ 最大電流且保持 $Q_N, Q_P$ 在飽和區，輸出電壓擺幅為何？

**Original (EN):** 12.46 The class AB output stage in Fig. 12.23 utilizes two matched transistors with $k_n = k_p = 250\,\text{mA/V}^2$ and is operated from $\pm 2.5\text{-V}$ power supplies. If the stage is required to supply a maximum current of $\pm 20\,\text{mA}$ while keeping $Q_N$ and $Q_P$ in saturation, what is the output voltage swing realized?

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-47" title="Problem 12.47｜CMOS AB 類靜態輸出電阻" type="exercise" source="Sedra/Smith 8e p.935 (PDF 965), Problem 12.47" topic="CMOS 輸出級">

**中文題幹：** Fig. 12.23 的 CMOS 輸出級靜態電流為 $I_Q = 1\,\text{mA}$，靜態點 $|V_{OV}| = 0.2\,\text{V}$ 且 $\mu = 5$。求靜態點處的輸出電阻。

**Original (EN):** 12.47 For the CMOS output stage of Fig. 12.23 with $I_Q = 1\,\text{mA}$, $|V_{OV}| = 0.2\,\text{V}$ for each of $Q_P$ and $Q_N$ at the quiescent point, and $\mu = 5$, find the output resistance at the quiescent point.

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-48" title="Problem 12.48｜CMOS AB 類增益誤差分析" type="exercise" source="Sedra/Smith 8e p.935 (PDF 965), Problem 12.48" topic="CMOS 輸出級">

**中文題幹：** (a) 證明對 Fig. 12.23 的 CMOS 輸出級（假設 $R_{\text{out}} \ll R_L$），增益與 1 的偏差為 $|\text{Gain error}| \simeq \dfrac{R_{\text{out}}}{R_L}$。 (b) 若驅動 $200\text{-}\Omega$ 負載且要求增益誤差小於 $3\%$（設 $I_Q = 2\,\text{mA}$、$\mu = 5$），求 $Q_P$ 與 $Q_N$ 的過驅動電壓應為何？

**Original (EN):** 12.48 (a) Show that for the CMOS output stage of Fig. 12.23, assuming $R_{\text{out}} \ll R_L$, the deviation of the gain from unity is $|\text{Gain error}| \simeq \dfrac{R_{\text{out}}}{R_L}$. (b) For a stage that drives a load resistance of $200\,\Omega$ with a gain error of less than $3\%$, find the overdrive voltage at which $Q_P$ and $Q_N$ should be operated. Let $I_Q = 2\,\text{mA}$ and $\mu = 5$.

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-49" title="Problem 12.49｜CMOS AB 類電晶體截止條件" type="exercise" source="Sedra/Smith 8e p.935 (PDF 965), Problem 12.49" topic="CMOS 輸出級">

**中文題幹：** 證明在 CMOS AB 類共源極輸出級（Fig. 12.23）中，當 $v_O = 4I_Q R_L$ 時 $Q_N$ 截止，當 $v_O = -4I_Q R_L$ 時 $Q_P$ 截止（即 $|i_L|$ 達到 $4I_Q$ 時其中一顆電晶體截止）。

**Original (EN):** 12.49 Show that in the CMOS class AB common-source output stage (Fig. 12.23), $Q_N$ turns off when $v_O = 4I_Q R_L$ and $Q_P$ turns off when $v_O = -4I_Q R_L$. This is equivalent to saying that one of the transistors turns off when $|i_L|$ reaches $4I_Q$.

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-50" title="Problem 12.50｜50-Ω 負載 CMOS AB 類輸出級設計" type="exercise" source="Sedra/Smith 8e p.935 (PDF 965), Problem 12.50" topic="CMOS 輸出級">

**中文題幹：** 設計 Fig. 12.23 電路驅動 $50\text{-}\Omega$ 負載且靜態輸出電阻為 $2.5\,\Omega$，操作點為 $I_Q = 1.5\,\text{mA}$、$|V_{OV}| = 0.15\,\text{V}$。製程參數為 $k'_n = 250\,\mu\text{A/V}^2$、$k'_p = 100\,\mu\text{A/V}^2$、$V_{tn} = -V_{tp} = 0.5\,\text{V}$、$V_{DD} = V_{SS} = 2.5\,\text{V}$。求：(a) $Q_N, Q_P$ 的 $(W/L)$；(b) 所需的 $\mu$；(c) 預期增益誤差；(d) 靜態下各誤差放大器輸出的直流電壓；(e) $Q_P$ 與 $Q_N$ 分別提供全部負載電流時的 $v_O$；(f) $v_O$ 的線性操作範圍。

**Original (EN):** D *12.50 Design the circuit of Fig. 12.23 to drive a load resistance of $50\,\Omega$ while exhibiting an output resistance, around the quiescent point, of $2.5\,\Omega$. Operate $Q_N$ and $Q_P$ at $I_Q = 1.5\,\text{mA}$ and $|V_{OV}| = 0.15\,\text{V}$. The technology utilized is specified to have $k'_n = 250\,\mu\text{A/V}^2$, $k'_p = 100\,\mu\text{A/V}^2$, $V_{tn} = -V_{tp} = 0.5\,\text{V}$, and $V_{DD} = V_{SS} = 2.5\,\text{V}$. (a) Specify $(W/L)$ for each of $Q_N$ and $Q_P$. (b) Specify the required value of $\mu$. (c) What is the expected error in the stage gain? (d) In the quiescent state, what dc voltage must appear at the output of each of the error amplifiers? (e) At what value of positive $v_O$ will $Q_P$ be supplying all the load current? Repeat for negative $v_O$ and $Q_N$ supplying all the load current. (f) What is the linear range of $v_O$?

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-51" title="Problem 12.51｜D 類 PWM 波形繪製" type="exercise" source="Sedra/Smith 8e p.935 (PDF 965), Problem 12.51" topic="CMOS 輸出級">

**中文題幹：** 繪製類似 Fig. 12.24(a) 的波形。設三角波 $v_T$ 峰值為 $\pm 10\,\text{V}$，$v_A$ 為峰值 $5\,\text{V}$ 的正弦波，$v_T$ 頻率為 $v_A$ 的 5 倍，比較器輸出電位為 $\pm 10\,\text{V}$。

**Original (EN):** 12.51 Sketch waveforms resembling those in Fig. 12.24(a). Let $v_T$ have $\pm 10\,\text{V}$ peaks and assume $v_A$ is a sine wave with $5\text{-V}$ peak amplitude. Let the frequency of $v_T$ be $5$ times that of $v_A$. The comparator output levels are $\pm 10\,\text{V}$.

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-52" title="Problem 12.52｜PWM 脈波平均值計算" type="exercise" source="Sedra/Smith 8e p.935 (PDF 965), Problem 12.52" topic="CMOS 輸出級">

**中文題幹：** 在 $\pm 10\,\text{V}$ 間擺盪且佔空比（duty ratio）為 $0.7$ 的脈波波形平均值為何？若佔空比改為 $0.3$，平均值變為多少？

**Original (EN):** 12.52 A pulse waveform swinging between $\pm 10\,\text{V}$ has a duty ratio of $0.7$. What is its average value? If the duty ratio is changed to $0.3$, what does the average value become?

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-53" title="Problem 12.53｜D 類放大器最大負載功率" type="exercise" source="Sedra/Smith 8e p.935 (PDF 965), Problem 12.53" topic="CMOS 輸出級">

**中文題幹：** 考慮 Fig. 12.24(b) 電路。若 $v_A$ 為正弦波，以 $V_{DD}$ 表示供給負載電阻 $R_L$ 的最大功率。

**Original (EN):** 12.53 Consider the circuit in Fig. 12.24(b). If $v_A$ is a sine wave, what is the maximum power supplied to a load of resistance $R_L$ in terms of $V_{DD}$?

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-54" title="Problem 12.54｜功率電晶體峰值功耗與安全規格" type="exercise" source="Sedra/Smith 8e p.935 (PDF 965), Problem 12.54" topic="功率電晶體">

**中文題幹：** Fig. 12.3 的射極隨耦器以 $V_{CC} = 10\,\text{V}$、$I = 200\,\text{mA}$ 驅動 $R_L = 50\,\Omega$ 負載，輸出在 $\pm 5\,\text{V}$ 間擺盪。求 $Q_1$ 與 $Q_2$ 各自的峰值功耗及對應的 $v_O$。若 $Q_1, Q_2$ 採用相同電晶體並留 2 倍安全係數，所需的最小 $I_{C\max}$ 與 $BV_{CEO}$ 規格為何？

**Original (EN):** 12.54 The emitter follower in Fig. 12.3 drives a load resistance $R_L = 50\,\Omega$ with an output ranging between $v_O = \pm 5\,\text{V}$. It operates with $V_{CC} = 10\,\text{V}$ and $I = 200\,\text{mA}$. What is the peak power dissipation in $Q_1$ and what is the corresponding output voltage $v_O$? What is the peak power dissipation in $Q_2$ and what is the corresponding $v_O$? If identical transistors are to be used for $Q_1$ and $Q_2$, what minimum specifications are required for $I_{C\max}$ and $BV_{CEO}$ allowing a factor-of-2 safety margin?

</PracticeCard>

<PracticeCard id="elec-ch12-problem-12-55" title="Problem 12.55｜功率 MOSFET 安全工作區（SOA）分析" type="exercise" source="Sedra/Smith 8e p.935 (PDF 965), Problem 12.55" topic="功率電晶體">

**中文題幹：** 某功率 MOSFET 規格為 $I_{D\max} = 5\,\text{A}$、$V_{DS\max} = 50\,\text{V}$ 與 $P_{D\max} = 50\,\text{W}$。 (a) 繪出安全工作區（SOA）邊界。 (b) 若接成 Fig. P12.55 的共源極組態，證明最大電流發生在 $V_{DS} = 0$、最大 $V_{DS}$ 發生在 $I_D = 0$、最大功耗發生在 $V_{DS} = V_{DD}/2$。 (c) 當 $V_{DD} = 40\,\text{V}$ 時，求使操作點始終位於 SOA 內的最小電阻 $R$，以及對應的 $I_{D\max}$ 與 $P_{D\max}$。 (d) 對 $V_{DD} = 30\,\text{V}$ 重複 (c)。 (e) 對 $V_{DD} = 15\,\text{V}$ 重複 (c)。

**Original (EN):** 12.55 A power MOSFET is specified to have $I_{D\max} = 5\,\text{A}$, $V_{DS\max} = 50\,\text{V}$, and $P_{D\max} = 50\,\text{W}$. (a) Sketch the SOA boundaries. (b) If the MOSFET is used in the common-source configuration as shown in Fig. P12.55, show that the maximum current occurs when $V_{DS} = 0$, the maximum $V_{DS}$ occurs when $I_D = 0$, and the maximum power dissipation occurs when $V_{DS} = V_{DD}/2$. (c) For $V_{DD} = 40\,\text{V}$, find the smallest resistance $R$ for which the operating point is always within the SOA. What are the corresponding values of $I_{D\max}$ and $P_{D\max}$? (d) Repeat (c) for $V_{DD} = 30\,\text{V}$. (e) Repeat (c) for $V_{DD} = 15\,\text{V}$.

![Figure P12.55 功率 MOSFET 共源極電路](../assets/images/ch12-fig-p12-55.png)

</PracticeCard>
