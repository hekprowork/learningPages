# 第十七章 Problems 17.1–17.35

<PracticeProgress total="35" prefix="elec-ch17-problem-17-" />

> 本頁依 Sedra & Smith《Microelectronic Circuits》第 8 版第十七章（Digital Design: Power, Speed, and Area）原文整理，提供繁體中文與英文雙語題幹，並內嵌教材裁切之電路圖（`Figure P17.x`）。

<PracticeCard id="elec-ch17-problem-17-1" title="Problem 17.1｜定電流源對電容充電動態" type="homework" source="Sedra/Smith 8e p.1185 (PDF 1215), Problem 17.1" topic="CMOS 反相器動態操作">

**中文題幹：** 對 Fig. P17.1 電路，令開關 $S$ 在 $t = 0$ 時打開。 (a) 寫出 $v_O(t)$ 的表示式。 (b) 若 $I = 1\,\text{mA}$ 且 $C = 10\,\text{pF}$，求 $v_O$ 到達 $1\,\text{V}$ 的時間。

**Original (EN):** 17.1 For the circuit shown in Fig. P17.1, let switch $S$ open at $t = 0$. (a) Give the expression for $v_O(t)$. (b) For $I = 1\,\text{mA}$ and $C = 10\,\text{pF}$, find the time at which $v_O$ reaches $1\,\text{V}$.

![Figure P17.1 電流源充電電路](../assets/images/ch17-fig-p17-1.png)

</PracticeCard>

<PracticeCard id="elec-ch17-problem-17-2" title="Problem 17.2｜RC 放電暫態與傳播延遲" type="homework" source="Sedra/Smith 8e p.1185 (PDF 1215), Problem 17.2" topic="CMOS 反相器動態操作">

**中文題幹：** 對 Fig. P17.2 電路，設電容 $C$ 原先充電至 $10\,\text{V}$，且開關 $S$ 在 $t = 0$ 時閉合。 (a) 寫出 $v_O(t)$ 的表示式。 (b) 若 $C = 100\,\text{pF}$ 且 $R = 1\,\text{k}\Omega$，求 $t_{PHL}$ 與下降時間 $t_f$。

**Original (EN):** 17.2 For the circuit in Fig. P17.2, let $C$ be charged to $10\,\text{V}$ and switch $S$ closes at $t = 0$. (a) Give the expression for $v_O(t)$. (b) For $C = 100\,\text{pF}$ and $R = 1\,\text{k}\Omega$, find $t_{PHL}$ and $t_f$.

![Figure P17.2 RC 放電電路](../assets/images/ch17-fig-p17-2.png)

</PracticeCard>

<PracticeCard id="elec-ch17-problem-17-3" title="Problem 17.3｜電阻負載反相器上升延遲" type="homework" source="Sedra/Smith 8e p.1185 (PDF 1215), Problem 17.3" topic="CMOS 反相器動態操作">

**中文題幹：** 對 Fig. P17.3 的反相器電路，令 $v_I$ 在 $t = 0$ 時從 $V_{DD}$ 降至 $0\,\text{V}$，且 $t = 0^+$ 時 $v_O = V_{OL}$。寫出 $V_{OH}$、$v_O(t)$ 與 $t_{PLH}$ 的表示式。若 $R = 10\,\text{k}\Omega$，確保 $t_{PLH}$ 不超過 $100\,\text{ps}$ 的最大電容值 $C$ 為何？

**Original (EN):** 17.3 For the inverter circuit in Fig. P17.3, let $v_I$ go from $V_{DD}$ to $0\,\text{V}$ at $t = 0$. At $t = 0^+$, $v_O = V_{OL}$. Find expressions for $V_{OH}$, $v_O(t)$, and $t_{PLH}$. If $R = 10\,\text{k}\Omega$, what is the largest value of $C$ that ensures that $t_{PLH}$ is at most $100\,\text{ps}$?

![Figure P17.3 電阻負載反相器](../assets/images/ch17-fig-p17-3.png)

</PracticeCard>

<PracticeCard id="elec-ch17-problem-17-4" title="Problem 17.4｜開關模型反相器傳播延遲" type="homework" source="Sedra/Smith 8e p.1185 (PDF 1215), Problem 17.4" topic="CMOS 反相器動態操作">

**中文題幹：** 對 Fig. 16.18(a) 在輸出與地間接有電容 $C$ 的反相器，設上拉開關 $PU$ 導通電阻為 $2\,\text{k}\Omega$，下拉開關 $PD$ 導通電阻為 $1\,\text{k}\Omega$。若 $C = 20\,\text{fF}$，求 $t_{PLH}$、$t_{PHL}$ 與 $t_P$。

**Original (EN):** 17.4 For the inverter of Fig. 16.18(a) with a capacitance $C$ connected between the output and ground, let the on-resistance of $PU$ be $2\,\text{k}\Omega$ and that of $PD$ be $1\,\text{k}\Omega$. If the capacitance $C = 20\,\text{fF}$, find $t_{PLH}$, $t_{PHL}$, and $t_P$.

</PracticeCard>

<PracticeCard id="elec-ch17-problem-17-5" title="Problem 17.5｜理想開關反相器充放電與轉態時間" type="homework" source="Sedra/Smith 8e p.1185 (PDF 1215), Problem 17.5" topic="CMOS 反相器動態操作">

**中文題幹：** 以 Fig. 16.18 的架構實作邏輯反相器，開關導通電阻 $R_{\text{on}} = 2\,\text{k}\Omega$、$V_{DD} = 1.2\,\text{V}$ 與 $V_{IL} = V_{IH} = V_{DD}/2$。 (a) 求 $V_{OL}, V_{OH}, NM_L, NM_H$。 (b) 若 $v_I$ 瞬間從 $0\,\text{V}$ 升至 $+1.2\,\text{V}$，假設開關瞬間動作（$t = 0$ 時 $PU$ 開路、$PD$ 閉合），且輸出與地間接有電容 $C$，求 $v_O(t)$ 表示式；並求 $C = 0.1\,\text{pF}$ 時的 $t_{PHL}$ 與 $t_{THL}$（參見 Fig. 17.3）。 (c) 對 $v_I$ 瞬間從 $+1.2\,\text{V}$ 降至 $0\,\text{V}$ 重複 (b)，求 $v_O(t)$、$t_{PLH}$ 與 $t_{TLH}$。

