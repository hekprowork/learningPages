# 第五章 例題與影片例題（Examples & Video Examples）

<PracticeProgress total="12" prefix="elec-ch5-example-" />

> 本頁依 Sedra & Smith《Microelectronic Circuits》第 8 版第五章（MOS Field-Effect Transistors）整理，收錄 8 道正文例題（Examples 5.1–5.8）與 4 道影片例題（Video Examples VE 5.1–VE 5.4）。題幹均以繁體中文重新整理並保留完整參數、單位與課本頁碼參照。

<PracticeCard id="elec-ch5-example-5-1" title="Example 5.1｜製程參數、飽和電流與可變電阻操作" type="example" source="Sedra/Smith 8e p.257 (PDF 287), Example 5.1" topic="MOSFET 製程參數與操作區">

**題意整理：** 某製程技術的最小通道長度為 $L_{\min} = 0.18\,\mu\text{m}$，氧化層厚度 $t_{ox} = 4\,\text{nm}$，電子遷移率 $\mu_n = 450\,\text{cm}^2/(\text{V}\cdot\text{s})$，臨界電壓 $V_t = 0.5\,\text{V}$。

(a) 求單位面積閘極氧化層電容 $C_{ox}$ 與製程轉導參數 $k'_n$。
(b) 針對尺寸 $W/L = 1.8\,\mu\text{m}/0.18\,\mu\text{m}$ 的 MOSFET，求使其操作於飽和區且 $i_D = 100\,\mu\text{A}$ 所需的 $v_{OV}$、$v_{GS}$ 與最小 $v_{DS\min}$。
(c) 承 (b)，當 $v_{DS}$ 非常小時，求使該元件作為 $1000\,\Omega$ 電阻所需的 $v_{OV}$ 與 $v_{GS}$。

<template #solution>

(a) $C_{ox} = \frac{3.45\times 10^{-11}}{4\times 10^{-9}} = 8.63\times 10^{-3}\,\text{F/m}^2 = 8.63\,\text{fF}/\mu\text{m}^2$；$k'_n = \mu_n C_{ox} = 388\,\mu\text{A/V}^2$。

(b) 由飽和區公式 $100 = \frac{1}{2}(388)(10)v_{OV}^2$ 得 $v_{OV} = 0.23\,\text{V}$，$v_{GS} = 0.5 + 0.23 = 0.73\,\text{V}$，$v_{DS\min} = v_{OV} = 0.23\,\text{V}$。

