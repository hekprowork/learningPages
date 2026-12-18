---
title: Chapter 5 MOSFET 自編例題
---

# Chapter 5 MOSFET 自編例題

<PracticeCard type="example" id="elec-ch5-example-5-1" title="由製程參數計算飽和電流" source="自編例題 · Chapter 5" topic="MOSFET 製程參數">

某 NMOS 的閘極氧化層厚度 $t_{ox}=3\,\mathrm{nm}$，氧化層介電係數 $\varepsilon_{ox}=3.45\times10^{-11}\,\mathrm{F/m}$，電子遷移率 $\mu_n=320\,\mathrm{cm^2/(V\cdot s)}$。若 $W/L=5$、$V_t=0.4\,\mathrm{V}$、$V_{GS}=0.9\,\mathrm{V}$、$V_{DS}=1.2\,\mathrm{V}$，求 $C_{ox}$、$k_n'$ 與汲極電流 $I_D$。忽略通道長度調變。

<template #solution>

先換算 $\mu_n=0.032\,\mathrm{m^2/(V\cdot s)}$，因此

$$
C_{ox}=\frac{\varepsilon_{ox}}{t_{ox}}=0.0115\,\mathrm{F/m^2}=11.5\,\mathrm{fF/\mu m^2}
$$

$k_n'=\mu_n C_{ox}=368\,\mathrm{\mu A/V^2}$。過驅電壓 $V_{OV}=V_{GS}-V_t=0.5\,\mathrm{V}$，且 $V_{DS}>V_{OV}$，所以元件在飽和區。

$$
I_D=\frac12 k_n'\frac WL V_{OV}^2=230\,\mathrm{\mu A}
$$

</template>
</PracticeCard>

<PracticeCard type="example" id="elec-ch5-example-5-2" title="判斷 NMOS 三種工作區域" source="自編例題 · Chapter 5" topic="MOSFET 操作區域">

增強型 NMOS 的源極與基體接地，臨界電壓 $V_t=0.6\,\mathrm{V}$，$k_n=k_n'(W/L)=1.25\,\mathrm{mA/V^2}$，忽略通道長度調變。分別求下列工作點的區域與 $I_D$：

1. $V_G=0.4\,\mathrm{V}$、$V_D=1.3\,\mathrm{V}$。
2. $V_G=1.4\,\mathrm{V}$、$V_D=0.2\,\mathrm{V}$。
3. $V_G=1.4\,\mathrm{V}$、$V_D=0.8\,\mathrm{V}$。
4. $V_G=1.4\,\mathrm{V}$、$V_D=1.3\,\mathrm{V}$。

<template #solution>

源極接地，所以 $V_{GS}=V_G$、$V_{DS}=V_D$。

第一種情況，$V_{GS}<V_t$，元件截止，$I_D=0$。其餘三種情況皆有 $V_{OV}=0.8\,\mathrm{V}$。

第二種情況因 $V_{DS}<V_{OV}$ 而處於三極區：

$$
I_D=k_n\left(V_{OV}V_{DS}-\frac{V_{DS}^2}{2}\right)=0.175\,\mathrm{mA}
$$

第三種位於三極區與飽和區交界。第四種處於飽和區，兩者皆有 $I_D=\frac12 k_nV_{OV}^2=0.4\,\mathrm{mA}$。

</template>
</PracticeCard>

<PracticeCard type="example" id="elec-ch5-example-5-3" title="MOSFET 作為可變電阻" source="自編例題 · Chapter 5" topic="MOSFET 三極區">

某增強型 NMOS 的 $V_t=0.45\,\mathrm{V}$，源極與基體接地。當 $V_{GS}=0.85\,\mathrm{V}$ 且 $V_{DS}$ 接近零時，測得通道電阻為 $2.5\,\mathrm{k\Omega}$。求 $k_n=k_n'(W/L)$。若要令近零汲極電壓時的通道電阻降為 $1\,\mathrm{k\Omega}$，應設定多少 $V_{GS}$？在此設定下，當 $V_{DS}=0.1\,\mathrm{V}$ 時實際的 $I_D$ 為何？

