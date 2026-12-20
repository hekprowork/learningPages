# Chapter 9 Problems (9.59–9.116)

> 來源：Sedra & Smith《Microelectronic Circuits》8e, Chapter 9（PDF p.693–702 / 印刷頁 p.663–672）。

<PracticeCard id="elec-ch9-problem-9-59" title="Problem 9.59｜具 1% W/L 失配之 MOS 差動放大器 CMRR 設計" type="homework" source="Sedra/Smith 8e p.663 (PDF 693), Problem 9.59" topic="共模拒斥比（CMRR）">

**中文題幹：** 設計一 MOS 差動放大器使其 CMRR 達 $74\,\text{dB}$。電路中唯一的失配來源是兩顆電晶體的 $W/L$ 比值存在 $1\%$ 差異。設 $I = 100\,\mu\text{A}$，並假設所有電晶體皆操作在 $V_{OV} = 0.2\,\text{V}$。在可用的 $0.18\text{-}\mu\text{m}$ CMOS 製程中，$V'_A = 5\,\text{V/}\mu\text{m}$。求電流源電晶體所需的通道長度 $L$？若將該電流源電晶體以相同電晶體進行叠接（cascode），CMRR 會變為多少？

**Original (EN):** 9.59 Design a MOS differential amplifier to have a CMRR of $74\,\text{dB}$. The only source of mismatch in the circuit is a $1\%$ difference between the $W/L$ ratios of the two transistors. Let $I = 100\,\mu\text{A}$ and assume that all transistors are operated at $V_{OV} = 0.2\,\text{V}$. For the $0.18\text{-}\mu\text{m}$ CMOS fabrication process available, $V'_A = 5\,\text{V/}\mu\text{m}$. What is the value of $L$ required for the current-source transistor? If the current-source transistor is cascoded with an identical transistor, what will the CMRR value become?

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-60" title="Problem 9.60｜利用叠接電流源將 CMRR 由 60 dB 提升至 100 dB" type="homework" source="Sedra/Smith 8e p.663 (PDF 693), Problem 9.60" topic="共模拒斥比（CMRR）">

**中文題幹：** 使用簡單電流源提供偏壓電流 $I$ 的 MOS 差動放大器，其 CMRR 為 $60\,\text{dB}$。若需透過在電流源加上一顆叠接（cascode）電晶體將 CMRR 提高至 $100\,\text{dB}$，則該叠接電晶體的本質增益 $A_0$ 必須為多少？若叠接電晶體操作於 $V_{OV} = 0.2\,\text{V}$，其 $V_A$ 需為何？若該製程之 $V'_A = 5\,\text{V/}\mu\text{m}$，求叠接電晶體的通道長度 $L$。

**Original (EN):** D 9.60 A MOS differential amplifier utilizing a simple current source to provide the bias current $I$ has a CMRR of $60\,\text{dB}$. If the CMRR must be raised to $100\,\text{dB}$ by adding a cascode transistor to the current source, what must the intrinsic gain $A_0$ of the cascode transistor be? If the cascode transistor is operated at $V_{OV} = 0.2\,\text{V}$, what must its $V_A$ be? If for the specific technology utilized $V'_A = 5\,\text{V/}\mu\text{m}$, specify the channel length $L$ of the cascode transistor.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-61" title="Problem 9.61｜電阻偏壓 BJT 差動放大器與 CMRR 分析" type="homework" source="Sedra/Smith 8e p.663 (PDF 693), Problem 9.61" topic="共模拒斥比（CMRR）">

**中文題幹：** Fig. P9.61 的差動放大器利用連接至負電源的電阻來建立偏壓電流 $I$。 (a) 當 $v_{B1} = v_{id}/2$ 且 $v_{B2} = -v_{id}/2$（$v_{id}$ 為平均值為零的小訊號）時，求差動增益大小 $|v_o/v_{id}|$。 (b) 當 $v_{B1} = v_{B2} = v_{icm}$（$v_{icm}$ 平均值為零）時，求共模增益大小 $|v_o/v_{icm}|$。 (c) 計算 CMRR。 (d) 若 $v_{B1} = 0.1\sin(2\pi \times 60 t) + 0.005\sin(2\pi \times 1000 t)\,\text{V}$，$v_{B2} = 0.1\sin(2\pi \times 60 t) - 0.005\sin(2\pi \times 1000 t)\,\text{V}$，求 $v_o$。

**Original (EN):** 9.61 The differential amplifier circuit of Fig. P9.61 utilizes a resistor connected to the negative power supply to establish the bias current $I$. (a) For $v_{B1} = v_{id}/2$ and $v_{B2} = -v_{id}/2$, where $v_{id}$ is a small signal with zero average, find the magnitude of the differential gain, $|v_o/v_{id}|$. (b) For $v_{B1} = v_{B2} = v_{icm}$, where $v_{icm}$ has a zero average, find the magnitude of the common-mode gain, $|v_o/v_{icm}|$. (c) Calculate the CMRR. (d) If $v_{B1} = 0.1\sin 2\pi \times 60t + 0.005\sin 2\pi \times 1000t$ volts, and $v_{B2} = 0.1\sin 2\pi \times 60t - 0.005\sin 2\pi \times 1000t$ volts, find $v_o$.

![Figure P9.61 電阻偏壓 BJT 差動放大器](../assets/images/ch9-fig-p9-61.png)

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-62" title="Problem 9.62｜基本 BJT 差動放大器差動與共模參數計算" type="homework" source="Sedra/Smith 8e p.663–664 (PDF 693–694), Problem 9.62" topic="共模拒斥比（CMRR）">

**中文題幹：** 考慮基本 BJT 差動電路，電晶體具 $\beta = 120$ 與 $V_A = 80\,\text{V}$，$I = 0.2\,\text{mA}$，$R_{EE} = 400\,\text{k}\Omega$，$R_C = 20\,\text{k}\Omega$，集極電阻匹配誤差為 $2\%$。求：(a) 差動增益；(b) 差動輸入電阻；(c) 共模增益；(d) 共模拒斥比；(e) 共模輸入電阻。

**Original (EN):** 9.62 Consider the basic differential circuit in which the transistors have $\beta = 120$ and $V_A = 80\,\text{V}$, with $I = 0.2\,\text{mA}$, $R_{EE} = 400\,\text{k}\Omega$, and $R_C = 20\,\text{k}\Omega$. The collector resistances are matched to within $2\%$. Find: (a) the differential gain (b) the differential input resistance (c) the common-mode gain (d) the common-mode rejection ratio (e) the common-mode input resistance.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-63" title="Problem 9.63｜差動與共模半電路分析（含 1% RC 誤差）" type="homework" source="Sedra/Smith 8e p.664 (PDF 694), Problem 9.63" topic="共模拒斥比（CMRR）">

**中文題幹：** 對 Fig. P9.63 的差動放大器，辨識並繪出差動半電路與共模半電路。假設電阻 $R_C$ 具 $1\%$ 容差，求差動增益、差動輸入電阻、共模增益與共模輸入電阻。設電晶體 $\beta = 100$、$V_A = 100\,\text{V}$。

**Original (EN):** 9.63 For the differential amplifier shown in Fig. P9.63, identify and sketch the differential half-circuit and the common-mode half-circuit. Find the differential gain, the differential input resistance, the common-mode gain assuming the resistances $R_C$ have $1\%$ tolerance, and the common-mode input resistance. For these transistors, $\beta = 100$ and $V_A = 100\,\text{V}$.

![Figure P9.63 差動放大器半電路分析](../assets/images/ch9-fig-p9-63.png)

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-64" title="Problem 9.64｜簡單電流源偏壓 BJT 差動對的共模輸入電阻" type="homework" source="Sedra/Smith 8e p.664 (PDF 694), Problem 9.64" topic="共模拒斥比（CMRR）">

**中文題幹：** 在雙極性差動放大器電路中，偏壓電流產生器由操作在 $200\,\mu\text{A}$ 的簡單共射極電晶體構成。該電晶體與差動對電晶體皆具 $V_A = 30\,\text{V}$ 與 $\beta = 60$。假設 $R_C \ll r_o$，求所產生的共模輸入電阻。

**Original (EN):** 9.64 In a bipolar differential-amplifier circuit, the bias current generator consists of a simple common-emitter transistor operating at $200\,\mu\text{A}$. For this transistor, and those used in the differential pair, $V_A = 30\,\text{V}$ and $\beta = 60$. What common-mode input resistance would result? Assume $R_C \ll r_o$.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-65" title="Problem 9.65｜簡單鏡與威爾遜鏡偏壓之 CMRR 比較" type="homework" source="Sedra/Smith 8e p.664 (PDF 694), Problem 9.65" topic="共模拒斥比（CMRR）">

**中文題幹：** 某雙極性差動放大器 $I = 0.2\,\text{mA}$，電晶體 $V_A = 20\,\text{V}$、$\beta = 100$，集極電阻 $R_C = 10\,\text{k}\Omega$ 且匹配誤差為 $10\%$。求：(a) 差動增益；(b) 若偏壓電流 $I$ 由簡單電流鏡產生，求共模增益與 CMRR；(c) 若偏壓電流 $I$ 由 Wilson 電流鏡產生（參考 Eq. 8.98 之 $R_o$），求共模增益與 CMRR。

**Original (EN):** 9.65 A bipolar differential amplifier with $I = 0.2\,\text{mA}$ utilizes transistors for which $V_A = 20\,\text{V}$ and $\beta = 100$. The collector resistances $R_C = 10\,\text{k}\Omega$ and are matched to within $10\%$. Find: (a) the differential gain (b) the common-mode gain and the CMRR if the bias current $I$ is generated using a simple current mirror (c) the common-mode gain and the CMRR if the bias current $I$ is generated using a Wilson mirror. (Refer to Eq. 8.98 for $R_o$ of the Wilson mirror.)

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-66" title="Problem 9.66｜最大化 10 kΩ 負載擺幅的 BJT 差動放大器設計" type="homework" source="Sedra/Smith 8e p.664 (PDF 694), Problem 9.66" topic="共模拒斥比（CMRR）">

