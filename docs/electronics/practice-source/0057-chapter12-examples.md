# 第十二章 例題（Examples）

<PracticeProgress total="5" prefix="elec-ch12-example-" />

> 本頁依 Sedra & Smith《Microelectronic Circuits》第 8 版第十二章（Output Stages and Power Amplifiers）整理，收錄正文例題（Examples 12.1、12.3–12.6），提供繁體中文與英文雙語題幹。

<PracticeCard id="elec-ch12-example-12-1" title="Example 12.1｜A 類射極跟隨器轉移特性與失真" type="example" source="Sedra/Smith 8e p.892 (PDF 922), Example 12.1" topic="A 類輸出級">

**中文題幹：** 探討 Fig. 12.3 射極跟隨器的轉移特性（Fig. 12.4）中，因 $v_{BE1}$ 隨 $i_{E1}$ 變化造成的斜率改變與線性失真。

**Original (EN):** Example 12.1 Any change in the slope of the emitter follower's transfer characteristic (Fig. 12.4) results in distortion. Analyze the transfer characteristic and distortion of the Class A emitter follower in Fig. 12.3.

<template #solution>

詳解見課本 p.892–893。

</template>
</PracticeCard>

<PracticeCard id="elec-ch12-example-12-3" title="Example 12.3｜B 類輸出級功率與效率設計" type="example" source="Sedra/Smith 8e p.900 (PDF 930), Example 12.3" topic="B 類輸出級">

**中文題幹：** 設計一組 B 類輸出級以對 $8\,\Omega$ 負載提供 $20\,\text{W}$ 平均功率，並選擇電源電壓 $V_{CC}$ 比輸出峰值電壓高約 $5\,\text{V}$ 以避免電晶體飽和與非線性失真。求所需的電源電壓、各電源抽取的峰值電流、總電源功率、功率轉換效率與每顆電晶體須能安全耗散的最大功率。

**Original (EN):** Example 12.3 Design a class B output stage to deliver $20\,\text{W}$ average power to an $8\text{-}\Omega$ load, choosing $V_{CC}$ about $5\,\text{V}$ above peak output voltage. Find $V_{CC}$, peak supply current, total supply power, power-conversion efficiency, and maximum transistor dissipation.

<template #solution>

詳解見課本 p.900–901。

</template>
</PracticeCard>

<PracticeCard id="elec-ch12-example-12-4" title="Example 12.4｜AB 類輸出級轉移特性分析" type="example" source="Sedra/Smith 8e p.905 (PDF 935), Example 12.4" topic="AB 類輸出級">

**中文題幹：** 探討 Fig. 12.10 AB 類電路的轉移特性 $v_o$ 對 $v_i$：$V_{CC} = 15\,\text{V}$、$I_Q = 2\,\text{mA}$、$R_L = 100\,\Omega$，$Q_N$ 與 $Q_P$ 匹配且 $I_S = 10^{-13}\,\text{A}$。先求所需的偏壓電壓 $V_{BB}$，再求 $v_o \in [-10\,\text{V}, +10\,\text{V}]$ 範圍內的轉移特性。

**Original (EN):** Example 12.4 Explore the transfer characteristic $v_o$ vs. $v_i$ of the class AB circuit (Fig. 12.10) with $V_{CC} = 15\,\text{V}$, $I_Q = 2\,\text{mA}$, $R_L = 100\,\Omega$, matched $Q_N, Q_P$ with $I_S = 10^{-13}\,\text{A}$. Find $V_{BB}$ and the transfer characteristic for $v_o$ from $-10\,\text{V}$ to $+10\,\text{V}$.

<template #solution>

詳解見課本 p.905–906。

</template>
</PracticeCard>

<PracticeCard id="elec-ch12-example-12-5" title="Example 12.5｜二極體偏壓 AB 類輸出級靜態電流與功耗" type="example" source="Sedra/Smith 8e p.908 (PDF 938), Example 12.5" topic="AB 類輸出級">

**中文題幹：** 對 AB 類輸出級，設 $V_{CC} = 15\,\text{V}$、$R_L = 100\,\Omega$、最大正弦輸出振幅 $10\,\text{V}$，$Q_N$ 與 $Q_P$ 匹配（$I_S = 10^{-13}\,\text{A}$、$\beta = 50$），偏壓二極體面積為輸出元件的三分之一。求確保二極體任何時刻至少有 $1\,\text{mA}$ 電流所需的 $I_{\text{BIAS}}$，以及靜態電流與輸出電晶體靜態功耗。

**Original (EN):** Example 12.5 For a class AB output stage with $V_{CC} = 15\,\text{V}$, $R_L = 100\,\Omega$, peak output $10\,\text{V}$, matched $Q_N, Q_P$ ($I_S = 10^{-13}\,\text{A}$, $\beta = 50$), and biasing diodes with $1/3$ area of output devices, find $I_{\text{BIAS}}$ for $\ge 1\,\text{mA}$ diode current at all times, quiescent current, and quiescent dissipation.

<template #solution>

詳解見課本 p.908–909。

</template>
</PracticeCard>

<PracticeCard id="elec-ch12-example-12-6" title="Example 12.6｜使用 $V_{BE}$ 倍增器偏壓的 AB 類輸出級設計" type="example" source="Sedra/Smith 8e p.911 (PDF 941), Example 12.6" topic="AB 類輸出級">

**中文題幹：** 改用 $V_{BE}$ 倍增器偏壓來重新設計 Example 12.5 的輸出級。使用 $I_S = 10^{-14}\,\text{A}$ 的小幾何尺寸電晶體 $Q_1$，並設計靜態電流 $I_Q = 2\,\text{mA}$。

**Original (EN):** Example 12.6 Redesign the output stage of Example 12.5 using a $V_{BE}$ multiplier with $I_S = 10^{-14}\,\text{A}$ for $Q_1$ and quiescent current $I_Q = 2\,\text{mA}$.

<template #solution>

因正峰值輸出電流為 $100\,\text{mA}$，$Q_N$ 基極電流最大約 $2\,\text{mA}$，故選 $I_{\text{BIAS}} = 3\,\text{mA}$。詳解見課本 p.911–912。

</template>
</PracticeCard>
