---
title: Chapter 6 BJT 綜合習題（自編）
---

# Chapter 6 BJT 綜合習題（自編）

<PracticeCard id="elec-ch6-problem-6-1" title="由實測端電流推算 BJT 的參數" type="homework" source="自編習題 · Chapter 6" topic="BJT 電流增益與指數特性">

測試一顆處於順向主動區的 NPN 電晶體，得到 $I_E=2.52\,\mathrm{mA}$、$I_B=20\,\mu\mathrm{A}$、$V_{BE}=0.71\,\mathrm{V}$。求 (a) $I_C$、$\alpha$ 與 $\beta$；(b) 若保持主動區且溫度不變，令 $I_C$ 減半，新的 $V_{BE}$ 與 $I_B$ 為何？使用 $V_T=25\,\mathrm{mV}$，假設 $\beta$ 不變且忽略 Early 效應。

<template #solution>

(a) $I_C=I_E-I_B=2.50\,\mathrm{mA}$，因此 $\alpha=2.50/2.52\simeq0.9921$，$\beta=2.50/0.020=125$。回代 $2.50+0.020=2.52\,\mathrm{mA}$。

(b) 由指數模型，新電壓為 $V_{BE}'=0.71+0.025\ln(1/2)\simeq0.6927\,\mathrm{V}$；$I_B'=1.25/125=0.010\,\mathrm{mA}=10\,\mu\mathrm{A}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-2" title="不同射極面積的雙電晶體分流" type="homework" source="自編習題 · Chapter 6" topic="BJT 指數模型與尺度電流">

兩顆 NPN 電晶體 A、B 在同一溫度下均處於主動區，B 的尺度電流是 A 的四倍。當 A 的集極電流為 $2\,\mathrm{mA}$ 時，其 $V_{BE}=0.685\,\mathrm{V}$。(a) 若 B 的集極電流也是 $2\,\mathrm{mA}$，求 B 的 $V_{BE}$；(b) 將兩顆的基極相連、射極相連，集極亦接到足夠高的共同電壓，並調整共同 $V_{BE}$ 使總集極電流為 $3\,\mathrm{mA}$。求各自電流及共同電壓。取 $V_T=25\,\mathrm{mV}$，忽略 Early 效應。

<template #solution>

(a) 等電流表示 $I_{SA}e^{V_{BE,A}/V_T}=4I_{SA}e^{V_{BE,B}/V_T}$，故 B 的 $V_{BE}=0.685-0.025\ln4\simeq0.6503\,\mathrm{V}$。

