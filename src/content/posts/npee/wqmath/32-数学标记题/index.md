---
title: 数学标记题以及薄弱点
published: 2026-10-01
image: /covers/npee-wqmath.webp
description: 考研冲刺前的总结 —— 错题本（数学） · 数学标记题
category: 考研
series: NPEE
seriesOrder: 7.32
tags:
  - 总结
track: "错题本"
subject: "数学错题本"
unlisted: true
draft: false
---

## 张宇 30 讲基础线代 1 刷

### 张宇 30 讲基础线代 1 刷 1

![2.1.5](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBf1q0JfZpG6brh72mmg2QV4rqqEaeAACSRNrG6jniFZZ-590MOBNbgEAAwIAA3gAAz0E)

> 设 $A,B$ 是同阶可逆方阵，且 $A^{-1}+B^{-1}$ 可逆，证明 $A+B$ 是可逆矩阵，并求 $(A+B)^{-1}$。

本题没有思路。事实上需要将二者联系起来，也就是找一个可逆矩阵联系起来就好了。

多个可逆矩阵相乘一定是可逆矩阵，用行列式证明即可。

> 20261206 按：
>
> $$\frac{1}{a} + \frac{1}{b} = \frac{b + a}{ab} \implies a + b = a\left(\frac{1}{a} + \frac{1}{b}\right)b$$
>
> $$A(A^{-1} + B^{-1})B = (AA^{-1} + AB^{-1})B = (E + AB^{-1})B = B + A = A + B$$
>
> 这道题需要注意，放在最后的注意里。

### 张宇 30 讲基础线代 1 刷 2

求 $P$ 使 $PA = B$，也就是 $(A \mid E) \xrightarrow{\text{行}} (B \mid P)$；$AX = B$，然后 $(A \mid B) \xrightarrow{\text{行}} (E \mid A^{-1}B)$

### 张宇 30 讲基础线代 1 刷 3

设矩阵 $A=(a_{ij})_{3\times3}$ 满足 $A^*=A^T$，其中 $A^*$ 为 $A$ 的伴随矩阵，$A^T$ 为 $A$ 的转置矩阵，若 $a_{11}$，$a_{12}$，$a_{13}$ 为三个相等的正数，则 $a_{11}=$ ______。

$$(1+u_1)(1+u_2)\cdots(1+u_n) \ge 1 + u_1 + u_2 + \cdots + u_n$$

![4.3 2](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBqxq0LmJqs-Bi7Rvk_BnYW_nOTILrwACQxRrG6jniFatrW9E_ZsOoAEAAwIAA3gAAz0E)

> （Ⅰ）证明行列式 $|A|=(n+1)a^n$；
>
> （Ⅱ）当 $a$ 为何值时，该方程组有唯一解，并求 $x_1$；
>
> （Ⅲ）当 $a$ 为何值时，该方程组有无穷多解，并求通解。

这道题主要是数列的首项计算错了，以及没想到克拉默法则。

> 20261207 按：感觉真题不会这么考啊，先跳，这道题做个记录。

![4.16](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBq9q0LnEq9VyE7Kfkf2vYMtkW76v-gACRhRrG6jniFa5UmtYMU4SiwEAAwIAA3gAAz0E)

> 分析以下命题，则（ ）
>
> ①若 $r(A_{[?]})+r(B_{[?]})<n$，则方程组 $A_{[?]}x=0$ 与 $B_{[?]}x=0$ 有非零公共解。
>
> ②设 $\xi_1,\xi_2$ 是方程组 $A^Tx=0$ 的基础解系，$\alpha_1,\alpha_2$ 是 $A^T$ 的线性无关列向量，则线性方程组 $x_1\xi_1+x_2\xi_2+x_3\alpha_1+x_4\alpha_2=0$ 只有零解。
>
> ③设 $A$ 是 $n$ 阶矩阵，$\alpha$ 是 $n$ 维列向量，若 $r\begin{pmatrix}A&\alpha\\\alpha^T&0\end{pmatrix}=r(A)$，则方程组 $Ax=\alpha$ 有解。
>
> ④方程组 $A^TAx=A^Tb$ 总有解。
>
> - A. 只有①正确
> - B. 只有①②正确
> - C. 只有①②④正确
> - D. ①②③④都正确

