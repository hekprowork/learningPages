---
title: Chapter 6 雙極性接面電晶體自編例題
---

# Chapter 6 雙極性接面電晶體自編例題

<PracticeCard type="example" id="elec-ch6-example-6-1" title="從射極與集極電流推算電流增益" source="自編例題 · Chapter 6" topic="BJT 電流關係">

一顆操作於順向主動區的 NPN 電晶體，其射極向外流出 $2.52\,\mathrm{mA}$，集極向內流入 $2.48\,\mathrm{mA}$。求基極電流大小及方向，並求共基極電流增益 $\alpha$ 與共射極電流增益 $\beta$。

<template #solution>

由 KCL，$I_E=I_C+I_B$，所以

$$
I_B=2.52-2.48=0.04\,\mathrm{mA}=40\,\mu\mathrm{A}
$$

基極電流方向為流入電晶體。電流增益為

$$
\alpha=\frac{2.48}{2.52}\approx0.9841,\qquad \beta=\frac{2.48}{0.04}=62
$$

驗算 $\alpha=\beta/(\beta+1)=62/63\approx0.9841$，且 $2.48+0.04=2.52\,\mathrm{mA}$，兩組關係一致。

</template>
</PracticeCard>

<PracticeCard type="example" id="elec-ch6-example-6-2" title="由量測電流建立指數模型" source="自編例題 · Chapter 6" topic="BJT 指數電流特性">

一顆 NPN 電晶體在順向主動區且 $V_{BE}=0.640\,\mathrm{V}$ 時，集極電流為 $0.25\,\mathrm{mA}$。取熱電壓 $V_T=26\,\mathrm{mV}$，忽略 Early 效應。求尺度電流 $I_S$，以及集極電流增加為 $2\,\mathrm{mA}$ 時所需的 $V_{BE}$。

<template #solution>

使用 $I_C=I_Se^{V_{BE}/V_T}$，由第一次量測得到

$$
I_S=0.25\times10^{-3}e^{-0.640/0.026}\approx5.10\times10^{-15}\,\mathrm{A}
$$

兩個操作點相除，消去 $I_S$：

$$
V_{BE2}=0.640+0.026\ln\left(\frac{2}{0.25}\right)\approx0.6941\,\mathrm{V}
$$

代回電流比 $e^{(0.69406548-0.640)/0.026}\approx8$，所以新電流為 $8\times0.25=2\,\mathrm{mA}$。

</template>
</PracticeCard>

<PracticeCard type="example" id="elec-ch6-example-6-3" title="以兩個接面判斷 BJT 操作區域" source="自編例題 · Chapter 6" topic="BJT 接面偏壓與操作區域">

下列三顆電晶體的端點電壓都是以地為參考。以接面的正向與逆向偏壓判斷其操作區域，並說明原因。

| 電晶體 | $V_E$ | $V_B$ | $V_C$ |
| --- | --- | --- | --- |
| A（NPN） | $0.2\,\mathrm{V}$ | $0.9\,\mathrm{V}$ | $2.5\,\mathrm{V}$ |
| B（PNP） | $5.0\,\mathrm{V}$ | $4.3\,\mathrm{V}$ | $4.9\,\mathrm{V}$ |
| C（NPN） | $0\,\mathrm{V}$ | $-0.1\,\mathrm{V}$ | $1.6\,\mathrm{V}$ |

<template #solution>

- A：$V_{BE}=0.7\,\mathrm{V}$，基極－射極接面正偏；$V_{BC}=-1.6\,\mathrm{V}$，基極－集極接面逆偏，為順向主動區。
- B：PNP 的兩個 P 型端點為射極與集極。$V_{EB}=0.7\,\mathrm{V}$、$V_{CB}=0.6\,\mathrm{V}$，兩接面均為正偏，為飽和區。
- C：$V_{BE}=-0.1\,\mathrm{V}$、$V_{BC}=-1.7\,\mathrm{V}$，兩接面均為逆偏，為截止區。

也可由 $V_{CE}=V_{BE}-V_{BC}$ 或 $V_{EC}=V_{EB}-V_{CB}$ 驗算端點電壓差。A、B、C 分別得到 $V_{CE}=2.3\,\mathrm{V}$、$V_{EC}=0.1\,\mathrm{V}$、$V_{CE}=1.6\,\mathrm{V}$，皆符合原始量測。

