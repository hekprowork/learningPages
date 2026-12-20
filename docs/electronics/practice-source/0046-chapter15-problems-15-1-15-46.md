# 第十五章 Problems 15.1–15.46

<PracticeProgress total="46" prefix="elec-ch15-problem-15-" />

> 本頁依 Sedra & Smith《Microelectronic Circuits》第 8 版第十五章（Oscillators）原文整理，提供繁體中文與英文雙語題幹，並內嵌教材裁切之電路圖（`Figure P15.x`）。

<PracticeCard id="elec-ch15-problem-15-1" title="Problem 15.1｜正弦振盪器振盪頻率與最小增益" type="homework" source="Sedra/Smith 8e p.1102 (PDF 1132), Problem 15.1" topic="正弦振盪器基本原理">

**中文題幹：** 一個正弦振盪器由具有正值且與頻率無關之增益 $A$ 的放大器，以及轉移函數為 $\dfrac{Ks}{s^2 + s(\omega_0/Q) + \omega_0^2}$（$K > 0$）的二階帶通濾波器組成回授迴路。求振盪頻率及維持振盪所需的 $K$ 最小值。

**Original (EN):** 15.1 A sinusoidal oscillator consists of an amplifier having a positive, frequency-independent gain $A$ connected in a feedback loop with a second-order bandpass filter having the transfer function $\dfrac{Ks}{s^2 + s(\omega_0/Q) + \omega_0^2}$, where $K$ is positive. Find the frequency of oscillation and the minimum value that $K$ must have for sustained oscillations.

</PracticeCard>

<PracticeCard id="elec-ch15-problem-15-2" title="Problem 15.2｜振盪器特徵方程式與極點軌跡" type="homework" source="Sedra/Smith 8e p.1102 (PDF 1132), Problem 15.2" topic="正弦振盪器基本原理">

**中文題幹：** 對 Problem 15.1 所述的振盪器，求其特徵方程式並證明無論 $A$ 與 $K$ 值為何，電路極點皆位於距原點徑向距離 $\omega_0$ 的圓周上。求使極點位於以下位置時的 $AK$ 值：(a) $j\omega$ 軸上；(b) 右半 $s$ 平面且距 $j\omega$ 軸水平距離為 $\omega_0/(2Q)$ 處。

**Original (EN):** 15.2 For the oscillator described in Problem 15.1, find the characteristic equation and use it to show that, independent of the values of $A$ and $K$, the poles of the circuit lie at a radial distance of $\omega_0$. Find the values of $AK$ that results in the poles appearing (a) on the $j\omega$ axis, and (b) in the right half of the $s$ plane, at a horizontal distance from the $j\omega$ axis of $\omega_0/(2Q)$.

</PracticeCard>

<PracticeCard id="elec-ch15-problem-15-3" title="Problem 15.3｜LCR 振盪器元件設計" type="homework" source="Sedra/Smith 8e p.1102–1103 (PDF 1132–1133), Problem 15.3" topic="正弦振盪器基本原理">

**中文題幹：** Example 15.2 推導了 Fig. 15.2(a) 振盪器電路的特徵方程式 Eq. (15.6)。注意 $r_2 = 0$ 時產生持續振盪，而 $r_2 > 0$ 會使極點落入右半 $s$ 平面，確保振盪能啟動並成長直到非線性穩幅機制介入。使用電感 $0.1\,\text{mH}$，求：(a) 產生 $10^7\,\text{rad/s}$ 正弦振盪所需的 $C$；(b) 使 LCR 電路 $Q$ 值為 $50$ 所需的 $R$（注意高 $Q = \omega_0 CR$ 可提高正弦波純度）；(c) 使極點位於距 $j\omega$ 軸右側水平距離 $100\,\text{rad/s}$ 所需的 $r_2/r_1$。

**Original (EN):** D 15.3 The characteristic equation of the oscillator circuit of Fig. 15.2(a) is derived in Example 15.2 and given by Eq. (15.6). Note that while $r_2 = 0$ results in sustained oscillation, making $r_2 > 0$ places the poles in the right half of the $s$-plane and ensures that oscillation will start and grow until a nonlinear amplitude-control mechanism kicks in. Using an inductance of $0.1\,\text{mH}$, find (a) the value of $C$ to obtain sinusoidal oscillations with $10^7\,\text{rad/s}$ frequency; (b) the value of $R$ so that the LCR circuit has a $Q$ factor of $50$ (note: a high $Q$-factor, $Q = \omega_0 CR$, increases the purity of the generated sine waves); and (c) the value of $(r_2/r_1)$ to place the poles at a horizontal distance of $100\,\text{rad/s}$ from the $j\omega$-axis.

</PracticeCard>

<PracticeCard id="elec-ch15-problem-15-4" title="Problem 15.4｜巴克豪森振盪條件計算" type="homework" source="Sedra/Smith 8e p.1103 (PDF 1133), Problem 15.4" topic="正弦振盪器基本原理">

**中文題幹：** 某具有 Fig. 15.1 架構的振盪器，其選頻網路在 $\omega_0$ 處呈現 $12\,\text{dB}$ 衰減與 $180^\circ$ 相移。求振盪開始時放大器必須提供的相移與最小增益。

**Original (EN):** 15.4 In a particular oscillator characterized by the structure of Fig. 15.1, the frequency-selective network exhibits a loss of $12\,\text{dB}$ and a phase shift of $180^\circ$ at $\omega_0$. Give the phase shift and the minimum gain that the amplifier must have for oscillation to begin.

</PracticeCard>

<PracticeCard id="elec-ch15-problem-15-5" title="Problem 15.5｜轉導放大器並聯 RLC 振盪器" type="homework" source="Sedra/Smith 8e p.1103 (PDF 1133), Problem 15.5" topic="正弦振盪器基本原理">

**中文題幹：** 將具正增益的轉導放大器接上並聯 RLC 負載，並將輸出直接連回輸入（施加 $\beta = 1$ 正回授）形成振盪器。設轉導放大器的輸入電阻為 $5\,\text{k}\Omega$、輸出電阻為 $5\,\text{k}\Omega$；LC 諧振器的 $L = 1\,\mu\text{H}$、$C = 100\,\text{pF}$、$Q = 50$。電路將在何種轉導值 $G_m$ 與頻率下振盪？

**Original (EN):** 15.5 An oscillator is formed by loading a transconductance amplifier having a positive gain with a parallel RLC circuit and connecting the output directly to the input (thus applying positive feedback with a factor $\beta = 1$). Let the transconductance amplifier have an input resistance of $5\,\text{k}\Omega$ and an output resistance of $5\,\text{k}\Omega$. The LC resonator has $L = 1\,\mu\text{H}$, $C = 100\,\text{pF}$, and $Q = 50$. For what value of transconductance $G_m$ will the circuit oscillate? At what frequency?

</PracticeCard>

