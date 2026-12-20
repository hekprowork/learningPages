# 第六章 例題與影片例題（Examples & Video Examples）

<PracticeProgress total="16" prefix="elec-ch6-example-" />

> 本頁依 Sedra & Smith《Microelectronic Circuits》第 8 版第六章（Bipolar Junction Transistors）整理，收錄 12 道正文例題（Examples 6.1–6.12）與 4 道影片例題（Video Examples VE 6.1–VE 6.4）。題幹均以繁體中文重新整理並保留完整參數、單位與課本頁碼參照。

<PracticeCard id="elec-ch6-example-6-1" title="Example 6.1｜npn BJT 主動模式分析與基極電阻設計" type="example" source="Sedra/Smith 8e p.313 (PDF 343), Example 6.1" topic="BJT 直流模型與主動區">

**題意整理：** 一顆 npn 電晶體具有 $I_S = 10^{-15}\,\text{A}$ 與 $\beta = 100$，射極接地，基極由 $10\,\mu\text{A}$ 恆流源供電，集極經 $R_C = 3\,\text{k}\Omega$ 接至 $+5\,\text{V}$ 電源。假設元件操作於主動模式，求 $V_{BE}$ 與 $V_{CE}$，並驗證主動模式假設。接著將基極恆流源改為接至 $+5\,\text{V}$ 電源的電阻 $R_B$，求維持相同工作點所需的 $R_B$。

<template #solution>

$V_{BE} = V_T \ln(I_C/I_S) \approx 0.69\,\text{V}$（$I_C = \beta I_B = 1\,\text{mA}$）。$V_{CE} = 5 - 3(1) = +2\,\text{V}$。因 $V_C = +2\,\text{V} > V_B = 0.69\,\text{V}$，主動模式成立。改用電阻偏壓時，$R_B = (5 - 0.69)/10\,\mu\text{A} = 431\,\text{k}\Omega$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-example-6-2" title="Example 6.2｜雙電源 BJT 直流偏壓設計" type="example" source="Sedra/Smith 8e p.322 (PDF 352), Example 6.2" topic="BJT 直流偏壓設計">

**題意整理：** Fig. 6.15(a) 電路中的電晶體具有 $\beta = 100$，且在 $i_C = 1\,\text{mA}$ 時 $v_{BE} = 0.7\,\text{V}$。設計此電路，使集極電流 $I_C = 2\,\text{mA}$ 且集極電壓 $V_C = +5\,\text{V}$（電源為 $\pm 15\,\text{V}$）。

![Figure 6.15](../assets/images/ch6-fig-6-15.png)

<template #solution>

$R_C = (15 - 5)/2\,\text{mA} = 5\,\text{k}\Omega$。在 $I_C = 2\,\text{mA}$ 時，$V_{BE} = 0.7 + V_T \ln(2) = 0.717\,\text{V}$。基極接地，故 $V_E = -0.717\,\text{V}$，$I_E = I_C/\alpha = 2.02\,\text{mA}$，$R_E = [-0.717 - (-15)]/2.02\,\text{mA} \approx 7.07\,\text{k}\Omega$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-example-ve-6-1" title="Video Example VE 6.1｜低壓 BJT 直流工作點設計" type="example" source="Sedra/Smith 8e p.324 (PDF 354), Video Example VE 6.1" topic="BJT 直流偏壓設計">

**題意整理：** 設計 Fig. VE6.1 電路以建立 $I_C = 0.2\,\text{mA}$ 且 $V_C = 0.5\,\text{V}$。已知電晶體在 $i_C = 1\,\text{mA}$ 時 $v_{BE} = 0.8\,\text{V}$，且 $\beta = 100$。（相關章末習題：Problem 6.34）

![Figure VE6.1](../assets/images/ch6-fig-ve6-1.png)

<template #solution>

請搭配課本 Fig. VE6.1（p.324）與官方解題影片分析。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-example-6-3" title="Example 6.3｜BJT 主動區、飽和邊界與深飽和偏壓" type="example" source="Sedra/Smith 8e p.331 (PDF 361), Example 6.3" topic="BJT 飽和模式">

**題意整理：** 在 Fig. 6.22 電路中（$\beta = 50$、$V_{CC} = 10\,\text{V}$、$R_C = 1\,\text{k}\Omega$、$R_B = 10\,\text{k}\Omega$），分別求使電晶體操作於下列條件所需的 $V_{BB}$：

