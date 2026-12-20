# 第八章 例題與影片例題（Examples & Video Examples）

<PracticeProgress total="9" prefix="elec-ch8-example-" />

> 本頁依 Sedra & Smith《Microelectronic Circuits》第 8 版第八章（Building Blocks of Integrated-Circuit Amplifiers）整理，收錄 5 道正文例題（Examples 8.1–8.5）與 4 道影片例題（Video Examples VE8.1–VE8.4），提供繁體中文與英文雙語題幹。

<PracticeCard id="elec-ch8-example-8-1" title="Example 8.1｜基本 NMOS 電流源設計" type="example" source="Sedra/Smith 8e p.506 (PDF 536), Example 8.1" topic="IC 偏壓與電流鏡">

**中文題幹：** 設 $V_{DD} = 3\,\text{V}$ 且 $I_{\text{REF}} = 100\,\mu\text{A}$，設計 Fig. 8.1 電流源電路以獲得標稱值為 $100\,\mu\text{A}$ 的輸出電流。若 $Q_1$ 與 $Q_2$ 匹配，通道長度為 $1\,\mu\text{m}$、通道寬度為 $10\,\mu\text{m}$，$V_t = 0.7\,\text{V}$、$k'_n = 200\,\mu\text{A/V}^2$，求電阻 $R$ 與 $V_O$ 的最低允許值。假設製程 Early 電壓為 $V'_A = 20\,\text{V}/\mu\text{m}$，求電流源輸出電阻，以及 $V_O$ 改變 $+1\,\text{V}$ 時造成的輸出電流變化量。

**Original (EN):** Example 8.1 Given $V_{DD} = 3\,\text{V}$ and using $I_{\text{REF}} = 100\,\mu\text{A}$, design the circuit of Fig. 8.1 to obtain an output current whose nominal value is $100\,\mu\text{A}$. Find $R$ if $Q_1$ and $Q_2$ are matched and have channel lengths of $1\,\mu\text{m}$, channel widths of $10\,\mu\text{m}$, $V_t = 0.7\,\text{V}$, and $k'_n = 200\,\mu\text{A/V}^2$. What is the lowest possible value of $V_O$? Assuming that for this process technology, the Early voltage $V'_A = 20\,\text{V}/\mu\text{m}$, find the output resistance of the current source. Also, find the change in output current resulting from a $+1\,\text{V}$ change in $V_O$.

![Figure 8.1](../assets/images/ch8-fig-8-1.png)

<template #solution>

由 $100 = \frac{1}{2} \times 200 \times 10\,V_{OV}^2$ 得 $V_{OV} = 0.316\,\text{V}$，$V_{GS} = 1\,\text{V}$，$R = (3 - 1)/0.1 = 20\,\text{k}\Omega$。最低允許輸出電壓 $V_{O\min} = V_{OV} = 0.316\,\text{V}$。$V_A = 20 \times 1 = 20\,\text{V}$，輸出電阻 $r_{o2} = 20\,\text{V} / 100\,\mu\text{A} = 0.2\,\text{M}\Omega$；當 $\Delta V_O = +1\,\text{V}$ 時，$\Delta I_O = 1\,\text{V} / 0.2\,\text{M}\Omega = 5\,\mu\text{A}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch8-example-ve-8-1" title="Video Example VE8.1｜MOS 電流源設計" type="example" source="Sedra/Smith 8e p.507 (PDF 537), Video Example VE8.1" topic="IC 偏壓與電流鏡">

**中文題幹：** 設 $V_{DD} = 1.3\,\text{V}$ 且 $I_{\text{REF}} = 20\,\mu\text{A}$，設計 Fig. 8.1 電路以獲得標稱輸出電流 $100\,\mu\text{A}$。若 $Q_1$ 與 $Q_2$ 通道長度均為 $0.5\,\mu\text{m}$，$W_1 = 1\,\mu\text{m}$、$V_t = 0.4\,\text{V}$、$k'_n = 500\,\mu\text{A/V}^2$，求 $R$ 與 $W_2$。$V_O$ 的最低可能值為何？假設 $V'_A = 5\,\text{V}/\mu\text{m}$，求電流源輸出電阻，以及 $V_O$ 改變 $+0.2\,\text{V}$ 時的輸出電流變化量。（相關章末習題：Problem 8.2）

