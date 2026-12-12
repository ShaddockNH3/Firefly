---
title: 张宇 30 讲基础高数 2 刷
published: 2026-08-01
image: /covers/npee-wqmath.webp
description: 考研冲刺前的总结 —— 错题本（数学） · 张宇 30 讲基础高数 2 刷
category: 考研
series: NPEE
seriesOrder: 7.09
tags:
  - 总结
track: "错题本"
subject: "数学错题本"
unlisted: true
draft: false
---

## 前言

> 20261208 按：其实写到这里，我才意识到当初过这部分过得有多快。
>
> 其实这部分内容比一刷初见杀那里更重要，毕竟是 2 刷的问题。
>
> 不过很明显可以感觉到，2 刷之后，我的解题能力确实提高了很多很多啊！

## 张宇 30 讲基础高数 2 刷第 1 章

![1.2.11](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADdmrEb62USAdkSRChuw7Fc2RuVZMeAAL_EmsbxNooVlGqqujdvEEFAQADAgADbQADPQQ)

> 设 $f(x)=\arcsin(\sin x)$，画出 $f(x)$ 的图形。

本题做错，原因是只考虑了 $x$ 范围是 $\left[-\frac{\pi}{2},\frac{\pi}{2}\right]$ 的情况。

做这题首先都考虑定义域，可知定义域就是 $\mathbb{R}$。所以需要讨论其他情况。

![1.2.11 订](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAY9qx01ad4h8X1kLUlHnW42s851YZgACzg9rGz_BOFaeVWRedpSCDwEAAwIAA3kAAz0E)

这道题订正下来其实也是瞄到了答案才做出来的，无从下手分析，对于绘制函数图像，从函数的四个性态出发，显然本题应该从周期性考虑。

> 20261210 按：经典的错误标准的零分。

## 张宇 30 讲基础高数 2 刷第 2 章

![2.1.14](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAY1qxoV-8qo0C7vkqyuVB4BiylLrlAAC9A5rGz_BOFaPxORlF5YYLgEAAwIAA3gAAz0E)

> （1）证明方程 $x=2\ln(1+x)$ 在 $(0,+\infty)$ 内有唯一实根 $\xi$；
>
> （2）对于（1）中的 $\xi$，任取 $x_1>\xi$，定义 $x_{n+1}=2\ln(1+x_n)$，$n=1,2,\cdots$，证明 $\lim\limits_{n\to\infty}x_n$ 存在，并求其值。

这一题可以注意一下，没说做错了，但是在证明有下界的时候，我是直接说他 $>0$，所以有下界，从而必然有极限，但是可以更优雅一点。

> 20261210 按：如题分析。

## 张宇 30 讲基础高数 2 刷第 3 章

![3.2.2](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAZBqx02IBBENlkOcJE8rDvir_TrPegACzw9rGz_BOFbAh5lmmsHpKAEAAwIAA3gAAz0E)

> 设函数 $f(x)=|x^3-1|\varphi(x)$，其中 $\varphi(x)$ 在 $x=1$ 处连续，则 $\varphi(1)=0$ 是 $f(x)$ 在 $x=1$ 处可导的（ ）。
>
> - A. 充分必要条件
> - B. 充分但非必要条件
> - C. 必要但非充分条件
> - D. 既非充分又非必要条件

本题考虑了复数。但是需要注意一件事，以 $x^3-1$ 举例，其虽然有 $2$ 个复根，但是它们并没有对函数的性态产生影响（指的是并没有在 $x$ 轴上产生多余的零点）。所以不需要考虑复根。

> 20261210 按：这个的问题就是脑子抽了，为什么突然考虑复数？

## 张宇 30 讲基础高数 2 刷第 4 章

![4.1.10](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAVdqxl9d1JcWM-gTed-dTnNN95wQrQACwxRrGz_BMFaq0qF9fvScmgEAAwIAA3gAAz0E)

> 设函数 $y=y(x)$ 由 $\begin{cases}x=\arctan t,\\2y-ty^2+e^t=5\end{cases}$ 所确定，则 $\frac{dy}{dx}=$ ______。

经典的错误，标准的零分：除以 $\frac{1}{1+t^2}$ 一定不是直接把这个写在分母，一刷也错在这个知识点上面。

![4.1.10 订](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAZNqx05Y_sbY0lkosgJRaAmKPy7-HAAC0g9rGz_BOFaN-bLmB6ciKAEAAwIAA3kAAz0E)

> 20261210 按：1 刷好像也是错的一模一样的地方。

![4.1.11](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAVhqxl-jZwGwg9rQOXETh76lqtWQEQACxBRrGz_BMFYII1TkMFaCoQEAAwIAA3gAAz0E)

> 设函数 $y=y(x)$ 由方程 $xe^{f(y)}=e^y\ln 2$ 确定，其中 $f$ 具有二阶导数，求 $f'\neq1$，则 $\frac{d^2y}{dx^2}=$ ______。

做了一阵子之后意识到要取对数，也意识到应该答案里不可以带 $y'$，但是最后一步的时候，忘了把 $y'$ 展开。

![4.1.11 订](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAZVqx1AZAAEpwAbY-LTA_LWfDx25kHgAAtMPaxs_wThWFmDoCgr7pWgBAAMCAAN5AAM9BA)

不过这道题订正的时候采用的是往回带的形式，我觉得比取对数更好想出来。

> 20261210 按：对数求导法这个我近期有套卷子也没想出来，值得注意。

![4.1.19](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAVtqxl_kR-KgUhTK8ucSLLym-vWo6AACyBRrGz_BMFa7R576nCaxBAEAAwIAA3gAAz0E)

> 设 $f(x)=x^2 2^x$，则当 $n\ge 1$ 时，$f^{(n)}(0)=$ ______。

利用泰勒公式，先展开后面，但是在进行乘 $x^2$ 时，只同步缩小了下面的 $n$，没有同步缩小上面的 $n$。尤其需要注意该漏洞。

![4.1.19 订](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAZdqx1DaQrqrX1HXvi0PHp_HEHtITwAC1A9rGz_BOFa599KtClTZ2QEAAwIAA3kAAz0E)

> 20261210 按：不会难啊，这类题放在现在也是秒。

## 张宇 30 讲基础高数 2 刷第 5 章

![5.1.6](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAZhqx1Drl1QOffJM5TW2D1I5uMPugwAC1Q9rGz_BOFZ7goukcpkE4wEAAwIAA20AAz0E)

> 设函数 $y=|xe^{-x}|$，则（ ）。
>
> - A. $x=0$ 是 $y$ 的极大值点，点 $(0,0)$ 不是曲线 $y$ 的拐点
> - B. $x=0$ 是 $y$ 的极小值点，点 $(0,0)$ 不是曲线 $y$ 的拐点
> - C. $x=0$ 是 $y$ 的极大值点，点 $(0,0)$ 是曲线 $y$ 的拐点
> - D. $x=0$ 是 $y$ 的极小值点，点 $(0,0)$ 是曲线 $y$ 的拐点

错选为 B。

当准则失效了，那么就利用最基本的东西去看，也就是当 $x<0$ 的时候，$y$ 的二阶导的性质，当 $x>0$ 的时候，$y$ 的二阶导的性质。

回归本源。

另外对于拐点，极值点的东西，可以去翻一下 p149 页的二级结论（感觉也不大会去看）

> 20261210 按：绘图法研究明白。

![5.1.6 订](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAZpqx1JXwvda4J48mphXIqsWTpBJzwAC1w9rGz_BOFbqJgU0DLx8qwEAAwIAA3kAAz0E)

其实意思就是无定义点看附近。

![5.2.1](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAWZqxn98AuJ0pcKHvgoNFphELIYKzAACIRVrGz_BMFYpkV4DC14DigEAAwIAA3gAAz0E)

