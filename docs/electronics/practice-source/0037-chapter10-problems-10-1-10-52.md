# Chapter 10 Problems (10.1–10.52)

> 來源：Sedra & Smith《Microelectronic Circuits》8e, Chapter 10（PDF p.795–801 / 印刷頁 p.765–771）。

<PracticeCard id="elec-ch10-problem-10-1" title="Problem 10.1｜NMOS 高頻模型參數計算" type="homework" source="Sedra/Smith 8e p.765 (PDF 795), Problem 10.1" topic="高頻電晶體模型">

**中文題幹：** 參考 Fig. 10.4(a) 的 MOSFET 高頻模型，計算操作於 $I_D = 200\,\mu\text{A}$、$V_{SB} = 0.35\,\text{V}$ 與 $V_{DS} = 0.7\,\text{V}$ 的 NMOS 模型參數。MOSFET 具 $W = 12\,\mu\text{m}$、$L = 0.3\,\mu\text{m}$、$t_{ox} = 4\,\text{nm}$、$\mu_n = 450\,\text{cm}^2/\text{V}\cdot\text{s}$、$\gamma = 0.5\,\text{V}^{1/2}$、$2\phi_f = 0.85\,\text{V}$、$\lambda = 0.1\,\text{V}^{-1}$、$V_0 = 0.9\,\text{V}$、$C_{sb0} = C_{db0} = 5\,\text{fF}$ 與 $L_{ov} = 0.03\,\mu\text{m}$。［回憶 $g_{mb} = \chi g_m$，其中 $\chi = \gamma/(2\sqrt{2\phi_f + V_{SB}})$，且 $\varepsilon_{ox} = 3.45\times 10^{-11}\,\text{F/m}$。］

**Original (EN):** 10.1 Refer to the MOSFET high-frequency model in Fig. 10.4(a). Evaluate the model parameters for an NMOS transistor operating at $I_D = 200\,\mu\text{A}$, $V_{SB} = 0.35\,\text{V}$, and $V_{DS} = 0.7\,\text{V}$. The MOSFET has $W = 12\,\mu\text{m}$, $L = 0.3\,\mu\text{m}$, $t_{ox} = 4\,\text{nm}$, $\mu_n = 450\,\text{cm}^2/\text{Vs}$, $\gamma = 0.5\,\text{V}^{1/2}$, $2\phi_f = 0.85\,\text{V}$, $\lambda = 0.1\,\text{V}^{-1}$, $V_0 = 0.9\,\text{V}$, $C_{sb0} = C_{db0} = 5\,\text{fF}$, and $L_{ov} = 0.03\,\mu\text{m}$. [Recall that $g_{mb} = \chi g_m$, where $\chi = \gamma/(2\sqrt{2\phi_f + V_{SB}})$, and that $\varepsilon_{ox} = 3.45 \times 10^{-11}\,\text{F/m}$.]

</PracticeCard>

<PracticeCard id="elec-ch10-problem-10-2" title="Problem 10.2｜MOSFET 單位增益頻率 fT 計算" type="homework" source="Sedra/Smith 8e p.765 (PDF 795), Problem 10.2" topic="高頻電晶體模型">

**中文題幹：** 求操作於 $I_D = 200\,\mu\text{A}$ 與 $V_{OV} = 0.2\,\text{V}$ 之 MOSFET 的 $f_T$，已知 $C_{gs} = 20\,\text{fF}$ 與 $C_{gd} = 5\,\text{fF}$。

**Original (EN):** 10.2 Find $f_T$ for a MOSFET operating at $I_D = 200\,\mu\text{A}$ and $V_{OV} = 0.2\,\text{V}$. The MOSFET has $C_{gs} = 20\,\text{fF}$ and $C_{gd} = 5\,\text{fF}$.

</PracticeCard>

<PracticeCard id="elec-ch10-problem-10-3" title="Problem 10.3｜MOSFET fT 與電流及尺寸關係式推導" type="homework" source="Sedra/Smith 8e p.765 (PDF 795), Problem 10.3" topic="高頻電晶體模型">

**中文題幹：** 從 MOSFET 的 $f_T = \dfrac{g_m}{2\pi(C_{gs}+C_{gd})}$ 出發，假設 $C_{gs} \gg C_{gd}$ 且 $C_{gs}$ 的重疊成分可忽略，證明 $f_T \simeq \dfrac{1.5}{\pi L}\sqrt{\dfrac{\mu_n I_D}{2 C_{ox} W L}}$。由此可見高 $f_T$ 需高電流與較小元件尺寸。

**Original (EN):** 10.3 Starting from the expression of $f_T$ for a MOSFET, $f_T = \dfrac{g_m}{2\pi(C_{gs} + C_{gd})}$, and making the approximation that $C_{gs} \gg C_{gd}$ and that the overlap component of $C_{gs}$ is negligibly small, show that $f_T \simeq \dfrac{1.5}{\pi L}\sqrt{\dfrac{\mu_n I_D}{2 C_{ox} W L}}$. Thus note that to obtain a high $f_T$ from a given device, it must be operated at a high current. Also note that faster operation is obtained from smaller devices.

</PracticeCard>

<PracticeCard id="elec-ch10-problem-10-4" title="Problem 10.4｜MOSFET fT 與過驅動電壓關係式推導" type="homework" source="Sedra/Smith 8e p.765 (PDF 795), Problem 10.4" topic="高頻電晶體模型">

**中文題幹：** 從 MOSFET 單位增益頻率 $f_T = \dfrac{g_m}{2\pi(C_{gs}+C_{gd})}$ 出發，假設 $C_{gs} \gg C_{gd}$ 且忽略 $C_{gs}$ 重疊電容，證明對 n 通道元件有 $f_T \simeq \dfrac{3\mu_n V_{OV}}{4\pi L^2}$。對 $L = 0.2\,\mu\text{m}$、$\mu_n = 450\,\text{cm}^2/\text{V}\cdot\text{s}$，計算 $V_{OV} = 0.1\,\text{V}$ 與 $0.2\,\text{V}$ 時的 $f_T$。

**Original (EN):** 10.4 Starting from the expression for the MOSFET unity-gain frequency, $f_T = \dfrac{g_m}{2\pi(C_{gs} + C_{gd})}$, and making the approximation that $C_{gs} \gg C_{gd}$ and that the overlap component of $C_{gs}$ is negligibly small, show that for an $n$-channel device $f_T \simeq \dfrac{3\mu_n V_{OV}}{4\pi L^2}$. Observe that for a given channel length, $f_T$ can be increased by operating the MOSFET at a higher overdrive voltage. Evaluate $f_T$ for devices with $L = 0.2\,\mu\text{m}$ operated at overdrive voltages of $0.1\,\text{V}$ and $0.2\,\text{V}$. Use $\mu_n = 450\,\text{cm}^2/\text{V}\cdot\text{s}$.

</PracticeCard>

<PracticeCard id="elec-ch10-problem-10-5" title="Problem 10.5｜0.13-μm CMOS 本質增益 A0 與 fT 權衡表" type="homework" source="Sedra/Smith 8e p.765 (PDF 795), Problem 10.5" topic="高頻電晶體模型">

**中文題幹：** 某 $0.13\text{-}\mu\text{m}$ CMOS 製程 n 通道電晶體具 $L_{ov} = 0.1L$、$\mu_n = 400\,\text{cm}^2/\text{V}\cdot\text{s}$ 與 $V'_A = 5\,\text{V/}\mu\text{m}$，操作於 $V_{OV} = 0.2\,\text{V}$。計算 $L = L_{\min}, 2L_{\min}, 3L_{\min}, 4L_{\min}, 5L_{\min}$ 時的本質增益 $A_0$ 與 $f_T$ 並以表格呈現。（提示：$f_T \simeq \dfrac{3\mu_n V_{OV}}{4\pi L^2}$。）

**Original (EN):** 10.5 Find the intrinsic gain $A_0$ and the unity-gain frequency $f_T$ of an $n$-channel transistor fabricated in a $0.13\text{-}\mu\text{m}$ CMOS process for which $L_{ov} = 0.1L$, $\mu_n = 400\,\text{cm}^2/\text{V}\cdot\text{s}$, and $V'_A = 5\,\text{V/}\mu\text{m}$. The device is operated at $V_{OV} = 0.2\,\text{V}$. Find $A_0$ and $f_T$ for devices with $L = L_{\min}, 2L_{\min}, 3L_{\min}, 4L_{\min}$, and $5L_{\min}$. Present your results in a table. (Hint: For $f_T$, use the approximate expression $f_T \simeq \dfrac{3\mu_n V_{OV}}{4\pi L^2}$.)

</PracticeCard>

<PracticeCard id="elec-ch10-problem-10-6" title="Problem 10.6｜BJT 單位增益頻率 fT 與 fβ 計算" type="homework" source="Sedra/Smith 8e p.765 (PDF 795), Problem 10.6" topic="高頻電晶體模型">

**中文題幹：** 某 BJT 操作於 $I_C = 0.5\,\text{mA}$ 時，$C_\mu = 0.5\,\text{pF}$、$C_\pi = 5\,\text{pF}$、$\beta_0 = 100$。求 $f_T$ 與 $f_\beta$。

**Original (EN):** 10.6 A particular BJT operating at $I_C = 0.5\,\text{mA}$ has $C_\mu = 0.5\,\text{pF}$, $C_\pi = 5\,\text{pF}$, and $\beta_0 = 100$. What are $f_T$ and $f_\beta$ for this situation?

</PracticeCard>

<PracticeCard id="elec-ch10-problem-10-7" title="Problem 10.7｜集極電流減半對 BJT fT 之影響" type="homework" source="Sedra/Smith 8e p.766 (PDF 796), Problem 10.7" topic="高頻電晶體模型">

