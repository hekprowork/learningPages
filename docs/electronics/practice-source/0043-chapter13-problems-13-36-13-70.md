# 第十三章 Problems 13.36–13.70

<PracticeProgress total="70" prefix="elec-ch13-problem-13-" />

> 本頁依 Sedra & Smith《Microelectronic Circuits》第 8 版第十三章（Operational-Amplifier Circuits）原文整理，提供繁體中文與英文雙語題幹，並內嵌教材裁切之電路圖（`Figure P13.x`）。

<PracticeCard id="elec-ch13-problem-13-36" title="Problem 13.36｜軌對軌輸入互補差動對操作範圍" type="homework" source="Sedra/Smith 8e p.999 (PDF 1029), Problem 13.36" topic="摺疊疊接 CMOS 運算放大器">

**中文題幹：** 對 Fig. 13.12 的電路，假設所有電晶體均操作在 $0.15\,\text{V}$ 的相等過驅動電壓、$|V_t| = 0.45\,\text{V}$ 且 $V_{DD} = V_{SS} = 1\,\text{V}$。求：(a) NMOS 輸入級工作的範圍；(b) PMOS 輸入級工作的範圍；(c) 兩者同時工作的範圍（重疊範圍）；(d) 輸入共模範圍。假設所有電流源至少需要 $|V_{OV}|$ 的電壓方能正常運作。

**Original (EN):** 13.36 For the circuit in Fig. 13.12, assume that all transistors are operating at equal overdrive voltages of $0.15\text{-V}$ magnitude and have $|V_t| = 0.45\,\text{V}$ and that $V_{DD} = V_{SS} = 1\,\text{V}$. Find (a) the range over which the NMOS input stage operates, (b) the range over which the PMOS input stage operates, (c) the range over which both operate (the overlap range), and (d) the input common-mode range. Assume that all current sources require a minimum voltage of $|V_{OV}|$ to operate properly.

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-37" title="Problem 13.37｜寬擺幅電流鏡的偏壓、最小輸出電壓與輸出電阻" type="homework" source="Sedra/Smith 8e p.999 (PDF 1029), Problem 13.37" topic="摺疊疊接 CMOS 運算放大器">

**中文題幹：** Fig. 13.13(b) 寬擺幅電流鏡的某設計採用 Appendix K 的 $65\text{-nm}$ CMOS 製程元件，具有 $W/L = 12$、$k'_n = 540\,\mu\text{A/V}^2$ 與 $V_t = 0.35\,\text{V}$。當 $I_{\text{REF}} = 90\,\mu\text{A}$ 時，需要多大的 $V_{\text{BIAS}}$？並給出所有節點的預期電壓及輸出端允許的最小電壓。若 $V_A = 1\,\text{V}$，此電流鏡的輸出電阻為何？

**Original (EN):** 13.37 A particular design of the wide-swing current mirror of Fig. 13.13(b) utilizes devices in the $65\text{-nm}$ CMOS technology of Appendix K having $W/L = 12$, $k'_n = 540\,\mu\text{A/V}^2$, and $V_t = 0.35\,\text{V}$. For $I_{\text{REF}} = 90\,\mu\text{A}$, what value of $V_{\text{BIAS}}$ is needed? Also give the voltages that you expect to appear at all nodes and specify the minimum voltage allowable at the output terminal. If $V_A$ is specified to be $1\,\text{V}$, what is the output resistance of the mirror?

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-38" title="Problem 13.38｜摺疊節點寄生電容產生的非主極點與相位邊限" type="homework" source="Sedra/Smith 8e p.999 (PDF 1029), Problem 13.38" topic="摺疊疊接 CMOS 運算放大器">

**中文題幹：** 對 Fig. 13.9 的摺疊疊接電路，令 $Q_3$ 與 $Q_4$ 各自源極節點至地的總電容記為 $C_P$。假設 $Q_3$ 汲極至地的增量電阻很小，證明第一級與第二級介面處產生的極點頻率為 $f_P \simeq \dfrac{g_{m3}}{2\pi C_P}$。若此為唯一的非主極點，則在達到 $80^\circ$ 相位邊限的前提下，$C_P$ 最大可為 $C_L$ 的幾分之幾？假設所有電晶體均操作在相同的偏壓電流與過驅動電壓。

**Original (EN):** D 13.38 For the folded-cascode circuit of Fig. 13.9, let the total capacitance to ground at each of the source nodes of $Q_3$ and $Q_4$ be denoted $C_P$. Assuming that the incremental resistance between the drain of $Q_3$ and ground is small, show that the pole that arises at the interface between the first and second stages has a frequency $f_P \simeq \dfrac{g_{m3}}{2\pi C_P}$. Now, if this is the only nondominant pole, what is the largest value that $C_P$ can be (expressed as a fraction of $C_L$) while a phase margin of $80^\circ$ is achieved? Assume that all transistors are operated at the same bias current and overdrive voltage.

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-39" title="Problem 13.39｜Widlar 電流源 10 μA 設計" type="homework" source="Sedra/Smith 8e p.999 (PDF 1029), Problem 13.39" topic="BJT 運算放大器技術">

**中文題幹：** （本節除另有指定外，假設 $\beta_N = 40$、$\beta_P = 10$、$V_{An} = 30\,\text{V}$、$|V_{Ap}| = 20\,\text{V}$、$|V_{BE}| = 0.7\,\text{V}$ 與 $|V_{CE\text{sat}}| = 0.1\,\text{V}$。）設計 Fig. 13.14 的 Widlar 電流源，使所有集極電流皆為 $10\,\mu\text{A}$。假設 $V_{CC} = 3\,\text{V}$、$I_{S2} = 10^{-16}\,\text{A}$、其餘所有電晶體均為 $I_S = 2 \times 10^{-17}\,\text{A}$，且皆具高 $\beta$。求 $V_{\text{BIAS1}}$、$V_{\text{BIAS2}}$ 與所有電阻值；$R_3$ 與 $R_4$ 上的壓降應為 $0.1\,\text{V}$。

**Original (EN):** D 13.39 Design a Widlar current source shown in Fig. 13.14 so that all collector currents are $10\,\mu\text{A}$. Assume that $V_{CC} = 3\,\text{V}$, $I_{S2} = 10^{-16}$, all other transistors have $I_S = 2 \times 10^{-17}$, and all have high $\beta$. Find $V_{\text{BIAS1}}$, $V_{\text{BIAS2}}$, and the values of all resistors. The voltage drops across $R_3$ and $R_4$ should be $0.1\,\text{V}$.

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-40" title="Problem 13.40｜產生 5 μA 電流之 Widlar 電流源電阻計算" type="homework" source="Sedra/Smith 8e p.999 (PDF 1029), Problem 13.40" topic="BJT 運算放大器技術">

