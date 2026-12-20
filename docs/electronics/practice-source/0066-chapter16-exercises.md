# 第十六章 章內練習（Exercises）

<PracticeProgress total="4" prefix="elec-ch16-exercise-" />

> 本頁依 Sedra & Smith《Microelectronic Circuits》第 8 版第十六章正文內 `EXERCISE` / `EXERCISES` 整理，收錄 4 道重點章內練習，提供繁體中文與英文雙語題幹。

<PracticeCard id="elec-ch16-exercise-D16-3" title="Exercise D16.3｜電阻負載反相器降低 $R_D$（調整 $W/L$）" type="exercise" source="Sedra/Smith 8e p.1133 (PDF 1163), Exercise D16.3" topic="數位邏輯反相器">

**中文題幹：** 為將 Example 16.2 中反相器所需的 $R_D$ 降至 $10\,\text{k}\Omega$，設計者決定維持 $V_x$ 不變而增大 $W/L$。求新的 $W/L$ 值、雜訊邊限是否改變，以及功率消耗變為多少。

**Original (EN):** Exercise D16.3 To reduce $R_D$ to $10\,\text{k}\Omega$ in Example 16.2 while keeping $V_x$ unchanged, the designer increases $W/L$. Find the new $W/L$, whether noise margins change, and the new power dissipation.

<template #solution>

**Ans.** $8.22$；不變；$48\,\mu\text{W}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch16-exercise-D16-4" title="Exercise D16.4｜電阻負載反相器降低 $R_D$（調整 $V_x$）" type="exercise" source="Sedra/Smith 8e p.1133 (PDF 1163), Exercise D16.4" topic="數位邏輯反相器">

**中文題幹：** 為將 Example 16.2 中反相器所需的 $R_D$ 降至 $10\,\text{k}\Omega$，設計者決定維持 $W/L$ 不變而改變 $V_x$。求新的 $V_x$ 值、雜訊邊限與功率消耗。

**Original (EN):** Exercise D16.4 To reduce $R_D$ to $10\,\text{k}\Omega$ in Example 16.2 while keeping $W/L$ unchanged, the designer changes $V_x$. Find the new $V_x$, noise margins, and power dissipation.

<template #solution>

**Ans.** $V_x = 0.12\,\text{V}$；$NM_L = 0.31\,\text{V}$、$NM_H = 0.20\,\text{V}$；$42\,\mu\text{W}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch16-exercise-16-5" title="Exercise 16.5｜0.13-µm CMOS 反相器靜態參數與不匹配切換電壓" type="exercise" source="Sedra/Smith 8e p.1143 (PDF 1173), Exercise 16.5" topic="CMOS 反相器">

**中文題幹：** 考慮 $0.13\text{-}\mu\text{m}$ 製程的 CMOS 反相器：$V_{DD} = 1.2\,\text{V}$、$V_{tn} = -V_{tp} = 0.4\,\text{V}$、$\mu_n/\mu_p = 4$、$\mu_n C_{ox} = 430\,\mu\text{A/V}^2$，且 $L = 0.13\,\mu\text{m}$、$(W/L)_n = 1.0$。(a) 求使 $V_M = 0.6\,\text{V}$ 的 $W_p$；(b) 對 (a) 的匹配情況求 $V_{OH}$、$V_{OL}$、$V_{IH}$、$V_{IL}$、$NM_H$ 與 $NM_L$；(c) 求兩種狀態下的輸出電阻；(d) 若 $(W/L)_p = (W/L)_n = 1.0$，求 $V_M$。

**Original (EN):** Exercise 16.5 For a $0.13\text{-}\mu\text{m}$ CMOS inverter ($V_{DD} = 1.2\,\text{V}$, $V_{tn} = -V_{tp} = 0.4\,\text{V}$, $\mu_n/\mu_p = 4$, $\mu_n C_{ox} = 430\,\mu\text{A/V}^2$, $L = 0.13\,\mu\text{m}$, $(W/L)_n = 1.0$): (a) find $W_p$ for $V_M = 0.6\,\text{V}$; (b) find $V_{OH}, V_{OL}, V_{IH}, V_{IL}, NM_H, NM_L$; (c) find output resistances in both states; (d) find $V_M$ when $(W/L)_p = (W/L)_n = 1.0$.

<template #solution>

**Ans.** (a) $0.52\,\mu\text{m}$；(b) $1.2\,\text{V}, 0\,\text{V}, 0.65\,\text{V}, 0.55\,\text{V}, 0.55\,\text{V}, 0.55\,\text{V}$；(c) $2.9\,\text{k}\Omega, 2.9\,\text{k}\Omega$；(d) $0.53\,\text{V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch16-exercise-D16-6" title="Exercise D16.6｜5-V CMOS 反相器尺寸與灌電流設計" type="exercise" source="Sedra/Smith 8e p.1143 (PDF 1173), Exercise D16.6" topic="CMOS 反相器">

**中文題幹：** 一 CMOS 反相器採用 $V_{DD} = 5\,\text{V}$、$V_{tn} = |V_{tp}| = 1\,\text{V}$、$\mu_n C_{ox} = 2\mu_p C_{ox} = 50\,\mu\text{A/V}^2$。求 $(W/L)_n$ 與 $(W/L)_p$ 使其滿足 $V_M = 2.5\,\text{V}$，且在 $v_I = V_{DD}$ 時能灌入 $0.2\,\text{mA}$ 電流而輸出電壓不超過 $0.2\,\text{V}$。

**Original (EN):** Exercise D16.6 A CMOS inverter uses $V_{DD} = 5\,\text{V}$, $V_{tn} = |V_{tp}| = 1\,\text{V}$, and $\mu_n C_{ox} = 2\mu_p C_{ox} = 50\,\mu\text{A/V}^2$. Find $(W/L)_n$ and $(W/L)_p$ so that $V_M = 2.5\,\text{V}$ and for $v_I = V_{DD}$ it sinks $0.2\,\text{mA}$ with $v_O \le 0.2\,\text{V}$.

<template #solution>

**Ans.** 由 $I_D = k_n [(V_{DD} - V_{tn})v_O - v_O^2/2]$ 得 $(W/L)_n = 5.13$、$(W/L)_p = 10.26$（詳解見課本 p.1143）。

</template>
</PracticeCard>
