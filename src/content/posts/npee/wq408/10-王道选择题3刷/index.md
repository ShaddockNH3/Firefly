---
title: 王道选择题 3 刷
published: 2026-10-01
description: "考研冲刺前的总结 —— 错题本（408） · 王道选择题 3 刷"
image: /covers/npee-wq408.webp
category: 考研
series: NPEE
seriesOrder: 8.10
tags:
  - 总结
track: "错题本"
subject: "408 错题本"
unlisted: true
draft: false
---

## 数据结构（选做）

只写了 6-8 章，前面的感觉没必要。

### DS 王道选择题 3 刷第 6 章

![6.1.17](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCjdq7xVRk2hY6_iqSSO5r6K3kZUYBgACXhZrGwnUeFfvs3zvz8xYiQEAAwIAA3gAAz0E)

这道题当然是对的，不过我突然发现了一个新的解法，那就是不再用作图法，而是用握手定理。

边的两倍=度之和。

> 20261208 按：前几天还刚重新分析了一下这道题。

![6.2.2](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCjhq7xqWgNPsqw-FzXy3bkFrltBBMgACYRZrGwnUeFfMrRmGM2WFTwEAAwIAA3gAAz0E)

有点猎奇了，语文阅读理解：

对角线上的意思不是对角线上方，而是对角线本身。

> 20261208 按：语文阅读理解。那就是完全图了。

#### DS 王道选择题 3 刷第 7 章

红黑树相关先跳了（17-22）

> 20261208 按：这就是推到最后看了。

![7.3.9](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCkdq8W06lUBkaLnKL3Hr0jjtb4b-ZQACGRNrG1ziiFeRaAbYdDuSlAEAAwIAA3gAAz0E)

卡特兰数，本题本质上在问具有 5 个结点的二叉树共有多少种不同的形态。

> 20261208 按：对，卡特兰数，刚复习了这个知识点，结果在王道模拟卷 1 就受挫了。

$$
 C_n = \frac{1}{n+1} \binom{2n}{n} = \frac{(2n)!}{(n+1)!n!}
$$

![7.3.26](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCkhq8W-Gza3dvH3mmhQJToZ72AhoSAACJxNrG1ziiFeS4CwF3w3xSAEAAwIAA3gAAz0E)

以下结论的遗忘。

对于平衡二叉树，则需要满足整棵树左子树和右子树高只差的绝对值小于等于 1 即可，可以注意最少结点的平衡二叉树公式，即变式的斐波那契数列。对于高为 h 的 AVL 树，和标准斐波那契数列的关系是 N(h)=F(h+2)-1。标准斐波那契数列是 0,1,1,2,3,5,8,13,21。例如对于高为 5 的平衡二叉树，其最小应该是 13-1 即 12 的高度。

> 20261208 按：但是，不能生搬硬套。这个在 2026 真题的第 8 题就吃亏了。

![7.3.31](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCklq8W-67Y02-8T2wprgWwABrsChlcMAAisTaxtc4ohX6AF38ydrAd0BAAMCAAN4AAM9BA)

没实质性分析 3，直接选。

以上两题都是真题，我觉得不应该。

> 20261208 按：2019 真题和 2014 真题吧，一个是 AVL 树，一个是平衡二叉树。这道题总之只有 A 是对的。

本章第 4 节，写着写着突然意识到——如果计算最高的话，根节点要额外按 1 算。对于 5 阶 B 树，假设结点数有 x，计算其最大的高。

这么算，除了根节点有 2 个孩子之外，其他结点都取 m/2 向上取整个孩子，记为 a 个孩子，而每个孩子至少有 a-1 个关键字。

也就是 1+2(a-1)+2a(a-1)+2a^2(a-1)+...

此外还需要辨析清楚关键字和结点的区别，以及——

![7.4.5](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCkZq8WT6ZHFb3ECH4Lr8DoiMAAG03OMAAvoSaxtc4ohXG8OdltTUTOYBAAMCAAN4AAM9BA)

叶结点的意思是空节点。

> 20261208 按：这个到不是错了，只是放在这里多分析一下。

#### DS 王道选择题 3 刷第 8 章

![8.3.10](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCkNq8ECoIYDxxl2rZSRkTeiRpYyGeAACSBVrG1zigFcl8McLCfvQEQEAAwIAA3gAAz0E)

![8.3.14](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCkFq8D8lKve7kFyRIfEhBLOB7JOM_wACRxVrG1zigFePByrbAqHA3QEAAwIAA3gAAz0E)

这两题放在一起讲。

对于快速排序最快的情形，是每次划分都划分成长度相近的情况，这个确实忘了。

> 20261208 按：噢，甚至在分析过这两题之后，后面还错了，又花了一阵子才搞明白。

![8.6.10](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCkRq8GGjtv7sGJnO866rMPMWS79wZQACwhVrG1zigFeMulYp9sDwMwEAAwIAA3gAAz0E)

本题没选出来（不过大概知道是 A，因为 A 的后半部分是对的。

折半插入排序每次比较次数是固定的，是 log2m，m 为已排序好的数的个数。

![8.7.10](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCkVq8G2UIUZFEau2hzSHTdqTJ7l0EgAC6BVrG1zigFfa92KIUn4OewEAAwIAA3gAAz0E)

本题属于有点想当然了，没仔细思考。

对于 2 我确实有点忘了，对于 4 我则没有分析。

> 20261208 按：关于败者树的分析，感觉还是要再背背啊，感觉这几年越来越爱出偏了。
>
> 1、2 和 3 是对的。对于 4 中间停止的情况即只要发现当前结点已经小于等于它的左右孩子，说明整棵子树都已经满足小顶堆的性质了，调整就会立刻在中间停止，根本不需要一直走到叶结点。
>
> 败者树（外部排序多路归并）：调整方向是从下往上（叶 → 根）；每上一层固定只需比较 1 次（只和父结点记录的败者比）；不能中途停止，必须一路走到根结点决出新冠军。
>
> 小顶堆（向下调整）：调整方向是从上往下（根 → 叶）；每下一层最多需要比较 2 次（左右孩子先比，再和父结点比）；可以中途停止，只要当前已经满足堆性质就立刻结束。

### 最后一轮错题 - DS

冷门知识点以及脑子抽。

## 计算机组成原理

![1.2.1](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADgmrEj6UhTW95zR3R1a_vfhAvfm0YAAIvE2sbxNooVn1uUe-rUhgxAQADAgADeAADPQQ)

本题错选为 B。完整的计算机系统=计算机硬件 + 计算机软件，计算机硬件=主机 + 外设，主机=CPU=运算器 + 控制器 + 存储器等

> 20261208 按：背书。

![1.3.18](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADg2rEj_iIDC-ahyBX49RZMmv5vApCAAIwE2sbxNooVsLIQI7irEOfAQADAgADeAADPQQ)

本题错选为 B，属于低级错误。P=10^15，仔细算，其实 B 和 C 是一个意思。

> 20261208 按：这个又错了应该是“引以为傲”的背答案错了。
>
> 相信笔，而不是相信自己的脑子。

### 计组王道选择题 3 刷第 2 章

![2.2.32](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADhGrEkEDbJuu885Oq_wYBz19F_LFtAAIxE2sbxNooVr3LLZet4gABiQEAAwIAA3gAAz0E)

