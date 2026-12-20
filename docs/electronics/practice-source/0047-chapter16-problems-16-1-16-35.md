# 第十六章 Problems 16.1–16.35

<PracticeProgress total="35" prefix="elec-ch16-problem-16-" />

> 本頁依 Sedra & Smith《Microelectronic Circuits》第 8 版第十六章（CMOS Digital Logic Circuits）原文整理，提供繁體中文與英文雙語題幹，並內嵌教材裁切之電路圖（`Figure P16.x`）。

<PracticeCard id="elec-ch16-problem-16-1" title="Problem 16.1｜65-nm 製程 MOS 導通電阻計算" type="homework" source="Sedra/Smith 8e p.1145 (PDF 1175), Problem 16.1" topic="CMOS 邏輯閘電路">

**中文題幹：** 考慮採用 65-nm 製程的 MOS 電晶體，參數為 $\mu_n C_{ox} = 540\,\mu\text{A/V}^2$、$\mu_p C_{ox} = 100\,\mu\text{A/V}^2$、$V_{tn} = -V_{tp} = 0.35\,\text{V}$ 與 $V_{DD} = 1\,\text{V}$。 (a) 求 $W/L = 1.5$ 的 NMOS 電晶體導通電阻 $R_{\text{on}}$。 (b) 求 $W/L = 1.5$ 的 PMOS 電晶體導通電阻 $R_{\text{on}}$。 (c) 若欲使 PMOS 元件的 $R_{\text{on}}$ 等於 (a) 中 NMOS 元件的 $R_{\text{on}}$，$(W/L)_p$ 應為多少？

**Original (EN):** 16.1 Consider MOS transistors fabricated in a 65-nm process for which $\mu_n C_{ox} = 540\,\mu\text{A/V}^2$, $\mu_p C_{ox} = 100\,\mu\text{A/V}^2$, $V_{tn} = -V_{tp} = 0.35\,\text{V}$, and $V_{DD} = 1\,\text{V}$. (a) Find $R_{\text{on}}$ of an NMOS transistor with $W/L = 1.5$. (b) Find $R_{\text{on}}$ of a PMOS transistor with $W/L = 1.5$. (c) If $R_{\text{on}}$ of the PMOS device is to be equal to that of the NMOS device in (a), what must $(W/L)_p$ be?

</PracticeCard>

<PracticeCard id="elec-ch16-problem-16-2" title="Problem 16.2｜0.13-μm CMOS 反相器導通電阻匹配" type="homework" source="Sedra/Smith 8e p.1145 (PDF 1175), Problem 16.2" topic="CMOS 邏輯閘電路">

**中文題幹：** Fig. 16.2(b) 的 CMOS 反相器採用 0.13-μm 製程，參數為 $\mu_n C_{ox} = 500\,\mu\text{A/V}^2$、$\mu_p C_{ox} = 125\,\mu\text{A/V}^2$、$V_{tn} = -V_{tp} = 0.4\,\text{V}$ 與 $V_{DD} = 1.2\,\text{V}$。NMOS 電晶體的 $(W/L)_n = 1.5$。 (a) 若欲使 $Q_N$ 與 $Q_P$ 具有相同的導通電阻 $R_{\text{on}}$，$(W/L)_p$ 應為多少？ (b) 求 $R_{\text{on}}$ 的值。

**Original (EN):** 16.2 The CMOS inverter of Fig. 16.2(b) is implemented in a $0.13\text{-}\mu\text{m}$ process for which $\mu_n C_{ox} = 500\,\mu\text{A/V}^2$, $\mu_p C_{ox} = 125\,\mu\text{A/V}^2$, $V_{tn} = -V_{tp} = 0.4\,\text{V}$, and $V_{DD} = 1.2\,\text{V}$. The NMOS transistor has $(W/L)_n = 1.5$. (a) What must $(W/L)_p$ be if $Q_N$ and $Q_P$ are to have equal $R_{\text{on}}$ resistances? (b) Find the value of $R_{\text{on}}$.

</PracticeCard>

<PracticeCard id="elec-ch16-problem-16-3" title="Problem 16.3｜三輸入 CMOS NOR 閘電路" type="homework" source="Sedra/Smith 8e p.1145 (PDF 1175), Problem 16.3" topic="CMOS 邏輯閘電路">

**中文題幹：** 繪出實現三輸入 NOR 閘的 CMOS 電路。

**Original (EN):** 16.3 Give the CMOS circuit that realizes a three-input NOR gate.

</PracticeCard>

<PracticeCard id="elec-ch16-problem-16-4" title="Problem 16.4｜三輸入 CMOS NAND 閘電路" type="homework" source="Sedra/Smith 8e p.1145 (PDF 1175), Problem 16.4" topic="CMOS 邏輯閘電路">

**中文題幹：** 繪出實現三輸入 NAND 閘的 CMOS 電路。

**Original (EN):** 16.4 Give the CMOS circuit for a three-input NAND gate.

</PracticeCard>

<PracticeCard id="elec-ch16-problem-16-5" title="Problem 16.5｜由 PDN 推導 PUN 與布林函數" type="homework" source="Sedra/Smith 8e p.1145 (PDF 1175), Problem 16.5" topic="CMOS 邏輯閘電路">

**中文題幹：** 找出與 Fig. P16.5 下拉網路（PDN）對應的上拉網路（PUN），並繪出完整的 CMOS 邏輯電路。此電路實現的布林函數為何？