> 设函数 $f(x),g(x)$ 具有二阶导数，且 $g''(x)<0$．若 $g(x_0)=a$ 是 $g(x)$ 的极值，则 $f[g(x)]$ 在 $x_0$ 取极大值的一个充分条件是（ ）。
>
> - A. $f'(a)<0$
> - B. $f'(a)>0$
> - C. $f''(a)<0$
> - D. $f''(a)>0$

做对了，但是这题需要着重注意：

1. 特值法只能排除，不可以确定答案
2. 针对这道题无从下手，为什么，因为没判断出函数的性质，所以需要对整体进行求导。

> 20261210 按：感觉像某年真题，这道题直接整体求导迎刃而解，本质防范论不熟悉。

![5.2.5](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAZxqx1KpdBbNRmhf2hGoMcmBpjViXwAC2g9rGz_BOFaS0VwicniTlAEAAwIAA20AAz0E)

> 曲线 $y=(x-5)x^{\frac{2}{3}}$ 的拐点坐标为 ______。

低级错误。$uv$ 型求导的想当然：

![5.2.5 订](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAZ1qx1K7iijkK0xnUe9MC5e90D2R5wAC2w9rGz_BOFa6zCUlCVdvEQEAAwIAA3gAAz0E)

关于这里，所有需要变动正负号的时候都必须要注意作用范围。

错题重刷的时候有歧义，主要是在 $0$ 是不是拐点的讨论上。化简到最后，可以注意分母有一个是 $x^4$，所以 $0$ 显然是不影响的。

> 20261210 按：这道题可以是 2021 真题第 17 题的改编。
>
> 我认为还是得深度注意这些题的，尤其是什么时候、该不该，这些都是经典的错误。

## 张宇 30 讲基础高数 2 刷第 6 章

![6.1.3](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAWlqxn-7fcbWOVT3FjLQTSwC9P2fVAACJBVrGz_BMFbsnrTJDP6JIQEAAwIAA3gAAz0E)

> 设 $f(x)$ 在 $[a,b]$ 上可导，证明当 $f'_+(a)\cdot f'_-(b)<0$ 时，存在 $\xi\in(a,b)$，使得 $f'(\xi)=0$。

2 刷时，知道不妨令以及用导数定义区表达，并且可以通过画图得出结论，但是不知道怎么表达。

忽略了费马定理：某点可导且为极值，该点导数值为 $0$。

> 20261210 按：如题。

![6.1.12](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAW9qxoCIELiOKArSZ0J1mLFn3jRhGAACKhVrGz_BMFbUg_WzH-p7AAEBAAMCAAN4AAM9BA)

> 设函数 $f(x)$ 在 $[0,1]$ 上二阶可导，且 $\int_0^1 f(x)\,dx=0$，则（ ）。
>
> - A. 当 $f'(x)<0$ 时，$f\left(\frac{1}{2}\right)<0$
> - B. 当 $f''(x)<0$ 时，$f\left(\frac{1}{2}\right)<0$
> - C. 当 $f'(x)>0$ 时，$f\left(\frac{1}{2}\right)<0$
> - D. 当 $f''(x)>0$ 时，$f\left(\frac{1}{2}\right)<0$

错选为 B。属于低级错误。意识到了是凹函数和凸函数的定义，但是直接想当然选选项，而没有细致分析。其实再多想一小下就可以意识到凹函数 $f''(x)>0$，然后列出定义就可以做出来。

正推法，泰勒展开，在 $\frac{1}{2}$ 处展开；排除法，显然可以通过直线排除 A 和 C，然后通过特例，也就是 $\left(x-\frac{1}{2}\right)^2-1$ 相关排除掉 B

错题重刷也是用的特值法，特值法比较好想出来。

> 20261210 按：某年真题（感觉像 18 年的）。这道题做了无数次我都会用特值法的。

![6.1.19](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAaBqx1U4yTncD2Frk0Gxk1JmSuay-wAC5A9rGz_BOFaKBZNzBSeA_wEAAwIAA20AAz0E)

> 证明当 $0<x<\frac{\pi}{2}$ 时，有 $\sin x>\frac{2x}{\pi}$。

知道大概怎么做，但是不知道怎么表达。利用罗尔原话！

或者讨论 $\frac{\sin x}{x}$

回过头来思考一下这道题。

如果是利用罗尔原话，那么得在闭区间上讨论，求二阶导之后发现至多有 $2$ 个零点，并且被端点占了，所以闭区间内必然没有零点，所以随便找一点就可以说明其正负性

而这道题也可以直接讨论，因为区间就是在 $\left[0,\frac{\pi}{2}\right]$，不需要给自己加戏

然后，这道题直接用凸函数弦弧法即可，也就是因为两端点为 0，且二阶导恒负，所以是上凸的，可以直接说明。

> 20261210 按：经典题目，现在肯定不会错了。

![6.2.8](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAaFqx1Vl74402RSZnhJJ1b0GXOPqeAAC5g9rGz_BOFaZnJUubOMJwAEAAwIAA3gAAz0E)

> 设 $f(x)$ 在 $[0,1]$ 上具有二阶导数，且满足条件 $|f(x)|\leqslant a$，$|f''(x)|\leqslant b$，其中 $a,b$ 都是非负常数，$c$ 是 $(0,1)$ 内任意一点。
>
> (1) 写出 $f(x)$ 在点 $x=c$ 处带拉格朗日型余项的一阶泰勒公式；
>
> (2) 证明 $|f'(x)|\leqslant 2a+\frac{b}{2}$。

被强化的一道题影响了，注意这道题给定区间是 $[0,1]$，而不是 $[a,b]$

> 20261210 按：如题分析，我当时确实是陷入了教条主义的错误。

## 张宇 30 讲基础高数 2 刷第 8 章

![8.1.3](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAaJqx1YQ3rtJ4K7aw1ybFFb0E3zE6gAC6Q9rGz_BOFYKIoETAoSZ9AEAAwIAA20AAz0E)

> 在区间 $[-1,2]$ 上，以下四个结论：
>
> ① $f(x)=\begin{cases}2, & x>0,\\ 1, & x=0,\\ -1, & x<0\end{cases}$，有原函数，但其定积分不存在；
>
> ② $f(x)=\begin{cases}2x\sin\frac{1}{x^2}-\frac{2}{x}\cos\frac{1}{x^2}, & x\neq 0,\\ 0, & x=0\end{cases}$，有原函数，其定积分也存在；
>
> ③ $f(x)=\begin{cases}\frac{1}{x}, & x\neq 0,\\ 0, & x=0\end{cases}$，没有原函数，其定积分也不存在；
>
> ④ $f(x)=\begin{cases}2x\cos\frac{1}{x}+\sin\frac{1}{x}, & x\neq 0,\\ 0, & x=0\end{cases}$，有原函数，其定积分也存在。
>
> 正确结论的个数为（ ）。
>
> - A. 1
> - B. 2
> - C. 3
> - D. 4

1 刷时没搞清楚原函数、定积分、变限积分和反常积分的概念，而二刷时这题也错了。

这里总结一下，如果一个函数的导数在该区间内有第一类间断点或者无穷间断点，那么一定没有原函数。如果有震荡间断点，那么不一定。

一个函数在某区间内可积的条件是连续，或者有界 + 有限个不包含无穷的间断点，或者单调，或者有有限个间断点。

对于这题，通过上面的判别法可知，1 不存在原函数，但存在定积分；2 存在原函数，但是不存在定积分。这里判断定积分存不存在的粗浅的办法是可以看导函数的这个是不是无穷振荡间断点；4 存在原函数，由于他是趋于 $0$ 的震荡间断点，所以可积分（有界 + 有一个震荡间断点）；3 没有原函数，也没有不定积分。

这里又得和变限积分区别开来，假设变限积分里面的 $f(t)$ 连续或者有可去间断点，那么变限积分可导，如果有跳跃间断点，那么是连续，如果有无穷间断点，那么是不连续。

