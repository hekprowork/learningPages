# 第五章 Problems 5.1–5.69

<PracticeProgress :total="69" prefix="elec-ch5-problem-5-" />

> 本頁依 Sedra & Smith《Microelectronic Circuits》第 8 版第五章（MOS Field-Effect Transistors, MOSFETs）章末習題編目，收錄 **69 題**（Problems 5.1–5.69）。題幹以繁體中文重新整理並標註頁碼來源、關鍵參數與裁切電路圖（`Figure P5.x`），不逐字複製教材英文原文。

<PracticeCard id="elec-ch5-problem-5-1" title="Problem 5.1｜MOS 氧化層電容與面積計算" type="homework" source="Sedra/Smith 8e p.293 (PDF 323), Problem 5.1" topic="MOSFET 元件結構與物理">

**題意整理：** 以 MOS 結構製作平板電容（閘極金屬與基板為兩電極），當氧化層厚度 $t_{ox}$ 介於 $1\,\text{nm}$ 至 $10\,\text{nm}$ 時，求每 $1\,\text{pF}$ 電容所需的面積，以及製作 $10\,\text{pF}$ 正方形電容所需的邊長。

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-2" title="Problem 5.2｜通道總電荷計算" type="homework" source="Sedra/Smith 8e p.293 (PDF 323), Problem 5.2" topic="MOSFET 元件結構與物理">

**題意整理：** 某 NMOS 電晶體參數為 $C_{ox} = 25\,\text{fF}/\mu\text{m}^2$、$L = 65\,\text{nm}$、$W = 650\,\text{nm}$，操作在 $v_{OV} = 0.15\,\text{V}$ 與 $v_{DS} = 0\,\text{V}$，求通道內儲存的總電荷量。

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-3" title="Problem 5.3｜轉導參數因次分析" type="homework" source="Sedra/Smith 8e p.293 (PDF 323), Problem 5.3" topic="MOSFET 元件結構與物理">

**題意整理：** 利用因次分析說明製程轉導參數 $k'_n$ 的單位為 $\text{A/V}^2$，並求出元件轉導參數 $k_n$ 的因次。

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-4" title="Problem 5.4｜尺寸與製程微縮對導通電阻之影響" type="homework" source="Sedra/Smith 8e p.293 (PDF 323), Problem 5.4" topic="MOSFET 元件結構與物理">

**題意整理：** 某 NMOS 操作於極小 $v_{DS}$ 並呈現電阻 $r_{DS}$。假設 $\mu_n$ 不變，分別求下列情況下 $r_{DS}$ 的變化倍率：(a) $v_{OV}$ 加倍；(b) 同製程下通道寬度 $W$ 加倍；(c) 同製程下 $W$ 與 $L$ 同時加倍；(d) 換用氧化層厚度 $t_{ox}$、$W$ 與 $L$ 皆減半的先進製程。

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-5" title="Problem 5.5｜可變電阻應用之 NMOS 設計" type="homework" source="Sedra/Smith 8e p.293 (PDF 323), Problem 5.5" topic="MOSFET 元件結構與物理">

**題意整理：** 某製程 NMOS 參數為 $k'_n = 511\,\mu\text{A/V}^2$、$V_t = 0.4\,\text{V}$、最小通道長度 $L_{\min} = 0.13\,\mu\text{m}$、最大允許電壓 $1.3\,\text{V}$。將其操作於小 $v_{DS}$ 作為 $250\,\Omega$ 至 $1\,\text{k}\Omega$ 的可變電阻，求所需的控制電壓 $v_{GS}$ 範圍與最小化元件尺寸時的寬度 $W$。

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-6" title="Problem 5.6｜小訊號三極區特性曲線與阻值" type="homework" source="Sedra/Smith 8e p.293 (PDF 323), Problem 5.6" topic="MOSFET 元件結構與物理">

**題意整理：** 某 NMOS 參數為 $k_n = 10\,\text{mA/V}^2$、$V_{tn} = 0.4\,\text{V}$。當 $v_{DS}$ 在 $0$ 至 $50\,\text{mV}$ 範圍內，分別繪出 $v_{GS} = 0.4, 0.6, 0.8, 1.0, 1.2\,\text{V}$ 時的 $i_D\text{–}v_{DS}$ 曲線，並計算這五種偏壓下對應的 $r_{DS}$。

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-7" title="Problem 5.7｜65-nm 最小導通電阻寬度設計" type="homework" source="Sedra/Smith 8e p.293 (PDF 323), Problem 5.7" topic="MOSFET 元件結構與物理">

**題意整理：** 某 NMOS 製程的 $t_{ox} = 1.4\,\text{nm}$、$L_{\min} = 65\,\text{nm}$、$k'_n = 540\,\mu\text{A/V}^2$、$V_t = 0.35\,\text{V}$。當元件採最小通道長度操作於小 $v_{DS}$ 三極區且 $v_{GS}$ 範圍為 $0$ 至 $+1.0\,\text{V}$ 時，若要求最小可得電阻為 $100\,\Omega$，求所需寬度 $W$。

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-8" title="Problem 5.8｜三極區增量電阻推導" type="homework" source="Sedra/Smith 8e p.293 (PDF 323), Problem 5.8" topic="MOSFET 元件結構與物理">

**題意整理：** 考慮 NMOS 在固定過驅動電壓 $V_{OV}$ 下操作於三極區，推導增量電阻 $r_{ds} \equiv 1 / (\partial i_D / \partial v_{DS})\big|_{v_{DS}=V_{DS}}$ 的表示式，並分別以 $k_n$ 與 $V_{OV}$ 表示 $V_{DS} = 0, 0.2V_{OV}, 0.5V_{OV}, 0.8V_{OV}, V_{OV}$ 時的 $r_{ds}$。

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-9" title="Problem 5.9｜飽和區轉折點與飽和電流" type="homework" source="Sedra/Smith 8e p.293 (PDF 323), Problem 5.9" topic="MOSFET 元件結構與物理">

