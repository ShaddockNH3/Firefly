---
title: 408 近年真题 2 刷（23-26）
published: 2026-10-01
description: "考研冲刺前的总结 —— 错题本（408） · 408 做题总结"
image: /covers/npee-wq408.webp
category: 考研
series: NPEE
seriesOrder: 8.16
tags:
  - 总结
track: "错题本"
subject: "408 错题本"
unlisted: true
draft: false
---
## 408 2023 真题 2 刷

- 完成时间：20261119
- 分数为 147
- 第 7 题 -2，低级错误，未辨析清楚 B 树和 B+ 树的区别
- 第 44 题 -1，没分析清楚题目问的是什么。

![1](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCnpq_fdAio9mWOzH2SxfCJULn0KnnQACJBdrG1aE8FfGaxkk-4YlygEAAwIAA3cAAz0E)

本题应该选 D。

很显然，对于线性表而言，查找，插入和删除平均时间复杂度都是 O(n)。

对于链表而言，如果有尾节点或者特定的结点作为插入的前缀，那么插入和删除的平均时间复杂度是 O(1)

对于查找，二者都是 O(n)

![2](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCntq_ffFi7BhsZ9oZ9VHbKDzKfkmQgACJRdrG1aE8FcnSwvdNzPF6wEAAwIAA3cAAz0E)

本题应该选 C。

纯模拟题，考场上碰到这类题一定要回头检查的题型。

![3](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCnxq_ff-vtxtZ2u3Q9o2B2fCZWrlkgACJhdrG1aE8FfsCkHAf7FLPgEAAwIAA3cAAz0E)

本题应该选 A。

显然，对于三元组而言，只需要保存 M 的数值，M 在第几行，M 在第几列即可，和 M 中包含非零元素的行列数无关。

![4](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCn1q_fg6IpXE46IeO1saiGhy9SnaegACJxdrG1aE8FfUy5WnImmFBgEAAwIAA3cAAz0E)

本题应该选 B。

首先计算 WPL，WPL 就是加权路径，也就是 90，权值总和是 36，也就是 90/36=2.5。

顺带复习一下加权平均周转时间。

假设 0 时刻甲和乙都要打饭，甲需要 1min，乙需要 10min，乙的优先级比甲高。

普通周转时间即 10+11=21

平均周转时间即 21/2=10.5

带权周转时间即周转时间/运行时间之和，即 10/10+11/1=12

带权平均周转时间也就是 12/2=6

这个除以多少是按人头数算，而 WPL 那个是按照权值之和算。

![5](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCqFq_ht1HvlPTSl3oqg2Sldw6NjSAAN8F2sbVoTwVzqVt38IrjgoAQADAgADdwADPQQ)

本题应该选 A。

后序遍历如果是 f,d,b,e,c,a，那么也就是说，a 是填在根的，所以 C 和 D 直接排除。

将后序遍历填入树，很显然是 A 正确。

![6](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCqBq_hs9cwABXfoh9opnr6mi1Z8cyIoAAnsXaxtWhPBX58mguCCv2dgBAAMCAAN3AAM9BA)

本题应该选 B。

单源 BFS 路径查找！

![7](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCp9q_hani_WaNRArvKB8u5VP0VC7rQACehdrG1aE8FewTqCtOeYDVAEAAwIAA3cAAz0E)

~~本题应该选 D。~~

对于 1 显然正确，对于 2，B 树的叶节点指的是空的那一层，所以一定会有变化。

对于 3，这是 B+ 树的性质，~~对于 4 是正确的。~~

订：本题应该选 B。对于 D，新插入的关键字当然不一定在叶节点，这也是 B+ 树的性质，属于低级错误了。

![8](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCp5q_hZ33E3Y0bPTuXMQKwHLs7mziAACeRdrG1aE8FecBYmqbTcPXgEAAwIAA3cAAz0E)

本题应该选 B。

log2 601 向上取整，很显然是 10。

![9](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCp1q_hYPddXvLoGYr1edVWk9qEDqqwACeBdrG1aE8FcEECP3E35W2AEAAwIAA3cAAz0E)

本题应该选 C。

2022->2026, 2026%5=1

12->16, 16%5=1

25->29, 29%5=4

删除了关键字后，其占位不变。也就是说，最后应该是：

1+3+2+1+2=9, 9/5=1.8.

![10](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCpxq_hWqaPWkApadlLaWq73iU2eaogACdxdrG1aE8Fd9dwqhtyHWeQEAAwIAA3cAAz0E)

本题应该选 C。

属于背书题，1,3,4 不稳定。

![11](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCn5q_fiLRYMdxtl17l-Q_iCc_GjyewACKBdrG1aE8FfpvhJvHh-m_AEAAwIAA3cAAz0E)

本题应该选 D。

枢轴在执行完一趟排序后，最终应该是左侧只有比自己小的数，右侧只有比自己大的数（暂时不考虑等于的情况）。

所以，对于 A 而言，显然 68 比他大；对于 B 而言，70 的右侧有 23，舍去；对于 C 而言，80 的右侧有 77，舍去。

![12](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCn9q_fnbiCfSgPYv-q4rPYckPFrGRAACKRdrG1aE8Ff5NrYhrzmBdwEAAwIAA3cAAz0E)

本题应该选 C。

f=1.5GHz. N=5✖️10^5.

指令执行速度即 1.5G/1.2=1.25GIPS

总共执行指令所花费的时钟周期是 5✖️1.2✖️10^5=6✖️10^5，也就是说执行时间为 6✖️10^5/1.5G=4✖️10^-4=0.4ms。

综上所述，应该选 C。

![13](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCoBq_ftqiKRU9CkS5p_EHzQK2O1eSAACKxdrG1aE8FdkmMkZhT4j4gEAAwIAA3cAAz0E)

本题应该选 A。

x=-8190，short 是 16 位。-8190=-8192+2=-2^13+2=1110,0000,0000,0010B=E002H，也就是 A。

![14](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCoFq_fwMgkV_9su8y8SKTqbExYy1hwACMhdrG1aE8FfFgXBPnl6ipgEAAwIAA3cAAz0E)

本题应该选 A。

8020,0000H=1｜000,0000,0｜010,0000,0000,0000,0000,0000B.

观察符号位，显然是负数。

观察阶码，显然本题是非规格小数，加上尾数，也就是：

-0.01✖️2^-126=-1✖️2^-128，也就是选 A

![15](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCoJq_f33MTF8FUbxnrTUZevJFbeYMwACNBdrG1aE8Fex-mMFcZMbiwEAAwIAA3cAAz0E)

本题应该选 C。

30 根地址线，要求划分为 3:1，也就是说前 2 根地址线将作为地址，由于 ROM 在高位，所以很明显可以看出答案是 C。

![16](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCoNq_f5oux5g4Sg13dWt5GQp9mHLtAACNRdrG1aE8FdTyfBl4HQUrQEAAwIAA3cAAz0E)

本题应该选 B。

x-y 得到的 OF 和 CF 是干扰项（也就是说出现这个和答案选不选得出来完全无关）

首先考虑 OF，由于 x 和 y 都是 int 类型，所以 x-y 在数值上是 30。30 肯定在 int 的表示范围之内，所以 OF 应该是 0。

对于 CF 而言，首先对 y 进行转义，-20 也就是 2^32-20。而 10 减去一个非常大的数，当然不够减，所以 CF=1。

