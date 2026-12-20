# 第五章 章內練習（Exercises）

<PracticeProgress total="13" prefix="elec-ch5-exercise-" />

> 本頁依 Sedra & Smith《Microelectronic Circuits》第 8 版第五章（MOS Field-Effect Transistors）整理，收錄章內隨堂練習（Exercises 5.1–5.7、D5.9–D5.10、5.12–D5.13、5.15、5.17，共 13 題）。題幹均以繁體中文整理並附上課本頁碼參照與參考答案。

<PracticeCard id="elec-ch5-exercise-5-1" title="Exercise 5.1｜製程轉導參數與線性通道電阻" type="exercise" source="Sedra/Smith 8e p.253 (PDF 283), Exercise 5.1" topic="MOSFET 製程參數">

**題意整理：** 某 $0.18\,\mu\text{m}$ 製程的規格為 $t_{ox} = 4\,\text{nm}$、$\mu_n = 450\,\text{cm}^2/(\text{V}\cdot\text{s})$、$V_t = 0.5\,\text{V}$。求製程轉導參數 $k'_n$。對於採用此製程最小通道長度的 MOSFET，若要在 $v_{GS} = 1\,\text{V}$ 時呈現 $r_{DS} = 1\,\text{k}\Omega$ 的通道電阻（小 $v_{DS}$），所需的通道寬度 $W$ 為何？

<template #solution>

參考答案：$k'_n = 388\,\mu\text{A/V}^2$；$W = 0.93\,\mu\text{m}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch5-exercise-5-2" title="Exercise 5.2｜65-nm 製程參數與飽和操作點" type="exercise" source="Sedra/Smith 8e p.258 (PDF 288), Exercise 5.2" topic="MOSFET 製程參數">

**題意整理：** 某 $65\,\text{nm}$ 製程的規格為 $t_{ox} = 1.4\,\text{nm}$、$\mu_n = 216\,\text{cm}^2/(\text{V}\cdot\text{s})$、$V_t = 0.35\,\text{V}$。求 $C_{ox}$ 與 $k'_n$；並針對 $W/L = 10$ 的電晶體，求使其操作於飽和區且 $i_D = 50\,\mu\text{A}$ 所需的 $v_{OV}$、$v_{GS}$ 與最小 $v_{DS}$。

<template #solution>

參考答案：$C_{ox} = 24.6\,\text{fF}/\mu\text{m}^2$；$k'_n = 531\,\mu\text{A/V}^2$；$v_{OV} = 0.14\,\text{V}$；$v_{GS} = 0.49\,\text{V}$；$v_{DS\min} = 0.14\,\text{V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch5-exercise-d5-3" title="Exercise D5.3｜元件尺寸與電壓縮放對飽和電流的影響" type="exercise" source="Sedra/Smith 8e p.258 (PDF 288), Exercise D5.3" topic="MOSFET 操作區域">

**題意整理：** 考慮一顆操作於飽和區的 MOSFET，在下列五種改變下，汲極電流 $i_D$ 分別變為原來的幾倍？又哪一種情況可能使元件離開飽和區？

(a) 通道長度加倍。
(b) 通道寬度加倍。
(c) 過驅電壓加倍。
(d) 汲源電壓加倍。
(e) 同時進行 (a)、(b)、(c)、(d)。

<template #solution>

參考答案：(a) $0.5$ 倍；(b) $2$ 倍；(c) $4$ 倍；(d) 不變；(e) $4$ 倍；若 $v_{DS} < 2v_{OV}$，情況 (c) 可能使元件離開飽和區。

</template>
</PracticeCard>

<PracticeCard id="elec-ch5-exercise-5-4" title="Exercise 5.4｜飽和區邊界條件比例變化" type="exercise" source="Sedra/Smith 8e p.266 (PDF 296), Exercise 5.4" topic="MOSFET 操作區域">

**題意整理：** 一顆 NMOS 電晶體原本操作於飽和區邊界，過驅電壓為 $v_{OV}$、汲極電流為 $i_D$。若將 $v_{OV}$ 加倍且維持於飽和區邊界，應將 $v_{DS}$ 調整為多少？此時汲極電流變為多少？

<template #solution>

參考答案：$v_{DS} = 2v_{OV}$；$4i_D$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch5-exercise-5-5" title="Exercise 5.5｜三極區與飽和區電流比較" type="exercise" source="Sedra/Smith 8e p.267 (PDF 297), Exercise 5.5" topic="MOSFET 三極區">