**題意整理：** 某 NMOS 參數為 $k_n = 5\,\text{mA/V}^2$、$V_t = 0.4\,\text{V}$，操作在 $v_{GS} = 0.6\,\text{V}$。求進入飽和區的 $v_{DS}$ 臨界值以及飽和區的汲極電流 $i_D$。

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-10" title="Problem 5.10｜0.18-μm CMOS 製程與操作點計算" type="homework" source="Sedra/Smith 8e p.293 (PDF 323), Problem 5.10" topic="MOSFET 元件結構與物理">

**題意整理：** 某 CMOS 製程參數為 $L_{\min} = 0.18\,\mu\text{m}$、$t_{ox} = 4\,\text{nm}$、$\mu_n = 450\,\text{cm}^2/\text{V}\cdot\text{s}$、$V_t = 0.5\,\text{V}$。(a) 求 $C_{ox}$ 與 $k'_n$。(b) 若 NMOS 尺寸為 $W/L = 2.4\,\mu\text{m}/0.18\,\mu\text{m}$，欲操作於飽和區且 $i_D = 0.1\,\text{mA}$，求所需的 $v_{OV}$、$v_{GS}$ 與 $v_{DS\min}$。(c) 承 (b)，欲在極小 $v_{DS}$ 下作為 $500\,\Omega$ 電阻，求所需的 $v_{OV}$ 與 $v_{GS}$。

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-11" title="Problem 5.11｜PMOS 基本飽和與三極區操作" type="homework" source="Sedra/Smith 8e p.294 (PDF 324), Problem 5.11" topic="MOSFET 元件結構與物理">

**題意整理：** 某 PMOS 的 $V_{tp} = -0.5\,\text{V}$，源極接地。(a) 欲使 $|v_{OV}| = 0.4\,\text{V}$，閘極電壓應為何？(b) 承 (a)，維持飽和區時汲極允許的最高電壓為何？(c) 若 (b) 的汲極電流為 $0.2\,\text{mA}$，求 $v_D = -20\,\text{mV}$ 與 $v_D = -2\,\text{V}$ 時的電流。

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-12" title="Problem 5.12｜NMOS 與 PMOS 等電流寬度比" type="homework" source="Sedra/Smith 8e p.294 (PDF 324), Problem 5.12" topic="MOSFET 元件結構與物理">

**題意整理：** 已知 $\mu_p = 0.25\mu_n$。若 NMOS 與 PMOS 具有相同通道長度，並在相同過驅動電壓大小下於飽和區提供相等汲極電流，兩者的相對通道寬度應如何配置？

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-13" title="Problem 5.13｜MOS 開關導通電阻與互補尺寸" type="homework" source="Sedra/Smith 8e p.294 (PDF 324), Problem 5.13" topic="MOSFET 元件結構與物理">

**題意整理：** 某 NMOS 參數為 $k'_n = 400\,\mu\text{A/V}^2$、$V_t = 0.5\,\text{V}$、$W/L = 20$，用作小 $v_{DS}$ 開關且 $v_{GS}$ 範圍為 $0$ 至 $1.8\,\text{V}$。求 $v_{GS} = 1.8\,\text{V}$、$i_D = 0.2\,\text{mA}$ 時的導通電阻 $r_{DS}$ 與閉合壓降 $v_{DS}$；若 $\mu_p \simeq 0.25\mu_n$，求等效 PMOS 開關所需的 $W/L$。

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-14" title="Problem 5.14｜不同偏壓條件下汲極電流判斷" type="homework" source="Sedra/Smith 8e p.294 (PDF 324), Problem 5.14" topic="MOSFET 元件結構與物理">

**題意整理：** 某 NMOS 的 $t_{ox} = 4\,\text{nm}$、$\mu_n = 450\,\text{cm}^2/\text{V}\cdot\text{s}$、$V_t = 0.5\,\text{V}$、$W/L = 10$。分別計算下列條件下的汲極電流：(a) $v_{GS} = 1.8\,\text{V}, v_{DS} = 1\,\text{V}$；(b) $v_{GS} = 0.7\,\text{V}, v_{DS} = 1.5\,\text{V}$；(c) $v_{GS} = 1.8\,\text{V}, v_{DS} = 0.1\,\text{V}$；(d) $v_{GS} = v_{DS} = 1.8\,\text{V}$。

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-15" title="Problem 5.15｜無因次通用特性曲線證明" type="homework" source="Sedra/Smith 8e p.294 (PDF 324), Problem 5.15" topic="MOSFET 電流-電壓特性">

**題意整理：** 忽略通道長度調變（$\lambda = 0$），證明將 $i_D / k_n$ 對 $v_{DS}$ 與對 $v_{OV}$（$v_{DS} \ge v_{OV}$）作圖可得與製程及元件無關的通用曲線，並說明如何改寫變數套用至 PMOS，同時求出 $v_{DS}=0$ 與 $v_{OV}=V_{OV}$ 處的斜率。

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-16" title="Problem 5.16｜三極區電阻調整與寬度加倍" type="homework" source="Sedra/Smith 8e p.294 (PDF 324), Problem 5.16" topic="MOSFET 電流-電壓特性">

**題意整理：** 某 NMOS 的 $V_t = 0.5\,\text{V}$，操作於小 $v_{DS}$ 三極區且在 $v_{GS} = 0.7\,\text{V}$ 時呈現 $r_{DS} = 1\,\text{k}\Omega$。欲得 $r_{DS} = 200\,\Omega$ 需將 $v_{GS}$ 調為多少？若通道寬度 $W$ 加倍，對應的電阻值各變為何？

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-17" title="Problem 5.17｜指定飽和電流求偏壓" type="homework" source="Sedra/Smith 8e p.294 (PDF 324), Problem 5.17" topic="MOSFET 電流-電壓特性">

