# 第六章 章內練習（Exercises）

<PracticeProgress total="27" prefix="elec-ch6-exercise-" />

> 本頁依 Sedra & Smith《Microelectronic Circuits》第 8 版第六章（Bipolar Junction Transistors）整理，收錄章內隨堂練習（共 27 題）。題幹均以繁體中文整理並附上課本頁碼參照與參考答案。

<PracticeCard id="elec-ch6-exercise-6-1" title="Exercise 6.1｜npn BJT 不同集極電流下的 vBE" type="exercise" source="Sedra/Smith 8e p.314 (PDF 344), Exercise 6.1" topic="BJT 指數特性">

**題意整理：** 一顆 npn 電晶體在 $i_C = 1\,\text{mA}$ 時 $v_{BE} = 0.7\,\text{V}$。分別求 $i_C = 0.1\,\text{mA}$ 與 $10\,\text{mA}$ 時的 $v_{BE}$。

<template #solution>

參考答案：$0.64\,\text{V}$；$0.76\,\text{V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-exercise-6-2" title="Exercise 6.2｜由 β 範圍換算 α 範圍" type="exercise" source="Sedra/Smith 8e p.314 (PDF 344), Exercise 6.2" topic="BJT 電流增益">

**題意整理：** 某型號電晶體的 $\beta$ 規格介於 $50$ 至 $150$ 之間，求其 $\alpha$ 的對應範圍。

<template #solution>

參考答案：$0.980$ 至 $0.993$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-exercise-6-3" title="Exercise 6.3｜由量測電流與電壓求 α、β 與 IS" type="exercise" source="Sedra/Smith 8e p.314 (PDF 344), Exercise 6.3" topic="BJT 直流模型">

**題意整理：** 某電路中的 npn BJT 具有基極電流 $14.46\,\mu\text{A}$、射極電流 $1.460\,\text{mA}$ 與 $v_{BE} = 0.7\,\text{V}$。計算 $\alpha$、$\beta$ 與飽和電流 $I_S$。

<template #solution>

參考答案：$\alpha = 0.99$；$\beta = 100$；$I_S = 10^{-15}\,\text{A}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-exercise-6-4" title="Exercise 6.4｜由 α 求 β 與基極電流" type="exercise" source="Sedra/Smith 8e p.314 (PDF 344), Exercise 6.4" topic="BJT 電流增益">

**題意整理：** 兩顆電晶體的 $\alpha$ 分別為 $0.99$ 與 $0.98$。求兩者的 $\beta$；若集極電流皆為 $10\,\text{mA}$，求各自的基極電流。

<template #solution>

參考答案：$\beta = 99$、$49$；$I_B = 0.1\,\text{mA}$、$0.2\,\text{mA}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-exercise-6-5" title="Exercise 6.5｜求 vBE、ISE 與 ISB" type="exercise" source="Sedra/Smith 8e p.314 (PDF 344), Exercise 6.5" topic="BJT 直流模型">

**題意整理：** 一顆電晶體具有 $I_S = 10^{-16}\,\text{A}$ 與 $\beta = 100$，導通集極電流 $1\,\text{mA}$。求 $v_{BE}$、$I_{SE}$ 與 $I_{SB}$。

<template #solution>

參考答案：$v_{BE} = 747.5\,\text{mV}$；$I_{SE} = 1.01\times 10^{-16}\,\text{A}$；$I_{SB} = 10^{-18}\,\text{A}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-exercise-6-6" title="Exercise 6.6｜維持主動區的最大 RC" type="exercise" source="Sedra/Smith 8e p.314 (PDF 344), Exercise 6.6" topic="BJT 主動區">

**題意整理：** 針對 Example 6.1 中的 Fig. 6.6(a) 電路，求仍能維持電晶體操作於主動模式的最大 $R_C$。

![Figure 6.6](../assets/images/ch6-fig-6-6.png)

<template #solution>

參考答案：$4.31\,\text{k}\Omega$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-exercise-6-10" title="Exercise 6.10｜pnp BJT 射極恆流源分析" type="exercise" source="Sedra/Smith 8e p.318 (PDF 348), Exercise 6.10" topic="pnp BJT 直流分析">

**題意整理：** 針對 Fig. 6.11(a) 模型應用於 pnp 電晶體：基極接地、射極由 $2\,\text{mA}$ 恆流源供電、集極接至 $-10\,\text{V}$ 電源。若 $\beta = 50$ 且 $I_S = 10^{-14}\,\text{A}$，求射極電壓、基極電流與集極電流。

![Figure 6.11](../assets/images/ch6-fig-6-11.png)

<template #solution>

參考答案：$V_E = 0.650\,\text{V}$；$I_B = 39.2\,\mu\text{A}$；$I_C = 1.96\,\text{mA}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-exercise-d6-12" title="Exercise D6.12｜低壓 IC 製程 BJT 偏壓設計" type="exercise" source="Sedra/Smith 8e p.323 (PDF 353), Exercise D6.12" topic="BJT 直流偏壓設計">

**題意整理：** 仿照 Example 6.2 設計 Fig. 6.15 電路，但改用 $\pm 1.5\,\text{V}$ 雙電源，且電晶體為 $\beta = 100$、在 $i_C = 1\,\text{mA}$ 時 $v_{BE} = 0.8\,\text{V}$。設計使集極電流為 $2\,\text{mA}$ 且集極電壓為 $+0.5\,\text{V}$。

![Figure 6.15](../assets/images/ch6-fig-6-15.png)

<template #solution>

參考答案：$R_C = 500\,\Omega$；$R_E = 338\,\Omega$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-exercise-6-13" title="Exercise 6.13｜由射極電壓求各支路電流與 VC" type="exercise" source="Sedra/Smith 8e p.323 (PDF 353), Exercise 6.13" topic="BJT 直流分析">

**題意整理：** 在 Fig. E6.13 電路中，量得射極電壓為 $-0.7\,\text{V}$。若 $\beta = 50$，求 $I_E$、$I_B$、$I_C$ 與 $V_C$。

![Figure E6.13](../assets/images/ch6-fig-e6-13.png)

<template #solution>

參考答案：$I_E = 0.93\,\text{mA}$；$I_B = 18.2\,\mu\text{A}$；$I_C = 0.91\,\text{mA}$；$V_C = +5.45\,\text{V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-exercise-6-14" title="Exercise 6.14｜由量測電壓反推 α、β 與 VC" type="exercise" source="Sedra/Smith 8e p.324 (PDF 354), Exercise 6.14" topic="BJT 直流分析">

**題意整理：** 在 Fig. E6.14 電路中，量得 $V_B = +1.0\,\text{V}$、$V_E = +1.7\,\text{V}$。求此電晶體的 $\alpha$、$\beta$ 與預期的集極電壓 $V_C$。

![Figure E6.14](../assets/images/ch6-fig-e6-14.png)

<template #solution>

參考答案：$\alpha = 0.994$；$\beta = 165$；$V_C = -1.75\,\text{V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-exercise-6-15" title="Exercise 6.15｜溫度升高對 pnp 工作點的影響" type="exercise" source="Sedra/Smith 8e p.326 (PDF 356), Exercise 6.15" topic="BJT 溫度效應">

**題意整理：** 一顆 pnp 電晶體在 $i_E = 1\,\text{mA}$ 時 $v_{EB} = 0.7\,\text{V}$。基極接地，射極接 $2\,\text{mA}$ 恆流源，集極經 $1\,\text{k}\Omega$ 電阻接至 $-5\,\text{V}$ 電源。忽略 $I_{CBO}$ 影響，當溫度上升 $30^\circ\text{C}$ 時，求射極與集極電壓的變化量。

<template #solution>

參考答案：$\Delta V_E = -60\,\text{mV}$；$\Delta V_C = 0\,\text{V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-exercise-6-16" title="Exercise 6.16｜Early 效應模型推導驗證" type="exercise" source="Sedra/Smith 8e p.328 (PDF 358), Exercise 6.16" topic="Early 效應">

**題意整理：** 利用 Fig. 6.19(a) 的等效電路模型，以 $e^{v_{BE}/V_T}$ 與 $v_{CE}$ 表示 $i_C$，藉此驗證該模型可直接對應課本 Eq. (6.18)。

![Figure 6.19](../assets/images/ch6-fig-6-19.png)

<template #solution>

請依 Fig. 6.19(a) 模型將電流源與並聯電阻 $r_o$ 電流相加即可導出 Eq. (6.18)。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-exercise-6-17" title="Exercise 6.17｜不同集極電流下的輸出電阻" type="exercise" source="Sedra/Smith 8e p.328 (PDF 358), Exercise 6.17" topic="Early 效應">

**題意整理：** 某 BJT 的 Early 電壓為 $V_A = 100\,\text{V}$。分別求 $I_C = 0.1\,\text{mA}$、$1\,\text{mA}$ 與 $10\,\text{mA}$ 時的輸出電阻 $r_o$。

<template #solution>

參考答案：$1\,\text{M}\Omega$；$100\,\text{k}\Omega$；$10\,\text{k}\Omega$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-exercise-6-18" title="Exercise 6.18｜Early 效應對集極電流的影響" type="exercise" source="Sedra/Smith 8e p.328 (PDF 358), Exercise 6.18" topic="Early 效應">

**題意整理：** 在 Fig. 6.18(a) 電路中（$V_A = 100\,\text{V}$），於 $v_{CE} = 1\,\text{V}$ 時調整 $v_{BE}$ 使 $I_C = 1\,\text{mA}$。接著固定 $v_{BE}$ 不變，將 $v_{CE}$ 升高至 $11\,\text{V}$，求新的集極電流 $I_C$。

![Figure 6.18](../assets/images/ch6-fig-6-18.png)

<template #solution>

參考答案：$1.1\,\text{mA}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-exercise-6-19" title="Exercise 6.19｜改變 RC 重算飽和條件" type="exercise" source="Sedra/Smith 8e p.332 (PDF 362), Exercise 6.19" topic="BJT 飽和模式">

**題意整理：** 將 Example 6.3 中的 $R_C$ 改為 $10\,\text{k}\Omega$，重複求解 (a)、(b)、(c) 三種條件所需的 $V_{BB}$。

![Figure 6.22（Example 6.3）](../assets/images/ch6-fig-6-22.png)

<template #solution>

參考答案：$0.8\,\text{V}$；$0.894\,\text{V}$；$1.68\,\text{V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-exercise-6-20" title="Exercise 6.20｜零基壓時的集射電壓" type="exercise" source="Sedra/Smith 8e p.332 (PDF 362), Exercise 6.20" topic="BJT 截止模式">

**題意整理：** 在 Fig. 6.22 電路中，當 $V_{BB} = 0\,\text{V}$ 時，求 $V_{CE}$。

![Figure 6.22](../assets/images/ch6-fig-6-22.png)

<template #solution>

參考答案：$+10\,\text{V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-exercise-6-21" title="Exercise 6.21｜固定 VBB 下提高 RC 進入飽和" type="exercise" source="Sedra/Smith 8e p.332 (PDF 362), Exercise 6.21" topic="BJT 飽和模式">

**題意整理：** 將 Fig. 6.22 的 $V_{BB}$ 固定在 Example 6.3(a) 的結果（$1.7\,\text{V}$），確認元件處於主動模式。若保持 $V_{BB}$ 不變，求需將 $R_C$ 增至多少才能使元件操作於：(a) 飽和區邊界；(b) $\beta_{\text{forced}} = 10$ 的深度飽和。

![Figure 6.22](../assets/images/ch6-fig-6-22.png)

<template #solution>

參考答案：(a) $1.94\,\text{k}\Omega$；(b) $9.8\,\text{k}\Omega$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-exercise-d6-22" title="Exercise D6.22｜維持主動區的最高基極電壓" type="exercise" source="Sedra/Smith 8e p.338 (PDF 368), Exercise D6.22" topic="BJT 主動區">

**題意整理：** 在 Fig. 6.23(a) 電路中（假設 $\alpha \approx 1$），求仍能維持電晶體操作於主動模式的最高基極電壓 $V_B$。

![Figure 6.23](../assets/images/ch6-fig-6-23.png)

<template #solution>

參考答案：$+4.7\,\text{V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-exercise-d6-23" title="Exercise D6.23｜指定集極電流與反偏電壓的電阻設計" type="exercise" source="Sedra/Smith 8e p.338 (PDF 368), Exercise D6.23" topic="BJT 直流偏壓設計">

**題意整理：** 重新設計 Fig. 6.23(a) 電路的 $R_E$ 與 $R_C$，使其建立 $I_C = 0.5\,\text{mA}$ 且集基接面反偏電壓為 $2\,\text{V}$（假設 $\alpha \approx 1$）。

![Figure 6.23](../assets/images/ch6-fig-6-23.png)

<template #solution>

參考答案：$R_E = 6.6\,\text{k}\Omega$；$R_C = 8\,\text{k}\Omega$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-exercise-d6-24" title="Exercise D6.24｜設定強制 β 為 5 的基極電壓" type="exercise" source="Sedra/Smith 8e p.338 (PDF 368), Exercise D6.24" topic="BJT 飽和模式">

**題意整理：** 在 Fig. 6.24(a) 電路中，欲使電晶體操作於飽和區且強制 $\beta_{\text{forced}} = 5$，應將基極電壓改為多少？

![Figure 6.24](../assets/images/ch6-fig-6-24.png)

<template #solution>

參考答案：$+5.18\,\text{V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-exercise-d6-25" title="Exercise D6.25｜pnp 電路維持主動區的最大 RC" type="exercise" source="Sedra/Smith 8e p.340 (PDF 370), Exercise D6.25" topic="pnp BJT 直流分析">

**題意整理：** 在 Fig. 6.26(a) 電路中，求仍能維持電晶體操作於主動模式的最大 $R_C$。

![Figure 6.26](../assets/images/ch6-fig-6-26.png)

<template #solution>

參考答案：$2.24\,\text{k}\Omega$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-exercise-d6-26" title="Exercise D6.26｜pnp 電路偏壓電阻重新設計" type="exercise" source="Sedra/Smith 8e p.341 (PDF 371), Exercise D6.26" topic="pnp BJT 直流分析">

**題意整理：** 重新設計 Fig. 6.26(a) 電路的 $R_E$ 與 $R_C$，使其建立 $I_C = 1\,\text{mA}$ 且集基接面反偏電壓為 $4\,\text{V}$（假設 $\alpha \approx 1$）。

![Figure 6.26](../assets/images/ch6-fig-6-26.png)

<template #solution>

參考答案：$R_E = 9.3\,\text{k}\Omega$；$R_C = 6\,\text{k}\Omega$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-exercise-d6-27" title="Exercise D6.27｜寬 β 範圍下的集極電阻設計" type="exercise" source="Sedra/Smith 8e p.343 (PDF 373), Exercise D6.27" topic="BJT 偏壓穩定度">

**題意整理：** Fig. 6.27(a) 電路擬採用 $\beta$ 介於 $50$ 至 $150$ 的電晶體製造。重新選擇 $R_C$ 以確保所有成品均操作於主動區，並求集極電壓可能出現的範圍。

![Figure 6.27](../assets/images/ch6-fig-6-27.png)

<template #solution>

參考答案：$R_C = 1.5\,\text{k}\Omega$；$V_C = 0.3\,\text{V}$ 至 $6.8\,\text{V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-exercise-6-29" title="Exercise 6.29｜雙級電路總電源電流與功耗" type="exercise" source="Sedra/Smith 8e p.349 (PDF 379), Exercise 6.29" topic="多級 BJT 直流分析">

**題意整理：** 求 Fig. 6.30 電路自電源抽出的總電流與整個電路的消耗功率。

![Figure 6.30](../assets/images/ch6-fig-6-30.png)

<template #solution>

參考答案：$4.135\,\text{mA}$；$62\,\text{mW}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-exercise-6-30" title="Exercise 6.30｜擴充第三級 BJT 的負載效應分析" type="exercise" source="Sedra/Smith 8e p.349 (PDF 379), Exercise 6.30" topic="多級 BJT 直流分析">

**題意整理：** 將 Fig. E6.30 電路的 $Q_3$ 基極接至 Fig. 6.30(a) 中 $Q_2$ 的集極。若 $Q_3$ 的 $\beta = 100$，求新的 $V_{C2}$ 以及 $V_{E3}$ 與 $I_{C3}$。

![Figure E6.30](../assets/images/ch6-fig-e6-30.png)

![Figure 6.30](../assets/images/ch6-fig-6-30.png)

<template #solution>

參考答案：$V_{C2} = +7.06\,\text{V}$；$V_{E3} = +6.36\,\text{V}$；$I_{C3} = 13.4\,\text{mA}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-exercise-6-31" title="Exercise 6.31｜負電壓驅動互補式 BJT 電路" type="exercise" source="Sedra/Smith 8e p.351 (PDF 381), Exercise 6.31" topic="互補式 BJT 電路">

**題意整理：** 將 Example 6.12 中饋入基極的電源改為 $-5\,\text{V}$，求射極出現的電壓。

![Figure 6.31（Example 6.12）](../assets/images/ch6-fig-6-31.png)

<template #solution>

參考答案：$-3.9\,\text{V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-exercise-6-32" title="Exercise 6.32｜高正電壓驅動互補式 BJT 電路" type="exercise" source="Sedra/Smith 8e p.351 (PDF 381), Exercise 6.32" topic="互補式 BJT 電路">

**題意整理：** 將 Example 6.12 中饋入基極的電源改為 $+10\,\text{V}$，假設 $\beta_{\min} = 30$，求 $V_E$、$V_B$、$I_{C1}$ 與 $I_{C2}$。

![Figure 6.31（Example 6.12）](../assets/images/ch6-fig-6-31.png)

<template #solution>

參考答案：$V_E = +4.8\,\text{V}$；$V_B = +5.5\,\text{V}$；$I_{C1} = 4.35\,\text{mA}$；$I_{C2} = 0$。

</template>
</PracticeCard>