**Original (EN):** 16.5 Find the PUN that corresponds to the PDN shown in Fig. P16.5, and hence the complete CMOS logic circuit. What is the Boolean function realized?

![Figure P16.5 PDN 電路](../assets/images/ch16-fig-p16-5.png)

</PracticeCard>

<PracticeCard id="elec-ch16-problem-16-6" title="Problem 16.6｜由 PDN 推導 PUN 與布林函數（串並聯）" type="homework" source="Sedra/Smith 8e p.1145 (PDF 1175), Problem 16.6" topic="CMOS 邏輯閘電路">

**中文題幹：** 找出與 Fig. P16.6 下拉網路（PDN）對應的上拉網路（PUN），並繪出完整的 CMOS 邏輯電路。此電路實現的布林函數為何？

**Original (EN):** 16.6 Find the PUN that corresponds to the PDN shown in Fig. P16.6, and hence the complete CMOS logic circuit. What is the Boolean function realized?

![Figure P16.6 PDN 電路](../assets/images/ch16-fig-p16-6.png)

</PracticeCard>

<PracticeCard id="elec-ch16-problem-16-7" title="Problem 16.7｜由 PUN 推導 PDN 與布林函數" type="homework" source="Sedra/Smith 8e p.1145 (PDF 1175), Problem 16.7" topic="CMOS 邏輯閘電路">

**中文題幹：** 找出與 Fig. P16.7 上拉網路（PUN）對應的下拉網路（PDN），並繪出完整的 CMOS 邏輯電路。此電路實現的布林函數為何？

**Original (EN):** 16.7 Find the PDN that corresponds to the PUN shown in Fig. P16.7, and hence the complete CMOS logic circuit. What is the Boolean function realized?

![Figure P16.7 PUN 電路](../assets/images/ch16-fig-p16-7.png)

</PracticeCard>

<PracticeCard id="elec-ch16-problem-16-8" title="Problem 16.8｜複合邏輯閘 CMOS 實現" type="homework" source="Sedra/Smith 8e p.1145 (PDF 1175), Problem 16.8" topic="CMOS 邏輯閘電路">

**中文題幹：** 繪出實現布林函數 $Y = \overline{AB + CDE}$ 的 CMOS 電路。

**Original (EN):** 16.8 Give the CMOS realization for the Boolean function $Y = \overline{AB + CDE}$.

</PracticeCard>

<PracticeCard id="elec-ch16-problem-16-9" title="Problem 16.9｜CMOS XOR 閘實現" type="homework" source="Sedra/Smith 8e p.1145 (PDF 1175), Problem 16.9" topic="CMOS 邏輯閘電路">

**中文題幹：** 找出 Fig. 16.10(a) 中 PUN 的對偶 PDN，並據此繪出互斥或（XOR）函數的 CMOS 實現電路。

**Original (EN):** 16.9 Find the PDN that is the dual of the PUN in Fig. 16.10(a) and hence give a CMOS realization of the exclusive-OR (XOR) function.

</PracticeCard>

<PracticeCard id="elec-ch16-problem-16-10" title="Problem 16.10｜三輸入邏輯函數 CMOS 設計與精簡" type="homework" source="Sedra/Smith 8e p.1146 (PDF 1176), Problem 16.10" topic="CMOS 邏輯閘電路">

**中文題幹：** 設計實現布林函數 $Y = \overline{A}BC + A\overline{B}C + AB\overline{C}$ 的 CMOS 邏輯閘電路。需要多少顆電晶體？探討減少所需電晶體數量的可能性。

**Original (EN):** D 16.10 Provide a CMOS logic gate circuit that realizes the function $Y = \overline{A}BC + A\overline{B}C + AB\overline{C}$. How many transistors are required? Explore the possibility of reducing the number of the transistors required.

</PracticeCard>

<PracticeCard id="elec-ch16-problem-16-11" title="Problem 16.11｜XNOR 等價函數 CMOS 電路" type="homework" source="Sedra/Smith 8e p.1146 (PDF 1176), Problem 16.11" topic="CMOS 邏輯閘電路">

**中文題幹：** 繪出實現函數 $Y = AB + \overline{A}\overline{B}$ 的 CMOS 邏輯電路。此函數稱為等價（equivalence）或重合（coincidence）函數。

**Original (EN):** D 16.11 Sketch a CMOS logic circuit that realizes the function $Y = AB + \overline{A}\overline{B}$. This is called the equivalence or coincidence function.

</PracticeCard>

<PracticeCard id="elec-ch16-problem-16-12" title="Problem 16.12｜三輸入特定乘積和 CMOS 電路" type="homework" source="Sedra/Smith 8e p.1146 (PDF 1176), Problem 16.12" topic="CMOS 邏輯閘電路">

**中文題幹：** 繪出實現函數 $Y = ABC + \overline{A}\overline{B}\overline{C}$ 的 CMOS 邏輯電路。

**Original (EN):** D 16.12 Sketch a CMOS logic circuit that realizes the function $Y = ABC + \overline{A}\overline{B}\overline{C}$.

</PracticeCard>

<PracticeCard id="elec-ch16-problem-16-13" title="Problem 16.13｜三輸入偶同位檢查器 CMOS 設計" type="homework" source="Sedra/Smith 8e p.1146 (PDF 1176), Problem 16.13" topic="CMOS 邏輯閘電路">