**Original (EN):** 17.5 A logic inverter is implemented using the arrangement of Fig. 16.18 with switches having $R_{\text{on}} = 2\,\text{k}\Omega$, $V_{DD} = 1.2\,\text{V}$, and $V_{IL} = V_{IH} = V_{DD}/2$. (a) Find $V_{OL}$, $V_{OH}$, $NM_L$, and $NM_H$. (b) If $v_I$ rises instantaneously from $0\,\text{V}$ to $+1.2\,\text{V}$ and assuming the switches operate instantaneously—that is, at $t = 0$, $PU$ opens and $PD$ closes—find an expression for $v_O(t)$, assuming that a capacitance $C$ is connected between the output node and ground. Hence find the high-to-low propagation delay ($t_{PHL}$) for $C = 0.1\,\text{pF}$. Also find $t_{THL}$ (see Fig. 17.3). (c) Repeat (b) for $v_I$ falling instantaneously from $+1.2\,\text{V}$ to $0\,\text{V}$. Again assume that $PD$ opens and $PU$ closes instantaneously. Find an expression for $v_O(t)$, and hence find $t_{PLH}$ and $t_{TLH}$.

</PracticeCard>

<PracticeCard id="elec-ch17-problem-17-6" title="Problem 17.6｜反相器延遲與寄生電容估算" type="homework" source="Sedra/Smith 8e p.1185–1186 (PDF 1215–1216), Problem 17.6" topic="CMOS 反相器動態操作">

**中文題幹：** 某邏輯家族的標準反相器在接上同類負載時，規格傳播延遲為 $45\,\text{ps}$： (a) 若對負載電容充電的可用電流僅為放電電流的一半，預期的 $t_{PLH}$ 與 $t_{PHL}$ 各為何？ (b) 若在輸出端外加 $0.1\,\text{pF}$ 電容負載時傳播延遲增加 $50\%$，估計原先反相器輸出與負載輸入的總電容值。 (c) 若不加外接 $0.1\,\text{pF}$ 電容而移除負載反相器時，觀察到傳播延遲減少 $40\%$，估計 (b) 中總電容的兩個組成部分：反相器輸出寄生電容與負載反相器輸入電容。

**Original (EN):** 17.6 In a particular logic family, the standard inverter, when loaded by a similar circuit, has a propagation delay specified to be $45\,\text{ps}$: (a) If the current available to charge a load capacitance is half as large as that available to discharge the capacitance, what do you expect $t_{PLH}$ and $t_{PHL}$ to be? (b) If when an external capacitive load of $0.1\,\text{pF}$ is added at the inverter output, its propagation delays increase by $50\%$, what do you estimate the normal combined capacitance of inverter output and input to be? (c) If without the additional $0.1\,\text{pF}$ load connected, the load inverter is removed and the propagation delays were observed to decrease by $40\%$, estimate the two components of the capacitance found in (b): that is, the component due to the inverter output and other associated parasitics, and the component due to the input of the load inverter.

</PracticeCard>

<PracticeCard id="elec-ch17-problem-17-7" title="Problem 17.7｜串聯反相器線性斜坡轉態分析" type="homework" source="Sedra/Smith 8e p.1186 (PDF 1216), Problem 17.7" topic="CMOS 反相器動態操作">

**中文題幹：** 考慮一個 $t_{PLH} = 200\,\text{ps}$、$t_{PHL} = 150\,\text{ps}$、$t_{TLH} = 250\,\text{ps}$ 與 $t_{THL} = 100\,\text{ps}$ 的反相器。輸出上升與下降邊緣可近似為線性斜坡；為簡化起見，定義 $t_{TLH}$ 為 $0\%$ 至 $100\%$ 上升時間（而非 $10\%$ 至 $90\%$），$t_{THL}$ 亦然。將兩個相同的反相器串接並以零上升/下降時間的理想輸入驅動。計算輸出電壓完成擺盪所需的總時間：(a) 上升輸入；(b) 下降輸入。此反相器的傳播延遲為何？

**Original (EN):** *17.7 Consider an inverter for which $t_{PLH}$, $t_{PHL}$, $t_{TLH}$, and $t_{THL}$ are $200\,\text{ps}$, $150\,\text{ps}$, $250\,\text{ps}$, and $100\,\text{ps}$, respectively. The rising and falling edges of the inverter output can be approximated by linear ramps. Also, for simplicity, we define $t_{TLH}$ to be $0\%$ to $100\%$ (rather than $10\%$ to $90\%$) rise time, and similarly for $t_{THL}$. Two such inverters are connected in tandem and driven by an ideal input having zero rise and fall times. Calculate the time taken for the output voltage to complete its excursion for (a) a rising input and (b) a falling input. What is the propagation delay for the inverter?

</PracticeCard>

<PracticeCard id="elec-ch17-problem-17-8" title="Problem 17.8｜平均電流法求 65-nm 反相器延遲" type="homework" source="Sedra/Smith 8e p.1186 (PDF 1216), Problem 17.8" topic="CMOS 反相器動態操作">

**中文題幹：** 對採用 65-nm 製程的 CMOS 反相器，$V_{DD} = 1.0\,\text{V}$、$V_{tn} = -V_{tp} = 0.35\,\text{V}$、$k'_n = 4k'_p = 500\,\mu\text{A/V}^2$，且 $(W/L)_n = 2$、$(W/L)_p = 4$。當等效負載電容 $C = 4\,\text{fF}$ 時，使用平均電流法求 $t_{PHL}$、$t_{PLH}$ 與 $t_P$。

**Original (EN):** SIM 17.8 For a CMOS inverter fabricated in a $65\text{-nm}$ process with $V_{DD} = 1.0\,\text{V}$, $V_{tn} = -V_{tp} = 0.35\,\text{V}$, $k'_n = 4k'_p = 500\,\mu\text{A/V}^2$, and having $(W/L)_n = 2$ and $(W/L)_p = 4$, find $t_{PHL}$, $t_{PLH}$, and $t_P$ when the equivalent load capacitance $C = 4\,\text{fF}$. Use the method of average currents.

</PracticeCard>

<PracticeCard id="elec-ch17-problem-17-9" title="Problem 17.9｜指定延遲上限的反相器尺寸設計" type="homework" source="Sedra/Smith 8e p.1186 (PDF 1216), Problem 17.9" topic="CMOS 反相器動態操作">

**中文題幹：** 考慮採用 Problem 17.8 所述 65-nm 製程的匹配 CMOS 反相器。若 $C = 10\,\text{fF}$，使用平均電流法求使 $t_P < 25\,\text{ps}$ 所需的 $(W/L)$ 比值。