那么，变限积分和定积分在判别法上的区别是什么？我们讨论的是定积分存在与否，而变限积分这里有更高的要求，要求判断这个变限积分函数的性质。

【定理】：如果函数 $f(x)$ 在闭区间 $[a,b]$ 上的定积分存在，那么 $f(x)$ 在 $[a,b]$ 上必定是有界函数！

如果导函数 $f(x)$ 在有限区间上【有界】，那么原函数 $F(x)$ 必然【有界】！

在有限区间上：若原函数 $F(x)$【无界】，导函数 $f(x)$ 必然【无界】！

重刷的时候是没问题的，判断出来 2 的导函数是无穷震荡间断点，所以定积分不存在（定积分存在得该函数是有界的，在 $0$ 处无界）。

> 20261211 按：这道题也很经典，如果导函数有界那么原函数必然有界，原函数无界导函数必然无界。
>
> f(x) 定积分存在，f 必然有界。

![8.1.7](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAaNqx1a2hQLyGGm-X8RZE4dowQ3PHwAC7g9rGz_BOFZ3DJKn9b8x1wEAAwIAA3gAAz0E)

> 设 $f(x)$ 是 $[a,b]$ 上非负的连续函数，且 $f(x)$ 不恒等于零，证明必有 $\int_a^b f(x)\,dx>0$。

积分中值定理证明这题会导致循环论证。

必然存在一点 $c$ 是正的，然后取微小区间，用矩阵面积来算。

重刷，利用任取一点的附近证明，主要是思路得会（不可以用积分中值定理，因为涉及到循环论证）

> 20261211 按：现在来看，就是存在一点失衡的然后就可以做了。
>
> 用不等式做。

![8.1.8](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAaRqx1b-8zB09vI5lH1benibdtkBWwAC8A9rGz_BOFZMr1lVYAHbwgEAAwIAA3gAAz0E)

> 设 $f(x)$ 在 $[a,b]$ 上连续，证明存在 $\xi\in[a,b]$，使得 $\int_a^b f(x)\,dx=f(\xi)(b-a)$。

本题变成先用介质定理创造一个 $f(\varepsilon)$ 了，对介质定理理解错了。值得注意的是，这道题如果改成开区间，那么可以用拉格朗日中值定理证明。

重刷，应该利用最大值最小值定理，而不可以用拉格朗日中值定理（后者是开区间）

> 20261211 按：闭区间最大值最小值定理，开区间拉格朗日中值定理。

![8.2.5](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAaVqx1c70QMy5DHqfZKKZ96716jBZwAC8Q9rGz_BOFZ7V4wGQhPNcQEAAwIAA20AAz0E)

> $\lim\limits_{n\to\infty}\sum\limits_{i=1}^{n}\frac{\sin\frac{i\pi}{n}}{n+\frac{1}{i}}=$ ______。

想当然没有把具体的过程写出来，导致原积分是什么写错了。经典的错误，标准的零分，可以注意 $\frac{1}{n}$ 只是形式，而不是要把 $\frac{1}{n}$ 写成 $x$。而应该把 $\frac{i}{n}$ 记作 $x$。

错题重刷时没问题，主要是这类题比较经典，利用夹逼定理放缩一下就可以了。

> 20261211 按：如题。

## 张宇 30 讲基础高数 2 刷第 9 章

![9.1.5](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAaZqx1eaKHAGFZxXDUQto4ef8AUgUAAC8g9rGz_BOFZwTX7ttBMQCgEAAwIAA20AAz0E)

> 求不定积分 $\int\frac{xe^{\arctan x}}{(1+x^2)^{\frac{3}{2}}}\,dx$。

本题没想到用还原法，而是直接硬解，结果就是即便是把下面的东西凑出去了，也算不出来。事实上，观察到这题 $x=\tan t$ 可以很方便的解出来。

重刷的时候没有具体计算，因为第一反应就是换元法了。

> 20261211 按：不如换元法。

![9.1.8](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAadqx1fiiwZhW9D6Rr-OfSDcv3GnHwAC8w9rGz_BOFanSpvAZR14qQEAAwIAA20AAz0E)

> 求 $\int\frac{4x^2-6x-1}{(x+1)(2x-1)^2}\,dx$。

本题轻视。需要着重注意这种带有重根式的项如何拆，以及计算问题：采用增广矩阵求方程组的时候，一定要注意是 $ax+by+cz=u$，而不是四个相加等于 $0$。

重刷的时候把拆项的式子列出来了，这道题的主要问题就是不知道应该怎么拆项（或者说拆项的时候分子的系数不知道写什么）

> 20261211 按：这个就是我所说的当初 1 刷的时候不注意。

![9.1.11](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAahqx1g7gDXJ7owoYNqgsHMXuKlkmAAC9A9rGz_BOFaD8Jai6LvB5QEAAwIAA20AAz0E)

> 设 $f\left(x+\frac{1}{x}\right)=\frac{x+x^3}{1+x^4}$，则 $\int_2^{2\sqrt{2}}f(x)\,dx=$ ______。

1 刷没错，2 刷反而错了。想当然的将式子拆开然后没有验算是不是合理的。

错题重刷的时候这道题没做，错的是低级错误，这更应验了要做一步算一步（我的速度肯定是够的）

> 20261211 按：拆开没验算。

![9.1.14](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAalqx1ioywIROs5GsHmRscx56v0LRwAC9g9rGz_BOFZ4Ip5P6g7W_QEAAwIAA20AAz0E)

> $\int_0^1\arcsin\sqrt{1-x^2}\,dx=$ ______。

![9.1.15](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAapqx1i_wjAkdbsTMF3X71ElithiiQAC9w9rGz_BOFbqCmTLPiVrswEAAwIAA20AAz0E)

> $\int_0^1 x\arcsin\sqrt{4x-4x^2}\,dx=$ ______。

2 刷时这两题计算错误！！！！！！！

这两题可以放一起讲，应该都是滥用区间再现导致的计算错误。利用区间再现的时候，尤其需要注意三角函数的变形，也就是诱导公式。$\sin\left(\frac{\pi}{2}-x\right)=\cos x$，$\cos(\pi-x)=-\cos x$。诱导公式需要尤其注意。

然后有一个经典的错误，标准的零分，$\arcsin(\sin x)$ 想拆开，需要注意其定义域！

区间再现的本质其实就是对称性，如果算出来是“奇”的，那么恰巧就可以拆掉变成 $0$，如果算出来是“偶”的，那么假设是对 $0\sim\pi$ 区间再现，那么可以优化为 $2$ 倍的 $0\sim\frac{\pi}{2}$。

错题重刷这两题都没问题，太经典了，尤其是考虑定义域的时候，这道题如果没有采用区间再现化简的话，会出现 $\arcsin(\sin x)$，其中 $x$ 的范围是 $\frac{\pi}{2}$ 到 $\pi$，所以非常阴。

> 20261211 按：当然，放在现在来看，就是计算量大就是了。

![9.1.23](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAatqx1jjDQp6IDpFgj9TroY_pF6UeAAC-A9rGz_BOFYXUTdEYRGKQwEAAwIAA3gAAz0E)

> 证明连续的奇函数的一切原函数都是偶函数；连续的偶函数的原函数中仅有一个原函数是奇函数。

这题是对的，不过可以注意一下原函数的表达，也就是利用变限积分 $+C$。固定 $(a,0)$ 点只是某点的，而不是全局的，最终还是要 $+C$。

> 20261211 按：原函数的表达，其实固定下限为 0 会更好点。

![9.1.26](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAaxqx1j-dMD5PdJTYOwKEGf0wAw9uwAC-Q9rGz_BOFY4LHi8uyp2TAEAAwIAA20AAz0E)

> 计算反常积分 $\int_{1/2}^{3/2}\frac{dx}{\sqrt{|x-x^2|}}$。

