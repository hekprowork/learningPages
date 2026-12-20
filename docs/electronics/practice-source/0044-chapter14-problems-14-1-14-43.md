# 第十四章 Problems 14.1–14.43

<PracticeProgress total="43" prefix="elec-ch14-problem-14-" />

> 本頁依 Sedra & Smith《Microelectronic Circuits》第 8 版第十四章（Filters）原文整理，提供繁體中文與英文雙語題幹，並內嵌教材裁切之電路圖（`Figure P14.x`）。

<PracticeCard id="elec-ch14-problem-14-1" title="Problem 14.1｜一階低通濾波器頻率響應表" type="exercise" source="Sedra/Smith 8e p.1058 (PDF 1088), Problem 14.1" topic="基本概念">

**中文題幹：** 一階低通濾波器的轉移函數可表示為 $T(s) = \omega_0/(s + \omega_0)$，其中 $\omega_0$ 為 3-dB 頻率。以表格形式列出在 $\omega = 0, 0.5\omega_0, \omega_0, 2\omega_0, 5\omega_0, 10\omega_0, 100\omega_0$ 時的 $|T|, \phi, G, A$ 值。

**Original (EN):** 14.1 The transfer function of a first-order low-pass filter (such as that realized by an RC circuit) can be expressed as $T(s) = \omega_0/(s + \omega_0)$, where $\omega_0$ is the 3-dB frequency of the filter. Give in table form the values of $|T|$, $\phi$, $G$, and $A$ at $\omega = 0$, $0.5\omega_0$, $\omega_0$, $2\omega_0$, $5\omega_0$, $10\omega_0$, and $100\omega_0$.

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-2" title="Problem 14.2｜一階低通濾波器正弦穩態響應" type="exercise" source="Sedra/Smith 8e p.1058–1059 (PDF 1088–1089), Problem 14.2" topic="基本概念">

**中文題幹：** 將峰值振幅 $1\,\text{V}$ 的正弦波輸入轉移函數為 $T(s) = \dfrac{2\pi \times 10^4}{s + 2\pi \times 10^4}$ 的濾波器。求輸入頻率為 (a) $1\,\text{kHz}$、(b) $10\,\text{kHz}$、(c) $100\,\text{kHz}$ 與 (d) $1\,\text{MHz}$ 時，輸出正弦波的峰值振幅與相對相位。

**Original (EN):** 14.2 A sinusoid with $1\text{-V}$ peak amplitude is applied at the input of a filter having the transfer function $T(s) = \dfrac{2\pi \times 10^4}{s + 2\pi \times 10^4}$. Find the peak amplitude and the phase (relative to that of the input sinusoid) of the output sinusoid if the frequency of the input sinusoid is (a) $1\,\text{kHz}$, (b) $10\,\text{kHz}$, (c) $100\,\text{kHz}$, and (d) $1\,\text{MHz}$.

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-3" title="Problem 14.3｜二階濾波器振幅與相位推導" type="exercise" source="Sedra/Smith 8e p.1059 (PDF 1089), Problem 14.3" topic="基本概念">

**中文題幹：** 某濾波器的轉移函數為 $T(s) = 1/[(s+1)(s^2+s+1)]$。證明 $|T| = 1/\sqrt{1+\omega^6}$ 並求其相位響應 $\phi(\omega)$ 表示式。計算 $\omega = 0.1, 0.2, 0.5, 1, 2, 5, 10\,\text{rad/s}$ 時的 $|T|$。

**Original (EN):** *14.3 A filter has the transfer function $T(s) = 1/[(s+1)(s^2+s+1)]$. Show that $|T| = 1/\sqrt{1+\omega^6}$ and find an expression for its phase response $\phi(\omega)$. Calculate the values of $|T|$ for $\omega = 0.1, 0.2, 0.5, 1, 2, 5$, and $10\,\text{rad/s}$.

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-4" title="Problem 14.4｜低通濾波器規格轉換" type="exercise" source="Sedra/Smith 8e p.1059 (PDF 1089), Problem 14.4" topic="基本概念">

**中文題幹：** 對 Fig. 14.3 中藍色曲線所示振幅響應的濾波器，設 $A_{\max} = 0.5\,\text{dB}$、$A_{\min} = 80\,\text{dB}$，求 $\omega = 0, \omega_p, \omega_s$ 時的 $|T|$。

**Original (EN):** 14.4 For the filter whose magnitude response is sketched (as the blue curve) in Fig. 14.3, find $|T|$ at $\omega = 0$, $\omega = \omega_p$, and $\omega = \omega_s$. $A_{\max} = 0.5\,\text{dB}$, and $A_{\min} = 80\,\text{dB}$.

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-5" title="Problem 14.5｜低通濾波器 dB 規格與選擇性因數" type="exercise" source="Sedra/Smith 8e p.1059 (PDF 1089), Problem 14.5" topic="基本概念">

**中文題幹：** 某低通濾波器通帶為 $0$ 至 $5\,\text{kHz}$，要求通帶內最大與最小傳輸比不超過 $1.07$（變異至多 $7\%$）；阻帶為 $6\,\text{kHz}$ 至 $\infty$，要求傳輸不超過通帶最大值的 $0.1\%$。求 $A_{\max}$、$A_{\min}$ 與選擇性因數。

