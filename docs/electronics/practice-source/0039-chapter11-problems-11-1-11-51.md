# Chapter 11 Problems (11.1–11.51)

> 來源：Sedra & Smith《Microelectronic Circuits》8e, Chapter 11（PDF p.895–905 / 印刷頁 p.865–875）。

<PracticeCard id="elec-ch11-problem-11-1" title="Problem 11.1｜負回授放大器回授量、迴路增益與敏感度" type="exercise" source="Sedra/Smith 8e p.865 (PDF 895), Problem 11.1" topic="一般回授架構">

**中文題幹：** 一負回授放大器閉迴路增益 $A_f = 100$、開迴路增益 $A = 10^4$。求回授量、迴路增益與回授因子 $\beta$。若製程誤差使 $A$ 下降 $10\%$，新的 $A_f$ 與其百分比變化為何？對 $A = 10^3$ 重複計算。

**Original (EN):** 11.1 A negative-feedback amplifier has a closed-loop gain $A_f = 100$ and an open-loop gain $A = 10^4$. Find the values of the amount of feedback, the loop gain, and the feedback factor $\beta$. If a manufacturing error results in a reduction in $A$ of $10\%$, what closed-loop gain results? What is the percentage change in $A_f$ corresponding to this $10\%$ reduction in $A$? Repeat for the case $A$ changes to $10^3$.

</PracticeCard>

<PracticeCard id="elec-ch11-problem-11-2" title="Problem 11.2｜理想閉迴路增益 100 且誤差 ≤1% 的回授設計" type="exercise" source="Sedra/Smith 8e p.865 (PDF 895), Problem 11.2" topic="一般回授架構">

**中文題幹：** 設計理想閉迴路增益為 $100$ 的回授放大器，求所需 $\beta$。若閉迴路增益相對理想值的最大偏差限制在 $1\%$，求最小所需迴路增益與開迴路增益。

**Original (EN):** D 11.2 Design a feedback amplifier with an ideal closed-loop gain of $100$. What is the required value of $\beta$? If the maximum deviation of the closed-loop gain from the ideal value is to be limited to $1\%$, what are the minimum required values of the loop gain and the open-loop gain?

</PracticeCard>

<PracticeCard id="elec-ch11-problem-11-3" title="Problem 11.3｜有限增益非反相運放電路回授分析" type="exercise" source="Sedra/Smith 8e p.865–866 (PDF 895–896), Problem 11.3" topic="一般回授架構">

**中文題幹：** Fig. P11.3 中運放具無限大輸入電阻、零輸出電阻與有限開迴路增益 $A$。 (a) 令 $A = \infty$ 求 $A_{f|\text{ideal}}$ 與 $\beta$。 (b) 若 $R_1 = 10\,\text{k}\Omega$，分別對 (i) $A = 1000$、(ii) $A = 100$、(iii) $A = 20\,\text{V/V}$ 求使 $A_f = 10\,\text{V/V}$ 的 $R_2$。 (c) 當 $A$ 下降 $10\%$ 時，求上述三種情況下 $A_f$ 的百分比變化並評論。

**Original (EN):** 11.3 Consider the op-amp circuit shown in Fig. P11.3, where the op amp has infinite input resistance and zero output resistance but finite open-loop gain $A$. (a) By setting $A = \infty$, find expressions for $A_{f|\text{ideal}}$ and $\beta$. (b) If $R_1 = 10\,\text{k}\Omega$, find $R_2$ that results in $A_f = 10\,\text{V/V}$ for the following three cases: (i) $A = 1000\,\text{V/V}$; (ii) $A = 100\,\text{V/V}$; (iii) $A = 20\,\text{V/V}$. (c) For each of the three cases in (b), find the percentage change in $A_f$ that results when $A$ decreases by $10\%$. Comment on the results.

![Figure P11.3 有限增益非反相運放電路](../assets/images/ch11-fig-p11-3.png)

</PracticeCard>

<PracticeCard id="elec-ch11-problem-11-4" title="Problem 11.4｜單位增益緩衝器（β = 1）回授特性" type="exercise" source="Sedra/Smith 8e p.866 (PDF 896), Problem 11.4" topic="一般回授架構">

**中文題幹：** Fig. P11.4 之非反相緩衝器直接實現 Fig. 11.1 的回授迴路。設運放具無限大輸入電阻與零輸出電阻，求 $\beta$。若 $A = 1000$，求閉迴路電壓增益、回授量（dB）；對 $V_s = 1\,\text{V}$ 求 $V_o$ 與 $V_i$；若 $A$ 下降 $10\%$，求 $A_f$ 百分比變化。

**Original (EN):** 11.4 The noninverting buffer op-amp configuration shown in Fig. P11.4 provides a direct implementation of the feedback loop of Fig. 11.1. Assuming that the op amp has infinite input resistance and zero output resistance, what is $\beta$? If $A = 1000$, what is the closed-loop voltage gain? What is the amount of feedback (in dB)? For $V_s = 1\,\text{V}$, find $V_o$ and $V_i$. If $A$ decreases by $10\%$, what is the corresponding percentage decrease in $A_f$?

![Figure P11.4 單位增益非反相緩衝器](../assets/images/ch11-fig-p11-4.png)

</PracticeCard>

<PracticeCard id="elec-ch11-problem-11-5" title="Problem 11.5｜具 40 dB 回授量之回授放大器設計" type="exercise" source="Sedra/Smith 8e p.866 (PDF 896), Problem 11.5" topic="一般回授架構">

**中文題幹：** 設計理想閉迴路增益為 $10$ 且回授量至少達 $40\,\text{dB}$ 的回授放大器。求所需 $\beta$、最小開迴路增益與實際實現的閉迴路增益。

**Original (EN):** D 11.5 Design a feedback amplifier to have an ideal closed-loop gain of $10$ and to have an amount of feedback of at least $40\,\text{dB}$. What is the required value of $\beta$? What is the minimum required value of the open-loop gain? What is the corresponding realized value of closed-loop gain?

</PracticeCard>

<PracticeCard id="elec-ch11-problem-11-6" title="Problem 11.6｜由方塊圖節點電壓辨識 A 與 β" type="exercise" source="Sedra/Smith 8e p.866 (PDF 896), Problem 11.6" topic="一般回授架構">

**中文題幹：** 在 Fig. 11.1 方塊圖表示之電路中，訊號源 $1\,\text{V}$ 在放大器 $A$ 輸入端產生 $10\,\text{mV}$ 差動訊號，輸出端出現 $4\,\text{V}$。求 $A$ 與 $\beta$ 值。

**Original (EN):** 11.6 In a particular circuit represented by the block diagram of Fig. 11.1, a signal of $1\,\text{V}$ from the source results in a difference signal of $10\,\text{mV}$ being provided to the amplifying element $A$, and $4\,\text{V}$ appearing at the output. For this arrangement, identify the values of $A$ and $\beta$ that apply.

</PracticeCard>

<PracticeCard id="elec-ch11-problem-11-7" title="Problem 11.7｜不同開迴路增益與 β 值下之閉迴路增益表" type="exercise" source="Sedra/Smith 8e p.866 (PDF 896), Problem 11.7" topic="一般回授架構">

**中文題幹：** 某放大器之 $\beta$ 網路為線性電位計，兩端分別為 $\beta = 0.00$ 與 $1.00$，中點為 $0.50$。對開迴路增益 $A = 1, 10, 100, 1000, 10{,}000\,\text{V/V}$，求三個位置之閉迴路增益並製成表格。

**Original (EN):** 11.7 In a particular amplifier design, the $\beta$ network consists of a linear potentiometer for which $\beta$ is $0.00$ at one end, $1.00$ at the other end, and $0.50$ in the middle. As the potentiometer is adjusted, find the three values of closed-loop gain that result when the amplifier open-loop gain is (a) $1\,\text{V/V}$, (b) $10\,\text{V/V}$, (c) $100\,\text{V/V}$, (d) $1000\,\text{V/V}$, and (e) $10{,}000\,\text{V/V}$. Provide your results in a table in which there is a row for each value of $A$ and a column for each value of $\beta$.

</PracticeCard>

<PracticeCard id="elec-ch11-problem-11-8" title="Problem 11.8｜由開／閉迴路測試求回授參數" type="exercise" source="Sedra/Smith 8e p.866 (PDF 896), Problem 11.8" topic="一般回授架構">

**中文題幹：** 某新製作之回授放大器測試結果如下：移除回授時需 $2\,\text{mV}$ 輸入才能得 $3\,\text{V}$ 輸出；接上回授時需 $100\,\text{mV}$ 輸入才能得 $3\,\text{V}$ 輸出。求 $A$、$A_f$、回授量、$A\beta$ 與 $\beta$。

**Original (EN):** 11.8 A newly constructed feedback amplifier undergoes a performance test with the following results: With the feedback connection removed, a source signal of $2\,\text{mV}$ is required to provide a $3\text{-V}$ output; with the feedback connected, a $3\text{-V}$ output requires a $100\text{-mV}$ source signal. For this amplifier, identify values for $A$, $A_f$, the amount of feedback, $A\beta$, and $\beta$.

</PracticeCard>

