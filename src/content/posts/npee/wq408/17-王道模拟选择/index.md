---
title: 王道模拟选择
published: 2026-11-25
description: "考研冲刺前的总结 —— 错题本（408） · 王道模拟选择"
image: /covers/npee-wq408.webp
category: 考研
series: NPEE
seriesOrder: 8.17
tags:
  - 总结
track: "错题本"
subject: "408 错题本"
unlisted: true
draft: false
---

## 27 王道模拟卷 1

- 时间：20261125
- 选择：-20
- 作答时间：40+20
- 检查范围：1-30
- 预期分数应当：-6

比我想象中的错的要多非常多，检查我还检查出来了起码 5 个。

统计了一下，确实允许错的只有 5 个选择题，那么其他 6 个我觉得都属于是一些没注意到的问题。

像 2、4、17、31 这四题就算了，允许自己一个其他的低级错误，然后呢？

然后就是错了更多。

但是不要紧，把每一题的分析思路记一下，然后下一次就不会错了。比拼的是最终分数，而不是一时英雄！

错误：2、4、8、17、27、30、31、32、38、40

错误原因：

- 2：把 2*i 看成了^
- 4：确实属于初见杀
- 8：低级错误，解题不规范
- 17：理解问题
- 27：惯性思维，过拟合
- 30：低级错误，语文的阅读理解
- 31：理解问题
- 32：模型建立问题
- 38：低级错误
- 40：语文阅读理解

真正不会的只有 4、17、31，其他都不应该错。

![2](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCytrBtLzszET7iE9K8ExptyKOeq1FgACWxdrGy-EOVTWhxuTRdBfOgEAAwIAA3kAAz0E)

本题没分析直接写的答案 C，检查的时候也是一笔带过。

分为内外两层循环来看，也就是遍历次数为：

n-2

n-4

n-8

n-n/2

不对，我突然发现，这道题是 `2*i`，而不是 2 的 i 次方！

那这道题也属于低级错误了，很显然应该是 B。

![4](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCyxrBtPIvqRiQVtPH82Qy9ozHXkAAQMAAlwXaxsvhDlUkX--9-6OssUBAAMCAAN5AAM9BA)

这道题确实初见杀，想到了卡特兰数，但是没想到本题只是一个普通的树，转换成二叉树应该固定首节点。

所以卡特兰数代入应该代入为 6，而不是我代入的 7。

![8](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCy1rBtQEvvj6o9eXSlxchK0LifUEDAACXRdrGy-EOVRpxajU_Vn1WgEAAwIAA3kAAz0E)

这道题一定属于低级错误，我一开始选的 A，然后检查了一下改成了 C，但是答案是 D。

我估计应该是算的时候范式不规范，也就是说，做这类题应该固定把中序遍历放上面，前/后序遍历放下面，然后下面那个按顺序圈。

![15](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCy5rBtR2jGNHnwbsiF18NqK8o3KJVgACYBdrGy-EOVRLCrdEP6F7bwEAAwIAA3cAAz0E)

这道题一开始选的 B，后来发现 BD 同源，所以就选了 C。

但是具体为什么呢？133.25✖️8=1066，也就可以推出 B 和 D，那么为什么不乘 2，是因为本题这里讲的是总线频率，那个 2 是推时钟频率的。

所以也就是说，时钟频率应该是 1066/2=533。

![17](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCy9rBtUybzu95idGfJ8_SR-8AnisrQACYRdrGy-EOVSaxAdvqekZJAEAAwIAA3cAAz0E)

写触发 Cache 缺失 $\rightarrow$ 调块 $\rightarrow$ 写进 Cache 里，这个流程在 mem 执行，而写回只是写。

![27](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCzBrBtW-CBHH0E5WNgABEhe7Zmgc6TsAAmIXaxsvhDlUJf3cW43f5G8BAAMCAAN3AAM9BA)

过拟合问题。我的想法是选 D，程序异步同步的时候确实不可在线，但是题目里的描述是顺序执行，那么自然可以再现。