**中文題幹：** 設計 Fig. 13.14 的電路以產生電流 $I = 5\,\mu\text{A}$。使用面積比為 $1:4$ 的電晶體 $Q_1$ 與 $Q_2$。假設 $Q_3$ 與 $Q_4$ 匹配，並設計使 $R_3$ 與 $R_4$ 各具 $0.2\text{-V}$ 壓降。指定 $R_2$、$R_3$ 與 $R_4$ 的數值。忽略基極電流。

**Original (EN):** D 13.40 Design the circuit in Fig. 13.14 to generate a current $I = 5\,\mu\text{A}$. Utilize transistors $Q_1$ and $Q_2$ having areas in a ratio of $1:4$. Assume that $Q_3$ and $Q_4$ are matched and design for a $0.2\text{-V}$ drop across each of $R_3$ and $R_4$. Specify the values of $R_2$, $R_3$, and $R_4$. Ignore base currents.

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-41" title="Problem 13.41｜Widlar 多輸出電流源面積與輸出電阻" type="homework" source="Sedra/Smith 8e p.999 (PDF 1029), Problem 13.41" topic="BJT 運算放大器技術">

**中文題幹：** 考慮 Exercise 13.14 所設計的 Fig. 13.14 電路，即 $I = 10\,\mu\text{A}$、$I_{S2}/I_{S1} = 2$、$R_2 = 1.73\,\text{k}\Omega$、$R_3 = R_4 = 20\,\text{k}\Omega$。我們須在 $Q_5$ 與 $Q_6$ 分別產生 $10\,\mu\text{A}$ 與 $40\,\mu\text{A}$ 的定電流。當 $R_5 = R_6 = 0$ 時，$Q_5$ 與 $Q_6$ 的射極面積相對於 $Q_1$ 應為多少？在 $Q_6$ 射極接上多大的電阻 $R_6$ 可將 $Q_6$ 電流降至 $10\,\mu\text{A}$？假設 $V_{\text{BIAS1}}$ 線路對地具低增量電阻，求電流源 $Q_5$ 以及接上 $R_6$ 後之電流源 $Q_6$ 的輸出電阻。忽略基極電流。

**Original (EN):** D 13.41 Consider the circuit of Fig. 13.14 for the case designed in Exercise 13.14, namely, $I = 10\,\mu\text{A}$, $I_{S2}/I_{S1} = 2$, $R_2 = 1.73\,\text{k}\Omega$, $R_3 = R_4 = 20\,\text{k}\Omega$. We must generate constant currents of $10\,\mu\text{A}$ and $40\,\mu\text{A}$ in $Q_5$ and $Q_6$, respectively. What should the emitter areas of $Q_5$ and $Q_6$ be relative to that of $Q_1$ with $R_5 = R_6 = 0$? What value of a resistance $R_6$ will, when connected in the emitter of $Q_6$, reduce the current generated by $Q_6$ to $10\,\mu\text{A}$? Assuming that the $V_{\text{BIAS1}}$ line has a low incremental resistance to ground, find the output resistance of current source $Q_5$ and of current source $Q_6$ with $R_6$ connected. Ignore base currents.

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-42" title="Problem 13.42｜Widlar 偏壓差動對之增益溫度穩定性" type="homework" source="Sedra/Smith 8e p.999 (PDF 1029), Problem 13.42" topic="BJT 運算放大器技術">

**中文題幹：** 須使用 Fig. 13.14 的電流 $I_5$ 來偏壓一個 npn 差動對。電晶體 $Q_5$ 與 $Q_2$ 相同，且 $R_5 = R_2$。差動對有兩個相同的集極電阻 $R_C$ 接至 $V_{CC}$，輸出電壓 $v_O$ 取自兩個集極之間。 (a) 求出差動增益 $A_d$ 以 $(R_C/R_5)$ 與 $(I_{S5}/I_{S1})$ 表示的式子，並評論預期的溫度相依性（忽略有限 $\beta_N$ 的影響）。 (b) 指定當 $I = 20\,\mu\text{A}$ 且 $A_d = 6\,\text{V/V}$ 時所需的 $R_5$ 與 $R_C$ 值（設 $Q_1$ 與 $Q_5$ 射極面積比為 $1:4$）。

**Original (EN):** D 13.42 It is required to use the current $I_5$ in Fig. 13.14 to bias an npn differential pair. The transistor $Q_5$ is identical to $Q_2$, and $R_5$ is equal to $R_2$. The differential pair has two equal collector resistances $R_C$ connected to $V_{CC}$, and the output voltage $v_O$ is taken between the two collectors. (a) Find an expression for the differential gain $A_d$ in terms of $(R_C/R_5)$ and $(I_{S5}/I_{S1})$. Comment on the expected temperature dependence of $A_d$. Neglect the effect of finite $\beta_N$. (b) Specify the values of $R_5$ and $R_C$ required for $I = 20\,\mu\text{A}$ and $A_d = 6\,\text{V/V}$. Let the emitter areas of $Q_1$ and $Q_5$ be in the ratio $1:4$.

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-43" title="Problem 13.43｜射極退化電阻加倍主動負載輸出電阻" type="homework" source="Sedra/Smith 8e p.999 (PDF 1029), Problem 13.43" topic="BJT 運算放大器技術">

**中文題幹：** 考慮 Fig. 13.15 兩級運算放大器中具有 $R_1 = 400\,\Omega$ 的電流鏡主動負載 $Q_{3,4}$。若要將其輸出電阻提高為 2 倍，必須將 $R_1$ 增至多少？假設 $I_1 = 50\,\mu\text{A}$ 且所有電晶體皆具有 $\beta = 200$ 與 $V_A = 125\,\text{V}$。

**Original (EN):** 13.43 Consider the current-mirror active load $Q_{3,4}$ in the two-stage op amp of Fig. 13.15 with $R_1 = 400\,\Omega$. What value must $R_1$ be increased to in order to increase its output resistance by a factor of $2$? Assume that $I_1 = 50\,\mu\text{A}$ and all transistors have $\beta = 200$ and $V_A = 125\,\text{V}$.

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-44" title="Problem 13.44｜射極電阻失配造成的輸入偏移電壓推導" type="homework" source="Sedra/Smith 8e p.999–1000 (PDF 1029–1030), Problem 13.44" topic="BJT 運算放大器技術">

