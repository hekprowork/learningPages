---
title: Chapter 7 電晶體放大器自編例題
---

# Chapter 7 電晶體放大器自編例題

<PracticeCard type="example" id="elec-ch7-example-7-1" title="NMOS 電壓轉移特性與線性區斜率增益" source="自編例題 · Chapter 7" topic="放大器基本原理與 VTC">

一個基本 NMOS 共源極放大器以 $V_{DD}=5\,\mathrm{V}$ 供電，汲極電阻 $R_D=2\,\mathrm{k\Omega}$，源極接地。電晶體參數為 $k_n=2\,\mathrm{mA/V^2}$、$V_t=1\,\mathrm{V}$，忽略通道長度調變。

(a) 求電晶體恰進入三極區（飽和邊界 $v_{DS}=v_{GS}-V_t$）時的輸入電壓 $v_{GS,B}$ 與輸出電壓 $v_{DS,B}$；  
(b) 若選擇直流偏壓 $V_{GS}=2.0\,\mathrm{V}$，求直流工作點 $(I_D, V_D)$、轉導 $g_m$ 與該點的電壓轉移特性斜率（小訊號電壓增益 $A_v$）。

<template #solution>

(a) 飽和區內輸出電壓為 $v_{DS}=V_{DD}-\frac{1}{2}k_n(v_{GS}-V_t)^2R_D$。令過驅動電壓 $V_{OV,B}=v_{GS,B}-V_t$，在飽和邊界滿足 $v_{DS,B}=V_{OV,B}$：

$$
5-\frac{1}{2}(2)(2)V_{OV,B}^2=V_{OV,B} \implies 2V_{OV,B}^2+V_{OV,B}-5=0
$$

取正根得

$$
V_{OV,B}=\frac{-1+\sqrt{1+40}}{4}\approx1.3508\,\mathrm{V}
$$

故 $v_{GS,B}=1+1.3508\approx2.3508\,\mathrm{V}$，$v_{DS,B}\approx1.3508\,\mathrm{V}$。回代 $5-2(1.3508)^2\approx1.3508\,\mathrm{V}$，邊界條件成立。

(b) 在 $V_{GS}=2.0\,\mathrm{V}$ 時，$V_{OV}=1.0\,\mathrm{V}$，

$$
I_D=\frac{1}{2}k_nV_{OV}^2=1.0\,\mathrm{mA},\qquad V_D=5-(1.0)(2)=3.0\,\mathrm{V}
$$

因 $V_{DS}=3.0\,\mathrm{V}>V_{OV}=1.0\,\mathrm{V}$，電晶體確在飽和區。該點轉導與 VTC 斜率為

$$
g_m=k_nV_{OV}=2.0\,\mathrm{mA/V},\qquad A_v=\left.\frac{dv_{DS}}{dv_{GS}}\right|_Q=-g_mR_D=-4.0\,\mathrm{V/V}
$$

</template>
</PracticeCard>

<PracticeCard type="example" id="elec-ch7-example-7-2" title="MOSFET 小訊號參數與線性條件驗證" source="自編例題 · Chapter 7" topic="MOSFET 小訊號模型">

一顆飽和區 NMOS 電晶體的製程與尺寸參數為 $k_n'=0.25\,\mathrm{mA/V^2}$、$W/L=20$、$\lambda=0.02\,\mathrm{V^{-1}}$，直流偏壓電流 $I_D=0.9\,\mathrm{mA}$。求過驅動電壓 $V_{OV}$、轉導 $g_m$、輸出電阻 $r_o$、本質增益 $A_0=g_mr_o$，並依線性近似門檻 $|v_{gs}|\le 0.2V_{OV}$ 估計允許的最大小訊號閘源振幅。

<template #solution>

先求 $k_n=k_n'(W/L)=5\,\mathrm{mA/V^2}$。在飽和區忽略通道長度調變對直流電流的微幅影響，得

$$
V_{OV}=\sqrt{\frac{2I_D}{k_n}}=\sqrt{\frac{1.8}{5}}=0.6\,\mathrm{V}
$$

$$
g_m=\sqrt{2k_nI_D}=\sqrt{2(5)(0.9)}=3.0\,\mathrm{mA/V}
$$

