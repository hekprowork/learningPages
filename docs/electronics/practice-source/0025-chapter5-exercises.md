---
title: Chapter 5 MOSFET 自編練習題
---

# Chapter 5 MOSFET 章內自編練習題

<PracticeCard type="exercise" id="elec-ch5-exercise-5-1" title="判別 NMOS 的三種操作區" source="自編練習 · Chapter 5" topic="MOSFET 操作區域">

某增強型 NMOS 的臨界電壓為 $V_t=0.65\,\mathrm V$，源極接地。下列三組 $(V_G,V_D)$ 分別為 $(0.4,1.5)\,\mathrm V$、$(1.5,0.4)\,\mathrm V$ 和 $(1.5,1.2)\,\mathrm V$。判斷每組偏壓下的操作區域。

<template #solution>

第一組 $V_{GS}<V_t$，為截止區。後兩組的過驅電壓皆為 $V_{OV}=V_{GS}-V_t=0.85\,\mathrm V$。第二組滿足 $0<V_{DS}<V_{OV}$，為三極區；第三組滿足 $V_{DS}\ge V_{OV}$，為飽和區。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch5-exercise-5-2" title="閘極氧化層電容的估算" source="自編練習 · Chapter 5" topic="MOSFET 元件結構">

某 MOS 結構的氧化層厚度為 $5\,\mathrm{nm}$，介電係數為 $3.45\times10^{-11}\,\mathrm{F/m}$。閘極覆蓋面積為 $8\,\mu\mathrm{m^2}$。忽略邊緣電場，分別求單位面積電容 $C_{ox}$ 及整個閘極的理想平行板電容。

<template #solution>

$$
C_{ox}=\frac{\varepsilon_{ox}}{t_{ox}}=6.9\times10^{-3}\,\mathrm{F/m^2}=6.9\,\mathrm{fF/\mu m^2}
$$

整個面積的電容為 $6.9\times8=55.2\,\mathrm{fF}$。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch5-exercise-5-3" title="估算反轉通道的電子數目" source="自編練習 · Chapter 5" topic="MOSFET 元件結構">

一顆 NMOS 在 $V_{DS}\approx0$ 時形成近似均勻的反轉通道，通道寬度與長度分別為 $3\,\mu\mathrm m$、$0.5\,\mu\mathrm m$，$C_{ox}=8\,\mathrm{fF/\mu m^2}$，且 $V_{OV}=0.4\,\mathrm V$。以 $Q_{ch}\approx-WLC_{ox}V_{OV}$ 估算通道淨反轉電荷及其中的電子數目。電子電荷量取 $q=1.6\times10^{-19}\,\mathrm C$。

<template #solution>

$$
Q_{ch}\approx-(3)(0.5)(8)(0.4)\,\mathrm{fC}=-4.8\,\mathrm{fC}
$$

電子數目約為 $|Q_{ch}|/q=3.0\times10^4$。電荷為負是因為 NMOS 反轉通道的主要載子為電子。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch5-exercise-5-4" title="由遷移率與氧化層計算製程參數" source="自編練習 · Chapter 5" topic="MOSFET 製程參數">

某 NMOS 製程的電子遷移率為 $\mu_n=120\,\mathrm{cm^2/(V\cdot s)}$，氧化層單位面積電容為 $C_{ox}=8\,\mathrm{fF/\mu m^2}$。求製程參數 $k_n'=\mu_n C_{ox}$，以及通道寬長比為 $W/L=15$ 的元件參數 $k_n=k_n'(W/L)$。

<template #solution>

換算得 $\mu_n=0.012\,\mathrm{m^2/(V\cdot s)}$、$C_{ox}=8\times10^{-3}\,\mathrm{F/m^2}$。因此 $k_n'=96\,\mu\mathrm{A/V^2}$，$k_n=1.44\,\mathrm{mA/V^2}$。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch5-exercise-5-5" title="由目標電流反求閘極電壓" source="自編練習 · Chapter 5" topic="MOSFET 飽和區">