**中文題幹：** 設計一差動放大器以提供最大可能訊號至一對 $10\text{-k}\Omega$ 負載電阻。輸入差動訊號為峰值 $5\,\text{mV}$ 的弦波，施加於一輸入端而另一端接地。電源 $V_{CC} = 5\,\text{V}$。為決定所需偏壓電流 $I$，先推導存在輸入訊號時兩集極總電壓與 $V_{CC}$、$I$ 的關係式，再要求兩顆電晶體皆遠離飽和區（最小 $v_{CB} \approx 0\,\text{V}$），從而決定 $I$ 值。求此設計達成之差動增益與兩集極間訊號電壓振幅。假設 $\alpha \simeq 1$。

**Original (EN):** D 9.66 Design a differential amplifier to provide the largest possible signal to a pair of $10\text{-k}\Omega$ load resistances. The input differential signal is a sinusoid of $5\text{-mV}$ peak amplitude, which is applied to one input terminal while the other input terminal is grounded. The power supply $V_{CC}$ available is $5\,\text{V}$. To determine the required bias current $I$, derive an expression for the total voltage at each of the collectors in terms of $V_{CC}$ and $I$ in the presence of the input signal. Then impose the condition that both transistors remain well out of saturation with a minimum $v_{CB}$ of roughly $0\,\text{V}$. Thus determine the required value of $I$. For this design, what differential gain is achieved? What is the amplitude of the signal voltage obtained between the two collectors? Assume $\alpha \simeq 1$.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-67" title="Problem 9.67｜雙單端輸出 BJT 差動放大器完整設計" type="homework" source="Sedra/Smith 8e p.664 (PDF 694), Problem 9.67" topic="共模拒斥比（CMRR）">

**中文題幹：** 設計一提供兩個單端輸出（於集極）的 BJT 差動放大器。要求至每個輸出的差動增益至少 $100\,\text{V/V}$、差動輸入電阻 $> 10\,\text{k}\Omega$、至每個輸出的共模增益不大於 $0.1\,\text{V/V}$。使用 $2\text{-mA}$ 電流源偏壓。繪出完整電路、標示元件值與適合之電源電壓（允許各集極 $\pm 2\,\text{V}$ 擺幅與最高 $+3\,\text{V}$ 輸入共模電壓）。指定偏壓電流源最小輸出電阻；若以簡單鏡實現，求最小 $V_A$。可用 BJT 之 $\beta > 100$。當偏壓源具最低可接受輸出電阻時，求共模輸入電阻。

**Original (EN):** D *9.67 Design a BJT differential amplifier that provides two single-ended outputs (at the collectors). The amplifier is to have a differential gain (to each of the two outputs) of at least $100\,\text{V/V}$, a differential input resistance $> 10\,\text{k}\Omega$, and a common-mode gain (to each of the two outputs) no greater than $0.1\,\text{V/V}$. Use a $2\text{-mA}$ current source for biasing. Give the complete circuit with component values and suitable power supplies that allow for $\pm 2\,\text{V}$ swing at each collector and an input common-mode voltage as high as $+3\,\text{V}$. Specify the minimum value that the output resistance of the bias current source must have. If the current source is realized by a simple mirror, what must the minimum value of $V_A$ be? The BJTs available have $\beta > 100$. What is the value of the input common-mode resistance when the bias source has the lowest acceptable output resistance?

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-68" title="Problem 9.68｜由單端與差動 CMRR 差 46 dB 反推 RC 失配" type="homework" source="Sedra/Smith 8e p.664 (PDF 694), Problem 9.68" topic="共模拒斥比（CMRR）">

**中文題幹：** 某 BJT 差動放大器採差動輸出時的 CMRR 比採單端輸出時高出 $46\,\text{dB}$。若差動輸出時共模增益的唯一來源是集極電阻失配，求該失配百分比。

**Original (EN):** 9.68 When the output of a BJT differential amplifier is taken differentially, its CMRR is found to be $46\,\text{dB}$ higher than when the output is taken single-endedly. If the only source of common-mode gain when the output is taken differentially is the mismatch in collector resistances, what must this mismatch be (in percent)?

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-69" title="Problem 9.69｜射極接面面積差兩倍之 BJT 差動對共模增益" type="homework" source="Sedra/Smith 8e p.664 (PDF 694), Problem 9.69" topic="共模拒斥比（CMRR）">

**中文題幹：** 在某 BJT 差動放大器中，製程誤差使其中一顆電晶體的射極–基極接面面積為另一顆的兩倍。兩輸入端接地時，射極偏壓電流如何在兩電晶體間分配？若電流源輸出電阻為 $400\,\text{k}\Omega$ 且兩集極電阻 $R_C = 15\,\text{k}\Omega$，求差動輸出時的共模增益。設 $\alpha \simeq 1$。（提示：共模訊號電流 $v_{icm}/R_{EE}$ 會依偏壓電流 $I$ 相同的比例在 $Q_1, Q_2$ 間分配。）

**Original (EN):** *9.69 In a particular BJT differential amplifier, a production error results in one of the transistors having an emitter-base junction area that is twice that of the other. With the inputs grounded, how will the emitter bias current split between the two transistors? If the output resistance of the current source is $400\,\text{k}\Omega$ and the resistance in each collector ($R_C$) is $15\,\text{k}\Omega$, find the common-mode gain obtained when the output is taken differentially. Assume $\alpha \simeq 1$. (Hint: The CM signal current $v_{icm}/R_{EE}$ will split between $Q_1$ and $Q_2$ in the same ratio as the bias current $I$ does.)

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-70" title="Problem 9.70｜NMOS 差動對偏壓電流 160 μA 與 360 μA 權衡" type="homework" source="Sedra/Smith 8e p.665 (PDF 695), Problem 9.70" topic="直流偏移（DC Offset）">

**中文題幹：** 一 NMOS 差動對用於汲極電阻為 $10\,\text{k}\Omega \pm 1\%$ 的放大器，且 $k'_n W/L = 4\,\text{mA/V}^2$。決定選用偏壓電流 $I = 160\,\mu\text{A}$ 或 $360\,\mu\text{A}$，並比較兩種選擇的差動增益與輸入偏移電壓。

**Original (EN):** D 9.70 An NMOS differential pair is to be used in an amplifier whose drain resistors are $10\,\text{k}\Omega \pm 1\%$. For the pair, $k'_n W/L = 4\,\text{mA/V}^2$. Decide whether to use a bias current $I$ of $160\,\mu\text{A}$ or $360\,\mu\text{A}$. Contrast the differential gain and input offset voltage for the two possibilities.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-71" title="Problem 9.71｜NMOS 差動放大器增益與輸入偏移電壓之權衡關係" type="homework" source="Sedra/Smith 8e p.665 (PDF 695), Problem 9.71" topic="直流偏移（DC Offset）">

**中文題幹：** 設一 NMOS 差動放大器之轉導參數為 $k_n$、汲極電阻 $R_D$ 具失配 $\Delta R_D$、偏壓電流為 $I$。 (a) 以 $k_n$、$R_D$、$\Delta R_D/R_D$ 與 $I$ 表示 $A_d$ 與 $V_{OS}$，並推導 $V_{OS}$ 與 $A_d$ 的關係式。 (b) 若 $k_n = 4\,\text{mA/V}^2$、$R_D = 10\,\text{k}\Omega$、$\Delta R_D/R_D = 0.02$，求當 $V_{OS}$ 限制在 $1\,\text{mV}$、$2\,\text{mV}$、$3\,\text{mV}$、$4\,\text{mV}$ 與 $5\,\text{mV}$ 時的最大增益與所需偏壓電流 $I$。觀察增益與偏移電壓間的取捨。

**Original (EN):** D 9.71 An NMOS differential amplifier for which the MOSFETs have a transconductance parameter $k_n$ and whose drain resistances $R_D$ have a mismatch $\Delta R_D$ is biased with a current $I$. (a) Find expressions for $A_d$ and $V_{OS}$ in terms of $k_n$, $R_D$, $\Delta R_D/R_D$, and $I$. Use these expressions to relate $V_{OS}$ and $A_d$. (b) If $k_n = 4\,\text{mA/V}^2$, $R_D = 10\,\text{k}\Omega$, and $\Delta R_D/R_D = 0.02$, find the maximum gain realized if $V_{OS}$ is to be limited to $1\,\text{mV}$, $2\,\text{mV}$, $3\,\text{mV}$, $4\,\text{mV}$, and $5\,\text{mV}$. For each case, give the value of the required bias current $I$. Note the trade-off between gain and offset voltage.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-72" title="Problem 9.72｜NMOS 最壞情況輸入偏移電壓與電阻補償" type="homework" source="Sedra/Smith 8e p.665 (PDF 695), Problem 9.72" topic="直流偏移（DC Offset）">

**中文題幹：** 某 NMOS 放大器設計操作於 $V_{OV} = 0.2\,\text{V}$，已知 $V_t$ 變異為 $\pm 4\,\text{mV}$，且 $W/L$ 與 $R_D$ 各自獨立具 $\pm 1\%$ 變異。求預期之最壞情況輸入偏移電壓為何？此總偏移的主要貢獻項為何？若調整其中一顆汲極電阻使輸出偏移歸零以補償所有不確定性（含另一顆 $R_D$），需相對標稱值改變多少百分比？

**Original (EN):** D 9.72 An NMOS amplifier, whose designed operating point is at $V_{OV} = 0.2\,\text{V}$, is suspected to have a variability of $V_t$ of $\pm 4\,\text{mV}$, and of $W/L$ and $R_D$ (independently) of $\pm 1\%$. What is the worst-case input offset voltage you would expect to find? What is the major contribution to this total offset? If you used a variation of one of the drain resistors to reduce the output offset to zero and thereby compensate for the uncertainties (including that of the other $R_D$), what percentage change from nominal would you require?

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-73" title="Problem 9.73｜NMOS 輸入偏移電壓三項成分與 RSS 估計" type="homework" source="Sedra/Smith 8e p.665 (PDF 695), Problem 9.73" topic="直流偏移（DC Offset）">