**Original (EN):** 17.9 Consider a matched CMOS inverter fabricated in the $65\text{-nm}$ process specified in Problem 17.8. If $C = 10\,\text{fF}$, use the method of average currents to determine the required $(W/L)$ ratios so that $t_P < 25\,\text{ps}$.

</PracticeCard>

<PracticeCard id="elec-ch17-problem-17-10" title="Problem 17.10｜等效電阻法求傳播延遲" type="homework" source="Sedra/Smith 8e p.1186 (PDF 1216), Problem 17.10" topic="CMOS 反相器動態操作">

**中文題幹：** 對 Exercise 17.4 中的 CMOS 反相器，使用等效電阻法求 $t_{PHL}$、$t_{PLH}$ 與 $t_P$。當 $W/L = 1$ 時使用 $R_{Neff} = 12.5\,\text{k}\Omega$ 與 $R_{Peff} = 30\,\text{k}\Omega$。

**Original (EN):** 17.10 For the CMOS inverter in Exercise 17.4, use the method of equivalent resistance to determine $t_{PHL}$, $t_{PLH}$, and $t_P$. Use $R_{Neff} = 12.5\,\text{k}\Omega$ and $R_{Peff} = 30\,\text{k}\Omega$ for $W/L = 1$.

</PracticeCard>

<PracticeCard id="elec-ch17-problem-17-11" title="Problem 17.11｜0.13-μm 最小尺寸反相器延遲" type="homework" source="Sedra/Smith 8e p.1186 (PDF 1216), Problem 17.11" topic="CMOS 反相器動態操作">

**中文題幹：** 使用等效電阻法決定採用 0.13-μm 製程之最小尺寸反相器（即 $(W/L)_n = (W/L)_p = 1$）的傳播延遲。等效負載電容 $C = 20\,\text{fF}$。

**Original (EN):** 17.11 Use the method of equivalent resistance to determine the propagation delay of a minimum-size inverter, that is, one for which $(W/L)_n = (W/L)_p = 1$, designed in a $0.13\text{-}\mu\text{m}$ technology. The equivalent load capacitance $C = 20\,\text{fF}$.

</PracticeCard>

<PracticeCard id="elec-ch17-problem-17-12" title="Problem 17.12｜等效電阻法設計對稱延遲反相器" type="homework" source="Sedra/Smith 8e p.1186 (PDF 1216), Problem 17.12" topic="CMOS 反相器動態操作">

**中文題幹：** 使用等效電阻法設計採用 65-nm 製程的反相器，其中 $(W/L) = 1.5$ 的電晶體具有 $R_{\text{eff},N} = 8\,\text{k}\Omega$ 與 $R_{\text{eff},P} = 24\,\text{k}\Omega$。要求當 $C = 5\,\text{fF}$ 時滿足 $t_{PLH} = t_{PHL}$ 且 $t_P < 15\,\text{ps}$。

**Original (EN):** 17.12 Use the method of equivalent resistance to design an inverter fabricated in a $65\text{-nm}$ technology where transistors with $(W/L) = 1.5$ are found to have $R_{\text{eff},N} = 8\,\text{k}\Omega$ and $R_{\text{eff},P} = 24\,\text{k}\Omega$. It is required that for $C = 5\,\text{fF}$, $t_{PLH} = t_{PHL}$, and $t_P < 15\,\text{ps}$.

</PracticeCard>

<PracticeCard id="elec-ch17-problem-17-13" title="Problem 17.13｜速度飽和對平均電流法誤差的影響" type="homework" source="Sedra/Smith 8e p.1186 (PDF 1216), Problem 17.13" topic="CMOS 反相器動態操作">

**中文題幹：** 平均電流法所得的 $t_{PHL}$ 與 $t_{PLH}$ 通常小於等效電阻法，主要原因是 $I_{\text{av}}$ 公式未考量速度飽和效應（會顯著降低電流）。利用 Example 17.2 的結果，估計 NMOS 電晶體中電流縮減的倍率為何？由於 $t_{PLH}$ 並未改變，關於此製程中速度飽和對 PMOS 電晶體的影響可得出什麼結論？

**Original (EN):** 17.13 The method of average currents yields smaller values for $t_{PHL}$ and $t_{PLH}$ than those obtained by the method of equivalent resistances. Most of this discrepancy is due to the fact that the formula we derived for $I_{\text{av}}$ does not take into account velocity saturation, which reduces the current significantly. Using the results in Example 17.2, by what factor do you estimate the current reduction to be in the NMOS transistor? Since $t_{PLH}$ does not change, what do you conclude about the effect of velocity saturation on the PMOS transistor in this technology?

</PracticeCard>

<PracticeCard id="elec-ch17-problem-17-14" title="Problem 17.14｜65-nm 反相器傳播延遲與最高操作頻率" type="homework" source="Sedra/Smith 8e p.1186 (PDF 1216), Problem 17.14" topic="CMOS 反相器動態操作">

**中文題幹：** 使用平均電流法估計 65-nm 製程 CMOS 反相器的 $t_{PHL}, t_{PLH}, t_P$，參數為 $V_{tn} = |V_{tp}| = 0.35\,\text{V}$、$V_{DD} = 1\,\text{V}$、$\mu_n C_{ox} = 470\,\mu\text{A/V}^2$ 與 $\mu_p C_{ox} = 190\,\mu\text{A/V}^2$。反相器具有 $(W/L)_n = 1.5$、$(W/L)_p = 3$，輸出節點總電容為 $10\,\text{fF}$。並求此反相器理論上可操作的最高頻率。

**Original (EN):** 17.14 Use the method of average currents to estimate $t_{PHL}$, $t_{PLH}$, and $t_P$ of a CMOS inverter fabricated in a $65\text{-nm}$ process for which $V_{tn} = |V_{tp}| = 0.35\,\text{V}$, $V_{DD} = 1\,\text{V}$, $\mu_n C_{ox} = 470\,\mu\text{A/V}^2$, and $\mu_p C_{ox} = 190\,\mu\text{A/V}^2$. The inverter has $(W/L)_n = 1.5$ and $(W/L)_p = 3$, and the total capacitance at the inverter output node is $10\,\text{fF}$. Also, find the theoretical maximum frequency at which this inverter can be operated.

</PracticeCard>

<PracticeCard id="elec-ch17-problem-17-15" title="Problem 17.15｜元件寬度相關電容下之傳播延遲" type="homework" source="Sedra/Smith 8e p.1186 (PDF 1216), Problem 17.15" topic="CMOS 反相器動態操作">

