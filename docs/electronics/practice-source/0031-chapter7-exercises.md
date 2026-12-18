---
title: Chapter 7 電晶體放大器章內練習題
description: 電晶體小訊號模型、單級放大器組態與離散偏壓 20 題自編短練習
---

# Chapter 7 章內練習題：電晶體放大器

<PracticeCard type="exercise" id="elec-ch7-exercise-7-1" title="由過驅動電壓與汲極電流計算 MOSFET 轉導" source="自編練習 · Chapter 7" topic="MOSFET 轉導 gm">

一顆操作於飽和區的 NMOS 電晶體，直流偏壓為 $I_D=0.8\,\mathrm{mA}$、$V_{OV}=0.4\,\mathrm{V}$。求此時的轉導 $g_m$；若維持相同電晶體尺寸 $(W/L)$，將直流電流提高至 $3.2\,\mathrm{mA}$，新的 $V_{OV}$ 與 $g_m$ 各為多少？

<template #solution>

由 $g_m=2I_D/V_{OV}$ 得 $g_m=2(0.8)/0.4=4.0\,\mathrm{mA/V}$。因固定 $W/L$ 時 $I_D\propto V_{OV}^2$，電流增為 $4$ 倍使過驅動電壓增為 $2$ 倍，即 $V_{OV}'=0.8\,\mathrm{V}$，故 $g_m'=2(3.2)/0.8=8.0\,\mathrm{mA/V}$。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch7-exercise-7-2" title="以尺寸參數計算 MOSFET 轉導與本質增益" source="自編練習 · Chapter 7" topic="MOSFET 小訊號參數">

已知某飽和區 NMOS 的製程參數 $k_n'=0.2\,\mathrm{mA/V^2}$、$W/L=25$、Early 電壓 $V_A=40\,\mathrm{V}$，直流汲極電流 $I_D=1.6\,\mathrm{mA}$。求 $g_m$、輸出電阻 $r_o$ 與本質增益 $A_0=g_mr_o$。

<template #solution>

$k_n=0.2\times25=5.0\,\mathrm{mA/V^2}$，因此 $g_m=\sqrt{2k_nI_D}=\sqrt{2(5)(1.6)}=4.0\,\mathrm{mA/V}$。輸出電阻 $r_o=V_A/I_D=40/1.6=25\,\mathrm{k\Omega}$，本質增益 $A_0=g_mr_o=4.0\times25=100\,\mathrm{V/V}$。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch7-exercise-7-3" title="檢驗 MOSFET 小訊號線性近似條件" source="自編練習 · Chapter 7" topic="MOSFET 小訊號條件">

某飽和區 NMOS 偏壓於 $V_{OV}=0.5\,\mathrm{V}$。若以非線性二次項相對於線性項不超過 $10\%$（即 $|v_{gs}|\le0.2V_{OV}$）作為小訊號線性門檻，求允許的最大 $|v_{gs}|$；當輸入訊號振幅為 $50\,\mathrm{mV}$ 時，二次項與線性項峰值之比值為多少？

<template #solution>

最大小訊號閘源振幅為 $0.2\times0.5=0.10\,\mathrm{V}=100\,\mathrm{mV}$。當 $|v_{gs}|=50\,\mathrm{mV}$ 時，非線性項與線性項之比為 $|v_{gs}|/(2V_{OV})=0.05/1.0=5\%$，滿足小訊號線性近似。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch7-exercise-7-4" title="BJT 小訊號參數 gm、rpi 與 re 計算" source="自編練習 · Chapter 7" topic="BJT 小訊號參數">

一顆主動區 NPN 電晶體偏壓於 $I_C=2.0\,\mathrm{mA}$，$\beta=120$，熱電壓取 $V_T=25\,\mathrm{mV}$。求混合 $\pi$ 模型之 $g_m$、$r_\pi$ 與 T 模型之 $r_e$。

<template #solution>