**Original (EN):** D 14.5 A low-pass filter is required to pass all signals within its passband, extending from $0$ to $5\,\text{kHz}$, with a transmission variation of at most $7\%$ (i.e., the ratio of the maximum to minimum transmission in the passband should not exceed $1.07$). The transmission in the stopband, which extends from $6\,\text{kHz}$ to $\infty$, should not exceed $0.1\%$ of the maximum passband transmission. What are the values of $A_{\max}$, $A_{\min}$, and the selectivity factor for this filter?

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-6" title="Problem 14.6｜一階低通滿足規格計算" type="exercise" source="Sedra/Smith 8e p.1059 (PDF 1089), Problem 14.6" topic="基本概念">

**中文題幹：** 某低通濾波器規格為 $f_p = 4\,\text{kHz}$ 與選擇性因數 $10$，恰好由一階轉移函數 $T(s) = \dfrac{2\pi \times 10^4}{s + 2\pi \times 10^4}$ 滿足。求 $A_{\max}$ 與 $A_{\min}$。

**Original (EN):** 14.6 A low-pass filter is specified to have $f_p = 4\,\text{kHz}$ and a selectivity factor of $10$. The specifications are just met by a first-order transfer function $T(s) = \dfrac{2\pi \times 10^4}{s + 2\pi \times 10^4}$. What must $A_{\max}$ and $A_{\min}$ be?

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-7" title="Problem 14.7｜單時間常數 RC 濾波器規格" type="exercise" source="Sedra/Smith 8e p.1059 (PDF 1089), Problem 14.7" topic="基本概念">

**中文題幹：** 某低通濾波器規格為 $A_{\max} = 1\,\text{dB}$ 與 $A_{\min} = 10\,\text{dB}$，恰好由時間常數 $1\,\text{s}$、直流傳輸為 1 的單時間常數 RC 電路滿足。求 $\omega_p, \omega_s$ 與選擇性因數。

**Original (EN):** 14.7 A low-pass filter is specified to have $A_{\max} = 1\,\text{dB}$ and $A_{\min} = 10\,\text{dB}$. We find that these specifications can be just met with a single-time-constant RC circuit having a time constant of $1\,\text{s}$ and a dc transmission of unity. What must $\omega_p$ and $\omega_s$ of this filter be? What is the selectivity factor?

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-8" title="Problem 14.8｜高通濾波器傳輸規格繪製" type="exercise" source="Sedra/Smith 8e p.1059 (PDF 1089), Problem 14.8" topic="基本概念">

**中文題幹：** 繪製高通濾波器的傳輸規格圖：通帶 $f > 5\,\text{kHz}$、阻帶 $f < 4\,\text{kHz}$、$A_{\max} = 0.5\,\text{dB}$、$A_{\min} = 70\,\text{dB}$。

**Original (EN):** 14.8 Sketch transmission specifications for a high-pass filter having a passband defined by $f > 5\,\text{kHz}$ and a stopband defined by $f < 4\,\text{kHz}$. $A_{\max} = 0.5\,\text{dB}$, and $A_{\min} = 70\,\text{dB}$.

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-9" title="Problem 14.9｜帶阻濾波器傳輸規格繪製" type="exercise" source="Sedra/Smith 8e p.1059 (PDF 1089), Problem 14.9" topic="基本概念">

**中文題幹：** 繪製帶阻濾波器的傳輸規格圖：通帶為 $0 < f < 12\,\text{kHz}$ 與 $20\,\text{kHz} < f < \infty$（$A_{\max} = 0.4\,\text{dB}$）；阻帶為 $15\,\text{kHz}$ 至 $18\,\text{kHz}$，最小衰減 $60\,\text{dB}$。

**Original (EN):** 14.9 Sketch transmission specifications for a bandstop filter that is required to pass signals over the bands $0 < f < 12\,\text{kHz}$ and $20\,\text{kHz} < f < \infty$ with $A_{\max}$ of $0.4\,\text{dB}$. The stopband extends from $f = 15\,\text{kHz}$ to $f = 18\,\text{kHz}$, with a minimum required attenuation of $60\,\text{dB}$.

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-10" title="Problem 14.10｜由極零點建立轉移函數" type="exercise" source="Sedra/Smith 8e p.1059 (PDF 1089), Problem 14.10" topic="濾波器轉移函數">

**中文題幹：** 某濾波器傳輸零點在 $\omega = 2\,\text{rad/s}$ 與 $\omega = \infty$，極點在 $s = -1$ 與 $s = -0.5 \pm j1.0$，直流增益為 1。求濾波器階數、類型與轉移函數 $T(s)$。

**Original (EN):** 14.10 A filter has transmission zeros at $\omega = 2\,\text{rad/s}$ and $\omega = \infty$. Its poles are at $s = -1$ and $s = -0.5 \pm j1.0$. The dc gain is unity. Find the filter order, type, and transfer function $T(s)$.

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-11" title="Problem 14.11｜五階濾波器極零點配置" type="exercise" source="Sedra/Smith 8e p.1059 (PDF 1089), Problem 14.11" topic="濾波器轉移函數">