<PracticeCard id="elec-ch15-problem-15-6" title="Problem 15.6｜RC 帶通回授振盪器迴路增益法" type="homework" source="Sedra/Smith 8e p.1103 (PDF 1133), Problem 15.6" topic="正弦振盪器基本原理">

**中文題幹：** Fig. P15.6 顯示一個在正增益放大器回授迴路中使用簡易 RC 帶通電路的正弦振盪器。求迴路增益作為 $s$ 的函數，並代入 $s = j\omega$ 求作為頻率 $\omega$ 的函數。振盪頻率 $\omega_0$ 為何？維持振盪所需的 $r_2/r_1$ 最小值為何？

**Original (EN):** 15.6 Figure P15.6 shows a sinusoidal oscillator using a simple RC bandpass circuit in the feedback loop of a positive-gain amplifier. Find the loop gain as a function of $s$ and, by substituting $s = j\omega$, as a function of frequency $\omega$. What is the frequency of oscillation $\omega_0$? What is the minimum value $(r_2/r_1)$ must have for sustained oscillation?

![Figure P15.6 RC 帶通回授振盪器](../assets/images/ch15-fig-p15-6.png)

</PracticeCard>

<PracticeCard id="elec-ch15-problem-15-7" title="Problem 15.7｜RC 帶通回授振盪器替代分析法" type="homework" source="Sedra/Smith 8e p.1103 (PDF 1133), Problem 15.7" topic="正弦振盪器基本原理">

**中文題幹：** 對 Fig. P15.6 的振盪器電路，使用替代分析法決定振盪頻率 $\omega_0$ 與所需的最小 $r_2/r_1$。具體做法是假設電路正在振盪，寫出描述電路動作的方程式，將其化簡為僅含 $V_o$ 的方程式，並藉此求出振盪條件。

**Original (EN):** 15.7 For the oscillator circuit in Fig. P15.6, use the alternative analysis method to determine the oscillation frequency $\omega_0$ and the minimum required value of $r_2/r_1$. Specifically, assume that the circuit is oscillating and write equations that describe its operation. Reduce the equations to one in terms of $V_o$ and use it to determine the conditions of oscillation.

</PracticeCard>

<PracticeCard id="elec-ch15-problem-15-8" title="Problem 15.8｜RC 帶通回授振盪器特徵方程式法" type="homework" source="Sedra/Smith 8e p.1103 (PDF 1133), Problem 15.8" topic="正弦振盪器基本原理">

**中文題幹：** 求 Fig. P15.6 電路的特徵方程式，並據以決定使極點位於 $j\omega$ 軸上（即維持振盪）所需的 $r_2/r_1$ 值與振盪頻率。

**Original (EN):** 15.8 Find the characteristic equation of the circuit in Fig. P15.6 and use it to determine the value $(r_2/r_1)$ must have for the poles to lie on the $j\omega$-axis. This is the value required for sustained oscillations. What is the frequency of oscillation?

</PracticeCard>

<PracticeCard id="elec-ch15-problem-15-9" title="Problem 15.9｜三級共源極環形振盪器" type="homework" source="Sedra/Smith 8e p.1103 (PDF 1133), Problem 15.9" topic="正弦振盪器基本原理">

**中文題幹：** 將三個如 Fig. P15.9 所示的相同共源極放大器串接成環狀以設計振盪器（偏壓電路未繪出，假設 $R$ 與 $C$ 已分別包含電晶體的輸出電阻與電容）。若電路在頻率 $\omega_0$ 下振盪，每級放大器必須提供的相角為何？寫出 $\omega_0$ 表示式，並求維持振盪所需的每顆電晶體最小 $g_m$。

**Original (EN):** 15.9 An oscillator is designed by connecting in a loop three identical common-source amplifier stages of the type shown in Fig. P15.9. Note that the bias circuits are not shown, and assume that $R$ and $C$ include the transistor output resistance and capacitance, respectively. For the circuit to oscillate at a frequency $\omega_0$, what must the phase angle provided by each amplifier stage be? Give an expression for $\omega_0$. For sustained oscillations, what is the minimum $g_m$ required of each transistor?

![Figure P15.9 共源極放大器級](../assets/images/ch15-fig-p15-9.png)

</PracticeCard>

<PracticeCard id="elec-ch15-problem-15-10" title="Problem 15.10｜運算放大器飽和下的正弦波振幅" type="homework" source="Sedra/Smith 8e p.1103 (PDF 1133), Problem 15.10" topic="正弦振盪器基本原理">

**中文題幹：** 假設 Fig. 15.2(a) 振盪器的迴路增益大小設計成大於 1，使振盪振幅成長至運算放大器輸出飽和。設運算放大器飽和電位為 $\pm 2\,\text{V}$，輸出訊號接近方波。若帶通 LCR 電路選擇性夠高，跨於 LC 電路上的正弦波振幅為何？（提示：振幅 $V$ 的方波在傅立葉級數展開中的基頻振幅為 $4V/\pi$。）

**Original (EN):** 15.10 Assume that the oscillator of Fig. 15.2(a) is designed for a loop-gain magnitude greater than one so that the amplitude of oscillations grows to the point that the op-amp output saturates. Assume that the saturation levels of the op amp are $\pm 2\,\text{V}$ and that the signal at the output of the op amp is nearly a square wave. If the bandpass LCR circuit is of sufficiently high selectivity, what is the amplitude of the sine wave across the LC circuit? (Hint: The fundamental-frequency component in the Fourier series expansion of a square wave of amplitude $V$ has an amplitude $4V/\pi$.)

</PracticeCard>

<PracticeCard id="elec-ch15-problem-15-11" title="Problem 15.11｜振盪器輸出諧波失真估算" type="homework" source="Sedra/Smith 8e p.1103–1104 (PDF 1133–1134), Problem 15.11" topic="正弦振盪器基本原理">

**中文題幹：** 對 Fig. 15.5 振盪器電路，假設 $v_L$ 為頻率 $\omega_0$、振幅 $V$ 伏特的理想方波，其傅立葉級數為 $v_L = \dfrac{4V}{\pi}\left[\sin(\omega_0 t) + \dfrac{1}{3}\sin(3\omega_0 t) + \dfrac{1}{5}\sin(5\omega_0 t) + \cdots\right]$。設濾波器 $Q = 100$，求輸出 $v_o$ 中三次諧波與五次諧波相對於基頻成分的百分比。（提示：濾波器轉移函數為 $T(s) = \dfrac{s(\omega_0/Q)}{s^2 + s(\omega_0/Q) + \omega_0^2}$，其中 $\omega_0 = 1/\sqrt{LC}$ 且 $Q = \omega_0 CR$。）