**Original (EN):** Video Example VE 8.1 For $V_{DD} = 1.3\,\text{V}$ and using $I_{\text{REF}} = 20\,\mu\text{A}$, it is required to design the circuit of Fig. 8.1 to obtain an output current whose nominal value is $100\,\mu\text{A}$. Find $R$ and $W_2$ if $Q_1$ and $Q_2$ have equal channel lengths of $0.5\,\mu\text{m}$, $W_1 = 1\,\mu\text{m}$, $V_t = 0.4\,\text{V}$, and $k'_n = 500\,\mu\text{A/V}^2$. What is the lowest possible value of $V_O$? Assuming that for this process technology the Early voltage $V'_A = 5\,\text{V}/\mu\text{m}$, find the output resistance of the current source. Also, find the change in output current resulting from a $+0.2\text{-V}$ change in $V_O$.

![Figure 8.1](../assets/images/ch8-fig-8-1.png)

</PracticeCard>

<PracticeCard id="elec-ch8-example-ve-8-2" title="Video Example VE8.2｜BJT 電流轉向電路" type="example" source="Sedra/Smith 8e p.514 (PDF 544), Video Example VE8.2" topic="IC 偏壓與電流鏡">

**中文題幹：** 求 Fig. VE8.2 電路中所有節點的電壓與所有支路的電流。假設 $|V_{BE}| = 0.7\,\text{V}$ 且 $\beta = \infty$。（相關章末習題：Problem 8.15）

**Original (EN):** Video Example VE8.2 Find the voltages at all nodes and the currents through all branches in the circuit of Fig. VE8.2. Assume $|V_{BE}| = 0.7\,\text{V}$ and $\beta = \infty$.

![Figure VE8.2](../assets/images/ch8-fig-ve8-2.png)

</PracticeCard>

<PracticeCard id="elec-ch8-example-8-2" title="Example 8.2｜MOS CS 與 BJT CE 內稟增益比較" type="example" source="Sedra/Smith 8e p.522 (PDF 552), Example 8.2" topic="基本增益單元">

**中文題幹：** 比較兩個放大器的 $R_{\text{in}}$、$R_o$ 與 $A_0$：一為採用 $L = 0.4\,\mu\text{m}$、$W = 4\,\mu\text{m}$ 的 NMOS 共源極（CS）放大器（$0.25\,\mu\text{m}$ 製程，$\mu_n C_{ox} = 267\,\mu\text{A/V}^2$、$V'_A = 10\,\text{V}/\mu\text{m}$）；另一為採用 $\beta = 100$、$V_A = 10\,\text{V}$ 的 BJT 共射極（CE）放大器。假設兩元件皆操作於汲極（集極）電流 $100\,\mu\text{A}$。

**Original (EN):** Example 8.2 We wish to compare the values of $R_{\text{in}}$, $R_o$, and $A_0$ for a CS amplifier that is designed using an NMOS transistor with $L = 0.4\,\mu\text{m}$ and $W = 4\,\mu\text{m}$ and fabricated in a $0.25\,\mu\text{m}$ technology specified to have $\mu_n C_{ox} = 267\,\mu\text{A/V}^2$ and $V'_A = 10\,\text{V}/\mu\text{m}$, with those for a CE amplifier designed using a BJT fabricated in a process with $\beta = 100$ and $V_A = 10\,\text{V}$. Assume that both devices are operating at a drain (collector) current of $100\,\mu\text{A}$.

<template #solution>

MOSFET 忽略 Early 效應得 $V_{OV} = 0.27\,\text{V}$、$g_m = 2(0.1)/0.27 = 0.74\,\text{mA/V}$、$R_{\text{in}} = \infty$、$V_A = 4\,\text{V}$、$r_o = 40\,\text{k}\Omega$、$A_0 = 29.6\,\text{V/V}$。詳解續見課本 p.522–523。

</template>
</PracticeCard>

<PracticeCard id="elec-ch8-example-8-3" title="Example 8.3｜主動負載 CMOS 共源極放大器設計" type="example" source="Sedra/Smith 8e p.525 (PDF 555), Example 8.3" topic="基本增益單元">

