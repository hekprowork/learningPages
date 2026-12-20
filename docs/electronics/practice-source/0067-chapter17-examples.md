# 第十七章 例題（Examples）

<PracticeProgress total="5" prefix="elec-ch17-example-" />

> 本頁依 Sedra & Smith《Microelectronic Circuits》第 8 版第十七章（Dynamic Characteristics of CMOS Digital Logic Circuits）整理，收錄正文例題（Examples 17.1–17.5），提供繁體中文與英文雙語題幹。

<PracticeCard id="elec-ch17-example-17-1" title="Example 17.1｜簡單反相器的傳播延遲計算" type="example" source="Sedra/Smith 8e p.1152 (PDF 1182), Example 17.1" topic="傳播延遲">

**中文題幹：** 對 Fig. 17.2(a) 的簡單反相器，在輸出節點與地之間接上電容 $C$。假設在 $t = 0$ 時輸入變低且電晶體瞬間截止，求 $v_o$ 上升至 $\frac{1}{2}(V_{OH} + V_{OL})$ 所需的低轉高傳播延遲 $t_{PLH}$，並代入 $R = 25\,\text{k}\Omega$ 與 $C = 8\,\text{fF}$ 計算。

**Original (EN):** Example 17.1 For the inverter in Fig. 17.2(a) with load capacitance $C$, assume input goes low at $t = 0$ and the transistor turns off instantaneously. Find $t_{PLH}$ for $v_o$ to reach $\frac{1}{2}(V_{OH} + V_{OL})$, and calculate it for $R = 25\,\text{k}\Omega$ and $C = 8\,\text{fF}$.

<template #solution>

$t_{PLH} = 0.69 RC = 0.69 \times 25\,\text{k}\Omega \times 8\,\text{fF} \approx 138\,\text{ps}$。詳解見課本 p.1152–1153。

</template>
</PracticeCard>

<PracticeCard id="elec-ch17-example-17-2" title="Example 17.2｜CMOS 反相器傳播延遲（平均電流法與等效電阻法）" type="example" source="Sedra/Smith 8e p.1159 (PDF 1189), Example 17.2" topic="傳播延遲">

**中文題幹：** 對 $65\text{-nm}$ 製程（$V_{DD} = 1.0\,\text{V}$、$V_{tn} = -V_{tp} = 0.35\,\text{V}$、$k'_n = 5.4 k'_p = 540\,\mu\text{A/V}^2$），一組 $(W/L)_n = 1.5$、$(W/L)_p = 3$、$C = 5\,\text{fF}$ 的反相器（在 $W/L = 1.5$ 時 $R_{\text{eff},N} = 8\,\text{k}\Omega$、$R_{\text{eff},P} = 24\,\text{k}\Omega$），分別以平均電流法與等效電阻法求 $t_{PLH}$、$t_{PHL}$ 與 $t_P$，並求當 $V_{DD}$ 降至 $0.8\,\text{V}$ 時 $t_P$ 變化的倍率。

**Original (EN):** Example 17.2 For a $65\text{-nm}$ CMOS inverter ($V_{DD} = 1.0\,\text{V}$, $V_{tn} = -V_{tp} = 0.35\,\text{V}$, $k'_n = 5.4k'_p = 540\,\mu\text{A/V}^2$, $(W/L)_n = 1.5$, $(W/L)_p = 3$, $C = 5\,\text{fF}$, $R_{\text{eff},N} = 8\,\text{k}\Omega$, $R_{\text{eff},P} = 24\,\text{k}\Omega$ at $W/L = 1.5$), find $t_{PLH}$, $t_{PHL}$, and $t_P$ using both average-current and equivalent-resistance methods, and find the change factor in $t_P$ at $V_{DD} = 0.8\,\text{V}$.

<template #solution>

詳解見課本 p.1159–1161。

</template>
</PracticeCard>

<PracticeCard id="elec-ch17-example-17-3" title="Example 17.3｜等效負載電容 $C$ 與傳播延遲計算" type="example" source="Sedra/Smith 8e p.1163 (PDF 1193), Example 17.3" topic="等效負載電容">