</template>
</PracticeCard>

<PracticeCard type="example" id="elec-ch6-example-6-4" title="固定基極偏壓的直流操作點" source="自編例題 · Chapter 6" topic="NPN 主動區直流分析">

NPN 電晶體的射極接地，基極經 $R_B=560\,\mathrm{k\Omega}$ 接至 $9\,\mathrm{V}$ 電源，集極也經 $R_C=3.3\,\mathrm{k\Omega}$ 接至該電源。假設主動區模型為 $\beta=100$、$V_{BE}=0.7\,\mathrm{V}$，忽略 Early 效應。求 $I_B$、$I_C$、$I_E$、$V_C$，並判斷主動區假設是否合理。

<template #solution>

基極與集極迴路分別給出

$$
I_B=\frac{9-0.7}{560\,\mathrm{k\Omega}}\approx14.82\,\mu\mathrm{A}
$$

$$
I_C=\beta I_B\approx1.482\,\mathrm{mA},\qquad I_E=(\beta+1)I_B\approx1.497\,\mathrm{mA}
$$

$$
V_C=9-I_CR_C\approx4.109\,\mathrm{V}
$$

因 $V_C>V_B=0.7\,\mathrm{V}$，集極－基極接面逆偏，主動區假設成立。回代得 $I_BR_B=8.3\,\mathrm{V}$、$I_CR_C\approx4.891\,\mathrm{V}$，與兩個迴路的電位差吻合。

</template>
</PracticeCard>

<PracticeCard type="example" id="elec-ch6-example-6-5" title="雙電源 PNP 電晶體的偏壓分析" source="自編例題 · Chapter 6" topic="PNP 主動區直流分析">

PNP 電晶體的基極接固定 $1.8\,\mathrm{V}$ 電源；射極經 $1.5\,\mathrm{k\Omega}$ 電阻接至 $+6\,\mathrm{V}$，集極經 $1.5\,\mathrm{k\Omega}$ 電阻接至 $-3\,\mathrm{V}$。取 $\beta=49$、$V_{EB}=0.7\,\mathrm{V}$，忽略 Early 效應。求三端電流大小與方向、射極及集極電壓，並檢查操作區域。

<template #solution>

假設順向主動區，$V_E=V_B+0.7=2.5\,\mathrm{V}$。由射極電阻取得

$$
I_E=\frac{6-2.5}{1.5\,\mathrm{k\Omega}}=2.3333\,\mathrm{mA}
$$

$$
I_B=\frac{I_E}{50}=46.67\,\mu\mathrm{A},\qquad I_C=49I_B=2.2867\,\mathrm{mA}
$$

電流流入射極、流出基極和集極。因此集極電阻上端電壓為

$$
V_C=-3+(2.2867\,\mathrm{mA})(1.5\,\mathrm{k\Omega})=0.43\,\mathrm{V}
$$

PNP 在主動區需 $V_C<V_B$，而本題 $0.43<1.8$，條件成立。驗算射極與集極電阻壓降分別為 $3.5\,\mathrm{V}$ 及 $3.43\,\mathrm{V}$，且 $I_E=I_C+I_B$。

</template>
</PracticeCard>

<PracticeCard type="example" id="elec-ch6-example-6-6" title="開關電路的飽和判斷與耗散功率" source="自編例題 · Chapter 6" topic="BJT 飽和區與開關">

NPN 電晶體的射極接地，集極經 $470\,\Omega$ 接至 $6\,\mathrm{V}$ 電源，基極經 $1.8\,\mathrm{k\Omega}$ 接至 $3\,\mathrm{V}$ 控制電源。主動區採 $V_{BE}=0.7\,\mathrm{V}$、$\beta=80$；飽和區則採 $V_{BE}=0.8\,\mathrm{V}$、$V_{CE}=0.2\,\mathrm{V}$。判斷操作區域，求實際 $I_B$、$I_C$、強迫電流增益 $\beta_{\mathrm{forced}}$ 與電晶體本身的直流耗散功率。

<template #solution>

若主動區假設成立，則 $I_B=(3-0.7)/1.8\approx1.278\,\mathrm{mA}$，$I_C\approx102.2\,\mathrm{mA}$。然而集極迴路最多只能在 $V_C=0$ 時提供 $6/470\approx12.77\,\mathrm{mA}$。故主動區假設不成立，改用飽和模型。