(b) 同電壓下 $I_{C,B}=4I_{C,A}$，因此 $I_{C,A}=0.6\,\mathrm{mA}$、$I_{C,B}=2.4\,\mathrm{mA}$；總和為 $3\,\mathrm{mA}$。共同電壓 $V_{BE}=0.685+0.025\ln(0.6/2)\simeq0.6549\,\mathrm{V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-3" title="溫度變化對定電壓偏壓的影響" type="homework" source="自編習題 · Chapter 6" topic="BJT 溫度效應與偏壓">

NPN 電晶體的基極由理想 $1.7\,\mathrm{V}$ 電源固定，射極經 $500\,\Omega$ 接地，集極經 $2\,\mathrm{k\Omega}$ 接到 $7\,\mathrm{V}$ 電源。假設 $\alpha\simeq1$、$V_{BE}$ 在 $25^\circ\mathrm{C}$ 時約為 $0.70\,\mathrm{V}$，並以每升高 $1^\circ\mathrm{C}$ 減少 $2\,\mathrm{mV}$ 的簡化模型分析。求 $25^\circ\mathrm{C}$ 與 $65^\circ\mathrm{C}$ 時的 (a) 射極電壓與集極電流；(b) 集極電壓、操作區及電晶體耗散功率（忽略基極功率）。

<template #solution>

$25^\circ\mathrm{C}$ 時，$V_E=1.0\,\mathrm{V}$、$I_C\simeq V_E/500=2.00\,\mathrm{mA}$，$V_C=7-2(2)=3.00\,\mathrm{V}$，$P\simeq (3-1)(2)=4.00\,\mathrm{mW}$。

$65^\circ\mathrm{C}$ 時，$V_{BE}=0.70-0.002(40)=0.62\,\mathrm{V}$，故 $V_E=1.08\,\mathrm{V}$、$I_C\simeq2.16\,\mathrm{mA}$，$V_C=7-2(2.16)=2.68\,\mathrm{V}$，$P\simeq(2.68-1.08)(2.16)=3.456\,\mathrm{mW}$。兩種溫度下均有 $V_C>V_B$；兩個接面維持順向主動區所需的偏壓。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-4" title="從輸出特性估計 Early 電壓" type="homework" source="自編習題 · Chapter 6" topic="Early 效應與輸出電阻">

某處於主動區的 BJT，在固定 $V_{BE}$ 下，測得 $V_{CE}=2\,\mathrm{V}$ 時 $I_C=2.04\,\mathrm{mA}$，$V_{CE}=12\,\mathrm{V}$ 時 $I_C=2.24\,\mathrm{mA}$。假設模型為 $I_C=I_0(1+V_{CE}/V_A)$，求 (a) $I_0$ 與 $V_A$；(b) 此曲線斜率所對應的輸出電阻；(c) $V_{CE}=5\,\mathrm{V}$ 時的 $I_C$。

<template #solution>

斜率 $m=(2.24-2.04)/(12-2)=0.020\,\mathrm{mA/V}$；延長直線至 $V_{CE}=0$ 時，$I_0=2.04-0.020(2)=2.00\,\mathrm{mA}$。$V_A=I_0/m=100\,\mathrm{V}$。

輸出電阻 $r_o=1/m=50\,\mathrm{k\Omega}$。$V_{CE}=5\,\mathrm{V}$ 時，$I_C=2.00+0.020(5)=2.10\,\mathrm{mA}$。回代兩個原始量測點皆成立。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-5" title="考慮 Early 效應的直流負載線" type="homework" source="自編習題 · Chapter 6" topic="Early 效應與直流工作點">

NPN 電晶體射極接地，集極經 $3\,\mathrm{k\Omega}$ 接至 $10\,\mathrm{V}$ 電源。基極由理想電壓源固定於 $0.70\,\mathrm{V}$。在此基極偏壓下，主動區模型為 $I_C=2\,\mathrm{mA}(1+V_{CE}/60\,\mathrm{V})$。(a) 聯立負載線求 $I_C$ 與 $V_C$；(b) 檢查主動區假設並計算相較於忽略 Early 效應時的集極電流增幅。

<template #solution>

以 $I_C$ 的數值單位為 mA，$V_{CE}=10-3I_C$，故 $I_C=2[1+(10-3I_C)/60]$，得 $I_C=70/33\simeq2.1212\,\mathrm{mA}$、$V_C\simeq3.6364\,\mathrm{V}$。

$V_C>V_B=0.70\,\mathrm{V}$，故主動區成立。回代 $V_C+I_CR_C=10\,\mathrm{V}$；不考慮 Early 效應時 $I_C=2.00\,\mathrm{mA}$，因此增幅為 $(2.1212/2.00-1)\times100\%\simeq6.06\%$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-6" title="基極電流與增益變動造成的飽和" type="homework" source="自編習題 · Chapter 6" topic="BJT 主動區與飽和區">

NPN 的射極接地，集極經 $2.2\,\mathrm{k\Omega}$ 接到 $9\,\mathrm{V}$，基極經 $78\,\mathrm{k\Omega}$ 接至 $3.3\,\mathrm{V}$。使用固定 $V_{BE}=0.7\,\mathrm{V}$ 與深飽和 $V_{CE}=0.2\,\mathrm{V}$ 的近似模型。(a) 若 $\beta=60$，求 $I_B$、$I_C$、$V_C$；(b) 求使集極電壓恰等於基極電壓的 $\beta$；(c) 若 $\beta=180$ 且已進入深飽和，求 $I_C$ 與強迫電流增益。

<template #solution>

$I_B=(3.3-0.7)/78=0.03333\,\mathrm{mA}$。(a) $I_C=60I_B=2.00\,\mathrm{mA}$、$V_C=9-2.2(2)=4.60\,\mathrm{V}>V_B$，確在主動區。

(b) 集極與基極等電位時 $I_C=(9-0.7)/2.2\simeq3.7727\,\mathrm{mA}$，所以 $\beta\simeq113.18$。

(c) 主動區假設會要求 $I_C=6\,\mathrm{mA}$，超過負載線所能提供的電流。按題設深飽和模型得 $I_C=(9-0.2)/2.2=4.00\,\mathrm{mA}$、$\beta_{\mathrm{forced}}=4/0.03333\simeq120$。此值小於主動區的 $\beta$，兩個 BJT 接面均順偏。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-7" title="固定基極偏壓與電晶體功率" type="homework" source="自編習題 · Chapter 6" topic="NPN 直流偏壓與功率">

NPN 射極接地，基極經 $120\,\mathrm{k\Omega}$ 接至 $5\,\mathrm{V}$，集極經 $2\,\mathrm{k\Omega}$ 接至 $12\,\mathrm{V}$。已知 $\beta=80$、$V_{BE}=0.7\,\mathrm{V}$，忽略 Early 效應。求 (a) 各端電流；(b) 集極電壓及工作區；(c) 電晶體吸收的總功率，需包含基極輸入功率。

<template #solution>

$I_B=(5-0.7)/120\simeq35.83\,\mu\mathrm{A}$，$I_C=80I_B\simeq2.8667\,\mathrm{mA}$，$I_E=I_C+I_B\simeq2.9025\,\mathrm{mA}$。

$V_C=12-2(2.8667)\simeq6.2667\,\mathrm{V}>0.7\,\mathrm{V}$，為主動區。回代基極及集極迴路的 KVL 可分別得到 $5\,\mathrm{V}$、$12\,\mathrm{V}$。電晶體功率 $P=V_{CE}I_C+V_{BE}I_B\simeq17.99\,\mathrm{mW}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-8" title="飽和開關的強迫增益與功率" type="homework" source="自編習題 · Chapter 6" topic="BJT 飽和開關">

NPN 射極接地，集極經 $1.2\,\mathrm{k\Omega}$ 接到 $5\,\mathrm{V}$，基極經 $4.7\,\mathrm{k\Omega}$ 接到 $2.5\,\mathrm{V}$。已知主動區 $\beta=90$、$V_{BE}=0.70\,\mathrm{V}$；若飽和則以 $V_{BE}=0.75\,\mathrm{V}$、$V_{CE}=0.20\,\mathrm{V}$ 近似。求 (a) 工作區；(b) $I_B$、$I_C$、強迫增益及電晶體吸收的總功率。

<template #solution>

若假設主動區，$I_C=90(2.5-0.70)/4.7\simeq34.47\,\mathrm{mA}$，明顯不符合負載線，故改用飽和模型。

$I_B=(2.5-0.75)/4.7\simeq0.3723\,\mathrm{mA}$；$I_C=(5-0.20)/1.2=4.00\,\mathrm{mA}$，$\beta_{\mathrm{forced}}\simeq10.74<90$，飽和假設成立。$P=0.20(4.00)+0.75(0.3723)\simeq1.079\,\mathrm{mW}$。兩個電阻壓降與對應電晶體壓降之和皆等於指定電源電壓。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-9" title="三組輸入電壓的操作區判別" type="homework" source="自編習題 · Chapter 6" topic="BJT 截止、主動與飽和">

NPN 射極接地，集極經 $1.5\,\mathrm{k\Omega}$ 接到 $6\,\mathrm{V}$，基極經 $20\,\mathrm{k\Omega}$ 接到可變輸入 $V_i$；輸出 $V_o$ 取自集極。使用 $\beta=100$、導通時 $V_{BE}=0.7\,\mathrm{V}$、深飽和時 $V_{CE}=0.2\,\mathrm{V}$ 的近似模型。分別於 $V_i=0.35\,\mathrm{V}$、$1.1\,\mathrm{V}$、$3.0\,\mathrm{V}$ 時，求工作區、$I_B$、$I_C$ 及 $V_o$。

<template #solution>

$V_i=0.35\,\mathrm{V}$：截止，$I_B=I_C=0$，$V_o=6\,\mathrm{V}$。

$V_i=1.1\,\mathrm{V}$：$I_B=(1.1-0.7)/20=20\,\mu\mathrm{A}$，$I_C=2.00\,\mathrm{mA}$，$V_o=6-1.5(2)=3.00\,\mathrm{V}>V_B$，屬主動區。

$V_i=3.0\,\mathrm{V}$：$I_B=115\,\mu\mathrm{A}$，若仍為主動區會需要 $I_C=11.5\,\mathrm{mA}$，不可行。採深飽和模型得 $V_o=0.20\,\mathrm{V}$、$I_C=(6-0.20)/1.5\simeq3.867\,\mathrm{mA}$；強迫增益約為 $33.6$，低於 $100$，且集極電壓低於基極。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-10" title="單一電源偏壓與射極電阻" type="homework" source="自編習題 · Chapter 6" topic="NPN 射極退化直流分析">

NPN 的基極經 $47\,\mathrm{k\Omega}$ 接到理想 $3.5\,\mathrm{V}$ 電源，射極經 $1\,\mathrm{k\Omega}$ 接地，集極經 $2.2\,\mathrm{k\Omega}$ 接到 $15\,\mathrm{V}$ 電源。取 $\beta=100$、$V_{BE}=0.7\,\mathrm{V}$，忽略 Early 效應。求 $I_B$、$I_C$、$I_E$、$V_B$、$V_C$、$V_E$，並驗證工作區。

![自編 NPN 射極退化偏壓電路](../assets/images/ch6-original-p10.svg)

<template #solution>

使用 $I_E=(\beta+1)I_B$，基極迴路為 $3.5=47\,\mathrm{k\Omega}\,I_B+0.7+(1\,\mathrm{k\Omega})(101I_B)$，故 $I_B\simeq18.919\,\mu\mathrm{A}$、$I_C\simeq1.8919\,\mathrm{mA}$、$I_E\simeq1.9108\,\mathrm{mA}$。

$V_E\simeq1.9108\,\mathrm{V}$、$V_B\simeq2.6108\,\mathrm{V}$、$V_C=15-(2.2)(1.8919)\simeq10.8378\,\mathrm{V}$。由 $V_C>V_B$ 驗證主動區；且 $3.5-V_B\simeq47\,\mathrm{k\Omega}\,I_B$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-11" title="射極電阻抑制增益變動" type="homework" source="自編習題 · Chapter 6" topic="BJT 偏壓穩定性">

一個 NPN 偏壓網路從基極看入的戴維寧等效為 $V_{TH}=2.9\,\mathrm{V}$ 與 $R_{TH}=20\,\mathrm{k\Omega}$。射極經 $1\,\mathrm{k\Omega}$ 接地，集極經 $2.2\,\mathrm{k\Omega}$ 接到 $12\,\mathrm{V}$。取 $V_{BE}=0.7\,\mathrm{V}$，忽略 Early 效應。若更換為 $\beta=60$ 或 $180$ 的同類元件，分別求 $I_C$ 與 $V_C$，確認工作區，並比較集極電流的相對增幅與 $\beta$ 的相對增幅。

<template #solution>

$I_B=(V_{TH}-V_{BE})/[R_{TH}+(\beta+1)R_E]$。

- $\beta=60$：$I_B=2.2/81\simeq0.02716\,\mathrm{mA}$，$I_C\simeq1.6296\,\mathrm{mA}$，$V_E\simeq1.6568\,\mathrm{V}$，$V_C\simeq8.4148\,\mathrm{V}$。
- $\beta=180$：$I_B=2.2/201\simeq0.01095\,\mathrm{mA}$，$I_C\simeq1.9701\,\mathrm{mA}$，$V_E\simeq1.9811\,\mathrm{V}$，$V_C\simeq7.6657\,\mathrm{V}$。

兩者 $V_C>V_E+0.7\,\mathrm{V}$ 均為主動區，並滿足 $V_{TH}=I_BR_{TH}+V_{BE}+I_ER_E$。$\beta$ 增加 $200\%$，$I_C$ 僅增加約 $20.90\%$，可見射極電阻的負回授效果。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-12" title="考慮基極負載的分壓偏壓" type="homework" source="自編習題 · Chapter 6" topic="BJT 分壓偏壓">

NPN 基極接至由 $33\,\mathrm{k\Omega}$（接 $12\,\mathrm{V}$）與 $10\,\mathrm{k\Omega}$（接地）組成的分壓器中點；集極經 $2.7\,\mathrm{k\Omega}$ 接到同一電源，射極經 $1\,\mathrm{k\Omega}$ 接地。$\beta=80$、$V_{BE}=0.7\,\mathrm{V}$，忽略 Early 效應。(a) 求精確固定壓降模型下的 $I_C$、$V_C$、$V_E$；(b) 若錯把基極電壓當成分壓器的開路電壓，將高估 $I_C$ 約百分之多少？兩種計算皆保留 $\alpha=\beta/(\beta+1)$。

<template #solution>

戴維寧等效 $V_{TH}=12(10/43)\simeq2.7907\,\mathrm{V}$，$R_{TH}=33\parallel10\simeq7.6744\,\mathrm{k\Omega}$。

(a) $I_B=(2.7907-0.7)/(7.6744+81)\simeq23.577\,\mu\mathrm{A}$，故 $I_C\simeq1.8862\,\mathrm{mA}$、$V_E\simeq1.9098\,\mathrm{V}$、$V_C\simeq6.9073\,\mathrm{V}$。基極為 $V_B\simeq2.6098\,\mathrm{V}$，因此主動區成立。分壓器上下支路電流差等於 $I_B$。

(b) 忽略基極負載時，$V_E'=2.7907-0.7=2.0907\,\mathrm{V}$，$I_C'=\alpha V_E'/R_E\simeq2.0649\,\mathrm{mA}$。高估 $(2.0649/1.8862-1)\times100\%\simeq9.48\%$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-13" title="分壓偏壓電阻的反向設計" type="homework" source="自編習題 · Chapter 6" topic="BJT 偏壓電路設計">

一顆 NPN 使用 $10\,\mathrm{V}$ 單電源與分壓偏壓：$R_1$ 從電源接基極，$R_2$ 從基極接地，$R_C$ 從電源接集極，$R_E$ 從射極接地。設計使 $I_C=1.00\,\mathrm{mA}$、$V_E=1.5\,\mathrm{V}$、$V_C=6.0\,\mathrm{V}$，且流過 $R_2$ 的電流為 $100\,\mu\mathrm{A}$。採 $\beta=100$、$V_{BE}=0.7\,\mathrm{V}$ 的模型，求四個電阻值並驗證設計。

<template #solution>

$I_B=10\,\mu\mathrm{A}$、$I_E=1.01\,\mathrm{mA}$，故 $R_E=1.5/1.01\simeq1.485\,\mathrm{k\Omega}$；$R_C=(10-6)/1=4\,\mathrm{k\Omega}$。

$V_B=2.2\,\mathrm{V}$，所以 $R_2=2.2/0.1=22\,\mathrm{k\Omega}$。由基極 KCL，$I_{R_1}=100+10=110\,\mu\mathrm{A}$，得 $R_1=(10-2.2)/0.11\simeq70.91\,\mathrm{k\Omega}$。回代各電阻得到指定電壓及電流，且 $V_C=6>V_B=2.2\,\mathrm{V}$，符合主動區。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-14" title="集極回授偏壓的正確支路電流" type="homework" source="自編習題 · Chapter 6" topic="BJT 集極回授偏壓">

NPN 射極接地，集極經 $2.2\,\mathrm{k\Omega}$ 接 $10\,\mathrm{V}$ 電源；基極沒有獨立電源，而是經 $220\,\mathrm{k\Omega}$ 電阻接回集極。已知 $\beta=90$、$V_{BE}=0.7\,\mathrm{V}$，忽略 Early 效應。求 (a) $I_B$、$I_C$、$V_C$；(b) 集極電阻的電流及其與 $I_C$ 的差值。

![自編集極回授偏壓電路](../assets/images/ch6-original-p14.svg)

<template #solution>

集極節點的 KCL 為 $I_{R_C}=I_C+I_B$，不能將集極電阻的電流直接視為 $I_C$。

由 $10=I_{R_C}R_C+I_BR_B+V_{BE}$，得 $I_B=(10-0.7)/[220+91(2.2)]\simeq22.132\,\mu\mathrm{A}$；$I_C=90I_B\simeq1.9919\,\mathrm{mA}$，$V_C=0.7+220I_B\simeq5.5691\,\mathrm{V}$，為主動區。

$I_{R_C}\simeq2.0140\,\mathrm{mA}$，比 $I_C$ 大 $I_B\simeq22.132\,\mu\mathrm{A}$；回代 $10-V_C=I_{R_C}R_C$ 成立。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-15" title="正負電源下的 PNP 偏壓" type="homework" source="自編習題 · Chapter 6" topic="PNP 直流電路分析">

PNP 電晶體的基極直接接地，射極經 $2.7\,\mathrm{k\Omega}$ 接到 $+9\,\mathrm{V}$，集極經 $2.2\,\mathrm{k\Omega}$ 接到 $-9\,\mathrm{V}$。取 $\beta=80$、$V_{EB}=0.7\,\mathrm{V}$，忽略 Early 效應。求 $V_E$、$V_C$、$I_E$、$I_C$、$I_B$（電流均以正常方向為正），並檢查 PNP 接面的偏壓方向。

<template #solution>

$V_E=+0.7\,\mathrm{V}$，$I_E=(9-0.7)/2.7\simeq3.0741\,\mathrm{mA}$。

$I_B=I_E/81\simeq37.9515\,\mu\mathrm{A}$，$I_C=80I_B\simeq3.0361\,\mathrm{mA}$。集極電流流經電阻到負電源，因此 $V_C=-9+2.2(3.0361)\simeq-2.3205\,\mathrm{V}$。回代 $I_E=I_C+I_B$；由 $V_E>V_B=0>V_C$ 可知 EBJ 順偏、CBJ 逆偏，為主動區。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-16" title="PNP 高側開關基極電阻設計" type="homework" source="自編習題 · Chapter 6" topic="PNP 飽和開關設計">

PNP 的射極接到 $5\,\mathrm{V}$，集極接 $820\,\Omega$ 負載再接地，基極經 $R_B$ 接到可切換為 $0$ 或 $5\,\mathrm{V}$ 的理想驅動源。已知主動區最小 $\beta=50$，深飽和模型為 $V_{EB}=0.8\,\mathrm{V}$、$V_{EC}=0.2\,\mathrm{V}$。(a) 導通時求負載電流；(b) 設計 $R_B$，使其強迫增益不超過 12；(c) 從 $8.2\,\mathrm{k\Omega}$、$10\,\mathrm{k\Omega}$ 選擇適合的電阻並驗證；(d) 說明輸入是高或低時截止。

![自編 PNP 高側開關](../assets/images/ch6-original-p16.svg)

<template #solution>

(a) $V_C=5-0.2=4.8\,\mathrm{V}$，$I_C=4.8/820\simeq5.854\,\mathrm{mA}$。

(b) 導通時 $V_B=5-0.8=4.2\,\mathrm{V}$，輸入 $0\,\mathrm{V}$。需 $I_B\ge I_C/12\simeq0.4878\,\mathrm{mA}$，所以 $R_B\le4.2/0.4878\simeq8.61\,\mathrm{k\Omega}$。

(c) 選 $8.2\,\mathrm{k\Omega}$，回代 $I_B=4.2/8.2\simeq0.5122\,\mathrm{mA}$、強迫增益 $5.854/0.5122\simeq11.43$，符合要求。此時 $V_C>V_B$，也符合 PNP 的飽和偏壓。

(d) 輸入 $5\,\mathrm{V}$ 時，基極與射極等電位，無基極電流，電晶體截止，$V_C=0\,\mathrm{V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-17" title="有限基極電流下的 PNP 電壓分析" type="homework" source="自編習題 · Chapter 6" topic="PNP 射極偏壓">

PNP 的射極經 $1.8\,\mathrm{k\Omega}$ 接至 $10\,\mathrm{V}$ 電源，基極經 $33\,\mathrm{k\Omega}$ 接至 $4\,\mathrm{V}$ 電源，集極經 $1.5\,\mathrm{k\Omega}$ 接地。假設 $\beta=70$、$V_{EB}=0.7\,\mathrm{V}$，忽略 Early 效應。求三端電流與三端電壓，並驗證操作區。電流以 PNP 正常方向為正。

<template #solution>

因基極電流流出電晶體，$V_B=4+33\,\mathrm{k\Omega}\,I_B$ 而非減去電阻壓降。由 $I_E=71I_B$，$10=1.8\,\mathrm{k\Omega}\,I_E+0.7+V_B$。

得 $I_B=5.3/160.8\simeq0.03296\,\mathrm{mA}$、$I_C\simeq2.3072\,\mathrm{mA}$、$I_E\simeq2.3402\,\mathrm{mA}$。$V_B\simeq5.0877\,\mathrm{V}$、$V_E\simeq5.7877\,\mathrm{V}$、$V_C\simeq3.4608\,\mathrm{V}$。$V_E>V_B>V_C$，為主動區；回代 $10-V_E\simeq I_ER_E$ 且 $V_B-4=I_BR_B$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-18" title="達靈頓射極跟隨器的直流工作點" type="homework" source="自編習題 · Chapter 6" topic="雙 BJT 電路與電流放大">

兩顆 NPN 電晶體 $Q_1$、$Q_2$ 的集極均接 $12\,\mathrm{V}$ 電源；$Q_1$ 基極經 $10\,\mathrm{k\Omega}$ 接到 $5\,\mathrm{V}$，其射極直接接 $Q_2$ 基極；$Q_2$ 射極經 $1\,\mathrm{k\Omega}$ 接地。已知 $\beta_1=50$、$\beta_2=79$、兩顆的 $V_{BE}=0.7\,\mathrm{V}$。忽略 Early 效應，求 $I_{B1}$、$I_{E2}$、$I_{C1}$、$I_{C2}$、$V_{E2}$，並檢驗兩顆的工作區。

<template #solution>

$I_{B2}=I_{E1}=51I_{B1}$，$I_{E2}=80I_{B2}=4080I_{B1}$。由基極至地路徑，$5=10\,\mathrm{k\Omega}\,I_{B1}+1.4\,\mathrm{V}+1\,\mathrm{k\Omega}\,I_{E2}$。

故 $I_{B1}=3.6/(4090\,\mathrm{k\Omega})\simeq0.8802\,\mu\mathrm{A}$，$I_{E2}\simeq3.5912\,\mathrm{mA}$，$I_{C1}\simeq44.01\,\mu\mathrm{A}$，$I_{C2}\simeq3.5463\,\mathrm{mA}$。

$V_{E2}\simeq3.5912\,\mathrm{V}$，$V_{B2}\simeq4.2912\,\mathrm{V}$，$V_{B1}\simeq4.9912\,\mathrm{V}$。兩顆的基極電壓都低於集極的 $12\,\mathrm{V}$；回代兩個節點 KCL 及上述 KVL 成立。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-19" title="電流鏡的基極電流誤差" type="homework" source="自編習題 · Chapter 6" topic="BJT 電流鏡直流分析">

兩顆匹配的 NPN $Q_1$、$Q_2$ 射極均接地，基極相連；$Q_1$ 集極也接共同基極節點。此節點經 $10\,\mathrm{k\Omega}$ 接至 $5\,\mathrm{V}$ 電源。$Q_2$ 集極經 $1\,\mathrm{k\Omega}$ 接至同一電源。兩顆 $\beta=99$、$V_{BE}=0.7\,\mathrm{V}$，忽略 Early 效應並允許 $Q_1$ 於 $V_{CB}=0$ 的主動區邊界操作。求參考支路電流、兩顆的集極電流、$Q_2$ 集極電壓，以及輸出電流比參考電流小的百分比。

<template #solution>

$I_{\mathrm{ref}}=(5-0.7)/10=0.430\,\mathrm{mA}$。同一 $V_{BE}$ 與相同尺度電流表示 $I_{C1}=I_{C2}=I_C$。共同節點滿足 $I_{\mathrm{ref}}=I_C+2I_C/99$，所以 $I_C=0.430(99/101)\simeq0.4215\,\mathrm{mA}$，兩個基極電流各約 $4.257\,\mu\mathrm{A}$。

$V_{C2}=5-0.4215(1)=4.5785\,\mathrm{V}>V_B$；回代 KCL 確認參考電流等於集極與兩個基極電流的總和。相對誤差 $1-99/101=2/101\simeq1.98\%$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-20" title="比例電流鏡的負載電阻限制" type="homework" source="自編習題 · Chapter 6" topic="BJT 面積比例與主動區限制">

兩顆 NPN 的射極接地、基極相連，$Q_1$ 的集極直接接基極。共同節點經 $12\,\mathrm{k\Omega}$ 接到 $8\,\mathrm{V}$ 電源；$Q_2$ 的集極經可變 $R_L$ 接到同一電源。已知 $Q_2$ 的尺度電流是 $Q_1$ 的三倍，基極電流可忽略，兩顆 $V_{BE}=0.7\,\mathrm{V}$，忽略 Early 效應。(a) 求參考電流與輸出集極電流；(b) $R_L=2.2\,\mathrm{k\Omega}$ 時，求 $Q_2$ 集極電壓；(c) 若要求 $V_{C2}\ge V_B$，求 $R_L$ 上限。

<template #solution>

(a) $I_{C1}\simeq(8-0.7)/12=0.60833\,\mathrm{mA}$，與參考電流相等。$I_{C2}=3I_{C1}=1.825\,\mathrm{mA}$。

(b) $V_{C2}=8-2.2(1.825)=3.985\,\mathrm{V}>V_B$，主動區成立。

(c) $8-I_{C2}R_L\ge0.7\,\mathrm{V}$，得 $R_L\le7.3/1.825=4.00\,\mathrm{k\Omega}$；回代上限時 $V_{C2}=0.7\,\mathrm{V}$ 正好抵達集極與基極等電位的邊界。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-21" title="並聯電晶體與射極電流均衡" type="homework" source="自編習題 · Chapter 6" topic="BJT 元件差異與射極電阻">

兩顆 NPN 的基極接共同的 $1.6\,\mathrm{V}$ 理想電壓源，各自的射極經獨立 $470\,\Omega$ 電阻接地，各自的集極經獨立 $1\,\mathrm{k\Omega}$ 電阻接至 $8\,\mathrm{V}$。使用近似固定壓降 $V_{BE1}=0.66\,\mathrm{V}$、$V_{BE2}=0.70\,\mathrm{V}$，兩顆 $\beta=99$，忽略 Early 效應。求 (a) 兩顆集極電流和電流比；(b) 集極電壓並驗證主動區；(c) 若另外以指數模型比較，假定這兩顆在相同參考電流下的 $V_{BE}$ 差同為 $40\,\mathrm{mV}$，無射極電阻且同 $V_{BE}$ 時的電流比為何？取 $V_T=25\,\mathrm{mV}$。

<template #solution>

(a) $I_{C1}=0.99(1.6-0.66)/470=1.980\,\mathrm{mA}$，$I_{C2}=0.99(1.6-0.70)/470\simeq1.896\,\mathrm{mA}$，比值約 $1.044$。

(b) $V_{C1}=8-1.980=6.020\,\mathrm{V}$、$V_{C2}\simeq6.104\,\mathrm{V}$。兩者大於 $1.6\,\mathrm{V}$，且回代兩支射極電阻得 $V_{E1}=0.94\,\mathrm{V}$、$V_{E2}=0.90\,\mathrm{V}$。

(c) 同一參考電流下，所需 $V_{BE}$ 較低者有較大尺度電流，因此若兩者具有相同 $V_{BE}$，$I_{C1}/I_{C2}=\exp(0.040/0.025)\simeq4.95$。這個比較說明射極電阻可減輕兩元件不匹配造成的電流差異。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-22" title="以射極跟隨器驅動第二級 BJT" type="homework" source="自編習題 · Chapter 6" topic="多級 BJT 直流分析">

$Q_1$、$Q_2$ 均為 NPN。$Q_1$ 的集極接 $9\,\mathrm{V}$，基極接固定 $3\,\mathrm{V}$，其射極只經 $10\,\mathrm{k\Omega}$ 電阻接 $Q_2$ 的基極。$Q_2$ 射極接地、集極經 $1.8\,\mathrm{k\Omega}$ 接 $9\,\mathrm{V}$。$\beta_1=100$、$\beta_2=80$；主動區 $V_{BE}=0.70\,\mathrm{V}$，深飽和採 $V_{BE}=0.75\,\mathrm{V}$、$V_{CE}=0.2\,\mathrm{V}$。求工作區、兩顆基極電流、$Q_2$ 集極電流與強迫增益。

<template #solution>

$Q_1$ 作射極跟隨器，$V_{E1}=2.3\,\mathrm{V}$。若 $Q_2$ 為主動區，$I_{B2}=(2.3-0.70)/10=0.16\,\mathrm{mA}$，會要求 $I_{C2}=12.8\,\mathrm{mA}$，超過負載線最大值。

改以飽和模型得 $I_{B2}=(2.3-0.75)/10=0.155\,\mathrm{mA}$，$I_{C2}=(9-0.2)/1.8\simeq4.889\,\mathrm{mA}$，強迫增益約 $31.54<80$。

$Q_1$ 射極電流恰為 $I_{B2}$，故 $I_{B1}=0.155/101\simeq1.535\,\mu\mathrm{A}$。$V_{C1}=9\,\mathrm{V}>V_{B1}=3\,\mathrm{V}$，因此 $Q_1$ 確為主動區。兩級分別滿足 KCL 與 KVL。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-23" title="LED 低側開關的電流與驅動電阻" type="homework" source="自編習題 · Chapter 6" topic="NPN 飽和開關設計">

若一個低電壓指示燈電路使用 NPN 低側開關，射極接地，從 $9\,\mathrm{V}$ 至集極依序串接 $470\,\Omega$ 與順向 LED（以固定壓降 $2.0\,\mathrm{V}$ 分析）；基極經 $R_B$ 接到可切換為 $0$ 或 $3.3\,\mathrm{V}$ 的驅動源。主動區最小 $\beta=60$，飽和時 $V_{BE}=0.8\,\mathrm{V}$、$V_{CE}=0.2\,\mathrm{V}$。求 (a) 飽和時 LED 電流；(b) 要求強迫增益不超過 10，求 $R_B$ 的上限；(c) 若採 $R_B=1.5\,\mathrm{k\Omega}$，求實際強迫增益與基極電阻功率；(d) 若輸入為 $0\,\mathrm{V}$，LED 電流為多少？

<template #solution>

(a) $I_C=(9-2.0-0.2)/470\simeq14.468\,\mathrm{mA}$。

(b) 須 $I_B\ge1.4468\,\mathrm{mA}$，故 $R_B\le(3.3-0.8)/1.4468\simeq1.728\,\mathrm{k\Omega}$。

(c) $I_B=2.5/1.5\simeq1.6667\,\mathrm{mA}$，強迫增益約 $8.68$，符合設計。$P_{R_B}=2.5I_B\simeq4.17\,\mathrm{mW}$。回代 LED 迴路，$I_C(470\,\Omega)+2.0+0.2=9\,\mathrm{V}$。

(d) 基極零電壓使 NPN 截止，理想模型中 LED 電流為零。

</template>
</PracticeCard>

<PracticeCard id="elec-ch6-problem-6-24" title="外接負載對集極回授偏壓的影響" type="homework" source="自編習題 · Chapter 6" topic="BJT 集極回授與負載效應">

NPN 射極接地，集極經 $3\,\mathrm{k\Omega}$ 接 $12\,\mathrm{V}$，基極透過 $150\,\mathrm{k\Omega}$ 接回集極，取 $\beta=100$、$V_{BE}=0.70\,\mathrm{V}$。忽略 Early 效應。(a) 無其他負載時求 $I_C$、$V_C$；(b) 在集極與地之間接入一個方向從集極至地的理想 $0.5\,\mathrm{mA}$ 電流負載後，求新的 $I_C$、$V_C$；(c) 檢驗兩種狀況的工作區，並解釋電流負載使 BJT 自身集極電流下降的原因。

<template #solution>

設負載電流為 $I_L$，集極節點有 $(12-V_C)/R_C=(\beta+1)I_B+I_L$，且 $V_C=0.7+I_BR_B$。聯立得

$$
I_B=\frac{12-0.7-I_LR_C}{R_B+(\beta+1)R_C}.
$$

(a) $I_L=0$ 時，$I_B=11.3/453\simeq24.945\,\mu\mathrm{A}$；$I_C\simeq2.4945\,\mathrm{mA}$，$V_C\simeq4.4417\,\mathrm{V}$。

(b) $I_L=0.5\,\mathrm{mA}$ 時，$I_B=9.8/453\simeq21.634\,\mu\mathrm{A}$，$I_C\simeq2.1634\,\mathrm{mA}$，$V_C\simeq3.9450\,\mathrm{V}$。

(c) 兩種情況 $V_C>0.7\,\mathrm{V}$，均為主動區。接入負載後集極電阻需分出額外電流，集極電壓降低，使回授電阻兩端壓差下降；因而基極電流和電晶體的集極電流下降。兩組解均滿足集極 KCL 與基極電阻的歐姆定律。

</template>
</PracticeCard>