这题是对的，不过方法麻烦了，可以注意一下积分计算。对于 $\frac{1}{\sqrt{x^2\pm a}}$ 来讲的原函数，一定要记住 $\ln\left(x\pm\sqrt{\cdots}\right)$

> 20261211 按：确实如此，不过真正上考场，我大概率还是换元？不，现在这个方法还是有点好了。

![9.1.29](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAa1qx1knLrMzHiU-CqrHe8M-UbjshwAC-w9rGz_BOFaQ8d1NmoCp3AEAAwIAA3gAAz0E)

> 设 $f(x)=\begin{cases}\frac{4x^2}{a^3\sqrt{\pi}}e^{-\frac{x^2}{a^2}}, & x>0,\\ 0, & x\leqslant 0\end{cases}$，$a$ 为正常数，则 $\int_0^{+\infty}x^2f(x)\,dx=$ ______。

这道题没去背伽马函数，感觉也不需要去背，没考概率论。唯一就是需要注意一下，对 $e^{-x^2/a}$ 的积分是 $a\sqrt{\pi}$，如何推导？感觉不需要会推导。

> 20261211 按：不咋重要。

![9.2.10](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAa5qx1k-a_Y0HfIOGuVEbQRbi--dCgAC_A9rGz_BOFYAAW0b9OuAJXsBAAMCAANtAAM9BA)

> 求定积分 $\int_0^{2\pi}\frac{1}{1+\cos^2x}\,dx$。

$\arctan\left(\frac{\tan x}{\sqrt{2}}\right)$，当 $x=\frac{\pi}{4}$ 的时候，里面算出来不是 $1$，从而推不出来 $\frac{\pi}{4}$，属于低级错误。

错题重刷没去做，主要就是注意一下几个低级错误：$\arctan 1=\frac{\pi}{4}$，$\arctan\left(\frac{\pi}{2}\right)$ 不存在，$\arctan\left(\frac{\sqrt{2}}{2}\right)$ 是推不出来是 $1$ 的。

> 20261211 按：如题。其实也就是 arctan 啥的，经典的错误。

![9.2.12](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAa9qx1mSKwu71QQGUm3Jx7VSCIaZlwAC_g9rGz_BOFYqwwpFm0_sjAEAAwIAA20AAz0E)

> 计算 $I=\int_0^{\pi}\frac{x\sin x}{1+\cos^2x}\,dx$。

属于低级错误，$-a(-b-b)$ 算成 $ab^2$。

错题重刷没去做，思路比较经典，区间再现然后第一换元法。

> 20261211 按：这道题主要是什么，得把 1+cos^2(x) 搞成 sin 的函数。

![9.2.16](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAbBqx1nIlpbi548tCCistG0kwgR6SQADEGsbP8E4VsezQva95mvbAQADAgADbQADPQQ)

> 求连续函数 $f(x)$，使它满足 $\int_0^1 f(tx)\,dt=f(x)+x\sin x$。

$+C$。但是这题为什么要 $+C$ 呢？$f(x)$ 的原函数是 $x(\cos x+C)$。当 $x=0$ 时，显然不可以说 $C=0$。

> 20261211 按：如题。这个，在 2020 年真题倒数第 3 题出现类似的，有的时候即便是有点，也无法确定。

![9.2.17](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAbFqx1nj8lBUupNzHi3aRm2Juip_BAACARBrGz_BOFbbWX8gLhbCOgEAAwIAA20AAz0E)

> 设 $f(x)=\int_0^1 t|t-x|\,dt$，求 $f'(x)$。

无厘头错误，想到了要分 $x<0$ 等情况讨论然后没写，然后区间在 $0\sim1$ 内的算错了。

其实这个无厘头问题感觉是一个新问题，也就是对 $t$ 从 $0$ 到 $1$ 积分，忘记积分直接用上下限相减了，同时这道题也没意识到其实对 $t^2$ 的积分可以直接算出来。

然后，再次重刷之后发现了一个新的错误，那就是：

$x$ 在 $0\sim1$ 时，对于 $t$ 的取值范围的前半段，并不和 $x<0$ 时一致，反而是和 $x>1$ 时一致。我认为的原因是我们讨论拆绝对值（在此处），应该是先讨论 $x$ 的范围，然后根据 $x$ 去确认 $t$ 的取值范围，毕竟是对 $t$ 的积分，所以才会出现不能连续的情况。无论取取多少，$t$ 的积分范围始终是 $0\sim1$，而根据 $x$ 进行拆开只不过是去绝对值的手段。

还有一个问题，是关于长除法的如果长除法最后一步要 $\times(-1)$，那么即便是 $\times(-1)$，也是对分解因式出来的东西的，而不是对于式子本身乘一个 $-1$，毕竟你已经是对因子进行长除了。

错题重刷没去做，主要是神秘的计算问题，就略过了。

其实会发现一个现象，对于计算问题，一旦这个式子非常难算，要么就是一遍算对，要么就是这错那错，我认为唯一的解决办法还是稳住心态一点一点咬下来计算，然后做一步检查一步。

> 20261211 按：拆分，今年的 27 张 4 卷 4 有类似的题，主要是很麻烦，计算量很大，其他没什么好说的。

## 张宇 30 讲基础高数 2 刷第 10 章

![10.1.3](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAbJqx1pGk6SQlUweIrMglmpWizDUzQACAxBrGz_BOFbywU9xlxL0ZwEAAwIAA20AAz0E)

> 伯努利双纽线 $r^2=a^2\cos 2\theta$ 围成的图形的面积为 ______。

对于这类题始终没有搞懂怎么计算 $\theta$ 的取值范围。但是事实上这道题属于低级错误，当 $\theta$ 取 $\frac{\pi}{2}$ 的时候，会发现后面是 $-1$。本质和下面的第 5 题错误类似，也就是没搞清楚积分区间就开始算。

错题重刷没做，因为 880 二刷刚做过了一模一样的题目。

$\theta$ 的定义域或者说积分定义域也一直是我的一个高频错误点。

> 20261211 按：注意定义域。

![10.1.4](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAbNqx1qNq4ZSx5w5GppcIe0xuCOuRgACBBBrGz_BOFYwp9zr1y7LawEAAwIAA20AAz0E)

> 求曲线 $y=e^{-x}\sin x\ (x\geqslant 0)$ 与 $x$ 轴所围平面图形的面积。

算的是没问题的，但是没算 $k$ 趋于无穷时的结果。

错题重刷没做，这道题是 2019 年的真题。但是值得注意的是，在 26 李 4 卷有一道题是这道题的改变，那道题因为牛莱公式代入计算错误了。

所以，积分定义域和牛莱公式的错误我是需要引发高度重视。

> 20261211 按：2019 真题，过。

![10.1.5](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAbRqx1rhpDwVDjZ_pEy5ZDes6MnqHAACBRBrGz_BOFYeBdpgN3iRYwEAAwIAA3gAAz0E)

> 求曲线 $y=e^{-\frac{x}{2}}\sqrt{\sin x}$ 在 $[0,2\pi]$ 部分与 $x$ 轴围成的平面图形绕 $x$ 轴旋转一周所成的旋转体的体积。

属于低级错误，算一半题抄错了，把右边的根号抄到 $e$ 的幂上去了，而且也没考虑定义域。

在订正的时候，还是一上手就算了。一定要先考虑定义域，一定要先考虑定义域（也就是积分范围）

错题重刷没做，880 二刷刚做过一模一样的题目，并且也错了。

定义域。

> 20261211 按：定义域！

![10.1.9](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAbVqx1sPYlB-59p5z8WPriUxQdymgwACBhBrGz_BOFZDJpAG6hUAAUMBAAMCAAN4AAM9BA)

