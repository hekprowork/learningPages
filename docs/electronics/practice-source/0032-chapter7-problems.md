---
title: Chapter 7 電晶體放大器綜合習題（自編）
---

# Chapter 7 電晶體放大器綜合習題（自編）

<PracticeCard id="elec-ch7-problem-7-1" title="NMOS 放大器 VTC 關鍵轉折點與線性區斜率" type="homework" source="自編習題 · Chapter 7" topic="放大器基本原理與 VTC">

一個基本 NMOS 共源極放大器以 $V_{DD}=6\,\mathrm{V}$ 供電，$R_D=2\,\mathrm{k\Omega}$，源極接地。電晶體參數為 $k_n=4\,\mathrm{mA/V^2}$、$V_t=0.8\,\mathrm{V}$，忽略通道長度調變。(a) 求進入三極區的飽和邊界點 $(v_{GS,B}, v_{DS,B})$；(b) 若欲將靜態汲極電壓設於 $V_{DQ}=3.5\,\mathrm{V}$，求所需的直流 $V_{GSQ}$、轉導 $g_m$ 與小訊號電壓增益 $A_v$。

<template #solution>

(a) 飽和邊界滿足 $v_{DS,B}=V_{OV,B}=6-\frac{1}{2}(4)(2)V_{OV,B}^2$，整理得 $4V_{OV,B}^2+V_{OV,B}-6=0$。取正根 $V_{OV,B}=(-1+\sqrt{97})/8\approx1.1061\,\mathrm{V}$，故 $v_{GS,B}=0.8+1.1061\approx1.906\,\mathrm{V}$、$v_{DS,B}\approx1.106\,\mathrm{V}$。

(b) $V_{DQ}=3.5\,\mathrm{V}$ 時，$I_{DQ}=(6-3.5)/2=1.25\,\mathrm{mA}$，$V_{OV,Q}=\sqrt{2(1.25)/4}\approx0.7906\,\mathrm{V}$，因此 $V_{GSQ}\approx1.591\,\mathrm{V}$。此時 $g_m=k_nV_{OV,Q}\approx3.162\,\mathrm{mA/V}$，$A_v=-g_mR_D\approx-6.325\,\mathrm{V/V}$。因 $V_{DQ}=3.5\,\mathrm{V}>V_{OV,Q}$，確在飽和區。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-2" title="固定電流下過驅動電壓對轉導與尺寸的取捨" type="homework" source="自編習題 · Chapter 7" topic="MOSFET 轉導設計取捨">

一顆飽和區 NMOS 必須偏壓於固定直流電流 $I_D=1.0\,\mathrm{mA}$，製程參數 $k_n'=0.25\,\mathrm{mA/V^2}$。分別在 $V_{OV}=0.25\,\mathrm{V}$ 與 $V_{OV}=0.50\,\mathrm{V}$ 兩種設計下，計算所需的寬長比 $W/L$ 與轉導 $g_m$，並說明固定功耗下提高 $g_m$ 所付出的面積代價。

<template #solution>

