---
title: 880 综合 1 刷
published: 2026-06-27
image: /covers/npee-wqmath.webp
description: 考研冲刺前的总结 —— 错题本（数学） · 880 综合 1 刷
category: 考研
series: NPEE
seriesOrder: 7.08
tags:
  - 总结
track: "错题本"
subject: "数学错题本"
unlisted: true
draft: false
---

## 前言

> 20261208 按：880 强化确实是本好练习册，不过太难了，感觉略有点不符合真题风格。
>
> 不过拓宽视野是必要的，要是真题就考难点怎么办？确实主要就是训练自己计算能力和思维能力，880 和武忠祥差别还是挺大的。

## 880 综合 1 刷第 1 章

![1.1.4](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBt9q0ZvUOWOQnt1r3S7H6_NqmRBKJAAC8g9rG6jnkFZJzoGEwHfweAEAAwIAA3gAAz0E)

> 当 $x\to0$ 时，$(1+x)^{[?]}-e^{[?]}[1-\ln(1+x)]$ 是关于 $x$ 的（ ）。
>
> - A. 等价无穷小
> - B. 同阶但非等价无穷小
> - C. 高阶无穷小
> - D. 低阶无穷小

做这种题就不要想着用泰勒公式了，提取之后展开就行（其实和第 2 章那里是一样的，如果不是在 0 处展开，那就不要用泰勒公式了）

重刷的时候错了。有关于泰勒公式阶数的问题，需要注意在展开的时候，次数得大于下面的。

> 20261208 按：稳扎稳打计算，不要想着用泰勒公式了。
>
> 如果用泰勒公式，那就多展开几项。

![1.1.14](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBuFq0Zwu9AldnUratvApxQo5ru9HdgAC9A9rG6jnkFaxoG6JVDmm8QEAAwIAA3gAAz0E)

> 设 $\{x_n\}$ 为数列，则下列结论正确的是（ ）。
>
> ①若 $\{\arctan x_n\}$ 收敛，则 $\{x_n\}$ 收敛；
>
> ②若 $\{\arctan x_n\}$ 单调，则 $\{x_n\}$ 收敛；
>
> ③若 $x_n\in[-1,1]$，且 $\{x_n\}$ 收敛，则 $\{\arcsin x_n\}$ 收敛；
>
> ④若 $x_n\in[-1,1]$，且 $\{x_n\}$ 单调，则 $\{\arcsin x_n\}$ 收敛。
>
> - A. ①②
> - B. ③④
> - C. ①③
> - D. ②④

错选为 C。本题只需要举例即可。对于 1 和 2，显然错误，当 $x_n\to+\infty$ 时，前者趋于 $\frac{\pi}{2}$，而后者肯定不是；对于 3 和 4，$\arcsin x$ 本身就是有界函数，只要证明其单调性即可。对于 3，由于 $x_n$ 收敛，所以后者肯定收敛于某个特定值，对于 4 即证明其单调性。

> 20261208 按：AB 直接排除。现在是很轻松可以解决这类题了。
>
> 可以说是 2024 真题改编，但是这道题会更简单一些。

![1.1.18](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBuJq0ZxRHS8VUgPpTMeEa0tHEKy_xAAC9Q9rG6jnkFa32LENLeci4AEAAwIAA3gAAz0E)

> 设 $f(x)=\lim\limits_{t\to+\infty}\frac{x+2^{tx}}{1+2^{tx}}$，则 $F(x)=\int_{-1}^{x}f(t)\,dt$ 在 $x=0$ 处（ ）。
>
> - A. 可导
> - B. 不连续
> - C. 不可导但连续
> - D. 无法判定
>
> 设 $f(x)=\begin{cases}\dfrac{(x^3-1)\sin x}{|x|(1+x^2)},&x\ne0,\\0,&x=0,\end{cases}$ $x\in(-\infty,+\infty)$，则（ ）。
>
> - A. $f(x)$ 在 $(-\infty,+\infty)$ 内有界
> - B. 存在 $X>0$，当 $|x|<X$ 时，$f(x)$ 有界，当 $|x|>X$ 时，$f(x)$ 无界
> - C. 存在 $X>0$，当 $|x|<X$ 时，$f(x)$ 无界，当 $|x|>X$ 时，$f(x)$ 有界
> - D. 对任意 $X>0$，当 $|x|\leqslant X$ 时，$f(x)$ 有界，但在 $(-\infty,+\infty)$ 内无界

第 18 题，错选为 A。本题是结论记错了，对于变上限积分函数，如果里面有可去间断点或者连续，那么变上限积分可导；如果是跳跃间断点，那么变上限积分不可导但连续。

> 20261208 按：如题，结论应用问题。

第 19 题，错选为 D。趋于 $0$ 的时候判断错了，$0$ 这一点虽然没有定义，但是其左右极限存在，不是无穷，所以肯定是在 $0$ 的某个领域内是有界的。

本题理解错一个很重要的东西，那就是该点的极限不存在不意味着该点肯定是无穷。

> 20261208 按：极限不存在并不意味着是无穷，这个知识点错过很多次！

![1.2.1](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBuNq0ZxkB6XQwNgHXg-8xZ6DdYNTfwAC9g9rG6jnkFZsKmg53IetVgEAAwIAA3gAAz0E)

> 当 $x\to0$ 时，$f(x)=3x-4\sin x+\sin x\cos x$ 是关于 $x$ 的 ______ 阶无穷小。

低级错误。本题犯了一个经典的错误，标准的零分，那就是 $\sin x$ 和 $\cos x$ 同时展开后（同时展开多项），然后应该每一项都要和每一项匹配，而不是只匹配几项就开始算了。

本题类似基础三十讲第 1 章的练习最后 1 题，也可以把 $\sin x\cos x$ 三角变换一下。

> 20261208 按：张宇基础 1000 第 1 章的最后一题，一模一样的。

![1.2.4](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBuRq0Zx4moPleyZTl5obrRxoAk3X4QAC9w9rG6jnkFas94WDifcrLwEAAwIAA20AAz0E)

> 设 $\lim\limits_{x\to a}\frac{f(x)-b}{x-a}=A$，则 $\lim\limits_{x\to a}\frac{e^{f(x)}-e^b}{x-a}=$ ______。
>
> 设 $a_n=\frac{3}{2}\int_0^{\frac{n}{n+1}}x^{n-1}\sqrt{1+x^n}\,dx$，则 $\lim\limits_{n\to\infty}na_n=$ ______。

第 4 题为低级错误，考虑了等价代换和拉格朗日中值定理之后忘记把 $A$ 带进去了。然后重刷错题也错了，$\varepsilon$ 是 $b$ 没错，但是问题提示拉格朗日中值定理那个是 $e^{\varepsilon}$，好像第一次刷也是因为这个错了。

> 20261208 按：这道题真的错了很多次啊，本质上就是自己的轻视（因为想出解题方法，然后就开始觉得自己肯定算对，所以就轻视了）

第 5 题为低级错误，计算问题。考虑将 $a_n$ 进行分部积分，然后推导出 $a_{n-2}$ 和 $a_n$ 之间的关系，这条路其实是走不通的（被以前的固定题型给影响了）。对于这种题，应该先考虑夹逼定理，再去考虑分部积分。

然后重刷也错了，这题其实就是考虑分部积分，而不是用夹逼定理。我自己做出来用夹逼定理另一侧没得放缩，所以本来就是错误的。

用答案的方法在做一遍其实还是错的，因为这题其实不是分部积分，只是普通的积分罢了。我在计算的时候把他当分部积分去算了，自然是错的。

这道题给我最大的感想就是：不要被经验影响了。

> 20261208 按：如题。夹逼定理，换元，这些都比神秘分部积分优先。

![1.2.9](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBuVq0ZyxLGJv57D4E0-_aj7XLKWV-gAC-A9rG6jnkFY-4OOJyrOp4QEAAwIAA3gAAz0E)

> 设 $\lim\limits_{x\to0}\left(a[x]+\frac{\ln(1+e^{[?]})}{\ln(1+e^{[?]})}\right)=b$，其中 $[x]$ 表示不超过 $x$ 的最大整数，则 $a=$ ______，$b=$ ______。

低级错误，为计算问题。在考虑 $x\to0^+$ 和 $0^-$ 的时候，想当然然后直接写答案，而没有具体计算。

第 2 次算的时候惯性思维，认为 $[x]$ 是 $x-[x]$。

> 20261208 按：碰到高斯函数，两个反应，第一个反应是夹逼定理，第二个反应是从 0+ 和 0- 走不一样。

![1.2.13](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBuZq0ZzEMms2JJlEUkL1Tri-uaeFwwAC-Q9rG6jnkFa0kzwisCN1tgEAAwIAA3gAAz0E)