<template #solution>

在 $V_{DS}$ 接近零的三極區有 $r_{DS}\simeq1/(k_nV_{OV})$，所以

$$
k_n=\frac{1}{(2.5\,\mathrm{k\Omega})(0.4\,\mathrm{V})}=1\,\mathrm{mA/V^2}
$$

目標電阻對應 $V_{OV}=1/(k_nr_{DS})=1\,\mathrm{V}$，因此 $V_{GS}=1.45\,\mathrm{V}$。由於 $0.1<1$，仍在三極區。

$$
I_D=k_n\left(V_{OV}V_{DS}-\frac{V_{DS}^2}{2}\right)=0.095\,\mathrm{mA}
$$

</template>
</PracticeCard>

<PracticeCard type="example" id="elec-ch5-example-5-4" title="PMOS 電壓極性與工作區域" source="自編例題 · Chapter 5" topic="PMOS 操作區域">

某 PMOS 的源極與基體接至 $3.3\,\mathrm{V}$，閘極接至 $2.0\,\mathrm{V}$，$V_{tp}=-0.7\,\mathrm{V}$，$k_p=k_p'(W/L)=2\,\mathrm{mA/V^2}$。設正電流 $I_{SD}$ 的方向為源極流向汲極，忽略通道長度調變。

1. 求導通時的過驅電壓大小。
2. 若汲極電壓分別為 $2.8\,\mathrm{V}$ 和 $2.4\,\mathrm{V}$，判斷工作區域並求 $I_{SD}$。

<template #solution>

$V_{SG}=3.3-2.0=1.3\,\mathrm{V}$，所以 $|V_{OV}|=V_{SG}-|V_{tp}|=0.6\,\mathrm{V}$。

第一個工作點的 $V_{SD}=0.5\,\mathrm{V}<|V_{OV}|$，因此處於三極區：

$$
I_{SD}=k_p\left(|V_{OV}|V_{SD}-\frac{V_{SD}^2}{2}\right)=0.35\,\mathrm{mA}
$$

第二個工作點的 $V_{SD}=0.9\,\mathrm{V}>|V_{OV}|$，因此處於飽和區，$I_{SD}=\frac12 k_p|V_{OV}|^2=0.36\,\mathrm{mA}$。

</template>
</PracticeCard>

<PracticeCard type="example" id="elec-ch5-example-5-5" title="通道長度調變與有限輸出電阻" source="自編例題 · Chapter 5" topic="通道長度調變">

某飽和區 NMOS 的 $V_{OV}=0.5\,\mathrm{V}$，$k_n=k_n'(W/L)=4\,\mathrm{mA/V^2}$，通道長度調變係數 $\lambda=0.04\,\mathrm{V^{-1}}$。固定閘極電壓，當 $V_{DS}$ 由 $1.5\,\mathrm{V}$ 增加至 $3.0\,\mathrm{V}$，求兩個工作點的汲極電流、電流變化，以及依此模型計算的增量輸出電阻。

<template #solution>

無通道長度調變時的電流 $I_{D0}=\frac12 k_n V_{OV}^2=0.5\,\mathrm{mA}$。考慮通道長度調變，$I_D=I_{D0}(1+\lambda V_{DS})$。

因此兩點的電流分別為 $0.53\,\mathrm{mA}$ 和 $0.56\,\mathrm{mA}$，增加 $30\,\mathrm{\mu A}$。兩點均滿足飽和條件 $V_{DS}\ge V_{OV}$。

$$
r_o=\frac{\Delta V_{DS}}{\Delta I_D}=\frac{1.5\,\mathrm{V}}{30\,\mathrm{\mu A}}=50\,\mathrm{k\Omega}
$$

