# 第十七章 章內練習（Exercises）

<PracticeProgress total="16" prefix="elec-ch17-exercise-" />

> 本頁依 Sedra & Smith《Microelectronic Circuits》第 8 版第十七章正文內 `EXERCISE` / `EXERCISES` 整理，收錄 16 道重點章內練習，提供繁體中文與英文雙語題幹。

<PracticeCard id="elec-ch17-exercise-17-1" title="Exercise 17.1｜定電流充電傳播延遲" type="exercise" source="Sedra/Smith 8e p.1153 (PDF 1183), Exercise 17.1" topic="傳播延遲">

**中文題幹：** 初始電壓為 $0$ 的電容 $C$ 以定電流源 $I$ 充電至 $V_{DD}$。求電容電壓達到 $V_{DD}/2$ 的時間 $t_{PLH}$；若 $C = 10\,\text{fF}$、$V_{DD} = 1.2\,\text{V}$，欲達成 $10\,\text{ps}$ 傳播延遲需要多大的電流 $I$？

**Original (EN):** Exercise 17.1 A capacitor $C$ initially at $0\,\text{V}$ is charged toward $V_{DD}$ by constant current $I$. Find $t_{PLH}$ to reach $V_{DD}/2$, and $I$ needed for $t_{PLH} = 10\,\text{ps}$ with $C = 10\,\text{fF}$ and $V_{DD} = 1.2\,\text{V}$.

<template #solution>

**Ans.** $t_{PLH} = C V_{DD} / (2I)$；$0.6\,\text{mA}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch17-exercise-17-2" title="Exercise 17.2｜互補開關反相器延遲時間" type="exercise" source="Sedra/Smith 8e p.1153 (PDF 1183), Exercise 17.2" topic="傳播延遲">

**中文題幹：** 對 Fig. 16.18(a) 的反相器，設上拉開關導通電阻為 $20\,\text{k}\Omega$、下拉開關導通電阻為 $10\,\text{k}\Omega$，輸出電容 $C = 10\,\text{fF}$。求 $t_{PLH}$、$t_{PHL}$ 與 $t_P$。

**Original (EN):** Exercise 17.2 For Fig. 16.18(a) with $R_{on,\text{PU}} = 20\,\text{k}\Omega$, $R_{on,\text{PD}} = 10\,\text{k}\Omega$, and $C = 10\,\text{fF}$, find $t_{PLH}$, $t_{PHL}$, and $t_P$.

<template #solution>

**Ans.** $138\,\text{ps}$；$69\,\text{ps}$；$104\,\text{ps}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch17-exercise-17-3" title="Exercise 17.3｜RC 放電下降時間計算" type="exercise" source="Sedra/Smith 8e p.1154 (PDF 1184), Exercise 17.3" topic="傳播延遲">

**中文題幹：** 電容 $C = 100\,\text{fF}$ 經由電阻 $R = 2\,\text{k}\Omega$ 從 $V_{DD}$ 放電至 $0$。求電容電壓的下降時間 $t_f$。

**Original (EN):** Exercise 17.3 A capacitor $C = 100\,\text{fF}$ is discharged from $V_{DD}$ to $0$ through $R = 2\,\text{k}\Omega$. Find the fall time $t_f$.

<template #solution>

**Ans.** $t_f \approx 2.2 CR = 0.44\,\text{ns}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch17-exercise-17-4" title="Exercise 17.4｜0.18-µm CMOS 反相器傳播延遲（平均電流法）" type="exercise" source="Sedra/Smith 8e p.1161 (PDF 1191), Exercise 17.4" topic="傳播延遲">

**中文題幹：** 對 $0.18\text{-}\mu\text{m}$ 製程的 CMOS 反相器（$V_{DD} = 1.8\,\text{V}$、$V_{tn} = -V_{tp} = 0.5\,\text{V}$、$k'_n = 4k'_p = 300\,\mu\text{A/V}^2$、$(W/L)_n = 1.5$、$(W/L)_p = 3$、$C = 10\,\text{fF}$），使用平均電流法求 $t_{PHL}$、$t_{PLH}$ 與 $t_P$。