<PracticeCard id="elec-ch11-problem-11-9" title="Problem 11.9｜將 ±50% 增益變異壓至 ±1% 的串接設計" type="exercise" source="Sedra/Smith 8e p.866 (PDF 896), Problem 11.9" topic="一般回授架構">

**中文題幹：** 某放大器開迴路標稱增益 $1000$，但個別元件變異可達 $\pm 50\%$。欲加負回授將閉迴路增益變異限制在 $\pm 1\%$，求最大可能標稱閉迴路增益。若將三級此類回授放大器串接，求總標稱增益與預期變異。

**Original (EN):** D 11.9 An amplifier has an open-loop gain with a nominal value of $1000$ but can vary from unit to unit by as much as $\pm 50\%$ of nominal. It is required to apply negative feedback to this amplifier so that the variability of the closed-loop gain of the resulting feedback amplifier is limited to $\pm 1\%$. What is the largest possible nominal value of closed-loop gain that can be achieved? Now if three of these feedback amplifiers are placed in cascade, what is the nominal value of the gain of the resulting cascade amplifier? What is the expected variability of this gain?

</PracticeCard>

<PracticeCard id="elec-ch11-problem-11-10" title="Problem 11.10｜增益去敏感度與迴路增益 Aβ 關係" type="exercise" source="Sedra/Smith 8e p.866 (PDF 896), Problem 11.10" topic="負回授特性">

**中文題幹：** 對 Fig. 11.1 負回授迴路，求使閉迴路增益對開迴路增益的敏感度 $(dA_f/A_f)/(dA/A)$ 為 $-40\,\text{dB}$ 之迴路增益 $A\beta$，以及敏感度為 $0.1$ 時之 $A\beta$。

**Original (EN):** 11.10 For the negative-feedback loop of Fig. 11.1, find the loop gain $A\beta$ for which the sensitivity of closed-loop gain to open-loop gain [i.e., $(dA_f/A_f)/(dA/A)$] is $-40\,\text{dB}$. For what value of $A\beta$ does the sensitivity become $0.1$?

</PracticeCard>

<PracticeCard id="elec-ch11-problem-11-11" title="Problem 11.11｜比較 A = 1000 與 A = 500 兩設計的去敏感度" type="exercise" source="Sedra/Smith 8e p.866 (PDF 896), Problem 11.11" topic="負回授特性">

**中文題幹：** 目標 $A_f = 10\,\text{V/V}$，比較 $A = 1000$ 與 $A = 500\,\text{V/V}$ 兩種設計。求兩者的去敏感因子與 $\beta$。若 $A = 1000$ 放大器增益不確定性為 $\pm 10\%$，求閉迴路不確定性；若用 $A = 500$ 達相同結果，其最大允許增益不確定性為何？

**Original (EN):** D 11.11 A designer is considering two possible designs of a feedback amplifier. The goal is $A_f = 10\,\text{V/V}$. One design employs an amplifier for which $A = 1000\,\text{V/V}$ and the other uses $A = 500\,\text{V/V}$. Find the desensitivity factor and $\beta$ in both cases. If the $A = 1000$ amplifier units have a gain uncertainty of $\pm 10\%$, what is the gain uncertainty for the closed-loop amplifiers utilizing this amplifier type? If the same result is to be achieved with the $A = 500$ amplifier, what is the maximum allowable uncertainty in its gain?

</PracticeCard>

<PracticeCard id="elec-ch11-problem-11-12" title="Problem 11.12｜目標 20 ± 0.1% V/V 所需 A 與 β" type="exercise" source="Sedra/Smith 8e p.866 (PDF 896), Problem 11.12" topic="負回授特性">

**中文題幹：** 使用增益變異 $\pm 10\%$ 的基本放大器實現 $20 \pm 0.1\%\,\text{V/V}$ 閉迴路增益，求標稱 $A$ 與 $\beta$（設 $\beta$ 恆定）。

**Original (EN):** D 11.12 A designer is required to achieve a closed-loop gain of $20 \pm 0.1\%\,\text{V/V}$ using a basic amplifier whose gain variation is $\pm 10\%$. What nominal value of $A$ and $\beta$ (assumed constant) are required?

</PracticeCard>

<PracticeCard id="elec-ch11-problem-11-13" title="Problem 11.13｜增益變化十倍時的大訊號回授設計" type="exercise" source="Sedra/Smith 8e p.866 (PDF 896), Problem 11.13" topic="負回授特性">

**中文題幹：** 欲以隨溫度與時間變化達 $10$ 倍的放大器實現 $20 \pm 1\%\,\text{V/V}$ 增益，求最低開迴路增益與 $\beta$。（提示：變化量極大，勿用微分近似。）

**Original (EN):** D 11.13 A circuit designer requires a gain of $20 \pm 1\%\,\text{V/V}$ using an amplifier whose gain varies by a factor of $10$ over temperature and time. What is the lowest open-loop gain required? The value of $\beta$? (Hint: Since the change in the open-loop gain is very large, do not use differential analysis.)

</PracticeCard>

<PracticeCard id="elec-ch11-problem-11-14" title="Problem 11.14｜輸出級增益 2 至 12 變化時的前級增益設計" type="exercise" source="Sedra/Smith 8e p.866–867 (PDF 896–897), Problem 11.14" topic="負回授特性">

**中文題幹：** 一功率放大器輸出級增益在 $2$ 至 $12$ 間變化。欲達 $100 \pm 5\%\,\text{V/V}$ 閉迴路總增益，求串接在前面的理想固定增益放大器增益與 $\beta$。若精度提高至 $\pm 0.5\%$，以及若目標改為 $10\,\text{V/V}$（兩種容差），各需為何？

**Original (EN):** D *11.14 A power amplifier employs an output stage whose gain varies from $2$ to $12$ for various reasons. What is the gain of an ideal (nonvarying) amplifier connected to drive it so that an overall gain with feedback of $100 \pm 5\%\,\text{V/V}$ can be achieved? What is the value of $\beta$ to be used? What are the requirements if $A_f$ must be held within $\pm 0.5\%$? For each of these situations, what preamplifier gain and feedback factor $\beta$ are required if $A_f$ is to be $10\,\text{V/V}$ (with the two possible tolerances)? (Hint: Since the change in the open-loop gain is very large, do not use differential analysis.)

</PracticeCard>

<PracticeCard id="elec-ch11-problem-11-15" title="Problem 11.15｜最少級數串接達成 100 ± 1% 增益設計" type="exercise" source="Sedra/Smith 8e p.867 (PDF 897), Problem 11.15" topic="負回授特性">

**中文題幹：** 使用增益為 $1000 \pm 20\%$ 的現有放大級設計總增益 $100 \pm 1\%$ 的放大器，各級皆可施以負回授。求最少級數及實際實現之增益範圍。

**Original (EN):** D *11.15 Design an amplifier with a gain of $100$ that is accurate to within $\pm 1\%$. You have available amplifier stages with a gain of $1000$ that is accurate to within $\pm 20\%$. Provide a design that uses a number of these gain stages in cascade, with each stage employing negative feedback of an appropriate amount. Obviously, your design should use the lowest possible number of stages while meeting specification. What is the actual gain range realized in your design?

</PracticeCard>

<PracticeCard id="elec-ch11-problem-11-16" title="Problem 11.16｜電池電壓下降致增益減半之回授設計" type="exercise" source="Sedra/Smith 8e p.867 (PDF 897), Problem 11.16" topic="負回授特性">

**中文題幹：** 電池供電放大器壽命期間開迴路增益減半。欲設計標稱閉迴路增益 $10\,\text{V/V}$ 且閉迴路增益僅下降 $1\%$，求所需標稱開迴路增益與 $\beta$。若 $\beta$ 網路本身亦具 $\pm 1\%$ 誤差，須將 $A$ 提高至多少才能確保最小增益規格？

**Original (EN):** D *11.16 Design an amplifier to have a nominal closed-loop gain of $10\,\text{V/V}$ using a battery-operated amplifier whose gain reduces to half its normal full-battery value over the life of the battery. If only $1\%$ drop in closed-loop gain is desired, what nominal open-loop amplifier gain must be used in the design? (Note that since the change in $A$ is large, it is inaccurate to use differentials.) What value of $\beta$ should be chosen? If component-value variation in the $\beta$ network may produce as much as a $\pm 1\%$ variation in $\beta$, to what value must $A$ be raised to ensure the required minimum gain?

</PracticeCard>

<PracticeCard id="elec-ch11-problem-11-17" title="Problem 11.17｜A 降至 1/10 時 Af 僅降至 99 V/V 的設計" type="exercise" source="Sedra/Smith 8e p.867 (PDF 897), Problem 11.17" topic="負回授特性">

**中文題幹：** 設計閉迴路增益 $100\,\text{V/V}$ 的回授放大器，當基本放大器增益 $A$ 降至標稱值 $1/10$ 時，$A_f$ 僅降至 $99\,\text{V/V}$。求所需迴路增益、標稱 $A$ 與 $\beta$。若 $A$ 增為 $10$ 倍或無限大，$A_f$ 為何？