一顆 NMOS 的 $k_n=1.6\,\mathrm{mA/V^2}$、$V_t=0.55\,\mathrm V$，源極接地。忽略通道長度調變，若希望元件在飽和區提供 $I_D=0.45\,\mathrm{mA}$，求 $V_G$ 及維持飽和區所需的最小 $V_D$。

<template #solution>

由 $I_D=k_nV_{OV}^2/2$ 得 $V_{OV}=\sqrt{2(0.45)/1.6}=0.75\,\mathrm V$。故 $V_G=0.55+0.75=1.30\,\mathrm V$，而 $V_D\ge0.75\,\mathrm V$。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch5-exercise-5-6" title="三極區的非線性汲極電流" source="自編練習 · Chapter 5" topic="MOSFET 三極區">

一顆 NMOS 的 $k_n=3\,\mathrm{mA/V^2}$、$V_t=0.6\,\mathrm V$，操作於 $V_{GS}=1.4\,\mathrm V$、$V_{DS}=0.2\,\mathrm V$。求操作區域及 $I_D$。

<template #solution>

$V_{OV}=0.8\,\mathrm V>V_{DS}$，屬於三極區。

$$
I_D=k_n\left(V_{OV}V_{DS}-\frac{V_{DS}^2}{2}\right)=3(0.16-0.02)=0.42\,\mathrm{mA}
$$

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch5-exercise-5-7" title="通道電阻隨閘極偏壓而變化" source="自編練習 · Chapter 5" topic="MOSFET 三極區">

一顆 NMOS 的 $V_t=0.5\,\mathrm V$、$k_n=2.5\,\mathrm{mA/V^2}$，操作於 $V_{DS}\approx0$ 的線性電阻區。若閘源電壓分別為 $0.9\,\mathrm V$ 及 $1.3\,\mathrm V$，求兩種偏壓下的通道電阻 $r_{DS}$。

<template #solution>

利用 $r_{DS}\approx1/(k_nV_{OV})$。兩種偏壓的 $V_{OV}$ 分別為 $0.4\,\mathrm V$ 與 $0.8\,\mathrm V$，故電阻為 $1\,\mathrm{k\Omega}$ 與 $0.5\,\mathrm{k\Omega}$。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch5-exercise-5-8" title="飽和區相同電流的尺寸縮放" source="自編練習 · Chapter 5" topic="MOSFET 飽和區">

兩顆同製程的 NMOS 的通道寬長比分別為 $W_A/L_A=4$ 與 $W_B/L_B=9$，均在飽和區操作且忽略通道長度調變。若元件 A 的 $V_{OV,A}=0.6\,\mathrm V$，求使元件 B 和元件 A 具有相同汲極電流的 $V_{OV,B}$。

<template #solution>

由電流相等得到 $4(0.6)^2=9V_{OV,B}^2$，取正的過驅電壓，$V_{OV,B}=0.4\,\mathrm V$。兩者回代後的 $(W/L)V_{OV}^2$ 均為 $1.44\,\mathrm{V^2}$。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch5-exercise-5-9" title="以正值電壓判斷 PMOS 的操作區" source="自編練習 · Chapter 5" topic="PMOS 電流電壓特性">

一顆增強型 PMOS 的源極電壓 $V_S=3.3\,\mathrm V$，閘極電壓 $V_G=2.1\,\mathrm V$，$V_{tp}=-0.4\,\mathrm V$，$k_p=1.5\,\mathrm{mA/V^2}$。忽略通道長度調變，汲極電壓分別為 $3.0\,\mathrm V$ 與 $2.0\,\mathrm V$ 時，求操作區及由源極流向汲極的電流大小 $I_D$。

<template #solution>

$V_{SG}=1.2\,\mathrm V$，所以過驅電壓大小為 $V_{SG}-|V_{tp}|=0.8\,\mathrm V$。