**Original (EN):** Exercise 17.4 For a $0.18\text{-}\mu\text{m}$ CMOS inverter ($V_{DD} = 1.8\,\text{V}$, $V_{tn} = -V_{tp} = 0.5\,\text{V}$, $k'_n = 4k'_p = 300\,\mu\text{A/V}^2$, $(W/L)_n = 1.5$, $(W/L)_p = 3$, $C = 10\,\text{fF}$), find $t_{PHL}$, $t_{PLH}$, and $t_P$ using average currents.

<template #solution>

**Ans.** $24.8\,\text{ps}$；$49.6\,\text{ps}$；$37.2\,\text{ps}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch17-exercise-D17-5" title="Exercise D17.5｜等效電阻法反推反相器尺寸" type="exercise" source="Sedra/Smith 8e p.1161 (PDF 1191), Exercise D17.5" topic="傳播延遲">

**中文題幹：** 對 $0.13\text{-}\mu\text{m}$ 製程（$R_{\text{eff},N} = 12.5\,\text{k}\Omega$、$R_{\text{eff},P} = 30\,\text{k}\Omega$ at $W_{\text{eff}}/L_{\text{eff}} = 1$），使用等效電阻法求使 $C = 20\,\text{fF}$ 時 $t_{PLH} = t_{PHL} = 50\,\text{ps}$ 所需的 $(W/L)_n$ 與 $(W/L)_p$。

**Original (EN):** Exercise D17.5 For a $0.13\text{-}\mu\text{m}$ process ($R_{\text{eff},N} = 12.5\,\text{k}\Omega$, $R_{\text{eff},P} = 30\,\text{k}\Omega$ at $W_{\text{eff}}/L_{\text{eff}} = 1$), find $(W/L)_n$ and $(W/L)_p$ so that $t_{PLH} = t_{PHL} = 50\,\text{ps}$ for $C = 20\,\text{fF}$.

<template #solution>

**Ans.** $3.5$；$8.3$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch17-exercise-17-6" title="Exercise 17.6｜外加 10-fF 負載後的延遲" type="exercise" source="Sedra/Smith 8e p.1164 (PDF 1194), Exercise 17.6" topic="等效負載電容">

**中文題幹：** 考慮 Example 17.3 的反相器在輸出端額外加上 $10\,\text{fF}$ 負載電容，求新的傳播延遲。

**Original (EN):** Exercise 17.6 Consider the inverter in Example 17.3 loaded with an additional $10\text{-fF}$ capacitance. Find the new propagation delay.

<template #solution>

**Ans.** $61.2\,\text{ps}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch17-exercise-17-7" title="Exercise 17.7｜FO4 扇出負載總電容與延遲" type="exercise" source="Sedra/Smith 8e p.1164 (PDF 1194), Exercise 17.7" topic="等效負載電容">

**中文題幹：** 對 Example 17.3 的反相器（含 $C_w = 0.5\,\text{fF}$），若改為驅動四個相同的反相器（FO4），求總負載電容 $C$ 與傳播延遲 $t_P$。

**Original (EN):** Exercise 17.7 For the inverter in Example 17.3 (with $C_w = 0.5\,\text{fF}$) driving four identical inverters (FO4), find total capacitance $C$ and $t_P$.

<template #solution>

**Ans.** $1.496\,\text{fF}$；$8.43\,\text{ps}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch17-exercise-17-8" title="Exercise 17.8｜內含與外加電容分解及尺寸縮放" type="exercise" source="Sedra/Smith 8e p.1166 (PDF 1196), Exercise 17.8" topic="電晶體尺寸設計">

**中文題幹：** 對 Example 17.3 分析的反相器：(a) 求 $C$ 的內含（intrinsic）與外加（extrinsic）分量；(b) 欲使 $t_P$ 的外加部分減半，$(W/L)_n$ 與 $(W/L)_p$ 須放大幾倍？(c) 估計新的 $t_P$；(d) 面積增加為幾倍？