**中文題幹：** 一 NMOS 差動對操作於偏壓電流 $I = 100\,\mu\text{A}$，$k'_n = 400\,\mu\text{A/V}^2$，$W/L = 10$。在 $\Delta R_D/R_D = 4\%$、$\Delta(W/L)/(W/L) = 4\%$ 與 $\Delta V_t = 5\,\text{mV}$ 條件下，求輸入偏移電壓的三個分量。最壞情況總偏移為何？在三種效應彼此獨立的一般情況下，偏移最可能為多少？

**Original (EN):** 9.73 An NMOS differential pair operating at a bias current $I$ of $100\,\mu\text{A}$ uses transistors for which $k'_n = 400\,\mu\text{A/V}^2$ and $W/L = 10$. Find the three components of input offset voltage under the conditions that $\Delta R_D/R_D = 4\%$, $\Delta(W/L)/(W/L) = 4\%$, and $\Delta V_t = 5\,\text{mV}$. In the worst case, what might the total offset be? For the usual case of the three effects being independent, what is the offset likely to be?

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-74" title="Problem 9.74｜集極電阻失配 8% 的 BJT 輸入偏移電壓" type="homework" source="Sedra/Smith 8e p.665 (PDF 695), Problem 9.74" topic="直流偏移（DC Offset）">

**中文題幹：** 某雙極性差動放大器使用兩顆匹配良好的電晶體，但集極負載電阻失配 $8\%$。求將差動直流輸出電壓歸零所需的輸入偏移電壓。

**Original (EN):** 9.74 A bipolar differential amplifier uses two well-matched transistors, but collector load resistors that are mismatched by $8\%$. What input offset voltage is required to reduce the differential dc output voltage to zero?

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-75" title="Problem 9.75｜飽和電流 IS 失配 8% 的 BJT 輸入偏移電壓" type="homework" source="Sedra/Smith 8e p.665 (PDF 695), Problem 9.75" topic="直流偏移（DC Offset）">

**中文題幹：** 某雙極性差動放大器的兩顆電晶體尺度電流 $I_S$ 相差 $8\%$。若兩集極電阻匹配良好，求所產生的輸入偏移電壓。

**Original (EN):** 9.75 A bipolar differential amplifier uses two transistors whose scale currents $I_S$ differ by $8\%$. If the two collector resistors are well matched, find the resulting input offset voltage.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-76" title="Problem 9.76｜含射極電阻 RE 時之輸入偏移電壓公式修正" type="homework" source="Sedra/Smith 8e p.665 (PDF 695), Problem 9.76" topic="直流偏移（DC Offset）">

**中文題幹：** 將 Eq. (9.101) 修正為適用於每顆電晶體射極皆串接一顆電阻 $R_E$ 的差動放大器。設偏壓電流源為 $I$。

**Original (EN):** 9.76 Modify Eq. (9.101) for a differential amplifier having a resistance $R_E$ connected in the emitter of each transistor. Let the bias current source be $I$.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-77" title="Problem 9.77｜β 失配引起的 BJT 輸入偏移電壓" type="homework" source="Sedra/Smith 8e p.665 (PDF 695), Problem 9.77" topic="直流偏移（DC Offset）">

**中文題幹：** 某差動放大器使用 $\beta$ 值分別為 $\beta_1$ 與 $\beta_2$ 的兩顆電晶體。若其餘參數皆匹配，證明輸入偏移電壓約為 $V_T[(1/\beta_1) - (1/\beta_2)]$，並計算 $\beta_1 = 50$、$\beta_2 = 100$ 時的 $V_{OS}$。（提示：偏壓電流 $I$ 仍會均分至兩射極。）

**Original (EN):** 9.77 A differential amplifier uses two transistors whose $\beta$ values are $\beta_1$ and $\beta_2$. If everything else is matched, show that the input offset voltage is approximately $V_T[(1/\beta_1) - (1/\beta_2)]$. Evaluate $V_{OS}$ for $\beta_1 = 50$ and $\beta_2 = 100$. (Hint: The bias current $I$ will still split equally between the two emitters.)

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-78" title="Problem 9.78｜BJT 與 MOSFET 在 ±2% 負載失配下之偏移比較" type="homework" source="Sedra/Smith 8e p.665 (PDF 695), Problem 9.78" topic="直流偏移（DC Offset）">

**中文題幹：** 考慮兩種差動放大器設計：一用 BJT，一用 MOSFET。兩者集極（汲極）電阻均維持在標稱值 $\pm 2\%$ 內，MOSFET 操作於 $V_{OV} = 200\,\text{mV}$。求各自產生的輸入偏移電壓。若在維持偏壓電流不變下將 MOS 元件寬度增加為 4 倍，$V_{OS}$ 會變為多少？

**Original (EN):** 9.78 Two possible differential amplifier designs are considered, one using BJTs and the other MOSFETs. In both cases, the collector (drain) resistors are maintained within $\pm 2\%$ of nominal value. The MOSFETs are operated at $V_{OV} = 200\,\text{mV}$. What input offset voltage results in each case? What does the MOS $V_{OS}$ become if the devices are increased in width by a factor of 4 while the bias current is kept constant?

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-79" title="Problem 9.79｜厄利電壓 VA 失配引起的輸入偏移電壓" type="homework" source="Sedra/Smith 8e p.665 (PDF 695), Problem 9.79" topic="直流偏移（DC Offset）">

**中文題幹：** 某差動放大器使用兩顆 $V_A$ 分別為 $100\,\text{V}$ 與 $200\,\text{V}$ 的電晶體，其餘參數皆匹配，設計偏壓於 $V_{CE} \approx 10\,\text{V}$。求所產生的輸入偏移電壓。

**Original (EN):** *9.79 A differential amplifier uses two transistors having $V_A$ values of $100\,\text{V}$ and $200\,\text{V}$. If everything else is matched, find the resulting input offset voltage. Assume that the two transistors are intended to be biased at a $V_{CE}$ of about $10\,\text{V}$.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-80" title="Problem 9.80｜基極訊號源電阻失配 ΔRS 引起的輸入偏移電壓" type="homework" source="Sedra/Smith 8e p.665 (PDF 695), Problem 9.80" topic="直流偏移（DC Offset）">

**中文題幹：** 一差動放大器採平衡（推挽）方式輸入，每基極串接之訊號源電阻為 $R_S$。證明兩訊號源電阻失配 $\Delta R_S$ 會產生約 $(I/2\beta)\Delta R_S / [1 + (g_m R_S)/\beta]$ 的輸入偏移電壓。

**Original (EN):** **9.80 A differential amplifier is fed in a balanced or push-pull manner, and the source resistance in series with each base is $R_S$. Show that a mismatch $\Delta R_S$ between the values of the two source resistances gives rise to an input offset voltage of approximately $(I/2\beta)\Delta R_S / [1 + (g_m R_S)/\beta]$.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-81" title="Problem 9.81｜集極電位計偏移歸零（Offset Nulling）" type="homework" source="Sedra/Smith 8e p.665–666 (PDF 695–696), Problem 9.81" topic="直流偏移（DC Offset）">

**中文題幹：** 一種「偏移修正」方法是在兩輸入端接地時調整 $R_{C1}$ 與 $R_{C2}$ 以將差動輸出電壓歸零，可透過 Fig. P9.81 的集極電位計達成。設電位計串接於 $R_{C1}$ 的比例為 $x$，求歸零下列情況輸出偏移電壓所需的 $x$： (a) $R_{C1}$ 比標稱值高 $5\%$ 而 $R_{C2}$ 低 $5\%$； (b) $Q_1$ 面積比標稱值大 $4\%$ 而 $Q_2$ 小 $4\%$。

**Original (EN):** 9.81 One approach to "offset correction" involves adjusting the values of $R_{C1}$ and $R_{C2}$ to reduce the differential output voltage to zero when both input terminals are grounded. This offset-nulling process can be accomplished by using a potentiometer in the collector circuit, as shown in Fig. P9.81. Find the potentiometer setting, represented by the fraction $x$ of its value connected in series with $R_{C1}$, that is required for nulling the output offset voltage that results from: (a) $R_{C1}$ being $5\%$ higher than nominal and $R_{C2}$ $5\%$ lower than nominal. (b) $Q_1$ having an area $4\%$ larger than nominal, while $Q_2$ has area $4\%$ smaller than nominal.

![Figure P9.81 集極電位計偏移歸零電路](../assets/images/ch9-fig-p9-81.png)

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-82" title="Problem 9.82｜輸入偏壓電流與最大輸入偏移電流" type="homework" source="Sedra/Smith 8e p.666 (PDF 696), Problem 9.82" topic="直流偏移（DC Offset）">

**中文題幹：** 一差動放大器總射極偏壓電流為 $500\,\mu\text{A}$，使用 $\beta$ 範圍為 $80$ 至 $200$ 的電晶體。求最大可能輸入偏壓電流、最小可能輸入偏壓電流以及最大可能輸入偏移電流。

**Original (EN):** 9.82 A differential amplifier for which the total emitter bias current is $500\,\mu\text{A}$ uses transistors for which $\beta$ is specified to lie between $80$ and $200$. What is the largest possible input bias current? The smallest possible input bias current? The largest possible input offset current?

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-83" title="Problem 9.83｜接面面積差兩倍之小訊號與大訊號偏移分析" type="homework" source="Sedra/Smith 8e p.666 (PDF 696), Problem 9.83" topic="直流偏移（DC Offset）">

**中文題幹：** 某 BJT 差動放大器製程誤差使一顆電晶體射極–基極接面面積為另一顆的兩倍。兩輸入端接地且集極電阻相等時，求兩電晶體電流及輸出直流偏移電壓。分別以小訊號分析與大訊號分析求可恢復兩側電流平衡的輸入電壓，並比較兩者結果。