**中文題幹：** 延續 Problem 10.6 之電晶體，其中 $C_\pi$ 包含相對固定的空乏層電容 $1\,\text{pF}$。若元件改操作於 $I_C = 0.25\,\text{mA}$，求新的 $f_T$。

**Original (EN):** 10.7 For the transistor described in Problem 10.6, $C_\pi$ includes a relatively constant depletion-layer capacitance of $1\,\text{pF}$. If the device is operated at $I_C = 0.25\,\text{mA}$, what does its $f_T$ become?

</PracticeCard>

<PracticeCard id="elec-ch10-problem-10-8" title="Problem 10.8｜npn 電晶體完整混合 π 模型與 fβ" type="homework" source="Sedra/Smith 8e p.766 (PDF 796), Problem 10.8" topic="高頻電晶體模型">

**中文題幹：** 一 npn 電晶體操作於 $I_C = 1\,\text{mA}$ 與 $V_{CB} = 2\,\text{V}$，已知 $\beta_0 = 100$、$V_A = 50\,\text{V}$、$\tau_F = 30\,\text{ps}$、$C_{je0} = 20\,\text{fF}$、$C_{\mu 0} = 30\,\text{fF}$、$V_{0c} = 0.75\,\text{V}$ 與 $m_{CBJ} = 0.5$。繪出完整混合 $\pi$ 模型並標明所有元件數值，同時求 $f_\beta$。

**Original (EN):** 10.8 An $npn$ transistor is operated at $I_C = 1\,\text{mA}$ and $V_{CB} = 2\,\text{V}$. It has $\beta_0 = 100$, $V_A = 50\,\text{V}$, $\tau_F = 30\,\text{ps}$, $C_{je0} = 20\,\text{fF}$, $C_{\mu 0} = 30\,\text{fF}$, $V_{0c} = 0.75\,\text{V}$, and $m_{CBJ} = 0.5$. Sketch the complete hybrid-$\pi$ model, and specify the values of all its components. Also, find $f_\beta$.

</PracticeCard>

<PracticeCard id="elec-ch10-problem-10-9" title="Problem 10.9｜由 50 MHz β 量測值反推 fT、τF 與 Cje" type="homework" source="Sedra/Smith 8e p.766 (PDF 796), Problem 10.9" topic="高頻電晶體模型">

**中文題幹：** 在 $50\,\text{MHz}$ 量測某 npn 電晶體的 $\beta$，得 $I_C = 0.2\,\text{mA}$ 時 $|\beta| = 10$，$I_C = 1.0\,\text{mA}$ 時 $|\beta| = 12$，且 $C_\mu = 0.1\,\text{pF}$。求兩電流下的 $f_T$，並求 $\tau_F$ 與 $C_{je}$。

**Original (EN):** 10.9 Measurement of $\beta$ of an $npn$ transistor at $50\,\text{MHz}$ shows that $|\beta| = 10$ at $I_C = 0.2\,\text{mA}$ and $12$ at $I_C = 1.0\,\text{mA}$. Furthermore, $C_\mu$ was measured and found to be $0.1\,\text{pF}$. Find $f_T$ at each of the two collector currents used. What must $\tau_F$ and $C_{je}$ be?

</PracticeCard>

<PracticeCard id="elec-ch10-problem-10-10" title="Problem 10.10｜由 fT 反推小幾何 BJT 之 Cπ、gm、rπ 與 fβ" type="homework" source="Sedra/Smith 8e p.766 (PDF 796), Problem 10.10" topic="高頻電晶體模型">

**中文題幹：** 某小幾何 BJT 操作於 $I_C = 0.5\,\text{mA}$ 時，$f_T = 12\,\text{GHz}$ 且 $C_\mu = 0.05\,\text{pF}$。求 $C_\pi$ 與 $g_m$；若 $\beta_0 = 120$，求 $r_\pi$ 與 $f_\beta$。

**Original (EN):** 10.10 A particular small-geometry BJT has $f_T$ of $12\,\text{GHz}$ and $C_\mu = 0.05\,\text{pF}$ when operated at $I_C = 0.5\,\text{mA}$. What is $C_\pi$ in this situation? Also, find $g_m$. For $\beta_0 = 120$, find $r_\pi$ and $f_\beta$.

</PracticeCard>

<PracticeCard id="elec-ch10-problem-10-11" title="Problem 10.11｜求 |β| 降至 50 之頻率與 fβ" type="homework" source="Sedra/Smith 8e p.766 (PDF 796), Problem 10.11" topic="高頻電晶體模型">

**中文題幹：** 某 BJT 單位增益頻寬為 $5\,\text{GHz}$、$\beta_0 = 200$。求 $|\beta|$ 降至 $50$ 時的頻率以及 $f_\beta$。

**Original (EN):** 10.11 For a BJT whose unity-gain bandwidth is $5\,\text{GHz}$ and $\beta_0 = 200$, at what frequency does the magnitude of $\beta$ become $50$? What is $f_\beta$?

</PracticeCard>

<PracticeCard id="elec-ch10-problem-10-12" title="Problem 10.12｜七組 BJT 高頻參數表格補全" type="homework" source="Sedra/Smith 8e p.766 (PDF 796), Problem 10.12" topic="高頻電晶體模型">

**中文題幹：** 依據 p.766 頂端表格（電晶體 (a)–(g)），利用 $I_C, r_e, g_m, r_\pi, \beta_0, f_T, C_\mu, C_\pi, f_\beta$ 之關係式補全所有空格： (a) $I_C=2\,\text{mA}, \beta_0=100, f_T=500\,\text{MHz}, C_\mu=2\,\text{pF}$；(b) $r_e=25\,\Omega, r_\pi=2\,\text{k}\Omega, C_\mu=10.7\,\text{pF}, f_\beta=4\,\text{MHz}$；(c) $r_\pi=2.5\,\text{k}\Omega, \beta_0=100, f_T=500\,\text{MHz}, C_\mu=10.7\,\text{pF}$；(d) $I_C=10\,\text{mA}, \beta_0=100, f_T=500\,\text{MHz}, C_\mu=2\,\text{pF}$；(e) $I_C=0.1\,\text{mA}, \beta_0=100, f_T=150\,\text{MHz}, C_\mu=2\,\text{pF}$；(f) $I_C=1\,\text{mA}, r_\pi=10\,\text{k}\Omega, f_T=500\,\text{MHz}, C_\mu=2\,\text{pF}$；(g) $f_T=800\,\text{MHz}, C_\mu=1\,\text{pF}, C_\pi=9\,\text{pF}, f_\beta=80\,\text{MHz}$。

**Original (EN):** *10.12 Complete the table entries at the top of this page for transistors (a) through (g), under the conditions indicated: (a) $I_C=2\,\text{mA}, \beta_0=100, f_T=500\,\text{MHz}, C_\mu=2\,\text{pF}$; (b) $r_e=25\,\Omega, r_\pi=2\,\text{k}\Omega, C_\mu=10.7\,\text{pF}, f_\beta=4\,\text{MHz}$; (c) $r_\pi=2.5\,\text{k}\Omega, \beta_0=100, f_T=500\,\text{MHz}, C_\mu=10.7\,\text{pF}$; (d) $I_C=10\,\text{mA}, \beta_0=100, f_T=500\,\text{MHz}, C_\mu=2\,\text{pF}$; (e) $I_C=0.1\,\text{mA}, \beta_0=100, f_T=150\,\text{MHz}, C_\mu=2\,\text{pF}$; (f) $I_C=1\,\text{mA}, r_\pi=10\,\text{k}\Omega, f_T=500\,\text{MHz}, C_\mu=2\,\text{pF}$; (g) $f_T=800\,\text{MHz}, C_\mu=1\,\text{pF}, C_\pi=9\,\text{pF}, f_\beta=80\,\text{MHz}$.

</PracticeCard>

<PracticeCard id="elec-ch10-problem-10-13" title="Problem 10.13｜多級放大器級間極點頻率計算" type="homework" source="Sedra/Smith 8e p.766 (PDF 796), Problem 10.13" topic="CS 與 CE 放大器高頻響應">

**中文題幹：** 某多級放大器第一級輸出電阻為 $10\,\text{k}\Omega$，第二級輸入阻抗主要由 $10\,\text{pF}$ 電容構成。求兩級互連產生的極點頻率。

**Original (EN):** 10.13 In a multistage amplifier, the output resistance of stage 1 is found to be $10\,\text{k}\Omega$. The succeeding stage, stage 2, has an input impedance that is mostly capacitive with a value of $10\,\text{pF}$. Find the frequency of the pole that arises as a result of the interconnection between these two amplifier stages.

</PracticeCard>

<PracticeCard id="elec-ch10-problem-10-14" title="Problem 10.14｜諾頓等效訊號源與輸入阻抗極點" type="homework" source="Sedra/Smith 8e p.766 (PDF 796), Problem 10.14" topic="CS 與 CE 放大器高頻響應">

**中文題幹：** 某訊號源諾頓等效電阻 $R_{\text{sig}} = 1\,\text{M}\Omega$，饋入輸入阻抗為 $1\,\text{M}\Omega$ 並聯 $0.1\,\text{pF}$ 的放大器。求此連接產生的極點頻率。

**Original (EN):** 10.14 A signal source modeled by its Norton's equivalent circuit has $R_{\text{sig}} = 1\,\text{M}\Omega$. It feeds an amplifier whose input impedance consists of a $1\text{-M}\Omega$ resistance in parallel with a $0.1\text{-pF}$ capacitance. Find the frequency of the pole that arises as a result of this connection.

</PracticeCard>

