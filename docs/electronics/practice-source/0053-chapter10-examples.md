# 第十章 例題與影片例題（Examples & Video Examples）

<PracticeProgress total="16" prefix="elec-ch10-example-" />

> 本頁依 Sedra & Smith《Microelectronic Circuits》第 8 版第十章（Frequency Response）整理，收錄 12 道正文例題（Examples 10.1–10.12）與 4 道影片例題（Video Examples VE10.1–VE10.4），提供繁體中文與英文雙語題幹。

<PracticeCard id="elec-ch10-example-10-1" title="Example 10.1｜IC CS 放大器中頻增益與高頻截止頻率" type="example" source="Sedra/Smith 8e p.690 (PDF 720), Example 10.1" topic="高頻響應">

**中文題幹：** 某積體電路共源極（CS）放大器由內阻 $R_{\text{sig}} = 20\,\text{k}\Omega$ 的訊號源驅動，參數為 $R_L = 20\,\text{k}\Omega$、$g_m = 2\,\text{mA/V}$、$r_o = 20\,\text{k}\Omega$、$C_{gs} = 20\,\text{fF}$、$C_{gd} = 5\,\text{fF}$。求中頻增益 $A_M$、高頻 $3\text{-dB}$ 頻率 $f_H$ 與傳輸零點頻率。

**Original (EN):** Example 10.1 Find the midband gain $A_M$ and the upper $3\text{-dB}$ frequency $f_H$ of an integrated-circuit CS amplifier fed with a signal source having an internal resistance $R_{\text{sig}} = 20\,\text{k}\Omega$. The amplifier has $R_L = 20\,\text{k}\Omega$, $g_m = 2\,\text{mA/V}$, $r_o = 20\,\text{k}\Omega$, $C_{gs} = 20\,\text{fF}$, and $C_{gd} = 5\,\text{fF}$. Also, find the frequency of the transmission zero.

<template #solution>

$R'_L = R_L \parallel r_o = 10\,\text{k}\Omega$，$A_M = -g_m R'_L = -20\,\text{V/V}$。詳解見課本 p.690–691。

</template>
</PracticeCard>

<PracticeCard id="elec-ch10-example-ve-10-1" title="Video Example VE10.1｜CS 放大器增益與高頻響應" type="example" source="Sedra/Smith 8e p.691 (PDF 721), Video Example VE10.1" topic="高頻響應">

**中文題幹：** 某共源極（CS）放大器由內阻 $R_{\text{sig}} = 100\,\text{k}\Omega$ 的訊號源驅動並連接負載 $R_L = 25\,\text{k}\Omega$。MOSFET 操作於 $g_m = 5\,\text{mA/V}$、$r_o = 25\,\text{k}\Omega$，元件電容 $C_{gs} = 30\,\text{fF}$、$C_{gd} = 10\,\text{fF}$。求中頻增益 $A_M$、$3\text{-dB}$ 頻率 $f_H$ 與傳輸零點頻率。（相關章末習題：Problem 10.15）

**Original (EN):** Video Example VE 10.1 A common-source amplifier is fed with a signal source having a resistance $R_{\text{sig}} = 100\,\text{k}\Omega$ and feeds a load resistance $R_L = 25\,\text{k}\Omega$. The MOSFET is operating at $g_m = 5\,\text{mA/V}$ and has $r_o = 25\,\text{k}\Omega$. The device capacitances are $C_{gs} = 30\,\text{fF}$ and $C_{gd} = 10\,\text{fF}$. Find the midband gain $A_M$, the $3\text{-dB}$ frequency $f_H$, and the frequency of the transmission zero.

</PracticeCard>

<PracticeCard id="elec-ch10-example-10-2" title="Example 10.2｜低內阻驅動 IC CS 放大器之過驅電壓影響" type="example" source="Sedra/Smith 8e p.694 (PDF 724), Example 10.2" topic="高頻響應">

**中文題幹：** 考慮由 $R_{\text{sig}} = 0$ 驅動的 IC CS 放大器，等效負載 $R'_L = r_o \parallel r_o$。設 $g_m = 2\,\text{mA/V}$、$r_o = 20\,\text{k}\Omega$、$C_{gs} = 20\,\text{fF}$、$C_{gd} = 5\,\text{fF}$、$C_L = 25\,\text{fF}$。求 $A_M$、$f_H$、$f_t$ 與 $f_z$。若維持 $W$ 與 $L$ 不變而將過驅電壓加倍，偏壓電流須改變幾倍？新的 $A_M$、$f_H$、$f_t$ 與 $f_z$ 為何？