**Original (EN):** D 11.17 Design a feedback amplifier that has a closed-loop gain of $100\,\text{V/V}$ and is relatively insensitive to change in basic-amplifier gain. In particular, it should provide a reduction in $A_f$ to $99\,\text{V/V}$ for a reduction in $A$ to one-tenth its nominal value. What is the required loop gain? What nominal value of $A$ is required? What value of $\beta$ should be used? What would the closed-loop gain become if $A$ were increased tenfold? If $A$ were made infinite?

</PracticeCard>

<PracticeCard id="elec-ch11-problem-11-18" title="Problem 11.18｜運放不同閉迴路增益下的頻寬擴展" type="exercise" source="Sedra/Smith 8e p.867 (PDF 897), Problem 11.18" topic="負回授特性">

**中文題幹：** 一運放直流開迴路增益 $100\,\text{dB}$，具均勻 $-20\,\text{dB/decade}$ 滾降與 3-dB 頻率 $100\,\text{Hz}$。求分別達成 (a) $60\,\text{dB}$、(b) $40\,\text{dB}$、(c) $20\,\text{dB}$、(d) $0\,\text{dB}$ 閉迴路直流增益時的回授量、$\beta$、閉迴路 3-dB 頻率與增益頻寬積。

**Original (EN):** 11.18 An operational amplifier has a dc open-loop gain of $100\,\text{dB}$ and a uniform $-20\,\text{dB/decade}$ gain rolloff with a 3-dB frequency of $100\,\text{Hz}$. Find the amount of feedback and the feedback factor required to obtain the following dc closed-loop gains. In each case specify the 3-dB frequency of the feedback amplifier and the gain-bandwidth product: (a) $60\,\text{dB}$; (b) $40\,\text{dB}$; (c) $20\,\text{dB}$; and (d) $0\,\text{dB}$.

</PracticeCard>

<PracticeCard id="elec-ch11-problem-11-19" title="Problem 11.19｜達 10 MHz 閉迴路頻寬所需之開迴路 f3dB" type="exercise" source="Sedra/Smith 8e p.867 (PDF 897), Problem 11.19" topic="負回授特性">

**中文題幹：** 設計直流增益 $10\,\text{V/V}$、3-dB 頻寬至少 $10\,\text{MHz}$ 的回授放大器。現有開迴路放大器直流增益 $1000\,\text{V/V}$ 且以 $-20\,\text{dB/decade}$ 滾降。指定開迴路放大器所需的最小 $f_{3\text{dB}}$ 與回授因子 $\beta$。

**Original (EN):** D 11.19 Design a feedback amplifier with a dc gain of $10\,\text{V/V}$ and a 3-dB bandwidth of at least $10\,\text{MHz}$. The available open-loop amplifier has a dc gain of $1000\,\text{V/V}$ and $-20\,\text{dB/decade}$ gain rolloff with frequency. Specify the minimum required $f_{3\text{dB}}$ of the open-loop amplifier. What is the feedback factor needed?

</PracticeCard>

<PracticeCard id="elec-ch11-problem-11-20" title="Problem 11.20｜負回授對低頻截止頻率 fL 的影響" type="exercise" source="Sedra/Smith 8e p.867 (PDF 897), Problem 11.20" topic="負回授特性">

**中文題幹：** 考慮中頻增益 $A_M$、低頻響應含 $s = -\omega_L$ 極點與 $s = 0$ 零點的放大器。接於回授因子 $\beta$ 的負回授迴路中，求閉迴路中頻增益與下 3-dB 頻率表達式，並說明兩者各改變多少倍。

**Original (EN):** 11.20 Consider an amplifier having a midband gain $A_M$ and a low-frequency response characterized by a pole at $s = -\omega_L$ and a zero at $s = 0$. Let the amplifier be connected in a negative-feedback loop with a feedback factor $\beta$. Find an expression for the midband gain and the lower 3-dB frequency of the closed-loop amplifier. By what factor have both changed?

</PracticeCard>

<PracticeCard id="elec-ch11-problem-11-21" title="Problem 11.21｜多級相同回授級串接達 1000 增益與 1 MHz 頻寬" type="exercise" source="Sedra/Smith 8e p.867 (PDF 897), Problem 11.21" topic="負回授特性">

**中文題幹：** 設計低頻增益 $1000$、3-dB 頻率 $1\,\text{MHz}$ 的放大器。可用單元增益級的開迴路增益為 $1000$、主極點在 $20\,\text{kHz}$。設計多級相同負回授放大器串接以滿足規格。（提示：$N$ 級相同單極點串接之總 3-dB 頻率為 $f_{3\text{dB}|\text{cascade}} = f_{3\text{dB}|\text{stage}}\sqrt{2^{1/N}-1}$。）

**Original (EN):** D *11.21 Design an amplifier with a low-frequency gain of $1000$ and a 3-dB frequency of $1\,\text{MHz}$. You have available gain stages with a gain of $1000$ but with a dominant high-frequency pole at $20\,\text{kHz}$. Provide a design that employs a number of such stages in cascade, each with negative feedback of an appropriate amount. Use identical stages. Hint: The 3-dB frequency of a cascade of $N$ identical gain stages, each with a 3-dB frequency $f_{3\text{dB}|\text{stage}}$, is given by $f_{3\text{dB}|\text{cascade}} = f_{3\text{dB}|\text{stage}}\sqrt{2^{1/N} - 1}$.

</PracticeCard>

<PracticeCard id="elec-ch11-problem-11-22" title="Problem 11.22｜負回授線性化分段斜率轉換特性" type="exercise" source="Sedra/Smith 8e p.867 (PDF 897), Problem 11.22" topic="負回授特性">

**中文題幹：** 某放大器非線性轉換特性近似如下：(a) $|v_i| < 5\,\text{mV}$ 時 $v_o/v_i = 10^4$；(b) $5\,\text{mV} < |v_i| < 55\,\text{mV}$ 時 $\Delta v_o/\Delta v_i = 10^3$；(c) $|v_i| > 55\,\text{mV}$ 時飽和。求將增益突變（由 $10$ 倍變化）降低為僅 $10\%$ 變化所需的 $\beta$，並求出閉迴路 $v_o$ 對 $v_s$ 轉換特性。

**Original (EN):** D 11.22 A particular amplifier has a nonlinear transfer characteristic that can be approximated as follows: (a) For small input signals, $|v_i| < 5\,\text{mV}$, $v_o/v_i = 10^4$. (b) For intermediate input signals, $5\,\text{mV} < |v_i| < 55\,\text{mV}$, $\Delta v_o/\Delta v_i = 10^3$. (c) For large input signals, $|v_i| > 55\,\text{mV}$, the output saturates. If the amplifier is connected in a negative-feedback loop, find the feedback factor $\beta$ that reduces the factor-of-10 change in gain (occurring at $|v_i| = 5\,\text{mV}$) to only a $10\%$ change. What is the transfer characteristic $v_o$ versus $v_s$ of the amplifier with feedback?

</PracticeCard>

<PracticeCard id="elec-ch11-problem-11-23" title="Problem 11.23｜負回授抑制互補 BJT 隨耦器交越失真死區" type="exercise" source="Sedra/Smith 8e p.867–868 (PDF 897–898), Problem 11.23" topic="負回授特性">

**中文題幹：** Fig. P11.23(a) 互補 BJT 隨耦器具有 Fig. P11.23(b) 的近似轉換特性，在 $-0.7\,\text{V} < v_i < +0.7\,\text{V}$ 間存在零輸出死區（交越失真）。若以增益 $100$ 之差動放大器驅動此隨耦器並將射極輸出負回授至反相端，繪製閉迴路 $v_o$ 對 $v_s$ 特性，並求新死區範圍與死區外增益。

**Original (EN):** *11.23 The complementary BJT follower shown in Fig. P11.23(a) has the approximate transfer characteristic shown in Fig. P11.23(b). Observe that for $-0.7\,\text{V} < v_i < +0.7\,\text{V}$, the output is zero. This "dead band" leads to crossover distortion (see Section 12.3). Consider this follower to be driven by the output of a differential amplifier of gain $100$ whose positive-input terminal is connected to the input signal source $v_s$, and whose negative-input terminal is connected to the emitters of the follower. Sketch the transfer characteristic $v_o$ versus $v_s$ of the resulting feedback amplifier. What are the limits of the dead band, and what are the gains outside the dead band?

![Figure P11.23 互補 BJT 隨耦器與交越失真死區](../assets/images/ch11-fig-p11-23.png)

</PracticeCard>

<PracticeCard id="elec-ch11-problem-11-24" title="Problem 11.24｜Fig. 11.9(a) 有限增益回授電壓放大器" type="exercise" source="Sedra/Smith 8e p.868 (PDF 898), Problem 11.24" topic="回授電壓放大器">

**中文題幹：** Fig. 11.9(a) 之回授電壓放大器運放具無限大輸入電阻、零輸出電阻與有限開迴路增益 $1000\,\text{V/V}$。若 $R_1 = 10\,\text{k}\Omega$，求理想閉迴路增益為 $10$ 所需之 $R_2$。計算 $A\beta$ 與實際 $A_f$。若欲使 $A_f$ 精確等於 $10$，求修正後 $R_2$。

