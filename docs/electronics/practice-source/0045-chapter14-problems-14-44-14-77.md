# 第十四章 Problems 14.44–14.77

<PracticeProgress total="34" prefix="elec-ch14-problem-14-" />

> 本頁依 Sedra & Smith《Microelectronic Circuits》第 8 版第十四章（Filters）原文整理，提供繁體中文與英文雙語題幹，並內嵌教材裁切之電路圖（`Figure P14.x`）。

<PracticeCard id="elec-ch14-problem-14-44" title="Problem 14.44｜LCR 諧振器元件設計" type="exercise" source="Sedra/Smith 8e p.1062 (PDF 1092), Problem 14.44" topic="二階被動 LCR 濾波器">

**中文題幹：** 設計 Fig. 14.18(a) 的 LCR 諧振器以獲得 $\omega_0 = 2 \times 10^5\,\text{rad/s}$ 與 $Q = 4$ 的極點，使用 $R = 10\,\text{k}\Omega$。

**Original (EN):** D 14.44 Design the LCR resonator of Fig. 14.18(a) to obtain poles with $\omega_0 = 2 \times 10^5\,\text{rad/s}$ and $Q = 4$. Use $R = 10\,\text{k}\Omega$.

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-45" title="Problem 14.45｜LCR 諧振器參數靈敏度" type="exercise" source="Sedra/Smith 8e p.1062 (PDF 1092), Problem 14.45" topic="二階被動 LCR 濾波器">

**中文題幹：** 對 Fig. 14.18(a) 的 LCR 諧振器，求以下變化所造成的 $\omega_0$ 變化：(a) $C$ 增加 $1\%$；(b) $L$ 增加 $1\%$；(c) $R$ 減少 $1\%$。

**Original (EN):** 14.45 For the LCR resonator of Fig. 14.18(a), find the change in $\omega_0$ that results from (a) increasing $C$ by $1\%$, (b) increasing $L$ by $1\%$, (c) decreasing $R$ by $1\%$.

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-46" title="Problem 14.46｜被動濾波網路傳輸零點判定" type="exercise" source="Sedra/Smith 8e p.1062 (PDF 1092), Problem 14.46" topic="二階被動 LCR 濾波器">

**中文題幹：** 對 Fig. P14.46 中的每個電路，求 $\omega \to 0$ 與 $\omega \to \infty$ 時的傳輸值，並據此判定傳輸零點。

**Original (EN):** 14.46 For each of the circuits in Fig. P14.46, find the transmission as $\omega$ approaches zero and as $\omega$ approaches $\infty$, and hence find the transmission zeros.

![Figure P14.46 被動電容與電感濾波網路](../assets/images/ch14-fig-p14-46.png)

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-47" title="Problem 14.47｜LCR 高通濾波器推導與設計" type="exercise" source="Sedra/Smith 8e p.1062 (PDF 1092), Problem 14.47" topic="二階被動 LCR 濾波器">

**中文題幹：** 將 Fig. 14.18(a) 諧振器的節點 $y$ 離地，接上輸入訊號源 $V_i$ 並跨諧振器量測輸出 $V_o$。推導轉移函數 $V_o/V_i$，證明其為 $\omega_0$ 與 $Q$ 由 Eqs. (14.39) 與 (14.40) 給定的高通濾波器。使用 $R = 1\,\text{k}\Omega$ 設計 $\omega_0 = 10^5\,\text{rad/s}$、$Q = 1$ 的高通電路。

**Original (EN):** 14.47 For the resonator in Fig. 14.18(a), let node $y$ be lifted from ground. If a signal source $V_i$ is connected to node $y$ and the output $V_o$ is taken across the resonator, derive an expression for the transfer function $V_o/V_i$ and show that it is a high pass with $\omega_0$ and $Q$ given by Eqs. (14.39) and (14.40), respectively. Design the high-pass circuit to obtain $\omega_0 = 10^5\,\text{rad/s}$ and $Q = 1$. Use $R = 1\,\text{k}\Omega$.

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-48" title="Problem 14.48｜LCR 低通陷波濾波器設計" type="exercise" source="Sedra/Smith 8e p.1062 (PDF 1092), Problem 14.48" topic="二階被動 LCR 濾波器">