本题错选为 A。错误原因在于没有注意到这是 int 型变量，所以就随便想了一个值去做。

> 20261208 按：滚木。错了 4 次了我记得这道题。

![2.3.13](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADhWrEkIJ9dXcnsvzLQGzn1lNGSiO9AAIzE2sbxNooVtrOucDNje-wAQADAgADeAADPQQ)

本题错选为 B。属于低级错误。这道题的意思是说对阶后的结果，也就是算 y 具体的 2 进制是多少。而我却以为是问 y 的前 8 位是多少，恰好 y 对出来是 2^6，所以就直接选了 A。

这道题应该是 6+127=133=128+5。

> 20261208 按：如题分析，这道题我就是因为这个错的。

![2.3.33](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADhmrEkbjw1Le1UWu4NKEc3Vn58hP3AAI0E2sbxNooVshi4aOGoZTRAQADAgADeAADPQQ)

这道题做的是对的，选 D，需要注意，左归和右归的意思是保持小数点不动而动数字。

> 20261103 安：这里还可以再深挖理解一下，尾数左移意味着阶码 -1。

![2.3.38](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADh2rEkejzb_BgCEFCjSuJDus_QgyJAAI1E2sbxNooVk48i8AEwoa0AQADAgADeAADPQQ)

错选为 D。本题错误原因在于没注意是 int，将之当成无符号数去算了。

> 20261208 按：滚木。

![2.3.42](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADiGrEkiQCacBENq0N5OiM8kh7L9OjAAI3E2sbxNooViK-SycUA0KpAQADAgADeAADPQQ)

这道题是背题惹的祸。注意非规格化浮点数的表示，非规格化浮点数是 0.f×2^-126，注意不是 -127。

> 20261208 按：滚木
>
> 其实写到这里就可以小总结一下了，这里的 3 刷是写在 2009-2022 真题结束后的。
>
> 当时写这个 3 刷其实是按任务写的，写的特别草率，就是扫过去扫过去做题，完全不像我几天前捣鼓出来的铅笔做题法那样小心谨慎。
>
> 我觉得也是因为这个，导致我 3 刷的正确率其实并没有特别高。
>
> 所以，小心谨慎和不要大意才是最重要的问题。

### 计组王道选择题 3 刷第 3 章

![3.2.16](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADiWrEkpiURky1sTvTiUs__vmQJkeZAAI4E2sbxNooVriAEaX_HNSDAQADAgADeAADPQQ)

本题错选为 D。Flash 可以在一些嵌入式当交换内存。

> 20261208 按：C 当然是对的。

![3.3.6](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADimrEkuQKUrsxp559Du6__qGwWEW7AAI5E2sbxNooVqaIeGz_UczIAQADAgADeAADPQQ)

本题错选为 C。属于背答案背错了。没再次分析导致的，这道题高位是 A0，低位是 A15，注意。

> 20261208 按：错了起码 4 次了，有点难绷。

![3.6.5](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADi2rEkytI29i6P83BfOswIDgZeBR1AAI6E2sbxNooVn9lHvABT2nQAQADAgADeAADPQQ)

本题错选为 C。地址映射应该是操作系统干的，而装入程序干的事把东西装进内存。

> 20261208 按：操作系统完成地址映射。

![3.6.11](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADjGrEk1qhXNBgkn0kOh09jCvzhgj0AAI8E2sbxNooVhHj8V1cb8qiAQADAgADeAADPQQ)

本题错选为 A。属于低级错误，快表即 TLB 应该在 CPU 里，我也不知道为啥我会把 D 叉了。

> 20261208 按：所以这些题究竟为什么会错，我也不知道。

![3.6.17](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADjWrEk51CgiQlqatNdapARJYWvd07AAI_E2sbxNooVgVuoR8eA4pKAQADAgADeAADPQQ)

本题错选为 D。主要是很阴，这道题的虚页号没有 H，注意。

> 20261208 按：滚木。

### 计组王道选择题 3 刷第 4 章

![4.1.2](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADjmrEk8iZuZc1rsn9ApffGRsNcZbmAAJAE2sbxNooVoLGosGxiRFdAQADAgADeAADPQQ)

本题错选为 D，属于背书问题。

> 20261208 按：ISA 相关问题，这道题应该选 A。关于这个，我觉得更主要应该去翻一下 2026 真题的 2 刷才对。

![4.2.7](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADj2rElAM1dV9qWsAtNbO4bBnRRrQLAAJBE2sbxNooVsUGWdLJBy2AAQADAgADeAADPQQ)

本题错选为 D，属于低级错误。对记号的理解脑子抽了。

变址寻址的寄存器编号 X，取出其数是 (X)，然后加上地址码之后是操作数地址的地址，所以再加一个括号。

如果是变址寻址本身的地址，就不需要加最外面的括号了。

> 20261208 按：滚木，脑子抽了。

![4.2.12](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADkGrElRYgvf9sxF9BwUME9Q6jnN8KAAJDE2sbxNooVm31VGVLHHAxAQADAgADeAADPQQ)

本题错选为 D。其实这道题也很阴，是按字编址，而不是按字节编址，所以这道题就是 +1，而不是 +2，所以也就是到 4000H+1H+6H=4007H。

> 20261208 按：按字编址。
>
> 铅笔做题法！

![4.2.28](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADkWrElWTId1IlUQjoCgb6IbrEz_12AAJFE2sbxNooVhpKLahXbakkAQADAgADeAADPQQ)

本题错选为 B，和第 7 题一样的脑抽问题，不多说了。

> 20261208 按：滚木。

![4.3.5](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADkmrElZ0VjfC6idK4jpwCZ4JTfTePAAJGE2sbxNooVoc_D9wlkUWPAQADAgADeAADPQQ)

本题错选为 D，属于低级错误。最后应该存到 eax 里。

> 20261208 按：滚木，也是纯读题问题。

### 计组王道选择题 3 刷第 5 章

![5.1.6](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADk2rEleFXQInagrPTyu29gZhc40dWAAJIE2sbxNooVqi0hPaq3r58AQADAgADeAADPQQ)

本题错选为 A。本题理解错题目意思，想成不透明了，看到 A 就直接选了 A。

> 20261208 按：滚木，读题问题，所以真的要好好执行铅笔做题法以及做完之后再扫一眼。
>
> 刷真题（真题当时也算 3 刷吧）选择题的时候，就完全没有错这么多，本质就是不认真和完全不放在心上。

![5.1.9](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADlGrEmfL9eO3NL1LGDtM5KF_B-v6MAAJfE2sbxNooVkFd55svB4l5AQADAgADeAADPQQ)

本题错选为 D。对于 C，需要考虑条件转移，条件转移不一定改为目标地址。

> 20261208 按：总是。这个 C 现在想起来，我感觉是改编自某年真题啊。

![5.1.14](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADlWrEmoVU53oF1a55Vz5cB7p_78_xAAJhE2sbxNooVj4vAymhW4PdAQADAgADeAADPQQ)

本题错选为 D。属于低级错误，通用寄存器是可以有很多功能，但是肯定是不可以代替 IR 的。

> 20261208 按：滚木，读题问题。

![5.1.24](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADlmrEm68BxMmRqAEK_TyyyV6eK2pnAAJlE2sbxNooVsocdR3UDjG3AQADAgADeAADPQQ)