$g_m=I_C/V_T=2.0/0.025=80\,\mathrm{mA/V}$，$r_\pi=\beta/g_m=120/80=1.5\,\mathrm{k\Omega}$。由 $\alpha=120/121$ 得 $r_e=\alpha/g_m\approx12.40\,\Omega$。驗算 $(\beta+1)r_e=121\times12.397\,\Omega=1.5\,\mathrm{k\Omega}$。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch7-exercise-7-5" title="考量 Early 效應的 BJT 輸出電阻與本質增益" source="自編練習 · Chapter 7" topic="BJT 輸出電阻與本質增益">

某主動區 BJT 偏壓於 $I_C=0.5\,\mathrm{mA}$，Early 電壓 $V_A=75\,\mathrm{V}$，取 $V_T=25\,\mathrm{mV}$。求 $g_m$、$r_o$ 與本質增益 $A_0=g_mr_o$，並說明 $A_0$ 是否隨直流電流 $I_C$ 改變。

<template #solution>

$g_m=0.5/0.025=20\,\mathrm{mA/V}$，$r_o=75/0.5=150\,\mathrm{k\Omega}$，故 $A_0=g_mr_o=3000\,\mathrm{V/V}$。因 $g_mr_o=(I_C/V_T)(V_A/I_C)=V_A/V_T$，在一階模型中本質增益與 $I_C$ 無關。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch7-exercise-7-6" title="檢驗 BJT 小訊號線性條件與輸出上限" source="自編練習 · Chapter 7" topic="BJT 小訊號條件">

一個基本共射極放大器無射極電阻，小訊號電壓增益為 $A_v=-50\,\mathrm{V/V}$，熱電壓 $V_T=25\,\mathrm{mV}$。若要求 $|v_{be}|\le5\,\mathrm{mV}$ 以維持指數特性的線性近似，求允許的最大輸入訊號振幅與對應之輸出訊號振幅。

<template #solution>

因射極交流接地，$v_{be}=v_i$，故最大輸入振幅為 $5\,\mathrm{mV}$。對應之最大線性輸出訊號振幅為 $|v_o|=|A_v|\cdot|v_i|=50\times5\,\mathrm{mV}=250\,\mathrm{mV}$。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch7-exercise-7-7" title="基本共源極放大器的開路與帶載增益" source="自編練習 · Chapter 7" topic="共源極放大器 (CS)">

某共源極放大器之小訊號參數為 $g_m=3\,\mathrm{mA/V}$、$r_o=\infty$，汲極電阻 $R_D=4\,\mathrm{k\Omega}$。求開路電壓增益 $A_{vo}$，以及透過耦合電容接上負載電阻 $R_L=12\,\mathrm{k\Omega}$ 後的帶載電壓增益 $A_v$。

<template #solution>

開路增益 $A_{vo}=-g_mR_D=-3\times4=-12\,\mathrm{V/V}$。接上 $R_L$ 後，交流負載變為 $R_D\parallel R_L=4\parallel12=3\,\mathrm{k\Omega}$，故帶載增益 $A_v=-3\times3=-9.0\,\mathrm{V/V}$。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch7-exercise-7-8" title="含通道長度調變的 CS 放大器輸出電阻與增益" source="自編練習 · Chapter 7" topic="共源極放大器 (CS)">

一個共源極放大器具有 $g_m=2.5\,\mathrm{mA/V}$、$r_o=40\,\mathrm{k\Omega}$、$R_D=8\,\mathrm{k\Omega}$ 與負載 $R_L=8\,\mathrm{k\Omega}$。求輸出電阻 $R_o$（不含 $R_L$）、開路電壓增益 $A_{vo}$ 與帶載電壓增益 $A_v$。

<template #solution>

$R_o=R_D\parallel r_o=8\parallel40\approx6.667\,\mathrm{k\Omega}$，開路增益 $A_{vo}=-g_mR_o=-2.5\times6.6667\approx-16.67\,\mathrm{V/V}$。帶載時等效負載為 $R_o\parallel R_L=6.6667\parallel8\approx3.636\,\mathrm{k\Omega}$，故 $A_v=-2.5\times3.6364\approx-9.091\,\mathrm{V/V}$。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch7-exercise-7-9" title="源極退化電阻對 CS 增益與線性輸入範圍的影響" source="自編練習 · Chapter 7" topic="源極退化 CS 放大器">