**中文題幹：** 證明令 $C_2 = \infty$ 可使 Fig. 14.19(e) 通用陷波電路實現低通陷波（LPN，其中 $\omega_n > \omega_0$）濾波器。使用 $R = 1\,\text{k}\Omega$ 設計 $\omega_0 = 10^5\,\text{rad/s}$、$\omega_n = \sqrt{2} \times 10^5\,\text{rad/s}$、$Q = 2$ 的電路，求所有元件值、直流增益與高頻增益。

**Original (EN):** D *14.48 Show that the general notch circuit in Fig. 14.19(e) can be used to realize a low-pass notch (LPN) filter by making $C_2 = \infty$. (Recall that for the LPN case, $\omega_n > \omega_0$.) Design the circuit to obtain $\omega_0 = 10^5\,\text{rad/s}$, $\omega_n = \sqrt{2} \times 10^5\,\text{rad/s}$, and $Q = 2$. Use $R = 1\,\text{k}\Omega$. Find all the component values, the dc gain, and the high-frequency gain.

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-49" title="Problem 14.49｜LCR 高通陷波濾波器設計" type="exercise" source="Sedra/Smith 8e p.1062 (PDF 1092), Problem 14.49" topic="二階被動 LCR 濾波器">

**中文題幹：** 證明令 $C_2 = 0$ 可使 Fig. 14.19(e) 通用陷波電路實現高通陷波（HPN，其中 $\omega_n < \omega_0$）濾波器。使用 $R = 1\,\text{k}\Omega$ 設計 $\omega_0 = 10^5\,\text{rad/s}$、$\omega_n = 10^5/\sqrt{2}\,\text{rad/s}$、$Q = 2$ 的電路，求所有元件值、直流增益與高頻增益。

**Original (EN):** D 14.49 Show that the general notch circuit in Fig. 14.19(e) can be used to realize a high-pass notch (HPN) filter by making $C_2 = 0$. (Recall that for the HPN case, $\omega_n < \omega_0$.) Design the circuit for the case $\omega_0 = 10^5\,\text{rad/s}$, $\omega_n = 10^5/\sqrt{2}\,\text{rad/s}$, and $Q = 2$. Use $R = 1\,\text{k}\Omega$. Find all the component values, the dc gain, and the high-frequency gain.

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-50" title="Problem 14.50｜帶通濾波器中心增益調整" type="exercise" source="Sedra/Smith 8e p.1062 (PDF 1092), Problem 14.50" topic="二階被動 LCR 濾波器">

**中文題幹：** 修改 Fig. 14.19(c) 的帶通電路，在不改變 $\omega_0$ 與 $Q$ 的前提下，將其中心頻率增益從 $1$ 改為 $0.5$。

**Original (EN):** D 14.50 Modify the bandpass circuit of Fig. 14.19(c) to change its center-frequency gain from $1$ to $0.5$ without changing $\omega_0$ or $Q$.

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-51" title="Problem 14.51｜三輸入 LCR 諧振器重疊分析" type="exercise" source="Sedra/Smith 8e p.1062 (PDF 1092), Problem 14.51" topic="二階被動 LCR 濾波器">

**中文題幹：** 將 Fig. 14.18(a) LCR 諧振器的節點 $x, y, z$ 皆自地斷開，分別接上輸入訊號源 $V_x, V_y, V_z$。使用重疊定理求跨諧振器的輸出電壓 $V_o$（以 $V_x, V_y, V_z$ 表示）。

**Original (EN):** 14.51 Consider the LCR resonator of Fig. 14.18(a) with node $x$ disconnected from ground and connected to an input signal source $V_x$, node $y$ disconnected from ground and connected to another input signal source $V_y$, and node $z$ disconnected from ground and connected to a third input signal source $V_z$. Use superposition to find the voltage that develops across the resonator, $V_o$, in terms of $V_x, V_y$, and $V_z$.

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-52" title="Problem 14.52｜Antoniou 電感模擬電路設計" type="exercise" source="Sedra/Smith 8e p.1062 (PDF 1092), Problem 14.52" topic="電感模擬主動濾波器">

**中文題幹：** 選用合適元件值設計 Fig. 14.20(a) 電路以實現以下模擬電感值：(a) $10\,\text{H}$；(b) $1.0\,\text{H}$；(c) $0.1\,\text{H}$。