<PracticeCard id="elec-ch10-problem-10-15" title="Problem 10.15｜CS 放大器中頻增益、fH 與傳輸零點" type="homework" source="Sedra/Smith 8e p.766 (PDF 796), Problem 10.15" topic="CS 與 CE 放大器高頻響應">

**中文題幹：** 一共源極（CS）放大器由 $R_{\text{sig}} = 200\,\text{k}\Omega$ 訊號源驅動，負載電阻 $R_L = 20\,\text{k}\Omega$。MOSFET 操作於 $g_m = 4\,\text{mA/V}$、$r_o = 20\,\text{k}\Omega$，$C_{gs} = 25\,\text{fF}$、$C_{gd} = 5\,\text{fF}$。求中頻增益 $A_M$、3-dB 頻率 $f_H$ 與傳輸零點頻率 $f_Z$。

**Original (EN):** VE 10.1 10.15 A common-source amplifier is fed with a signal source having a resistance $R_{\text{sig}} = 200\,\text{k}\Omega$ and feeds a load resistance $R_L = 20\,\text{k}\Omega$. The MOSFET is operating at $g_m = 4\,\text{mA/V}$ and has $r_o = 20\,\text{k}\Omega$. The device capacitances are $C_{gs} = 25\,\text{fF}$ and $C_{gd} = 5\,\text{fF}$. Find the midband gain $A_M$, the 3-dB frequency $f_H$, and the frequency of the transmission zero.

</PracticeCard>

<PracticeCard id="elec-ch10-problem-10-16" title="Problem 10.16｜CS 放大器密勒輸入電容與訊號源電阻上限" type="homework" source="Sedra/Smith 8e p.766 (PDF 796), Problem 10.16" topic="CS 與 CE 放大器高頻響應">

**中文題幹：** 某 CS 放大器閘極至汲極中頻電壓增益（$-g_m R'_L$）為 $-29\,\text{V/V}$，NMOS 具 $C_{gs} = 1.0\,\text{pF}$ 與 $C_{gd} = 0.1\,\text{pF}$。求預期輸入電容。在什麼訊號源電阻範圍下 3-dB 頻率可超過 $2\,\text{MHz}$？