**中文題幹：** Fig. 13.15 中的電阻 $R_1$ 發生失配，其中一個為 $R_1 + \Delta R_1$。假設基極電流可忽略。 (a) 證明這會導致 $Q_1$ 與 $Q_2$ 的射極電流失配：$\dfrac{\Delta I_E}{I_E} = \dfrac{\Delta R_1}{R_1 + \Delta R_1 + r_e}$。 (b) 證明這進而導致輸入偏移電壓 $V_{OS} = \dfrac{\Delta R_1 V_T}{R_1} \left(\dfrac{1}{1 + \Delta R_1/R_1}\right)$。 (c) 若觀測到輸入偏移電壓為 $V_{OS}$，證明可藉由在電阻 $R_1$ 中建立相對失配 $\dfrac{\Delta R_1}{R_1} = \dfrac{V_{OS}/V_T}{1 - V_{OS}/V_T}$ 來補償（即歸零）。

**Original (EN):** *13.44 The resistors $R_1$ in Fig. 13.15 are mismatched so that one has a value $R_1 + \Delta R_1$. You may assume that the base currents are negligible. (a) Show that this results in mismatched emitter currents in $Q_1$ and $Q_2$, $\dfrac{\Delta I_E}{I_E} = \dfrac{\Delta R_1}{R_1 + \Delta R_1 + r_e}$. (b) Show that this, in turn, results in an input offset voltage of $V_{OS} = \dfrac{\Delta R_1 V_T}{R_1} \left(\dfrac{1}{1 + \Delta R_1/R_1}\right)$. (c) If an input offset voltage of $V_{OS}$ is observed, show that this can be compensated for (i.e., reduced to zero) by creating a relative mismatch in the resistors $R_1$, $\dfrac{\Delta R_1}{R_1} = \dfrac{V_{OS}/V_T}{1 - V_{OS}/V_T}$.

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-45" title="Problem 13.45｜為 BJT 兩級運放設計 Widlar 參考電流源" type="homework" source="Sedra/Smith 8e p.1000 (PDF 1030), Problem 13.45" topic="BJT 運算放大器技術">

**中文題幹：** 設計一個 Widlar 參考電流源以產生 Fig. 13.15 運算放大器的偏壓電流 $I_1$ 與 $I_2$。使用 Fig. 13.14 的電路（不含電晶體 $Q_5$ 與 $Q_6$），設 $I = 15\,\mu\text{A}$、$I_1 = 45\,\mu\text{A}$ 與 $I_2 = 150\,\mu\text{A}$。假設 $I_{S1,3,4} = 10^{-15}\,\text{A}$ 且 $I_{S2} = 4 \times 10^{-15}\,\text{A}$。指定 $Q_1$ 與 $Q_2$ 相對於 $Q_3$ 的面積以及所有電阻值，並設計使 $R_3$ 與 $R_4$ 各具 $0.1\,\text{V}$ 壓降。

**Original (EN):** D 13.45 Design a Widlar current reference to generate the bias currents $I_1$ and $I_2$ of the op amp in Fig. 13.15. Use the circuit of Fig. 13.14 (excluding transistors $Q_5$ and $Q_6$) with $I = 15\,\mu\text{A}$, $I_1 = 45\,\mu\text{A}$, and $I_2 = 150\,\mu\text{A}$. Assume $I_{S1,3,4} = 10^{-15}\,\text{A}$ and $I_{S2} = 4 \times 10^{-15}\,\text{A}$. Specify the areas of $Q_1$ and $Q_2$ in terms of the area of $Q_3$ and all resistor values. Design for a voltage drop of $0.1\,\text{V}$ across $R_3$ and $R_4$.

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-46" title="Problem 13.46｜BJT 兩級運放輸出擺幅上下限" type="homework" source="Sedra/Smith 8e p.1000 (PDF 1030), Problem 13.46" topic="BJT 運算放大器技術">

**中文題幹：** 對 Fig. 13.15 的運算放大器電路，假設 $V_{CC} = 5\,\text{V}$、所有電晶體 $|V_{BE}| = 0.6\,\text{V}$ 且 $R_2 = 300\,\Omega$。亦假設電流源 $I_2 = 200\,\mu\text{A}$ 至少需要 $0.3\,\text{V}$ 壓降方能正常工作。求輸出擺幅的上下限。

**Original (EN):** 13.46 For the op-amp circuit in Fig. 13.15, assume that $V_{CC} = 5\,\text{V}$, $|V_{BE}| = 0.6\,\text{V}$ for all transistors, and $R_2 = 300\,\Omega$. Also assume that the current source $I_2 = 200\,\mu\text{A}$ requires a voltage drop of at least $0.3\,\text{V}$ to operate properly. Find the resulting limits on the output swing.

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-47" title="Problem 13.47｜BJT 輸入級與其互補版本的共模範圍" type="homework" source="Sedra/Smith 8e p.1000 (PDF 1030), Problem 13.47" topic="BJT 運算放大器技術">

**中文題幹：** (a) 假設 $R_1 = 0$ 且電流源 $I_1$ 僅為工作於主動區的 pnp 電晶體、$V_{CC} = 3\,\text{V}$，求 Fig. 13.15 電路的輸入共模範圍。 (b) 繪出 Fig. 13.15 輸入級的互補版本（即差動對為 npn）。在與 (a) 相同的條件下，輸入共模範圍為何？

**Original (EN):** D 13.47 (a) Find the input common-mode range of the circuit in Fig. 13.15 assuming $R_1 = 0$ and the current source $I_1$ is simply a pnp transistor biased in active mode with $V_{CC} = 3\,\text{V}$. (b) Give the complementary version of the input stage in Fig. 13.15; that is, the one in which the differential pair is npn. For the same conditions as in (a), what is the input common-mode range?

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-48" title="Problem 13.48｜電阻負載 BJT 差動對的共模範圍與增益" type="homework" source="Sedra/Smith 8e p.1000 (PDF 1030), Problem 13.48" topic="BJT 運算放大器技術">

**中文題幹：** 對 Fig. 13.16 的電路，設 $V_{CC} = 3\,\text{V}$、$V_{\text{BIAS}} = 2.3\,\text{V}$、$I = 20\,\mu\text{A}$ 與 $R_C = 35\,\text{k}\Omega$。求輸入共模範圍與差動電壓增益 $v_o/v_{id}$。忽略基極電流。