**題意整理：** 某 MOSFET 參數為 $V_{tn} = 0.4\,\text{V}$、$k'_n(W/L) = 2\,\text{mA/V}^2$，操作於飽和區。分別求 $i_D = 50\,\mu\text{A}$ 與 $i_D = 200\,\mu\text{A}$ 時所需的 $v_{GS}$ 與最小允許 $v_{DS}$。

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-18" title="Problem 5.18｜由兩組量測值反推元件參數" type="homework" source="Sedra/Smith 8e p.294 (PDF 324), Problem 5.18" topic="MOSFET 電流-電壓特性">

**題意整理：** 實測某 NMOS 在 $v_{GS} = v_{DS} = 1\,\text{V}$ 時 $i_D = 360\,\mu\text{A}$，在 $v_{GS} = v_{DS} = 0.8\,\text{V}$ 時 $i_D = 160\,\mu\text{A}$，反推 $k_n$ 與 $V_t$。

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-19" title="Problem 5.19｜二極體接法元件寬度設計" type="homework" source="Sedra/Smith 8e p.294 (PDF 324), Problem 5.19" topic="MOSFET 電流-電壓特性">

**題意整理：** 某製程的 $k'_n = 400\,\mu\text{A/V}^2$、$V_t = 0.5\,\text{V}$、最小長度 $0.18\,\mu\text{m}$。當 $v_{GS} = v_{DS} = V_{\text{supply}} = 1.8\,\text{V}$ 時要求 $i_D = 2\,\text{mA}$，求所需的通道寬度 $W$。

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-20" title="Problem 5.20｜線性區量測與夾止條件計算" type="homework" source="Sedra/Smith 8e p.294 (PDF 324), Problem 5.20" topic="MOSFET 電流-電壓特性">

**題意整理：** 某 NMOS 在 $v_{DS} = 50\,\text{mV}$ 線性區下，$v_{GS} = 0.8\,\text{V}$ 時電流為 $50\,\mu\text{A}$，$v_{GS} = 1.2\,\text{V}$ 時為 $100\,\mu\text{A}$。求等效 $V_t$；若 $k'_n = 500\,\mu\text{A/V}^2$，求 $W/L$、$v_{GS}=1\,\text{V}$ 且 $v_{DS}=0.2\,\text{V}$ 時的電流，以及 $v_{GS}=1\,\text{V}$ 時進入夾止的 $v_{DS}$ 與對應電流。

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-21" title="Problem 5.21｜維持連續通道之最大汲極電壓" type="homework" source="Sedra/Smith 8e p.294 (PDF 324), Problem 5.21" topic="MOSFET 電流-電壓特性">

**題意整理：** 某 NMOS 的 $V_t = 0.5\,\text{V}$，操作於 $v_{GS} \in [1.0\,\text{V}, 1.8\,\text{V}]$，求通道維持連續（尚未夾止）的最大 $v_{DS}$。

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-22" title="Problem 5.22｜線性電阻範圍與尺寸減半比較" type="homework" source="Sedra/Smith 8e p.294–295 (PDF 324–325), Problem 5.22" topic="MOSFET 電流-電壓特性">

**題意整理：** 某 NMOS 的 $W = 20\,\mu\text{m}$、$L = 1\,\mu\text{m}$、$k'_n = 100\,\mu\text{A/V}^2$、$V_t = 0.8\,\text{V}$，於極小 $v_{DS}$ 且 $v_{GS}$ 介於 $1.0\,\text{V}$ 至 $4.8\,\text{V}$ 下作為線性電阻。求可得電阻範圍，並分別求 (a) $W$ 減半、(b) $L$ 減半、(c) $W$ 與 $L$ 同時減半時的電阻範圍。

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-23" title="Problem 5.23｜二極體接法 MOSFET 特性推導" type="homework" source="Sedra/Smith 8e p.295 (PDF 325), Problem 5.23" topic="MOSFET 電流-電壓特性">

**題意整理：** 針對 Fig. P5.23 的 NMOS 與 PMOS 二極體接法雙端元件，證明 (a) $i\text{–}v$ 關係為 $i = \frac{1}{2}k'(W/L)(v - |V_t|)^2$；(b) 當操作點為 $v = |V_t| + V_{OV}$ 時，增量電阻 $r = 1 / [k'(W/L)V_{OV}]$。

![Figure P5.23 二極體接法 MOSFET](../assets/images/ch5-fig-p5-23.png)

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-24" title="Problem 5.24｜源極掃描電壓之電流曲線" type="homework" source="Sedra/Smith 8e p.295 (PDF 325), Problem 5.24" topic="MOSFET 電流-電壓特性">

**題意整理：** 針對 Fig. P5.24 電路，當 $v_S$ 由 $0$ 變至 $V_{DD}$ 時，繪製並標註汲極電流 $i_D$ 對 $v_S$ 的特性曲線。

![Figure P5.24 源極掃描電路](../assets/images/ch5-fig-p5-24.png)

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-25" title="Problem 5.25｜二極體接法電流驅動曲線" type="homework" source="Sedra/Smith 8e p.295 (PDF 325), Problem 5.25" topic="MOSFET 電流-電壓特性">

**題意整理：** 針對 Fig. P5.25 電路，以 $i_D$ 表示 $v_{DS}$，並繪製且清楚標註 $v_{DS}$ 對 $i_D$ 的關係圖。

![Figure P5.25 電流驅動二極體接法](../assets/images/ch5-fig-p5-25.png)

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-26" title="Problem 5.26｜十組 NMOS 端點電壓與操作區判斷" type="homework" source="Sedra/Smith 8e p.295–296 (PDF 325–326), Problem 5.26" topic="MOSFET 電流-電壓特性">

**題意整理：** 已知某 NMOS 的 $V_t = 1\,\text{V}$。依據課本 p.295 表格所列 10 組端點電壓 $(V_S, V_G, V_D)$（情況 a–j），若遇 $v_{DS} < 0$ 則對調源極與汲極後，計算每組的 $V_{GS}$、$V_{OV}$、$V_{DS}$ 並判斷操作區。

![Table P5.26](../assets/images/ch5-table-p5-26.png)

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-27" title="Problem 5.27｜閘極掃描轉移曲線" type="homework" source="Sedra/Smith 8e p.296 (PDF 326), Problem 5.27" topic="MOSFET 電流-電壓特性">