**Original (EN):** 15.11 For the oscillator circuit in Fig. 15.5, assume that $v_L$ is an ideal square wave of frequency $\omega_0$ and amplitude $V$ volts. Recalling that the Fourier series for a square wave is $v_L = \dfrac{4V}{\pi}\left[\sin(\omega_0 t) + \dfrac{1}{3}\sin(3\omega_0 t) + \dfrac{1}{5}\sin(5\omega_0 t) + \cdots\right]$, find the third harmonic component of the output $v_o$ as a percentage of the fundamental component. Repeat for the fifth harmonic. Assume the filter has $Q = 100$. (Hint: The filter transfer function is $T(s) = \dfrac{s(\omega_0/Q)}{s^2 + s(\omega_0/Q) + \omega_0^2}$ where $\omega_0 = 1/\sqrt{LC}$ and $Q = \omega_0 CR$.)

</PracticeCard>

<PracticeCard id="elec-ch15-problem-15-12" title="Problem 15.12｜限幅 LCR 振盪器設計" type="homework" source="Sedra/Smith 8e p.1104 (PDF 1134), Problem 15.12" topic="正弦振盪器基本原理">

**中文題幹：** 使用電感 $L = 0.1\,\text{mH}$ 設計 Fig. 15.5 的振盪器電路，使其在放大器輸出產生振幅 $3\,\text{V}$、頻率 $100\,\text{kHz}$ 的正弦波。假設 $v_L$ 為 $\pm 0.7\text{-V}$ 的理想方波，取 $r_1 = 10\,\text{k}\Omega$ 且濾波器 $Q = 50$。求 $C, R, r_2$，以及將最大二極體電流限制在 $1\,\text{mA}$ 的 $r_3$ 值。（提示：$Q = \omega_0 CR$。）

**Original (EN):** D 15.12 Using an inductance $L = 0.1\,\text{mH}$, design the oscillator circuit in Fig. 15.5 to obtain a sinusoid at the amplifier output of $3\text{-V}$ amplitude and $100\text{-kHz}$ frequency. Assume that $v_L$ is a perfect square wave with $\pm 0.7\text{-V}$ levels. Use $r_1 = 10\,\text{k}\Omega$ and design the filter to have a $Q$ factor of $50$. Specify the values of $C, R$, and $r_2$. What is the value of $r_3$ that limits the maximum diode current to $1\,\text{mA}$? (Hint: $Q = \omega_0 CR$.)

</PracticeCard>

<PracticeCard id="elec-ch15-problem-15-13" title="Problem 15.13｜韋恩電橋振盪器回授網路分析" type="homework" source="Sedra/Smith 8e p.1104 (PDF 1134), Problem 15.13" topic="Op Amp-RC 振盪器電路">

**中文題幹：** 對 Fig. 15.6 的韋恩電橋（Wien-bridge）振盪器電路，證明回授網路的轉移函數 $V_a(s)/V_o(s)$ 為帶通濾波器。求極點的 $\omega_0$、$Q$ 與中心頻率增益，並據此求振盪頻率及維持振盪所需的 $R_2/R_1$。

**Original (EN):** 15.13 For the Wien-bridge oscillator circuit in Fig. 15.6, show that the transfer function of the feedback network $[V_a(s)/V_o(s)]$ is that of a bandpass filter. Find $\omega_0$ and $Q$ of the poles, and find the center-frequency gain. Hence, find the oscillation frequency and the value of $(R_2/R_1)$ for sustained oscillations.

</PracticeCard>

<PracticeCard id="elec-ch15-problem-15-14" title="Problem 15.14｜韋恩電橋放大器相移對頻率的影響" type="homework" source="Sedra/Smith 8e p.1104 (PDF 1134), Problem 15.14" topic="Op Amp-RC 振盪器電路">

**中文題幹：** 對 Fig. 15.6 的韋恩電橋振盪器，設閉迴路放大器（由運算放大器與 $R_1, R_2$ 組成）在 $\omega = 1/CR$ 附近呈現 $-5^\circ$ 相移。以 $CR$ 表示此時可產生振盪的頻率。（提示：適當修改 Eq. 15.8。）

**Original (EN):** 15.14 For the Wien-bridge oscillator of Fig. 15.6, let the closed-loop amplifier (formed by the op amp and the resistors $R_1$ and $R_2$) exhibit a phase shift of $-5^\circ$ in the neighborhood of $\omega = 1/CR$. Find the frequency at which oscillations can occur in this case in terms of $CR$. (Hint: Use a suitably modified version of Eq. 15.8.)

</PracticeCard>

<PracticeCard id="elec-ch15-problem-15-15" title="Problem 15.15｜韋恩電橋振盪器特徵方程式" type="homework" source="Sedra/Smith 8e p.1104 (PDF 1134), Problem 15.15" topic="Op Amp-RC 振盪器電路">

**中文題幹：** 對 Fig. 15.6 的韋恩電橋振盪器，利用 Eq. (15.7) 的迴路增益表示式求閉迴路系統的特徵方程式。證明欲使極點位於 $j\omega$ 軸上必須選取 $R_2/R_1 = 2$，並求振盪頻率。

**Original (EN):** 15.15 For the Wien-bridge oscillator of Fig. 15.6, use the expression for loop gain in Eq. (15.7) to find the characteristic equation of the closed-loop system. Show that to locate the poles on the $j\omega$-axis, $R_2/R_1$ must be selected equal to $2$. What is the frequency of oscillation?

</PracticeCard>

<PracticeCard id="elec-ch15-problem-15-16" title="Problem 15.16｜調整限幅電阻降低輸出電壓" type="homework" source="Sedra/Smith 8e p.1104 (PDF 1134), Problem 15.16" topic="Op Amp-RC 振盪器電路">

**中文題幹：** 重新考慮 Exercise 15.5，提高 $R_3$ 與 $R_6$ 以降低輸出電壓。若欲得峰對峰值 $10\,\text{V}$ 的輸出，所需電阻值為何？若將 $R_3$ 與 $R_6$ 開路會發生什麼結果？

**Original (EN):** D 15.16 Reconsider Exercise 15.5 with $R_3$ and $R_6$ increased to reduce the output voltage. What values are required for a peak-to-peak output of $10\,\text{V}$? What results if $R_3$ and $R_6$ are open-circuited?

</PracticeCard>

<PracticeCard id="elec-ch15-problem-15-17" title="Problem 15.17｜具限幅器韋恩電橋振盪器設計" type="homework" source="Sedra/Smith 8e p.1104 (PDF 1134), Problem 15.17" topic="Op Amp-RC 振盪器電路">

**中文題幹：** 使用類似 Fig. 15.7 的限幅器作為穩幅控制，設計韋恩電橋振盪器以產生頻率 $10\,\text{kHz}$、峰值振幅 $3\,\text{V}$ 的正弦波 $v_o$。假設 $V_{DD} = V_{SS} = 5\,\text{V}$ 與 $V_D = 0.7\,\text{V}$，盡可能使用 $10\text{-k}\Omega$ 電阻。