(c) 極小 $v_{DS}$ 下通道電阻 $r_{DS} \approx [k'_n(W/L)v_{OV}]^{-1}$，代入 $1000\,\Omega$ 得 $v_{OV} = 0.26\,\text{V}$，$v_{GS} = 0.76\,\text{V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch5-example-5-2" title="Example 5.2｜飽和邊界與三極區工作點" type="example" source="Sedra/Smith 8e p.265 (PDF 295), Example 5.2" topic="MOSFET 操作區域">

**題意整理：** 某 NMOS 電晶體採用 $0.18\,\mu\text{m}$ 製程製造，尺寸 $L = 0.18\,\mu\text{m}$、$W = 2\,\mu\text{m}$，製程參數為 $C_{ox} = 8.6\,\text{fF}/\mu\text{m}^2$、$\mu_n = 450\,\text{cm}^2/(\text{V}\cdot\text{s})$、$V_{tn} = 0.5\,\text{V}$。

(a) 求使電晶體操作於飽和區邊界且 $i_D = 100\,\mu\text{A}$ 的 $v_{GS}$ 與 $v_{DS}$。
(b) 維持 $v_{GS}$ 不變，求使 $i_D = 50\,\mu\text{A}$ 所需的 $v_{DS}$。

<template #solution>

先求 $k'_n = 387\,\mu\text{A/V}^2$，$k_n = k'_n(W/L) = 4.3\,\text{mA/V}^2$。

(a) 飽和邊界滿足 $100 = \frac{1}{2}(4.3\times 10^3)v_{OV}^2$，得 $v_{OV} = 0.22\,\text{V}$，$v_{GS} = 0.72\,\text{V}$，$v_{DS} = v_{OV} = 0.22\,\text{V}$。

(b) 電流降至一半表示元件進入三極區：$50 = 4.3\times 10^3\left(0.22 v_{DS} - \frac{1}{2}v_{DS}^2\right)$，整理得 $v_{DS}^2 - 0.44 v_{DS} + 0.023 = 0$，解得 $0.06\,\text{V}$ 與 $0.39\,\text{V}$；捨去大於 $v_{OV}$ 的根，得 $v_{DS} = 0.06\,\text{V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch5-example-ve-5-1" title="Video Example VE 5.1｜PMOS 三種工作區切換邊界" type="example" source="Sedra/Smith 8e p.272 (PDF 302), Video Example VE 5.1" topic="PMOS 操作區域">

**題意整理：** Fig. VE5.1 中的 PMOS 電晶體具有 $V_{tp} = -0.5\,\text{V}$。當閘極電壓 $v_G$ 由 $+3\,\text{V}$ 變化至 $0\,\text{V}$ 時，電晶體會依序經過三種工作模式。請標示元件切換工作模式時對應的 $v_G$ 數值。（相關章末習題：Problem 5.40）

![Figure VE5.1](../assets/images/ch5-fig-ve5-1.png)

<template #solution>

請搭配課本 Fig. VE5.1（p.272）與官方解題影片分析。

</template>
</PracticeCard>

<PracticeCard id="elec-ch5-example-5-3" title="Example 5.3｜NMOS 直流偏壓電阻設計" type="example" source="Sedra/Smith 8e p.273 (PDF 303), Example 5.3" topic="MOSFET 直流偏壓">

**題意整理：** 設計 Fig. 5.21 的電路，決定 $R_D$ 與 $R_S$，使 NMOS 操作於 $I_D = 0.2\,\text{mA}$ 且 $V_D = +0.2\,\text{V}$。已知 $V_t = 0.5\,\text{V}$、$\mu_n C_{ox} = 400\,\mu\text{A/V}^2$、$L = 0.5\,\mu\text{m}$、$W = 15\,\mu\text{m}$，並忽略通道長度調變效應（$\lambda = 0$）。

![Figure 5.21](../assets/images/ch5-fig-5-21.png)

<template #solution>

由汲極迴路（電源 $+1\,\text{V}$）得 $R_D = (1 - 0.2)/0.2 = 4\,\text{k}\Omega$。因 $V_D = 0.2\,\text{V} > V_G = 0\,\text{V}$，元件在飽和區：$200 = \frac{1}{2}(400)(15/0.5)V_{OV}^2$，解得 $V_{OV} = 0.18\,\text{V}$，$V_{GS} = 0.68\,\text{V}$。閘極接地故 $V_S = -0.68\,\text{V}$，接至 $-1\,\text{V}$ 電源得 $R_S = [-0.68 - (-1)]/0.2 = 1.6\,\text{k}\Omega$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch5-example-ve-5-2" title="Video Example VE 5.2｜NMOS 雙電源偏壓設計" type="example" source="Sedra/Smith 8e p.274 (PDF 304), Video Example VE 5.2" topic="MOSFET 直流偏壓">

**題意整理：** 設計 Fig. 5.21 電路以建立 $I_D = 0.1\,\text{mA}$ 且 $V_D = +0.3\,\text{V}$。已知 $V_t = 0.5\,\text{V}$、$\mu_n C_{ox} = 400\,\mu\text{A/V}^2$、$L = 0.4\,\mu\text{m}$、$W = 5\,\mu\text{m}$，忽略通道長度調變（$\lambda = 0$），求所需的 $R_S$ 與 $R_D$。（相關章末習題：Problem 5.43）

![Figure 5.21](../assets/images/ch5-fig-5-21.png)

<template #solution>

請搭配課本 Fig. 5.21（p.273）與官方解題影片分析。

</template>
</PracticeCard>

<PracticeCard id="elec-ch5-example-5-4" title="Example 5.4｜二極體接法 MOSFET 的 i-v 關係" type="example" source="Sedra/Smith 8e p.275 (PDF 305), Example 5.4" topic="二極體接法 MOSFET">

**題意整理：** Fig. 5.22 為一顆汲極與閘極短接的 NMOS 電晶體（二極體接法電晶體）。忽略通道長度調變（$\lambda = 0$），試以 $k_n = k'_n(W/L)$ 與 $V_{tn}$ 表示該二端元件的 $i$–$v$ 關係式。

![Figure 5.22](../assets/images/ch5-fig-5-22.png)

<template #solution>

因為 $v_D = v_G$，只要元件導通（$v \ge V_{tn}$）即恆處於飽和區。令 $i = i_D$、$v = v_{GS}$，得 $i = \frac{1}{2}k_n(v - V_{tn})^2$（$v \ge V_{tn}$）；當 $v < V_{tn}$ 時 $i = 0$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch5-example-ve-5-3" title="Video Example VE 5.3｜雙電晶體 NMOS 直流電路設計" type="example" source="Sedra/Smith 8e p.276 (PDF 306), Video Example VE 5.3" topic="MOSFET 直流偏壓">

**題意整理：** Fig. VE5.3 電路中的 NMOS 電晶體滿足 $V_t = 0.5\,\text{V}$、$\mu_n C_{ox} = 250\,\mu\text{A/V}^2$、$\lambda = 0$ 與 $L_1 = L_2 = 0.25\,\mu\text{m}$。求滿足圖示電壓與電流條件所需的閘極寬度 $W_1$、$W_2$ 與電阻 $R$。（相關章末習題：Problem 5.49）

![Figure VE5.3](../assets/images/ch5-fig-ve5-3.png)

<template #solution>

請搭配課本 Fig. VE5.3（p.276）與官方解題影片分析。

</template>
</PracticeCard>

<PracticeCard id="elec-ch5-example-5-5" title="Example 5.5｜三極區偏壓與等效汲源電阻" type="example" source="Sedra/Smith 8e p.277 (PDF 307), Example 5.5" topic="MOSFET 三極區">

**題意整理：** 設計 Fig. 5.23 電路使汲極電壓為 $V_D = 0.1\,\text{V}$，並求此工作點下汲源極間的等效電阻。已知 $V_{tn} = 0.5\,\text{V}$ 與 $k'_n(W/L) = 2\,\text{mA/V}^2$。

![Figure 5.23](../assets/images/ch5-fig-5-23.png)

<template #solution>

汲極電壓比閘極電壓（$2\,\text{V}$）低 $1.9\,\text{V} > V_{tn}$，故元件處於三極區：$I_D = 2[(2 - 0.5)(0.1) - \frac{1}{2}(0.1)^2] = 0.29\,\text{mA}$。因此 $R_D = (2 - 0.1)/0.29 = 6.55\,\text{k}\Omega$（實務可選標準值 $6.8\,\text{k}\Omega$）。等效電阻 $r_{DS} = 0.1/0.29\,\text{mA} = 345\,\Omega$；若用小 $V_{DS}$ 近似式 $1/[k_n(V_{GS} - V_{tn})] = 333\,\Omega$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch5-example-5-6" title="Example 5.6｜分壓偏壓 NMOS 直流分析" type="example" source="Sedra/Smith 8e p.278 (PDF 308), Example 5.6" topic="MOSFET 直流偏壓">

**題意整理：** 分析 Fig. 5.24(a) 電路，求各節點電壓與各支路電流。已知 $V_{tn} = 1\,\text{V}$、$k'_n(W/L) = 1\,\text{mA/V}^2$，並忽略通道長度調變（$\lambda = 0$）。

![Figure 5.24](../assets/images/ch5-fig-5-24.png)

<template #solution>

閘極電流為零，兩顆 $10\,\text{M}\Omega$ 分壓得 $V_G = +5\,\text{V}$。先假設飽和，由 $V_{GS} = 5 - 6I_D$ 與 $I_D = \frac{1}{2}(1)(5 - 6I_D - 1)^2$ 整理得 $18I_D^2 - 25I_D + 8 = 0$，解得 $I_D = 0.89\,\text{mA}$ 與 $0.5\,\text{mA}$。前者使 $V_S = 5.34\,\text{V} > V_G$ 不合理，捨去。故 $I_D = 0.5\,\text{mA}$、$V_S = +3\,\text{V}$、$V_{GS} = 2\,\text{V}$、$V_D = 10 - 6(0.5) = +7\,\text{V}$，滿足 $V_D > V_G - V_{tn}$，飽和假設成立。

</template>
</PracticeCard>

<PracticeCard id="elec-ch5-example-5-7" title="Example 5.7｜PMOS 分壓偏壓設計與電阻上限" type="example" source="Sedra/Smith 8e p.280 (PDF 310), Example 5.7" topic="PMOS 直流偏壓">

**題意整理：** 設計 Fig. 5.25 的 PMOS 電路，使其操作於飽和區且 $I_D = 0.5\,\text{mA}$、$V_D = +3\,\text{V}$。已知 $V_{tp} = -1\,\text{V}$、$k'_p(W/L) = 1\,\text{mA/V}^2$，忽略通道長度調變（$\lambda = 0$）。並求維持飽和區的最大 $R_D$。

![Figure 5.25](../assets/images/ch5-fig-5-25.png)

<template #solution>

由飽和公式 $0.5 = \frac{1}{2}(1)|V_{OV}|^2$ 得 $|V_{OV}| = 1\,\text{V}$，$V_{SG} = 1 + 1 = 2\,\text{V}$。源極為 $+5\,\text{V}$，故 $V_G = +3\,\text{V}$，可選 $R_{G1} = 2\,\text{M}\Omega$、$R_{G2} = 3\,\text{M}\Omega$。汲極電阻 $R_D = 3\,\text{V}/0.5\,\text{mA} = 6\,\text{k}\Omega$。飽和邊界為 $V_D = V_G + |V_{tp}| = 4\,\text{V}$，對應 $R_{D,\max} = 4/0.5 = 8\,\text{k}\Omega$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch5-example-5-8" title="Example 5.8｜互補式 MOS 對稱電路工作點" type="example" source="Sedra/Smith 8e p.281 (PDF 311), Example 5.8" topic="CMOS 直流分析">

**題意整理：** Fig. 5.26(a) 電路中的 NMOS 與 PMOS 完全匹配，$k'_n(W_n/L_n) = k'_p(W_p/L_p) = 1\,\text{mA/V}^2$，$V_{tn} = -V_{tp} = 1\,\text{V}$，兩元件皆設 $\lambda = 0$。分別求輸入 $V_I = 0\,\text{V}$、$+2.5\,\text{V}$ 與 $-2.5\,\text{V}$ 時的 $I_{DN}$、$I_{DP}$ 與輸出電壓 $V_O$。

![Figure 5.26](../assets/images/ch5-fig-5-26.png)

<template #solution>

- $V_I = 0\,\text{V}$：電路對稱故 $V_O = 0\,\text{V}$，兩元件皆以 $|V_{DG}| = 0$ 操作於飽和區，$I_{DN} = I_{DP} = \frac{1}{2}(1)(2.5 - 1)^2 = 1.125\,\text{mA}$。
- $V_I = +2.5\,\text{V}$：$Q_P$ 截止（$I_{DP} = 0$），$Q_N$ 進入三極區。聯立線性近似與輸出電阻迴路（$10\,\text{k}\Omega$）得 $I_{DN} = 0.244\,\text{mA}$、$V_O = -2.44\,\text{V}$。
- $V_I = -2.5\,\text{V}$：互補對稱，$Q_N$ 截止（$I_{DN} = 0$），$I_{DP} = 0.244\,\text{mA}$、$V_O = +2.44\,\text{V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch5-example-ve-5-4" title="Video Example VE 5.4｜多組 MOSFET 直流電路求解" type="example" source="Sedra/Smith 8e p.283 (PDF 313), Video Example VE 5.4" topic="MOSFET 直流偏壓">

**題意整理：** Fig. VE5.4 各子電路中，除非另有註明，設 $\mu_n C_{ox} = 3\mu_p C_{ox} = 270\,\mu\text{A/V}^2$、$|V_t| = 0.5\,\text{V}$、$\lambda = 0$、$L = 1\,\mu\text{m}$、$W = 3\,\mu\text{m}$。求圖中標示的各支路電流與節點電壓。（相關章末習題：Problem 5.58）

![Figure VE5.4](../assets/images/ch5-fig-ve5-4.png)

<template #solution>

請搭配課本 Fig. VE5.4（p.283–284）與官方解題影片分析。

</template>
</PracticeCard>