某共源極放大器有 $g_m=5\,\mathrm{mA/V}$、$R_D=6\,\mathrm{k\Omega}$、$r_o=\infty$、無外接負載。若在源極串入未旁路電阻 $R_s=400\,\Omega$，求新的電壓增益 $A_v$，以及在相同 $|v_{gs}|$ 限制下最大允許輸入振幅提高的倍數。

<template #solution>

退化因子為 $1+g_mR_s=1+5(0.4)=3$。原增益為 $-g_mR_D=-30\,\mathrm{V/V}$，加入 $R_s$ 後降為 $A_v=-30/3=-10\,\mathrm{V/V}$；同時因 $v_i=(1+g_mR_s)v_{gs}$，最大允許輸入振幅提升為原來的 $3$ 倍。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch7-exercise-7-10" title="基本共射極放大器的輸入電阻與整體增益" source="自編練習 · Chapter 7" topic="共射極放大器 (CE)">

一個 NPN 共射極放大器偏壓於 $I_C=1.5\,\mathrm{mA}$，$\beta=100$、$V_T=25\,\mathrm{mV}$、$r_o=\infty$。已知基極等效偏壓電阻 $R_B=10\,\mathrm{k\Omega}$、$R_C=3\,\mathrm{k\Omega}$、$R_L=6\,\mathrm{k\Omega}$、$R_{\mathrm{sig}}=1\,\mathrm{k\Omega}$。求 $R_{\mathrm{in}}$、$A_v$ 與整體電壓增益 $G_v$。

<template #solution>

$g_m=1.5/0.025=60\,\mathrm{mA/V}$，$r_\pi=100/60\approx1.667\,\mathrm{k\Omega}$。故 $R_{\mathrm{in}}=10\parallel1.6667\approx1.429\,\mathrm{k\Omega}$，$A_v=-60(3\parallel6)=-120\,\mathrm{V/V}$，整體增益 $G_v=\frac{1.4286}{2.4286}(-120)\approx-70.59\,\mathrm{V/V}$。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch7-exercise-7-11" title="射極退化電阻提升 CE 輸入電阻與降低增益" source="自編練習 · Chapter 7" topic="射極退化 CE 放大器">

一個共射極放大器的電晶體參數為 $\beta=100$、$r_\pi=2\,\mathrm{k\Omega}$、$r_o=\infty$，集極電阻 $R_C=4\,\mathrm{k\Omega}$（開路輸出），並在射極串入未旁路的 $R_e=200\,\Omega$。求由基極看入的輸入電阻 $R_{ib}$ 與電壓增益 $A_v$。

<template #solution>

$R_{ib}=r_\pi+(\beta+1)R_e=2+101(0.2)=22.2\,\mathrm{k\Omega}$。電壓增益 $A_v=-\beta R_C/R_{ib}=-100(4)/22.2\approx-18.02\,\mathrm{V/V}$。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch7-exercise-7-12" title="共閘極放大器的輸入電阻與電壓增益" source="自編練習 · Chapter 7" topic="共閘極放大器 (CG)">

一個共閘極（CG）放大器滿足 $g_m=4\,\mathrm{mA/V}$、$r_o=\infty$、$R_D=5\,\mathrm{k\Omega}$（開路輸出），由內阻 $R_{\mathrm{sig}}=250\,\Omega$ 的訊號源從源極輸入。求 $R_{\mathrm{in}}$、$A_v$ 與整體電壓增益 $G_v$。

<template #solution>

$R_{\mathrm{in}}=1/g_m=250\,\Omega$，$A_v=g_mR_D=4\times5=20\,\mathrm{V/V}$。由於 $R_{\mathrm{in}}=R_{\mathrm{sig}}$，輸入分壓比為 $0.5$，故整體增益 $G_v=0.5\times20=10\,\mathrm{V/V}$。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch7-exercise-7-13" title="共基極放大器的輸入電阻與電流增益" source="自編練習 · Chapter 7" topic="共基極放大器 (CB)">

一個 NPN 共基極（CB）放大器偏壓於 $I_C=1\,\mathrm{mA}$，$\beta=100$、$V_T=25\,\mathrm{mV}$、$r_o=\infty$。集極電阻 $R_C=4\,\mathrm{k\Omega}$（無外接負載），訊號源內阻 $R_{\mathrm{sig}}=50\,\Omega$。求輸入電阻 $R_{\mathrm{in}}$、短路電流增益 $A_i$ 與整體電壓增益 $G_v$。