本题错选为 C。可以考虑超长指令字的情况。

辨析一下位数与各种码之间的关系：

- 与机器字长相同：ALU，通用寄存器
- PC=总容量/IR=MAR

> 20261208 按：滚木。

![5.3.12](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADl2rEm9-9hzv9h9kwhHGumZmALt6kAAJmE2sbxNooViNd1rjARAAB6QEAAwIAA3gAAz0E)

第 12 题错选为 D。注意这里是单总线结构，想成单周期了。由于只有单个总线，所以显然数据冲突会很严重，但是逻辑控制并不复杂。

对于单周期的数据结构，控制逻辑就很复杂了。

> 20261208 按：混淆单周期单总线。

第 13 题错选为 B。背书题，属于低级错误。

> 20261208 按：滚木，这道题也是起码错 3 次了。

![5.4.3](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADmGrEnFkIfrLP1IBfyZkwEIoxMGN4AAJnE2sbxNooVnF6ML3Uq33FAQADAgADeAADPQQ)

本题错选为 B。注意题目描述，形成微程序**入口**地址的是什么。

> 20261208 按：微程序入口地址。

![5.4.19](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADmWrEnKflM2O7Cs0Ua6svjAnv8Hv_AAJrE2sbxNooVmKyoMk-uF2XAQADAgADeAADPQQ)

本题错选为 D。注意指令和微指令的区别。

> 20261208 按：读题。

![5.5.3](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADmmrEnPNdyMCzgbTzNCXaeehCJsuNAAJsE2sbxNooVnmYaGi_fzzaAQADAgADeAADPQQ)

本题错选为 A，属于背书题。访问主存的校验错误是终止，因为访问主存都错了，那后续就不可能继续运行下去了。

> 20261208 按：这个就属于是确实没准备全了。访问主存都失败了，那肯定直接得终止。

![5.5.8](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADm2rEnTeeNb-VLVQ_gMGiNQThh2s-AAJtE2sbxNooVqL_m4xOwkIvAQADAgADeAADPQQ)

本题错选为 A，属于低级错误。显然在中断响应的时候应该通过硬件实现。

> 20261208 按：这道题的 D 确实一下不容易发现错误。我刚刚读了一遍之后，也是读了几遍才意识到是错的。
>
> 还是觉得得划线做题。

![5.5.10](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADnGrEnYc1cd-dNVS3AQVp5JvtF8nLAAJyE2sbxNooVrhQJoD17q2BAQADAgADeAADPQQ)

本题错选为 B，属于低级错误。显然对于 D 而言，故障是返回到当前指令，陷阱是到下一条指令，终止是不回到原来的指令。

> 20261208 按：滚木。

![5.6.13](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADnWrEnczAFp-ZPxqGjEvsSbMCvn4aAAJ2E2sbxNooVvqAxUguV1aEAQADAgADeAADPQQ)

第 13 题错选为 A。因为没看见采用转发技术。

> 20261208 按：本质读题问题。

第 14 题错选为 B。即使是无条件转移指令，处理机也是笨笨的先执行原本的东西，其实就是流水线自动的 +1。

![5.6.25](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADnmrEnrM_Y3_2GYOEo0XrM5zIDFi9AAJ6E2sbxNooVlTVLsWpWbCQAQADAgADeAADPQQ)

本题错选为 D。流水功能段的意思是那一段，那一段并不会被缩短，超标量的方式是多个流水功能段时间并行上执行。

> 20261208 按：滚木。

![5.6.30](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADn2rEnxamDiVsq-jBdqg7OCcVhHZUAAJ7E2sbxNooVkAAAWtFhZIRdgEAAwIAA3gAAz0E)

本题错选为 A。因为 I2 访问 R2，所以 I3 要被阻塞。是要谁被阻塞，而不是看谁导致谁阻塞。

> 20261208 按：滚木。

![5.6.32](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADoGrEn3tk_ebhazCcSRd5KoWFB3V0AAJ-E2sbxNooVrjLG5byT03FAQADAgADeAADPQQ)

本题错选为 C。单周期 CPU 指的是单指令执行 CPU，所以要求所有指令的执行时间都小于等于那个时间执行最长的指令（因为每个时间段的长度得保持一致。

而对于 B，不只是要从前面考虑后面，也要从**后面考虑前面**。显然 cache 缺失率越大，导致 CPI 越大。

> 20261208 按：滚木。

![5.7.8](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADoWrEoIVxHqkNxx3ilFoFTCtE4fC_AAKBE2sbxNooVt7HAAHBKLbvewEAAwIAA3gAAz0E)

本题错选为 D。双核 CPU 是空间并行的计算。

此外，执行核心=运算核心。

总结一下这一整章比较冷的只是：

- SIMD 的应用有向量处理机
- MIMD 的应用有多计算机系统，多处理器系统
- 硬件多线程技术
  - 细颗粒度：每个时钟周期换一个线程（非真并行，非真硬件技术）
  - 粗颗粒度：高延迟的时候换一个线程（非真并行，非真硬件技术）
  - SMP 同时多线程：指令级/线程级并行

> 20261208 按：滚木

![多核处理器草图](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADomrEoWVtwNF2n2RL2rB1YU1INfKFAAKCE2sbxNooVuRZ0RtXR-DpAQADAgADeQADPQQ)

### 计组王道选择题 3 刷第 6 章

![6.1.16](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADo2rEoZWgLKrQc5WZqJIVJmN-n3G3AAKEE2sbxNooVj5f7qHDEoKlAQADAgADeAADPQQ)

本题错选为 C。这里的总线时钟频率就是时钟周期的倒数，所以由于一个总线周期传输 4B 的信息，一个总线周期占用 2 个时钟周期，所以一个时钟周期可以传输 2B 的信息，所以最后就是 2B×10M=20MB/s。

> 20261208 按：滚木。

![6.1.24](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADpGrEof3QQMKonJ7Jwi2eR5twm2FhAAKGE2sbxNooVib6Oqg2fLLmAQADAgADeAADPQQ)

本题错选为 A。这道题算的是理论最大的传输速率，不用考虑题目后续给的干扰条件。也就是说要跑满。

> 20261208 按：滚木。

![6.2.2](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADpWrEoiy4f5FWYGn2mr-DoqKoAAG--AAChxNrG8TaKFb_2TGD8qBJ5wEAAwIAA3gAAz0E)

本题错选为 B。可以采用同步方式，但是发挥不出来性能。

> 20261208 按：这个倒是值得注意。不过也是错过非常多次的东西。

![6.2.6](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADpmrEok36cLkbeBBCYjJYPj8mxULHAAKIE2sbxNooVkd7htglUniBAQADAgADeAADPQQ)

本题错选为 A。按需分配的意思是说通过握手信号争夺总线使用，而不应该从 CPU 角度考虑出发。对于 A，类似 DMA 操控。

> 20261208 按：滚木，1 刷就错了的东西。

![6.2.9](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADp2rEopcn2_eL9speUbK--qPQFDlEAAKJE2sbxNooVtL91uTEMdySAQADAgADeAADPQQ)

本题错选为 C。显然和 CPI 总线之间交流也不需要预约什么的。而打印机很慢。

> 20261208 按：滚木，我也不知道为什么会选错，我记得这也是某年真题改编。