> 设曲线 $L$ 的方程为 $y=\frac{1}{4}x^2-\frac{1}{2}\ln x$，$1\leqslant x\leqslant e$，$D$ 是由曲线 $L$ 和直线 $x=1$，$x=e$ 及 $x$ 轴围成的平面图形，则 $D$ 的形心的横坐标为 ______。

忘记形心坐标公式了。在重做的时候，犯了一个新的低级错误，就是在进行定积分的带入计算时，$a+(b-c)$，算这种式子的时候，上面的带入了所有的，但是下面的那个只带入了局部的去算。

用二重积分去记，而不是用一重积分去背诵。

错题重刷没做，这道题是某年的真题。依旧是牛莱公式问题。

> 20261211 按：某年真题。二重积分，对 x 的二重积分/对 1 的二重积分。

![10.1.10](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAbZqx1tDNzKO5ha2a6HF0Izy5MfeAAMJEGsbP8E4Vv-j6EdSxRUyAQADAgADeAADPQQ)

> 曲线 $y=\ln(1-x^2)$ 上相应于 $0\leqslant x\leqslant\frac{1}{2}$ 的一段弧的长度为 ______。

属于低级错误。$2\left(\frac{1}{1-x^2}\right)$，拆项后没算最前面的 $2$。

错题重刷没做，这道题也是一个比较大的问题，同时在 26 李 4 卷 4 中也犯了这个错误。

之前扫过 R 神的帖子，对于系数，一定是要放在积分号外面，这样不容易忘记。

> 20261211 按：确实如此。

![10.2.3](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAbdqx1t-LqMXxKB9aZKdFHpCYneV7QACChBrGz_BOFbILCGnnoXiIAEAAwIAA3gAAz0E)

> (仅数学一、数学二) 曲线 $x=\frac{1}{4}y^2-\frac{1}{2}\ln y$ 相应于 $1\leqslant y\leqslant e$ 的一段弧的长度为 ______。

属于超级低级错误，这道题是 19 号晚上在数学结束之前写的，一方面是水群，另一方面是忘记走一步算一步，例如 $\frac{1}{4}$ 开根没开根，并且 $y$ 的积分忘记 $\frac{1}{2}$ 的多连环错误。

> 20261211 按：某年真题。神秘的低级错误的话，慢慢做，铅笔做，做一步验一步，差不多了。

![10.2.6](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAbhqx1uSaKYu1IFJXFvy_5dSgY2ACwACCxBrGz_BOFYAAd6rcnlT18kBAAMCAAN4AAM9BA)

> 求曲线 $y=\sqrt{x}$ 的一条切线 $l$，使该曲线与切线 $l$ 及直线 $x=0$，$x=2$ 所围成图形的面积最小。

积分上下限错误，绘图错误。

> 20261211 按：看着也像真题啊。
>
> 见微知著，现在才发现，看错是一贯的，所以真正做的时候，一定是要全部划过去，然后慢慢看过去之类的。

![10.2.7](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAblqx1upscW_TvXR3UWv7LCefrrs5AACDBBrGz_BOFYqJ79i4hqpcQEAAwIAA3gAAz0E)

> 设 $D_1$ 是由抛物线 $y=2x^2$ 和直线 $x=a$，$x=2$ 及 $y=0$ 所围成的平面区域，$D_2$ 是由抛物线 $y=2x^2$ 和直线 $y=0$，$x=a$ 所围成的平面区域，其中 $0<a<2$。
>
> (1) 求 $D_1$ 绕 $x$ 轴旋转一周而成的旋转体体积 $V_1$，$D_2$ 绕 $y$ 轴旋转一周而成的旋转体体积 $V_2$；
>
> (2) 问当 $a$ 为何值时，$V_1+V_2$ 取得最大值？并求此最大值。

尽管采用轮椅法，但是忘记 $2\pi$。忘记 $2\pi$ 的情况非常常见感觉。

这道题错题重刷没做，是某一年的真题。采用武忠祥老师二重积分算面积体积一定要注意是当成周长来算，所以要 $+2\pi$。

> 20261211 按：看着像某个模拟卷。我的评价是逐个精析即可。

![10.2.8](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAbpqx1vmTF6XnFVToGnoBgX1y82yeQACDRBrGz_BOFYU7wO7SYDDogEAAwIAA3gAAz0E)

> 计算由摆线 $\begin{cases}x=a(t-\sin t),\\ y=a(1-\cos t)\end{cases}$ $(a>0,\ 0\leqslant t\leqslant 2\pi)$ 与 $x$ 轴所围平面图形绕 $y$ 轴旋转一周所得旋转体的体积。

有两个非常非常低级的错误，第一，$1-\cos t=2\sin^2\frac{t}{2}$，而不是 $=\cos$ 啥的东西；第二，化简完了最后的那一小部分之后（也就是 $\frac{32}{4\times2\times2}=2$ 后，没有乘上 $3$）

> 20261211 按：现在再错可以跳了。

![10.2.9](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAbtqx1v7ba2IqJCTzbpQnUEqUZjq9AACDhBrGz_BOFZcc6CV6UVTBAEAAwIAA3gAAz0E)

> 求曲线 $y=3-|x^2-1|$ 与 $x$ 轴围成的封闭图形绕直线 $y=3$ 旋转一周所得旋转体的体积。
>
> 20261211 按：这道题应该是 1 刷没做。

## 张宇 30 讲基础高数 2 刷第 11 章

![11.1.1](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAbxqx1xvVYWbZCimCRHctioFrPECpwACEBBrGz_BOFZEeoea73_tBwEAAwIAA3gAAz0E)

> (1) 设 $f(x)$，$g(x)$ 在 $[a,b]$ 上连续，且 $g(x)$ 在 $[a,b]$ 上不变号，证明：存在 $\xi\in(a,b)$，使得 $\int_a^b f(x)g(x)\,dx=f(\xi)\int_a^b g(x)\,dx$；
>
> (2) 设 $f(x)$ 在 $[1,2]$ 上连续，计算 $\lim\limits_{n\to\infty}\int_1^2 f(x)e^{-x^n}\,dx$。

柯西中值定理，这里需要注意，记错了柯西中值定理的形式。这道题和一类题混淆了，也就是和同一个区间内多个可以相同的 $\varepsilon$ 和 $\eta$ 的问题，那个是利用多次柯西中值定理/拉格朗日中值定理。但是对于单独的每次柯西中值定理，得出来的项是相同的。

![11.1.5](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAb1qx1yNh5OPSD5ShEAXLcsHZkBVBgACERBrGz_BOFaKTWNG8UfD0gEAAwIAA3gAAz0E)

> 设函数 $f(x)=x-[x]$，其中 $[x]$ 表示不超过 $x$ 的最大整数，则 $\lim\limits_{x\to+\infty}\frac{1}{x}\int_0^x f(t)\,dt=$ ______。

感觉是 $\frac{1}{2}$，这道题忘了一个极为重要的思想，也就是夹逼定理。

对于这个经典函数，两个思考方向，放缩（夹逼）和图像化面积。

错题重刷没做，这道题我觉得最重要的问题是没想到夹逼定理。碰到这类式子一定要绘图 + 想夹逼定理。

> 20261211 按：这个分析错了，前几天重新分析过了。

![11.1.8](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAb5qx1zLy5Fvwu-w-4zLgO6Jfmg5aQACEhBrGz_BOFZI-7xgycmscQEAAwIAA3gAAz0E)