**Original (EN):** D 15.17 Design the Wien-bridge oscillator using a limiter similar to the one used in Fig. 15.7 for amplitude control. Find suitable component values to obtain a sinusoid $v_o$ with $10\text{-kHz}$ frequency and $3\text{-V}$ peak amplitude. Assume $V_{DD} = V_{SS} = 5\,\text{V}$ and $V_D = 0.7\,\text{V}$. Use as many $10\text{-k}\Omega$ resistors as possible.

</PracticeCard>

<PracticeCard id="elec-ch15-problem-15-18" title="Problem 15.18｜對偶 RC 電橋振盪器分析" type="homework" source="Sedra/Smith 8e p.1104 (PDF 1134), Problem 15.18" topic="Op Amp-RC 振盪器電路">

**中文題幹：** 對 Fig. P15.18 電路，假設運算放大器為理想元件，求 $L(s)$、$L(j\omega)$、零迴路相位頻率，以及維持振盪所需的 $R_2/R_1$。

**Original (EN):** 15.18 For the circuit in Fig. P15.18, find $L(s)$, $L(j\omega)$, the frequency for zero loop phase, and $R_2/R_1$ for oscillation. Assume the op amp to be ideal.

![Figure P15.18 RC 電橋振盪器](../assets/images/ch15-fig-p15-18.png)

</PracticeCard>

<PracticeCard id="elec-ch15-problem-15-19" title="Problem 15.19｜二極體穩幅輸出峰對峰值計算" type="homework" source="Sedra/Smith 8e p.1104 (PDF 1134), Problem 15.19" topic="Op Amp-RC 振盪器電路">

**中文題幹：** 考慮 Fig. 15.8 電路，將 $50\text{-k}\Omega$ 電位器換成兩個固定電阻：$10\,\text{k}\Omega$（接於運算放大器反相輸入與地之間）與 $15\,\text{k}\Omega$。將每顆二極體模型化為 $0.65\text{-V}$ 電池串聯 $100\,\Omega$ 電阻，求輸出正弦波的峰對峰值振幅。

**Original (EN):** *15.19 Consider the circuit of Fig. 15.8 with the $50\text{-k}\Omega$ potentiometer replaced with two fixed resistors: $10\,\text{k}\Omega$ between the op amp's negative input and ground, and $15\,\text{k}\Omega$. Modeling each diode as a $0.65\text{-V}$ battery in series with a $100\text{-}\Omega$ resistance, find the peak-to-peak amplitude of the output sinusoid.

</PracticeCard>

<PracticeCard id="elec-ch15-problem-15-20" title="Problem 15.20｜補償運算放大器相位延遲之韋恩電橋設計" type="homework" source="Sedra/Smith 8e p.1104 (PDF 1134), Problem 15.20" topic="Op Amp-RC 振盪器電路">

**中文題幹：** 使用 $R = 10\,\text{k}\Omega$ 設計操作在 $10\,\text{kHz}$ 的韋恩電橋振盪器。若在 $10\,\text{kHz}$ 時運算放大器產生 $5.7^\circ$ 的額外相位落後（假設 $10\,\text{kHz}$ 附近此相移保持不變），振盪頻率會變為多少？欲恢復在 $10\,\text{kHz}$ 振盪，韋恩電橋中的並聯電阻必須如何修改？$R_2/R_1$ 必須改為多少？

**Original (EN):** D **15.20 Design the Wien-bridge oscillator for operation at $10\,\text{kHz}$ using $R = 10\,\text{k}\Omega$. If at $10\,\text{kHz}$ the op amp provides an excess phase shift (lag) of $5.7^\circ$, what will be the frequency of oscillation? (Assume that the phase shift introduced by the op amp remains constant for frequencies around $10\,\text{kHz}$.) To restore operation to $10\,\text{kHz}$, what change must be made in the shunt resistor of the Wien bridge? Also, to what value must $R_2/R_1$ be changed?

</PracticeCard>

<PracticeCard id="elec-ch15-problem-15-21" title="Problem 15.21｜修改型相移振盪器分析" type="homework" source="Sedra/Smith 8e p.1104 (PDF 1134), Problem 15.21" topic="Op Amp-RC 振盪器電路">

**中文題幹：** 對 Fig. 15.10 電路，在最右側電容 $C$ 串聯一個額外電阻 $R = 10\,\text{k}\Omega$。針對此修改（忽略穩幅電路），在節點 $X$ 切開迴路求迴路增益 $A\beta$，並求振盪開始所需的 $R_f$ 與振盪頻率 $f_0$。請先進行符號分析，最後再代入數值。

**Original (EN):** *15.21 For the circuit of Fig. 15.10, connect an additional resistor ($R = 10\,\text{k}\Omega$) in series with the rightmost capacitor $C$. For this modification (and ignoring the amplitude stabilization circuitry), find the loop gain $A\beta$ by breaking the circuit at node $X$. Find $R_f$ for oscillation to begin, and find $f_0$. Do the analysis symbolically and substitute the given values only at the end.

</PracticeCard>

<PracticeCard id="elec-ch15-problem-15-22" title="Problem 15.22｜低通型 RC 相移振盪器設計" type="homework" source="Sedra/Smith 8e p.1104–1105 (PDF 1134–1135), Problem 15.22" topic="Op Amp-RC 振盪器電路">

**中文題幹：** 對 Fig. P15.22 電路，在節點 $X$ 切開迴路求迴路增益（為簡化計算可由後往前以 $V_o$ 表示 $V_x$）。寫出維持振盪的 $\omega_0$ 與 $R_f$ 表示式。若 $R = 10\,\text{k}\Omega$，求在 $20\,\text{kHz}$ 產生正弦振盪所需的 $C$ 與 $R_f$。

**Original (EN):** D 15.22 For the circuit in Fig. P15.22, break the loop at node $X$ and find the loop gain (working backward for simplicity to find $V_x$ in terms of $V_o$). Find expressions for $\omega_0$ and $R_f$ for sustained oscillations. For $R = 10\,\text{k}\Omega$, find $C$ and $R_f$ to obtain sinusoidal oscillations at $20\,\text{kHz}$.

![Figure P15.22 低通型 RC 相移振盪器](../assets/images/ch15-fig-p15-22.png)

</PracticeCard>

<PracticeCard id="elec-ch15-problem-15-23" title="Problem 15.23｜相移振盪器限幅振幅公式證明" type="homework" source="Sedra/Smith 8e p.1105 (PDF 1135), Problem 15.23" topic="Op Amp-RC 振盪器電路">

**中文題幹：** 對 Fig. 15.10 電路，令 $V^+ = -V^- = V$、$R_4 = R_1$ 與 $R_3 = R_2$。假設導通二極體壓降為 $V_D$，且在開始導通瞬間二極體電流遠小於 $R_1, R_2, R_3, R_4$ 上的電流。證明輸出 $v_o$ 的峰值振幅為 $\hat{v}_O = V_D + \left(\dfrac{R_3}{R_4}\right)(V + V_D)$。當 $V = 5\,\text{V}$、$V_D = 0.7\,\text{V}$ 時，求獲得 $\hat{v}_O = 2\,\text{V}$ 所需的 $R_3/R_4$。