這與 $1/(\lambda I_{D0})$ 的結果一致。

</template>
</PracticeCard>

<PracticeCard type="example" id="elec-ch5-example-5-6" title="基體效應改變臨界電壓" source="自編例題 · Chapter 5" topic="基體效應">

某 NMOS 在 $V_{SB}=0$ 時的臨界電壓為 $V_{t0}=0.5\,\mathrm{V}$，基體效應參數 $\gamma=0.4\,\mathrm{V^{1/2}}$、$2\phi_F=0.64\,\mathrm{V}$、$k_n=2\,\mathrm{mA/V^2}$。保持 $V_{GS}=1.0\,\mathrm{V}$ 與 $V_{DS}=1.0\,\mathrm{V}$，分別求 $V_{SB}=0$ 與 $V_{SB}=0.36\,\mathrm{V}$ 時的臨界電壓與 $I_D$。忽略通道長度調變。

<template #solution>

採用基體效應模型：

$$
V_t=V_{t0}+\gamma\left(\sqrt{2\phi_F+V_{SB}}-\sqrt{2\phi_F}\right)
$$

第一種情況 $V_t=0.5\,\mathrm{V}$、$V_{OV}=0.5\,\mathrm{V}$，故 $I_D=\frac12 k_nV_{OV}^2=0.25\,\mathrm{mA}$。

第二種情況 $V_t=0.5+0.4(1-0.8)=0.58\,\mathrm{V}$、$V_{OV}=0.42\,\mathrm{V}$，故 $I_D=0.1764\,\mathrm{mA}$。兩種情況皆滿足飽和條件；基體反向偏壓增大時，臨界電壓升高，電流下降。

</template>
</PracticeCard>

<PracticeCard type="example" id="elec-ch5-example-5-7" title="以目標汲極電壓設計電阻" source="自編例題 · Chapter 5" topic="MOSFET 直流偏壓">

一個 NMOS 的源極與基體接地、閘極固定於 $1.1\,\mathrm{V}$。汲極透過電阻 $R_D$ 接至 $4.5\,\mathrm{V}$ 電源。已知 $V_t=0.5\,\mathrm{V}$、$k_n=2.5\,\mathrm{mA/V^2}$，忽略通道長度調變。

1. 設計 $R_D$ 使汲極電壓為 $2.7\,\mathrm{V}$。
2. 求使 NMOS 不離開飽和區的最大 $R_D$。

<template #solution>

$V_{OV}=0.6\,\mathrm{V}$。先假設飽和，得 $I_D=\frac12 k_nV_{OV}^2=0.45\,\mathrm{mA}$。由汲極迴路 KVL：

$$
R_D=\frac{4.5-2.7}{0.45\,\mathrm{mA}}=4\,\mathrm{k\Omega}
$$

此時 $V_{DS}=2.7\,\mathrm{V}>V_{OV}$，假設成立。增大 $R_D$ 會使汲極電壓降低，直到 $V_D=V_{OV}=0.6\,\mathrm{V}$。

$$
R_{D,\max}=\frac{4.5-0.6}{0.45\,\mathrm{mA}}\simeq8.67\,\mathrm{k\Omega}
$$

</template>
</PracticeCard>

<PracticeCard type="example" id="elec-ch5-example-5-8" title="閘汲短接 NMOS 的直流工作點" source="自編例題 · Chapter 5" topic="二極體接法 MOSFET">

一個增強型 NMOS 的閘極與汲極短接為節點 $X$，源極與基體接地；節點 $X$ 經 $2\,\mathrm{k\Omega}$ 電阻連到 $3.6\,\mathrm{V}$。已知 $V_t=0.6\,\mathrm{V}$、$k_n=2\,\mathrm{mA/V^2}$，忽略通道長度調變。求節點電壓 $V_X$、$I_D$ 與操作區域。

<template #solution>