> 设 $f(x)$ 在 $[0,1]$ 上具有一阶连续导数，且 $f(0)=f(1)=0$，记 $M=\max\limits_{x\in[0,1]}\{|f'(x)|\}$，证明：$\left|\int_0^1 f(x)\,dx\right|\leqslant\frac{1}{4}M$。

有想到说在中间砍一刀，但是没想到中间可以是变量。为什么可以想到中间要切一刀，其实来自于不切一刀只能求出来 $\frac{1}{2}$，所以要切。这道题本来的想法是凑一个 $x-\frac{1}{4}$，这样可以恰好出来是 $\frac{1}{4}$，奈何如果加了绝对值算的话，积分的时候会超。

但是这道题即便看了正确解法也没做出来，感觉会很奇怪。本质上是对放缩的想法问题。

错题重刷做出来了，不过草稿很乱，就不放上来了。上面的问题这次重刷我也卡了一下，主要的原因在于没想清楚谁是 $t$，谁是 $x$，应该对谁进行讨论。

总结一下莫名其妙出现的 $\frac{1}{2}$ 怎么凑：

1. $x$ 的 0 到 1 的积分
2. 积分中间砍一刀分批算
3. 和 1 类似的，只不过是利用凹凸性的割线

> 20261211 按：当然还有傻逼方法，放缩成 x(x-1) 就是了。

![11.1.10](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAb9qx15Oh60XoMs42W5VXICB1g0fzAACFxBrGz_BOFYsuaz0f3xAMgEAAwIAA3gAAz0E)

> 设 $f(x)$ 在 $[0,2\pi]$ 上具有一阶连续导数，且 $f'(x)\geqslant 0$，证明：对任意正整数 $n$ 有 $\left|\int_0^{2\pi} f(x)\sin nx\,dx\right|\leqslant\frac{2}{n}[f(2\pi)-f(0)]$。

![11.2.6](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAcBqx15lGyE2haLP6c-09J9F7j0BpgACGBBrGz_BOFZJoloIHcXDhgEAAwIAA3gAAz0E)

> 设 $f(x)$ 在区间 $[0,1]$ 上有二阶导数，且 $f\left(\frac{1}{2}\right)=1$，$f''(x)>0$。证明：$\int_0^1 f(x)\,dx\geqslant 1$。

这两题放一起讲，属于低级错误，不相信自己，其实再做几步就做出来了。这两道题提醒自己，放缩的时候可能两边用的不是同一个套路，例如前半边采用的是直接算出来，后半边可以是 $\cos x<1$。

> 20261211 按：确实主要是不相信自己。第二问就是变限积分里面是导数。

## 张宇 30 讲基础高数 2 刷第 12 章

![12.1.3](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAcFqx159jPEgk1sAAeqJMAPInO4jtdUAAhkQaxs_wThWzYA23IU5stcBAAMCAAN4AAM9BA)

> (仅数学一、数学二) 斜边长为 $2a$ 的等腰直角三角形平板铅直地沉没在水中，且斜边与水面相齐。记重力加速度为 $g$，水的密度为 $\rho$，则该平板一侧所受的水压力为 ______。

错题重刷没做。其实我对物理应用生物痛觉，不过经历了一整个暑假的研究，现在对这类题只要不是看错题目条件，其实都问题不大。

## 张宇 30 讲基础高数 2 刷第 13 章

![13.1.5](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAcJqx17QvGAnexUMr08GVWGxd3kldQACGhBrGz_BOFbHdIQ1a54nAAEBAAMCAANtAAM9BA)

> 设函数 $f(x,y)=\int_0^{xy} e^{-xt^2}\,dt$，则 $f'_x(1,+\infty)=$ ______。

主要犯了以下几个问题：在令 $xt^2=u^2$，并且正确求得换元前的一切信息（包括 $\mathrm{d}u$）后，代入的时候，想当然塞了一个 $u$，导致全盘错误；在纠正了这个错误后（订正过程中），想当然的认为 $\frac{1}{\sqrt{x}}$ 求导就是它本身。

> 20261211 按：思考，这道题应该是完全没必要换元的吧？必清可以参变分离。

![13.1.14](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAcNqx172lrUQ90dr4sjlqJCDLgl_JQACHBBrGz_BOFYccCCRuIw-ogEAAwIAA3gAAz0E)

> 设 $F(x,y)$ 在点 $(x_0,y_0)$ 的某邻域内有连续的偏导数，且 $F(x_0,y_0)=0$，则 $F'_y(x_0,y_0)\neq 0$ 是 $F(x,y)=0$ 在点 $(x_0,y_0)$ 的某邻域内能确定一个连续函数 $y=y(x)$，且满足 $y_0=y(x_0)$，并有连续导数的（ ）。
>
> - A. 必要非充分条件
> - B. 充分非必要条件
> - C. 充要条件
> - D. 既不充分又不必要条件

想不出来怎么做——忘记了隐函数存在定理。隐函数存在定理：对于 $F(x,y)=0$，确定的隐函数 $y=f(x)$，当 $F'_y(x,y)\ne0$ 时，有 $\frac{\mathrm{d}y}{\mathrm{d}x}=-\frac{F_x}{F_y}$。所以充分性可证。
对于这道题的反例，可以举 $F(x,y)=y^3-x^3$。

错题重刷没做，我记得这道题是哪一年的真题。

![13.1.17](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAcRqx184vPVAefTpJsJWyEPYMy37LQACHhBrGz_BOFY28cnDnqVAGwEAAwIAA3gAAz0E)

> 二元函数 $f(x,y)$ 在点 $(x_0,y_0)$ 处取得极值是一元函数 $f(x,y_0)$ 和 $f(x_0,y)$ 分别在 $x_0$ 和 $y_0$ 处取得极值的（ ）。
>
> - A. 充分条件
> - B. 必要条件
> - C. 充要条件
> - D. 既非充分也非必要条件

本题没问题，但事实凭感觉做的（前者需要四面八方而后者只需要两根线）。并且这里混淆了充分条件的概念，以前一直记的是小推大，但是其实应该记住的是严格推宽松。

对于本题的反例，考虑 $F(x,y)=x^2-y^2$。

还可以举同一极值但二元无极值的反例：$f(x,y)=(y-x^2)(y-2x^2)$。

![13.1.18](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAcVqx19T19bXKPFvlu0ZOdQv1ZVNswACHxBrGz_BOFYAAQ4brx7P4uMBAAMCAAN4AAM9BA)

> 设函数 $f(x,y)$ 具有二阶连续偏导数，且在点 $(x_0,y_0)$ 处取极大值，记 $a=\left.\frac{\partial^2 f}{\partial x^2}\right|_{(x_0,y_0)}$，$b=\left.\frac{\partial^2 f}{\partial y^2}\right|_{(x_0,y_0)}$，则（ ）。
>
> - A. $a>0,b>0$
> - B. $a\geqslant 0,b\geqslant 0$
> - C. $a<0,b<0$
> - D. $a\leqslant 0,b\leqslant 0$

没做出来。可以取反例 $F(x,y)=-x^2-y^2$，以及 $F(x,y)=-x^4-y^4$ 排除。

这里可以总结一下一些经典的反例（本章的），其实无外乎都是 $x^m+y^n$，中间的符号可以变，总体的符号也可以变，$m=n$。

错题重刷的思路是这样的，首先 $AB$ 可以很容易排除，而对于 $AC-B^2$ 的判定，如果为 $0$，那么是无法判断，所以再举一个特例就可以了。所以选 D。

![13.1.22](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAcZqx1_g6_yFOOg9l2R5WBSg8DfQbQACIBBrGz_BOFYfqboFKBcp5QEAAwIAA3gAAz0E)

> 已知函数 $z=f(x,y)$ 的全微分 $dz=2x\,dx-2y\,dy$，并且 $f(1,1)=2$，求 $f(x,y)$ 在椭圆域 $D=\left\{(x,y)\mid x^2+\frac{y^2}{4}\leqslant 1\right\}$ 上的最大值和最小值。

本题做的是对的，只是放在这里注意一下。对于这种范围的题需要从两方面考虑，第一，函数本身的极值（利用 $AC-B^2$），第二，边界的极值（利用拉格朗日乘数法或者带入计算或者不等式）

![13.2.11](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAcdqx1_6bKyj0I2kvdV4iEj50-F2GAACIRBrGz_BOFZ0-FmhlYP41wEAAwIAA3gAAz0E)

> 设函数 $u=f(x^2,xy,xz)$ 具有一阶连续偏导数，又函数 $y=y(x)$，$z=z(x)$ 分别由 $\sin xy=y$，$e^z=\int_0^{xy}\sin t\,dt$ 确定，求 $\frac{du}{dx}$。

对于全微分的不变性理解问题：对于这类题，采用全微分的不变性去做比采用隐函数求导法更方便，而求全微分的方法是将两边同时取 $\mathrm{d}$，例如对于 $\sin(xy)=y$ 而言，同时取 $\mathrm{d}$ 即 $\mathrm{d}(\sin(xy))=\mathrm{d}y$，而 $\mathrm{d}$ 的求导法则是将所有东西都当成单独的变量去算，所以是 $\cos(xy)(y\,\mathrm{d}x+x\,\mathrm{d}y)=\mathrm{d}y$。

错题重刷没做，这道题提醒我不可以某类方法入脑（我记得这道题也是某年真题来着）

> 20261211 按：某类方法不能入脑。

![13.2.14](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAchqx2A3i6rDV2iAGwTNH-DkFzO6PwACIhBrGz_BOFbvDM49Arnz2gEAAwIAA3gAAz0E)

> 求曲线 $x^3-xy+y^3=1\ (x\geqslant 0,y\geqslant 0)$ 上的点到坐标原点的最长距离与最短距离。

对于这题，其实做的是对的，但是没敢继续往下写。

需要注意的是，利用拉格朗日乘数法算完后得出极值，但是这道题有 $x\ge0$，$y\ge0$ 的条件，当时在做的时候脑子抽了没想到这个条件，想着 $x$，$y$ 不是可以取无穷吗。

对于这道题，辨析一下拉格朗日乘数法。拉格朗日乘数法算出来的只能是驻点，所以题目里不会为难算出来的再去判断极大值极小值，带入边界条件去算就可以了。

## 张宇 30 讲基础高数 2 刷第 14 章

![14.1.5](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAclqx2C1t0KYGyJIkXcOO_6QE0AjvQACJBBrGz_BOFYdxxWRTlEffwEAAwIAA20AAz0E)

> 设函数 $f(x,y)$ 连续，则二次积分 $\int_{\frac{\pi}{2}}^{\pi}dx\int_{\sin x}^{1}f(x,y)\,dy=$（ ）。
>
> - A. $\int_0^1 dy\int_{\pi+\arcsin y}^{\pi}f(x,y)\,dx$
> - B. $\int_0^1 dy\int_{\pi-\arcsin y}^{\pi}f(x,y)\,dx$
> - C. $\int_0^1 dy\int_{\frac{\pi}{2}}^{\pi+\arcsin y}f(x,y)\,dx$
> - D. $\int_0^1 dy\int_{\frac{\pi}{2}}^{\pi-\arcsin y}f(x,y)\,dx$

属于低级错误，对于这种题应该先绘制出完整的积分范围（而不是只绘制一部分甚至不绘制）

错题重刷碾过去了，还是要画出积分区间。

> 20261211 按：绘图法是最重要的。

![14.1.13](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAcpqx2Dwl-iiSFe0yVoFBspQFO58NAACJRBrGz_BOFYTFmTeoh3Q4gEAAwIAA20AAz0E)

> 已知 $\lim\limits_{x\to+\infty}\frac{\int_0^x t^2e^{x^2-t^2}\,dt+ae^{x^2}}{x^b}=-\frac{1}{2}$，求 $a,b$ 的值。

关于这题，如何求 $a$ 完全没有任何头绪。事实上应该利用极限的 $o(x)$ 去做？

并非啊，事实上这道题属于低级错误，当上下同时化简了之后是 $\frac{0}{0}$ 的式子，所以上面肯定是 $0$，从而可以算出来 $a$ 的值。

错题重刷：这道题我也不知道为什么会做错，这类题属于非常基础非常经典的题目。我做下来怀疑是当时把 $e^{x^2}$ 除下来的时候，直接没管 $a$ 那一项，所以分析的很怪。

![14.2.9](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAcxqx2G1Pd4NvWhU9N_-BeuYSl1FSgACKRBrGz_BOFYntWYvjZoBywEAAwIAA20AAz0E)

> 计算二重积分 $\iint_D e^{\max\{x^2,y^2\}}\,dx\,dy$，其中 $D=\{(x,y)\mid 0\leqslant x\leqslant 1,0\leqslant y\leqslant 1\}$。

对于这题没想到怎么做，但是隐约知道应该拆开来进行讨论……复盘了一下，发现想的是对的，但是没去算，这里的 $x^2$ 和 $y^2$ 只是数值而已，并不是积分区间。

错题冲刷的时候想起来 26 李 4 卷 3 的倒数第二题，其实这类题都是类似的，通过 $\max$ 得到积分区间，然后分区间讨论即可。

![14.2.10](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAc1qx2IQSDl3NXhSdbEkd1VVMCA-ZQACLxBrGz_BOFZ_a95-2vxDDgEAAwIAA3gAAz0E)

> 计算二重积分 $I=\iint_D r^2\sin\theta\sqrt{1-r^2\cos 2\theta}\,dr\,d\theta$，其中 $D=\left\{(r,\theta)\mid 0\leqslant r\leqslant \sec\theta,0\leqslant\theta\leqslant\frac{\pi}{4}\right\}$。

对于本题，犯了一个经典的低级错误（我自己错了很多次了，甚至在化简的时候每次都会提醒自己：$x=r\cos\theta$，$y=r\sin\theta$。

错题重刷的时候，想起来了这个，其实对于数 2 的来讲，大多数时候都是经典变形，也就是 $x=\rho\cos\theta$，$y=\rho\sin\theta$，很少出现其他的，因为数 2 没有雅可比矩阵。

当时错的时候应该把 $x$ 和 $y$ 想反了。

## 张宇 30 讲基础高数 2 刷第 15 章

本章需要注意一下，感觉掌握得不是很好，强化的时候当时应该也过的很快。

错题重刷时想起来 09 年真题还是哪一年真题，忘记了形式。微分方程主要就是背诵了。

![15.1.4](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAc5qx2KNU6fa3erraK4nNKIPoTudVwACMBBrGz_BOFbQXBXqZNm8fgEAAwIAA20AAz0E)

> 微分方程 $\frac{y\,dy}{1+y^2}=\frac{dx}{x(1+x^2)}$ 的解为 ______。

本题犯了一个经典的错误，标准的零分，那就是 $+C$，应该在化简到 $\ln$ 那个时候就 $+C$ 了，而不是等到算完之后最后再 $+C$。

> 20261211 按：这个也是中期比较经典的错误，cx。

![15.1.6](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAc9qx2KjasTk_zI5q3hsCBi3f8GilQACMRBrGz_BOFYro2yOhPdkvwEAAwIAA3gAAz0E)

> 设 $L$ 是一条平面曲线，其上任意一点 $P(x,y)(x>0)$ 到坐标原点的距离恒等于该点处的切线在 $y$ 轴上的截距，且 $L$ 经过点 $\left(\frac{1}{2},0\right)$。求曲线 $L$ 的方程。

关于这题没想到怎么直接用 $\frac{y}{x}$ 做，而是先同时平方然后做，结果就是没做出来。如果要取平方的话，最后会变成以 $y'$ 的方程，得解方程然后求出来 $y'$ 的表达式然后算。但是这道题其实是可以先判断齐次性。

> 20261211 按：某年真题吧，敢做敢拼。

![15.1.9](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAdBqx2QHLUtWz9GRYRDrwV6EkHkUNAACNxBrGz_BOFYlQFNynblq1wEAAwIAA3gAAz0E)

> 设函数 $y=\varphi(x)$ 是微分方程 $y'+ey=\left(1-\frac{1}{x}\right)^x$ 的一个解，则 $\lim\limits_{x\to+\infty}\varphi(x)=$（ ）。
>
> - A. $e$
> - B. $e^2$
> - C. $\frac{1}{e}$
> - D. $\frac{1}{e^2}$

关于这题，其实有想过正确想法，但是没敢往下推进。本题利用的是洛必达，也就是在推进的时候，忘记了自己正在讨论什么，在那里向自己应该怎么化简那个式子，却忘记了我们讨论的本来就是 y。

叽里咕噜说啥呢？两边同时取极限就算出来了。

错题重刷的时候利用的是洛必达法则，上下同时乘一个 $x$，推导出 $xy'=0$，继而 $y'=0$。

或者感觉用下面的做法更严谨：

![15.1.9 订](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAdhqx2g_D-or6opZKCsC8idKINA18wACRBBrGz_BOFYjN7EREKJ8-wEAAwIAA3kAAz0E)

> 20261211 按：直到 1 刷 660 才搞明白。

![15.1.12](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAdFqx2RIggtmBp0mSox7hiiAEe0iGQACORBrGz_BOFZy-Mqye6sIYAEAAwIAA3gAAz0E)

> 求微分方程 $y''=y'[1+(y')^2]$ 满足 $y(0)=0$，$y'(0)=1$ 的特解。