利用 $g_m=2I_D/V_{OV}$ 與 $W/L=2I_D/(k_n'V_{OV}^2)$：

- $V_{OV}=0.25\,\mathrm{V}$：$g_m=8.0\,\mathrm{mA/V}$，$W/L=2/(0.25\times0.0625)=128$。
- $V_{OV}=0.50\,\mathrm{V}$：$g_m=4.0\,\mathrm{mA/V}$，$W/L=2/(0.25\times0.25)=32$。

在固定偏壓電流下，欲將 $g_m$ 提高為 $2$ 倍，必須將 $V_{OV}$ 減半，而 $W/L$ 需放大為原來的 $4$ 倍（面積與寄生電容同步增加）。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-3" title="MOSFET 小訊號波形與二階失真比例估算" type="homework" source="自編習題 · Chapter 7" topic="MOSFET 小訊號與失真">

一個源極接地的 NMOS 放大器以 $V_{DD}=5\,\mathrm{V}$ 供電，$R_D=4\,\mathrm{k\Omega}$，電晶體參數為 $k_n=4\,\mathrm{mA/V^2}$、$V_t=1.0\,\mathrm{V}$、$V_A=50\,\mathrm{V}$。閘極施加 $v_{GS}(t)=1.5+0.05\sin(\omega t)\,\mathrm{V}$。(a) 直流分析忽略通道長度調變，求 $I_D$ 與 $V_D$；(b) 納入 $r_o$ 求小訊號電壓增益 $A_v$ 與輸出交流振幅；(c) 估算汲極電流中二次諧波成分與基頻成分振幅之比（$\hat{V}_{gs}/(4V_{OV})$）。

<template #solution>

(a) $V_{OV}=1.5-1.0=0.5\,\mathrm{V}$，故 $I_D=\frac{1}{2}(4)(0.5)^2=0.50\,\mathrm{mA}$，$V_D=5-(0.5)(4)=3.0\,\mathrm{V}$。

(b) $g_m=k_nV_{OV}=2.0\,\mathrm{mA/V}$，$r_o=V_A/I_D=50/0.5=100\,\mathrm{k\Omega}$。小訊號增益 $A_v=-g_m(R_D\parallel r_o)=-2(4\parallel100)\approx-7.692\,\mathrm{V/V}$，故輸出交流振幅為 $7.692\times0.05\approx0.3846\,\mathrm{V}$。

(c) 展開 $i_D=\frac{1}{2}k_n(V_{OV}+\hat{V}_{gs}\sin\omega t)^2$，基頻振幅為 $k_nV_{OV}\hat{V}_{gs}$，二次諧波振幅為 $\frac{1}{4}k_n\hat{V}_{gs}^2$，兩者比值為 $\hat{V}_{gs}/(4V_{OV})=0.05/2.0=2.5\%$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-4" title="固定集極電流下 beta 變動對小訊號參數的影響" type="homework" source="自編習題 · Chapter 7" topic="BJT 小訊號模型">

一顆主動區 NPN 電晶體以定電流源偏壓於 $I_C=2.0\,\mathrm{mA}$，Early 電壓 $V_A=80\,\mathrm{V}$，熱電壓 $V_T=25\,\mathrm{mV}$。分別針對 $\beta=50$ 與 $\beta=200$ 兩顆元件，計算 $g_m$、$r_o$、$r_\pi$ 與 $r_e$，並指出哪些參數對 $\beta$ 敏感。

<template #solution>

$g_m=2.0/0.025=80\,\mathrm{mA/V}$ 與 $r_o=80/2.0=40\,\mathrm{k\Omega}$ 皆僅取決於 $I_C$，與 $\beta$ 無關。

- $\beta=50$：$r_\pi=50/80=625\,\Omega$，$\alpha=50/51\approx0.9804$，$r_e=\alpha/g_m\approx12.26\,\Omega$。
- $\beta=200$：$r_\pi=200/80=2.50\,\mathrm{k\Omega}$，$\alpha=200/201\approx0.9950$，$r_e=\alpha/g_m\approx12.44\,\Omega$。

$\beta$ 增加為 $4$ 倍時，$r_\pi$ 同步增為 $4$ 倍；$r_e$ 僅微幅變動約 $1.5\%$，而 $g_m$ 與 $r_o$ 保持不變。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-5" title="同偏壓電流下 MOSFET 與 BJT 放大能力比較" type="homework" source="自編習題 · Chapter 7" topic="MOSFET 與 BJT 小訊號比較">

在相同直流偏壓電流 $1.0\,\mathrm{mA}$ 下，比較一顆 MOSFET（$V_{OV}=0.25\,\mathrm{V}$、$V_A=25\,\mathrm{V}$）與一顆 BJT（$\beta=100$、$V_T=25\,\mathrm{mV}$、$V_A=100\,\mathrm{V}$）之轉導 $g_m$、輸出電阻 $r_o$、本質增益 $A_0$ 與中頻小訊號輸入電阻（指閘極／基極端）。

<template #solution>

- **MOSFET**：$g_m=2(1)/0.25=8.0\,\mathrm{mA/V}$，$r_o=25/1=25\,\mathrm{k\Omega}$，$A_0=200\,\mathrm{V/V}$，低中頻輸入電阻 $R_{\mathrm{in}}\to\infty$。
- **BJT**：$g_m=1/0.025=40\,\mathrm{mA/V}$，$r_o=100/1=100\,\mathrm{k\Omega}$，$A_0=4000\,\mathrm{V/V}$，基極輸入電阻 $r_\pi=100/40=2.5\,\mathrm{k\Omega}$。

在相同直流電流下，BJT 擁有 $5$ 倍的轉導與 $20$ 倍的本質增益，但須承擔有限的基極輸入電阻；MOSFET 則具備極高的閘極輸入電阻。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-6" title="電容耦合分壓偏壓共源極放大器完整分析" type="homework" source="自編習題 · Chapter 7" topic="離散式 CS 放大器">

如圖所示之分壓偏壓 NMOS 共源極放大器，採用 $V_{DD}=12\,\mathrm{V}$ 供電，電阻值為 $R_{G1}=3\,\mathrm{M\Omega}$、$R_{G2}=1\,\mathrm{M\Omega}$、$R_D=4\,\mathrm{k\Omega}$、$R_S=1\,\mathrm{k\Omega}$、$R_L=12\,\mathrm{k\Omega}$、$R_{\mathrm{sig}}=50\,\mathrm{k\Omega}$。所有電容在中頻段均視為短路。電晶體參數為 $k_n=2\,\mathrm{mA/V^2}$、$V_t=1\,\mathrm{V}$、$V_A=100\,\mathrm{V}$。

![自編分壓偏壓共源極放大器電路](../assets/images/ch7-original-p6.svg)

(a) 忽略通道長度調變求直流工作點 $(I_D, V_S, V_D)$ 並驗證飽和區；  
(b) 納入 $r_o$ 求中頻段之 $R_{\mathrm{in}}$、$R_o$（不含 $R_L$）、$A_v$ 與整體電壓增益 $G_v$。

<template #solution>

(a) 直流下 $I_G=0$，分壓得 $V_G=12\times\frac{1}{3+1}=3.0\,\mathrm{V}$，$V_{GS}=3-I_DR_S=3-I_D$（$I_D$ 單位為 $\mathrm{mA}$）。代入飽和電流式：

$$
I_D=\frac{1}{2}(2)(3-I_D-1)^2=(2-I_D)^2 \implies I_D^2-5I_D+4=0
$$

解得 $I_D=1.0\,\mathrm{mA}$ 或 $4.0\,\mathrm{mA}$；後者使 $V_{GS}=-1\,\mathrm{V}<V_t$ 不合理，故取 $I_D=1.0\,\mathrm{mA}$。得 $V_S=1.0\,\mathrm{V}$、$V_{GS}=2.0\,\mathrm{V}$、$V_{OV}=1.0\,\mathrm{V}$、$V_D=12-4(1)=8.0\,\mathrm{V}$。因 $V_{DS}=7.0\,\mathrm{V}>V_{OV}$，確在飽和區。

(b) 小訊號參數：$g_m=k_nV_{OV}=2.0\,\mathrm{mA/V}$，$r_o=100/1=100\,\mathrm{k\Omega}$。$C_S$ 將源極交流接地，故

$$
R_{\mathrm{in}}=R_{G1}\parallel R_{G2}=3\parallel1=750\,\mathrm{k\Omega},\qquad R_o=R_D\parallel r_o=4\parallel100\approx3.846\,\mathrm{k\Omega}
$$

$$
A_v=-g_m(R_D\parallel R_L\parallel r_o)=-2(4\parallel12\parallel100)\approx-5.825\,\mathrm{V/V}
$$

$$
G_v=\frac{750}{750+50}(-5.8252)\approx-5.461\,\mathrm{V/V}
$$

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-7" title="源極旁路與未旁路 CS 放大器的增益與線性範圍比較" type="homework" source="自編習題 · Chapter 7" topic="源極退化 CS 放大器">

一個共源極放大器的電晶體偏壓於 $V_{OV}=0.4\,\mathrm{V}$、$g_m=3\,\mathrm{mA/V}$、$r_o=\infty$，元件為 $R_D=5\,\mathrm{k\Omega}$、$R_L=10\,\mathrm{k\Omega}$、$R_S=500\,\Omega$。比較「$R_S$ 完全旁路」與「$R_S$ 完全未旁路」兩種情況下的 (a) 帶載電壓增益 $A_v$；(b) 在維持小訊號條件 $|v_{gs}|\le0.2V_{OV}$ 下，允許的最大輸入振幅 $|v_i|_{\max}$ 與對應的輸出振幅 $|v_o|_{\max}$。

<template #solution>

等效負載 $R_L'=R_D\parallel R_L=5\parallel10=3.333\,\mathrm{k\Omega}$，且 $|v_{gs}|_{\max}=0.2(0.4)=80\,\mathrm{mV}$。

- **完全旁路**：$A_v=-g_mR_L'=-10.0\,\mathrm{V/V}$；$|v_i|_{\max}=|v_{gs}|_{\max}=80\,\mathrm{mV}$，$|v_o|_{\max}=10\times0.08=0.80\,\mathrm{V}$。
- **完全未旁路**：退化因子 $1+g_mR_S=1+3(0.5)=2.5$，故 $A_v=-10/2.5=-4.0\,\mathrm{V/V}$；$|v_i|_{\max}=2.5\times80=200\,\mathrm{mV}$，$|v_o|_{\max}=4\times0.20=0.80\,\mathrm{V}$。

未旁路源極電阻雖將增益縮減為 $1/2.5$，但能容許 $2.5$ 倍的輸入訊號，並在相同線性失真門檻下維持相同的最大線性輸出振幅。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-8" title="汲極回授偏壓 CS 放大器的輸入電阻與增益" type="homework" source="自編習題 · Chapter 7" topic="汲極回授偏壓 CS">

一個汲極回授偏壓 NMOS 放大器以 $V_{DD}=9\,\mathrm{V}$ 供電，源極接地，$R_D=6\,\mathrm{k\Omega}$，閘極透過回授電阻 $R_G=100\,\mathrm{k\Omega}$ 接至汲極。電晶體參數為 $k_n=0.5\,\mathrm{mA/V^2}$、$V_t=1.0\,\mathrm{V}$、$r_o=\infty$。輸入端以耦合電容接至 $R_{\mathrm{sig}}=10\,\mathrm{k\Omega}$ 訊號源，輸出端以耦合電容接至 $R_L=12\,\mathrm{k\Omega}$。(a) 求直流工作點 $(I_D, V_D)$ 與 $g_m$；(b) 考慮回授電阻 $R_G$ 的交流電流，求精確的 $A_v$、輸入電阻 $R_{\mathrm{in}}$ 與整體增益 $G_v$。

<template #solution>

(a) 直流下 $I_G=0$，故 $V_{GS}=V_D=9-6I_D$。代入飽和電流式：

$$
I_D=\frac{1}{2}(0.5)(9-6I_D-1)^2=(4-3I_D)^2 \implies 9I_D^2-25I_D+16=0
$$

因式分解為 $(I_D-1)(9I_D-16)=0$。$I_D=16/9\,\mathrm{mA}$ 會使 $V_D<V_t$，故唯一合理解為 $I_D=1.0\,\mathrm{mA}$、$V_D=V_{GS}=3.0\,\mathrm{V}$、$V_{OV}=2.0\,\mathrm{V}$、$g_m=k_nV_{OV}=1.0\,\mathrm{mA/V}$。

(b) 中頻等效負載 $R_L'=R_D\parallel R_L=6\parallel12=4\,\mathrm{k\Omega}$。對汲極節點列 KCL：

$$
\frac{v_o-v_i}{R_G}+g_mv_i+\frac{v_o}{R_L'}=0 \implies A_v=\frac{v_o}{v_i}=-\left(g_m-\frac{1}{R_G}\right)(R_G\parallel R_L')
$$

代入 $g_m=1\,\mathrm{mA/V}$、$R_G=100\,\mathrm{k\Omega}$、$R_G\parallel R_L'=100\parallel4=3.8462\,\mathrm{k\Omega}$：

$$
A_v=-(1-0.01)(3.8462)\approx-3.808\,\mathrm{V/V}
$$

由米勒等效得輸入電阻 $R_{\mathrm{in}}=\frac{R_G}{1-A_v}=\frac{100}{1+3.8077}\approx20.80\,\mathrm{k\Omega}$，整體增益 $G_v=\frac{20.80}{30.80}(-3.8077)\approx-2.571\,\mathrm{V/V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-9" title="含有限 ro 的共閘極放大器精確分析" type="homework" source="自編習題 · Chapter 7" topic="共閘極放大器 (CG)">

一個共閘極（CG）放大器的參數為 $g_m=4\,\mathrm{mA/V}$、$r_o=20\,\mathrm{k\Omega}$、$R_D=5\,\mathrm{k\Omega}$、$R_L=5\,\mathrm{k\Omega}$、$R_{\mathrm{sig}}=200\,\Omega$。(a) 納入有限 $r_o$ 推導並計算精確輸入電阻 $R_{\mathrm{in}}$，並與忽略 $r_o$ 時的 $1/g_m$ 比較；(b) 求精確的帶載電壓增益 $A_v$ 與整體電壓增益 $G_v$。

<template #solution>

等效交流負載 $R_L'=R_D\parallel R_L=2.5\,\mathrm{k\Omega}$。

(a) 閘極交流接地時，$v_{gs}=-v_i$，對汲極列 KCL 得 $\frac{v_o-v_i}{r_o}+\frac{v_o}{R_L'}-g_mv_i=0$，因此 $A_v=\frac{(1+g_mr_o)R_L'}{r_o+R_L'}$。又輸入電流 $i_i=v_o/R_L'$，故

$$
R_{\mathrm{in}}=\frac{v_i}{i_i}=\frac{R_L'}{A_v}=\frac{r_o+R_L'}{1+g_mr_o}=\frac{20+2.5}{1+80}\approx277.8\,\Omega
$$

相較忽略 $r_o$ 時的 $1/g_m=250\,\Omega$，輸入電阻因負載經 $r_o$ 反射而高出約 $11.1\%$。

(b) $A_v=R_L'/R_{\mathrm{in}}=2500/277.78=9.00\,\mathrm{V/V}$；整體增益 $G_v=\frac{277.78}{277.78+200}(9.00)\approx5.233\,\mathrm{V/V}$。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-10" title="源極跟隨器驅動低阻負載的增益與輸出電阻" type="homework" source="自編習題 · Chapter 7" topic="源極跟隨器 (CD)">

一個 NMOS 源極跟隨器具有 $g_m=4\,\mathrm{mA/V}$、$r_o=50\,\mathrm{k\Omega}$、$R_G=1\,\mathrm{M\Omega}$、$R_{\mathrm{sig}}=10\,\mathrm{k\Omega}$，並透過大耦合電容驅動低阻負載 $R_L=500\,\Omega$。求帶載電壓增益 $A_v$、整體電壓增益 $G_v$ 與輸出電阻 $R_o$（不含 $R_L$）。

<template #solution>

等效負載 $R_L'=R_L\parallel r_o=0.5\parallel50\approx0.49505\,\mathrm{k\Omega}$。

$$
A_v=\frac{g_mR_L'}{1+g_mR_L'}=\frac{4(0.49505)}{1+4(0.49505)}\approx0.6645\,\mathrm{V/V}
$$

$$
G_v=\frac{1000}{1010}(0.6645)\approx0.6579\,\mathrm{V/V},\qquad R_o=\frac{1}{g_m}\parallel r_o=250\,\Omega\parallel50\,\mathrm{k\Omega}\approx248.8\,\Omega
$$

由於 $1/g_m=250\,\Omega$ 已達 $R_L$ 的一半，源極跟隨器驅動 $500\,\Omega$ 負載時仍有明顯的分壓衰減。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-11" title="PMOS 共源極放大器的直流偏壓與小訊號分析" type="homework" source="自編習題 · Chapter 7" topic="PMOS 共源極放大器">

一個分壓偏壓 PMOS 共源極放大器以 $V_{DD}=9\,\mathrm{V}$ 供電：閘極由 $R_{G1}=300\,\mathrm{k\Omega}$（接 $V_{DD}$）與 $R_{G2}=600\,\mathrm{k\Omega}$（接地）偏壓；源極經 $R_S=1\,\mathrm{k\Omega}$（並聯大旁路電容 $C_S$）接至 $V_{DD}$；汲極經 $R_D=4\,\mathrm{k\Omega}$ 接地。輸入與輸出分別以大耦合電容接至 $R_{\mathrm{sig}}=20\,\mathrm{k\Omega}$ 與 $R_L=12\,\mathrm{k\Omega}$。電晶體參數為 $k_p=2\,\mathrm{mA/V^2}$、$|V_{tp}|=1\,\mathrm{V}$、$r_o=\infty$。求直流工作點 $(I_D, V_S, V_D)$ 與中頻段之 $R_{\mathrm{in}}$、$A_v$、$G_v$。

<template #solution>

**直流分析**：$V_G=9\times\frac{600}{900}=6.0\,\mathrm{V}$，$V_S=9-I_DR_S=9-I_D$，故 $V_{SG}=V_S-V_G=3-I_D$。代入 PMOS 飽和式：

$$
I_D=\frac{1}{2}(2)(3-I_D-1)^2=(2-I_D)^2 \implies I_D=1.0\,\mathrm{mA}
$$

得 $V_S=8.0\,\mathrm{V}$、$V_{SG}=2.0\,\mathrm{V}$、$V_{OV}=1.0\,\mathrm{V}$、$V_D=I_DR_D=4.0\,\mathrm{V}$。因 $V_{SD}=4.0\,\mathrm{V}>V_{OV}$，確在飽和區。

**小訊號分析**：$g_m=k_pV_{OV}=2.0\,\mathrm{mA/V}$。PMOS 的中頻小訊號模型與 NMOS 相同，$R_{\mathrm{in}}=300\parallel600=200\,\mathrm{k\Omega}$，

$$
A_v=-g_m(R_D\parallel R_L)=-2(4\parallel12)=-6.0\,\mathrm{V/V},\qquad G_v=\frac{200}{220}(-6)\approx-5.455\,\mathrm{V/V}
$$

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-12" title="離散式分壓偏壓 CE 放大器含 ro 完整分析" type="homework" source="自編習題 · Chapter 7" topic="離散式 CE 放大器">

一個分壓偏壓 NPN 共射極放大器採 $V_{CC}=15\,\mathrm{V}$ 供電，$R_1=80\,\mathrm{k\Omega}$、$R_2=20\,\mathrm{k\Omega}$、$R_E=1.5\,\mathrm{k\Omega}$（完全旁路）、$R_C=4\,\mathrm{k\Omega}$、$R_L=4\,\mathrm{k\Omega}$、$R_{\mathrm{sig}}=1\,\mathrm{k\Omega}$。已知 $\beta=100$、$V_{BE}=0.7\,\mathrm{V}$、$V_A=100\,\mathrm{V}$、$V_T=25\,\mathrm{mV}$。(a) 直流分析忽略 Early 效應求 $I_C$ 與 $V_C$；(b) 納入 $r_o$ 求中頻段 $R_{\mathrm{in}}$、$R_o$（不含 $R_L$）、$A_v$ 與 $G_v$。

<template #solution>

(a) $V_{TH}=15\times\frac{20}{100}=3.0\,\mathrm{V}$，$R_{TH}=80\parallel20=16\,\mathrm{k\Omega}$。

$$
I_B=\frac{3.0-0.7}{16+101(1.5)}=\frac{2.3}{167.5}\approx13.73\,\mu\mathrm{A},\qquad I_C=100I_B\approx1.373\,\mathrm{mA}
$$

$V_E=101I_B(1.5)\approx2.080\,\mathrm{V}$，$V_C=15-1.3731(4)\approx9.508\,\mathrm{V}>V_B\approx2.780\,\mathrm{V}$，為主動區。

(b) $g_m=1.3731/0.025\approx54.93\,\mathrm{mA/V}$，$r_\pi=100/54.925\approx1.821\,\mathrm{k\Omega}$，$r_o=100/1.3731\approx72.83\,\mathrm{k\Omega}$。

$$
R_{\mathrm{in}}=16\parallel1.8207\approx1.635\,\mathrm{k\Omega},\qquad R_o=4\parallel72.83\approx3.792\,\mathrm{k\Omega}
$$

$$
A_v=-g_m(R_C\parallel R_L\parallel r_o)=-54.925(2\parallel72.83)\approx-106.9\,\mathrm{V/V}
$$

$$
G_v=\frac{1.6346}{2.6346}(-106.915)\approx-66.33\,\mathrm{V/V}
$$

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-13" title="含部分旁路射極電阻的 CE 放大器完整分析" type="homework" source="自編習題 · Chapter 7" topic="部分旁路 CE 放大器">

如圖所示之部分旁路 NPN 共射極放大器以 $V_{CC}=12\,\mathrm{V}$ 供電，$R_1=75\,\mathrm{k\Omega}$、$R_2=25\,\mathrm{k\Omega}$、$R_{E1}=200\,\Omega$（未旁路）、$R_{E2}=1.8\,\mathrm{k\Omega}$（由 $C_E$ 旁路）、$R_C=3.6\,\mathrm{k\Omega}$、$R_L=7.2\,\mathrm{k\Omega}$、$R_{\mathrm{sig}}=1\,\mathrm{k\Omega}$。已知 $\beta=100$、$V_{BE}=0.7\,\mathrm{V}$、$V_T=25\,\mathrm{mV}$、$r_o=\infty$。

![自編部分旁路射極退化 CE 放大器電路](../assets/images/ch7-original-p13.svg)

(a) 求直流工作點 $(I_C, V_C)$ 並驗證主動區；(b) 求中頻段 $R_{ib}$、$R_{\mathrm{in}}$、$A_v$ 與整體電壓增益 $G_v$。

<template #solution>

(a) 直流下 $R_{E,\mathrm{DC}}=R_{E1}+R_{E2}=2.0\,\mathrm{k\Omega}$，$V_{TH}=12\times\frac{25}{100}=3.0\,\mathrm{V}$，$R_{TH}=75\parallel25=18.75\,\mathrm{k\Omega}$。

$$
I_B=\frac{3.0-0.7}{18.75+101(2.0)}=\frac{2.3}{220.75}\approx10.42\,\mu\mathrm{A},\qquad I_C\approx1.042\,\mathrm{mA}
$$

$V_E=101I_B(2.0)\approx2.105\,\mathrm{V}$，$V_C=12-1.0419(3.6)\approx8.249\,\mathrm{V}>V_B\approx2.805\,\mathrm{V}$，確在主動區。

(b) $g_m=1.0419/0.025\approx41.68\,\mathrm{mA/V}$，$r_\pi=100/41.676\approx2.400\,\mathrm{k\Omega}$。中頻下僅 $R_{E1}=200\,\Omega$ 留在交流路徑：

$$
R_{ib}=r_\pi+(\beta+1)R_{E1}=2.400+101(0.2)\approx22.60\,\mathrm{k\Omega},\qquad R_{\mathrm{in}}=18.75\parallel22.60\approx10.25\,\mathrm{k\Omega}
$$

等效交流負載 $R_L'=3.6\parallel7.2=2.4\,\mathrm{k\Omega}$，故

$$
A_v=-\frac{\beta R_L'}{R_{ib}}=-\frac{100(2.4)}{22.60}\approx-10.62\,\mathrm{V/V},\qquad G_v=\frac{10.248}{11.248}(-10.620)\approx-9.676\,\mathrm{V/V}
$$

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-14" title="集極回授偏壓 CE 放大器的交流輸入電阻與增益" type="homework" source="自編習題 · Chapter 7" topic="集極回授偏壓 CE">

一個集極回授偏壓 NPN 放大器以 $V_{CC}=10\,\mathrm{V}$ 供電，射極接地，$R_C=3\,\mathrm{k\Omega}$，基極經 $R_B=162\,\mathrm{k\Omega}$ 接回集極。輸入與輸出以大耦合電容分別接至 $R_{\mathrm{sig}}=1\,\mathrm{k\Omega}$ 與 $R_L=6\,\mathrm{k\Omega}$。已知 $\beta=100$、$V_{BE}=0.7\,\mathrm{V}$、$V_T=25\,\mathrm{mV}$、$r_o=\infty$。(a) 求直流工作點 $(I_B, I_C, V_C)$；(b) 考慮回授電阻 $R_B$ 的交流米勒效應，求中頻段之 $A_v$、$R_{\mathrm{in}}$ 與 $G_v$。

<template #solution>

(a) 由集極回授迴路 $10=(\beta+1)I_BR_C+I_BR_B+0.7$：

$$
I_B=\frac{9.3}{162+101(3)}=\frac{9.3}{465}=20.0\,\mu\mathrm{A},\qquad I_C=2.00\,\mathrm{mA}
$$

$V_C=10-2.02(3)=3.94\,\mathrm{V}>0.7\,\mathrm{V}$，確在主動區。

(b) $g_m=2.00/0.025=80\,\mathrm{mA/V}$，$r_\pi=100/80=1.25\,\mathrm{k\Omega}$，$R_L'=3\parallel6=2.0\,\mathrm{k\Omega}$。對集極節點列 KCL：

$$
A_v=-\left(g_m-\frac{1}{R_B}\right)(R_B\parallel R_L')=-\left(80-\frac{1}{162}\right)(162\parallel2)\approx-158.0\,\mathrm{V/V}
$$

受米勒效應影響，$R_B$ 等效並聯於輸入端為 $R_B/(1-A_v)=162/159.04\approx1.019\,\mathrm{k\Omega}$，故

$$
R_{\mathrm{in}}=r_\pi\parallel\frac{R_B}{1-A_v}=1.25\parallel1.0186\approx561.3\,\Omega,\qquad G_v=\frac{0.5613}{1.5613}(-158.04)\approx-56.81\,\mathrm{V/V}
$$

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-15" title="考量 ro 時帶射極退化 CE 放大器的輸出電阻" type="homework" source="自編習題 · Chapter 7" topic="射極退化輸出電阻">

一個 NPN 電晶體偏壓於 $I_C=1\,\mathrm{mA}$，$\beta=100$、$V_A=100\,\mathrm{V}$、$V_T=25\,\mathrm{mV}$，基極交流接地（$R_{\mathrm{sig}}=0$），射極接未旁路退化電阻 $R_e=500\,\Omega$，集極接 $R_C=5\,\mathrm{k\Omega}$。(a) 求從集極看入電晶體本身的輸出電阻 $R_{o,\mathrm{tr}}$；(b) 求併入 $R_C$ 後的總輸出電阻 $R_o$，並說明射極退化為何大幅提升 $R_{o,\mathrm{tr}}$。

<template #solution>

(a) $g_m=40\,\mathrm{mA/V}$，$r_\pi=2.5\,\mathrm{k\Omega}$，$r_o=100\,\mathrm{k\Omega}$。設 $R_e'=R_e\parallel r_\pi=0.5\parallel2.5\approx0.4167\,\mathrm{k\Omega}$，則射極退化輸出電阻公式給出

$$
R_{o,\mathrm{tr}}=r_o+R_e'(1+g_mr_o)=100+0.41667(1+4000)\approx1.767\,\mathrm{M\Omega}
$$

(b) 併入集極電阻後，$R_o=R_C\parallel R_{o,\mathrm{tr}}=5\,\mathrm{k\Omega}\parallel1.767\,\mathrm{M\Omega}\approx4.986\,\mathrm{k\Omega}$。當集極電壓上升使集極電流略增時，射極電壓隨之抬升而減小 $v_{be}$，形成電流串聯負回授，因而把電晶體輸出電阻放大約 $(1+g_mR_e')\approx17.7$ 倍。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-16" title="共基極放大器搭配低內阻訊號源的阻抗匹配" type="homework" source="自編習題 · Chapter 7" topic="共基極放大器 (CB)">

一個高頻共基極（CB）放大器需與 $R_{\mathrm{sig}}=50\,\Omega$ 的同軸訊號源達成輸入阻抗匹配（即 $R_{\mathrm{in}}=r_e=50\,\Omega$）。已知 $\beta=100$、$V_T=25\,\mathrm{mV}$、$r_o=\infty$，集極電阻 $R_C=4\,\mathrm{k\Omega}$，外接負載 $R_L=4\,\mathrm{k\Omega}$。求所需的直流射極偏壓電流 $I_E$、直流集極電流 $I_C$，以及阻抗匹配時的整體電壓增益 $G_v$。

<template #solution>

由 $r_e=V_T/I_E=50\,\Omega$，得所需直流射極電流：

$$
I_E=\frac{25\,\mathrm{mV}}{50\,\Omega}=0.50\,\mathrm{mA},\qquad I_C=\alpha I_E=\frac{100}{101}(0.50)\approx0.4950\,\mathrm{mA}
$$

等效交流負載 $R_L'=4\parallel4=2\,\mathrm{k\Omega}$，故整體電壓增益為

$$
G_v=\frac{\alpha R_L'}{R_{\mathrm{sig}}+r_e}=\frac{(100/101)(2000)}{50+50}\approx19.80\,\mathrm{V/V}
$$

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-17" title="射極跟隨器含偏壓電阻與 ro 的完整緩衝分析" type="homework" source="自編習題 · Chapter 7" topic="射極跟隨器 (CC)">

一個 NPN 射極跟隨器偏壓於 $I_C=2\,\mathrm{mA}$，$\beta=100$、$V_A=100\,\mathrm{V}$、$V_T=25\,\mathrm{mV}$。中頻等效電路中，基極等效偏壓電阻 $R_B=100\,\mathrm{k\Omega}$，射極偏壓電阻 $R_E=2\,\mathrm{k\Omega}$，透過耦合電容接負載 $R_L=500\,\Omega$，並由 $R_{\mathrm{sig}}=5\,\mathrm{k\Omega}$ 訊號源驅動。求 $R_{ib}$、總輸入電阻 $R_{\mathrm{in}}$、$A_v$、$G_v$ 與不含 $R_L$ 的輸出電阻 $R_o$。

<template #solution>

$g_m=80\,\mathrm{mA/V}$，$r_\pi=1.25\,\mathrm{k\Omega}$，$r_o=50\,\mathrm{k\Omega}$。射極總交流負載為 $R_L'=R_E\parallel R_L\parallel r_o=2\parallel0.5\parallel50\approx0.3968\,\mathrm{k\Omega}$。

$$
R_{ib}=r_\pi+(\beta+1)R_L'=1.25+101(0.39683)\approx41.33\,\mathrm{k\Omega},\qquad R_{\mathrm{in}}=100\parallel41.329\approx29.24\,\mathrm{k\Omega}
$$

$$
A_v=\frac{(\beta+1)R_L'}{R_{ib}}=\frac{40.079}{41.329}\approx0.9698\,\mathrm{V/V},\qquad G_v=\frac{29.243}{34.243}(0.9698)\approx0.8282\,\mathrm{V/V}
$$

移除 $R_L$ 並將訊號源短路，基極側等效源電阻為 $R_{\mathrm{sig}}'=R_{\mathrm{sig}}\parallel R_B=5\parallel100\approx4.762\,\mathrm{k\Omega}$，故

$$
R_o=R_E\parallel r_o\parallel\frac{R_{\mathrm{sig}}'+r_\pi}{\beta+1}=2000\parallel50000\parallel\frac{6011.9}{101}\approx57.74\,\Omega
$$

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-18" title="雙電源 PNP 共射極放大器的直流與小訊號分析" type="homework" source="自編習題 · Chapter 7" topic="PNP 共射極放大器">

一個雙電源 PNP 共射極放大器連接如下：射極經 $R_E=4\,\mathrm{k\Omega}$（並聯大旁路電容 $C_E$）接至 $+9\,\mathrm{V}$；基極經 $R_B=20\,\mathrm{k\Omega}$ 接地；集極經 $R_C=3\,\mathrm{k\Omega}$ 接至 $-9\,\mathrm{V}$。輸入與輸出以大耦合電容分別接至 $R_{\mathrm{sig}}=1\,\mathrm{k\Omega}$ 與 $R_L=6\,\mathrm{k\Omega}$。已知 $\beta=100$、$V_{EB}=0.7\,\mathrm{V}$、$V_T=25\,\mathrm{mV}$、$r_o=\infty$。求直流工作點 $(I_C, V_B, V_C)$ 與中頻段之 $R_{\mathrm{in}}$、$A_v$、$G_v$。

<template #solution>

**直流分析**：PNP 基極電流流出基極經 $R_B$ 至地，故 $V_B=+I_BR_B$。由 $+9\,\mathrm{V}$ 經射極與基極至地列 KVL：

$$
9=I_ER_E+V_{EB}+I_BR_B=I_B[101(4)+20]+0.7 \implies I_B=\frac{8.3}{424}\approx19.58\,\mu\mathrm{A}
$$

$I_C=100I_B\approx1.958\,\mathrm{mA}$，$V_B=I_BR_B\approx+0.392\,\mathrm{V}$，$V_E\approx1.092\,\mathrm{V}$，$V_C=-9+1.9575(3)\approx-3.127\,\mathrm{V}$。因 $V_C<V_B$，PNP 確在主動區。

**中頻交流分析**：PNP 小訊號模型與 NPN 完全相同，$g_m=1.9575/0.025\approx78.30\,\mathrm{mA/V}$，$r_\pi=100/78.302\approx1.277\,\mathrm{k\Omega}$。

$$
R_{\mathrm{in}}=20\parallel1.2771\approx1.201\,\mathrm{k\Omega},\qquad A_v=-g_m(R_C\parallel R_L)=-78.302(2)\approx-156.6\,\mathrm{V/V}
$$

$$
G_v=\frac{1.2005}{2.2005}(-156.60)\approx-85.43\,\mathrm{V/V}
$$

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-19" title="單級 CE 放大器的正負擺幅與截波輸入限制" type="homework" source="自編習題 · Chapter 7" topic="最大訊號擺幅">

一個旁路射極的 NPN 共射極放大器採 $V_{CC}=12\,\mathrm{V}$ 供電，已知直流工作點 $I_{CQ}=1.5\,\mathrm{mA}$、$V_{EQ}=2.0\,\mathrm{V}$，元件為 $R_C=3\,\mathrm{k\Omega}$、$R_L=6\,\mathrm{k\Omega}$，飽和壓降 $V_{CE,\mathrm{sat}}=0.3\,\mathrm{V}$，$\beta=100$、$V_T=25\,\mathrm{mV}$、$r_o=\infty$。(a) 求直流 $V_{CQ}$ 與 $V_{CEQ}$；(b) 求正負半週不失真輸出上限與最大對稱輸出振幅；(c) 依小訊號增益反算達到截波時所需的輸入振幅，並討論此數值與 BJT 線性小訊號條件的關係。

<template #solution>

(a) $V_{CQ}=12-1.5(3)=7.5\,\mathrm{V}$，$V_{CEQ}=7.5-2.0=5.5\,\mathrm{V}$。

(b) 等效交流負載 $R_{AC}=3\parallel6=2.0\,\mathrm{k\Omega}$。正半週截止上限為 $I_{CQ}R_{AC}=1.5(2)=3.0\,\mathrm{V}$；負半週飽和上限為 $V_{CEQ}-V_{CE,\mathrm{sat}}=5.5-0.3=5.2\,\mathrm{V}$。故最大對稱輸出振幅受限於截止區，為 $3.0\,\mathrm{V}$。

(c) $g_m=1.5/0.025=60\,\mathrm{mA/V}$，$|A_v|=60\times2=120\,\mathrm{V/V}$。若線性外推至 $3.0\,\mathrm{V}$ 截波，對應輸入振幅為 $3.0/120=25\,\mathrm{mV}$；但此值遠大於 $5\,\mathrm{mV}$ 的小訊號線性門檻，代表在尚未硬截波前，指數特性早已產生明顯的諧波失真。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-20" title="射極跟隨器驅動低阻負載的負半週截止限制" type="homework" source="自編習題 · Chapter 7" topic="射極跟隨器擺幅限制">

一個雙電源（$\pm10\,\mathrm{V}$）NPN 射極跟隨器的集極接 $+10\,\mathrm{V}$，射極經 $R_E=5\,\mathrm{k\Omega}$ 接至 $-10\,\mathrm{V}$。調整直流基極偏壓使靜態射極電壓 $V_{EQ}=0\,\mathrm{V}$，並在射極接上接地負載電阻 $R_L=1\,\mathrm{k\Omega}$。(a) 求靜態射極電流 $I_{EQ}$；(b) 當輸出向負半週擺動至 $v_o=-|v_o|$ 時，求使電晶體恰好進入截止區（$i_E=0$）的最大負向輸出振幅，並解釋為何它遠小於 $-10\,\mathrm{V}$。

<template #solution>

(a) 靜態時 $V_{EQ}=0\,\mathrm{V}$，負載無直流電流，故 $I_{EQ}=\frac{0-(-10)}{5\,\mathrm{k\Omega}}=2.0\,\mathrm{mA}$。

(b) 當輸出為負值 $v_o=-|v_o|$ 時，負載電流由地流入射極節點（大小 $|v_o|/R_L$），而電晶體僅能單向輸出電流（$i_E\ge0$）。當 $i_E=0$ 時，全數負載電流必須由 $R_E$ 吸收：

$$
\frac{|v_o|}{R_L}=\frac{10-|v_o|}{R_E} \implies \frac{|v_o|}{1}=\frac{10-|v_o|}{5} \implies |v_o|=\frac{10}{6}\approx1.667\,\mathrm{V}
$$

亦可用 $I_{EQ}(R_E\parallel R_L)=2\times(5\parallel1)=1.667\,\mathrm{V}$ 快速驗算。因為 $R_E$ 下拉電流受限於靜態偏壓電流，驅動低阻負載時負半週極易提早截止截波。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-21" title="兩級直接耦合 CS-CE 放大器的直流與級聯增益" type="homework" source="自編習題 · Chapter 7" topic="多級直接耦合放大器">

如圖所示之兩級直接耦合放大器以 $V_{DD}=10\,\mathrm{V}$ 供電：第一級為 NMOS 共源極（$Q_1$：$k_n=2\,\mathrm{mA/V^2}$、$V_t=1\,\mathrm{V}$，源極接地，閘極直流偏壓固定於 $V_{G1}=2\,\mathrm{V}$，$R_{D1}=3\,\mathrm{k\Omega}$）；第二級為 PNP 共射極（$Q_2$：$\beta_2=100$、$V_{EB2}=0.7\,\mathrm{V}$，基極直接接至 $Q_1$ 汲極，射極經 $R_{E2}=2.2\,\mathrm{k\Omega}$ 與大旁路電容接至 $V_{DD}$，集極經 $R_{C2}=3\,\mathrm{k\Omega}$ 接地，輸出經大耦合電容接 $R_L=6\,\mathrm{k\Omega}$）。兩級均忽略 $r_o$，取 $V_T=25\,\mathrm{mV}$。

![自編兩級直接耦合 CS-CE 放大器電路](../assets/images/ch7-original-p21.svg)

(a) 納入 $Q_2$ 基極電流求兩級直流工作點 $(I_{D1}, I_{C2}, V_{D1}, V_{C2})$；(b) 求第一級增益 $A_{v1}$、第二級增益 $A_{v2}$ 與總電壓增益 $A_v=v_o/v_i$。

<template #solution>

(a) $Q_1$ 源極接地、$V_{GS1}=2\,\mathrm{V}$，故 $I_{D1}=\frac{1}{2}(2)(2-1)^2=1.0\,\mathrm{mA}$。在 $D_1/B_2$ 節點，PNP 基極電流 $I_{B2}$ 流出 $B_2$ 並匯入 $Q_1$ 汲極，故流經 $R_{D1}$ 之電流為 $I_{D1}-I_{B2}$。由 $V_{D1}=V_{B2}=V_{E2}-0.7$ 得

$$
10-(1.0-I_{B2})(3)=10-101I_{B2}(2.2)-0.7 \implies 225.2I_{B2}=2.3 \implies I_{B2}\approx10.21\,\mu\mathrm{A}
$$

故 $I_{C2}=100I_{B2}\approx1.021\,\mathrm{mA}$，$V_{D1}=V_{B2}\approx7.031\,\mathrm{V}$，$V_{E2}\approx7.731\,\mathrm{V}$，$V_{C2}=I_{C2}R_{C2}\approx3.064\,\mathrm{V}$。驗證 $Q_1$ 滿足 $V_{DS1}=7.031>1\,\mathrm{V}$（飽和區），$Q_2$ 滿足 $V_{C2}<V_{B2}$（主動區）。

(b) $g_{m1}=2(1)=2.0\,\mathrm{mA/V}$，$g_{m2}=1.0213/0.025\approx40.85\,\mathrm{mA/V}$，$r_{\pi2}=100/40.853\approx2.448\,\mathrm{k\Omega}$。

$$
A_{v1}=-g_{m1}(R_{D1}\parallel r_{\pi2})=-2(3\parallel2.4478)\approx-2.696\,\mathrm{V/V}
$$

$$
A_{v2}=-g_{m2}(R_{C2}\parallel R_L)=-40.853(3\parallel6)\approx-81.71\,\mathrm{V/V}
$$

總電壓增益 $A_v=A_{v1}A_{v2}=(-2.6959)(-81.705)\approx+220.3\,\mathrm{V/V}$（經兩次反相後整體為非反相）。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-22" title="CE-EF 兩級放大器改善低阻負載衰減" type="homework" source="自編習題 · Chapter 7" topic="多級放大器與緩衝級">

一個 CE 放大級具有 $g_{m1}=40\,\mathrm{mA/V}$、$R_{C1}=4\,\mathrm{k\Omega}$、$r_{o1}=\infty$，必須驅動低阻負載 $R_L=200\,\Omega$。(a) 若將 $R_L$ 直接耦合至 CE 級輸出，求電壓增益 $A_{v,\mathrm{alone}}$；(b) 若在 CE 級與 $R_L$ 之間插入一級射極跟隨器（$I_{C2}=5\,\mathrm{mA}$、$\beta_2=100$、$V_T=25\,\mathrm{mV}$、$r_{o2}=\infty$，忽略偏壓電阻負載），求緩衝級輸入電阻 $R_{\mathrm{in2}}$、兩級增益 $A_{v1}, A_{v2}$ 與總增益 $A_{v,\mathrm{tot}}$，並計算增益提升倍數。

<template #solution>

(a) 直接驅動時，$A_{v,\mathrm{alone}}=-g_{m1}(R_{C1}\parallel R_L)=-40(4\parallel0.2)\approx-7.619\,\mathrm{V/V}$。

(b) 射極跟隨器參數：$g_{m2}=5/0.025=200\,\mathrm{mA/V}$，$r_{\pi2}=100/200=500\,\Omega$。

$$
R_{\mathrm{in2}}=r_{\pi2}+(\beta_2+1)R_L=0.5+101(0.2)=20.7\,\mathrm{k\Omega}
$$

$$
A_{v1}=-g_{m1}(R_{C1}\parallel R_{\mathrm{in2}})=-40(4\parallel20.7)\approx-134.1\,\mathrm{V/V},\qquad A_{v2}=\frac{101(0.2)}{20.7}\approx0.9758\,\mathrm{V/V}
$$

總增益 $A_{v,\mathrm{tot}}=A_{v1}A_{v2}\approx-130.9\,\mathrm{V/V}$，相較未加緩衝級提升了 $130.85/7.619\approx17.2$ 倍。

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-23" title="達靈頓射極跟隨器的小訊號輸入電阻與增益" type="homework" source="自編習題 · Chapter 7" topic="達靈頓放大器小訊號分析">

一個達靈頓（Darlington）NPN 射極跟隨器由 $Q_1$（$\beta_1=50$）與 $Q_2$（$\beta_2=100$）構成，直流偏壓使 $I_{E2}=5.0\,\mathrm{mA}$，輸出接負載 $R_L=500\,\Omega$。忽略兩顆電晶體之 $r_o$，取 $V_T=25\,\mathrm{mV}$。求兩級之 $r_{\pi1}, r_{\pi2}$、從 $Q_2$ 基極看入之 $R_{\mathrm{in2}}$、從 $Q_1$ 基極看入之總輸入電阻 $R_{\mathrm{in1}}$，以及整體電壓增益 $A_v=v_o/v_{b1}$。

<template #solution>

因 $Q_1$ 的射極電流即為 $Q_2$ 的基極電流，得 $I_{E1}=I_{B2}=5.0/101\approx49.50\,\mu\mathrm{A}$。使用 $r_e=V_T/I_E$ 與 $r_\pi=(\beta+1)r_e$：

$$
r_{e2}=\frac{25\,\mathrm{mV}}{5.0\,\mathrm{mA}}=5.0\,\Omega \implies r_{\pi2}=101(5.0)=505\,\Omega
$$

$$
r_{e1}=\frac{25\,\mathrm{mV}}{0.049505\,\mathrm{mA}}=505\,\Omega \implies r_{\pi1}=51(505)\approx25.76\,\mathrm{k\Omega}
$$

由後往前反射阻抗：

$$
R_{\mathrm{in2}}=r_{\pi2}+(\beta_2+1)R_L=0.505+101(0.5)=51.005\,\mathrm{k\Omega}
$$

$$
R_{\mathrm{in1}}=r_{\pi1}+(\beta_1+1)R_{\mathrm{in2}}=25.755+51(51.005)\approx2.627\,\mathrm{M\Omega}
$$

整體電壓增益為

$$
A_v=\frac{(\beta_1+1)(\beta_2+1)R_L}{R_{\mathrm{in1}}}=\frac{51\times101\times0.5}{2627.01}\approx0.9804\,\mathrm{V/V}
$$

</template>
</PracticeCard>

<PracticeCard id="elec-ch7-problem-7-24" title="極大化 CE 放大器對稱輸出擺幅的工作點設計" type="homework" source="自編習題 · Chapter 7" topic="放大器工作點與擺幅設計">

設計一個旁路射極的 NPN 共射極放大器以極大化對稱不失真輸出擺幅。已知 $V_{CC}=12\,\mathrm{V}$、靜態射極電壓固定於 $V_{EQ}=2.0\,\mathrm{V}$、集極電阻 $R_C=3\,\mathrm{k\Omega}$、外接交流耦合負載 $R_L=6\,\mathrm{k\Omega}$，電晶體飽和壓降 $V_{CE,\mathrm{sat}}=0.2\,\mathrm{V}$。求最佳直流集極電流 $I_{CQ}$、對應之 $V_{CEQ}$ 與 $V_{CQ}$，以及可達到的最大對稱輸出振幅與峰對峰值。

<template #solution>

等效交流負載 $R_{AC}=R_C\parallel R_L=3\parallel6=2.0\,\mathrm{k\Omega}$。靜態集射電壓為

$$
V_{CEQ}=V_{CC}-V_{EQ}-I_{CQ}R_C=10-3I_{CQ}
$$

正半週截止上限為 $I_{CQ}R_{AC}=2I_{CQ}$，負半週飽和上限為 $V_{CEQ}-V_{CE,\mathrm{sat}}=9.8-3I_{CQ}$。欲使對稱擺幅最大化，令兩者相等：

$$
2I_{CQ}=9.8-3I_{CQ} \implies 5I_{CQ}=9.8 \implies I_{CQ}=1.96\,\mathrm{mA}
$$

此時 $V_{CEQ}=10-3(1.96)=4.12\,\mathrm{V}$，$V_{CQ}=4.12+2.0=6.12\,\mathrm{V}$。驗算正半週上限 $1.96\times2=3.92\,\mathrm{V}$，負半週上限 $4.12-0.2=3.92\,\mathrm{V}$，兩側完全對稱，最大對稱輸出振幅為 $3.92\,\mathrm{V}$（峰對峰值 $7.84\,\mathrm{V}$）。

</template>
</PracticeCard>