**中文題幹：** 考慮一個所有極點皆位於距原點徑向距離 $10\,\text{rad/s}$ 的五階濾波器，一對共軛複數極點距負實軸夾角 $18^\circ$，另一對夾角 $54^\circ$。分別針對以下兩種情況求極點的 $\omega_0, Q$、轉移函數與濾波器類型：(a) 傳輸零點全在 $s = \infty$ 且直流增益為 1；(b) 傳輸零點全在 $s = 0$ 且高頻增益為 1。

**Original (EN):** 14.11 Consider a fifth-order filter whose poles are all at a radial distance from the origin of $10\,\text{rad/s}$. One pair of complex-conjugate poles is at $18^\circ$ angles from the axis, and the other pair is at $54^\circ$ angles. Give $\omega_0$ and $Q$ of the poles and the transfer function in each of the following cases. (a) The transmission zeros are all at $s = \infty$ and the dc gain is unity. (b) The transmission zeros are all at $s = 0$ and the high-frequency gain is unity. What type of filter results in each case?

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-12" title="Problem 14.12｜四階帶通濾波器轉移函數" type="exercise" source="Sedra/Smith 8e p.1059 (PDF 1089), Problem 14.12" topic="濾波器轉移函數">

**中文題幹：** 求具有以下極零點的帶通濾波器階數與轉移函數：極點為兩對共軛複數（$\omega_0 = 10^3\,\text{rad/s}, Q = 1$ 與 $\omega_0 = 1.2\times 10^3\,\text{rad/s}, Q = 12$）；零點為 $\omega = 0$ 兩個、$\omega = \infty$ 兩個；且在 $\omega = 10^3\,\text{rad/s}$ 處傳輸大小為 1。

**Original (EN):** 14.12 Give the order and the transfer function of a bandpass filter that has the following poles and zeros: Poles: a complex-conjugate pair with $\omega_0 = 1 \times 10^3\,\text{rad/s}$ and $Q = 1$, and another complex-conjugate pair with $\omega_0 = 1.2 \times 10^3\,\text{rad/s}$ and $Q = 12$. Zeros: two at $\omega = 0$ and two at $\omega = \infty$. The magnitude of the filter transmission at $\omega = 10^3\,\text{rad/s}$ is to be unity.

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-13" title="Problem 14.13｜具有限零點的二階低通濾波器" type="exercise" source="Sedra/Smith 8e p.1059 (PDF 1089), Problem 14.13" topic="濾波器轉移函數">

**中文題幹：** 某二階低通濾波器極點在 $-0.25 \pm j$，傳輸零點在 $\omega = 2.5\,\text{rad/s}$，直流增益為 1。寫出 $T(s)$ 並求 $\omega \to \infty$ 時的增益。

**Original (EN):** 14.13 A second-order low-pass filter has poles at $-0.25 \pm j$ and a transmission zero at $\omega = 2.5\,\text{rad/s}$. If the dc gain is unity, give the transfer function $T(s)$. What is the gain at $\omega$ approaching infinity?

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-14" title="Problem 14.14｜四階帶通等波紋阻帶響應草圖" type="exercise" source="Sedra/Smith 8e p.1059 (PDF 1089), Problem 14.14" topic="濾波器轉移函數">

**中文題幹：** 求傳輸零點分別位於 $\omega = 0$、$10^3\,\text{rad/s}$、$3\times 10^3\,\text{rad/s}$、$\infty$ 的帶通濾波器階數 $N$ 與 $T(s)$ 形式。若此濾波器在中心頻率 $2\times 10^3\,\text{rad/s}$ 達峰值並向兩側單調遞減、且在阻帶呈等波紋響應，繪出 $|T|$ 形狀。

**Original (EN):** 14.14 Find the order $N$ and the form of $T(s)$ of a bandpass filter having transmission zeros as follows: one at $\omega = 0$, one at $\omega = 10^3\,\text{rad/s}$, one at $3 \times 10^3\,\text{rad/s}$, and one at $\omega = \infty$. If this filter has a monotonically decreasing passband transmission with a peak at the center frequency of $2 \times 10^3\,\text{rad/s}$, and equiripple response in the stopbands, sketch the shape of its $|T|$.

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-15" title="Problem 14.15｜三階 RLC 階梯網路分析" type="exercise" source="Sedra/Smith 8e p.1059 (PDF 1089), Problem 14.15" topic="濾波器轉移函數">

**中文題幹：** 分析 Fig. P14.15 的 RLC 網路，求轉移函數 $V_o(s)/V_i(s)$ 及其極點與零點。（提示：由輸出端往輸入端逆推分析。）

**Original (EN):** *14.15 Analyze the RLC network of Fig. P14.15 to determine its transfer function $V_o(s)/V_i(s)$ and hence its poles and zeros. (Hint: Begin the analysis at the output and work your way back to the input.)

![Figure P14.15 RLC 濾波網路](../assets/images/ch14-fig-p14-15.png)

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-16" title="Problem 14.16｜一階 Op Amp-RC 低通濾波器設計" type="exercise" source="Sedra/Smith 8e p.1059 (PDF 1089), Problem 14.16" topic="濾波器轉移函數">