**中文題幹：** 求一個 $k'_n = 4k'_p = 500\,\mu\text{A/V}^2$、$(W/L)_n = (W/L)_p = 130\,\text{nm}/65\,\text{nm}$、$V_{DD} = 1.0\,\text{V}$、$V_{tn} = -V_{tp} = 0.35\,\text{V}$ 的反相器傳播延遲，假設元件每微米寬度約貢獻 $2.5\,\text{fF}$ 電容，另有 $2\,\text{fF}$ 的額外負載電容。若改為匹配設計，$t_P$ 變為多少？使用平均電流法。

**Original (EN):** 17.15 Find the propagation delay for an inverter for which $k'_n = 4k'_p = 500\,\mu\text{A/V}^2$ and $(W/L)_n = (W/L)_p = 130\,\text{nm}/65\,\text{nm}$, $V_{DD} = 1.0\,\text{V}$, $V_{tn} = -V_{tp} = 0.35\,\text{V}$, and the capacitance is roughly $2.5\,\text{fF}/\mu\text{m}$ of device width. There is an additional load capacitance of $2\,\text{fF}$. What does $t_P$ become if the design is changed to a matched one? Use the method of average current.

</PracticeCard>

<PracticeCard id="elec-ch17-problem-17-16" title="Problem 17.16｜含重疊與汲極體電容的匹配反相器延遲" type="homework" source="Sedra/Smith 8e p.1186 (PDF 1216), Problem 17.16" topic="CMOS 反相器動態操作">

**中文題幹：** 某匹配 CMOS 反相器採用 $C_{ox} = 25\,\text{fF}/\mu\text{m}^2$、$\mu_n C_{ox} = 500\,\mu\text{A/V}^2$、$\mu_p C_{ox} = 125\,\mu\text{A/V}^2$、$V_{tn} = |V_{tp}| = 0.35\,\text{V}$ 與 $V_{DD} = 1.0\,\text{V}$ 的製程，使用 $W_n = 260\,\text{nm}$ 與 $L_n = L_p = 65\,\text{nm}$。每微米閘極寬度的重疊電容與等效汲極-基底電容分別為 $0.3\,\text{fF}$ 與 $0.5\,\text{fF}$，佈線電容為 $C_w = 2\,\text{fF}$。若此反相器驅動另一相同反相器，求 $t_{PHL}, t_{PLH}, t_P$。需再增加多少負載電容才會使傳播延遲增加 $50\%$？

**Original (EN):** 17.16 A matched CMOS inverter fabricated in a process for which $C_{ox} = 25\,\text{fF}/\mu\text{m}^2$, $\mu_n C_{ox} = 500\,\mu\text{A/V}^2$, $\mu_p C_{ox} = 125\,\mu\text{A/V}^2$, $V_{tn} = |V_{tp}| = 0.35\,\text{V}$, and $V_{DD} = 1.0\,\text{V}$, uses $W_n = 260\,\text{nm}$ and $L_n = L_p = 65\,\text{nm}$. The overlap capacitance and the effective drain-body capacitance per micrometer of gate width are $0.3\,\text{fF}$ and $0.5\,\text{fF}$, respectively. The wiring capacitance is $C_w = 2\,\text{fF}$. If the inverter is driving another identical inverter, find $t_{PHL}$, $t_{PLH}$, and $t_P$. For how much additional capacitance load does the propagation delay increase by $50\%$?

</PracticeCard>

<PracticeCard id="elec-ch17-problem-17-17" title="Problem 17.17｜加速反相器所需的尺寸放大倍率" type="homework" source="Sedra/Smith 8e p.1187 (PDF 1217), Problem 17.17" topic="電晶體尺寸調整">

**中文題幹：** 某反相器的等效負載電容 $C$ 由反相器本身電晶體貢獻的 $10\,\text{fF}$ 與佈線及外部電路貢獻的 $30\,\text{fF}$ 組成，其傳播延遲為 $30\,\text{ps}$。欲將 $t_P$ 降至 $15\,\text{ps}$，$(W/L)_n$ 與 $(W/L)_p$ 必須放大多少倍？反相器面積增加為原來的幾倍？

**Original (EN):** 17.17 An inverter whose equivalent load capacitance $C$ is composed of $10\,\text{fF}$, contributed by the inverter transistors, and $30\,\text{fF}$, contributed by the wiring and other external circuitry, has been found to have a propagation delay of $30\,\text{ps}$. By what factor must $(W/L)_n$ and $(W/L)_p$ be increased so as to reduce $t_P$ to $15\,\text{ps}$? By what factor is the inverter area increased?

</PracticeCard>

<PracticeCard id="elec-ch17-problem-17-18" title="Problem 17.18｜W_p/W_n 比值對傳播延遲影響" type="homework" source="Sedra/Smith 8e p.1187 (PDF 1217), Problem 17.18" topic="電晶體尺寸調整">

**中文題幹：** 探討 Fig. 17.6 中驅動相同反相器時，$W_p/W_n$ 比值選擇對傳播延遲的影響（假設所有電晶體通道長度 $L$ 相同）。 (a) 除 $C_w$ 外，Eqs. (17.18) 與 (17.19) 中各項電容均與對應電晶體寬度成正比，證明 $C = C_n\left(1 + \dfrac{W_p}{W_n}\right) + C_w$，其中 $C_n$ 由 NMOS 電晶體決定。 (b) 利用等效電阻法，設 $R_{\text{eff},N}(W_{\text{eff}}/L_{\text{eff}}) = 12.5\,\text{k}\Omega$ 與 $R_{\text{eff},P}(W_{\text{eff}}/L_{\text{eff}}) = 30.0\,\text{k}\Omega$，證明當 $(W/L)_n = 1$ 時，$t_{PHL} = 8.625 \times 10^3 C$ 且 $t_{PLH} = \dfrac{20.7 \times 10^3}{W_p/W_n} C$。 (c) 利用 (a) 與 (b) 求 $W_p = W_n$ 時的 $t_P$（以 $C_n, C_w$ 表示）。 (d) 求匹配情況（即選定 $W_p/W_n$ 使 $t_{PHL} = t_{PLH}$）時的 $t_P$。 (e) 比較 (i) $C_w = 0$ 與 (ii) $C_w \gg C_n$ 兩種極端情況下 (c) 與 (d) 的 $t_P$ 值，並說明對 $W_p/W_n$ 選擇的結論。