**中文題幹：** Fig. 8.16(a) 顯示主動負載 CMOS 共源極放大器的實用電路。設 $V_{DD} = 1.8\,\text{V}$、$V_{tn} = -V_{tp} = 0.5\,\text{V}$、$\mu_n C_{ox} = 4\mu_p C_{ox} = 400\,\mu\text{A/V}^2$、所有電晶體 $|V_A| = 5\,\text{V}$ 且 $I_{\text{REF}} = 100\,\mu\text{A}$。

(a) 求輸入直流分量 $V_I$ 與各電晶體的 $W/L$ 比值，使所有元件操作於 $|V_{OV}| = 0.2\,\text{V}$。
(b) 求小訊號電壓增益。
(c) 求接近線性操作下輸出端允許的訊號擺幅範圍。
(d) 若將電流源負載換為接至電源 $V'_{DD}$ 的電阻 $R_D$（Fig. 8.16(b)），求維持 $I_D$、電壓增益與輸出擺幅不變所需的 $R_D$ 與 $V'_{DD}$。

**Original (EN):** Example 8.3 Let $V_{DD} = 1.8\,\text{V}$, $V_{tn} = -V_{tp} = 0.5\,\text{V}$, $\mu_n C_{ox} = 4\mu_p C_{ox} = 400\,\mu\text{A/V}^2$, $|V_A| = 5\,\text{V}$ for all transistors, and $I_{\text{REF}} = 100\,\mu\text{A}$. (a) Find the dc component of $v_i$ and the $W/L$ ratios so that all transistors operate at $|V_{OV}| = 0.2\,\text{V}$. (b) Determine the small-signal voltage gain. (c) What is the allowable range of signal swing at the output for almost-linear operation? (d) If the current-source load is replaced with a resistance $R_D$ connected to a power supply $V'_{DD}$ as shown in Fig. 8.16(b), find the value of $R_D$ and $V'_{DD}$ to keep $I_D$, the voltage gain, and the output signal swing unchanged.

![Figure 8.16](../assets/images/ch8-fig-8-16.png)

<template #solution>

(a) $V_{GS1} = V_{tn} + V_{OV} = 0.5 + 0.2 = 0.7\,\text{V}$，故 $V_I = 0.7\,\text{V}$。完整推導見課本 p.525–526。

</template>
</PracticeCard>

<PracticeCard id="elec-ch8-example-ve-8-3" title="Video Example VE8.3｜源極退化 MOS 電流源" type="example" source="Sedra/Smith 8e p.534 (PDF 564), Video Example VE8.3" topic="共閘與共基放大器">

**中文題幹：** Fig. VE8.3 顯示以兩顆匹配電晶體 $Q_1$、$Q_2$ 構成的電流鏡電流源，並在兩者源極各串入等值電阻 $R_s$ 以提高輸出電阻。若 $Q_2$ 操作於 $g_m = 2\,\text{mA/V}$ 且 $V_A = 5\,\text{V}$，若 $R_s$ 上最大允許直流壓降為 $0.2\,\text{V}$，求此電流源最大可得輸出電阻。假設共閘極節點電壓近似恆定。

**Original (EN):** Video Example VE 8.3 Figure VE8.3 shows a current source realized using a current mirror with two matched transistors $Q_1$ and $Q_2$. Two equal resistances $R_s$ are inserted in the source leads to increase the output resistance of the current source. If $Q_2$ is operating at $g_m = 2\,\text{mA/V}$ and has $V_A = 5\,\text{V}$, and if the maximum allowed dc voltage drop across $R_s$ is $0.2\,\text{V}$, what is the maximum available output resistance of the current source? Assume that the voltage at the common-gate node is approximately constant.

![Figure VE8.3](../assets/images/ch8-fig-ve8-3.png)

</PracticeCard>

<PracticeCard id="elec-ch8-example-8-4" title="Example 8.4｜疊接電流源設計" type="example" source="Sedra/Smith 8e p.543 (PDF 573), Example 8.4" topic="疊接放大器">

**中文題幹：** 設計 Fig. 8.30 的疊接電流源以提供 $100\,\mu\text{A}$ 電流與 $500\,\text{k}\Omega$ 輸出電阻。假設採用 $0.18\,\mu\text{m}$ CMOS 製程：$V_{DD} = 1.8\,\text{V}$、$V_{tp} = -0.5\,\text{V}$、$\mu_p C_{ox} = 90\,\mu\text{A/V}^2$、$V'_A = -5\,\text{V}/\mu\text{m}$。令 $|V_{OV}| = 0.3\,\text{V}$，求各電晶體的 $L$ 與 $W/L$，以及偏壓電壓 $V_{G3}$ 與 $V_{G4}$，並設計使輸出端允許訊號擺幅最大化。

