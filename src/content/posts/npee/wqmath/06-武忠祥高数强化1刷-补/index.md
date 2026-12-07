---
title: 武忠祥高数强化 1 刷（补）
published: 2026-05-16
image: /covers/npee-wqmath.webp
description: 考研冲刺前的总结 —— 错题本（数学） · 武忠祥高数强化 1 刷（补）
category: 考研
series: NPEE
seriesOrder: 7.06
tags:
  - 总结
track: "错题本"
subject: "数学错题本"
unlisted: true
draft: false
---

## 武忠祥高数强化 1 刷第 1 章

![1](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBN1qz3Hp2yH2vGJ24lsQjOtjLlUD4AACIBRrG7fmeVYp36pKLxGYMQEAAwIAA3gAAz0E)

> 【例 2】已知 $f(x)=e^{x^2}$，$f(\varphi(x))=1-x$，且 $\varphi(x)\geqslant0$，求 $\varphi(x)$ 及其定义域。

本题 1 刷时没求定义域，错题重刷时候定义域写漏了 $0$。

> 20261207 按：强化了之后，数学其实才进入技巧篇，现在看来，基础部分就完全是真的基础，强化部分也是真的是强化。
>
> 这道题其实也不会难，纯粹的按照步骤一个个模拟即可。

![2](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBN5qz3H_JLLfliqkVRIlKdWjQgt-2QACIRRrG7fmeVbnF5yrWadpYgEAAwIAA3gAAz0E)

> 【例 3】设 $f(x)=\begin{cases}0,&x<0,\\1,&x\geqslant0,\end{cases}$ $g(x)=\begin{cases}2-x^2,&|x|<1,\\|x|-2,&|x|\geqslant1,\end{cases}$ 试求 $f(g(x))$，$g(f(x))$。

本题 1 刷时定义域求解错误，$1-x\ge1$ 求出来并非 $x\le2$。错题重刷时绘图错误。

> 20261207 按：利用绘图法做题即可，不会特别难。

![3](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBN9qz3IX8ITkciz4SNEmudNy924MwwACIhRrG7fmeVbZXMmWqzSv6QEAAwIAA3gAAz0E)