**Original (EN):** D 14.52 Design the circuit of Fig. 14.20(a) (utilizing suitable component values) to realize an inductance of (a) $10\,\text{H}$, (b) $1.0\,\text{H}$, and (c) $0.1\,\text{H}$.

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-53" title="Problem 14.53｜廣義阻抗轉換器（GIC）分析" type="exercise" source="Sedra/Smith 8e p.1062–1063 (PDF 1092–1093), Problem 14.53" topic="電感模擬主動濾波器">

**中文題幹：** Fig. P14.53 顯示 Fig. 14.20(a) Antoniou 電路的廣義形式，其中移除 $R_5$，其餘四元件換為一般阻抗 $Z_1, Z_2, Z_3, Z_4$。 (a) 當節點 2 與地間接有阻抗 $Z_5$ 時，證明從埠 1 看入的輸入阻抗為 $Z_{i1} = \left(\dfrac{Z_1 Z_3}{Z_2 Z_4}\right)Z_5$。 (b) 由電路對稱性證明若端點 1 與地間接有阻抗 $Z_6$，從埠 2 看入的輸入阻抗為 $Z_{i2} = \left(\dfrac{Z_2 Z_4}{Z_1 Z_3}\right)Z_6$。 (c) 說明此二埠網路為何稱為廣義阻抗轉換器（GIC）。

**Original (EN):** 14.53 Figure P14.53 shows a generalized form of the Antoniou circuit of Fig. 14.20(a). Here, $R_5$ is eliminated and the other four components are replaced by general impedances $Z_1, Z_2, Z_3$, and $Z_4$. (a) With an impedance $Z_5$ connected between node 2 and ground, show that the input impedance looking into port 1 (i.e., between node 1 and ground) is $Z_{i1} = \left(\dfrac{Z_1 Z_3}{Z_2 Z_4}\right)Z_5$. (b) From the symmetry of the circuit, show that if an impedance $Z_6$ is connected between terminal 1 and ground, the input impedance looking into port 2, which is between terminal 2 and ground, is given by $Z_{i2} = \left(\dfrac{Z_2 Z_4}{Z_1 Z_3}\right)Z_6$. (c) From the expressions above, observe that the two-port network in Fig. P14.53 acts as an "impedance transformer." Since by the appropriate choice of $Z_1, Z_2, Z_3$, and $Z_4$, the transformation ratio can be a general function of the complex frequency variable $s$, the circuit is known as a generalized impedance converter, or GIC.

![Figure P14.53 廣義阻抗轉換器 GIC](../assets/images/ch14-fig-p14-53.png)

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-54" title="Problem 14.54｜頻率相關負電阻（FDNR）推導" type="exercise" source="Sedra/Smith 8e p.1063 (PDF 1093), Problem 14.54" topic="電感模擬主動濾波器">

**中文題幹：** 將 Fig. 14.20(a) Antoniou 電路中的 $R_5$ 移除，在節點 1 與地間接電容 $C_6$，並在節點 2 接電壓源 $V_2$。證明 $V_2$ 所見的輸入阻抗為 $R_2 / s^2 C_4 C_6 R_1 R_3$。此阻抗在實際頻率 $s = j\omega$ 下如何表現？（此元件稱為頻率相關負電阻，FDNR。）

**Original (EN):** *14.54 Consider the Antoniou circuit of Fig. 14.20(a) with $R_5$ eliminated, a capacitor $C_6$ connected between node 1 and ground, and a voltage source $V_2$ connected to node 2. Show that the input impedance seen by $V_2$ is $R_2/s^2 C_4 C_6 R_1 R_3$. How does this impedance behave for physical frequencies ($s = j\omega$)? (This impedance is known as a frequency-dependent negative resistance, or FDNR.)

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-55" title="Problem 14.55｜主動低通濾波器轉移函數推導" type="exercise" source="Sedra/Smith 8e p.1063 (PDF 1093), Problem 14.55" topic="電感模擬主動濾波器">

**中文題幹：** 假設運算放大器為理想元件，由基本原理推導 Fig. 14.22(a) 電路的轉移函數。

**Original (EN):** *14.55 Starting from first principles and assuming ideal op amps, derive the transfer function of the circuit in Fig. 14.22(a).

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-56" title="Problem 14.56｜五階巴特沃斯主動低通濾波器設計" type="exercise" source="Sedra/Smith 8e p.1063 (PDF 1093), Problem 14.56" topic="電感模擬主動濾波器">