**中文題幹：** 設計 Fig. 14.8 電路以實現 3-dB 頻率 $10\,\text{kHz}$、直流增益大小 $10$、輸入電阻 $10\,\text{k}\Omega$ 的一階 op amp-RC 低通濾波器。

**Original (EN):** D 14.16 Design the circuit in Fig. 14.8 to realize a first-order op amp-RC low-pass filter having a 3-dB frequency of $10\,\text{kHz}$, a dc gain magnitude of $10$, and an input resistance of $10\,\text{k}\Omega$.

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-17" title="Problem 14.17｜一階 Op Amp-RC 高通濾波器設計" type="exercise" source="Sedra/Smith 8e p.1060 (PDF 1090), Problem 14.17" topic="濾波器轉移函數">

**中文題幹：** 使用 Fig. E14.7 電路設計 3-dB 頻率 $100\,\text{Hz}$、高頻輸入電阻 $100\,\text{k}\Omega$、高頻增益大小為 1 的一階高通濾波器。

**Original (EN):** D 14.17 Use the circuit in Fig. E14.7 to design a first-order high-pass filter with a 3-dB frequency of $100\,\text{Hz}$, a high-frequency input resistance of $100\,\text{k}\Omega$, and a high-frequency gain magnitude of unity.

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-18" title="Problem 14.18｜二階最大平坦低通濾波器" type="exercise" source="Sedra/Smith 8e p.1060 (PDF 1090), Problem 14.18" topic="濾波器轉移函數">

**中文題幹：** 寫出 $\omega_0 = 10^4\,\text{rad/s}$、直流增益為 $10$ 的二階最大平坦低通濾波器轉移函數。

**Original (EN):** 14.18 Give the transfer function of a second-order maximally flat low-pass filter having $\omega_0 = 10^4\,\text{rad/s}$ and a dc gain of $10$.

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-19" title="Problem 14.19｜二階高通濾波器轉移函數" type="exercise" source="Sedra/Smith 8e p.1060 (PDF 1090), Problem 14.19" topic="濾波器轉移函數">

**中文題幹：** 寫出兩個傳輸零點位於 $\omega = 0$、$f_0 = 10\,\text{kHz}$、$Q = 2.5$、高頻增益為 1 的二階高通濾波器轉移函數。

**Original (EN):** 14.19 Give the transfer function of a second-order high-pass filter (two transmission zeros at $\omega = 0$) with $f_0 = 10\,\text{kHz}$, $Q = 2.5$, and a high-frequency gain of unity.

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-20" title="Problem 14.20｜二階帶通濾波器轉移函數" type="exercise" source="Sedra/Smith 8e p.1060 (PDF 1090), Problem 14.20" topic="濾波器轉移函數">

**中文題幹：** 寫出中心頻率 $10^5\,\text{Hz}$、3-dB 頻寬 $2000\,\text{Hz}$、中心頻率增益 $5$ 的帶通濾波器轉移函數。

**Original (EN):** 14.20 Give the transfer function of a bandpass filter with a center frequency of $10^5\,\text{Hz}$, a 3-dB bandwidth of $2000\,\text{Hz}$, and a center-frequency gain of $5$.

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-21" title="Problem 14.21｜低通陷波濾波器轉移函數" type="exercise" source="Sedra/Smith 8e p.1060 (PDF 1090), Problem 14.21" topic="濾波器轉移函數">

**中文題幹：** 寫出 $\omega_0 = 10^4\,\text{rad/s}$、$\omega_n = 1.25 \times 10^4\,\text{rad/s}$、$Q = 2$、直流增益為 1 的低通陷波（low-pass notch）濾波器轉移函數，並求高頻漸近傳輸值。

**Original (EN):** 14.21 Give the transfer function of a low-pass notch filter with $\omega_0 = 10^4\,\text{rad/s}$, $\omega_n = 1.25 \times 10^4\,\text{rad/s}$, $Q = 2$, and a dc gain of unity. What is the asymptotic transmission at high frequencies?

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-22" title="Problem 14.22｜寬頻帶通串接濾波器設計" type="exercise" source="Sedra/Smith 8e p.1060 (PDF 1090), Problem 14.22" topic="濾波器轉移函數">

**中文題幹：** 將 Fig. 14.8 的一階 op amp-RC 低通電路與 Fig. E14.7 的一階高通電路串接設計寬頻帶通濾波器。中頻增益為 $12\,\text{dB}$，3-dB 頻寬為 $100\,\text{Hz}$ 至 $100\,\text{kHz}$。在所有電阻不超過 $100\,\text{k}\Omega$ 且輸入電阻盡可能高的限制下，選擇適當元件值。

**Original (EN):** D *14.22 By cascading a first-order op amp-RC low-pass circuit such as that in Fig. 14.8 with a first-order op amp-RC high-pass circuit such as that in Fig. E14.7, one can design a wideband bandpass filter. Provide such a design for the case in which the midband gain is $12\,\text{dB}$ and the 3-dB bandwidth extends from $100\,\text{Hz}$ to $100\,\text{kHz}$. Select appropriate component values under the constraints that no resistors higher than $100\,\text{k}\Omega$ are to be used and that the input resistance is to be as high as possible.

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-23" title="Problem 14.23｜一階頻譜整形濾波器設計" type="exercise" source="Sedra/Smith 8e p.1060 (PDF 1090), Problem 14.23" topic="濾波器轉移函數">