![17](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCoRq_f-GNeUwa_txXn5KFiLPgCIe3wACOBdrG1aE8FdyJTzYowiyMgEAAwIAA3cAAz0E)

本题应该选 A。

本题和 2010 年的某道题是同源题。

![18](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCoVq_f-tG0RMcIH8tyKCZCmeEjgOuwACORdrG1aE8FeUP-076uP3_AEAAwIAA3cAAz0E)

本题应该选 B。

从这个角度理解很好理解：谁不在意下一个时序状态，也就是不留记忆。

![19](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCoZq_gFe2lDo4n6hY7pFPq3VkD0WIQACOhdrG1aE8FeEe4R5cIXR2gEAAwIAA3cAAz0E)

本题应该选 C。

对于 I1 和 I2，由于采用旁路转发技术，所以可以避免。

对于 I2 和 I3，是 load-use，所以 I3 被阻塞。

对于 I3 和 I4，由于 I3 是 beg，所以要硬件阻塞，所以 I4 被阻塞。

![20](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCptq_hENJt4DCP7VJq0xg0e-Afa8lwACdRdrG1aE8FcuZRh8tGgwegEAAwIAA3cAAz0E)

本题应该选 D。

主存块大小为 32B，也就是说，32B/64bit=32B/8B=4，也就是总共是 4 个块。

准备一个块需要 6ns，也就是 24ns 打底。

由于不支持突发传送方式，所以总共要传 8 个信号。

![21](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCppq_hBHDbGIoeY0ZCB3GZN9xJfLpgACdBdrG1aE8Fd45uHNGokBZgEAAwIAA3kAAz0E)

本题应该选 D。

AB 显然都是正确说法。

对于 C，开中断的情况下自然一检测到就进行中断（以前有一次错了的误解应该在于应该在一条指令结束后检测中断所以不应该检测中断就中断响应，很显然，检测中断的前提是一条指令执行完毕）。

对于 D，外部设备不会有能力向 CPU 发送中断结束信号。

![22](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCplq_gzVGL0qMO58JmBGnpOWjjSSrgACcxdrG1aE8Ffdsj_59SG7DQEAAwIAA3kAAz0E)

本题应该选 C。

在 DMA 方式下，传送程序由 DMA 自己执行，只有齐了才是 CPU 动手。

![23](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCphq_gyv87RvWWr5MHrVlrix_8UhOAACchdrG1aE8FcmQyioHMfMjwEAAwIAA3cAAz0E)

本题应该选 D。

看到 1 直接排除，微内核的性能会差，因为要频繁的变态。

![24](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCpdq_gyZNdjqcqyB8grFxmE0VXpwqQACcRdrG1aE8Fd-D-EGw_V6DgEAAwIAA3cAAz0E)

本题应该选 A。

![25](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCpZq_gxFURlpCvkmd0D8x4DzWc40zAACcBdrG1aE8Fch01yBmQFZ_QEAAwIAA3cAAz0E)

本题应该选 C。

16GB/4KB=2^22 个页表，也就是 2^22/8=512KB。

![26](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCpVq_gliqxHOFahKRmB2hRY9BB86xgACShdrG1aE8Fe1w72hO_FQsAEAAwIAA3cAAz0E)

本题应该选 D。

注意措辞，下列操作完成时。

进程阻塞完成时，要将之调入就绪队列，此时依旧是内核态。

执行完 CPU 调度后，注意，CPU 调度本身是由谁执行的，是操作系统，那么操作系统本身肯定不会因为执行完本次 CPU 调度就变为用户态。

其实对于 C 同理。

本题 ABC 其实都是在讲类似的事情。

![27](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCpRq_gjBQZTwGX-8nxiiLxmbCL6vBgACSRdrG1aE8FdBFb1u1AyrtAEAAwIAA3cAAz0E)

本题应该选 C。

执行态变为就绪态。

如果是键盘输入，可能会从执行态变为阻塞态，阻塞态变为就绪态。

如果是缺页异常，trap 之后也是进入阻塞态。

对于 D 也是进入阻塞态。

![28](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCpNq_gh-vTlENwvQr_n4sCmb3a0V8QACSBdrG1aE8Fdj9vZkvmzetQEAAwIAA3cAAz0E)

本题应该选 D。

对于 ABC 是显然正确的表述，对于 D，虚拟地址的大小和内存，硬盘无关，纯粹是自己设置的。

![29](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCpJq_gdg56lT27xe1YsSnpCZCZN5_QACRxdrG1aE8Ffdab_XCZxmgwEAAwIAA3cAAz0E)

本题应该选 B。

采用纯模拟的办法，其实更准确的来讲应该是绘制时序图。

P1 进入队列之后，过了 20ms 要让给 P2，P2 执行 10ms 之后要让给 P3，P3 执行 13ms 之后，P2 重新开始执行，最后才是回到 P1。

所以，P3 的周转时间是 13ms，P2 的周转时间是 42+13=55ms，P1 的周转时间是 60+42+13=115ms

13+55+115=183，183/3=61ms。

![30](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCpFq_gZG8MEYUsMWMX1Oa-u48kjgDgACRhdrG1aE8FcnMEO_Ofkp6gEAAwIAA3cAAz0E)

本题应该选 C。

页号是逻辑的，页框号是物理的。

![31](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCpBq_gXfbYzoExx7Uwi9kESKhEyl2gACRRdrG1aE8FeOK2_xb68HLwEAAwIAA3cAAz0E)

本题应该选 B。

注意题设说的是 F 仅被 P 打开并访问，所以可以排除 D。

对于 C 和 A，一个是删磁盘上的存在，一个是删目录，自然错误。

![32](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCo9q_gUuU2EhvivmrX4_pz63DjhekgACRBdrG1aE8Fc4EYsuftlKmAEAAwIAA3cAAz0E)

本题应该选 D。

其实没什么好说的。

![33](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCo5q_gSS_VCRxzkTjxszY2miU1KuTgACQxdrG1aE8FeofgWbykACrQEAAwIAA3cAAz0E)

本题应该选 D。

一组 1000✖️8/100=80ns，由于 1MB/1000B=1000 组，又由于是 2 段链路，所以应该是 1001✖️80=80.08ms。

又由于时延带宽积是 1000bits，也就意味着单向传播时延应该是 1000/100=10us。由于 H1 发送一次，R 发送一次，所以总共消耗时延 20us。

最终也就是 80.10ms。

![34](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCo1q_gRaKb8NWUAueH5O7zLC35lR2wACQhdrG1aE8Fc7zXaHS7-TDQEAAwIAA3cAAz0E)

本题应该选 C。

48/2=24，24/4=6，所以应该选 C。

![35](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCoxq_gOf_SNRYa4bVc4Xpah80TU0xAACQRdrG1aE8FcStYOnbDdTPAEAAwIAA3cAAz0E)

本题应该选 B。

对于停止等待协议，最多可以发送 1

对于 GBN 协议，最多可以发送 7

对于 SR 协议，最多可以发送 4

所以，U1<=U3<=U2，也就是 B。

![36](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCotq_gNb296GwCeHejqrrtInsEIDSQACQBdrG1aE8FekUMbPnbOD7QEAAwIAA3cAAz0E)

本题应该选 C。

由于连续发生了 4 次冲突，窗口为 0-(2^4)-1，也就是 0-15。

所以，15✖️51.2=768，也就是 C。

![37](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCopq_gLSfacbC_4y8jdM__L-cARJ9gACPxdrG1aE8Ff6RNzGE1Qb0wEAAwIAA3cAAz0E)