$$
I_B=\frac{3-0.8}{1.8\,\mathrm{k\Omega}}\approx1.222\,\mathrm{mA},\qquad I_C=\frac{6-0.2}{470\,\Omega}\approx12.340\,\mathrm{mA}
$$

$$
\beta_{\mathrm{forced}}=\frac{I_C}{I_B}\approx10.1
$$

基極－集極接面電壓 $V_{BC}=0.8-0.2=0.6\,\mathrm{V}$，為正偏，且強迫增益小於主動區的 $80$。兩迴路的 KVL 分別滿足 $1.8\,\mathrm{k\Omega}\,I_B+0.8=3\,\mathrm{V}$ 與 $470\,\Omega\,I_C+0.2=6\,\mathrm{V}$。

電晶體本身的耗散包括基極與集極輸入功率：

$$
P=V_{BE}I_B+V_{CE}I_C\approx3.45\,\mathrm{mW}
$$

</template>
</PracticeCard>

<PracticeCard type="example" id="elec-ch6-example-6-7" title="依指定操作點反向設計三個偏壓電阻" source="自編例題 · Chapter 6" topic="BJT 直流偏壓設計">

一個 NPN 偏壓電路中，基極經 $R_B$ 接至固定 $2.8\,\mathrm{V}$ 電源，集極經 $R_C$ 接至 $10\,\mathrm{V}$ 電源，射極經 $R_E$ 接地。已知 $\beta=74$、主動區 $V_{BE}=0.7\,\mathrm{V}$，忽略 Early 效應。設計三個電阻，使 $I_E=1.5\,\mathrm{mA}$、$V_E=1.2\,\mathrm{V}$、$V_C=6.3\,\mathrm{V}$。

<template #solution>

利用 $I_E=(\beta+1)I_B$，得 $I_B=20\,\mu\mathrm{A}$、$I_C=1.48\,\mathrm{mA}$。基極電壓須為 $V_B=1.2+0.7=1.9\,\mathrm{V}$。

$$
R_B=\frac{2.8-1.9}{20\,\mu\mathrm{A}}=45\,\mathrm{k\Omega}
$$

$$
R_E=\frac{1.2}{1.5\,\mathrm{mA}}=800\,\Omega,\qquad R_C=\frac{10-6.3}{1.48\,\mathrm{mA}}=2.5\,\mathrm{k\Omega}
$$

驗算基極迴路：$20\,\mu\mathrm{A}\times45\,\mathrm{k\Omega}+0.7+1.2=2.8\,\mathrm{V}$。集極迴路：$1.48\,\mathrm{mA}\times2.5\,\mathrm{k\Omega}+6.3=10\,\mathrm{V}$。因 $V_C>V_B$，設計點確實在順向主動區。

</template>
</PracticeCard>

<PracticeCard type="example" id="elec-ch6-example-6-8" title="含基極負載的分壓偏壓分析" source="自編例題 · Chapter 6" topic="BJT 分壓偏壓">

電源為 $15\,\mathrm{V}$ 的 NPN 電晶體偏壓電路如下：$R_1=47\,\mathrm{k\Omega}$ 介於電源與基極，$R_2=10\,\mathrm{k\Omega}$ 介於基極與地；集極經 $R_C=3.3\,\mathrm{k\Omega}$ 接電源，射極經 $R_E=1.2\,\mathrm{k\Omega}$ 接地。假設 $\beta=90$、$V_{BE}=0.7\,\mathrm{V}$，忽略 Early 效應。不可忽略基極電流，求操作點 $I_C$、$V_{CE}$。

<template #solution>

基極分壓網路的戴維寧等效為

$$
V_{\mathrm{th}}=15\frac{10}{47+10}=2.632\,\mathrm{V},\qquad R_{\mathrm{th}}=47\parallel10=8.246\,\mathrm{k\Omega}
$$

由基極迴路 KVL，$V_{\mathrm{th}}=I_BR_{\mathrm{th}}+V_{BE}+I_ER_E$，且 $I_E=(\beta+1)I_B$，因此

$$
I_B=\frac{V_{\mathrm{th}}-0.7}{R_{\mathrm{th}}+91R_E}\approx16.447\,\mu\mathrm{A}
$$