**中文題幹：** (a) 推導 Fig. P14.23 的 op amp-RC 電路轉移函數，並寫出傳輸零點頻率 $\omega_z$、極點頻率 $\omega_p$、直流增益與高頻增益表示式。 (b) 設計此電路實現 $\omega_z/2\pi = 100\,\text{Hz}$、$\omega_p/2\pi = 10\,\text{kHz}$、直流增益大小為 1、低頻輸入電阻 $10\,\text{k}\Omega$ 的一階頻譜整形函數。所得高頻增益為何？繪出轉移函數振幅對頻率的關係圖。

**Original (EN):** *14.23 (a) Derive an expression for the transfer function of the op amp-RC circuit shown in Fig. P14.23. Give expressions for the frequency of the transmission zero $\omega_z$, the frequency of the pole $\omega_p$, the dc gain, and the high-frequency gain. (b) Design the circuit to realize a first-order op amp-RC spectrum-shaping function with a transmission zero frequency of $100\,\text{Hz}$, a pole frequency of $10\,\text{kHz}$, and a dc gain magnitude of unity. The low-frequency input resistance is to be $10\,\text{k}\Omega$. What high-frequency gain results? Sketch the magnitude of the transfer function versus frequency.

![Figure P14.23 一階頻譜整形電路](../assets/images/ch14-fig-p14-23.png)

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-24" title="Problem 14.24｜一階全通移相濾波器分析與設計" type="exercise" source="Sedra/Smith 8e p.1060 (PDF 1090), Problem 14.24" topic="濾波器轉移函數">

**中文題幹：** 推導 Fig. P14.24 中 op amp-RC 電路的 $T(s)$。證明 $|T(j\omega)| = 1$ 並求 $\phi(\omega)$。若欲藉調整 $R$ 將此電路作為可變移相器，在輸入頻率 $5 \times 10^3\,\text{rad/s}$、$C = 10\,\text{nF}$ 下，求實現 $-30^\circ, -60^\circ, -90^\circ, -120^\circ, -150^\circ$ 相移所需的 $R$ 值。

**Original (EN):** D *14.24 Derive $T(s)$ for the op amp-RC circuit in Fig. P14.24. Show that $|T(j\omega)| = 1$ and find $\phi(\omega)$. We wish to use this circuit as a variable phase shifter by adjusting $R$. If the input signal frequency is $5 \times 10^3\,\text{rad/s}$ and if $C = 10\,\text{nF}$, find the values of $R$ required to obtain phase shifts of $-30^\circ$, $-60^\circ$, $-90^\circ$, $-120^\circ$, and $-150^\circ$. Note that this circuit is known as all-pass filter.

![Figure P14.24 全通移相濾波器](../assets/images/ch14-fig-p14-24.png)

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-25" title="Problem 14.25｜二階低通峰值頻率與振幅" type="exercise" source="Sedra/Smith 8e p.1060 (PDF 1090), Problem 14.25" topic="濾波器轉移函數">

**中文題幹：** 求 $\omega_0 = 10\,\text{rad/s}$、$Q = 2$、直流增益為 1 的二階低通濾波器轉移函數。$|T|$ 在哪個頻率達到峰值？峰值傳輸大小為何？（提示：利用 Fig. 14.10。）

**Original (EN):** 14.25 Find the transfer function of a second-order low-pass filter with $\omega_0 = 10\,\text{rad/s}$, $Q = 2$, and dc gain $= 1$. At what frequency does $|T|$ peak? What is the peak transmission? (Hint: Use the information in Fig. 14.10.)

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-26" title="Problem 14.26｜最大平坦與等波紋二階低通比較" type="exercise" source="Sedra/Smith 8e p.1060 (PDF 1090), Problem 14.26" topic="濾波器轉移函數">

**中文題幹：** 利用 Fig. 14.10 資訊求恰好滿足 $\omega_p = 1\,\text{rad/s}$ 與 $A_{\max} = 3\,\text{dB}$ 規格的二階低通濾波器轉移函數，求 $\omega_0$ 與 $Q$。若 $\omega_s = 2\,\text{rad/s}$，求所得的 $A_{\min}$。分別探討：(a) 最大平坦通帶（$Q = 1/\sqrt{2}$）；(b) 等波紋通帶。

**Original (EN):** D *14.26 Use the information in Fig. 14.10 to obtain the transfer function of a second-order low-pass filter that just meets the specifications defined in Fig. 14.3 with $\omega_p = 1\,\text{rad/s}$ and $A_{\max} = 3\,\text{dB}$. Find $\omega_0$ and $Q$. Also, if $\omega_s = 2\,\text{rad/s}$, find the value of $A_{\min}$ obtained. Investigate two cases: (a) maximally flat passband ($Q = 1/\sqrt{2}$) and, (b), equiripple passband.

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-27" title="Problem 14.27｜二階最大平坦高通濾波器" type="exercise" source="Sedra/Smith 8e p.1060 (PDF 1090), Problem 14.27" topic="濾波器轉移函數">