本题应该选 D。

由生成多项式可得式子为 10011（其实题目给了）。

1,0111,1100 对 10011 模二除法，也就是：

10111 异或 10011=00100

下去也就是 10011 异或 10011 = 00000

![38](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACColq_gJDi_B9VHL7gJNm-0gCy-UthQACPhdrG1aE8FeythWwIQKtfAEAAwIAA3cAAz0E)

本题应该选 A。

由于实现了 NAT 功能，所以经 R2 转发，IP 源目的地职应该是 R2 的另一个 IP 地址。由于 R1 和 R2 的链路上采用的是 /30，所以对于 34=32+2=0010,0010B，也就是另一个值是 33。所以本题应该选 A。

![39](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCohq_gGhekVqMVl2x_Hx70r3PVJO6QACPBdrG1aE8FeQT1l8GyOzdwEAAwIAA3cAAz0E)

本题应该选 B。

由于子网掩码是 20，所以前 20 位是 1，也就是说和第三个数有关。

84=64+16+4=0101|0100B，所以也就是说范围是 80-95，也就是选 B。

![40](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCodq_gFvVPW6k7KeGtpJWlTzvn5qHgACOxdrG1aE8FeloDodt_Wc7wEAAwIAA3cAAz0E)

本题应该选 D。

对于 1，应该是 2^96 倍。

对于 2，IPv6 首部长度不变。

![41](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCqJq_iIONTkvW1ffJ8c8phjLZd2CWgACfRdrG1aE8Fc_G8acyKtfrgEAAwIAA3cAAz0E)

解：

(1)

1. 图的入度即邻接矩阵列之和，出度即行之和
2. 对于每个顶点，分别遍历其行，列，计算器出度，入度
3. 比较出度和入度，如果出度 > 入度，那么输出该顶点并且计数器 +1
4. 遍历完后返回 K 值

(2)

```cpp

typedef struct{
  int numVertices, numEdges;
  char VerticesList[MAXV];
  int Edge[MAXV][MAXV];
}

int printVertices(MGraph G){
  int K=0;
  for(int i=0;i<G.numVertices;i++){
    int outdegree=0,indegree=0;
    for(int j=0;j<G.numVertices;j++){
      indegree+=G.Edge[j][i];
      outdegree+=G.Edge[i][j];
    }
    if (outdegree>indegree){
      printf("%c\n",G.VerticesList[i]);
      K+=1;
    }
  }
  return K;
}

```

![42](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCqNq_iPeYAiYRWjZ8HtKW6k1zAayjQACgBdrG1aE8FeuuZbC1ZsmLwEAAwIAA3cAAz0E)

解：

(1)

m=4 时，很显然一开始的候选值是：

51, 94, 37, 92

输出最小值 37，读入 14（14 < 37，不参与本轮）：
51, 94, 92, (14)  —— 本轮已输出：37

输出最小值 51，读入 63（63 > 51，参与本轮）：
63, 94, 92, (14)  —— 本轮已输出：37, 51

输出最小值 63，读入 15（15 < 63，不参与本轮）：
(15), 94, 92, (14)  —— 本轮已输出：37, 51, 63

输出最小值 92，读入 99（99 > 92，参与本轮）：
(15), 94, 99, (14)  —— 本轮已输出：37, 51, 63, 92

输出最小值 94，读入 48（48 < 94，不参与本轮）：
(15), (48), 99, (14)  —— 本轮已输出：37, 51, 63, 92, 94

输出最小值 99，读入 56（56 < 99，不参与本轮）：
(15), (48), (56), (14)  —— 本轮已输出：37, 51, 63, 92, 94, 99

此时工作区中 4 个数全为下一轮元素，**第一个初始归并段结束**，结果为：
**37, 51, 63, 92, 94, 99**

接下来开启**第二个初始归并段**（15, 48, 56, 14 全部激活参与本轮）：

输出最小值 14，读入 23（23 > 14，参与本轮）：
15, 48, 56, 23  —— 本轮已输出：14

输出最小值 15，读入 60（60 > 15，参与本轮）：
60, 48, 56, 23  —— 本轮已输出：14, 15

输出最小值 23，读入 31（31 > 23，参与本轮）：
60, 48, 56, 31  —— 本轮已输出：14, 15, 23

输出最小值 31，读入 17（17 < 31，不参与本轮）：
60, 48, 56, (17)  —— 本轮已输出：14, 15, 23, 31

输出最小值 48，读入 43（43 < 48，不参与本轮）：
60, (43), 56, (17)  —— 本轮已输出：14, 15, 23, 31, 48

输出最小值 56，读入 8（8 < 56，不参与本轮）：
60, (43), (8), (17)  —— 本轮已输出：14, 15, 23, 31, 48, 56

输出最小值 60（输入序列已全部读完，无新元素读入）：
(43), (8), (17)  —— 本轮已输出：14, 15, 23, 31, 48, 56, 60

此时工作区剩余 3 个数全为下一轮元素，**第二个初始归并段结束**，结果为：
**14, 15, 23, 31, 48, 56, 60**

最后开启**第三个初始归并段**（激活工作区剩余的 43, 8, 17，依次输出最小值）：
**8, 17, 43**

最终生成的 3 个初始归并段为：

- 归并段 1:37, 51, 63, 92, 94, 99
- 归并段 2:14, 15, 23, 31, 48, 56, 60
- 归并段 3:8, 17, 43

(2)

最大值是 n

最小值是 m

![43](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCqRq_iSfgxArWuxo0ae2Un-dWk9YUgACgRdrG1aE8FdSVTmXFs6WnwEAAwIAA3cAAz0E)

注意题目里印错了，应该是 `a[24][64]`

解：

(1)

24✖️64✖️4=3✖️2^11=1,1000,0000,0000=1900H。由于页大小为 4KB，所以占 2 页。

对于数组 a 的访问，会发生 2 次缺页异常，页故障地址分别是：

0042,2000H 和 0042,3000H

(2)

没有时间局部性，因对于每一个 `a[i][j]`，都只访问一次。

(3)

由于驻村大小为 32B=2^5B，所以也就是 A4-A0 作为块内地址。

由于数据采用 4 路组相联，数据区大小为 8KB，8KB/32B=2^13/2^5=2^8，而 2^8/2^2=64=2^6，也就是 A10-A5 作为 cache 组号。

`a[1][0]` 的虚拟地址是 0042,2000H+64✖️4=0042,2100H。

cache 号也就是对后面展开，也就是 2100H=0010,0|001,000|0,0000B，所以也就是第 8 组。

(4)

由于 cache 块大小是 32B，32/4=8，也就是说一个 cache 可以装 8 个数据，所以也就是每访问 8 个数据缺失一次，也就是命中率为 1-1/8=87.5%。

如果采用列优先，由于总共有 64 组 cache，所以列优先的情况下，是缺失 24 次，命中 24✖️8=192 次，所以也就是 1-24/192=87.5%。

![44](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCq5rAAEG_I7A2zsT9k3EY2equaQ8n64AAkkVaxun9QABVJ8xPiGH0ooiAQADAgADdwADPQQ)

解：

(1)

0040,10AEH+0000,000BH=0040,10B9H

(2)

均为相对寻址。

0040,1079H+2H+09H=0040,1084H

(3)

~~变址寻址~~

订：立即数寻址，本题问的是原操作数，那么源操作数是什么，是 10，所以自然是立即数寻址。

`256*i`

小端

(4)