**Original (EN):** Exercise 17.8 For the inverter in Example 17.3: (a) find intrinsic and extrinsic parts of $C$; (b) factor to increase $(W/L)_n, (W/L)_p$ to halve extrinsic $t_P$; (c) estimate new $t_P$; (d) area increase factor.

<template #solution>

**Ans.** (a) $0.156\,\text{fF}$、$0.71\,\text{fF}$；(b) $2$ 倍；(c) $2.88\,\text{ps}$；(d) $2$ 倍。

</template>
</PracticeCard>

<PracticeCard id="elec-ch17-exercise-17-9" title="Exercise 17.9｜四輸入 NOR 與 NAND 電晶體尺寸與相對面積" type="exercise" source="Sedra/Smith 8e p.1171 (PDF 1201), Exercise 17.9" topic="電晶體尺寸設計">

**中文題幹：** 對 $L = 0.18\,\mu\text{m}$、$n = 1.5$、$p = 3$ 的製程，求 (a) 四輸入 NOR 與 (b) 四輸入 NAND 中所有電晶體的尺寸，並求兩邏輯閘的相對面積比。

**Original (EN):** Exercise 17.9 For $L = 0.18\,\mu\text{m}$, $n = 1.5$, $p = 3$, give sizes of all transistors in (a) 4-input NOR and (b) 4-input NAND, plus relative area ratio.

<template #solution>

**Ans.** (a) NMOS：$0.27/0.18$，PMOS：$2.16/0.18$；(b) NMOS：$1.08/0.18$，PMOS：$0.54/0.18$；$\text{NOR}/\text{NAND} = 1.5$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch17-exercise-17-10" title="Exercise 17.10｜四輸入 NAND 充放電最大最小電流比" type="exercise" source="Sedra/Smith 8e p.1171 (PDF 1201), Exercise 17.10" topic="電晶體尺寸設計">

**中文題幹：** 對 Exercise 17.9 縮放後的四輸入 NAND 閘，求 (a) 對負載電容充電與 (b) 放電時可用最大電流對最小電流的比值。

**Original (EN):** Exercise 17.10 For the scaled 4-input NAND gate in Exercise 17.9, find the ratio of maximum to minimum current available to (a) charge and (b) discharge a load capacitance.

<template #solution>

**Ans.** (a) $4$；(b) $1$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch17-exercise-17-11" title="Exercise 17.11｜1-GHz 動態功耗計算" type="exercise" source="Sedra/Smith 8e p.1177 (PDF 1207), Exercise 17.11" topic="動態功率消耗">

**中文題幹：** 求 Example 17.3 反相器在 $1\,\text{GHz}$ 頻率操作時的動態功耗（$C = 0.866\,\text{fF}$、$V_{DD} = 0.9\,\text{V}$）。

**Original (EN):** Exercise 17.11 Find the dynamic power dissipation of the inverter in Example 17.3 at $1\,\text{GHz}$ ($C = 0.866\,\text{fF}$, $V_{DD} = 0.9\,\text{V}$).

<template #solution>

**Ans.** $0.70\,\mu\text{W}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch17-exercise-17-12" title="Exercise 17.12｜250-MHz 動態功耗計算" type="exercise" source="Sedra/Smith 8e p.1177 (PDF 1207), Exercise 17.12" topic="動態功率消耗">

**中文題幹：** 一 CMOS 反相器由 $1.2\,\text{V}$ 電源供電，負載電容為 $80\,\text{fF}$，切換頻率為 $250\,\text{MHz}$。求動態功耗。

**Original (EN):** Exercise 17.12 Find the dynamic power dissipation of a CMOS inverter with $V_{DD} = 1.2\,\text{V}$, $C = 80\,\text{fF}$, switching at $250\,\text{MHz}$.

<template #solution>