驗算 $g_m=2I_D/V_{OV}=1.8/0.6=3.0\,\mathrm{mA/V}$，兩式一致。輸出電阻與本質增益為

$$
r_o=\frac{1}{\lambda I_D}=\frac{50\,\mathrm{V}}{0.9\,\mathrm{mA}}\approx55.56\,\mathrm{k\Omega},\qquad A_0=g_mr_o\approx166.7\,\mathrm{V/V}
$$

依 $|v_{gs}|\le0.2V_{OV}$ 條件，最大小訊號閘源電壓振幅為 $0.2\times0.6=0.12\,\mathrm{V}=120\,\mathrm{mV}$。

</template>
</PracticeCard>

<PracticeCard type="example" id="elec-ch7-example-7-3" title="BJT 混合 pi 模型與 T 模型參數換算" source="自編例題 · Chapter 7" topic="BJT 小訊號模型">

一顆操作於順向主動區的 NPN 電晶體，其直流集極電流 $I_C=1.25\,\mathrm{mA}$，$\beta=100$，Early 電壓 $V_A=100\,\mathrm{V}$，熱電壓取 $V_T=25\,\mathrm{mV}$。求混合 $\pi$ 模型參數 $g_m$、$r_\pi$、$r_o$，T 模型參數 $\alpha$、$r_e$，以及本質增益 $A_0=g_mr_o$。

<template #solution>

由直流集極電流直接計算轉導與輸入電阻：

$$
g_m=\frac{I_C}{V_T}=\frac{1.25\,\mathrm{mA}}{25\,\mathrm{mV}}=50\,\mathrm{mA/V},\qquad r_\pi=\frac{\beta}{g_m}=\frac{100}{50\,\mathrm{mA/V}}=2.0\,\mathrm{k\Omega}
$$

共基極電流增益與 T 模型射極電阻為

$$
\alpha=\frac{\beta}{\beta+1}=\frac{100}{101}\approx0.9901,\qquad r_e=\frac{\alpha}{g_m}=\frac{100/101}{50\,\mathrm{mA/V}}\approx19.80\,\Omega
$$

驗算 $r_\pi=(\beta+1)r_e=101\times19.802\,\Omega=2.0\,\mathrm{k\Omega}$，兩模型完全等價。考量 Early 效應，輸出電阻與本質增益為

$$
r_o=\frac{V_A}{I_C}=\frac{100\,\mathrm{V}}{1.25\,\mathrm{mA}}=80\,\mathrm{k\Omega},\qquad A_0=g_mr_o=50\times80=4000\,\mathrm{V/V}
$$

</template>
</PracticeCard>

<PracticeCard type="example" id="elec-ch7-example-7-4" title="共源極放大器的阻抗、開路與整體增益" source="自編例題 · Chapter 7" topic="共源極放大器 (CS)">

一個電容耦合共源極（CS）放大器在中頻段的參數為：閘極偏壓電阻 $R_G=2\,\mathrm{M\Omega}$，汲極電阻 $R_D=6\,\mathrm{k\Omega}$，負載電阻 $R_L=12\,\mathrm{k\Omega}$，訊號源內阻 $R_{\mathrm{sig}}=100\,\mathrm{k\Omega}$。電晶體小訊號參數為 $g_m=2.5\,\mathrm{mA/V}$、$r_o=60\,\mathrm{k\Omega}$。求放大器的輸入電阻 $R_{\mathrm{in}}$、輸出電阻 $R_o$、開路電壓增益 $A_{vo}$、帶載電壓增益 $A_v$ 與整體電壓增益 $G_v=v_o/v_{\mathrm{sig}}$。

<template #solution>

由於 MOSFET 閘極交流電流為零，輸入電阻即為閘極偏壓電阻：

$$
R_{\mathrm{in}}=R_G=2\,\mathrm{M\Omega}
$$

輸出端由汲極電阻與電晶體輸出電阻並聯構成，故

$$
R_o=R_D\parallel r_o=6\parallel60\approx5.455\,\mathrm{k\Omega}
$$

開路與帶載電壓增益分別為