不会，因为在执行第一条指令的时候发生过缺页了，而第 19 条指令和第 1 条指令在同一页里。

![45](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCq1rAAECu6Thi96jtUkF37CRWk948noAAiUVaxun9QABVPx9IWhyGmOTAQADAgADdwADPQQ)

解：

(1)

1. if 改为 while
2. lock=TRUE 改为 lock=FALSE

(2)

不可以。

因为该操作不是原子的，不能保证两个变量值原子交换，从而导致并发线程同时进入缓冲区。

![46](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCqxq_-D3wKTm7w-4ngWTpxt2i1V8JAACGxdrG1aEAAFUekS2SFa1twQBAAMCAAN3AAM9BA)

解：

根据题目，本题的顺序应该是：

2-6-4-3-1-5

(1)

1 前一个是 3，后一个是 5

6 后一个是 4

(2)

2

1

(3)

3

(4)

阻塞态

内核态

![47](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCqtq_9-8l3vtKrWz6Q1UX6MOwAWRvgACGhdrG1aEAAFUaLcvjswHNlkBAAMCAAN3AAM9BA)

解：

(1)

控制连接持久。

数据连接非持久。

控制连接。

(2)

101

18102

(3)

本来是 1，相当于收到 2 个 ACK，也就是窗口 +2，所以也就是 3。

由于阈值是 4MSS，相当于收到 7 个 ACK，由于前 3 个 ACK 已经将窗口撑到 4，所以后 4 个 ACK 正好 +1，也就是 5。

(4)

建立数据连接需要 1RTT，发送 18000B 数据需要：

1+2+4+5+6=18，也就是 5RTT，总计 6RTT。

所以也就是 18000/(6✖️10)=300KB/s。

## 408 2024 真题 2 刷

- 完成时间：20261124
- 分数为 148
- 第 43 题第 5 问和 1 刷一样的错误，即把 imm 看成了 50H，并且需要注意符号扩展
- 第 44 题第 2 问最后一空，没找对分析角度。

![1](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCtxrAAEmjGJZvKGh1s_gT1m2MFH67xYAArMTaxun9QhUwLgukwkGOwwBAAMCAAN3AAM9BA)

本题应该选 D。

L->a->b->p->q->c，将 q 移动到 L 后。

![2](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCttrAAEmf7UqbiK_88W93C2jDLyGFFQAArITaxun9QhUQkKfQE_RurABAAMCAAN5AAM9BA)

本题应该选 A。模拟即可。

![3](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCtprAAEmGSnkTCb06rAUHIcRXzw6l3QAAq4Taxun9QhU14ZCmlUYUx4BAAMCAAN3AAM9BA)

本题应该选 A。

pvq 是相邻着的，绘图可知本题应该选 A。

![4](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCtlrAAEl_loy-yXfI4VZr6bbw14ubAoAAq0Taxun9QhUh4reYoqV9_EBAAMCAAN3AAM9BA)

本题应该选 B。

本题考查邻接多重表，主要是会看图。

![5](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCthrAAEl0osWiHpXGhhYlAv6Ftk0bcAAAqwTaxun9QhUKPevUd0hPKIBAAMCAAN5AAM9BA)

本题应该选 D，显然都不适合用折半查找。

![6](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCtZrAAElMs9ctp79NYXEh4rpAAHfJTjXAAK5FWsbp_UAAVRP6pfOqL6KBQEAAwIAA3cAAz0E)

本题应该选 A。如下图所示：

![6 解](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCtdrAAElwIVsw8aeNAUSAsZSbOUk4soAAqsTaxun9QhUQQhEBmkVsOYBAAMCAAN5AAM9BA)

![7](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCtVrAAElDJBWQotVLv4v20so3GEsrsUAArgVaxun9QABVEnBwD_ZVc0xAQADAgADdwADPQQ)

本题应该选 D，其实也没好说的。

![8](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCtRrAAEk7ettoTCzSSQE008vwb87FAsAArcVaxun9QABVJiW2twPV3XPAQADAgADdwADPQQ)

本题显然选 A。

![9](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCtJrAAEj9LxP4CLlcjkBwAh68QK7ZFMAArMVaxun9QABVMcax1ggRCHRAQADAgADdwADPQQ)

本题应该选 B，绘图如下：

![9 解](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCtNrAAEk232wz98l-ti8HjfJYEU318gAArUVaxun9QABVIz872vQYtiQAQADAgADeQADPQQ)

![10](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCtFrAAEjtKHErItE62ur9VF0Ybd5OrMAArEVaxun9QABVL9yiQPjnUr8AQADAgADdwADPQQ)

本题应该选 C。

首先比较第一组，也就是 3 和 7 比较，5 和 7 比较，归并为 3,5,7,9。接下来是 3 和 6 比较，5 和 6 比较，7 和 6 比较，所以最终应该是 C。

![11](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCtBrAAEjo95LF1DpIBLm-ufNOjCDw18AArAVaxun9QABVEyh1UKG2P7CAQADAgADdwADPQQ)

本题属于背书题，应该选 D。

![12](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCs9rAAEjNfH7VlzgCXN1x3so3-CWitsAAq8Vaxun9QABVHJhEwbfBTTcAQADAgADeAADPQQ)

本题应该选 B。

65536/2=32768，所以 32777=32768+9。

先截断，再扩展，也就是 B。

![13](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCs5rAAEjFxF055IPyNpIHiwy41qiltkAAq4Vaxun9QABVIyta7Z6j2cHAQADAgADeQADPQQ)

本题应该选 B。

显然应该是 2 和 3，对于 2，指的是对于 CISC 体系的微程序。

![14](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCs1rAAEi-JSQqhFGWJNeiqfSmzpoU94AAq0Vaxun9QABVO576Ilv7ZTSAQADAgADdwADPQQ)

本题应该选 C。

![15](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCsxrAAEiyx2OVfZaCe7IFhhV84mM7QkAAqwVaxun9QABVBWv9h9JgeUeAQADAgADdwADPQQ)

本题应该选 D，属于很常识性的问题。

![16](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCstrAAEiQDHDCgPsHCbbItz9hrkKscgAAqsVaxun9QABVGnHYuLDEsQjAQADAgADdwADPQQ)

本题应该选 D。

主存 - 外存层应该采用全相联的方法，也就是随便放。

![17](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCslrAAEgwDrUq091A_kEtgFdIgVBtnsAAqkVaxun9QABVBhQWWdIoJlYAQADAgADdwADPQQ)

本题应该选 C。

只需要考虑虚拟地址即可，也就是 32 位。由于页大小是 1KB，也就是后 10 位。由于 32 个表项，32/4=8 组，所以也就是 3 位，最终应该是 32-13=19 位。

![18](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCshrAAEghT8DNen0mls-hhqK6g7cGsYAAqgVaxun9QABVI9A8hrj-o7oAQADAgADdwADPQQ)

本题应该选 B。

MMU 是地址转换，地址转换自然和 Cache 无关。

![19](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCsdrAAEgXbkxJx-GBhPTayWtEDyLipEAAqcVaxun9QABVFE1xfdJ-QGMAQADAgADdwADPQQ)

本题应该选 C。

对于 C，load-use 无法通过旁路解决。

![20](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCsZrAAEgHMma2UBMGKvdSuYYE60DdsUAAqYVaxun9QABVFWGMa801bRhAQADAgADdwADPQQ)

本题应该选 B。

由于时钟频率是 420MHz，总线宽度是 64bit=8B。