**Original (EN):** 13.48 For the circuit in Fig. 13.16, let $V_{CC} = 3\,\text{V}$, $V_{\text{BIAS}} = 2.3\,\text{V}$, $I = 20\,\mu\text{A}$, and $R_C = 35\,\text{k}\Omega$. Find the input common-mode range and the differential voltage gain $v_o/v_{id}$. Neglect base currents.

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-49" title="Problem 13.49｜互補差動輸入級增益與輸入電阻設計" type="homework" source="Sedra/Smith 8e p.1000 (PDF 1030), Problem 13.49" topic="BJT 運算放大器技術">

**中文題幹：** 對 Fig. 13.17 的電路，設 $V_{CC} = 3\,\text{V}$、$V_{\text{BIAS}} = 0.7\,\text{V}$ 與 $I_{C6} = 40\,\mu\text{A}$。求使差動增益為 $14\,\text{V/V}$ 的 $R_C$。輸入共模範圍與輸入差動電阻為何？除計算 $R_{id}$ 外忽略基極電流。若要在保持增益與 $V_{ICM}$ 不變的前提下將 $R_{id}$ 提高 4 倍，$I$ 與 $R_C$ 必須改為多少？

**Original (EN):** D 13.49 For the circuit in Fig. 13.17, let $V_{CC} = 3\,\text{V}$, $V_{\text{BIAS}} = 0.7\,\text{V}$, and $I_{C6} = 40\,\mu\text{A}$. Find $R_C$ that results in a differential gain of $14\,\text{V/V}$. What is the input common-mode range and the input differential resistance? Ignore base currents except when calculating $R_{id}$. If $R_{id}$ is to be increased by a factor of $4$ while the gain and $V_{ICM}$ remain unchanged, what must $I$ and $R_C$ be changed to?

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-50" title="Problem 13.50｜軌對軌摺疊疊接 BJT 輸入級分析" type="homework" source="Sedra/Smith 8e p.1000 (PDF 1030), Problem 13.50" topic="BJT 運算放大器技術">

**中文題幹：** 須求 Fig. 13.18 所示輸入級的輸入電阻與電壓增益。設 $V_{ICM} = 0.8\,\text{V}$ 使 $Q_3$–$Q_4$ 對關閉。假設 $Q_5$ 提供 $8\,\mu\text{A}$，$Q_7$ 至 $Q_{10}$ 各偏壓於 $8\,\mu\text{A}$，且所有四顆疊接電晶體皆工作於主動區。運算放大器第二級的輸入電阻為 $1.5\,\text{M}\Omega$，射極退化電阻為 $R_7 = R_8 = 22\,\text{k}\Omega$ 與 $R_9 = R_{10} = 33\,\text{k}\Omega$。（提示：參考 Fig. 13.19。）

**Original (EN):** 13.50 It is required to find the input resistance and the voltage gain of the input stage shown in Fig. 13.18. Let $V_{ICM} = 0.8\,\text{V}$ so that the $Q_3$–$Q_4$ pair is off. Assume that $Q_5$ supplies $8\,\mu\text{A}$, that each of $Q_7$ to $Q_{10}$ is biased at $8\,\mu\text{A}$, and that all four cascode transistors are operating in the active mode. The input resistance of the second stage of the op amp is $1.5\,\text{M}\Omega$. The emitter-degeneration resistances are $R_7 = R_8 = 22\,\text{k}\Omega$, and $R_9 = R_{10} = 33\,\text{k}\Omega$. [Hint: Refer to Fig. 13.19.]

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-51" title="Problem 13.51｜摺疊疊接半電路輸出電阻與增益設計" type="homework" source="Sedra/Smith 8e p.1000 (PDF 1030), Problem 13.51" topic="BJT 運算放大器技術">

**中文題幹：** 考慮 Fig. 13.19 的等效半電路。假設在原電路中 $Q_1$ 偏壓於電流 $I$，$Q_7$ 與 $Q_9$ 偏壓於 $2I$，$R_7$ 上的直流壓降為 $0.2\,\text{V}$，且 $R_9$ 上的直流壓降為 $0.3\,\text{V}$。以 $I$ 表示輸出電阻，並從而求開路電壓增益（即 $R_L = \infty$）。接著在接上 $R_L$ 時，以 $(IR_L)$ 表示電壓增益。當 $R_L = 1\,\text{M}\Omega$ 時，求可產生 $150\,\text{V/V}$ 與 $300\,\text{V/V}$ 電壓增益的 $I$ 值。

**Original (EN):** D *13.51 Consider the equivalent half-circuit shown in Fig. 13.19. Assume that in the original circuit, $Q_1$ is biased at a current $I$, $Q_7$ and $Q_9$ are biased at $2I$, the dc voltage drop across $R_7$ is $0.2\,\text{V}$, and the dc voltage drop across $R_9$ is $0.3\,\text{V}$. Find the output resistance in terms of $I$, and hence find the open-circuit voltage gain (i.e., the voltage gain for $R_L = \infty$). Now with $R_L$ connected, find the voltage gain in terms of $(IR_L)$. For $R_L = 1\,\text{M}\Omega$, find $I$ that will result in the voltage gains of $150\,\text{V/V}$ and $300\,\text{V/V}$.

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-52" title="Problem 13.52｜共模回授（CMF）迴路增益與偏移抑制" type="homework" source="Sedra/Smith 8e p.1000 (PDF 1030), Problem 13.52" topic="BJT 運算放大器技術">

**中文題幹：** (a) 對 Fig. 13.20 的電路，證明共模回授迴路的迴路增益為 $A\beta = g_{m7} R_{o7}$。回顧 CMF 電路僅對其兩輸入電壓的平均值 $V_{CM}$ 響應並實現轉換特性 $V_B = V_{CM} + 0.4$。忽略 CMF 電路對疊接電晶體集極的負載效應。 (b) 使用 Example 13.4 的數值，計算迴路增益 $A\beta$。 (c) 在 Example 13.4 中，我們發現沒有 CMF 時，電流失配 $\Delta I = 0.3\,\mu\text{A}$ 會產生 $\Delta V_{CM} = 2.5\,\text{V}$。現在有 CMF 時，利用 (b) 求得的迴路增益計算預期的 $\Delta V_{CM}$，並與 Example 13.4 中以不同方法所得的值比較。（提示：回顧負回授將變化量縮減 $(1 + A\beta)$ 倍。）