**中文題幹：** 求具有最大平坦通帶響應、3-dB 頻率在 $\omega = 1\,\text{rad/s}$、高頻增益為 1 的二階高通濾波器轉移函數，並給出極點與零點位置。

**Original (EN):** 14.27 Find the transfer function of a second-order high-pass filter with a maximally flat passband response, a 3-dB frequency at $\omega = 1\,\text{rad/s}$, and a high-frequency gain of unity. Give the location of the poles and zeros.

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-28" title="Problem 14.28｜指定極點的二階高通濾波器" type="exercise" source="Sedra/Smith 8e p.1060 (PDF 1090), Problem 14.28" topic="濾波器轉移函數">

**中文題幹：** 求極點位於 $-0.5 \pm j\sqrt{3}/2$、高頻增益為 1 的二階高通濾波器轉移函數。極點的 $\omega_0$ 與 $Q$ 各為何？

**Original (EN):** 14.28 Find the transfer function of a second-order high-pass filter with poles at $-0.5 \pm j\sqrt{3}/2$ and a high-frequency gain of unity. What are $\omega_0$ and $Q$ of the poles?

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-29" title="Problem 14.29｜帶通濾波器幾何對稱性證明與設計" type="exercise" source="Sedra/Smith 8e p.1061 (PDF 1091), Problem 14.29" topic="濾波器轉移函數">

**中文題幹：** (a) 證明二階帶通函數的 $|T|$ 對中心頻率 $\omega_0$ 具幾何對稱性，即任何滿足 $|T(j\omega_1)| = |T(j\omega_2)|$ 的頻率對均滿足 $\omega_1\omega_2 = \omega_0^2$。 (b) 求滿足 $\omega_{p1} = 8100\,\text{rad/s}$、$\omega_{p2} = 10{,}000\,\text{rad/s}$、$A_{\max} = 3\,\text{dB}$ 的二階帶通濾波器轉移函數。若 $\omega_{s1} = 3000\,\text{rad/s}$，求 $A_{\min}$ 與 $\omega_{s2}$。

**Original (EN):** D **14.29 (a) Show that $|T|$ of a second-order bandpass function is geometrically symmetrical around the center frequency $\omega_0$. That is, the members of each pair of frequencies $\omega_1$ and $\omega_2$ for which $|T(j\omega_1)| = |T(j\omega_2)|$ are related by $\omega_1\omega_2 = \omega_0^2$. (b) Find the transfer function of the second-order bandpass filter that meets specifications of the form in Fig. 14.4 where $\omega_{p1} = 8100\,\text{rad/s}$, $\omega_{p2} = 10{,}000\,\text{rad/s}$, and $A_{\max} = 3\,\text{dB}$. If $\omega_{s1} = 3000\,\text{rad/s}$, find $A_{\min}$ and $\omega_{s2}$.

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-30" title="Problem 14.30｜60-Hz 陷波濾波器 Q 值條件與設計" type="exercise" source="Sedra/Smith 8e p.1061 (PDF 1091), Problem 14.30" topic="濾波器轉移函數">

**中文題幹：** (a) 針對 $\omega_n = \omega_0$ 的二階陷波函數，證明欲在頻寬 $W$ 內獲得大於 $A\,\text{dB}$ 的衰減，品質因數須滿足 $Q \le \dfrac{\omega_0}{BW\sqrt{10^{A/10}-1}}$。（提示：先證明 $|T|$ 相同的兩頻率滿足 $\omega_1\omega_2 = \omega_0^2$。） (b) 利用 (a) 設計消除 $60\text{-Hz}$ 干擾的陷波濾波器，要求在以 $60\,\text{Hz}$ 為中心的 $6\text{-Hz}$ 頻帶內提供 $> 20\,\text{dB}$ 衰減，且直流傳輸為 1。

**Original (EN):** D **14.30 (a) For a second-order notch function with $\omega_n = \omega_0$, show that for the attenuation to be greater than $A\,\text{dB}$ over a frequency band $W$, the value of $Q$ must satisfy $Q \le \dfrac{\omega_0}{BW\sqrt{10^{A/10}-1}}$. (Hint: First, show that any two frequencies, $\omega_1$ and $\omega_2$, at which $|T|$ is the same, are related by $\omega_1\omega_2 = \omega_0^2$.) (b) Use the result in (a) to find the transfer function of a notch filter that is required to eliminate a bothersome interference of $60\text{-Hz}$ frequency. Since the frequency of the interference is not stable, the filter should be designed to provide attenuation $> 20\,\text{dB}$ over a $6\text{-Hz}$ band centered around $60\,\text{Hz}$. The dc transmission of the filter is to be unity.

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-31" title="Problem 14.31｜高通陷波濾波器轉移函數" type="exercise" source="Sedra/Smith 8e p.1061 (PDF 1091), Problem 14.31" topic="濾波器轉移函數">