**題意整理：** 一顆 $n$ 通道 MOSFET 在 $v_{OV} = 0.5\,\text{V}$ 且 $v_{DS}$ 極小時，呈現線性電阻 $r_{DS} = 1\,\text{k}\Omega$。求元件轉導參數 $k_n$。若將 $v_{DS}$ 分別增至 $0.2\,\text{V}$、$0.5\,\text{V}$ 與 $1\,\text{V}$，對應的汲極電流 $i_D$ 分別為何？

<template #solution>

參考答案：$k_n = 2\,\text{mA/V}^2$；$0.16\,\text{mA}$；$0.25\,\text{mA}$；$0.25\,\text{mA}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch5-exercise-5-6" title="Exercise 5.6｜通道長度調變與輸出電阻" type="exercise" source="Sedra/Smith 8e p.269 (PDF 299), Exercise 5.6" topic="通道長度調變">

**題意整理：** 某 NMOS 電晶體採用 $0.18\,\mu\text{m}$ 製程，已知 $\mu_n C_{ox} = 400\,\mu\text{A/V}^2$、$V'_A = 5\,\text{V}/\mu\text{m}$。若 $L = 0.8\,\mu\text{m}$、$W = 16\,\mu\text{m}$，求 $V_A$ 與 $\lambda$。當 $v_{OV} = 0.2\,\text{V}$ 且 $v_{DS} = 0.8\,\text{V}$ 時，求 $i_D$ 與輸出電阻 $r_o$。若 $v_{DS}$ 增加 $1\,\text{V}$，$i_D$ 對應改變多少？

<template #solution>

參考答案：$V_A = 4\,\text{V}$；$\lambda = 0.25\,\text{V}^{-1}$；$i_D = 192\,\mu\text{A}$；$r_o = 25\,\text{k}\Omega$；$\Delta i_D = 40\,\mu\text{A}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch5-exercise-5-7" title="Exercise 5.7｜PMOS 工作模式範圍與輸出電阻" type="exercise" source="Sedra/Smith 8e p.272 (PDF 302), Exercise 5.7" topic="PMOS 操作區域">

**題意整理：** Fig. E5.7 中的 PMOS 電晶體（源極接 $+1.8\,\text{V}$）滿足 $V_{tp} = -0.5\,\text{V}$、$k'_p = 100\,\mu\text{A/V}^2$、$W/L = 10$。

(a) 求使電晶體導通的 $v_G$ 範圍。
(b) 以 $v_G$ 表示使元件操作於三極區的 $v_D$ 範圍。
(c) 以 $v_G$ 表示使元件操作於飽和區的 $v_D$ 範圍。
(d) 忽略通道長度調變（$\lambda = 0$），求使元件於飽和區產生 $i_D = 50\,\mu\text{A}$ 的 $|v_{OV}|$、$v_G$ 與對應的 $v_D$ 範圍。
(e) 若 $\lambda = -0.2\,\text{V}^{-1}$，求 (d) 工作點對應的 $r_o$。
(f) 承 (e)，分別求 $v_D = +1\,\text{V}$ 與 $v_D = 0\,\text{V}$ 時的 $i_D$，據此計算等效輸出電阻並與 (e) 比較。

![Figure E5.7](../assets/images/ch5-fig-e5-7.png)

<template #solution>

參考答案：(a) $v_G < +1.3\,\text{V}$；(b) $v_D > v_G + 0.5\,\text{V}$；(c) $v_D < v_G + 0.5\,\text{V}$；(d) $0.32\,\text{V}$、$0.98\,\text{V}$、$v_D < 1.48\,\text{V}$；(e) $100\,\text{k}\Omega$；(f) $58\,\mu\text{A}$、$68\,\mu\text{A}$、$100\,\text{k}\Omega$（相同）。

</template>
</PracticeCard>

<PracticeCard id="elec-ch5-exercise-d5-9" title="Exercise D5.9｜單電晶體直流偏壓電阻設計" type="exercise" source="Sedra/Smith 8e p.276 (PDF 306), Exercise D5.9" topic="MOSFET 直流偏壓">

**題意整理：** 針對 Fig. E5.9 電路，求使 $V_D = 0.7\,\text{V}$ 所需的電阻 $R$。已知 MOSFET 參數為 $V_{tn} = 0.5\,\text{V}$、$\mu_n C_{ox} = 0.4\,\text{mA/V}^2$、$W/L = 2.2\,\mu\text{m}/0.18\,\mu\text{m}$，且 $\lambda = 0$。

![Figure E5.9](../assets/images/ch5-fig-e5-9.png)

<template #solution>

