---
title: Chapter 6 BJT 章內練習題
description: 雙極性電晶體 20 題自編短練習
---

# Chapter 6 章內練習題：雙極性電晶體

<PracticeCard type="exercise" id="elec-ch6-exercise-6-1" title="由端點電位辨識 NPN 主動區" source="自編練習 · Chapter 6" topic="BJT 工作區域">

一顆 NPN 電晶體的三端電位分別為 $V_E=0.2\,\mathrm{V}$、$V_B=0.9\,\mathrm{V}$、$V_C=2.4\,\mathrm{V}$。取導通的基射接面壓降為 $0.7\,\mathrm{V}$。判斷兩個 PN 接面的偏壓狀態，並指出元件的工作區域。

<template #solution>

$V_{BE}=V_B-V_E=0.7\,\mathrm{V}$，基射接面順向偏壓；$V_{BC}=V_B-V_C=-1.5\,\mathrm{V}$，基集接面反向偏壓。因此電晶體處於順向主動區。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch6-exercise-6-2" title="由射極與基極電流求增益" source="自編練習 · Chapter 6" topic="BJT 電流增益">

一顆操作於主動區的 NPN 電晶體，其射極流出 $I_E=1.25\,\mathrm{mA}$，基極流入 $I_B=25\,\mu\mathrm A$。求流入集極的電流 $I_C$，以及共基極電流增益 $\alpha$ 和共射極電流增益 $\beta$。

<template #solution>

$I_C=I_E-I_B=1.225\,\mathrm{mA}$。故 $\alpha=I_C/I_E=0.98$，$\beta=I_C/I_B=49$。回代可得 $1.225\,\mathrm{mA}+0.025\,\mathrm{mA}=1.25\,\mathrm{mA}$。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch6-exercise-6-3" title="由集極電流與 beta 反推端點電流" source="自編練習 · Chapter 6" topic="BJT 電流增益">

某 NPN 在順向主動區的電流增益為 $\beta=79$，集極電流為 $I_C=1.58\,\mathrm{mA}$。求基極與射極電流的大小。

<template #solution>

$I_B=I_C/\beta=20\,\mu\mathrm A$，$I_E=I_C+I_B=1.60\,\mathrm{mA}$。驗算 $79I_B=1.58\,\mathrm{mA}$。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch6-exercise-6-4" title="PNP 的電壓極性與電流方向" source="自編練習 · Chapter 6" topic="BJT 工作區域">

某 PNP 電晶體的射極、基極、集極電位分別為 $4.8\,\mathrm{V}$、$4.1\,\mathrm{V}$、$2.2\,\mathrm{V}$。假設基射接面導通壓降的大小為 $0.7\,\mathrm{V}$，判斷工作區域，並說明傳統電流在三個端點係流入還是流出。

<template #solution>

$V_{EB}=4.8-4.1=0.7\,\mathrm{V}$，射基接面順向導通；$V_{CB}=2.2-4.1=-1.9\,\mathrm{V}$，集基接面反向偏壓。處於順向主動區。傳統電流從射極流入，從集極及基極流出。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch6-exercise-6-5" title="電流增幅與基射電壓增量" source="自編練習 · Chapter 6" topic="BJT 指數特性">

保持溫度與集射電壓不變，某 NPN 在 $V_{BE}=0.66\,\mathrm{V}$ 時的集極電流為 $0.4\,\mathrm{mA}$。取熱電壓 $V_T=26\,\mathrm{mV}$ 並採用 $I_C=I_Se^{V_{BE}/V_T}$。若希望電流提高至 $1.6\,\mathrm{mA}$，應將 $V_{BE}$ 調整為多少？

<template #solution>

$\Delta V_{BE}=V_T\ln(1.6/0.4)=26\ln 4\,\mathrm{mV}\approx36.04\,\mathrm{mV}$，故 $V_{BE}\approx0.696\,\mathrm{V}$。回代兩指數電流之比 $e^{\Delta V_{BE}/V_T}=4$。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch6-exercise-6-6" title="由指數模型反求尺度電流" source="自編練習 · Chapter 6" topic="BJT 指數特性">

某 NPN 操作於主動區，當 $V_{BE}=0.65\,\mathrm{V}$ 時測得 $I_C=0.8\,\mathrm{mA}$。若 $V_T=26\,\mathrm{mV}$ 且忽略 Early 效應，以 $I_C=I_Se^{V_{BE}/V_T}$ 估算尺度電流 $I_S$。