### 计组王道选择题 3 刷第 7 章

![7.2.4](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADqGrEot1TXQGZVEUQyX2BJ2zlUT-NAAKME2sbxNooVm9HeonfCkStAQADAgADeAADPQQ)

本题错选为 A，属于低级错误。这道题属于背书题，IO 接口中的寄存器应该是控制寄存器，状态寄存器和数据缓冲寄存器（通用的）。对于地址寄存器是 DMA 独有的。

> 20261208 按：滚木，从 1 刷错到现在。

![7.2.6](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADqWrEozekCXzhKD63aAmda_mtQ6S3AAKNE2sbxNooVn_-IEDxttceAQADAgADeAADPQQ)

本题错选为 B。属于背书题，对于 B，IO 指令是机器指令的一类，例如 IN/OUT；而对于 D，得分为统一和独立编址讨论。

> 20261208 按：这道题倒是可以分析一下，D 肯定是错的，ABC 就算背书吧。

本题错选为 C，做这种题的时候需要画图，状态信息应该是 CPU -> 打印控制接口 -> 打印机，所以中断请求信号应该是 CPU 到打印控制接口的。

> 20261208 按：滚木啊！！！1 刷也是错的一模一样的玩意。不要凭感觉做题了！！！！

![7.3.15](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADq2rEo8nCn2mwDaLZ1cOs2qmGOPWEAAKQE2sbxNooVh848LIr9oQaAQADAgADeAADPQQ)

本题错选为 A。中断被分为中断响应周期和中断处理周期，对于前者是通过中断隐指令将允许中断触发器置零，对于后者才是通过关终端指令的。

> 20261208 按：滚木，1 刷就错的玩意。

![7.3.17](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADrGrEpBHThEEHm1hIvV6-9TtqyiK8AAKRE2sbxNooVq8DwM8c3RIbAQADAgADeAADPQQ)

本题错选为 B。这个属于重难点也是易错点：

对于 A，中断请求优先级由设备决定。

对于 B，CPU 对多个中断请求响应是由硬件决定的，也就是中断优先级。

对于 C，最开始执行的一定是根据中断优先级。

对于 D，考虑硬件 1>2>3，而中断屏蔽字为 2>1>3，三个同时来，先执行 1，1 在执行中断处理程序的时候会开中断，此时 2 可以打断 1......

响应优先级和中断优先级是两码事，改变的是中断优先级（也就是执行的时候谁可以打断谁），而不是响应优先级

> 20261208 按：滚木，1 刷就错的玩意。

![7.3.22](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADrWrEpZth1OGpt2c79GRALRws7lscAAKUE2sbxNooVnV0ix8KwawtAQADAgADeAADPQQ)

本题错选为 A。后处理的目的是通知 CPU 是否 OK，由操作系统决定是否传送下一块/改变进程状态/原来是否校验正确。

> 20261208 按：注意是数据传送，注意状态。这道题肯定是 C 是对的，至于我当时为什么选 A 了呢，我估计是当初直接看了 A 选 A 了。

![7.3.24](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADrmrEpeCcObB4W1UhkDSFtBaiuvYOAAKVE2sbxNooVllGnsH1bZJvAQADAgADeAADPQQ)

本题错选为 A，注意这里的表述是流水段。

> 20261208 按：滚木。

![7.3.47](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADr2rEpgORiNcQtiQ2v64YQ1O24EMBAAKXE2sbxNooVkDgOe7Q0ZSRAQADAgADeAADPQQ)

本题错选为 A。DMA 控制分成三种方式，停止 CPU 访问，周期挪用和交替访问。本题采用周期挪用的方式，所以 A 是对的，C 是错的，如果采用停止 CPU 访问的方式的话，那么 A 是错的，C 是对的。

> 20261208 按：滚木。

![7.3.50](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADsGrEplE7uOslj3RySs7BEzeNgZ1QAAKZE2sbxNooVlB-rlmFx9mKAQADAgADeAADPQQ)

本题错选为 C。时序理解问题。对于中断而言，CPU 在一条指令结束的时候才去检测中断，然后检测到这个中断了当处于开中断的时候就去执行，而不是 CPU 在指令执行过程中就在那里检测终端。对于 D，CPU 发给终端控制器信号。

> 20261208 按：滚木。

### 计组王道选择题 3 刷 - 总结

总的来讲，细节问题还是很多，理解问题比操作系统那块要大不少。

### 最后一轮错题 - 计组

越分析越觉得胆战心惊啊！我突然发现，最后的半个月做题，不就是这些问题吗？

大部分的读题不仔细，盲目自信，想当然瞎选，凭感觉选。但是看了答案又能马上反应过来答案是什么以及为什么。

对，原来做新题和做老题的问题是一模一样的啊！

感觉分析下来，就是全部都是滚木，全部都是会的知识点，只要铅笔做题，然后排除 2 选 1 之后也得思考另一项，选完之后再分析一遍，就行了。

这个问题最近才发现真是不应该啊，还是做 2026 真题的时候才发现的。也没网传的那么难，但是就是做不出来，那是不是就是我现在的状态？

其实，1 刷和 3 刷本质上已经没什么区别了，在现在这个阶段。现在最重要的就是——

1. 铅笔做题
2. 逐步划线圈起来
3. 逐个排除，如果一眼对，先圈起来然后其他也得看
4. 2 选 1，选了 1 个或者排除了 1 个，必须得再细细研究另一个选项
5. 选完选项之后，再读一遍题干和选项。

包括数学也得用这个方法。

所以，有实力发挥不出来很憋屈啊！本质是应试规范问题，解决了应试规范，势如破竹！

应试规范本来就是反人类，人的本性都是懒的。

但是最终的结果呢？又不看你的这个分析。

所以，最后的这些日子里，再好好过一遍应试规范。

## 操作系统

![1.2.20](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADMWrDa1vde90eW_N0IfEow2b25Uf7AAIpEmsbgF8gVv6TUDJ2B8ClAQADAgADeAADPQQ)

本题错选为 B，应该从极端情况思考，显然进程数如果特别多的话，可能会引发死锁等问题，而对于 B 而言，在早期的多道程序处理系统有应用。

> 20261208 按：滚木。

![1.3.3](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADMmrDbU4f7on8BywXrdXsnz5RM-NrAAIsEmsbgF8gVvtRIdpCWcULAQADAgADeAADPQQ)

错选为 A。4 是想多了，想成特殊情况例如原本进程出错需要操作系统持续接管。

> 20261208 按：滚木。1 刷也错一模一样的题目，甚至一模一样的知识点。

![1.3.12](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADM2rDbfgxbCX0MAR7AlVOXQVFvOfoAAIxEmsbgF8gVqxyJWzcHXUxAQADAgADeAADPQQ)

错选为 C，属于低级错误。trap 指令是异常的第二类，即自陷。

> 20261208 按：滚木，这都能错我是没招了。

![1.3.14](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADNGrDbk89K6QpWaG6LeJY1yqHTtHgAAIyEmsbgF8gVtq1iy7_6IWpAQADAgADeAADPQQ)

本题错选为 C。这道题主要是围绕概念的理解。

发生系统调用 = 系统调用的调用过程，运行在用户态。

执行系统调用 = 系统调用的被调用过程，运行在内核态。