$$
A_{vo}=-g_mR_o=-2.5\times5.4545\approx-13.64\,\mathrm{V/V}
$$

$$
A_v=-g_m(R_D\parallel r_o\parallel R_L)=-2.5\times(5.4545\parallel12)=-2.5\times3.75=-9.375\,\mathrm{V/V}
$$

計入訊號源分壓後，整體電壓增益為

$$
G_v=\frac{R_{\mathrm{in}}}{R_{\mathrm{in}}+R_{\mathrm{sig}}}A_v=\frac{2000}{2000+100}(-9.375)\approx-8.929\,\mathrm{V/V}
$$

驗算以二埠模型計算 $A_v=A_{vo}\frac{R_L}{R_L+R_o}=-13.6364\times\frac{12}{17.4545}=-9.375\,\mathrm{V/V}$，結果一致。

</template>
</PracticeCard>

<PracticeCard type="example" id="elec-ch7-example-7-5" title="含源極退化電阻的共源極放大器分析" source="自編例題 · Chapter 7" topic="源極退化 CS 放大器">

在一個共源極放大器的源極與地之間串入未旁路的退化電阻 $R_s=500\,\Omega$。已知 $g_m=4\,\mathrm{mA/V}$、$r_o=\infty$、$R_G=1\,\mathrm{M\Omega}$、$R_D=5\,\mathrm{k\Omega}$、$R_L=10\,\mathrm{k\Omega}$、$R_{\mathrm{sig}}=50\,\mathrm{k\Omega}$。求閘源分壓比 $v_{gs}/v_i$、帶載電壓增益 $A_v$ 與整體電壓增益 $G_v$。

<template #solution>

以 T 模型分析，源極節點由 $1/g_m=250\,\Omega$ 與 $R_s=500\,\Omega$ 串聯分壓，故閘源電壓僅佔輸入電壓的一小部分：

$$
\frac{v_{gs}}{v_i}=\frac{1/g_m}{1/g_m+R_s}=\frac{1}{1+g_mR_s}=\frac{1}{1+4(0.5)}=\frac{1}{3}\approx0.3333
$$

等效負載電阻為 $R_D\parallel R_L=5\parallel10=3.333\,\mathrm{k\Omega}$，因此

$$
A_v=-\frac{g_m(R_D\parallel R_L)}{1+g_mR_s}=-\frac{4(10/3)}{3}=-\frac{40}{9}\approx-4.444\,\mathrm{V/V}
$$

加上輸入分壓得整體電壓增益：

$$
G_v=\frac{R_G}{R_G+R_{\mathrm{sig}}}A_v=\frac{1000}{1050}\left(-\frac{40}{9}\right)\approx-4.233\,\mathrm{V/V}
$$

相較無退化電阻時的 $A_v=-13.33\,\mathrm{V/V}$，增益縮小為 $1/3$，但線性輸入電壓上限也同步提升為原來的 $3$ 倍。

</template>
</PracticeCard>

<PracticeCard type="example" id="elec-ch7-example-7-6" title="共射極放大器含內阻與負載的小訊號分析" source="自編例題 · Chapter 7" topic="共射極放大器 (CE)">

一個 NPN 共射極（CE）放大器偏壓於 $I_C=1\,\mathrm{mA}$，電晶體參數為 $\beta=100$、$V_A=100\,\mathrm{V}$、$V_T=25\,\mathrm{mV}$。中頻交流等效電路中，基極等效偏壓電阻 $R_B=20\,\mathrm{k\Omega}$，集極電阻 $R_C=5\,\mathrm{k\Omega}$，負載 $R_L=5\,\mathrm{k\Omega}$，訊號源內阻 $R_{\mathrm{sig}}=1\,\mathrm{k\Omega}$。求 $R_{\mathrm{in}}$、$R_o$、$A_{vo}$、$A_v$ 與整體電壓增益 $G_v$。

<template #solution>

先計算混合 $\pi$ 模型參數：

$$
g_m=\frac{1\,\mathrm{mA}}{25\,\mathrm{mV}}=40\,\mathrm{mA/V},\qquad r_\pi=\frac{100}{40}=2.5\,\mathrm{k\Omega},\qquad r_o=\frac{100\,\mathrm{V}}{1\,\mathrm{mA}}=100\,\mathrm{k\Omega}
$$