**題意整理：** Fig. P5.27 的 NMOS 參數為 $V_t = 0.5\,\text{V}$、$k_n = 2\,\text{mA/V}^2$。當 $v_G$ 在 $0$ 至 $+1.8\,\text{V}$ 範圍變化時，繪製 $i_D$ 對 $v_G$ 曲線並寫出各區段的數學式。

![Figure P5.27 閘極掃描電路](../assets/images/ch5-fig-p5-27.png)

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-28" title="Problem 5.28｜元件失配對汲極電流誤差影響" type="homework" source="Sedra/Smith 8e p.296 (PDF 326), Problem 5.28" topic="MOSFET 電流-電壓特性">

**題意整理：** Fig. P5.28 顯示兩顆操作於相同 $V_{GS}$ 與 $V_{DS}$ 飽和區的 NMOS。(a) 若兩者僅在 $W/L$ 上有最高 $2\%$ 失配，求汲極電流最大失配百分比。(b) 若僅在 $V_t$（標稱 $0.5\,\text{V}$）上有最高 $10\,\text{mV}$ 失配，求汲極電流最大失配百分比。

![Figure P5.28 並聯 NMOS 失配電路](../assets/images/ch5-fig-p5-28.png)

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-29" title="Problem 5.29｜輸出電阻與 Early 電壓反推" type="homework" source="Sedra/Smith 8e p.296 (PDF 326), Problem 5.29" topic="MOSFET 電流-電壓特性">

**題意整理：** 某 MOSFET 在固定 $v_{GS}$ 下操作於飽和區，$v_{DS} = 1\,\text{V}$ 時 $i_D = 200\,\mu\text{A}$，$v_{DS} = 1.5\,\text{V}$ 時 $i_D = 205\,\mu\text{A}$。求 $r_o$、$V_A$ 與 $\lambda$。

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-30" title="Problem 5.30｜不同偏壓電流之輸出電阻" type="homework" source="Sedra/Smith 8e p.296 (PDF 326), Problem 5.30" topic="MOSFET 電流-電壓特性">

**題意整理：** 某 MOSFET 的 $V_A = 10\,\text{V}$。分別求操作於 $10\,\mu\text{A}$ 與 $100\,\mu\text{A}$ 時的輸出電阻 $r_o$，以及兩種情況下 $v_{DS}$ 變動 $1\,\text{V}$ 造成的汲極電流變化百分比。

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-31" title="Problem 5.31｜提高輸出電阻之元件尺寸調整" type="homework" source="Sedra/Smith 8e p.296 (PDF 326), Problem 5.31" topic="MOSFET 電流-電壓特性">

**題意整理：** 某 IC 設計採用標準長度 $L = 0.18\,\mu\text{m}$、$W/L = 10$ 的 NMOS，在 $100\,\mu\text{A}$ 下輸出電阻僅 $20\,\text{k}\Omega$（約為需求的 $1/5$）。說明需如何調整尺寸以解決問題，並求新的 $L$、$W$、$W/L$ 與前後兩者的 $V_A$。

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-32" title="Problem 5.32｜通道長度調變造成之電流變化" type="homework" source="Sedra/Smith 8e p.296 (PDF 326), Problem 5.32" topic="MOSFET 電流-電壓特性">

**題意整理：** 某 NMOS 製程在 $L_{\min} = 0.2\,\mu\text{m}$ 時 $\lambda = 0.5\,\text{V}^{-1}$。若 $L = 1.0\,\mu\text{m}$ 的元件在 $v_{DS} = 1\,\text{V}$ 時飽和電流為 $100\,\mu\text{A}$，求 $v_{DS}$ 升至 $2\,\text{V}$ 時的汲極電流與變化百分比，並說明如何將此變化百分比減半。

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-33" title="Problem 5.33｜0.18-μm NMOS 考慮 Early 效應分析" type="homework" source="Sedra/Smith 8e p.296 (PDF 326), Problem 5.33" topic="MOSFET 電流-電壓特性">

**題意整理：** 某 $0.18\,\mu\text{m}$ 製程 NMOS 參數為 $k'_n = 400\,\mu\text{A/V}^2$、$V'_A = 5\,\text{V}/\mu\text{m}$、$L = 0.54\,\mu\text{m}$、$W = 5.4\,\mu\text{m}$。求 $V_A$ 與 $\lambda$；在 $V_{OV} = 0.25\,\text{V}$、$v_{DS} = 1\,\text{V}$ 下求 $i_D$ 與 $r_o$，以及 $v_{DS}$ 增加 $0.5\,\text{V}$ 時的 $\Delta i_D$。

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-34" title="Problem 5.34｜尺寸與過驅動電壓對輸出電阻倍率" type="homework" source="Sedra/Smith 8e p.296 (PDF 326), Problem 5.34" topic="MOSFET 電流-電壓特性">

**題意整理：** 若將某 NMOS 的通道寬度 $W$ 與長度 $L$ 同時放大為 4 倍，且將過驅動電壓 $V_{OV}$ 減半，求其輸出電阻 $r_o$ 的變化倍率。

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-35" title="Problem 5.35｜不同汲極電壓下電流匹配設計" type="homework" source="Sedra/Smith 8e p.296 (PDF 326), Problem 5.35" topic="MOSFET 電流-電壓特性">

**題意整理：** 參考 Fig. P5.28，兩顆電晶體完全匹配，但將 $Q_1$ 汲極直流電壓降至 $+1\,\text{V}$。若要求兩汲極電流誤差不超過 $5\%$，求所需的最小 $V_A$；若 $V'_A = 10\,\text{V}/\mu\text{m}$，求最小通道長度 $L$。

![Figure P5.28](../assets/images/ch5-fig-p5-28.png)

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-36" title="Problem 5.36｜NMOS 輸出電阻參數表填空" type="homework" source="Sedra/Smith 8e p.296 (PDF 326), Problem 5.36" topic="MOSFET 電流-電壓特性">