**中文題幹：** 設計一個實現三輸入偶同位檢查器（even-parity checker）的 CMOS 邏輯電路：當輸入 $A, B, C$ 中有偶數個（0 或 2 個）為高電位時，輸出 $Y$ 為低電位。 (a) 寫出布林函數 $\overline{Y}$。 (b) 直接由 $\overline{Y}$ 表示式繪出 PDN（注意除了反相器外需 12 顆電晶體）。 (c) 觀察 PDN 電路，將電晶體數減至 10 顆（不計反相器）。 (d) 找出 (c) 中 PDN 的對偶 PUN，並繪出完整電路。

**Original (EN):** D *16.13 It is required to design a CMOS logic circuit that realizes a three-input, even-parity checker. Specifically, the output $Y$ is to be low when an even number (0 or 2) of the inputs $A, B$, and $C$ are high. (a) Give the Boolean function $\overline{Y}$. (b) Sketch a PDN directly from the expression for $\overline{Y}$. Note that it requires 12 transistors in addition to those in the inverters. (c) From inspection of the PDN circuit, reduce the number of transistors to 10 (not counting those in the inverters). (d) Find the PUN as a dual of the PDN in (c), and hence the complete realization.

</PracticeCard>

<PracticeCard id="elec-ch16-problem-16-14" title="Problem 16.14｜三輸入奇同位檢查器 CMOS 設計" type="homework" source="Sedra/Smith 8e p.1146 (PDF 1176), Problem 16.14" topic="CMOS 邏輯閘電路">

**中文題幹：** 繪出實現三輸入奇同位檢查器（odd-parity checker）的 CMOS 邏輯電路：當輸入中有奇數個（1 或 3 個）為高電位時輸出為低電位。嘗試在 PUN 與 PDN 中各僅用 10 顆電晶體（不計反相器）完成設計。

**Original (EN):** D *16.14 Give a CMOS logic circuit that realizes the function of a three-input, odd-parity checker. Specifically, the output is to be low when an odd number (1 or 3) of the inputs are high. Attempt a design with 10 transistors (not counting those in the inverters) in each of the PUN and the PDN.

</PracticeCard>

<PracticeCard id="elec-ch16-problem-16-15" title="Problem 16.15｜CMOS 全加器設計" type="homework" source="Sedra/Smith 8e p.1146 (PDF 1176), Problem 16.15" topic="CMOS 邏輯閘電路">

**中文題幹：** 設計一個具有輸入 $A, B, C$ 以及兩個輸出 $S$ 與 $C_o$ 的 CMOS 全加器（full-adder）電路：當輸入中有 1 個或 3 個為 1 時 $S = 1$，當輸入中有 2 個或以上為 1 時 $C_o = 1$。

**Original (EN):** D *16.15 Design a CMOS full-adder circuit with inputs $A, B$, and $C$, and two outputs $S$ and $C_o$ such that $S$ is 1 if one or three inputs are 1, and $C_o$ is 1 if two or more inputs are 1.

</PracticeCard>

<PracticeCard id="elec-ch16-problem-16-16" title="Problem 16.16｜反相器雜訊邊界計算" type="homework" source="Sedra/Smith 8e p.1146 (PDF 1176), Problem 16.16" topic="數位邏輯反相器">

**中文題幹：** 某邏輯反相器規格為 $V_{IL} = 0.5\,\text{V}$、$V_{IH} = 0.7\,\text{V}$、$V_{OL} = 0.1\,\text{V}$ 與 $V_{OH} = 1.2\,\text{V}$。求高、低電位雜訊邊界 $NM_H$ 與 $NM_L$。

**Original (EN):** 16.16 A particular logic inverter is specified to have $V_{IL} = 0.5\,\text{V}$, $V_{IH} = 0.7\,\text{V}$, $V_{OL} = 0.1\,\text{V}$, and $V_{OH} = 1.2\,\text{V}$. Find the high and low noise margins, $NM_H$ and $NM_L$.

</PracticeCard>

<PracticeCard id="elec-ch16-problem-16-17" title="Problem 16.17｜三折線 VTC 模型分析" type="homework" source="Sedra/Smith 8e p.1146 (PDF 1176), Problem 16.17" topic="數位邏輯反相器">

**中文題幹：** 某邏輯反相器的電壓轉移特性（VTC）如 Fig. 16.13 以三段直線近似。若 $V_{IL} = 1.1\,\text{V}$、$V_{IH} = 1.2\,\text{V}$、$V_{OL} = 0.3\,\text{V}$ 與 $V_{OH} = 1.5\,\text{V}$，求： (a) 雜訊邊界； (b) $V_M$ 的值； (c) 過渡區（transition region）的電壓增益。

**Original (EN):** 16.17 The voltage-transfer characteristic of a particular logic inverter is modeled by three straight-line segments in the manner shown in Fig. 16.13. If $V_{IL} = 1.1\,\text{V}$, $V_{IH} = 1.2\,\text{V}$, $V_{OL} = 0.3\,\text{V}$, and $V_{OH} = 1.5\,\text{V}$, find: (a) the noise margins (b) the value of $V_M$ (c) the voltage gain in the transition region

</PracticeCard>

<PracticeCard id="elec-ch16-problem-16-18" title="Problem 16.18｜以電源電壓比例表示的反相器規格" type="homework" source="Sedra/Smith 8e p.1146 (PDF 1176), Problem 16.18" topic="數位邏輯反相器">