**Original (EN):** D *17.18 In this problem, we investigate the effect of the selection of the ratio $W_p/W_n$ on the propagation delay of an inverter driving an identical inverter, as in Fig. 17.6. Assume all transistors have the same $L$. (a) Noting that except for $C_w$, each of the capacitances in Eqs. (17.18) and (17.19) is proportional to the width of the relevant transistor, show that $C$ can be expressed as $C = C_n\left(1 + \dfrac{W_p}{W_n}\right) + C_w$ where $C_n$ is determined by the NMOS transistors. (b) Using the equivalent resistance method, with $R_{\text{eff},N}(W_{\text{eff}}/L_{\text{eff}}) = 12.5\,\text{k}\Omega$ and $R_{\text{eff},P}(W_{\text{eff}}/L_{\text{eff}}) = 30.0\,\text{k}\Omega$, show that for $(W/L)_n = 1$, $t_{PHL} = 8.625 \times 10^3 C$, $t_{PLH} = \dfrac{20.7 \times 10^3}{W_p/W_n} C$. (c) Use the results of (a) and (b) to determine $t_P$ in the case $W_p = W_n$, in terms of $C_n$ and $C_w$. (d) Use the results of (a) and (b) to determine $t_P$ in the matched case: that is, when $W_p/W_n$ is selected to yield $t_{PHL} = t_{PLH}$. (e) Compare the $t_P$ values in (c) and (d) for the two extreme cases: (i) $C_w = 0$ (ii) $C_w \gg C_n$. What do you conclude about the selection of $W_p/W_n$?

</PracticeCard>

<PracticeCard id="elec-ch17-problem-17-19" title="Problem 17.19｜複合邏輯閘電晶體尺寸調整" type="homework" source="Sedra/Smith 8e p.1187 (PDF 1217), Problem 17.19" topic="電晶體尺寸調整">

**中文題幹：** 考慮 Fig. 16.9 的 CMOS 邏輯閘，以基本反相器的比值 $n$ 與 $p$ 指定所有電晶體的 $W/L$ 比值，使該邏輯閘在最壞情況下的 $t_{PHL}$ 與 $t_{PLH}$ 等於基本反相器。

**Original (EN):** D 17.19 Consider the CMOS gate shown in Fig. 16.9. Specify $W/L$ ratios for all transistors in terms of the ratios $n$ and $p$ of the basic inverter, such that the worst-case $t_{PHL}$ and $t_{PLH}$ of the gate are equal to those of the basic inverter.

</PracticeCard>

<PracticeCard id="elec-ch17-problem-17-20" title="Problem 17.20｜CMOS XOR 閘電晶體尺寸與面積" type="homework" source="Sedra/Smith 8e p.1187 (PDF 1217), Problem 17.20" topic="電晶體尺寸調整">

**中文題幹：** 找出 Fig. 16.10(b) 互斥或（XOR）電路的適當電晶體尺寸。假設基本反相器的 $(W/L)_n = 56\,\text{nm}/28\,\text{nm}$ 與 $(W/L)_p = 84\,\text{nm}/28\,\text{nm}$。包含所需反相器在內的總面積為何？

**Original (EN):** D 17.20 Find appropriate sizes for the transistors used in the exclusive-OR circuit of Fig. 16.10(b). Assume that the basic inverter has $(W/L)_n = 56\,\text{nm}/28\,\text{nm}$ and $(W/L)_p = 84\,\text{nm}/28\,\text{nm}$. What is the total area, including that of the required inverters?

</PracticeCard>

<PracticeCard id="elec-ch17-problem-17-21" title="Problem 17.21｜四輸入 NAND 閘尺寸調整比較" type="homework" source="Sedra/Smith 8e p.1187 (PDF 1217), Problem 17.21" topic="電晶體尺寸調整">

**中文題幹：** 考慮暫態響應由輸出與地間固定電容主導的四輸入 CMOS NAND 閘。比較依 Fig. 17.9 調整尺寸時所得的 $t_{PLH}$ 與 $t_{PHL}$，以及所有 $n$ 通道元件均取 $W/L = n$ 且所有 $p$ 通道元件均取 $W/L = p$ 時的值。

**Original (EN):** 17.21 Consider a four-input CMOS NAND gate for which the transient response is dominated by a fixed-size capacitance between the output node and ground. Compare the values of $t_{PLH}$ and $t_{PHL}$, obtained when the devices are sized as in Fig. 17.9, to the values obtained when all $n$-channel devices have $W/L = n$ and all $p$-channel devices have $W/L = p$.

</PracticeCard>

<PracticeCard id="elec-ch17-problem-17-22" title="Problem 17.22｜六輸入 OR 函數兩種實現面積比較" type="homework" source="Sedra/Smith 8e p.1187–1188 (PDF 1217–1218), Problem 17.22" topic="電晶體尺寸調整">

**中文題幹：** Fig. P17.22 顯示實現六輸入變數 OR 函數的兩種方法。雖然 Fig. P17.22(b) 使用較多電晶體，但因採用扇入較低的 NOR 閘，其實際總面積較小且傳播延遲較低。假設兩電路中的所有電晶體皆適當調整尺寸，使各邏輯閘具有與基本匹配反相器相同的電流驅動能力，求各電路的電晶體總數與總面積。假設基本反相器的 $(W/L)_n = 180\,\text{nm}/90\,\text{nm}$、$(W/L)_p = 360\,\text{nm}/90\,\text{nm}$。

**Original (EN):** 17.22 Figure P17.22 shows two approaches to realizing the OR function of six input variables. The circuit in Fig. P17.22(b), though it uses additional transistors, has in fact less total area and lower propagation delay because it uses NOR gates with lower fan-in. Assuming that the transistors in both circuits are properly sized to provide each gate with a current-driving capability equal to that of the basic matched inverter, find the number of transistors and the total area of each circuit. Assume the basic inverter to have a $(W/L)_n$ ratio of $180\,\text{nm}/90\,\text{nm}$ and a $(W/L)_p$ ratio of $360\,\text{nm}/90\,\text{nm}$.

![Figure P17.22 六輸入 OR 函數兩種 CMOS 實現](../assets/images/ch17-fig-p17-22.png)

</PracticeCard>

<PracticeCard id="elec-ch17-problem-17-23" title="Problem 17.23｜二輸入 CMOS NOR 閘臨界電壓" type="homework" source="Sedra/Smith 8e p.1188 (PDF 1218), Problem 17.23" topic="電晶體尺寸調整">