**題意整理：** 依據課本 p.296 表格所提供的部分參數（MOS 1–4 的 $\lambda, V_A, I_D, r_o$），補齊所有空白欄位。

![Table P5.36](../assets/images/ch5-table-p5-36.png)

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-37" title="Problem 5.37｜PMOS 含 Early 效應汲極電流" type="homework" source="Sedra/Smith 8e p.297 (PDF 327), Problem 5.37" topic="MOSFET 電流-電壓特性">

**題意整理：** 某 PMOS 的 $k'_p(W/L) = 100\,\mu\text{A/V}^2$、$V_t = -0.5\,\text{V}$、$\lambda = -0.1\,\text{V}^{-1}$，閘極接地、源極接 $+1\,\text{V}$。分別求 $v_D = +0.8, +0.6, +0.5, 0, -1\,\text{V}$ 時的汲極電流。

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-38" title="Problem 5.38｜PMOS 各物理量正負號判別" type="homework" source="Sedra/Smith 8e p.297 (PDF 327), Problem 5.38" topic="MOSFET 電流-電壓特性">

**題意整理：** 某 PMOS 的 $|V_t| = 0.4\,\text{V}$、$|V_A| = 4\,\text{V}$，操作於飽和區且 $|v_{GS}| = 1\,\text{V}$、$|v_{DS}| = 1.6\,\text{V}$、$i_D = 2\,\text{mA}$。寫出含正確正負號的 $v_{GS}, v_{SG}, v_{DS}, v_{SD}, V_t, V_A, \lambda$ 與 $k'_p(W/L)$。

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-39" title="Problem 5.39｜六組 PMOS 端點電壓與操作區判斷" type="homework" source="Sedra/Smith 8e p.297 (PDF 327), Problem 5.39" topic="MOSFET 電流-電壓特性">

**題意整理：** 已知某 PMOS 的 $V_{tp} = -1\,\text{V}$。依據課本 p.297 表格所列 6 組端點電壓 $(V_S, V_G, V_D)$（情況 a–f），求每組的 $V_{SG}$、$|V_{OV}|$、$V_{SD}$ 並判斷操作區。

![Table P5.39](../assets/images/ch5-table-p5-39.png)

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-40" title="Problem 5.40｜PMOS 操作模式轉折閘壓" type="homework" source="Sedra/Smith 8e p.297 (PDF 327), Problem 5.40" topic="MOSFET 電流-電壓特性">

**題意整理：** Fig. P5.40 的 PMOS 參數為 $V_{tp} = -0.4\,\text{V}$。當閘極電壓 $v_G$ 由 $+2\,\text{V}$ 掃描至 $0\,\text{V}$ 時元件會依序經過三種操作區，求出切換操作模式的兩個 $v_G$ 臨界值。（對應影片例題 VE 5.1）

![Figure P5.40 PMOS 閘壓掃描電路](../assets/images/ch5-fig-p5-40.png)

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-41" title="Problem 5.41｜四組未知 MOSFET 參數與類型鑑別" type="homework" source="Sedra/Smith 8e p.297–298 (PDF 327–328), Problem 5.41" topic="MOSFET 電流-電壓特性">

**題意整理：** 依據課本 p.298 表格中四顆未知類型（NMOS 或 PMOS）電晶體的兩組量測資料（假設 $\lambda = 0$），判別每顆元件類型與操作區，並反推 $\mu C_{ox}W/L$（單位 $\mu\text{A/V}^2$）與 $V_t$。

![Table P5.41](../assets/images/ch5-table-p5-41.png)

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-42" title="Problem 5.42｜四組單電晶體偏壓節點與串聯電阻極限" type="homework" source="Sedra/Smith 8e p.297–298 (PDF 327–328), Problem 5.42" topic="MOSFET 電流-電壓特性">

**題意整理：** Fig. P5.42 中四顆電晶體皆具有相同的 $|V_t|, k', W/L$ 且 $\lambda = 0$，操作於飽和區 $I_D = I$、$|V_{GS}| = |V_{DS}| = 1\,\text{V}$。求 $V_1, V_2, V_3, V_4$；並於 $|V_t| = 0.5\,\text{V}$、$I = 0.1\,\text{mA}$ 時求汲極與源極可串入的最大電阻值。

![Figure P5.42 (a)(b) 偏壓電路](../assets/images/ch5-fig-p5-42a.png)

![Figure P5.42 (c)(d) 偏壓電路](../assets/images/ch5-fig-p5-42b.png)

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-43" title="Problem 5.43｜含源極電阻之 NMOS 直流偏壓設計" type="homework" source="Sedra/Smith 8e p.298 (PDF 328), Problem 5.43" topic="MOSFET 直流電路分析">

**題意整理：** 設計 Fig. P5.43 電路使其汲極電流為 $0.1\,\text{mA}$、汲極電壓為 $+0.2\,\text{V}$。已知 MOSFET 參數為 $V_t = 0.2\,\text{V}$、$\mu_n C_{ox} = 400\,\mu\text{A/V}^2$、$L = 0.5\,\mu\text{m}$、$W = 4\,\mu\text{m}$、$\lambda = 0$，求所需的 $R_S$ 與 $R_D$。（對應影片例題 VE 5.2）

![Figure P5.43 含源極電阻 NMOS 電路](../assets/images/ch5-fig-p5-43.png)

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-44" title="Problem 5.44｜由節點電壓反推偏壓電阻" type="homework" source="Sedra/Smith 8e p.298 (PDF 328), Problem 5.44" topic="MOSFET 直流電路分析">

**題意整理：** Fig. P5.43 的 NMOS 參數為 $V_t = 0.4\,\text{V}$、$k_n = 4\,\text{mA/V}^2$。實測源極與汲極電壓分別為 $-0.55\,\text{V}$ 與 $+0.1\,\text{V}$。求汲極電流 $I_D$、電阻 $R_D$ 與 $R_S$，以及維持 $I_D$ 不變時允許的最大 $R_D$。