**Original (EN):** *13.52 (a) For the circuit in Fig. 13.20, show that the loop gain of the common-mode feedback loop is $A\beta = g_{m7} R_{o7}$. Recall that the CMF circuit responds only to the average voltage $V_{CM}$ of its two input voltages and realizes the transfer characteristic $V_B = V_{CM} + 0.4$. Ignore the loading effect of the CMF circuit on the collectors of the cascode transistors. (b) For the values in Example 13.4, calculate the loop gain $A\beta$. (c) In Example 13.4, we found that with the CMF absent, a current mismatch $\Delta I = 0.3\,\mu\text{A}$ gives rise to $\Delta V_{CM} = 2.5\,\text{V}$. Now, with the CMF present, use the value of loop gain found in (b) to calculate the expected $\Delta V_{CM}$ and compare to the value found by a different approach in Example 13.4. [Hint: Recall that negative feedback reduces change by a factor equal to $(1 + A\beta)$.]

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-53" title="Problem 13.53｜741 輸入級射-基崩潰保護電壓" type="homework" source="Sedra/Smith 8e p.1000 (PDF 1030), Problem 13.53" topic="741 運算放大器">

**中文題幹：** 在 Fig. 13.22 電路中，$Q_1$ 與 $Q_2$ 在 $7\,\text{V}$ 發生射-基極崩潰，而 $Q_3$ 與 $Q_4$ 的崩潰電壓約為 $50\,\text{V}$。多大的差動輸入電壓會導致輸入級電晶體崩潰？

**Original (EN):** 13.53 In the circuit of Fig. 13.22, $Q_1$ and $Q_2$ exhibit emitter-base breakdown at $7\,\text{V}$, while for $Q_3$ and $Q_4$ such a breakdown occurs at about $50\,\text{V}$. What differential input voltage would result in the breakdown of the input-stage transistors?

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-54" title="Problem 13.54｜741 輸入級偏壓回授對 βp 變化的穩定效果" type="homework" source="Sedra/Smith 8e p.1001 (PDF 1031), Problem 13.54" topic="741 運算放大器">

**中文題幹：** 考慮 Fig. 13.23 所示 741 輸入級的直流分析。 (a) 推導計入 $\beta_P$ 的 $I$ 表示式。若 $\beta_P$ 從 $50$ 降至 $20$，$I$ 的百分比變化為何？ (b) 現在考慮移除回授迴路的替代設計，亦即移除 $Q_5$ 與 $Q_6$，並將 $I_{\text{REF}}$ 直接饋入 $Q_3$ 與 $Q_4$ 的共基極接點。此時 $I$ 以 $I_{\text{REF}}$ 表示為何？若 $\beta_P$ 從 $50$ 降至 $20$，$I$ 的百分比變化為何？

**Original (EN):** 13.54 Consider the dc analysis of the 741 input stage shown in Fig. 13.23. (a) Derive an expression for $I$ taking $\beta_P$ into account. What is the percentage change in $I$ if $\beta_P$ drops from $50$ to $20$? (b) Now, consider an alternative design of this circuit in which the feedback loop is eliminated. That is, $Q_5$ and $Q_6$ are eliminated, and $I_{\text{REF}}$ is fed to the common-base connection of $Q_3$ and $Q_4$. What is $I$ now in terms of $I_{\text{REF}}$? If $\beta_P$ changes from $50$ to $20$, what is the resulting percentage change in $I$?

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-55" title="Problem 13.55｜741 輸入級不對稱面積之 Widlar 補償設計" type="homework" source="Sedra/Smith 8e p.1001 (PDF 1031), Problem 13.55" topic="741 運算放大器">

**中文題幹：** 考慮 Fig. 13.23 所示 741 輸入級在 $I_{S6} = 2I_{S5}$ 情況下的直流分析。當 $I_{\text{REF}} = 19\,\mu\text{A}$ 且假設 $\beta_P$ 很大時，$I$ 會變為多少？使用 Fig. 13.14 的電路設計一個 Widlar 電流源以重新建立 $I_{C1} = I_{C2} = 9.5\,\mu\text{A}$，其中除 $Q_1$ 的射極面積設為其他電晶體的十分之一外，所有電阻與電晶體尺寸皆相同。

**Original (EN):** D 13.55 Consider the dc analysis of the 741 input stage shown in Fig. 13.23 for the situation in which $I_{S6} = 2I_{S5}$. For $I_{\text{REF}} = 19\,\mu\text{A}$ and assuming $\beta_P$ to be high, what does $I$ become? Design a Widlar source to reestablish $I_{C1} = I_{C2} = 9.5\,\mu\text{A}$ using the circuit in Fig. 13.14 wherein all resistors and transistors are sized identically except $Q_1$ in Fig. 13.14, whose emitter area is sized one-tenth that of the others.

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-56" title="Problem 13.56｜741 輸入級 Q6/Q5 面積比設計" type="homework" source="Sedra/Smith 8e p.1001 (PDF 1031), Problem 13.56" topic="741 運算放大器">

**中文題幹：** 考慮 Fig. 13.23 的電路。若 $I_{\text{REF}} = 40\,\mu\text{A}$ 且要求 $I = 10\,\mu\text{A}$，$Q_6$ 對 $Q_5$ 的射極接面面積比必須為何？假設 $\beta_P$ 很大。

**Original (EN):** D 13.56 Consider the circuit shown in Fig. 13.23. If $I_{\text{REF}} = 40\,\mu\text{A}$ and $I$ is required to be $10\,\mu\text{A}$, what must be the ratio of the emitter-junction area of $Q_6$ to that of $Q_5$? Assume that $\beta_P$ is large.

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-57" title="Problem 13.57｜741 輸入偏壓電流與輸入偏移電流" type="homework" source="Sedra/Smith 8e p.1001 (PDF 1031), Problem 13.57" topic="741 運算放大器">

**中文題幹：** 考慮 Fig. 13.23 的 741 運算放大器輸入電路，其中 $Q_5$ 的射極電流約為 $40\,\mu\text{A}$。若 $Q_1$ 的 $\beta$ 為 $150$ 且 $Q_2$ 的 $\beta$ 為 $220$，求運算放大器的輸入偏壓電流 $I_B$ 與輸入偏移電流 $I_{OS}$。