由于每个时钟周期传送 2 个数据，所以极限情况，应该是 420✖️8✖️2=6720M，也就是 6.72GB/s

![21](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCsVrAAEf6pgi0jTarCBvl5Nzi4tGVhMAAqUVaxun9QABVJBBo2SOHN4HAQADAgADeQADPQQ)

本题因该选 A。

对于 A，中断屏蔽字用于确认处理优先级，响应优先级是硬件确认的，不可改变。

![22](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCsRrAAEfutxhhQ1fvsPUl1uBikh-9dAAAqMVaxun9QABVDNpjpfb9W2xAQADAgADdwADPQQ)

本题应该选 C。

DMA 和数据传送，自然是设备接口和主存之间自动搬运。

![23](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCsNrAAEflHO3gsnpqroeruYIqh_vzoIAAqIVaxun9QABVOJvjXoVTLNLAQADAgADeQADPQQ)

本题应该选 A。

对于 A，注意语态，发生时，发生时自然是用户态。

![24](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCsJrAAEfc11iX2_Ofc6muli787zusNkAAqEVaxun9QABVD-rIX-xHOcKAQADAgADeQADPQQ)

本题应该选 A。

除非特殊配置了级联终止，否则不会终止子进程。

![25](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCsFrAAEfT5jzdlwLQ2h8N5LS33z_grwAAp4Vaxun9QABVM-3N8lS87EZAQADAgADeQADPQQ)

本题应该选 D。

进程切换时，三个都要更新。

![26](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCsBrAAEfFLd6TCih_Fr3guhL0xOSmEsAAp0Vaxun9QABVKx-LFNKM2hXAQADAgADdwADPQQ)

本题应该选 A，位图法预先设置。

![27](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCr9rAAEe-o8RkxijV-3djyoqpoBIB-YAApwVaxun9QABVDkb7J6jech5AQADAgADeQADPQQ)

本题应该选 A，属于背书题。

![28](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCr5rAAEdu3dpNUJM_JjtHSYCEpqEiM8AApYVaxun9QABVM12eLMvmZkzAQADAgADdwADPQQ)

本题应该选 B。

属于背书题，线程没有自己的独立地址空间，文件也依托于进程。但是其有自己独立的栈。

所以，1 和 3 可以共享。

![29](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCr1rAAEdgg8OFY1GfJ8qwB80V4bKYjwAApUVaxun9QABVD4ymRrY__TKAQADAgADeQADPQQ)

本题应该选 A。

本题属于背书题，open 按名查找。

![30](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCrxrAAEdG_yV54AO_qSk4JXHwYEz0T8AAo4Vaxun9QABVAJfSdKSGmK2AQADAgADdwADPQQ)

本题应该选 C。

上处理机之后就直接是。

![31](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCrtrAAEc0JzaFyuEUgkImum5Oh3GHWAAAowVaxun9QABVMfdk1Lk-YR5AQADAgADeQADPQQ)

本题应该选 C。

属于是经典的那套东西。

![32](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCrprAAEbxrdRUcoIf_aaLs7tgctBiAcAAooVaxun9QABVPpH5-GTrks1AQADAgADdwADPQQ)

本题应该选 C。

对原题进行排序，也就是 0,110,120,160,200,210,300,399。

也就是说从 200 朝着磁道号小的移动，也就是 200-0-400-210，所以也就是 200+400+190=790。

![33](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCrlrAAEbpu7t9A7XHSIljLqtNg6BbkEAAogVaxun9QABVHxkS14Z66DGAQADAgADdwADPQQ)

本题应该选 B。其实没什么好说的。

![34](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCrhrAAEZ4hgFXMwxnzCiy4z2dp8F388AAoUVaxun9QABVJzOdoHVtOJIAQADAgADeQADPQQ)

本题应该选 C。

因为频分复用需要两个载波表示 0 和 1 之类的，比如说高的表示 1，低的表示 0。

ASK 是调幅。“幅移”改变的是载波的振幅（高度），而载波的频率和相位保持不变。比如有载波（振幅不为 $0$）代表 $1$，无载波（振幅为 $0$）代表 $0$，只需要 1 个固定频率的载波。

PSK 是调相。“相移”改变的是载波的初始相位，载波的频率和振幅都不变。例如用相位 $0^\circ$ 代表 $0$，相位 $180^\circ$ 代表 $1$，同样只需要 1 个固定频率的载波。

DPSK 是差分调相。它是 PSK 的改进版，依然是靠改变相位来传递信息（通过前后相邻码元之间的相对相位变化来表示 $0$ 或 $1$，比如相位跳变 $180^\circ$ 表示 $1$，相位不变表示 $0$），使用的也仍然是 1 个固定频率的载波。

![35](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCrdrAAEVWjxaJhGpMGBLuIrh3BCWVQYAAn0Vaxun9QABVL20y1OL41S5AQADAgADdwADPQQ)

本题应该选 D。

VLAN 也就是会搞成同一个网，也就是说接口 13-17，和接口 1-5 属于同一个，所以也就是 H4 可以包含 H1-H3 的，不会包含 H5-H7 的，也就是不会包含 D。

![36](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCrZrAAEU2NyuucMk337ZCQoKN7DlBr4AAnkVaxun9QABVGGQOb47K3jEAQADAgADdwADPQQ)

本题应该选 B。考察的是 RTS，CTS。

隐藏站 B 收到 AP 发送的 CTS，设置分配的时间应该是 SIFS+ 数据传输时间+SIFS+ACK。

数据传输时间是 1998B/54Mb=296us，所以 28✖️2+296+2=354。

![37](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCrVrAAETejvFKqXbW5_hg73xUEPnb_YAAncVaxun9QABVE1cWkjAnhWbAQADAgADdwADPQQ)

本题应该选 D。

下一个肯定是发 F4，然后超时后发 F1，也就是 D。

![38](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCrRrAAERoCcgiP-_5qojNzim4seahAsAAnEVaxun9QABVIaJGF5j0OZWAQADAgADdwADPQQ)

本题应该选 D。

一个 3000B 的报文，即 3000B/1000B=3 个段。建立连接 1RTT，捎带传输第一个数据 1RTT，传输再一块数据 1RTT，发送 fin，立刻回复 fin，1RTT，等待 2MSL。

所以最后应该是 4RTT+2MSL=60.04s。

![39](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCrNrAAERKHrYamV1yUIckkB_nNgPwjAAAm4Vaxun9QABVEl6ZnPxkVwpAQADAgADdwADPQQ)

本题应该选 C。

UDP 校验和是反码求和，需要回卷，最后是取反。

所以，1011,1001,1011,0110+0110,0101,1100,0101=0001,1111,0111,1100。

取反，也就是 C。

![40](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCrJrAAEQ4iSS4qH7DVsbvmiIYhbtn1gAAm0Vaxun9QABVPVaE6oE6PSAAQADAgADdwADPQQ)

本题应该选 D。

对于非持久 HTTP/1.0 协议，需要建立 1 次 TCP 拿到 index，然后建立 7 次 TCP 拿到图像，每次 TCP 需要 2 个 RTT，所以也就是 16 个 RTT。

![41](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCq9rAAEIQGS1FmuPoTqoJBK4iGuUMNAAAksVaxun9QABVOjA7pNSzBUWAQADAgADdwADPQQ)

解：

(1)