**中文題幹：** 考慮 Fig. 16.7 的二輸入 CMOS NOR 閘，其電晶體已適當調整尺寸使兩個方向的電流驅動能力均等於匹配反相器。設 $|V_t| = 0.35\,\text{V}$ 與 $V_{DD} = 1.0\,\text{V}$，求下列兩種情況下的邏輯閘臨界電壓：(a) 輸入端 $A$ 接地；(b) 兩個輸入端短接在一起。忽略 $Q_{PB}$ 的基體效應。

**Original (EN):** *17.23 Consider the two-input CMOS NOR gate of Fig. 16.7 whose transistors are properly sized so that the current-driving capability in each direction is equal to that of a matched inverter. For $|V_t| = 0.35\,\text{V}$ and $V_{DD} = 1.0\,\text{V}$, find the gate threshold in the cases for which (a) input terminal $A$ is connected to ground and (b) the two input terminals are tied together. Neglect the body effect in $Q_{PB}$.

</PracticeCard>

<PracticeCard id="elec-ch17-problem-17-24" title="Problem 17.24｜四級反相器鏈最佳化驅動大電容" type="homework" source="Sedra/Smith 8e p.1188 (PDF 1218), Problem 17.24" topic="電晶體尺寸調整">

**中文題幹：** 一組由四個依倍率 $x$ 依序放大的反相器所組成的緩衝鏈，用於驅動負載電容 $C_L = 1600C$（其中 $C$ 為鏈中第一個標準反相器的輸入電容）。 (a) 在不增加反相器級數的前提下，求使總延遲 $t_P$ 最小化的最佳 $x$ 值，並以時間常數 $CR$ 表示所得的 $t_P$（$R$ 為標準反相器的輸出電阻）。 (b) 若允許增加反相器級數，求使總路徑延遲 $t_P$ 最小化的級數與 $x$ 值，以及達到的最小 $t_P$。

**Original (EN):** 17.24 A chain of four inverters whose sizes are scaled by a factor $x$ is used to drive a load capacitance $C_L = 1600C$, where $C$ is the input capacitance of the standard inverter (which is the first in the chain). (a) Without increasing the number of inverters in the chain, find the optimum value of $x$ that results in minimizing the overall delay $t_P$ and find the resulting value of $t_P$ in terms of the time constant $CR$, where $R$ is the output resistance of the standard inverter. (b) If you are allowed to increase the number of inverters in the chain, what is the number of inverters and the value of $x$ that result in minimizing the total path delay $t_P$? What is the value of $t_P$ achieved?

</PracticeCard>

<PracticeCard id="elec-ch17-problem-17-25" title="Problem 17.25｜反相器鏈最佳倍率 x = e 推導" type="homework" source="Sedra/Smith 8e p.1188 (PDF 1218), Problem 17.25" topic="電晶體尺寸調整">

**中文題幹：** 本題旨在求使 Fig. 17.11(c) 反相器鏈總路徑延遲 $t_P$ 最小化的 $n$ 與 $x$。 (a) 證明 $t_P = t_{\text{total}} = (n - 1)xRC + \dfrac{C_L}{x^{n-1}}R$。 (b) 將 (a) 中 $t_P$ 對 $x$ 微分並令其為零，證明第一個最佳化條件。 (c) 將 (a) 中 $t_P$ 對 $n$ 微分並令其為零，證明第二個最佳化條件。 (d) 合併 (b) 與 (c) 的結果，證明最小總延遲對應的放大倍率為 $x = e$。

**Original (EN):** 17.25 The purpose of this problem is to find the values of $n$ and $x$ that result in minimum path delay $t_P$ for the inverter chain in Fig. 17.11(c). (a) Show that $t_P = t_{\text{total}} = (n - 1)xRC + \dfrac{C_L}{x^{n-1}}R$. (b) Differentiate the expression for $t_P$ in (a) relative to $x$ and set the derivative to zero. Thus show the first condition for optimality. (c) Differentiate the expression for $t_P$ in (a) relative to $n$ and set the derivative to zero. Thus show the second condition for optimality. (d) Combine the expressions in (b) and (c) to show that the value of $x$ for minimum overall delay is $x = e$.

</PracticeCard>

<PracticeCard id="elec-ch17-problem-17-26" title="Problem 17.26｜65-nm 晶片動態功耗計算" type="homework" source="Sedra/Smith 8e p.1188 (PDF 1218), Problem 17.26" topic="功率消耗">

**中文題幹：** 某 65-nm CMOS 製程反相器的負載電容為 $3\,\text{fF}$，採用 $1.2\text{-V}$ 電源操作。求對負載電容充放電一次所需的能量。若此 IC 晶片包含 500 萬個此類反相器，並以平均切換頻率 $2.5\,\text{GHz}$ 運作，晶片總耗散功率為何？從電源抽出的平均電流為何？

**Original (EN):** 17.26 An IC inverter fabricated in a $65\text{-nm}$ CMOS process is found to have a load capacitance of $3\,\text{fF}$. If the inverter is operated from a $1.2\text{-V}$ power supply, find the energy needed to charge and discharge the load capacitance. If the IC chip has $5$ million of these inverters operating at an average switching frequency of $2.5\,\text{GHz}$, what is the power dissipated in the chip? What is the average current drawn from the power supply?

</PracticeCard>

<PracticeCard id="elec-ch17-problem-17-27" title="Problem 17.27｜標準 CMOS 反相器動態功耗與平均電流" type="homework" source="Sedra/Smith 8e p.1188 (PDF 1218), Problem 17.27" topic="功率消耗">

**中文題幹：** 考慮標準 CMOS 邏輯反相器，設 $V_{DD} = 1\,\text{V}$，輸出與地之間接有 $5\text{-fF}$ 電容（假設無其他電容）。若反相器以 $2.5\,\text{GHz}$ 速率切換，求動態功率消耗及從直流電源抽出的平均電流。

**Original (EN):** 17.27 Consider a standard CMOS logic inverter. Let $V_{DD} = 1\,\text{V}$, and let a $5\text{-fF}$ capacitance be connected between the output node and ground. Assume there are no other capacitances. If the inverter is switched at the rate of $2.5\,\text{GHz}$, determine the dynamic power dissipation. What is the average current drawn from the dc power supply?

</PracticeCard>

<PracticeCard id="elec-ch17-problem-17-28" title="Problem 17.28｜由平均電源電流反推等效電容" type="homework" source="Sedra/Smith 8e p.1188 (PDF 1218), Problem 17.28" topic="功率消耗">