得到 $I_C\approx1.4802\,\mathrm{mA}$、$I_E\approx1.4966\,\mathrm{mA}$、$V_E\approx1.796\,\mathrm{V}$、$V_B\approx2.496\,\mathrm{V}$、$V_C\approx10.115\,\mathrm{V}$。故

$$
V_{CE}=V_C-V_E\approx8.319\,\mathrm{V}
$$

$V_C>V_B$，所以主動區假設成立。以原分壓電路驗算，流入基極節點的電流 $(15-V_B)/R_1\approx266.043\,\mu\mathrm{A}$，而流出的電流 $V_B/R_2+I_B\approx266.043\,\mu\mathrm{A}$，KCL 成立。

</template>
</PracticeCard>

<PracticeCard type="example" id="elec-ch6-example-6-9" title="集極回授偏壓對 beta 變動的抑制" source="自編例題 · Chapter 6" topic="BJT 集極回授偏壓">

一個 NPN 電晶體的射極接地，集極經 $R_C=3.9\,\mathrm{k\Omega}$ 接至 $12\,\mathrm{V}$ 電源，基極經 $R_B=330\,\mathrm{k\Omega}$ 接至集極。取 $V_{BE}=0.7\,\mathrm{V}$，忽略 Early 效應。分別在 $\beta=60$ 和 $\beta=120$ 時計算 $I_C$、$V_C$，並說明回授如何影響偏壓穩定性。

<template #solution>

集極電阻同時供應基極及集極電流，因此其電流為 $I_B+I_C=(\beta+1)I_B$。使用 KVL：

$$
I_B=\frac{12-0.7}{R_B+(\beta+1)R_C}
$$

接著計算 $I_C=\beta I_B$ 與 $V_C=12-(\beta+1)I_BR_C$：

| $\beta$ | $I_B$ | $I_C$ | $V_C$ |
| --- | --- | --- | --- |
| $60$ | $19.898\,\mu\mathrm{A}$ | $1.1939\,\mathrm{mA}$ | $7.2663\,\mathrm{V}$ |
| $120$ | $14.092\,\mu\mathrm{A}$ | $1.6910\,\mathrm{mA}$ | $5.3502\,\mathrm{V}$ |

兩組均滿足 $V_C>V_B=0.7\,\mathrm{V}$，且回代 $I_BR_B=V_C-0.7$ 可驗證基極迴路。$\beta$ 加倍時，$I_C$ 僅增至原來的約 $1.42$ 倍；原因是 $I_C$ 增加會使 $V_C$ 降低，從而降低 $I_B$，形成負回授。

</template>
</PracticeCard>

<PracticeCard type="example" id="elec-ch6-example-6-10" title="Early 效應下的電流變化與輸出電阻" source="自編例題 · Chapter 6" topic="BJT Early 效應">

某 NPN 電晶體的基極－射極電壓固定。量測得 $V_{CE}=4\,\mathrm{V}$ 時 $I_C=1.2\,\mathrm{mA}$。若 Early 電壓 $V_A=80\,\mathrm{V}$，且在整個量測範圍內維持順向主動區，採用 $I_C=I_0(1+V_{CE}/V_A)$。求 $V_{CE}=12\,\mathrm{V}$ 時的集極電流，以及此模型所預測的輸出電阻 $r_o=1/(\partial I_C/\partial V_{CE})$。

<template #solution>

固定 $V_{BE}$ 時，$I_0$ 為常數。基準量測給出

$$
I_0=\frac{1.2}{1+4/80}\approx1.142857\,\mathrm{mA}
$$

因此

$$
I_C(12\,\mathrm{V})=I_0(1+12/80)\approx1.314286\,\mathrm{mA}
$$

$$
r_o=\frac{V_A}{I_0}=70\,\mathrm{k\Omega}
$$

驗算：電壓增加 $8\,\mathrm{V}$、電流增加約 $0.114286\,\mathrm{mA}$，兩者相除也是 $70\,\mathrm{k\Omega}$。在 $V_{CE}$ 遠小於 $V_A$ 時，這個結果通常近似為 $r_o\simeq V_A/I_C$。

</template>
</PracticeCard>