<template #solution>

$I_S=I_Ce^{-V_{BE}/V_T}=0.8\times10^{-3}e^{-25}\,\mathrm{A}\approx1.11\times10^{-14}\,\mathrm{A}$。回代得約 $0.8\,\mathrm{mA}$。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch6-exercise-6-7" title="尺度電流不同的電晶體" source="自編練習 · Chapter 6" topic="BJT 指數特性">

兩顆 NPN 在相同溫度、相同 $V_{BE}$ 下均處於主動區。電晶體 $Q_2$ 的尺度電流是 $Q_1$ 的 $2.5$ 倍，且忽略 Early 效應。若 $Q_1$ 的集極電流是 $0.6\,\mathrm{mA}$，求 $Q_2$ 的集極電流。

<template #solution>

由 $I_C=I_Se^{V_{BE}/V_T}$，在固定 $V_{BE}$ 及 $V_T$ 下，集極電流與尺度電流成正比。故 $I_{C2}=2.5I_{C1}=1.5\,\mathrm{mA}$。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch6-exercise-6-8" title="集射電壓改變時的 Early 效應" source="自編練習 · Chapter 6" topic="Early 效應">

某 NPN 在固定 $V_{BE}$ 下的集極電流模型為 $I_C=I_0(1+V_{CE}/V_A)$，其中 $I_0$ 為常數、$V_A=60\,\mathrm{V}$。當 $V_{CE}=2\,\mathrm{V}$ 時，量得 $I_C=1.24\,\mathrm{mA}$。若 $V_{CE}$ 提高至 $8\,\mathrm{V}$ 且元件仍在主動區，求新電流。

<template #solution>

$I_0=1.24/(1+2/60)\,\mathrm{mA}=1.2\,\mathrm{mA}$。新電流為 $1.2(1+8/60)\,\mathrm{mA}=1.36\,\mathrm{mA}$。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch6-exercise-6-9" title="由 Early 電壓估算輸出電阻" source="自編練習 · Chapter 6" topic="Early 效應">

一顆主動區 BJT 的 Early 電壓為 $84\,\mathrm{V}$，集極直流偏壓電流為 $2.4\,\mathrm{mA}$。假設集射電壓相對於 Early 電壓很小，求近似的輸出電阻 $r_o$。

<template #solution>

使用 $r_o\simeq V_A/I_C$ 得 $r_o\simeq84/(2.4\times10^{-3})\,\Omega=35\,\mathrm{k\Omega}$。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch6-exercise-6-10" title="截止時的集極電位" source="自編練習 · Chapter 6" topic="BJT 截止區">

NPN 的射極接地、集極經 $R_C=3.3\,\mathrm{k\Omega}$ 接至 $+7\,\mathrm{V}$ 電源，基極經 $R_B=27\,\mathrm{k\Omega}$ 接地。採用忽略漏電流的常壓降模型，求 $I_B$、$I_C$ 與 $V_{CE}$。

<template #solution>

$V_B=V_E=0$，基射接面未導通，基集接面反向偏壓，所以 $I_B=I_C=0$。$V_{CE}=7\,\mathrm{V}-I_CR_C=7\,\mathrm{V}$，集極電阻無電壓降。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch6-exercise-6-11" title="固定基極電流的 NPN 偏壓" source="自編練習 · Chapter 6" topic="BJT 直流偏壓">

NPN 的射極接地，基極透過 $130\,\mathrm{k\Omega}$ 電阻接至 $+3.3\,\mathrm{V}$，集極透過 $2\,\mathrm{k\Omega}$ 電阻接至 $+9\,\mathrm{V}$。取 $V_{BE}=0.7\,\mathrm{V}$、$\beta=75$。求 $I_B$、$I_C$、$V_C$ 並確認工作區域。

<template #solution>

先假設主動區：$I_B=(3.3-0.7)/130\,\mathrm{mA}=20\,\mu\mathrm A$，$I_C=75I_B=1.5\,\mathrm{mA}$。$V_C=9-1.5\times2=6\,\mathrm{V}$，高於 $V_B=0.7\,\mathrm{V}$，因此假設成立。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch6-exercise-6-12" title="依指定集極電位選擇集極電阻" source="自編練習 · Chapter 6" topic="BJT 偏壓設計">