**Original (EN):** 10.16 In a particular common-source amplifier for which the midband voltage gain between gate and drain (i.e., $-g_m R'_L$) is $-29\,\text{V/V}$, the NMOS transistor has $C_{gs} = 1.0\,\text{pF}$ and $C_{gd} = 0.1\,\text{pF}$. What input capacitance would you expect? For what range of signal-source resistances can you expect the 3-dB frequency to exceed $2\,\text{MHz}$?

</PracticeCard>

<PracticeCard id="elec-ch10-problem-10-17" title="Problem 10.17｜理想電壓放大器回授電容之密勒近似與波德圖" type="homework" source="Sedra/Smith 8e p.766–767 (PDF 796–797), Problem 10.17" topic="CS 與 CE 放大器高頻響應">

**中文題幹：** Fig. P10.17 中的電壓放大器為理想（無限大輸入電阻、零輸出電阻）。 (a) 用密勒法以 $A$ 與 $C$ 表示輸入電容 $C_{\text{in}}$。 (b) 利用 $C_{\text{in}}$ 求轉移函數 $V_o(s)/V_{\text{sig}}(s)$。 (c) 若 $R_{\text{sig}} = 1\,\text{k}\Omega$，欲使直流增益 $40\,\text{dB}$、3-dB 頻率 $100\,\text{kHz}$，求 $A$ 與 $C$。 (d) 繪製增益波德圖並找出增益降為 1 的頻率。

**Original (EN):** D 10.17 In the circuit of Fig. P10.17, the voltage amplifier is ideal (i.e., it has an infinite input resistance and a zero output resistance). (a) Use the Miller approach to find an expression for the input capacitance $C_{\text{in}}$ in terms of $A$ and $C$. (b) Use the expression for $C_{\text{in}}$ to obtain the transfer function $V_o(s)/V_{\text{sig}}(s)$. (c) If $R_{\text{sig}} = 1\,\text{k}\Omega$, and the gain $V_o/V_{\text{sig}}$ is to have a dc value of $40\,\text{dB}$ and a 3-dB frequency of $100\,\text{kHz}$, find the values required for $A$ and $C$. (d) Sketch a Bode plot for the gain and use it to determine the frequency at which its magnitude reduces to unity.

![Figure P10.17 含回授電容之理想反相放大器](../assets/images/ch10-fig-p10-17.png)

</PracticeCard>

<PracticeCard id="elec-ch10-problem-10-18" title="Problem 10.18｜增益 -1000 V/V 放大器之密勒電容與頻寬" type="homework" source="Sedra/Smith 8e p.767 (PDF 797), Problem 10.18" topic="CS 與 CE 放大器高頻響應">

**中文題幹：** 一增益為 $-1000\,\text{V/V}$ 的理想電壓放大器在輸出與輸入間接有 $0.1\text{-pF}$ 電容。求輸入電容。若由 $R_{\text{sig}} = 10\,\text{k}\Omega$ 的電壓源驅動，求轉移函數 $V_o(s)/V_{\text{sig}}(s)$、3-dB 頻率 $f_H$ 與單位增益頻率 $f_t$。

**Original (EN):** 10.18 An ideal voltage amplifier having a voltage gain of $-1000\,\text{V/V}$ has a $0.1\text{-pF}$ capacitance connected between its output and input terminals. What is the input capacitance of the amplifier? If the amplifier is fed from a voltage source $V_{\text{sig}}$ having a resistance $R_{\text{sig}} = 10\,\text{k}\Omega$, find the transfer function $V_o/V_{\text{sig}}$ as a function of the complex-frequency variable $s$ and hence the 3-dB frequency $f_H$ and the unity-gain frequency $f_t$.

</PracticeCard>

<PracticeCard id="elec-ch10-problem-10-19" title="Problem 10.19｜CS 放大器增益頻寬積權衡設計" type="homework" source="Sedra/Smith 8e p.767 (PDF 797), Problem 10.19" topic="CS 與 CE 放大器高頻響應">

**中文題幹：** 設計一 CS 放大器，MOSFET 操作於 $g_m = 5\,\text{mA/V}$，$C_{gs} = 5\,\text{pF}$、$C_{gd} = 1\,\text{pF}$，訊號源電阻 $R_{\text{sig}} = 1\,\text{k}\Omega$。欲使上 3-dB 頻率至少達 $6\,\text{MHz}$，求最大允許 $R'_L$ 及對應中頻增益與增益頻寬積（GB）。若 $f_H$ 放寬為 $2\,\text{MHz}$，$A_M$ 與 GB 可達多少？

**Original (EN):** D 10.19 Design a CS amplifier for which the MOSFET is operated at $g_m = 5\,\text{mA/V}$ and has $C_{gs} = 5\,\text{pF}$ and $C_{gd} = 1\,\text{pF}$. The amplifier is fed with a signal source having $R_{\text{sig}} = 1\,\text{k}\Omega$. What is the largest value of $R'_L$ for which the upper 3-dB frequency is at least $6\,\text{MHz}$? What is the corresponding value of midband gain and gain-bandwidth product? If the specification on the upper 3-dB frequency can be relaxed by a factor of 3, that is, to $2\,\text{MHz}$, what can $A_M$ and $GB$ become?

</PracticeCard>

<PracticeCard id="elec-ch10-problem-10-20" title="Problem 10.20｜元件寬度 W 減半對 CS 放大器頻寬影響" type="homework" source="Sedra/Smith 8e p.767 (PDF 797), Problem 10.20" topic="CS 與 CE 放大器高頻響應">

**中文題幹：** 重考 Example 10.1，若保持偏壓電流不變而將電晶體寬度 $W$ 減半，求所有修正後參數以及 $A_M$、$f_H$ 與 GB。計算 $W, V_{OV}, g_m, C_{gs}, C_{gd}, C_{\text{in}}, A_M, f_H, GB$ 的新舊比值並與原設計對比。

**Original (EN):** 10.20 Reconsider Example 10.1 for the situation in which the transistor is replaced by one whose width $W$ is half that of the original transistor while the bias current remains unchanged. Find modified values for all the device parameters along with $A_M$, $f_H$, and the gain-bandwidth product, $GB$. Contrast this with the original design by calculating the ratios of new value to old for $W$, $V_{OV}$, $g_m$, $C_{gs}$, $C_{gd}$, $C_i$, $A_M$, $f_H$, and $GB$.

</PracticeCard>

<PracticeCard id="elec-ch10-problem-10-21" title="Problem 10.21｜調整 RL 或 Rin 使 CS 放大器 fH 加倍" type="homework" source="Sedra/Smith 8e p.767 (PDF 797), Problem 10.21" topic="CS 與 CE 放大器高頻響應">

**中文題幹：** 某 CS 放大器 $R_{\text{sig}} = 100\,\text{k}\Omega$、$R_{\text{in}} = 100\,\text{k}\Omega$、$C_{gs} = 1\,\text{pF}$、$C_{gd} = 0.2\,\text{pF}$、$g_m = 5\,\text{mA/V}$、$r_o = 25\,\text{k}\Omega$、$R_L = 20\,\text{k}\Omega$。求 $f_H$ 與中頻增益。若分別透過改變 $R_L$ 或 $R_{\text{in}}$ 來使 $f_H$ 加倍，各自需如何調整？兩種情況的中頻增益為何？

**Original (EN):** D *10.21 In a CS amplifier, the resistance of the signal source $R_{\text{sig}} = 100\,\text{k}\Omega$, amplifier input resistance (which is due to the biasing network) $R_{\text{in}} = 100\,\text{k}\Omega$, $C_{gs} = 1\,\text{pF}$, $C_{gd} = 0.2\,\text{pF}$, $g_m = 5\,\text{mA/V}$, $r_o = 25\,\text{k}\Omega$, and $R_L = 20\,\text{k}\Omega$. Determine the expected 3-dB cutoff frequency $f_H$ and the midband gain. In evaluating ways to double $f_H$, a designer considers the alternatives of changing either $R_L$ or $R_{\text{in}}$. To raise $f_H$ as described, what separate change in each would be required? What midband voltage gain results in each case?

</PracticeCard>

<PracticeCard id="elec-ch10-problem-10-22" title="Problem 10.22｜主動負載 IC CS 放大器低頻增益、fH 與 fZ" type="homework" source="Sedra/Smith 8e p.767 (PDF 797), Problem 10.22" topic="CS 與 CE 放大器高頻響應">

**中文題幹：** 考慮 Fig. P10.22 之積體電路 CS 放大器，$I_{\text{BIAS}} = 100\,\mu\text{A}$、$Q_2, Q_3$ 匹配、$R_{\text{sig}} = 20\,\text{k}\Omega$。$Q_1$：$\mu_n C_{ox} = 400\,\mu\text{A/V}^2$、$V_A = 5\,\text{V}$、$W/L = 5\,\mu\text{m}/0.4\,\mu\text{m}$、$C_{gs} = 30\,\text{fF}$、$C_{gd} = 5\,\text{fF}$；$Q_2$：$|V_A| = 5\,\text{V}$。忽略輸出節點電容，求低頻增益、$f_H$ 與零點頻率 $f_Z$。

**Original (EN):** SIM 10.22 Consider the integrated-circuit CS amplifier in Fig. P10.22 for the case $I_{\text{BIAS}} = 100\,\mu\text{A}$, $Q_2$ and $Q_3$ are matched, and $R_{\text{sig}} = 20\,\text{k}\Omega$. For $Q_1$: $\mu_n C_{ox} = 400\,\mu\text{A/V}^2$, $V_A = 5\,\text{V}$, $W/L = 5\,\mu\text{m}/0.4\,\mu\text{m}$, $C_{gs} = 30\,\text{fF}$, and $C_{gd} = 5\,\text{fF}$. For $Q_2$: $|V_A| = 5\,\text{V}$. Neglecting the effect of the capacitance inevitably present at the output node, find the low-frequency gain, the 3-dB frequency $f_H$, and the frequency of the zero $f_Z$.

![Figure P10.22 主動負載積體電路 CS 放大器](../assets/images/ch10-fig-p10-22.png)

</PracticeCard>

<PracticeCard id="elec-ch10-problem-10-23" title="Problem 10.23｜零訊號源電阻 IC CS 放大器零極點與波德圖" type="homework" source="Sedra/Smith 8e p.767 (PDF 797), Problem 10.23" topic="CS 與 CE 放大器高頻響應">

**中文題幹：** 一 IC CS 放大器由內阻極小之訊號源驅動，總有效負載電阻 $R'_L = 20\,\text{k}\Omega$。MOSFET 操作於 $g_m = 2\,\text{mA/V}$、$C_{gd} = 10\,\text{fF}$，輸出節點總電容 $C_L = 100\,\text{fF}$。求 $A_M$、$f_H$、單位增益頻率 $f_t$、傳輸零點頻率 $f_Z$ 與極高頻增益，並繪製標示清晰之波德圖。

**Original (EN):** 10.23 An IC CS amplifier is fed from a signal source with a negligibly small resistance and has a total effective load resistance $R'_L = 20\,\text{k}\Omega$. The MOSFET is operating at $g_m = 2\,\text{mA/V}$ and has a $C_{gd} = 10\,\text{fF}$. The total capacitance $C_L$ at the output node is $100\,\text{fF}$. Find the midband gain $A_M$, the 3-dB frequency $f_H$, the unity-gain frequency $f_t$, the frequency of the transmission zero $f_Z$, and the gain at very-high frequencies. Sketch and clearly label the Bode plot for the gain magnitude.

</PracticeCard>

<PracticeCard id="elec-ch10-problem-10-24" title="Problem 10.24｜由波德圖反推 Cgd、CL 與 fH" type="homework" source="Sedra/Smith 8e p.767 (PDF 797), Problem 10.24" topic="CS 與 CE 放大器高頻響應">

**中文題幹：** 一低訊號源內阻驅動之 IC CS 放大器，低頻增益為 $-50\,\text{V/V}$，增益以 $-20\,\text{dB/decade}$ 下降並在 $1\,\text{GHz}$ 達 $0\,\text{dB}$，極高頻增益平緩於 $-20\,\text{dB}$。若 $g_m = 2\,\text{mA/V}$，估計 $C_{gd}$、$C_L$ 與 $f_H$。

**Original (EN):** 10.24 An IC CS amplifier fed with a signal source of a negligibly small resistance $R_{\text{sig}}$ is found to have a low-frequency gain of $-50\,\text{V/V}$. The gain falls off with frequency at $-20\,\text{dB/decade}$ and reaches zero dB at $1\,\text{GHz}$. The gain levels off at higher frequencies at $-20\,\text{dB}$. If the MOSFET is operating with $g_m = 2\,\text{mA/V}$, estimate the values of $C_{gd}$ and $C_L$. Also give the value of the 3-dB frequency $f_H$.

</PracticeCard>

<PracticeCard id="elec-ch10-problem-10-25" title="Problem 10.25｜將單位增益頻率由 2 GHz 降至 1 GHz 所需電容" type="homework" source="Sedra/Smith 8e p.767–768 (PDF 797–798), Problem 10.25" topic="CS 與 CE 放大器高頻響應">

**中文題幹：** 一低訊號源內阻驅動、$g_m = 2\,\text{mA/V}$ 的 CS 放大器，單位增益頻率為 $2\,\text{GHz}$。在汲極節點需外接多大電容才能使 $f_t$ 降至 $1\,\text{GHz}$？

**Original (EN):** 10.25 A common-source amplifier fed with a low-resistance signal source and operating with $g_m = 2\,\text{mA/V}$ has a unity-gain frequency of $2\,\text{GHz}$. What additional capacitance must be connected to the drain node to reduce $f_t$ to $1\,\text{GHz}$?

</PracticeCard>

<PracticeCard id="elec-ch10-problem-10-26" title="Problem 10.26｜含輸出電容之 CMOS CS 放大器高頻分析" type="homework" source="Sedra/Smith 8e p.768 (PDF 798), Problem 10.26" topic="CS 與 CE 放大器高頻響應">

**中文題幹：** 分析 Fig. P10.22 之 CMOS 放大器在 $R_{\text{sig}} = 0$ 時的高頻響應。直流偏壓電流 $100\,\mu\text{A}$。$Q_1$：$\mu_n C_{ox} = 400\,\mu\text{A/V}^2$、$V_A = 5\,\text{V}$、$W/L = 5\,\mu\text{m}/0.4\,\mu\text{m}$、$C_{gs} = 30\,\text{fF}$、$C_{gd} = 5\,\text{fF}$、$C_{db} = 5\,\text{fF}$；$Q_2$：$C_{gd} = 5\,\text{fF}$、$C_{db} = 10\,\text{fF}$、$|V_A| = 5\,\text{V}$。設 $Q_2$ 閘極訊號電壓為零，求低頻增益、極點頻率與零點頻率。（提示：輸出總電容 $= C_{db1} + C_{db2} + C_{gd2}$。）

**Original (EN):** 10.26 Analyze the high-frequency response of the CMOS amplifier shown in Fig. P10.22 for the case $R_{\text{sig}} = 0$. The dc bias current is $100\,\mu\text{A}$. For $Q_1$, $\mu_n C_{ox} = 400\,\mu\text{A/V}^2$, $V_A = 5\,\text{V}$, $W/L = 5\,\mu\text{m}/0.4\,\mu\text{m}$, $C_{gs} = 30\,\text{fF}$, $C_{gd} = 5\,\text{fF}$, and $C_{db} = 5\,\text{fF}$. For $Q_2$, $C_{gd} = 5\,\text{fF}$, $C_{db} = 10\,\text{fF}$, and $|V_A| = 5\,\text{V}$. For simplicity, assume that the signal voltage at the gate of $Q_2$ is zero. Find the low-frequency gain, the frequency of the pole, and the frequency of the zero. (Hint: The total capacitance at the output node $= C_{db1} + C_{db2} + C_{gd2}$.)

</PracticeCard>

<PracticeCard id="elec-ch10-problem-10-27" title="Problem 10.27｜CE 放大器密勒輸入電容與 3-dB 頻率" type="homework" source="Sedra/Smith 8e p.768 (PDF 798), Problem 10.27" topic="CS 與 CE 放大器高頻響應">

**中文題幹：** 測得某共射極（CE）放大器基極至集極中頻增益為 $-50\,\text{V/V}$。若 $C_\pi = 10\,\text{pF}$、$C_\mu = 1\,\text{pF}$、有效訊號源電阻 $R'_{\text{sig}} = 5\,\text{k}\Omega$（參考 Fig. 10.13(c)），求 $C_{\text{in}}$ 與 3-dB 頻率 $f_H$。

**Original (EN):** 10.27 A common-emitter amplifier is measured at midband and found to have a gain of $-50\,\text{V/V}$ between base and collector. If $C_\pi = 10\,\text{pF}$, $C_\mu = 1\,\text{pF}$, and the effective source resistance $R'_{\text{sig}} = 5\,\text{k}\Omega$ [refer to Fig. 10.13(c)], find $C_{\text{in}}$ and the 3-dB frequency $f_H$.

</PracticeCard>

<PracticeCard id="elec-ch10-problem-10-28" title="Problem 10.28｜CE 放大器中頻增益與高頻截止頻率 fH" type="homework" source="Sedra/Smith 8e p.768 (PDF 798), Problem 10.28" topic="CS 與 CE 放大器高頻響應">

**中文題幹：** 對 Fig. 10.13(b) 等效電路的 CE 放大器，設 $R_{\text{sig}} = 10\,\text{k}\Omega$、$C_\pi = 10\,\text{pF}$、$C_\mu = 0.5\,\text{pF}$、$g_m = 40\,\text{mA/V}$、$r_o = 100\,\text{k}\Omega$、$R_L = 10\,\text{k}\Omega$、$\beta = 100$。求中頻增益與 3-dB 頻率 $f_H$。

**Original (EN):** 10.28 For a CE amplifier represented by the equivalent circuit in Fig. 10.13(b), let $R_{\text{sig}} = 10\,\text{k}\Omega$, $C_\pi = 10\,\text{pF}$, $C_\mu = 0.5\,\text{pF}$, $g_m = 40\,\text{mA/V}$, $r_o = 100\,\text{k}\Omega$, $R_L = 10\,\text{k}\Omega$, and $\beta = 100$. Find the midband gain and the 3-dB frequency $f_H$.

</PracticeCard>

<PracticeCard id="elec-ch10-problem-10-29" title="Problem 10.29｜大訊號源電阻驅動 CE 放大器之增益頻寬積" type="homework" source="Sedra/Smith 8e p.768 (PDF 798), Problem 10.29" topic="CS 與 CE 放大器高頻響應">

**中文題幹：** 探討大訊號源電阻 $R_{\text{sig}}$ 驅動 Fig. 10.13(a) CE 放大器之高頻響應。假設 $R_{\text{sig}} \gg r_\pi$、$g_m R'_L \gg 1$、$g_m R'_L C_\mu \gg C_\pi$。證明：(a) $A_M \simeq -\beta R'_L / R_{\text{sig}}$；(b) $f_H \simeq 1/(2\pi C_\mu \beta R'_L)$；(c) $|A_M| f_H \simeq 1/(2\pi C_\mu R_{\text{sig}})$。以 $R_{\text{sig}} = 25\,\text{k}\Omega$、$C_\mu = 1\,\text{pF}$、$\beta = 100$ 計算 $R'_L = 25\,\text{k}\Omega$ 與 $2.5\,\text{k}\Omega$ 之 $A_M, f_H$ 並繪波德圖；求單位增益頻率及對應 $R'_L$。