**中文題幹：** 某反相器使用電源電壓 $V_{DD}$，其參數為 $V_{OL} = 0.1V_{DD}$、$V_{OH} = 0.8V_{DD}$、$V_{IL} = 0.25V_{DD}$ 與 $V_{IH} = 0.6V_{DD}$。求其雜訊邊界及過渡區寬度。若要求最小雜訊邊界為 $0.25\,\text{V}$，所需的 $V_{DD}$ 為何？

**Original (EN):** 16.18 For a particular inverter design using a power supply $V_{DD}$, $V_{OL} = 0.1V_{DD}$, $V_{OH} = 0.8V_{DD}$, $V_{IL} = 0.25V_{DD}$, and $V_{IH} = 0.6V_{DD}$. What are the noise margins? What is the width of the transition region? For a minimum noise margin of $0.25\,\text{V}$, what value of $V_{DD}$ is required?

</PracticeCard>

<PracticeCard id="elec-ch16-problem-16-19" title="Problem 16.19｜含扇出負載與功耗的反相器分析" type="homework" source="Sedra/Smith 8e p.1146 (PDF 1176), Problem 16.19" topic="數位邏輯反相器">

**中文題幹：** 考慮依 Fig. 16.17 實作的反相器，設 $V_{DD} = 1.8\,\text{V}$、$R = 2\,\text{k}\Omega$、$R_{\text{on}} = 100\,\Omega$、$V_{IL} = 0.6\,\text{V}$ 與 $V_{IH} = 0.8\,\text{V}$。 (a) 求 $V_{OL}, V_{OH}, NM_H, NM_L$。 (b) 此反相器驅動 $N$ 個相同的負載（扇出，fan-out）反相器。每個負載反相器在輸入為高電位時需吸入 $0.1\,\text{mA}$ 輸入電流，輸入為低電位時電流為零。由於高電位輸出時輸入電流必須經由驅動反相器的電阻 $R$ 供應，求 $V_{OH}$ 與 $NM_H$ 作為 $N$ 的函數，並求仍能滿足 $NM_H \ge NM_L$ 的最大 $N$ 值。 (c) 求下列兩種情況下反相器的功率消耗：(i) 輸出為低電位；(ii) 輸出為高電位且驅動 (b) 所求之最大扇出數。

**Original (EN):** *16.19 Consider an inverter implemented as in Fig. 16.17. Let $V_{DD} = 1.8\,\text{V}$, $R = 2\,\text{k}\Omega$, $R_{\text{on}} = 100\,\Omega$, $V_{IL} = 0.6\,\text{V}$, and $V_{IH} = 0.8\,\text{V}$. (a) Find $V_{OL}$, $V_{OH}$, $NM_H$, and $NM_L$. (b) The inverter is driving $N$ identical inverters. Each of these load inverters, or fan-out inverters as they are usually called, is specified to require an input current of $0.1\,\text{mA}$ when the input voltage (of the fan-out inverter) is high and zero current when the input voltage is low. Noting that the input currents of the fan-out inverters will have to be supplied through $R$ of the driving inverter, find the resulting value of $V_{OH}$ and of $NM_H$ as a function of the number of fan-out inverters $N$. Hence find the maximum value $N$ can have while the inverter is still providing an $NM_H$ value that is greater than or equal to its $NM_L$. (c) Find the power dissipation in the inverter in the two cases: (i) the output is low, and (ii) the output is high and driving the maximum fan-out found in (b).

</PracticeCard>

<PracticeCard id="elec-ch16-problem-16-20" title="Problem 16.20｜1.8-V 理想反相器參數與 VTC" type="homework" source="Sedra/Smith 8e p.1146 (PDF 1176), Problem 16.20" topic="數位邏輯反相器">

**中文題幹：** 對於使用 $1.8\text{-V}$ 電源的反相器，提出一組理想的 $V_M, V_{IL}, V_{IH}, V_{OL}, V_{OH}, NM_L, NM_H$ 數值並繪出 VTC。這組理想規格所隱含的過渡區電壓增益為何？

**Original (EN):** 16.20 For an inverter employing a $1.8\text{-V}$ supply, suggest an ideal set of values for $V_M$, $V_{IL}$, $V_{IH}$, $V_{OL}$, $V_{OH}$, $NM_L$, $NM_H$. Also, sketch the VTC. What value of voltage gain in the transition region does your ideal specification imply?

</PracticeCard>

<PracticeCard id="elec-ch16-problem-16-21" title="Problem 16.21｜有限增益反相器最佳雜訊邊界" type="homework" source="Sedra/Smith 8e p.1146 (PDF 1176), Problem 16.21" topic="數位邏輯反相器">

**中文題幹：** 某反相器製程技術本質上將小訊號低頻電壓增益限制在 $50\,\text{V/V}$。若在 $1\text{-V}$ 電源下 $V_{OL}$ 與 $V_{OH}$ 均為理想值，但 $V_M = 0.4V_{DD}$，則最佳的 $V_{IL}$ 與 $V_{IH}$ 值為何？最佳雜訊邊界為何？求大訊號電壓增益 $(V_{OH} - V_{OL})/(V_{IL} - V_{IH})$。（提示：對 VTC 採用直線近似。）

**Original (EN):** *16.21 For a particular inverter, the basic technology used provides an inherent limit to the small-signal, low-frequency voltage gain of $50\,\text{V/V}$. If, with a $1\text{-V}$ supply, the values of $V_{OL}$ and $V_{OH}$ are ideal, but $V_M = 0.4V_{DD}$, what are the best possible values of $V_{IL}$ and $V_{IH}$ that can be expected? What are the best possible noise margins you could expect? Find the large-signal voltage gain, where the gain is defined by $(V_{OH} - V_{OL})/(V_{IL} - V_{IH})$. (Hint: Use straight-line approximations for the VTC.)

