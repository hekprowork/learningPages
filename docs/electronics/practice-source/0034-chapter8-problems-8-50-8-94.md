# 第八章 Problems 8.50–8.94

<PracticeProgress total="45" prefix="elec-ch8-problem-8-" />

> 本頁依 Sedra & Smith《Microelectronic Circuits》第 8 版第八章（Building Blocks of Integrated-Circuit Amplifiers）原文整理，提供繁體中文與英文雙語題幹，並內嵌教材裁切之電路圖（`Figure P8.x`）。

<PracticeCard id="elec-ch8-problem-8-50" title="Problem 8.50｜共閘極放大器電流緩衝特性" type="homework" source="Sedra/Smith 8e p.568 (PDF 598), Problem 8.50" topic="CG 與 CB 放大器">

**中文題幹：** 對 Fig. 8.18 的 CG 放大器，設 $g_m = 2\,\text{mA/V}$、$r_o = 20\,\text{k}\Omega$、$R_s = 20\,\text{k}\Omega$、$R_L = 840\,\text{k}\Omega$。求 $R_{\text{in}}, A_{is}, R_{\text{out}}$。若將訊號源轉為戴維寧等效形式（$v_o = i_o R_L$、$v_{\text{sig}} = i_{\text{sig}} R_s$），求電壓增益 $v_o / v_{\text{sig}}$。

**Original (EN):** 8.50 For the CG amplifier in Fig. 8.18, let $g_m = 2\,\text{mA/V}$, $r_o = 20\,\text{k}\Omega$, $R_s = 20\,\text{k}\Omega$, and $R_L = 840\,\text{k}\Omega$. Determine the values of $R_{\text{in}}$, $A_{is}$, and $R_{\text{out}}$. If the signal source is converted to its Thévenin form, determine the voltage gain $v_o/v_{\text{sig}}$, where $v_o = i_o R_L$ and $v_{\text{sig}} = i_{\text{sig}} R_s$.