**Original (EN):** 15.23 For the circuit in Fig. 15.10, let $V^+ = -V^- = V$, $R_4 = R_1$, and $R_3 = R_2$. Assume that a conducting diode has a voltage drop $V_D$ and that at the onset of conduction the diode current can be neglected relative to the current through $R_1$, $R_2$, $R_3$, and $R_4$. Show that the peak amplitude of $v_o$ is given by $\hat{v}_O = V_D + \left(\dfrac{R_3}{R_4}\right)(V + V_D)$. For $V = 5\,\text{V}$, $V_D = 0.7\,\text{V}$, find $R_3/R_4$ to obtain $\hat{v}_O = 2\,\text{V}$.

</PracticeCard>

<PracticeCard id="elec-ch15-problem-15-24" title="Problem 15.24｜正交振盪器右半平面極點證明" type="homework" source="Sedra/Smith 8e p.1105 (PDF 1135), Problem 15.24" topic="Op Amp-RC 振盪器電路">

**中文題幹：** 考慮不含限幅器的 Fig. 15.11 正交振盪器（quadrature oscillator）電路。令電阻 $R_f = 2R/(1 + \Delta)$，其中 $\Delta \ll 1$。證明特徵方程式的極點位於右半 $s$ 平面，且近似為 $s \simeq (1/CR)[(\Delta/4) \pm j]$。

**Original (EN):** *15.24 Consider the quadrature-oscillator circuit of Fig. 15.11 without the limiter. Let the resistance $R_f$ be equal to $2R/(1 + \Delta)$, where $\Delta \ll 1$. Show that the poles of the characteristic equation are in the right-half $s$ plane and given by $s \simeq (1/CR)[(\Delta/4) \pm j]$.

</PracticeCard>

<PracticeCard id="elec-ch15-problem-15-25" title="Problem 15.25｜正交振盪器非反相積分器推導" type="homework" source="Sedra/Smith 8e p.1105 (PDF 1135), Problem 15.25" topic="Op Amp-RC 振盪器電路">

**中文題幹：** 推導 Fig. 15.11(a) 中由運算放大器 2 與相關元件構成的非反相積分器轉移函數 $V_{o2}/V_{o1}$。證明欲得理想積分器必須選取 $R_f = 2R$。

**Original (EN):** 15.25 Derive the transfer function $V_{o2}/V_{o1}$ of the noninverting integrator formed by op amp 2 and the associated components in the circuit of Fig. 15.11(a). Show that to obtain a perfect integrator, $R_f$ must be chosen equal to $2R$.

</PracticeCard>

<PracticeCard id="elec-ch15-problem-15-26" title="Problem 15.26｜正交振盪器設計" type="homework" source="Sedra/Smith 8e p.1105 (PDF 1135), Problem 15.26" topic="Op Amp-RC 振盪器電路">

**中文題幹：** 設計 Fig. 15.11(a) 的正交振盪器電路以產生振幅 $5\,\text{V}$、頻率 $10\,\text{kHz}$ 的正弦波。取 $R = 10\,\text{k}\Omega$、$V^+ = -V^- = 15\,\text{V}$、$R_1 = R_4 = 10\,\text{k}\Omega$、$R_2 = R_3$，二極體壓降 $V_D = 0.7\,\text{V}$。列出所有元件值。

**Original (EN):** D 15.26 Design the quadrature oscillator circuit in Fig. 15.11(a) to obtain sinusoids with $5\text{-V}$ amplitude and $10\text{-kHz}$ frequency. Use $R = 10\,\text{k}\Omega$, $V^+ = -V^- = 15\,\text{V}$, $R_1 = R_4 = 10\,\text{k}\Omega$, $R_2 = R_3$, and the diode voltage drop $V_D = 0.7\,\text{V}$. Specify all component values.

</PracticeCard>

<PracticeCard id="elec-ch15-problem-15-27" title="Problem 15.27｜主動濾波器調諧振盪器帶通電路" type="homework" source="Sedra/Smith 8e p.1105 (PDF 1135), Problem 15.27" topic="Op Amp-RC 振盪器電路">

**中文題幹：** 推導 Fig. 15.13 振盪器中帶通電路的轉移函數 $V_1/V_2$，證明其極點滿足 $\omega_0 = 1/CR$ 與品質因數 $Q$，且中心頻率增益為 $2$。

**Original (EN):** 15.27 Derive the transfer function $V_1/V_2$ of the bandpass circuit that is part of the oscillator in Fig. 15.13. Show that its poles have $\omega_0 = 1/CR$ and a $Q$ factor $Q$, and that the center-frequency gain is $2$.

</PracticeCard>

<PracticeCard id="elec-ch15-problem-15-28" title="Problem 15.28｜20-kHz 主動濾波器調諧振盪器設計" type="homework" source="Sedra/Smith 8e p.1105 (PDF 1135), Problem 15.28" topic="Op Amp-RC 振盪器電路">

**中文題幹：** 使用 $C = 1.6\,\text{nF}$ 求使 Fig. 15.13 電路產生 $20\text{-kHz}$ 正弦波的 $R$ 值。若二極體壓降為 $0.7\,\text{V}$，求輸出正弦波峰對峰值振幅。應如何修改電路使輸出振幅加倍？（提示：峰對峰值為 $V$ 的方波其基頻成分峰對峰值為 $4V/\pi$。）

**Original (EN):** D 15.28 Using $C = 1.6\,\text{nF}$, find the value of $R$ such that the circuit of Fig. 15.13 produces $20\text{-kHz}$ sine waves. If the diode drop is $0.7\,\text{V}$, find the peak-to-peak amplitude of the output sine wave. How do you modify the circuit to double the output amplitude? (Hint: A square wave with peak-to-peak amplitude of $V$ volts has a fundamental component with $4V/\pi$ volts peak-to-peak amplitude.)

</PracticeCard>

<PracticeCard id="elec-ch15-problem-15-29" title="Problem 15.29｜二極體限幅振盪器諧波失真分析" type="homework" source="Sedra/Smith 8e p.1105 (PDF 1135), Problem 15.29" topic="Op Amp-RC 振盪器電路">

**中文題幹：** 假設 Exercise 15.9 中經二極體削波後的波形為理想方波且諧振器 $Q = 30$，計算輸出正弦波中以下諧波相對於基頻的大小：(a) 二次諧波；(b) 三次諧波；(c) 五次諧波；(d) 至十次諧波的均方根（rms）值。