**Original (EN):** *10.29 We want to investigate the high-frequency response of the CE amplifier when it is fed with a relatively large source resistance $R_{\text{sig}}$. Refer to the amplifier in Fig. 10.13(a) and to its high-frequency, equivalent-circuit model and the analysis shown. Let $R_{\text{sig}} \gg r_\pi$, $g_m R'_L \gg 1$, and $g_m R'_L C_\mu \gg C_\pi$. Under these conditions, show that: (a) the midband gain $A_M \simeq -\beta R'_L / R_{\text{sig}}$ (b) the upper 3-dB frequency $f_H \simeq 1 / 2\pi C_\mu \beta R'_L$ (c) the gain-bandwidth product $|A_M| f_H \simeq 1 / 2\pi C_\mu R_{\text{sig}}$. Evaluate this approximate value of the gain-bandwidth product if $R_{\text{sig}} = 25\,\text{k}\Omega$ and $C_\mu = 1\,\text{pF}$. Now, if the transistor has $\beta = 100$, find the midband gain and $f_H$ for the two cases $R'_L = 25\,\text{k}\Omega$ and $R'_L = 2.5\,\text{k}\Omega$. On the same coordinates, sketch Bode plots for the gain magnitude versus frequency for the two cases. What $f_H$ is obtained when the gain is unity? What value of $R'_L$ corresponds?

</PracticeCard>

<PracticeCard id="elec-ch10-problem-10-30" title="Problem 10.30｜分立式 CE 放大器高頻小訊號分析" type="homework" source="Sedra/Smith 8e p.768 (PDF 798), Problem 10.30" topic="CS 與 CE 放大器高頻響應">

**中文題幹：** Fig. P10.30 的分立式共射極放大器中，$R_{\text{sig}} = 10\,\text{k}\Omega$、$R_{B1} = 68\,\text{k}\Omega$、$R_{B2} = 27\,\text{k}\Omega$、$R_E = 2.2\,\text{k}\Omega$、$R_C = 4.7\,\text{k}\Omega$、$R_L = 10\,\text{k}\Omega$。電晶體操作於 $I_C = 0.8\,\text{mA}$，$\beta = 160$、$f_T = 1\,\text{GHz}$、$C_\mu = 0.5\,\text{pF}$。假設耦合與旁路電容視為短路並忽略 $r_o$，繪出高頻小訊號等效電路並求 $A_M$ 與 $f_H$。

**Original (EN):** 10.30 The discrete-circuit common-emitter amplifier in Fig. P10.30 has $R_{\text{sig}} = 10\,\text{k}\Omega$, $R_{B1} = 68\,\text{k}\Omega$, $R_{B2} = 27\,\text{k}\Omega$, $R_E = 2.2\,\text{k}\Omega$, $R_C = 4.7\,\text{k}\Omega$, and $R_L = 10\,\text{k}\Omega$. The transistor is operating at a dc collector current of $0.8\,\text{mA}$ and has $\beta = 160$, $f_T = 1\,\text{GHz}$, and $C_\mu = 0.5\,\text{pF}$. Give the high-frequency small-signal equivalent-circuit model of the amplifier assuming the coupling and bypass capacitors behave as short circuits, and neglecting $r_o$. Find $A_M$ and $f_H$.

![Figure P10.30 分立式 CE 放大器](../assets/images/ch10-fig-p10-30.png)

</PracticeCard>

<PracticeCard id="elec-ch10-problem-10-31" title="Problem 10.31｜二極體連接 BJT 之高頻輸入阻抗 Zi(s)" type="homework" source="Sedra/Smith 8e p.768–769 (PDF 798–799), Problem 10.31" topic="CS 與 CE 放大器高頻響應">

**中文題幹：** Fig. P10.31 為二極體連接電晶體（省略偏壓電路）。利用忽略 $r_o$ 的高頻混合 $\pi$ 模型推導以 $r_e$ 與 $C_\pi$ 表示的 $Z_i(s)$。對 $f_T = 400\,\text{MHz}$ 的 BJT，求阻抗相位達 $45^\circ$ 之頻率：(1) 高偏壓電流下 $C_\pi \gg C_\mu$；(2) 低偏壓電流下 $C_\pi \simeq C_\mu$（設 $\alpha \simeq 1$）。

**Original (EN):** *10.31 Figure P10.31 shows a diode-connected transistor with the bias circuit omitted. Utilizing the BJT high-frequency, hybrid-$\pi$ model with $r_o = \infty$, derive an expression for $Z_i(s)$ as a function of $r_e$ and $C_\pi$. Find the frequency at which the impedance has a phase angle of $45^\circ$ for the case in which the BJT has $f_T = 400\,\text{MHz}$ and the bias current is relatively high, so that $C_\pi \gg C_\mu$. What is the frequency when the bias current is reduced so that $C_\pi \simeq C_\mu$? Assume $\alpha \simeq 1$.

![Figure P10.31 二極體連接 BJT 高頻阻抗分析](../assets/images/ch10-fig-p10-31.png)

</PracticeCard>

<PracticeCard id="elec-ch10-problem-10-32" title="Problem 10.32｜電流源負載 CE 放大器轉移函數與波德圖" type="homework" source="Sedra/Smith 8e p.769 (PDF 799), Problem 10.32" topic="CS 與 CE 放大器高頻響應">

**中文題幹：** 考慮由理想電壓源 $V_i$ 驅動、電流源負載（輸出電阻極高）且輸出端有電容 $C_L$ 的 CE 放大器。證明電壓增益為 $\dfrac{V_o}{V_i} = -g_m r_o \dfrac{1 - s(C_\mu/g_m)}{1 + s(C_\mu + C_L)r_o}$。若 $I_C = 200\,\mu\text{A}$、$V_A = 50\,\text{V}$、$C_\mu = 0.2\,\text{pF}$、$C_L = 1\,\text{pF}$，求直流增益、$f_H$、零點頻率與單位增益頻率並繪波德圖。

**Original (EN):** 10.32 Consider a current-source-loaded common-emitter amplifier. Let the amplifier be fed with an ideal voltage source $V_i$. Assume that the load current source has a very high resistance and that there is a capacitance $C_L$ present between the output node and ground. This capacitance represents the sum of the input capacitance of the subsequent stage and the inevitable parasitic capacitance between collector and ground. Show that the voltage gain is given by $\dfrac{V_o}{V_i} = -g_m r_o \dfrac{1 - s(C_\mu / g_m)}{1 + s(C_\mu + C_L) r_o}$. If the transistor is biased at $I_C = 200\,\mu\text{A}$ and $V_A = 50\,\text{V}$, $C_\mu = 0.2\,\text{pF}$, and $C_L = 1\,\text{pF}$, find the dc gain, the 3-dB frequency, the frequency of the zero, and the frequency at which the gain reduces to unity. Sketch a Bode plot for the gain magnitude.

</PracticeCard>

<PracticeCard id="elec-ch10-problem-10-33" title="Problem 10.33｜正增益 0.9 V/V 放大器之密勒輸入電阻" type="homework" source="Sedra/Smith 8e p.769 (PDF 799), Problem 10.33" topic="CS 與 CE 放大器高頻響應">

**中文題幹：** 考慮增益為 $0.9\,\text{V/V}$ 的理想電壓放大器，輸出與輸入端間跨接電阻 $R = 100\,\text{k}\Omega$。利用密勒定理求此電路的輸入電阻。