**Original (EN):** D 11.24 For the feedback voltage amplifier of Fig. 11.9(a), let the op amp have an infinite input resistance, a zero output resistance, and a finite open-loop gain of $1000\,\text{V/V}$. If $R_1 = 10\,\text{k}\Omega$, what value should $R_2$ have to obtain an ideal closed-loop gain of $10$? Now, calculate the loop gain $A\beta$ and use it to find the actual value of the closed-loop gain $A_f$. If $A_f$ is to be exactly $10$, what must the value of $R_2$ be?

</PracticeCard>

<PracticeCard id="elec-ch11-problem-11-25" title="Problem 11.25｜串聯–並聯回授電壓放大器（Example 11.4 延伸）" type="exercise" source="Sedra/Smith 8e p.868 (PDF 898), Problem 11.25" topic="回授電壓放大器">

**中文題幹：** 考慮 Example 11.4 分析之 Fig. 11.13(a) 串聯–並聯回授放大器。 (a) 若 $R_1 = 10\,\text{k}\Omega$，求理想閉迴路增益 $10$ 所需的 $R_2$。 (b) 利用 Example 11.4 的 $A\beta$ 表達式，在 $\mu = 1000$、$R_{id} = 100\,\text{k}\Omega$、$r_o = 2\,\text{k}\Omega$、$R_s = 20\,\text{k}\Omega$、$R_L = 10\,\text{k}\Omega$ 下求 $A\beta$ 與 $A_f$。 (c) $\mu$ 須提高多少倍才能使 $A_f$ 誤差在 $1\%$ 以內？

**Original (EN):** VE 11.1 D 11.25 Consider the series-shunt feedback amplifier in Fig. 11.13(a), which is analyzed in Example 11.4. (a) If $R_1 = 10\,\text{k}\Omega$, find the value of $R_2$ that results in an ideal closed-loop gain of $10$. (b) Use the expression for $A\beta$ derived in Example 11.4 to find the value of the loop gain for the case $\mu = 1000$, $R_{id} = 100\,\text{k}\Omega$, $r_o = 2\,\text{k}\Omega$, $R_s = 20\,\text{k}\Omega$, and $R_L = 10\,\text{k}\Omega$. Hence determine the value of the closed-loop gain $A_f$. (c) By what factor must $\mu$ be increased to ensure that $A_f$ is within $1\%$ of the ideal value of $10$?

</PracticeCard>

<PracticeCard id="elec-ch11-problem-11-26" title="Problem 11.26｜兩級 MOS 串聯–並聯回授放大器設計" type="exercise" source="Sedra/Smith 8e p.868 (PDF 898), Problem 11.26" topic="回授電壓放大器">

**中文題幹：** 考慮 Example 11.3 之 Fig. 11.9(b) 串聯–並聯回授放大器。 (a) 若 $R_1 = 1\,\text{k}\Omega$，求理想閉迴路增益 $5\,\text{V/V}$ 所需 $R_2$。 (b) 若 $g_{m1} = g_{m2} = 5\,\text{mA/V}$、$R_{D1} = R_{D2} = 12\,\text{k}\Omega$、$r_o$ 極大，求 $A\beta$ 與 $A_f$。

**Original (EN):** D 11.26 Consider the series-shunt feedback amplifier of Fig. 11.9(b) that is analyzed in Example 11.3. (a) If $R_1 = 1\,\text{k}\Omega$, what value must $R_2$ have to obtain a closed-loop gain whose ideal value is $5\,\text{V/V}$? (b) If $g_{m1} = g_{m2} = 5\,\text{mA/V}$, $R_{D1} = R_{D2} = 12\,\text{k}\Omega$, and the MOSFET's $r_o$ is very large, use the expression for $A\beta$ derived in Example 11.3 to find the value of $A\beta$ and hence determine the closed-loop gain $A_f$.

</PracticeCard>

<PracticeCard id="elec-ch11-problem-11-27" title="Problem 11.27｜以 1-MΩ 電位計實現 5 V/V 回授增益" type="exercise" source="Sedra/Smith 8e p.868 (PDF 898), Problem 11.27" topic="回授電壓放大器">

**中文題幹：** 考慮 Fig. 11.9(c) 之串聯–並聯回授放大器（Exercise 11.5）。假設分壓網路 $(R_1, R_2)$ 由 $1\text{-M}\Omega$ 電位計構成，MOSFET 之 $g_m = 5\,\text{mA/V}$、$r_o$ 極大、$R_D = 12\,\text{k}\Omega$。求使閉迴路增益為 $5\,\text{V/V}$ 所需的 $R_1$。

**Original (EN):** D 11.27 Consider the series-shunt feedback amplifier of Fig. 11.9(c), which was the subject of Exercise 11.5. Assume that the voltage divider ($R_1, R_2$) is implemented with a $1\text{-M}\Omega$ potentiometer. Assume that the MOSFET is biased so that $g_m = 5\,\text{mA/V}$ and $r_o$ is large. Also, $R_D = 12\,\text{k}\Omega$. Find the value of $R_1$ that results in a closed-loop gain of $5\,\text{V/V}$.

</PracticeCard>

<PracticeCard id="elec-ch11-problem-11-28" title="Problem 11.28｜三級 MOSFET 回授三聯體（Feedback Triple）" type="exercise" source="Sedra/Smith 8e p.868–869 (PDF 898–899), Problem 11.28" topic="回授電壓放大器">

**中文題幹：** Fig. P11.28 為稱為「feedback triple」的三級 MOSFET 串聯–並聯回授放大器。三顆 MOSFET 皆偏壓於 $g_m = 4\,\text{mA/V}$（忽略 $r_o$）。 (a) 選取使理想閉迴路增益達 $10\,\text{V/V}$ 之 $R_F$。 (b) 求迴路增益 $A\beta$ 與實際 $A_f$，計算相對理想值百分比誤差並說明如何調整使 $A_f = 10$。

**Original (EN):** D 11.28 Figure P11.28 shows a series-shunt feedback amplifier known as a "feedback triple." All three MOSFETs are biased to operate at $g_m = 4\,\text{mA/V}$. You may neglect their $r_o$'s. (a) Select a value for $R_F$ that results in a closed-loop gain that is ideally $10\,\text{V/V}$. (b) Determine the loop gain $A\beta$ and hence the value of $A_f$. By what percentage does $A_f$ differ from the ideal value you designed for? How can you adjust the circuit to make $A_f$ equal to $10$?

![Figure P11.28 MOSFET 三級回授放大器](../assets/images/ch11-fig-p11-28.png)

</PracticeCard>

<PracticeCard id="elec-ch11-problem-11-29" title="Problem 11.29｜雙級 BJT 串聯–並聯回授放大器分析" type="exercise" source="Sedra/Smith 8e p.869 (PDF 899), Problem 11.29" topic="回授電壓放大器">

**中文題幹：** Fig. P11.29 串聯–並聯回授放大器中，$V_{BE} = 0.7\,\text{V}$、$\beta_1 = \beta_2 = 100$、$R_S = 100\,\Omega$、$R_1 = 1\,\text{k}\Omega$、$R_2 = 10\,\text{k}\Omega$、$R_L = 1\,\text{k}\Omega$，輸入 $V_s$ 無直流成分。 (a) 迴路增益極大時求理想閉迴路增益公式與數值。 (b) 求 $Q_1, Q_2$ 直流射極電流與 $Q_2$ 射極直流電壓。 (c) 計算 $A\beta$。 (d) 計算 $A_f$。

**Original (EN):** *11.29 In the series-shunt feedback amplifier shown in Fig. P11.29, the devices operate with $V_{BE} = 0.7\,\text{V}$ and have $\beta_1 = \beta_2 = 100$. The input signal $V_s$ has a zero dc component. Resistances $R_S = 100\,\Omega$, $R_1 = 1\,\text{k}\Omega$, $R_2 = 10\,\text{k}\Omega$, and $R_L = 1\,\text{k}\Omega$. (a) If the loop gain is large, what do you expect the closed-loop gain to be? Give both an expression and its value. (b) Find the dc emitter current in each of $Q_1$ and $Q_2$. Also, find the dc voltage at the emitter of $Q_2$. (c) Calculate the value of the loop gain $A\beta$. (Hint: Set $V_s = 0$ and break the loop at the base of $Q_1$. Simplify the circuit by eliminating dc sources.) (d) Calculate the value of $A_f$.

![Figure P11.29 雙級 BJT 串聯–並聯回授放大器](../assets/images/ch11-fig-p11-29.png)

</PracticeCard>

<PracticeCard id="elec-ch11-problem-11-30" title="Problem 11.30｜三級 BJT 串聯–並聯回授放大器" type="exercise" source="Sedra/Smith 8e p.869 (PDF 899), Problem 11.30" topic="回授電壓放大器">

**中文題幹：** Fig. P11.30 為串聯–並聯回授放大器（省略偏壓電路）。 (a) 若 $R_E = 50\,\Omega$，求使理想閉迴路增益為 $20\,\text{V/V}$ 的 $R_F$。 (b) 若 $Q_1, Q_2, Q_3$ 分別偏壓於 $0.5\,\text{mA}, 1\,\text{mA}, 5\,\text{mA}$，$\beta = 100$、$r_o$ 極大、$R_{C1} = 2\,\text{k}\Omega$、$R_{C2} = 1\,\text{k}\Omega$，求 $A\beta$ 與 $A_f$。