**Original (EN):** *15.29 Assuming that the diode-clipped waveform in Exercise 15.9 is an ideal square wave and that the resonator $Q$ is $30$, provide an estimate of the distortion in the output sine wave by calculating the magnitude (relative to the fundamental) of (a) the second harmonic (b) the third harmonic (c) the fifth harmonic (d) the rms of harmonics to the tenth. Note that a square wave of amplitude $V$ and frequency $\omega$ is represented by the Fourier series $\dfrac{4V}{\pi}\left(\sin\omega t + \dfrac{1}{3}\sin 3\omega t + \dfrac{1}{5}\sin 5\omega t + \dfrac{1}{7}\sin 7\omega t + \cdots\right)$.

</PracticeCard>

<PracticeCard id="elec-ch15-problem-15-30" title="Problem 15.30｜考畢茲振盪器分析（共閘型式）" type="homework" source="Sedra/Smith 8e p.1105 (PDF 1135), Problem 15.30" topic="LC 與晶體振盪器">

**中文題幹：** 對 Fig. P15.30 的考畢茲（Colpitts）振盪器電路，推導控制電路運作的方程式，並求振盪頻率及啟動振盪時增益 $g_m R_L$ 須滿足的條件。假設 $R_L$ 已包含 MOSFET 的 $r_o$（此電路基於 Fig. 15.14(a) 架構）。

**Original (EN):** 15.30 For the Colpitts oscillator circuit in Fig. P15.30, derive an equation governing circuit operation and hence find the frequency of oscillation and the condition the gain $g_m R_L$ must satisfy for oscillations to start. Assume that $R_L$ includes the MOSFET's $r_o$. Note that this circuit is based on the configuration in Fig. 15.14(a).

![Figure P15.30 考畢茲振盪器](../assets/images/ch15-fig-p15-30.png)

</PracticeCard>

<PracticeCard id="elec-ch15-problem-15-31" title="Problem 15.31｜考畢茲振盪器分析（共汲變形）" type="homework" source="Sedra/Smith 8e p.1105–1106 (PDF 1135–1136), Problem 15.31" topic="LC 與晶體振盪器">

**中文題幹：** 對 Fig. P15.31 的考畢茲振盪器電路，推導控制電路運作的方程式，並求振盪頻率及確保啟動振盪時增益 $g_m R_L$ 須滿足的條件。忽略 MOSFET 的 $r_o$（此電路基於 Fig. 15.14(a) 架構）。

**Original (EN):** 15.31 For the Colpitts oscillator circuit in Fig. P15.31, derive an equation governing circuit operation and hence find the frequency of oscillation and the condition the gain $g_m R_L$ must satisfy to ensure that oscillations will start. Neglect $r_o$ of the MOSFET. Note that this circuit is based on the configuration in Fig. 15.14(a).

![Figure P15.31 考畢茲振盪器變形](../assets/images/ch15-fig-p15-31.png)

</PracticeCard>

<PracticeCard id="elec-ch15-problem-15-32" title="Problem 15.32｜考畢茲振盪器分析（共源回授）" type="homework" source="Sedra/Smith 8e p.1106 (PDF 1136), Problem 15.32" topic="LC 與晶體振盪器">

**中文題幹：** 對 Fig. P15.32 的考畢茲振盪器電路，推導控制電路運作的方程式，並求振盪頻率及確保啟動振盪時增益 $g_m R_L$ 須滿足的條件。假設 MOSFET 的 $r_o$ 已包含於 $R_L$ 且忽略 $R_f$（即假設 $R_f \gg \omega_0 L$）。此電路基於 Fig. 15.14(a) 架構。

**Original (EN):** 15.32 For the Colpitts oscillator circuit in Fig. P15.32, derive an equation governing circuit operation and hence find the frequency of oscillation and the condition the gain $g_m R_L$ must satisfy to ensure that oscillations will start. Assume that $r_o$ of the MOSFET is included in $R_L$ and neglect $R_f$ (i.e., assume $R_f \gg \omega_0 L$). Observe that this circuit is based on the configuration in Fig. 15.14(a).

![Figure P15.32 考畢茲振盪器共源型式](../assets/images/ch15-fig-p15-32.png)

</PracticeCard>

<PracticeCard id="elec-ch15-problem-15-33" title="Problem 15.33｜10-MHz 哈特萊振盪器設計" type="homework" source="Sedra/Smith 8e p.1106 (PDF 1136), Problem 15.33" topic="LC 與晶體振盪器">

**中文題幹：** 設計 Fig. 15.14(b) 的哈特萊（Hartley）振盪器以產生 $10\text{-MHz}$ 正弦波。假設 MOSFET 偏壓於 $g_m = 2\,\text{mA/V}$ 且 $r_o = 20\,\text{k}\Omega$，電感的有限 $Q$ 值以並聯於 $L_1$ 的 $20\text{-k}\Omega$ 電阻代表。取 $C = 100\,\text{pF}$ 並忽略 MOSFET 寄生電容，求 $L_1$ 與 $L_2$。

**Original (EN):** D 15.33 Design the Hartley oscillator in Fig. 15.14(b) to obtain sine waves of $10\text{-MHz}$ frequency. Assume the MOSFET is biased to operate at $g_m = 2\,\text{mA/V}$ and that $r_o = 20\,\text{k}\Omega$. Let the finite $Q$ of the inductors be represented by a $20\text{-k}\Omega$ resistance across $L_1$. Use $C = 100\,\text{pF}$ and neglect the capacitances of the MOSFET. Find $L_1$ and $L_2$.

</PracticeCard>

<PracticeCard id="elec-ch15-problem-15-34" title="Problem 15.34｜差動對 LC 振盪器分析" type="homework" source="Sedra/Smith 8e p.1106–1107 (PDF 1136–1137), Problem 15.34" topic="LC 與晶體振盪器">

**中文題幹：** Fig. P15.34 的 LC 振盪器是將由 $Q_1, Q_2, R_C$ 構成的正增益放大器與帶通 RLC 電路接成回授迴路。 (a) 以小訊號模型取代 BJT（忽略 $r_\pi$ 與 $r_o$）。 (b) 觀察 (a) 中電路，求振盪頻率及啟動振盪所需的最小 $IR_C$。 (c) 若選取 $IR_C = 1\,\text{V}$，證明振盪將啟動；若振幅成長至足以讓 $Q_1, Q_2$ 交替導通與截止，證明 $Q_2$ 集極訊號為峰對峰值 $1\,\text{V}$ 的方波，並估算輸出正弦波 $V_o$ 的峰對峰值振幅。（提示：振幅 $V$ 的方波基頻振幅為 $4V/\pi$。）

**Original (EN):** *15.34 The LC oscillator in Fig. P15.34 is based on connecting a positive-gain amplifier (formed by $Q_1, Q_2$, and $R_C$) with a bandpass RLC circuit in a feedback loop. (a) Replace the BJTs with their small-signal models while neglecting $r_\pi$ and $r_o$ (to simplify matters). (b) By inspection of the circuit found in (a), find the frequency of oscillation and the condition required for oscillations to start. Express the latter as the minimum required value of $(IR_C)$. (c) If $IR_C$ is selected equal to $1\,\text{V}$, show that oscillations will start. If oscillations grow to the point that $V_o$ is large enough to turn the BJTs on and off, show that the signal at the collector of $Q_2$ will be a square wave of $1\,\text{V}$ peak-to-peak. Estimate the peak-to-peak amplitude of the output sine wave $V_o$. (Hint: A square wave with amplitude $V$ has a fundamental-frequency component with amplitude $4V/\pi$.)