**中文題幹：** 某邏輯電路技術使用 $1.2\text{-V}$ 電源，基本反相器在某狀態下從電源抽出 $15\,\mu\text{A}$ 電流，在另一狀態為 $0\,\mu\text{A}$。當反相器以 $250\,\text{MHz}$ 速率切換時，平均電源電流增至 $60\,\mu\text{A}$。估計反相器輸出節點的等效電容。

**Original (EN):** 17.28 In a particular logic-circuit technology, operating with a $1.2\text{-V}$ supply, the basic inverter draws (from the supply) a current of $15\,\mu\text{A}$ in one state and $0\,\mu\text{A}$ in the other. When the inverter is switched at the rate of $250\,\text{MHz}$, the average supply current becomes $60\,\mu\text{A}$. Estimate the equivalent capacitance at the output node of the inverter.

</PracticeCard>

<PracticeCard id="elec-ch17-problem-17-29" title="Problem 17.29｜降壓與降頻對動態功耗的影響" type="homework" source="Sedra/Smith 8e p.1188 (PDF 1218), Problem 17.29" topic="功率消耗">

**中文題幹：** 一組靜態功耗為零的邏輯閘在 $1.2\text{-V}$ 電源與 $1\,\text{GHz}$ 頻率下操作，動態功耗為 $10\,\text{mW}$。若能改以 $1.0\,\text{V}$ 操作，功耗可降低多少比例？若同時將操作頻率按電源電壓相同比例（即 $1.0/1.2$）降低，可額外節省多少功率？

**Original (EN):** 17.29 A collection of logic gates for which the static power dissipation is zero, and the dynamic power dissipation is $10\,\text{mW}$ is operating at $1\,\text{GHz}$ with a $1.2\text{-V}$ supply. By what fraction could the power dissipation be reduced if operation at $1.0\,\text{V}$ were possible? If the frequency of operation is reduced by the same factor as the supply voltage (i.e., $1.0/1.2$), what additional power can be saved?

</PracticeCard>

<PracticeCard id="elec-ch17-problem-17-30" title="Problem 17.30｜邏輯閘延遲功率乘積計算" type="homework" source="Sedra/Smith 8e p.1189 (PDF 1219), Problem 17.30" topic="功率消耗">

**中文題幹：** 某邏輯閘的 $t_{PLH} = 1.3\,\text{ns}$、$t_{PHL} = 1.2\,\text{ns}$，輸出低電位時耗散 $0.1\,\text{mW}$，輸出高電位時耗散 $0.2\,\text{mW}$。假設訊號為 $50\%$ 佔空比並忽略動態功耗，計算對應的延遲功率乘積（PDP）。

**Original (EN):** 17.30 A particular logic gate has $t_{PLH}$ and $t_{PHL}$ of $1.3\,\text{ns}$ and $1.2\,\text{ns}$, respectively, and dissipates $0.1\,\text{mW}$ with output low and $0.2\,\text{mW}$ with output high. Calculate the corresponding delay-power product (under the assumption of a $50\%$ duty-cycle signal and neglecting dynamic power dissipation).

</PracticeCard>

<PracticeCard id="elec-ch17-problem-17-31" title="Problem 17.31｜反相器電阻 R 在延遲與靜態功耗間的權衡" type="homework" source="Sedra/Smith 8e p.1189 (PDF 1219), Problem 17.31" topic="功率消耗">

**中文題幹：** 探討 Fig. 16.17(a) 反相器中電阻 $R$ 的設計權衡（傳播延遲與功率消耗）。 (a) 證明當 $v_I$ 瞬間由高變低且開關瞬間打開時，$v_O(t) = V_{OH} - (V_{OH} - V_{OL})e^{-t/\tau_1}$（其中 $\tau_1 = CR$），從而 $t_{PLH} = 0.69CR$。 (b) 證明穩態後 $v_I$ 變高且開關瞬間閉合時，$v_O(t) = V_{OL} + (V_{OH} - V_{OL})e^{-t/\tau_2}$（其中 $\tau_2 = C(R \parallel R_{\text{on}}) \simeq CR_{\text{on}}$，$R_{\text{on}} \ll R$），從而 $t_{PHL} = 0.69CR_{\text{on}}$。 (c) 由 (a)、(b) 證明平均傳播延遲 $t_P \simeq 0.35CR$（$R_{\text{on}} \ll R$）。 (d) 證明反相器各有一半時間處於邏輯 0 與邏輯 1 狀態時的平均靜態功耗為 $P = \dfrac{V_{DD}^2}{2R}$。 (e) 設 $V_{DD} = 1.8\,\text{V}$、$C = 2\,\text{pF}$，欲使 $t_P \le 1.4\,\text{ns}$ 且 $P \le 2\,\text{mW}$，求 $R$ 的允許範圍，選定適當值並計算所得的 $t_P$ 與 $P$。

**Original (EN):** D *17.31 We wish to investigate the design of the inverter shown in Fig. 16.17(a). In particular, we wish to determine the value for $R$. Selection of a suitable value for $R$ is determined by two considerations: propagation delay and power dissipation. (a) Show that if $v_I$ changes instantaneously from high to low and assuming that the switch opens instantaneously, the output voltage obtained across a load capacitance $C$ will be $v_O(t) = V_{OH} - (V_{OH} - V_{OL})e^{-t/\tau_1}$, where $\tau_1 = CR$. Hence show that the time required for $v_O(t)$ to reach the $50\%$ point, $\frac{1}{2}(V_{OH} + V_{OL})$, is $t_{PLH} = 0.69CR$. (b) Following a steady state, if $v_I$ goes high and assuming that the switch closes immediately and has the equivalent circuit in Fig. 16.17(c), show that the output falls exponentially according to $v_O(t) = V_{OL} + (V_{OH} - V_{OL})e^{-t/\tau_2}$, where $\tau_2 = C(R \parallel R_{\text{on}}) \simeq CR_{\text{on}}$ for $R_{\text{on}} \ll R$. Hence show that the time for $v_O(t)$ to reach the $50\%$ point is $t_{PHL} = 0.69CR_{\text{on}}$. (c) Use the results of (a) and (b) to obtain the inverter propagation delay, defined as the average of $t_{PLH}$ and $t_{PHL}$ as $t_P \simeq 0.35CR$ for $R_{\text{on}} \ll R$. (d) Show that for an inverter that spends half the time in the logic-0 state and half the time in the logic-1 state, the average static power dissipation is $P = \dfrac{V_{DD}^2}{2R}$. (e) Now that the trade-offs in selecting $R$ should be clear, show that, for $V_{DD} = 1.8\,\text{V}$ and $C = 2\,\text{pF}$, to obtain a propagation delay no greater than $1.4\,\text{ns}$ and a power dissipation no greater than $2\,\text{mW}$, $R$ should be in a specific range. Find that range and select an appropriate value for $R$. Then determine the resulting values of $t_P$ and $P$.

