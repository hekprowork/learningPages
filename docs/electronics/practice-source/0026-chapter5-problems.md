# Chapter 5 MOSFET 自編綜合習題

<PracticeCard type="homework" id="elec-ch5-problem-5-1" title="由製程參數推算導通電流" source="自編習題 · Chapter 5" topic="MOSFET 製程與結構">

某 NMOS 的氧化層厚度為 $5\,\mathrm{nm}$，氧化層介電常數為 $3.45\times10^{-11}\,\mathrm{F/m}$，電子遷移率為 $300\,\mathrm{cm^2/(V\cdot s)}$，$W/L=8$。其臨界電壓為 $0.6\,\mathrm{V}$。忽略通道長度調變。

求單位面積氧化層電容、製程跨導參數、$V_{GS}=1.1\,\mathrm{V}$ 時的飽和區汲極電流與小 $V_{DS}$ 時的通道電阻。

<template #solution>

由 $C_{ox}=\varepsilon_{ox}/t_{ox}$，得 $C_{ox}=6.9\,\mathrm{fF/\mu m^2}$。將遷移率換算為 $0.03\,\mathrm{m^2/(V\cdot s)}$，得 $k_n'=\mu_nC_{ox}=207\,\mu\mathrm{A/V^2}$。

$V_{OV}=0.5\,\mathrm{V}$，因此 $I_D=\frac12 k_n'(W/L)V_{OV}^2=207\,\mu\mathrm{A}$，此值適用於 $V_{DS}\ge0.5\,\mathrm{V}$。當 $V_{DS}$ 接近零時，$r_{DS}\approx1/[k_n'(W/L)V_{OV}]=1.21\,\mathrm{k\Omega}$。

</template>
</PracticeCard>

<PracticeCard type="homework" id="elec-ch5-problem-5-2" title="從兩次量測辨識 MOSFET 參數" source="自編習題 · Chapter 5" topic="MOSFET 參數萃取">

一顆 NMOS 的源極接地，兩次量測均令 $V_{DS}=2\,\mathrm{V}$。第一次設 $V_{GS}=1.1\,\mathrm{V}$，量得 $I_D=0.36\,\mathrm{mA}$；第二次設 $V_{GS}=1.5\,\mathrm{V}$，量得 $I_D=1\,\mathrm{mA}$。已知兩次皆處於飽和區且 $\lambda=0$。

求臨界電壓 $V_t$ 和 $k_n=k_n'(W/L)$。再預測 $V_{GS}=1.3\,\mathrm{V}$、$V_{DS}=0.2\,\mathrm{V}$ 時的工作區域與電流。

<template #solution>

由飽和電流平方律取平方根：

$$
\frac{1.1-V_t}{1.5-V_t}=\sqrt{\frac{0.36}{1}}=0.6
$$

解得 $V_t=0.5\,\mathrm{V}$，且 $k_n=2\,\mathrm{mA/V^2}$。代回兩次量測得到 $0.36\,\mathrm{mA}$ 與 $1\,\mathrm{mA}$。

最後一組偏壓的 $V_{OV}=0.8\,\mathrm{V}>V_{DS}$，屬於三極區。使用 $I_D=k_n(V_{OV}V_{DS}-V_{DS}^2/2)=0.28\,\mathrm{mA}$。

</template>
</PracticeCard>

<PracticeCard type="homework" id="elec-ch5-problem-5-3" title="製作 MOSFET 工作區域表" source="自編習題 · Chapter 5" topic="工作區域判斷">

某 NMOS 的 $V_t=0.7\,\mathrm{V}$，$k_n=1.6\,\mathrm{mA/V^2}$。忽略通道長度調變。源極接地，依序施加以下閘極與汲極電壓：

| 狀況 | $V_G$ | $V_D$ |
| --- | ---: | ---: |
| A | $0.6\,\mathrm{V}$ | $2\,\mathrm{V}$ |
| B | $1.7\,\mathrm{V}$ | $0.4\,\mathrm{V}$ |
| C | $1.9\,\mathrm{V}$ | $1.5\,\mathrm{V}$ |

逐一判斷工作區域、計算汲極電流，並說明情況 B 若要保持閘極固定而增加汲極電壓，至少須升至多少才抵達飽和區。

<template #solution>

A：$V_{GS}<V_t$，截止，$I_D=0$。

B：$V_{OV}=1\,\mathrm{V}$，$V_{DS}=0.4\,\mathrm{V}$，處於三極區，$I_D=1.6(1\times0.4-0.4^2/2)=0.512\,\mathrm{mA}$。汲極電壓升至 $1\,\mathrm{V}$ 時抵達飽和邊界，電流達 $0.8\,\mathrm{mA}$。

C：$V_{OV}=1.2\,\mathrm{V}<V_{DS}$，飽和，$I_D=1.6(1.2)^2/2=1.152\,\mathrm{mA}$。