对于这道题，虽然说不难，但是有几个点需要注意一下。首先是可以算一半的时候把常数项计算出来，这样可以提供一些化简的思路，然后就是和第 6 题类似的，我完全没有意识到其实 $y'$ 也可以被当作一个变量看待，然后将其解出来进行讨论，也就是忽略了“分离变量”这个最为核心的准则。

> 20261211 按：参变分离。

![15.1.17](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAdJqx2TvIskGW4yPmcWZcOuBcNyNxgACOhBrGz_BOFZQ7HmOiXqAmwEAAwIAA20AAz0E)

> 求 $y''-3y'+2y=2e^{-x}\cos x$ 的通解。

错题重刷的时候也有点忘了公式，还是想了一下才想出来的。

> 20261211 按：y* 的公式在最后几天得重新复习一遍过去。

![15.1.21](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAdNqx2URmeDhmdLUMO0TcooHn8ahzgACPBBrGz_BOFa9anxgOGMg5gEAAwIAA3gAAz0E)

> 设自行车前轮和后轮与地面的接触点分别为 $P$ 和 $Q$，并设 $|PQ|=1$，初始时刻 $P$ 在原点，$Q$ 在 $(1,0)$ 点。若前轮沿 $y$ 轴的正方向前进，求 $Q$ 点的运动轨迹。