**中文題幹：** 設計 3-dB 頻寬 $10^4\,\text{rad/s}$、直流增益 $10\,\text{V/V}$ 的五階巴特沃斯濾波器，使用兩級 Fig. 14.22(a) 電路與一級一階 op amp-RC 電路串接，選擇適當元件值。

**Original (EN):** D *14.56 Design a fifth-order Butterworth filter having a 3-dB bandwidth of $10^4\,\text{rad/s}$ and a dc gain of $10\,\text{V/V}$. Use a cascade of two circuits of the type shown in Fig. 14.22(a) and a first-order op amp-RC circuit. Select appropriate component values.

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-57" title="Problem 14.57｜Op Amp-RC 諧振器高通濾波器設計" type="exercise" source="Sedra/Smith 8e p.1063 (PDF 1093), Problem 14.57" topic="電感模擬主動濾波器">

**中文題幹：** 繪出基於 Fig. 14.21(b) 諧振器的高通濾波器電路，並設計使其達到 $\omega_0 = 10^3\,\text{rad/s}$、$Q = 5$、高頻增益為 1。

**Original (EN):** D 14.57 Give the circuit for a high-pass filter based on the resonator of Fig. 14.21(b). Design the circuit to obtain $\omega_0 = 10^3\,\text{rad/s}$, $Q = 5$, and a high-frequency gain of unity.

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-58" title="Problem 14.58｜主動高通陷波濾波器設計" type="exercise" source="Sedra/Smith 8e p.1063 (PDF 1093), Problem 14.58" topic="電感模擬主動濾波器">

**中文題幹：** 證明選取 $C_{62} = 0$ 可使 Fig. 14.22(c) 電路實現高通陷波濾波器（$\omega_n < \omega_0$）。設計 $\omega_0 = 10^3\,\text{rad/s}$、$\omega_n = 0.8 \times 10^3\,\text{rad/s}$、$Q = 5$、高頻增益 $5$ 的電路。

**Original (EN):** D 14.58 Show that the circuit in Fig. 14.22(c) can be used to realize a high-pass notch filter ($\omega_n < \omega_0$) by selecting $C_{62} = 0$. Design the circuit to obtain $\omega_0 = 10^3\,\text{rad/s}$, $\omega_n = 0.8 \times 10^3\,\text{rad/s}$, $Q = 5$, and a high-frequency gain of $5$.

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-59" title="Problem 14.59｜主動帶通濾波器設計" type="exercise" source="Sedra/Smith 8e p.1063 (PDF 1093), Problem 14.59" topic="電感模擬主動濾波器">

**中文題幹：** 使用 Fig. 14.22(b) 電路設計中心頻率 $f_0 = 100\,\text{kHz}$、3-dB 頻寬 $1\,\text{kHz}$、$f_0$ 處增益為 $10\,\text{V/V}$ 的帶通濾波器。

**Original (EN):** D 14.59 Use the circuit in Fig. 14.22(b) to design a bandpass filter with $f_0 = 100\,\text{kHz}$ and a 3-dB bandwidth of $1\,\text{kHz}$. The gain at $f_0$ is required be $10\,\text{V/V}$.

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-60" title="Problem 14.60｜三階橢圓低通濾波器設計" type="exercise" source="Sedra/Smith 8e p.1063 (PDF 1093), Problem 14.60" topic="電感模擬主動濾波器">

**中文題幹：** 設計通帶與阻帶均呈等波紋的三階橢圓低通濾波器，正規化轉移函數為 $T(s) = \dfrac{0.4508(s^2 + 1.6996)}{(s + 0.7294)(s^2 + 0.2786s + 1.0504)}$，實際通帶邊緣要求 $\omega_p = 10^3\,\text{rad/s}$。 (a) 將 $s$ 代換為 $s/10^3$ 求實際轉移函數。 (b) 以 Fig. 14.8 一階 LP 與 Fig. 14.22(c)（令 $R_{52} = \infty$）二階 LPN 串接實現此濾波器（每級直流增益為 1），選擇適當元件值。