**Original (EN):** 11.30 Figure P11.30 shows a series-shunt feedback amplifier without details of the bias circuit. (a) If $R_E$ is selected to be $50\,\Omega$, find the value for $R_F$ that results in a closed-loop gain with an ideal value of $20\,\text{V/V}$. (b) If $Q_1$ is biased at $0.5\,\text{mA}$, $Q_2$ at $1\,\text{mA}$, and $Q_3$ at $5\,\text{mA}$, and assuming that the transistors have $\beta = 100$ and large $r_o$, and that $R_{C1} = 2\,\text{k}\Omega$ and $R_{C2} = 1\,\text{k}\Omega$, find the value of the loop gain $A\beta$ and hence of the closed-loop gain $A_f$.

![Figure P11.30 三級 BJT 串聯–並聯回授放大器](../assets/images/ch11-fig-p11-30.png)

</PracticeCard>

<PracticeCard id="elec-ch11-problem-11-31" title="Problem 11.31｜主動負載差動放大器回授設計" type="exercise" source="Sedra/Smith 8e p.869–870 (PDF 899–900), Problem 11.31" topic="回授電壓放大器">

**中文題幹：** Fig. P11.31 電流鏡負載差動放大器以分壓器 $(R_1, R_2)$ 回授（$R_1 + R_2 = 1\,\text{M}\Omega$），所有元件 $|V_{OV}| = 0.2\,\text{V}$、$|V_A| = 10\,\text{V}$。 (a) 求 $A\beta$ 與開迴路增益 $A$。 (b) 求使閉迴路增益精確等於 $5\,\text{V/V}$ 的 $R_1$ 與 $R_2$。

**Original (EN):** D 11.31 The current-mirror-loaded differential amplifier in Fig. P11.31 has a feedback network consisting of the voltage divider ($R_1, R_2$), with $R_1 + R_2 = 1\,\text{M}\Omega$. The devices are sized to operate at $|V_{OV}| = 0.2\,\text{V}$. For all devices, $|V_A| = 10\,\text{V}$. The input signal source has a zero dc component. (a) Find the loop gain $A\beta$ and hence the value of $A$. (b) Find the values of $R_1$ and $R_2$ that result in a closed-loop gain of exactly $5\,\text{V/V}$.

![Figure P11.31 電流鏡負載差動放大器回授電路](../assets/images/ch11-fig-p11-31.png)

</PracticeCard>

<PracticeCard id="elec-ch11-problem-11-32" title="Problem 11.32｜串聯–並聯回授放大器 Af、Rif 與 Rof" type="exercise" source="Sedra/Smith 8e p.870 (PDF 900), Problem 11.32" topic="串聯–並聯回授系統分析">

**中文題幹：** 某串聯–並聯回授放大器之基本放大器輸入與輸出電阻皆為 $2\,\text{k}\Omega$、增益 $A = 2000\,\text{V/V}$，回授因子 $\beta = 0.1\,\text{V/V}$。求 $A_f$、$R_{if}$ 與 $R_{of}$。

**Original (EN):** 11.32 A series-shunt feedback amplifier employs a basic amplifier with input and output resistances each of $2\,\text{k}\Omega$ and gain $A = 2000\,\text{V/V}$. The feedback factor $\beta = 0.1\,\text{V/V}$. Find the gain $A_f$, the input resistance $R_{if}$, and the output resistance $R_{of}$ of the closed-loop amplifier.

</PracticeCard>

<PracticeCard id="elec-ch11-problem-11-33" title="Problem 11.33｜由輸出電阻改變 100 倍求迴路增益" type="exercise" source="Sedra/Smith 8e p.870 (PDF 900), Problem 11.33" topic="串聯–並聯回授系統分析">

**中文題幹：** 某採樣輸出電壓的回授放大器，接上回授前後輸出電阻改變 $100$ 倍。請問有回授時較高或較低？$A\beta$ 為何？若 $R_{of} = 100\,\Omega$，無回授時的 $R_o$ 為何？

**Original (EN):** 11.33 For a particular amplifier connected in a feedback loop in which the output voltage is sampled, measurement of the output resistance before and after the loop is connected shows a change by a factor of $100$. Is the resistance with feedback higher or lower? What is the value of the loop gain $A\beta$? If $R_{of}$ is $100\,\Omega$, what is $R_o$ without feedback?

</PracticeCard>

<PracticeCard id="elec-ch11-problem-11-34" title="Problem 11.34｜單極點開迴路增益下之 Zif(s) 與 Zof(s) 等效電路" type="exercise" source="Sedra/Smith 8e p.870 (PDF 900), Problem 11.34" topic="串聯–並聯回授系統分析">

**中文題幹：** 某串聯–並聯放大器輸入電阻 $R_i$、輸出電阻 $R_o$、開迴路增益 $A(s) = A_0/(1 + s/\omega_H)$ 且 $\beta$ 與頻率無關。利用 Eqs. (11.22) 與 (11.25) 求 $Z_{if}(s)$ 與 $Z_{of}(s)$，並繪出各自等效電路與標示所有元件數值。

**Original (EN):** 11.34 The formulas for $R_{if}$ and $R_{of}$ in Eqs. (11.22) and (11.25), respectively, also apply for the case in which $A$ is a function of frequency. In this case, the resulting impedances $Z_{if}$ and $Z_{of}$ will be functions of frequency. Consider the case of a series-shunt amplifier that has an input resistance $R_i$, an output resistance $R_o$, and open-loop gain $A = A_0/[1 + (s/\omega_H)]$, and a feedback factor $\beta$ that is independent of frequency. Find $Z_{if}$ and $Z_{of}$ and give an equivalent circuit for each, together with the values of all the elements in the equivalent circuits.

</PracticeCard>

<PracticeCard id="elec-ch11-problem-11-35" title="Problem 11.35｜由輸入電阻提升 100 倍求閉迴路增益" type="exercise" source="Sedra/Smith 8e p.870 (PDF 900), Problem 11.35" topic="串聯–並聯回授系統分析">

**中文題幹：** 一採樣電壓之回授放大器，基本放大器增益 $1000\,\text{V/V}$、輸入電阻 $1000\,\Omega$，閉迴路輸入電阻達 $100\,\text{k}\Omega$。求閉迴路增益。若改用其構成單位增益電壓緩衝器，預期輸入電阻為何？

**Original (EN):** 11.35 A feedback amplifier utilizing voltage sampling and employing a basic voltage amplifier with a gain of $1000\,\text{V/V}$ and an input resistance of $1000\,\Omega$ has a closed-loop input resistance of $100\,\text{k}\Omega$. What is the closed-loop gain? If the basic amplifier is used to implement a unity-gain voltage buffer, what input resistance do you expect?

</PracticeCard>

<PracticeCard id="elec-ch11-problem-11-36" title="Problem 11.36｜非反相緩衝器（R1 = ∞, R2 = 0）系統回授分析" type="exercise" source="Sedra/Smith 8e p.870 (PDF 900), Problem 11.36" topic="串聯–並聯回授系統分析">

**中文題幹：** 考慮 Example 11.5 之非反相運放電路當 $R_1 = \infty, R_2 = 0$。 (a) 求 $\beta$ 與理想閉迴路增益。 (b) 修改 Example 11.5 表達式求 $A$ 與 $A\beta$。 (c) 對 $\mu = 10^4$、$R_{id} = 100\,\text{k}\Omega$、$R_s = 10\,\text{k}\Omega$、$r_o = 1\,\text{k}\Omega$、$R_L = 2\,\text{k}\Omega$ 求 $A, A\beta, A_f, R_{\text{in}}, R_{\text{out}}$。

**Original (EN):** 11.36 Consider the noninverting op-amp circuit of Example 11.5 for the case $R_1 = \infty$ and $R_2 = 0$. (a) What is the value of $\beta$, and what is the ideal value of the closed-loop gain? (b) Adapt the expressions found in Example 11.5 to obtain expressions for $A$ and $A\beta$ for this case. (c) For $\mu = 10^4$, $R_{id} = 100\,\text{k}\Omega$, $R_s = 10\,\text{k}\Omega$, $r_o = 1\,\text{k}\Omega$, and $R_L = 2\,\text{k}\Omega$, find $A$, $A\beta$, $A_f$, $R_{\text{in}}$, and $R_{\text{out}}$.

</PracticeCard>

<PracticeCard id="elec-ch11-problem-11-37" title="Problem 11.37｜五電晶體 CMOS 單位增益緩衝器（β = 1）" type="exercise" source="Sedra/Smith 8e p.870–871 (PDF 900–901), Problem 11.37" topic="串聯–並聯回授系統分析">