![30](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCzFrBtX1KL_ULEARp-pvrIAIUX2LNAACYxdrGy-EOVSfewcZhjkRmAEAAwIAA3cAAz0E)

对于 30 题，我的想法是对于 D，以簇为单位访问也得访问 n 次磁盘，但是 D 选项的描述是：

减少访问 FAT 表的开销，那确实是。

对于 B，属于低级错误，应该是成反比。

第 31 题错选为 B，我的想法是说比如说鼠标驱动，这些都是可改的。这道题的意思是说，这个进程已经在执行的情况下不允许改，得做出区分，在未执行的时候当然可以改。

对于 C，设备驱动本身就在内核态，系统调用是在用户态的。

![32](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCzJrBtanQ75Rg_jSzG71Glm1uSZ3jQACZBdrGy-EOVTB87m3LeKhnwEAAwIAA3cAAz0E)

本题没选出来，写了一个 A，实质是题目理解错误——

对于表 2 的意思是该排布，而不是说该访问顺序，这样的话就很容易选出来了。

![34](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCzNrBtfTVePKiK2GbQUXmcNc_3Ti_QACaxdrGy-EOVQMnQIMM6E9ZgEAAwIAA3cAAz0E)

信噪比约为 31，所以香农公式最大是 800Mb/s。

1/200000=5us，800Mb/s✖️5us=4000bit。

如果这道题文件只有 2000bit，那么就是 2000bit。

这道题后来做出来了，不难。

![38](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCzRrBtgPb-eFBN30vcNwWvkkDis9egACbBdrGy-EOVSYWsn4n1qxOgEAAwIAA3cAAz0E)

本题错选为 B。

重组是网络层，排序是传输层，本来应该不难，但是没分析出来。

![40](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCzVrBthFIpHdc4KidAVsNCXiIkePPQACbRdrGy-EOVS7IIvGi_q1lwEAAwIAA3cAAz0E)

本题错选为 D，响应报文的实体意思是说 http 报文，而不是指的是全部的报文，显然可以 404，所以 http 报文实体可以为空，至于我想的什么 CSMA/CD 那个报文填充，那个又不是 http 的实体。

## 27 王道模拟卷 2

- 时间：20261126
- 选择：-8（错了 4 个，合格）
- 没检查前：-28（错了 14 个）

其实我觉得都比较属于低级错误了检查出来的，多数都是再读读题就能出来的。

![1](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACC0hrCCTeVMglJ8Mystj5VFYQTRcctQACTBRrG9AhQVSG_g7T5fwrRQEAAwIAA3cAAz0E)

一开始选的是 A，后来改对了改为了 B，因为这道题确实是要遍历整棵树，从下到上那种。

![2](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACC0lrCCUBX74Z3kRFejc8gLpz2JD4AwACTRRrG9AhQVQCcEu_bk5oMwEAAwIAA3cAAz0E)

一开始选的 D，后来改成了 C。

因为想了一下，如果按照第 2 个 o 划分，那么其实是一样的，所以是 2+1+2=5。

![3](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACC0prCCUhU1OZhQ9aizfq8yf5gOJhEQACTxRrG9AhQVQRj6kIMCu7-gEAAwIAA3cAAz0E)

用的特值法，这道题的 C 反推回去至少要 101 结点。

![6](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACC0trCCVKusKW2EyKobDRk3VtDTmmgwACUBRrG9AhQVSDc-dODNX5ywEAAwIAA3cAAz0E)

本题错了。

这道题确确实实错了，绘制出来发现，对于 2 这个需要注意，c->e->环，应该是 3 个连通分量，毕竟 e 不能到 c。

![9](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACC0xrCCWH18aruUu5Uh8n9E7FmTXAhAACVBRrG9AhQVRJ1hBnRrJt6AEAAwIAA3cAAz0E)

本题一开始选的是 D，后来改成了 C。AB 很好排除，对于 C，我的想法是因为删减了，所以 55 和 60 应该挨在一起才对（因为先合并兄弟和父亲）。

![10](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACC01rCCW5VsHvzKZu-0K2KPXvZF5yhwACVhRrG9AhQVTBze_IsyV39gEAAwIAA3cAAz0E)