</PracticeCard>

<PracticeCard id="elec-ch16-problem-16-22" title="Problem 16.22｜助聽器低壓邏輯反相器規格推算" type="homework" source="Sedra/Smith 8e p.1146–1147 (PDF 1176–1177), Problem 16.22" topic="數位邏輯反相器">

**中文題幹：** 一種用於新型助聽器數位訊號處理的邏輯電路，可工作於低至 $0.9\,\text{V}$ 的單電池電源。若其反相器輸出在 $0$ 至 $V_{DD}$ 間擺盪、「增益為 1」的兩點間距小於 $\frac{1}{3}V_{DD}$，且兩雜訊邊界相差在 $30\%$ 以內，則在最低電池電源下預期可得的 $V_{IL}, V_{IH}, V_{OL}, V_{OH}, NM_L, NM_H$ 範圍為何？

**Original (EN):** *16.22 A logic-circuit type intended for use in a digital-signal-processing application in a newly developed hearing aid can operate down to single-cell supply voltages of $0.9\,\text{V}$. If for its inverter, the output signals swing between $0$ and $V_{DD}$, the "gain-of-one" points are separated by less than $\frac{1}{3}V_{DD}$, and the noise margins are within $30\%$ of one another, what ranges of values of $V_{IL}$, $V_{IH}$, $V_{OL}$, $V_{OH}$, $NM_L$, and $NM_H$ can you expect for the lowest possible battery supply?

</PracticeCard>

<PracticeCard id="elec-ch16-problem-16-23" title="Problem 16.23｜電阻負載 NMOS 反相器設計" type="homework" source="Sedra/Smith 8e p.1147 (PDF 1177), Problem 16.23" topic="數位邏輯反相器">

**中文題幹：** 設計 Fig. 16.12(a) 的反相器電路，使其提供 $V_{OH} = 1.0\,\text{V}$、$V_{OL} = 50\,\text{mV}$，且低輸出狀態下由電源抽出的電流為 $30\,\mu\text{A}$。電晶體參數為 $V_t = 0.35\,\text{V}$、$\mu_n C_{ox} = 540\,\mu\text{A/V}^2$ 與 $\lambda = 0$。求所需的 $V_{DD}, R_D$ 與 $W/L$。輸出為高與低時各自從電源消耗多少功率？

**Original (EN):** D 16.23 Design the inverter circuit in Fig. 16.12(a) to provide $V_{OH} = 1.0\,\text{V}$, $V_{OL} = 50\,\text{mV}$, and so that the current drawn from the supply in the low-output state is $30\,\mu\text{A}$. The transistor has $V_t = 0.35\,\text{V}$, $\mu_n C_{ox} = 540\,\mu\text{A/V}^2$, and $\lambda = 0$. Specify the required values of $V_{DD}$, $R_D$, and $W/L$. How much power is drawn from the supply when the output is high? When the output is low?

</PracticeCard>

<PracticeCard id="elec-ch16-problem-16-24" title="Problem 16.24｜電阻負載 MOS 反相器功耗設計" type="homework" source="Sedra/Smith 8e p.1147 (PDF 1177), Problem 16.24" topic="數位邏輯反相器">

**中文題幹：** 參考 Example 16.2 對電阻負載 MOS 反相器的分析公式，設計滿足以下條件的電路：$V_{OH} = 1.2\,\text{V}$、$V_{OL} = 50\,\text{mV}$，且低輸出狀態功耗為 $50\,\mu\text{W}$。可用電晶體參數為 $V_t = 0.4\,\text{V}$、$\mu_n C_{ox} = 500\,\mu\text{A/V}^2$ 與 $\lambda = 0$。求所需的 $V_{DD}, R_D$ 與 $W/L$，以及所得的 $V_{IL}, V_M, V_{IH}, NM_L, NM_H$。

**Original (EN):** D 16.24 Refer to the analysis of the resistive-load MOS inverter in Example 16.2 and utilize the expressions derived there for the various inverter parameters. Design the circuit to satisfy the following requirements: $V_{OH} = 1.2\,\text{V}$, $V_{OL} = 50\,\text{mV}$, and the power dissipation in the low-output state $= 50\,\mu\text{W}$. The transistor available has $V_t = 0.4\,\text{V}$, $\mu_n C_{ox} = 500\,\mu\text{A/V}^2$, and $\lambda = 0$. Specify the required values of $V_{DD}$, $R_D$, and $W/L$. What are the values obtained for $V_{IL}$, $V_M$, $V_{IH}$, $NM_L$, and $NM_H$?

</PracticeCard>

<PracticeCard id="elec-ch16-problem-16-25" title="Problem 16.25｜對稱臨界電壓電阻負載反相器設計" type="homework" source="Sedra/Smith 8e p.1147 (PDF 1177), Problem 16.25" topic="數位邏輯反相器">

**中文題幹：** 參考 Example 16.2 的電阻負載 MOS 反相器分析公式。對於 $V_t = 0.3V_{DD}$ 的製程技術，設計反相器使其 $V_M = V_{DD}/2$。以 $V_{DD}$ 表示所需的設計參數 $V_x$，並以 $V_{DD}$ 表示 $V_{OH}, V_{OL}, V_{IL}, V_{IH}, NM_H, NM_L$；再給出 $V_{DD} = 1.0\,\text{V}$ 時的數值。接著以電晶體 $W/L$ 比值表示低輸出狀態的功耗。設 $k'_n = 540\,\mu\text{A/V}^2$，若功耗須限制在約 $100\,\mu\text{W}$，所需的 $W/L$ 比值與 $R_D$ 為何？