**Original (EN):** 13.57 Consider the input circuit of the 741 op amp of Fig. 13.23 when the emitter current of $Q_5$ is about $40\,\mu\text{A}$. If $\beta$ of $Q_1$ is $150$ and that of $Q_2$ is $220$, find the input bias current $I_B$ and the input offset current $I_{OS}$ of the op amp.

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-58" title="Problem 13.58｜由 IB 與 IOS 上限反推 βN 要求" type="homework" source="Sedra/Smith 8e p.1001 (PDF 1031), Problem 13.58" topic="741 運算放大器">

**中文題幹：** Fig. 13.23 電路的 $Q_5$ 射極電流為 $40\,\mu\text{A}$，且輸入偏壓與偏移電流分別限制在 $100\,\text{nA}$ 與 $10\,\text{nA}$。這隱含著對最小 $\beta_N$ 及其變化範圍有何要求？

**Original (EN):** 13.58 The circuit of Fig. 13.23 has an emitter current for $Q_5$ of $40\,\mu\text{A}$ with input bias and offset currents limited to $100\,\text{nA}$ and $10\,\text{nA}$, respectively. What minimum $\beta_N$ and what variation are implied?

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-59" title="Problem 13.59｜741 輸入級加入二極體連接電晶體的效果" type="homework" source="Sedra/Smith 8e p.1001 (PDF 1031), Problem 13.59" topic="741 運算放大器">

**中文題幹：** 考慮 Fig. 13.24 建模的 741 輸入級，在現有 npn 與 pnp 元件之間每側額外接入一顆 npn 二極體連接電晶體（$Q_{1a}$ 與 $Q_{2a}$）。假設 $\beta_N = 200$、$\beta_P = 50$ 與 $V_{Ap} = 50\,\text{V}$。確認每顆新增元件的偏壓電流與 $Q_1$ 至 $Q_4$ 相同（設為 $9.5\,\mu\text{A}$）。求新的 $R_{id}$、$G_{m1}$、$R_{o4}$ 與第一級輸出電阻 $R_{o1}$（假設主動負載輸出電阻維持 Exercise 13.21 的 $10.5\,\text{M}\Omega$），以及新的開路電壓增益 $G_{m1} R_{o1}$。將這些值與 Exercises 13.20–22 的原始值（$R_{id} = 2.1\,\text{M}\Omega$, $G_{m1} = 0.19\,\text{mA/V}$, $R_{o4} = 10.5\,\text{M}\Omega$, $R_{o1} = 5.3\,\text{M}\Omega$, $|A_{v1}| = 1007\,\text{V/V}$）比較。

**Original (EN):** 13.59 Consider the 741 input stage as modeled in Fig. 13.24, with two additional npn diode-connected transistors, $Q_{1a}$ and $Q_{2a}$, connected between the present npn and pnp devices, one per side. Assume $\beta_N = 200$, $\beta_P = 50$, and $V_{Ap} = 50\,\text{V}$. Convince yourself that each of the additional devices will be biased at the same current as $Q_1$ to $Q_4$—let us assume $9.5\,\mu\text{A}$. What does $R_{id}$ become? What does $G_{m1}$ become? What is the value of $R_{o4}$ now? What is the output resistance of the first stage, $R_{o1}$? (Assume the active load output resistance remains unchanged from Exercise 13.21 at $10.5\,\text{M}\Omega$.) What is the new open-circuit voltage gain, $G_{m1} R_{o1}$? Compare these values with the original ones from Exercises 13.20–22, namely, $R_{id} = 2.1\,\text{M}\Omega$, $G_{m1} = 0.19\,\text{mA/V}$, $R_{o4} = 10.5\,\text{M}\Omega$, $R_{o1} = 5.3\,\text{M}\Omega$, and $|A_{v1}| = 1007\,\text{V/V}$.

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-60" title="Problem 13.60｜電流鏡負載轉移比失配對 741 CMRR 的影響" type="homework" source="Sedra/Smith 8e p.1001 (PDF 1031), Problem 13.60" topic="741 運算放大器">

**中文題幹：** 若 741 輸入級電流鏡負載的電流轉移比為 $0.995$，求輸入級的 CMRR。輸入電晶體偏壓於 $9.5\,\mu\text{A}$。（提示：使用 Eq. 13.86 與 Exercise 13.23 決定的輸出電阻值。）

**Original (EN):** 13.60 If the current transfer ratio of the mirror load of the 741 input stage is $0.995$, find the CMRR of the input stage. The input transistors are biased at $9.5\,\mu\text{A}$. (Hint: Use Eq. 13.86 together with the output resistance values determined in Exercise 13.23.)

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-61" title="Problem 13.61｜加入射極退化電阻對 741 CMRR 的影響" type="homework" source="Sedra/Smith 8e p.1001 (PDF 1031), Problem 13.61" topic="741 運算放大器">

**中文題幹：** 考慮修改 Fig. 13.27 電路以在 $Q_5$ 與 $Q_6$ 的射極各自串聯電阻 $R$。假設 $|V_A| = 50\,\text{V}$、$\beta_P = 50$ 且 $I_{C6} = 20\,\mu\text{A}$，多大的 $R$ 可提供 $R_{o3} = 20\,\text{M}\Omega$？這會如何影響 Exercise 13.24 計算出的 CMRR？

**Original (EN):** 13.61 Consider the circuit of Fig. 13.27 modified to include resistors $R$ in series with the emitters of each of $Q_5$ and $Q_6$. Assuming $|V_A| = 50\,\text{V}$, $\beta_P = 50$, and $I_{C6} = 20\,\mu\text{A}$, what value of $R$ provides $R_{o3} = 20\,\text{M}\Omega$? How does this affect the CMRR calculated in Exercise 13.24?

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-62" title="Problem 13.62｜741 輸入級 CMRR 替代推導法" type="homework" source="Sedra/Smith 8e p.1001 (PDF 1031), Problem 13.62" topic="741 運算放大器">

**中文題幹：** 本題探討與 Example 13.5 不同的方法來決定 741 輸入級的 CMRR。我們不在 Fig. 13.27 所示的閉迴路上進行分析，而是注意到負回授會使節點 $Y$ 的電阻乘上負回授量。因此可於 $Y$ 點切斷迴路，並在 $Q_3$–$Q_4$ 共基極接點與地之間接上電阻 $R_f = (1 + A\beta) R_o$，接著求取電流 $I$ 與 $G_{mcm}$。利用迴路增益約等於 $\beta_P$（Exercise 13.17）的事實，證明此方法得出與 Example 13.5 相同的結果。