没有任何思路。其实逐项分析即可。

> 20261207 按：逐项分析，这道题可以记录一下丢到最后看。

> （4）设 $A$ 是 3 阶方阵，$A=(a_{ij})_{3\times 3}$，且 $a_{ij}=A_{ij}$，$i,j=1,2,3$，其中 $A_{ij}$ 为 $a_{ij}$ 的代数余子式，$a_{33}\ne 0$，$b=(a_{13},a_{23},a_{33})^{\mathrm{T}}$，求非齐次线性方程组 $Ax=b$ 的解。

本题不会做。

这道题属于非常规题，一样的，先利用 $A$ 判断满秩，然后求齐次通解和非齐次特解。

捋清楚了其实不会难。

> 20261208 按：首先可以求得出来 A 的行列式是什么，然后因为 AT=A*。
>
> 此外，还可以注意这个。
>
> $$\vert{}A\vert{} = a_{31}^2 + a_{32}^2 + a_{33}^2 > 0$$
>
> 这个也是最近做的模拟卷的问题啊感觉，一下没梵音过来。

![15.8](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACB-dq0zSCTBrSrC1CYAbAVfjktx_lpgACqRlrG-BrmFZSKz_HirfLTQEAAwIAA3gAAz0E)

> 以 $yOz$ 面上的平面曲线段 $y=f(z)(z\ge 0)$ 绕 $z$ 轴旋转一周所成旋转曲面与 $xOy$ 面围成一个无上盖容器（见图），现以 $3\,\mathrm{cm}^3/\mathrm{s}$ 的速率把水注入容器内，水面的面积以 $\pi\,\mathrm{cm}^2/\mathrm{s}$ 的速率增大。已知容器底面积为 $16\pi\,\mathrm{cm}^2$，求曲线 $y=f(z)$ 的方程。
>
> - [图示] 旋转容器示意图，竖轴为 $z$，水平轴为 $y$ 与 $x$，图中标出原点 $O$ 及母线 $y=f(z)$

> （2022，数一）设二次型 $f(x_1,x_2,x_3)=\sum\limits_{i=1}^{3}\sum\limits_{j=1}^{3}ijx_ix_j$
>
> （1）求二次型的矩阵；
>
> （2）求正交矩阵 $Q$，使得二次型经正交变换 $x=Qy$ 化为标准形；
>
> （3）求 $f(x_1,x_2,x_3)=0$ 的解。

![6.11 解](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCN5q1i0LEFkHW_x2c0R31UuUQCWo5AAC_RZrG8YqsVZyTF_ofsjt8gEAAwIAA3gAAz0E)

感觉对于这道题的第 3 问应该再加深一下理解。

原方程的意思是说，$x_1+2x_2+3x_3=0$，本质上是求在这个东西的条件下，$x_1$，$x_2$，$x_3$ 的解是什么。那我随便分别取 $x_2$ 和 $x_3$ 的值，算出来也是对的。只是说利用正交变换也可以的出来解。

> 20261212 按：这个第 3 问我一直不合适很会解。本质上就是把 x 变成 y，标准形是 $14y_1^2 + 0\cdot y_2^2 + 0\cdot y_3^2 = 0$。然后可以直接得出来解为 [0,k1,k2]。然后呢？
>
> $$x = Qy = [q_1, q_2, q_3]\begin{bmatrix} 0 \\ k_1 \\ k_2 \end{bmatrix} = 0\cdot q_1 + k_1 q_2 + k_2 q_3 = k_1 q_2 + k_2 q_3$$


## 二重积分二刷

09-26 真题所有的二重积分二刷一遍。

## 薄弱点

1. 线代的秩不等式证明
2. 牛莱公式的应用

分界线

1. 柯西积分不等式
2. 2022 压轴证明
3. 2019 证明

## 模拟卷必重看

1. 27 张 8 卷 4 第 20 题
2. 27 张 8 卷 7 第 10 题
3. 27 张 8 卷 5 第 5/19 题
