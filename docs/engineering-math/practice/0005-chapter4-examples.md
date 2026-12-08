---
title: Chapter 4 級數解範例題庫
description: 工程數學第四章級數解，含原創題目敘述、解答與來源核對
---

# Chapter 4：級數解（Series Solutions）

> 依據《工程數學（上）電子檔第四章》印刷頁碼 58–79 的方程式及解題主題重新編寫；原講義未逐題編號。以下各題明確指定所求階數，並附獨立推導。最後兩題為補充推導練習。

<PracticeFilter prefix="math-ch4-" />
<PracticeProgress :total="22" prefix="math-ch4-" />

## 4.1 初值問題的冪級數解

<PracticeCard id="math-ch4-prob-1" type="example" title="一階初值問題：指數係數" source="正式教材第四章 P.58–59 · Example" topic="泰勒級數">

**題目**：求下列初值問題在 $x=0$ 的泰勒展開，寫至四次項。
$$y'+e^xy=x^2,\qquad y(0)=4.$$

<template #solution>

將原式及其逐次導數在 $x=0$ 代入，得到 $y'(0)=-4$、$y''(0)=0$、$y'''(0)=6$、$y^{(4)}(0)=2$。各項係數為 $y^{(n)}(0)/n!$。
$$\boxed{y=4-4x+x^3+\frac{x^4}{12}+O(x^5)}$$

</template>
</PracticeCard>

<PracticeCard id="math-ch4-prob-2" type="example" title="一階初值問題：非零展開中心" source="正式教材第四章 P.59 · Example" topic="泰勒級數">

**題目**：在 $x=\pi$ 展開下列解，求至三次項。
$$y'+(\sin x)y=1-x,\qquad y(\pi)=-3.$$

<template #solution>