**Original (EN):** Example 10.2 Consider an IC CS amplifier fed with $R_{\text{sig}} = 0$ and having $R'_L = r_o \parallel r_o$. Let $g_m = 2\,\text{mA/V}$, $r_o = 20\,\text{k}\Omega$, $C_{gs} = 20\,\text{fF}$, $C_{gd} = 5\,\text{fF}$, and $C_L = 25\,\text{fF}$. Find $A_M$, $f_H$, $f_t$, and $f_z$. If the amplifying transistor is operated at twice the original overdrive voltage with $W, L$ unchanged, by what factor must the bias current be changed? What are the new values of $A_M$, $f_H$, $f_t$, and $f_z$?

<template #solution>

$A_M = -20\,\text{V/V}$，$f_H = \frac{1}{2\pi(C_L + C_{gd})R'_L} = 530.5\,\text{MHz}$。完整詳解見課本 p.694–695。

</template>
</PracticeCard>

<PracticeCard id="elec-ch10-example-10-3" title="Example 10.3｜CE 放大器中頻增益與高頻截止頻率" type="example" source="Sedra/Smith 8e p.698 (PDF 728), Example 10.3" topic="高頻響應">

**中文題幹：** 求 Fig. 10.13(a) 共射極放大器的中頻增益、高頻 $3\text{-dB}$ 頻率與傳輸零點頻率：$I_E = 1\,\text{mA}$、$R_{\text{sig}} = 5\,\text{k}\Omega$、$R_L = 5\,\text{k}\Omega$、$\beta_0 = 100$、$V_A = 100\,\text{V}$、$C_\mu = 1\,\text{pF}$、$f_T = 800\,\text{MHz}$。

**Original (EN):** Example 10.3 Find the midband gain and the upper $3\text{-dB}$ frequency of the common-emitter amplifier of Fig. 10.13(a) for $I_E = 1\,\text{mA}$, $R_{\text{sig}} = 5\,\text{k}\Omega$, $R_L = 5\,\text{k}\Omega$, $\beta_0 = 100$, $V_A = 100\,\text{V}$, $C_\mu = 1\,\text{pF}$, and $f_T = 800\,\text{MHz}$. Also, determine the frequency of the transmission zero.

<template #solution>

$g_m = 40\,\text{mA/V}$、$r_\pi = 2.5\,\text{k}\Omega$、$r_o = 100\,\text{k}\Omega$、$R'_L = 4.76\,\text{k}\Omega$、$A_M = -63.5\,\text{V/V}$（$36\,\text{dB}$）。詳解見課本 p.698–699。

</template>
</PracticeCard>

<PracticeCard id="elec-ch10-example-10-4" title="Example 10.4｜米勒定理應用於電阻與電容橋接阻抗" type="example" source="Sedra/Smith 8e p.701–702 (PDF 731–732), Example 10.4" topic="米勒定理">

**中文題幹：** 利用米勒定理（Miller's theorem）分析反相增益為 $-100\,\text{V/V}$、訊號源電阻 $R_{\text{sig}} = 10\,\text{k}\Omega$ 的放大器在兩種橋接阻抗下的響應：(a) $Z$ 為電阻；(b) $Z = 1\,\text{pF}$ 電容，求等價輸入／輸出阻抗 $Z_1, Z_2$ 與電壓增益轉移函數。

**Original (EN):** Example 10.4 Apply Miller's theorem to find the voltage gain of an inverting amplifier with gain $-100\,\text{V/V}$ and source resistance $R_{\text{sig}} = 10\,\text{k}\Omega$ for (a) resistive feedback impedance $Z$ and (b) capacitive feedback impedance $Z = 1/(sC)$ with $C = 1\,\text{pF}$.

<template #solution>

(b) $Z_1$ 等效為 $101C = 101\,\text{pF}$，$Z_2$ 等效為 $1.01C = 1.01\,\text{pF}$，轉移函數為 $\dfrac{-100}{1 + s \cdot 1.01\times 10^{-6}}$。詳解見課本 p.701–702。

</template>
</PracticeCard>

<PracticeCard id="elec-ch10-example-10-5" title="Example 10.5｜含負載電容 CS 放大器之開路時間常數法" type="example" source="Sedra/Smith 8e p.707 (PDF 737), Example 10.5" topic="開路時間常數法">

**中文題幹：** 某積體電路 CS 放大器具有 $g_m = 2\,\text{mA/V}$、$C_{gs} = 20\,\text{fF}$、$C_{gd} = 5\,\text{fF}$、$C_L = 25\,\text{fF}$、$R_{\text{sig}} = 20\,\text{k}\Omega$、$R'_L = 10\,\text{k}\Omega$。求 $f_H$ 與由 $C_{gd}$ 造成的傳輸零點頻率 $f_z$。

**Original (EN):** Example 10.5 An integrated-circuit CS amplifier has $g_m = 2\,\text{mA/V}$, $C_{gs} = 20\,\text{fF}$, $C_{gd} = 5\,\text{fF}$, $C_L = 25\,\text{fF}$, $R_{\text{sig}} = 20\,\text{k}\Omega$, and $R'_L = 10\,\text{k}\Omega$. Determine $f_H$ and the frequency of the transmission zero $f_z$ caused by $C_{gd}$.

<template #solution>

$R_{gs} = 20\,\text{k}\Omega$、$R_{gd} = 20(1 + 2\times 10) + 10 = 430\,\text{k}\Omega$、$R_{CL} = 10\,\text{k}\Omega$。詳解見課本 p.707–708。

</template>
</PracticeCard>

<PracticeCard id="elec-ch10-example-ve-10-2" title="Video Example VE10.2｜CE 放大器米勒法與開路時間常數比較" type="example" source="Sedra/Smith 8e p.710 (PDF 740), Video Example VE10.2" topic="開路時間常數法">

**中文題幹：** 某 CE 放大器具有 $C_\pi = 5\,\text{pF}$、$C_\mu = 0.3\,\text{pF}$、$C_L = 5\,\text{pF}$、$g_m = 20\,\text{mA/V}$、$\beta = 100$、$R'_L = 5\,\text{k}\Omega$、$R_{\text{sig}} = 5\,\text{k}\Omega$。求中頻增益 $A_M$，分別用米勒效應與開路時間常數法估算 $f_H$，並說明哪一個估算較貼近實際及原因。（相關章末習題：Problem 10.48）

**Original (EN):** Video Example VE 10.2 A common-emitter amplifier has $C_\pi = 5\,\text{pF}$, $C_\mu = 0.3\,\text{pF}$, $C_L = 5\,\text{pF}$, $g_m = 20\,\text{mA/V}$, $\beta = 100$, $R'_L = 5\,\text{k}\Omega$, and $R_{\text{sig}} = 5\,\text{k}\Omega$. Find $A_M$ and estimate $f_H$ using (1) Miller effect and (2) open-circuit time constants. Which estimate is more realistic, and why?

</PracticeCard>

<PracticeCard id="elec-ch10-example-10-6" title="Example 10.6｜共閘極（CG）放大器高頻響應" type="example" source="Sedra/Smith 8e p.714 (PDF 744), Example 10.6" topic="共閘與疊接高頻響應">

**中文題幹：** 考慮共閘極（CG）放大器，$g_m = 2\,\text{mA/V}$、$r_o = 20\,\text{k}\Omega$、$C_{gs} = 20\,\text{fF}$、$C_{gd} = 5\,\text{fF}$、$C_L = 25\,\text{fF}$（含 $C_{db}$）、$R_{\text{sig}} = 20\,\text{k}\Omega$、$R_L = 20\,\text{k}\Omega$。求輸入電阻 $R_{\text{in}}$、中頻增益與高頻 $3\text{-dB}$ 頻率 $f_H$。

**Original (EN):** Example 10.6 Consider a common-gate amplifier with $g_m = 2\,\text{mA/V}$, $r_o = 20\,\text{k}\Omega$, $C_{gs} = 20\,\text{fF}$, $C_{gd} = 5\,\text{fF}$, $C_L = 25\,\text{fF}$, $R_{\text{sig}} = 20\,\text{k}\Omega$, and $R_L = 20\,\text{k}\Omega$. Assume $C_L$ includes $C_{db}$. Determine $R_{\text{in}}$, the midband gain, and $f_H$.

<template #solution>

$R_{\text{in}} = \dfrac{20+20}{1+2\times 20} = 0.98\,\text{k}\Omega$。完整詳解見課本 p.714–715。

</template>
</PracticeCard>

<PracticeCard id="elec-ch10-example-10-7" title="Example 10.7｜疊接與共源極放大器高頻性能比較" type="example" source="Sedra/Smith 8e p.719 (PDF 749), Example 10.7" topic="共閘與疊接高頻響應">

**中文題幹：** 比較疊接放大器與共源極（CS）放大器在兩種情況下的 $A_v$、$f_H$ 與 $f_t$：(a) $R_{\text{sig}} = 20\,\text{k}\Omega$；(b) $R_{\text{sig}}$ 可忽略。所有 MOSFET 參數為 $g_m = 2\,\text{mA/V}$、$r_o = 20\,\text{k}\Omega$、$C_{gs} = 20\,\text{fF}$、$C_{gd} = 5\,\text{fF}$、$C_{db} = 5\,\text{fF}$、$C_L = 20\,\text{fF}$。

**Original (EN):** Example 10.7 Compare the performance of a cascode amplifier with that of a common-source amplifier for (a) $R_{\text{sig}} = 20\,\text{k}\Omega$ and (b) negligibly small $R_{\text{sig}}$. All MOSFETs have $g_m = 2\,\text{mA/V}$, $r_o = 20\,\text{k}\Omega$, $C_{gs} = 20\,\text{fF}$, $C_{gd} = 5\,\text{fF}$, $C_{db} = 5\,\text{fF}$, and $C_L = 20\,\text{fF}$.

<template #solution>

詳解見課本 p.719–720。

</template>
</PracticeCard>

<PracticeCard id="elec-ch10-example-ve-10-3" title="Video Example VE10.3｜MOS 疊接放大器增益與高頻響應" type="example" source="Sedra/Smith 8e p.721 (PDF 751), Video Example VE10.3" topic="共閘與疊接高頻響應">

**中文題幹：** 求 MOS 疊接放大器的直流增益與 $3\text{-dB}$ 頻率：$g_m = 3\,\text{mA/V}$、$r_o = 10\,\text{k}\Omega$、$C_{gs} = 15\,\text{fF}$、$C_{gd} = 4\,\text{fF}$、$C_{db} = 4\,\text{fF}$、$R_{\text{sig}} = 100\,\text{k}\Omega$、負載電阻 $320\,\text{k}\Omega$、負載電容 $C_L = 15\,\text{fF}$。（相關章末習題：Problem 10.56）

**Original (EN):** Video Example VE 10.3 Find the dc gain and the $3\text{-dB}$ frequency of a MOS cascode amplifier operated at $g_m = 3\,\text{mA/V}$ and $r_o = 10\,\text{k}\Omega$, with $C_{gs} = 15\,\text{fF}$, $C_{gd} = 4\,\text{fF}$, $C_{db} = 4\,\text{fF}$, $R_{\text{sig}} = 100\,\text{k}\Omega$, $R_L = 320\,\text{k}\Omega$, and $C_L = 15\,\text{fF}$.

</PracticeCard>

<PracticeCard id="elec-ch10-example-ve-10-4" title="Video Example VE10.4｜MOS 疊接放大器設計與頻響分析" type="example" source="Sedra/Smith 8e p.722 (PDF 752), Video Example VE10.4" topic="共閘與疊接高頻響應">

**中文題幹：** 設計一組直流增益達 $74\,\text{dB}$ 的疊接放大器，採用 NMOS 參數 $V_A = 10\,\text{V}$、$\mu_n C_{ox} = 400\,\mu\text{A/V}^2$、$W/L = 50$、$C_{gd} = 5\,\text{fF}$、$C_L = 50\,\text{fF}$。設 $R_L = R_o$，求過驅電壓、汲極電流、$3\text{-dB}$ 頻率與單位增益頻率；並討論若移除疊接電晶體而維持 $R_L$ 不變時各項指標如何變化。

**Original (EN):** Video Example VE 10.4 Design a cascode amplifier to provide a dc gain of $74\,\text{dB}$ using NMOS transistors with $V_A = 10\,\text{V}$, $\mu_n C_{ox} = 400\,\mu\text{A/V}^2$, $W/L = 50$, $C_{gd} = 5\,\text{fF}$, and $C_L = 50\,\text{fF}$. Determine $V_{OV}$, $I_D$, $f_H$, and $f_t$. Compare with removing the cascode transistor while keeping $R_L$ unchanged.

</PracticeCard>

<PracticeCard id="elec-ch10-example-10-8" title="Example 10.8｜源極跟隨器高頻響應與雙極點" type="example" source="Sedra/Smith 8e p.728 (PDF 758), Example 10.8" topic="跟隨器高頻響應">

**中文題幹：** 某源極跟隨器操作於 $g_m = 2\,\text{mA/V}$、$r_o = 20\,\text{k}\Omega$，訊號源內阻 $R_{\text{sig}} = 10\,\text{k}\Omega$、負載 $R_L = 20\,\text{k}\Omega$。MOSFET 參數為 $C_{gs} = 20\,\text{fF}$、$C_{gd} = 5\,\text{fF}$、$\chi = 0.2$、輸出總電容 $C_L = 15\,\text{fF}$。求 $A_M$、$f_T$、$f_z$、$Q$、$f_{p1}$、$f_{p2}$ 與 $f_H$。

**Original (EN):** Example 10.8 A source follower operated at $g_m = 2\,\text{mA/V}$ and $r_o = 20\,\text{k}\Omega$ is fed with $R_{\text{sig}} = 10\,\text{k}\Omega$ and loaded in $R_L = 20\,\text{k}\Omega$, with $C_{gs} = 20\,\text{fF}$, $C_{gd} = 5\,\text{fF}$, $\chi = 0.2$, and $C_L = 15\,\text{fF}$. Determine $A_M$, $f_T$, $f_z$, $Q$, $f_{p1}$, $f_{p2}$, and $f_H$.

<template #solution>

$R'_L = R_L \parallel r_o \parallel (1/g_{mb}) = 20 \parallel 20 \parallel 2.5 = 2\,\text{k}\Omega$。詳解見課本 p.728–729。

</template>
</PracticeCard>

<PracticeCard id="elec-ch10-example-10-9" title="Example 10.9｜電流鏡負載 MOS 差動放大器頻響" type="example" source="Sedra/Smith 8e p.738 (PDF 768), Example 10.9" topic="差動放大器高頻響應">

**中文題幹：** 考慮 Fig. 10.29(a) 電流鏡負載 MOS 差動放大器，$W/L = 7.2/0.36\,\mu\text{m}$、$C_{gs} = 20\,\text{fF}$、$C_{gd} = 5\,\text{fF}$、$C_{db} = 5\,\text{fF}$、$\mu_n C_{ox} = 387\,\mu\text{A/V}^2$、$\mu_p C_{ox} = 86\,\mu\text{A/V}^2$、$V'_{An} = 5\,\text{V}/\mu\text{m}$、$|V'_{Ap}| = 6\,\text{V}/\mu\text{m}$、$I = 0.2\,\text{mA}$、$R_{SS} = 25\,\text{k}\Omega$、$C_{SS} = 0.2\,\text{pF}$。

**Original (EN):** Example 10.9 Consider a current-mirror-loaded MOS differential amplifier of Fig. 10.29(a) with $W/L = 7.2\,\mu\text{m}/0.36\,\mu\text{m}$, $C_{gs} = 20\,\text{fF}$, $C_{gd} = 5\,\text{fF}$, $C_{db} = 5\,\text{fF}$, $\mu_n C_{ox} = 387\,\mu\text{A/V}^2$, $\mu_p C_{ox} = 86\,\mu\text{A/V}^2$, $V'_{An} = 5\,\text{V}/\mu\text{m}$, $|V'_{Ap}| = 6\,\text{V}/\mu\text{m}$, $I = 0.2\,\text{mA}$, $R_{SS} = 25\,\text{k}\Omega$, and $C_{SS} = 0.2\,\text{pF}$.

<template #solution>

詳解見課本 p.738–740。

</template>
</PracticeCard>

<PracticeCard id="elec-ch10-example-10-10" title="Example 10.10｜CC-CE 寬頻放大器與 CE 比較" type="example" source="Sedra/Smith 8e p.745 (PDF 775), Example 10.10" topic="寬頻組態">

**中文題幹：** 考慮 Fig. 10.32(b) 的 CC-CE 放大器，$I_1 = I_2 = 1\,\text{mA}$，電晶體 $\beta = 100$、$f_T = 400\,\text{MHz}$、$C_\mu = 2\,\text{pF}$，訊號源內阻與負載電阻皆為 $4\,\text{k}\Omega$。求 $A_M$ 並估算 $f_H$，與相同條件的單級 CE 放大器比較（忽略 $r_o$）。

**Original (EN):** Example 10.10 Consider a CC-CE amplifier (Fig. 10.32(b)) with $I_1 = I_2 = 1\,\text{mA}$, $\beta = 100$, $f_T = 400\,\text{MHz}$, $C_\mu = 2\,\text{pF}$, $R_{\text{sig}} = 4\,\text{k}\Omega$, and $R_L = 4\,\text{k}\Omega$. Find $A_M$ and estimate $f_H$. Compare with a CE amplifier operating under the same conditions (neglect $r_o$).

<template #solution>

$g_m = 40\,\text{mA/V}$、$r_e = 25\,\Omega$、$r_\pi = 2.5\,\text{k}\Omega$、$C_\pi = 13.9\,\text{pF}$。詳解見課本 p.745–746。

</template>
</PracticeCard>

<PracticeCard id="elec-ch10-example-10-11" title="Example 10.11｜CS 放大器耦合與旁路電容設計" type="example" source="Sedra/Smith 8e p.758 (PDF 788), Example 10.11" topic="低頻響應">

**中文題幹：** 為 CS 放大器選擇合適的耦合電容 $C_{C1}$、$C_{C2}$ 與旁路電容 $C_S$，參數為 $R_G = 4.7\,\text{M}\Omega$、$R_D = R_L = 15\,\text{k}\Omega$、$R_{\text{sig}} = 100\,\text{k}\Omega$、$R_S = 10\,\text{k}\Omega$、$g_m = 1\,\text{mA/V}$。要求 $f_L = 100\,\text{Hz}$ 且最近的轉折頻率至少低一個十倍頻。

**Original (EN):** Example 10.11 Select appropriate values for coupling capacitors $C_{C1}$, $C_{C2}$ and bypass capacitor $C_S$ for a CS amplifier with $R_G = 4.7\,\text{M}\Omega$, $R_D = R_L = 15\,\text{k}\Omega$, $R_{\text{sig}} = 100\,\text{k}\Omega$, $R_S = 10\,\text{k}\Omega$, and $g_m = 1\,\text{mA/V}$. Require $f_L = 100\,\text{Hz}$ and the nearest break frequency at least a decade lower.

<template #solution>

$C_S \approx 1.75\,\mu\text{F}$；令 $f_{p1} = f_{p3} = 10\,\text{Hz}$ 求 $C_{C1}$ 與 $C_{C2}$。詳解見課本 p.758–759。

</template>
</PracticeCard>

<PracticeCard id="elec-ch10-example-10-12" title="Example 10.12｜CE 放大器低頻耦合與旁路電容設計" type="example" source="Sedra/Smith 8e p.763 (PDF 793), Example 10.12" topic="低頻響應">

**中文題幹：** 為共射極（CE）放大器選擇耦合與旁路電容 $C_{C1}$、$C_{C2}$ 與 $C_E$：$R_B = 100\,\text{k}\Omega$、$R_C = 8\,\text{k}\Omega$、$R_L = 5\,\text{k}\Omega$、$R_{\text{sig}} = 5\,\text{k}\Omega$、$R_E = 5\,\text{k}\Omega$、$\beta = 100$、$g_m = 40\,\text{mA/V}$、$r_\pi = 2.5\,\text{k}\Omega$。要求 $f_L = 100\,\text{Hz}$。

**Original (EN):** Example 10.12 Select appropriate values for $C_{C1}$, $C_{C2}$, and $C_E$ for a CE amplifier with $R_B = 100\,\text{k}\Omega$, $R_C = 8\,\text{k}\Omega$, $R_L = 5\,\text{k}\Omega$, $R_{\text{sig}} = 5\,\text{k}\Omega$, $R_E = 5\,\text{k}\Omega$, $\beta = 100$, $g_m = 40\,\text{mA/V}$, and $r_\pi = 2.5\,\text{k}\Omega$, to achieve $f_L = 100\,\text{Hz}$.

<template #solution>

配置 $C_E$ 貢獻 $80\%$、$C_{C1}$ 與 $C_{C2}$ 各貢獻 $10\%$ 的 $\omega_L$。詳解見課本 p.763–764。

</template>
</PracticeCard>