<template #solution>

$\alpha=100/101\approx0.9901$，輸入電阻 $R_{\mathrm{in}}=r_e=\alpha V_T/I_C\approx24.75\,\Omega$，短路電流增益即為 $A_i=\alpha\approx0.9901\,\mathrm{A/A}$。整體電壓增益 $G_v=\frac{\alpha R_C}{R_{\mathrm{sig}}+r_e}=\frac{(100/101)(4000)}{50+24.752}\approx52.98\,\mathrm{V/V}$。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch7-exercise-7-14" title="源極跟隨器的電壓增益與輸出電阻" source="自編練習 · Chapter 7" topic="源極跟隨器 (CD)">

一個 NMOS 源極跟隨器具有 $g_m=4\,\mathrm{mA/V}$、$r_o=\infty$，源極接負載 $R_L=1\,\mathrm{k\Omega}$。求電壓增益 $A_v$ 與不含 $R_L$ 的輸出電阻 $R_o$。

<template #solution>

$A_v=\frac{g_mR_L}{1+g_mR_L}=\frac{4(1)}{1+4(1)}=0.80\,\mathrm{V/V}$，輸出電阻 $R_o=1/g_m=250\,\Omega$。驗算 $1\times\frac{1000}{1000+250}=0.80\,\mathrm{V/V}$。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch7-exercise-7-15" title="射極跟隨器的輸入電阻、增益與輸出電阻" source="自編練習 · Chapter 7" topic="射極跟隨器 (CC)">

一個 NPN 射極跟隨器具有 $\beta=100$、$r_\pi=2.5\,\mathrm{k\Omega}$、$r_o=\infty$，射極接負載 $R_L=500\,\Omega$，基極由內阻 $R_{\mathrm{sig}}=5\,\mathrm{k\Omega}$ 的訊號源直接驅動。求由基極看入的 $R_{\mathrm{in}}$、電壓增益 $A_v$ 與不含 $R_L$ 的輸出電阻 $R_o$。

<template #solution>

$R_{\mathrm{in}}=r_\pi+(\beta+1)R_L=2.5+101(0.5)=53.0\,\mathrm{k\Omega}$；$A_v=\frac{(\beta+1)R_L}{R_{\mathrm{in}}}=\frac{50.5}{53.0}\approx0.9528\,\mathrm{V/V}$；$R_o=\frac{R_{\mathrm{sig}}+r_\pi}{\beta+1}=\frac{7.5\,\mathrm{k\Omega}}{101}\approx74.26\,\Omega$。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch7-exercise-7-16" title="基本單級放大器組態的阻抗與反相特性比較" source="自編練習 · Chapter 7" topic="單級放大器組態比較">

比較單級電晶體放大器的三類基本組態（CS/CE、CG/CB、CD/CC），分別指出哪一類組態：(a) 兼具電壓放大與反相輸出；(b) 輸入電阻極低且適合作為電流緩衝器；(c) 電壓增益略小於 $1$ 且適合作為低阻負載的電壓緩衝器。

<template #solution>

(a) **CS / CE 組態**：提供顯著反相電壓增益，是最核心的電壓放大級；  
(b) **CG / CB 組態**：非反相、輸入電阻低（$1/g_m$ 或 $r_e$）、電流增益接近 $1$，適合作為電流緩衝器或高頻放大級；  
(c) **CD（源極跟隨器）/ CC（射極跟隨器）組態**：非反相、高輸入電阻、低輸出電阻、電壓增益略小於 $1$，適合作為驅動低阻負載的電壓緩衝級。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch7-exercise-7-17" title="耦合電容與旁路電容在直流與交流分析中的角色" source="自編練習 · Chapter 7" topic="離散式放大器電容等效">

在離散式分壓偏壓 CE 放大器中，簡述輸入／輸出耦合電容 $C_{C1}, C_{C2}$ 與射極旁路電容 $C_E$ 在「直流偏壓分析」與「中頻段交流分析」時分別應視為開路或短路，並說明加入 $C_E$ 的主要目的。