**Original (EN):** D *16.25 Refer to the analysis of the resistive-load MOS inverter in Example 16.2 and utilize the expressions derived there for the various inverter parameters. For a technology for which $V_t = 0.3V_{DD}$, it is required to design the inverter to obtain $V_M = V_{DD}/2$. In terms of $V_{DD}$, what is the required value of the design parameter $V_x$? What values are obtained for $V_{OH}$, $V_{OL}$, $V_{IL}$, $V_{IH}$, $NM_H$, and $NM_L$, in terms of $V_{DD}$? Give numerical values for the case $V_{DD} = 1.0\,\text{V}$. Now, express the power dissipated in the inverter in its low-output state in terms of the transistor's $W/L$ ratio. Let $k'_n = 540\,\mu\text{A/V}^2$. If the power dissipation is to be limited to approximately $100\,\mu\text{W}$, what $W/L$ ratio is needed and what value of $R_D$ is used?

</PracticeCard>

<PracticeCard id="elec-ch16-problem-16-26" title="Problem 16.26｜65-nm 偽 NMOS 反相器分析" type="homework" source="Sedra/Smith 8e p.1147 (PDF 1177), Problem 16.26" topic="數位邏輯反相器">

**中文題幹：** 考慮如 Fig. 16.21 所示、採用 65-nm CMOS 製程的偽 NMOS（pseudo-NMOS）反相器，參數為 $V_{DD} = 1.0\,\text{V}$、$|V_t| = 0.35\,\text{V}$、$k_n/k_p = 5.4$ 與 $k_n = 540\,\mu\text{A/V}^2$。 (a) 求 $V_{OH}$。 (b) 推導 $V_{OL}$ 作為 $V_{DD}, V_t$ 與 $k_n/k_p$ 的方程式。 (c) 代入題給製程參數計算 $V_{OL}$。

**Original (EN):** *16.26 Consider a pseudo-NMOS inverter as shown in Fig. 16.21 and fabricated in a 65-nm CMOS technology for which $V_{DD} = 1.0\,\text{V}$, $|V_t| = 0.35\,\text{V}$, $k_n/k_p = 5.4$, and $k_n = 540\,\mu\text{A/V}^2$. (a) Find $V_{OH}$. (b) Derive an equation for $V_{OL}$ that is a function of $V_{DD}$, $V_t$, and $k_n/k_p$. (c) Evaluate the equation using the process parameters in the problem statement.

</PracticeCard>

<PracticeCard id="elec-ch16-problem-16-27" title="Problem 16.27｜偽 NMOS 反相器切換臨界電壓推導" type="homework" source="Sedra/Smith 8e p.1147 (PDF 1177), Problem 16.27" topic="數位邏輯反相器">

**中文題幹：** 推導 Fig. 16.21 所示偽 NMOS 反相器的切換臨界電壓 $V_M$ 表示式。可假設 $V_t = V_{tn} = |V_{tp}|$ 與 $r \equiv k_n/k_p$。

**Original (EN):** **16.27 Derive an expression for $V_M$ of the pseudo-NMOS inverter shown in Fig. 16.21. You may assume that $V_t = V_{tn} = |V_{tp}|$ and $r \equiv k_n/k_p$.

</PracticeCard>

<PracticeCard id="elec-ch16-problem-16-28" title="Problem 16.28｜65-nm 匹配 CMOS 反相器分析" type="homework" source="Sedra/Smith 8e p.1147 (PDF 1177), Problem 16.28" topic="CMOS 反相器">

**中文題幹：** 考慮採用 65-nm CMOS 製程的反相器，參數為 $V_{DD} = 1\,\text{V}$、$V_{tn} = -V_{tp} = 0.35\,\text{V}$ 與 $\mu_n C_{ox} = 5.4\mu_p C_{ox} = 540\,\mu\text{A/V}^2$。此外，$Q_N$ 與 $Q_P$ 的通道長度 $L = 65\,\text{nm}$ 且 $(W/L)_n = 1.5$。 (a) 求使 $V_M = V_{DD}/2$ 的 $W_p$，以及此時反相器佔用的矽面積。 (b) 針對 (a) 的匹配情況，求 $V_{OH}, V_{OL}, V_{IH}, V_{IL}, NM_L, NM_H$。 (c) 針對 (a) 的匹配情況，求反相器在兩種輸出狀態下的輸出電阻。

**Original (EN):** 16.28 Consider a CMOS inverter fabricated in a 65-nm CMOS process for which $V_{DD} = 1\,\text{V}$, $V_{tn} = -V_{tp} = 0.35\,\text{V}$, and $\mu_n C_{ox} = 5.4\mu_p C_{ox} = 540\,\mu\text{A/V}^2$. In addition, $Q_N$ and $Q_P$ have $L = 65\,\text{nm}$ and $(W/L)_n = 1.5$. (a) Find $W_p$ that results in $V_M = V_{DD}/2$. What is the silicon area utilized by the inverter in this case? (b) For the matched case in (a), find the values of $V_{OH}$, $V_{OL}$, $V_{IH}$, $V_{IL}$, $NM_L$, and $NM_H$. (c) For the matched case in (a), find the output resistance of the inverter in each of its two states.