**Original (EN):** D **14.60 Design a third-order low-pass filter whose $|T|$ is equiripple in both the passband and the stopband (in the manner shown in Fig. 14.3, except that the response shown is for $N = 5$). The filter passband extends from $\omega = 0$ to $\omega = 1\,\text{rad/s}$, and the passband transmission varies between $1$ and $0.9$. The stopband edge is at $\omega = 1.2\,\text{rad/s}$. The following transfer function was obtained using filter-design tables: $T(s) = \dfrac{0.4508(s^2 + 1.6996)}{(s + 0.7294)(s^2 + 0.2786s + 1.0504)}$. The actual filter realized is to have $\omega_p = 10^3\,\text{rad/s}$. (a) Obtain the transfer function of the actual filter by replacing $s$ by $s/10^3$. (b) Realize this filter as the cascade connection of a first-order LP op amp-RC circuit of the type shown in Fig. 14.8 and a second-order LPN circuit of the type shown in Fig. 14.22(c) with $R_{52} = \infty$. Each section is to have a dc gain of unity. Select appropriate component values. (Note: A filter with an equiripple response in both the passband and the stopband is known as an elliptic filter.)

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-61" title="Problem 14.61｜KHN 雙二階帶通濾波器設計" type="exercise" source="Sedra/Smith 8e p.1063 (PDF 1093), Problem 14.61" topic="雙積分器迴路主動濾波器">

**中文題幹：** 設計 Fig. 14.24(a) 的 KHN 電路以實現中心頻率 $3\,\text{kHz}$、3-dB 頻寬 $50\,\text{Hz}$ 的帶通濾波器。使用 $10\text{-nF}$ 電容，繪出完整電路並列出所有元件值，以及所得中心頻率增益。

**Original (EN):** D 14.61 Design the KHN circuit of Fig. 14.24(a) to realize a bandpass filter with a center frequency of $3\,\text{kHz}$ and a 3-dB bandwidth of $50\,\text{Hz}$. Use $10\text{-nF}$ capacitors. Give the complete circuit and specify all component values. What value of center-frequency gain is obtained?

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-62" title="Problem 14.62｜KHN 雙二階加總輸出陷波濾波器" type="exercise" source="Sedra/Smith 8e p.1063–1064 (PDF 1093–1094), Problem 14.62" topic="雙積分器迴路主動濾波器">

**中文題幹：** (a) 考慮 Fig. 14.24(a) KHN 雙二階濾波器搭配 Fig. 14.24(b) 加法器加總 $V_{BP}, V_{HP}, V_{LP}$，利用 Eqs. (14.59)、(14.62) 與 (14.63) 證明輸出 $V_o$ 的轉移函數為 $\dfrac{V_o}{V_i} = -K\dfrac{(R_F/R_H)s^2 - (R_F/R_B)\omega_0 s + (R_F/R_L)\omega_0^2}{s^2 + s(\omega_0/Q) + \omega_0^2}$。 (b) 若需陷波頻率為 $\omega_n$、直流增益為 $G$ 的陷波濾波器，求所需的 $R_H, R_B, R_L, R_F$。

**Original (EN):** 14.62 (a) Consider the KHN biquad in Fig. 14.24(a), with the three outputs $V_{BP}$, $V_{HP}$, and $V_{LP}$ summed by the summer in Fig. 14.24(b). Using the transfer functions in Eqs. (14.59), (14.62), and (14.63), show that the transfer function realized at the output $V_o$ is $\dfrac{V_o}{V_i} = -K\dfrac{(R_F/R_H)s^2 - (R_F/R_B)\omega_0 s + (R_F/R_L)\omega_0^2}{s^2 + s(\omega_0/Q) + \omega_0^2}$. (b) If a notch filter with a notch frequency $\omega_n$ and a dc gain $G$ is required, find the required values of $R_H, R_B, R_L$, and $R_F$.

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-63" title="Problem 14.63｜Tow-Thomas 低通濾波器設計" type="exercise" source="Sedra/Smith 8e p.1064 (PDF 1094), Problem 14.63" topic="雙積分器迴路主動濾波器">

**中文題幹：** 使用 Fig. 14.25(b) 的 Tow-Thomas 電路設計 $f_0 = 10\,\text{kHz}$、$Q = 20$、直流增益 $10\,\text{V/V}$、輸入電阻 $1\,\text{k}\Omega$ 的低通濾波器，列出所有元件值。