**Original (EN):** *9.83 In a particular BJT differential amplifier, a production error results in one of the transistors having an emitter-base junction area twice that of the other. With both inputs grounded, find the current in each of the two transistors and hence the dc offset voltage at the output, assuming that the collector resistances are equal. Use small-signal analysis to find the input voltage that would restore current balance to the differential pair. Repeat using large-signal analysis and compare results.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-84" title="Problem 9.84｜量產模組 ±2 mV 偏移之電位計規格設計" type="homework" source="Sedra/Smith 8e p.666 (PDF 696), Problem 9.84" topic="直流偏移（DC Offset）">

**中文題幹：** 大批使用 $20\text{-k}\Omega$ 集極電阻的量產差動放大器模組，輸入偏移電壓介於 $+2\,\text{mV}$ 至 $-2\,\text{mV}$。若要將輸入偏移歸零，須將單一集極電阻調整多少？若設計一機構同時調高一側並等量調低另一側集極電阻，需改變多少阻值？若使用如 Fig. P9.81 所示的電位計，所需電位計阻值為何（取 1 位有效數字）？假設偏移完全源自 $R_C$ 容差。

**Original (EN):** D 9.84 A large fraction of mass-produced differential-amplifier modules using $20\text{-k}\Omega$ collector resistors is found to have an input offset voltage ranging from $+2\,\text{mV}$ to $-2\,\text{mV}$. By what amount must one collector resistor be adjusted to reduce the input offset to zero? If an adjustment mechanism is devised that raises one collector resistance while correspondingly lowering the other, what resistance change is needed? If a potentiometer connected as shown in Fig. P9.81 is used, what value of potentiometer resistance (specified to 1 significant digit) is needed? Assume that the offset is entirely due to the finite tolerance of $R_C$.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-85" title="Problem 9.85｜由負載效應估計電流鏡負載差動放大器 Ro 與 Ad" type="homework" source="Sedra/Smith 8e p.666 (PDF 696), Problem 9.85" topic="電流鏡負載差動放大器">

**中文題幹：** 測得 Fig. 9.31(a) 差動放大器的差動短路轉導為 $2\,\text{mA/V}$。施加差動輸入訊號並連接負載電阻 $R_L$，發現當 $R_L$ 由 $\infty$ 減至 $25\,\text{k}\Omega$ 時，輸出訊號大小減半。估計 $R_o$ 與開路差動增益 $A_d$（斷開 $R_L$）。

**Original (EN):** 9.85 The differential amplifier of Fig. 9.31(a) is found to have a differential short-circuit transconductance of $2\,\text{mA/V}$. A differential input signal is applied and the output voltage is measured with a load resistance $R_L$ connected. It is found that when $R_L$ is reduced from $\infty$ to $25\,\text{k}\Omega$, the magnitude of the output signal is reduced by half. What do you estimate $R_o$ and $A_d$ (with $R_L$ disconnected) to be?

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-86" title="Problem 9.86｜主動負載 NMOS 差動放大器開路差動增益" type="homework" source="Sedra/Smith 8e p.666 (PDF 696), Problem 9.86" topic="電流鏡負載差動放大器">

**中文題幹：** 一電流鏡負載 NMOS 差動放大器製作於 $|V'_A| = 6\,\text{V/}\mu\text{m}$ 的製程中，所有電晶體 $L = 0.5\,\mu\text{m}$。若差動對電晶體操作於 $V_{OV} = 0.2\,\text{V}$，求所實現的開路差動增益。

**Original (EN):** 9.86 A current-mirror-loaded NMOS differential amplifier is fabricated in a technology for which $|V'_A| = 6\,\text{V/}\mu\text{m}$. All the transistors have $L = 0.5\,\mu\text{m}$. If the differential-pair transistors are operated at $V_{OV} = 0.2\,\text{V}$, what open-circuit differential gain is realized?

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-87" title="Problem 9.87｜電流鏡負載差動對 gm、ro、Ro 與 Ad 計算" type="homework" source="Sedra/Smith 8e p.666 (PDF 696), Problem 9.87" topic="電流鏡負載差動放大器">

**中文題幹：** Fig. 9.31(a) 差動放大器以 $I = 200\,\mu\text{A}$ 偏壓，所有電晶體 $L = 0.5\,\mu\text{m}$，$Q_1, Q_2$ 之 $W/L = 20$。製程參數為 $\mu_n C_{ox} = 400\,\mu\text{A/V}^2$ 與 $|V'_A| = 6\,\text{V/}\mu\text{m}$。求 $g_{m1,2}$、$r_{o2}$、$r_{o4}$、$R_o$ 與 $A_d$。

**Original (EN):** 9.87 The differential amplifier of Fig. 9.31(a) is biased with $I = 200\,\mu\text{A}$. All transistors have $L = 0.5\,\mu\text{m}$, and $Q_1$ and $Q_2$ have $W/L = 20$. The circuit is fabricated in a process for which $\mu_n C_{ox} = 400\,\mu\text{A/V}^2$ and $|V'_A| = 6\,\text{V/}\mu\text{m}$. Find $g_{m1,2}$, $r_{o2}$, $r_{o4}$, $R_o$, and $A_d$.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-88" title="Problem 9.88｜決定增益 25 V/V 所需偏壓電流 I" type="homework" source="Sedra/Smith 8e p.666 (PDF 696), Problem 9.88" topic="電流鏡負載差動放大器">

**中文題幹：** 在 Fig. 9.31(a) 所示的電流鏡負載差動放大器中，所有電晶體皆具 $k'W/L = 4\,\text{mA/V}^2$ 與 $|V_A| = 5\,\text{V}$。求使增益 $v_o/v_{id} = 25\,\text{V/V}$ 的偏壓電流 $I$。

**Original (EN):** D 9.88 In a current-mirror-loaded differential amplifier of the form shown in Fig. 9.31(a), all transistors are characterized by $k'W/L = 4\,\text{mA/V}^2$, and $|V_A| = 5\,\text{V}$. Find the bias current $I$ for which the gain $v_o/v_{id} = 25\,\text{V/V}$.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-89" title="Problem 9.89｜修正型威爾遜電流鏡偏壓之最小總電源電壓" type="homework" source="Sedra/Smith 8e p.666 (PDF 696), Problem 9.89" topic="電流鏡負載差動放大器">

**中文題幹：** 考慮如 Fig. 9.31(a) 的電流鏡負載差動放大器，其偏壓電流源以 Fig. P9.89 的修正型 Wilson 電流鏡實現，$I = 200\,\mu\text{A}$。電晶體具 $|V_t| = 0.4\,\text{V}$ 與 $k'W/L = 5\,\text{mA/V}^2$。求允許所有電晶體皆操作於 $|V_{DS}| \ge |V_{GS}|$ 的最小總電源電壓 $(V_{DD} + V_{SS})$。

**Original (EN):** D 9.89 Consider a current-mirror-loaded differential amplifier such as that shown in Fig. 9.31(a) with the bias current source implemented with the modified Wilson mirror of Fig. P9.89 with $I = 200\,\mu\text{A}$. The transistors have $|V_t| = 0.4\,\text{V}$ and $k'W/L = 5\,\text{mA/V}^2$. What is the lowest value of the total power supply $(V_{DD} + V_{SS})$ that allows each transistor to operate with $|V_{DS}| \ge |V_{GS}|$?

![Figure P9.89 修正型威爾遜電流鏡偏壓電路](../assets/images/ch9-fig-p9-89.png)

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-90" title="Problem 9.90｜全叠接電流鏡負載 MOS 差動放大器增益" type="homework" source="Sedra/Smith 8e p.666 (PDF 696), Problem 9.90" topic="電流鏡負載差動放大器">

**中文題幹：** (a) 繪製輸入電晶體採叠接（cascode）且負載使用叠接電流鏡之電流鏡負載 MOS 差動放大器電路。 (b) 證明若所有電晶體操作於過驅動電壓 $V_{OV}$ 且具相等厄利電壓 $|V_A|$，則增益為 $A_d = g_m R_o = (g_m r_o)^2/2 = 2(V_A/V_{OV})^2$。計算 $V_{OV} = 0.20\,\text{V}$、$V_A = 10\,\text{V}$ 時的增益。

**Original (EN):** *9.90 (a) Sketch the circuit of a current-mirror-loaded MOS differential amplifier in which the input transistors are cascoded and a cascode current mirror is used for the load. (b) Show that if all transistors are operated at an overdrive voltage $V_{OV}$ and have equal Early voltages $|V_A|$, the gain is given by $A_d = \frac{1}{2}(g_m r_o)^2$. Evaluate the gain for $V_{OV} = 0.20\,\text{V}$ and $V_A = 10\,\text{V}$.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-91" title="Problem 9.91｜主動負載 MOS 差動放大器內部小訊號電流 i1–i13" type="homework" source="Sedra/Smith 8e p.666–667 (PDF 696–697), Problem 9.91" topic="電流鏡負載差動放大器">

**中文題幹：** Fig. P9.91 為進行小訊號分析之電流鏡負載 MOS 差動放大器。已將 $r_o$ 移出電晶體外部，並標示節點近似電壓（如輸出 $v_o = g_m r_o v_{id}/2$、共源極約 $+v_{id}/4$、$Q_3$ 汲極約 $-v_{id}/4$，顯示電路並不對稱）。假設 $g_m r_o \gg 1$ 且所有電晶體具相同 $|V_{OV}|$，依編號順序以 $g_m v_{id}$ 求電流 $i_1$ 至 $i_{13}$。將結果標示於電路圖並討論其意義。