輸入與輸出電阻為

$$
R_{\mathrm{in}}=R_B\parallel r_\pi=20\parallel2.5\approx2.222\,\mathrm{k\Omega},\qquad R_o=R_C\parallel r_o=5\parallel100\approx4.762\,\mathrm{k\Omega}
$$

開路與帶載電壓增益為

$$
A_{vo}=-g_mR_o=-40\times4.7619\approx-190.5\,\mathrm{V/V}
$$

$$
A_v=-g_m(R_C\parallel R_L\parallel r_o)=-40\times(2.5\parallel100)\approx-97.56\,\mathrm{V/V}
$$

整體電壓增益為

$$
G_v=\frac{R_{\mathrm{in}}}{R_{\mathrm{in}}+R_{\mathrm{sig}}}A_v=\frac{2.2222}{2.2222+1}(-97.561)\approx-67.28\,\mathrm{V/V}
$$

驗算二埠關係：$A_{vo}\frac{R_L}{R_L+R_o}=-190.476\times\frac{5}{9.7619}\approx-97.56\,\mathrm{V/V}$，與直接計算相符。

</template>
</PracticeCard>

<PracticeCard type="example" id="elec-ch7-example-7-7" title="含射極退化電阻的共射極放大器" source="自編例題 · Chapter 7" topic="射極退化 CE 放大器">

承上題條件（$I_C=1\,\mathrm{mA}$、$\beta=100$、$V_T=25\,\mathrm{mV}$），但忽略 Early 效應（$r_o=\infty$），並在射極串入未旁路的 $R_e=250\,\Omega$。其餘元件為 $R_B=100\,\mathrm{k\Omega}$、$R_C=4\,\mathrm{k\Omega}$、$R_L=4\,\mathrm{k\Omega}$、$R_{\mathrm{sig}}=2\,\mathrm{k\Omega}$。求由基極看入的電阻 $R_{ib}$、總輸入電阻 $R_{\mathrm{in}}$、帶載電壓增益 $A_v$ 與整體電壓增益 $G_v$。

<template #solution>

電晶體小訊號參數為 $g_m=40\,\mathrm{mA/V}$、$r_\pi=2.5\,\mathrm{k\Omega}$。利用阻抗反射法則，基極看入電阻為

$$
R_{ib}=r_\pi+(\beta+1)R_e=2.5+101(0.25)=27.75\,\mathrm{k\Omega}
$$

總輸入電阻為

$$
R_{\mathrm{in}}=R_B\parallel R_{ib}=100\parallel27.75\approx21.72\,\mathrm{k\Omega}
$$

輸出端交流負載為 $R_C\parallel R_L=2\,\mathrm{k\Omega}$。因 $i_b=v_i/R_{ib}$ 且 $v_o=-\beta i_b(R_C\parallel R_L)$，得精確電壓增益

$$
A_v=-\frac{\beta(R_C\parallel R_L)}{r_\pi+(\beta+1)R_e}=-\frac{100(2)}{27.75}\approx-7.207\,\mathrm{V/V}
$$

整體電壓增益為

$$
G_v=\frac{R_{\mathrm{in}}}{R_{\mathrm{in}}+R_{\mathrm{sig}}}A_v=\frac{21.722}{23.722}(-7.2072)\approx-6.600\,\mathrm{V/V}
$$

若改用 T 模型公式 $A_v=-\alpha(R_C\parallel R_L)/(r_e+R_e)$，代入 $\alpha=100/101$ 與 $r_e=24.752\,\Omega$ 亦得 $-7.207\,\mathrm{V/V}$。

</template>
</PracticeCard>

<PracticeCard type="example" id="elec-ch7-example-7-8" title="共閘極與共基極放大器作為電流緩衝器" source="自編例題 · Chapter 7" topic="共閘極與共基極放大器">

兩個非反相單級放大器均以 $R_{\mathrm{sig}}=100\,\Omega$ 的訊號源驅動，輸出端皆接有集極／汲極電阻 $5\,\mathrm{k\Omega}$ 與負載電阻 $5\,\mathrm{k\Omega}$，且均忽略 $r_o$。