**Original (EN):** 14.63 Use the Tow-Thomas circuit in Fig. 14.25(b) to design a low-pass filter with $f_0 = 10\,\text{kHz}$, $Q = 20$, and dc gain $= 10\,\text{V/V}$, and input resistance $= 1\,\text{k}\Omega$. Specify all component values.

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-64" title="Problem 14.64｜Tow-Thomas 高通陷波濾波器公式" type="exercise" source="Sedra/Smith 8e p.1064 (PDF 1094), Problem 14.64" topic="雙積分器迴路主動濾波器">

**中文題幹：** 使用 Fig. 14.26 的 Tow-Thomas 雙二階電路實現陷波頻率 $\omega_n$、高頻增益 $G$ 的高通陷波濾波器。選定方便的 $C$ 值後，以 $\omega_0, \omega_n, C, G$ 表示所需的 $R, R_1, C_1, R_2, R_3$。

**Original (EN):** D 14.64 Use the Tow-Thomas biquad of Fig. 14.26 to realize a high-pass notch filter with a notch frequency $\omega_n$ and high-frequency gain of $G$. If a convenient value is selected for $C$, give expressions for the required values of $R, R_1, C_1, R_2$, and $R_3$ in terms of $\omega_0, \omega_n, C$, and $G$.

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-65" title="Problem 14.65｜Tow-Thomas 雙二階轉移函數推導" type="exercise" source="Sedra/Smith 8e p.1064 (PDF 1094), Problem 14.65" topic="雙積分器迴路主動濾波器">

**中文題幹：** 從基本原理推導 Fig. 14.26 電路的轉移函數 $V_o/V_i$，並驗證其符合 Eq. (14.70)。

**Original (EN):** 14.65 Starting from first principles, derive the transfer function $V_o/V_i$ of the circuit in Fig. 14.26 and verify that it is the expression given by Eq. (14.70).

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-66" title="Problem 14.66｜Tow-Thomas 低通陷波濾波器設計" type="exercise" source="Sedra/Smith 8e p.1064 (PDF 1094), Problem 14.66" topic="雙積分器迴路主動濾波器">

**中文題幹：** 設計 Fig. 14.26 電路以實現 $\omega_0 = 10^5\,\text{rad/s}$、$Q = 10$、直流增益 $1$、$\omega_n = 1.3 \times 10^5\,\text{rad/s}$ 的低通陷波濾波器。取 $C = 10\,\text{nF}$ 與 $r = 20\,\text{k}\Omega$。

**Original (EN):** D 14.66 Design the circuit of Fig. 14.26 to realize a low-pass notch filter with $\omega_0 = 10^5\,\text{rad/s}$, $Q = 10$, dc gain $= 1$, and $\omega_n = 1.3 \times 10^5\,\text{rad/s}$. Use $C = 10\,\text{nF}$ and $r = 20\,\text{k}\Omega$.

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-67" title="Problem 14.67｜Tow-Thomas 實現三階橢圓濾波器" type="exercise" source="Sedra/Smith 8e p.1064 (PDF 1094), Problem 14.67" topic="雙積分器迴路主動濾波器">

**中文題幹：** 使用 Fig. 14.26 的 Tow-Thomas 雙二階電路實現二階級，重做 Problem 14.60。

**Original (EN):** D **14.67 Repeat Problem 14.60 using the Tow-Thomas biquad of Fig. 14.26 to realize the second-order section in the cascade.

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-68" title="Problem 14.68｜單運算放大器帶通濾波器設計" type="exercise" source="Sedra/Smith 8e p.1064 (PDF 1094), Problem 14.68" topic="單運算放大器二階濾波器">

**中文題幹：** 使用 Fig. 14.27(a) 電路實現中心頻率 $10\,\text{kHz}$、3-dB 頻寬 $2.5\,\text{kHz}$ 的帶通濾波器，列出所有元件值及中心頻率增益。

**Original (EN):** D 14.68 Use the circuit in Fig. 14.27(a) to realize a bandpass filter with a center frequency of $10\,\text{kHz}$ and a 3-dB bandwidth of $2.5\,\text{kHz}$. Give the values of all components and specify the center-frequency gain obtained.

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-69" title="Problem 14.69｜單運算放大器改裝陷波濾波器" type="exercise" source="Sedra/Smith 8e p.1064 (PDF 1094), Problem 14.69" topic="單運算放大器二階濾波器">