(a) 主動模式且 $V_{CE} = 5\,\text{V}$。
(b) 飽和區邊界（$V_{CE} = 0.3\,\text{V}$）。
(c) 深度飽和（$V_{CE\text{sat}} \approx 0.2\,\text{V}$、$\beta_{\text{forced}} = 10$）。

![Figure 6.22](../assets/images/ch6-fig-6-22.png)

<template #solution>

(a) $I_C = (10-5)/1 = 5\,\text{mA}$，$I_B = 5/50 = 0.1\,\text{mA}$，$V_{BB} = 0.1(10) + 0.7 = 1.7\,\text{V}$。

(b) $I_C = (10-0.3)/1 = 9.7\,\text{mA}$，$I_B = 9.7/50 = 0.194\,\text{mA}$，$V_{BB} = 0.194(10) + 0.7 = 2.64\,\text{V}$。

(c) $I_C = (10-0.2)/1 = 9.8\,\text{mA}$，$I_B = 9.8/10 = 0.98\,\text{mA}$，$V_{BB} = 0.98(10) + 0.7 = 10.5\,\text{V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-example-6-4" title="Example 6.4｜npn 電路主動區完整直流分析" type="example" source="Sedra/Smith 8e p.334 (PDF 364), Example 6.4" topic="BJT 直流分析">

**題意整理：** 分析 Fig. 6.23(a) 電路（假設 $\beta = 100$，$|V_{BE}| = 0.7\,\text{V}$），求所有節點電壓與各支路電流。

![Figure 6.23](../assets/images/ch6-fig-6-23.png)

<template #solution>

基極由 $V_B = +4\,\text{V}$ 驅動，得 $V_E = +3.3\,\text{V}$、$I_E = 3.3\,\text{V}/3.3\,\text{k}\Omega = 1\,\text{mA}$。假設主動區：$I_C = 0.99\,\text{mA}$、$I_B = 0.01\,\text{mA}$、$V_C = 10 - 4.7(0.99) = +5.35\,\text{V}$。因 $V_C > V_B$，主動區成立。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-example-6-5" title="Example 6.5｜基極電壓升高後的飽和判斷" type="example" source="Sedra/Smith 8e p.336 (PDF 366), Example 6.5" topic="BJT 飽和模式">

**題意整理：** Fig. 6.24(a) 電路與 Fig. 6.23 相同，但基極電壓改為 $+6\,\text{V}$。已知電晶體最小 $\beta = 50$，求所有節點電壓與各支路電流。

![Figure 6.24](../assets/images/ch6-fig-6-24.png)

![Figure 6.23](../assets/images/ch6-fig-6-23.png)

<template #solution>

若假設主動區，得 $V_E = +5.3\,\text{V}$、$I_E = 1.6\,\text{mA}$，將使 $V_C = 10 - 1.6(4.7) = 2.48\,\text{V} < V_B$（矛盾）。故元件處於飽和區：$V_{CE\text{sat}} = 0.2\,\text{V}$，$V_C = V_E + 0.2 = +5.5\,\text{V}$，$I_C = (10-5.5)/4.7 = 0.96\,\text{mA}$，$I_B = I_E - I_C = 1.6 - 0.96 = 0.64\,\text{mA}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-example-6-6" title="Example 6.6｜截止模式 BJT 直流分析" type="example" source="Sedra/Smith 8e p.338 (PDF 368), Example 6.6" topic="BJT 截止模式">

**題意整理：** Fig. 6.25(a) 電路與 Example 6.4、6.5 相同，但基極電壓改為 $0\,\text{V}$。求所有節點電壓與各支路電流。

![Figure 6.25](../assets/images/ch6-fig-6-25.png)

<template #solution>

基極接地且射極經 $R_E$ 接地，BE 接面無法導通；集極經 $R_C$ 接正電源，CB 接面亦反偏。因此電晶體截止：$I_B = I_C = I_E = 0\,\text{mA}$、$V_E = 0\,\text{V}$、$V_C = +10\,\text{V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-example-ve-6-2" title="Video Example VE 6.2｜高 β BJT 不同基壓工作點分析" type="example" source="Sedra/Smith 8e p.339 (PDF 369), Video Example VE 6.2" topic="BJT 直流分析">

**題意整理：** Fig. VE6.2 中的電晶體具有極高的 $\beta$。分別求 $V_B = +2.0\,\text{V}$、$+1.7\,\text{V}$ 與 $0\,\text{V}$ 時的 $V_E$ 與 $V_C$。（相關章末習題：Problem 6.51）

![Figure VE6.2](../assets/images/ch6-fig-ve6-2.png)

<template #solution>

請搭配課本 Fig. VE6.2（p.339）與官方解題影片分析。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-example-6-7" title="Example 6.7｜pnp BJT 主動區直流分析" type="example" source="Sedra/Smith 8e p.339 (PDF 369), Example 6.7" topic="pnp BJT 直流分析">

**題意整理：** 分析 Fig. 6.26(a) 的 pnp 電晶體電路（射極經 $2\,\text{k}\Omega$ 接 $+10\,\text{V}$，基極接地，集極經 $1\,\text{k}\Omega$ 接 $-10\,\text{V}$），假設 $\beta = \infty$，求所有節點電壓與各支路電流。

![Figure 6.26](../assets/images/ch6-fig-6-26.png)

<template #solution>

BE 接面順偏故 $V_E = +0.7\,\text{V}$，$I_E = (10-0.7)/2 = 4.65\,\text{mA}$。假設主動區且 $\alpha \approx 1$：$I_C \approx 4.65\,\text{mA}$，$V_C = -10 + 4.65(1) = -5.35\,\text{V}$。CB 接面反偏 $5.35\,\text{V}$，主動區成立。（若取 $\beta = 100$ 估算基極電流，約 $I_B \approx 0.05\,\text{mA}$。）

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-example-ve-6-3" title="Video Example VE 6.3｜由單一量測值反推 BJT 參數" type="example" source="Sedra/Smith 8e p.341 (PDF 371), Video Example VE 6.3" topic="BJT 直流分析">

**題意整理：** 量測 Fig. VE6.3 電路的射極電壓為 $1.0\,\text{V}$。假設 $|V_{BE}| = 0.7\,\text{V}$，求 $V_B$、$I_R$、$I_E$、$I_C$、$V_C$、$\beta$ 與 $\alpha$。（相關章末習題：Problem 6.56）

![Figure VE6.3](../assets/images/ch6-fig-ve6-3.png)

<template #solution>

請搭配課本 Fig. VE6.3（p.341）與官方解題影片分析。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-example-6-8" title="Example 6.8｜固定基極電流偏壓及其 β 敏感度" type="example" source="Sedra/Smith 8e p.341 (PDF 371), Example 6.8" topic="BJT 偏壓穩定度">

**題意整理：** 分析 Fig. 6.27(a) 電路（假設 $\beta = 100$），求各節點電壓與支路電流，並評估此偏壓設計對 $\beta$ 變動的敏感度。

![Figure 6.27](../assets/images/ch6-fig-6-27.png)

<template #solution>

$I_B = (5-0.7)/100 = 0.043\,\text{mA}$。假設主動區：$I_C = 100(0.043) = 4.3\,\text{mA}$、$V_C = 10 - 4.3(2) = +1.4\,\text{V}$、$I_E = 101(0.043) = 4.343\,\text{mA}$。因 $V_C > V_B = 0.7\,\text{V}$，暫處主動區，但若 $\beta$ 再增加 $10\%$ 即會進入飽和區，屬對 $\beta$ 高度敏感的不良偏壓。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-example-6-9" title="Example 6.9｜飽和區 pnp 電晶體的精確求解" type="example" source="Sedra/Smith 8e p.343 (PDF 373), Example 6.9" topic="BJT 飽和模式">

**題意整理：** 分析 Fig. 6.28(a) 電路（最小 $\beta = 30$），求所有節點電壓與各支路電流。

![Figure 6.28](../assets/images/ch6-fig-6-28.png)

<template #solution>

快速估算顯示元件處於飽和區。設基極電壓為 $V_B$，則 $V_E = V_B + 0.7$、$V_C = V_E - 0.2 = V_B + 0.5$。利用 $I_E = I_B + I_C$ 列寫節點方程式解得 $V_B = 3.13\,\text{V}$、$V_E = 3.83\,\text{V}$、$V_C = 3.63\,\text{V}$；對應電流 $I_E = 1.17\,\text{mA}$、$I_C = 0.86\,\text{mA}$、$I_B = 0.31\,\text{mA}$。強制 $\beta_{\text{forced}} = I_C/I_B \approx 2.8 < 30$，確認處於飽和區。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-example-6-10" title="Example 6.10｜分壓偏壓 BJT 的戴維寧等效分析" type="example" source="Sedra/Smith 8e p.344 (PDF 374), Example 6.10" topic="BJT 直流偏壓">

**題意整理：** 分析 Fig. 6.29(a) 的分壓偏壓電路（假設 $\beta = 100$），求各節點電壓與支路電流。

![Figure 6.29](../assets/images/ch6-fig-6-29.png)

<template #solution>

對基極分壓電路取戴維寧等效：$V_{BB} = 15\times\frac{50}{100+50} = +5\,\text{V}$，$R_{BB} = 100\parallel 50 = 33.3\,\text{k}\Omega$。假設主動區：

$$
I_E = \frac{V_{BB}-V_{BE}}{R_E + R_{BB}/(\beta+1)} = \frac{5-0.7}{3 + 33.3/101} = 1.29\,\text{mA}
$$

故 $I_B = 1.29/101 = 0.0128\,\text{mA}$、$V_B = 0.7 + 1.29(3) = 4.57\,\text{V}$、$I_C = \alpha I_E = 1.28\,\text{mA}$、$V_C = 15 - 1.28(5) = +8.6\,\text{V}$，滿足主動區條件。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-example-6-11" title="Example 6.11｜雙級耦合 BJT 電路直流分析" type="example" source="Sedra/Smith 8e p.347 (PDF 377), Example 6.11" topic="多級 BJT 直流分析">

**題意整理：** Fig. 6.30(a) 電路在 Fig. 6.29(a) 的基礎上再串接第二級 pnp 電晶體 $Q_2$ 及其射極電阻 $R_{E2}$ 與集極電阻 $R_{C2}$。求所有節點電壓與各支路電流。

![Figure 6.30](../assets/images/ch6-fig-6-30.png)

![Figure 6.29](../assets/images/ch6-fig-6-29.png)

<template #solution>

先由第一級（同 Example 6.10）得 $V_{B1} = +4.57\,\text{V}$、$I_{E1} = 1.29\,\text{mA}$、$I_{B1} = 0.0128\,\text{mA}$、$I_{C1} = 1.28\,\text{mA}$。近似忽略 $I_{B2}$ 時 $V_{C1} \approx 15 - 1.28(5) = +8.6\,\text{V}$，接著據此推求 $Q_2$ 的射極電壓與電流並回代修正 $I_{B2}$。（完整數值步驟見課本 p.347–349。）

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-example-6-12" title="Example 6.12｜互補式 BJT 對偶電路導通判斷" type="example" source="Sedra/Smith 8e p.350 (PDF 380), Example 6.12" topic="互補式 BJT 電路">

**題意整理：** 分析 Fig. 6.31(a) 中包含一顆 npn ($Q_1$) 與一顆 pnp ($Q_2$) 的互補電路（假設 $\beta = 100$），求各節點電壓與各支路電流。

![Figure 6.31](../assets/images/ch6-fig-6-31.png)

<template #solution>

兩顆電晶體不可能同時導通。若假設 $Q_2$ 導通，其基極將為負電壓，導致 $10\,\text{k}\Omega$ 電阻電流流向矛盾；故 $Q_2$ 截止、$Q_1$ 導通且處於主動區（其基極由 $+5\,\text{V}$ 經電阻供電，電壓低於 $+5\,\text{V}$，CB 反偏）。詳細步驟見課本 Fig. 6.31(b)（p.350）。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-example-ve-6-4" title="Video Example VE 6.4｜互補式 BJT 電路輸入掃描分析" type="example" source="Sedra/Smith 8e p.351 (PDF 381), Video Example VE 6.4" topic="互補式 BJT 電路">

**題意整理：** Fig. VE6.4 電路中的 BJT 皆具有 $\beta = 50$。分別求輸入電壓 $v_I = 0\,\text{V}$、$+2\,\text{V}$、$-2.5\,\text{V}$ 與 $-5\,\text{V}$ 時的 $V_B$ 與 $V_E$。（相關章末習題：Problem 6.64）

![Figure VE6.4](../assets/images/ch6-fig-ve6-4.png)

<template #solution>

請搭配課本 Fig. VE6.4（p.351）與官方解題影片分析。

</template>
</PracticeCard>