</PracticeCard>

<PracticeCard id="elec-ch16-problem-16-29" title="Problem 16.29｜寬度比對 CMOS 反相器 V_M 與面積影響" type="homework" source="Sedra/Smith 8e p.1147 (PDF 1177), Problem 16.29" topic="CMOS 反相器">

**中文題幹：** 考慮採用 0.25-μm CMOS 製程的反相器，$V_{DD} = 2.5\,\text{V}$、$V_{tn} = -V_{tp} = 0.5\,\text{V}$ 與 $\mu_n C_{ox} = 3.5\mu_p C_{ox} = 115\,\mu\text{A/V}^2$。此外，$Q_N$ 與 $Q_P$ 具有 $L = 0.25\,\mu\text{m}$ 與 $(W/L)_n = 1.5$。探討 $V_M$ 隨 $W_p/W_n$ 比值的變化，分別計算下列三種情況的 $V_M$：(a) $W_p = 3.5W_n$（匹配設計）；(b) $W_p = W_n$（最小尺寸設計）；(c) $W_p = 2W_n$（折衷設計）。並針對 (b) 與 (c) 估計相較於匹配情況 (a) 的 $NM_L$ 與矽面積近似縮減比例。

**Original (EN):** 16.29 Consider a CMOS inverter fabricated in a $0.25\text{-}\mu\text{m}$ CMOS process for which $V_{DD} = 2.5\,\text{V}$, $V_{tn} = -V_{tp} = 0.5\,\text{V}$, and $\mu_n C_{ox} = 3.5\mu_p C_{ox} = 115\,\mu\text{A/V}^2$. In addition, $Q_N$ and $Q_P$ have $L = 0.25\,\mu\text{m}$ and $(W/L)_n = 1.5$. Investigate the variation of $V_M$ with the ratio $W_p/W_n$. Specifically, calculate $V_M$ for (a) $W_p = 3.5W_n$ (the matched case), (b) $W_p = W_n$ (the minimum-size case); and (c) $W_p = 2W_n$ (a compromise case). For cases (b) and (c), estimate the approximate reduction in $NM_L$ and silicon area relative to the matched case (a).

</PracticeCard>

<PracticeCard id="elec-ch16-problem-16-30" title="Problem 16.30｜CMOS 反相器最大吸入電流" type="homework" source="Sedra/Smith 8e p.1147 (PDF 1177), Problem 16.30" topic="CMOS 反相器">

**中文題幹：** 對於 $V_{tn} = 0.3V_{DD}$ 的製程技術，證明反相器在低輸出電位不超過 $0.1V_{DD}$ 的條件下所能吸入的最大電流為 $0.065k'_n(W/L)_n V_{DD}^2$。若 $V_{DD} = 1.2\,\text{V}$、$k'_n = 500\,\mu\text{A/V}^2$，求使此最大電流達 $0.1\,\text{mA}$ 的 $(W/L)_n$。

**Original (EN):** *16.30 For a technology in which $V_{tn} = 0.3V_{DD}$, show that the maximum current that the inverter can sink while its low-output level does not exceed $0.1V_{DD}$ is $0.065k'_n(W/L)_n V_{DD}^2$. For $V_{DD} = 1.2\,\text{V}$, $k'_n = 500\,\mu\text{A/V}^2$, find $(W/L)_n$ that permits this maximum current to be $0.1\,\text{mA}$.

</PracticeCard>

<PracticeCard id="elec-ch16-problem-16-31" title="Problem 16.31｜CMOS 反相器節點小訊號耦合" type="homework" source="Sedra/Smith 8e p.1147 (PDF 1177), Problem 16.31" topic="CMOS 反相器">

**中文題幹：** 一個參數為 $k_n = 5k_p = 250\,\mu\text{A/V}^2$ 與 $V_t = 0.4\,\text{V}$ 的 CMOS 反相器，如 Fig. P16.31 連接至戴維寧等效電壓峰值為 $0.1\,\text{V}$、內阻為 $100\,\text{k}\Omega$ 的正弦訊號源。當 $v_I = +1.5\,\text{V}$ 以及 $v_I = -1.5\,\text{V}$ 時，節點 $A$ 出現的訊號電壓各為何？

**Original (EN):** 16.31 A CMOS inverter for which $k_n = 5k_p = 250\,\mu\text{A/V}^2$ and $V_t = 0.4\,\text{V}$ is connected as shown in Fig. P16.31 to a sinusoidal signal source having a Thévenin equivalent voltage of $0.1\text{-V}$ peak amplitude and resistance of $100\,\text{k}\Omega$. What signal voltage appears at node $A$ with $v_I = +1.5\,\text{V}$? With $v_I = -1.5\,\text{V}$?

![Figure P16.31 CMOS 反相器小訊號電路](../assets/images/ch16-fig-p16-31.png)

</PracticeCard>

<PracticeCard id="elec-ch16-problem-16-32" title="Problem 16.32｜刻意失配以設定 V_M" type="homework" source="Sedra/Smith 8e p.1147–1148 (PDF 1177–1178), Problem 16.32" topic="CMOS 反相器">