第一種情況 $V_{SD}=0.3\,\mathrm V$，為三極區，電流為 $1.5[(0.8)(0.3)-0.3^2/2]=0.2925\,\mathrm{mA}$。第二種情況 $V_{SD}=1.3\,\mathrm V$，為飽和區，電流為 $1.5(0.8)^2/2=0.48\,\mathrm{mA}$。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch5-exercise-5-10" title="通道長度調變造成的電流增加" source="自編練習 · Chapter 5" topic="MOSFET 通道長度調變">

一顆 MOSFET 保持在飽和區，過驅電壓固定。若不計通道長度調變時的汲極電流為 $I_{D0}=0.8\,\mathrm{mA}$，調變係數為 $\lambda=0.04\,\mathrm{V^{-1}}$。利用 $I_D=I_{D0}(1+\lambda V_{DS})$ 求 $V_{DS}=1\,\mathrm V$ 與 $3\,\mathrm V$ 時的電流，以及兩者的電流差。

<template #solution>

分別代入可得 $I_{D1}=0.832\,\mathrm{mA}$、$I_{D2}=0.896\,\mathrm{mA}$。電壓增加 $2\,\mathrm V$ 時，電流增加 $0.064\,\mathrm{mA}=64\,\mu\mathrm A$。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch5-exercise-5-11" title="由飽和區曲線斜率求輸出電阻" source="自編練習 · Chapter 5" topic="MOSFET 有限輸出電阻">

一顆 MOSFET 在固定 $V_{GS}$ 的飽和區操作，其汲極電流模型為 $I_D=(0.4\,\mathrm{mA})(1+\lambda V_{DS})$，其中 $\lambda=0.05\,\mathrm{V^{-1}}$。求微分輸出電阻 $r_o=1/(\partial I_D/\partial V_{DS})$。

<template #solution>

在固定 $V_{GS}$ 下，曲線斜率為 $(0.4)(0.05)=0.02\,\mathrm{mA/V}$，因此 $r_o=50\,\mathrm{k\Omega}$。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch5-exercise-5-12" title="基體效應所造成的臨界電壓偏移" source="自編練習 · Chapter 5" topic="MOSFET 基體效應">

一顆 NMOS 原本在 $V_{SB}=0$ 時具有 $V_{t0}=0.50\,\mathrm V$。其基體效應參數為 $\gamma=0.5\,\mathrm{V^{1/2}}$、$2\phi_F=0.64\,\mathrm V$。若令 $V_{SB}=0.8\,\mathrm V$，依下式計算新的臨界電壓。

$$
V_t=V_{t0}+\gamma\left(\sqrt{2\phi_F+V_{SB}}-\sqrt{2\phi_F}\right)
$$

<template #solution>

$V_t=0.50+0.5(\sqrt{1.44}-\sqrt{0.64})=0.70\,\mathrm V$。基體相對源極電位降低，使所需閘源電壓增加。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch5-exercise-5-13" title="次臨界區漏電流比值" source="自編練習 · Chapter 5" topic="MOSFET 次臨界導通">

某 NMOS 的次臨界斜率為 $90\,\mathrm{mV/dec}$，即閘源電壓每增加 $90\,\mathrm{mV}$，次臨界電流增加十倍。若固定汲源電壓並將閘源電壓增加 $180\,\mathrm{mV}$，且元件一直處於次臨界區，求電流增加為原本的幾倍。若原本電流為 $2\,\mathrm{nA}$，新電流為何？

<template #solution>

增加了兩個 decade，因此電流為原本的 $10^2=100$ 倍。新電流為 $200\,\mathrm{nA}=0.2\,\mu\mathrm A$。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch5-exercise-5-14" title="二極體接法 NMOS 的直流電壓" source="自編練習 · Chapter 5" topic="MOSFET 直流分析">