所以，B 等价于执行系统调用，C 等价于执行一般调用。

> 20261208 按：滚木。这道题也是 1 刷的错。

![1.6.15](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADNWrDbs4hyh0Su9nYhe7QQ01UMnDhAAI0EmsbgF8gVtrgg44REwAB7QEAAwIAA3gAAz0E)

本题错选为 B，这道题属于背书题，即下面这张图：

![27 王道 p29](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADNmrDbxbT-3T683LcbAlhPYP-hQwdAAI2EmsbgF8gVkqAxjheExxSAQADAgADeAADPQQ)

这张图属于薄弱点，需要着重注意。

> 20261208 按：现在能背下来了，B、自、主、分、启、核、始，毕竟这是 2021 真题还是 2023 真题来着，还是得给点面子的。

### OS 王道选择题 3 刷第 2 章

![2.1.5](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADN2rDb2remTrpgHdbzXm0o-tIVyWFAAI4EmsbgF8gVs31eTCYoR8fAQADAgADeAADPQQ)

本题错选为 A。生命周期连续的含义指的是执行态阶段，显然在非执行态阶段，其生命周期并不连续。对于 D，总的来讲不具备可再现性。

> 20261208 按：所以啊，这道题给我带来了本本主义的错误。得分清楚进程运行，并发进程运行**结果**，非并发进程运行**结果**的区别。

![2.1.14](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADOGrDb7rqu9s-Ht8XWu5tWwwjMiIVAAI5EmsbgF8gVrYweg68KZd3AQADAgADeAADPQQ)

这道题需要着重理解，错选为 A。只有 CPU 才能改变运行状态。

举一个极端的例子，假设我某个程序不需要使用打印机，但是我故意写一个程序申请一台打印机（即使我全程都用不到），恰好我在申请的时候是有资源的，所以我不需要进入阻塞态，但是其他人一定要打印机的就不一定了。

> 20261208 按：这个倒是值得分析一下，主要是注意一下就行了。

![2.1.49](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADOWrDcDQvBoOzks8juC3AVGCV-hqAAAI6EmsbgF8gVo1IHYxSh7z-AQADAgADeAADPQQ)

辨析内核级线程以及用户级线程，对于用户级线程已经比较明晰了，但是对于内核级扔需要再在意。本题错选为 B，是把这道题看成了用户级线程。对于 A，由于是内核级线程，所以也是得内核切换，开销大；对于 B，在用户级线程的时候，被阻塞了那其他所有同一个进程内的线程都得被阻塞，但是内核级并非。

> 20261208 按：1 刷一模一样的问题，本质读题问题。

![2.2.9](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADOmrDcNsSp0HoSHHO8QABj-g5mU5HfAACPBJrG4BfIFYPvbCjb27-HgEAAwIAA3gAAz0E)

本题错选为 A。知识迁移不够到位，对于 3 是内存管理的只是，对于 4 是文件系统的知识。很显然后两者都是按照进程划分的。

> 20261208 按：何意味啊，我怎么敢选 A 的？

![2.2.44](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADO2rDcTTeG9dud3m8yuvkHZYshvuFAAI9EmsbgF8gVuIoAZnz71SuAQADAgADeAADPQQ)

想当然认为这道题的输入、输出设备共 1 台，错选为 C。

> 20261208 按：滚木。

![2.2.56](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADPGrDcWnvUf2mq_r_S0okk8EWw6ZPAAI-EmsbgF8gVuJYNQHnxrQmAQADAgADeAADPQQ)

本题错选为 B，属于低级错误。忽略了优先级从高到低这个条件，所以选错了。由于是从高到低，所以插入的时候是 O(n)，拿的时候是 O(1)。

> 20261208 按：滚木。

![2.3.8](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADPWrDcbq5xrQgfLYzwN45b2uN6fgCAAI_EmsbgF8gVh1RlUwZ1D2IAQADAgADeAADPQQ)

第 8 题错选为 C，第 9 题错选为 A。

这两题放一起讲，对于第 8 题，看错题目了，这道题是不属于临界资源，显然 B 不属于临界资源。

简单来说这道题看到临界资源和 C 就直接选了，而没有再考虑更多。

第 9 题没看 B 就直接选了 A，对于磁盘，是操作系统协调的，可以类比 SSD，SSD 肯定不是临界资源。

> 20261208 按：滚木。

![2.3.11](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADPmrDcjQOo93fJ89ZkjQdsEjCksl2AAJBEmsbgF8gVvVsQuhqfPH7AQADAgADeAADPQQ)

本题错选为 B。属于没读完题目直接选 B 的低级错误。

> 20261208 按：滚木。

![2.4.3](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADP2rDcmWLuQ1x7Vb-9IomhVOQUDCqAAJCEmsbgF8gVmMMMri2nIIAAQEAAwIAA3gAAz0E)

本题错选为 A。对于 C，想成破坏循环条件了。只是区分优先级并不是区分申请顺序。

> 20261208 按：滚木。

![2.4.21](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADQGrDcs9BeGYfvp1c-dKP5Bn81nztAAJDEmsbgF8gVoPhlG7mBpOLAQADAgADeAADPQQ)

本题错选为 A，单纯是因为想当然没有画图。

> 20261208 按：滚木。

![2.4.28](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADQWrDc3xWTxECODo9_qPZYR6Lu-mLAAJEEmsbgF8gVmiuqY-jLkrVAQADAgADeAADPQQ)

纯懒得算。n×(k-1)+1≤m，然后把 nk 解出来就好了。

> 20261208 按：滚木。

### OS 王道选择题 3 刷第 3 章

![3.1.11](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADQmrDdAQbHLUblPgc_eXnqK0h_-M9AAJFEmsbgF8gVvX6YMrUJeIZAQADAgADeAADPQQ)

本题错选为 D。对于 D，应该从 2 方面理解：

但是假设目标程序总共要 0-300 号，把 0-100 号装入第一部分内存，把 200-300 装入第 2 部分内存，这不就需要了吗？

反驳这个从两方面入手，对于传统的动态重定位，也就是整个 CPU 只有一个动态重定位寄存器，比如得连续放；即便采用分页，分段，也是按照分页规定的大小分配，根本不需要知道目标程序是什么。

> 20261208 按：滚木。这道题感觉也错了四五次了。

![3.1.23](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADQ2rDdQ3goaV1AsgRacdtHgEVxWgGAAJJEmsbgF8gVqD5PIAleB1lAQADAgADeAADPQQ)

本题错选为 B。最佳使用算法是每次选择都要重新排序，根据顺序索引走的，而不是随机索引。

> 20261208 按：滚木。属于是路径依赖觉得伙伴系统很新选伙伴系统。

![3.1.26](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADRGrDdZrjKlXTNpvsH3R-qBLqPDxUAAJNEmsbgF8gVuriv8-zziOoAQADAgADeAADPQQ)

本题错选为 B。对于 B 是共享页表干的，本题应该选 A。

> 20261208 按：滚木，1 刷也错，估计 2 刷也错，3 刷还是错的。

![3.1.38](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADRWrDdd0V8jNv3IwMKQ6ocE2uVmO-AAJOEmsbgF8gVkc0DWBG-EHbAQADAgADeAADPQQ)

本题错选为 A，很经典的做对选错。