1. 采用拓扑排序的方法，设置一个队列 queue
2. 计算每个结点的入度
3. 如果队列里的值不唯一，那么说明拓扑排序不唯一
4. 遍历该点的入度，并释放与之相连的边，如果入度为 0，那么加入队列
5. 重复 3-4
6. 如果队尾的长度和 numVertives 相等，那么才说明拓扑排序存在

(2)

```c++
int uniquely(MGraph G){
    int queue[MAXV+1];
    int front=0,rear=0;
    
    int indegree[MAXV];
    for(int i=0;i<G.numVertices;i++){
        indegree[i]=0;
    }

    for(int i=0;i<G.numVertices;i++){
        for(int j=0;j<G.numVertices;j++){
            if(G.Edge[i][j]==1){
                indegree[j]++;
            }
        }
    }

    for(int i=0;i<G.numVertices;i++){
        if(indegree[i]==0){
            queue[rear++]=i;
        }
    }

    int flag=1;

    while(front<rear){
        if (rear-front>1){
            flag=0;
            break;
        }
        int u=queue[front++];
        for(int i=0;i<G.numVertices;i++){
            if(G.Edge[u][i]==1){
                indegree[i]--;
                if(indegree[i]==0){
                    queue[rear++]=i;
                }
            }
        }
    }
    if (rear!=G.numVertices){
        flag=0;
    }
    return flag;
}
```

![42](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCrBrAAEMOV2Vea8Jip4L3r2eQCLQCiAAAlMVaxun9QABVMG8_pCf2ClfAQADAgADdwADPQQ)

解：

(1)

原始数值：20,3,11,18,9,14,7

✖️3 后：60,9,33,54,27,42,21

%11 后：5,9,0,10,5,9,10

| 地址 | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 关键字 | 11 |  | 14 | 7 |  | 20 | 9 |  |  | 3 | 18 |

---

(2)

查找 14，比较序列应该是 3->18->14

(3)

查找 8，24%11=2，所以关键字比较序列应该是 14->7->9->11->空，最终位置是 7

可以注意，本题采用只有正增量的二次探测法。

![43 图](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCvVrBWC9637NAAHOOgyFrL3R7gjVMMcAAlYVaxtVzSlUKyXIWPV5cCUBAAMCAAN3AAM9BA)

![43 题](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCvZrBWZo8VtnnA7nLMlxms9r_njrXQACZBVrG1XNKVQIamtzNOfDsgEAAwIAA3cAAz0E)

解：

(1)

由于 7-11 总共有 5 位，所以 2^5=32

由于 M 字长为 32 位，所以通用寄存器宽度为 32 位，所以 shamt 是 5 位。

(2)

0

F=1FDB,9753H

OF=1

CF=1

根据 CF 判断是否溢出

(3)

逻辑左移与算术左移在数值上等价。

(4)

Ext=1

ALLctr=000

(5)

A040,A103H=1010,000|0,0100|,0000,1|010,｜0001,0|000,0011B

由于 31-25 位非全 0，所以是 lw 指令。

所以，本题 imm=A04H；rs1=01H；rd=02H