**Original (EN):** 9.91 Figure P9.91 shows the current-mirror-loaded MOS differential amplifier prepared for small-signal analysis. We have pulled $r_o$ out of each transistor; thus, the current in the drain of each transistor will be $g_m v_{gs}$. We have also simplified matters by indicating approximate values for some of the node voltages. For instance, the output voltage $v_o = g_m r_o v_{id}/2$, which we have derived in the text. The voltage at the common sources has been found to be roughly $+v_{id}/4$, which is very far from the virtual ground we might expect. Also, the voltage at the drain of $Q_3$ is approximately $-v_{id}/4$, confirming our contention that the voltage there is vastly different from the output voltage, hence the lack of balance in the circuit and the unavailability of a differential half-circuit. Find the currents labeled $i_1$ to $i_{13}$ in terms of $(g_m v_{id})$. Determine their values in the sequence of their numbering and assume $g_m r_o \gg 1$. Assume that all transistors are operating at the same $|V_{OV}|$. Write the current values on the circuit diagram and reflect on the results.

![Figure P9.91 電流鏡負載 MOS 差動放大器小訊號電流分析](../assets/images/ch9-fig-p9-91.png)

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-92" title="Problem 9.92｜不同過驅動與 VA 的主動負載 NMOS 放大器" type="homework" source="Sedra/Smith 8e p.667 (PDF 697), Problem 9.92" topic="電流鏡負載差動放大器">

**中文題幹：** 一電流鏡負載 NMOS 差動放大器操作於偏壓電流 $I = 200\,\mu\text{A}$。NMOS 操作於 $V_{OV} = 0.2\,\text{V}$、$V_A = 10\,\text{V}$；PMOS 操作於 $|V_{OV}| = 0.3\,\text{V}$、$|V_A| = 8\,\text{V}$。求 $G_{md}$、$R_o$ 與 $A_d$。接多大負載電阻會使增益減半？

**Original (EN):** 9.92 A current-mirror-loaded NMOS differential amplifier operates with a bias current $I$ of $200\,\mu\text{A}$. The NMOS transistors are operated at $V_{OV} = 0.2\,\text{V}$ and the PMOS devices at $|V_{OV}| = 0.3\,\text{V}$. The Early voltages are $10\,\text{V}$ for the NMOS and $8\,\text{V}$ for the PMOS transistors. Find $G_{md}$, $R_o$, and $A_d$. For what value of load resistance is the gain reduced by a factor of 2?

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-93" title="Problem 9.93｜主動負載 MOS 差動放大器 W/L 失配偏移推導" type="homework" source="Sedra/Smith 8e p.667 (PDF 697), Problem 9.93" topic="電流鏡負載差動放大器">

**中文題幹：** 本題探討 Fig. 9.31(a) 電流鏡負載 MOS 差動放大器的電晶體失配對輸入偏移電壓的影響。將兩輸入端接地並將輸出節點短路至地。 (a) 若放大電晶體 $Q_1, Q_2$ 具 $\Delta(W/L)_A$ 失配，求短路輸出電流並證明對應 $V_{OS1} = (V_{OV}/2)\dfrac{\Delta(W/L)_A}{(W/L)_A}$。 (b) 對電流鏡電晶體 $Q_3, Q_4$ 的 $\Delta(W/L)_M$ 失配重複分析，證明 $V_{OS2} = (V_{OV}/2)\dfrac{\Delta(W/L)_M}{(W/L)_M}$。 (c) 若所有電晶體操作於 $|V_{OV}| = 0.2\,\text{V}$ 且所有 $W/L$ 精度皆為 $\pm 1\%$，求最壞情況總偏移電壓 $V_{OS}$。

**Original (EN):** 9.93 This problem investigates the effect of transistor mismatches on the input offset voltage of the current-mirror-loaded MOS differential amplifier of Fig. 9.31(a). For this purpose, ground both input terminals and short-circuit the output node to ground. (a) If the amplifying transistors $Q_1$ and $Q_2$ exhibit a $W/L$ mismatch of $\Delta(W/L)_A$, find the resulting short-circuit output current and hence show that the corresponding $V_{OS}$ is given by $V_{OS1} = (V_{OV}/2)\dfrac{\Delta(W/L)_A}{(W/L)_A}$ where $V_{OV}$ is the overdrive voltage at which $Q_1$ and $Q_2$ are operating. (b) Repeat for a mismatch $\Delta(W/L)_M$ in the $W/L$ ratios of the mirror transistor $Q_3$ and $Q_4$ to show that the corresponding $V_{OS}$ is given by $V_{OS2} = (V_{OV}/2)\dfrac{\Delta(W/L)_M}{(W/L)_M}$ where $V_{OV}$ is the overdrive voltage at which $Q_1$ and $Q_2$ are operating. (c) For a circuit in which all transistors are operated at $|V_{OV}| = 0.2\,\text{V}$ and all $W/L$ ratios are accurate to within $\pm 1\%$ of nominal, find the worst-case total offset voltage $V_{OS}$.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-94" title="Problem 9.94｜主動負載 BJT 差動放大器參數與負載效應" type="homework" source="Sedra/Smith 8e p.667 (PDF 697), Problem 9.94" topic="電流鏡負載差動放大器">

**中文題幹：** Fig. 9.35(a) 的差動放大器操作於 $I = 400\,\mu\text{A}$，元件具 $V_A = 10\,\text{V}$ 與 $\beta = 100$。求差動輸入電阻、輸出電阻、差動短路轉導與開路電壓增益。若下一級輸入電阻等於本級 $R_{id}$，電壓增益變為多少？

**Original (EN):** 9.94 The differential amplifier in Fig. 9.35(a) is operated with $I = 400\,\mu\text{A}$, with devices for which $V_A = 10\,\text{V}$ and $\beta = 100$. What differential input resistance, output resistance, differential short-circuit transconductance, and open-circuit voltage gain would you expect? What will the voltage gain be if the input resistance of the subsequent stage is equal to $R_{id}$ of this stage?

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-95" title="Problem 9.95｜Wilson 負載 BJT 叠接差動放大器增益推導" type="homework" source="Sedra/Smith 8e p.667–668 (PDF 697–698), Problem 9.95" topic="電流鏡負載差動放大器">

**中文題幹：** Fig. P9.95 為以 Wilson 電流鏡為主動負載的差動叠接（cascode）放大器。利用第 8 章雙極性叠接與 Wilson 電流鏡輸出電阻公式，並假設所有電晶體完全相同，證明差動電壓增益近似為 $A_d = \frac{1}{2}\beta g_m r_o$。對 $\beta = 100$、$V_A = 20\,\text{V}$ 計算其值。

**Original (EN):** 9.95 Figure P9.95 shows a differential cascode amplifier with an active load formed by a Wilson current mirror. Utilizing the expressions derived in Chapter 8 for the output resistance of a bipolar cascode and the output resistance of the Wilson mirror, and assuming all transistors to be identical, show that the differential voltage gain $A_d$ is given approximately by $A_d = \frac{1}{2}\beta g_m r_o$. Evaluate for the case of $\beta = 100$ and $V_A = 20\,\text{V}$.

![Figure P9.95 Wilson 電流鏡負載差動叠接放大器](../assets/images/ch9-fig-p9-95.png)

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-96" title="Problem 9.96｜Wilson 負載叠接差動放大器偏壓與擺幅設計" type="homework" source="Sedra/Smith 8e p.668 (PDF 698), Problem 9.96" topic="電流鏡負載差動放大器">

**中文題幹：** 考慮 Fig. P9.95 之 Wilson 負載叠接差動放大器的偏壓設計。 (a) 在 $Q_7$ 不飽和前提下（設 CB 接面電壓超過 $0.4\,\text{V}$ 開始導通），輸出端最大可能正訊號電壓為何？ (b) 欲允許 $+1.5\,\text{V}$ 正向輸出擺幅，輸出端直流偏壓電壓應設為何？ (c) 欲允許 $-1.5\,\text{V}$ 負向輸出擺幅，$V_{BIAS}$ 應設為何？ (d) 輸入共模電壓 $V_{ICM}$ 的上限為何？

**Original (EN):** D 9.96 Consider the bias design of the Wilson-loaded cascode differential amplifier shown in Fig. P9.95. (a) What is the largest signal voltage possible at the output without $Q_7$ saturating? Assume that the CB junction conducts when the voltage across it exceeds $0.4\,\text{V}$. (b) What should the dc bias voltage established at the output (by an arrangement not shown) be in order to allow for positive output signal swing of $1.5\,\text{V}$? (c) What should the value of $V_{BIAS}$ be in order to allow for a negative output signal swing of $1.5\,\text{V}$? (d) What is the upper limit on the input common-mode voltage $V_{ICM}$?

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-97" title="Problem 9.97｜BJT 主動負載差動放大器系統性偏移電壓" type="homework" source="Sedra/Smith 8e p.668 (PDF 698), Problem 9.97" topic="電流鏡負載差動放大器">

**中文題幹：** 除了失配造成的隨機偏移外，電流鏡負載雙極性差動放大器還會有系統性偏移電壓，原因在於 pnp 電流鏡有限 $\beta_P$ 導致電流轉換比誤差（如 Fig. P9.97）。證明此輸入偏移電壓為 $V_{OS} = -2V_T/\beta_P$，並計算 $\beta_P = 50$ 時的值。若將簡單電流鏡換成 Fig. 8.37(a) 的 pnp Wilson 電流鏡，求預期的系統性輸入偏移電壓公式與數值。

**Original (EN):** 9.97 In addition to the random offset voltages that result from the mismatches inevitably present in the differential amplifier, the current-mirror-loaded bipolar differential amplifier suffers from a systematic offset voltage. This is due to the error in the current transfer ratio of the current-mirror load caused by the finite $\beta_P$ of the pnp transistors that make up the mirror. The situation is illustrated in Fig. P9.97. Show that the resulting input offset voltage is given by $V_{OS} = -2V_T/\beta_P$ and evaluate $V_{OS}$ for $\beta_P = 50$. Also, if the simple current mirror is replaced by the pnp version of the Wilson mirror of Fig. 8.37(a), find the expected systematic input offset voltage. Give both an expression and a value.