**Original (EN):** Example 8.4 Design the cascode current source of Fig. 8.30 to provide a current of $100\,\mu\text{A}$ and an output resistance of $500\,\text{k}\Omega$. Assume the availability of a $0.18\,\mu\text{m}$ CMOS technology for which $V_{DD} = 1.8\,\text{V}$, $V_{tp} = -0.5\,\text{V}$, $\mu_p C_{ox} = 90\,\mu\text{A/V}^2$, and $V'_A = -5\,\text{V}/\mu\text{m}$. Use $|V_{OV}| = 0.3\,\text{V}$ and determine $L$ and $W/L$ for each transistor, and the values of the bias voltages $V_{G3}$ and $V_{G4}$. Design to maximize the allowable signal swing at the output terminal.

![Figure 8.30](../assets/images/ch8-fig-8-30.png)

<template #solution>

假設 $Q_3$ 與 $Q_4$ 相同，由 $500\,\text{k}\Omega = \frac{2|V_A|}{0.15}\cdot\frac{|V_A|}{0.1\,\text{mA}}$ 得 $|V_A| = 2.74\,\text{V}$，故 $L = 2.74/5 = 0.55\,\mu\text{m}$。完整推導見課本 p.543–544。

</template>
</PracticeCard>

<PracticeCard id="elec-ch8-example-ve-8-4" title="Video Example VE8.4｜MOS 疊接放大器設計" type="example" source="Sedra/Smith 8e p.544 (PDF 574), Video Example VE8.4" topic="疊接放大器">

**中文題幹：** 設計 Fig. 8.28(a) 疊接放大器以獲得 $g_{m1} = 2\,\text{mA/V}$ 與 $R_o = 200\,\text{k}\Omega$，採用 Table K.1 的 $0.18\,\mu\text{m}$ 製程參數。令所有電晶體相同且操作於 $V_{OV} = 0.2\,\text{V}$，求 $L$、$W/L$、$V_{G2}$ 與 $I$，並設計使輸出負訊號擺幅最大化；求最低允許輸出電壓。（相關章末習題：Problem 8.66）

**Original (EN):** Video Example VE 8.4 Design the cascode amplifier of Fig. 8.28(a) to obtain $g_{m1} = 2\,\text{mA/V}$ and $R_o = 200\,\text{k}\Omega$. Use the $0.18\,\mu\text{m}$ technology whose parameters are specified in Table K.1 (Appendix K). Determine $L$, $W/L$, $V_{G2}$, and $I$. Use identical transistors operated at $V_{OV} = 0.2\,\text{V}$, and design for the maximum possible negative signal swing at the output. What is the value of the minimum permitted output voltage?

![Figure 8.28](../assets/images/ch8-fig-8-28.png)

![Table K.1 CMOS 製程典型參數（Appendix K）](../assets/images/appendix-table-k-1.png)

</PracticeCard>

<PracticeCard id="elec-ch8-example-8-5" title="Example 8.5｜Widlar 與基本 BJT 電流源電阻比較" type="example" source="Sedra/Smith 8e p.559 (PDF 589), Example 8.5" topic="改良型電流鏡">

**中文題幹：** Fig. 8.40 顯示兩個由 $3\,\text{V}$ 電源供電、用以產生 $I_O = 10\,\mu\text{A}$ 恆流的電路。假設在 $1\,\text{mA}$ 電流時 $V_{BE} = 0.7\,\text{V}$，且忽略有限 $\beta$ 效應，求各電路所需的電阻值。

**Original (EN):** Example 8.5 The two circuits for generating a constant current $I_O = 10\,\mu\text{A}$ shown in Fig. 8.40 operate from a $3\text{-V}$ supply. Determine the required values of the resistors, assuming that $V_{BE}$ is $0.7\,\text{V}$ at a current of $1\,\text{mA}$ and neglecting the effect of finite $\beta$.

![Figure 8.40](../assets/images/ch8-fig-8-40.png)

<template #solution>

詳解見課本 p.559–560。

</template>
</PracticeCard>