某 NPN 射極接地，基極電流源向基極送入 $30\,\mu\mathrm A$，集極經 $R_C$ 接到 $+8.4\,\mathrm{V}$。已知 $\beta=60$、$V_{BE}=0.7\,\mathrm{V}$。希望集極電位為 $4.8\,\mathrm{V}$，求 $R_C$ 並確認主動區條件。

<template #solution>

$I_C=\beta I_B=1.8\,\mathrm{mA}$，所以 $R_C=(8.4-4.8)/1.8\,\mathrm{k\Omega}=2\,\mathrm{k\Omega}$。$V_C=4.8\,\mathrm{V}>V_B$，主動區成立；回代 $8.4-1.8\times2=4.8$。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch6-exercise-6-13" title="檢查 NPN 開關是否飽和" source="自編練習 · Chapter 6" topic="BJT 飽和區">

某 NPN 開關的射極接地，基極經 $8\,\mathrm{k\Omega}$ 接至 $+4.7\,\mathrm{V}$ 控制電壓，集極經 $1\,\mathrm{k\Omega}$ 接至 $+6.2\,\mathrm{V}$。取導通時 $V_{BE}=0.7\,\mathrm{V}$、$V_{CE(sat)}=0.2\,\mathrm{V}$，主動區增益為 $\beta=70$。求工作區域、集極電流及強迫增益 $\beta_{\mathrm{forced}}=I_C/I_B$。

<template #solution>

$I_B=(4.7-0.7)/8\,\mathrm{mA}=0.5\,\mathrm{mA}$。若在主動區，$I_C$ 將為 $35\,\mathrm{mA}$，超過電阻負載允許的電流。因此取飽和模型，$I_C=(6.2-0.2)/1\,\mathrm{mA}=6\,\mathrm{mA}$，$\beta_{\mathrm{forced}}=12<70$，飽和假設一致。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch6-exercise-6-14" title="依強迫 beta 設計基極電阻" source="自編練習 · Chapter 6" topic="BJT 開關設計">

NPN 的射極接地，集極負載為 $500\,\Omega$ 並連接至 $+4.2\,\mathrm{V}$ 電源。基極透過可選擇的 $R_B$ 連接至 $+3.7\,\mathrm{V}$ 控制端。若飽和壓降取 $V_{CE(sat)}=0.2\,\mathrm{V}$、$V_{BE}=0.7\,\mathrm{V}$，且設計強迫增益為 $8$，求 $R_B$。

<template #solution>

$I_C=(4.2-0.2)/500\,\mathrm{A}=8\,\mathrm{mA}$，需要 $I_B=I_C/8=1\,\mathrm{mA}$。因此 $R_B=(3.7-0.7)/1\,\mathrm{k\Omega}=3\,\mathrm{k\Omega}$，回代可得 $I_C/I_B=8$。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch6-exercise-6-15" title="固定基極電位與射極電阻" source="自編練習 · Chapter 6" topic="BJT 直流偏壓">

NPN 的基極由理想電源固定於 $1.9\,\mathrm{V}$，射極經 $600\,\Omega$ 電阻接地，集極經 $1\,\mathrm{k\Omega}$ 電阻接至 $+6\,\mathrm{V}$。取 $V_{BE}=0.7\,\mathrm{V}$、$\beta=49$。求射極電位、集極電流與集極電位，並確認元件是否處於主動區。

<template #solution>

$V_E=1.9-0.7=1.2\,\mathrm{V}$，$I_E=1.2/600\,\mathrm A=2\,\mathrm{mA}$。$\alpha=49/50$，故 $I_C=1.96\,\mathrm{mA}$，$V_C=6-1.96\times1=4.04\,\mathrm{V}$。$V_C>V_B$，主動區成立；$I_E-I_C=40\,\mu\mathrm A=I_C/49$。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch6-exercise-6-16" title="PNP 的射極電阻偏壓" source="自編練習 · Chapter 6" topic="BJT 直流偏壓">

某 PNP 的基極固定於 $3.6\,\mathrm{V}$；射極經 $800\,\Omega$ 電阻連接至 $+5.5\,\mathrm{V}$，集極經 $1.5\,\mathrm{k\Omega}$ 電阻接地。已知 $V_{EB}=0.7\,\mathrm{V}$、$\beta=74$。求 $V_E$、集極電流的大小及 $V_C$，並檢查工作區域。