> 设 $f''(1)$ 存在，$f''(1)\ne0$，则 $\lim\limits_{x\to1}\left[\frac{1}{f'(1)(x-1)}-\frac{1}{f(x)-f(1)}\right]=$ ______。

特值法解出答案。本题其实没想到怎么做，错题重刷时根据答案提供的泰勒公式解出来。

事实上我感觉这道题泰勒公式的来源应该是先通分，通分后可以发现使用泰勒公式

> 20261208 按：这道题共泰勒公式，不会太难。

![1.3.3](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBudq0ZzYpGKcttNz8VfqZAkG8qF53wAC-g9rG6jnkFb3c8po309iGAEAAwIAA3gAAz0E)

> 求下列极限：
>
> （Ⅰ）设 $x_1=1$，$x_2=2$，$x_{n+2}=\frac{1}{2}(3x_{n+1}-x_n)$（$n=1,2,\cdots$），求 $\lim\limits_{n\to\infty}x_n$。
>
> （Ⅱ）设 $x_1=1$，$x_2=2$，$x_{n+2}=\frac{1}{2}(x_n+x_{n+1})$，求 $\lim\limits_{n\to\infty}x_n$。

第 2 小问等比数列求和计算错误。

> 20261208 按：我记得 2 刷的时候就可以过了。
>
> 就是高中的时候的经典例题。

![1.3.6](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBuhq0ZzmVKWT8NArq9hyKCmUj8avPgAC-w9rG6jnkFYCcyk84kCfrwEAAwIAA20AAz0E)

> （6）计算极限 $\lim\limits_{x\to+\infty}\dfrac{\frac{1}{x^3}\int_1^x\left[(1+t^2)\sin\frac{1}{t}-\cos t\right]dt}{1-e^{\frac{1}{x}}}$。
>
> （7）计算极限 $\lim\limits_{x\to1}\dfrac{\pi\int_0^x\left[\ln(1-t)+\tan\frac{\pi}{2}t\right]dt}{\ln|\sin \pi x|}$。

第 6 题 $1-e^{1/x}$ 等价无穷小代换错误。

> 20261208 按：稳扎稳扎分析，首先初步的简单变形，然后洛必达。1/x=t，这个变形不要不爱用，或者说感觉是低级错法，对吧？

第 7 题 $\sec\frac{\pi}{x}$，当 $x\to0$ 时是什么，计算错误。

错题重刷时诱导公式符号又错了？其实是第一步错了，$\ln(\sin \pi x)$ 求导没有上手去求，想当然认为是 $-\cos \pi x$。

> 20261208 按：计算极限最重要的就是验算，以及求导的时候有没有犯几个傻逼毛病。比如说 1/x^2 求导之类的，这个错了好几次。

![1.3.11](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBulq0Zz6cblRqe72xI1I_10aSjyfxAAC_A9rG6jnkFb5pVS-qDnY-AEAAwIAA3gAAz0E)

> 设 $a$（$a>-1$）为非零常数，$\lim\limits_{x\to+\infty}\dfrac{\int_1^x\left[(t+a)^{1-\frac{1}{t}}-t^{1+\frac{1}{t+a}}\right]dt}{x}=1$，求 $a$ 的值。

对泰勒公式和无穷小的计算不熟悉。本题计算量很大，需要慢慢去分析。

错题重刷的时候没做出来。

回归基础，这道题洛必达后，是无穷 - 无穷类型，

> 20261208 按：这道题就很神秘，计算量很大，但是我觉得更多还是初见杀，不会这类题。

![1.3.14](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBupq0Z0OAAHl1rrWaB5OvXnR-0pUi9kAAv0Paxuo55BWTtMOd_nGXRoBAAMCAANtAAM9BA)

> 求下列极限：
>
> （Ⅰ）当 $|x|<1$ 时，求 $\lim\limits_{n\to\infty}(1+x)(1+x^2)(1+x^4)\cdots(1+x^{2^n})$；
>
> （Ⅱ）当 $x\ne0$ 时，求 $\lim\limits_{n\to\infty}\cos\frac{x}{2}\cos\frac{x}{4}\cdots\cos\frac{x}{2^n}$。

高中数学，对于 1，注意到可以乘上一个 $1-x$；对于 2，注意到可以乘上一个 $\sin\frac{x}{2}$。

> 20261208 按：高中数学。

![1.3.16](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACButq0Z0nfaC4NV3UoGGdspTrURirkQAC_w9rG6jnkFbD0ojZwDAEGgEAAwIAA20AAz0E)

> 设 $x_1=\frac{1}{2}$，$x_{n+1}=x_n^2+x_n$（$n=1,2,\cdots$），求极限
>
> $\lim\limits_{n\to\infty}\left(\frac{1}{x_1+1}+\frac{1}{x_2+1}+\cdots+\frac{1}{x_n+1}\right)$。

高中数学，列项相消没想到。

> 20261208 按：高中数学。纯技巧类的东西，现在没什么好说的。

## 880 综合 1 刷第 2 章

![2.1.1](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBuxq0Z0_EsfFHuOVgk_ZcOMdfsE7UgADEGsbqOeQVglH02kDP2rGAQADAgADeAADPQQ)

> 设 $f(x)$ 在 $(1-\delta,1+\delta)\,(\delta>0)$ 内存在导数，$f'(x)$ 严格单调减少，且 $f(1)=f'(1)=1$，则（ ）。
>
> - A. 在 $(1-\delta,1)$ 和 $(1,1+\delta)$ 内，均有 $f(x)<x$
> - B. 在 $(1-\delta,1)$ 和 $(1,1+\delta)$ 内，均有 $f(x)>x$
> - C. 在 $(1-\delta,1)$ 内，$f(x)<x$；在 $(1,1+\delta)$ 内，$f(x)>x$
> - D. 在 $(1-\delta,1)$ 内，$f(x)>x$；在 $(1,1+\delta)$ 内，$f(x)<x$

错选为 C。本题是用蓝笔改成正确选项的，应该是知道错了之后再看一眼然后才改的。

果然，这题我再做一次之后还是 C，无论是利用特值法画出一个这样的函数还是利用定义简单求解，都做出来是 C。

复盘之下发现：我特值法出来的函数与该函数的导数没有任何的联系，只是各自为营。

这道题应该是利用构造函数：$g(x)=f(x)-x$ 去做，这样就迎刃而解了。

> 20261208 按：这道题设函数去做？对啊，我现在第二反应是设函数。

![2.1.3](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBu1q0Z1W1Zp2AaAwQZOmvRslF2wLzgACARBrG6jnkFZ0SeqMouanUAEAAwIAA3gAAz0E)

> 设 $f(x)=(x-a)\ln x-x$ 有两个极值点，则实数 $a$ 的取值范围为（ ）。
>
> - A. $\left[-\frac{1}{e},+\infty\right)$
> - B. $\left(-\frac{1}{e},+\infty\right)$
> - C. $\left[-\frac{1}{e},0\right)$
> - D. $\left(-\frac{1}{e},0\right)$

错选为 C，属于低级错误。本题带来的启示是，如果想采用作图法来解这种题的话，一定要注意端点与两侧很可能情况是不一样的，需要单独考虑。

> 20261208 按：如题。

![2.1.7](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBu5q0Z1t_TcZNnAgDHqsmk94s28YLgACAhBrG6jnkFbbVFnfTzxHeAEAAwIAA3gAAz0E)

> 设 $f(x)$ 在 $(-1,1)$ 内可导，且 $\lim\limits_{x\to0}\frac{f(x)}{x^2}=1$，则（ ）。
>
> - A. $\lim\limits_{x\to0}\frac{f'(x)}{x}$ 存在
> - B. $\lim\limits_{x\to0}\frac{f'(x)}{x}$ 不存在
> - C. $f'(0)=0$，$f''(0)=2$
> - D. $f(0)$ 是 $f(x)$ 的极小值

错选为 ACD，本质是对可导以及洛必达这个条件理解地不够深刻。错题重刷时仍然不知道怎么做，前几天刚看的说在一个区间内可导可以用洛必达，怎么现在又不行了？

回顾基础 30 讲的第 3 章第 7 题，这题的出来的结论是：如果某个函数在一个区间内 $k$ 阶可导，那么在这个区间内可以洛 $k$ 次；如果一个函数在某点处 $k$ 阶可导，那么只能洛 $k-1$ 次。

确实是这样的，但是回归洛必达本身，洛的前提是知道洛出来的极限存在，而这道题你不知道 $\frac{f'(x)}{x}$ 极限存在，所以不能洛，得用定义去求 $f'(x)$，而这道题 $f'(x)$ 你用定义求不出来是多少。

而我的记忆里为什么会出现洛呢，因为大部分的题目都是 $f(x)$ 在某区间内二阶可导，然后这个时候你可以进行 $n-1$ 次洛（$n-1$ 次洛必然是合法的），但是对于第 $n$ 次洛，你得提前知道这个极限是多少，你才能洛，否则必须得用定义；而对于某点处，必然只能进行 $n-1$ 次洛。

基于上述可以总结，大部分情况下其实不管是某点处还是区间上都是只能进行 $n-1$ 次洛，对于区间如果已经知道洛完后的答案，那可以洛第 $n$ 次。

> 20261208 按：如题分析。
>
> $$f(x) = \begin{cases} x^2 + x^3 \sin\dfrac{1}{x^2}, & x \neq 0 \\ 0, & x = 0 \end{cases}$$

![2.1.9](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBu9q0Z2Uz86LIn9lyByvTDEbE3jzFQACAxBrG6jnkFYMK3KC5brn-wEAAwIAA3gAAz0E)

> 设 $y=f(x)$ 由 $\begin{cases}x=t|t|，\\ y=|t|\int_0^{|t|}e^{u^2}du\end{cases}$ 确定，则下列选项正确的是（ ）。
>
> - A. $f'(x)$ 在 $x=0$ 处连续
> - B. $f(x)$ 在 $x=0$ 处不连续
> - C. $f'(0)$ 不存在
> - D. $f'(0)$ 存在

错选为 A。我其实没看懂我 1 刷这道题的方法是什么，应该是分别对 $x$ 和 $y$ 用定义求对 $t$ 的导数（也得分对 $t^+$ 和 $t^-$），结果算出来都是 $0$，所以直接就选了 A。

这个逻辑很怪，第一方面，即便是算出来都是 $0$，那么 $\frac{0}{0}$ 也是未定式，所以不能判断；第二方面，如果当 $x>0$ 时和当 $x<0$ 时算出来的导数 $\frac{\mathrm{d}y}{\mathrm{d}x}$，可以发现他们恰好是相反数，算一下当他们分别趋向于 $0$ 的时候，前者是 $1$，后者是 $-1$，也选不出来是 A。

事实上，对于这种题应该这么思考：首先判断能不能把 $x=t$ 带入 $y$，从而化简为 $y=f(x)$ 的具体表达式；如果不行的话，考虑直接用 $f'(x)$ 导数的定义去做，而不是分别去做，分别做只能算出来分别的值，没法得到整体的定义。

我在错题重刷的时候其实也理解错了，我是直接先求的二者 $x>0$ 和 $x<0$ 的导数然后判断，这样只能判断出 A 是错的，但是判断不出来其他选项是不是对的。

> 20261208 按：如题分析。

![2.1.25](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBvBq0Z2q8kPwkWaGgzljEzGc3o4NtAACBBBrG6jnkFYwLnFznfDJewEAAwIAA3gAAz0E)

> 设 $f(x)$ 在 $[0,1]$ 上二阶可导，且 $f''(x)>0$，$f(0)=f(1)$。当 $x\in(0,1)$ 时，下列结论正确的是（ ）。
>
> - ① $(1-x)[f(x)-f(0)]<x[f(1)-f(x)]$；
> - ② $(1-x)[f(x)-f(0)]>x[f(1)-f(x)]$；
> - ③ $x[f(x)-f(0)]<(1-x)[f(1)-f(x)]$；
> - ④ $x[f(x)-f(0)]>(1-x)[f(1)-f(x)]$。
>
> - A. ①③
> - B. ②③
> - C. ②④
> - D. ①④

错选为 B。低级错误，做出来是对的，选错了。

本题错题重刷时也只能用画图法做出来正确答案（1 是直接割线的定义，2 是拆开然后移项可以化简为 $f(1)<f(x)$，然后就有点不会证了）。

事实上，对于割线那里，直接采用拉格朗日中值定理即可证明；对于拆开之后，其实也很简单，因为 f(x) 在 (0,c) 单调递减，在 (c,1) 单调递增。

> 20261208 按：放在考场上肯定走特值法做。
>
> $$f(x) = x(x-1)$$

![2.1.26](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBvFq0Z4Re3x_C8i5aA2ovOeV4jrEygACBhBrG6jnkFaY6fqqSJDddwEAAwIAA3gAAz0E)

> 设 $f(x)$ 在 $[-1,1]$ 上有定义，则“$\frac{f(x)-f(1)}{x-1}$ 在 $[-1,1)$ 上严格单调递增”是“$y=f(x)$ 的图形在 $[-1,1]$ 上是凹的”的（ ）。
>
> - A. 充分必要条件
> - B. 充分非必要条件
> - C. 必要非充分条件
> - D. 既非充分条件又非必要条件

D 改为 C 又改为 B，错选为 B。这错题重刷时仍然不怎么会，感觉是没有理解透。我记得 1 刷的时候考虑到了特值法，构造了一个分段函数，从而判断不是充分条件。但是这个例子后来复盘一下，发现其实这个例子即使是给他连续起来，也是一样的。

对于这个割线严格单调递增可以得出一个结论：$f'(x)$ 是单调递增的，所以这道题可以翻译一下，$f'(x)$ 严格单调递增是 $f''(x)>0$ 的什么条件，前提仅仅是在区间内有定义。显然，即便是 $f'(x)$ 严格单调递增，$f''(x)$ 仍有可能等于 $0$，例如 $\left(x-\frac{1}{3}\right)^3$。所以这题是必要不充分条件。

但是这么理解启示是有问题的，凹函数只能推导出所有割线斜率递增，然后推导出固定端点割线递增；固定断电割线递增推导不出来导数递增，导数严格递增也推导不出来是凹函数（凹函数的定义是不可以有刚好为 0 的点）

割线斜率单调递增意味着函数只要在定义端点两侧构成的直线的下面，而具体的构造可以随意，如果是凹函数，那么可以天然的保证都在下面。

![2.1.26 解 1](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBvJq0Z4vU_rV9SKq6MX6tx0-WNc5mQACBxBrG6jnkFY824AhwKDnfwEAAwIAA20AAz0E)

![2.1.26 解 2](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBvNq0Z4_SnPQRJhfOac608i6_RZgAwACCBBrG6jnkFZrIqodCOGxGAEAAwIAA20AAz0E)

这道题还是画图最好理解，严谨证明感觉会很神秘。

其实本质上感觉这道题的后推前应该利用凹函数的定义，直接说明这个成立就好了（因为所有的点都落在割线之下，所以可以推导出割线单调递增），而割线单调递增不可以推导出凹函数。

> 20261208 按：其实是 2026 真题改编而来，放在现在自然是得心应手。

![2.1.28](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBvRq0Z5TLLANI2-95k9l49XKO6F2mgACCRBrG6jnkFaWxp-XpFIy1gEAAwIAA3gAAz0E)

> 设 $\lim\limits_{x\to x_0^+}f'(x)=\lim\limits_{x\to x_0^-}f'(x)=1$，则（ ）。
>
> - A. $f(x)$ 在 $x=x_0$ 处必可导且 $f'(x_0)=1$
> - B. $f(x)$ 在 $x=x_0$ 处必连续但不可导
> - C. $f(x)$ 在 $x=x_0$ 处必存在极限但不连续
> - D. $f(x)$ 分别在 $x=x_0$ 处的某去心左邻域与去心右邻域内单调递增
>
> 设 $f(x)=\begin{cases}\frac{1}{(x-1)^\alpha}\sin\frac{1}{(x-1)^\beta},&x>1,\\ 0,&x\le1\end{cases}$（$\alpha<0$，$\beta>0$），若 $f'(x)$ 在 $x=1$ 处连续，则（ ）。
>
> - A. $\alpha<-1$ 且 $\alpha+\beta<-1$
> - B. $\alpha<-1$ 且 $\alpha+\beta\le-1$
> - C. $\alpha\le-1$ 且 $\alpha+\beta<-1$
> - D. $\alpha\le-1$ 且 $\alpha+\beta\le-1$

第 28 题错选为 A。为低级错误。重刷错题时依旧跳入这个坑。导函数连续不意味着该点导数存在，例如可去间断点？并不是这么理解的。

这道题有点偷换概念的意思在这里，函数左极限等于右极限等于这个点的值，那么才是连续的，函数左极限等于右侧极限只能说明在该点处极限存在，这个概念很久以前就搓过，但是 1 刷的时候没反应过来。导函数的左右极限相等等于某个值也是一个道理，题目并没有说它等于该点的具体值，所以 A 是错的。

> 20261208 按：左导数=右导数，那么该点导数一定是左右导数那个值，但是导数连续性不一定。

第 29 题错选为 D。低级错误，本题是考察导函数连续，而我自己在做的时候只考虑了普通的连续，从而只推导出后面那个条件，并且在做这题的时候错误的使用了等价无穷小来解这道题，应该使用定义推导。

> 20261208 按：定义更重要。

![2.2.6](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBvVq0Z5uXeNV_nNukPoaxUFPDk1ZJwACChBrG6jnkFb_OuJngUnnqgEAAwIAA3gAAz0E)

> 设 $y=f(x)$ 在 $(-\infty,+\infty)$ 内连续，且其导函数 $f'(x)$ 的图形如图 2-3 所示，其中 $x=0$ 和 $x=x_5$ 是 $f'(x)$ 的铅直渐近线，则 $y=f(x)$ 极值点的个数为______，拐点的个数为______。
>
> - [图示] 图 2-3 为导函数 $f'(x)$ 的曲线：$x=0$ 与 $x=x_5$ 处各有一条虚线表示的铅直渐近线，$x$ 轴上自左至右依次标有 $x_1,x_2,x_3,x_4,x_5,x_6$。

第 2 空错答为 2，重刷又错了。对于第 1 空，考虑零点以及改变正负性的点，所以可以得到 x1，x3，O，x4，对于第 2 空，考虑改变单调性的点，所以可以得到 x2，x5，x6。尤其是注意 x6，x6 是驻点，但是不是极值点，但是它是拐点，因为它改变了单调性，被迷惑了。

> 20261208 按：本质是什么，要看清楚上面那个函数究竟是什么，是 f' 还是 f''。
>
> 所以我的能力从来都不是会不会，而是想当然。

![2.3.6](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBvZq0Z6BHyvPqeBe3Ebk3hf8Uu5h3AACCxBrG6jnkFaw0e6HD_mIZwEAAwIAA3gAAz0E)

> 设 $f(x)$ 在 $[0,1]$ 上二阶可导，且 $\lim\limits_{x\to0^+}\frac{f(x)}{x}=\lim\limits_{x\to1^-}\frac{f(x)}{x-1}=1$，证明：
>
> （Ⅰ）至少存在一点 $\xi\in(0,1)$，使得 $f(\xi)=0$；
>
> （Ⅱ）至少存在一点 $\eta\in(0,1)$，使得 $f''(\eta)=f(\eta)$。

第 2 问思路混乱。利用罗尔原话来捋清楚思路，重刷的时候猛然理解。两边同时加上一个 f’(η)，构造一次函数 g(x)，这个 g(x) 是需要两个零点可以得到证明得到答案，从而知道 g(x) 再往上构造一次的函数 f(x) 需要三个零点，从而很轻松的推导出逻辑。

> 20261208 按：不会难啊，现在看来就是送分，可以秒了。

![2.3.8](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBvdq0Z6QxV86ZLRtt6Bz11uBzAlPJQACDBBrG6jnkFYoWI3Gk1ghdwEAAwIAA3gAAz0E)

> 在 $x=0$ 的右邻域内，用多项式 $c+ax+bx^2$ 近似表示函数 $f(x)=(1+x)^{\frac{1}{x}}$，使其误差是比 $x^2$ 高阶的无穷小 $(x\to0^+)$，求 $a,b$ 的值。
>
> 设 $f(x)$ 在 $[a,b]$ 上可导，证明：
>
> （Ⅰ）若 $f'_+(a)f'_-(b)<0$，则存在 $\xi\in(a,b)$，使得 $f'(\xi)=0$；
>
> （Ⅱ）若 $f'_+(a)\ne f'_-(b)$，则对介于 $f'_+(a)$ 和 $f'_-(b)$ 之间的每个实数 $\mu$，都存在 $\xi\in(a,b)$，使得 $f'(\xi)=\mu$。

第 8 题缪用泰勒展开，例如想对 $\exp\left(\frac{\ln(x+1)}{x}\right)$ 展开，那得先对 $\ln(x+1)$ 对 $x=0$ 展开，然后再对 $e^x$ 进行展开，也可以直接对 $\exp\left(\frac{\ln(x+1)}{x}\right)$ 对 $1$ 展开，但得二次展开，否则你的得到的只是 $\frac{\ln(x+1)}{x}$ 的表达式。
然后在做这题的时候要注意计算，先展开再合并，不要跳步。

第 9 题在基础 30 讲第 6 章的第 3 题是一样的题目，具体是利用费马定理，也就是可导取极值导函数必为 0。

> 20261208 按：过一遍思路，不会难。

![2.3.17](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBvhq0Z7lZcRRwAsa7dLG9CafrJF-RgACDRBrG6jnkFbatIKGd0Ns_AEAAwIAA3gAAz0E)

> 已知 $f(x)$ 可导，证明：曲线 $y=f(x)\,(f(x)>0)$ 与曲线 $y=f(x)\sin x$ 在交点处相切。
>
> 设 $R=R(x)$ 是抛物线 $y=\sqrt{x}$ 上任一点 $M(x,y)\,(x\ge1)$ 处的曲率半径，$s=s(x)$ 是该抛物线上介于点 $A(1,1)$ 与 $M$ 之间的弧长，计算 $3R\frac{d^2R}{ds^2}-\left(\frac{dR}{ds}\right)^2$ 的值。

第 17 题，误用洛必达法则，和之前的情况一样，在不能洛的地方洛了。并且在错题重刷的时候超时，且没有注意到这题应该 x 有多个选项。本题有两种思路，第一种是利用微分，第二种是利用 f(x)=\*\*\*+O(x) 去做，而对于后面那种方法，尤其需要注意***是什么。另外还有低级错误，面对因式分解提取公共项，一定也要算出来。

并且这题其实可以不用导数的定义去做，直接求导就好了

> 20261208 按：确实，直接求导就好了，我也不知道为什么我一开始没想到直接求导，感觉是被前面弄得 PTSD 了。

第 18 题不想算，所以没做。重做的时候在进行计算的时候需要注意从根号里提东西的时候的次数，此外还需要注意一件事，那就是利用链式法则的时候是相乘，而不是相加。另外还需要注意，这道题求的是弧长，而不是距离长度。变限积分不一定要立刻算出来，可以看看有没有求导。

![2.3.20](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBvlq0Z8L1xzLNYziB_WLrW2lsF8ZewACDhBrG6jnkFa4imVeJGiNdwEAAwIAA3gAAz0E)

> 设 $f(x)$ 在区间 $(a,b)$ 内可导，$f'(x)$ 在 $(a,b)$ 内严格单调增加。对任意的 $x_1,x_2\in(a,b)$，且 $x_1\ne x_2$，$0<\lambda<1$。证明：$f[\lambda x_1+(1-\lambda)x_2]<\lambda f(x_1)+(1-\lambda)f(x_2)$。

属于低级错误，求导错误，这道题直接令其中一个 x 为变量然后求导去算就好了，1 刷时是求导错误。

> 20261208 按：当然，2 刷的时候，求导也一下没反应过来。
>
> 总之，求导需谨慎。

## 880 综合 1 刷第 3 章

![3.1.2](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBvpq0aArnkr_lmQPUKNFNBoN0NFj1gACDxBrG6jnkFYvTNCaV44iiwEAAwIAA3gAAz0E)

> 设 $f(x)=\lim\limits_{n\to\infty}\frac{\ln(e^n+x^n)}{n}\,(x>0)$，则 $F(x)=\int_1^xf(t)dt$ 在区间 $[1,+\infty)$ 上（ ）。
>
> - A. 不连续
> - B. 连续但不可导
> - C. 可导但二阶不可导
> - D. 二阶可导

本题没有上手做，纯凭感觉，错题重刷时也没什么头绪。再次看了答案才反应过来，这道题的做法应该是：看到 $e^n$ 和 $x^n$，所以想到去凑 $\left(\frac{x}{e}\right)^n$，或者反过来，去凑无穷小。尤其需要注意的是，这道题在化简前者的时候，应该将 $x$ 视为一个常量，而不是变量看待。

> 20261208 按：如题，这道题比看上去会麻烦很多，得分成 $x>e$ 和 $x<e$ 讨论。

![3.1.9](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBvtq0aBPqww75FzAcQtni_CfSX2GNAACEBBrG6jnkFZTikw_JDwlGgEAAwIAA3gAAz0E)

> 设 $f(x)$ 在 $[0,1]$ 上可导，$f(x)>0$，$f'(x)<0$，$F(x)=\int_0^xf(t)dt$，则在 $x\in(0,1)$ 内，有（ ）。
>
> - A. $xF(1)>2\int_0^1F(x)dx$
> - B. $F(1)>2\int_0^1F(x)dx$
> - C. $F(x)<2\int_0^1F(x)dx$
> - D. $F(x)>2\int_0^1F(x)dx$
>
> 设函数 $f(x)$ 在 $[0,a]\,(a>0)$ 上有二阶连续导数，且 $f(0)=0$，$f''(x)>0$，则下列选项正确的是（ ）。
>
> - A. $3\int_0^axf(x)dx<2\int_0^aaf(x)dx$
> - B. $3\int_0^axf(x)dx>2\int_0^aaf(x)dx$
> - C. $2\int_0^axf(x)dx>3\int_0^aaf(x)dx$
> - D. $2\int_0^axf(x)dx<3\int_0^aaf(x)dx$

第 9 题采用特值法。比较好的做法是数形结合，然后利用凹凸函数，割线去做。另外以后看到这种题，可以考虑一下两边同时积分，而不是直接变成变限积分，思路来源于莫名其妙出现的 $2$。

> 20261208 按：莫名其妙出现的 2 大多数就直接来源于对 x 从 0 到 1 的积分，属于一个技巧吧。
>
> $$F(x) > xF(1)$$
>
> 特值法如下：
>
> $$f(x) = 2 - x$$

第 10 题是函数求导问题，求导求错了，但是即便是当时订正，我也是直接根据选项去设函数去计算，本质也算特值法？但是感觉也只能用这种方法来计算。

> 20261208 按：这道题是 26 李林卷 4 的一道选择，主要就是好好求导即可。

![3.2.3](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBvxq0aBkN34NlRlNp0XXsIgGsA7bbQACERBrG6jnkFZIllhLIZt5pAEAAwIAA3gAAz0E)

> 设 $f(x)$ 在 $\left(0,\frac{\pi}{2}\right)$ 内可导，$f(x)>0$，$\lim\limits_{x\to\frac{\pi}{2}^-}f(x)=1$，且 $\lim\limits_{t\to0}\left[\frac{f(x+t\sin x)}{f(x)}\right]^{\frac{1}{t}}=e^{\frac{\sin x-\cos x}{[?]}}$，则 $f(x)=$ ______。

本题错误原因来自于在进行最后几步构建函数的时候，理解错误。理解错误大致来源于直接对 $\frac{y'}{y}$ 脑子构建，没有踏踏实实算。现在回想起来，应该是对微分方程理解不熟练。

> 20261208 按：确实如此。这道题我之前也非洗过无数次了。

下面的图图不见了。

第 17 题没有想明白为什么可以先算出来再去积分，现在想来，应该是被中间需要断开给误解了。事实上只需要算出来积分，然后分别求极限即可。

第 18 题属于低级错误，把积分下限 $1$ 看成了 $0$。

第 19 题想到了洛，但是洛的合理性在哪里？事实上，这道题是趋于 $0^+$，所以将区间分为两部分，$0\sim1$ 和 $1\sim+\infty$，显然，后面那部分是收敛的，但是前面那部分不是，所以上面是无穷！

第 20 题错误原因和 17 题类似。

第 21 题错误原因为换元法经典错误，也就是想当然的积分上下限，而对于错题重刷的时候，抄错了符号。

第 22 题对积分的定义理解不深刻，只理解了 $\frac{1}{n}$，没有理解其他的。事实上，应该这么理解定义：底边边长和采样点。对于区间 $[u,v]$，假设分为 $n$ 份，那么底边边长自然是 $\frac{v-u}{n}$，而采样点则是 $u+\frac{(v-u)i}{n}$，这道题和前面第 15 章最后一题二刷那里错误类似，对于坐标的理解。一定要画图。

![3.3.1](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBv5q0aCQARV5--t6tZ4KWFZB8hgSUQACExBrG6jnkFYCmP4MAAEXObEBAAMCAANtAAM9BA)

> 求下列积分：
>
> （Ⅰ）设 $f(x)=\int_1^x\frac{dt}{\sqrt{1+t^4}}$，求 $I=\int_0^1x^2f(x)dx$；
>
> （Ⅱ）设 $f(x)=\int_1^xe^{-t^2}dt$，求 $I=\int_0^1xf(x)dx$。
>
> 设 $f(\sin^2x)=\frac{x}{\sin x}$，求 $I=\int\frac{\sqrt{x}}{\sqrt{1-x}}f(x)dx$。
>
> 计算积分 $I=\int e^{\sin x}\cdot\frac{x\cos^3x-\sin x}{\cos^2x}dx$。
>
> 计算 $I=\int\frac{e^{-\sin x}\cdot\sin 2x}{\sin^4\left(\frac{\pi}{4}-\frac{x}{2}\right)}dx$。
>
> 设 $f(\ln x)=\frac{\ln(1+x)}{x}$，求 $I=\int f(x)dx$。

第 1 题的第 1 问使用牛莱公式代入的时候错误；第 2 问错误来源是变限积分的上限没有求导。

第 2 题直接没做。感觉是没敢作，但是其实把 $f(x)$ 解出来就做出来了。可能是思路走错了，被第 1 问影响了认为是分部积分。

第 3 问没想到怎么做。错题重刷时其实也想错了，不应该先想分部积分，把希望放在赌老师刚好凑出来，应该先去思考怎么凑进去，尤其是 e 以及三角函数。

第 4 问没去做，应该是嫌麻烦。重刷时想当然了，注意 $e$ 的上面是 $-\sin x$，而不是 $\sin x$，我在换元法的时候用的是 $\sin x$，然后 $e$ 却没变。

第 5 问题目抄错了，上面的 $x$ 本来是代对了，然后再抄一次抄成了 $x$。

![3.3.7](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBv9q0aCqTUb7ceO17CRMs0gOLJG-dAACFBBrG6jnkFYmzQ9jRng1ZgEAAwIAA20AAz0E)

> 求极限 $\lim\limits_{x\to0}\frac{\frac{1}{2}\int_0^xx\sqrt{4-x^2u^2}du-2x}{\sqrt{1+2x^3}-1}$。
>
> 设 $f(x)$ 连续，$\lim\limits_{x\to0}\frac{f(x)}{x}=2$，求 $\lim\limits_{x\to0}\frac{\int_0^xf(x)f(x-t)dt}{\int_0^xtf(x-t)dt}$。
>
> 设 $f(x)$ 在 $(-\infty,0]$ 上连续，且满足
>
> $\int_0^xtf(t^2-x^2)dt=\frac{x^2}{1+x^2}-\frac{1}{2}\ln(1+x^2)$，
>
> 求函数 $f(x)$ 及其极值。

第 7 题。本题属于低级错误，将 $u$ 以为可以直接提到外面去做。

第 8 题。本题没有注意到一个条件，那就是 $f(x)$ 仅为连续，所以不可以换元后直接求导，而是注意到 $\frac{f(x)}{x}$ 存在，从而去把 $f(x)$ 给消去，错题重刷的时候犯了一个经典的错误标准的零分，把已经提取到外面的 $2$ 给漏了，提的时候还提醒了自己要记得，结果回头就忘了。

第 9 题。本题没敢做。重刷一下，其实只是计算量有点大，不难。

![3.3.19](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBwABatGgv4B8Xdfv3MIHrzjSNtf_dnAAAhUQaxuo55BWSK8PBLBYNsABAAMCAAN4AAM9BA)

> 设 $f(x)=x^2$，$f[g(x)]=-x^2+2x+3$，且 $g(x)\ge0$。
>
> （Ⅰ）求 $g(x)$ 的定义域与值域；
>
> （Ⅱ）求 $\lim\limits_{n\to\infty}\sum\limits_{k=1}^n\frac{k}{n}e^{\frac{k}{n}}\cdot\frac{1}{n+g(x)}$。

本题第 2 问计算错误，使用牛莱公式时的带入正负号计算错误，没有稳扎稳打写出来，只是脑测。

> 20261208 按：不会难啊？为什么不敢做呢一刷的时候？

![3.3.22](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBwFq0aDe1P5bvbMjZGyvH_5Y23ISoQACFhBrG6jnkFbfpydiGOJLuAEAAwIAA3gAAz0E)

> 设 $a_n=\int_0^{\frac{\pi}{4}}\tan^nx\,dx$，证明：$\frac{1}{2(n+1)}<a_n<\frac{1}{2(n-1)}\,(n\ge2)$。
>
> 设 $a_n=\int_0^{\frac{\pi}{2}}x\sin^nx\,dx\,(n=1,2,\cdots)$。
>
> （Ⅰ）证明：$a_n=\frac{n-1}{n}a_{n-2}\,(n=3,4,\cdots)$；
>
> （Ⅱ）求 $\lim\limits_{n\to\infty}\frac{a_n}{a_{n-1}}$。
>
> 求积分 $I_n=\int_0^1x\ln^nx\,dx\,(n\ge0\text{ 且为整数})$ 的递推关系，并计算 $I_n$。
>
> （Ⅰ）求积分 $I_n=\int\frac{1}{(x^2+a^2)^n}dx\,(n\ge1,a>0)$ 的递推关系；
>
> （Ⅱ）计算 $I=\int\frac{3x+4}{(x^2+2x+2)^2}dx$。

第 22 题，答案采用三角换元，我自己是采用分部积分计算出 $a_n$ 和 $a_{n-2}$ 的关系，然后不会做了。对于这种题，联想一下单调性便可以迎刃而解（类似 $\cos x$，也就是基础 30 讲第 2 讲的题）

都 23 题，没想到怎么做。但是考虑将 $x$ 凑进去，会发现此路不通，所以只能试着把 $\sin x$ 凑进去，就是别人凑好的。对于第 2 问其实也没想到，但是其实也是和 22 题类似，利用简单的单调性就可以放缩出来，对于这类题一定要注意单调性。

第 24 题求出递推关系之后想当然认为 $I_{n-1}$ 递推出来的东西还是 $n$。

第 25 题采用了将下面凑进去的方法（直接消耗 2 次方），此路不通，所以换路，只能直接分部积分。我是觉得，这道题应该先考虑我自己方法的合理性，显然是不合理的，因为还得额外去讨论 $n=1$ 的情况（毕竟是直接凑进去一个 2 次方）

![3.3.28](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBwJq0aD0AblPhUhRYFYrQufn8X5cCwACFxBrG6jnkFZAjjI5fWyZogEAAwIAA3gAAz0E)

> 设 $f(x)$ 在 $[a,b]$ 上二阶可导，且 $f''(x)>0$。证明：
>
> $f\left(\frac{a+b}{2}\right)<\frac{1}{b-a}\int_a^bf(x)dx<\frac{f(a)+f(b)}{2}$。
>
> 设 $f(x)$ 在 $[a,b]\,(a<b)$ 上连续，并且 $\int_a^bf(x)dx=\int_a^bxf(x)dx=0$。证明：至少存在不同的 $\xi_1,\xi_2\in(a,b)$，使得 $f(\xi_1)=f(\xi_2)=0$。

第 28 题想到了把 $b$ 代换为 $x$，但是落实的时候没有处理好 $x-a$，导致计算困难。答案采用了一个很神秘的方法，我认为这不是我能掌握的。但是对于这题，只要把 $x-a$ 乘过去，然后用拉格朗日中值定理就可以很轻松的证明。

第 29 题第一反应是设 $g(x)$ 把上面两个条件串起来然后求导。但是应该是有问题的，这样不可以充分利用条件。对于这道题，知道是一定要中间踩一个点，但是这个点是什么。由于原函数是 $F(x)$，那么也就是要找一个 $F(x_0)=0$，所以考虑分部积分。

![3.3.43](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBwNq0aEOvb4VqIhWlLXr4Sn34qEOzAACGBBrG6jnkFYlfHO6kQJ6cQEAAwIAA3gAAz0E)

> 设 $f(x)=\begin{cases}\lim\limits_{n\to\infty}\frac{x}{1+x^n-e^{nx}},&x\ne0,\\ 0,&x=0,\end{cases}$ 曲线 $y=f(x)$ 与 $y=\frac{1}{2}x$ 以及 $x=1$ 所围图形为 $D$。
>
> （Ⅰ）求 $D$ 的面积；
>
> （Ⅱ）求 $D$ 绕 $x$ 轴旋转一周所得旋转体的体积。
>
> 设曲线 $y=\sin x$ 在 $x\in[0,n\pi]\,(n=1,2,\cdots)$ 上与 $x$ 轴所围成的区域为 $D$，$D$ 绕 $y$ 轴旋转一周所得旋转体的体积为 $a_n$。
>
> （Ⅰ）求 $a_n$；
>
> （Ⅱ）求极限 $\lim\limits_{n\to\infty}\sum\limits_{k=1}^n\frac{2k\pi^2}{a_n}\sin\frac{k\pi}{2n}$。
>
> 将半径为 $R$ 的球沉入水中，它与水面相切，设球的密度与水的密度相等，现将球从水中取出，问至少需要做功多少？
>
> 设图 3-1 所示的三角形薄板为同一等腰三角形薄板，已知其底为 $2b$、高为 $h$，将其垂直放入静水中，图 (a) 是其底与水面相齐，图 (b) 是其顶点与水面相齐，设图 (a) 与图 (b) 薄板一侧所受压力分别为 $P_1$ 和 $P_2$，求 $\frac{P_2}{P_1}$。
>
> - [图示] 图 3-1 给出同一等腰三角形薄板的两种放置方式：(a) 中顶点在下、底边 $x$ 轴与水面相齐；(b) 中顶点与水面 $x$ 轴相齐、底边在下。
>
> 已知曲线 $L$ 的极坐标方程为 $r=1+\cos\theta\,\left(0\le\theta\le\frac{\pi}{2}\right)$。
>
> （Ⅰ）求曲线 $L$ 在 $\theta=\frac{\pi}{4}$ 对应点处的切线 $T$ 的直角坐标方程；
>
> （Ⅱ）求曲线 $L$、切线 $T$ 与 $x$ 轴所围图形的面积。
>
> 求曲线 $y=3-|x^2-1|$ 与 $x$ 轴围成封闭图形绕直线 $y=3$ 旋转所得旋转体的体积。

第 43 题极限求错了，原因是没想明白 $\frac{0}{-1}=0$，而不是 $-1$。

第 44 题没写。

第 45 题到这里才想明白抽球做功（或者水）都是对重力做功。

第 46 题没写。

第 47 题没想明白 $x=r(\theta)\cos\theta$，把这个想明白之后就解出来了

第 48 题没算完。与基础 30 讲第 10 讲课后题最后一题是一样的。

![3.3.49](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBwRq0aEkCv8Pa_PmsKtSmdxzEyT_8wACGRBrG6jnkFY1GXYBQGAyNwEAAwIAA3gAAz0E)

> 设心形线 $r=4(1+\cos\theta)$ 与 $\theta=0$、$\theta=\frac{\pi}{2}$ 所围图形为 $D$，求 $D$ 绕极轴旋转一周所得旋转体的体积。
>
> 设 $D$ 是位于曲线 $y=\frac{1}{x(\ln x)^{a+1}}\,(a>0,\,2\le x<+\infty)$ 下方、$x$ 轴上方的无界区域，求：
>
> （Ⅰ）$D$ 的面积 $S(a)$；
>
> （Ⅱ）$S(a)$ 的最小值。
>
> 设 $f(x)$ 连续且严格单调递减。
>
> （Ⅰ）证明：当 $x\in(0,1)$ 时，有 $x\int_0^1f(t)dt\le\int_0^xf(t)dt\le xf(0)$；
>
> （Ⅱ）若 $\int_0^1f(t)dt\ge0$，$f(0)\le1$，$x_1\in(0,1)$，$x_n=\int_0^{x_{n-1}}f(t)dt\,(n=1,2,\cdots)$，证明：$\lim\limits_{n\to\infty}x_n$ 存在，并求其值。
>
> 求心形线 $r=1+\cos\theta$ 与 $r=3\cos\theta$ 所围公共部分图形的面积。

第 49 题没算完。

第 50 题求导错误：$f(x)=\frac{(\ln 2)^{-x}}{x}$，求导没有对下面的 $x$ 求导。

第 51 题没想出来第 1 步怎么推。

第 52 题搞错积分上下限。

![3.3.54](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBwVq0aE4OWRcNuVuLZW45B08V7xXQwACGhBrG6jnkFYqCcZPw2iaKwEAAwIAA3gAAz0E)

> 设有一质量为 $m$ 的均匀杆 $AB$，$A$、$B$ 的坐标分别为 $\left(-\frac{l}{2},0\right)$ 与 $\left(\frac{l}{2},0\right)$，单位质量的质点 $C$ 的坐标为 $(0,a)\,(a>0)$。
>
> （Ⅰ）求杆 $AB$ 与质点 $C$ 的相互吸引力；
>
> （Ⅱ）当质点 $C$ 沿 $y$ 轴正向移向无穷远处时，求克服吸引力所做的功。
>
> 设非负函数 $f(x)$ 在区间 $[0,1]$ 上有连续的二阶导数，且 $f(1)=1$，$f''(x)<0$。证明：
>
> （Ⅰ）当 $x\in[0,1]$ 时，有 $\int_0^xf(t)dt\ge\frac{1}{2}[xf(x)+x]$；
>
> （Ⅱ）$\int_0^1\left(\frac{2}{3}-x\right)f(x)dx\ge\frac{1}{6}$。

第 54 题没想明白 $\cos\theta$ 是什么。

第 55 题没有证明出来=是对的。

## 最后一轮错题第一阶段

其实分析到这里，我已经不是很想分析了。这 880 做的，比当时前面做的还抽象。

主要是 880 的 2 刷在比较近期的时间，也就是上个月，上个月的时候大概过了一遍 880 的错题，所以现在比较敏感。

各种的计算问题，不敢做，懒得算。

最后其实扫一眼，看过去就是会做的题，只是被吓到了。

被吓到，不相信自己，不相信自己的笔，不相信自己的研究范式。

才是一切问题的核心。

## 880 综合 1 刷第 4 章

![4.1.2](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBwZq0aFWPp8y21a0oY4f15q5qehpewACGxBrG6jnkFbz0a7FU5D4bQEAAwIAA3gAAz0E)

> 设 $f(x,y)$ 在点 $(0,0)$ 的某邻域内连续，且 $\lim\limits_{x\to0,\,y\to0}\frac{f(x,y)-f(0,0)}{|x|+y^{4}}=-1$，则 $f(x,y)$ 在点 $(0,0)$ 处（ ）。
>
> - A. 取得极小值
> - B. 取得极大值
> - C. 不取得极值
> - D. 无法确定是否取得极值

本题错选为 A，为低级错误。

> 20261208 按：思考，不是一眼极大值吗？所以还是选完之后再扫一遍题干。

![4.1.7](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBwdq0aFo7QpAIE9h_6JoD5LrOxb1jQACHBBrG6jnkFZurkYjLO1BsAEAAwIAA3gAAz0E)

> 设 $F(x,y)$ 在点 $(x_0,y_0)$ 的某邻域内有二阶连续偏导数，且 $F(x_0,y_0)=0$，$F'_x(x_0,y_0)=0$，$F'_y(x_0,y_0)>0$，$F''_{xx}(x_0,y_0)<0$，则由方程 $F(x,y)=0$ 确定的隐函数 $y=y(x)$ 在 $x=x_0$ 处（ ）。
>
> - A. 取得极小值
> - B. 取得极大值
> - C. 不取得极值
> - D. 不能确定是否取得极值

本题没做。现在突然反应过来，这道题就是隐函数存在定理，也就是基础 30 讲第 13 章感觉到懵逼的点。

> 20261208 按：隐函数求导，谁可以确定一个函数。比如说对于 $F'_z(x_0,y_0,z_0) \neq 0$，那么是不是就可以确定 z(x,y) 这个函数？
>
> 如果 $F'_x \neq 0$ 且 $F'_z \neq 0$ 呢，那么可以确定 z(x,y)，x(y,z) 两个函数。
>
> 这类题主要是不熟悉，我记得 2025 超越模拟卷也有类似的题，还错了 2 次。

![4.2.3](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBwhq0aGT0Rnlqo_TFXQpkbmKFZu1awACHRBrG6jnkFbOvg6EBQABGzUBAAMCAANtAAM9BA)

> 设 $z=\frac{2x}{x^2-y^2}$，则 $\left.\frac{\partial^nz}{\partial y^n}\right|_{(2,1)}=$ ______。

本题没考虑将 $2$ 和 $1$ 代入导致错误。

> 20261208 按：先代后求和先求后代的问题。

![4.3.1](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBwlq0b9oHc0NgYy9AczPbS8pn92jwQACNxBrG6jnkFbudNalJcExbwEAAwIAA20AAz0E)

> 已知 $x+y-z=e^z$，$xe^z=\tan t$，$y=\cos t$，求 $\left.\frac{d^2z}{dt^2}\right|_{t=0}$。

计算错误。

> 20261208 按：这属于很低级的问题了。

![4.3.4](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBwpq0b-konEnipwZf2_twCbCUaC3ngACORBrG6jnkFZXGvnvm4wqxQEAAwIAA3gAAz0E)

> 求函数 $f(x,y)=(1+y)^2+(1+x)^2$ 在条件 $x^2+y^2+xy=3$ 下的最大值。

条件最值没有求出全的可能最值，只求了一部分。

> 20261208 按：这也是一个比较需要注意的题，求 λ之后一定要求全驻点。

![4.3.9](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBwtq0b-3mQIx_D04V3o52D0hzMJTigACOhBrG6jnkFbLpKZF8ltaRwEAAwIAA20AAz0E)

> 求 $f(x,y)=\frac{1}{y^2}e^{-\frac{1}{2y^2}\left[(x-a)^2+(y-1)^2\right]}$（$y\neq0$，$a$ 为常数）的极值。

本题想利用圆的极值去做，但是忽略了极值也是被底下分母 $y^2$ 所影响。

> 20261208 按：所以最后就不如传统求导法去做了。

![4.3.16](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBwxq0b_IkYH2v-gb-X2gg7CHmeLtlgACOxBrG6jnkFZrPt3P1-AQHQEAAwIAA3gAAz0E)

> 设 $f(x,y)$ 有一阶连续的偏导数，在 $(1,1)$ 的某邻域内，$f(x,y)=e^{x^2+y^2-2}+o(\rho)$，其中 $\rho=\sqrt{(x-1)^2+(y-1)^2}$，又 $g(x,y)=f(e^{-xy},xy)$。
>
> （Ⅰ）求 $dg(x,y)\big|_{(1,1)}$；
>
> （Ⅱ）计算 $\lim\limits_{t\to0}\frac{g(1+\sin t,1)-g(1,1-\tan t)}{t}$。
>
> 设
>
> $f(x,y)=\begin{cases}xy\sin\frac{1}{\sqrt{x^2+y^2}},&(x,y)\neq(0,0),\\0,&(x,y)=(0,0),\end{cases}$
>
> 讨论 $f(x,y)$ 在点 $(0,0)$ 处是否可微，偏导数 $\frac{\partial f}{\partial x},\frac{\partial f}{\partial y}$ 在点 $(0,0)$ 处是否连续。
>
> 设中心在原点的椭圆为 $x^2-4xy+5y^2=1$，求该椭圆的长半轴与短半轴。
>
> 设 $x=x(y)$，$z=z(y)$ 由方程组 $\begin{cases}F(y-x,y-z)=0,\\G\left(xy,\frac{z}{y}\right)=0\end{cases}$ 确定，求 $\frac{dx}{dy},\frac{dz}{dy}$。
>
> 设 $\alpha,\beta$ 为正数，且 $\frac{1}{\alpha}+\frac{1}{\beta}=1$，求 $f(x,y)=\frac{1}{\alpha}x^{\alpha}+\frac{1}{\beta}y^{\beta}$ 在条件 $xy=1\,(x>0,y>0)$ 下的最小值。

第 16 题对记号的理解不够深刻，但是背后的本质是没有理解 $\mathrm{d}$ 这个符号（答案的做法太麻烦了）。D，也就是取全微分，利用全微分稳扎稳打去计算即可。

第 17 题对偏导数在点的连续判断错误（没有稳扎稳打去算，而只是猜了一个值）。

第 18 题则是完全没有想到转换为到圆点的最值（现在也没想明白），但是仔细想想，是不是椭圆的长半轴就是椭圆到原点的最大值？椭圆的短半轴是不是就是椭圆到原点的最小值？所以这道题就可以转换为条件最值去做。

第 19 题没具体去算。

第 20 题想用不等式去做，没做出来，其实用拉格朗日乘数法去做就可以了。

> 20261208 按：现在看下来，其实就是很滚木。本质就是害怕然后不敢算。

## 880 综合 1 刷第 5 章

![5.1.3](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBw1q0b_nuDKSH3r4ecXKVfQqXEhD7AACPBBrG6jnkFZgo-nLhjW0uQEAAwIAA3gAAz0E)

> $\lim\limits_{n\to\infty}\sum\limits_{i=1}^{n}\sum\limits_{j=1}^{n}\frac{1}{\left(1+\frac{i}{n}\right)(n^2+j^2)}=$（ ）。
>
> - A. $\frac{\pi}{4}\ln 2$
> - B. $\frac{\pi}{8}\ln 2$
> - C. $\frac{\pi}{2}\ln 2$
> - D. $\pi\ln 2$
>
> 积分 $I=\int_0^{\frac{\pi}{2}}d\theta\int_0^{+\infty}f(r\cos\theta,r\sin\theta)r\,dr=$（ ）。
>
> - A. $\int_0^1 dy\int_0^{\sqrt{[?]}}f(x,y)dx$
> - B. $\int_0^1 dy\int_0^{\sqrt{1-y^2}}f(x,y)dx$
> - C. $\int_0^1 dy\int_0^1 f(x,y)dx$
> - D. $\int_0^1 dx\int_0^{\sqrt{x-x^2}}f(x,y)dy$

第 3 题错选为 C。属于低级错误，$\arctan 1=\frac{\pi}{4}\ne\frac{\pi}{2}$。

第 4 题错选为 A。属于低级错误，$r\cos\theta=x\ne y$。

> 20261208 按：这两题充分体现了在这类题上的劣势，总的来讲，绘制积分区间，然后还要干嘛？还要再检查是不是错我那几个经典错误。

![5.1.6](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBw5q0cBbQMm6Fvmtr2MthbQflQABW6cAAj4Qaxuo55BWwIQLw6iX_KwBAAMCAAN4AAM9BA)

> 设 $D$ 是以 $(1,1)$、$(-1,1)$ 和 $(-1,-1)$ 为顶点的三角形区域，$D_1$ 是 $D$ 在第一象限的部分，且 $f(x,y)=xy+\iint_D f(x,y)\,dx\,dy$，其中 $f(x,y)$ 在 $D$ 上连续，则（ ）。
>
> - A. $\iint_D f(x,y)\,dx\,dy=\iint_{D_1}f(x,y)\,dx\,dy$
> - B. $\iint_D f(x,y)\,dx\,dy=2\iint_{D_1}f(x,y)\,dx\,dy$
> - C. $\iint_D f(x,y)\,dx\,dy=\iint_{D_1}f(y,x)\,dx\,dy$
> - D. $\iint_D f(x,y)\,dx\,dy=2\iint_{D_1}f(y,x)\,dx\,dy$

本题一刷时没看完题目，且没理解题目意思，错题重刷时完全没思路去解。

> 20261208 按：2 刷看了。

![5.1.7](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBw9q0cB-MTp30BhSjpG1uHijAAHcZT0AAj8Qaxuo55BW9Im1VlbS7bIBAAMCAAN4AAM9BA)

> 设 $D_t$ 是 $x^{\frac{2}{3}}+y^{\frac{2}{3}}=t^{\frac{2}{3}}$（$t>0$）所围区域，则 $\lim\limits_{t\to0^+}\frac{1}{t^2}\iint_{D_t}(\sin x+\cos y)\,dx\,dy=$（ ）。
>
> - A. $\frac{\pi}{8}$
> - B. $\frac{\pi}{4}$
> - C. $\frac{3\pi}{8}$
> - D. $\frac{\pi}{2}$

本题理解错上下限的定义，将 $t$ 当为第二变量的上限，而不是正确的值。

> 20261208 按：一眼先奇偶性，然后可以用二重积分中值定理直接秒。

![5.3.1](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBxBq0cCaq6xvuP-Yg3vNoQnGWSf8aQACQBBrG6jnkFaufN_lv7TLSAEAAwIAA3gAAz0E)

> 设 $D:|x|\le 1,0\le y\le 2$，计算 $I=\iint_D|y-x^2|\,dx\,dy$。

1 刷时理解错对称性；错题重刷时候，在 $-1$ 到 $1$ 化简成 $0$ 到 $1$ 时，同时在外侧和内测乘了一个 $2$，最后算出来答案的两倍。

> 20261208 按：当然，放在现在来看，不如用 D-2D1 的做法。

![5.3.4](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBxFq0cHHx2R8Sub9MEORYruAJO9WXgACQhBrG6jnkFZ6dtt5tbOtTAEAAwIAA3gAAz0E)

> 设 $D=\left\{(x,y)\left|(x-1)^2+(y-1)^2\le 1,x^2+y^2\le 1\right.\right\}$，计算 $I=\iint_D(2x-y^2)\,dx\,dy$。
>
> 设平面曲线 $(x+y)^3=xy$ 在第一象限所围区域为 $D$，计算
>
> $I=\iint_D\left[(x-y)^3+1\right]dx\,dy.$
>
> 设上半平面的有界区域 $D=\left\{(x,y)\left|1\le x^2+(y-|x|)^2\le 2,0\le y\right.\right\}$，计算
>
> $I=\iint_D\frac{x+1}{2x^2+y^2}dx\,dy.$
>
> 设曲线 $(x^2+y^2)^{\frac{3}{2}}=2\sqrt{2}xy$，$x\ge0,y\ge0$ 所围区域为 $D$，计算
>
> $I=\iint_D(x+2\sqrt{xy}-y)^2dx\,dy.$
>
> 设 $D=\{(x,y)|x^4+y^4\le 1,x\ge0,y\ge0\}$，计算
>
> $I=\iint_D(x^2+xy-y^2)dx\,dy.$

第 4 题一直想着用对称性化简，但是事实上这道题基本上是硬算。需要注意的是，在硬算的时候可以采用一个技巧，也就是不要把式子放在一起。例如我要硬算 $x^2-y$ 的积分，那么可以先算 $x^2$ 的积分，再去处理 $y$ 的积分，不要放在一起，放在一起非常容易乱。

第 5 题为理解问题，将 $x$，$y$ 代入为 $-x$，$-y$ 是关于原点对称。此外在错题重刷的时候，一定要想清楚自己这么化简是为了什么。显然这道题要求出 $r=r(\theta)$，从而进行换元法，而不是一开始就想着直接去拆开化简，最后画出来自己都不知道自己在做什么。做数学题一定不可以抱着试试的态度去做，一定要想清楚我这么做可能能得到什么。在计算积分的时候，对于三角函数，首先先直接考虑能不能用 $\sec$，而不是先化简（被以前写的东西误解了）

第 6 题需要注意对称性，前面一直在那里错误的使用对称性，这道题应该使用对称性的反而没有用对称性。

第 7 题为低级错误。令 $2\theta=t$，结果求 $\mathrm{d}$ 的时候忘记系数了。

第 8 题为低级错误。$Y=(1-x^4)^{1/4}$，而不是开根号。

> 20261208 按：还是轮换对称性等问题，先用这些东西之后，然后再解积分。

![5.3.10](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBxJq0cHgf1uFLZSVesdL2Pv30M2uEwACQxBrG6jnkFZj_rRiWyFyhQEAAwIAA3gAAz0E)

> 计算 $I=\int_{-\frac{\sqrt{2}}{2}}^{\frac{\sqrt{2}}{2}}dx\int_{|x|}^{\sqrt{1-x^2}}e^{-(x^2+y^2)}\sin(x^2+y^2)\,dy$。
>
> 求极限 $\lim\limits_{t\to0^+}\frac{1}{t^4}\int_0^t dx\int_x^t\sin(xy)^2\,dy$。
>
> 设 $D_t=\{(x,y)|0\le x\le 2t,0\le y\le t,t>0\}$，$f(x,y)$ 在 $D_t$ 上有二阶连续偏导数，求 $F(t)=\iint_{D_t}f''_{xy}(x,y)\,dx\,dy$，并计算 $\lim\limits_{t\to0^+}\frac{F(t)}{t}$。
>
> 设 $D=\left\{(\theta,r)\left|0\le\theta\le\frac{\pi}{2},0\le r\le 1\right.\right\}$，计算 $I=\iint_D r^3e^{r^2\sin^2\theta}\sin 2\theta\,d\theta\,dr$。

第 10 题为低级错误，积分上下限错误。

第 11 题我其实没有看懂我那个时候是怎么做的，感觉本质是因为没有理解清楚积分中值定理。现在是理解了，这里还包括变限积分求导，可以把二维的变限积分，里面的那个写成一个函数，因为本质上其实就是一个函数来看待，这样的话会非常舒服。这道题积分中值定理是走不下去的。

第 12 题应该是直接用的 $f(x,y)-f(0,0)$。想当然解，没有根据具体的定义去具体代入。

第 13 题为低级错误，在最后使用牛莱公式代入得时候错了。

> 20261208 按：这些都是经典问题了，依旧经典问题经典套路。

![5.3.15](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBxNq0cH2Nm3tObjjs4UJBYWB3mx7ZAACRBBrG6jnkFYWXMBGBPXZcQEAAwIAA3gAAz0E)

> 设 $D=\{(x,y)|0\le x\le 1,0\le y\le x\}$，计算 $I=\iint_D\arcsin(2\sqrt{x-x^2})\,dx\,dy$。
>
> 设可导函数 $f(x)$ 满足 $\lim\limits_{x\to0}\frac{f(x)}{x}=1$，求极限 $\lim\limits_{t\to0^+}\frac{\int_0^t dx\int_{-\sqrt{t^2-x^2}}^{\sqrt{t^2-x^2}}\left[f(\sqrt{x^2+y^2})+2y\right]dy}{t^3}$。
>
> 设
>
> $F(t)=\begin{cases}\iint_{x^2+y^2\le t^2}x\left[1-\frac{F(\sqrt{x^2+y^2})}{x^2+y^2}\right]dx\,dy,&t>0,\\0,&t=0\end{cases}$
>
> 在 $[0,+\infty)$ 上连续，求函数 $F(t)$ 的表达式。

第 15 题没算完，处理技巧不好。

第 16 题积分上下限错误。

第 17 题我这边打印出来的题错了，且需要注意这道题是求得是一个点，而不是函数，所以和函数的处理手段不一样。

![5.4.19](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBxRq0cIM_RnatQ4x515krUSh2LDt7AACRRBrG6jnkFaAA8bqGl5tjgEAAwIAA3gAAz0E)

> 设 $f(x,y)$ 在区域 $0\le x\le 1,0\le y\le 1$ 上连续，$f(0,0)=0$，且 $f(x,y)$ 在点 $(0,0)$ 处可微，$f'_y(0,0)=1$，求 $\lim\limits_{x\to0^+}\frac{\int_0^{x^2}dt\int_x^{\sqrt{t}}f(t,u)\,du}{1-e^{-\frac{x^4}{4}}}$。
>
> 设 $D:x^2+y^2\le 4,x\ge0,y\ge0$，$f(x,y)$ 在 $D$ 上连续，且
>
> $f(x,y)=(x^2-y^2-x+y-1)+\iint_D f(u,v)\,du\,dv,$
>
> 求 $f(x,y)$。
>
> 设 $D$ 是由 $y=\sqrt{1-x^2}$，$y=\sqrt{4-x^2}$ 与 $x+y=0$ 及 $x$ 轴所围，且位于 $x+y\ge0$ 部分的区域，计算 $I=\iint_D\frac{\sqrt{x^2+y^2}}{x^2+2y^2}dx\,dy$。
>
> 设 $D=\{(x,y)|4\le x^2+y^2\le 9,x\ge0,y\ge0\}$，$f(x,y)$ 在 $D$ 上连续，且
>
> $f(x,y)=\sin(x\sqrt{x^2+y^2})+\frac{1}{x}\iint_D\frac{xf(x,y)}{x+y}dx\,dy,$
>
> 求 $I=\iint_D f(x,y)\,dx\,dy$。

第 19 题跳。错题重刷时应该知道，对于这种题先是变限积分，变形到只有一维的时候，再往下走只能用一维积分的中值定理，然后再用泰勒公式展开。这里对定义的理解感觉也有偏差。微分的定义。另外还需要注意，如果用积分中值定理得到的东西，需要夹逼定理之类的去搞，而不能想当然地去让它等价于 $x$。

第 20 题求的是 $f(x,y)$。求出来 $A$ 之后没有带回去。

第 21 题没有考虑定义域，导致积分上下限错误。

第 22 题积分错误，为 $\sin x$，$x\sin x$ 之类的变形积分错误。

![5.4.25](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBxVq0cId9E7ZzAZEy9nhPeQDDJiDqgACRhBrG6jnkFYAAW2UxCLHzRQBAAMCAAN4AAM9BA)

> 设 $D:x^2+y^2\le 2tx,y\ge0\,(t>0)$，$f(u)$ 在 $u=0$ 处可导，且 $f(0)=0$，求
>
> $\lim_{t\to0^+}\frac{1}{t^4}\iint_D f(\sqrt{x^2+y^2})y\,dx\,dy.$

错用积分中值定理，对于变量的积分中值定理需要慎用。

## 880 综合 1 刷第 6 章

![6.1.4](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBxZq0cI3WhtbudtSEwYl9ChLKxV2cQACRxBrG6jnkFZz0FWuvPUQgAEAAwIAA3gAAz0E)

> 设 $y_1,y_2$ 是一阶线性非齐次微分方程 $y'+P(x)y=Q(x)$ 的两个解，若常数 $\lambda,\mu$，使得 $\lambda y_1+\mu y_2$ 是该方程的解，$\lambda y_1-\mu y_2$ 是对应的齐次微分方程的解，则（ ）。
>
> - A. $\lambda=-\frac{1}{2},\mu=-\frac{1}{2}$
> - B. $\lambda=\frac{1}{2},\mu=\frac{1}{2}$
> - C. $\lambda=\frac{1}{3},\mu=\frac{2}{3}$
> - D. $\lambda=\frac{2}{3},\mu=\frac{2}{3}$

本题没有能做到稳扎稳打去分析。

> 20261208 按：不会难，有两年真题都考了这东西。

![6.1.6](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBxdq0cJH1YB-p1snE-qFmXouq_2nsgACSBBrG6jnkFZ1O5WWkgOM_gEAAwIAA3gAAz0E)

> 设 $y=y(x)$ 是 $y''+ay'+by=0$ 的解，其中 $a,b$ 为正常数，则（ ）。
>
> - A. $\lim\limits_{x\to+\infty}y(x)=0$
> - B. $\lim\limits_{x\to+\infty}y(x)=+\infty$
> - C. $\lim\limits_{x\to+\infty}y(x)=-\infty$
> - D. $\lim\limits_{x\to+\infty}y(x)$ 不存在，且不为 $\infty$
>
> 设 $f(x)$ 是定义在 $\mathbf{R}$ 上的偶函数，且 $f(x)+f'(x)=2e^x$，若 $a[f(x)-e^x]\le x$ 在 $\mathbf{R}$ 上恒成立，则 $a$ 的取值范围为（ ）。
>
> - A. $(-\infty,0]$
> - B. $\left(-\infty,-\frac{1}{e}\right]$
> - C. $(-\infty,-1)$
> - D. $(-\infty,-e]$

第 6 题，注意正整数。

> 20261208 按：这道题应该是 2024 真题的改编。

第 7 题，最后一小步错误，属于非常低级的错误。

> 20261208 按：可以直接算出来。

![6.2.3](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBxhq0cJWEDcx3RZAW_qI88Rv_kUaLQACSRBrG6jnkFZ4eUfTWZjHWwEAAwIAA3gAAz0E)

> 微分方程 $y'=\frac{y^2-x}{2y(x+1)}$ 的通解为 ______。

没想到怎么做。

> 20261208 按：当然，放在现在来看，2y 乘过去就好了。

![6.2.6](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBxlq0cJrb2af5YKiJL527P5-xQ9bgwACShBrG6jnkFZkLkrLji-3fgEAAwIAA3gAAz0E)

> 微分方程 $y''+y=x+\cos x$ 的通解为 ______。
>
> 微分方程 $y''-y=\sin^2 x$ 的通解为 ______。

第 6 题，错误在于算出 $N=\frac{1}{2}$ 时，想当然写余项，而不是代入。

第 7 题，用了一个神秘的方法，解出来之后，没有思考二阶导只有 $2$ 个 $C$。

> 20261208 按：这两道题实实际际地

![6.2.9](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBxpq0cJ-7zlAgzATD2eml40Sw3-xBQACSxBrG6jnkFbEE0Esg3H87QEAAwIAA3gAAz0E)

> 设函数 $y(x)$ 满足 $y''+2ay'+b^2y=0\,(a>b>0)$，且 $y(0)=1,y'(0)=1$，则 $\int_0^{+\infty}y(x)\,dx=$ ______。
>
> 设微分方程 $y''+ay'+y=0$ 的每一个解 $y(x)$ 在 $[0,+\infty)$ 上有界，则实数 $a$ 的取值范围为 ______。

第 9 题没去做。

第 10 题属于低级错误，有一个问题就是 $e^{\cos x}$，其后面是无界的。

> 20261208 按：考这种题，两类做法。第一类是选择题，问你这个东西存不存在（近几年的一个真题）。做题方法就不是照现在这样了，而是逐个分析解的形式。
>
> 第 2 个除过去。

![6.3.7](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBxtq0cKaBSJ7asDa5U93QgOaNOg7VQACTBBrG6jnkFb1hAlmTNQXTgEAAwIAA3gAAz0E)

> 设 $y(x)$ 在 $[x_0,+\infty)$ 上有一阶连续导数，且 $\lim\limits_{x\to+\infty}[y'(x)+y(x)]=k$，求 $\lim\limits_{x\to+\infty}y(x)$。

没见过这类题。错题重刷时其实也没想到怎么做。

> 20261208 按：所以直到最后的最后，直到一个月前，才真正搞明白这类题怎么做，在武忠祥 660 里。

![6.3.9](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBxxq0cLBfhR3U0UusAyJjpU4pDvBFgACTRBrG6jnkFYHDBGlJwiLVQEAAwIAA3gAAz0E)

> 设 $f'(x)=1+\int_0^x[-6\cos 2t-f(t)]dt$，且 $f(0)=1$。计算 $I=\int_0^x\left[\frac{f(x)}{x+1}+f'(x)\ln(1+x)\right]dx$。
>
> 设 $y=y(x)$ 有一阶连续导数，$y(0)=1$，且满足
>
> $y'(x)+3\int_0^x y'(t)\,dt+2x\int_0^1 y(xu)\,du+e^{-x}=0,$
>
> 求 $y=y(x)$。

第 9 题最后一步错误，$\cos 2\pi=1\ne$ 其他。

> 20261208 按：如题，这个也是经典错误，我记得当时在 1000 的时候也错了类似的，就是把 cospi 想成了不是 -1 的其他值。

第 10 题最后一步错误，解出来了 $y'$ 之后，进行下一步的时候抄错了符号。

> 20261208 按：抄错也是一个很神秘的问题。

![6.3.12](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBx1q0cLSjaQskJBNkM2U7O2-dSpGbQACThBrG6jnkFasWDuFabopwAEAAwIAA3gAAz0E)

> 设 $f(x)$ 在 $(0,+\infty)$ 内有定义，$f'(1)=1$，当 $x,y\in(0,+\infty)$ 时，满足
>
> $f(xy)=yf(x)+xf(y).$
>
> （Ⅰ）证明：$f(x)$ 在 $(0,+\infty)$ 内可导，且 $f'(x)=\frac{f(x)}{x}+1$；
>
> （Ⅱ）求函数 $f(x)$ 的极值。

没见过这类题，看到这种题应该是要往上凑的，错题冲刷的时候没想到。

然后后面都没做了。

> 20261208 按：这道题属于初见杀，硬凑即可。提一个 x 出去还是啥来着。

## 880 综合 1 刷第 7 章

![7.2.1](./assets/image793.png)

> （1）设 $A,B$ 均为 $n$ 阶方阵，$|A|=6$，$|B|=1$，$C=\begin{pmatrix}A & 3A^* \\ \left(\frac{B}{2}\right)^{-1} & O\end{pmatrix}$，则 $|C|=$ ______。

一刷错了，错题重刷还是错的。一刷错了本质上是因为 $a$ 提出去没有 $n$ 次方，而错题重刷错误是因为对于这类题，假设只有主对角线，那么直接绝对值走起，对于副对角线，是 $(-1)^{n\times n}$，而不是再减一个 $(-1)^{n\times n}$。

> 20261208 按：如题所示，这个一直到 2 刷杨威线代之后才会做。

## 880 综合 1 刷第 8 章

![8.1.5](./assets/image794.png)

> （5）设 $n$ 阶非零实矩阵 $A$ 满足 $A^{\mathrm{T}}+A=O$，$B$ 为 $n$ 阶矩阵，矩阵 $\begin{pmatrix}A & E \\ -B & B\end{pmatrix}$，$\begin{pmatrix}A-E & O \\ A & AB\end{pmatrix}$，$\begin{pmatrix}A+E & O \\ B & A-E\end{pmatrix}$ 的秩依次为 $r_1,r_2,r_3$，则（ ）。
>
> - A. $r_1\geqslant r_2\geqslant r_3$
> - B. $r_3\geqslant r_2\geqslant r_1$
> - C. $r_2\geqslant r_1\geqslant r_3$
> - D. $r_3\geqslant r_1\geqslant r_2$

不会做。本质是没有理解这类题要怎么做。对于这类矩阵，判断 $A+E$ 和 $A-E$ 必为可逆矩阵，所以 $r_3=n+n$，$r_2=n+\mathrm{r}(AB)$，$r_1=\mathrm{r}(A+E)+\mathrm{r}(B)$。

主要是要学会判断这个式子怎么讨论。这个式子可以表明这个矩阵的特征值全为 $0$ 或者全部为纯虚数，而这道题是实对称，所以特征值全为 $0$，所以 $1$ 和 $-1$ 不是特征值，从而求解。

> 20261208 按：当然，现在能理解了。本质上这类题用秩不等式做，当然还得用等价代换，也就是左乘什么，右乘什么之类的看。

![8.2.1](./assets/image795.png)

![8.2.1 续](./assets/image796.png)

> （1）设 $A,B$ 是 $n$ 阶方阵，$|A|=2$，$|B|=3$，$A^*,B^*$ 分别是 $A,B$ 的伴随矩阵，$C=\begin{pmatrix}A & O \\ O & B\end{pmatrix}$，则 $C$ 的伴随矩阵 $C^*=$ ______。

混淆这类题 $C$ 的行列式怎么求。综合整理一下，如果是主对角线，那么不需要加 $(-1)^n$，对于副对角线，直接是 $(-1)^n$；对于取逆，如果是主对角线，那么直接取逆，对于副对角线，反过来取逆。

不要去背诵二维矩阵的逆，会混淆。

> 20261208 按：一样，不要乱背二级结论，有的时候二级结论反而会混淆视听。

![8.2.6](./assets/image797.png)

> （6）设 $A$ 是 3 阶非零矩阵，$A^*$ 为 $A$ 的伴随矩阵，若 $A^*+2A=O$，则 $\mathrm{tr}\left[(A^2)^{-1}\right]=$ ______。

也是行列式相关的错误，提取出去的时候的值需要 $n$ 次方，另外是 $A^*$ 提取出去的值，是 $|A|^{n-1}$。

> 20261208 按：一样，这个问题直到 2 刷完杨威线性代数之后才解决。

![8.3.2](./assets/image798.png)

> 2）设 $A=\begin{pmatrix}-1 & 1 & 1 & -1 \\ 1 & -1 & -1 & 1 \\ 1 & -1 & -1 & 1 \\ -1 & 1 & 1 & -1\end{pmatrix}$，证明：$A^2+4A=O$，并求 $(E+A)^{-1}$。

属于理解错误，对于这道题，我直接没有用去凑，而是直接用 $A(A+4E)$ 去做，结果就是做出来很神秘。

> 20261208 按：可以硬做也可以凑吧，不是很想分析了，这类题我觉得还是能做出来的，凑一个 A+E 这个项出来。

![8.3.4](./assets/image799.png)

> （4）设 $A=\begin{pmatrix}1 & 0 & 0 \\ 0 & -2 & 0 \\ 0 & 0 & 1\end{pmatrix}$，且 $A^*BA=2BA-8E$，求 $B$。
>
> （5）设矩阵 $X$ 满足 $\begin{pmatrix}1 & 0 & 1 \\ 2 & 1 & -1 \\ -1 & -1 & 2\end{pmatrix}X=\begin{pmatrix}0 & 1 \\ 2 & 0 \\ -2 & 1\end{pmatrix}$，求 $X$。
>
> （6）设分块矩阵 $P=\begin{pmatrix}A & C \\ O & B\end{pmatrix}$ 为正交矩阵，$A,B$ 分别是 $m$ 阶和 $n$ 阶方阵，证明：$A$ 与 $B$ 是正交矩阵。

第 4 题为计算错误，取逆的时候数字也得跟着取倒数。

> 20261208 按：如题，取逆的时候也得跟着取倒数。

第 5 题则是没有考虑到多解，且这个多解需要分成 $k_1$ 和 $k_2$！

> 20261208 按：这道题是某年真题的改编，一定是 k1，k2 分析明白。

第 6 题取转置的时候，矩阵内部没有取转置。

> 20261208 按：什么是正交矩阵？其实直到今天（其实今天是 20261209）写 27 张 4 卷 4 的时候，才真正用成功了。
>
> 正交矩阵，AAT=E，然后非相同的列相乘是 0，相同的列相乘是 1。

## 880 综合 1 刷第 9 章

![9.1.4](./assets/image800.png)

> （4）设 $n$ 维向量组（Ⅰ）$\alpha_1,\alpha_2,\cdots,\alpha_k\,(k<n)$ 线性无关，则 $n$ 维向量组（Ⅱ）$\beta_1,\beta_2,\cdots,\beta_k$ 也线性无关的充分必要条件是（ ）。
>
> - A. $\beta_1,\beta_2,\cdots,\beta_k$ 可由 $\alpha_1,\alpha_2,\cdots,\alpha_k$ 线性表示
> - B. $\alpha_1,\alpha_2,\cdots,\alpha_k$ 可由 $\beta_1,\beta_2,\cdots,\beta_k$ 线性表示
> - C. 向量组（Ⅰ）与向量组（Ⅱ）等价
> - D. 矩阵 $(\alpha_1,\alpha_2,\cdots,\alpha_k)$ 与 $(\beta_1,\beta_2,\cdots,\beta_k)$ 等价

本题错选为 C，错题重刷的时候依旧迷迷糊糊。

搞清楚这道题的意思，现在有 3 个命题，$P$，$Q$，$S$，这道题的意思是说，已知 $P$，问 $Q$ 的充分必要条件是什么，从 ABCD 四个选项里选 $S$。

对于 1 和 2，可以转换为条件 $R_1=k$，$R_2=k$；对于 A，可以转换为 $R(1,2)=R(1)$。

先略过，这道题的意思不是判断向量组是否等价，所以不是用向量组等价的条件去判断的。这道题的目标是从已知条件出发判断对应选项。

题设不能推出 C 的原因是列秩相等不一定等价。

> 20261208 按：这道题得好好分析啊。首先，做这类题一定要把握矩阵是否同形。首先 AB 可以排除了。
>
> 然后假设已知前者和选项里的 C，那么是可以推出后者的。假设已知前者和后者，可以推出选项吗？显然不行。
>
> 这道题我觉得本质是还是没搞明白充分条件和必要条件的顺序？

![9.2](./assets/image801.png)

> 设向量组 $\alpha_1=(1,k+2,3)^{\mathrm{T}}$，$\alpha_2=(2,-1,1)^{\mathrm{T}}$，$\alpha_3=(k-1,1,-1)^{\mathrm{T}}$ 线性相关，但任意两个向量线性无关，则 $k=$ ______。

这道题在那边算半天，其实不如从行列式的角度出发。

> 20261208 按：如题。先把 k 的可能值算出来，然后再代入分析。
>
> 在前中期的时候，特别爱矩阵变换，而不是使用行列式先求可能的值。

![9.3.10](./assets/image802.png)

> （10）设 $A=(\alpha_1,\alpha_2,\alpha_3)$ 为 3 阶矩阵，交换 $A$ 的第 1, 2 行，再交换 $A$ 的第 2, 3 列得 $B$，即
>
> $B=\begin{pmatrix}0 & -1 & 1 \\ 1 & 1 & 1 \\ 1 & 1 & -1\end{pmatrix}.$
>
> （Ⅰ）求 $A$；
>
> （Ⅱ）记 $\beta_1=\alpha_1$，$\beta_2=\alpha_2-k\beta_1$，$\beta_3=\alpha_3-l_1\beta_1-l_2\beta_2$，若 $\beta_1,\beta_2,\beta_3$ 两两正交，求 $k,l_1,l_2$；
>
> （Ⅲ）求正交矩阵 $Q$ 及上三角矩阵 $T$，使得 $A=QT$。

这道题很怪，不知道怎么做。首先求出 $A$ 不难，两两正交也就是相乘为 $0$ 可以算出来 $k$，$l_1$，$l_2$。

然后因为 $\beta_1$，$\beta_2$，$\beta_3$ 正交，所以单位化可得 $Q$ 矩阵，然后又因为 $\beta_1,\beta_2,\beta_3$ 可以凑出来 $\alpha_1,\alpha_2,\alpha_3$，从而求解。

总结来讲，这道题不算常规题，主要是考察看题目的意思。

> 20261208 按：滚木。这道题是 2026 李 6 卷 1 的最后一题，一模一样。我觉得特别滚木啊，真题不大可能这么考。

## 880 综合 1 刷第 10 章

![10.1.3](./assets/image803.png)

> （3）设 $A$ 是 $n$ 阶矩阵，对方程组（Ⅰ）$Ax=0$ 和（Ⅱ）$A^{\mathrm{T}}Ax=0$，必有（ ）。
>
> - A. （Ⅱ）的解是（Ⅰ）的解，（Ⅰ）的解也是（Ⅱ）的解
> - B. （Ⅱ）的解是（Ⅰ）的解，但（Ⅰ）的解不是（Ⅱ）的解
> - C. （Ⅰ）的解不是（Ⅱ）的解，（Ⅱ）的解也不是（Ⅰ）的解
> - D. （Ⅰ）的解是（Ⅱ）的解，但（Ⅱ）的解不是（Ⅰ）的解

这个没什么好说的。

> 20261208 按：现在看来，就很明确了，因为 R(ATA)=R(A)。

![10.1.11](./assets/image804.png)

> （11）设 $A$ 是 $m\times s$ 矩阵，$B$ 是 $s\times n$ 矩阵，则方程组 $ABX=0$ 与 $BX=0$ 同解的充分必要条件是（ ）。
>
> - A. $\mathrm{r}(A)=s$
> - B. $\mathrm{r}(AB)=\mathrm{r}(B)$
> - C. $\mathrm{r}(A)=\mathrm{r}(B)$
> - D. $\mathrm{r}(A)=m$

关于列和行的讨论，还是不要快速下结论。本题错选为 A。

和之前那个一样的神秘错误，这道题是充分必要条件。题设可以推导出 A，但是 A 推导不出题设。

> 20261208 按：这道题主要是注意，有的时候只能是充分不必要，或者必要不充分。A 的话，同解不一定能推得出 A。感觉 B 是对的啊。

![10.1.13](./assets/image805.png)

![10.1.13 选项](./assets/image806.png)

> （13）设有矩阵 $A_{n\times s}$，$B_{s\times n}$，且 $\mathrm{r}(A)=s$，$\mathrm{r}(B)=n$，$E_{n\times n}$ 为单位矩阵，则下列齐次线性方程组有非零解的是（ ）。
>
> - A. $\begin{pmatrix}AB & O \\ E & A\end{pmatrix}X=0$
> - B. $\begin{pmatrix}AB & O \\ E & B\end{pmatrix}X=0$
> - C. $\begin{pmatrix}A & E \\ O & AB\end{pmatrix}X=0$
> - D. $\begin{pmatrix}A & AB \\ E & B\end{pmatrix}X=0$

属于低级错误。对于 D 可以化简。

> 20261208 按：这道题也被放到了 2026 的李 4 里，放在现在来看就是搞明白左乘和右乘。
>
> 分块矩阵左乘一个矩阵 $\longrightarrow$ 对原矩阵做行操作（新矩阵的每一行，都是原矩阵各行的线性组合）。右乘一个矩阵 $\longrightarrow$ 对原矩阵做列操作（新矩阵的每一列，都是原矩阵各列的线性组合）。

![10.1.2](./assets/image807.png)

![10.1.5](./assets/image808.png)

> （2）设 $A$ 是 $m\times n$ 矩阵，则非齐次线性方程组 $Ax=b$ 有无穷多解的充分必要条件是（ ）。
>
> - A. $\mathrm{r}(A \mid b)<n$
> - B. $Ax=0$ 有非零解
> - C. $Ax=b$ 有两个不同解
> - D. $A$ 的列向量组线性相关
>
> （5）设 $n$ 维实列向量 $\alpha$ 满足 $\alpha^{\mathrm{T}}\alpha=2$，$A,B$ 均为 $n$ 阶矩阵，$E$ 为 $n$ 阶单位矩阵，且 $A(E-2\alpha\alpha^{\mathrm{T}})=B$，则（ ）。
>
> - A. 方程组 $BX=0$ 与方程组 $(E-2\alpha\alpha^{\mathrm{T}})X=0$ 同解
> - B. 方程组 $B^{\mathrm{T}}X=0$ 与方程组 $(E-2\alpha\alpha^{\mathrm{T}})X=0$ 同解
> - C. 方程组 $BX=0$ 与方程组 $AX=0$ 同解
> - D. 方程组 $B^{\mathrm{T}}X=0$ 与方程组 $A^{\mathrm{T}}X=0$ 同解

这两题放在一起讲，属于是经典的列和行相关的问题。

对于第 2 题的 A，显然是错误的。对于 B 也显然是错误的。对于 C 可以推导出是正确的，对于 D，假设 $A$ 的列向量线性相关，不可以说明行什么。

对于第 5 题，即那一大串式子为 $M$，$AM=B$。可以证明出 $M$ 满秩，所以 $AX=B$，$A$ 可以通过列变换变成 $B$，所以 $A$ 和 $B$ 列满秩，所以 D 是对的。

> 20261208 按：放在现在来看就可以秒了。

![10.3.4](./assets/image809.png)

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
> 这个也是最近做的模拟卷的问题啊感觉，一下没反应过来。丢到最后再看一遍。

![10.3.6](./assets/image810.png)

> （6）设 $A$ 是 3 阶矩阵，向量 $\beta=(3,3,3)^{\mathrm{T}}$，非齐次线性方程组 $Ax=\beta$ 的通解为 $k_1(1,2,-2)^{\mathrm{T}}+k_2(2,1,2)^{\mathrm{T}}+(1,1,1)^{\mathrm{T}}$，$k_1,k_2$ 为任意常数。
>
> （Ⅰ）证明：任意 3 维列向量 $\alpha$ 可由 $A$ 的三个特征向量线性表示；
>
> （Ⅱ）若 $\alpha=(1,2,-1)^{\mathrm{T}}$，求 $A\alpha$。

这道题用了只能用实对称矩阵做的那个方法，需要注意。对于令两个为 $0$ 利用正交性的，只有实对称矩阵才能干。

> 20261208 按：如题。这个就是当时完全混淆做题方法了。

## 880 综合 1 刷第 11 章

![11.1.5](./assets/image811.png)

> （5）设 $n$ 阶矩阵 $A$ 有特征值 $\lambda_1=1$，$\lambda_2=-1$，对应的特征向量为 $\alpha_1,\alpha_2$，$k$ 为任意常数，则下列选项正确的是（ ）。
>
> - A. $k\alpha_1$ 必是 $A$ 的特征向量
> - B. $\alpha_1-\alpha_2$ 必是 $A$ 的特征向量
> - C. $\alpha_1+\alpha_2$ 必是 $A$ 的特征向量
> - D. $\alpha_1+\alpha_2$ 必是 $A^2$ 的特征向量

本题错选为 A。显然，对于 $k=0$ 时，不是其特征向量。零向量被定义为不可作为特征向量。

> 20261208 按：当时选的 A，就是因为觉得 k 默认不为 0。
>
> 就好像迁移到 2026 408 真题那样，没说即默认最坏情况，除非通用的东西。

![11.2.4](./assets/image812.png)

> （4）设 $\alpha_1,\alpha_2,\cdots,\alpha_k\,(k>1)$ 是 $n$ 维正交单位实列向量组，$A=\sum_{i=1}^k \alpha_i\alpha_i^{\mathrm{T}}$，$E$ 是 $n$ 阶单位矩阵，则行列式 $|(A+E)^*|=$ ______。

本题想当然为两个正交单位向量的乘积。需要注意题设给的具体条件是什么。

> 20261208 按：正交单位。当然，放在现在来看就知道应该用特征值做了。

![11.3.4](./assets/image813.png)

> （4）设 $\alpha_1$ 是 3 阶矩阵 $A$ 的属于特征值 $\lambda\,(\lambda\ne 0)$ 的特征向量，3 维列向量 $\alpha_2,\alpha_3$ 满足
>
> $(\lambda E-A)\alpha_2=\alpha_1,\quad(\lambda E-A)\alpha_3=\alpha_2.$
>
> （Ⅰ）证明：$\alpha_1,\alpha_2,\alpha_3$ 线性无关；
>
> （Ⅱ）计算行列式 $|A+A^*|$，其中 $A^*$ 是 $A$ 的伴随矩阵。

本题的第 2 问想的是直接硬算，但是事实上可以通过凑，去凑出来 $B+E$ 的形式，然后直接利用特征值的变换解出答案。

> 20261208 按：其实本质也是特征值之类的。

![11.3.6](./assets/image814.png)

> （6）设 $A=\begin{pmatrix}1 & a & 0 & 2 \\ 0 & 1 & 2 & 0 \\ 0 & 0 & -1 & b \\ 0 & 0 & 0 & -1\end{pmatrix}$ 有四个线性无关的特征向量。
>
> （Ⅰ）求可逆矩阵 $P$，使得 $P^{-1}AP=\Lambda$；
>
> （Ⅱ）求 $(2E-A^2)^{-1}$。

对于本题的第 2 问，我的方法是硬算。有没有更好的解法？这道题用的是分块矩阵去算，但是我觉得一下没想到的话不如直接硬算。

![11.3.12](./assets/image815.png)

> （12）设向量组（Ⅰ）$\alpha_1=(-a,0,1)^{\mathrm{T}}$，$\alpha_2=(1-a,a,1-a)^{\mathrm{T}}$，$\alpha_3=(1,0,-a)^{\mathrm{T}}$，（Ⅱ）$\beta_1=(-1,0,a)^{\mathrm{T}}$，$\beta_2=(-1,1,a)^{\mathrm{T}}$，$\beta_3=(1,-1,-a)^{\mathrm{T}}\,(a\ne 0)$，向量组（Ⅰ）与（Ⅱ）等价。
>
> （Ⅰ）求 $a$ 的值；
>
> （Ⅱ）记 $A=(\alpha_1,\alpha_2,\alpha_3)$，当 $a$ 为何值时，存在正交矩阵 $Q$，使得 $Q^{-1}AQ=\Lambda$，并求 $Q$ 及 $\Lambda$。
>
> （13）设 $A=\begin{pmatrix}a & 0 & 1 \\ 0 & -a & 0 \\ 1 & 0 & a\end{pmatrix}$，$B=\begin{pmatrix}-1 & 1 & 0 \\ 1 & -1 & 0 \\ 0 & 0 & -a\end{pmatrix}$，$\beta=\begin{pmatrix}1 \\ 1 \\ a\end{pmatrix}$，$a\ne 0$。若方程组 $AX=\beta$ 有无穷多解。
>
> （Ⅰ）求 $a$ 的值，并求方程组 $AX=\beta$ 的全部解；
>
> （Ⅱ）当 $a$ 为何值时，存在正交矩阵 $Q$，使得 $Q^{-1}AQ=B$？并求正交矩阵 $Q$。
>
> （14）设 $A,B$ 均是 $n$ 阶矩阵。
>
> （Ⅰ）证明：$AB$ 与 $BA$ 有相同的特征值；
>
> （Ⅱ）若 $AB=BA$，且 $A$ 有 $n$ 个不同的特征值，证明：$B$ 相似于对角矩阵。

关于 12 题的第 2 问，需要注意正交矩阵仅有实对称矩阵才可以搞出来，所以，可以通过这个来判断 $a$ 的值。

关于 13 题的第 2 问，用矩阵的迹去求会更快。

> 20261208 按：上面两题本质是分析范式不大好。

关于第 14 题，错题重刷的时候还是一点思路都没有。这道题的第 1 问和杨威线代强化的第 5 章证明方法类似，对于第 2 问则是需要展开来做。

> 20261208 按：这个怎么做？当然现在来看的话，第一问怎么证明？如果给了 A 是可逆的，直接写 $A^{-1}(AB)A = BA$ 来说明相似。但是题干没说是可逆的，那么有一个比较好的方法，是令 $A_t = A + tE$。
>
> 因为 $\vert{}A + tE\vert{}$ 是关于 $t$ 的 $n$ 次多项式，至多有 $n$ 个零点，所以当 $t > 0$ 且充分小时，$\vert{}A + tE\vert{} \neq 0$，即 $A + tE$ 可逆。
>
> 由 $(A + tE)^{-1} \big[(A + tE)B\big] (A + tE) = B(A + tE)$，可知 $(A + tE)B$ 与 $B(A + tE)$ 相似。相似矩阵有相同的特征多项式，故：
>
> $$\vert{}\lambda E - (A + tE)B\vert{} = \vert{}\lambda E - B(A + tE)\vert{}$$
>
> 由行列式的连续性，令 $t \to 0^+$，得 $\vert{}\lambda E - AB\vert{} = \vert{}\lambda E - BA\vert{}$，故 $AB$ 与 $BA$ 有相同的特征值。
>
> 第二问用什么去证明？当然是假设 A 的特征值具体是什么然后分析就好了。

![11.3.15](./assets/image816.png)

> （15）设 $A=\begin{pmatrix}0 & 2 & 3 \\ 2 & 2 & a \\ 2 & 3 & 4\end{pmatrix}$，3 阶实对称矩阵 $B$ 满足 $AB+B=A+E$，$B\ne E$，其中 $E$ 为单位矩阵。
>
> （Ⅰ）求 $a$ 的值；
>
> （Ⅱ）求所有满足题干的矩阵 $B$；
>
> （Ⅲ）求可逆矩阵 $P$ 及对角矩阵 $\Lambda$，使得 $P^{-1}BP=\Lambda$。

其实也不算新题了，只是在原有题的基础上进行了一定的修改。对于这道题，可以解出 $B$，本来三列应该是 $k_1$，$k_2$，$k_3$，但是这道题的 $B$ 是实对称矩阵，所以可以在此基础上进行确定。

> 20261208 按：思考，不会很难啊，为什么当时会错呢？

![11.3.18](./assets/image817.png)

> （18）设向量 $\beta=(b,1,1)^{\mathrm{T}}$ 可由 $\alpha_1=(a,0,1)^{\mathrm{T}}$，$\alpha_2=(1,a-1,1)^{\mathrm{T}}$，$\alpha_3=(1,0,a)^{\mathrm{T}}$ 线性表示，且表示法不唯一。记 $A=(\alpha_1,\alpha_2,\alpha_3)$。求：
>
> （Ⅰ）$a,b$ 的值，并写出 $\beta$ 由 $\alpha_1,\alpha_2,\alpha_3$ 表示的线性表达式。
>
> （Ⅱ）一个可逆矩阵 $P$，使得 $P^{-1}AP=\Lambda$（$\Lambda$ 为对角矩阵）。
>
> （19）设 $A=\begin{pmatrix}2 & 1 & 0 \\ 1 & 2 & 0 \\ 0 & 0 & 1\end{pmatrix}$ 与 $B=\begin{pmatrix}a & b & c \\ 0 & 1 & 0 \\ -1 & -2 & 4\end{pmatrix}$ 相似。
>
> （Ⅰ）求 $a,b,c$ 的值；
>
> （Ⅱ）求可逆矩阵 $P$，使得 $P^{-1}AP=B$；
>
> （Ⅲ）记 $A$ 的伴随矩阵为 $A^*$，求方程组 $(3E-A^*)X=0$ 的通解。
>
> （20）设 $B=\begin{pmatrix}1 & -1 & 0 \\ 1 & 0 & k \\ -1 & 1 & 1-k\end{pmatrix}$ 不可逆，且满足 $AB=B$，$B^*(A^{\mathrm{T}}+E)=O$，其中 $A$ 是 3 阶矩阵，$E$ 是 3 阶单位矩阵，$B^*$ 是 $B$ 的伴随矩阵。
>
> （Ⅰ）求 $\mathrm{r}(B^*)$；
>
> （Ⅱ）证明：$A$ 相似于对角矩阵，并求 $A^2$。

第 18 题的第 1 问，需要注意并非唯一。

第 19 题的第 3 问，利用已知条件进行逐步分析即可。显然可以解出 $A^*$ 的特征值，然后通过 $3E-A^*$ 解出这个东西的特征值，这么变换特征向量不变，所以不用改特征向量。

第 20 题的第 2 问，直接硬算的，可以利用题设条件进行化简来通过 $B$ 算 $A$。

> 20261208 按：分析范式问题。

## 880 综合 1 刷第 12 章

![12.1.2](./assets/image818.png)

> （2）$A$ 是 $n$ 阶实对称矩阵，$B$ 是 $n$ 阶矩阵，则 $A$ 合同于矩阵 $B$ 的充分必要条件是（ ）。
>
> - ① $\mathrm{r}(A)=\mathrm{r}(B)$；
> - ② $A$ 与 $B$ 的正惯性指数相等；
> - ③ $A$ 与 $B$ 均正定矩阵；
> - ④ $B$ 是实对称矩阵。
>
> - A. ① 成立
> - B. ④ 成立
> - C. ①②④ 均成立
> - D. ③ 成立

本题错选为 B，答案为 C。

这道题主要是因为没看明白 C 的意思，是 1、2、4 均成立的情况下，而不是 1 可以、2 单独可以这样。

> 20261208 按：确实如此。

![12.1.5](./assets/image819.png)

> （5）设 $A=\begin{pmatrix}1 & 2 \\ 2 & 1\end{pmatrix}$，$B=\begin{pmatrix}1 & 4 \\ 1 & 1\end{pmatrix}$，则下列选项正确的是（ ）。
>
> - A. 必存在正交矩阵 $Q$，使得 $Q^{-1}AQ=B$
> - B. 必存在可逆矩阵 $P$，使得 $P^{-1}AP=B$
> - C. 必存在可逆矩阵 $P$，使得 $P^{\mathrm{T}}AP=B$
> - D. 必存在可逆矩阵 $P$，使得 $A=P^{\mathrm{T}}P$
>
> （6）设 3 阶实矩阵 $A$ 的特征向量为 $\alpha_1=(-1,1,0)^{\mathrm{T}}$，$\alpha_2=(1,1,1)^{\mathrm{T}}$，$\alpha_3=(-1,-1,2)^{\mathrm{T}}$，则 $A$ 必为（ ）。
>
> - A. 可逆矩阵
> - B. 正交矩阵
> - C. 对称矩阵
> - D. 正定矩阵
>
> （7）设实矩阵 $A=\begin{pmatrix}a & a-1 \\ a-1 & a-1\end{pmatrix}$，若对任意的二维非零实列向量 $X$，都有 $|X^{\mathrm{T}}AX|<|X^{\mathrm{T}}X|$，则 $a$ 的取值范围为（ ）。
>
> - A. $\left(\frac{1}{3},1\right)$
> - B. $(-1,1)$
> - C. $(-1,0]$
> - D. $\left(\frac{1}{3},1\right]$

第 5 题选对为 B，因为知道 B 肯定是对的（二者秩相等）。

而其他选项错误是因为：

- AC：$B$ 不是实对称矩阵，只有实对称矩阵才能利用正交矩阵相似于对角矩阵
- D：本题和第 7 题属于同质错误，$A=P^{\mathrm{T}}P$ 的意思是 $A=P^{\mathrm{T}}EP$，也就是 $A$ 与 $E$ 是合同的，所以 $A$ 需要与 $E$ 有相同的惯性系数，所以错误。

第 6 题选对为 C，但是排除做出来的。

可以和第 5 题的 AC 一起讨论，为什么只有实对称矩阵才能利用正交矩阵相似于对角矩阵，为什么只要特征向量相互正交，就可以推导出原矩阵是对称矩阵。

其实是因为普通矩阵的相同特征值的特征向量可以经过施密特正交化，是相互正交的，但是它们不同特征值的特征向量天然不正交，是线性无关。

第 7 题选对为 A，但是排除出来的。

与第 5 题为同质错误，略，但是这题可以通过拆绝对值去想。

> 20261208 按：其实主要是分析第 7 题，就是注意这个 E 要出得来，其他就没什么可说的了。

![12.1.8](./assets/image820.png)

> （8）设 $\alpha_1=(1,2)^{\mathrm{T}}$，$\alpha_2=(a,1)^{\mathrm{T}}$，$X=(x_1,x_2)^{\mathrm{T}}$，若二次型 $f(x_1,x_2)=(\alpha_1,X)^2+(\alpha_2,X)^2$ 经可逆线性变换 $X=PY$ 化为 $g(y_1,y_2)=by_1^2+by_2^2+2by_1y_2\,(b\ne 0)$，则（ ）。
>
> - A. $a=\frac{1}{2},b>0$
> - B. $a=-\frac{1}{2},b>0$
> - C. $a=\frac{1}{2},b>-1$
> - D. $a=-\frac{1}{2},b>-1$

本题完全没有任何的思路，展开后发现是一坨乱七八糟的东西。

结果发现是符号理解错了，这里并不是增广矩阵的意思。

答案是 A。

![12.1.12](./assets/image821.png)

> （12）设 $A=\begin{pmatrix}-1 & 1 \\ 1 & 1\end{pmatrix}$，非零实列向量 $\alpha=(a,b)^{\mathrm{T}}$，则二次型 $f(x_1,x_2,x_3)=X^{\mathrm{T}}\begin{pmatrix}A+\alpha\alpha^{\mathrm{T}} & \alpha \\ \alpha^{\mathrm{T}} & 1\end{pmatrix}X$ 的规范形为（ ）。
>
> - A. $y_1^2+y_2^2+y_3^2$
> - B. $-y_1^2-y_2^2-y_3^2$
> - C. $y_1^2+y_2^2-y_3^2$
> - D. $y_1^2-y_2^2-y_3^2$

本题做对，答案是 C，采用特值法，答案是用注意到去解的。

AI 的做法是直接展开，但是有个技巧，把 $x_1$ 和 $x_2$ 记作一个 $x$ 向量。

![12.1.14](./assets/image822.png)

> （14）已知 $A=\begin{pmatrix}1-a & a \\ a & a\end{pmatrix}$，$X=(x_1,x_2)^{\mathrm{T}}$，二次型 $f(x_1,x_2)=\begin{vmatrix}A & X \\ -X^{\mathrm{T}} & 0\end{vmatrix}$，则 $A$ 正定是 $f(x_1,x_2)$ 正定的（ ）。
>
> - A. 充分不必要条件
> - B. 必要不充分条件
> - C. 充分必要条件
> - D. 既不充分也不必要条件

这一题是略有点没思路，但是是被 12 题影响了。12 题特值法做法就是代入展开，而正推并非，其实这题也应该是代入展开。

> 20261208 按：代入展开。

![12.2.3](./assets/image823.png)

> （3）设 $A$ 是 3 阶实对称矩阵，二次型 $x^{\mathrm{T}}Ax$ 经过正交变换 $x=Qy$ 后的标准形为 $y_1^2+y_2^2-y_3^2$，$A^*$ 是 $A$ 的伴随矩阵，则二次型 $x^{\mathrm{T}}A^*x$ 的规范形为 ______。
>
> （4）设 3 阶实对称矩阵 $A$ 的特征值为 $2,3,4$，$A^*$ 是 $A$ 的伴随矩阵。若对任意 3 维实列向量 $X$，都有 $|X^{\mathrm{T}}A^*X-X^{\mathrm{T}}AX|\leqslant aX^{\mathrm{T}}X$，则 $a$ 的最小取值为 ______。

这两题为同质错误，$A^*$ 和 $A$ 的特征值求出来应该一一对应。

> 20261208 按：一一对应也是一个很神秘的问题啊。一个就是 A* 对 A 的反过来对应。

![12.3.3](./assets/image824.png)

> （3）设二次型 $f(x_1,x_2,\cdots,x_n)=nx_1^2+nx_2^2+\cdots+nx_n^2-(x_1+x_2+\cdots+x_n)^2$。
>
> （Ⅰ）求二次型 $f(x_1,x_2,\cdots,x_n)=x^{\mathrm{T}}Ax$ 的秩；
>
> （Ⅱ）求可逆矩阵 $P$，使得 $P^{-1}AP=\Lambda$，并求二次型的正惯性指数。
>
> （4）设方程组 $\begin{cases}(k+3)x_1+x_2+2x_3=0,\\2kx_1+(k-1)x_2+x_3=0,\\(k-3)x_1-3x_2+kx_3=0\end{cases}$ 有非零解，且 $A=\begin{pmatrix}3 & 1 & 2 \\ 1 & k & -2 \\ 2 & -2 & 9\end{pmatrix}$ 是正定矩阵。
>
> （Ⅰ）求 $k$ 的值；
>
> （Ⅱ）设 $x=(x_1,x_2,x_3)^{\mathrm{T}}$，求当 $x^{\mathrm{T}}x=1$ 时，$x^{\mathrm{T}}Ax$ 的最大值。
>
> （5）设 $n$ 阶实对称矩阵 $A$ 只有两个不同的特征值 $\lambda_1=1$ 和 $\lambda_2$，且 $A$ 属于 $\lambda_1=1$ 的特征向量仅有 $k(1,0,\cdots,0,1)^{\mathrm{T}}$，其中 $k\ne 0$。
>
> （Ⅰ）求矩阵 $A$；
>
> （Ⅱ）当 $\lambda_2$ 满足什么条件时，$A$ 是正定矩阵？
>
> （6）设 $A$ 是实对称矩阵，证明：$A$ 可逆的充要条件是存在方阵 $B$，使得 $AB+B^{\mathrm{T}}A$ 为正定矩阵。
>
> （7）设二次型 $f(x_1,x_2,x_3)=ax_1^2-ax_2^2+ax_3^2+2x_1x_3$ 与 $g(y_1,y_2,y_3)=-y_1^2-y_2^2+a^2y_3^2+2y_1y_2$ 的秩相等 $(a\ne 0)$。
>
> （Ⅰ）当 $a$ 为何值时，仅存在可逆（非正交）线性变换 $x=Py$，可将 $f(x_1,x_2,x_3)$ 化为 $g(y_1,y_2,y_3)$？求一个可逆矩阵 $P$。
>
> （Ⅱ）当 $a$ 为何值时，存在正交变换 $x=Qy$，将 $f(x_1,x_2,x_3)$ 化为 $g(y_1,y_2,y_3)$？说明理由。
>
> （8）设二次型 $f(x_1,x_2,x_3)=x^{\mathrm{T}}Ax=ax_1^2+ax_2^2+(a-1)x_3^2+2x_1x_3-2x_2x_3\,(a\text{ 为常数},A^{\mathrm{T}}=A)$。
>
> （Ⅰ）求一个正交变换 $x=Qy$，将 $f(x_1,x_2,x_3)$ 化为标准形；
>
> （Ⅱ）设 $x=(x_1,x_2,x_3)^{\mathrm{T}}$，求方程 $x^{\mathrm{T}}(aE-A)^2x=0$ 的全部解。

第 3 题的第 1 问就是错的，属于低级错误。$-(\ )$ 里的东西要变号，变号要完全（也就是里面的每一个值都要变号，而不是只变号一部分）。

这一题的第 2 问可以利用 $nE+B$ 去做，这个思想我经常忘记，需要着重注意。

第 4 题的第 2 问没想到用特征值去做，在那里想着用圆和不等式去解，显然只有特殊情况可以这么做，正确的做法是利用特征值进行可逆变换后再进行放缩。

第 5 题的第 1 问错在求 $P$ 的逆，没有具体把求逆的过程解出来，而只是简单的脑算。

第 6 题没有思路。证明必要性的意思是说只需要有一个 $B$ 满足这个条件就可以，所以直接取 $B=A$ 或者 $A^{-1}$ 去推导就可以了。证明充分性，AI 给了反证法的思路，我感觉比答案给的好理解。答案是说可以把两项都变成 $x^{\mathrm{T}}ABx$，然后前两个合并，后两个合并。

第 7 题的第 1 问错在配方错误，属于低级错误，思路是没问题的。

第 8 题应该以前也错过很多次。两个问题。第一个问题，如果采用直接硬算那个矩阵，那么我算错了，在 $3\times 3$ 的右下角那个空。第二个问题，这道题可以把 $C^2$ 写成 $C^{\mathrm{T}}C$，从而进行前两项合并，后两项合并计算。

![12.3.12](./assets/image825.png)

> （12）设 $A=\begin{pmatrix}1 & 0 & 1 \\ 0 & 1 & 0 \\ 1 & 0 & 1\end{pmatrix}$，$B=\begin{pmatrix}1 & 0 & 1 \\ 0 & 1 & 0 \\ 1 & 0 & 2\end{pmatrix}$，$E$ 是 3 阶单位矩阵。
>
> （Ⅰ）求可逆矩阵 $C$，使得 $C^{\mathrm{T}}BC=E$；
>
> （Ⅱ）求一个可逆矩阵 $P$，使得 $P^{\mathrm{T}}AP=\mathrm{diag}(0,1,1)$，且 $P^{\mathrm{T}}BP=E$。
>
> （13）已知二次型 $f(x_1,x_2,x_3)=x_1^2+2x_2^2+ax_3^2+2x_1x_3$ 经过可逆线性变换 $X=PY$ 化为 $y_1^2+y_3^2$。
>
> （Ⅰ）求 $a$ 的值及可逆矩阵 $P$；
>
> （Ⅱ）设 $X=(x_1,x_2,x_3)^{\mathrm{T}}$，当 $X^{\mathrm{T}}X=1$ 时，求 $f(x_1,x_2,x_3)$ 的最大值，并求满足 $x_1=x_2>0$ 的最大值点。
>
> （14）设 3 阶矩阵 $A=(\alpha_1,\alpha_2,\alpha_3)$，且满足 $(\alpha_1+\alpha_3,-\alpha_1+2\alpha_2,\alpha_2+\alpha_3)=\begin{pmatrix}1 & 1 & 0 \\ 0 & -2 & -1 \\ 1 & 0 & -1\end{pmatrix}$。
>
> （Ⅰ）若 $X=(x_1,x_2,x_3)^{\mathrm{T}}$，证明：$X^{\mathrm{T}}A^2X$ 为正定二次型；
>
> （Ⅱ）求可逆矩阵 $P$，使得 $P^{-1}AP=A^{\mathrm{T}}$。

第 12 题第 2 问没有思路。事实上，这道题有两种思路：第一，先求出 $A$ 的特征向量，然后去凑出答案（不对，这个思路是错的），所以只有一种思路，也就是 AI 给的，先直接对 $A$ 进行 $C$ 操作，然后再通过得出来的 $\mathrm{diag}$ 去反过来凑答案要的 $P$。

第 13 题第一问用的是配凑法，其实也是对的。第二问没看清楚是求最大值点，而只求了最大值（这里可能需要回过头来看一下，因为我现在想法是三者相等）。

事实上，如何求最大值点，也就是求它们之间的相互制约关系，也就是求最大值点对应的特征值方程所对应的 $x$ 之间的关系，然后再去凑。

第 14 题第 2 问方法复杂，事实上可以直接通过第 1 问得到的东西取转置后直接代入即可，不需要求出 $A^{\mathrm{T}}$ 的特征向量然后算半天。

> 20261208 按：雷霆大分析，懒得看啊。
>
> 真题感觉也不会考太神秘。