![Figure P9.97 pnp 電流鏡有限 βP 造成的系統性偏移](../assets/images/ch9-fig-p9-97.png)

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-98" title="Problem 9.98｜BiCMOS 差動放大器轉導、輸出電阻與增益" type="homework" source="Sedra/Smith 8e p.668–669 (PDF 698–699), Problem 9.98" topic="電流鏡負載差動放大器">

**中文題幹：** 對 Fig. P9.98 之 BiCMOS 差動放大器，設 $V_{DD} = V_{SS} = 3\,\text{V}$、$I = 0.2\,\text{mA}$、$k'_p W/L = 6.4\,\text{mA/V}^2$；p 通道 MOSFET 之 $|V_A| = 10\,\text{V}$，npn 電晶體之 $|V_A| = 30\,\text{V}$。求 $G_{md}$、$R_o$ 與 $A_d$。

**Original (EN):** 9.98 For the BiCMOS differential amplifier in Fig. P9.98 let $V_{DD} = V_{SS} = 3\,\text{V}$, $I = 0.2\,\text{mA}$, $k'_p W/L = 6.4\,\text{mA/V}^2$; $|V_A|$ for $p$-channel MOSFETs is $10\,\text{V}$, $|V_A|$ for $npn$ transistors is $30\,\text{V}$. Find $G_{md}$, $R_o$, and $A_d$.

![Figure P9.98 BiCMOS 差動放大器](../assets/images/ch9-fig-p9-98.png)

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-99" title="Problem 9.99｜增益 60 V/V 之主動負載 MOS 差動放大器設計" type="homework" source="Sedra/Smith 8e p.669 (PDF 699), Problem 9.99" topic="電流鏡負載差動放大器">

**中文題幹：** 設計 Fig. 9.31(a) 之電流鏡負載 MOS 差動放大器以得 $60\,\text{V/V}$ 差動增益。製程提供 $\mu_n C_{ox} = 4\mu_p C_{ox} = 500\,\mu\text{A/V}^2$、$|V_t| = 0.4\,\text{V}$、$|V'_A| = 15\,\text{V/}\mu\text{m}$，採 $\pm 0.8\,\text{V}$ 電源。使用 $I = 200\,\mu\text{A}$，所有元件 $|V_{OV}| = 0.15\,\text{V}$ 且通道長度相同。 (a) 求四顆電晶體之 $W/L$ 比。 (b) 指定通道長度 $L$。 (c) 若 $V_{ICM} = 0$，求允許的 $v_o$ 範圍。 (d) 若 $I$ 由相同 $V_{OV}$ 與 $L$ 之簡單 NMOS 電流源提供，求 CMRR。

**Original (EN):** SIM D 9.99 Design the current-mirror-loaded differential MOS amplifier of Fig. 9.31(a) to obtain a differential gain of $60\,\text{V/V}$. The technology available provides $\mu_n C_{ox} = 4\mu_p C_{ox} = 500\,\mu\text{A/V}^2$, $|V_t| = 0.4\,\text{V}$, and $|V'_A| = 15\,\text{V/}\mu\text{m}$ and operates from $\pm 0.8\text{-V}$ supplies. Use a bias current $I = 200\,\mu\text{A}$ and operate all devices at $|V_{OV}| = 0.15\,\text{V}$. Assume all transistors have the same channel length. (a) Find the $W/L$ ratios of the four transistors. (b) Specify the channel length required of all transistors. (c) If $V_{ICM} = 0$, what is the allowable range of $v_o$? (d) If $I$ is delivered by a simple NMOS current source operated at the same $V_{OV}$ and having the same channel length as the other four transistors, determine the CMRR obtained.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-100" title="Problem 9.100｜簡單電流鏡與修正型 Wilson 鏡之主動負載 CMRR" type="homework" source="Sedra/Smith 8e p.669 (PDF 699), Problem 9.100" topic="電流鏡負載差動放大器">

**中文題幹：** 考慮 Fig. 9.31(a) 電流鏡負載 MOS 差動放大器的兩種偏壓情況：(a) 簡單電流鏡 ($R_{SS} = r_{o5}$)；(b) Fig. P9.100 修正型 Wilson 電流鏡 ($R_{SS} \simeq g_{m7} r_{o7} r_{o5}$)。假設所有電晶體具相同 $|V_A|$ 與 $k'W/L$，推導兩種情況下的 CMRR 公式（以 $V_A/V_{OV}$ 表示，$V_{OV}$ 對應汲極電流 $I/2$）。對 $k'W/L = 4\,\text{mA/V}^2$、$I = 160\,\mu\text{A}$、$|V_A| = 5\,\text{V}$ 計算兩者 CMRR。

**Original (EN):** 9.100 Consider the current-mirror-loaded MOS differential amplifier of Fig. 9.31(a) in two cases: (a) Current source $I$ is implemented with a simple current mirror. (b) Current source $I$ is implemented with the modified Wilson current mirror shown in Fig. P9.100. Recalling that for the simple mirror $R_{SS} = r_{o5}$ and for the Wilson mirror $R_{SS} \simeq g_{m7} r_{o7} r_{o5}$, and assuming that all transistors have the same $|V_A|$ and $k'W/L$, derive expressions for CMRR in both (a) and (b), where $V_{OV}$ is the overdrive voltage that corresponds to a drain current of $I/2$. For $k'W/L = 4\,\text{mA/V}^2$, $I = 160\,\mu\text{A}$, and $|V_A| = 5\,\text{V}$, find CMRR for both cases.

![Figure P9.100 修正型 Wilson 電流鏡](../assets/images/ch9-fig-p9-100.png)

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-101" title="Problem 9.101｜主動負載 MOS 差動放大器完整小訊號與 CMRR" type="homework" source="Sedra/Smith 8e p.669 (PDF 699), Problem 9.101" topic="電流鏡負載差動放大器">

**中文題幹：** Fig. 9.31(a) 之 MOS 差動放大器以簡單電流鏡偏壓，提供 $I = 200\,\mu\text{A}$。所有電晶體操作於 $V_{OV} = 0.2\,\text{V}$ 且 $V_A = 6\,\text{V}$。求 $G_{md}$、$R_o$、$A_d$、$R_{SS}$、$R_{im}$、$A_m$、$A_{cm}$ 與 CMRR。

**Original (EN):** 9.101 The MOS differential amplifier of Fig. 9.31(a) is biased with a simple current mirror delivering $I = 200\,\mu\text{A}$. All transistors are operated at $V_{OV} = 0.2\,\text{V}$ and have $V_A = 6\,\text{V}$. Find $G_{md}$, $R_o$, $A_d$, $R_{SS}$, $R_{im}$, $A_m$, $A_{cm}$, and CMRR.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-102" title="Problem 9.102｜已知電流鏡參數之共模增益與 CMRR 計算" type="homework" source="Sedra/Smith 8e p.669 (PDF 699), Problem 9.102" topic="電流鏡負載差動放大器">

**中文題幹：** 某電流鏡負載 MOS 差動放大器差動增益 $A_d = 30\,\text{V/V}$，偏壓電流源輸出電阻 $R_{SS} = 100\,\text{k}\Omega$。所用電流鏡之電流增益 $A_m = 0.98\,\text{A/A}$、輸入電阻 $R_{im} = 1.63\,\text{k}\Omega$、輸出電阻 $R_{om} = 75\,\text{k}\Omega$。若放大器輸出電阻 $R_{od} = 50\,\text{k}\Omega$，求 $A_{cm}$ 與 CMRR。

**Original (EN):** 9.102 A current-mirror-loaded MOS differential amplifier is found to have a differential voltage gain $A_d$ of $30\,\text{V/V}$. Its bias current source has an output resistance $R_{SS} = 100\,\text{k}\Omega$. The current mirror utilized has a current gain $A_m$ of $0.98\,\text{A/A}$, an input resistance $R_{im}$ of $1.63\,\text{k}\Omega$, and an output resistance $R_{om}$ of $75\,\text{k}\Omega$. If the output resistance of the amplifier $R_{od}$ is $50\,\text{k}\Omega$, find $A_{cm}$ and CMRR.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-103" title="Problem 9.103｜達 80 dB CMRR 所需之最小偏壓輸出電阻 RSS" type="homework" source="Sedra/Smith 8e p.669 (PDF 699), Problem 9.103" topic="電流鏡負載差動放大器">

**中文題幹：** 某電流鏡負載 MOS 差動放大器之 $A_d = 40\,\text{V/V}$，電流鏡負載輸出電阻與放大器輸出電阻相等皆為 $40\,\text{k}\Omega$。若電流鏡增益為 $0.98\,\text{A/A}$ 且輸入電阻 $R_{im} = 500\,\Omega$，求要獲得 $80\,\text{dB}$ CMRR 所需的偏壓電流源輸出電阻 $R_{SS}$。

**Original (EN):** D 9.103 A current-mirror-loaded MOS differential amplifier has a differential voltage gain $A_d$ of $40\,\text{V/V}$. The output resistance of the current-mirror load is equal to the output resistance of the amplifier at $40\,\text{k}\Omega$. If the current-mirror gain is $0.98\,\text{A/A}$ and its input resistance $R_{im}$ is $500\,\Omega$, find the required value of the output resistance $R_{SS}$ of the bias current source to obtain a CMRR of $80\,\text{dB}$.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-104" title="Problem 9.104｜兩級 CMOS 運算放大器尺寸與零系統偏移分析" type="homework" source="Sedra/Smith 8e p.669–670 (PDF 699–700), Problem 9.104" topic="多級放大器">