若元件截止，電阻沒有壓降，$V_X=3.6\,\mathrm{V}>V_t$，矛盾。因此元件導通。閘汲短接使 $V_{DS}=V_{GS}$，故導通時一定滿足飽和條件 $V_{DS}\ge V_{GS}-V_t$。

令 $x=V_X-V_t$，其中 $x>0$。KCL 可得

$$
\frac{3.6-(0.6+x)}{2}=x^2
$$

以電壓單位伏特、電流單位毫安培表示，整理為 $2x^2+x-3=0$，根為 $x=1$ 與 $x=-1.5$。取導通條件下的正根，得到 $V_X=1.6\,\mathrm{V}$、$I_D=1.0\,\mathrm{mA}$。

回代檢查：$3.6-1.6=(1.0\,\mathrm{mA})(2\,\mathrm{k\Omega})=2.0\,\mathrm{V}$。

</template>
</PracticeCard>

<PracticeCard type="example" id="elec-ch5-example-5-9" title="分壓偏壓與源極電阻的自洽解" source="自編例題 · Chapter 5" topic="MOSFET 直流偏壓">

一個 NMOS 的閘極接至由 $2\,\mathrm{M\Omega}$（上端連 $6\,\mathrm{V}$）與 $1\,\mathrm{M\Omega}$（下端接地）構成的分壓節點。源極經 $R_S=2\,\mathrm{k\Omega}$ 接地、汲極經 $R_D=3\,\mathrm{k\Omega}$ 接至 $6\,\mathrm{V}$，基體直接接源極。已知 $V_t=0.5\,\mathrm{V}$、$k_n=4\,\mathrm{mA/V^2}$，忽略閘極電流與通道長度調變。求 $V_G$、$V_S$、$V_D$、$I_D$，並驗證工作區域。

<template #solution>

分壓給出 $V_G=6\times1/(2+1)=2\,\mathrm{V}$。令 $x=V_{GS}-V_t>0$，假設飽和，以毫安培及千歐姆表示，有 $I_D=2x^2$、$V_S=2I_D=4x^2$。

$$
x=2-4x^2-0.5\quad\Longrightarrow\quad4x^2+x-1.5=0
$$

兩根為 $0.5$、$-0.75$，只取正根。故 $I_D=0.5\,\mathrm{mA}$、$V_S=1.0\,\mathrm{V}$、$V_D=6-(0.5)(3)=4.5\,\mathrm{V}$。

回代 $V_{GS}=1.0\,\mathrm{V}$、$V_{DS}=3.5\,\mathrm{V}>V_{OV}=0.5\,\mathrm{V}$，並滿足兩個電阻的 KVL，確定元件在飽和區。

</template>
</PracticeCard>

<PracticeCard type="example" id="elec-ch5-example-5-10" title="高側 PMOS 偏壓及電阻上限" source="自編例題 · Chapter 5" topic="PMOS 直流偏壓">

PMOS 的源極與基體接到 $5\,\mathrm{V}$，閘極接到 $3\,\mathrm{V}$，汲極透過 $R_D=2\,\mathrm{k\Omega}$ 接地。$V_{tp}=-0.8\,\mathrm{V}$，$k_p=1.5\,\mathrm{mA/V^2}$，忽略通道長度調變。求電流（方向由源極流向汲極）、汲極電壓，以及維持飽和區的 $R_D$ 上限。

<template #solution>

$V_{SG}=2\,\mathrm{V}$、$|V_{OV}|=1.2\,\mathrm{V}$。假設飽和：

$$
I_{SD}=\frac12 k_p|V_{OV}|^2=1.08\,\mathrm{mA}
$$

電流由汲極經電阻流向地，故 $V_D=I_{SD}R_D=2.16\,\mathrm{V}$。回代 $V_{SD}=5-2.16=2.84\,\mathrm{V}>1.2\,\mathrm{V}$，假設成立。