</PracticeCard>

<PracticeCard id="elec-ch17-problem-17-32" title="Problem 17.32｜降低電源電壓對速度與 PDP 的影響" type="homework" source="Sedra/Smith 8e p.1189 (PDF 1219), Problem 17.32" topic="功率消耗">

**中文題幹：** 某靜態功耗為零的邏輯家族正常操作於 $V_{DD} = 1.8\,\text{V}$。為降低動態功耗，考慮改用 $1.2\,\text{V}$ 操作，但充放電電流也隨之下降。若電流 (a) 與 $V_{DD}$ 成正比，或 (b) 與 $V_{DD}^2$ 成正比，各情況下最高操作頻率會降低多少？延遲功率乘積（PDP）的變化比例各為何？

**Original (EN):** D 17.32 A logic-circuit family with zero static power dissipation normally operates at $V_{DD} = 1.8\,\text{V}$. To reduce its dynamic power dissipation, operation at $1.2\,\text{V}$ is considered. It is found, however, that the currents available to charge and discharge load capacitances also decrease. If current is (a) proportional to $V_{DD}$ or (b) proportional to $V_{DD}^2$, what reductions in maximum operating frequency do you expect in each case? What fractional change in delay-power product do you expect in each case?

</PracticeCard>

<PracticeCard id="elec-ch17-problem-17-33" title="Problem 17.33｜有限上升/下降時間造成的短路功耗" type="homework" source="Sedra/Smith 8e p.1189 (PDF 1219), Problem 17.33" topic="功率消耗">

**中文題幹：** 估計輸入脈波具有限上升與下降時間時，流經 $Q_N$ 與 $Q_P$ 的電流脈波所造成的 CMOS 反相器功耗。參考 Fig. 17.13，設 $V_{tn} = -V_{tp} = 0.4\,\text{V}$、$V_{DD} = 1.2\,\text{V}$ 與 $k_n = k_p = 500\,\mu\text{A/V}^2$。假設輸入上升與下降邊緣均為線性斜坡，$0$ 至 $V_{DD}$ 及 $V_{DD}$ 至 $0$ 各耗時 $1\,\text{ns}$。求峰值電流 $I_{\text{peak}}$。以三角形近似電流脈波（底邊為輸入由 $V_t$ 至 $V_{DD} - V_t$ 的時間，高為 $I_{\text{peak}}$）計算每次轉態由電源抽出的能量，並求 $100\,\text{MHz}$ 切換時的功率消耗。

**Original (EN):** 17.33 In this problem, we estimate the CMOS inverter power dissipation resulting from the current pulse that flows in $Q_N$ and $Q_P$ when the input pulse has finite rise and fall times. Refer to Fig. 17.13 and let $V_{tn} = -V_{tp} = 0.4\,\text{V}$, $V_{DD} = 1.2\,\text{V}$, and $k_n = k_p = 500\,\mu\text{A/V}^2$. Let the input rising and falling edges be linear ramps with the $0$-to-$V_{DD}$ and $V_{DD}$-to-$0$ transitions taking $1\,\text{ns}$ each. Find $I_{\text{peak}}$. To determine the energy drawn from the supply per transition, assume that the current pulse can be approximated by a triangle with a base corresponding to the time for the rising or falling edge to go from $V_t$ to $V_{DD} - V_t$, and the height equal to $I_{\text{peak}}$. Also, determine the power dissipation that results when the inverter is switched at $100\,\text{MHz}$.

</PracticeCard>

<PracticeCard id="elec-ch17-problem-17-34" title="Problem 17.34｜0.13-μm 縮放至 65-nm 的效能分析" type="homework" source="Sedra/Smith 8e p.1189 (PDF 1219), Problem 17.34" topic="製程微縮與深次微米">

**中文題幹：** 考慮由 0.13-μm 製程縮放至 65-nm 製程（$S = 2$）。 (a) 假設 $V_{DD}$ 與 $V_t$ 隨元件尺寸以相同倍率 $S = 2$ 縮小，求 $t_P$、最高操作速度、$P_{\text{dyn}}$、功率密度與 $PDP$ 減少（或增加）的倍率。 (b) 若 $V_{DD}$ 與 $V_t$ 維持不變，重複 (a)。

**Original (EN):** 17.34 Consider the scaling from a $0.13\text{-}\mu\text{m}$ process to a $65\text{-nm}$ process. (a) Assuming $V_{DD}$ and $V_t$ are scaled by the same factor as the device dimensions ($S = 2$), find the factor by which $t_P$, the maximum operating speed, $P_{\text{dyn}}$, power density, and $PDP$ decrease (or increase)? (b) Repeat (a) for the situation in which $V_{DD}$ and $V_t$ remain unchanged.

</PracticeCard>

<PracticeCard id="elec-ch17-problem-17-35" title="Problem 17.35｜臨界電壓變異對電流與延遲的影響" type="homework" source="Sedra/Smith 8e p.1190 (PDF 1220), Problem 17.35" topic="製程微縮與深次微米">

**中文題幹：** 一個參數為 $k_n = 0.4\,\text{mA/V}^2$、標稱 $V_{tn} = 0.4\,\text{V}$ 的 NMOS 電晶體，在飽和區工作於 $I_D = 0.2\,\text{mA}$。 (a) 若 $V_{tn}$ 可能變動達 $\pm 10\%$，預期的 $I_D$ 範圍為何？ (b) 若使用此電晶體對 $100\text{-fF}$ 負載電容放電且輸出電壓變化 $0.1\,\text{V}$，預期的延遲時間變動範圍為何？

**Original (EN):** 17.35 An NMOS transistor with $k_n = 0.4\,\text{mA/V}^2$ and a nominal $V_{tn}$ of $0.4\,\text{V}$ is to operate in saturation at $I_D = 0.2\,\text{mA}$. (a) If $V_{tn}$ can vary by as much as $\pm 10\%$, what is the expected range of $I_D$ obtained? (b) If the transistor is used to discharge a $100\text{-fF}$ load capacitance, what is the expected variation in delay time, assuming that the output voltage is to change by $0.1\,\text{V}$?

</PracticeCard>