**中文題幹：** Fig. P11.37 為 $\beta = 1$ 之串聯–並聯放大器。製程 $k'_n = 4k'_p = 400\,\mu\text{A/V}^2$、$|V_t| = 0.35\,\text{V}$、$|V'_A| = 10\,\text{V/}\mu\text{m}$。 (a) 證明回授為負回授。 (b) 在 $Q_2$ 閘極開迴路且 $Q_1, Q_2$ 接地時求各元件直流電流、過驅動電壓與輸出直流電壓。 (c) 求 $g_m, r_o$。 (d) 求 $A$ 與 $R_o$。 (e) 求 $A_f$ 與 $R_{\text{out}}$。 (f) 如何修改電路以得 $5\,\text{V/V}$ 閉迴路增益並求其 $R_{\text{out}}$？

**Original (EN):** SIM D *11.37 Figure P11.37 shows a series-shunt amplifier with a feedback factor $\beta = 1$. The amplifier is designed so that $v_O = 0$ for $v_S = 0$, with small deviations in $v_O$ from $0\,\text{V}$ dc being minimized by the negative-feedback action. The technology utilized has $k'_n = 4k'_p = 400\,\mu\text{A/V}^2$, $|V_t| = 0.35\,\text{V}$, and $|V'_A| = 10\,\text{V/}\mu\text{m}$. (a) Show that the feedback is negative. (b) With the feedback loop opened at the gate of $Q_2$, and the gate terminals of $Q_1$ and $Q_2$ grounded, find the dc current and the overdrive voltage at which each of $Q_1$ to $Q_5$ is operating. Ignore the Early effect. Also find the dc voltage at the output. (c) Find $g_m$ and $r_o$ of each of the five transistors. (d) Find expressions and values of $A$ and $R_o$. Assume that the bias current sources are ideal. (e) Find the gain with feedback, $A_f$, and the output resistance $R_{\text{out}}$. (f) How would you modify the circuit to realize a closed-loop voltage gain of $5\,\text{V/V}$? What is the value of output resistance obtained?

![Figure P11.37 CMOS 串聯–並聯單位增益緩衝器](../assets/images/ch11-fig-p11-37.png)

</PracticeCard>

<PracticeCard id="elec-ch11-problem-11-38" title="Problem 11.38｜Fig. P11.29 之系統串聯–並聯回授分析" type="exercise" source="Sedra/Smith 8e p.871 (PDF 901), Problem 11.38" topic="串聯–並聯回授系統分析">

**中文題幹：** 對 Fig. P11.29 放大器（$V_{BE} = 0.7\,\text{V}$、$\beta_1 = \beta_2 = 100$、$R_S = 100\,\Omega$、$R_1 = 1\,\text{k}\Omega$、$R_2 = 10\,\text{k}\Omega$、$R_L = 1\,\text{k}\Omega$）進行完整系統化回授分析：(a) 理想閉迴路增益；(b) 直流電流與電壓；(c) $A$ 電路與 $A, R_i, R_o$；(d) $\beta$；(e) $A_f, R_{\text{in}}, R_{\text{out}}$ 與相對理想值百分比誤差。

**Original (EN):** *11.38 This problem deals with the series-shunt feedback amplifier of Fig. P11.29 and overlaps somewhat with Problem 11.29. The devices operate with $V_{BE} = 0.7\,\text{V}$ and have $\beta_1 = \beta_2 = 100$. The input signal $V_s$ has a zero dc component. Resistances $R_S = 100\,\Omega$, $R_1 = 1\,\text{k}\Omega$, $R_2 = 10\,\text{k}\Omega$, and $R_L = 1\,\text{k}\Omega$. (a) If the loop gain is large, what do you expect the closed-loop gain to be? (b) Find the dc emitter current in each of $Q_1$ and $Q_2$. Also find the dc voltage at the emitter of $Q_2$. (c) Sketch the $A$ circuit without the dc sources. Derive expressions for $A$, $R_i$, and $R_o$, and find their values. (d) Give an expression for $\beta$ and find its value. (e) Find the closed-loop gain $V_o/V_s$, the input resistance $R_{\text{in}}$, and the output resistance $R_{\text{out}}$. By what percentage does the value of $A_f$ differ from the approximate value found in (a)?

</PracticeCard>

<PracticeCard id="elec-ch11-problem-11-39" title="Problem 11.39｜三級 CMOS 串聯–並聯回授放大器系統分析" type="exercise" source="Sedra/Smith 8e p.871–872 (PDF 901–902), Problem 11.39" topic="串聯–並聯回授系統分析">

**中文題幹：** Fig. P11.39 三顆 MOSFET 皆操作於 $|V_{OV}| = 0.2\,\text{V}$、$|V_t| = 0.5\,\text{V}$、$|V_A| = 10\,\text{V}$，電流源輸出電阻為 $r_o$。 (a) 證明負回授。 (b) 求大迴路增益下近似 $V_o/V_s$。 (c) 求節點 $S_1, G_2, S_3, G_3$ 直流電壓並驗證電流源餘裕。 (d) 求 $A$ 電路與三級增益。 (e) 求 $\beta$。 (f) 求 $A_f$ 與誤差百分比。 (g) 求 $R_{\text{out}}$。

**Original (EN):** *11.39 Figure P11.39 shows a series-shunt amplifier in which the three MOSFETs are sized to operate at $|V_{OV}| = 0.2\,\text{V}$. Let $|V_t| = 0.5\,\text{V}$ and $|V_A| = 10\,\text{V}$. The current sources utilize single transistors and thus have output resistances equal to $r_o$. (a) Show that the feedback is negative. (b) Assuming the loop gain to be large, what do you expect the closed-loop voltage gain $V_o/V_s$ to be approximately? (c) If $V_s$ has a zero dc component, find the dc voltages at nodes $S_1, G_2, S_3$, and $G_3$. Verify that each of the current sources has the minimum required dc voltage across it for proper operation. (d) Find the $A$ circuit. Calculate the gain of each of the three stages and the overall voltage gain, $A$. (e) Find $\beta$. (f) Find $A_f = V_o/V_s$. By what percentage does this value differ from the approximate value obtained in (b)? (g) Find the output resistance $R_{\text{out}}$.

![Figure P11.39 三級 CMOS 串聯–並聯放大器](../assets/images/ch11-fig-p11-39.png)

</PracticeCard>

<PracticeCard id="elec-ch11-problem-11-40" title="Problem 11.40｜Fig. P11.31 完整系統化串聯–並聯分析" type="exercise" source="Sedra/Smith 8e p.872 (PDF 902), Problem 11.40" topic="串聯–並聯回授系統分析">

**中文題幹：** 對 Fig. P11.31 放大器（$R_1 + R_2 = 1\,\text{M}\Omega$、$|V_{OV}| = 0.2\,\text{V}$、$|V_A| = 10\,\text{V}$）： (a) 證明負回授。 (b) 求 $Q_2$ 閘極與輸出直流電壓。 (c) 繪 $A$ 電路並求 $A$。 (d) 選 $R_1, R_2$ 使 $V_o/V_s = 5\,\text{V/V}$。 (e) 求 $R_{\text{out}}$。 (f) 用 $R_{\text{out}}$ 求接 $R_L = 10\,\text{k}\Omega$ 時增益。 (g) 將 $R_L$ 納入 $A$ 電路重算 $A_f$ 並與 (f) 比較。

**Original (EN):** VE 11.2 D *11.40 This problem deals with the series-shunt feedback amplifier of Fig. P11.31. The current-mirror-loaded differential amplifier has a feedback network consisting of the voltage divider with $R_1 + R_2 = 1\,\text{M}\Omega$. The devices are sized to operate at $|V_{OV}| = 0.2\,\text{V}$. For all devices, $|V_A| = 10\,\text{V}$. The input signal source has a zero dc component. (a) Show that the feedback is negative. (b) What do you expect the dc voltage at the gate of $Q_2$ to be? At the output? (c) Find the $A$ circuit. Derive an expression for $A$ and find its value. (d) Select values for $R_1$ and $R_2$ to obtain a closed-loop voltage gain $V_o/V_s = 5\,\text{V/V}$. (e) Find the value of $R_{\text{out}}$. (f) Utilizing the open-circuit closed-loop gain ($5\,\text{V/V}$) and the value of $R_{\text{out}}$ found in (e), find the value of gain obtained when a resistance $R_L = 10\,\text{k}\Omega$ is connected to the output. (g) Redo the analysis of the $A$ circuit including $R_L$ and compare to (f).

</PracticeCard>

<PracticeCard id="elec-ch11-problem-11-41" title="Problem 11.41｜Fig. P11.30 系統化串聯–並聯設計" type="exercise" source="Sedra/Smith 8e p.872–873 (PDF 902–903), Problem 11.41" topic="串聯–並聯回授系統分析">

**中文題幹：** 對 Fig. P11.30 之放大器：(a) 移除直流源繪出 $A$ 與 $\beta$ 電路。 (b) 證明理想閉迴路增益為 $1 + R_F/R_E$。 (c) 選 $R_E = 50\,\Omega$ 求使閉迴路增益約 $20\,\text{V/V}$ 之 $R_F$。 (d) 若 $Q_1, Q_2, Q_3$ 分別偏壓於 $0.5, 1, 5\,\text{mA}$（$\beta = 100$），選 $R_{C1}, R_{C2}$ 使 $Q_1$ 增益約 $-10$、$Q_2$ 約 $-50$。 (e) 求實際 $A_f$。 (f) 計算閉迴路輸入與輸出電阻。