> 20261208 按：懒得喷了。

![3.1.42](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADRmrDdgpN78pALc4YLsIg-o5_27fIAAJPEmsbgF8gVucSSG7Eh7SrAQADAgADeAADPQQ)

本题错选为 B。单用户连续分配指的是只有 1 个用户，所以不适合多道程序设计。

> 20261208 按：这里可以注意一下，得区分开装入相关的知识点。

![3.1.46](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADR2rDdp0M2GYnrLc5BO1SZOCmTuYnAAJQEmsbgF8gVnp1ec1T5TSOAQADAgADeAADPQQ)

本题错选为 C，页内无需指定。

> 20261208 按：滚木。

![3.1.60](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADSGrDdsb52EkhgLKwssTc5takrue9AAJREmsbgF8gVlzsyymfvscZAQADAgADeAADPQQ)

本题错选为 D，这道题的意思是 1 段最长，而不是总共。

> 20261208 按：滚木。

![3.2.24](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADSWrDeE2nYJ49_VqkFpG2wPh7pRaOAAJUEmsbgF8gVvkk_V_3tf9bAQADAgADeAADPQQ)

页故障的意思等同于有效位为 0。本题错选为 D。

> 20261208 按：滚木。

![3.2.27](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADSmrDePEa6v3Ei4e1RBIq6FR7Tx1rAAJWEmsbgF8gVshLJ2DVr8YEAQADAgADeAADPQQ)

本题错选为 C。便于动态链接是段表的特点，请求分页间接扩充内存（因为可以切）

> 20261208 按：AC 可以排除出来是错的，信息共享段表更容易（因为逻辑），所以选 B，B 我还真不知道为什么是对的，间接扩充内存感觉很牵强。

![3.2.31](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADS2rDeQkLt-xb-iR0NSEDunayrPA-AAJYEmsbgF8gVhDj5Zn6t3aXAQADAgADeAADPQQ)

本题错选为 B。实际上将模型绘制出来，CPU 和内存的交换速度不会影响内存和磁盘的交换。

> 20261208 按：滚木。

![3.2.57](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADTGrDeTiJFcFtcqS6uJyRZ3BJ15AbAAJZEmsbgF8gVhHIgbzMN49_AQADAgADeAADPQQ)

错选为 C。把换出进程挂在页面缓冲的末尾，即便可以很快的恢复，但也是缺页。

> 20261208 按：滚木。不过这个的理解倒是直到此时才真正理解了。2026 真题也考了相关的。

### OS 王道选择题 3 刷第 4 章

![4.2.5](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADTWrDeZUXautU6tzuWHWru-1UKrtGAAJaEmsbgF8gVqq42uuTOFJBAQADAgADeAADPQQ)

错选为 C。异步 IO 解放的是 CPU 的生产力。

> 20261208 按：滚木。

![4.2.37](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADTmrDemOJznrGRsYvf5e1mGmoA3JWAAJdEmsbgF8gVhD_klA1dZfzAQADAgADeAADPQQ)

错选为 C。打开文件意思是 open，这道题的 C 只说了一半。

> 20261208 按：滚木。

![4.3.4](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADT2rDes9zSJPUZ4HncWRoiGzTCFyOAAJeEmsbgF8gVpGwGciLPnHbAQADAgADeAADPQQ)

错选为 A，本题属于背书题。超级块是用来描述文件系统的全局配置与控制信息。

> 20261208 按：滚木。

![4.3.15](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADUGrDftv7By4JDp8gpQI-hLXu64x_AAJmEmsbgF8gVp2tHFmVzE89AQADAgADeAADPQQ)

错选为 C，属于低级错误，不解释了。

> 20261208 按：滚木。错了无数次了。

### OS 王道选择题 3 刷第 5 章

![5.1.2](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADUWrDf7eKqT0o_7vpOgZQpPFGjL63AAJpEmsbgF8gVk4hCGxbE09cAQADAgADeAADPQQ)

本题错选为 A。A 肯定是错的，物理设备是多少就是多少个，对于 C，用户感觉在使用多个逻辑设备。

> 20261208 按：滚木。

![5.1.13](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADUmrDgAnVmfc4Yra1V38TM9eZ9fIcAAJtEmsbgF8gVs6HXl_eMgMmAQADAgADeAADPQQ)

第 13 题错选为 B。操作系统决定的，所以应该是绝对号。

> 20261208 按：滚木。

第 14 题错选为 A。想当然错了其实，这道题是背书题。选 C。

> 20261208 按：这个倒是纯背书题。

![5.2.3](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADU2rDg6sr6N6bWaALBkBt4nLkFILPAAJzEmsbgF8gVhh720Y9qhV8AQADAgADeAADPQQ)

第 3 题错选为 D。背答案导致的错误，其实没什么好说的。

> 20261208 按：滚木。

第 4 题错选为 B。缓冲技术的缓冲池是在内存，而缓冲井是在外存。

> 20261208 按：这个和 spooling 技术的理解那块问题，搞混淆了。

![5.2.23](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADVGrDhAsB2S6V1v_6y5rh2wP5B3uSAAJ1EmsbgF8gVlr6Q6grjTlhAQADAgADeAADPQQ)

本题错选为 B，这道题是背书题，SPOOLing 技术应该是输入/输出井，输入/输出缓冲区，输入/输出进程。

> 20261208 按：背书题。

![5.2.30](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADVWrDhGW7md_fUmrvWhhocZ5uvQ8-AAJ3EmsbgF8gVg0baLDhV9VOAQADAgADeAADPQQ)

本题错选为 D。对于打印机启动程序，它是初始化打印机的。显然这道题应该选 C。

> 20261208 按：滚木，我清楚的记得这道题是怎么选的，完全没看 C 选项。

![5.3.8](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADVmrDhKm96DmkZmyZmgh-ROjjFBscAAJ4EmsbgF8gVpgxyP__2ugUAQADAgADeAADPQQ)

错选为 A。注意这里是引导，而不是分区。

> 20261208 按：引导扇区发生在高级格式化把。硬盘的这几个格式化还得额外花时间记一遍。

### OS 王道选择题 3 刷 - 总结

回顾了一下，其实感觉低级错误还是偏多，真的自己理解上的问题并不是很多。

### 最后一轮错题 - OS

这分析下来，完全和计组类似的问题。

不过 OS 的冷门知识点遗忘地更多。

## 计算机网络（选做）

![1.1.6](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADEmrDVPPctcysIX-4qFgz4gyx6MQ6AALiEWsbgF8gVuLPae4swWo4AQADAgADeAADPQQ)

本题第 1 空错选为 C，最快的应该是电路交换，尽管电路交换需要时间建立连接，但是其独占了物理链路，所以时延最小。

> 20261208 按：滚木，1 刷也错了。

![1.2.10](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADE2rDVw5KryW_u4DuCPSkQg-RlvMXAALlEWsbgF8gViDR_lhwNv0sAQADAgADeAADPQQ)

本题错选为 B。语义的意思是说每一个位置代表着什么，例如 ACK 含义是应答等。

> 20261208 按：这个倒是可以注意一下。区分明白语法、语义、时序（同步）。本题显然是语法，语义比如说就像王道模拟 4 那样子的那种才是语义。HTTP GET 请求后的操作是什么，这就是语义。