也就是 `R[02]<-M[R[01]+50H]。

FFFF,A2D0H+FFFF,FA04H=FFFF,9CD4H.

![44](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCvdrBWaSEw2X1zd1K9dVqf4N6Ss4WwACZhVrG1XNKVQjwmwSS2hJ2gEAAwIAA3cAAz0E)

解：

(1)

a 首地址：R3

i：R2

sum：R1

(2)

a[i] 地址为 0013,DFF0H+0000,020H=0013,E004H。

a[i] 机器数为：FFFF,ECDCH

sum 机器数为 0000,1332H+FFFF,ECDCH=0000,000EH

由页大小为 4KB，所以页号为 0013E。

~~1 页~~

订：

表中数据有 2 页，所以至少 2 页。

(3)

0021,2213H

slli r4, r2, 1

![45](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCvRrBVwh1EmpUMg-qgzT9lff0M8SJQACTxVrG1XNKVRW5ytx368t7QEAAwIAA3cAAz0E)

解：

(1)

页大小为 4MB=2^22B，所以页号为 32-22=10。

访问虚拟地址为 1234,5678H=0001,0010,00|11,0100,0101,0110,0111,1000B，即页号为 00,0100,1000B=048H，由于页表项大小为 4B，所以 048H✖️4=0001,0010,0000B=120H。

所以，该页表项虚拟地址为：B8C0,0000H+0000,0120H=B8C0,0120H；物理地址为：6540,0000H+0000,0120H=6540,0120H。

由于 BAB4,5678H=1011,1010,10|11,0100,0101,0110,0111,1000B，所以页框号为 10,1110,1010B=2EAH。

(2)

由 B8C0,0000H=1011,1000,11|00,0000,0000,0000,0000,0000B，得页号为 10,1110,0011B=2E3H。

由 2E3H✖️4=B8CH，所以虚拟地址为 B8C0,0000H+0000,0B8CH=B8C0,0B8CH。

由 6540,0000H=0110,0101,0100,0000,0000,0000,0000,0000B，得页框号为 01,1001,0101=195H。

![46](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCrFrAAEQw2K_fhbGL8SPW-r7IejDf_gAAmsVaxun9QABVEezYbuvjD4bAQADAgADdwADPQQ)

解：

(1)

是临界区。临界区指的是代码本身，P1 和 P2 都需要执行 C1，也就意味着需要互斥执行代码，所以属于临界区。

(2)

```c
semaphore S=0;
func P1(){
    C1;
    signal(S);
}
func P2(){
    wait(S);
    C2;
}
```

(3)

```c
semaphore S=1;
func P1(){
    wait(S);
    C3;
    signal(S);
}
func P2(){
    wait(S);
    C3;
    signal(S);
}
```

![47 图](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCvBrBVnl1wAB8T9GpjesG7baHLbKeuYAAkoVaxtVzSlUUjFAqzQ4kpoBAAMCAAN3AAM9BA)

![47 1-4](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCvJrBVvvh7ai3FV2bIBWDmnMTMup4QACTRVrG1XNKVTPejO6HdiCawEAAwIAA3cAAz0E)

解：

(1)

AS4 路由器规模可能超过 20 个，所以 AS4 应该选择 OSPF 协议。

(2)

16

(3)

分析 210.2.3.0/24，由单源路径查找可得，R11 和 R15 距离 R14 距离为 1，R12，R13，R16 距离 R14 距离为 2，所以 0 时刻的时候，R11 和 R15 得知信息，30 时刻，R12，R13 和 R16 得知信息，即需要 30s。

同理分析 210.2.4.0/24，由单元路径查找可得，R13，R15 距离为 1，R14，R12 距离为 2，R11 距离为 3，所以需要 60s。

(4)

eBGP

BGP 总共 4 类报文，打开，保活，通知，更新。通知的作用是差错报告与断连，本题应该是更新报文（更新的作用是动态交换路由信息）

iBGP

![47 5](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCvNrBVwFjMn4ZbK3N53GOYe3MF1l2wACThVrG1XNKVQd7v0b9S_TPQEAAwIAA3cAAz0E)

(5)

由热土豆路由算法可知，分别是 R11，R13

## 408 2025 真题 2 刷

- 完成时间：20261125
- 第 41 题：-3，问题不大

![1](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCvhrBWv2QXyn0-NNTG8CVC5x_bdufwACbBVrG1XNKVQoJE-H-s7c_gEAAwIAA3kAAz0E)

本题应该选 B。

1+2+...+sqrtn=(1+sqrtn)sqrtn/2，也就是 n 附近。

![2](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCvlrBW1YLxxubj_JaB9I42eD6o4EewACbxVrG1XNKVTZgLk-ZpFE-gEAAwIAA3cAAz0E)

这道题印刷有问题，不过也可以很轻松的选出来是 D。

![3](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCvprBW12-mqg1uAF5ObrEAABpdPCEWQAAnAVaxtVzSlUjOoS6j6dk_0BAAMCAAN3AAM9BA)

本题应该选 D，绘图法即可，不会很难。

![4](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCvtrBXWXM5xnlQRaODx-ksfZHpAFyQACgBVrG1XNKVTAFifNMkrvUAEAAwIAA3gAAz0E)

本题应该选 B。

对于 A，完全二叉树不是满二叉树，所以舍去。

对于 C，不妨设 n0+n1+n2=n1+2n2+1，可得 n0=n2+1，叶节点为 n0，而分支节点为 n1+n2。题设没说不存在 n1，所以 C 错误。

对于 D，根保存的是最后算的运算符。

![5](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCv1rBXZPa70daIefi0FeosJj2zU3ZQACgxVrG1XNKVS8UywPIk0mOwEAAwIAA3cAAz0E)

本题应该选 D，绘图即可。

（注意本题漏了一个数值，题错了，漏了一个 8）

![6](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCv5rBXaMx6DYNoB6EkW1xxPdBZgrywAChBVrG1XNKVS7seDQf_f_RAEAAwIAA3kAAz0E)

本题应该选 C。

对于 A，可以考虑环。

对于 B，可以考虑入度为 0 的点有多个

对于 D，BFS 只能算无权的。

本题应该选 C。

![7](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCyRrBq-jJJYRyifzojMqdSw3Y1BQXgAC0RZrGy-EOVT3pVULZ_sMYAEAAwIAA3cAAz0E)

本题应该选 C，背结论，即 根号 400=20

![8](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCyVrBq_DpTT5s4ldEKQQJXsGfNPwQgAC0hZrGy-EOVRYHe6MRePfsAEAAwIAA3kAAz0E)

本题属于模拟题，分类模拟即可，选 C

![9](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCyZrBq_YCmK6arPIINDycZiyQkMMRAAC0xZrGy-EOVSnY8KHdtV4ZQEAAwIAA3kAAz0E)

本题应该选 A。

![10](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCydrBq_mafWqEvoQ_RQyGQuQsLFr2wAC1BZrGy-EOVQMBvZJuSq0FwEAAwIAA3kAAz0E)

本题应该选 D，简单选择排序移动次数固定。

![11](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCyhrBq_5ryBW-rA2sIIT6bnxNKXKmgAC1xZrGy-EOVR59NNIr4LZqQEAAwIAA3cAAz0E)

本题应该选 A，确实没什么好讲的。

![12](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCylrBrAOuwi4SYq_Yg5BovqpnRhKxAAC2BZrGy-EOVQDeOsH-rAWdAEAAwIAA3cAAz0E)

本题应该选 D。先从 short 扩展成 int，再进行 unsigned 解释。

![13](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCyprBrAn5_quDe-N4OYe19yM_VUBXAAC2RZrGy-EOVQKJtBnoggdbQEAAwIAA3cAAz0E)

本题应该选 D，展开即可。

![14](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCxxrBYRUVMgo0VZd3iXyHTph1H4HOwACYhRrG1XNMVQ-29do66HEzwEAAwIAA3cAAz0E)

本题应该选 D。这类题最好的做法是转换成 10 进制做。

![15](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCxtrBYQu3cIpNT-0nqKZcoatIkRrpgACYRRrG1XNMVREE6Zt3IiFRQEAAwIAA3cAAz0E)

本题应该选 C，注意小端法和边界对齐。

![16](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCxprBYQdIYUUzyTUvXCb52l2M9pRCwACYBRrG1XNMVRmXgLRXw8gmAEAAwIAA3kAAz0E)

本题应该选 B，ACD 都是具体的硬件实现。

![17](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCxlrBYQN52K5Au3vmq98J1kC675wMAACXxRrG1XNMVQYgcBWagw7ZgEAAwIAA3gAAz0E)

本题应该选 C，属于背书题。

![18](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCxhrBYPYjeCBubYF7sURqeo5SFWlsAACXRRrG1XNMVQxbi9B0WAO0QEAAwIAA3kAAz0E)

本题应该选 B。

主要是辨析 B 和 C，对于 B，后者和前者当然是相关的；对于 C，以乘法指令为例，为什么单周期 CPU 不适合实现乘法器，就是因为乘法器要求的时间太长了。

![19](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCxZrBYHe7dMnDcJj2naaeVyenauHCQACVhRrG1XNMVRYUpNSv5KzNAEAAwIAA3kAAz0E)

本题应该选 A，通用寄存器组怎么可能包含 PC？

![20](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCxRrBYGgBo3Z8NseAAEBR1iHFsn59SoAAlQUaxtVzTFUUOMGyGM8G0EBAAMCAAN3AAM9BA)

本题应该选 A。

先不说坑了，前几天翻课本偶然看到了这个：

![20 课本](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCxVrBYHKtrmhhw6x_RQr9aHOhLNRvwACVRRrG1XNMVTAHAhOTiARHQEAAwIAA3cAAz0E)

也是神了。

![21](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCxNrBYGEViHxdf8j4MIbzNK82DKU8gACUxRrG1XNMVQpEnbVnNWSjwEAAwIAA3cAAz0E)

本题应该选 B。

这没什么好说的。

![22](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCxJrBYFf7aT0-TuCIuRLv27RL0mHagACUhRrG1XNMVRb0lreGOss7AEAAwIAA3kAAz0E)

本题应该选 A。

对于 D 有了新的理解，断点可以理解为和 trap 一类的东西。

![23](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCxFrBYFO0FzzqT9guW_PPyK3JwoYBwACURRrG1XNMVSxOOUVk2DqHQEAAwIAA3cAAz0E)

本题应该选 D，属于是中断相关。

![24](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCxBrBYE72P9zVFZc79kg6qH_y9RkGQACUBRrG1XNMVTXsUzlMCsnXAEAAwIAA3kAAz0E)

本题应该选 C，属于背书题。

![25](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCw9rBYDnL0knfwAB90A67kfnBz7rKLwAAk4UaxtVzTFULz_xc9gjnkYBAAMCAAN3AAM9BA)

本题应该选 C。

由于是高优先进程在队头，所以一进来就首先需要排序，也就是说入队是 n，出队是 1。

![26](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCw5rBYDYIBBpN2wywmgVwCiM6Rdy0QACTRRrG1XNMVReiU7np6rZQAEAAwIAA3cAAz0E)

本题应该选 B，对于 LRU 的题目，至少要算 3 次。

![27](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCw1rBYCly865F_BwFetAcL_NAAH2wrIAAkwUaxtVzTFUkEmxMViUbc4BAAMCAAN5AAM9BA)

本题应该选 D。

BC 排除，对于 A 来讲，代码段长太短了，考虑寻址方式，如果是要寻址一个数组对吧。

![28](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCwxrBYCGfCLpcH_3KwOn-6M26Nnr2QACSxRrG1XNMVRRwh3QlP6IxwEAAwIAA3kAAz0E)

本题应该选 C。

ABD 显然是错的。

![29](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCwtrBX3jiOIi8Mfhlz9GibhVb3QcIwACSBRrG1XNMVRTPyS9NzmNQQEAAwIAA3cAAz0E)

本题应该选 C。

注意身体，采用索引结点的方式，也就意味着具体的信息并不在索引节点，对于 C 属于具体信息。

![30](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCwprBX1TKscpc1bnmMzTWsiLXQs-BQACnxVrG1XNKVSimvXuwpZjCAEAAwIAA3cAAz0E)

本题应该选 A。

对于 1，既然映射了，那么自然是可以通信

对于 2，如果大家都在内存通信，自然不是页面到磁盘块

3,4 对比，自然 3 是对的。

![31](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCwlrBXpPPGn36TJc8IpKGTcWpr8csgAClhVrG1XNKVSti1EWnBrlwgEAAwIAA3kAAz0E)

本题应该选 C。

对于 A，显然是错误的，目录只能是自己知道。

对于 B，系统的文件打开表，只能知道文件的使用情况。

对于 C，FAT 可以理解为 FAT32 文件系统，自然是可以知道外存空闲空间。

对于 D，FCB 是对当前文件的控制。

![32](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCwhrBXoVpn07svLtYMjDZKH8h-HolgAClRVrG1XNKVSnDuskiJnHxwEAAwIAA3kAAz0E)

本题应该选 B。

温彻斯特硬盘即磁盘，磁盘需要实现 AC，SSD 需要实现 D，B 则是共同需要实现的。

![33](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCwdrBXn-BxycUkhUhoa-5CpGJ7mUvAAClBVrG1XNKVT1Lo0ljga8kwEAAwIAA3cAAz0E)

本题也是不想算了，选 B。

![34](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCwZrBXnAKcQ0m9td4vHZ5aas2YMRLQACkxVrG1XNKVTfx6LX9ql5lwEAAwIAA3cAAz0E)

本题应该选 C。

根据码距公式：l>=c+d+1，其中 c>=d，由于 l=4，所以 c 最大为 3，l 最大为 1

![35](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCwVrBXmDzRXXBNsHPjGmaSoTcF6LogACkhVrG1XNKVSBwi43LaaptQEAAwIAA3cAAz0E)

本题应该选 C。

题目缺了，是 10BaseT。10BaseT 是 51.2us，连续 11 次冲突，应该是最多 10 次，所以是 1023，也就是 1023✖️51.2=52377.6，也就是 C。

![36](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCwRrBXlf5pA0LIpmvStQtDE54hStpwACkRVrG1XNKVSKdhwB3W4OwQEAAwIAA3cAAz0E)

本题应该选 C，属于背书题，。DHCP 服务相关。

![37](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCwNrBXkvTIIsG7ynFu5emDWf7jjhXAACkBVrG1XNKVRx0lH5bRjBNgEAAwIAA3cAAz0E)

本题应该选 B。

NAT 运行，UDP 首部显然会修改的是源端口和校验和，也就是 B。

![38](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCwJrBXiMNrhSQ0pK5orHhXr-1TlEyQACjxVrG1XNKVQwRh7DTBMHwAEAAwIAA3cAAz0E)

本题应该选 A，这道题分析很多次了，不想分析了。

![39](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCwFrBXhoTVe5-Gu_GPfGbNtHHE2SHQACjhVrG1XNKVS67NMQtqRW4wEAAwIAA3cAAz0E)

本题应该选 B。

UDP 不需要连接，TCP 需要连接。

![40](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCwABawV4J4meH5l_KDq572rvIgIdpFwAAo0VaxtVzSlULdQcbsedMbgBAAMCAAN3AAM9BA)

本题应该选 B。

POP3 协议指的是从邮件服务拉邮件，所以 1 和 4 是对的，也就是选 B。

对于 2 和 3 是 STMP 协议做的事情。

![41](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCv9rBXbP1a04NkmkI1XrKHp1WVDNzwAChRVrG1XNKVSSTja6dbxH4gEAAwIAA3cAAz0E)

解：

(1)

(2)

```c++
void calMulMax(int A[],int res[],int n){
    for(int i=0;i<n;i++){
        int currmax=A[i]*A[i];
        for(int j=i+1;j<n;j++){
            int curr=A[i]*A[j];
            if(curr>currmax){
                currmax=curr;
            }
        }
        res[i]=currmax;
    }
}
```

(3)

![42](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCx1rBYR2FR5rbrVVYILYMuAem2iFAANjFGsbVc0xVPBk_rBzgDWtAQADAgADdwADPQQ)

这张图本身很猎奇，所以换张图如下：

![42 图](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCx5rBYTh1HmkyqYUv5ffWZv3xy2jaQACZBRrG1XNMVQs3Cz4mlJSagEAAwIAA3kAAz0E)

这道题等三刷大题的时候再看了，并不难，主要是很恶心。

![43](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCx9rBYWBlJeCbSlK-xOIXCXXDn-EpgACZRRrG1XNMVQZPNHOHNSwQgEAAwIAA3cAAz0E)

![44](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCyFrBYXMtpkuGplf6SNpjy8oTTNbCQACZhRrG1XNMVTGsoAk5z65dQEAAwIAA3cAAz0E)

解：

(1)

R 中一开始是 0xffff,ffff

Q 中一开始是 0x8765,4321

Y 中一开始是 0x0000,00ff（注意，其实 32 位有符号数）

控制逻辑部件

2 种，加法和减法

(2)

除零异常，此时 d[i] 随意，x 为 0x0000,0000。

溢出异常，此时 d[i] 为 0x8000,0000，x 为 0xFFFF,FFFF。

CPU 需要完成将断点和程序状态保存到特定寄存器中，然后关中断，最后跳到内核处理除法异常。

![45](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCyNrBqx4xkGXvykCAqRjV56WlH_CywACrhZrGy-EOVSVfDhMXRY2tAEAAwIAA3cAAz0E)

```c
semaphore empty = 3;    // 空闲坑位数量（最多允许同时存在 3 个未填土的树坑）
semaphore hole = 0;     // 已挖好、待种树的树坑数量
semaphore water = 0;    // 已填好土、待浇水的树苗数量
semaphore shovel = 1;   // 互斥信号量，控制对 1 把铁锹的互斥使用

