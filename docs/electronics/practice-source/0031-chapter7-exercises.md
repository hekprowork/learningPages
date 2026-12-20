# 第七章 章內練習（Exercises）

<PracticeProgress total="28" prefix="elec-ch7-exercise-" />

> 本頁依 Sedra & Smith《Microelectronic Circuits》第 8 版第七章（Transistor Amplifiers）整理，收錄章內隨堂練習（共 28 題）。題幹均以繁體中文整理並附上課本頁碼參照與參考答案。

<PracticeCard id="elec-ch7-exercise-7-1" title="Exercise 7.1｜MOS 放大器 VTC 轉折點座標" type="exercise" source="Sedra/Smith 8e p.369 (PDF 399), Exercise 7.1" topic="放大器轉移特性">

**題意整理：** 考慮 Fig. 7.2(a) 放大器，已知 $V_{DD} = 1.8\,\text{V}$、$R_D = 17.5\,\text{k}\Omega$、$V_t = 0.4\,\text{V}$、$k_n = 4\,\text{mA/V}^2$ 與 $\lambda = 0$。求電壓轉移曲線（VTC）中主動區（飽和區）線段的兩個端點 $A$、$B$ 座標，並假設 $v_{GS}|_C = V_{DD}$ 求 $v_{DS}|_C$。

![Figure 7.2](../assets/images/ch7-fig-7-2.png)

<template #solution>

參考答案：$A: (0.4\,\text{V}, 1.8\,\text{V})$；$B: (0.613\,\text{V}, 0.213\,\text{V})$；$v_{DS}|_C = 18\,\text{mV}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-exercise-d7-2" title="Exercise D7.2｜兩種達成 -10 倍增益的 MOS 設計" type="exercise" source="Sedra/Smith 8e p.375 (PDF 405), Exercise D7.2" topic="MOS 小訊號放大器">

**題意整理：** 針對 Example 7.1 的放大器，分別提出兩種達到電壓增益 $-10\,\text{V/V}$ 的設計：(a) 維持 $V_{OV}$ 不變而調整 $R_D$；(b) 維持 $R_D$ 不變而調整 $V_{OV}$。各別列出 $V_{GS}$、$I_D$、$R_D$ 與 $V_{DS}$。

![Figure 7.4（Example 7.1）](../assets/images/ch7-fig-7-4.png)

<template #solution>