**Original (EN):** 13.62 An alternative approach to that presented in Example 13.5 for determining the CMRR of the 741 input stage is investigated in this problem. Rather than performing the analysis on the closed loop shown in Fig. 13.27, we observe that the negative feedback increases the resistance at node $Y$ by the amount of negative feedback. Thus, we can break the loop at $Y$ and connect a resistance $R_f = (1 + A\beta) R_o$ between the common-base connection of $Q_3$–$Q_4$ and ground. We can then determine the current $I$ and $G_{mcm}$. Using the fact that the loop gain is approximately equal to $\beta_P$ (Exercise 13.17) show that this approach yields an identical result to that found in Example 13.5.

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-63" title="Problem 13.63｜BJT AB 類輸出級偏壓電流關係推導" type="homework" source="Sedra/Smith 8e p.1001 (PDF 1031), Problem 13.63" topic="低壓 BJT 運算放大器輸出級">

**中文題幹：** 對 Fig. P13.63 的電路，忽略基極電流並利用指數型的 $i_C\text{–}v_{BE}$ 關係證明 $I_3 = I_1 \sqrt{\dfrac{I_{S3} I_{S4}}{I_{S1} I_{S2}}}$。當 $I_{S3} = I_{S4} = 3 \times 10^{-14}\,\text{A}$、$I_{S1} = I_{S2} = 10^{-14}\,\text{A}$ 且需要偏壓電流 $I_3 = 150\,\mu\text{A}$ 時，求 $I_1$。

**Original (EN):** D 13.63 For the circuit in Fig. P13.63, neglect base currents and use the exponential $i_C$–$v_{BE}$ relationship to show that $I_3 = I_1 \sqrt{\dfrac{I_{S3} I_{S4}}{I_{S1} I_{S2}}}$. Find $I_1$ for the case in which $I_{S3} = I_{S4} = 3 \times 10^{-14}\,\text{A}$, $I_{S1} = I_{S2} = 10^{-14}\,\text{A}$, and a bias current $I_3 = 150\,\mu\text{A}$ is required.

![Figure P13.63 BJT AB 類偏壓電路](../assets/images/ch13-fig-p13-63.png)

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-64" title="Problem 13.64｜CMOS AB 類輸出級偏壓電流關係推導" type="homework" source="Sedra/Smith 8e p.1001–1002 (PDF 1031–1032), Problem 13.64" topic="低壓 BJT 運算放大器輸出級">

**中文題幹：** Fig. P13.64 為 Fig. P13.63 電路的 CMOS 版本。假設所有元件的臨界電壓大小相等，以四顆電晶體的 $k_1, k_2, k_3, k_4$ 找出 $I_3$ 與 $I_1$ 之間的關係（其中 $k = \mu C_{ox} W/L$）。若 $k_1 = k_2$ 且 $k_3 = k_4 = 20 k_1$，求使 $Q_3$ 與 $Q_4$ 偏壓電流為 $0.2\,\text{mA}$ 所需的 $I_1$ 值。

**Original (EN):** D 13.64 Figure P13.64 shows the CMOS version of the circuit in Fig. P13.63. Find the relationship between $I_3$ and $I_1$ in terms of $k_1, k_2, k_3$, and $k_4$ of the four transistors, assuming the threshold voltages of all devices to be equal in magnitude. Note that $k$ denotes $\mu C_{ox} W/L$. In the event that $k_1 = k_2$ and $k_3 = k_4 = 20 k_1$, find the required value of $I_1$ to yield a bias current in $Q_3$ and $Q_4$ of $0.2\,\text{mA}$.

![Figure P13.64 CMOS AB 類偏壓電路](../assets/images/ch13-fig-p13-64.png)

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-65" title="Problem 13.65｜VBE 倍增器偏壓電路設計與增量電阻" type="homework" source="Sedra/Smith 8e p.1002 (PDF 1032), Problem 13.65" topic="低壓 BJT 運算放大器輸出級">

**中文題幹：** Fig. P13.65 所示的 $V_{BE}$ 倍增器電路可取代 Fig. 13.15 中兩顆串聯的二極體連接電晶體，以建立偏壓輸出級電晶體所需的壓降。設計此電路使端電壓為 $1.2\,\text{V}$；設計基準為一半電流流經 $R_1$–$R_2$，並假設 $I_S = 10^{-14}\,\text{A}$ 且 $\beta = 200$。此 $V_{BE}$ 倍增器電路兩端之間的增量電阻為何？

**Original (EN):** D *13.65 The $V_{BE}$-multiplier circuit shown in Fig. P13.65 can replace the two series diode-connected transistors in Fig. 13.15 to establish the voltage drop needed to bias the output stage transistors. Design the circuit to provide a terminal voltage of $1.2\,\text{V}$. Base your design on half the current flowing through $R_1$–$R_2$ and assume that $I_S = 10^{-14}\,\text{A}$ and $\beta = 200$. What is the incremental resistance between the two terminals of the $V_{BE}$-multiplier circuit?

![Figure P13.65 VBE 倍增器偏壓電路](../assets/images/ch13-fig-p13-65.png)

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-66" title="Problem 13.66｜完整多級 BJT 運算放大器分析與補償電容" type="homework" source="Sedra/Smith 8e p.1002–1003 (PDF 1032–1033), Problem 13.66" topic="低壓 BJT 運算放大器輸出級">

**中文題幹：** Fig. P13.66 顯示適用於運算放大器應用的電路。所有電晶體皆具 $\beta = 100$、$V_{BE} = 0.7\,\text{V}$ 與 $r_o = \infty$。 (a) 輸入端接地且輸出端（由負回授）保持在 $0\,\text{V}$ 時，求所有電晶體的集極電流（忽略基極電流）。 (b) 計算輸入電阻。 (c) 計算負載為 $5\,\text{k}\Omega$ 時放大器的增益。 (d) 在 (c) 的負載條件下，計算使 3-dB 頻率為 $100\,\text{Hz}$ 所需的電容 $C$ 值。

**Original (EN):** SIM D 13.66 Figure P13.66 shows a circuit suitable for op-amp applications. For all transistors $\beta = 100$, $V_{BE} = 0.7\,\text{V}$, and $r_o = \infty$. (a) For inputs grounded and output held at $0\,\text{V}$ (by negative feedback) find the collector currents of all transistors. Neglect base currents. (b) Calculate the input resistance. (c) Calculate the gain of the amplifier with a load of $5\,\text{k}\Omega$. (d) With load as in (c) calculate the value of the capacitor $C$ required for a $3\text{-dB}$ frequency of $100\,\text{Hz}$.