原式給 $y'(\pi)=1-\pi$。微分一次得 $y''+\cos x\,y+\sin x\,y'=-1$，故 $y''(\pi)=-4$；再微分得 $y'''(\pi)=2(1-\pi)$。令 $h=x-\pi$。
$$\boxed{y=-3+(1-\pi)h-2h^2+\frac{1-\pi}{3}h^3+O(h^4)}$$

</template>
</PracticeCard>

<PracticeCard id="math-ch4-prob-3" type="example" title="二階初值問題：泰勒係數" source="正式教材第四章 P.60 · Example" topic="泰勒級數">

**題目**：求在原點的三次泰勒多項式。
$$y''-xy'+e^xy=4,\quad y(0)=1,\quad y'(0)=4.$$

<template #solution>

直接代入得 $y''(0)=3$。微分原式得 $y'''-y'-xy''+e^xy+e^xy'=0$，所以 $y'''(0)=-1$。
$$\boxed{y=1+4x+\frac32x^2-\frac16x^3+O(x^4)}$$

</template>
</PracticeCard>

## 4.2 使用遞迴關係求冪級數解

<PracticeCard id="math-ch4-prob-4" type="example" title="齊次方程：每四階遞迴" source="正式教材第四章 P.60–61 · Example" topic="遞迴關係">

**題目**：以原點為中心，建立冪級數的遞迴關係，並寫出兩個獨立解各前三個非零項。
$$y''+x^2y=0.$$

<template #solution>

令 $y=\sum_{n=0}^{\infty}a_nx^n$。比較常數、一次項得 $a_2=a_3=0$，其餘有
$$a_{n+2}=-\frac{a_{n-2}}{(n+2)(n+1)},\quad n\ge2.$$
因此
$$\boxed{y=a_0\left(1-\frac{x^4}{12}+\frac{x^8}{672}+\cdots\right)+a_1\left(x-\frac{x^5}{20}+\frac{x^9}{1440}+\cdots\right)}$$

</template>
</PracticeCard>

<PracticeCard id="math-ch4-prob-5" type="example" title="非齊次方程：多項式外力" source="正式教材第四章 P.61–62 · Example" topic="遞迴關係">

**題目**：求下式在原點的係數遞迴式與四次近似，保留任意常數 $a_0,a_1$。
$$y''+x^2y'+4y=1-x^2.$$

<template #solution>

比較 $x^0,x^1,x^2$ 的係數，分別得到
$$\begin{aligned}2a_2+4a_0&=1,\\6a_3+4a_1&=0,\\12a_4+a_1+4a_2&=-1.\end{aligned}$$
對 $n\ge3$，有 $(n+2)(n+1)a_{n+2}+(n-1)a_{n-1}+4a_n=0$。
$$\boxed{y=a_0+a_1x+\left(\frac12-2a_0\right)x^2-\frac23a_1x^3+\left(-\frac14+\frac23a_0-\frac{a_1}{12}\right)x^4+O(x^5)}$$
::: warning 來源核對
講義 P.62 末行四次項多出一個 $a_1$ 因子；此處以係數方程回代為準。
:::

</template>
</PracticeCard>

<PracticeCard id="math-ch4-prob-6" type="example" title="非齊次方程：指數外力" source="正式教材第四章 P.62–63 · Example" topic="遞迴關係">

**題目**：求原點冪級數的遞迴式及至五次項的展開。
$$y''+xy'-y=e^{3x}.$$

<template #solution>

利用 $e^{3x}=\sum_{n=0}^{\infty}3^nx^n/n!$，比較係數得
$$a_{n+2}=\frac{3^n/n!+(1-n)a_n}{(n+2)(n+1)},\quad n\ge0.$$
由 $a_0,a_1$ 自由選取，依次算得
$$\boxed{y=a_0+a_1x+\frac{1+a_0}{2}x^2+\frac12x^3+\left(\frac13-\frac{a_0}{24}\right)x^4+\frac7{40}x^5+O(x^6)}$$
::: warning 來源核對
講義 P.63 的三次項印成 $1/3$；由 $6a_3=3$ 可知應為 $1/2$。
:::

</template>
</PracticeCard>

<PracticeCard id="math-ch4-prob-7" type="example" title="非齊次方程：有限次外力" source="正式教材第四章 P.63 · 簡單題" topic="遞迴關係">

**題目**：求原點冪級數的前五個係數（含 $a_0,a_1$）。
$$y''+xy'-y=1+x+3x^2.$$

<template #solution>

比較前三個次方的係數：$2a_2-a_0=1$、$6a_3=1$、$12a_4+a_2=3$。
$$\boxed{y=a_0+a_1x+\frac{1+a_0}{2}x^2+\frac16x^3+\frac{5-a_0}{24}x^4+O(x^5)}$$

</template>
</PracticeCard>

## 4.3 異點與 Frobenius 法

<PracticeCard id="math-ch4-prob-8" type="example" title="判斷常點與異點" source="正式教材第四章 P.64 · Example" topic="異點判定">

**題目**：找出下式在實數範圍內的所有異點。
$$x^3(x-2)^2y''+5(x+2)(x-2)y'+3x^2y=0.$$

<template #solution>

最高階係數在 $x=0,2$ 為零。除以該係數後，
$$P(x)=\frac{5(x+2)}{x^3(x-2)},\qquad Q(x)=\frac{3}{x(x-2)^2}.$$
兩處皆有不可移除的極點，其餘實數點係數解析。
$$\boxed{x=0,\ 2\text{ 為異點}}$$

</template>
</PracticeCard>

<PracticeCard id="math-ch4-prob-9" type="example" title="規則異點與非規則異點" source="正式教材第四章 P.64 · Example" topic="異點分類">

**題目**：分類下式的異點 $x=0,2$，判斷各點是否為 regular singular point。
$$x^3(x-2)^2y''+5(x+2)(x-2)y'+3x^2y=0.$$

<template #solution>

標準式係數 $P=5(x+2)/[x^3(x-2)]$、$Q=3/[x(x-2)^2]$。在 $x_0=0$，$xP$ 仍含二階極點，因此不是規則異點。在 $x_0=2$，
$$(x-2)P=\frac{5(x+2)}{x^3},\qquad (x-2)^2Q=\frac3x$$
均在 2 附近解析。
$$\boxed{x=0:\text{ irregular};\qquad x=2:\text{ regular}}$$

</template>
</PracticeCard>

<PracticeCard id="math-ch4-prob-10" type="example" title="Frobenius：指標根相差非整數" source="正式教材第四章 P.65–66 · Example" topic="Frobenius 法">

**題目**：在 $x=0$ 的右側求兩個獨立的 Frobenius 解。第一個解寫至 $x^4$，第二個解若可化簡則寫出精確式。
$$x^2y''+x\left(\frac12+2x\right)y'+\left(x-\frac12\right)y=0.$$

<template #solution>

代入 $y=\sum c_nx^{n+r}$。最低次項給
$$r(r-1)+\frac r2-\frac12=(r-1)(r+\tfrac12)=0.$$
遞迴式為
$$c_n=-\frac{2(n+r)-1}{(n+r-1)(n+r+1/2)}c_{n-1},\quad n\ge1.$$
$r=1$ 時依序得到 $c_1=-6c_0/5,c_2=6c_0/7,c_3=-4c_0/9$；$r=-1/2$ 時 $c_1=0$，往後全為零。
$$\boxed{y=C_1\left(x-\frac65x^2+\frac67x^3-\frac49x^4+\cdots\right)+C_2x^{-1/2}}$$

</template>
</PracticeCard>

<PracticeCard id="math-ch4-prob-11" type="example" title="Frobenius：重根的第一解" source="正式教材第四章 P.66–67 · Example" topic="Frobenius 法">

**題目**：求指標方程、遞迴關係及一個非零 Frobenius 級數解（先不求第二解）。
$$x^2y''+5xy'+(x+4)y=0,\quad x>0.$$

<template #solution>

最低次項係數為 $r(r-1)+5r+4=(r+2)^2$，故 $r=-2$ 是重根。其餘係數滿足 $n^2c_n+c_{n-1}=0$。
$$c_n=\frac{(-1)^n c_0}{(n!)^2}.$$
取 $c_0=1$，
$$\boxed{y_1=\sum_{n=0}^{\infty}\frac{(-1)^n}{(n!)^2}x^{n-2}}$$
重根只直接提供一個獨立級數解，第二解需另行構造。

</template>
</PracticeCard>

<PracticeCard id="math-ch4-prob-12" type="example" title="Bessel 方程的指標根與係數" source="正式教材第四章 P.67–68 · Example" topic="Bessel 方程">

**題目**：對 $\nu\ge0$ 的 Bessel 方程
$$x^2y''+xy'+(x^2-\nu^2)y=0$$
求指標根，並推導較大根所對應的冪級數。說明非整數 $\nu$ 時另一解的形式。

<template #solution>

最低次項給 $r^2-\nu^2=0$，即 $r=\pm\nu$。取 $r=\nu$，有 $c_1=0$ 及
$$c_n=-\frac{c_{n-2}}{n(n+2\nu)},\quad n\ge2.$$
奇數係數全零，偶數係數逐步相乘，故
$$\boxed{y_1=c_0x^\nu\sum_{k=0}^{\infty}\frac{(-1)^kx^{2k}}{2^{2k}k!\prod_{j=1}^k(\nu+j)}}$$
空乘積取 1。對非整數 $\nu$，將 $\nu$ 換為 $-\nu$ 可得另一獨立解；若 $\nu$ 為整數，須另處理第二解。

</template>
</PracticeCard>

## 4.4 第二解與對數因子

<PracticeCard id="math-ch4-prob-13" type="example" title="重根：含對數的第二解" source="正式教材第四章 P.69 · Example" topic="第二解 / 重根">

**題目**：對
$$x^2y''+5xy'+(x+4)y=0,\quad x>0$$
已知 $y_1=\sum_{n=0}^\infty (-1)^nx^{n-2}/(n!)^2$，求含 $\ln x$ 的第二獨立解，並列出修正級數前三項。

<template #solution>

重根為 $-2$。設 $y_2=y_1\ln x+\sum_{n=1}^{\infty}b_nx^{n-2}$，取 $b_0=0$。代回原式後，對 $n\ge1$ 有
$$n^2b_n+b_{n-1}=-\frac{2n(-1)^n}{(n!)^2}.$$
所以 $b_1=2,b_2=-3/4,b_3=11/108$。
$$\boxed{y_2=y_1\ln x+\frac2x-\frac34+\frac{11}{108}x+\cdots}$$
通解為 $C_1y_1+C_2y_2$。

</template>
</PracticeCard>

<PracticeCard id="math-ch4-prob-14" type="example" title="整數根差：不需要對數項" source="正式教材第四章 P.69–70 · Example" topic="第二解 / 整數根差">

**題目**：以 Frobenius 法求下式在 $x>0$ 的兩個獨立解，並判斷是否一定要有對數項。
$$x^2y''+x^2y'-2y=0.$$

<template #solution>

指標式 $(r-2)(r+1)=0$。較大根 $r=2$ 的遞迴式為 $c_n=-(n+1)c_{n-1}/[n(n+3)]$。
$$y_1=x^2\left(1-\frac x2+\frac{3x^2}{20}-\frac{x^3}{30}+\cdots\right).$$
較小根 $r=-1$ 時，$n(n-3)c_n+(n-2)c_{n-1}=0$。取 $c_0=1$，得 $c_1=-1/2,c_2=0$；在 $n=3$ 有自由係數，可取零以排除第一解成分。直接回代可驗證 $y_2=x^{-1}-1/2$。
$$\boxed{y=C_1y_1+C_2\left(\frac1x-\frac12\right)}$$
本題不需要對數因子。

</template>
</PracticeCard>

<PracticeCard id="math-ch4-prob-15" type="example" title="整數根差：必須引入對數" source="正式教材第四章 P.70–72 · Example" topic="第二解 / 整數根差">

**題目**：對 $xy''-y=0$（$x>0$），以 Frobenius 法求第一解，並構造第二獨立解，列出其非對數部分至四次項。

<template #solution>

指標根為 $1,0$。取 $r=1$，
$$y_1=\sum_{n=0}^{\infty}\frac{x^{n+1}}{n!(n+1)!}.$$
$r=0$ 的純級數在 $n=1$ 強迫 $c_0=0$，不能給新的獨立解。設 $y_2=y_1\ln x+\sum b_nx^n$，規範化 $b_0=1,b_1=0$。由代入得
$$b_{n+1}=\frac{b_n-(2n+1)/(n!(n+1)!)}{n(n+1)},\quad n\ge1.$$
$$\boxed{y_2=y_1\ln x+1-\frac34x^2-\frac7{36}x^3-\frac{35}{1728}x^4+\cdots}$$
通解為 $C_1y_1+C_2y_2$。

</template>
</PracticeCard>

<PracticeCard id="math-ch4-prob-16" type="example" title="指標方程速解：兩個非整數根差" source="正式教材第四章 P.72 · Example" topic="指標方程">

**題目**：不必完整展開級數，求 $x=0$ 的指標方程及其根。
$$2x(1-x)y''+(1+x)y'-y=0.$$

<template #solution>

令最低次部分為 $c_0x^r$，原式的 $x^{r-1}$ 係數為 $2r(r-1)+r$，較高次項不影響指標式。
$$\boxed{r(2r-1)=0,\qquad r=0,\frac12}$$

</template>
</PracticeCard>

<PracticeCard id="math-ch4-prob-17" type="example" title="指標方程速解：零重根" source="正式教材第四章 P.72 · Example" topic="指標方程">

**題目**：求 $x=0$ 的指標方程與根。
$$x^2y''+xy'+x^2y=0.$$

<template #solution>

最低次 $x^r$ 來自前兩項，其係數為 $r(r-1)+r$。
$$\boxed{r^2=0,\qquad r_1=r_2=0}$$

</template>
</PracticeCard>

<PracticeCard id="math-ch4-prob-18" type="example" title="指標方程速解：一次根差" source="正式教材第四章 P.73 · Example" topic="指標方程">

**題目**：只求 $xy''-y=0$ 在 $x=0$ 的指標方程與根。

<template #solution>

最低次 $x^{r-1}$ 只來自 $xy''$，係數為 $r(r-1)$。
$$\boxed{r(r-1)=0,\qquad r=0,1}$$

</template>
</PracticeCard>

<PracticeCard id="math-ch4-prob-19" type="example" title="指標方程速解：三次根差" source="正式教材第四章 P.73 · Example" topic="指標方程">

**題目**：只求下式在 $x=0$ 的指標方程與根。
$$x^2y''+x^2y'-2y=0.$$

<template #solution>

最低次 $x^r$ 來自 $x^2y''$ 及 $-2y$，所以
$$\boxed{r(r-1)-2=(r-2)(r+1)=0,\quad r=2,-1}$$

</template>
</PracticeCard>

## Bessel 與 Legendre 函數

<PracticeCard id="math-ch4-prob-20" type="example" title="半整數階 Bessel 方程" source="正式教材第四章 P.75–76 · Example" topic="Bessel 函數">

**題目**：辨識下式的 Bessel 階數，並用第一、第二類 Bessel 函數各表示一組通解基底。
$$x^2y''+xy'+(x^2-\tfrac14)y=0,\quad x>0.$$

<template #solution>

比較 $x^2-\nu^2$ 得 $\nu=1/2$，不是整數，因此 $J_{1/2},J_{-1/2}$ 線性獨立。
$$\boxed{y=C_1J_{1/2}(x)+C_2J_{-1/2}(x)}$$
也可寫成 $y=A J_{1/2}(x)+B Y_{1/2}(x)$，因為 $Y_{1/2}=-J_{-1/2}$。

</template>
</PracticeCard>

<PracticeCard id="math-ch4-prob-21" type="example" title="Legendre 方程：遞迴與多項式" source="正式教材第四章 P.77 · 補充推導" topic="Legendre 多項式">

**題目**：補充練習：設 $m$ 為非負整數，對
$$(1-x^2)y''-2xy'+m(m+1)y=0$$
推導原點級數的係數關係，並求規範化 $P_m(1)=1$ 的 $P_2(x),P_3(x)$。

<template #solution>

令 $y=\sum_{j=0}^{\infty}c_jx^j$，比較 $x^j$ 係數得
$$c_{j+2}=-\frac{(m-j)(m+j+1)}{(j+2)(j+1)}c_j,\quad j\ge0.$$
$m=2$ 時取偶數支，$y=c_0(1-3x^2)$，由 $P_2(1)=1$ 得 $c_0=-1/2$。$m=3$ 時取奇數支，$y=c_1(x-5x^3/3)$，規範化得 $c_1=-3/2$。
$$\boxed{P_2(x)=\frac{3x^2-1}{2},\qquad P_3(x)=\frac{5x^3-3x}{2}}$$

</template>
</PracticeCard>

<PracticeCard id="math-ch4-prob-22" type="example" title="角度方程化為 Legendre 方程" source="正式教材第四章 P.78–79 · 補充推導" topic="Legendre 方程 / 變數代換">

**題目**：補充練習：令 $x=\cos\theta$，$y(x)=\Theta(\theta)$，將
$$\frac{d}{d\theta}\left(\sin\theta\frac{d\Theta}{d\theta}\right)+m(m+1)\sin\theta\,\Theta=0$$
轉為以 $x$ 為變數的微分方程（$0<\theta<\pi$）。

<template #solution>

由鏈鎖律，$d\Theta/d\theta=-\sin\theta\,y'$。因此
$$\frac{d}{d\theta}(-\sin^2\theta\,y')=-2\sin\theta\cos\theta\,y'+\sin^3\theta\,y''.$$
除以 $\sin\theta$ 並以 $x=\cos\theta$ 代換：
$$\boxed{(1-x^2)y''-2xy'+m(m+1)y=0}$$
其多項式解可用 $P_m(\cos\theta)$ 表示。

</template>
</PracticeCard>