</template>
</PracticeCard>

<PracticeCard type="homework" id="elec-ch5-problem-5-4" title="靜態電阻與微分電阻的差異" source="自編習題 · Chapter 5" topic="三極區電流電壓特性">

NMOS 固定 $V_{GS}$，其 $V_{OV}=0.8\,\mathrm{V}$、$k_n=2.5\,\mathrm{mA/V^2}$，並令 $\lambda=0$。分別在 $V_{DS}=0.2\,\mathrm{V}$ 與 $0.6\,\mathrm{V}$ 時求 $I_D$、靜態電阻 $V_{DS}/I_D$ 與微分電阻 $r_d=1/(\partial I_D/\partial V_{DS})$。汲極電壓繼續增加時，兩種電阻何者先趨向無限大？

<template #solution>

兩點均在三極區，故 $I_D=k_n(V_{OV}V_{DS}-V_{DS}^2/2)$，並有 $r_d=1/[k_n(V_{OV}-V_{DS})]$。

| $V_{DS}$ | $I_D$ | $V_{DS}/I_D$ | $r_d$ |
| ---: | ---: | ---: | ---: |
| $0.2\,\mathrm{V}$ | $0.35\,\mathrm{mA}$ | $571\,\Omega$ | $667\,\Omega$ |
| $0.6\,\mathrm{V}$ | $0.75\,\mathrm{mA}$ | $800\,\Omega$ | $2\,\mathrm{k\Omega}$ |

當 $V_{DS}\to0.8\,\mathrm{V}$，電流趨近 $0.8\,\mathrm{mA}$，靜態電阻仍為 $1\,\mathrm{k\Omega}$，但微分電阻已趨向無限大。

</template>
</PracticeCard>

<PracticeCard type="homework" id="elec-ch5-problem-5-5" title="低阻 MOS 開關的尺寸決定" source="自編習題 · Chapter 5" topic="MOSFET 尺寸設計">

一個以 NMOS 實現的電阻式開關，導通時 $V_{GS}=1.8\,\mathrm{V}$，$V_t=0.6\,\mathrm{V}$、$k_n'=125\,\mu\mathrm{A/V^2}$，設計要求在 $V_{DS}\approx0$ 時 $r_{DS}\le200\,\Omega$。製程可選的通道長度為 $0.24\,\mu\mathrm{m}$。

求滿足規格的最小 $W/L$ 與 $W$；若採此最小寬度，求 $V_{DS}=0.1\,\mathrm{V}$ 時的實際 $I_D$，比較與電阻模型的預測值。忽略通道長度調變。

<template #solution>