**中文題幹：** 考慮 Fig. 9.37 電路與 Table P9.104 所列元件幾何尺寸（$\mu\text{m}$）：$Q_1, Q_2 = 25/0.5$、$Q_3, Q_4 = 6.25/0.5$、$Q_5 = 50/0.5$、$Q_6 = W_6/0.5$、$Q_7 = 50/0.5$、$Q_8 = 12.5/0.5$。設 $I_{REF} = 50\,\mu\text{A}$、所有元件 $|V_t| = 0.4\,\text{V}$、$\mu_n C_{ox} = 360\,\mu\text{A/V}^2$、$\mu_p C_{ox} = 90\,\mu\text{A/V}^2$、$|V_A| = 6\,\text{V}$、$V_{DD} = V_{SS} = 0.9\,\text{V}$。決定確保無系統偏移電壓之 $Q_6$ 寬度 $W_6$，再計算所有元件的 $I_D$、$|V_{OV}|$、$|V_{GS}|$、$g_m$ 與 $r_o$（如 Table 9.1）。另求 $A_1$、$A_2$、開迴路增益、輸入共模範圍與輸出電壓範圍（忽略 $V_A$ 對偏壓電流影響）。

**Original (EN):** 9.104 Consider the circuit in Fig. 9.37 with the device geometries (in $\mu\text{m}$) shown in Table P9.104: $Q_1, Q_2: 25/0.5$; $Q_3, Q_4: 6.25/0.5$; $Q_5: 50/0.5$; $Q_6: W_6/0.5$; $Q_7: 50/0.5$; $Q_8: 12.5/0.5$. Let $I_{REF} = 50\,\mu\text{A}$, $|V_t| = 0.4\,\text{V}$ for all devices, $\mu_n C_{ox} = 360\,\mu\text{A/V}^2$, $\mu_p C_{ox} = 90\,\mu\text{A/V}^2$, $|V_A| = 6\,\text{V}$ for all devices, $V_{DD} = V_{SS} = 0.9\,\text{V}$. Determine the width of $Q_6$, $W_6$, that will ensure that the op amp will not have a systematic offset voltage. Then, for all devices evaluate $I_D$, $|V_{OV}|$, $|V_{GS}|$, $g_m$, and $r_o$. Provide your results in a table similar to Table 9.1. Also find $A_1$, $A_2$, the open-loop voltage gain, the input common-mode range, and the output voltage range. Neglect the effect of $V_A$ on the bias currents.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-105" title="Problem 9.105｜0.18-μm 兩級 CMOS 運放直流與交流設計" type="homework" source="Sedra/Smith 8e p.670 (PDF 700), Problem 9.105" topic="多級放大器">

**中文題幹：** Fig. P9.105 的兩級 CMOS 運放採用 $0.18\text{-}\mu\text{m}$ 製程，$k'_n = 4k'_p = 400\,\mu\text{A/V}^2$、$V_{tn} = -V_{tp} = 0.4\,\text{V}$。 (a) $A, B$ 接地時進行直流設計，使 $Q_1, Q_2, Q_3, Q_4$ 汲極電流為 $100\,\mu\text{A}$、$Q_6, Q_7$ 為 $200\,\mu\text{A}$，且所有電晶體過驅動電壓為 $0.2\,\text{V}$。列出各 MOSFET 所需 $W/L$ 比及理想輸出直流電壓。 (b) 求輸入共模範圍。 (c) 求允許輸出電壓範圍。 (d) 設 $v_A = v_{id}/2$、$v_B = -v_{id}/2$、$V_A = 6\,\text{V}$，求增益 $v_o/v_{id}$。

**Original (EN):** D 9.105 The two-stage CMOS op amp in Fig. P9.105 is fabricated in a $0.18\text{-}\mu\text{m}$ technology having $k'_n = 4k'_p = 400\,\mu\text{A/V}^2$, $V_{tn} = -V_{tp} = 0.4\,\text{V}$. (a) With $A$ and $B$ grounded, perform a dc design that will result in each of $Q_1, Q_2, Q_3$, and $Q_4$ conducting a drain current of $100\,\mu\text{A}$ and each of $Q_6$ and $Q_7$ a current of $200\,\mu\text{A}$. Design so that all transistors operate at $0.2\text{-V}$ overdrive voltages. Specify the $W/L$ ratio required for each MOSFET. Present your results in tabular form. What is the dc voltage at the output (ideally)? (b) Find the input common-mode range. (c) Find the allowable range of the output voltage. (d) With $v_A = v_{id}/2$ and $v_B = -v_{id}/2$, find the voltage gain $v_o/v_{id}$. Assume an Early voltage of $6\,\text{V}$.

![Figure P9.105 兩級 CMOS 運算放大器](../assets/images/ch9-fig-p9-105.png)

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-106" title="Problem 9.106｜將輸入對 W/L 放大 4 倍對 CMOS 運放的影響" type="homework" source="Sedra/Smith 8e p.670 (PDF 700), Problem 9.106" topic="多級放大器">

**中文題幹：** 針對 Fig. 9.37 之 CMOS 運放（參考 Example 9.6），設計者想探討將 $Q_1$ 與 $Q_2$ 的 $W/L$ 比同時放大 4 倍且其餘參數不變的影響： (a) $Q_1, Q_2$ 的 $|V_{OV}|$ 與 $g_m$ 如何變化？ (b) 第一級增益與總增益如何變化？ (c) 對輸入偏移電壓有何影響？（可參考 Section 9.4）

**Original (EN):** D *9.106 In a particular design of the CMOS op amp of Fig. 9.37 the designer wishes to investigate the effects of increasing the $W/L$ ratio of both $Q_1$ and $Q_2$ by a factor of 4. Assuming that all other parameters are kept unchanged, refer to Example 9.6 to help you answer the following questions: (a) What change results in $|V_{OV}|$ and in $g_m$ of $Q_1$ and $Q_2$? (b) What change results in the voltage gain of the input stage? In the overall voltage gain? (c) What is the effect on the input offset voltages? (You might wish to refer to Section 9.4.)

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-107" title="Problem 9.107｜Q2 尺寸誤差導致之系統性輸出與輸入偏移" type="homework" source="Sedra/Smith 8e p.670–671 (PDF 700–701), Problem 9.107" topic="多級放大器">

**中文題幹：** 考慮 Example 9.6 規格之 Fig. 9.37 放大器。若製程誤差使 $Q_2$ 的 $W/L$ 比變為 $24/0.4$，求 $Q_2$ 此時導通之電流與輸出端系統性偏移電壓。假設開迴路增益近似不變，求對應的輸入偏移電壓 $V_{OS}$。

**Original (EN):** 9.107 Consider the amplifier of Fig. 9.37, whose parameters are specified in Example 9.6. If a manufacturing error results in the $W/L$ ratio of $Q_2$ being $24/0.4$, find the current that $Q_2$ will now conduct. Thus find the systematic offset voltage that will appear at the output. (Use the results of Example 9.6.) Assuming that the open-loop gain will remain approximately unchanged from the value found in Example 9.6, find the corresponding value of input offset voltage, $V_{OS}$.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-108" title="Problem 9.108｜Q3 與 Q4 臨界電壓失配造成的輸入偏移電壓" type="homework" source="Sedra/Smith 8e p.671 (PDF 701), Problem 9.108" topic="多級放大器">

**中文題幹：** 考慮 Fig. 9.37 CMOS 運放之輸入級，兩輸入端接地。假設輸入級兩側完全匹配，唯獨 $Q_3$ 與 $Q_4$ 的臨界電壓具失配 $\Delta V_t$。證明第一級輸出端會出現電流 $g_{m3}\Delta V_t$，並求對應的輸入偏移電壓。

**Original (EN):** 9.108 Consider the input stage of the CMOS op amp in Fig. 9.37 with both inputs grounded. Assume that the two sides of the input stage are perfectly matched except that the threshold voltages of $Q_3$ and $Q_4$ have a mismatch $\Delta V_t$. Show that a current $g_{m3}\Delta V_t$ appears at the output of the first stage. What is the corresponding input offset voltage?

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-109" title="Problem 9.109｜65-nm 單電源兩級 CMOS 運放設計" type="homework" source="Sedra/Smith 8e p.671 (PDF 701), Problem 9.109" topic="多級放大器">

**中文題幹：** Fig. P9.105 兩級運放採用 $65\text{-nm}$ 製程，$k'_n = 5.4 k'_p = 540\,\mu\text{A/V}^2$、$V_{tn} = -V_{tp} = 0.35\,\text{V}$，電源 $V_{DD} = +1.2\,\text{V}$、$V_{SS} = 0\,\text{V}$。 (a) 進行直流設計，使 $Q_1, Q_2, Q_3, Q_4$ 電流皆為 $200\,\mu\text{A}$、$Q_6, Q_7$ 為 $400\,\mu\text{A}$，所有電晶體過驅動電壓為 $0.15\,\text{V}$，以表格列出各元件 $W/L$ 比。 (b) 求輸入共模範圍。 (c) 求允許輸出電壓範圍。 (d) 設 $v_A = v_{id}/2$、$v_B = -v_{id}/2$、Early 電壓 $2.4\,\text{V}$，求增益 $v_o/v_{id}$。

**Original (EN):** D 9.109 The two-stage op amp in Figure P9.105 is fabricated in a $65\text{-nm}$ technology having $k'_n = 5.4 \times k'_p = 540\,\mu\text{A/V}^2$ and $V_{tn} = -V_{tp} = 0.35\,\text{V}$. The amplifier is operated with $V_{DD} = +1.2\,\text{V}$ and $V_{SS} = 0\,\text{V}$. (a) Perform a dc design that will cause each of $Q_1, Q_2, Q_3$, and $Q_4$ to conduct a drain current of $200\,\mu\text{A}$ and each of $Q_6$ and $Q_7$ to conduct a current of $400\,\mu\text{A}$. Design so that all transistors operate at $0.15\text{-V}$ overdrive voltages. Specify the $W/L$ ratio required for each MOSFET. Present all results in a table. (b) Find the input common-mode range. (c) Find the allowable range of the output voltage. (d) With $v_A = v_{id}/2$ and $v_B = -v_{id}/2$, find the voltage gain $v_o/v_{id}$. Assume an Early voltage of $2.4\,\text{V}$.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-110" title="Problem 9.110｜三級雙極性運算放大器偏壓與增益分析" type="homework" source="Sedra/Smith 8e p.671 (PDF 701), Problem 9.110" topic="多級放大器">