<template #solution>

**直流分析**：所有電容均視為**開路**，使訊號源與負載不影響靜態工作點，且直流射極電阻 $R_E$ 完整保留以穩定偏壓。  
**中頻交流分析**：耦合與旁路電容容抗極小，均視為**短路**。加入 $C_E$ 的目的在於將射極於交流訊號下接地，藉此在不犧牲直流偏壓穩定性的前提下，消除射極退化對中頻電壓增益的衰減。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch7-exercise-7-18" title="直流負載線與交流負載線的斜率差異" source="自編練習 · Chapter 7" topic="直流與交流負載線">

某旁路射極的 CE 放大器直流偏壓於 $I_{CQ}=2\,\mathrm{mA}$、$V_{CEQ}=6\,\mathrm{V}$，集極電阻 $R_C=4\,\mathrm{k\Omega}$，輸出端透過大耦合電容接上 $R_L=4\,\mathrm{k\Omega}$。求直流負載線與中頻交流負載線在 $(v_{CE}, i_C)$ 平面上的斜率，並說明兩線的交點座標。

<template #solution>

直流負載線（忽略 $R_E$ 時）斜率為 $-1/R_C=-0.25\,\mathrm{mA/V}$；中頻時交流等效負載為 $R_{AC}=R_C\parallel R_L=2\,\mathrm{k\Omega}$，故交流負載線斜率為 $-1/R_{AC}=-0.50\,\mathrm{mA/V}$，較直流負載線更陡峭。兩條直線必交於靜態工作點 $Q(6\,\mathrm{V},\,2\,\mathrm{mA})$。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch7-exercise-7-19" title="射極部分旁路電阻對交流增益的控制" source="自編練習 · Chapter 7" topic="部分旁路射極退化">

一個 CE 放大器的射極總直流電阻 $2\,\mathrm{k\Omega}$ 拆分為串聯的 $R_{E1}=200\,\Omega$（未旁路）與 $R_{E2}=1.8\,\mathrm{k\Omega}$（由 $C_E$ 旁路）。已知 $I_C=1\,\mathrm{mA}$、$\beta=100$、$V_T=25\,\mathrm{mV}$、$R_C=4\,\mathrm{k\Omega}$（開路輸出）、$r_o=\infty$。求中頻段電壓增益 $A_v$。

<template #solution>

中頻時 $R_{E2}$ 被 $C_E$ 短路，交流射極退化電阻僅為 $R_{E1}=200\,\Omega$。因 $r_\pi=\beta V_T/I_C=2.5\,\mathrm{k\Omega}$，得

$$
A_v=-\frac{\beta R_C}{r_\pi+(\beta+1)R_{E1}}=-\frac{100(4)}{2.5+101(0.2)}=-\frac{400}{22.7}\approx-17.62\,\mathrm{V/V}
$$

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch7-exercise-7-20" title="由工作點估算 CE 放大器的最大不失真輸出擺幅" source="自編練習 · Chapter 7" topic="最大訊號擺幅">

一個旁路射極的 CE 放大器具有靜態工作點 $I_{CQ}=2\,\mathrm{mA}$、$V_{CEQ}=5\,\mathrm{V}$，飽和壓降 $V_{CE,\mathrm{sat}}=0.2\,\mathrm{V}$，中頻等效交流負載 $R_{AC}=R_C\parallel R_L=2\,\mathrm{k\Omega}$。求輸出訊號的正半週上限（截止限制）、負半週上限（飽和限制），以及最大對稱不失真輸出振幅。

<template #solution>

正半週截止限制為 $v_{o,\mathrm{pos}}=I_{CQ}R_{AC}=2\times2=4.0\,\mathrm{V}$；負半週飽和限制為 $v_{o,\mathrm{neg}}=V_{CEQ}-V_{CE,\mathrm{sat}}=5-0.2=4.8\,\mathrm{V}$。兩者取較小值，最大對稱不失真輸出振幅為 $4.0\,\mathrm{V}$（峰對峰值 $8.0\,\mathrm{V}$）。

</template>
</PracticeCard>