<PracticeCard type="example" id="elec-ch6-example-6-11" title="溫度變化造成射極偏壓漂移" source="自編例題 · Chapter 6" topic="BJT 溫度效應">

NPN 電晶體基極接至固定 $1.8\,\mathrm{V}$，射極經 $1\,\mathrm{k\Omega}$ 接地，集極經 $2.7\,\mathrm{k\Omega}$ 接至 $8\,\mathrm{V}$。假設 $\beta=99$ 不隨溫度變化，並採用簡化的定壓降模型：在 $20^\circ\mathrm{C}$ 時 $V_{BE}=0.72\,\mathrm{V}$，每升高 $1^\circ\mathrm{C}$ 壓降降低 $2\,\mathrm{mV}$。忽略 Early 效應，求溫度為 $20^\circ\mathrm{C}$ 與 $60^\circ\mathrm{C}$ 時的 $I_C$ 及 $V_C$。

<template #solution>

$60^\circ\mathrm{C}$ 時的模型壓降為 $0.72-40\times0.002=0.64\,\mathrm{V}$。由

$$
I_E=\frac{1.8-V_{BE}}{R_E},\qquad I_C=\frac{99}{100}I_E,\qquad V_C=8-I_CR_C
$$

分別得到：

| 溫度 | $I_E$ | $I_C$ | $V_C$ |
| --- | --- | --- | --- |
| $20^\circ\mathrm{C}$ | $1.08\,\mathrm{mA}$ | $1.0692\,\mathrm{mA}$ | $5.11316\,\mathrm{V}$ |
| $60^\circ\mathrm{C}$ | $1.16\,\mathrm{mA}$ | $1.1484\,\mathrm{mA}$ | $4.89932\,\mathrm{V}$ |

兩組的 $V_C$ 都高於 $1.8\,\mathrm{V}$，所以主動區假設成立。溫度上升造成 $V_{BE}$ 降低，射極電壓提高 $0.08\,\mathrm{V}$，集極電流增加 $79.2\,\mu\mathrm{A}$；集極電壓的下降量 $0.21384\,\mathrm{V}$ 也等於 $79.2\,\mu\mathrm{A}\times2.7\,\mathrm{k\Omega}$。

</template>
</PracticeCard>

<PracticeCard type="example" id="elec-ch6-example-6-12" title="互補電晶體的直流輸出與截止區" source="自編例題 · Chapter 6" topic="互補 BJT 直流分析">

NPN 與 PNP 電晶體的基極接在同一個基極節點，射極接在同一個輸出節點。NPN 集極接 $+5\,\mathrm{V}$，PNP 集極接 $-5\,\mathrm{V}$。輸出節點經 $R_L=1\,\mathrm{k\Omega}$ 接地，基極節點經 $R_S=2\,\mathrm{k\Omega}$ 接至輸入電壓源 $V_S$。兩顆均取 $\beta=49$，正向導通時 $|V_{BE}|=0.7\,\mathrm{V}$，未正向導通時忽略漏電。求 $V_S=+2.3\,\mathrm{V}$、$0.4\,\mathrm{V}$、$-2.3\,\mathrm{V}$ 時的輸出電壓並指出哪顆電晶體導通。忽略 Early 效應。

<template #solution>

正輸入時假設 NPN 導通，PNP 截止；負輸入時則相反。以正輸入為例，$V_B=V_o+0.7$、$I_E=V_o/R_L$、$I_B=I_E/50$。基極迴路 KVL 為

$$
V_S=\frac{V_oR_S}{50R_L}+V_o+0.7
$$

所以

$$
V_o=\frac{2.3-0.7}{1+2/50}\approx1.5385\,\mathrm{V}
$$

此時 $I_B\approx30.77\,\mu\mathrm{A}$、$V_B\approx2.2385\,\mathrm{V}$，回代得 $V_B+I_BR_S=2.3\,\mathrm{V}$，也有 $V_C>V_B$，NPN 在主動區，PNP 的射極－基極接面逆偏。負輸入的電路對稱，得到 $V_o\approx-1.5385\,\mathrm{V}$，由 PNP 導通，其集極電壓低於基極電壓。當 $V_S=0.4\,\mathrm{V}$，兩個射極接面皆未達正向導通的模型門檻，輸出電阻沒有電流，故 $V_o=0\,\mathrm{V}$。

</template>
</PracticeCard>