**Original (EN):** D *11.41 Figure P11.30 shows a series-shunt feedback amplifier without details of the bias circuit. (a) Eliminating the dc sources, sketch the $A$ circuit and the circuit for determining $\beta$. (b) Show that the ideal value of the closed-loop voltage gain is given by $A_{f|\text{ideal}} = 1 + R_F/R_E$. (c) If $R_E$ is selected equal to $50\,\Omega$, find $R_F$ that will result in a closed-loop gain of approximately $20\,\text{V/V}$. (d) If $Q_1$ is biased at $0.5\,\text{mA}$, $Q_2$ at $1\,\text{mA}$, and $Q_3$ at $5\,\text{mA}$, and assuming that the transistors have $\beta = 100$, find approximate values for $R_{C1}$ and $R_{C2}$ to obtain gains from the stages of the $A$ circuit as follows: a voltage gain of $Q_1$ of about $-10\,\text{V/V}$ and a voltage gain of $Q_2$ of about $-50\,\text{V/V}$. (e) For your design, what is the closed-loop voltage gain realized? (f) Calculate the input and output resistances of the closed-loop amplifier designed.

</PracticeCard>

<PracticeCard id="elec-ch11-problem-11-42" title="Problem 11.42｜三級方塊圖回授放大器完整十項分析" type="exercise" source="Sedra/Smith 8e p.873 (PDF 903), Problem 11.42" topic="串聯–並聯回授系統分析">

**中文題幹：** Fig. P11.42 三級回授放大器：$A_1$（$82\text{-k}\Omega$ 差動輸入、$20\,\text{V/V}$ 增益、$3.2\text{-k}\Omega$ 輸出）；$A_2$（$5\text{-k}\Omega$ 輸入、$20\,\text{mA/V}$ 轉導、$20\text{-k}\Omega$ 輸出）；$A_3$（$20\text{-k}\Omega$ 輸入、$1\,\text{V/V}$ 增益、$1\text{-k}\Omega$ 輸出）。負載 $1\,\text{k}\Omega$，訊號源 $9\,\text{k}\Omega$。完成 (a) 證明負回授；(b) $R_1 = 20\,\text{k}\Omega$ 時求 $R_2$ 使理想增益 $5\,\text{V/V}$；(c) 等效電路；(d) $A$；(e) $\beta$ 與回授量；(f) $A_f$；(g) $R_{\text{in}}$；(h) $R_{\text{out}}$；(i) 若開迴路主極點 $100\,\text{Hz}$，求閉迴路 $f_H$；(j) $A_1$ 減半時 $A_f$ 百分比變化。

**Original (EN):** D *11.42 Figure P11.42 shows a three-stage feedback amplifier: $A_1$ has an $82\text{-k}\Omega$ differential input resistance, a $20\text{-V/V}$ open-circuit differential voltage gain, and a $3.2\text{-k}\Omega$ output resistance. $A_2$ has a $5\text{-k}\Omega$ input resistance, a $20\text{-mA/V}$ short-circuit transconductance, and a $20\text{-k}\Omega$ output resistance. $A_3$ has a $20\text{-k}\Omega$ input resistance, unity open-circuit voltage gain, and a $1\text{-k}\Omega$ output resistance. The feedback amplifier feeds a $1\text{-k}\Omega$ load resistance and is fed by a signal source with a $9\text{-k}\Omega$ resistance. (a) Show that the feedback is negative. (b) If $R_1 = 20\,\text{k}\Omega$, find the value of $R_2$ that results in a closed-loop gain $V_o/V_s$ that is ideally $5\,\text{V/V}$. (c) Supply the small-signal equivalent circuit. (d) Sketch the $A$ circuit and determine $A$. (e) Find $\beta$ and the amount of feedback. (f) Find the closed-loop gain $A_f = V_o/V_s$. (g) Find $R_{\text{in}}$. (h) Find $R_{\text{out}}$. (i) If $A$ has a dominant pole at $100\,\text{Hz}$, find the closed-loop upper 3-dB frequency. (j) If $A_1$ drops to half its nominal value, what is the percentage change in $A_f$?

![Figure P11.42 三級方塊圖回授放大器](../assets/images/ch11-fig-p11-42.png)

</PracticeCard>

<PracticeCard id="elec-ch11-problem-11-43" title="Problem 11.43｜依輸入／輸出電阻需求辨識回授拓撲" type="exercise" source="Sedra/Smith 8e p.873 (PDF 903), Problem 11.43" topic="其他回授放大器拓撲">

**中文題幹：** 辨識達成下列輸入與輸出電阻變化所需的負回授拓撲： (a) 降低輸入電阻且提高輸出電阻； (b) 同時提高輸入與輸出電阻； (c) 同時降低輸入與輸出電阻。

**Original (EN):** D 11.43 Negative feedback is to be used to modify the characteristics of a particular amplifier for various purposes. Identify the feedback topology to be used if: (a) input resistance is to be lowered and output resistance raised. (b) both input and output resistances are to be raised. (c) both input and output resistances are to be lowered.

</PracticeCard>

<PracticeCard id="elec-ch11-problem-11-44" title="Problem 11.44｜回授轉導放大器 β、Af、Rin 與 Rout" type="exercise" source="Sedra/Smith 8e p.873 (PDF 903), Problem 11.44" topic="其他回授放大器拓撲">

**中文題幹：** 一回授轉導放大器理想閉迴路增益為 $10\,\text{mA/V}$。求所需 $\beta$。若開迴路增益 $1\,\text{A/V}$、輸入電阻 $10\,\text{k}\Omega$、輸出電阻 $100\,\text{k}\Omega$，求實際 $A_f$、輸入電阻與輸出電阻。

**Original (EN):** 11.44 A feedback transconductance amplifier is to have an ideal closed-loop gain of $10\,\text{mA/V}$. Find the required value of $\beta$. If the open-loop transconductance amplifier has a gain of $1\,\text{A/V}$, an input resistance of $10\,\text{k}\Omega$, and an output resistance of $100\,\text{k}\Omega$, find the actual closed-loop gain, the input resistance, and the output resistance of the feedback amplifier.

</PracticeCard>

<PracticeCard id="elec-ch11-problem-11-45" title="Problem 11.45｜運放與 NMOS 組成之回授轉導放大器" type="exercise" source="Sedra/Smith 8e p.873–874 (PDF 903–904), Problem 11.45" topic="其他回授放大器拓撲">

**中文題幹：** Fig. P11.45(a) 為結合運放與 NMOS 之回授轉導放大器。 (a) 令 $\mu = \infty$ 求理想閉迴路增益 $I_o/V_s$。 (b) 求使理想增益達 $10\,\text{mA/V}$ 之 $R_F$。 (c) 依 Fig. P11.45(b) 斷迴路求 $A\beta$ 表達式。 (d) 對 $\mu = 1000$、$g_m = 2\,\text{mA/V}$、$r_o = 20\,\text{k}\Omega$ 求 $A\beta, A, A_f$。

**Original (EN):** 11.45 Figure P11.45(a) shows a feedback transconductance amplifier using an op amp together with an NMOS transistor. The feedback network consists of a resistor $R_F$ that senses the output current $I_o$ and provides a feedback voltage subtracted from $V_s$. (a) Setting $\mu = \infty$, find the ideal closed-loop gain $I_o/V_s$. (b) Find the value of $R_F$ that results in an ideal closed-loop gain of $10\,\text{mA/V}$. (c) Find an expression for the loop gain $A\beta$ by setting $V_s = 0$, breaking the loop, and applying an input test voltage $V_t$, as shown in Fig. P11.45(b). Assume the input resistance of the op amp to be very high. (d) For $\mu = 1000$, and assuming the MOSFET has $g_m = 2\,\text{mA/V}$ and $r_o = 20\,\text{k}\Omega$, find the values of $A\beta$, $A$, and $A_f$.

![Figure P11.45 運放加 NMOS 回授轉導放大器](../assets/images/ch11-fig-p11-45.png)

</PracticeCard>

<PracticeCard id="elec-ch11-problem-11-46" title="Problem 11.46｜兩電晶體並聯–串聯回授電流放大器" type="exercise" source="Sedra/Smith 8e p.874 (PDF 904), Problem 11.46" topic="其他回授放大器拓撲">

**中文題幹：** Fig. P11.46 為回授電流放大器，回授網路含 $R_M$ 與 $R_F$。 (a) 令開迴路增益為 $\infty$ 證明理想閉迴路增益為 $-(1 + R_F/R_M)$；選 $R_F = 1\,\text{k}\Omega$ 求達 $-5\,\text{A/A}$ 所需 $R_M$。 (b) 求 $\beta$。 (c) 斷開 $Q_2$ 閘極求迴路增益 $A\beta$。 (d) 求 $A_f$。 (e) 對 $g_{m1} = g_{m2} = 4\,\text{mA/V}$、$R_D = 10\,\text{k}\Omega$、$R_F = 1\,\text{k}\Omega$ 求使 $A_f = -5\,\text{A/A}$ 之 $R_M$。