一顆 NMOS 的閘極與汲極短接為同一節點，源極接地，一個理想直流電流源向該節點注入 $0.5\,\mathrm{mA}$。已知 $V_t=0.5\,\mathrm V$、$k_n=4\,\mathrm{mA/V^2}$，忽略通道長度調變。求該節點電壓並確認操作區域。

<template #solution>

閘極不取直流電流，因此 $I_D=0.5\,\mathrm{mA}$。閘極和汲極短接使 $V_{DS}=V_{GS}$，故一旦導通即滿足 $V_{DS}>V_{GS}-V_t$。由飽和區電流式得到 $V_{GS}=0.5+\sqrt{2(0.5)/4}=1.0\,\mathrm V$。回代 $I_D=4(1-0.5)^2/2=0.5\,\mathrm{mA}$。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch5-exercise-5-15" title="帶汲極電阻的 NMOS 偏壓驗證" source="自編練習 · Chapter 5" topic="MOSFET 直流偏壓">

某電路中 NMOS 的源極接地，閘極由 $1.7\,\mathrm V$ 理想電壓源固定，汲極透過 $4\,\mathrm{k\Omega}$ 電阻連接至 $+5\,\mathrm V$ 電源。取 $V_t=0.7\,\mathrm V$、$k_n=1.2\,\mathrm{mA/V^2}$，忽略通道長度調變。求 $I_D$、$V_D$ 並檢查操作區。

<template #solution>

$V_{OV}=1.0\,\mathrm V$。先假設飽和區，則 $I_D=1.2(1.0)^2/2=0.6\,\mathrm{mA}$。由電阻得到 $V_D=5-4(0.6)=2.6\,\mathrm V$，大於 $V_{OV}$，假設成立。電源迴路滿足 $2.6+4(0.6)=5\,\mathrm V$。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch5-exercise-5-16" title="源極電阻所形成的自我偏壓" source="自編練習 · Chapter 5" topic="MOSFET 直流偏壓">

一顆 NMOS 的閘極固定在 $2.5\,\mathrm V$，源極經 $1\,\mathrm{k\Omega}$ 接地，汲極經 $2\,\mathrm{k\Omega}$ 接至 $+5\,\mathrm V$。令基體與源極短接，$V_t=0.5\,\mathrm V$、$k_n=2\,\mathrm{mA/V^2}$，忽略通道長度調變。求 $I_D$、$V_S$、$V_D$。

<template #solution>

設 $x=I_D/(1\,\mathrm{mA})$ 為電流數值，則 $V_S=x\,\mathrm V$，$V_{OV}=(2-x)\,\mathrm V$。假設飽和區，得到 $x=(2-x)^2$，解為 $x=1$ 或 $4$。第二根使 $V_{OV}<0$，不符合導通假設，故選第一根。

因此 $I_D=1\,\mathrm{mA}$、$V_S=1\,\mathrm V$、$V_D=5-2(1)=3\,\mathrm V$。回代得到 $V_{DS}=2\,\mathrm V>V_{OV}=1\,\mathrm V$，且 $V_{DS}+I_D(1+2)\,\mathrm{k\Omega}=5\,\mathrm V$，結果成立。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch5-exercise-5-17" title="三極區電流與電阻負載聯立" source="自編練習 · Chapter 5" topic="MOSFET 直流分析">

一顆 NMOS 源極接地，閘極固定在 $2.0\,\mathrm V$；汲極經 $1\,\mathrm{k\Omega}$ 接到 $+1.75\,\mathrm V$。已知 $V_t=0.5\,\mathrm V$、$k_n=2\,\mathrm{mA/V^2}$。忽略通道長度調變，求直流工作點 $(V_D,I_D)$。

<template #solution>

$V_{OV}=1.5\,\mathrm V$。若假設飽和區，$I_D=2.25\,\mathrm{mA}$ 會使 $V_D=-0.50\,\mathrm V$，假設不成立。改用三極區模型，令 $y=V_D/(1\,\mathrm V)$，則由電阻與元件電流相等得到