參考答案：(a) $0.6\,\text{V}$、$0.08\,\text{mA}$、$12.5\,\text{k}\Omega$、$0.8\,\text{V}$；(b) $0.54\,\text{V}$、$0.04\,\text{mA}$、$17.5\,\text{k}\Omega$、$1.1\,\text{V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-exercise-7-3" title="Exercise 7.3｜BJT 放大器高增益 RC 與最大負擺幅" type="exercise" source="Sedra/Smith 8e p.378 (PDF 408), Exercise 7.3" topic="BJT 小訊號放大器">

**題意整理：** 承 Example 7.2，維持 $I_C = 1\,\text{mA}$ 不變，求使電壓增益達到 $-320\,\text{V/V}$ 的 $R_C$。若 $v_{CE}$ 不得低於 $0.3\,\text{V}$，求輸出端最大允許負向訊號擺幅及對應的近似輸入振幅（假設線性操作）。

![Figure 7.6（Example 7.2）](../assets/images/ch7-fig-7-6.png)

<template #solution>

參考答案：$R_C = 8\,\text{k}\Omega$；輸出負擺幅 $1.7\,\text{V}$；輸入振幅約 $5.3\,\text{mV}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-exercise-7-4" title="Exercise 7.4｜MOS 小訊號增益與二次諧波失真" type="exercise" source="Sedra/Smith 8e p.388 (PDF 418), Exercise 7.4" topic="MOS 小訊號模型">

**題意整理：** Fig. 7.10 放大器參數為 $V_{DD} = 5\,\text{V}$、$R_D = 10\,\text{k}\Omega$、$V_t = 1\,\text{V}$、$k'_n = 20\,\mu\text{A/V}^2$、$W/L = 20$、$V_{GS} = 2\,\text{V}$ 與 $\lambda = 0$。求：(a) $I_D$ 與 $V_D$；(b) $g_m$；(c) 電壓增益；(d) 輸入 $v_{gs} = 0.2\sin\omega t\,\text{V}$ 時的 $v_{ds}$ 及 $v_{DS}$ 最大最小值；(e) 以精確平方律展開 $i_D$，求直流偏移與二次諧波失真百分比。

![Figure 7.10](../assets/images/ch7-fig-7-10.png)

<template #solution>

參考答案：(a) $0.2\,\text{mA}$、$3\,\text{V}$；(b) $0.4\,\text{mA/V}$；(c) $-4\,\text{V/V}$；(d) $v_{ds} = -0.8\sin\omega t\,\text{V}$、$2.2\,\text{V}$、$3.8\,\text{V}$；(e) $i_D = (204 + 80\sin\omega t - 4\cos 2\omega t)\,\mu\text{A}$，二次諧波失真 $5\%$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-exercise-7-5" title="Exercise 7.5｜不同偏壓條件下的 gm 與 ro" type="exercise" source="Sedra/Smith 8e p.388 (PDF 418), Exercise 7.5" topic="MOS 小訊號模型">

**題意整理：** 一顆 NMOS 電晶體具有 $\mu_n C_{ox} = 60\,\mu\text{A/V}^2$、$W/L = 40$、$V_t = 1\,\text{V}$ 與 $V_A = 15\,\text{V}$。分別求：(a) $V_{GS} = 1.5\,\text{V}$；(b) $I_D = 0.5\,\text{mA}$ 時的 $g_m$ 與 $r_o$。

<template #solution>

參考答案：(a) $1.2\,\text{mA/V}$、$50\,\text{k}\Omega$；(b) $1.55\,\text{mA/V}$、$30\,\text{k}\Omega$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-exercise-7-6" title="Exercise 7.6｜由指定 ID 與 gm 求尺寸比與 VOV" type="exercise" source="Sedra/Smith 8e p.388 (PDF 418), Exercise 7.6" topic="MOS 小訊號模型">

**題意整理：** 某 MOSFET 需操作於 $I_D = 0.1\,\text{mA}$ 且具有 $g_m = 1\,\text{mA/V}$。若 $k'_n = 500\,\mu\text{A/V}^2$，求所需的 $W/L$ 比值與過驅電壓 $V_{OV}$。

<template #solution>

參考答案：$W/L = 10$；$V_{OV} = 0.2\,\text{V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-exercise-7-7" title="Exercise 7.7｜PMOS 與 NMOS 等轉導寬度比" type="exercise" source="Sedra/Smith 8e p.388 (PDF 418), Exercise 7.7" topic="MOS 小訊號模型">

**題意整理：** 某製程中 $\mu_p = 0.4\,\mu_n$。若要使 PMOS 與 NMOS 在相同偏壓條件下具有相同的 $g_m$，求兩者通道寬度之比 $W_p/W_n$（相同通道長度 $L$）。

<template #solution>

參考答案：$W_p/W_n = 2.5$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-exercise-d7-10" title="Exercise D7.10｜汲閘回授 MOS 放大器設計" type="exercise" source="Sedra/Smith 8e p.392 (PDF 422), Exercise D7.10" topic="MOS 小訊號模型">

**題意整理：** 考慮 Fig. 7.16(a) 放大器（移除負載 $R_L$ 並忽略通道長度調變），設 $V_{DD} = 5\,\text{V}$、$V_t = 0.7\,\text{V}$、$k_n = 1\,\text{mA/V}^2$。求達到電壓增益 $-25\,\text{V/V}$ 與輸入電阻 $0.5\,\text{M}\Omega$ 所需的 $V_{OV}$、$I_D$、$R_D$ 與 $R_G$，以及最大允許輸入訊號 $v_i$。

![Figure 7.16](../assets/images/ch7-fig-7-16.png)

<template #solution>

參考答案：$0.319\,\text{V}$；$50.9\,\mu\text{A}$；$78.5\,\text{k}\Omega$；$13\,\text{M}\Omega$；$27\,\text{mV}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-exercise-7-19" title="Exercise 7.19｜提高 CB 放大器集極電阻" type="exercise" source="Sedra/Smith 8e p.415 (PDF 445), Exercise 7.19" topic="BJT T 等效模型">

**題意整理：** 將 Example 7.7 放大器的集極電阻 $R_C$ 增至 $7.5\,\text{k}\Omega$。求新的 $V_C$、$A_v$ 以及對應 $10\,\text{mV}$ 峰值輸入正弦波的輸出正弦波峰值。

![Figure 7.31（Example 7.7）](../assets/images/ch7-fig-7-31.png)

<template #solution>

參考答案：$V_C = -3.1\,\text{V}$；$A_v = 276\,\text{V/V}$；輸出峰值 $2.76\,\text{V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-exercise-7-20" title="Exercise 7.20｜恆流源偏壓 BJT 小訊號混合 π 分析" type="exercise" source="Sedra/Smith 8e p.417 (PDF 447), Exercise 7.20" topic="BJT 混合 π 模型">

**題意整理：** Fig. E7.20 中的電晶體由 $I = 1\,\text{mA}$ 恆流源偏壓（$\beta = 100$、$V_A = 100\,\text{V}$）。

(a) 忽略 Early 效應，求基極、射極與集極直流電壓。
(b) 求 $g_m$、$r_\pi$ 與 $r_o$。
(c) 將 $Z$ 端接地、$X$ 端接 $R_{\text{sig}} = 2\,\text{k}\Omega$ 的訊號源 $v_{\text{sig}}$、$Y$ 端接 $8\,\text{k}\Omega$ 負載，求總電壓增益 $v_o/v_{\text{sig}}$，並計算忽略 $r_o$ 所造成的增益大小誤差。

![Figure E7.20](../assets/images/ch7-fig-e7-20.png)

<template #solution>

參考答案：(a) $-0.1\,\text{V}$、$-0.8\,\text{V}$、$+2.1\,\text{V}$；(b) $40\,\text{mA/V}$、$2.5\,\text{k}\Omega$、$100\,\text{k}\Omega$；(c) $-77\,\text{V/V}$，忽略 $r_o$ 的誤差為 $+3.9\%$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-exercise-7-21" title="Exercise 7.21｜共源極（CS）放大器特徵參數" type="exercise" source="Sedra/Smith 8e p.423 (PDF 453), Exercise 7.21" topic="基本放大器組態">

**題意整理：** 一組 CS 放大器採用偏壓於 $I_D = 0.25\,\text{mA}$、$V_{OV} = 0.25\,\text{V}$ 的 MOSFET，$R_D = 20\,\text{k}\Omega$、$R_{\text{sig}} = 100\,\text{k}\Omega$、$R_L = 20\,\text{k}\Omega$。求 $R_{\text{in}}$、$A_{vo}$、$R_o$、$A_v$ 與 $G_v$。若為維持線性將輸入峰值限制在 $2V_{OV}$ 的 $10\%$，求輸出正弦波峰值。

<template #solution>

參考答案：$\infty$；$-40\,\text{V/V}$；$20\,\text{k}\Omega$；$-20\,\text{V/V}$；$-20\,\text{V/V}$；$1\,\text{V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-exercise-7-22" title="Exercise 7.22｜降低 CE 偏壓電流的權衡分析" type="exercise" source="Sedra/Smith 8e p.426 (PDF 456), Exercise 7.22" topic="基本放大器組態">

**題意整理：** 將 Example 7.8 的偏壓電流減半並將 $R_C$ 加倍以維持空載增益。求新的 $R_{\text{in}}$、$A_{vo}$、$R_o$、$A_v$ 與 $G_v$；若限制 $v_\pi$ 峰值為 $5\,\text{mV}$，求接上負載後對應的 $v_{\text{sig}}$ 與 $v_o$。

<template #solution>

參考答案：$5\,\text{k}\Omega$；$-200\,\text{V/V}$；$10\,\text{k}\Omega$；$-66.7\,\text{V/V}$；$-33.3\,\text{V/V}$；$10\,\text{mV}$；$0.33\,\text{V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-exercise-7-25" title="Exercise 7.25｜共閘極（CG）放大器輸入匹配" type="exercise" source="Sedra/Smith 8e p.436 (PDF 466), Exercise 7.25" topic="共閘與共基放大器">

**題意整理：** 一組 CG 放大器需匹配 $R_{\text{sig}} = 100\,\Omega$ 的訊號源。若 MOSFET 操作於 $V_{OV} = 0.20\,\text{V}$，應偏壓於何種汲極電流 $I_D$？若汲極端總電阻為 $2\,\text{k}\Omega$，總電壓增益為何？

<template #solution>

參考答案：$I_D = 1\,\text{mA}$；$G_v = 10\,\text{V/V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-exercise-7-26" title="Exercise 7.26｜共基極（CB）放大器特徵參數" type="exercise" source="Sedra/Smith 8e p.437 (PDF 467), Exercise 7.26" topic="共閘與共基放大器">

**題意整理：** 一組 CB 放大器採用偏壓於 $I_C = 1\,\text{mA}$ 的 BJT，$R_C = 5\,\text{k}\Omega$。求 $R_{\text{in}}$、$A_{vo}$ 與 $R_o$；若負載 $R_L = 5\,\text{k}\Omega$，求 $A_v$；若 $R_{\text{sig}} = 5\,\text{k}\Omega$，求 $G_v$。

<template #solution>

參考答案：$25\,\Omega$；$200\,\text{V/V}$；$5\,\text{k}\Omega$；$100\,\text{V/V}$；$0.5\,\text{V/V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-exercise-7-27" title="Exercise 7.27｜匹配 50 Ω 同軸纜線的 CB 放大器" type="exercise" source="Sedra/Smith 8e p.437 (PDF 467), Exercise 7.27" topic="共閘與共基放大器">

**題意整理：** 欲設計一組 CB 放大器以匹配特性阻抗為 $50\,\Omega$ 的同軸纜線。求所需的集極偏壓電流 $I_C$；若總電壓增益 $G_v$ 需達 $40\,\text{V/V}$，集極端總電阻 $R_C \parallel R_L$ 應為何？

<template #solution>

參考答案：$I_C = 0.5\,\text{mA}$；$R_C \parallel R_L = 4\,\text{k}\Omega$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-exercise-d7-28" title="Exercise D7.28｜源極隨耦器緩衝放大器設計" type="exercise" source="Sedra/Smith 8e p.440 (PDF 470), Exercise D7.28" topic="隨耦器緩衝級">

**題意整理：** 設計源極隨耦器實現 Fig. 7.42(c) 的緩衝放大器。若 MOSFET 操作於 $V_{OV} = 0.25\,\text{V}$，求偏壓電流 $I_D$、輸出訊號振幅以及閘源極間的訊號振幅 $v_{gs}$。

![Figure 7.42](../assets/images/ch7-fig-7-42.png)

<template #solution>

參考答案：$1.25\,\text{mA}$；$0.91\,\text{V}$；$91\,\text{mV}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-exercise-d7-29" title="Exercise D7.29｜指定輸出電阻的源極隨耦器" type="exercise" source="Sedra/Smith 8e p.440 (PDF 470), Exercise D7.29" topic="隨耦器緩衝級">

**題意整理：** 某源極隨耦器作為串級放大器輸出級，要求輸出電阻為 $200\,\Omega$。若 $k'_n = 0.4\,\text{mA/V}^2$ 且 $V_{OV} = 0.25\,\text{V}$，求所需的 $W/L$ 與 $I_D$；當負載電阻在 $1\,\text{k}\Omega$ 至 $10\,\text{k}\Omega$ 間變動時，求 $G_v$ 的範圍。

<template #solution>

參考答案：$W/L = 50$；$I_D = 0.625\,\text{mA}$；$G_v = 0.83\,\text{V/V}$ 至 $0.98\,\text{V/V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-exercise-7-30" title="Exercise 7.30｜射極隨耦器特徵參數與線性振幅" type="exercise" source="Sedra/Smith 8e p.445 (PDF 475), Exercise 7.30" topic="隨耦器緩衝級">

**題意整理：** 某射極隨耦器採用 $\beta = 100$、$I_C = 5\,\text{mA}$ 的 BJT，操作於 $R_{\text{sig}} = 10\,\text{k}\Omega$ 與 $R_L = 1\,\text{k}\Omega$ 之間。求 $R_{\text{in}}$、$G_{vo}$、$R_{\text{out}}$ 與 $G_v$；若限制 $v_\pi$ 峰值為 $5\,\text{mV}$，求對應的 $v_{\text{sig}}$ 與輸出峰值。

<template #solution>

參考答案：$101.5\,\text{k}\Omega$；$1\,\text{V/V}$；$104\,\Omega$；$0.91\,\text{V/V}$；$1.1\,\text{V}$；$1\,\text{V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-exercise-7-32" title="Exercise 7.32｜固定閘壓偏壓對 Vt 變動的敏感度" type="exercise" source="Sedra/Smith 8e p.453 (PDF 483), Exercise 7.32" topic="MOSFET 偏壓技術">

**題意整理：** 沿用 Example 7.11 的 MOSFET（$V_t = 1\,\text{V}$、$k'_n(W/L) = 1\,\text{mA/V}^2$、$\lambda = 0$），若改用固定 $V_{GS}$ 偏壓建立 $I_D = 0.5\,\text{mA}$，求所需的 $V_{GS}$；當更換為 $V_t = 1.5\,\text{V}$ 的元件時，$I_D$ 的百分比變化為何？

![Figure 7.50（Example 7.11）](../assets/images/ch7-fig-7-50.png)

<template #solution>

參考答案：$V_{GS} = 2\,\text{V}$；$-75\%$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-exercise-d7-33" title="Exercise D7.33｜雙電源 MOS 偏壓標準電阻設計" type="exercise" source="Sedra/Smith 8e p.453 (PDF 483), Exercise D7.33" topic="MOSFET 偏壓技術">

**題意整理：** 設計 Fig. 7.50(e) 電路（$V_t = 1\,\text{V}$、$k'_n(W/L) = 1\,\text{mA/V}^2$、$\lambda = 0$、$V_{DD} = V_{SS} = 5\,\text{V}$），目標 $I_D = 0.5\,\text{mA}$ 且 $V_D = +2\,\text{V}$。採用標準 $5\%$ 電阻值，求實際的 $I_D$、$V_D$ 與 $V_S$。

![Figure 7.50](../assets/images/ch7-fig-7-50.png)

<template #solution>

參考答案：$R_D = R_S = 6.2\,\text{k}\Omega$；$I_D = 0.49\,\text{mA}$；$V_S = -1.96\,\text{V}$；$V_D = +1.96\,\text{V}$（$R_G$ 取 $1\,\text{M}\Omega$–$10\,\text{M}\Omega$）。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-exercise-d7-34" title="Exercise D7.34｜汲閘回授 MOS 偏壓標準電阻設計" type="exercise" source="Sedra/Smith 8e p.454 (PDF 484), Exercise D7.34" topic="MOSFET 偏壓技術">

**題意整理：** 設計 Fig. 7.52 電路（$V_{DD} = +5\,\text{V}$、$k_n = 1\,\text{mA/V}^2$、$V_t = 1\,\text{V}$、$\lambda = 0$），目標 $I_D = 0.5\,\text{mA}$。選用標準 $5\%$ 電阻值 $R_D$，求實際得到的 $I_D$ 與 $V_D$。

![Figure 7.52](../assets/images/ch7-fig-7-52.png)

<template #solution>

參考答案：$R_D = 6.2\,\text{k}\Omega$；$I_D \approx 0.49\,\text{mA}$；$V_D \approx 1.96\,\text{V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-exercise-7-35" title="Exercise 7.35｜BJT 兩種偏壓設計對 β 變動的敏感度" type="exercise" source="Sedra/Smith 8e p.459 (PDF 489), Exercise 7.35" topic="BJT 偏壓技術">

**題意整理：** 針對 Example 7.12 的設計 1，若電晶體 $\beta$ 介於 $50$ 至 $150$，求 $I_E$ 的預期範圍與相對標稱值（$1\,\text{mA}$）的百分比變化範圍。再對設計 2 重複計算。

![Figure 7.54（Example 7.12）](../assets/images/ch7-fig-7-54.png)

<template #solution>

參考答案：設計 1 為 $0.94\,\text{mA}$–$1.04\,\text{mA}$（$10\%$）；設計 2 為 $0.984\,\text{mA}$–$0.995\,\text{mA}$（$1.1\%$）。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-exercise-d7-36" title="Exercise D7.36｜雙電源 CB 放大器最大增益偏壓設計" type="exercise" source="Sedra/Smith 8e p.460 (PDF 490), Exercise D7.36" topic="BJT 偏壓技術">

**題意整理：** 將 Fig. 7.55 雙電源（$+10\,\text{V}$ 與 $-5\,\text{V}$）偏壓用於 CB 放大器，建立 $I_E = 1\,\text{mA}$ 並提供最高可能電壓增益，同時允許集極有 $\pm 2\,\text{V}$ 的訊號擺幅。

![Figure 7.55](../assets/images/ch7-fig-7-55.png)

<template #solution>

參考答案：$R_B = 0$；$R_E = 4.3\,\text{k}\Omega$；$R_C = 8.4\,\text{k}\Omega$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-exercise-d7-37" title="Exercise D7.37｜集基回授電阻偏壓設計" type="exercise" source="Sedra/Smith 8e p.461 (PDF 491), Exercise D7.37" topic="BJT 偏壓技術">

**題意整理：** 設計 Fig. 7.56 電路（$V_{CC} = 10\,\text{V}$、$\beta = 100$），建立 $I_E = 1\,\text{mA}$、最大增益與集極 $\pm 2\,\text{V}$ 訊號擺幅（即 $V_{CE} = +2.3\,\text{V}$）。

![Figure 7.56](../assets/images/ch7-fig-7-56.png)

<template #solution>

參考答案：$R_B = 162\,\text{k}\Omega$、$R_C = 7.7\,\text{k}\Omega$（若用標準 $5\%$ 電阻：$160\,\text{k}\Omega$ 與 $7.5\,\text{k}\Omega$，得 $I_E = 1.02\,\text{mA}$、$V_C = +2.3\,\text{V}$）。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-exercise-d7-38" title="Exercise D7.38｜分離式 CS 放大器偏壓與小訊號參數" type="exercise" source="Sedra/Smith 8e p.463 (PDF 493), Exercise D7.38" topic="分離式放大器設計">

**題意整理：** 設計 Fig. 7.57(b) 偏壓電路（$V_t = 1\,\text{V}$、$k_n = 4\,\text{mA/V}^2$、$V_A = 100\,\text{V}$、$V_{DD} = 15\,\text{V}$），目標 $I_D = 0.5\,\text{mA}$、$V_S = 3.5\,\text{V}$、$V_D = 6\,\text{V}$，分壓支路電流 $2\,\mu\text{A}$。求 $R_S$、$R_D$、$R_{G1}$、$R_{G2}$ 以及偏壓點的 $g_m$ 與 $r_o$。

![Figure 7.57](../assets/images/ch7-fig-7-57.png)

<template #solution>

參考答案：$R_S = 7\,\text{k}\Omega$；$R_D = 18\,\text{k}\Omega$；$R_{G1} = 5\,\text{M}\Omega$；$R_{G2} = 2.5\,\text{M}\Omega$；$g_m = 2\,\text{mA/V}$；$r_o = 200\,\text{k}\Omega$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-exercise-7-39" title="Exercise 7.39｜分離式 CS 放大器總增益" type="exercise" source="Sedra/Smith 8e p.463 (PDF 493), Exercise 7.39" topic="分離式放大器設計">

**題意整理：** 沿用 Exercise D7.38 的設計，當 $R_{\text{sig}} = 100\,\text{k}\Omega$ 且 $R_L = 20\,\text{k}\Omega$ 時，求 Fig. 7.57(a) 放大器的 $R_{\text{in}}$、$R_o$ 與總電壓增益 $G_v$。

![Figure 7.57](../assets/images/ch7-fig-7-57.png)

<template #solution>

參考答案：$R_{\text{in}} = 1.67\,\text{M}\Omega$；$R_o = 16.5\,\text{k}\Omega$；$G_v = -17.1\,\text{V/V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-exercise-d7-44" title="Exercise D7.44｜分離式 CB 放大器 50 Ω 纜線匹配設計" type="exercise" source="Sedra/Smith 8e p.469 (PDF 499), Exercise D7.44" topic="分離式放大器設計">

**題意整理：** 設計 Fig. 7.60(a) 的 CB 放大器（雙電源 $\pm 5\,\text{V}$、$R_L = 8\,\text{k}\Omega$、$\alpha \approx 1$），使輸入電阻匹配 $50\,\Omega$ 纜線（假設 $R_E \gg r_e$），且集極直流電壓 $V_C = +1\,\text{V}$。求 $R_C$、$R_E$、總電壓增益與對應 $10\,\text{mV}$ 峰值輸入的輸出峰值。

![Figure 7.60](../assets/images/ch7-fig-7-60.png)

<template #solution>

參考答案：$R_C = 8\,\text{k}\Omega$；$R_E = 8.6\,\text{k}\Omega$；$G_v = 40\,\text{V/V}$；輸出峰值 $0.4\,\text{V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-exercise-d7-45" title="Exercise D7.45｜分離式射極隨耦器完整設計" type="exercise" source="Sedra/Smith 8e p.472 (PDF 502), Exercise D7.45" topic="分離式放大器設計">

**題意整理：** 設計 Fig. 7.61(a) 的射極隨耦器（雙電源 $\pm 5\,\text{V}$、$\beta = 100$、$V_{BE} = 0.7\,\text{V}$、$V_A = 100\,\text{V}$），目標 $I_E = 1\,\text{mA}$ 且允許 $R_B$ 上有 $1\,\text{V}$ 直流壓降。求 $R_B$ 與 $R_E$；當 $R_{\text{sig}} = 50\,\text{k}\Omega$、$R_L = 1\,\text{k}\Omega$ 時，求 $R_{\text{in}}$、$v_i/v_{\text{sig}}$、$v_o/v_i$、$G_v$ 與 $R_{\text{out}}$。

![Figure 7.61](../assets/images/ch7-fig-7-61.png)

<template #solution>

參考答案：$R_B = 100\,\text{k}\Omega$；$R_E = 3.3\,\text{k}\Omega$；$R_{\text{in}} = 44.3\,\text{k}\Omega$；$v_i/v_{\text{sig}} = 0.469\,\text{V/V}$；$v_o/v_i = 0.968\,\text{V/V}$；$G_v = 0.454\,\text{V/V}$；$R_{\text{out}} = 320\,\Omega$。

</template>
</PracticeCard>