![Figure P5.43](../assets/images/ch5-fig-p5-43.png)

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-45" title="Problem 5.45｜兩電晶體直流偏壓與寬度設計" type="homework" source="Sedra/Smith 8e p.298 (PDF 328), Problem 5.45" topic="MOSFET 直流電路分析">

**題意整理：** 參考 Fig. E5.10，設 $Q_1$ 與 $Q_2$ 僅通道寬度不同，$V_t = 0.5\,\text{V}$、$k'_n = 0.4\,\text{mA/V}^2$、$L_1 = L_2 = 0.36\,\mu\text{m}$、$W_1 = 1.8\,\mu\text{m}$、$\lambda = 0$。(a) 求使 $Q_1$ 電流為 $100\,\mu\text{A}$ 所需的 $R$。(b) 求使 $Q_2$ 在飽和區邊緣導通 $0.5\,\text{mA}$ 所需的 $W_2$ 與 $R_2$。

![Figure E5.10](../assets/images/ch5-fig-e5-10.png)

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-46" title="Problem 5.46｜飽和區邊緣條件證明" type="homework" source="Sedra/Smith 8e p.298–299 (PDF 328–329), Problem 5.46" topic="MOSFET 直流電路分析">

**題意整理：** Fig. P5.46 的電晶體參數為 $k'_n = 0.5\,\text{mA/V}^2$、$V_t = 0.4\,\text{V}$、$\lambda = 0$。證明元件操作於飽和區邊緣的條件為 $(W/L)R_D = 2.5\,\text{k}\Omega$。

![Figure P5.46 NMOS 單電阻偏壓電路](../assets/images/ch5-fig-p5-46.png)

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-47" title="Problem 5.47｜飽和邊緣汲極電阻計算" type="homework" source="Sedra/Smith 8e p.299 (PDF 329), Problem 5.47" topic="MOSFET 直流電路分析">

**題意整理：** 承 Fig. P5.46，欲使電晶體在 $I_D = 50\,\mu\text{A}$ 下操作於飽和區邊緣，已知 $V_t = 0.4\,\text{V}$，求所需的 $R_D$。

![Figure P5.46](../assets/images/ch5-fig-p5-46.png)

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-48" title="Problem 5.48｜PMOS 單電阻偏壓設計" type="homework" source="Sedra/Smith 8e p.299 (PDF 329), Problem 5.48" topic="MOSFET 直流電路分析">

**題意整理：** Fig. P5.48 的 PMOS 參數為 $V_t = -0.5\,\text{V}$、$\mu_p C_{ox} = 100\,\mu\text{A/V}^2$、$L = 0.18\,\mu\text{m}$、$\lambda = 0$。求使 $I_D = 160\,\mu\text{A}$ 且 $V_D = 0.8\,\text{V}$ 所需的 $W$ 與 $R$。

![Figure P5.48 PMOS 偏壓電路](../assets/images/ch5-fig-p5-48.png)

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-49" title="Problem 5.49｜雙疊 NMOS 偏壓寬度與電阻設計" type="homework" source="Sedra/Smith 8e p.299 (PDF 329), Problem 5.49" topic="MOSFET 直流電路分析">

**題意整理：** Fig. P5.49 的兩顆 NMOS 參數為 $V_t = 0.4\,\text{V}$、$\mu_n C_{ox} = 400\,\mu\text{A/V}^2$、$\lambda = 0$、$L_1 = L_2 = 0.18\,\mu\text{m}$。求滿足圖示電壓與電流所需的 $W_1, W_2$ 與 $R$。（對應影片例題 VE 5.3）

![Figure P5.49 雙疊 NMOS 電路](../assets/images/ch5-fig-p5-49.png)

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-50" title="Problem 5.50｜三疊 NMOS 偏壓寬度設計" type="homework" source="Sedra/Smith 8e p.299 (PDF 329), Problem 5.50" topic="MOSFET 直流電路分析">

**題意整理：** Fig. P5.50 的三顆 NMOS 參數為 $V_t = 0.5\,\text{V}$、$\mu_n C_{ox} = 200\,\mu\text{A/V}^2$、$\lambda = 0$、$L_1 = L_2 = L_3 = 0.5\,\mu\text{m}$。求滿足圖示節點電壓與電流條件的 $W_1, W_2, W_3$。

![Figure P5.50 三疊 NMOS 電路](../assets/images/ch5-fig-p5-50.png)

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-51" title="Problem 5.51｜元件參數漂移對直流工作點影響" type="homework" source="Sedra/Smith 8e p.299 (PDF 329), Problem 5.51" topic="MOSFET 直流電路分析">

**題意整理：** 參考 Fig. 5.24(a) 與 Example 5.6（原設計 $V_t = 1\,\text{V}, k'_n(W/L) = 1\,\text{mA/V}^2$ 時 $I_D = 0.5\,\text{mA}, V_D = +7\,\text{V}$）。若更換為 $V_t = 1.5\,\text{V}$、$k'_n(W/L) = 1.5\,\text{mA/V}^2$ 的元件，求新的 $I_D$ 與 $V_D$，並評估此偏壓電路對參數變動的容忍度。

![Figure 5.24](../assets/images/ch5-fig-5-24.png)

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-52" title="Problem 5.52｜PMOS 分壓偏壓電路設計" type="homework" source="Sedra/Smith 8e p.299 (PDF 329), Problem 5.52" topic="MOSFET 直流電路分析">

**題意整理：** 以 $V_t = -1.5\,\text{V}$、$k'_p(W/L) = 4\,\text{mA/V}^2$、$\lambda = 0$ 的 PMOS 與 $10\,\text{V}$ 電源，仿 Fig. 5.24(a) 設計閘極電壓 $+6\,\text{V}$、汲極電流 $0.5\,\text{mA}$、汲極電壓 $+5\,\text{V}$ 的偏壓電路。求 $R_S, R_D$ 及流經 $1\,\mu\text{A}$ 的閘極分壓電阻值。