飽和區邊界為 $V_{SD}=1.2\,\mathrm{V}$，即 $V_D=3.8\,\mathrm{V}$，因此 $R_{D,\max}=3.8\,\mathrm{V}/1.08\,\mathrm{mA}\simeq3.52\,\mathrm{k\Omega}$。

</template>
</PracticeCard>

<PracticeCard type="example" id="elec-ch5-example-5-11" title="CMOS 反相器切換電壓" source="自編例題 · Chapter 5" topic="CMOS 反相器">

CMOS 反相器由一顆 NMOS 和一顆 PMOS 組成。NMOS 的源極、基體接地，PMOS 的源極、基體接 $V_{DD}=2.5\,\mathrm{V}$；兩閘極短接作為輸入 $V_I$，兩汲極短接作為無外部負載的輸出 $V_O$。已知 $V_{tn}=0.5\,\mathrm{V}$、$V_{tp}=-0.5\,\mathrm{V}$、$k_n=4\,\mathrm{mA/V^2}$、$k_p=1\,\mathrm{mA/V^2}$，忽略通道長度調變。求 $V_I=0$ 及 $V_I=V_{DD}$ 時的 $V_O$，並求 $V_I=V_O=V_M$ 時的切換電壓與電源電流。

<template #solution>

輸入為零時 NMOS 截止、PMOS 導通，輸出被拉至 $2.5\,\mathrm{V}$；輸入為 $2.5\,\mathrm{V}$ 時 PMOS 截止、NMOS 導通，輸出為零。

當 $V_I=V_O=V_M$ 且兩元件均導通，兩顆電晶體皆滿足飽和區條件。輸出沒有外部負載，故兩顆的電流大小相等：

$$
\frac12 k_n(V_M-V_{tn})^2=\frac12 k_p(V_{DD}-V_M-|V_{tp}|)^2
$$

取兩顆均導通對應的正平方根得 $2(V_M-0.5)=2.0-V_M$，故 $V_M=1.0\,\mathrm{V}$。此時 NMOS 的過驅電壓為 $0.5\,\mathrm{V}$，PMOS 的過驅電壓大小為 $1.0\,\mathrm{V}$，兩顆的汲源電壓大小分別為 $1.0\,\mathrm{V}$ 與 $1.5\,\mathrm{V}$，確認均飽和；電源電流為 $0.5\,\mathrm{mA}$。

</template>
</PracticeCard>

<PracticeCard type="example" id="elec-ch5-example-5-12" title="空乏型 NMOS 的零閘壓導通" source="自編例題 · Chapter 5" topic="空乏型 MOSFET">

空乏型 NMOS 的源極、基體均接地，汲極透過 $R_D=2\,\mathrm{k\Omega}$ 接至 $3.0\,\mathrm{V}$ 電源，閘極初始接地。已知 $V_t=-0.8\,\mathrm{V}$、$k_n=2.5\,\mathrm{mA/V^2}$，忽略通道長度調變。

1. 求初始直流汲極電流與電壓，並判斷工作區域。
2. 閘極電壓須降至多少以下才能使元件截止？
3. 若閘極固定接地，維持飽和區的最大 $R_D$ 為何？

<template #solution>

雖然 $V_{GS}=0$，因 $V_t$ 為負，故 $V_{OV}=0.8\,\mathrm{V}>0$，假設元件在飽和區：

$$
I_D=\frac12 k_nV_{OV}^2=0.8\,\mathrm{mA}
$$

$V_D=3.0-(0.8)(2)=1.4\,\mathrm{V}$，確實大於 $V_{OV}$，故元件飽和。截止需 $V_{GS}\le V_t$，即閘極電壓為 $-0.8\,\mathrm{V}$ 或更低。

在飽和邊界 $V_D=0.8\,\mathrm{V}$，由電阻壓降得 $R_{D,\max}=(3.0-0.8)/0.8=2.75\,\mathrm{k\Omega}$，其中電壓以伏特、電流以毫安培表示。

</template>
</PracticeCard>