> 【例 3】给出以下 4 个命题：
>
> ① 若 $f'(x_0)$ 存在，则 $f(x)$ 在 $x_0$ 点的某邻域内严格单调增加的充要条件是 $f'(x_0)>0$。
>
> ② 若 $f'(x_0)>0$，则当 $n$ 充分大时，$\left[f\left(x_0+\frac{1}{n}\right)-f(x_0)\right]\left[f\left(x_0-\frac{1}{n}\right)-f(x_0)\right]<0$。
>
> ③ 若 $\lim\limits_{x\to x_0}\frac{f'(x)}{(x-x_0)^2}=1$，则 $f(x)$ 在 $x_0$ 点的某邻域内严格单调增加。
>
> ④ 若在 $x_0$ 点的某邻域内 $f(x)$ 可导且 $f'(x)\neq0$，则 $f(x)$ 在 $x_0$ 的该邻域内严格单调。
>
> 其中真命题个数为
>
> - A. 0
> - B. 1
> - C. 2
> - D. 3

1 刷，错题重刷时均错误，从下面可以得知，2 刷时也错了。1 刷时候，没想到 1 为什么是错的。错题重刷时则没有考虑到：该点极限不一定为该点的值，需要尤其注意。

考虑这类定义题的时候，一定要先考虑不连续的情况。

> 20261207 按：1 很容易知道是错的，因为 x^2，3 的话没给连续这个条件，所以是错的。
>
> 一定要注意点是否连续，这个在我一天前开始复盘的时候就强调过这个概念。
>
> 老师很爱在是否连续上下文章。

![4](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBOBqz3I6Rw2IVSlF-uo6gLdv33_dLAACIxRrG7fmeVY96NtGWAABcGUBAAMCAAN4AAM9BA)

> (1) 设 $f(x)$ 连续且为奇函数，则下列函数中必为偶函数的为
>
> - A. $\int_0^x\mathrm{d}u\int_a^u tf(t)\,\mathrm{d}t$
> - B. $\int_0^x\mathrm{d}u\int_a^x f(t)\,\mathrm{d}t$
> - C. $\int_0^x\mathrm{d}u\int_a^u f(t)\,\mathrm{d}t$
> - D. $\int_0^x\mathrm{d}u\int_0^u tf(t)\,\mathrm{d}t$

属于低级错误，这道题忘记自己在选必为偶函数了。

> 20261207 按：某年的真题，不会难啊。

![5](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBOFqz3JVHyjMU0uM76y1MUzEB5aEwAACJBRrG7fmeVYEL4Do4_Mk6QEAAwIAA3gAAz0E)

> 【例 1】设 $\lim\limits_{n\to\infty}a_n=a$，且 $a\neq0$，则当 $n$ 充分大时有
>
> - A. $|a_n|>\frac{|a|}{2}$
> - B. $|a_n|<\frac{|a|}{2}$
> - C. $a_n>a-\frac{1}{n}$
> - D. $a_n<a+\frac{1}{n}$

这道题需要注意，尤其是 $|f(x)|=0$ 那个结论。以及这道题在选择题上的技巧，也就是直接法和排除法的应用。

> 20261207 按：经典题，这道题最简单的做法就是特值法，其次才是说取什么东西。

![6](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBOJqz3JnnSd18Jrybr9JoK0VUAHAYgACJRRrG7fmeVaJShqbOVr9dAEAAwIAA20AAz0E)

> 【例 5】证明：
>
> (Ⅰ) 若 $\lim\limits_{n\to\infty}\frac{a_{n+1}}{a_n}=a$，且 $|a|<1$，则 $\lim\limits_{n\to\infty}a_n=0$；
>
> (Ⅱ) $\lim\limits_{n\to\infty}\frac{2^nn!}{n^n}=0$，$\lim\limits_{n\to\infty}\frac{3^nn!}{n^n}=+\infty$。

对于这道题的第 1 问利用极限的保号性。

> 20261207 按：保号性，比如说取一个 $b<a$。不过本质上这个是结论就是了，可以注意一下这个结论。

![7](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBONqz3J7jjmdHWm_pEL1XierpvDPiQACJhRrG7fmeVbqPcBaomgZgwEAAwIAA3gAAz0E)

> 【例 6】(1) 证明：对任意的正整数 $n$，都有 $\frac{1}{n+1}<\ln\left(1+\frac{1}{n}\right)<\frac{1}{n}$ 成立。
>
> (2) 设 $a_n=1+\frac{1}{2}+\cdots+\frac{1}{n}-\ln n$（$n=1,2,\cdots$），证明数列 $\{a_n\}$ 收敛。

这道题是单调有界，但是这道题直接展开 $\ln n$ 的思想其实是不对的，应该是判断 $a_n>0$ 和用 $a_{n+1}-a_n$ 来算，然后发现可以化简。

> 20261207 按：第一问属于经典结论，第二问用单调有界性证明即可。这道题就是我前面所说的一个很神秘的东西，就是 lna-ln(1/b) 的问题。想当然计算了。二刷的时候又碰到了类似的问题。

![8](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBORqz3KRdlfb_Wb8z5sbGY53rGcRzgACJxRrG7fmeVaCxeNm7G9LXgEAAwIAA20AAz0E)

> 【例】求极限 $\lim\limits_{x\to0}\frac{\frac{x^2}{2}+1-\sqrt{1+x^2}}{(\cos x-e^{x^2})\sin^2x}$。

对于泰勒公式的应用不要考虑弯弯绕绕，用最低次幂原则展开到不能约分即可。

> 20261207 按：泰勒公式展开。

![9](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBOVqz3KiOMMWbkXO5CWI-uPRUun-3QACKBRrG7fmeVYaou1JYdNhvgEAAwIAA3gAAz0E)

> 【例】求极限 $\lim\limits_{n\to\infty}\left(\frac{1}{n+1}+\frac{1}{n+2}+\cdots+\frac{1}{n+n}\right)$。

对于这道题利用定积分定义的时候变成了 $1+x^2$。

> 20261207 按：关于这个最基本的定积分定义，我的想法就是小心谨慎。为什么呢？因为我记得前面也错过一个类似的，把 $1+x^2$ 写成了 $ 1+x $。只能说错误是相互的。

![10](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBOZqz3K02ewIxphhTBOEzHuIkfsPVwACKRRrG7fmeVYpf0aT16lc5wEAAwIAA20AAz0E)

> 【例 1】求极限 $\lim\limits_{x\to0}\frac{\sqrt{1+\tan x}-\sqrt{1+\sin x}}{x\ln(1+x)-x^2}$。

这道题是对经典极限的定义把握不明确，$x^2-\ln(1+x)$，泰勒展开后应该是 $\frac{1}{2}$，而不是 $-\frac{1}{2}$ 的。

> 20261207 按：泰勒展开。除了下面展开，上面这个展开其实也有点说法，尤其注意就是别忘了 $(1+a)^x$ 的泰勒展开公式。

![11](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBOdqz3LFMSohja574kIT9QXjDaetYgACKhRrG7fmeVabxAHAAAFKXBoBAAMCAANtAAM9BA)

> 【注】类似地，求极限 $\lim\limits_{x\to0}\frac{\ln(1+x)\ln(1-x)-\ln(1-x^2)}{x^4}$。

利用泰勒公式的经典问题，即要全部展开，并且 $x$ 可以和 $x^3$ 匹配。

> 20261207 按：展开到多少项的问题，这个属于是早期经典错误，不知道展开到多少项。比如说前面我只展开 2 项，后面也是，那么是不是就忽略了前面是 1，后面是 3 的情况（乘积）。
>
> 所以对于乘积形式，一定是慎之又慎。

![12](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBOhqz3Lm919RW-6__dOkj1bjDhJXYwACKxRrG7fmeVYXx0L8hLFNhgEAAwIAA20AAz0E)

> (1) $\lim\limits_{x\to0}\left(\frac{1}{\sin^2x}-\frac{\cos^2x}{x^2}\right)$；

对 $\cos x$ 的泰勒展开不明确。

> 20261207 按：为什么这个会错呢？我不知道。

![13](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBOlqz3L0KPvqy3zbPmA82d23tZZtXwACLBRrG7fmeVYkQSAFWI6H2gEAAwIAA20AAz0E)

> 【例 4】$\lim\limits_{x\to+\infty}\left[\frac{x^{1+x}}{(1+x)^x}-\frac{x}{e}\right]$。

认为提出 e 是非法操作，本质是对概念理解不清晰。

> 20261207 按：不过提出去的时候依旧要慎之又慎，老头很可能在这里做文章。

![14](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBOpqz3MCCGvbZs33ildOOdNzDSiCQwACLhRrG7fmeVYI_TGToV3u1AEAAwIAA20AAz0E)

> 【例 2】求极限 $\lim\limits_{x\to+\infty}x\left(1-\frac{\ln x}{x}\right)^x$。

对泰勒展开的理解问题，一定是要展开到不能约掉为止。

> 20261207 按：依旧，展开到不能越掉为止。就是实在不确定，多展开一项总比少展开一项好。直到我记得前几天 2025 超越的一份卷子，我依旧在错相似的问题。
>
> 一定是多展开。

![15](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBOtqz3MSYtejXnbJ57ZKa-EHlnU-xwACLxRrG7fmeVbFxVssyaGEuAEAAwIAA20AAz0E)

> 【例 1】求极限 $\lim\limits_{x\to0^+}(\cos\sqrt{x})^{\frac{1}{x}}$。

对 $\cos x$ 相关的泰勒展开不明确。$1-\cos x$，对 $x$ 进行变换和对 $\cos x$ 的次数进行变换是两码事。

> 20261207 按：这个当时我记得问题是什么，问题是混淆了 1-cosx，1-√cosx，1-cos√x 的区别。其中前面两个都是 2 次，后面一个是 1 次。

![16](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBOxqz3Mfq9yyHYC5loXveW9NzR2rMAACMBRrG7fmeVYSPl0F_CFW_AEAAwIAA20AAz0E)

> 【例 2】求极限 $\lim\limits_{x\to0}\left(\frac{\arcsin x}{x}\right)^{\frac{1}{x^2}}$。

$$
\arcsin x-x \sim \frac{1}{6}x^3
$$

> 20261207 按：arcsinx=x+1/6 啥的。

![17](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBO1qz3MrxqN66Bak7WOJ7NhGmOy09QACMRRrG7fmeVanhHN21TnGcgEAAwIAA20AAz0E)

> 【例 2】求极限 $\lim\limits_{x\to+\infty}\left(x^{\frac{1}{x}}-1\right)^{\frac{1}{\ln x}}$。

错题重刷也错了，$\frac{u}{v}$ 一整个求导不要和 $\frac{1}{u}$ 求导混用。

> 20261207 按：这个 u/v 求导，也是我的一个经典错误。总之求完导之后要再求一遍。

![18](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBO5qz3M4xyDqQE7Iy_bn98sSD5FDLAACMhRrG7fmeVa5H57jcRlDDQEAAwIAA20AAz0E)

> 【例 2】求极限 $\lim\limits_{n\to\infty}\left[\frac{\left(1+\frac{1}{n}\right)^n}{e}\right]^n$。

没想到怎么做。

连续取 2 次 e 就好了，其实不会难。

> 20261207 按：看到这类题，首先第一步要注意判断类型，1 的无穷次方。当然更应该注意什么，更应该注意不要陷入低级错误，比如说先算里面。

![19](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBO9qz3NFoxstBu6Hs2OH8MX4OlutnwACMxRrG7fmeVbyF-5Lg67dTAEAAwIAA20AAz0E)

> (2) $\lim\limits_{n\to\infty}\frac{2^n\cdot(n!)\cdot\ln^{10}n}{n^n}$。

本题想当然认为 $n^n$ 和 $(n-1)^{n-1}$ 相关可以直接去掉。

> 20261207 按：不能想当然，如题所示。在考研，只用脑子永远是最蠢的。

![20](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBPBqz3NSL5q9gmlGkuhNqdEz0IS41wACNBRrG7fmeVYvKSdT9XViZAEAAwIAA20AAz0E)

> (2) $\lim\limits_{n\to\infty}\left(\frac{e}{e^n+1^2}+\frac{e^2}{e^n+2^2}+\cdots+\frac{e^n}{e^n+n^2}\right)$；

忘记等比数列求和公式。

> 20261207 按：忘记等比求和数列公式也是很神秘啊，当时其实是根本没意识到这是一个等比数列求和公式。
>
> 我记得当时这几题是什么，应该是分析是用夹逼定理还是用黎曼积分和定义。

![21](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBPFqz3NhuFErvIokHCCmJkqxqCFqqAACNRRrG7fmeVZ2R3emrnYBlQEAAwIAA20AAz0E)

> 求极限 $\lim\limits_{n\to\infty}\left(\frac{\sin\frac{\pi}{n}}{n+1}+\frac{\sin\frac{2\pi}{n}}{n+\frac12}+\cdots+\frac{\sin\frac{n\pi}{n}}{n+\frac1n}\right)$。

对于这类题需要注意 $\frac{n}{n-1}$ 之类的去凑。

> 20261207 按：先放缩后黎曼积分和，放在现在也是经典题目。

![22](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBPJqz3NtkW7LG6BKJmydq43MgfCVIgACNhRrG7fmeVYRiA0KrwaryAEAAwIAA20AAz0E)

> 求极限 $\lim\limits_{n\to\infty}\left[\frac{1}{n^2}\sum\limits_{k=1}^{n}k\ln(n+k)-\frac{n+1}{2n}\ln n\right]$。

这类题需要注意 $k$ 和 $n$ 的区别。

> 20261207 按：某年的真题应该是，核心思想是辨析清楚 n 可以乱提，k 不可以。

![23](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBPNqz3N41_e16bHGEGLESjn7upuGCAACNxRrG7fmeVbk3V5PDZ3efQEAAwIAA20AAz0E)

> 设 $a_n=\sqrt[n]{\frac12\times\frac34\times\cdots\times\frac{2n-1}{2n}}$，求极限 $\lim\limits_{n\to\infty}a_n$。

没有思路。

> 20261207 按：这个技巧性太强了，移动一位错位，我觉得真题不大可能这么考。

![24](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBPRqz3OD9Ob6R2AsIl3Ln3WzDHgaLQACOBRrG7fmeVb0djyGHmx5cQEAAwIAA20AAz0E)

> 求 $\lim\limits_{n\to\infty}\frac{1}{n}\sqrt[n]{(n+1)(n+2)\cdots(n+n)}$。

没有思路。

> 20261207 按：没思路个几把，取 ln，然后黎曼积分和定义。
>
> $$\ln I = \lim_{n\to\infty} \frac{1}{n} \sum_{k=1}^{n} \ln\left(1 + \frac{k}{n}\right)$$

![25](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBPVqz3OQ6HPE4d8iPgpK0tcMEG4kzQACORRrG7fmeVare0otkGfq5QEAAwIAA20AAz0E)

> (2) 求极限 $\lim\limits_{n\to\infty}\frac{n!}{(a+1)(a+2)\cdots(a+n)}$，其中 $a>0$。

没有思路。

> 20261207 按：这道题可以说没有思路，但是不能说不会做。把 $n!$ 拆开来。
>
> $$x_n = \frac{1}{a+1} \cdot \frac{2}{a+2} \cdots \frac{n}{a+n} = \frac{1}{\left(1+\dfrac{a}{1}\right)\left(1+\dfrac{a}{2}\right)\cdots\left(1+\dfrac{a}{n}\right)}$$
>
> 然后呢？然后
>
> $$\left(1+\frac{a}{1}\right)\left(1+\frac{a}{2}\right)\cdots\left(1+\frac{a}{n}\right) \ge 1 + a\left(1 + \frac{1}{2} + \frac{1}{3} + \cdots + \frac{1}{n}\right)$$
>
> 在然后就是黎曼积分和然后夹逼定理。
>
> 这道题综合性就很强，可以注意。
>
> 这个放缩也很神秘啊，我觉得第一反应应该是取对数才对。
>
> $$\ln x_n = -\sum_{k=1}^{n} \ln\left(1 + \frac{a}{k}\right)$$
>
> 然后依旧不会做。$\ln(1+x) > \dfrac{x}{1+x}$。
>
> 这道题直到放缩技巧就好了我觉得真题不大可能这么考。记一下技巧。

![26](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBPZqz3Oe6xuLLvv_cPhakRQlVJpangACOhRrG7fmeVazQvPt74AZegEAAwIAA3gAAz0E)

> 设 $x_1=\sqrt6$，$x_2=\sqrt{6+\sqrt6}$，$\cdots$，$x_n=\sqrt{6+\sqrt{6+\sqrt{6+\cdots+\sqrt6}}}$，求极限 $\lim\limits_{n\to\infty}x_n$。

这道题证明上界用的是数学归纳法。

> 20261207 按：这道题主要是不知道要怎么说明上界存在。

![27](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBNxqz3G6WxiIP6gCyrZZEvJK0kmndgACHhRrG7fmeVbQBX0IP9J3kwEAAwIAA20AAz0E)

> 设 $x_1>0$，$x_{n+1}=1-e^{-x_n}$，$n=1,2,\cdots$。
>
> (1) 证明数列 $\{x_n\}$ 收敛，并求极限 $\lim\limits_{n\to\infty}x_n$。
>
> (2) 求极限 $\lim\limits_{n\to\infty}\frac{x_nx_{n+1}}{x_n-x_{n+1}}$。

对于这道题，$e^x\ge x+1$，如果将 $x$ 替换为 $-x$，符号不变。

> 20261207 按：如题。这个不等式我记得我错过好几次，现在不会了。

![28](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBPhqz3O7AAF9Lg6ra1jFimuZuIMc9iIAAjsUaxu35nlW1RPpoAxdgnUBAAMCAAN4AAM9BA)

> 设 $f(x)$ 可微，且 $0<f'(x)\le\frac{1}{2+x^2}$，数列 $x_0=A$，$x_n=f(x_{n-1})$，$n=1,2,\cdots$。证明 $\lim\limits_{n\to\infty}x_n$ 存在且是方程 $f(x)=x$ 的唯一实根。

没想到怎么做。

> 20261207 按：放在现在我会怎么做，两边同时取积分，可以得到 f(x) 有界，然后单调有界证。

![29](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBPlqz3PKPJ2DG_Bc2yZ4EGgGJg1HeAACPBRrG7fmeVZUNEVIe4uHiAEAAwIAA3gAAz0E)

> 类似地，设数列 $\{x_n\}$ 由 $x_1\in(-\infty,+\infty)$ 和 $x_{n+1}=\frac13x_n+\frac23-\frac12\int_1^{x_n}e^{-t^2}\,dt\ (n=1,2,\cdots)$ 所确定，证明：极限 $\lim\limits_{n\to\infty}x_n$ 存在并求此极限。

知道要去把后面的消掉，但是不知道怎么消。显然不是利用三角不等式去消（因为带了尾巴）

> 20261207 按：带了尾巴那就是用中值定理消掉，还能是啥？

![30](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBPpqz3Pa2ko-GIdMKdKxKUGXGiGVaQACPRRrG7fmeVZh1RlzRgZ2MwEAAwIAA20AAz0E)

> 若 $\lim\limits_{x\to-\infty}\left(\sqrt{x^2+x+1}+ax+b\right)=0$，求 $a,b$。

提取 $-x$ 后直接利用泰勒展开。尤其注意这道题是提取 $-x$。

> 20261207 按：注意这个负无穷，这个负无穷直到 5 天前还才坑我。
>
> 这类题通常出现在哪？考渐近线的时候。所以还是要注意啊！

![31](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBPtqz3Ptpmws95-VaGvcN4gNzz-ZvQACPhRrG7fmeVaDDoVj3b1EqQEAAwIAA3gAAz0E)

> 若 $\lim\limits_{x\to+\infty}\left[(x^n+7x^4+1)^m-x\right]=b$，$(n>4,b\ne0)$，求 $n,m,b$。

完全没有理解 $mn=1$。

> 20261207 按：当然其次，现在理解了。

![32](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBPxqz3P-jFQBSvjktWTShT0NU_pJEAACPxRrG7fmeVbyqJ_BysKVLgEAAwIAA3gAAz0E)

> 当 $x\to0$ 时，下列无穷小中最高阶的是
>
> - A. $(2+\tan x)^x-2^x$.
> - B. $(\cos x^2)^{\frac1x}-1$.
> - C. $\int_0^{1-\cos x}e^{xt}\sin t^2\,dt$.
> - D. $\int_{\sin x}^{1-\sqrt{\cos x}}\ln(1+t^3)\,dt$.

生搬硬套结论，不如硬算。

> 20261207 按：确实，套结论真不如硬算一下。套结论还会记错。
>
> 不过还是把结论写一下（只适用于上下限不同阶的情况）：
>
> $$\int_{\psi(x)}^{\varphi(x)} f(t)\,dt \sim \int_{\psi(x)}^{\varphi(x)} C t^k\,dt = \frac{C}{k+1}\Big[\varphi^{k+1}(x) - \psi^{k+1}(x)\Big]$$
>
> 依旧觉得不如硬算。做这类题主要就是要注意老头坑你，比如说给你什么 $e^x+1$，$1+cosx$ 之类的。

![33](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBP1qz3QS9Izf46dYt5yssrU2SLetBwACQBRrG7fmeVYeb8mjtER3DwEAAwIAA3gAAz0E)

> 已知 $\{x_n\},\{y_n\}$ 满足：$x_1=y_1=\frac12$，$x_{n+1}=\sin x_n$，$y_{n+1}=y_n^2\ (n=1,2,\cdots)$，则当 $n\to\infty$ 时，
>
> - A. $x_n$ 是 $y_n$ 的高阶无穷小。
> - B. $y_n$ 是 $x_n$ 的高阶无穷小。
> - C. $x_n$ 与 $y_n$ 是等价无穷小。
> - D. $x_n$ 与 $y_n$ 是同阶但不等价的无穷小。
>
> 20261207 按：2024 真题吧，很简单，套进去算一下就出来了。

![34](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBP5qz3QbOr_HhpAoQTrHBz9I932txgACQRRrG7fmeVYVuBzUQOgXkwEAAwIAA3gAAz0E)

> 讨论函数 $f(x)=\frac{x\arctan\frac{1}{x-1}}{\sin\frac{\pi}{2}x}$ 的连续性并指出间断点类型。

没有考虑 $k\pi$

> 20261207 按：如题，没有考虑 kpi。不过还可以注意一个情况，我记得在某年真题的 f(x,y) 那里考察了类似的。
>
> 可以注意，也就是一定不能忽略不常见的零点。

![35](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBP9qz3QrkjHmDtyeC9E1qOV5yianSAACQxRrG7fmeVaVjCAoknnMgQEAAwIAA3gAAz0E)

> 设 $f(x)$ 在 $(-\infty,+\infty)$ 上连续，且 $\lim\limits_{x\to\infty}\frac{f(x)}{x}=0$，试证存在 $\xi\in(-\infty,+\infty)$，使 $f(\xi)+\xi=0$.

对于这类题，一定是一条路：没有条件要创造条件。显然设 $g(x)$，然后利用第一个条件，同时除以 $x$，然后就很轻松可以去证明了。

> 20261207 按：放在现在来看就不难了。

## 武忠祥高数强化 1 刷第 2 章

![1](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBQABas90Rb7Lj0bJgZoeDLeaQ76pFAMAAkQUaxu35nlWFawqKFhv7HEBAAMCAAN4AAM9BA)

> 类似地，设 $f(x)$ 在 $x=a$ 处可导，且 $f(a)\ne0$，则
>
> $\lim\limits_{n\to\infty}\left[\frac{n\int_a^{a+\frac1n}f(x)\,dx}{f(a)}\right]^n=$ ______。

洛与不洛的问题，需要深度辨析。

> 20261207 按：能不能洛？显然这道题取 ln 之后然后凑定义即可。

![2](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBQFqz3TniPjWftzh8xVGB3JhqZMZ6QACRRRrG7fmeVZx4vvBzpg2PAEAAwIAA3gAAz0E)

> 设函数 $f(x)$ 在 $x=0$ 处连续，且 $\lim\limits_{x\to0}\left[\frac{f(x)}{x}+\frac{\ln(1+x)}{x^2}\right]=\frac32$，则
>
> - A. $f(0)=0,f'(0)=2$.
> - B. $f(0)=0,f'(0)=1$.
> - C. $f(0)=-1,f'(0)=2$.
> - D. $f(0)=-1,f'(0)=1$.

泰勒公式，使用配凑法的时候，跳步导致 $x$ 和 $x^2$ 系数配错（分母）。

> 20261207 按：注意合并的时候，f 上得带一个 x。

![3](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBQJqz3T43a5KRyAkgjOazRbv7Uc_RwACRxRrG7fmeVb1ODoXsGMYigEAAwIAA3gAAz0E)

> 设函数 $f(x)$ 在 $x=0$ 处连续，下列命题错误的是
>
> - A. 若 $\lim\limits_{x\to0}\frac{f(x)}{x}$ 存在，则 $f(0)=0$.
> - B. 若 $\lim\limits_{x\to0}\frac{f(x)+f(-x)}{x}$ 存在，则 $f(0)=0$.
> - C. 若 $\lim\limits_{x\to0}\frac{f(x)}{x}$ 存在，则 $f'(0)$ 存在。
> - D. 若 $\lim\limits_{x\to0}\frac{f(x)-f(-x)}{x}$ 存在，则 $f'(0)$ 存在。

注意直接法和间接法的问题。对于 $D$，经典的反例，也就是 $|x|$。

> 20261207 按：ABC 很容易说明是对的，对于 D，分子 $f(x) - f(-x)$ 里两个都是动点（$x$ 和 $-x$ 同时动），没有钉死在定点 $f(0)$ 上。这种“双动点”的极限（对称导数）只是 $f'(0)$ 存在的必要非充分条件——它存在时，不仅推不出 $f'(0)$ 存在，连单侧导数存在都推不出来。
>
> 双动点会抵消掉函数的偶部分。
>
> 还可以举两个反例：
>
> 反例 1： $f(x) = \sqrt{\vert{}x\vert{}}$
>
> 反例 2： $f(x) = \begin{cases} x\sin\dfrac{1}{x}, & x\ne 0 \\ 0, & x=0 \end{cases}$
>
> $$\lim_{x\to 0}\big[A(x) + B(x)\big] \stackrel{\color{red}{?}}{=} \lim_{x\to 0}A(x) + \lim_{x\to 0}B(x)$$

![4](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBQNqz3UKWFUAAe3JYUH_kDEHiV-5qyoAAkkUaxu35nlWo8kTOiWV08sBAAMCAAN4AAM9BA)

> 函数 $f(x)=\sqrt[3]{(x+3)(x+1)|x^3-x|}$ 不可导点的个数为 ______。

这道题尤其需要注意，前面的 $-3$ 本身也是不可导点。

> 20261207 按：注意这个是 1/3 次方，x=-3 本身就是不可导点。所以这道题的不可导点只有 x=-1。

![5](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBQRqz3UZzWO75rjdrCAscMLz2M9ZqgACShRrG7fmeVbhl-V6YC0VzQEAAwIAA3gAAz0E)

> 设函数 $f(x)$ 连续，给出下列四个条件
>
> (1) $\lim\limits_{x\to0}\frac{|f(x)|-f(0)}{x}$ 存在；
>
> (2) $\lim\limits_{x\to0}\frac{f(x)-|f(0)|}{x}$ 存在；
>
> (3) $\lim\limits_{x\to0}\frac{|f(x)|}{x}$ 存在；
>
> (4) $\lim\limits_{x\to0}\frac{|f(x)|-|f(0)|}{x}$ 存在；
>
> 其中能得到“$f(x)$ 在 $x=0$ 处可导”的条件个数是
>
> - A. 1.
> - B. 2.
> - C. 3.
> - D. 4.

细致分析即可。

> 20261207 按：2025 真题，初见绝对错，当然现在能分析明白了。

![6](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBQVqz3U2zhIBrx-ax5LV63mfi4e62gACSxRrG7fmeVb6mhhm46z2UQEAAwIAA3gAAz0E)

> 已知曲线的极坐标方程是 $r=1-\cos\theta$，求该曲线上对应于 $\theta=\frac{\pi}{2}$ 处的切线和法线的直角坐标方程。

只需要把握 $\tan x$ 的几何意义即可。

> 20261207 按：确实，这道题我记得也是某年真题，不如把我明白几何意义，然后用几何意义推就好了。

![7](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBQZqz3VMHzyM4uswxYjdgPb_4YVwdQACTBRrG7fmeVbhdbkwXyFvbwEAAwIAA3gAAz0E)

> 已知 $y=f\left(\frac{3x-2}{3x+2}\right)$，$f'(x)=\arctan x^2$，则 $\left.\frac{dy}{dx}\right|_{x=0}=$ ______.

二刷犯了类似的错误，忘记把平方算进去了。

> 20261207 按：如题。代入的时候要再扫一眼。

![8](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBQdqz3VZdgABxrPDrxZC2XpAbStU8ToAAk0Uaxu35nlWlpfDA7aL50EBAAMCAAN4AAM9BA)

> 设 $\varphi(x)=\begin{cases}x^3\sin\frac1x,&x\ne0,\\0,&x=0,\end{cases}$ 函数 $f(x)$ 可导，求 $F(x)=f(\varphi(x))$ 的导数。

注意导数的链式法则可以直接用。

> 20261207 按：如题，导数的链式求导法则可以直接用的前提是什么？内外层都在那个点存在导数就能用。
>
> 这类题还有一个问题，就是 f(x,y) 的时候，要注意题目有没有给一阶导函数连续，就不能直接求导，应该用函数定义去解。

![9](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBQhqz3VqwQlqafRAHh0rrceIAlOw4wACThRrG7fmeVYESULBvh61cwEAAwIAA3gAAz0E)

> 设可导函数 $y=y(x)$ 由方程 $\sin x-\int_x^y\varphi(u)\,du=0$ 确定，其中可导函数 $\varphi(u)>0$，且 $\varphi(0)=\varphi'(0)=1$，求 $y''(0)$.

本题主要就是变量太多了，容易混淆，事实上搞清楚即可。对于这道题，错题重刷的时候也是错的。

> 20261207 按：确实如此，这道题 2 刷的时候也是类似的问题。
>
> 搞清楚变量。说到搞清楚变量，其实还有一个问题，就是在考场上的时候，一定要写明白，比如说 f'x(1,1) 之类的，而不是只写 f'x。

![10](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBQlqz3ZlFmgCdqX0KC8x9FkULTUcKQACTxRrG7fmeVbf8yfy3JadGgEAAwIAA3gAAz0E)

> 设 $y=y(x)$ 由 $\begin{cases}x=3t^2+2t+3\\e^y\sin t-y+1=0\end{cases}$ 确定，求 $\left.\frac{d^2y}{dx^2}\right|_{t=0}$.

使用硬求算错了。注意公式法。

> 20261207 按：感觉不如硬算。考场上肯定一下想不到公式法。注意一下有公式法的思路即可，用定义去推。

![11](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBQpqz3ZzrhumfG_xxVaH85NHue4jLwACUBRrG7fmeVaRfI2k1_Xx9AEAAwIAA3gAAz0E)

> 设 $y=f(x)$ 的反函数是 $x=\varphi(y)$，且 $f(x)=\int_1^{x^2}e^{t^2}\,dt+1$，则 $\varphi''(1)=$ ______。

谁是 $x$，谁是 $y$，属于是经典的问题。

> 20261207 按：如原始分析，谁是 x，谁是 y 必须分清楚。

![12](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBQtqz3ctxfMi1gk4S9a0qOGyEtuKtAACUxRrG7fmeVZjNQMzH4wrpQEAAwIAA3gAAz0E)

> 求函数 $f(x)=x^2\ln(1+x)$ 在 $x=0$ 处的 $n(n>2)$ 阶导数。

注意使用泰勒展开的时候是把 $0$ 带进去的。

> 20261207 按：泰勒公式展开后求导即可。

![13](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBQxqz3dGQvr1wYx_92BgYyz5ok8RRAACVBRrG7fmeVYWpYwi0cKnlgEAAwIAA3gAAz0E)

> 设 $f(x)$ 有二阶连续导数，且 $f'(0)=0$，$\lim\limits_{x\to0}\frac{f''(x)}{|x|}=1$，则
>
> - A. $f(0)$ 是 $f(x)$ 的极大值。
> - B. $f(0)$ 是 $f(x)$ 的极小值。
> - C. $(0,f(0))$ 是曲线 $y=f(x)$ 的拐点。
> - D. $f(0)$ 不是 $f(x)$ 的极值，$(0,f(0))$ 也不是曲线 $y=f(x)$ 的拐点。

本题的问题是脑子抽了想错了，所以最后选错了。

> 20261207 按：做这类题最重要的做法就是用定义慢慢推，不要急和俺寻思。首先可以搞出来 f''(0)=0，并且正负，反正 C 应该是对的......？
>
> 很好，俺寻思了。f''(0)=0 本身确实为 0，然后分析当 x>0 的时候，f''(x)>0，当 x<0 时，底下是 -x，-x 也是 >0，f''(x)>0。反正尤其注意就是了。f''(x)>0，所以是极小值。

![14](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBQ1qz3giNUJOac3gHaJZI3vS3FOeEQACWhRrG7fmeVaPZGxXtC-IzwEAAwIAA3gAAz0E)

> 设 $f(x)$ 有二阶连续导数，且 $f'(0)=0$，$\lim\limits_{x\to0}\frac{f''(x)+f(x)-f(-x)}{|x|}=1$ 则
>
> - A. $f(0)$ 是 $f(x)$ 的极大值。
> - B. $f''(0)>0$，$f(0)$ 是 $f(x)$ 的极小值。
> - C. $(0,f(0))$ 是曲线 $y=f(x)$ 的拐点。
> - D. $f(0)$ 是 $f(x)$ 的极值，$(0,f(0))$ 不是曲线 $y=f(x)$ 的拐点。

关于这道题的辨析详见 2 刷。

> 20261207 按：等下看 2 刷，主要就是稳扎稳打分析，以及不要脑测，一定是要写，写出来，写出来，三步走。

![15](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBQ5qz3g1tUO3uormOK-eKZYssu8XtQACWxRrG7fmeVbiMJqbw2i9DAEAAwIAA3gAAz0E)

> 设 $f(x)$ 二阶可导，且 $\lim\limits_{h\to0}\frac{f(x_0+h)-f(x_0)-f'(x_0)}{h^2}=a\ne0$，试讨论 $f(x)$ 在 $x_0$ 点的极值。

洛不洛的问题，当然这道题也可以直接用领域法去做。

> 20261207 按：如题设分析，我当初是灵光一闪用邻域法，现在看上去肯定是求导。

![16](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBQ9qz3hMXNMzR5yKgjusVKXJc-HJcwACXBRrG7fmeVY-Uur9f_q_SQEAAwIAA3gAAz0E)

> 设 $a_1,a_2,\cdots,a_n$ 为任意实数，求证方程 $a_1\cos x+a_2\cos 2x+\cdots+a_n\cos nx=0$ 在 $[0,\pi]$ 内必有实根。

罗尔定理。

> 20261207 按：现在看来就是很公式化的题目了，罗尔定理即可。当然第一步是积分一下。

![17](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBRBqz3hfjZrf1C1nzv7zdksEQe0-4AACXRRrG7fmeVYAAVlsLmNj8WUBAAMCAANtAAM9BA)

> 试证方程 $2^x-x^2=1$ 有且仅有三个实根。

罗尔定理推论。

> 20261207 按：如题分析，这道题也是做过特别多次了，现在早就拟合了。

![18](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBRFqz3hvnSSAh4nFiyosBWinFrvJGAACXhRrG7fmeVbW55pID1wHJwEAAwIAA3gAAz0E)

> 设当 $x>0$ 时，方程 $kx+\frac{1}{x^2}=1$ 有且仅有一个解，试求 $k$ 的取值范围。

分离参数。

> 20261207 按：做这类题前，参变分离第一位，我在分析张宇基础 30 讲的时候就有分析过。

![19](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBRJqz3h-Zs9g4vOn6DPSZKnQwZkQAgACXxRrG7fmeVZjDHqkFeKQxAEAAwIAA3gAAz0E)

> 设 $f''(x)<0$，$f(1)=2$，$f'(1)=-3$，求证：$f(x)=0$ 在 $(1,+\infty)$ 有且仅有一个实根。

这道题主要是分析方法，可以很容易得到 $f'(1)<0$，从而由于单调递减，可以得到之多一个零点。

当然这道题也可以采用泰勒公式进行分析。

> 20261207 按：初见杀问题。而且绝对这道题是改编自 2009 的第 5 题选择。

![20](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBRNqz3iU6P4HHtAFZ9s1jRhF9QFyJgACYBRrG7fmeVYnWQmoJkRzYwEAAwIAA3gAAz0E)

> 设 $\lim\limits_{x\to0}\frac{f(x)}{x}=1$，且 $f''(x)>0$，证明：$f(x)\ge x$。

主要注意可以用泰勒公式和拉格朗日中值定理进行分析。

> 20261207 按：这类题主要就是看如何分析了，总是忘记如何分析。

![21](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBRRqz3ioG-N62U5X_YjhZsSyxaQWVwACYRRrG7fmeVaNFouRfLvJhQEAAwIAA3gAAz0E)

> (1) 设 $f(x)$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内可导，试证存在 $\xi\in(a,b)$，使
>
> $f'(\xi)=\frac{f(\xi)-f(a)}{b-\xi}$。

不要盲目套公式，可以逐项分析。

> 20261207 按：如题分析，主要就是怕忘了如何分析。

![22](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBRVqz3i3ByZ4K-ZxOUNXUJadEKeSMwACYhRrG7fmeVa2PT7qJicRHAEAAwIAA3gAAz0E)

> 设 $f(x)$ 在 $[0,1]$ 上连续，$f(0)=0$，$\int_0^1 f(x)dx=0$。求证：存在 $\xi\in(0,1)$，使 $\int_0^\xi f(x)dx=\xi f(\xi)$。

变限积分这里可以用分段函数来表达。

> 20261207 按：一样，变限积分用分段函数表达，我觉得这个就是我为什么混淆 f(x) 连续性的问题吧。

![23](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBRZqz3jJ8jWOy1O3mbyWUjAYJJClqQACYxRrG7fmeVYuVc5mhyq9ygEAAwIAA3gAAz0E)

> 类似地，设 $f(x)$ 在 $[0,1]$ 上二阶可导，且 $f(0)=f'(0)=f''(0)=f(1)=0$，证明存在 $\xi\in(0,1)$，使得 $\xi^2f''(\xi)-2f(\xi)=0$。

自己构造出来的函数如果还是带有‘，再网上想一层。

> 20261207 按：分析范式。

![24](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBRdqz3jasSvg8asDf3WlEGJf77E30QACZBRrG7fmeVYc2V8Muc1rWAEAAwIAA3gAAz0E)

> (1) 设 $f(x)$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内可导 $(a>0)$，且 $f(a)=f(b)=1$，试证存在 $\xi,\eta\in(a,b)$，使得 $\left(\frac{\eta}{\xi}\right)^{n-1}=f(\xi)+\frac{\xi}{n}f'(\xi)$。

次数问题。

> 20261207 按：这个我记得应该是当时 n 次数搞错了。

![25](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBRhqz3jnz7D5-qjjVNnMD18aww1KKQACZRRrG7fmeVapPlIhxV5RtAEAAwIAA3gAAz0E)

> 设 $f(x)$ 在 $[0,1]$ 上连续，在 $(0,1)$ 内可导，且 $f(0)=0$，$f(1)=1$，试证对任意给定的正数 $a,b$，在 $(0,1)$ 内一定存在互不相同的 $\xi,\eta$，使 $\frac{a}{f'(\xi)}+\frac{b}{f'(\eta)}=a+b$。

这种题被这道题的上一题影响了，想着一定是 $f(c)=1-c$。

> 20261207 按：放在现在就是踩点然后公式化分析。
>
> 确实挺公式化的。

## 武忠祥高数强化 1 刷第 3 章

![1](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBVtq0H4MXnPp-ZXcxML0oa4QsvwqmQACjBJrG6jniFbWWlRAYb6cjgEAAwIAA3gAAz0E)

> 设 $F(x)$ 为 $f(x)$ 的原函数，且当 $x\ge0$ 时，$F(x)f(x)=\frac{xe^x}{2(1+x)^2}$，已知 $F(0)=1$，$F(x)>0$，求 $f(x)$。

路是对的，主要的问题是做到最后一步的时候没想到直接利用原条件进行化简。

> 20261207 按：这道题 G 然后分析，思路其实挺顺的，确实就是最后没想到直接利用原题目化简，在那里又算了半天。

![2](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBVxq0H4lSuQlHX5XPtcFlF-VUakLJQACjRJrG6jniFbcCyZNOkNcXgEAAwIAA3gAAz0E)

> 设 $f(x)$ 连续，且 $\lim\limits_{x\to+\infty}f(x)=1$，则 $\lim\limits_{x\to+\infty}\int_x^{x+2}t\sin\left(\frac{3}{t}\right)f(t)dt=$ ______。

没想到用积分中值定理。

> 20261207 按：放在现在，没想到积分中值定理可以跳了。

![3](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBV1q0H6Pkj_-YPzwcNFfLwINIGdNLQACjhJrG6jniFZZ6O0bV8ktCwEAAwIAA20AAz0E)

> 求极限 $\lim\limits_{n\to\infty}\int_0^1 x^n\sqrt{1+x^2}\,dx$。

这道题被当初基础 1000 的那道题给绊住了，老是想着分部积分。

> 20261207 按：正确思路是利用广义积分中值定理把根号弄出去，然后夹逼定理搞出来事 0。

![4](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBV5q0IDMO-4ow81NOaBRifq1J9qpBwACkBJrG6jniFZYWznUSyroUwEAAwIAA3gAAz0E)

> 如图，连续函数 $y=f(x)$ 在区间 $[-3,-2],[2,3]$ 上的图形分别是直径为 1 的上、下半圆周，在区间 $[-2,0],[0,2]$ 上的图形分别是直径为 2 的下、上半圆周，设 $F(x)=\int_0^x f(t)dt$，则下列结论正确的是
>
> - [图示] $xOy$ 坐标系中画出的连续曲线 $y=f(x)$（图 3-1），在 $[-3,3]$ 上由四段半圆周首尾相接构成
>
> - A. $F(3)=-\frac{3}{4}F(-2)$
> - B. $F(3)=\frac{5}{4}F(2)$
> - C. $F(-3)=\frac{3}{4}F(2)$
> - D. $F(-3)=-\frac{5}{4}F(-2)$

这道题尤其需要注意，尽管变限积分表示的是面积，但是，这道题当 $x<0$ 的时候，应该上下限变一下，从容改变 $\pm$。

> 20261207 按：本质想当然分析了。

![5](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBV9q0IDk410Rc6JoBfVAw9WG0tYndAACkRJrG6jniFZqon0wj4gzGgEAAwIAA3gAAz0E)

> 设连续函数 $f(x)$ 在 $(-\infty,+\infty)$ 内满足 $f(x)=f(x-\pi)+\sin x$，且 $\int_0^\pi f(x)dx=\frac{\pi^2}{2}$，则 $\int_\pi^{2\pi}f(x)dx=$ ______。

没想到利用变限积分。

> 20261207 按：初见杀了属于是，这道题改编自 2023 还是哪一年的真题，反正是近些年的真题。
>
> 设变限积分函数，现在是很自然的了。

![6](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBWBq0IELOb2WwIVtofB8kPLhwreL1AACkhJrG6jniFZOrNgD7JoD1QEAAwIAA3gAAz0E)

> 若 $f(x)=x-\int_0^{2a}\sqrt{2ax-x^2}f(x)dx$，其中 $a>0$，则 $f(x)=$ ______。

主要是计算问题。

> 20261207 按：计算问题就很神秘了，这个属于是当时计算功底很烂。

![7](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBWFq0IEijhVjqQ4YQPVBAvwyQyJfDQACkxJrG6jniFYPxEUHQtCAswEAAwIAA20AAz0E)

> 设 $f(x)$ 连续，且 $f(1)=1$，求 $\lim\limits_{x\to1}\frac{\int_1^x f(xt)dt}{x^3-1}$。

这类题经典需要注意变元怎么变。

> 20261207 按：本质上就是嫌麻烦，当时觉得这类题很麻烦，不想换元，那么除了换元还能干啥呢？换元之后，然后就特别简单了。
>
> 这里还可以注意一下一些处理手法，f(x) 只是连续。

![8](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBWJq0IEye0iMrmnghzR6PZqlv35S5QAClBJrG6jniFZtcVxOVSFRFAEAAwIAA3gAAz0E)

> 设函数 $f(x)$ 在 $(0,+\infty)$ 内连续，$f(1)=\frac{5}{2}$，且对所有 $x,t\in(0,+\infty)$ 满足条件 $\int_1^{xt}f(u)du=t\int_1^x f(u)du+x\int_1^t f(u)du$，求 $f(x)$。

1 刷的时候不会做，错题冲刷得时候没有注意 $\frac{5}{2}\times x$，结果求导了之后 $x$ 还保留。

> 20261207 按：先对 t 求导，再对 x 求导就好了。

![9](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBWNq0IFkc3JXAAFkW-be_jzxNmDdqocAApUSaxuo54hWKxXyIRTAhYgBAAMCAAN4AAM9BA)

> 设 $I_1=\int_0^1\frac{x}{2(1+\cos x)}dx$，$I_2=\int_0^1\frac{\ln(1+x)}{1+\cos x}dx$，$I_3=\int_0^1\frac{2x}{1+\sin x}dx$，则
>
> - A. $I_1<I_2<I_3$
> - B. $I_2<I_3<I_1$
> - C. $I_1<I_3<I_2$
> - D. $I_2<I_1<I_3$

本题是对的，但是需要再看。

> 20261207 按：某年真题。这道题的做法就是逼近 0，然后迎刃而解 A。不然还能怎么做？

![10](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBWRq0IF7xSPM-GHz7djNJ5B7_Lq-jAAClhJrG6jniFansQfu79mVJAEAAwIAA3gAAz0E)

> 设 $f(x)$ 在 $[0,1]$ 上有连续导数，且 $f(0)=0$。求证：$\int_0^1 f^2(x)dx\le\frac{1}{2}\int_0^1 f'^2(x)dx$。

柯西积分不等式，没招，这个回头和二重积分最后那里专门去看。

> 20261207 按：柯西积分不等式如下：
>
> $$\left(\int_a^b u v\,dt\right)^2 \le \left(\int_a^b u^2\,dt\right)\left(\int_a^b v^2\,dt\right)$$
>
> $$f(x) = f(x) - f(0) = \int_0^x f'(t)\,dt$$
>
> 然后 1 带进去放所以在就做出来了。
>
> 明天复盘的时候还能碰到一样的题，所以这里就先跳了。我觉得真题不大可能这么考。

![11](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBWVq0IGQlDp-VrrPECDaAr6ewhEEaQAClxJrG6jniFYSI4yEhLwrtgEAAwIAA3gAAz0E)

> 设 $m,n$ 均是正整数，则反常积分 $\int_0^1\frac{\sqrt[m]{\ln^2(1-x)}}{\sqrt[n]{x}}dx$ 的收敛性
>
> - A. 仅与 $m$ 的取值有关。
> - B. 仅与 $n$ 的取值有关。
> - C. 与 $m,n$ 的取值都有关。
> - D. 与 $m,n$ 的取值都无关。

事实上，这道题直到 2 刷完基础 1000 之后才彻底理解了怎么做。

> 20261207 按：这道题应该是 2009 真题，就像是上面说的，2 刷完基础 1000 之后才理解怎么做。此外还需要注意，m 和 n 都是正整数。

![12](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBWZq0IGilVUxSvaEGXqVFE5oJ_o_owACmBJrG6jniFZsYAM3W8LkqQEAAwIAA3gAAz0E)

> 设 $p$ 为常数，若反常积分 $\int_0^1\frac{\ln x}{x^p(1-x)^{1-p}}dx$ 收敛，则 $p$ 的取值范围是
>
> - A. $(-1,1)$.
> - B. $(-1,2)$.
> - C. $(-\infty,1)$.
> - D. $(-\infty,2)$.

理解了就不难了，之前始终没有理解。

> 20261207 按：依旧对 P 积分的理解。哦对了，这道题是 0,1，所以利用 P 积分的时候都是 $<1$。

![13](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBWdq0IGynE-TCa-gk3wS-yo3wQ3gPAACmRJrG6jniFYq0DLbibtYtQEAAwIAA3gAAz0E)

> 过点 $(1,0)$ 作曲线 $y=x^2$ 的切线，该切线与曲线 $y=x^2$ 及 $x$ 轴围成平面图形 $D$。
>
> (1) 求 $D$ 的面积 $A$；
>
> (2) 求 $D$ 绕 $x$ 轴旋转一周所得旋转体的体积 $V$；
>
> (3) 求 $D$ 绕 $y$ 轴旋转一周所得旋转体的体积 $V$；
>
> (4) 求 $D$ 绕直线 $y=4$ 旋转一周所得旋转体的体积 $V$。

第 3 问为低级错误，$x$ 凑进去的时候系数配错。

> 20261207 按：这类题放在现在就是基础中的基础，必须得碾过去的。
>
> 我在后面再看一遍旋转体，反正就是利用强化的知识，旋转起来。

![14](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBWhq0IHH3b2t9qMBn8zKs8mbJf7s6QACmhJrG6jniFYFjMK0Unub_wEAAwIAA3gAAz0E)

> 设对数螺线 $r=e^\theta(0\le\theta\le\pi)$ 及射线 $\theta=0$ 和 $\theta=\pi$ 围成平面图形 $D$。
>
> (1) 求 $D$ 的面积 $A$；
>
> (2) 求 $D$ 绕极轴旋转一周所得旋转体的体积 $V$。

对于本题的 1，对 $r$ 积分不要和对 $e$ 积分搞混淆。

> 20261207 按：这道题感觉像某年的真题改编而来，反正面对这类题的要义就是慢慢分析，以及小心谨慎，其他都是耐下性子的计算。

![15](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBWlq0IHYW0-NnDMnacK_a5WzcT9HYQACmxJrG6jniFbcVVjPuZEyxwEAAwIAA20AAz0E)

> 设星形线 $\begin{cases}x=a\cos^3t,\\ y=a\sin^3t.\end{cases}$ 求：
>
> (1) 它所围的面积；
>
> (2) 它的周长；
>
> (3) 它绕 $x$ 轴旋转而成旋转体的体积和侧面积。

对于这道题，利用换元法的思想 + 二重积分来理解。

> 20261207 按：利用换元的思想，这个思想，我在做后面的时候会忘，所以很神秘。

![16](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBWpq0IIQFH8FAmpa818hPtkhDGzp_wACnRJrG6jniFa10_-rRionDwEAAwIAA3gAAz0E)

> 某闸门的形状与大小如下图所示，闸门的上部为矩形 $ABCD$，其中 $DE=EC=1m$，下部由二次抛物线与线段 $AB$ 所围成。当水面与闸门的上端相平时，欲使闸门矩形部分承受的水压力与闸门下部承受的水压力之比为 $5:4$，则闸门矩形部分的高 $h$ 应为多少 $m$(米)？

没想到可以计算出抛物线。

> 20261207 按：这没什么好说的，物理现在轻轻松松了。

![17](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBWtq0IJm2rCJ9sgq8AkUFF53PCaLIwACnhJrG6jniFb3PPhmduaJPgEAAwIAA3gAAz0E)

> 一容器的内侧是由曲线 $y=x^2$ 绕 $y$ 轴旋转而成的曲面，其容积为 $72\pi m^3$，其中盛满水，若将容器中的水从容器的顶部抽出 $64\pi m^3$，至少需做多少功？(长度单位：m，重力加速度为 $g\,m/s^2$，水的密度为 $10^3kg/m^3$)

抽水做功是对重力做功。

> 20261207 按：也是从这道题开始，我才基本明白这类题怎么做。

## 武忠祥高数强化 1 刷第 4 章

![1](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBWxq0IKFmec-7TS9GyBk9fGlttlkUAACnxJrG6jniFZZBccEg585GAEAAwIAA3gAAz0E)

> (1) $y'+xy^2-y^2=1-x$.
>
> (2) $xy'+y=2\sqrt{x}\sqrt{y}$.

对于第 1 题，属于基本功问题，C（fx）直接把 c 忽略了。注意多个常系数。

对于第 2 题，尤其要注意特解。特解的情况下可以不求出完整的再解系数，可以先猜后解。

> 20261207 按：这两道题放在现在来看，感觉是初见杀。总之，相信自己才是王道。

![2](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBW1q0IKyKRF0TwQBAvH-wR4qqE1XMAACqBJrG6jniFY6gp6zzrckmQEAAwIAA3gAAz0E)

> 设 $f(x)=\sin x-\int_0^x(x-t)f(t)dt$，其中 $f(x)$ 为连续函数。求 $f(x)$。

注意对变限积分的求导问题。

> 20261207 按：放在现在来看，利用区间再现就可以秒了这类问题......吗？
>
> 犯了本本主义的错误，这道题需要换元吗？显然不需要，拆开来求导即可。

![3](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBW5q0ILDu1KRj_gfyekUjitbLE6u7QACqRJrG6jniFbfK6tFe7nzXAEAAwIAA3gAAz0E)

> 设连续曲线 $y=f(x)$ 为连接 $A(1,0)$ 与 $B(0,1)$ 的弧段且位于弦 $AB$ 的上方 (如图 4-1)，$P(x,y)$ 为其上任意一点，弦 $BP$ 与该曲线围成的面积为 $x^3$，试求该曲线方程。

注意两个问题：谁是 $X$ 谁是 $x$；可以利用面积相减来化简，不一定要求出直线坐标方程。

> 20261207 按：如题分析。当时做真题的时候也是一样，一定是先考虑能不能面积相减做。

![4](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBW9q0ILSR3ZSEVMl3zP5GnridfH90QACqhJrG6jniFZWyHjfGyklzgEAAwIAA3gAAz0E)

> 设 $y(x)\ (x\geqslant 0)$ 二阶可导，且 $y'(x)>0$，$y(0)=1$，过 $y=y(x)$ 上任意点 $P(x,y)$ 作该曲线的切线及 $x$ 轴的垂线，上述两直线与 $x$ 轴所围三角形面积记为 $S_1$，区间 $[0,x]$ 上以 $y=y(x)$ 为曲边的曲边梯形面积记为 $S_2$，且 $2S_1-S_2=1$，求 $y(x)$.

1 刷的时候没做，错题重刷的时候三角形是什么错了。

其实也是一个经典的错误，坐标值不等于长，而应该坐标值之差。

> 20261207 按：某年的真题应该，我估计是 2020 年的真题。这类描述频繁的出现在真题里。我认为做这类题的时候，绘图绘完之后，第一步应该是什么，重新读题，看看自己画的图是否正确。
>
> 我在这上面吃了无数亏了。

## 武忠祥高数强化 1 刷第 5 章

![1](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBXBq0ILi9qaSpi-eQscBykpPcsY-kAACqxJrG6jniFZR7yMDq627BgEAAwIAA3gAAz0E)

> 已知函数 $f(x,y)=\begin{cases}(x^2+y^2)\cdot\sin\dfrac{1}{xy}, & xy\neq 0,\\ 0, & xy=0,\end{cases}$ 则在点 $(0,0)$ 处
>
> - A. $\dfrac{\partial f(x,y)}{\partial x}$ 连续，$f(x,y)$ 可微。
> - B. $\dfrac{\partial f(x,y)}{\partial x}$ 连续，$f(x,y)$ 不可微。
> - C. $\dfrac{\partial f(x,y)}{\partial x}$ 不连续，$f(x,y)$ 可微。
> - D. $\dfrac{\partial f(x,y)}{\partial x}$ 不连续，$f(x,y)$ 不可微。

先求后代？先代后求？忽略了定义。

> 20261207 按：依旧，定义。题目哪里说这个函数有一阶连续的导数？对吧。

![2](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBXFq0IL61hErR2RH11k-VPswtqKpZwACrBJrG6jniFaeq0a5sDUEcAEAAwIAA3gAAz0E)

> 如果函数 $f(x,y)$ 在 $(0,0)$ 处连续，那么下列命题正确的是
>
> - A. 若极限 $\lim\limits_{x\to 0\atop y\to 0}\dfrac{f(x,y)}{|x|+|y|}$ 存在，则 $f(x,y)$ 在 $(0,0)$ 处可微。
> - B. 若极限 $\lim\limits_{x\to 0\atop y\to 0}\dfrac{f(x,y)}{x^2+y^2}$ 存在，则 $f(x,y)$ 在 $(0,0)$ 处可微。
> - C. 若 $f(x,y)$ 在 $(0,0)$ 处可微，则极限 $\lim\limits_{x\to 0\atop y\to 0}\dfrac{f(x,y)}{|x|+|y|}$ 存在。
> - D. 若 $f(x,y)$ 在 $(0,0)$ 处可微，则极限 $\lim\limits_{x\to 0\atop y\to 0}\dfrac{f(x,y)}{x^2+y^2}$ 存在。

本质是对高阶无穷小的理解错误。

> 20261207 按：这道题是 2022 还是 2024 的真题。当时对等价无穷小的理解很有问题啊。
>
> 重新来看这道题，CD 二选一，那么由于 $f(x,y) = f(0,0) + Ax + By + o(\sqrt{x^2+y^2})$，所以可以排除 CD，CD 都是有问题的。B 的话可以直接凑出来可微性。
>
> 所以，不要想当然啊，我一开始还是想当然认为 CD 二选一对吧？

![3](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBXJq0IMJZEuV_8L-wQEhjTkB_VMcTQACrRJrG6jniFauIReq7TYOvgEAAwIAA3gAAz0E)

> 设 $f(x,y)=|x-y|\varphi(x,y)$，其中 $\varphi(x,y)$ 在点 $(0,0)$ 的某邻域内连续，问
>
> (1) $\varphi(x,y)$ 应满足什么条件才能使 $f'_x(0,0)$ 和 $f'_y(0,0)$ 都存在？
>
> (2) 在上述条件下 $f(x,y)$ 在 $(0,0)$ 点是否可微？

这道题其实是不会求最后的不等式？我在 2 刷时的想法是拆成 $y>x$ 和 $y<x$ 讨论，这道题则是直接判断有界。

> 20261207 按：当然，当时这道题是做对了的，没什么可说的。

![4](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBXNq0IMlaMXq_tKktr-3qmhBzKUjbgACrhJrG6jniFYxmTDnWubGXgEAAwIAA3gAAz0E)

不多评价，这个是懂得都懂。

> 20261207 按：放在现在来看，其实也没什么可说的。总之就是一边拉格朗日凑，一边连续凑。

![5](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBXRq0IM1u8tfr6nGj9Q6jD9CkMZ6-wACrxJrG6jniFaqZPmAQmpSHAEAAwIAA3gAAz0E)

> 设 $f(x,y,z)=\sqrt[z]{\dfrac{x}{y}}$，则 $\mathrm{d}f(1,1,1)=$ ______.

在先代后求的时候，一定要注意谁是常量，谁是自变量。

> 20261207 按：某年真题。方法是先代后求。
>
> 当然先求后代也不是不行就是了，比较麻烦。
>
> 那么什么时候不能用先代后求呢？
>
> 1. 高阶混合偏导，得第二步的时候才可以先代后求
> 2. 变量之间不互相独立，比如说 $z=z(x,y)$
> 3. 分段函数。

![6](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBXVq0INErWSqCtJ6DJ83pFticYjtEgACsBJrG6jniFbtN2VfYTvrtAEAAwIAA3gAAz0E)

> 已知函数 $f(u,v)$ 具有二阶连续偏导数，且函数 $g(x,y)=f(2x+y,3x-y)$ 满足
>
> $\dfrac{\partial^2 g}{\partial x^2}+\dfrac{\partial^2 g}{\partial x\partial y}-6\dfrac{\partial^2 g}{\partial y^2}=1.$
>
> (Ⅰ) 求 $\dfrac{\partial^2 f}{\partial u\partial v}$；
>
> (Ⅱ) 若 $\dfrac{\partial f(u,0)}{\partial u}=ue^{-u}$，$f(0,v)=\dfrac{1}{50}v^2-1$，求 $f(u,v)$ 的表达式。

没做。

> 20261207 按：只能说还好没做，这道题是 2024 还是 2025 的真题，反正不会难，计算量大点罢了。

![7](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBXZq0INW-gYjY_xU9qGEQWfq6rz20wACsRJrG6jniFbBPx09lfZP9wEAAwIAA3gAAz0E)

> 设 $f(u)$ 具有二阶连续导数，而 $z=f(e^x\sin y)$ 满足方程 $\dfrac{\partial^2 z}{\partial x^2}+\dfrac{\partial^2 z}{\partial y^2}=ze^{2y}$，求 $f(u)$.

本质是对记号的理解问题。

> 20261207 按：估计是早年真题。放在现在也是秒了的，直接按照题设标准求就是了。
>
> 不过有一点需要注意啊，有的时候算昏头了，会把题设不需要的东西也算了，比如放在这题就是脑子抽算 Zxy。

![8](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBXdq0INn6pf0DzoHlMRO2bCDLJdsvgACshJrG6jniFZIjW5UMaD75QEAAwIAA3gAAz0E)

> 若对任意 $t>0$ 有 $f(tx,ty)=t^n f(x,y)$，则称函数 $f(x,y)$ 是 $n$ 次齐次函数，试证：若 $f(x,y)$ 可微，则 $f(x,y)$ 是 $n$ 次齐次函数 $\Leftrightarrow x\dfrac{\partial f}{\partial x}+y\dfrac{\partial f}{\partial y}=nf(x,y)$.

本题无从下手，事实上上对于这种提，先不管必要性还是充分性，反正直接写先证谁推谁就可以了。

然后再进行其他的分析。

> 20261207 按：真考了，说白了可以给了。等明天再看。

![9](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBXhq0IN4VqXAkNDef3InjBZ6bhXzFAACsxJrG6jniFYUXN4Qxf2T5QEAAwIAA3gAAz0E)

> 设 $f(u)$ 可导，$z=xyf\left(\dfrac{y}{x}\right)$，若 $x\dfrac{\partial z}{\partial x}+y\dfrac{\partial z}{\partial y}=xy(\ln y-\ln x)$，则
>
> - A. $f(1)=\dfrac{1}{2}$，$f'(1)=0.$
> - B. $f(1)=0$，$f'(1)=\dfrac{1}{2}.$
> - C. $f(1)=\dfrac{1}{2}$，$f'(1)=1.$
> - D. $f(1)=0$，$f'(1)=1.$

然而对这道题利用上面的结论根本不会利用，2 刷的时候直接用的通法，反而会做。

> 20261207 按：看着像某年真题啊，真不如直接求导。

![10](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBXlq0IOJy6D7Lh2xMaCCOH3d1NBQaQACtBJrG6jniFaWcY6_6nye9AEAAwIAA20AAz0E)

> 求函数 $z=x^3+y^3-3x^2-3y^2$ 的极值。

漏了 $0$，$0$ 这个根。

> 20261207 按：想到这类题，我觉得最经典的问题就是漏根。在后续做题的时候错过几次，印象比较深刻。尤其就是漏 0。
>
> 此外，还有一定的反套路。比如说算出来其他值反而不是极值点，算出来 0 才是。

![11](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBXpq0IOasQMk9LbCFnXj1X982TD5SgACtRJrG6jniFYiWukINGn5zwEAAwIAA3gAAz0E)

> 求函数 $z=x^2y(4-x-y)$ 在直线 $x+y=6$，$x$ 轴和 $y$ 轴所围成的区域 $D$ 上的最大值和最小值。

对于这类题，尤其是要注意区域内的极值和条件最值都要算。

> 20261207 按：边界最值和里面本身。
>
> 这类题主要就是麻烦，其他倒没什么。当然，还有一点比较重要的是什么，不需要求出 2 阶偏导（从最近才明白的）。直接求出所有可能的驻点和边界一同比较即可。

![12](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBXtq0IOp0As36FaXY-df34xSnDaS1AACthJrG6jniFbrm22yZ6CvTwEAAwIAA3gAAz0E)

> 在椭圆 $x^2+4y^2=4$ 上求一点，使其到直线 $2x+3y-6=0$ 的距离最短。

本质是没有捋清楚谁是目标函数，显然这道题 $d$ 是目标函数。

> 20261207 按：目标函数是 d，也就是距离。
>
> $$L(x, y, \lambda) = 2x + 3y - 6 + \lambda(x^2 + 4y^2 - 4)$$

![13](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBXxq0IO6ElYMTJ-uyvuivzQmjmFkPAACtxJrG6jniFaIBecomCHTVQEAAwIAA3gAAz0E)

> 过椭圆 $3x^2+2xy+3y^2=1$ 上任意一点作椭圆的切线，试求该切线与两坐标轴所围三角形面积的最小值。

求偏导计算错误。

> 20261207 按：做这类题直接用高中的那个方法就好了，或者说现在的方法。对 x 求偏导即可。

![14](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBX1q0IPITOdt3naDM63F1sGA8j42_QACuBJrG6jniFY-dLdtlYr5UgEAAwIAA3gAAz0E)

> 20261207 按：真题不会这么考啊，丢到明天再看看。

## 武忠祥高数强化 1 刷第 6 章

![1](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBX5q0IPoyFaRA-vAf7GcOpRDNldtwwACuRJrG6jniFbxAW6005DdBAEAAwIAA3gAAz0E)

> 设区域 $D$ 为 $x^2+y^2\leqslant R^2$，则 $\iint\limits_D\left(\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}\right)\mathrm{d}\sigma=$ ______.

对于这类题，尤其注意 $x^2+y^2$ 不是直接变成 $R$，也是需要代入计算的。

> 20261207 按：是，这个自从这里错过一次之后，就没错过了。

![2](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBX9q0IQPNZ6RiHwoRfCLXtuOq8o7VAACuhJrG6jniFbT2fw4iLJKSAEAAwIAA3gAAz0E)

> (1) 已知平面区域 $D=\{(x,y)\mid \sqrt{1-y^2}\leqslant x\leqslant 1,\ -1\leqslant y\leqslant 1\}$，计算 $\iint\limits_D \dfrac{x}{\sqrt{x^2+y^2}}\,\mathrm{d}x\mathrm{d}y$.

基本功问题，计算错误。

> 20261207 按：轮换对称下去，然后化简，求。不会难，我觉得对于现阶段的我而言，最难的是什么，最难的是把积分区间画明白。

![3](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBYBq0IQvS5XI_VCKO8j4lf4VmP3W7wACuxJrG6jniFZOnp_f7XMnjQEAAwIAA3gAAz0E)

> 计算 $\iint\limits_D y^2\,\mathrm{d}\sigma$，其中 $D$ 由 $\begin{cases}x=a(t-\sin t),\\ y=a(1-\cos t)\end{cases}$ $(0\leqslant t\leqslant 2\pi)$ 与 $y=0$ 围成。

在 $\frac{t}{2}$ 变成 $u$ 的时候，不能想当然，必须要实打实的写出那些经典步骤。

> 20261207 按：经典题，利用换元法的思想推下去即可。

![4](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBYFq0IRG6mlMk8BMk9UfraFU7CCPNAACvBJrG6jniFZKBPYdit5UzQEAAwIAA20AAz0E)

> 设 $D$ 是全平面，$f(x)=\begin{cases}x, & -1\leqslant x\leqslant 2,\\ 0, & \text{其他}.\end{cases}$
>
> 计算 $\iint\limits_D f(x)f(x^2-y)\,\mathrm{d}\sigma$.

这个就是范围选择错了。

> 20261207 按：其实是当初完全不会这类题而已，现在知道就是纯塞进去就行了。

![5](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBYJq0IRbTb_JniVbC-fci-rYfvM-EQACvRJrG6jniFYP2Aa5YPbFlAEAAwIAA3gAAz0E)

> 计算 $\iint\limits_D |x^2+y^2-2y|\,\mathrm{d}\sigma$，其中 $D$ 由 $x^2+y^2\leqslant 4$ 所确定。

这道题当时是最后一步的时候，对点火公式的对称性理解错误。

> 20261207 按：咕咕嘎嘎！2025 超越有两道类似的题。
>
> 这类题的做法就是绘图如下：
>
> ![神秘的图](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACC8RrFwh3Jdc17LFHnUybw5Hrd4O7swAC6xNrG1QvuVSt21kG3wM7sAEAAwIAA3kAAz0E)
>
> 然后 D1 区域是 <0 的，D2 区域是 >0 的，最后也就是 D-2D1。
>
> $$\iint\limits_D \vert{}x^2+y^2-2y\vert{}\,\mathrm{d}\sigma = \iint\limits_D (x^2+y^2-2y)\,\mathrm{d}\sigma - 2\iint\limits_{D_1} (x^2+y^2-2y)\,\mathrm{d}\sigma$$

![6](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBYNq0IRvWlsLqOLD-jN5YjQC7uuaRAACvhJrG6jniFb8zUE4JsEf9gEAAwIAA3gAAz0E)

没做。

> 20261207 按：某年真题选择的改编。

![7](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBYRq0ISFIjQk1UzEK-TFOtAzExsPEAACvxJrG6jniFYUUfwoseOXrQEAAwIAA3gAAz0E)

> 设 $f(x,y)$ 是定义在 $0\leqslant x\leqslant 1,\ 0\leqslant y\leqslant 1$ 上的连续函数，$f(0,0)=-1$，求极限 $\lim\limits_{r\to 0^+}\dfrac{\int_0^{r^2}\mathrm{d}t\int_r^{\sqrt{t}}f(t,u)\,\mathrm{d}u}{1-e^{-r^2}}$.

对于这类题的通法其实就是交换一下积分次序然后利用积分中值定理。

> 20261207 按：如题所示，交换积分次序，积分中值定理，放在现在就是很简单的三板斧下去。

![8](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBYVq0ISaz8vu-dsc17TeFS0lvtv-MwACwhJrG6jniFakUUX-30s2hgEAAwIAA3gAAz0E)

> 设 $f(x,y)$ 在单位圆 $x^2+y^2\leqslant 1$ 上有连续一阶偏导数，且在边界上取值为零，证明：$f(0,0)=\lim\limits_{\varepsilon\to 0^+}\dfrac{-1}{2\pi}\iint\limits_D\dfrac{xf'_x+yf'_y}{x^2+y^2}\,\mathrm{d}x\mathrm{d}y$，其中 $D$ 为圆环域 $\varepsilon^2\leqslant x^2+y^2\leqslant 1$，$\varepsilon>0$.

分析问题了。

> 20261207 按：这道题就非常综合了，先极坐标化简，然后由于 F(r,θ)=f(x,y)，然后求导计算即可。
>
> 感觉总得来说，更像是第一次见完全不会分析。

## 最后一轮错题

这一轮分析下来，低级错误居多，我觉得还是分析范式的总结，还没到真正融会贯通的地步。

以及确实从这里出现了一些些的怪题和偏题。除了一些必须得用结论解的（比如说柯西积分不等式），剩下其实都可以用基本分析方法解决。

毕竟真正真题做下来之后，发现区分度其实就只是在选择的某些题目罢了，剩下的题都是什么？都是考察的是小心仔细，能不能算对！