![Figure 8.18](../assets/images/ch8-fig-8-18.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-51" title="Problem 8.51｜CG 放大器負載靈敏度分析" type="homework" source="Sedra/Smith 8e p.568 (PDF 598), Problem 8.51" topic="CG 與 CB 放大器">

**中文題幹：** (a) 對 Fig. 8.18(a) 的 CG 放大器，證明電流增益 $i_o / i_{\text{sig}} = R_s / (R_s + R_{\text{in}})$。 (b) 當 $g_m = 2\,\text{mA/V}$、$r_o = 20\,\text{k}\Omega$、$R_s = 20\,\text{k}\Omega$、$R_L = 20\,\text{k}\Omega$ 時求電流增益。 (c) 若 $R_L$ 加倍（增加 $100\%$），求電流增益的百分比變化。 (d) 若 $R_L$ 由 $20\,\text{k}\Omega$ 增至 $200\,\text{k}\Omega$（增加 $900\%$），求電流增益變化。 (e) 依據 (c) 與 (d) 的結果評論 CG 電路作為電流緩衝器的表現。

**Original (EN):** 8.51 (a) For the CG amplifier in Fig. 8.18(a), show that the current gain $i_o/i_{\text{sig}}$ is given by $\dfrac{i_o}{i_{\text{sig}}} = \dfrac{R_s}{R_s + R_{\text{in}}}$. (b) For the case $g_m = 2\,\text{mA/V}$, $r_o = 20\,\text{k}\Omega$, and $R_s = 20\,\text{k}\Omega$, find the current gain obtained with $R_L = 20\,\text{k}\Omega$. (c) If $R_L$ is doubled (that is, increased by $100\%$), find the corresponding percentage change in current gain. (d) If $R_L$ is increased from $20\,\text{k}\Omega$ to $200\,\text{k}\Omega$ (that is, increased by $900\%$), what is the corresponding change in current gain? (e) Using the results of (c) and (d), comment on the performance of the CG circuit as a current buffer.

![Figure 8.18](../assets/images/ch8-fig-8-18.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-52" title="Problem 8.52｜CG 緩衝級通道長度設計" type="homework" source="Sedra/Smith 8e p.568 (PDF 598), Problem 8.52" topic="CG 與 CB 放大器">

**中文題幹：** 一個 CG 級需要將 $25\,\text{k}\Omega$ 訊號源連接至 $1\,\text{M}\Omega$ 負載，且 CG 電晶體須提供等於負載電阻的輸出電阻。電晶體的本質增益約需多大？若製程提供 $V'_A = 5\,\text{V}/\mu\text{m}$ 且電晶體操作於 $V_{OV} = 0.15\,\text{V}$，求所需通道長度。

**Original (EN):** D 8.52 A CG stage is required to connect a $25\,\text{k}\Omega$ source to a $1\,\text{M}\Omega$ load. The CG transistor is to provide an output resistance equal to that of the load. What approximate value of intrinsic gain must the transistor have? If the available process fabrication technology provides $V'_A = 5\,\text{V}/\mu\text{m}$, specify the required channel length. Operate the transistor at $V_{OV} = 0.15\,\text{V}$.

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-53" title="Problem 8.53｜源極退化 NMOS 電流源設計" type="homework" source="Sedra/Smith 8e p.568 (PDF 598), Problem 8.53" topic="CG 與 CB 放大器">

**中文題幹：** 設計 Fig. P8.53 的電流源，使其提供 $0.2\,\text{mA}$ 電流且輸出電阻為 $500\,\text{k}\Omega$。電晶體參數為 $V_A = 20\,\text{V}$、$V_t = 0.5\,\text{V}$。設 $V_{OV} = 0.2\,\text{V}$，求 $R_S$ 與 $V_{\text{BIAS}}$。

**Original (EN):** D 8.53 Design the current source in Fig. P8.53 to deliver a current of $0.2\,\text{mA}$ with an output resistance of $500\,\text{k}\Omega$. The transistor has $V_A = 20\,\text{V}$ and $V_t = 0.5\,\text{V}$. Design for $V_{OV} = 0.2\,\text{V}$ and specify $R_S$ and $V_{\text{BIAS}}$.

![Figure P8.53 源極退化電流源](../assets/images/ch8-fig-p8-53.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-54" title="Problem 8.54｜含源極電阻之電流鏡輸出電阻" type="homework" source="Sedra/Smith 8e p.569 (PDF 599), Problem 8.54" topic="CG 與 CB 放大器">

**中文題幹：** Fig. P8.54 顯示在匹配電流鏡兩電晶體的源極加入相等電阻 $R_s$ 以提高輸出電阻。若 $Q_2$ 操作於 $g_m = 2\,\text{mA/V}$、$V_A = 5\,\text{V}$，且 $R_s$ 上的最大允許直流壓降為 $0.2\,\text{V}$，求電流源可達到的最大輸出電阻（假設共閘極節點電壓近似恆定）。

**Original (EN):** D 8.54 [VE 8.3] Figure P8.54 shows a current source realized using a current mirror with two matched transistors $Q_1$ and $Q_2$. Two equal resistances $R_s$ are inserted in the source leads to increase the output resistance of the current source. If $Q_2$ is operating at $g_m = 2\,\text{mA/V}$ and has $V_A = 5\,\text{V}$, and if the maximum allowed dc voltage drop across $R_s$ is $0.2\,\text{V}$, what is the maximum available output resistance of the current source? Assume that the voltage at the common-gate node is approximately constant.

![Figure P8.54 源極退化電流鏡](../assets/images/ch8-fig-p8-54.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-55" title="Problem 8.55｜主動負載共閘極放大器完整分析" type="homework" source="Sedra/Smith 8e p.569 (PDF 599), Problem 8.55" topic="CG 與 CB 放大器">

**中文題幹：** 在 Fig. P8.55 的共閘極放大器電路中，$Q_2$ 與 $Q_3$ 匹配，$k'_n(W/L)_n = k'_p(W/L)_p = 8\,\text{mA/V}^2$，所有電晶體均有 $|V_t| = 0.5\,\text{V}$、$|V_A| = 5\,\text{V}$，$v_{\text{sig}}$ 為無直流成分的小正弦波。 (a) 忽略 $V_A$，求 $Q_1$ 直流汲極電流與所需 $V_{\text{BIAS}}$。 (b) 求 $g_{m1}$ 與所有電晶體的 $r_o$。 (c) 求 $R_{\text{in}}$。 (d) 求 $R_{\text{out}}$。 (e) 計算 $v_o / v_i$ 與 $v_o / v_{\text{sig}}$。 (f) $Q_1, Q_2$ 維持飽和區時 $v_{\text{sig}}$ 最大峰對峰值為何？

**Original (EN):** 8.55 In the common-gate amplifier circuit of Fig. P8.55, $Q_2$ and $Q_3$ are matched. $k'_n(W/L)_n = k'_p(W/L)_p = 8\,\text{mA/V}^2$, and all transistors have $|V_t| = 0.5\,\text{V}$ and $|V_A| = 5\,\text{V}$. The signal $v_{\text{sig}}$ is a small sinusoidal signal with no dc component. (a) Neglecting the effect of $V_A$, find the dc drain current of $Q_1$ and the required value of $V_{\text{BIAS}}$. (b) Find the values of $g_{m1}$ and $r_o$ for all transistors. (c) Find the value of $R_{\text{in}}$. (d) Find the value of $R_{\text{out}}$. (e) Calculate the voltage gains $v_o/v_i$ and $v_o/v_{\text{sig}}$. (f) How large can $v_{\text{sig}}$ be (peak-to-peak) while maintaining saturation-mode operation for $Q_1$ and $Q_2$?

![Figure P8.55 共閘極放大器電路](../assets/images/ch8-fig-p8-55.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-56" title="Problem 8.56｜共基極放大器電流緩衝特性" type="homework" source="Sedra/Smith 8e p.569 (PDF 599), Problem 8.56" topic="CG 與 CB 放大器">

**中文題幹：** 對 Fig. 8.25 的 CB 放大器，設電晶體偏壓於 $I_C = 0.1\,\text{mA}$、$\beta = 100$、$V_A = 20\,\text{V}$，訊號源電阻 $R_e = 25\,\text{k}\Omega$，負載電阻 $R_L = 1\,\text{M}\Omega$（由電流源實作）。求 $R_{\text{in}}, A_{is}, R_{\text{out}}$。若將訊號源轉為戴維寧等效形式（$v_o = i_o R_L$、$v_{\text{sig}} = i_{\text{sig}} R_e$），求電壓增益 $v_o / v_{\text{sig}}$。

**Original (EN):** 8.56 For the CB amplifier in Fig. 8.25, let the transistor be biased at $I_C = 0.1\,\text{mA}$ and have $\beta = 100$ and $V_A = 20\,\text{V}$. The source resistance $R_e = 25\,\text{k}\Omega$ and the load resistance $R_L$ (implemented by a current source) is $1\,\text{M}\Omega$. Determine the values of $R_{\text{in}}$, $A_{is}$, and $R_{\text{out}}$. If the signal source is converted to its Thévenin form, determine the voltage gain $v_o/v_{\text{sig}}$, where $v_o = i_o R_L$ and $v_{\text{sig}} = i_{\text{sig}} R_e$.

![Figure 8.25](../assets/images/ch8-fig-8-25.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-57" title="Problem 8.57｜CB 放大器負載靈敏度分析" type="homework" source="Sedra/Smith 8e p.569 (PDF 599), Problem 8.57" topic="CG 與 CB 放大器">

**中文題幹：** (a) 對 Fig. 8.25 的 CB 放大器，利用 Fig. 8.25(b) 等效電路推導電流增益 $i_o / i_{\text{sig}}$ 表示式。 (b) 對 $g_m = 5\,\text{mA/V}$、$r_o = 200\,\text{k}\Omega$、$\beta = 100$、$R_e = 20\,\text{k}\Omega$、$R_L = 200\,\text{k}\Omega$ 求電流增益。 (c) 若 $R_L$ 加倍（增加 $100\%$），求電流增益的百分比變化。 (d) 若 $R_L$ 由 $200\,\text{k}\Omega$ 增至 $2\,\text{M}\Omega$（增加 $900\%$），求電流增益變化。 (e) 評論 CB 電路作為電流緩衝器的效能。

**Original (EN):** 8.57 (a) For the CB amplifier in Fig. 8.25, use the equivalent circuit in Fig. 8.25(b) to obtain an expression for the current gain $i_o/i_{\text{sig}}$. (b) Find the current gain for the case $g_m = 5\,\text{mA/V}$, $r_o = 200\,\text{k}\Omega$, $\beta = 100$, $R_e = 20\,\text{k}\Omega$, and $R_L = 200\,\text{k}\Omega$. (c) If $R_L$ is doubled (that is, increased by $100\%$), find the corresponding percentage change in current gain. (d) If $R_L$ is increased from $200\,\text{k}\Omega$ to $2\,\text{M}\Omega$ (that is, by $900\%$), what is the corresponding percentage change in current gain? (e) Using the results of (c) and (d), comment on the performance of the CB circuit as a current buffer.

![Figure 8.25](../assets/images/ch8-fig-8-25.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-58" title="Problem 8.58｜CB 放大器輸入電阻加倍條件" type="homework" source="Sedra/Smith 8e p.569 (PDF 599), Problem 8.58" topic="CG 與 CB 放大器">

**中文題幹：** 負載電阻 $R_L$ 為多少時，會使 CB 放大器的輸入電阻大約等於 $r_e$ 的兩倍？

**Original (EN):** 8.58 What value of load resistance $R_L$ causes the input resistance of the CB amplifier to be approximately double the value of $r_e$?

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-59" title="Problem 8.59｜BJT 射極退化電流源" type="homework" source="Sedra/Smith 8e p.569 (PDF 599), Problem 8.59" topic="CG 與 CB 放大器">

**中文題幹：** 對 Fig. P8.59 的定電流源電路，求集極電流 $I$ 與輸出電阻。BJT 參數為 $\beta = 100$、$V_{BE} = 0.7\,\text{V}$、$V_A = 25\,\text{V}$。若集極電壓在主動區內改變 $2\,\text{V}$，對應的集極電流變化量為何？

**Original (EN):** 8.59 For the constant-current source circuit shown in Fig. P8.59, find the collector current $I$ and the output resistance. The BJT is specified to have $\beta = 100$, $V_{BE} = 0.7\,\text{V}$, and $V_A = 25\,\text{V}$. If the collector voltage undergoes a change of $2\,\text{V}$ while the BJT remains in the active mode, what is the corresponding change in collector current?

![Figure P8.59 BJT 定電流源電路](../assets/images/ch8-fig-p8-59.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-60" title="Problem 8.60｜射極電阻電流源輸出電阻與電流關係" type="homework" source="Sedra/Smith 8e p.570 (PDF 600), Problem 8.60" topic="CG 與 CB 放大器">

**中文題幹：** 考慮 Fig. P8.59 具一般射極電阻 $R_e$ 的定電流源，設 $\beta = 100$、$V_A = 25\,\text{V}$、$V_{BE} = 0.7\,\text{V}$。利用近似式 $R_o \simeq (g_m r_o)(R_e \parallel r_\pi)$ 建立 $R_o$ 與 $I$ 的關係，並求 $I = 0.1\,\text{mA}$、$0.2\,\text{mA}$、$0.5\,\text{mA}$、$1\,\text{mA}$ 時的輸出電阻與所需 $R_e$。

**Original (EN):** D 8.60 Consider the constant-current source circuit in Fig. P8.59 for the general case of an emitter resistance $R_e$. Let $\beta = 100$, $V_A = 25\,\text{V}$, and $V_{BE} = 0.7\,\text{V}$. Use the approximate expression for the output resistance $R_o$, $R_o \simeq (g_m r_o)(R_e \parallel r_\pi)$, to obtain a relationship between the output resistance $R_o$ and the current $I$. Hence, find the output resistance for $I = 0.1\,\text{mA}$, $0.2\,\text{mA}$, $0.5\,\text{mA}$, and $1\,\text{mA}$. For each case, give the required value of $R_e$.

![Figure P8.59](../assets/images/ch8-fig-p8-59.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-61" title="Problem 8.61｜CE 放大器射極退化輸出電阻倍率" type="homework" source="Sedra/Smith 8e p.570 (PDF 600), Problem 8.61" topic="CG 與 CB 放大器">

**中文題幹：** 在 CE BJT 放大器的射極接上電阻 $R_e$，求使輸出電阻分別提升 (a) 5 倍、(b) 10 倍、(c) 50 倍所需的 $R_e$ 值。輸出電阻最多能提升幾倍？在什麼 $R_e$ 下達成？假設 BJT 的 $\beta = 100$ 且偏壓於 $I_C = 0.2\,\text{mA}$。

**Original (EN):** 8.61 Find the value of the resistance $R_e$, which, when connected in the emitter lead of a CE BJT amplifier, raises the output resistance by a factor of (a) $5$, (b) $10$, and (c) $50$. What is the maximum possible factor by which the output resistance can be raised, and at what value of $R_e$ is it achieved? Assume the BJT has $\beta = 100$ and is biased at $I_C = 0.2\,\text{mA}$.

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-62" title="Problem 8.62｜MOS 疊接放大器輸出電阻倍增" type="homework" source="Sedra/Smith 8e p.570 (PDF 600), Problem 8.62" topic="疊接放大器 (Cascode)">

**中文題幹：** 在 MOS 疊接（cascode）放大器中，疊接電晶體須將輸出電阻提高為 20 倍。若其操作於 $V_{OV} = 0.2\,\text{V}$，$V_A$ 必須為多少？若製程規定 $V'_A = 4\,\text{V}/\mu\text{m}$，通道長度應為多少？

**Original (EN):** D 8.62 In a MOS cascode amplifier, the cascode transistor is required to raise the output resistance by a factor of $20$. If the transistor is operated at $V_{OV} = 0.2\,\text{V}$, what must its $V_A$ be? If the process technology specifies $V'_A$ as $4\,\text{V}/\mu\text{m}$, what channel length must the transistor have?

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-63" title="Problem 8.63｜理想負載 MOS 疊接放大器開路增益" type="homework" source="Sedra/Smith 8e p.570 (PDF 600), Problem 8.63" topic="疊接放大器 (Cascode)">

**中文題幹：** Fig. 8.28(a) 的疊接放大器使用兩顆相同電晶體，$V_A = 3\,\text{V}$、$V_{OV} = 0.15\,\text{V}$。求實現的開路電壓增益。

**Original (EN):** 8.63 The cascode amplifier in Fig. 8.28(a) is fabricated using two identical transistors having $V_A = 3\,\text{V}$ and operated at $V_{OV} = 0.15\,\text{V}$. What is the realized open-circuit voltage gain?

![Figure 8.28](../assets/images/ch8-fig-8-28.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-64" title="Problem 8.64｜PMOS 疊接電流源品質因數" type="homework" source="Sedra/Smith 8e p.570 (PDF 600), Problem 8.64" topic="疊接放大器 (Cascode)">

**中文題幹：** 對 Fig. 8.30 的疊接電流源，證明若兩顆電晶體相同，則 $I R_o = 2 |V_A|^2 / |V_{OV}|$。若電晶體的 $|V_A| = 3\,\text{V}$、$|V_{OV}| = 0.15\,\text{V}$、$\mu_p C_{ox} = 100\,\mu\text{A/V}^2$，分別求 (a) $I = 50\,\mu\text{A}$ 與 (b) $I = 200\,\mu\text{A}$ 所需的 $W/L$ 與實現的輸出電阻（假設 $V_{SD}$ 為最小需求值 $|V_{OV}|$）。

**Original (EN):** D 8.64 For a cascode current source such as that in Fig. 8.30, show that if the two transistors are identical, the current $I$ supplied by the current source and the output resistance $R_o$ are related by $IR_o = 2|V_A|^2/|V_{OV}|$. Now consider the case of transistors that have $|V_A| = 3\,\text{V}$ and are operated at $|V_{OV}|$ of $0.15\,\text{V}$. Also, let $\mu_p C_{ox} = 100\,\mu\text{A/V}^2$. Find the $W/L$ ratios required and the output resistance realized for the two cases: (a) $I = 50\,\mu\text{A}$ and (b) $I = 200\,\mu\text{A}$. Assume that $V_{SD}$ for the two devices is the minimum required (i.e., $|V_{OV}|$).

![Figure 8.30](../assets/images/ch8-fig-8-30.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-65" title="Problem 8.65｜疊接電流源尺寸與增益權衡表" type="homework" source="Sedra/Smith 8e p.570–571 (PDF 600–601), Problem 8.65" topic="疊接放大器 (Cascode)">

**中文題幹：** 對 Fig. 8.30 的疊接電流源，證明 $IR_o = \dfrac{2|V'_A|^2}{|V_{OV}|} L^2$。考慮 $|V'_A| = 5\,\text{V}/\mu\text{m}$、$|V_{OV}| = 0.2\,\text{V}$ 的 $0.18\,\mu\text{m}$ 製程，計算 $L = L_{\min}, 2L_{\min}, 3L_{\min}$ 三種情況的 $IR_o$，並完成比較表（$I = 0.01, 0.1, 1.0\,\text{mA}$）。 (a) 各電流下增加 $L$ 提升 $R_o, A_v$ 的代價為何？ (b) 各 $L$ 下增加 $I$ 的好處與代價為何？ (c) 比較最大面積與最小面積電路的效能。

**Original (EN):** D *8.65 For a cascode current source, such as that in Fig. 8.30, show that if the two transistors are identical, the current $I$ supplied by the current source and the output resistance $R_o$ are related by $IR_o = \frac{2|V'_A|^2}{|V_{OV}|}L^2$. Now consider the case of a $0.18\,\mu\text{m}$ technology for which $|V'_A| = 5\,\text{V}/\mu\text{m}$ and let the transistors be operated at $|V_{OV}| = 0.2\,\text{V}$. Find the figure-of-merit $IR_o$ for the three cases of $L$ equal to the minimum channel length, twice the minimum, and three times the minimum. Complete the entries of the table at the bottom of the page ($I = 0.01\,\text{mA}$, $0.1\,\text{mA}$, $1.0\,\text{mA}$). (a) For each current value, what is the price paid for the increase in $R_o$ and $A_v$ obtained as $L$ is increased? (b) For each value of $L$, what advantage is obtained as $I$ is increased, and what is the price paid? (Hint: We will see in Chapter 10 that the amplifier bandwidth increases with $g_m$.) (c) Contrast the performance obtained from the circuit with the largest area with that obtained from the circuit with the smallest area.

![Figure 8.30](../assets/images/ch8-fig-8-30.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-66" title="Problem 8.66｜0.13-μm 疊接放大器設計" type="homework" source="Sedra/Smith 8e p.571 (PDF 601), Problem 8.66" topic="疊接放大器 (Cascode)">

**中文題幹：** 設計 Fig. 8.28(a) 疊接放大器，以獲得 $g_{m1} = 3\,\text{mA/V}$ 與 $R_o = 150\,\text{k}\Omega$（採用 Appendix K Table K.1 之 $0.13\,\mu\text{m}$ 製程）。求 $L, W/L, V_{G2}, I$（兩電晶體相同且 $V_{OV} = 0.15\,\text{V}$），並為最大負向輸出擺幅進行設計；求最低允許輸出電壓。

**Original (EN):** D 8.66 [VE 8.4] Design the cascode amplifier of Fig. 8.28(a) to obtain $g_{m1} = 3\,\text{mA/V}$ and $R_o = 150\,\text{k}\Omega$. Use the $0.13\,\mu\text{m}$ technology whose parameters are specified in Table K.1 (Appendix K). Determine $L$, $W/L$, $V_{G2}$, and $I$. Use identical transistors operated at $V_{OV} = 0.15\,\text{V}$, and design for the maximum possible negative signal swing at the output. What is the value of the minimum permitted output voltage?

![Figure 8.28](../assets/images/ch8-fig-8-28.png)

![Table K.1 CMOS 製程典型參數（Appendix K）](../assets/images/appendix-table-k-1.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-67" title="Problem 8.67｜寬擺幅 PMOS 疊接電流源設計" type="homework" source="Sedra/Smith 8e p.571 (PDF 601), Problem 8.67" topic="疊接放大器 (Cascode)">

**中文題幹：** 設計 Fig. 8.30 電路以提供 $100\,\mu\text{A}$ 輸出電流（$V_{DD} = 1.3\,\text{V}$）。PMOS 電晶體相同，參數為 $\mu_p C_{ox} = 128\,\mu\text{A/V}^2$、$V_{tp} = -0.4\,\text{V}$、$|V_A| = 3\,\text{V}$。要求輸出具最大可能擺幅且 $|V_{OV}| = 0.15\,\text{V}$；求各電晶體 $W/L$ 比值、$V_{G3}, V_{G4}$、最高允許輸出電壓與 $R_o$。

**Original (EN):** D 8.67 Design the circuit of Fig. 8.30 to provide an output current of $100\,\mu\text{A}$. Use $V_{DD} = 1.3\,\text{V}$, and assume the PMOS transistors to be identical and have $\mu_p C_{ox} = 128\,\mu\text{A/V}^2$, $V_{tp} = -0.4\,\text{V}$, and $|V_A| = 3\,\text{V}$. The current source is to have the widest possible signal swing at its output. Design for $|V_{OV}| = 0.15\,\text{V}$, and specify the values of the transistor $W/L$ ratios and of $V_{G3}$ and $V_{G4}$. What is the highest allowable voltage at the output? What is the value of $R_o$?

![Figure 8.30](../assets/images/ch8-fig-8-30.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-68" title="Problem 8.68｜CMOS 疊接放大器完整參數計算" type="homework" source="Sedra/Smith 8e p.571 (PDF 601), Problem 8.68" topic="疊接放大器 (Cascode)">

**中文題幹：** Fig. 8.31 疊接放大器操作於 $0.2\,\text{mA}$，所有元件 $|V_{OV}| = 0.25\,\text{V}$ 且 $|V_A| = 4\,\text{V}$。求 $g_{m1}$、放大器輸出電阻 $R_{on}$、電流源輸出電阻 $R_{op}$、總輸出電阻 $R_o$ 與電壓增益 $A_v$。

**Original (EN):** 8.68 The cascode amplifier of Fig. 8.31 is operated at a current of $0.2\,\text{mA}$ with all devices operating at $|V_{OV}| = 0.25\,\text{V}$. All devices have $|V_A| = 4\,\text{V}$. Find $g_{m1}$, the output resistance of the amplifier, $R_{on}$, the output resistance of the current source, $R_{op}$, the overall output resistance, $R_o$, and the voltage gain, $A_v$.

![Figure 8.31](../assets/images/ch8-fig-8-31.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-69" title="Problem 8.69｜0.18-μm CMOS 疊接放大器設計" type="homework" source="Sedra/Smith 8e p.571 (PDF 601), Problem 8.69" topic="疊接放大器 (Cascode)">

**中文題幹：** 設計 Fig. 8.31 CMOS 疊接放大器，規格為 $g_{m1} = 1\,\text{mA/V}$、$A_v = -280\,\text{V/V}$。採用 Appendix K Table K.1 之 $0.18\,\mu\text{m}$ 製程，所有元件通道長度 $L$ 相同且 $|V_{OV}| = 0.2\,\text{V}$。求所需的 $L, I$ 及四顆電晶體的 $W/L$ 比值（決定 $W/L$ 時忽略 Early 效應）。

**Original (EN):** D 8.69 Design the CMOS cascode amplifier in Fig. 8.31 for the following specifications: $g_{m1} = 1\,\text{mA/V}$ and $A_v = -280\,\text{V/V}$. Assume that the amplifier is fabricated in the $0.18\,\mu\text{m}$ CMOS process specified in Table K.1 in Appendix K. Use the same channel length $L$ for all devices and operate all four devices at $|V_{OV}| = 0.2\,\text{V}$. Determine the required channel length $L$, the bias current $I$, and the $W/L$ ratio for each of four transistors. Assume that suitable bias voltages have been chosen, and neglect the Early effect in determining the $W/L$ ratios.

![Figure 8.31](../assets/images/ch8-fig-8-31.png)

![Table K.1 CMOS 製程典型參數（Appendix K）](../assets/images/appendix-table-k-1.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-70" title="Problem 8.70｜疊接電晶體的屏蔽效應" type="homework" source="Sedra/Smith 8e p.571 (PDF 601), Problem 8.70" topic="疊接放大器 (Cascode)">

**中文題幹：** 疊接電晶體可視為保護輸入電晶體免於輸出電壓變動的「屏蔽層」。考慮 Fig. P8.70：將輸入接地（$v_i = 0$），在輸出施加小變動 $v_x$，並以 $v_y$ 表示 $Q_1$ 汲極的電壓變動。求 $v_y$ 比 $v_x$ 小了幾倍？

**Original (EN):** 8.70 The cascode transistor can be thought of as providing a "shield" for the input transistor from the voltage variations at the output. To quantify this "shielding" property of the cascode, consider the situation in Fig. P8.70. Here we have grounded the input terminal (i.e., reduced $v_i$ to zero), applied a small change $v_x$ to the output node, and denoted the voltage change that results at the drain of $Q_1$ by $v_y$. By what factor is $v_y$ smaller than $v_x$?

![Figure P8.70 疊接屏蔽效應電路](../assets/images/ch8-fig-p8-70.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-71" title="Problem 8.71｜CMOS 疊接放大器過驅動電壓與擺幅" type="homework" source="Sedra/Smith 8e p.571 (PDF 601), Problem 8.71" topic="疊接放大器 (Cascode)">

**中文題幹：** 考慮 Fig. 8.31 疊接放大器，$V_I = 0.6\,\text{V}$、$V_{G2} = 0.9\,\text{V}$、$V_{G3} = 0.4\,\text{V}$、$V_{G4} = 0.7\,\text{V}$、$V_{DD} = 1.3\,\text{V}$。若所有元件匹配（$k_{n1} = k_{n2} = k_{p3} = k_{p4}$）且 $|V_t| = 0.4\,\text{V}$，求四顆電晶體操作的過驅動電壓與輸出允許的電壓範圍。

**Original (EN):** 8.71 Consider the cascode amplifier of Fig. 8.31 with the dc component at the input $V_I = 0.6\,\text{V}$, $V_{G2} = 0.9\,\text{V}$, $V_{G3} = 0.4\,\text{V}$, $V_{G4} = 0.7\,\text{V}$, and $V_{DD} = 1.3\,\text{V}$. If all devices are matched, that is, $k_{n1} = k_{n2} = k_{p3} = k_{p4}$, and have equal $|V_t|$ of $0.4\,\text{V}$, what is the overdrive voltage at which the four transistors are operating? What is the allowable voltage range at the output?

![Figure 8.31](../assets/images/ch8-fig-8-31.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-72" title="Problem 8.72｜帶負載 CMOS 疊接放大器增益" type="homework" source="Sedra/Smith 8e p.571 (PDF 601), Problem 8.72" topic="疊接放大器 (Cascode)">

**中文題幹：** Fig. 8.32(a) 的 CMOS 疊接放大器具有相同的 CS 與 CG 電晶體，$W/L = 5.4\,\mu\text{m}/0.36\,\mu\text{m}$，偏壓於 $I = 0.2\,\text{mA}$，採用 Appendix K Table K.1 之 $0.18\,\mu\text{m}$ 製程。負載電阻 $R_L$ 為多少時增益變成 $-100\,\text{V/V}$？共源極級的電壓增益為何？

**Original (EN):** SIM 8.72 A CMOS cascode amplifier such as that in Fig. 8.32(a) has identical CS and CG transistors that have $W/L = 5.4\,\mu\text{m}/0.36\,\mu\text{m}$ and biased at $I = 0.2\,\text{mA}$. The circuit is fabricated in the $0.18\,\mu\text{m}$ process specified in Table K.1 in Appendix K. At what value of $R_L$ does the gain become $-100\,\text{V/V}$? What is the voltage gain of the common-source stage?

![Figure 8.32](../assets/images/ch8-fig-8-32.png)

![Table K.1 CMOS 製程典型參數（Appendix K）](../assets/images/appendix-table-k-1.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-73" title="Problem 8.73｜CMOS 疊接放大器各節點訊號分布" type="homework" source="Sedra/Smith 8e p.571–572 (PDF 601–602), Problem 8.73" topic="疊接放大器 (Cascode)">

**中文題幹：** Fig. P8.73 顯示所有直流電源換成交流接地的 CMOS 疊接放大器，四顆電晶體的 $g_m$ 與 $r_o$ 均相同，輸入訊號為 $v_i$。 (a) 求 $R_1, R_2, R_3$（假設 $g_m r_o \gg 1$）。 (b) 以 $v_i$ 表示 $i_1$ 至 $i_7$。 (c) 以 $v_i$ 表示 $v_1, v_2, v_3$。 (d) 若 $v_i$ 為峰值 $5\,\text{mV}$ 正弦波且 $g_m r_o = 20$，繪出並標示 $v_1, v_2, v_3$ 波形。

**Original (EN):** 8.73 The purpose of this problem is to investigate the signal currents and voltages at various points throughout a cascode amplifier circuit. Figure P8.73 shows a CMOS cascode amplifier with all dc voltages replaced with signal grounds. As well, we have explicitly shown the resistance $r_o$ of each of the four transistors. For simplicity, we are assuming that the four transistors have the same $g_m$ and $r_o$. The amplifier is fed with a signal $v_i$. (a) Determine $R_1, R_2$, and $R_3$. Assume $g_m r_o \gg 1$. (b) Determine $i_1, i_2, i_3, i_4, i_5, i_6$, and $i_7$, all in terms of $v_i$. (Hint: Use the current-divider rule at the drain of $Q_1$.) (c) Determine $v_1, v_2$, and $v_3$, all in terms of $v_i$. (d) If $v_i$ is a $5\,\text{mV}$ peak sine wave and $g_m r_o = 20$, sketch and clearly label the waveforms of $v_1, v_2$, and $v_3$.

![Figure P8.73 CMOS 疊接放大器訊號分布](../assets/images/ch8-fig-p8-73.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-74" title="Problem 8.74｜雙重疊接放大器分析" type="homework" source="Sedra/Smith 8e p.572 (PDF 602), Problem 8.74" topic="疊接放大器 (Cascode)">

**中文題幹：** Fig. P8.74 為「雙重疊接」（double cascode）放大器，額外加入 CG 電晶體 $Q_3$ 使輸出電阻再乘上 $(g_{m3} r_{o3})$。求輸出電阻 $R_o$ 與電壓增益 $A_{vo} \equiv v_o / v_i$（假設電流源負載理想）。對相同電晶體 $g_m = 2\,\text{mA/V}$、$r_o = 15\,\text{k}\Omega$，求 $R_o$ 與 $A_{vo}$。

**Original (EN):** 8.74 Figure P8.74 shows an amplifier known as a "double cascode." It uses an additional CG transistor $Q_3$ to increase the resistance by an additional factor $(g_{m3} r_{o3})$. Find an expression for the output resistance $R_o$ and the voltage gain $A_{vo} \equiv v_o/v_i$ (assume the current-source load to be ideal). For identical transistors with $g_m = 2\,\text{mA/V}$ and $r_o = 15\,\text{k}\Omega$, find $R_o$ and $A_{vo}$.

![Figure P8.74 雙重疊接放大器](../assets/images/ch8-fig-p8-74.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-75" title="Problem 8.75｜PNP 疊接電流源輸出電阻" type="homework" source="Sedra/Smith 8e p.572 (PDF 602), Problem 8.75" topic="疊接放大器 (Cascode)">

**中文題幹：** 由兩顆 $\beta = 50$、$V_A = 6\,\text{V}$ 的 $pnp$ 電晶體組成之疊接電流源，供應 $0.2\,\text{mA}$ 電流。其輸出電阻為何？

**Original (EN):** 8.75 A cascode current source formed of two $pnp$ transistors for which $\beta = 50$ and $V_A = 6\,\text{V}$ supplies a current of $0.2\,\text{mA}$. What is the output resistance?

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-76" title="Problem 8.76｜BJT 疊接電流源品質因數" type="homework" source="Sedra/Smith 8e p.572 (PDF 602), Problem 8.76" topic="疊接放大器 (Cascode)">

**中文題幹：** 利用 Eq. (8.86) 證明由相同 $pnp$ 電晶體構成的 BJT 疊接電流源滿足 $IR_o = \dfrac{|V_A|}{(V_T/|V_A|) + (1/\beta)}$。對 $|V_A| = 5\,\text{V}$、$\beta = 50$ 計算 $IR_o$，並求 $I = 0.1, 0.5, 1.0\,\text{mA}$ 時的 $R_o$。

**Original (EN):** 8.76 Use Eq. (8.86) to show that for a BJT cascode current source utilizing identical $pnp$ transistors and supplying a current $I$, $IR_o = \dfrac{|V_A|}{(V_T/|V_A|) + (1/\beta)}$. Evaluate the figure-of-merit $IR_o$ for the case $|V_A| = 5\,\text{V}$ and $\beta = 50$. Now find $R_o$ for the cases of $I = 0.1, 0.5$, and $1.0\,\text{mA}$.

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-77" title="Problem 8.77｜BJT 疊接放大器電壓增益" type="homework" source="Sedra/Smith 8e p.572 (PDF 602), Problem 8.77" topic="疊接放大器 (Cascode)">

**中文題幹：** 考慮 Fig. 8.34 的 BJT 疊接放大器，假設所有電晶體具相同 $\beta$ 與 $r_o$。證明電壓增益可寫成 $A_v = -\dfrac{1}{2}\dfrac{|V_A|/V_T}{(V_T/|V_A|) + (1/\beta)}$，並計算 $|V_A| = 5\,\text{V}$、$\beta = 50$ 時的 $A_v$。

**Original (EN):** 8.77 Consider the BJT cascode amplifier of Fig. 8.34 for the case that all transistors have equal $\beta$ and $r_o$. Show that the voltage gain $A_v$ can be expressed in the form $A_v = -\frac{1}{2}\frac{|V_A|/V_T}{(V_T/|V_A|) + (1/\beta)}$. Evaluate $A_v$ for the case $|V_A| = 5\,\text{V}$ and $\beta = 50$. Note that except for the fact that $\beta$ depends on $I$ as a second-order effect, the gain is independent of the bias current $I$!

![Figure 8.34](../assets/images/ch8-fig-8-34.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-78" title="Problem 8.78｜雙極性疊接放大器增益計算" type="homework" source="Sedra/Smith 8e p.572 (PDF 602), Problem 8.78" topic="疊接放大器 (Cascode)">

**中文題幹：** 一個雙極性疊接放大器的電流源負載輸出電阻為 $\beta r_o$。設 $\beta = 50$、$|V_A| = 32\,\text{V}$、$I = 0.25\,\text{mA}$，求電壓增益 $A_v$。

**Original (EN):** 8.78 A bipolar cascode amplifier has a current-source load with an output resistance $\beta r_o$. Let $\beta = 50$, $|V_A| = 32\,\text{V}$, and $I = 0.25\,\text{mA}$. Find the voltage gain $A_v$.

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-79" title="Problem 8.79｜BJT 與 MOSFET 疊接元件比較" type="homework" source="Sedra/Smith 8e p.572–573 (PDF 602–603), Problem 8.79" topic="疊接放大器 (Cascode)">

**中文題幹：** 本題比較使用 BJT 與 MOSFET 作為疊接元件的差異。參考 Fig. P8.79，已知 $I = 100\,\mu\text{A}$、$\beta = 125$、$\mu_n C_{ox} = 400\,\mu\text{A/V}^2$、$W/L = 25$、$V_A = 1.8\,\text{V}$，分別計算電路 (a) 與 (b) 的 $g_{m1}, R_o, A_{vo}$。

**Original (EN):** 8.79 In this problem, we will explore the difference between using a BJT as cascode device and a MOSFET as cascode device. Refer to Fig. P8.79. Given the following data, calculate $g_{m1}, R_o$, and $A_{vo}$ for the circuits (a) and (b): $I = 100\,\mu\text{A}$, $\beta = 125$, $\mu_n C_{ox} = 400\,\mu\text{A/V}^2$, $W/L = 25$, $V_A = 1.8\,\text{V}$.

![Figure P8.79 BJT 與 MOSFET 疊接元件比較](../assets/images/ch8-fig-p8-79.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-80" title="Problem 8.80｜IC 源極跟隨器完整分析" type="homework" source="Sedra/Smith 8e p.573 (PDF 603), Problem 8.80" topic="源極跟隨器">

**中文題幹：** 一個源極跟隨器的參數為 $k'_n = 400\,\mu\text{A/V}^2$、$V'_A = 9\,\text{V}/\mu\text{m}$、$\chi = 0.2$、$L = 0.6\,\mu\text{m}$、$W = 12\,\mu\text{m}$、$V_t = 0.5\,\text{V}$，須在輸入與輸出間提供 $0.8\,\text{V}$ 直流位準偏移。求所需偏壓電流 $I$、$g_m, g_{mb}, r_o, A_{vo}, R_o$（假設偏壓電流源輸出電阻等於 $r_o$），以及接上 $3\,\text{k}\Omega$ 負載電阻時的電壓增益。

**Original (EN):** 8.80 A source follower for which $k'_n = 400\,\mu\text{A/V}^2$, $V'_A = 9\,\text{V}/\mu\text{m}$, $\chi = 0.2$, $L = 0.6\,\mu\text{m}$, $W = 12\,\mu\text{m}$, and $V_t = 0.5\,\text{V}$ is required to provide a dc level shift (between input and output) of $0.8\,\text{V}$. What must the bias current be? Find $g_m, g_{mb}, r_o, A_{vo}$, and $R_o$. Assume that the bias current source has an output resistance equal to $r_o$. Also find the voltage gain when a load resistance of $3\,\text{k}\Omega$ is connected to the output.

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-81" title="Problem 8.81｜0.13-μm 疊接 NMOS 電流鏡" type="homework" source="Sedra/Smith 8e p.573 (PDF 603), Problem 8.81" topic="改良型電流鏡">

**中文題幹：** 考慮採用 Appendix K Table K.1 之 $0.13\,\mu\text{m}$ CMOS 製程的疊接 NMOS 電流鏡，所有電晶體 $W/L = 3.9\,\mu\text{m}/0.39\,\mu\text{m}$，$I_{\text{REF}} = 50\,\mu\text{A}$。求輸出所需最低電壓與輸出電阻。

**Original (EN):** 8.81 Consider a cascode NMOS mirror using devices fabricated in the $0.13\,\mu\text{m}$ CMOS process specified in Table K.1 (Appendix K). Let all transistors have $W/L = 3.9\,\mu\text{m}/0.39\,\mu\text{m}$, and let $I_{\text{REF}} = 50\,\mu\text{A}$. Find the minimum voltage required at the output and the output resistance.

![Table K.1 CMOS 製程典型參數（Appendix K）](../assets/images/appendix-table-k-1.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-82" title="Problem 8.82｜0.18-μm 疊接 NMOS 電流鏡模擬與分析" type="homework" source="Sedra/Smith 8e p.573 (PDF 603), Problem 8.82" topic="改良型電流鏡">

**中文題幹：** Fig. 8.36 的疊接 NMOS 電流鏡採用 Appendix K Table K.1 之 $0.18\,\mu\text{m}$ CMOS 製程，所有元件 $L = 0.54\,\mu\text{m}$，$W_1 = W_4 = 2.7\,\mu\text{m}$，$W_2 = W_3 = 27\,\mu\text{m}$，$I_{\text{REF}} = 20\,\mu\text{A}$。求輸出電流、$Q_2$ 與 $Q_3$ 閘極電壓、維持正常電流源工作的最低輸出電壓、$Q_2$ 與 $Q_3$ 的 $g_m$ 與 $r_o$，以及電流鏡的輸出電阻。

**Original (EN):** SIM 8.82 A particular cascoded NMOS current mirror, such as that shown in Fig. 8.36, is fabricated in the $0.18\,\mu\text{m}$ CMOS process specified in Table K.1 (Appendix K). All transistors have equal channel lengths $L = 0.54\,\mu\text{m}$. Width $W_1 = W_4 = 2.7\,\mu\text{m}$, and $W_2 = W_3 = 27\,\mu\text{m}$. The reference current $I_{\text{REF}}$ is $20\,\mu\text{A}$. What output current results? What are the voltages at the gates of $Q_2$ and $Q_3$? What is the lowest voltage at the output for which proper current-source operation is possible? What are the values of $g_m$ and $r_o$ of $Q_2$ and $Q_3$? What is the output resistance of the mirror?

![Figure 8.36](../assets/images/ch8-fig-8-36.png)

![Table K.1 CMOS 製程典型參數（Appendix K）](../assets/images/appendix-table-k-1.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-83" title="Problem 8.83｜雙重疊接電流鏡輸出電阻" type="homework" source="Sedra/Smith 8e p.573 (PDF 603), Problem 8.83" topic="改良型電流鏡">

**中文題幹：** 為了進一步提高輸出電阻，可如 Fig. P8.83 再增加一層疊接結構。求此雙重疊接電流鏡的輸出電阻。

**Original (EN):** 8.83 To further increase the output resistance of a cascode current source or current mirror, another level of cascoding can be employed as shown in Fig. P8.83. Find the output resistance of this double-cascode current mirror.

![Figure P8.83 雙重疊接電流鏡](../assets/images/ch8-fig-p8-83.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-84" title="Problem 8.84｜Wilson BJT 電流鏡分析" type="homework" source="Sedra/Smith 8e p.573 (PDF 603), Problem 8.84" topic="改良型電流鏡">

**中文題幹：** 考慮 Fig. 8.37(a) 的 Wilson 電流鏡，參考電流 $I_{\text{REF}} = 0.2\,\text{mA}$，$\beta = 100$、$V_A = 20\,\text{V}$。求輸出電阻 $R_o$，以及 $Q_3$ 集極電壓改變 $+1\,\text{V}$ 時 $I_O$ 的絕對變化量與百分比變化。

**Original (EN):** 8.84 Consider the Wilson current-mirror circuit of Fig. 8.37(a) when supplied with a reference current $I_{\text{REF}}$ of $0.2\,\text{mA}$. Find the output resistance $R_o$. What is the change in $I_O$ corresponding to a change of $+1\,\text{V}$ in the voltage at the collector of $Q_3$? Give both the absolute value and the percentage change. Let $\beta = 100$ and $V_A = 20\,\text{V}$.

![Figure 8.37](../assets/images/ch8-fig-8-37.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-85" title="Problem 8.85｜改良型雙輸出 Wilson 電流鏡" type="homework" source="Sedra/Smith 8e p.573 (PDF 603), Problem 8.85" topic="改良型電流鏡">

**中文題幹：** (a) Fig. P8.85 為改良型 Wilson 電流鏡，輸出電晶體拆分成兩顆匹配電晶體 $Q_3, Q_4$。以 $I_{\text{REF}}$ 與 $\beta$ 表示 $I_{O1}$ 與 $I_{O2}$。 (b) 利用此概念搭配 $0.7\,\text{mA}$ 參考電流源設計產生 $0.1\,\text{mA}$、$0.2\,\text{mA}$、$0.4\,\text{mA}$ 的電路；若 $\beta = 50$，實際產生的電流各為多少？

**Original (EN):** D 8.85 (a) The circuit in Fig. P8.85 is a modified version of the Wilson current mirror. Here the output transistor is "split" into two matched transistors, $Q_3$ and $Q_4$. Find $I_{O1}$ and $I_{O2}$ in terms of $I_{\text{REF}}$. Assume all transistors to be matched with current gain $\beta$. (b) Use this idea to design a circuit that generates currents of $0.1\,\text{mA}$, $0.2\,\text{mA}$, and $0.4\,\text{mA}$, using a reference current source of $0.7\,\text{mA}$. What are the actual values of the currents generated for $\beta = 50$?

![Figure P8.85 改良型雙輸出 Wilson 電流鏡](../assets/images/ch8-fig-p8-85.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-86" title="Problem 8.86｜PNP Wilson 電流源設計" type="homework" source="Sedra/Smith 8e p.573–574 (PDF 603–604), Problem 8.86" topic="改良型電流鏡">

**中文題幹：** 使用 $pnp$ 版本的 Wilson 電流鏡設計 $0.1\,\text{mA}$ 電流源，要求輸出端電壓低至 $-1.5\,\text{V}$ 時仍能運作。若電源為 $\pm 1.5\,\text{V}$，輸出端最高可能電壓為何？

**Original (EN):** D 8.86 Use the $pnp$ version of the Wilson current mirror to design a $0.1\,\text{mA}$ current source. The current source is required to operate with the voltage at its output terminal as low as $-1.5\,\text{V}$. If the power supplies available are $\pm 1.5\,\text{V}$, what is the highest voltage possible at the output terminal?

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-87" title="Problem 8.87｜Wilson 電流鏡增量輸入電阻" type="homework" source="Sedra/Smith 8e p.574 (PDF 604), Problem 8.87" topic="改良型電流鏡">

**中文題幹：** 對 Fig. 8.37(a) 的 Wilson 電流鏡，證明參考電流源 $I_{\text{REF}}$ 所見的增量輸入電阻約為 $2V_T / I_{\text{REF}}$（忽略 Early 效應並假設輸出交流接地），並求 $I_{\text{REF}} = 0.2\,\text{mA}$ 時的 $R_{\text{in}}$。

**Original (EN):** *8.87 For the Wilson current mirror of Fig. 8.37(a), show that the incremental input resistance seen by $I_{\text{REF}}$ is approximately $2V_T/I_{\text{REF}}$. (Neglect the Early effect in this derivation and assume a signal ground at the output.) Evaluate $R_{\text{in}}$ for $I_{\text{REF}} = 0.2\,\text{mA}$.

![Figure 8.37](../assets/images/ch8-fig-8-37.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-88" title="Problem 8.88｜0.13-μm Wilson MOS 電流鏡" type="homework" source="Sedra/Smith 8e p.574 (PDF 604), Problem 8.88" topic="改良型電流鏡">

**中文題幹：** Fig. 8.38(a) 的 Wilson MOS 電流鏡採用 Appendix K Table K.1 之 $0.13\,\mu\text{m}$ CMOS 製程，三顆電晶體相同，$L = 4L_{\min}$、$W/L = 16$、$I_{\text{REF}} = 100\,\mu\text{A}$。求 $Q_1, Q_2$ 閘極電壓、$Q_3$ 閘極電壓、$Q_3$ 汲極最低電壓與輸出電阻 $R_o$。

**Original (EN):** 8.88 The Wilson MOS mirror in Fig. 8.38(a) is fabricated in the $0.13\,\mu\text{m}$ CMOS process specified in Table K.1 (Appendix K). All three transistors are identical with channel length $L = 4L_{\min}$ and $W/L = 16$. For $I_{\text{REF}} = 100\,\mu\text{A}$, find the voltage at the gates of $Q_1$ and $Q_2$, and the voltage at the gate of $Q_3$. What is the minimum voltage required at the drain of $Q_3$ for proper operation of the mirror? Find the output resistance $R_o$.

![Figure 8.38](../assets/images/ch8-fig-8-38.png)

![Table K.1 CMOS 製程典型參數（Appendix K）](../assets/images/appendix-table-k-1.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-89" title="Problem 8.89｜Wilson MOS 電流鏡增量輸入電阻" type="homework" source="Sedra/Smith 8e p.574 (PDF 604), Problem 8.89" topic="改良型電流鏡">

**中文題幹：** 證明 Fig. 8.38(a) Wilson MOS 電流鏡的增量輸入電阻為 $2/g_m$（三顆電晶體相同、忽略 Early 效應並假設輸出交流接地）。

**Original (EN):** 8.89 Show that the incremental input resistance (seen by $I_{\text{REF}}$) for the Wilson MOS mirror of Fig. 8.38(a) is $2/g_m$. Assume that all three transistors are identical and neglect the Early effect. Also, assume a signal ground at the output. (Hint: Replace all transistors by their T model and remember that $Q_1$ is equivalent to a resistance $1/g_m$.)

![Figure 8.38](../assets/images/ch8-fig-8-38.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-90" title="Problem 8.90｜Wilson MOS 電流鏡系統誤差與改良" type="homework" source="Sedra/Smith 8e p.574 (PDF 604), Problem 8.90" topic="改良型電流鏡">

**中文題幹：** 考慮三顆相同電晶體組成的 Wilson MOS 電流鏡（Fig. 8.38(a)），$W/L = 10$、$\mu_n C_{ox} = 400\,\mu\text{A/V}^2$、$V_{tn} = 0.5\,\text{V}$、$V_A = 18\,\text{V}$、$I_{\text{REF}} = 180\,\mu\text{A}$。 (a) 忽略 Early 效應估計 $V_{OV}$ 與 $V_{GS}$。 (b) 因 $Q_1, Q_2$ 的 $V_{DS}$ 不同，估計電流差並求 $I_O$。 (c) 如 Fig. 8.38(c) 加入二極體接法 $Q_4$ 消除系統誤差後，估計 $I_O$。 (d) 輸出節點最低允許電壓為何？ (e) 說明 $Q_4$ 不影響輸出電阻，並求 $R_o$。 (f) $\Delta V_O = 1\,\text{V}$ 時 $I_O$ 的絕對與百分比變化為何？

**Original (EN):** *8.90 Consider the Wilson MOS mirror of Fig. 8.38(a) for the case of all transistors identical, with $W/L = 10$, $\mu_n C_{ox} = 400\,\mu\text{A/V}^2$, $V_{tn} = 0.5\,\text{V}$, and $V_A = 18\,\text{V}$. The mirror is fed with $I_{\text{REF}} = 180\,\mu\text{A}$. (a) Obtain an estimate of $V_{OV}$ and $V_{GS}$ at which the three transistors are operating, by neglecting the Early effect. (b) Noting that $Q_1$ and $Q_2$ are operating at different $V_{DS}$, obtain an approximate value for the difference in their currents and hence determine $I_O$. (c) To eliminate the systematic error between $I_O$ and $I_{\text{REF}}$ caused by the difference in $V_{DS}$ between $Q_1$ and $Q_2$, a diode-connected transistor $Q_4$ can be added to the circuit as shown in Fig. 8.38(c). What do you estimate $I_O$ to be now? (d) What is the minimum allowable voltage at the output node of the mirror? (e) Convince yourself that $Q_4$ will have no effect on the output resistance of the mirror. Find $R_o$. (f) What is the change in $I_O$ (both absolute value and percentage) that results from $\Delta V_O = 1\,\text{V}$?

![Figure 8.38](../assets/images/ch8-fig-8-38.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-91" title="Problem 8.91｜改良型 Wilson BJT 電流鏡" type="homework" source="Sedra/Smith 8e p.574 (PDF 604), Problem 8.91" topic="改良型電流鏡">

**中文題幹：** 運用 Fig. 8.38(c) 改良型 Wilson MOS 電流鏡的概念，修改 Fig. 8.37(a) 的 Wilson BJT 電流鏡，以消除因 $Q_1$ 與 $Q_2$ 之 $V_{CE}$ 差異所造成的系統誤差。

**Original (EN):** 8.91 Using the idea employed in the modified Wilson MOS mirror in Fig. 8.38(c), modify the Wilson BJT mirror of Fig. 8.37(a) to eliminate the systematic error resulting from the difference in $V_{CE}$ of $Q_1$ and $Q_2$.

![Figure 8.38](../assets/images/ch8-fig-8-38.png)

![Figure 8.37](../assets/images/ch8-fig-8-37.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-92" title="Problem 8.92｜Widlar 電流源設計" type="homework" source="Sedra/Smith 8e p.574 (PDF 604), Problem 8.92" topic="改良型電流鏡">

**中文題幹：** (a) 利用 $200\,\mu\text{A}$ 參考電流設計一個提供 $20\,\mu\text{A}$ 輸出電流的 Widlar 電流源（假設 $\beta$ 很高）。 (b) 若 $\beta = 200$、$V_A = 50\,\text{V}$，求輸出電阻以及輸出電壓改變 $5\,\text{V}$ 時的輸出電流變化量。

**Original (EN):** D 8.92 (a) Utilizing a reference current of $200\,\mu\text{A}$, design a Widlar current source to provide an output current of $20\,\mu\text{A}$. Assume $\beta$ to be high. (b) If $\beta = 200$ and $V_A = 50\,\text{V}$, find the value of the output resistance, and find the change in output current corresponding to a $5\,\text{V}$ change in output voltage.

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-93" title="Problem 8.93｜Widlar 改良電流源電路" type="homework" source="Sedra/Smith 8e p.574 (PDF 604), Problem 8.93" topic="改良型電流鏡">

**中文題幹：** (a) 對 Fig. P8.93 電路，假設 BJT 的 $\beta$ 很高且在 $1\,\text{mA}$ 時 $v_{BE} = 0.7\,\text{V}$。求使 $I_O = 10\,\mu\text{A}$ 的電阻 $R$ 值。 (b) 對 (a) 的設計，若 $\beta = 100$、$V_A = 50\,\text{V}$，求 $R_o$。

**Original (EN):** D 8.93 (a) For the circuit in Fig. P8.93, assume BJTs with high $\beta$ and $v_{BE} = 0.7\,\text{V}$ at $1\,\text{mA}$. Find the value of $R$ that will result in $I_O = 10\,\mu\text{A}$. (b) For the design in (a), find $R_o$ assuming $\beta = 100$ and $V_A = 50\,\text{V}$.

![Figure P8.93 Widlar 電流源電路](../assets/images/ch8-fig-p8-93.png)

</PracticeCard>

<PracticeCard id="elec-ch8-problem-8-94" title="Problem 8.94｜與電源無關的偏壓電流源" type="homework" source="Sedra/Smith 8e p.574 (PDF 604), Problem 8.94" topic="改良型電流鏡">

**中文題幹：** 若 Fig. P8.94 中的 $pnp$ 電晶體以尺度電流 $I_S$ 的指數關係描述，證明直流電流 $I$ 滿足 $IR = V_T \ln(I/I_S)$（假設 $Q_1, Q_2$ 匹配且 $Q_3, Q_4, Q_5$ 匹配）。求產生 $I = 100\,\mu\text{A}$ 的電阻 $R$ 值（已知 BJT 在 $I_E = 1\,\text{mA}$ 時 $V_{EB} = 0.7\,\text{V}$）。

**Original (EN):** D 8.94 If the $pnp$ transistor in the circuit of Fig. P8.94 is characterized by its exponential relationship with a scale current $I_S$, show that the dc current $I$ is determined by $IR = V_T \ln(I/I_S)$. Assume $Q_1$ and $Q_2$ to be matched and $Q_3, Q_4$, and $Q_5$ to be matched. Find the value of $R$ that yields a current $I = 100\,\mu\text{A}$. For the BJT, $V_{EB} = 0.7\,\text{V}$ at $I_E = 1\,\text{mA}$.

![Figure P8.94 偏壓電流產生電路](../assets/images/ch8-fig-p8-94.png)

</PracticeCard>
