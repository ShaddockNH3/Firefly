---
title: 26 张 4
published: 2026-10-01
image: /covers/npee-wqmath.webp
description: 考研冲刺前的总结 —— 错题本（数学） · 26 张 4
category: 考研
series: NPEE
seriesOrder: 7.29
tags:
  - 总结
track: "错题本"
subject: "数学错题本"
unlisted: true
draft: false
---

## 前言

> 20261204 安：后续没时间写就不写了，可能当练习卷看看，不过感觉也没那个必要了。

## 26 张 4 卷 1

- 时间：20261126
- 地点：旗山西 1-301
- 分数：132
  - 选择：-15
  - 答题：-3
- 作答：90+20

这份卷子不能说非常不满意吧，只能说低级错误非常多，而且甚至还是我检查过的。

不过状态确实好了不少就是了，明天之后，状态估计就回来了！作息坚持两三天，加油！

所以，现在看来，提前调作息是对的啊。

![1](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCzZrB6qmT6eCU_5QBu9mpfaiFPnVKwACCBNrGy-EQVQsJGeXFOlZfgEAAwIAA3kAAz0E)

注意到了 C 的陷阱，没注意到 A 的陷阱，A 是 e^x + 1，所以导致判断错误。

![3](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCzdrB6rui7TEDD2ZDiC5_w_Qpm9hYgACCRNrGy-EQVQiTawb64FmmgEAAwIAA3kAAz0E)

本题错选为 A，其实做的时候有想过正无穷和负无穷，但是最后还是丢了，因为我的想法是，无论是趋于正无穷还是负无穷，后面那串式子都是正值，所以自然不存在水平渐近线。

但是，我本身忽略了 x 的正负性，当趋近于负无穷的时候，前者是负的，后者是正的，所以从直观上看可以抵消掉。

![5](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCzhrB6sv71NVKpxntO8H7kuJv2hfkAACCxNrGy-EQVSruqLhxptJ2AEAAwIAA3cAAz0E)

本题做对了，猜了一个 A 上去。

在这道题，我想着用二重积分的分析法分析，最后做出来是 Gmsinθ/2，没有答案选项。最后我想了一下，应该是 A，因为没有道理出现根号 2。

事实上，这道题只需要从一重积分的角度思考即可，完全不需要引入二重积分。也就是 GMmcos 对 -θ/2 到 θ/2 积分即可。

![7](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCzlrB6tDTz3YlYDDxS-k8imrKNLz9gACDBNrGy-EQVRIglRBGWGPSAEAAwIAA3kAAz0E)

牛莱公式代入错误。

这个我真不知道要怎么讲了，这道题我做出来了，并且第一遍算，也验算了，就是跳过了牛莱公式的验证。

本质上还是最近题做少了，对于一些东西的注意降低了。

也就是说，最近看题看得多，但是做题做的少。

我认为这是非常不好的。

小总结一下选择题，甚至上述选择题全检查一遍过去了。

![15](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCzprB6tltPAjuUXropQWegvwJCdL5wACDRNrGy-EQVRLSlG4GgS4_wEAAwIAA3kAAz0E)

可以注意一下，这道题一开始用的是 2025 真题那种，分别求偏积分然后去重求和等于 c 的思路走。

但是最后感觉不保险，还是用了传统的做法。

事实上，使用 2025 真题那种做法的前提是：二阶偏导数连续，$\frac{\partial P}{\partial y} = \frac{\partial Q}{\partial x}$

也有特例，$$\frac{-y}{x^2 + y^2}\,\mathrm{d}x + \frac{x}{x^2 + y^2}\,\mathrm{d}y$$。注意其在零点上不连通

![22](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCztrB6t8O_MAARfpSO7nF3XyjcAN3nMAAg4TaxsvhEFUFy03s5jYvCwBAAMCAAN5AAM9BA)

本题第 2 问 -3。

我一直不是很会做这种题。

由于 f(x1,x2,x3)=14y3^2，所以也就是说 y1 和 y2 是自由的，也就是说：

由 $(0E - A)\boldsymbol{x} = \boldsymbol{0} \implies x_1 + 2x_2 + 3x_3 = 0$，解出基础解系 $\boldsymbol{\xi}_1 = (-2, 1, 0)^{\mathrm{T}}$，$\boldsymbol{\xi}_2 = (-3, 0, 1)^{\mathrm{T}}$，所以最终答案就是：$$\boldsymbol{x} = k_1 \begin{pmatrix} -2 \\ 1 \\ 0 \end{pmatrix} + k_2 \begin{pmatrix} -3 \\ 0 \\ 1 \end{pmatrix}, \quad k_1, k_2 \text{ 为任意实数}$$

我自己的做法是求 =14 的情况（且强行令 0，0,14），而这道题意思是求 =0 的情况。

所以意思应该是 y3=0，而其他两个是自由的，所以也就是：

x1+2x2+3x3=0，解出来即可。

这类题我最后得总结着都做一下。

简单总结一下，感觉除了做题规范之外，已经没什么好说的了，但是恰恰我现在有点因为怠惰，把做题规范给丢了。

明天写 27 李 4 卷 2，加油！

## 26 张 4 卷 2

- 时间：20261205
- 分数（练习卷）：
- 时间：/

## 26 张 4 卷 3

- 时间：20261206
- 分数（练习卷）：
- 时间：/

## 26 张 4 卷 4

- 时间：20261207
- 分数（练习卷）：
- 时间：/