**Ans.** $28.8\,\mu\text{W}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch17-exercise-17-13" title="Exercise 17.13｜製程微縮對動態功耗的影響" type="exercise" source="Sedra/Smith 8e p.1177 (PDF 1207), Exercise 17.13" topic="動態功率消耗">

**中文題幹：** 一反相器由 $0.5\text{-}\mu\text{m}$ 製程微縮至 $0.13\text{-}\mu\text{m}$ 製程，假設電容 $C$ 與最小特徵尺寸成正比縮小且 $V_{DD}$ 由 $5\,\text{V}$ 降至 $1.2\,\text{V}$，切換頻率 $f$ 維持不變。求動態功耗降低的倍率。

**Original (EN):** Exercise 17.13 An inverter shrinks from $0.5\text{-}\mu\text{m}$ to $0.13\text{-}\mu\text{m}$ ($C \propto L$, $V_{DD}$ from $5\,\text{V}$ to $1.2\,\text{V}$, $f$ constant). By what factor does dynamic power decrease?

<template #solution>

**Ans.** $66.8$ 倍。

</template>
</PracticeCard>

<PracticeCard id="elec-ch17-exercise-17-14" title="Exercise 17.14｜功率延遲乘積 PDP 與能量延遲乘積 EDP" type="exercise" source="Sedra/Smith 8e p.1179 (PDF 1209), Exercise 17.14" topic="動態功率消耗">

**中文題幹：** 對 Example 17.3 的反相器（$C = 0.866\,\text{fF}$、$V_{DD} = 0.9\,\text{V}$、$t_P = 4.88\,\text{ps}$），求理論最高操作頻率下的功率延遲乘積 $\text{PDP}$ 與能量延遲乘積 $\text{EDP}$。

**Original (EN):** Exercise 17.14 For Example 17.3 ($C = 0.866\,\text{fF}$, $V_{DD} = 0.9\,\text{V}$, $t_P = 4.88\,\text{ps}$), find $\text{PDP}$ and $\text{EDP}$ at maximum theoretical operating frequency.

<template #solution>

**Ans.** $0.35\,\text{fJ}$；$1.7 \times 10^{-27}\,\text{J}\cdot\text{s}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch17-exercise-17-15" title="Exercise 17.15｜理想微縮下的 PDP 變化" type="exercise" source="Sedra/Smith 8e p.1181 (PDF 1211), Exercise 17.15" topic="製程微縮">

**中文題幹：** 若反相器由 $0.25\text{-}\mu\text{m}$ 製程改以 $0.13\text{-}\mu\text{m}$ 製程製作（假設縮放因子 $S = 2$），求功率延遲乘積 $\text{PDP}$ 變化的倍率。

**Original (EN):** Exercise 17.15 By what factor does PDP change when moving from $0.25\text{-}\mu\text{m}$ to $0.13\text{-}\mu\text{m}$ technology with scaling factor $S = 2$?

<template #solution>

**Ans.** PDP 降低為原來的 $1/8$（減少 $8$ 倍）。

</template>
</PracticeCard>

<PracticeCard id="elec-ch17-exercise-17-16" title="Exercise 17.16｜固定 $V_{DD}$ 與 $V_t$ 縮放時的影響" type="exercise" source="Sedra/Smith 8e p.1181 (PDF 1211), Exercise 17.16" topic="製程微縮">

**中文題幹：** 若微縮過程中維持 $V_{DD}$ 與 $V_t$ 不變，Table 17.1 中哪些項目會改變？並說明其新的縮放比例。

**Original (EN):** Exercise 17.16 If $V_{DD}$ and $V_t$ are kept constant during scaling, which entries in Table 17.1 change and to what values?

<template #solution>

**Ans.** $t_P$ 變為 $1/S$ 縮放；每次切換能量僅變為 $1/S$；$P_{\text{dyn}}$ 變為 $S$；功率密度變為 $S^3$（主要瓶頸）。

</template>
</PracticeCard>