这道题的意思是：1-10 是最小的 10 个元素，第 10 个元素一定是第 10 小的，前 9 个是前 9 小的，不过未必按顺序排。

一开始选的是 A/B，想了想，C 更合理，因为确实最坏情况下最后一次才选到第 10 小的数。

![18](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACC05rCCX_t2rSh-qZpBK0RQT8bBLilAACVxRrG9AhQVRj7y-n8IsnsAEAAwIAA3cAAz0E)

本题 -2

确实错了，不知道为什么。

我觉得应该是理解错了，调用函数压栈压的是下一个地址，而不是当前地址。

![19](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACC09rCCY-9pVIYv53Io2pwYG6sKPbugACWBRrG9AhQVSguJ17T75zMQEAAwIAA3cAAz0E)

这道题猜了一个 B 上去。

首先产生是什么意思，我的想法是第 6 和 4 都会，也就是 loop 和 exit。

确实如此。

![23](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACC1BrCCZrEqGK6Sbmahn8BU8AAb-NW44AAlkUaxvQIUFUJSKfnDjLBSwBAAMCAAN3AAM9BA)

一开始选的是 D，后来改成了 B，没看清楚题目导致的，最前面是同一台计算机。

![24](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACC1FrCCaUcX-_HpZMv3nt_x79pWNCygACWhRrG9AhQVRv0CxL20IkVwEAAwIAA3cAAz0E)

惯性思维了，一开始选的是 B，执行系统调用确实不需要切换到内核态，但是本题的意思是说以下过程，也就是执行的过程，再加上多看了一眼题目，也很容易改成 C（C 是清理通用寄存器，很明显）

![27](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACC1JrCCbWPnW3j8OQkioIEF0MzbZvxgACWxRrG9AhQVRyZdTXA4aGrwEAAwIAA3cAAz0E)

一开始选的 D，算成了平均周转时间，这道题问的是平均等待时间，后来改对了。

![29](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACC1NrCCbzUCIBNRuEip1GKaLqLrFKXwACXBRrG9AhQVTdzKanEqCOJwEAAwIAA3cAAz0E)

一开始选的 D，看题说话，开始时占了一个页框。

![32](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACC1VrCCe1-W5icxA7SNXQJGKlS2_-HgACXhRrG9AhQVQur9uXqkVz9AEAAwIAA3cAAz0E)

第 32 题 A 和 C 的表述是矛盾的，所以选了 C。但是磁盘缓冲区是在内存里的，而不是在磁盘里。

第 33 题这题没做，计算量有点大所以直接过了。

直接记结论，$x = \sqrt{\frac{Mh}{k-1}}$，所以是 B。

![37](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACC1ZrCCfQzfFeDT2VpC_qjpbO9LDTawACXxRrG9AhQVQb292XXtkRNwEAAwIAA3cAAz0E)

一开始选了 D，想了一下，不多也不少，所以得用哈夫曼思想做，改为了 B。

![40](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACC1drCCfy7rjmZGxHRKI1SlG-9aV6cgACYBRrG9AhQVQKh3PbJfjEjwEAAwIAA3cAAz0E)

一开始选了 D，想了一下，TCP 有首部，所以不可能是 0。

这次给的教训是什么：

读题改为和数学一样，每个字都读过去，并且划线

现在的问题不是能力不行，而是操之过急，越想追速度，错的越神秘，因为 408 确实是一门拼小心仔细的科目。

所以无论是数学还是 408 都该策略，每做完一题，都要想一下是否符合题设条件，以及是否有可能踩到的坑。

越急着证明自己，反而最后做的越差。

所以，改为做选择题，填空题等均用铅笔，只有写答题卡的时候用水笔。

## 27 王道模拟卷 3

- 时间：20261127

## 27 王道模拟卷 4

- 时间：20261129

## 27 王道模拟卷 5

- 时间：20261130

## 27 王道模拟卷 6

- 时间：20261201

## 27 王道模拟卷 7

- 时间：20261202

## 27 王道模拟卷 8

- 时间：20261203