**中文題幹：** 對 Fig. 14.27(a) 帶通電路，設 $C_1 = C_2 = C$、$R_3 = R$、$R_4 = R/4Q^2$ 與 $CR = 2Q/\omega_0$。將運算放大器正輸入端自地斷開，並將 $V_i$ 經由分壓器 $R_1, R_2$ 加至正輸入端（同時仍經 $R_4$ 輸入）。分析轉移函數 $V_o/V_i$，求使其成為陷波濾波器的 $R_2/R_1$ 比值。

**Original (EN):** D *14.69 Consider the bandpass circuit shown in Fig. 14.27(a). Let $C_1 = C_2 = C$, $R_3 = R$, $R_4 = R/4Q^2$, and $CR = 2Q/\omega_0$. Disconnect the positive input terminal of the op amp from ground and apply $V_i$ through a voltage divider $R_1, R_2$ to the positive input terminal as well as through $R_4$ as before. Analyze the circuit to find its transfer function $V_o/V_i$. Find the ratio $R_2/R_1$ so that the circuit realizes a notch function.

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-70" title="Problem 14.70｜多重回授帶通濾波器分析" type="exercise" source="Sedra/Smith 8e p.1064 (PDF 1094), Problem 14.70" topic="單運算放大器二階濾波器">

**中文題幹：** 分析 Fig. P14.70 電路的轉移函數 $T(s) = V_o/V_i$，證明其為二階帶通濾波器並求 $\omega_0$ 與 $Q$。若 $R_1 = R_2 = R$、$C_4 = C$、$C_3 = C/m$，以 $\omega_0$ 與 $Q$ 表示 $CR$ 與 $m$，並求中心頻率增益。

**Original (EN):** 14.70 Analyze the circuit in Fig. P14.70 to determine its transfer function $T(s) = V_o/V_i$. Show that $T(s)$ is that of a second-order bandpass filter and find $\omega_0$ and $Q$. For $R_1 = R_2 = R$, $C_4 = C$, and $C_3 = C/m$, find $CR$ and $m$ in terms of $\omega_0$ and $Q$. What center-frequency gain is obtained?

![Figure P14.70 單運算放大器帶通濾波器](../assets/images/ch14-fig-p14-70.png)

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-71" title="Problem 14.71｜單運放串接寬頻帶通濾波器" type="exercise" source="Sedra/Smith 8e p.1064 (PDF 1094), Problem 14.71" topic="單運算放大器二階濾波器">

**中文題幹：** 將 Fig. 14.29 低通電路與 Fig. 14.28(a) 高通電路串接，實現 3-dB 頻率為 $1\,\text{kHz}$ 與 $100\,\text{kHz}$ 的寬頻帶通濾波器。兩級皆須為最大平坦響應（$Q = 0.707$），電容選用奈法拉（nF）級，並繪製標示增益大小的波德圖。

**Original (EN):** 14.71 Use a cascade of the low-pass circuit in Fig. 14.29 and the high-pass circuit in Fig. 14.28(a) to realize a wide-band bandpass filter with 3-dB frequencies of $1\,\text{kHz}$ and $100\,\text{kHz}$. The response of both circuits should be maximally flat; that is, each should have a $Q$ of $0.707$. Use capacitances in the nanofarad range. Sketch and label a Bode plot for the gain magnitude.

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-72" title="Problem 14.72｜單運放五階巴特沃斯低通設計" type="exercise" source="Sedra/Smith 8e p.1064 (PDF 1094), Problem 14.72" topic="單運算放大器二階濾波器">

**中文題幹：** 設計 3-dB 頻寬 $10\,\text{kHz}$、直流增益為 1 的五階巴特沃斯低通濾波器，使用兩級 Fig. 14.29 電路與一級一階低通電路（Fig. 14.8）串接，所有電阻皆選用 $10\,\text{k}\Omega$。

**Original (EN):** D *14.72 Design a fifth-order Butterworth low-pass filter that has a 3-dB bandwidth of $10\,\text{kHz}$ and a dc gain of unity. Use the cascade connection of two circuits of the type shown in Fig. 14.29 and a first-order low-pass circuit (Fig. 14.8). Use a $10\text{-k}\Omega$ value for all resistors.

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-73" title="Problem 14.73｜交換電容等效輸入電阻表" type="exercise" source="Sedra/Smith 8e p.1064 (PDF 1094), Problem 14.73" topic="交換電容濾波器">