![1.2.18](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADFGrDV0iohVpOCnXGSvkTb0EEocw_AALmEWsbgF8gVglQ5fxi3J_zAQADAgADeAADPQQ)

本题错选为 D，属于低级错误。这里是 OSI 参考模型，OSI 参考模型的网络层可以提供无连接服务和面向连接的服务，而不是传输层。

> 20261208 按：看清楚 OSI 还是 TCP/IP

![1.2.28](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADFWrDV6CCV2z5-kjuxaItdtbp8Kr0AALnEWsbgF8gVoGtuhoyPgMLAQADAgADeAADPQQ)

会话层的作用是同步，可以理解为打断点；表示层的作用是数据格式加密，数据格式转换等。

这道题的第 3 空错选为会话层，回到本行开始的位置这件事完全就不是“网络”需要参与的，所以应该是应用层做的。

这么理解就会清晰很多。

> 20261208 按：滚木。

![1.2.30](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADFmrDWKnR3p4ynRcguYIYeF0jxjDJAALpEWsbgF8gVlQjJSSmm9ZtAQADAgADeAADPQQ)

本题属于低级错误，没看完题目就选了。网络体系结构不需要完成的是实现细节。

> 20261208 按：滚木，何意味啊？

### 计网王道选择题 3 刷第 2 章

![2.1.1](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADF2rDWOfwpnC57S4UqllWv-eu_SqRAALrEWsbgF8gVkFe0icr7OD_AQADAgADeAADPQQ)

本题属于低级错误，这道题没有细想 D 的意思，直接选了 C，C 属于背书错误，信号传输率指的是比特，而不是波特。

> 20261208 按：懒，也是做题时一个很值得注意的现象。

![2.1.13](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADGGrDWSKU8L3qnWCdm3ogsdqRyaK4AALsEWsbgF8gVl8zMboFTD1JAQADAgADeAADPQQ)

这两道题一起讲，上面那题是侥幸做对的。

在没有明确说一码元等于多少比特的时候，不需要考虑奈奎斯特定理，而第 12 题其实有暗示是 2 进制，所以说了，除了香农定理之外也要考虑奈奎斯特定理。

> 20261208 按：何时考虑，也很重要，这个确实直到 3 刷才意识到这个问题。

![2.1.21](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADGWrDWXDHnsfm-b42OLUYfRzdxLSKAALtEWsbgF8gVjFfER4Wx8qhAQADAgADeAADPQQ)

本题属于“背答案”，没有细想，在那里直接背答案，所以错了。

简单来讲，信号传播速度指的是信号传输率，也就是 RTT 相关，本题考虑的是发送时延。

> 20261208 按：滚木。

### 计网王道选择题 3 刷第 3 章

![3.6.6](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADGmrDWcy1XafZX5JmdU7jxImF2OymAALvEWsbgF8gVitS53D8TVsIAQADAgADeAADPQQ)

本题属于低级错误，把错误看成选择正确的一项，然后选了 B。

> 20261208 按：滚木。

![3.6.8](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADG2rDWf81wzZMLMutfcQkGqV0xyhNAALwEWsbgF8gVj2ELTtxU8oLAQADAgADeAADPQQ)

这道题知道 802.1q 帧需要多一个 4B 的 VLAN 位，但是把最短帧长多少，和最长帧长需求是多少搞混淆了。

对于 10Mbps 的以太网，硬性要求是最少 64B，不需要考虑其他东西，而最长数据帧是 1500B 恒定，对于 802.1 帧最长是 1518B（662n4），对于 802.1q 帧则是要多一个 4B，也就是 1522B，但是最短都是 64B。

> 20261208 按：学 408 就是要么学得透透的，要么就不要学太明白。

![3.6.24](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADHGrDWnhtUVS1UosMeTr6SfSjXkW4AALxEWsbgF8gVhG8I9AYlAXHAQADAgADeAADPQQ)

理解向后兼容，这道题就很容易选出来 A 是对的了。

> 20261208 按：确实没选出来。

![3.6.28](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADHWrDWqKtz5-TBKm2bSMmG0GRtcb3AALyEWsbgF8gVuiCW214hdaJAQADAgADeAADPQQ)

有点忘了 CSMA/CA 协议以及其帧，回顾一下。

CSMA/CA 协议是先等待 DIFS 的帧间间隔，然后再进行一系列操作，所以 A 肯定是错的，这道题经典没看完所有选项就选了。

然后对于后面一题，很显然是忘记了。

SIFS 是短帧间间隔，DIFS 是分隔每个会话的相当于，所以最后的长度应该是 SIFS < PIFS < DIFS，再不济也应该读题。

> 20261208 按：滚木。

![3.6.35](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADHmrDWzLaVkX-mF_eJNOkrVkAATMaQgAC9RFrG4BfIFa-mJYNx2mALQEAAwIAA3gAAz0E)

这道题是纯粹的脑子抽了，依旧赶进度没仔细看题，能选出来按照用户名划分。

> 20261208 按：滚木。

![3.7.1](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADH2rDW232JLafPlfzcaeb9HbYd8JAAAL2EWsbgF8gVjDKgU7PPkIQAQADAgADeAADPQQ)

本题错选为 D，主要是没有认真思考导致的。显然广域网采用点对点技术，而局域网一般采用 CSMA/CD 等方式。提供的服务都是转发数据，没什么区别，只不过一个数据量大一个数据量比前者而言相对小而已。

> 20261208 按：当然是协议啊！

![3.7.10](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADIGrDXc8LrGm_hvmSjpLCSWRFKJgDAAL8EWsbgF8gVhqp06h3tB1oAQADAgADeAADPQQ)

背书题，PPP 协议是先 LCP 然后再 NCP，前者是配置数据链路选项协议，后者是配置网络层协议。

> 20261208 按：问的是正确的，冷门知识点可以注意一下。

### 计网王道选择题 3 刷第 4 章

![4.2.17](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADIWrDXn0N5JQkGE0J7UiWAvslqlAhAAL-EWsbgF8gVuD9iPTr7xtdAQADAgADeAADPQQ)

属于低级错误，很显然这道题没看清楚 D 选项，不可能存在 256。

> 20261208 按：滚木。

![4.2.21](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADImrDXx0jWFP3r16AmlPfNbenVFpAAAICEmsbgF8gVj9Csm9OvtCfAQADAgADeAADPQQ)

属于低级错误，把 IP 划分为子网显然减少了网络数量（因为需要额外的网络号和广播号）。一个子网内如果没配置 VLAN 的话，是一整个广播域。

> 20261208 按：划分子网纯属单位内部的做法，对外界（因特网）来说仍然是同一个网络，并不会增加外部可见的网络数量（即使从内部看子网变多了，这也不是划分子网的核心“好处。
>
> 原来的解释有点问题。

![4.2.24](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADI2rDX3VHDVxCX21VwhBoErAyBdPXAAIDEmsbgF8gVrpcL0Q95bsTAQADAgADeAADPQQ)

属于低级错误，CIDR 是路由聚合技术，显然不是 B。

> 20261208 按：滚木。

![4.2.33](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADJGrDX6sYBcMNcrloDD3pcvsWcXHtAAIEEmsbgF8gVr-tHnOGlrNxAQADAgADeAADPQQ)