**中文題幹：** 在某些情況下會刻意讓 CMOS 反相器的 $Q_N$ 與 $Q_P$ 失配，以實現特定的切換臨界電壓 $V_M$。證明 Eq. (16.40) 中的參數 $r$ 須滿足：$r = \dfrac{V_M - V_{tn}}{V_{DD} - |V_{tp}| - V_M}$。對於 $V_{tn} = -V_{tp} = 0.35\,\text{V}$、$V_{DD} = 1.0\,\text{V}$ 與 $\mu_n = 5.4\mu_p$ 的 65-nm 製程，求實現 $V_M = 0.6V_{DD}$ 所需的 $W_p/W_n$ 比值。

**Original (EN):** D 16.32 There are situations in which $Q_N$ and $Q_P$ of the CMOS inverter are deliberately mismatched to realize a certain desired value for $V_M$. Show that the value required of the parameter $r$ of Eq. (16.40) is given by $r = \dfrac{V_M - V_{tn}}{V_{DD} - |V_{tp}| - V_M}$. For a 65-nm process characterized by $V_{tn} = -V_{tp} = 0.35\,\text{V}$, $V_{DD} = 1.0\,\text{V}$, and $\mu_n = 5.4\mu_p$, find the ratio $W_p/W_n$ required to obtain $V_M = 0.6V_{DD}$.

</PracticeCard>

<PracticeCard id="elec-ch16-problem-16-33" title="Problem 16.33｜CMOS 反相器切換峰值電流" type="homework" source="Sedra/Smith 8e p.1148 (PDF 1178), Problem 16.33" topic="CMOS 反相器">

**中文題幹：** 考慮 Fig. 16.22 中 $Q_N$ 與 $Q_P$ 匹配的 CMOS 反相器，輸入 $v_I$ 從 $0$ 緩慢上升至 $V_{DD}$。流經 $Q_N$ 與 $Q_P$ 的電流在何種 $v_I$ 值達到峰值？忽略 $\lambda_n$ 與 $\lambda_p$，給出峰值電流的表示式。針對 $k'_n = 540\,\mu\text{A/V}^2$、$(W/L)_n = 1.5$、$V_{DD} = 1.0\,\text{V}$ 與 $V_{tn} = 0.35\,\text{V}$，求峰值電流值。

**Original (EN):** 16.33 Consider the CMOS inverter of Fig. 16.22 with $Q_N$ and $Q_P$ matched and with the input $v_I$ rising slowly from $0$ to $V_{DD}$. At what value of $v_I$ does the current flowing through $Q_N$ and $Q_P$ reach its peak? Give an expression for the peak current, neglecting $\lambda_n$ and $\lambda_p$. For $k'_n = 540\,\mu\text{A/V}^2$, $(W/L)_n = 1.5$, $V_{DD} = 1.0\,\text{V}$, and $V_{tn} = 0.35\,\text{V}$, find the value of the peak current.

</PracticeCard>

<PracticeCard id="elec-ch16-problem-16-34" title="Problem 16.34｜0.13-μm CMOS 反相器重做 Example 16.3" type="homework" source="Sedra/Smith 8e p.1148 (PDF 1178), Problem 16.34" topic="CMOS 反相器">

**中文題幹：** 以 0.13-μm 製程 CMOS 反相器重做 Example 16.3，參數為 $V_{DD} = 1.3\,\text{V}$、$V_{tn} = |V_{tp}| = 0.4\,\text{V}$、$\mu_n = 4\mu_p$ 與 $\mu_n C_{ox} = 500\,\mu\text{A/V}^2$。此外，$Q_N$ 與 $Q_P$ 具有 $L = 0.13\,\mu\text{m}$ 與 $(W/L)_n = 1.5$。(a) 小題使用 $V_M = V_{DD}/2 = 0.65\,\text{V}$。

**Original (EN):** 16.34 Repeat Example 16.3 for a CMOS inverter fabricated in a $0.13\text{-}\mu\text{m}$ process for which $V_{DD} = 1.3\,\text{V}$, $V_{tn} = |V_{tp}| = 0.4\,\text{V}$, $\mu_n = 4\mu_p$, and $\mu_n C_{ox} = 500\,\mu\text{A/V}^2$. In addition, $Q_N$ and $Q_P$ have $L = 0.13\,\mu\text{m}$ and $(W/L)_n = 1.5$. For part (a) use $V_M = V_{DD}/2 = 0.65\,\text{V}$.

</PracticeCard>

<PracticeCard id="elec-ch16-problem-16-35" title="Problem 16.35｜28-nm CMOS 反相器重做 Exercise 16.5" type="homework" source="Sedra/Smith 8e p.1148 (PDF 1178), Problem 16.35" topic="CMOS 反相器">

**中文題幹：** 使用下列 28-nm CMOS 製程參數重做 Exercise 16.5：$V_{DD} = 0.9\,\text{V}$、$V_{tn} = -V_{tp} = 0.3\,\text{V}$、$\mu_n/\mu_p = 1.5$ 與 $\mu_n C_{ox} = 750\,\mu\text{A/V}^2$。$Q_N$ 與 $Q_P$ 具有 $L = 28\,\text{nm}$ 與 $(W/L)_n = 2.0$。

**Original (EN):** 16.35 Redo Exercise 16.5 using the following parameters from a 28-nm CMOS technology: $V_{DD} = 0.9\,\text{V}$, $V_{tn} = -V_{tp} = 0.3\,\text{V}$, $\mu_n/\mu_p = 1.5$, and $\mu_n C_{ox} = 750\,\mu\text{A/V}^2$. $Q_N$ and $Q_P$ have $L = 28\,\text{nm}$ and $(W/L)_n = 2.0$.

</PracticeCard>