![Figure 5.24](../assets/images/ch5-fig-5-24.png)

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-53" title="Problem 5.53｜NMOS 低阻開關輸出設計" type="homework" source="Sedra/Smith 8e p.299 (PDF 329), Problem 5.53" topic="MOSFET 直流電路分析">

**題意整理：** Fig. P5.53 的 NMOS 參數為 $V_t = 0.4\,\text{V}$、$k'_n = 500\,\mu\text{A/V}^2$、$\lambda = 0$。要求在 $V_I = V_{DD} = +1.3\,\text{V}$ 時呈現 $r_{DS} = 50\,\Omega$ 且 $V_O = 50\,\text{mV}$，求所需的 $W/L$ 與 $R$。

![Figure P5.53 NMOS 負載電阻電路](../assets/images/ch5-fig-p5-53.png)

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-54" title="Problem 5.54｜多組 MOSFET 節點電壓與電阻替代" type="homework" source="Sedra/Smith 8e p.299–300 (PDF 329–330), Problem 5.54" topic="MOSFET 直流電路分析">

**題意整理：** Fig. P5.54 所有電晶體皆有 $|V_t| = 0.5\,\text{V}$、$k'W/L = 5\,\text{mA/V}^2$、$\lambda = 0$。(a) 求標註的節點電壓 $V_1$ 至 $V_7$。(b) 以 Appendix J 的 $1\%$ 標準電阻取代各圖中的電流源，使電流最接近原值。

![Figure P5.54 (a)(b) 偏壓電路](../assets/images/ch5-fig-p5-54a.png)

![Figure P5.54 (c)(d) 偏壓電路](../assets/images/ch5-fig-p5-54b.png)

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-55" title="Problem 5.55｜八組 MOSFET 節點電壓計算" type="homework" source="Sedra/Smith 8e p.300 (PDF 330), Problem 5.55" topic="MOSFET 直流電路分析">

**題意整理：** Fig. P5.55 所有電晶體皆為 $k'_n(W/L) = 2\,\text{mA/V}^2$、$V_t = 0.5\,\text{V}$、$\lambda = 0$。分別求出圖 (a)–(h) 中標註的節點電壓 $V_1$ 至 $V_8$。

![Figure P5.55 (a)–(d) 偏壓電路](../assets/images/ch5-fig-p5-55a.png)

![Figure P5.55 (e)–(h) 偏壓電路](../assets/images/ch5-fig-p5-55b.png)

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-56" title="Problem 5.56｜雙層疊接 NMOS 節點分析" type="homework" source="Sedra/Smith 8e p.300 (PDF 330), Problem 5.56" topic="MOSFET 直流電路分析">

**題意整理：** Fig. P5.56 的 NMOS 參數為 $V_t = 0.4\,\text{V}$、$k'_n(W/L) = 5\,\text{mA/V}^2$。分別求出圖 (a) 與 (b) 中標註的所有節點電壓 $V_1$ 至 $V_5$。

![Figure P5.56 雙層疊接電路](../assets/images/ch5-fig-p5-56.png)

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-57" title="Problem 5.57｜PMOS 電流源負載飽和條件" type="homework" source="Sedra/Smith 8e p.301 (PDF 331), Problem 5.57" topic="MOSFET 直流電路分析">

**題意整理：** 參考 Fig. P5.57：(a) 證明 PMOS 維持於飽和區的條件為 $IR \le |V_{tp}|$。(b) 若 $|V_{tp}| = 1\,\text{V}$、$k_p = 0.2\,\text{mA/V}^2$、$I = 0.1\,\text{mA}$，分別求 $R = 0, 10\,\text{k}\Omega, 30\,\text{k}\Omega, 100\,\text{k}\Omega$ 時的 $V_{SD}$ 與 $V_{SG}$。

![Figure P5.57 PMOS 電流源電路](../assets/images/ch5-fig-p5-57.png)

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-58" title="Problem 5.58｜CMOS 串聯分壓節點與電流" type="homework" source="Sedra/Smith 8e p.301 (PDF 331), Problem 5.58" topic="MOSFET 直流電路分析">

**題意整理：** Fig. P5.58 各元件參數為 $\mu_n C_{ox} = 4\mu_p C_{ox} = 400\,\mu\text{A/V}^2$、$|V_t| = 0.4\,\text{V}$、$\lambda = 0$、$L = 0.2\,\mu\text{m}$，未特別標註者 $W = 1\,\mu\text{m}$。求圖 (a)–(c) 標註的所有電流與電壓。（對應影片例題 VE 5.4）

![Figure P5.58 CMOS 串聯電路](../assets/images/ch5-fig-p5-58.png)

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-59" title="Problem 5.59｜CMOS 電流鏡偏壓節點分析" type="homework" source="Sedra/Smith 8e p.301 (PDF 331), Problem 5.59" topic="MOSFET 直流電路分析">

**題意整理：** Fig. P5.59 中各元件 $|V_t| = 0.5\,\text{V}$、$\lambda = 0$、$\mu_n C_{ox} = 400\,\mu\text{A/V}^2$、$L = 0.5\,\mu\text{m}$、$W = 0.5\,\mu\text{m}$。求 $V_2$ 與 $I_2$；若將 $Q_3$ 與 $Q_4$ 寬度改為 $5\,\mu\text{m}$ 則數值如何變化？

![Figure P5.59 四電晶體偏壓電路](../assets/images/ch5-fig-p5-59.png)

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-60" title="Problem 5.60｜差動對直流節點分析" type="homework" source="Sedra/Smith 8e p.301 (PDF 331), Problem 5.60" topic="MOSFET 直流電路分析">

**題意整理：** Fig. P5.60 中 $Q_1, Q_2$ 的 $V_t = 0.5\,\text{V}$、$k'_n = 400\,\mu\text{A/V}^2$。分別針對 (a) $(W/L)_1 = (W/L)_2 = 10$ 與 (b) $(W/L)_1 = 1.5(W/L)_2 = 10$，求節點電壓 $V_1, V_2, V_3$。