**中文題幹：** 考慮 $28\text{-nm}$ 製程的 CMOS 反相器：$C_{ox} = 34\,\text{fF/}\mu\text{m}^2$，在 $(W/L)_n = (W/L)_p = 1.0$ 時 $R_{\text{eff},N} = 15\,\text{k}\Omega$、$R_{\text{eff},P} = 20\,\text{k}\Omega$；兩電晶體尺寸皆為 $60\,\text{nm}/28\,\text{nm}$，重疊電容為 $0.4\,\text{fF/}\mu\text{m}$，汲極—體電容 $C_{dbn} = C_{dbp} = 0.03\,\text{fF}$，佈線電容 $C_w = 0.5\,\text{fF}$。求驅動另一相同反相器時的 $t_{PHL}$、$t_{PLH}$ 與 $t_P$。

**Original (EN):** Example 17.3 For a $28\text{-nm}$ CMOS inverter ($C_{ox} = 34\,\text{fF/}\mu\text{m}^2$, $R_{\text{eff},N} = 15\,\text{k}\Omega$ and $R_{\text{eff},P} = 20\,\text{k}\Omega$ at $W/L = 1$, $W/L = 60\,\text{nm}/28\,\text{nm}$ for both, overlap cap $0.4\,\text{fF/}\mu\text{m}$, $C_{dbn} = C_{dbp} = 0.03\,\text{fF}$, $C_w = 0.5\,\text{fF}$), find $t_{PHL}$, $t_{PLH}$, and $t_P$ when driving an identical inverter.

<template #solution>

詳解見課本 p.1163–1164。

</template>
</PracticeCard>

<PracticeCard id="elec-ch17-example-17-4" title="Example 17.4｜CMOS 複合邏輯閘電晶體尺寸設計" type="example" source="Sedra/Smith 8e p.1169 (PDF 1199), Example 17.4" topic="電晶體尺寸設計">

**中文題幹：** 為 Fig. 17.10 的 CMOS 邏輯電路指定各電晶體的 $W/L$ 比值。假設基本反相器的 $n = 2$、$p = 4$，通道長度為 $65\,\text{nm}$，並將所有寬度 $W$ 四捨五入至最接近的 $10\,\text{nm}$。

**Original (EN):** Example 17.4 Provide transistor $W/L$ ratios for Fig. 17.10 assuming basic inverter $n = 2$, $p = 4$, channel length $65\,\text{nm}$, rounding all $W$ values to the nearest $10\,\text{nm}$.

<template #solution>

詳解見課本 p.1169–1170。

</template>
</PracticeCard>

<PracticeCard id="elec-ch17-example-17-5" title="Example 17.5｜驅動大負載電容的反相器鏈（Inverter Chain）設計" type="example" source="Sedra/Smith 8e p.1173 (PDF 1203), Example 17.5" topic="反相器鏈設計">

**中文題幹：** 一組輸入電容 $C = 10\,\text{fF}$、等效輸出電阻 $R = 1\,\text{k}\Omega$ 的反相器須驅動 $C_L = 1\,\text{pF}$ 的負載電容。(a) 若直接連接至 $C_L$，延遲為何？(b) 若使用 Fig. 17.11(c) 的驅動鏈，應選多少級 $n$ 與尺寸放大倍率 $x$ 以最小化總延遲？最小總路徑延遲為何？

**Original (EN):** Example 17.5 An inverter ($C = 10\,\text{fF}$, $R = 1\,\text{k}\Omega$) must drive $C_L = 1\,\text{pF}$. (a) Find direct-drive delay. (b) Find optimal number of stages $n$, tapering factor $x$, and minimum total path delay for a driver chain.

<template #solution>

(a) $t_p = 0.69 C_L R = 0.69\,\text{ns}$；(b) 取 $x = e \approx 2.718$，得 $n = \ln(100) \approx 4.6$（取整為 $4$ 或 $5$ 級）。詳解見課本 p.1173–1174。

</template>
</PracticeCard>