<template #solution>

$V_E=3.6+0.7=4.3\,\mathrm{V}$，流入射極的電流為 $(5.5-4.3)/800\,\mathrm A=1.5\,\mathrm{mA}$。流出集極的電流為 $(74/75)I_E=1.48\,\mathrm{mA}$，因此 $V_C=1.48\times1.5\,\mathrm{V}=2.22\,\mathrm{V}$。由 $V_C<V_B$ 可知處於主動區；基極流出 $20\,\mu\mathrm A$，與 KCL 相符。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch6-exercise-6-17" title="分壓式偏壓與戴維寧等效" source="自編練習 · Chapter 6" topic="BJT 直流偏壓">

NPN 的基極由 $36\,\mathrm{k\Omega}$ 電阻接至 $+9\,\mathrm{V}$，並由 $18\,\mathrm{k\Omega}$ 電阻接地；射極經 $800\,\Omega$ 接地，集極經 $1\,\mathrm{k\Omega}$ 接至 $+9\,\mathrm{V}$。取 $V_{BE}=0.7\,\mathrm{V}$、$\beta=49$。求基極分壓網路的戴維寧等效電壓及電阻，進而求 $I_B$ 與 $V_C$。

<template #solution>

$V_{TH}=9\times18/(36+18)=3\,\mathrm{V}$，$R_{TH}=36\parallel18=12\,\mathrm{k\Omega}$。假設主動區，沿基射迴路得 $I_B=(3-0.7)/[12+50\times0.8]\,\mathrm{mA}\approx44.23\,\mu\mathrm A$。$I_C=49I_B\approx2.167\,\mathrm{mA}$，故 $V_C\approx6.833\,\mathrm{V}$。$V_B\approx2.469\,\mathrm{V}<V_C$，主動區成立；$I_BR_{TH}+0.7+50I_BR_E=3\,\mathrm{V}$。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch6-exercise-6-18" title="BJT 的總直流耗散功率" source="自編練習 · Chapter 6" topic="BJT 功率">

NPN 射極接地，基極流入 $40\,\mu\mathrm A$、集極流入 $2.4\,\mathrm{mA}$，並測得 $V_{BE}=0.7\,\mathrm{V}$、$V_{CE}=3.5\,\mathrm{V}$。考慮基極與集極端口所吸收的功率，求電晶體耗散的總直流功率。

<template #solution>

依被動符號慣例，$P=V_{BE}I_B+V_{CE}I_C=0.7\times0.04+3.5\times2.4=8.428\,\mathrm{mW}$。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch6-exercise-6-19" title="固定集極電流下的溫度漂移" source="自編練習 · Chapter 6" topic="BJT 溫度效應">

某 BJT 的集極電流由外部電路保持固定。在 $20\,^{\circ}\mathrm C$ 時，其基射電壓為 $0.68\,\mathrm{V}$；在所考慮的溫度區間，假定 $V_{BE}$ 的溫度係數為 $-1.8\,\mathrm{mV}/^{\circ}\mathrm C$。估算溫度升至 $50\,^{\circ}\mathrm C$ 時的 $V_{BE}$。

<template #solution>

溫度上升 $30\,^{\circ}\mathrm C$，基射電壓減少 $1.8\times30=54\,\mathrm{mV}$，故新電壓為 $0.68-0.054=0.626\,\mathrm{V}$。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch6-exercise-6-20" title="集射電壓規格與崩潰風險" source="自編練習 · Chapter 6" topic="BJT 崩潰特性">

假設某 NPN 在基極開路時的集射崩潰電壓 $BV_{CEO}=18\,\mathrm{V}$。比較兩種理論偏壓狀態：射極接地且基極開路，集極分別為 $12\,\mathrm{V}$ 和 $20\,\mathrm{V}$。哪一種超出指定崩潰電壓？能否僅依這個數值計算崩潰電流？

<template #solution>

$V_{CE}=12\,\mathrm{V}<18\,\mathrm{V}$，未超出所給崩潰電壓；$20\,\mathrm{V}>18\,\mathrm{V}$ 則超出。崩潰電壓只指出指定條件下的崩潰特性，不能單靠它求電流，還需外部回路與完整的元件電流電壓特性。

</template>
</PracticeCard>