**Original (EN):** 10.33 Consider an ideal voltage amplifier with a gain of $0.9\,\text{V/V}$, and a resistance $R = 100\,\text{k}\Omega$ connected in the feedback path—that is, between the output and input terminals. Use Miller's theorem to find the input resistance of this circuit.

</PracticeCard>

<PracticeCard id="elec-ch10-problem-10-34" title="Problem 10.34｜不同增益下密勒等效輸入與輸出電容" type="homework" source="Sedra/Smith 8e p.769 (PDF 799), Problem 10.34" topic="CS 與 CE 放大器高頻響應">

**中文題幹：** 下列放大器以 $(A, C)$ 描述，其中 $A$ 為輸入至輸出增益、$C$ 為跨接於輸入與輸出間之電容。用密勒定理求各組的等效輸入與輸出電容： (a) $-1000\,\text{V/V}, 1\,\text{pF}$；(b) $-10\,\text{V/V}, 10\,\text{pF}$；(c) $-1\,\text{V/V}, 10\,\text{pF}$；(d) $+1\,\text{V/V}, 10\,\text{pF}$；(e) $+10\,\text{V/V}, 10\,\text{pF}$。在 (e) 中，該負輸入電容可抵消多大對地電容？

**Original (EN):** 10.34 The amplifiers listed below are characterized by the descriptor $(A, C)$, where $A$ is the voltage gain from input to output and $C$ is a capacitor connected between input and output. For each, find the equivalent capacitances at the input and at the output as provided by the use of Miller's theorem: (a) $-1000\,\text{V/V}, 1\,\text{pF}$ (b) $-10\,\text{V/V}, 10\,\text{pF}$ (c) $-1\,\text{V/V}, 10\,\text{pF}$ (d) $+1\,\text{V/V}, 10\,\text{pF}$ (e) $+10\,\text{V/V}, 10\,\text{pF}$. Note that the input capacitance found in case (e) can be used to cancel the effect of other capacitance connected from input to ground. In (e), what capacitance can be canceled?

</PracticeCard>

<PracticeCard id="elec-ch10-problem-10-35" title="Problem 10.35｜密勒負阻抗與非反相積分器" type="homework" source="Sedra/Smith 8e p.769 (PDF 799), Problem 10.35" topic="CS 與 CE 放大器高頻響應">

**中文題幹：** Fig. P10.35 為增益 $+2\,\text{V/V}$ 的理想電壓放大器，輸出與輸入間接電阻 $R$。 (a) 用密勒定理證明 $R_{\text{in}} = -R$。 (b) 用諾頓定理取代 $V_{\text{sig}}, R_{\text{sig}}, R_{\text{in}}$，證明選 $R_{\text{sig}} = R$ 時並聯電阻無限大、負載電流 $I_L = V_{\text{sig}}/R$，構成壓控電流源。 (c) 若 $Z_L$ 為電容 $C$，求 $V_L/V_{\text{sig}}$ 並證明為理想非反相積分器。

**Original (EN):** *10.35 Figure P10.35 shows an ideal voltage amplifier with a gain of $+2\,\text{V/V}$ (usually implemented with an op amp connected in the noninverting configuration) and a resistance $R$ connected between output and input. (a) Using Miller's theorem, show that the input resistance $R_{\text{in}} = -R$. (b) Use Norton's theorem to replace $V_{\text{sig}}$, $R_{\text{sig}}$, and $R_{\text{in}}$ with a signal current source and an equivalent parallel resistance. Show that by selecting $R_{\text{sig}} = R$, the equivalent parallel resistance becomes infinite and the current $I_L$ into the load impedance $Z_L$ becomes $V_{\text{sig}}/R$. The circuit then functions as an ideal voltage-controlled current source with an output current $I_L$. (c) If $Z_L$ is a capacitor $C$, find the transfer function $V_L/V_{\text{sig}}$ and show it is that of an ideal noninverting integrator.

![Figure P10.35 +2 V/V 非反相放大器與密勒負電阻](../assets/images/ch10-fig-p10-35.png)

</PracticeCard>

<PracticeCard id="elec-ch10-problem-10-36" title="Problem 10.36｜以密勒定理分析有限增益反相運放電路" type="homework" source="Sedra/Smith 8e p.769–770 (PDF 799–800), Problem 10.36" topic="CS 與 CE 放大器高頻響應">

**中文題幹：** 利用密勒定理研究 Fig. P10.36 之反相運算放大器電路。假設運放僅具有限差動增益 $A$。在不使用任何運放電路分析知識下，設 $V_{\text{sig}} = 1\,\text{V}$，分別對 $A = 10, 100, 1000, 10{,}000\,\text{V/V}$ 求 $R_{\text{in}}$、$V_i$、$V_o$ 與 $V_o/V_{\text{sig}}$ 並製表整理。

**Original (EN):** 10.36 Use Miller's theorem to investigate the performance of the inverting op-amp circuit shown in Fig. P10.36. Assume the op amp to be ideal except for having a finite differential gain, $A$. Without using any knowledge of op-amp circuit analysis, find $R_{\text{in}}$, $V_i$, $V_o$, and $V_o/V_{\text{sig}}$, for each of the following values of $A$: $10\,\text{V/V}$, $100\,\text{V/V}$, $1000\,\text{V/V}$, and $10{,}000\,\text{V/V}$. Assume $V_{\text{sig}} = 1\,\text{V}$. Present your results in the table on page 769.

![Figure P10.36 反相運算放大器電路](../assets/images/ch10-fig-p10-36.png)

</PracticeCard>

<PracticeCard id="elec-ch10-problem-10-37" title="Problem 10.37｜含集極–基極回授電阻 RB 之 CE 放大器高頻分析" type="homework" source="Sedra/Smith 8e p.770 (PDF 800), Problem 10.37" topic="CS 與 CE 放大器高頻響應">

**中文題幹：** Fig. P10.37 之放大器中，$R_{\text{sig}} = R_L = 1\,\text{k}\Omega$、$R_C = 1\,\text{k}\Omega$、$R_B = 47\,\text{k}\Omega$、$\beta = 100$、$C_\mu = 0.8\,\text{pF}$、$f_T = 600\,\text{MHz}$，耦合電容視為非常大。 (a) 求直流集極電流。 (b) 求 $g_m$ 與 $r_\pi$。 (c) 忽略 $r_o$ 與 $R_B$ 效應，求基極至集極中頻增益。 (d) 利用密勒定理求 $R_B$ 貢獻的輸入電阻成分及總 $R_{\text{in}}$。 (e) 求整體中頻增益。 (f) 求 $C_{\text{in}}$。 (g) 求 $f_H$。

**Original (EN):** *10.37 The amplifier shown in Fig. P10.37 has $R_{\text{sig}} = R_L = 1\,\text{k}\Omega$, $R_C = 1\,\text{k}\Omega$, $R_B = 47\,\text{k}\Omega$, $\beta = 100$, $C_\mu = 0.8\,\text{pF}$, and $f_T = 600\,\text{MHz}$. Assume the coupling capacitors to be very large. (a) Find the dc collector current of the transistor. (b) Find $g_m$ and $r_\pi$. (c) Neglecting $r_o$, find the midband voltage gain from base to collector (neglect the effect of $R_B$). (d) Use the gain obtained in (c) to find the component of $R_{\text{in}}$ that arises as a result of $R_B$. Hence find $R_{\text{in}}$. (e) Find the overall gain at midband. (f) Find $C_{\text{in}}$. (g) Find $f_H$.

![Figure P10.37 含 RB 回授偏壓之 CE 放大器](../assets/images/ch10-fig-p10-37.png)

</PracticeCard>

<PracticeCard id="elec-ch10-problem-10-38" title="Problem 10.38｜雙極點一零點直接耦合放大器轉移函數" type="homework" source="Sedra/Smith 8e p.770 (PDF 800), Problem 10.38" topic="開路時間常數法">

**中文題幹：** 某直接耦合放大器低頻增益為 $40\,\text{dB}$，極點位於 $1\,\text{MHz}$ 與 $10\,\text{MHz}$，負實軸零點位於 $100\,\text{MHz}$，另有一個無窮遠零點。將增益函數寫成 Eqs. (10.56) 與 (10.57) 形式並繪製波德圖。此放大器是否具有主極點？若有，位於何頻率？估計 3-dB 頻率。

**Original (EN):** 10.38 A direct-coupled amplifier has a low-frequency gain of $40\,\text{dB}$, poles at $1\,\text{MHz}$ and $10\,\text{MHz}$, a zero on the negative real axis at $100\,\text{MHz}$, and another zero at infinite frequency. Express the amplifier gain function in the form of Eqs. (10.56) and (10.57), and sketch a Bode plot for the gain magnitude. Does this amplifier have a dominant pole? If so, at what frequency? What do you estimate the 3-dB frequency to be?

</PracticeCard>

<PracticeCard id="elec-ch10-problem-10-39" title="Problem 10.39｜單極點與雙極點放大器之 GB 與 ft 差異" type="homework" source="Sedra/Smith 8e p.770 (PDF 800), Problem 10.39" topic="開路時間常數法">

**中文題幹：** 某直流增益 $60\,\text{dB}$ 之放大器具有單極點高頻響應，3-dB 頻率為 $100\,\text{kHz}$。 (a) 寫出 $A(s)$。 (b) 繪製增益大小波德圖。 (c) 增益頻寬積為何？ (d) 單位增益頻率為何？ (e) 若電路變化導致在 $1\,\text{MHz}$ 增加一極點，繪出新的波德圖並指定單位增益頻率。