**中文題幹：** Fig. P9.110 顯示類似 Fig. 9.37 CMOS 運放的雙極性運放電路，輸入差動對 $Q_1\text{–}Q_2$ 負載於 $Q_3, Q_4$ 電流鏡，第二級為電流源負載共射極 $Q_5$，輸出級為射極隨耦器 $Q_6$。所有電晶體 $\beta = 100$、$|V_{BE}| = 0.7\,\text{V}$、$r_o = \infty$。 (a) 輸入接地且輸出維持 $0\,\text{V}$ 時，求所有電晶體的射極電流。 (b) 若 $R_L = 1\,\text{k}\Omega$，計算放大器增益。

**Original (EN):** *9.110 Figure P9.110 shows a bipolar op-amp circuit that resembles the CMOS op amp of Fig. 9.37. Here, the input differential pair $Q_1\text{–}Q_2$ is loaded in a current mirror formed by $Q_3$ and $Q_4$. The second stage is formed by the current-source-loaded common-emitter transistor $Q_5$. Unlike the CMOS circuit, here there is an output stage formed by the emitter follower $Q_6$. The function of capacitor $C_C$ will be explained later, in Chapter 11. All transistors have $\beta = 100$, $|V_{BE}| = 0.7\,\text{V}$, and $r_o = \infty$. (a) For inputs grounded and output held at $0\,\text{V}$ (by negative feedback, not shown) find the emitter currents of all transistors. (b) Calculate the gain of the amplifier with $R_L = 1\,\text{k}\Omega$.

![Figure P9.110 雙極性三級運算放大器](../assets/images/ch9-fig-p9-110.png)

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-111" title="Problem 9.111｜兩級串接 BJT 差動放大器增益與電阻" type="homework" source="Sedra/Smith 8e p.671 (PDF 701), Problem 9.111" topic="多級放大器">

**中文題幹：** 一 BJT 差動放大器偏壓於 $r_e = 100\,\Omega$，含兩顆 $100\text{-}\Omega$ 射極電阻與 $5\text{-k}\Omega$ 負載，驅動偏壓於 $r_e = 50\,\Omega$ 的第二級差動放大器。所有 BJT 之 $\beta = 100$。求第一級電壓增益、第一級輸入電阻，以及從第一級輸入到第二級集極的電流增益。

**Original (EN):** 9.111 A BJT differential amplifier, biased to have $r_e = 100\,\Omega$ and utilizing two $100\text{-}\Omega$ emitter resistors and $5\text{-k}\Omega$ loads, drives a second differential stage biased to have $r_e = 50\,\Omega$. All BJTs have $\beta = 100$. What is the voltage gain of the first stage? Also find the input resistance of the first stage, and the current gain from the input of the first stage to the collectors of the second stage.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-112" title="Problem 9.112｜在 Fig. 9.38 加入射極退化電阻的影響" type="homework" source="Sedra/Smith 8e p.671 (PDF 701), Problem 9.112" topic="多級放大器">

**中文題幹：** 在 Fig. 9.38 的多級放大器中，於第一級每顆電晶體射極加入 $100\,\Omega$ 電阻，第二級每顆射極加入 $25\,\Omega$ 電阻。使用 Example 9.7 的偏壓數值，求其對輸入電阻、第一級電壓增益與總電壓增益的影響。

**Original (EN):** 9.112 In the multistage amplifier of Fig. 9.38, emitter resistors are to be introduced: $100\,\Omega$ in the emitter lead of each of the first-stage transistors and $25\,\Omega$ for each of the second-stage transistors. What is the effect on input resistance, the voltage gain of the first stage, and the overall voltage gain? Use the bias values found in Example 9.7.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-113" title="Problem 9.113｜降低 Fig. 9.38 輸出電阻與補償增益" type="homework" source="Sedra/Smith 8e p.671–672 (PDF 701–702), Problem 9.113" topic="多級放大器">

**中文題幹：** 考慮 Fig. 9.38 電路及其輸出電阻。哪一顆電阻對輸出電阻影響最大？若要將輸出電阻減半，該電阻應改為多大？改變後的放大器增益變為多少？還可以做什麼改變使放大器增益恢復至原本的值？

**Original (EN):** D 9.113 Consider the circuit of Fig. 9.38 and its output resistance. Which resistor has the most effect on the output resistance? What should this resistor be changed to if the output resistance is to be reduced by a factor of 2? What will the amplifier gain become after this change? What other change can you make to restore the amplifier gain to approximately its prior value?

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-114" title="Problem 9.114｜以恆流源取代 Fig. 9.38 電阻之增益與負載效應" type="homework" source="Sedra/Smith 8e p.672 (PDF 702), Problem 9.114" topic="多級放大器">

**中文題幹：** (a) 若將 Fig. 9.38 多級放大器中的電阻 $R_9$ 替換為約 $1\,\text{mA}$ 且輸出電阻極高的恆流源（不影響直流偏壓），利用 Example 9.8 結果求新的總電壓增益。 (b) 上述修改對輸出電阻有何影響？當接上 $100\,\Omega$ 負載電阻至地時總增益為何？原放大器輸出電阻 $152\,\Omega$、增益 $8513\,\text{V/V}$，接上 $100\,\Omega$ 負載時增益為何？請評論（$\beta = 100$）。

**Original (EN):** D 9.114 (a) If, in the multistage amplifier of Fig. 9.38, the resistor $R_9$ is replaced by a constant-current source $\simeq 1\,\text{mA}$, such that the bias situation is essentially unaffected, what does the overall voltage gain of the amplifier become? Assume that the output resistance of the current source is very high. Use the results of Example 9.8. (b) With the modification suggested in (a), what is the effect of the change on output resistance? What is the overall gain of the amplifier when loaded by $100\,\Omega$ to ground? The original amplifier (before modification) has an output resistance of $152\,\Omega$ and a voltage gain of $8513\,\text{V/V}$. What is its gain when loaded by $100\,\Omega$? Comment. Use $\beta = 100$.

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-115" title="Problem 9.115｜三級直接耦合放大器偏壓與電流增益法" type="homework" source="Sedra/Smith 8e p.672 (PDF 702), Problem 9.115" topic="多級放大器">

**中文題幹：** Fig. P9.115 為一三級直接耦合放大器，使用旁路電容（在感興趣訊號頻率下視為完全短路）。 (a) 求三顆電晶體各自的直流偏壓電流與輸出直流電壓（設 $|V_{BE}| = 0.7\,\text{V}$、$\beta = 100$，忽略 Early 效應）。 (b) 求輸入電阻與輸出電阻。 (c) 利用電流增益法求電壓增益 $v_o/v_i$。

**Original (EN):** *9.115 Figure P9.115 shows a three-stage amplifier in which the stages are directly coupled. The amplifier, however, utilizes bypass capacitors, and, as such, its frequency response falls off at low frequencies. For our purposes here, we shall assume that the capacitors are large enough to act as perfect short circuits at all signal frequencies of interest. (a) Find the dc bias current in each of the three transistors. Also find the dc voltage at the output. Assume $|V_{BE}| = 0.7\,\text{V}$, $\beta = 100$, and neglect the Early effect. (b) Find the input resistance and the output resistance. (c) Use the current-gain method to evaluate the voltage gain $v_o/v_i$.

![Figure P9.115 三級直接耦合放大器](../assets/images/ch9-fig-p9-115.png)

</PracticeCard>

<PracticeCard id="elec-ch9-problem-9-116" title="Problem 9.116｜三電流鏡傳輸之對稱 MOS 差動放大器" type="homework" source="Sedra/Smith 8e p.672 (PDF 702), Problem 9.116" topic="多級放大器">

**中文題幹：** Fig. P9.116 所示之 MOS 差動放大器利用三個電流鏡進行訊號傳輸：$Q_4\text{–}Q_6$ 傳輸因子為 $2$（即 $(W/L)_6/(W/L)_4 = 2$）、$Q_3\text{–}Q_5$ 傳輸因子為 $1$、$Q_7\text{–}Q_8$ 傳輸因子為 $2$。所有電晶體操作於相同過驅動電壓 $|V_{OV}|$ 與厄利電壓 $|V_A|$。 (a) 以表格列出 8 顆電晶體的 $I_D$、$g_m$ 與 $r_o$（以 $I$、$V_{OV}$、$V_A$ 表示）。 (b) 證明差動電壓增益 $A_d = 2g_{m1}(r_{o6} \| r_{o8}) = V_A/V_{OV}$。 (c) 證明共模增益 $A_{cm} = (r_{o6} \| r_{o8})/R_{SS}$（其中 $R_{SS}$ 為偏壓電流源 $I$ 的輸出電阻）。

**Original (EN):** **9.116 The MOS differential amplifier shown in Fig. P9.116 utilizes three current mirrors for signal transmission: $Q_4\text{–}Q_6$ has a transmission factor of 2 [i.e., $(W/L)_6/(W/L)_4 = 2$], $Q_3\text{–}Q_5$ has a transmission factor of 1, and $Q_7\text{–}Q_8$ has a transmission factor of 2. All transistors are sized to operate at the same overdrive voltage, $|V_{OV}|$. All transistors have the same Early voltage $|V_A|$. (a) Provide in tabular form the values of $I_D$, $g_m$, and $r_o$ of each of the eight transistors in terms of $I$, $V_{OV}$, and $V_A$. (b) Show that the differential voltage gain $A_d$ is given by $A_d = 2g_{m1}(r_{o6} \| r_{o8}) = V_A/V_{OV}$. (c) Show that the CM gain is given by $A_{cm} = (r_{o6} \| r_{o8}) / R_{SS}$, where $R_{SS}$ is the output resistance of the bias current source $I$.

![Figure P9.116 三電流鏡對稱 MOS 差動放大器](../assets/images/ch9-fig-p9-116.png)

</PracticeCard>