參考答案：$R = 34.4\,\text{k}\Omega$。（請搭配課本 Fig. E5.9 p.277 確認電路接法。）

</template>
</PracticeCard>

<PracticeCard id="elec-ch5-exercise-d5-10" title="Exercise D5.10｜雙電晶體飽和邊界電阻設計" type="exercise" source="Sedra/Smith 8e p.277 (PDF 307), Exercise D5.10" topic="MOSFET 直流偏壓">

**題意整理：** Fig. E5.10 是在 Fig. E5.9 電路中再加入與 $Q_1$ 相同的電晶體 $Q_2$ 與電阻 $R_2$。沿用 Exercise D5.9 的結果，求使 $Q_2$ 操作於飽和區邊界所需的 $R_2$。

![Figure E5.10](../assets/images/ch5-fig-e5-10.png)

![Figure E5.9](../assets/images/ch5-fig-e5-9.png)

<template #solution>

參考答案：$R_2 = 50\,\text{k}\Omega$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch5-exercise-5-12" title="Exercise 5.12｜分壓偏壓電路汲極電阻上限" type="exercise" source="Sedra/Smith 8e p.280 (PDF 310), Exercise 5.12" topic="MOSFET 直流偏壓">

**題意整理：** 在 Fig. 5.24 的電路中，欲維持電晶體操作於飽和模式，汲極電阻 $R_D$ 最大可取多少？

![Figure 5.24](../assets/images/ch5-fig-5-24.png)

<template #solution>

參考答案：$12\,\text{k}\Omega$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch5-exercise-d5-13" title="Exercise D5.13｜分壓偏壓電路重新設計" type="exercise" source="Sedra/Smith 8e p.280 (PDF 310), Exercise D5.13" topic="MOSFET 直流偏壓">

**題意整理：** 採用 Example 5.6 的同一顆 MOSFET，重新設計 Fig. 5.24 電路以滿足以下規格：$V_{DD} = +5\,\text{V}$、$I_D = 0.32\,\text{mA}$、$V_S = 1.6\,\text{V}$、$V_D = 3.4\,\text{V}$，且流經分壓電阻 $R_{G1}$、$R_{G2}$ 的電流為 $1\,\mu\text{A}$。

![Figure 5.24](../assets/images/ch5-fig-5-24.png)

<template #solution>

參考答案：$R_{G1} = 1.6\,\text{M}\Omega$；$R_{G2} = 3.4\,\text{M}\Omega$；$R_S = R_D = 5\,\text{k}\Omega$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch5-exercise-5-15" title="Exercise 5.15｜互補式 MOS 對稱電路工作點分析" type="exercise" source="Sedra/Smith 8e p.284 (PDF 314), Exercise 5.15" topic="CMOS 直流分析">

**題意整理：** Fig. E5.15 中的 NMOS 與 PMOS 完全匹配，滿足 $k'_n(W_n/L_n) = k'_p(W_p/L_p) = 1\,\text{mA/V}^2$、$V_{tn} = -V_{tp} = 1\,\text{V}$ 與 $\lambda = 0$。分別求 $V_I = 0\,\text{V}$、$+2.5\,\text{V}$ 與 $-2.5\,\text{V}$ 時的 $I_{DN}$、$I_{DP}$ 與輸出電壓 $V_O$。

![Figure E5.15](../assets/images/ch5-fig-e5-15.png)

<template #solution>

參考答案：
- $V_I = 0\,\text{V}$：$0\,\text{mA}$、$0\,\text{mA}$、$0\,\text{V}$；
- $V_I = +2.5\,\text{V}$：$0.104\,\text{mA}$、$0\,\text{mA}$、$1.04\,\text{V}$；
- $V_I = -2.5\,\text{V}$：$0\,\text{mA}$、$0.104\,\text{mA}$、$-1.04\,\text{V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch5-exercise-5-17" title="Exercise 5.17｜空乏型 NMOS 飽和區最小汲源電壓" type="exercise" source="Sedra/Smith 8e p.292 (PDF 322), Exercise 5.17" topic="空乏型 MOSFET">

**題意整理：** 一顆空乏型 NMOS 電晶體具有 $V_t = -2\,\text{V}$ 與 $k'_n(W/L) = 2\,\text{mA/V}^2$。當 $v_{GS} = +1\,\text{V}$ 時，求使元件操作於飽和區所需的最小 $v_{DS}$，以及對應的汲極電流 $i_D$。

<template #solution>

參考答案：$v_{DS\min} = 3\,\text{V}$；$i_D = 9\,\text{mA}$。

</template>
</PracticeCard>