![Figure P15.34 差動對 LC 振盪器](../assets/images/ch15-fig-p15-34.png)

</PracticeCard>

<PracticeCard id="elec-ch15-problem-15-35" title="Problem 15.35｜交叉耦合 LC 振盪器設計" type="homework" source="Sedra/Smith 8e p.1107 (PDF 1137), Problem 15.35" topic="LC 與晶體振盪器">

**中文題幹：** 設計 Fig. 15.16(a) 的交叉耦合 LC 振盪器以操作於 $\omega_0 = 50\,\text{Grad/s}$。可用 IC 電感為 $L = 2\,\text{nH}$、$Q = 10$；若電晶體 $r_o = 5\,\text{k}\Omega$，求所需的電容 $C$ 以及 $Q_1, Q_2$ 必須操作的最小 $g_m$。

**Original (EN):** D 15.35 Design the cross-coupled LC oscillator of Fig. 15.16(a) to operate at $\omega_0 = 50\,\text{Grad/s}$. The IC inductors available have $L = 2\,\text{nH}$ and $Q = 10$. If the transistor $r_o = 5\,\text{k}\Omega$, find the required value of $C$ and the minimum required value of $g_m$ at which $Q_1$ and $Q_2$ are to be operated.

</PracticeCard>

<PracticeCard id="elec-ch15-problem-15-36" title="Problem 15.36｜皮爾斯晶體振盪器頻率調諧範圍" type="homework" source="Sedra/Smith 8e p.1107 (PDF 1137), Problem 15.36" topic="LC 與晶體振盪器">

**中文題幹：** 考慮使用 Exercise 15.13 晶體的 Fig. 15.18 皮爾斯（Pierce）晶體振盪器。令 $C_1$ 在 $1\,\text{pF}$ 至 $10\,\text{pF}$ 間可調，$C_2$ 固定為 $10\,\text{pF}$。求振盪頻率的可調諧範圍。（提示：利用導出 Eq. 15.36 前的敘述結果。）

**Original (EN):** 15.36 Consider the Pierce crystal oscillator of Fig. 15.18 with the crystal as specified in Exercise 15.13. Let $C_1$ be variable in the range $1\,\text{pF}$ to $10\,\text{pF}$, and let $C_2$ be fixed at $10\,\text{pF}$. Find the range over which the oscillation frequency can be tuned. (Hint: Use the result in the statement leading to the expression in Eq. 15.36.)

</PracticeCard>

<PracticeCard id="elec-ch15-problem-15-37" title="Problem 15.37｜雙穩態電路遲滯寬度設計" type="homework" source="Sedra/Smith 8e p.1107 (PDF 1137), Problem 15.37" topic="非線性振盪器與函數產生器">

**中文題幹：** 設計 Fig. 15.21(a) 的雙穩態電路以獲得 $2.5\text{-V}$ 遲滯寬度。運算放大器飽和電位為 $\pm 5\,\text{V}$，選取 $R_1 = 10\,\text{k}\Omega$ 並決定 $R_2$。

**Original (EN):** D 15.37 Design the bistable circuit in Fig. 15.21(a) to obtain a hysteresis of $2.5\text{-V}$ width. The op amp saturates at $\pm 5\,\text{V}$. Select $R_1 = 10\,\text{k}\Omega$ and determine $R_2$.

</PracticeCard>

<PracticeCard id="elec-ch15-problem-15-38" title="Problem 15.38｜具偏壓參考的雙穩態電路" type="homework" source="Sedra/Smith 8e p.1107 (PDF 1137), Problem 15.38" topic="非線性振盪器與函數產生器">

**中文題幹：** 考慮將 Fig. 15.21(a) 雙穩態電路的運算放大器正輸入端透過電阻 $R_3$ 接至正電壓源 $V$。 (a) 以飽和電位 $L_+, L_-$ 以及 $R_1, R_2, R_3, V$ 推導臨界電壓 $V_{TL}$ 與 $V_{TH}$ 表示式。 (b) 設 $L_+ = -L_- = 5\,\text{V}$、$V = 5\,\text{V}$、$R_1 = 10\,\text{k}\Omega$，求使 $V_{TL} = +1.9\,\text{V}$ 且 $V_{TH} = +2.1\,\text{V}$ 所需的 $R_2$ 與 $R_3$。

**Original (EN):** 15.38 Consider the bistable circuit of Fig. 15.21(a) with the op amp's positive input terminal connected to a positive-voltage source $V$ through a resistor $R_3$. (a) Derive expressions for the threshold voltages $V_{TL}$ and $V_{TH}$ in terms of the op amp's saturation levels $L_+$ and $L_-$, $R_1, R_2, R_3$, and $V$. (b) Let $L_+ = -L_- = 5\,\text{V}$, $V = 5\,\text{V}$, and $R_1 = 10\,\text{k}\Omega$. Find the values of $R_2$ and $R_3$ that result in $V_{TL} = +1.9\,\text{V}$ and $V_{TH} = +2.1\,\text{V}$.

</PracticeCard>

<PracticeCard id="elec-ch15-problem-15-39" title="Problem 15.39｜非反相雙穩態電路設計" type="homework" source="Sedra/Smith 8e p.1107 (PDF 1137), Problem 15.39" topic="非線性振盪器與函數產生器">

**中文題幹：** 對 Fig. 15.22(a) 電路，設 $L_+ = -L_- = 5\,\text{V}$ 與 $R_1 = 10\,\text{k}\Omega$。求使臨界電壓為 $+1\,\text{V}$ 與 $-1\,\text{V}$ 所需的 $R_2$。

**Original (EN):** D 15.39 For the circuit in Fig. 15.22(a), let $L_+ = -L_- = 5\,\text{V}$ and $R_1 = 10\,\text{k}\Omega$. Find $R_2$ that results in threshold voltages of $+1\,\text{V}$ and $-1\,\text{V}$.

</PracticeCard>

<PracticeCard id="elec-ch15-problem-15-40" title="Problem 15.40｜具參考電壓的非反相雙穩態電路" type="homework" source="Sedra/Smith 8e p.1107 (PDF 1137), Problem 15.40" topic="非線性振盪器與函數產生器">

**中文題幹：** 將 Fig. 15.22(a) 的運算放大器反相輸入端自地斷開，改接至參考電壓 $V_R$。 (a) 以 $L_+, L_-, R_1, R_2, V_R$ 推導 $V_{TL}$ 與 $V_{TH}$ 表示式。 (b) 設 $L_+ = -L_- = V$ 與 $R_1 = 10\,\text{k}\Omega$，求使臨界電壓為 $0$ 與 $V/10$ 的 $R_2$ 與 $V_R$。