$$
1.75-y=3y-y^2
$$

解為 $y=0.5$ 或 $3.5$；只有 $y=0.5$ 滿足三極區條件。所以 $V_D=0.5\,\mathrm V$、$I_D=1.25\,\mathrm{mA}$。回代三極區公式及電阻關係皆得到 $1.25\,\mathrm{mA}$。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch5-exercise-5-18" title="PMOS 的高側電阻偏壓" source="自編練習 · Chapter 5" topic="PMOS 直流偏壓">

一顆 PMOS 的源極接至 $+3.3\,\mathrm V$，閘極固定於 $2.0\,\mathrm V$，汲極經 $2\,\mathrm{k\Omega}$ 電阻接地。已知 $|V_{tp}|=0.5\,\mathrm V$、$k_p=2.5\,\mathrm{mA/V^2}$，忽略通道長度調變。求由源極流向汲極的電流大小 $I_D$、$V_D$ 及操作區。

<template #solution>

$V_{SG}=1.3\,\mathrm V$，過驅電壓大小為 $0.8\,\mathrm V$。假設飽和區，得到 $I_D=2.5(0.8)^2/2=0.8\,\mathrm{mA}$。汲極電壓 $V_D=2(0.8)=1.6\,\mathrm V$，$V_{SD}=1.7\,\mathrm V>0.8\,\mathrm V$，確為飽和區。回代得 $1.7+2(0.8)=3.3\,\mathrm V$。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch5-exercise-5-19" title="CMOS 反相器的直流耗電" source="自編練習 · Chapter 5" topic="CMOS 直流分析">

一個 CMOS 反相器由 $3\,\mathrm V$ 電源供電。NMOS 源極接地，PMOS 源極接電源，兩者汲極相接為輸出，閘極相接為輸入。兩元件的 $k_n=k_p=2\,\mathrm{mA/V^2}$、$V_{tn}=|V_{tp}|=0.5\,\mathrm V$。在輸入固定於 $1.5\,\mathrm V$，且量得輸出為 $1.5\,\mathrm V$ 的情況下，忽略通道長度調變與負載電流，求兩元件的操作區域與電源提供的直流功率。

<template #solution>

兩顆元件的過驅電壓大小皆為 $1.0\,\mathrm V$，而 $V_{DS,n}=V_{SD,p}=1.5\,\mathrm V$，因此皆操作於飽和區。兩者電流大小均為 $2(1)^2/2=1\,\mathrm{mA}$，滿足輸出節點 KCL。電源提供的功率為 $3\,\mathrm V\times1\,\mathrm{mA}=3\,\mathrm{mW}$。

</template>
</PracticeCard>

<PracticeCard type="exercise" id="elec-ch5-exercise-5-20" title="溫度改變對飽和電流的綜合影響" source="自編練習 · Chapter 5" topic="MOSFET 溫度效應">

一顆 NMOS 在溫度 $T_1$ 時的 $V_t=0.6\,\mathrm V$、$k_n=1.8\,\mathrm{mA/V^2}$。溫度升高至 $T_2$ 時，量得 $V_t=0.5\,\mathrm V$、$k_n=1.6\,\mathrm{mA/V^2}$。固定 $V_{GS}=1.4\,\mathrm V$、$V_{DS}=1.5\,\mathrm V$，忽略通道長度調變，求兩種溫度下的電流及百分比變化。

<template #solution>

兩種溫度的 $V_{OV}$ 為 $0.8\,\mathrm V$、$0.9\,\mathrm V$，皆小於 $V_{DS}$，故均為飽和區。電流分別為 $1.8(0.8)^2/2=0.576\,\mathrm{mA}$ 與 $1.6(0.9)^2/2=0.648\,\mathrm{mA}$。增幅為 $(0.648-0.576)/0.576\times100\%=12.5\%$。本題中臨界電壓的降低所增加的電流，超過因元件參數下降而減少的電流。

</template>
</PracticeCard>