**中文題幹：** 求 $\omega_n = 1\,\text{rad/s}$、$\omega_0 = 1.3\,\text{rad/s}$、$Q = 3$、高頻漸近增益為 1 的二階高通陷波濾波器轉移函數。繪出 $|T(j\omega)|$ 並求直流增益。

**Original (EN):** 14.31 Find the transfer function of a second-order high-pass notch filter for which $\omega_n = 1\,\text{rad/s}$, $\omega_0 = 1.3\,\text{rad/s}$, $Q = 3$, and the high-frequency asymptotic gain is unity. Sketch $|T(j\omega)|$ and give the value of the dc gain.

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-32" title="Problem 14.32｜七階巴特沃斯濾波器阻帶衰減" type="exercise" source="Sedra/Smith 8e p.1061 (PDF 1091), Problem 14.32" topic="巴特沃斯與柴比雪夫濾波器">

**中文題幹：** 計算七階巴特沃斯（Butterworth）濾波器在 3-dB 頻率兩倍處的衰減值。

**Original (EN):** 14.32 Calculate the value of attenuation obtained at a frequency $2$ times the 3-dB frequency of a seventh-order Butterworth filter.

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-33" title="Problem 14.33｜六階巴特沃斯濾波器極點" type="exercise" source="Sedra/Smith 8e p.1061 (PDF 1091), Problem 14.33" topic="巴特沃斯與柴比雪夫濾波器">

**中文題幹：** 求 0.5-dB 頻寬為 $10^3\,\text{rad/s}$、階數 $N = 6$ 的巴特沃斯濾波器極點。

**Original (EN):** 14.33 Find the poles of a Butterworth filter having a $0.5\text{-dB}$ bandwidth of $10^3\,\text{rad/s}$ and $N = 6$.

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-34" title="Problem 14.34｜巴特沃斯濾波器階數決定" type="exercise" source="Sedra/Smith 8e p.1061 (PDF 1091), Problem 14.34" topic="巴特沃斯與柴比雪夫濾波器">

**中文題幹：** 求滿足 $A_{\max} = 0.5\,\text{dB}$、$A_{\min} = 20\,\text{dB}$、選擇性比值 $\omega_s/\omega_p = 1.7$ 的巴特沃斯濾波器階數 $N$。實際達到的最小阻帶衰減為何？若欲使 $A_{\min}$ 恰好為 $20\,\text{dB}$，$A_{\max}$ 可降至多少？

**Original (EN):** D 14.34 Determine the order $N$ of the Butterworth filter for which $A_{\max} = 0.5\,\text{dB}$, $A_{\min} = 20\,\text{dB}$, and the selectivity ratio $\omega_s/\omega_p = 1.7$. What is the actual value of minimum stopband attenuation realized? If $A_{\min}$ is to be exactly $20\,\text{dB}$, to what value can $A_{\max}$ be reduced?

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-35" title="Problem 14.35｜巴特沃斯階數近似公式證明" type="exercise" source="Sedra/Smith 8e p.1061 (PDF 1091), Problem 14.35" topic="巴特沃斯與柴比雪夫濾波器">

**中文題幹：** 證明巴特沃斯濾波器階數 $N$ 可由近似式 $N \ge \dfrac{A_{\min} - 20\log\epsilon}{20\log(\omega_s/\omega_p)}$ 估計。（提示：使用 Eq. (14.23) 並忽略常数項 1。）

**Original (EN):** 14.35 Show that the order $N$ of a Butterworth filter can be obtained from the approximate expression $N \ge \dfrac{A_{\min} - 20\log\epsilon}{20\log(\omega_s/\omega_p)}$. (Hint: Use Eq. (14.23) and neglect the unity term.)

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-36" title="Problem 14.36｜巴特沃斯低通濾波器設計" type="exercise" source="Sedra/Smith 8e p.1061 (PDF 1091), Problem 14.36" topic="巴特沃斯與柴比雪夫濾波器">

**中文題幹：** 設計滿足以下規格的巴特沃斯低通濾波器：$f_p = 10\,\text{kHz}$、$A_{\max} = 3\,\text{dB}$、$f_s = 20\,\text{kHz}$、$A_{\min} = 40\,\text{dB}$、直流增益 1。求 $N$、極點與 $T(s)$，以及 $30\,\text{kHz}$ 處的衰減量。

**Original (EN):** D 14.36 Design a Butterworth filter that meets the following low-pass specifications: $f_p = 10\,\text{kHz}$, $A_{\max} = 3\,\text{dB}$, $f_s = 20\,\text{kHz}$, $A_{\min} = 40\,\text{dB}$, and dc gain $= 1$. Find $N$, the poles, and $T(s)$. What is the attenuation provided at $30\,\text{kHz}$?

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-37" title="Problem 14.37｜六階與七階柴比雪夫振幅草圖" type="exercise" source="Sedra/Smith 8e p.1061 (PDF 1091), Problem 14.37" topic="巴特沃斯與柴比雪夫濾波器">

**中文題幹：** 繪出 (a) 六階與 (b) 七階低通柴比雪夫（Chebyshev）濾波器的轉移函數振幅響應。