![Figure P13.66 完整 BJT 運算放大器電路](../assets/images/ch13-fig-p13-66.png)

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-67" title="Problem 13.67｜低壓 BJT AB 類輸出級輸出擺幅與輸出電阻" type="homework" source="Sedra/Smith 8e p.1003 (PDF 1033), Problem 13.67" topic="低壓 BJT 運算放大器輸出級">

**中文題幹：** Fig. 13.28 的輸出級操作在靜態電流 $I_Q = 0.6\,\text{mA}$ 下，任一方向可提供的最大電流 $i_L$ 為 $12\,\text{mA}$。輸出級配有回授電路以在未作用之輸出電晶體中維持最小電流 $I_{Q\text{min}}$。此外 $V_{CC} = 3\,\text{V}$。 (a) $v_O$ 的允許範圍為何？ (b) $i_L = 0$ 時，運算放大器的輸出電阻為何？ (c) 若運算放大器的開迴路增益為 $100,000\,\text{V/V}$，求接成單位增益電壓隨耦器且 $i_L = 0$ 時的閉迴路輸出電阻。 (d) 若運算放大器對負載供應電流 $i_L = 12\,\text{mA}$，求 $i_P$、$i_N$ 與開迴路輸出電阻。 (e) 對開迴路運算放大器從負載吸入 $12\,\text{mA}$ 電流的情況重複 (d)。

**Original (EN):** 13.67 The output stage in Fig. 13.28 operates at a quiescent current $I_Q$ of $0.6\,\text{mA}$. The maximum current $i_L$ that the stage can provide in either direction is $12\,\text{mA}$. The output stage is equipped with a feedback circuit that maintains a minimum current of $I_{Q\text{min}}$ in the inactive output transistor. Also, $V_{CC} = 3\,\text{V}$. (a) What is the allowable range of $v_O$? (b) For $i_L = 0$, what is the output resistance of the op amp? (c) If the open-loop gain of the op amp is $100,000\,\text{V/V}$, find the closed-loop output resistance obtained when the op amp is connected in the unity-gain voltage follower configuration, with $i_L = 0$. (d) If the op amp is sourcing a load current $i_L = 12\,\text{mA}$, find $i_P$, $i_N$, and the open-loop output resistance. (e) Repeat (d) for the case of the open-loop op amp sinking a load current of $12\,\text{mA}$.

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-68" title="Problem 13.68｜AB 類輸出級回授偏壓電流式推導" type="homework" source="Sedra/Smith 8e p.1003 (PDF 1033), Problem 13.68" topic="低壓 BJT 運算放大器輸出級">

**中文題幹：** 須推導 Eqs. (13.87) 與 (13.88) 的表示式。為此，先以 $v_{BEN}$ 與 $i_N$ 表示 $v_{B1}$；接著以 $i_P$ 表示 $v_{B6}$（注意 $Q_4$ 感測 $v_{EBP}$ 並產生電流 $i_4 = (v_{EBP} - v_{AW4})/R_4$，此電流供應至串聯的 $Q_5$ 與 $R_5$，其中 $R_5 = R_4$）。在所得的 $v_{B6}$ 式子中，利用關係式 $\dfrac{I_{SP}}{I_{S4}} = \dfrac{I_{SN}}{I_{S5}}$ 以 $i_P$ 與 $I_{SN}$ 表示 $v_{B6}$。當 $v_{B6}$ 與 $v_{B1}$ 決定後，求 $i_{C6}$ 與 $i_{C7}$。

**Original (EN):** 13.68 It is required to derive the expressions in Eqs. (13.87) and (13.88). Toward that end, first find $v_{B1}$ in terms of $v_{BEN}$ and hence $i_N$. Then find $v_{B6}$ in terms of $i_P$. For the latter purpose note that $Q_4$ measures $v_{EBP}$ and develops a current $i_4 = (v_{EBP} - v_{AW4})/R_4$. This current is supplied to the series connection of $Q_5$ and $R_5$ where $R_5 = R_4$. In the expression you obtain for $v_{B6}$, use the relationship $\dfrac{I_{SP}}{I_{S4}} = \dfrac{I_{SN}}{I_{S5}}$ to express $v_{B6}$ in terms of $i_P$ and $I_{SN}$. Now with $v_{B6}$ and $v_{B1}$ determined, find $i_{C6}$ and $i_{C7}$.

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-69" title="Problem 13.69｜AB 類輸出級節點電壓 vE 表示式推導" type="homework" source="Sedra/Smith 8e p.1003 (PDF 1033), Problem 13.69" topic="低壓 BJT 運算放大器輸出級">

**中文題幹：** 須推導 Eq. (13.89) 的 $v_E$ 表示式。為此，從 Fig. 13.30 的電路注意 $v_E = v_{EB1} + v_{BEN}$，且 $Q_N$ 導通電流 $i_N$，$Q_7$ 導通由 Eq. (13.88) 給定的電流 $i_{C7}$。

**Original (EN):** 13.69 It is required to derive the expression for $v_E$ in Eq. (13.89). Toward that end, note from the circuit in Fig. 13.30 that $v_E = v_{EB1} + v_{BEN}$ and note that $Q_N$ conducts a current $i_N$ and $Q_7$ conducts a current $i_{C7}$ given by Eq. (13.88).

</PracticeCard>

<PracticeCard id="elec-ch13-problem-13-70" title="Problem 13.70｜Fig. 13.30 AB 類輸出級靜態與最小電流設計" type="homework" source="Sedra/Smith 8e p.1003 (PDF 1033), Problem 13.70" topic="低壓 BJT 運算放大器輸出級">

**中文題幹：** 對 Fig. 13.30 的輸出級，求可產生靜態電流 $I_Q = 0.6\,\text{mA}$ 的電流 $I_{\text{REF}}$。假設 $I = 12\,\mu\text{A}$、$Q_N$ 面積為 $Q_{10}$ 的 8 倍、$Q_P$ 面積為 $Q_{11}$ 的 4 倍。$Q_N$ 與 $Q_P$ 中的最小電流為何？

**Original (EN):** D 13.70 For the output stage in Fig. 13.30, find the current $I_{\text{REF}}$ that results in a quiescent current $I_Q = 0.6\,\text{mA}$. Assume that $I = 12\,\mu\text{A}$, $Q_N$ has eight times the area of $Q_{10}$, and $Q_P$ has four times the area of $Q_{11}$. What is the minimum current in $Q_N$ and $Q_P$?

</PracticeCard>