導通時 $V_{OV}=1.2\,\mathrm{V}$。由 $r_{DS}\approx1/[k_n'(W/L)V_{OV}]$，得 $W/L\ge33.33$，即 $W\ge8\,\mu\mathrm{m}$。

最小尺寸下 $k_n=4.167\,\mathrm{mA/V^2}$。在 $V_{DS}=0.1\,\mathrm{V}$，使用三極區完整方程式得到 $I_D=4.167(0.12-0.005)\approx0.479\,\mathrm{mA}$。電阻模型預測 $0.1/200=0.5\,\mathrm{mA}$，略高，因為它忽略了通道變窄造成的平方項。

</template>
</PracticeCard>

<PracticeCard type="homework" id="elec-ch5-problem-5-6" title="PMOS 偏壓極性與工作區域" source="自編習題 · Chapter 5" topic="PMOS 電流電壓特性">

PMOS 的源極固定於 $4\,\mathrm{V}$，閘極為 $2.5\,\mathrm{V}$，$V_{tp}=-0.7\,\mathrm{V}$、$k_p=k_p'(W/L)=0.5\,\mathrm{mA/V^2}$，忽略通道長度調變。定義 $I_{SD}$ 為由源極流向汲極的正電流。

當汲極電壓為 $3.4\,\mathrm{V}$ 與 $2.9\,\mathrm{V}$ 時，分別求過驅電壓的大小、工作區域、$I_{SD}$，以及飽和區所容許的最高汲極電壓。

<template #solution>

$V_{SG}=1.5\,\mathrm{V}$，$V_{OV,p}=V_{SG}-|V_{tp}|=0.8\,\mathrm{V}$。

第一種偏壓 $V_{SD}=0.6\,\mathrm{V}<V_{OV,p}$，在三極區，$I_{SD}=0.5(0.8\times0.6-0.6^2/2)=0.15\,\mathrm{mA}$。

第二種偏壓 $V_{SD}=1.1\,\mathrm{V}$，在飽和區，$I_{SD}=0.5(0.8)^2/2=0.16\,\mathrm{mA}$。飽和要求 $V_D\le V_S-V_{OV,p}=3.2\,\mathrm{V}$。

</template>
</PracticeCard>

<PracticeCard type="homework" id="elec-ch5-problem-5-7" title="通道長度調變參數的量測" source="自編習題 · Chapter 5" topic="通道長度調變">

某 NMOS 在固定 $V_{OV}=0.4\,\mathrm{V}$ 的飽和區條件下，$V_{DS}=1\,\mathrm{V}$ 時的電流為 $0.42\,\mathrm{mA}$，$V_{DS}=3\,\mathrm{V}$ 時為 $0.46\,\mathrm{mA}$。使用模型 $I_D=I_{D0}(1+\lambda V_{DS})$。

求 $I_{D0}$、$\lambda$、$k_n$，以及此模型的微分輸出電阻。預測 $V_{DS}=2\,\mathrm{V}$ 時的電流。

<template #solution>

斜率為 $I_{D0}\lambda=(0.46-0.42)/2=0.02\,\mathrm{mA/V}$，所以 $I_{D0}=0.42-0.02=0.4\,\mathrm{mA}$，$\lambda=0.05\,\mathrm{V^{-1}}$。

由 $I_{D0}=k_nV_{OV}^2/2$ 得 $k_n=5\,\mathrm{mA/V^2}$。輸出電阻 $r_o=1/(I_{D0}\lambda)=50\,\mathrm{k\Omega}$。$V_{DS}=2\,\mathrm{V}$ 時，$I_D=0.44\,\mathrm{mA}$。代回原模型可重現兩個量測點。

</template>
</PracticeCard>

<PracticeCard type="homework" id="elec-ch5-problem-5-8" title="通道幾何尺寸與固定電流的權衡" source="自編習題 · Chapter 5" topic="MOSFET 物理尺寸">

同一製程中，初始 NMOS 的 $W=1.2\,\mu\mathrm{m}$、$L=0.3\,\mu\mathrm{m}$、$k_n'=200\,\mu\mathrm{A/V^2}$。其過驅電壓為 $0.6\,\mathrm{V}$，處於飽和區。另一顆 NMOS 的 $W=1.8\,\mu\mathrm{m}$、$L=0.6\,\mu\mathrm{m}$。兩者均忽略通道長度調變。

求第一顆的電流、第二顆在相同過驅電壓下的電流，以及第二顆要維持第一顆原電流時所需的過驅電壓。比較兩顆元件的最低飽和汲源電壓。

<template #solution>

兩顆的 $W/L$ 分別為 $4$ 與 $3$，因此 $k_n$ 分別是 $0.8$ 與 $0.6\,\mathrm{mA/V^2}$。相同 $V_{OV}=0.6\,\mathrm{V}$ 時，$I_{D1}=0.144\,\mathrm{mA}$、$I_{D2}=0.108\,\mathrm{mA}$。

要求 $I_{D2}=0.144\,\mathrm{mA}$，則 $V_{OV,2}=\sqrt{2(0.144)/0.6}=0.693\,\mathrm{V}$。兩顆在相同電流下的最低飽和 $V_{DS}$ 分別為 $0.6\,\mathrm{V}$ 與 $0.693\,\mathrm{V}$，第二顆需要更多汲源電壓裕量。

</template>
</PracticeCard>

<PracticeCard type="homework" id="elec-ch5-problem-5-9" title="固定閘極偏壓的電阻負載" source="自編習題 · Chapter 5" topic="NMOS 直流偏壓">

NMOS 的源極接地，閘極由理想 $1.6\,\mathrm{V}$ 電壓源驅動；汲極經 $R_D=4\,\mathrm{k\Omega}$ 連接 $5\,\mathrm{V}$ 電源。已知 $V_t=0.6\,\mathrm{V}$、$k_n=1\,\mathrm{mA/V^2}$、$\lambda=0$。

![自編電路 5.9](../assets/images/ch5-original-problem-9.svg)

求直流工作點與最高可使用的 $R_D$，使電晶體仍處於飽和區；另求原工作點的電晶體耗散功率。

<template #solution>

$V_{OV}=1\,\mathrm{V}$。假設飽和，$I_D=0.5\,\mathrm{mA}$，$V_D=5-0.5\times4=3\,\mathrm{V}$，滿足 $V_D\ge1\,\mathrm{V}$，KVL 亦有 $5=2+3$。

保持電流時，最接近飽和邊界的汲極電壓是 $1\,\mathrm{V}$，故 $R_{D,\max}=(5-1)/0.5=8\,\mathrm{k\Omega}$。原工作點電晶體功率 $P=V_{DS}I_D=1.5\,\mathrm{mW}$。

</template>
</PracticeCard>

<PracticeCard type="homework" id="elec-ch5-problem-5-10" title="負載限制使 NMOS 進入三極區" source="自編習題 · Chapter 5" topic="NMOS 直流工作區域">

NMOS 源極接地，閘極固定，提供 $V_{OV}=1.5\,\mathrm{V}$。汲極經 $2\,\mathrm{k\Omega}$ 電阻接到 $3\,\mathrm{V}$，$k_n=2\,\mathrm{mA/V^2}$，忽略通道長度調變。

先試算飽和工作點並檢查是否合理，再求正確的工作區域、汲極電壓及電流。

<template #solution>

若在飽和區，電流為 $2.25\,\mathrm{mA}$，導致 $V_D=3-2.25\times2=-1.5\,\mathrm{V}$，不滿足 $V_{DS}\ge1.5\,\mathrm{V}$。

改用三極區方程，電流用 mA 表示：

$$
\frac{3-V_D}{2}=3V_D-V_D^2
$$

整理得 $2V_D^2-7V_D+3=0$，根為 $0.5\,\mathrm{V}$ 和 $3\,\mathrm{V}$。後者不滿足三極區條件，故 $V_D=0.5\,\mathrm{V}$、$I_D=1.25\,\mathrm{mA}$。檢查 KVL：$0.5+2(1.25)=3$。

</template>
</PracticeCard>

<PracticeCard type="homework" id="elec-ch5-problem-5-11" title="源極電阻的自動偏壓調節" source="自編習題 · Chapter 5" topic="源極退化偏壓">

某 NMOS 的源極經 $1\,\mathrm{k\Omega}$ 接地，閘極固定於 $2.5\,\mathrm{V}$，汲極經 $2\,\mathrm{k\Omega}$ 接到 $6\,\mathrm{V}$ 電源。已知 $V_t=0.5\,\mathrm{V}$、$k_n=2\,\mathrm{mA/V^2}$，$\lambda=0$。忽略閘極電流及體效應。

![自編電路 5.11](../assets/images/ch5-original-problem-11.svg)

令汲極電流為未知數，求其直流工作點，並以工作區域條件和電阻壓降確認選出的解。

<template #solution>

令 $x=I_D/(1\,\mathrm{mA})$，有 $V_S=x\,\mathrm{V}$、$V_{OV}=(2-x)\,\mathrm{V}$。假定飽和，$x=(2-x)^2$，解得 $x=1$ 或 $4$。$x=4$ 對應負過驅電壓，故不成立。

$I_D=1\,\mathrm{mA}$，$V_S=1\,\mathrm{V}$，$V_D=4\,\mathrm{V}$，$V_{GS}=1.5\,\mathrm{V}$、$V_{DS}=3\,\mathrm{V}>V_{OV}=1\,\mathrm{V}$。總電源壓降為 $2+3+1=6\,\mathrm{V}$，與原電路一致。

</template>
</PracticeCard>

<PracticeCard type="homework" id="elec-ch5-problem-5-12" title="分壓偏壓電路設計" source="自編習題 · Chapter 5" topic="NMOS 偏壓電路設計">

NMOS 汲極經 $R_D$ 接正電源 $8\,\mathrm{V}$，源極經 $R_S=2\,\mathrm{k\Omega}$ 接地。閘極由兩電阻分壓：$R_1$ 從電源接到閘極，$R_2$ 從閘極接地。其 $V_t=0.6\,\mathrm{V}$、$k_n=2\,\mathrm{mA/V^2}$，忽略閘極電流、體效應及通道長度調變。

![自編電路 5.12](../assets/images/ch5-original-problem-12.svg)

要求 $I_D=0.64\,\mathrm{mA}$、$V_D=4.8\,\mathrm{V}$，分壓支路電流 $0.1\,\mathrm{mA}$。求三個未知電阻並驗證飽和條件。

<template #solution>

$V_S=0.64(2)=1.28\,\mathrm{V}$。所需 $V_{OV}=\sqrt{2(0.64)/2}=0.8\,\mathrm{V}$，因此 $V_G=1.28+0.8+0.6=2.68\,\mathrm{V}$。

依分壓支路及汲極支路的壓降：$R_1=(8-2.68)/0.1=53.2\,\mathrm{k\Omega}$、$R_2=2.68/0.1=26.8\,\mathrm{k\Omega}$、$R_D=(8-4.8)/0.64=5\,\mathrm{k\Omega}$。

回代得 $V_{DS}=4.8-1.28=3.52\,\mathrm{V}>0.8\,\mathrm{V}$，且 $I_D=\frac12(2)(0.8)^2=0.64\,\mathrm{mA}$。

</template>
</PracticeCard>

<PracticeCard type="homework" id="elec-ch5-problem-5-13" title="閘汲短接負載的非線性工作點" source="自編習題 · Chapter 5" topic="二極體接法 MOSFET">

NMOS 的源極與基體接地，閘極與汲極短接於節點 X。節點 X 經 $3\,\mathrm{k\Omega}$ 電阻接到 $4.5\,\mathrm{V}$，$V_t=0.5\,\mathrm{V}$、$k_n=2\,\mathrm{mA/V^2}$、$\lambda=0$。

求 X 點電壓、支路電流、MOSFET 耗散功率及工作區域，並說明閘汲短接為何使導通的增強型 NMOS 處於飽和區。

<template #solution>

導通時 $V_{DS}=V_{GS}=V_X$，一定滿足 $V_{DS}\ge V_{GS}-V_t$。列出以 mA 為單位的 KCL：

$$
\frac{4.5-V_X}{3}=(V_X-0.5)^2
$$

根為 $1.5\,\mathrm{V}$ 和 $-5/6\,\mathrm{V}$，後者不滿足導通條件。故 $V_X=1.5\,\mathrm{V}$，$I_D=1\,\mathrm{mA}$，$P=V_XI_D=1.5\,\mathrm{mW}$。回代電阻電流及飽和電流均為 $1\,\mathrm{mA}$。

</template>
</PracticeCard>

<PracticeCard type="homework" id="elec-ch5-problem-5-14" title="共同閘極偏壓的電流複製" source="自編習題 · Chapter 5" topic="MOS 電流鏡直流基礎">

兩顆 NMOS 的源極和基體皆接地，閘極相連。$Q_1$ 的汲極接至自己的閘極，再經電阻 $R$ 接 $5\,\mathrm{V}$；$Q_2$ 的汲極則經 $1.8\,\mathrm{k\Omega}$ 接同一電源。兩者 $V_t=0.5\,\mathrm{V}$、$\lambda=0$，且 $k_{n1}=1\,\mathrm{mA/V^2}$、$k_{n2}=2\,\mathrm{mA/V^2}$。

要求 $Q_1$ 參考電流為 $0.5\,\mathrm{mA}$，求 $R$ 及 $Q_2$ 的輸出電流、汲極電壓；再求 $Q_2$ 的最大負載電阻，使其保持飽和。

<template #solution>

$Q_1$ 因閘汲短接而處於飽和，$V_{OV}=1\,\mathrm{V}$，共用閘極電壓為 $1.5\,\mathrm{V}$，故 $R=(5-1.5)/0.5=7\,\mathrm{k\Omega}$。

$Q_2$ 若飽和，$I_{D2}=k_{n2}V_{OV}^2/2=1\,\mathrm{mA}$，汲極電壓為 $5-1(1.8)=3.2\,\mathrm{V}>1\,\mathrm{V}$，假設成立。負載電阻最高可達 $(5-1)/1=4\,\mathrm{k\Omega}$。

</template>
</PracticeCard>

<PracticeCard type="homework" id="elec-ch5-problem-5-15" title="PMOS 高側電阻負載的工作點" source="自編習題 · Chapter 5" topic="PMOS 直流分析">

PMOS 的源極接至 $5\,\mathrm{V}$，閘極固定於 $3\,\mathrm{V}$，汲極經 $2\,\mathrm{k\Omega}$ 接地。$V_{tp}=-0.5\,\mathrm{V}$、$k_p=2\,\mathrm{mA/V^2}$、$\lambda=0$，以由源極流向汲極的 $I_{SD}$ 為正。

求 $V_D$、$I_{SD}$ 與工作區域，並分別計算電阻及 PMOS 的耗散功率。

<template #solution>

$V_{OV,p}=5-3-0.5=1.5\,\mathrm{V}$。若飽和，$I_{SD}=2.25\,\mathrm{mA}$，$V_D=4.5\,\mathrm{V}$，但 $V_{SD}=0.5\,\mathrm{V}<1.5\,\mathrm{V}$。

改令 $u=V_{SD}/(1\,\mathrm{V})$，以 mA 表示 KCL：$(5-u)/2=3u-u^2$。兩根為 $1$ 和 $2.5$，只有 $u=1$ 落在三極區。

得 $V_D=4\,\mathrm{V}$、$I_{SD}=2\,\mathrm{mA}$。電阻功率為 $4(2)=8\,\mathrm{mW}$，PMOS 功率為 $1(2)=2\,\mathrm{mW}$，總和等於電源功率 $5(2)=10\,\mathrm{mW}$。

</template>
</PracticeCard>

<PracticeCard type="homework" id="elec-ch5-problem-5-16" title="PMOS 源極電阻偏壓" source="自編習題 · Chapter 5" topic="PMOS 源極退化偏壓">

PMOS 源極經 $1.5\,\mathrm{k\Omega}$ 接 $6\,\mathrm{V}$ 電源，閘極接理想 $3\,\mathrm{V}$ 電壓源，汲極經 $2\,\mathrm{k\Omega}$ 接地。已知 $V_{tp}=-0.5\,\mathrm{V}$、$k_p=2\,\mathrm{mA/V^2}$、$\lambda=0$，忽略體效應。

令由源極流向汲極的電流為 $I_{SD}$，求支路電流及三個端點電壓，並檢查飽和條件。

<template #solution>

令 $x=I_{SD}/(1\,\mathrm{mA})$，則 $V_S=(6-1.5x)\,\mathrm{V}$，過驅電壓大小為 $(2.5-1.5x)\,\mathrm{V}$。假設飽和，有 $x=(2.5-1.5x)^2$，根為 $1$ 與 $25/9$；後者的過驅電壓為負，不符合導通條件。

$I_{SD}=1\,\mathrm{mA}$，$V_S=4.5\,\mathrm{V}$、$V_G=3\,\mathrm{V}$、$V_D=2\,\mathrm{V}$。$V_{SD}=2.5\,\mathrm{V}$ 大於過驅電壓 $1\,\mathrm{V}$，故確實飽和。KVL：$1.5+2.5+2=6\,\mathrm{V}$。

</template>
</PracticeCard>

<PracticeCard type="homework" id="elec-ch5-problem-5-17" title="串聯 NMOS 的電流與節點電壓" source="自編習題 · Chapter 5" topic="串聯 MOSFET 直流分析">

兩顆 NMOS 串聯：下方 $Q_1$ 源極接地、閘極接 $1.6\,\mathrm{V}$；其汲極接到中間節點 X。上方 $Q_2$ 源極接 X、閘極接 $3.1\,\mathrm{V}$，汲極經 $1.2\,\mathrm{k\Omega}$ 接 $5\,\mathrm{V}$ 電源。兩顆電晶體的 $V_t=0.6\,\mathrm{V}$、$k_n=2\,\mathrm{mA/V^2}$、$\lambda=0$，忽略體效應。

求串聯電流、中間節點 X 與最上方汲極電壓，並確認兩顆 NMOS 是否均飽和。

<template #solution>

若 $Q_1$ 飽和，$V_{OV1}=1\,\mathrm{V}$、$I_{D1}=1\,\mathrm{mA}$。串聯 KCL 要求 $I_{D2}=1\,\mathrm{mA}$，故若 $Q_2$ 也飽和，$V_{OV2}=1\,\mathrm{V}$，$V_X=3.1-0.6-1=1.5\,\mathrm{V}$。

最上方汲極電壓為 $5-1.2(1)=3.8\,\mathrm{V}$。$Q_1$ 的 $V_{DS1}=1.5\,\mathrm{V}$，$Q_2$ 的 $V_{DS2}=3.8-1.5=2.3\,\mathrm{V}$，皆大於各自的過驅電壓。兩顆均飽和，總壓降 $1.2+2.3+1.5=5\,\mathrm{V}$。

</template>
</PracticeCard>

<PracticeCard type="homework" id="elec-ch5-problem-5-18" title="並聯 NMOS 的混合工作區域" source="自編習題 · Chapter 5" topic="並聯 MOSFET 直流分析">

兩顆 NMOS 的源極與基體皆接地、汲極共接於 X，X 經 $1.2\,\mathrm{k\Omega}$ 接 $4\,\mathrm{V}$ 電源。$Q_1$ 的閘極電壓是 $1.6\,\mathrm{V}$、$k_{n1}=2\,\mathrm{mA/V^2}$；$Q_2$ 的閘極電壓是 $2.6\,\mathrm{V}$、$k_{n2}=1\,\mathrm{mA/V^2}$。兩者 $V_t=0.6\,\mathrm{V}$，忽略通道長度調變。

嘗試求解「兩顆均飽和」的情況並檢查；再求實際 $V_X$ 及各支路電流。

<template #solution>

$V_{OV1}=1\,\mathrm{V}$、$V_{OV2}=2\,\mathrm{V}$。若均飽和，總電流為 $3\,\mathrm{mA}$，$V_X=0.4\,\mathrm{V}$，不符假設。

嘗試 $Q_1$ 在飽和區（含邊界），$Q_2$ 在三極區，列出 KCL（電流以 mA 為單位）：

$$
\frac{4-V_X}{1.2}=1+2V_X-\frac{V_X^2}{2}
$$

兩根為 $1\,\mathrm{V}$ 和 $14/3\,\mathrm{V}$，後者不符合 $1\le V_X<2$。所以 $V_X=1\,\mathrm{V}$，$I_{D1}=1\,\mathrm{mA}$、$I_{D2}=1.5\,\mathrm{mA}$。$Q_1$ 恰在飽和邊界，$Q_2$ 在三極區，且電阻電流 $(4-1)/1.2=2.5\,\mathrm{mA}$ 等於兩支路電流之和。

</template>
</PracticeCard>

<PracticeCard type="homework" id="elec-ch5-problem-5-19" title="CMOS 反相器的轉換點與尺寸比" source="自編習題 · Chapter 5" topic="CMOS 直流平衡">

一個 CMOS 反相器由 NMOS 接至地、PMOS 接至 $3.6\,\mathrm{V}$ 電源，兩者汲極連接成輸出，閘極共接為輸入。$V_{tn}=0.6\,\mathrm{V}$、$V_{tp}=-0.6\,\mathrm{V}$、$k_n=2\,\mathrm{mA/V^2}$、$k_p=0.5\,\mathrm{mA/V^2}$，忽略通道長度調變，輸出未接外部負載。

把轉換點定義為 $V_I=V_O$，求該點電壓、流經電源的電流、靜態耗電功率，並檢查兩顆電晶體的工作區域。

<template #solution>

此時兩顆電晶體若導通，均因閘汲等電位而飽和。以電流大小列出 KCL：

$$
\frac{k_n}{2}(V_I-0.6)^2=\frac{k_p}{2}(3-V_I)^2
$$

兩側過驅電壓均為正，取正平方根得 $2(V_I-0.6)=3-V_I$，故 $V_I=V_O=1.4\,\mathrm{V}$。過驅電壓分別是 $0.8\,\mathrm{V}$ 與 $1.6\,\mathrm{V}$，兩側電流均為 $0.64\,\mathrm{mA}$。NMOS 的 $V_{DS}=1.4\,\mathrm{V}$、PMOS 的 $V_{SD}=2.2\,\mathrm{V}$，均滿足飽和區條件。電源功率 $P=3.6(0.64)=2.304\,\mathrm{mW}$。

</template>
</PracticeCard>

<PracticeCard type="homework" id="elec-ch5-problem-5-20" title="CMOS 高電位輸出的負載效應" source="自編習題 · Chapter 5" topic="CMOS 輸出負載">

CMOS 反相器的 PMOS 源極接 $3\,\mathrm{V}$ 電源，NMOS 源極接地，兩者汲極共接至輸出、閘極共接至輸入。輸出額外經 $1\,\mathrm{k\Omega}$ 接地。兩顆元件的臨界電壓大小均為 $1\,\mathrm{V}$，$k_n=k_p=2\,\mathrm{mA/V^2}$，$\lambda=0$。

輸入分別固定於 $0\,\mathrm{V}$ 與 $3\,\mathrm{V}$，求穩態輸出和電源電流，並說明為何接上負載後高輸出可能低於電源電壓。

<template #solution>

輸入為零時 NMOS 截止，PMOS 過驅電壓大小為 $2\,\mathrm{V}$。若 PMOS 飽和，電流為 $4\,\mathrm{mA}$，負載輸出須為 $4\,\mathrm{V}$，高於電源，假設不成立。

令 $u=V_{SD}/(1\,\mathrm{V})$，則 $3-u=4u-u^2$，故 $u=(5\pm\sqrt{13})/2$。取符合三極區條件的根 $u\approx0.697$，得到 $V_O\approx2.303\,\mathrm{V}$、電源電流約 $2.303\,\mathrm{mA}$。PMOS 有非零壓降，所以輸出無法升至電源電壓。

輸入為 $3\,\mathrm{V}$ 時 PMOS 截止、NMOS 導通，輸出由 NMOS 與負載拉至地，$V_O=0\,\mathrm{V}$、電源電流為零。

</template>
</PracticeCard>

<PracticeCard type="homework" id="elec-ch5-problem-5-21" title="理想等電場比例微縮" source="自編習題 · Chapter 5" topic="MOSFET 技術微縮">

假設採用理想等電場微縮：通道長、寬及氧化層厚度均縮為原本的 $1/2$，所有偏壓及臨界電壓亦縮為原本的 $1/2$，遷移率保持不變。使用長通道平方律，忽略通道長度調變及寄生電容。

求單位面積氧化層電容、閘極氧化層總電容 $C_G=C_{ox}WL$、飽和電流、以及一次閘極充電所儲存能量 $E=C_GV^2/2$ 分別成為原來的幾倍。若以 $C_GV/I_D$ 估計充電時間，其比例又為多少？

<template #solution>

$C_{ox}\propto1/t_{ox}$，所以變成 $2$ 倍。閘極面積成為 $1/4$，因此 $C_G$ 成為 $1/2$。$W/L$ 不變，$k_n'=\mu_n C_{ox}$ 加倍，過驅電壓減半，所以飽和電流變成 $2(1/2)^2=1/2$。

能量比例為 $(1/2)(1/2)^2=1/8$；以給定模型估計的充電時間比例為 $(1/2)(1/2)/(1/2)=1/2$。以上比例僅適用題目假設的理想長通道模型。

</template>
</PracticeCard>

<PracticeCard type="homework" id="elec-ch5-problem-5-22" title="基體偏壓引起的臨界電壓變化" source="自編習題 · Chapter 5" topic="體效應">

一顆 NMOS 的零基體偏壓臨界電壓 $V_{t0}=0.5\,\mathrm{V}$、體效應係數 $\gamma=0.4\,\mathrm{V^{1/2}}$、$2\phi_F=0.64\,\mathrm{V}$，$k_n=2\,\mathrm{mA/V^2}$。保持 $V_{GS}=1.2\,\mathrm{V}$、$V_{DS}=1.5\,\mathrm{V}$，忽略通道長度調變。

體效應模型為 $V_t=V_{t0}+\gamma(\sqrt{2\phi_F+V_{SB}}-\sqrt{2\phi_F})$。求 $V_{SB}=0$ 和 $0.8\,\mathrm{V}$ 時的臨界電壓、工作區域及汲極電流，並計算電流減少的百分比。

<template #solution>

當 $V_{SB}=0$，$V_t=0.5\,\mathrm{V}$、$V_{OV}=0.7\,\mathrm{V}$，$I_D=0.49\,\mathrm{mA}$。

當 $V_{SB}=0.8\,\mathrm{V}$，臨界電壓增加 $0.4(1.2-0.8)=0.16\,\mathrm{V}$，即 $V_t=0.66\,\mathrm{V}$，過驅電壓降至 $0.54\,\mathrm{V}$，電流為 $0.2916\,\mathrm{mA}$。兩種情形均有 $V_{DS}>V_{OV}$，故均飽和。電流相對減少 $(0.49-0.2916)/0.49\times100\%\approx40.5\%$。

</template>
</PracticeCard>

<PracticeCard type="homework" id="elec-ch5-problem-5-23" title="溫度對直流偏壓的影響" source="自編習題 · Chapter 5" topic="MOSFET 溫度效應">

某 NMOS 在 $25\,^{\circ}\mathrm{C}$ 時，$V_t=0.6\,\mathrm{V}$、$k_n=2\,\mathrm{mA/V^2}$。溫度上升至 $65\,^{\circ}\mathrm{C}$ 時，依給定的近似模型，臨界電壓每升高一度下降 $2\,\mathrm{mV}$，而 $k_n$ 成為原值的 $90\%$。設初始 $V_{GS}=1.2\,\mathrm{V}$、兩種溫度下皆有 $V_{DS}=2\,\mathrm{V}$，忽略通道長度調變。

求兩種溫度的汲極電流與變化百分比，並求高溫時要維持原本電流所需的新 $V_{GS}$。

<template #solution>

原過驅電壓為 $0.6\,\mathrm{V}$，故 $I_D=0.36\,\mathrm{mA}$。高溫時 $V_t=0.6-0.002(40)=0.52\,\mathrm{V}$，$k_n=1.8\,\mathrm{mA/V^2}$，$I_D=\frac12(1.8)(0.68)^2=0.41616\,\mathrm{mA}$，增加 $15.6\%$。兩者均在飽和區。

指定高溫電流 $0.36\,\mathrm{mA}$，須有 $V_{OV}=\sqrt{2(0.36)/1.8}\approx0.6325\,\mathrm{V}$，因此 $V_{GS}\approx1.1525\,\mathrm{V}$。將此過驅電壓代回平方律，可得原目標電流。

</template>
</PracticeCard>

<PracticeCard type="homework" id="elec-ch5-problem-5-24" title="空乏型 NMOS 的負閘極偏壓" source="自編習題 · Chapter 5" topic="空乏型 MOSFET">

空乏型 NMOS 的源極與基體接地，汲極經 $2\,\mathrm{k\Omega}$ 電阻接到 $4\,\mathrm{V}$，$V_t=-1\,\mathrm{V}$、$k_n=2\,\mathrm{mA/V^2}$、$\lambda=0$。

當閘極電壓分別為 $0\,\mathrm{V}$、$-0.5\,\mathrm{V}$、$-1.2\,\mathrm{V}$ 時，求電流、汲極電壓及工作區域。若希望汲極的直流電壓為 $3.2\,\mathrm{V}$，應把閘極調至多少？

<template #solution>

過驅電壓為 $V_{OV}=V_{GS}+1\,\mathrm{V}$。當閘極接地，$I_D=1\,\mathrm{mA}$、$V_D=2\,\mathrm{V}$，符合飽和條件。閘極為 $-0.5\,\mathrm{V}$ 時，$I_D=0.25\,\mathrm{mA}$、$V_D=3.5\,\mathrm{V}$，也飽和。閘極為 $-1.2\,\mathrm{V}<V_t$ 時截止，$I_D=0$、$V_D=4\,\mathrm{V}$。

指定 $V_D=3.2\,\mathrm{V}$，電阻電流為 $(4-3.2)/2=0.4\,\mathrm{mA}$。所需過驅電壓 $V_{OV}=\sqrt{2(0.4)/2}\approx0.6325\,\mathrm{V}$，故 $V_G\approx-0.3675\,\mathrm{V}$。確認 $3.2\,\mathrm{V}>0.6325\,\mathrm{V}$，飽和假設成立。

</template>
</PracticeCard>