**中文題幹：** 對時脈頻率 $100\,\text{kHz}$ 的 Fig. 14.30(b) 交換電容輸入電路，當電容 $C_1$ 分別為 $0.1\,\text{pF}, 0.5\,\text{pF}, 1\,\text{pF}, 5\,\text{pF}, 10\,\text{pF}$ 時，等效輸入電阻各為何？

**Original (EN):** 14.73 For the switched-capacitor input circuit of Fig. 14.30(b), in which a clock frequency of $100\,\text{kHz}$ is used, what input resistances correspond to capacitance $C_1$ values of $0.1\,\text{pF}$, $0.5\,\text{pF}$, $1\,\text{pF}$, $5\,\text{pF}$, and $10\,\text{pF}$?

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-74" title="Problem 14.74｜交換電容積分器電荷與階梯輸出" type="exercise" source="Sedra/Smith 8e p.1065 (PDF 1095), Problem 14.74" topic="交換電容濾波器">

**中文題幹：** 將 $1\,\text{V}$ 直流電壓輸入 Fig. 14.30(b) 電路（$C_1 = 1\,\text{pF}$），兩相時脈每個週期轉移多少電荷？在 $200\text{-kHz}$ 時脈下從輸入源抽出的平均電流為何？若回授電容為 $10\,\text{pF}$，每個時脈週期輸出變化多少？若放大器飽和電位為 $\pm 1\,\text{V}$ 且初始電容未充電，需多少個時脈週期使放大器飽和？階梯輸出電壓的平均斜率為何？

**Original (EN):** 14.74 For a dc voltage of $1\,\text{V}$ applied to the input of the circuit of Fig. 14.30(b), in which $C_1$ is $1\,\text{pF}$, what charge is transferred for each cycle of the two-phase clock? For a $200\text{-kHz}$ clock, what is the average current drawn from the input source? For a feedback capacitance of $10\,\text{pF}$, what change would you expect in the output for each cycle of the clock? For an amplifier that saturates at $\pm 1\,\text{V}$ and the feedback capacitor initially discharged, how many clock cycles would it take to saturate the amplifier? What is the average slope of the staircase output voltage produced?

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-75" title="Problem 14.75｜500-kHz 交換電容濾波器" type="exercise" source="Sedra/Smith 8e p.1065 (PDF 1095), Problem 14.75" topic="交換電容濾波器">

**中文題幹：** 將時脈頻率改為 $500\,\text{kHz}$，重做 Exercise 14.24。

**Original (EN):** D 14.75 Repeat Exercise 14.24 for a clock frequency of $500\,\text{kHz}$.

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-76" title="Problem 14.76｜Q = 40 交換電容濾波器" type="exercise" source="Sedra/Smith 8e p.1065 (PDF 1095), Problem 14.76" topic="交換電容濾波器">

**中文題幹：** 將 $Q$ 改為 $40$，重做 Exercise 14.24。

**Original (EN):** D 14.76 Repeat Exercise 14.24 for $Q = 40$.

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-77" title="Problem 14.77｜交換電容雙二階低通濾波器設計" type="exercise" source="Sedra/Smith 8e p.1065 (PDF 1095), Problem 14.77" topic="交換電容濾波器">

**中文題幹：** 設計 Fig. 14.32(b) 電路，使其在第二個（非反相）積分器輸出實現 $\omega_{3\text{dB}} = 10^4\,\text{rad/s}$、單位直流增益的最大平坦低通函數。使用時脈頻率 $f_c = 200\,\text{kHz}$ 並選取 $C_1 = C_2 = 2\,\text{pF}$，求 $C_3, C_4, C_5, C_6$。（提示：最大平坦響應滿足 $Q = 1/\sqrt{2}$ 且 $\omega_{3\text{dB}} = \omega_0$。）

**Original (EN):** D 14.77 Design the circuit of Fig. 14.32(b) to realize, at the output of the second (noninverting) integrator, a maximally flat low-pass function with $\omega_{3\text{dB}} = 10^4\,\text{rad/s}$ and unity dc gain. Use a clock frequency $f_c = 200\,\text{kHz}$ and select $C_1 = C_2 = 2\,\text{pF}$. Give the values of $C_3, C_4, C_5$, and $C_6$. (Hint: For a maximally flat response, $Q = 1/\sqrt{2}$ and $\omega_{3\text{dB}} = \omega_0$.)

</PracticeCard>