![Figure P5.60 MOS 差動對電路](../assets/images/ch5-fig-p5-60.png)

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-61" title="Problem 5.61｜製程微縮世代參數比較表" type="homework" source="Sedra/Smith 8e p.302 (PDF 332), Problem 5.61" topic="製程微縮與進階主題">

**題意整理：** 依據課本 p.302 表格的四代 CMOS 製程（$L = 0.5, 0.25, 0.18, 0.13\,\mu\text{m}$），假設 $L, t_{ox}, V_{DD}$ 等比例微縮以維持內部電場不變，補齊 $t_{ox}, C_{ox}, k'_n, k_n, A, V_{DD}, I_D, P, P/A$ 及每晶片元件數等欄位。

![Table P5.61](../assets/images/ch5-table-p5-61.png)

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-62" title="Problem 5.62｜摩爾定律晶片元件數預測" type="homework" source="Sedra/Smith 8e p.302 (PDF 332), Problem 5.62" topic="製程微縮與進階主題">

**題意整理：** 若 1970 年代末期 $5\,\mu\text{m}$ 製程同面積晶片可容納 $20{,}000$ 顆 MOSFET，依摩爾定律估算 2013 年 $32\,\text{nm}$ 製程同面積晶片的電晶體數量。

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-63" title="Problem 5.63｜NMOS 基底效應門檻電壓變化" type="homework" source="Sedra/Smith 8e p.302 (PDF 332), Problem 5.63" topic="製程微縮與進階主題">

**題意整理：** 某 NMOS 的 $V_{SB}$ 介於 $0$ 至 $4\,\text{V}$，$V_{t0} = 1.0\,\text{V}$、$\gamma = 0.5\,\text{V}^{1/2}$、$2\phi_f = 0.6\,\text{V}$。求 $V_t$ 的變化範圍；若氧化層厚度增為 4 倍，門檻電壓又會如何變化？

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-64" title="Problem 5.64｜PMOS 基底效應計算" type="homework" source="Sedra/Smith 8e p.302 (PDF 332), Problem 5.64" topic="製程微縮與進階主題">

**題意整理：** 某 PMOS 操作於飽和區且源極電壓比基板低 $3\,\text{V}$。已知 $\gamma = 0.5\,\text{V}^{1/2}$、$2\phi_f = 0.75\,\text{V}$、$V_{t0} = -0.7\,\text{V}$，求實際門檻電壓 $V_t$。

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-65" title="Problem 5.65｜溫度變化對二極體接法閘壓影響" type="homework" source="Sedra/Smith 8e p.302–303 (PDF 332–333), Problem 5.65" topic="製程微縮與進階主題">

**題意整理：** 某二極體接法 NMOS 通以固定電流 $0.5\,\text{mA}$（$\lambda = 0$）。(a) $20^\circ\text{C}$ 時 $V_t = 0.5\,\text{V}$、$k_n = 1\,\text{mA/V}^2$，求 $V_{GS}$。(b) 升溫至 $50^\circ\text{C}$ 且 $V_t$ 每度變動 $-2\,\text{mV}/^\circ\text{C}$、$k'_n$ 每度變動 $-0.3\%/^\circ\text{C}$，求新的 $V_{GS}$。

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-66" title="Problem 5.66｜飽和電流溫度係數推導" type="homework" source="Sedra/Smith 8e p.303 (PDF 333), Problem 5.66" topic="製程微縮與進階主題">

**題意整理：** (a) 忽略 $\lambda$，推導飽和區每度相對電流變化率 $(\partial i_D / i_D)/\partial T$ 與 $k'_n$ 溫度係數、$V_t$ 溫度係數、$V_{GS}$ 及 $V_t$ 的關係式。(b) 若 $V_t = 1\,\text{V}$、$V_{GS} = 5\,\text{V}$ 且 $V_t$ 溫度係數為 $-2\,\text{mV}/^\circ\text{C}$，求使 $i_D$ 溫度係數為 $-0.2\%/^\circ\text{C}$ 所需的 $k'_n$ 溫度係數。

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-67" title="Problem 5.67｜空乏型 NMOS 操作區與電流" type="homework" source="Sedra/Smith 8e p.303 (PDF 333), Problem 5.67" topic="製程微縮與進階主題">

**題意整理：** 某空乏型 NMOS 的 $k'_n(W/L) = 2\,\text{mA/V}^2$、$V_t = -3\,\text{V}$，源極與閘極皆接地（$\lambda = 0$）。分別求 $v_D = 0.1, 1, 3, 5\,\text{V}$ 時的操作區與汲極電流。

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-68" title="Problem 5.68｜空乏型 NMOS 含 Early 效應電流" type="homework" source="Sedra/Smith 8e p.303 (PDF 333), Problem 5.68" topic="製程微縮與進階主題">

**題意整理：** 某空乏型 NMOS 的 $V_t = -2\,\text{V}$、$k'_n(W/L) = 200\,\mu\text{A/V}^2$、$\lambda = 0.02\,\text{V}^{-1}$，在 $v_{GS} = 0$ 時求 $v_{DS} = 1, 2, 3, 10\,\text{V}$ 的汲極電流，並分析僅將 $W$ 加倍或 $W, L$ 同時加倍後的變化。

</PracticeCard>

<PracticeCard id="elec-ch5-problem-5-69" title="Problem 5.69｜空乏型 NMOS 雙端元件特性證明" type="homework" source="Sedra/Smith 8e p.303 (PDF 333), Problem 5.69" topic="製程微縮與進階主題">

**題意整理：** 忽略通道長度調變，證明 Fig. P5.69 的空乏型 NMOS 雙端接法滿足 $i = \frac{1}{2}k_n(v^2 - 2V_t v)$（$v \ge V_t$）及 $i = -\frac{1}{2}k_n V_t^2$（$v \le V_t$），並繪出 $V_t = -2\,\text{V}$、$k_n = 2\,\text{mA/V}^2$ 的 $i\text{–}v$ 曲線。

![Figure P5.69 空乏型 NMOS 雙端元件](../assets/images/ch5-fig-p5-69.png)

</PracticeCard>