**Original (EN):** 10.39 An amplifier with a dc gain of $60\,\text{dB}$ has a single-pole, high-frequency response with a 3-dB frequency of $100\,\text{kHz}$. (a) Give an expression for the gain function $A(s)$. (b) Sketch a Bode diagram for the gain magnitude. (c) What is the gain-bandwidth product? (d) What is the unity-gain frequency? (e) If a change in the amplifier circuit causes its transfer function to acquire another pole at $1\,\text{MHz}$, sketch the resulting gain magnitude and specify the unity-gain frequency. Note that this is an example of an amplifier with a unity-gain bandwidth that is different from its gain-bandwidth product.

</PracticeCard>

<PracticeCard id="elec-ch10-problem-10-40" title="Problem 10.40｜以開路時間常數法估計 IC CS 放大器 fH" type="homework" source="Sedra/Smith 8e p.770 (PDF 800), Problem 10.40" topic="開路時間常數法">

**中文題幹：** 一 IC CS 放大器具 $g_m = 3\,\text{mA/V}$、$C_{gs} = 25\,\text{fF}$、$C_{gd} = 5\,\text{fF}$、$C_L = 30\,\text{fF}$、$R_{\text{sig}} = 10\,\text{k}\Omega$、$R'_L = 20\,\text{k}\Omega$。利用開路時間常數法估計 $f_H$，並求傳輸零點頻率 $f_Z$。

**Original (EN):** 10.40 An IC CS amplifier has $g_m = 3\,\text{mA/V}$, $C_{gs} = 25\,\text{fF}$, $C_{gd} = 5\,\text{fF}$, $C_L = 30\,\text{fF}$, $R_{\text{sig}} = 10\,\text{k}\Omega$, and $R'_L = 20\,\text{k}\Omega$. Use the method of open-circuit time constants to obtain an estimate for $f_H$. Also, find the frequency of the transmission zero, $f_Z$.

</PracticeCard>

<PracticeCard id="elec-ch10-problem-10-41" title="Problem 10.41｜含偏壓電阻 RG 之分立式 CS 放大器開路時間常數" type="homework" source="Sedra/Smith 8e p.770 (PDF 800), Problem 10.41" topic="開路時間常數法">

**中文題幹：** 一分立式 CS 放大器如 Fig. 10.16 並在閘極與地之間加入偏壓電阻 $R_G$。已知 $g_m = 5\,\text{mA/V}$、$R_{\text{sig}} = 100\,\text{k}\Omega$、$R_G = 500\,\text{k}\Omega$、$R_L = 10\,\text{k}\Omega$、$C_{gs} = 1\,\text{pF}$、$C_{gd} = 0.2\,\text{pF}$、$C_L = 20\,\text{pF}$。求中頻增益並以開路時間常數法估計 $f_H$。

**Original (EN):** 10.41 A discrete-circuit CS amplifier is modeled by the circuit of Fig. 10.16 augmented with a bias-resistance $R_G$ between gate and ground. If $g_m = 5\,\text{mA/V}$, $R_{\text{sig}} = 100\,\text{k}\Omega$, $R_G = 500\,\text{k}\Omega$, $R_L = 10\,\text{k}\Omega$, $C_{gs} = 1\,\text{pF}$, $C_{gd} = 0.2\,\text{pF}$, and $C_L = 20\,\text{pF}$, find the midband gain and estimate $f_H$ using the method of open-circuit time constants.

</PracticeCard>

<PracticeCard id="elec-ch10-problem-10-42" title="Problem 10.42｜兩級串接轉導放大器三極點與 fH 估計" type="homework" source="Sedra/Smith 8e p.770–771 (PDF 800–801), Problem 10.42" topic="開路時間常數法">

**中文題幹：** 兩級相同轉導放大器串接，每級輸入電阻 $10\,\text{k}\Omega$、輸出電阻 $2\,\text{k}\Omega$，訊號源電阻 $10\,\text{k}\Omega$，負載 $1\,\text{k}\Omega$。每級寄生輸入電容 $10\,\text{pF}$、寄生輸出電容 $2\,\text{pF}$；訊號源與負載亦分別有 $10\,\text{pF}$ 與 $7\,\text{pF}$ 寄生電容。求三個極點並估計 3-dB 頻率 $f_H$。

**Original (EN):** 10.42 Consider the high-frequency response of an amplifier consisting of two identical transconductance amplifier stages in cascade, each with an input resistance of $10\,\text{k}\Omega$ and an output resistance of $2\,\text{k}\Omega$. The two-stage amplifier is driven from a $10\text{-k}\Omega$ source and drives a $1\text{-k}\Omega$ load. Associated with each stage is a parasitic input capacitance (to ground) of $10\,\text{pF}$ and a parasitic output capacitance (to ground) of $2\,\text{pF}$. Parasitic capacitances of $10\,\text{pF}$ and $7\,\text{pF}$ also are associated with the signal-source and load connections, respectively. For this circuit, find the three poles and estimate the 3-dB frequency $f_H$.

</PracticeCard>

<PracticeCard id="elec-ch10-problem-10-43" title="Problem 10.43｜CS 放大器密勒法與開路時間常數法比較" type="homework" source="Sedra/Smith 8e p.771 (PDF 801), Problem 10.43" topic="開路時間常數法">

**中文題幹：** Fig. 10.16 之 CS 放大器具 $C_{gs} = 2\,\text{pF}$、$C_{gd} = 0.1\,\text{pF}$、$C_L = 2\,\text{pF}$、$g_m = 4\,\text{mA/V}$、$R_{\text{sig}} = R'_L = 20\,\text{k}\Omega$。求 $A_M$，分別用密勒效應與開路時間常數法估計 $f_H$，並說明哪一種估計較合適及原因。

**Original (EN):** 10.43 A CS amplifier that can be represented by the equivalent circuit of Fig. 10.16 has $C_{gs} = 2\,\text{pF}$, $C_{gd} = 0.1\,\text{pF}$, $C_L = 2\,\text{pF}$, $g_m = 4\,\text{mA/V}$, and $R_{\text{sig}} = R'_L = 20\,\text{k}\Omega$. Find the midband gain $A_M$, the input capacitance $C_{\text{in}}$ using the Miller effect, and hence an estimate of the 3-dB frequency $f_H$. Also, obtain another estimate of $f_H$ using open-circuit time constants. Which of the two estimates is more appropriate and why?

</PracticeCard>

<PracticeCard id="elec-ch10-problem-10-44" title="Problem 10.44｜CS 放大器 τH 組成與降低 Rsig 使 fH 加倍" type="homework" source="Sedra/Smith 8e p.771 (PDF 801), Problem 10.44" topic="開路時間常數法">

**中文題幹：** 一 CS 放大器具 $g_m = 5\,\text{mA/V}$、$C_{gs} = 5\,\text{pF}$、$C_{gd} = 1\,\text{pF}$、$C_L = 5\,\text{pF}$、$R_{\text{sig}} = 10\,\text{k}\Omega$、$R'_L = 10\,\text{k}\Omega$。求 $\tau_H$ 與 $f_H$。輸入電容與 $R_{\text{sig}}$ 交互作用佔 $\tau_H$ 的百分比為何？欲使 $f_H$ 加倍須將 $R_{\text{sig}}$ 降至多少？

**Original (EN):** D 10.44 For a CS amplifier with $g_m = 5\,\text{mA/V}$, $C_{gs} = 5\,\text{pF}$, $C_{gd} = 1\,\text{pF}$, $C_L = 5\,\text{pF}$, $R_{\text{sig}} = 10\,\text{k}\Omega$, and $R'_L = 10\,\text{k}\Omega$, find $\tau_H$ and $f_H$. What is the percentage of $\tau_H$ that is caused by the interaction of $R_{\text{sig}}$ with the input capacitance? To what value must $R_{\text{sig}}$ be lowered in order to double $f_H$?

</PracticeCard>

<PracticeCard id="elec-ch10-problem-10-45" title="Problem 10.45｜將 Example 10.5 之 fH 降至 40 MHz 所需外接電容" type="homework" source="Sedra/Smith 8e p.771 (PDF 801), Problem 10.45" topic="開路時間常數法">

**中文題幹：** 對 Example 10.5 之 CS 放大器，求需在輸出節點外接多大電容才能使 $f_H$ 降至 $40\,\text{MHz}$。

**Original (EN):** D 10.45 For the CS amplifier in Example 10.5, find the value of the additional capacitance to be connected at the output node in order to lower $f_H$ to $40\,\text{MHz}$.

</PracticeCard>

<PracticeCard id="elec-ch10-problem-10-46" title="Problem 10.46｜不同負載電容 CL 下之 CS 開路時間常數與密勒法比較" type="homework" source="Sedra/Smith 8e p.771 (PDF 801), Problem 10.46" topic="開路時間常數法">

**中文題幹：** 用開路時間常數法求 $g_m = 1.5\,\text{mA/V}$、$C_{gs} = C_{gd} = 0.2\,\text{pF}$、$r_o = 20\,\text{k}\Omega$、$R_L = 12\,\text{k}\Omega$、$R_{\text{sig}} = 100\,\text{k}\Omega$ 之 CS 放大器在以下情況的 $f_H$：(a) $C_L = 0$；(b) $C_L = 10\,\text{pF}$；(c) $C_L = 50\,\text{pF}$。並與密勒效應求得之 $f_H$ 比較。

**Original (EN):** 10.46 Use the method of open-circuit time constants to find $f_H$ for a CS amplifier for which $g_m = 1.5\,\text{mA/V}$, $C_{gs} = C_{gd} = 0.2\,\text{pF}$, $r_o = 20\,\text{k}\Omega$, $R_L = 12\,\text{k}\Omega$, and $R_{\text{sig}} = 100\,\text{k}\Omega$ for the following cases: (a) $C_L = 0$, (b) $C_L = 10\,\text{pF}$, and (c) $C_L = 50\,\text{pF}$. Compare with the value of $f_H$ obtained using the Miller effect.