**Original (EN):** 14.37 Sketch the transfer function magnitude for a low-pass Chebyshev filter of (a) sixth order and (b) seventh order.

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-38" title="Problem 14.38｜五階巴特沃斯與柴比雪夫比較" type="exercise" source="Sedra/Smith 8e p.1061 (PDF 1091), Problem 14.38" topic="巴特沃斯與柴比雪夫濾波器">

**中文題幹：** 在同一座標圖上繪出具有相同 $\omega_p$ 與 $A_{\max}$ 的五階巴特沃斯與柴比雪夫低通濾波器振幅響應。在阻帶邊緣 $\omega_s$ 處，何者提供較大的衰減？

**Original (EN):** 14.38 On the same diagram, sketch the magnitude of the transfer function of a Butterworth and a Chebyshev low-pass filter of fifth order and having the same $\omega_p$ and $A_{\max}$. At the stopband edge, $\omega_s$, which filter gives greater attenuation?

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-39" title="Problem 14.39｜五階柴比雪夫濾波器阻帶衰減" type="exercise" source="Sedra/Smith 8e p.1061 (PDF 1091), Problem 14.39" topic="巴特沃斯與柴比雪夫濾波器">

**中文題幹：** 對直流傳輸為 1、通帶波紋 $1\,\text{dB}$ 的五階柴比雪夫濾波器，求在 $f = 2f_p$ 處的衰減量。

**Original (EN):** 14.39 For a fifth-order Chebyshev filter with a unity transmission at dc and with a $1\text{-dB}$ passband ripple, find the attenuation realized at $f = 2f_p$.

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-40" title="Problem 14.40｜五階柴比雪夫通帶峰谷頻率" type="exercise" source="Sedra/Smith 8e p.1061 (PDF 1091), Problem 14.40" topic="巴特沃斯與柴比雪夫濾波器">

**中文題幹：** 利用 Eq. (14.28) 求五階柴比雪夫濾波器在通帶中 $|T|$ 達到峰值（$\cos^{-1}[\,]$ 項為零）與谷值（$\cos^{-1}[\,]$ 項為 1）的頻率。

**Original (EN):** 14.40 Observe that Eq. (14.28) can be used to find the frequencies in the passband at which $|T|$ is at its peaks and at its valleys. (The peaks are reached when the $\cos^{-1}[\,]$ term is zero, and the valleys correspond to the $\cos^{-1}[\,]$ term equal to unity.) Find these frequencies for a fifth-order filter.

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-41" title="Problem 14.41｜六階柴比雪夫與巴特沃斯阻帶比較" type="exercise" source="Sedra/Smith 8e p.1061 (PDF 1091), Problem 14.41" topic="巴特沃斯與柴比雪夫濾波器">

**中文題幹：** 比較六階柴比雪夫濾波器與同階巴特沃斯濾波器在 $\omega_s = 2\omega_p$ 處的衰減量（兩者均為 $A_{\max} = 1\,\text{dB}$），並在同一座標軸繪出兩者的 $|T|$。

**Original (EN):** 14.41 Contrast the attenuation provided by a sixth-order Chebyshev filter at $\omega_s = 2\omega_p$ to that provided by a Butterworth filter of equal order. For both, $A_{\max} = 1\,\text{dB}$. Sketch $|T|$ for both filters on the same axes.

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-42" title="Problem 14.42｜柴比雪夫低通濾波器完整設計" type="exercise" source="Sedra/Smith 8e p.1061 (PDF 1091), Problem 14.42" topic="巴特沃斯與柴比雪夫濾波器">

**中文題幹：** 設計滿足 $f_p = 3.4\,\text{kHz}$、$A_{\max} = 1\,\text{dB}$、$f_s = 4\,\text{kHz}$、$A_{\min} = 35\,\text{dB}$、直流傳輸為 1 的低通濾波器。 (a) 求所需柴比雪夫濾波器階數及超過 $35\,\text{dB}$ 的額外阻帶衰減量。 (b) 求極點與轉移函數。

**Original (EN):** D *14.42 Design a low-pass filter to meet the following specifications: $f_p = 3.4\,\text{kHz}$, $A_{\max} = 1\,\text{dB}$, $f_s = 4\,\text{kHz}$, $A_{\min} = 35\,\text{dB}$. The dc transmission is unity. (a) Find the required order of Chebyshev filter. What is the excess (above $35\,\text{dB}$) stopband attenuation obtained? (b) Find the poles and the transfer function.

</PracticeCard>

<PracticeCard id="elec-ch14-problem-14-43" title="Problem 14.43｜LCR 諧振器轉移函數與極點推導" type="exercise" source="Sedra/Smith 8e p.1061 (PDF 1091), Problem 14.43" topic="二階被動 LCR 濾波器">

**中文題幹：** 分析 Fig. 14.18(c) 電路以求轉移函數 $T(s) = V_o(s)/V_i(s)$，並證明其極點由 Eqs. (14.39) 與 (14.40) 的 $\omega_0$ 與 $Q$ 描述。

**Original (EN):** 14.43 Analyze the circuit in Fig. 14.18(c) to determine its transfer function $T(s) = V_o(s)/V_i(s)$, and hence show that its poles are characterized by $\omega_0$ and $Q$ of Eqs. (14.39) and (14.40), respectively.

</PracticeCard>