属于低级错误，没看到最前面的 12 和 13。

> 20261208 按：滚木，几把的，1 刷也错了。

![4.2.43](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADJWrDYCNxj7tTPXN_nU6Ho3DGbn_iAAIGEmsbgF8gVnEPpzw7ZhxvAQADAgADeAADPQQ)

我其实不知道这道题为什么做错了，子网掩码为 255.255.240.0，显然中间是 1111,0000，因为 240=255-15。对于甲，也就是 211.71.136.23，其第 3 组数是 1000,1000；对于乙，也就是 211.71.130.25，其第 3 组数是 1000,0010。显然这两个第三组数的前 4 位数是一样的，所以在同一个子网内，所以通过 ARP 协议拿到乙的 mac 地址之后然后直接转发。

> 20261208 按：滚木。

![4.2.47](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADJmrDYQ12BJnQuQ8WIWaiR0bG0BkDAAIHEmsbgF8gVu9xJve4GuJqAQADAgADeAADPQQ)

这道题错选为 B，混淆了 ICMP 差错报文发送条件。对于 TCP/IP 协议族的网络层，有差错校验的功能（没有差错控制），假设有数据错了，直接丢弃等待计时器归零重传即可。但是对于 TTL，当路由器发现 TTL=1 时，TTL-1 后，发现 TTL=0，所以直接丢弃，这时候是需要发送时间超过报文的。

> 20261208 按：滚木。

![4.2.48](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADJ2rDY-bOXYeWTgGZnTXfT5ZiDxIeAAIOEmsbgF8gVgtS-O_Pq_lWAQADAgADeAADPQQ)

这道题错选为 B，知道 C 是对的，怎么可能会不选 A，所以很猎奇，也不知道自己那个时候怎么想的。

> 20261208 按：滚木。

![4.2.54](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADKGrDZBYWX33k5NLn7XiOOVsNtmWJAAIPEmsbgF8gVtRxAmggO-GjAQADAgADeAADPQQ)

属于低级错误，77=64+13 而不是 +11。

> 20261208 按：滚木，这道题也是错了好几次了。

![4.2.68](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADKWrDZDyqATnKYxU--njsi3PV3OLnAAIQEmsbgF8gVpQlQmtr7Z2HAQADAgADeAADPQQ)

理解错题目意思了，题目里已经给了 /27，那就直接按照 /27 来算，所以应该选 D 而不是 B。

> 20261208 按：滚木。

![4.4.15](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADKmrDZIX_32LDW92kHzKDyeUTITleAAIREmsbgF8gVhCLyn_625hcAQADAgADeAADPQQ)

属于背书题。

OSPF 协议使用 Hello 报文问候，使用 DD 报文查询数据库，使用 LSU 报文链路状态更新，使用 LSR 报文向邻居请求某些链路的状态信息。

而 BGP 协议才是通过 OPEN 报文问候，Update 报文更新，keepalive 和 notification 就不多说了。

> 20261208 按：滚木，背书题，得多背背。

### 计网王道选择题 3 刷第 5 章

![5.3.14](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADK2rDZdUs_GI2WK2AAoubzMW4rDOVAAISEmsbgF8gVq0JEDbtVLUrAQADAgADeAADPQQ)

对于第 14 题，再次辨析一下 ——

- 重传计时器：这个不必多说，指的是一段时间内没收到 ACK 激活
- 保活计时器：指的是建立 TCP 连接之后，长时间没有任何通信，发送问对方是否要持续
- 时间等待计时器：指的是客户端在收到服务端发来的最后一次 ack 后，等待 2MSL 时间
- 持续计时器：指的是窗口为 0 的时候探测

对于第 15 题没看懂题目意思，同时其实对 TCP 的理解依旧不够深刻。

TCP 的序号字段一个需要就代表 1B，而不是需要考虑首部等东西。

所以由 2^32B/40Gbps 即可得到答案（因为题目里说充分利用，所以不考虑首部）

> 20261208 按：背书题。
>
> 多背背。

![5.3.21](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADLGrDaBzXMOESqfsCygdGcb3LiIW-AAIgEmsbgF8gVoxgiq1q6zpCAQADAgADeAADPQQ)

这道题值得辨析。

对于 TCP 建立阶段，客户端消耗一个 seq 建立连接，同时服务端也要消耗一个 seq 来回复 ack。对于这道题，也就是 seq=211 的时候，不发送数据，而 seq=212 的时候，才携带第一个数据。

对于最后阶段，客户端得消耗一个 seq，发送 fin 给服务端，服务端回复一个 ack 后再自己发自己的，最后服务端不发了，给客户端发一条信息，客户端收到这条信息之后，进行第 4 次挥手，注意，由于消耗了一个 seq，所以最后得用倒数第二个的 seq+1 进行发送（尽管不携带信息，理论上不消耗 seq，假设后续还有数据，那么从这个 seq+1 开始）。

所以，由于最终 seq 是 985，所以第一次挥手是 984，所以有数据的最后一个是 983。

综上所述，最后答案是 983-212+1=772。

> 20261208 按：如上分析，这个确实值得注意。

![5.3.32](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADLWrDaXCG471C9kHJUcO7RR4mbi5pAAIkEmsbgF8gVtrldSBkwFZfAQADAgADeAADPQQ)

属于低级错误，错选为 D，不多解释了。

> 20261208 按：滚木。

![5.3.54](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADLmrDaZUGsKsc-BxgS0KM1L2ALKsGAAIlEmsbgF8gVgbHYOLYvKrXAQADAgADeAADPQQ)

辨析一下这几个时间点是什么。

对于四次挥手，客户端第一次挥手进入的等待时间叫 fin_wait_1，服务端收到 fin 后直到它发完数据的时间，啥也不是；客户端收到服务端的 ack 之后（也就是第二次挥手），等待的时间叫 fin_wait_2，服务端发完所有数据后，第三次挥手，服务端进入 close_wait 阶段，而客户端收到这个信息，等待最后 2msl 的时间，叫做 time_wait 阶段。

> 20261208 按：滚木。

![5.3.59](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADL2rDajpiX0Qg0CdKRJxX0KR910LzAAImEmsbgF8gVhASpAS2_THmAQADAgADeAADPQQ)

这道题也值得研究，涉及到要不要考虑捎带 fin 的问题（本题错选为 C）

理论上，是需要考虑捎带 fin 的情况，但是这道题第二个发送数据的窗口是 2000B，如果需要捎带确认，那么需要多一个序号，而已经达到了上限 2000B，所以得额外需要一个 RTT 的时间来发送 fin。

> 20261208 按：滚木。

### 计网王道选择题 3 刷第 6 章

![6.5.18](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQADMGrDarb7uyw_9Q_B6WWUYkXThzetAAInEmsbgF8gVqTddxGR3H8oAQADAgADeAADPQQ)

属于语文阅读理解，得从 TCP 还没开始的时候算。（错选为 A）

> 20261208 按：滚木。

### 计网王道选择题 3 刷 - 总结

总的来讲，为了赶进度导致很急（尤其是 3.6 和 4.2 节，都是匆匆做一遍然后也没检查，直接对的答案，做的也很赶）

对于其他的其实还行，主要问题还是集中在遗忘和概念理解上。

### 最后一轮错题 - 计网

滚木，滚木。

咕咕嘎嘎。