void Jia() {                // 进程甲：挖树坑
    while (1) {
        wait(empty);        // 申请一个空坑位（若已有 3 个未填土的坑则阻塞等待）
        wait(shovel);       // 申请使用铁锹
        挖树坑;
        signal(shovel);     // 释放铁锹
        signal(hole);       // 已挖好的树坑数加 1，唤醒乙
    }
}

void Yi() {                 // 进程乙：放树苗并填土
    while (1) {
        wait(hole);         // 等待有挖好的树坑
        放树苗;
        wait(shovel);       // 申请使用铁锹
        填土;
        signal(shovel);     // 释放铁锹
        signal(empty);      // 树坑已填平，空坑位名额加 1（允许甲继续挖新坑）
        signal(water);      // 待浇水的树苗数加 1，唤醒丙
    }
}

void Bing() {               // 进程丙：浇水
    while (1) {
        wait(water);        // 等待有填好土的树苗
        浇水;
    }
}
```

再做一遍，才发现没想象中的那么难，而且对于树坑小于 3 的情况原来只是自己想多了。

![46](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCyJrBqvDES4Nk1SZ0iJm-NcopB4u7gACrRZrGy-EOVT7DlVGiTgXIQEAAwIAA3cAAz0E)

解：

(1)

内核区

阻塞态

(2)

只读代码区

scanf

printf

(3)

可读写数据区

用户栈

堆

这道题一刷出问题，很显然就是因为轻视。本身很简单就是了。