**Original (EN):** D 11.46 Figure P11.46 shows a feedback current amplifier. The feedback network consists of the highlighted two-port network comprising $R_M$ and $R_F$. (a) By setting the open-loop gain to $\infty$, show that the ideal closed-loop gain is $-(1 + R_F/R_M)$. Selecting $R_F = 1\,\text{k}\Omega$, find $R_M$ that results in an ideal closed-loop gain of $-5\,\text{A/A}$. (b) Find an expression for $\beta$. (c) Setting $I_s = 0$, break the loop at the gate of $Q_2$ and determine the loop gain $A\beta$. Neglecting $r_o$ of each of $Q_1$ and $Q_2$, show that $A\beta = g_{m1} R_D \dfrac{1}{1 + 1/[g_{m2}(R_M + R_F)]}$. (d) Find an expression for the closed-loop gain $A_f$. (e) For $g_{m1} = g_{m2} = 4\,\text{mA/V}$, $R_D = 10\,\text{k}\Omega$, and $R_F = 1\,\text{k}\Omega$, find the value of $R_M$ that results in a closed-loop gain of $-5\,\text{A/A}$. Compare to (a).

![Figure P11.46 回授電流放大器](../assets/images/ch11-fig-p11-46.png)

</PracticeCard>

<PracticeCard id="elec-ch11-problem-11-47" title="Problem 11.47｜將轉阻放大器輸入與輸出電阻由 1 kΩ 降至 10 Ω" type="exercise" source="Sedra/Smith 8e p.874 (PDF 904), Problem 11.47" topic="其他回授放大器拓撲">

**中文題幹：** 某基本轉阻放大器開迴路增益 $A = V_o/I_s = 100\,\text{V/mA}$、輸入與輸出電阻皆為 $1\,\text{k}\Omega$。欲將兩者同時降至 $10\,\Omega$，需用何種回授拓撲？所需 $\beta$ 與閉迴路增益為何？

**Original (EN):** D 11.47 A basic transresistance amplifier has an open-loop gain $A = V_o/I_s$ of $100\,\text{V/mA}$, an input resistance of $1\,\text{k}\Omega$, and an output resistance of $1\,\text{k}\Omega$. What feedback topology is required to reduce both input and output resistance to $10\,\Omega$? What is the value of $\beta$ required to achieve this? What is the resulting closed-loop gain?

</PracticeCard>

<PracticeCard id="elec-ch11-problem-11-48" title="Problem 11.48｜串聯–串聯回授轉導放大器含負載效應計算" type="exercise" source="Sedra/Smith 8e p.874 (PDF 904), Problem 11.48" topic="串聯–串聯回授轉導放大器">

**中文題幹：** 一串聯–串聯回授放大器之基本轉導放大器短路轉導 $G_m = 0.6\,\text{A/V}$、輸入電阻 $10\,\text{k}\Omega$、輸出電阻 $100\,\text{k}\Omega$；回授網路 $\beta = 200\,\Omega$，開路輸入電阻（埠 1）$200\,\Omega$、（埠 2）$10\,\text{k}\Omega$；訊號源與負載皆為 $10\,\text{k}\Omega$。求 $A_f, R_{\text{in}}, R_{\text{out}}$。

**Original (EN):** 11.48 A series-series feedback amplifier employs a transconductance amplifier having a short-circuit transconductance $G_m$ of $0.6\,\text{A/V}$, input resistance of $10\,\text{k}\Omega$, and output resistance of $100\,\text{k}\Omega$. The feedback network has $\beta = 200\,\Omega$, an input resistance (with port 1 open-circuited) of $200\,\Omega$, and an input resistance (with port 2 open-circuited) of $10\,\text{k}\Omega$. The amplifier operates with a signal source having a resistance of $10\,\text{k}\Omega$ and with a load resistance of $10\,\text{k}\Omega$. Find $A_f$, $R_{\text{in}}$, and $R_{\text{out}}$.

</PracticeCard>

<PracticeCard id="elec-ch11-problem-11-49" title="Problem 11.49｜設計理想 10 mA/V 且 Rout = 5 MΩ 的轉導放大器" type="exercise" source="Sedra/Smith 8e p.875 (PDF 905), Problem 11.49" topic="串聯–串聯回授轉導放大器">

**中文題幹：** Fig. P11.45(a) 中 MOSFET 之 $g_m = 5\,\text{mA/V}$、$r_o = 20\,\text{k}\Omega$。設計 $R_F$ 與 $\mu$ 以得理想閉迴路轉導 $10\,\text{mA/V}$ 與輸出電阻 $R_{\text{out}} = 5\,\text{M}\Omega$，並求實際閉迴路轉導。

**Original (EN):** VE 11.3 D 11.49 The feedback transconductance amplifier in Fig. P11.45(a) uses a differential voltage amplifier with a gain $\mu$ and a very high input resistance, and a MOSFET $Q$ having $g_m = 5\,\text{mA/V}$ and $r_o = 20\,\text{k}\Omega$. Design the circuit to obtain an ideal closed-loop transconductance of $10\,\text{mA/V}$ and an output resistance $R_{\text{out}}$ of $5\,\text{M}\Omega$. What are the values required for $R_F$ and $\mu$? Also, what is the actual value obtained of the closed-loop transconductance?

</PracticeCard>

<PracticeCard id="elec-ch11-problem-11-50" title="Problem 11.50｜由 Q3 射極取輸出的串聯–並聯視角重析 Example 11.8" type="exercise" source="Sedra/Smith 8e p.875 (PDF 905), Problem 11.50" topic="串聯–串聯回授轉導放大器">

**中文題幹：** 重考 Example 11.8 之 Fig. 11.24(a) 電路，此次改從 $Q_3$ 射極取輸出電壓（視為串聯–並聯回授）。 (a) 求 $A_{f|\text{ideal}} = V_{e3}/V_s$ 與 $\beta$ 的表達式及數值。 (b) 若 $A\beta$ 維持 $246.3$，求實際 $V_{e3}/V_s$ 與輸出電阻 $R_{\text{out}}$（忽略 $r_{o3}$）。

**Original (EN):** 11.50 Reconsider the circuit in Fig. 11.24(a), analyzed in Example 11.8, this time with the output voltage taken at the emitter of $Q_3$. In this case the feedback can be considered to be of the series-shunt type. (a) Find expressions for $A_{f|\text{ideal}} = V_{e3}/V_s$ and $\beta$. Also, find the values of both. (b) If the loop gain remains at the value calculated in Example 11.8 (that is, $246.3$), find the actual value realized of the closed-loop voltage gain $V_{e3}/V_s$. Also, find the value of the output resistance $R_{\text{out}}$ measured between the emitter of $Q_3$ and ground. Neglect the effect of $r_{o3}$.

</PracticeCard>

<PracticeCard id="elec-ch11-problem-11-51" title="Problem 11.51｜差動放大器驅動 CS 級之串聯–串聯回授分析" type="exercise" source="Sedra/Smith 8e p.875–876 (PDF 905–906), Problem 11.51" topic="串聯–串聯回授轉導放大器">

**中文題幹：** Fig. P11.51 轉導放大器由差動放大器 $A_1$（$R_{id}, A_1, r_{o1}$）串接共源極 $Q_2$（$g_{m2}, r_{o2}$）構成。完成 (a) 理想 $I_o/V_s$；(b) $\beta$ 與 $\beta$ 電路；(c) 負載效應 $R_{11}, R_{22}$；(d) $A$ 電路；(e) $A$ 表達式與簡化式；(f) $A_f, R_{\text{in}}, R_{\text{out}}$；(g) 代入 $R_F = 200\,\Omega, A_1 = 200, R_{id} = 100\,\text{k}\Omega, g_{m2} = 2\,\text{mA/V}, r_{o2} = 20\,\text{k}\Omega, R_S = R_L = 1\,\text{k}\Omega$ 計算。

**Original (EN):** 11.51 Figure P11.51 shows a feedback transconductance amplifier composed of a differential voltage amplifier $A_1$ ($R_{id}$, $A_1$, $r_{o1}$) in cascade with a common-source MOSFET $Q_2$ ($g_{m2}$, $r_{o2}$). (a) Setting $A = \infty$, find $A_{f|\text{ideal}} = I_o/V_s$. (b) Find $\beta$ and give the $\beta$ circuit. (c) Find the loading effects $R_{11}$ and $R_{22}$. (d) Give the $A$ circuit. (e) Find an expression for $A$ and simplify for $R_{id} \gg (R_S + R_F)$ and $r_{o2} \gg (R_L + R_F)$. (f) Determine $A_f$, $R_{\text{in}}$, and $R_{\text{out}}$. (g) Evaluate for $R_F = 200\,\Omega$, $A_1 = 200\,\text{V/V}$, $R_{id} = 100\,\text{k}\Omega$, $g_{m2} = 2\,\text{mA/V}$, $r_{o2} = 20\,\text{k}\Omega$, and $R_S = R_L = 1\,\text{k}\Omega$.

![Figure P11.51 差動加 CS 串聯–串聯回授放大器](../assets/images/ch11-fig-p11-51.png)

</PracticeCard>