</PracticeCard>

<PracticeCard id="elec-ch10-problem-10-47" title="Problem 10.47｜偏壓電流縮放 4 倍對主動負載 CS 頻寬影響" type="homework" source="Sedra/Smith 8e p.771 (PDF 801), Problem 10.47" topic="開路時間常數法">

**中文題幹：** 考慮電流源負載（輸出電阻等於 $r_o$）之 CS 放大器，$R_{\text{sig}} = r_o/2$，原偏壓 $g_m = 2\,\text{mA/V}$、$r_o = 20\,\text{k}\Omega$、$C_{gs} = C_{gd} = 0.1\,\text{pF}$。用密勒效應估計 $f_H$，並對以下兩種情況重算：(i) 整個系統偏壓電流 $I$ 減為 $1/4$；(ii) $I$ 增為 $4$ 倍。（記得 $R_{\text{sig}}$ 與 $R_L$ 皆會隨 $r_o$ 改變。）

**Original (EN):** VE 10.2 10.47 Consider a CS amplifier loaded in a current source with an output resistance equal to $r_o$ of the amplifying transistor. The amplifier is fed from a signal source with $R_{\text{sig}} = r_o/2$. The transistor is biased to operate at $g_m = 2\,\text{mA/V}$ and $r_o = 20\,\text{k}\Omega$; $C_{gs} = C_{gd} = 0.1\,\text{pF}$. Use the Miller effect to determine an estimate of $f_H$. Repeat for the following two cases: (i) the bias current $I$ in the entire system is reduced by a factor of 4, and (ii) the bias current $I$ in the entire system is increased by a factor of 4. Remember that both $R_{\text{sig}}$ and $R_L$ will change as $r_o$ changes.

</PracticeCard>

<PracticeCard id="elec-ch10-problem-10-48" title="Problem 10.48｜CE 放大器密勒法與開路時間常數法比較" type="homework" source="Sedra/Smith 8e p.771 (PDF 801), Problem 10.48" topic="開路時間常數法">

**中文題幹：** 一 CE 放大器具 $C_\pi = 10\,\text{pF}$、$C_\mu = 0.3\,\text{pF}$、$C_L = 3\,\text{pF}$、$g_m = 40\,\text{mA/V}$、$\beta = 100$、$R'_L = 5\,\text{k}\Omega$、$R_{\text{sig}} = 1\,\text{k}\Omega$。求 $A_M$，分別用密勒效應與開路時間常數法估計 $f_H$，並說明何者較合理。

**Original (EN):** 10.48 A common-emitter amplifier has $C_\pi = 10\,\text{pF}$, $C_\mu = 0.3\,\text{pF}$, $C_L = 3\,\text{pF}$, $g_m = 40\,\text{mA/V}$, $\beta = 100$, $R'_L = 5\,\text{k}\Omega$, and $R_{\text{sig}} = 1\,\text{k}\Omega$. Find the midband gain $A_M$ and an estimate of the 3-dB frequency $f_H$ using the Miller effect. Also, obtain another estimate of $f_H$ using the method of open-circuit time constants. Which of the two estimates would you consider to be more realistic, and why?

</PracticeCard>

<PracticeCard id="elec-ch10-problem-10-49" title="Problem 10.49｜含輸出電容 CL 之 CE 放大器高頻分析" type="homework" source="Sedra/Smith 8e p.771 (PDF 801), Problem 10.49" topic="開路時間常數法">

**中文題幹：** Fig. 10.13(b) 的 CE 放大器輸出端另接電容 $C_L$。設 $R_{\text{sig}} = 5\,\text{k}\Omega$、$g_m = 20\,\text{mA/V}$、$\beta = 100$、$C_\pi = 10\,\text{pF}$、$C_\mu = 1\,\text{pF}$、$R_L = 5\,\text{k}\Omega$、$C_L = 10\,\text{pF}$。求 $A_M$ 與 $f_H$。

**Original (EN):** 10.49 Consider the CE amplifier whose equivalent circuit is shown in Fig. 10.13(b) but with a capacitance $C_L$ connected across the output terminals. Let $R_{\text{sig}} = 5\,\text{k}\Omega$, $g_m = 20\,\text{mA/V}$, $\beta = 100$, $C_\pi = 10\,\text{pF}$, $C_\mu = 1\,\text{pF}$, $R_L = 5\,\text{k}\Omega$, and $C_L = 10\,\text{pF}$. Find $A_M$ and $f_H$.

</PracticeCard>

<PracticeCard id="elec-ch10-problem-10-50" title="Problem 10.50｜分立式共閘極（CG）放大器高頻極點" type="homework" source="Sedra/Smith 8e p.771 (PDF 801), Problem 10.50" topic="共閘極與叠接放大器高頻響應">

**中文題幹：** 一分立式 CG 放大器具 $C_{gs} = 5\,\text{pF}$、$C_{gd} = 0.2\,\text{pF}$、$C_L = 3\,\text{pF}$、$g_m = 4\,\text{mA/V}$、$R_{\text{sig}} = 1\,\text{k}\Omega$、$R_L = 10\,\text{k}\Omega$。忽略 $r_o$ 效應，求低頻增益 $V_o/V_{\text{sig}}$、兩極點頻率 $f_{P1}, f_{P2}$ 與 3-dB 頻率 $f_H$ 估計值。

**Original (EN):** 10.50 A discrete-circuit CG amplifier is specified to have $C_{gs} = 5\,\text{pF}$, $C_{gd} = 0.2\,\text{pF}$, $C_L = 3\,\text{pF}$, $g_m = 4\,\text{mA/V}$, $R_{\text{sig}} = 1\,\text{k}\Omega$, and $R_L = 10\,\text{k}\Omega$. Neglecting the effects of $r_o$, find the low-frequency gain $V_o/V_{\text{sig}}$, the frequencies of the poles $f_{P1}$ and $f_{P2}$, and hence an estimate of the 3-dB frequency $f_H$.

</PracticeCard>

<PracticeCard id="elec-ch10-problem-10-51" title="Problem 10.51｜共基極（CB）放大器輸入與輸出高頻極點推導" type="homework" source="Sedra/Smith 8e p.771 (PDF 801), Problem 10.51" topic="共閘極與叠接放大器高頻響應">

**中文題幹：** 繪出由 $V_{\text{sig}}, R_{\text{sig}}$ 驅動且負載為 $R_L \| C_L$ 的 CB 放大器高頻等效電路（忽略 $r_o$）。 (a) 證明電路可分為兩部分：輸入極點 $f_{P1} = \dfrac{1}{2\pi C_\pi (R_{\text{sig}} \| r_e)}$ 與輸出極點 $f_{P2} = \dfrac{1}{2\pi (C_\mu + C_L) R_L}$。 (b) 對 $C_\pi = 10\,\text{pF}$、$C_\mu = 1\,\text{pF}$、$C_L = 1\,\text{pF}$、$I_C = 1\,\text{mA}$、$R_{\text{sig}} = 1\,\text{k}\Omega$、$R_L = 10\,\text{k}\Omega$，求 $f_{P1}, f_{P2}, f_H$ 與電晶體 $f_T$。

**Original (EN):** 10.51 Sketch the high-frequency equivalent circuit of a CB amplifier fed from a signal generator characterized by $V_{\text{sig}}$ and $R_{\text{sig}}$ and feeding a load resistance $R_L$ in parallel with a capacitance $C_L$. Neglect $r_o$. (a) Show that the circuit can be separated into two parts: an input part that produces a pole at $f_{P1} = \dfrac{1}{2\pi C_\pi (R_{\text{sig}} \| r_e)}$ and an output part that forms a pole at $f_{P2} = \dfrac{1}{2\pi (C_\mu + C_L) R_L}$. Note that these are the bipolar counterparts of the MOS expressions in Eqs. (10.76) and (10.77). (b) Evaluate $f_{P1}$ and $f_{P2}$ and hence obtain an estimate for $f_H$ for the case $C_\pi = 10\,\text{pF}$, $C_\mu = 1\,\text{pF}$, $C_L = 1\,\text{pF}$, $I_C = 1\,\text{mA}$, $R_{\text{sig}} = 1\,\text{k}\Omega$, and $R_L = 10\,\text{k}\Omega$. Also, find $f_T$ of the transistor.

</PracticeCard>

<PracticeCard id="elec-ch10-problem-10-52" title="Problem 10.52｜主動負載 CG 放大器 fH 與 MOSFET fT 關係" type="homework" source="Sedra/Smith 8e p.771 (PDF 801), Problem 10.52" topic="共閘極與叠接放大器高頻響應">

**中文題幹：** 考慮負載為 $R_L = r_o$、訊號源內阻 $R_{\text{sig}} = r_o/2$ 且 $C_L = C_{gs}$ 的 CG 放大器。利用開路時間常數法證明當 $g_m r_o \gg 1$ 時，上 3-dB 頻率 $f_H$ 與 MOSFET 的 $f_T$ 滿足 $f_H \simeq f_T / (g_m r_o)$ 近似關係。

**Original (EN):** 10.52 Consider a CG amplifier loaded in a resistance $R_L = r_o$ and fed with a signal source having a resistance $R_{\text{sig}} = r_o/2$. Also let $C_L = C_{gs}$. Use the method of open-circuit time constants to show that for $g_m r_o \gg 1$, the upper 3-dB frequency is related to the MOSFET $f_T$ by the approximate expression $f_H \simeq f_T / (g_m r_o)$.

</PracticeCard>