(a) 共閘極（CG）放大器：$g_m=4\,\mathrm{mA/V}$，求 $R_{\mathrm{in}}$、$A_v$ 與 $G_v$；  
(b) 共基極（CB）放大器：$I_C=1\,\mathrm{mA}$、$\beta=100$、$V_T=25\,\mathrm{mV}$，求 $R_{\mathrm{in}}$ 與 $G_v$，並比較兩者之輸入阻抗與增益。

<template #solution>

兩電路的等效交流負載均為 $R_L'=5\parallel5=2.5\,\mathrm{k\Omega}$。

(a) 對 CG 放大器（$r_o=\infty$）：

$$
R_{\mathrm{in,CG}}=\frac{1}{g_m}=\frac{1}{4\,\mathrm{mA/V}}=250\,\Omega,\qquad A_{v,\mathrm{CG}}=g_mR_L'=4(2.5)=10\,\mathrm{V/V}
$$

$$
G_{v,\mathrm{CG}}=\frac{R_{\mathrm{in,CG}}}{R_{\mathrm{in,CG}}+R_{\mathrm{sig}}}A_{v,\mathrm{CG}}=\frac{250}{350}(10)\approx7.143\,\mathrm{V/V}
$$

(b) 對 CB 放大器：$\alpha=100/101\approx0.9901$，$r_e=\alpha V_T/I_C\approx24.75\,\Omega$。輸入電阻即為 $R_{\mathrm{in,CB}}=r_e\approx24.75\,\Omega$，整體增益為