**Original (EN):** 15.40 Consider the bistable circuit of Fig. 15.22(a) with the op amp's negative-input terminal disconnected from ground and connected to a reference voltage $V_R$. (a) Derive expressions for the threshold voltages $V_{TL}$ and $V_{TH}$ in terms of the op amp's saturation levels $L_+$ and $L_-$, $R_1, R_2$, and $V_R$. (b) Let $L_+ = -L_- = V$ and $R_1 = 10\,\text{k}\Omega$. Find $R_2$ and $V_R$ that result in threshold voltages of $0$ and $V/10$.

</PracticeCard>

<PracticeCard id="elec-ch15-problem-15-41" title="Problem 15.41｜具二極體箝位的雙穩態轉移特性" type="homework" source="Sedra/Smith 8e p.1107 (PDF 1137), Problem 15.41" topic="非線性振盪器與函數產生器">

**中文題幹：** 對 Fig. P15.41 電路繪製並標示轉移特性 $v_o\text{–}v_I$。假設二極體導通壓降恆為 $0.7\,\text{V}$，運算放大器飽和電位為 $\pm 5\,\text{V}$。求最大二極體電流。

**Original (EN):** 15.41 For the circuit in Fig. P15.41, sketch and label the transfer characteristic $v_o\text{–}v_I$. The diodes are assumed to have a constant $0.7\text{-V}$ drop when conducting, and the op amp saturates at $\pm 5\,\text{V}$. What is the maximum diode current?

![Figure P15.41 具二極體箝位雙穩態電路](../assets/images/ch15-fig-p15-41.png)

</PracticeCard>

<PracticeCard id="elec-ch15-problem-15-42" title="Problem 15.42｜簡易比較器二極體箝位特性" type="homework" source="Sedra/Smith 8e p.1107 (PDF 1137), Problem 15.42" topic="非線性振盪器與函數產生器">

**中文題幹：** 考慮將 Fig. P15.41 電路中的 $R_1$ 移除並將 $R_2$ 短路。繪製並標示轉移特性 $v_o\text{–}v_I$。假設二極體導通壓降恆為 $0.7\,\text{V}$，運算放大器飽和電位為 $\pm 5\,\text{V}$。

**Original (EN):** 15.42 Consider the circuit of Fig. P15.41 with $R_1$ eliminated and $R_2$ short-circuited. Sketch and label the transfer characteristic $v_o\text{–}v_I$. Assume that the diodes have a constant $0.7\text{-V}$ drop when conducting and that the op amp saturates at $\pm 5\,\text{V}$.

</PracticeCard>

<PracticeCard id="elec-ch15-problem-15-43" title="Problem 15.43｜非反相雙穩態電路正弦輸入響應" type="homework" source="Sedra/Smith 8e p.1107 (PDF 1137), Problem 15.43" topic="非線性振盪器與函數產生器">

**中文題幹：** 考慮具非反相轉移特性的雙穩態電路，$L_+ = -L_- = 5\,\text{V}$、$V_{TL} = -1\,\text{V}$ 與 $V_{TH} = +1\,\text{V}$。 (a) 輸入為平均值為零、振幅 $0.5\,\text{V}$ 的正弦波時，輸出為何？ (b) 描述輸入頻率為 $f$、振幅 $1.1\,\text{V}$ 正弦波時的輸出波形。輸入平均值偏移多少之前輸出仍會切換，超出後將變成常數值？

**Original (EN):** *15.43 Consider a bistable circuit having a noninverting transfer characteristic with $L_+ = -L_- = 5\,\text{V}$, $V_{TL} = -1\,\text{V}$, and $V_{TH} = +1\,\text{V}$. (a) For a $0.5\text{-V}$-amplitude sine-wave input having zero average, what is the output? (b) Describe the output if a sinusoid of frequency $f$ and amplitude of $1.1\,\text{V}$ is applied at the input. By how much can the average of this sinusoidal input shift before the output becomes a constant value?

</PracticeCard>

<PracticeCard id="elec-ch15-problem-15-44" title="Problem 15.44｜無穩態多諧振盪器頻率計算" type="homework" source="Sedra/Smith 8e p.1107 (PDF 1137), Problem 15.44" topic="非線性振盪器與函數產生器">

**中文題幹：** 求 Fig. 15.23(b) 電路在 $R_1 = 10\,\text{k}\Omega$、$R_2 = 15\,\text{k}\Omega$、$C = 1\,\text{nF}$ 與 $R = 62\,\text{k}\Omega$ 時的振盪頻率。

**Original (EN):** 15.44 Find the frequency of oscillation of the circuit in Fig. 15.23(b) for the case $R_1 = 10\,\text{k}\Omega$, $R_2 = 15\,\text{k}\Omega$, $C = 1\,\text{nF}$, and $R = 62\,\text{k}\Omega$.

</PracticeCard>

<PracticeCard id="elec-ch15-problem-15-45" title="Problem 15.45｜10-kHz 方波產生器設計" type="homework" source="Sedra/Smith 8e p.1107 (PDF 1137), Problem 15.45" topic="非線性振盪器與函數產生器">

**中文題幹：** 設計 Fig. 15.23(b) 電路以產生頻率 $10\,\text{kHz}$ 的方波。取 $C = 1\,\text{nF}$ 且 $R_1 = R_2$，求三個電阻的值。

**Original (EN):** D 15.45 Design the circuit in Fig. 15.23(b) to obtain a square waveform of $10\text{-kHz}$ frequency. Use $C = 1\,\text{nF}$ and $R_1 = R_2$. Specify the values of the three resistors.

</PracticeCard>

<PracticeCard id="elec-ch15-problem-15-46" title="Problem 15.46｜10-kHz 三角波與方波產生器設計" type="homework" source="Sedra/Smith 8e p.1107 (PDF 1137), Problem 15.46" topic="非線性振盪器與函數產生器">

**中文題幹：** 設計 Fig. 15.24(a) 電路以產生對稱的 $10\text{-kHz}$ 三角波與方波。使用 Fig. 15.22(a) 實現雙穩態電路，假設運算放大器飽和電位為 $\pm 5\,\text{V}$。三角波峰對峰值振幅要求為 $2\,\text{V}$，取 $C = 1\,\text{nF}$，列出所有電阻值。

**Original (EN):** D 15.46 Design the circuit in Fig. 15.24(a) to obtain symmetrical triangular and square waveforms of $10\text{-kHz}$ frequency. Use the circuit in Fig. 15.22(a) to implement the bistable. Assume that the op amps saturate at $\pm 5\,\text{V}$. The triangular waveform is required to have $2\text{-V}$ peak-to-peak amplitude. Use $C = 1\,\text{nF}$ and specify the values of the resistors.

</PracticeCard>