关于这题，我完全没有理解如何构建物理模型。感觉是被题目误导了，这题不要想什么自行车前后轮的接触点，也不要想什么物理，直接就是：

两个点 $P$，$Q$，$P$ 的初始值是 $(0,0)$，$Q$ 的初始值是 $(1,0)$，保持 $PQ=1$，令 $P$ 向上移动，求 $Q$ 的轨迹，完全不用考虑哪里是地面。

由于当 $P(0,t)$，$t\ge1$ 时，$Q$ 就变成直线向上运动了，所以仅考虑 $t$ 在 $0\sim1$ 的范围内。尤其需要注意，$Q$ 不一定在 $x$ 轴上，这也是我陷入迷糊的点。

> 20261211 按：这道题真题绝对不会这么考，纯滚木。

![15.2.9](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAdRqx2U8klOmMBK_oM3xmwhwKn6BawACPRBrGz_BOFaTkSlFrqv94QEAAwIAA3gAAz0E)

> 已知 $y_1=xe^x+e^{-x}$ 是某二阶非齐次线性微分方程的特解，$y_2=(x+1)e^x$ 是对应二阶齐次线性微分方程的特解，求此非齐次线性微分方程。

对于这种题完全没有任何头绪。但是呢，其实这道题并不是我想象中的强化阶段的那类题，所以还是那句话，没敢下手是现在最严重的问题？其实不是，这道题好像就是那类不一定是常系数的题？并非啊。

$$
y_h=(C_1+C_2x)e^x
$$

好好写一遍这个解，本质上是忘了。

![15.2.11](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAdVqx2ViBMqnVqWO3Yb5JhvX0dWC7QACPhBrGz_BOFarpLo87_0bFwEAAwIAA20AAz0E)

> 设四阶常系数齐次线性微分方程 $y^{(4)}-y'''+y''-y'=0$。
>
> (1) 求上述微分方程的通解 $y(x)$；
>
> (2) 求在 $x\to0$ 时是 $x$ 的三阶无穷小的解 $y(x)$。

对于这题，本质上是忘记了公式，也就是和例 17 相同的问题，是 $C_1\cos x+C_2\sin x$，而不是 $A(\cos x+\sin x)$。

此外对于第 2 问，三阶无穷小不等于等价三阶无穷小，所以三阶泰勒展开后，不需要三次为 $1$，只需要不为 $0$ 即可。

> 20261211 按：泰勒展开。

![15.2.12](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAdZqx2V_CIEFw1Aw0RvKwj3LNF54wwACPxBrGz_BOFb7rnIWd1BD9wEAAwIAA3gAAz0E)

> （仅数学一、数学二）设函数 $y(x)$ 具有二阶导数，且曲线 $l:y=y(x)$ 与直线 $y=x$ 相切于原点。记 $\alpha$ 为曲线 $l$ 在点 $(x,y)$ 处切线的倾角，若 $\frac{d\alpha}{dx}=\frac{dy}{dx}$，求 $y(x)$ 的表达式。

直线方程的斜率是什么？是 $k=\tan\alpha$，而不是 $k=\arctan\alpha$。后续计算与例 12 类似。

错题重刷安：不过这道题其实是个真题。

> 20261211 按：本质换元法。

![15.2.13](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAddqx2WoLMODTuY2vTJsjXb2Wlz74AACQBBrGz_BOFYboS1okwvI6AEAAwIAA3gAAz0E)

> （仅数学一、数学二）设函数 $f(x)$ 可导，且 $f'(x)>0$。曲线 $y=f(x)\ (x\geqslant0)$ 经过坐标原点 $O$，其上任意一点 $M$ 处的切线与 $x$ 轴交于 $T$，又 $MP$ 垂直 $x$ 轴于点 $P$。已知由曲线 $y=f(x)$、直线 $MP$ 以及 $x$ 轴所围图形的面积与 $\triangle MTP$ 的面积之比恒为 $3:2$，求满足上述条件的曲线的方程。

本题错因为三角形底错误，三角形的底不是 $T$ 的横坐标，而是 $P-T$。

错题重刷安：这道题也是一个真题。

> 20261211 按：2020 真题，计算问题可以注意一下。
>
> 依旧要注意清楚计算从哪到哪。

## 张宇 30 讲基础高数 2 刷错题总结

小总结

综合上面来看，还是低级错误比较多，主要综合为以下几类：

1.定积分使用牛莱公式时 $\pm$ 号问题
2.漏抄系数以及最后忘记乘法乘进去
3.$\arctan$ 相关的计算
4.怀疑自己，不敢往下继续算
5.对于公式的背诵错误（尤其是关于第 10 章的计算）
6.积分上下限的判断

## 张宇 30 讲基础高数 2 刷错题重刷总结

错题重刷以及过了一遍错题，我发现其实基础部分最重要的问题还是计算，思路谬误并不多。

包括从我写了真题以及模拟卷几份再回头看这些，思路都是一眼出的，拟合肯定也是到位了的，所以最严重的问题就是非思路性丢分。

## 最后一轮错题

可以发现，在解决这里已经不算特别稚嫩了。至少基本的做题方法问题少了很多，但是计算仍然有问题，以及对一些现在能熟练掌握，当时不能熟练掌握的分析范式需要再注意。

我的想法是，计算和分析范式同等重要。

当然现在看了一圈下来，这些题还是太基础了。