$$
G_{v,\mathrm{CB}}=\frac{\alpha R_L'}{R_{\mathrm{sig}}+r_e}=\frac{(100/101)(2500)}{100+24.752}\approx19.84\,\mathrm{V/V}
$$

兩者均為非反相、低輸入阻抗的電流緩衝器；由於 BJT 的 $g_m$ 較大，CB 的輸入電阻更低，在低內阻訊號源下獲得較高整體電壓增益。

</template>
</PracticeCard>

<PracticeCard type="example" id="elec-ch7-example-7-9" title="共汲極源極跟隨器的增益與輸出電阻" source="自編例題 · Chapter 7" topic="源極跟隨器 (CD)">

一個 NMOS 源極跟隨器（共汲極放大器）的參數為 $g_m=5\,\mathrm{mA/V}$、$r_o=40\,\mathrm{k\Omega}$、閘極偏壓電阻 $R_G=1\,\mathrm{M\Omega}$、負載電阻 $R_L=1\,\mathrm{k\Omega}$、訊號源內阻 $R_{\mathrm{sig}}=10\,\mathrm{k\Omega}$。求帶載電壓增益 $A_v$、整體電壓增益 $G_v$ 與輸出電阻 $R_o$（不含 $R_L$）。

<template #solution>

由於汲極交流接地，$r_o$ 與 $R_L$ 並聯，等效源極負載為

$$
R_L'=R_L\parallel r_o=1\parallel40\approx0.9756\,\mathrm{k\Omega}
$$

帶載與整體電壓增益分別為

$$
A_v=\frac{g_mR_L'}{1+g_mR_L'}=\frac{5(0.97561)}{1+5(0.97561)}\approx0.8299\,\mathrm{V/V}
$$

$$
G_v=\frac{R_G}{R_G+R_{\mathrm{sig}}}A_v=\frac{1000}{1010}(0.8299)\approx0.8217\,\mathrm{V/V}
$$

移除 $R_L$ 並將輸入源短路後，由源極看入的輸出電阻為

$$
R_o=\frac{1}{g_m}\parallel r_o=200\,\Omega\parallel40\,\mathrm{k\Omega}\approx199.0\,\Omega
$$

驗算二埠模型：$A_{vo}=\frac{g_mr_o}{1+g_mr_o}=\frac{200}{201}\approx0.9950$，乘以 $\frac{R_L}{R_L+R_o}=\frac{1000}{1199}$ 得 $0.8299\,\mathrm{V/V}$，完全吻合。

</template>
</PracticeCard>

<PracticeCard type="example" id="elec-ch7-example-7-10" title="射極跟隨器的雙向阻抗轉換" source="自編例題 · Chapter 7" topic="射極跟隨器 (CC)">

一個 NPN 射極跟隨器（共集極放大器）偏壓於 $I_C=2\,\mathrm{mA}$，電晶體參數 $\beta=100$、$V_A=100\,\mathrm{V}$、$V_T=25\,\mathrm{mV}$。訊號源內阻 $R_{\mathrm{sig}}=10\,\mathrm{k\Omega}$ 直接驅動基極（忽略偏壓電阻負載），射極接負載 $R_L=500\,\Omega$。求輸入電阻 $R_{\mathrm{in}}$、電壓增益 $A_v$、整體電壓增益 $G_v$，以及從射極看入的輸出電阻 $R_{\mathrm{out}}$（不含 $R_L$）。

<template #solution>

先算小訊號參數：$g_m=2/0.025=80\,\mathrm{mA/V}$，$r_\pi=100/80=1.25\,\mathrm{k\Omega}$，$r_o=100/2=50\,\mathrm{k\Omega}$。因集極交流接地，$r_o$ 與 $R_L$ 並聯：

$$
R_L'=R_L\parallel r_o=0.5\parallel50\approx0.49505\,\mathrm{k\Omega}
$$

由基極看入的輸入電阻為

$$
R_{\mathrm{in}}=r_\pi+(\beta+1)R_L'=1.25+101(0.49505)=51.25\,\mathrm{k\Omega}
$$

電壓增益與整體電壓增益為

$$
A_v=\frac{(\beta+1)R_L'}{r_\pi+(\beta+1)R_L'}=\frac{50}{51.25}\approx0.9756\,\mathrm{V/V}
$$

$$
G_v=\frac{R_{\mathrm{in}}}{R_{\mathrm{in}}+R_{\mathrm{sig}}}A_v=\frac{51.25}{61.25}(0.97561)\approx0.8163\,\mathrm{V/V}
$$

輸出電阻把基極側總電阻除以 $(\beta+1)$ 再與 $r_o$ 並聯：

$$
R_{\mathrm{out}}=r_o\parallel\frac{R_{\mathrm{sig}}+r_\pi}{\beta+1}=50\,\mathrm{k\Omega}\parallel\frac{11.25\,\mathrm{k\Omega}}{101}\approx111.1\,\Omega
$$

射極跟隨器將 $500\,\Omega$ 負載放大為 $51.25\,\mathrm{k\Omega}$ 的高輸入電阻，同時將 $10\,\mathrm{k\Omega}$ 訊號源內阻壓低為 $111.1\,\Omega$ 的低輸出電阻。

</template>
</PracticeCard>

<PracticeCard type="example" id="elec-ch7-example-7-11" title="離散式分壓偏壓 CE 放大器的直流與交流分析" source="自編例題 · Chapter 7" topic="離散式電晶體放大器">

一個分壓偏壓 NPN 共射極放大器採用 $V_{CC}=12\,\mathrm{V}$ 供電，元件值為 $R_1=60\,\mathrm{k\Omega}$、$R_2=20\,\mathrm{k\Omega}$、$R_C=3\,\mathrm{k\Omega}$、$R_E=2\,\mathrm{k\Omega}$。輸入與輸出均以大耦合電容分別接至 $R_{\mathrm{sig}}=1\,\mathrm{k\Omega}$ 的訊號源與 $R_L=6\,\mathrm{k\Omega}$ 的負載，且 $R_E$ 兩端並聯大旁路電容 $C_E$。已知 $\beta=100$、$V_{BE}=0.7\,\mathrm{V}$、$V_T=25\,\mathrm{mV}$，忽略 Early 效應。求直流工作點 $(I_C, V_C)$，並求中頻段之 $R_{\mathrm{in}}$、$A_v$ 與 $G_v$。

<template #solution>

**直流分析**：所有電容視為開路。基極分壓器的戴維寧等效為 $V_{TH}=12\times\frac{20}{80}=3.0\,\mathrm{V}$、$R_{TH}=60\parallel20=15\,\mathrm{k\Omega}$。

$$
I_B=\frac{3.0-0.7}{15+101(2)}=\frac{2.3}{217}\approx10.60\,\mu\mathrm{A}
$$

$$
I_C=100I_B\approx1.060\,\mathrm{mA},\qquad I_E=101I_B\approx1.071\,\mathrm{mA}
$$

$$
V_E=I_ER_E\approx2.141\,\mathrm{V},\qquad V_C=12-I_CR_C\approx8.820\,\mathrm{V}
$$

因 $V_B=V_E+0.7\approx2.841\,\mathrm{V}<V_C$，電晶體確處於順向主動區。

**中頻交流分析**：耦合與旁路電容視為短路，射極交流接地。

$$
g_m=\frac{1.0599\,\mathrm{mA}}{25\,\mathrm{mV}}\approx42.40\,\mathrm{mA/V},\qquad r_\pi=\frac{100}{42.396}\approx2.359\,\mathrm{k\Omega}
$$

$$
R_{\mathrm{in}}=R_{TH}\parallel r_\pi=15\parallel2.3587\approx2.038\,\mathrm{k\Omega}
$$

$$
A_v=-g_m(R_C\parallel R_L)=-42.396\times(3\parallel6)=-84.79\,\mathrm{V/V}
$$

$$
G_v=\frac{R_{\mathrm{in}}}{R_{\mathrm{in}}+R_{\mathrm{sig}}}A_v=\frac{2.0382}{3.0382}(-84.793)\approx-56.88\,\mathrm{V/V}
$$

</template>
</PracticeCard>

<PracticeCard type="example" id="elec-ch7-example-7-12" title="兩級電容耦合 CS-SF 放大器的級聯分析" source="自編例題 · Chapter 7" topic="多級放大器分析">

一個兩級電容耦合 MOSFET 放大器由共源極第一級與源極跟隨器第二級串接組成，兩級均忽略通道長度調變（$r_o=\infty$）：

- 第一級（CS）：$R_{G1}=1\,\mathrm{M\Omega}$、$R_{D1}=4\,\mathrm{k\Omega}$、$g_{m1}=3\,\mathrm{mA/V}$，由 $R_{\mathrm{sig}}=50\,\mathrm{k\Omega}$ 訊號源驅動；
- 第二級（SF）：$R_{G2}=500\,\mathrm{k\Omega}$、$g_{m2}=5\,\mathrm{mA/V}$，輸出接 $R_L=1\,\mathrm{k\Omega}$。

求第一級帶載增益 $A_{v1}$、第二級增益 $A_{v2}$、整體電壓增益 $G_v$ 與放大器總輸出電阻 $R_o$（不含 $R_L$）。

<template #solution>

第二級的輸入電阻為 $R_{\mathrm{in2}}=R_{G2}=500\,\mathrm{k\Omega}$，作為第一級的負載電阻，因此第一級等效交流負載為 $R_{D1}\parallel R_{\mathrm{in2}}=4\parallel500\approx3.968\,\mathrm{k\Omega}$。

$$
A_{v1}=-g_{m1}(R_{D1}\parallel R_{\mathrm{in2}})=-3(3.9683)\approx-11.90\,\mathrm{V/V}
$$

第二級源極跟隨器帶載增益為

$$
A_{v2}=\frac{g_{m2}R_L}{1+g_{m2}R_L}=\frac{5(1)}{1+5(1)}=\frac{5}{6}\approx0.8333\,\mathrm{V/V}
$$

計入輸入分壓後，整體電壓增益與輸出電阻為

$$
G_v=\frac{R_{G1}}{R_{G1}+R_{\mathrm{sig}}}A_{v1}A_{v2}=\frac{1000}{1050}(-11.9048)\left(\frac{5}{6}\right)\approx-9.448\,\mathrm{V/V}
$$

$$
R_o=\frac{1}{g_{m2}}=\frac{1}{5\,\mathrm{mA/V}}=200\,\Omega
$$

此架構由 CS 級提供高電壓增益，再由 SF 級緩衝低阻抗負載，避免 $1\,\mathrm{k\Omega}$ 負載直接下拉第一級增益。

</template>
</PracticeCard>
