---
title: 408 早年真题 2 刷（09-13）
published: 2026-10-01
description: "考研冲刺前的总结 —— 错题本（408） · 408 早年真题 2 刷（09-13，逐题分析 + 变式）"
image: /covers/npee-wq408.webp
category: 考研
series: NPEE
seriesOrder: 8.11
tags:
  - 总结
track: "错题本"
subject: "408 错题本"
unlisted: true
draft: false
---

## 前言

> 20261213 按：没几天了，估计最后几天时间再扫一遍真题差不多得了。算一下，09-26，26-9+1=18 年，那其实 18/3=6，一天看 6 年差不多。

## 408 2009 真题 2 刷

- 分数为 148
- 第 40 题错误，FTP 协议数据端口和控制端口分析问题

![1](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACARtqxjZVxFykGM7L_ln6lZW6n2E9NQAC5xNrGz_BMFZrl2tlKseJMQEAAwIAA3gAAz0E)

本题应该选 B。

分析 A，对于栈在计算机的应用主要是递归函数，自身的应用可以是求后缀表达式，dfs，先序遍历，中序遍历，后序遍历。

分析 B，自身的应用例如树和图的层次遍历。在操作系统中，除了缓冲区之外，还可以在公平竞争的调用队列（比如说 RR 调度，比如说读写公平的读者写者问题）

分析 C，树可以用来表示文件系统，也可以作为关系数据库的索引（例如 B+ 树）

分析 D，图在操作系统里也可以表示文件系统，应用例如资源分配图，进程前驱图（和拓扑排序相关）

本题考察的内容在王道书 3.3 小节。

![2](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACARxqxjhqygqk0_N93LnK0yvsMVlOfAAC6xNrGz_BMFb0X_7s2YJa4wEAAwIAA3gAAz0E)

本题应该选 C。

队列是 FIFO，出队顺序等于出栈顺序，所以：

a

a，b

a，c

a，c，d

a，e

a，e，f

g

顺序如上所示，所以最长是 3。

这类题的变式例如受限队列，也就是两端均可插入但只有一端可以出队，或者只有一端可以入队但是有两端可以出队。主要是要看清楚题目意思，不会难。

还有的变式就是判断求后缀表达式值的时候，栈的大小，需要注意数在哪，求后缀表达式的时候，默认双操作符的数是：

后弹出来的 op 先弹出来的。

![3](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAR1qxjnxgj3G44RVSOmR9HnpQ40RjQAC7hNrGz_BMFYe5vAeBlqzJQEAAwIAA3gAAz0E)

本题应该选 D。

遍历方式主要有 4 种，先序遍历对应根左右，中序遍历对应左根右，后序遍历对应左右根，层次遍历没有对应的。

但是需要注意一个特殊情况，也就是根右左，注意到根右左是后序遍历左根右的逆序。

当然对于其他情况，例如右根左等也需要具体题目具体分析。

本题显然是右根左的情况，所以是 RNL，也就是 D。

![4](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAR5qxjq0DUJw4H4rRg8gZh53U9bdkAAC8RNrGz_BMFZFPV2mt9FqqQEAAwIAA3gAAz0E)

本题应该选 B。

树这块考研大纲主要有以下几类：

- 二叉树
- 线索二叉树
- 森林
- 二叉排序树
- 平衡二叉树
- 红黑树
- B 树/B+ 树
- k 叉哈夫曼树

对于树的形态辨析，主要是集中在二叉排序树（二叉搜索树），平衡二叉树，红黑树，B 树/B+ 树。

对于二叉排序树，其只需要满足按照中序遍历为不减序列即可。

对于平衡二叉树，则需要满足整棵树左子树和右子树高只差的绝对值小于等于 1 即可，可以注意最少结点的平衡二叉树公式，即变式的斐波那契数列。对于高为 h 的 AVL 树，和标准斐波那契数列的关系是 N(h)=F(h+2)-1。标准斐波那契数列是 0,1,1,2,3,5,8,13,21。例如对于高为 5 的平衡二叉树，其最小应该是 13-1 即 12 的高度。

对于红黑树，则是 12 字咸鱼口诀：左根右，根叶黑，不红红，黑路同。注意红黑树查找略比平衡二叉树慢，红黑树相交易平衡二叉树的优化主要在减少了频繁调整上。

对于 m 阶 B 树，一个结点最多可以有 m-1 个值，除了根节点之外，最少则是 m/2 向上取整 -1。

对于 B+ 树，必须得查找到最后一层，且可以按照顺序查找的方式查找。

此外还需要注意，红黑树，B 树，B+ 树的叶子结点都指的是空节点。

![5](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAR9qxj0zUb7UFtXxyVzyqdYjIu4hMgAC9RNrGz_BMFYZbFbaHcVkygEAAwIAA3gAAz0E)

本题应该选 C。

什么是完全二叉树，完全二叉树的意思是说以父亲表示法排列，必须从头开始连续到尾巴。

这类题需要考虑两种情况，第一种是第 6 层是最后一层，第二种是第 7 层是最后一层。求最多一定是第 7 层是最后一层。

完全二叉树结点的计算公式为：$2^h-1$，前 6 层是满的，那么也就是 $2^6-1=63$。对于第 7 层，当第七层是满的时候，应该有 $2^{7-1}=64$ 个结点，为了让上一层有 8 个叶节点，那么也就是 $64-8\times2=64-16=48$。

所以，总共应该是 63+48=111，选 C。

![6](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACASBqxj4HgCEIr2y8HhfBV1j4xRH7tgAC9xNrGz_BMFbvKxnek7GOvgEAAwIAA3gAAz0E)

本题应该选 B。

森林和二叉树的关系，主要用特值法求解。

但是有两个需要注意，森林的先根遍历=二叉树的先序遍历，森林的后根遍历=二叉树树的中序遍历，普通树的先序遍历=二叉树的先序遍历，普通树的中序遍历=二叉树的中序遍历。

![6 解](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACASFqxj8u9eLNEFCQ48c2EwyZ7kLn0gAC-xNrGz_BMFYCJ5zStCPnYQEAAwIAA3cAAz0E)

本题的关系如图所示，可能有这四种关系。根据左孩子右兄弟可以进行如下分析：

关系 1，u 是 v 的祖父

关系 2，u 是 v 的父亲

关系 3，u 是 v 的叔父，即 u 与 v 的父亲结点是兄弟

关系 4，u 是 v 的兄弟

综上所述，1 和 2 正确，3 错误，所以选择 B。

![7](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACASJqxj_asGktsw89rEZiIDLQh9Jb7wAC_hNrGz_BMFZfBjbx4NfIKAEAAwIAA3gAAz0E)

- A.只有 1
- B.只有 2
- C.1 和 2
- D.1 和 3

本题应该选 A。

做这类题一般是用排除法和特值法。

什么是无向连通图，无向连通图的意思是说从任意一个结点出发都可以到达另一个结点。

对于 1，由于所有结点都必须和别人互通，所以图中的每一条边，都恰好为图的顶点度数之和贡献了 2 点（握手定理）

对于 2，如果边数=顶点数 -1，在它是无向连通图的前提下，它是一棵树，一棵树显然是连通的，所以 2 错了，如果想让他正确，应该改为边数大于等于顶点个数 +1。还有一点需要注意，如果没有无向连通图这个前提，只说了边数大于等于顶点数 -1，不能判断其是否连通，因为可以一堆点自己排列，然后其他点使用最大的连接方式。

对于 3，只有一个顶点的图也是连通图。

![8](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACASNqxkG9rwN7PbTSaf-bdninAAEc2EAAAgIUaxs_wTBW0H_ofAh0XB8BAAMCAAN4AAM9BA)

本题应该选 D。

D 是 B+ 树的特性。关于 B 树和 B+ 树的区别，主要在于：

m 阶 B 树一个结点内关键字最多 m-1 个，而 B+ 树则是 m 个，B 树最少是 m/2 向上取整 -1，而 B+ 树则是 m/2 向上取整。

B+ 树非叶结点的关键字都只是为了查找，数据都在叶结点，所以必须要查找到最后一层，且 B+ 树支持顺序查找。

![9](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACASRqxkLDzn5bNI138-bWKcR052R9LQACBBRrGz_BMFbjqaCKnU3oWwEAAwIAA3gAAz0E)

本题应该选 A。

堆采用树的父亲表示法，用于排序（而不用于查找）。对于堆排序，首先先花费 On 的时间建堆，然后花费 nlogn 的时间排序。

需要注意，排成升序序列采用大根堆，反之则采用小根堆。

堆插入的时候是在最后一个位置插入，如图所示进行交换。

![9 解](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACASVqxkOz3HxSd-ygMnIAAWEWCg4fE_AAAgkUaxs_wTBWNUjRB3drUXkBAAMCAAN5AAM9BA)

除了这种考法之外，还可以考比较次数。对于比较次数，尤其需要注意，假设 a 被换上来的，那么即便最终不会再换上去，也需要再和可能的比较一次（这个需要记住）

![10](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACASZqxkQjOBr2kg8TzkeDjs65rs2I-AACCxRrGz_BMFbh-MqPkdtOKgEAAwIAA3gAAz0E)

本题应该选 B。

第二趟排序问题可能会考大纲里的所有排序，这里就不列举了。

重要的是一定要记清楚每一个排序的过程是什么。对于这道题：

11,12,13,7,8,9,23,4,5.

对于冒泡排序，是“沉底”，也就是每次都交换出来一个最大的到最后或者最小的到最前，舍去。

对于直接插入排序，是本题的结果。

对于选择排序，简单选择排序是每次选择一个最小的数放在开头，然后开头标记 +1（或者最大的放末尾），舍去。

对于二路归并排序，本题总共是 9 个数，所以应该切分为：11,12,13,7；8,9,23,4,5，然后再切分：11,12；13,7；8,9；23,4,5，然后再切分变成只有一个数，然后按照从后向前的顺序依次归并。显然这道题也不是，舍去。

考的比较多的还有希尔排序和快排。

还有一些其他考法，例如比较次数，交换次数等的比较，一定要分清楚比较次数和交换次数。

![11](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACASdqxkVVpJLwaz2bFvY0FQ-XECVkUAACEBRrGz_BMFZ5578BsofiFwEAAwIAA3gAAz0E)

本题应该选 C。

冯诺依曼计算机指令和数据都以二进制的形式存放在存储器中。

对于 A，指令操作码的译码结果意思是把这条指令翻译成具体的意思，例如从内存 0x00h 中取出一个数（直接寻址）指令译码和数据毫无关系。

对于 B，指令的寻址方式有 2 中，顺序寻址和跳跃寻址，数据的寻址方式有 10 种，隐含寻址，立即数寻址，直接寻址，间接寻址，寄存器寻址，寄存器间接寻址，相对寻址，基址寻址，变址寻址，堆栈寻址。跳跃寻址和相对寻址是类似的，所以不可以通过这两个来区分。

对于 C，以指令流水段的不同阶段举例，一条指令需要经过五个阶段：取指令，分析指令，执行指令，访存和写回。显然对于一个取数指令，在取指令的阶段得到指令的数据，在分析指令的过程得到其含义，而通过这个含义去执行取数指令（简单的访存指令没有执行阶段），通过访存得到数据，从而找到数据。

对于 D，显然错误。

还可以注意冯诺依曼计算机是指令流驱动。

![12](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAShqxkbad4ulfYE12TQJCN1IbGnLTwACGxRrGz_BMFZjuFVXNRVUZgEAAwIAA3gAAz0E)

本题应该选 D。

显然排除 A 和 B。127-9=118=7×16+6，所以选 D。

这类题除了这么考，还可以考更深的数的扩展，数是否溢出，精度是否丢失，或者考 OF，ZF，SF，CF 的值。

还可以注意，对于很多时候，都可以使用十进制计算来快速判断，而不是在那里二进制算半天。

![13](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACASlqxkd_FlNH6lGgMLBBiYKie2InFwACIhRrGz_BMFbeOhiTufNtOwEAAwIAA3gAAz0E)

本题应该选 D，这题先跳过，因为 2009 年之外，其他年份都是考 IEEE 浮点数。

![14](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACASpqxkegh3YtKtTUWHkgs8xz_i_Y1wACJBRrGz_BMFbqbBwa40hijAEAAwIAA3gAAz0E)

本题应该选 C。

这类题在刚开始学计组的时候是难题，但是放在现在一定是简单题。cache 有 16 块，采用 2 路组相联，所以时 16/2=8 组，也就是需要 3 位。块内地址有 32B，也就是 5 位。

主存单元 129 号，意思不是块，而是考虑了块内地址的（这个要和多少号主存单元区分）。

129=1000,0001B，前 3 位为 100，所以是第 4 组。

![15](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAStqxkhuwI5HSAKWLIkfntRUg-4RQQACLxRrGz_BMFZytQ_teF0DUQEAAwIAA3gAAz0E)

本题应该选 D。

4KB/(2KB)=2

64K-4KB=60KB。

60KB/(4K×4bit)=30

这类题考起来也不会很难，难一点的需要将 16 进制转换为 2 进制进行分析。

需要注意地址线可能会用不满，而且也需要根据题目具体题目具体分析地址线高位是 0 还是低位是 0。

![16](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACASxqxkkY49tA-QKr-kXJU-f1nQM71QACMxRrGz_BMFZIRypBpAHy6AEAAwIAA3gAAz0E)

本题应该选 C。

PC+“1”是硬件自动完成的，这道题的“1”是 +2，所以执行 2000H 的时候，地址是在 2002H，偏移字段为 06H，则 +6H 即可，也就是 C。

但是要注意反套路，有些很神秘的题目是按字编址，

![17](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAS1qxkmBEb6zKl32D82GAbTR6OqFkwACNRRrGz_BMFZVUwABNWMRuiQBAAMCAAN4AAM9BA)

本题应该选 A。

辨析 RISC 和 CISC，其实也就是辨析 MIPS 和 x86 两套东西，这个和计组大题强相关。

![18](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAS5qxkm-bDn4WG65ZA6jE4vCZ8egIAACNhRrGz_BMFZE0pU3kfra8AEAAwIAA3gAAz0E)

本题应该选 A，指令流水段根据最长的来定。

同类知识点还可以注意指令流水段的相关概念，超标量技术，超流水线技术和超长指令字技术。

对于超标量技术采用的加硬件的方法，并没有缩短流水段，对于超流水线技术才是缩短了流水段。

知识可以迁移到单周期 CPU，单周期 CPU 由于要保证间隔相同，所以取决于最长的指令，也因此单周期 CPU 不适合乘法，因为乘法消耗太大了，所有东西都得为它让路。

![19](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAS9qxkqYajKaqwI5tW4_8-j_bE_CKgACQBRrGz_BMFZOH8D6j6GwqAEAAwIAA3gAAz0E)

本题应该选 D。

这道题考的是背书，和 17 题一样，本质是两种架构的辨析。

![20](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACATBqxkrBzlC1AQcvWJXHecxTOK2NEAACQxRrGz_BMFYpOXtFvGcV5QEAAwIAA3gAAz0E)

本题应该选 B。

本题时钟频率为 10MHz，一个总线周期传 4B 信息，一个总线周期占 2 时钟周期，那么 1 时钟周期传 2B 数据，所以带宽为 2B×10M=20MB。

带宽计算，这种题其实非常坑，要非常小心去做。除了要分清楚时钟周期和总线周期之外，还要注意一些很恶心的东西，例如 24 年和 25 年的带宽计算。前者是给了一堆无用条件，后者是说了一大堆无用条件然后信息在括号里。

![21](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACATFqxkuJq4Q4qkOrZifvjbDWFplQ0QACRhRrGz_BMFYGoPJFm7gFnwEAAwIAA3gAAz0E)

本题应该选 D。

缺失 50 次，也就是命中 1000-50=950，950/1000×100%=95%

cache 缺失次数，缺失率等，这类题考起来也很阴。主要可以考以下几个方面：

- 一维数组
- 一维数组一条指令访问多次该数
- 二维数组
  - 正常的二维数组
  - 比 cache 小的二维数组
  - 行比 cache 行小的二维数组

此外还需要注意到地球的是命中率还是缺失率。

![22](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACATJqxkxQQfRE_Xr6QaLj-H1jF2CllQACRxRrGz_BMFYXNMD7uVDeEwEAAwIAA3gAAz0E)

本题应该选 A。

外中断与内中断，中断与异常。

这类题考频非常高，除了像这样直接的考之外，还可能会结合具体场景，例如指令要不要返回当前指令。

- 内中断（异常）
  - 故障：缺页异常，除 0 异常（需要返回当前）
  - 自陷：trap 指令，需要返回下一条
  - 终止：访问主存错误
- 外中断：请求设备，时钟中断

![23](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACATNqxkzXnRb-7hoLwrAE94UCW11oFQACShRrGz_BMFb3LiEwsto4mgEAAwIAA3gAAz0E)

本题应该选 D。

处理机是否可以并行，需要注意并行和并发。并行指的是真正的同时，对于单处理机，进程与进程只能并发，所以选 D

此外可以注意，多道处理程序具有并行和并发的特点（尽管并发就足够了），单处理机系统也可以是多道程序处理系统。

![24](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACATRqxk03k4xU29sopEm3ZT8Y8y4jnQACTBRrGz_BMFYYK5i_pPuXPAEAAwIAA3gAAz0E)

本题应该选 D。

本题考察的是进程调度算法，要对每一个算法有印象。

对于高响应比优先调度，要记住公式：1+ 等待时间/运行时间

RR 必然是抢占的。

![25](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACATVqxk2es5QhywPLh3HsvRbWVHYy1gACThRrGz_BMFZhFoht7EKGswEAAwIAA3gAAz0E)

本题应该选 C。

8 个打印机，假设有 m 个进程，每个分 2 台，8/2=4

这类题考察过很多次，不难但是要注意表述，有可能问的是可能会发生死锁 K 的最小值，也可能问的是不会发生死锁 K 的最大值。

![26](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACATZqxk4Bd-aQhgFuX0o0ZHoaKMsYWgACTxRrGz_BMFajHhd-0kklNAEAAwIAA3gAAz0E)

本题应该选 A。

分区分配的意思是提前划分好内存以供使用，可以是同样的长度，也可以预先分配为特定的长度。

![27](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACATdqxk5unD4jP1YjS-VcAAEG8AAB_NywAAJSFGsbP8EwVmx_0tdq1O7AAQADAgADeAADPQQ)

本题应该选 C。

地址长度 32 位，段号 8 位，所以段内地址有 24 位，所以一段最长是 C。

分页管理，分段管理和段页式管理。和计组类似的，这类计算刚上手很难，但是到现在这个阶段应该要不成问题了。

![28](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAThqxk60BkVNii-Oe3Qox2cAAXrFLo8AAlUUaxs_wTBWDcLHz68pG28BAAMCAAN4AAM9BA)

本题应该选 B。

本题考的也是概念，要分析清楚三种文件组织方式。

连续结构可以随机访问，但是扩展很不方便。

链式结构分为隐式链接分配和显式链接分配，对于前者不需要额外的外部空间去存储信息，但是每个块最后需要存储指针信息，对于后者则需要额外使用静态链表存储，常用于 FAT32 系统。

对于链式结构有三种，单级，多级以及混合索引，其中混合索引常用于 UFS 系统。

![29](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACATlqxk9e_AABM3ejzWqAoqKuOXcTBAUAAlgUaxs_wTBWo_xT7Cq06skBAAMCAAN4AAM9BA)

本题应该选 A。

需要增加，105 向后一定是 110，然后是 170 等。这道题应该选 A，对于 B 方向反了，对于 C 是 C-SCAN，D 啥也不是。

这类题不难，但是要小心翼翼，看清楚题目意思（就是很恶心），首先辨析 SCAN，C-SCAN，LOOK 和 C-LOOK，SCAN 是从 0 到最大（假设一开始是从 0 开始），然后从最大到 0，C-SCAN 则是从 0 到最大，然后还是从 0 到最大，LOOK 则是看当前的值来决定（对 SCAN 的优化）

但是，比较恶心的是：有的时候真题会混用这两个概念，但是大体上都不会混用。如果题目里实在没给前者的条件（最大），那么只能根据后者来处理，因为王道书上有这么一句，前者在实际工业意思是后者。

![30](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACATpqxlBFFjyJsqvmTNn5CXs4pKIXHwACXhRrGz_BMFZzrminaxbS8QEAAwIAA3gAAz0E)

本题应该选 A。

这类题就是辨析概念。对于 A，需要辨析一下 UFS 和 FAT 系统的区别。UFS 的文件访问控制信息肯定是不存在 inode 里的，而是存在具体信息里；对于 FAT 则是存。

文件分配表得分为系统文件打开表和进程文件打开表，对于前者一整个操作系统只有一张，对于后者一个进程有一张，且可以自行管理权限。需要注意，对于线程而言，没有自己的打开文件表，而是依托于进程存在的。

用户口令表是访问控制信息的一种。

系统注册表是软件在操作系统留下的东西。

![31](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACATtqxlFBpWDJAAGuPyDHj0SqNqpIhXQAAmEUaxs_wTBW1s-ox9k9ke8BAAMCAAN4AAM9BA)

本题应该选 B。

辨析软连接和硬链接。这类题主要是记忆，考过挺多次的。

F1 软链出去 F2，那 F2 就是一个独立新的，计数为 1，而 F1 硬链接出去 F3，所以 F1 和 F3 都是 2，删了 F1，F2 独立，不变，所以是 1，F3-1，所以也是 1。

![32](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACATxqxlGrGV-ZzB_pA71jhlpBVRI4PAACYhRrGz_BMFan9fStbQ3jzwEAAwIAA3gAAz0E)

本题应该选 A。

面向程序员的是逻辑号，这样不需要每次写程序都需要根据电脑修改。

![33](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAT1qxlHsTlYTcuOiMfGIkcUIyVH-ggACYxRrGz_BMFbY-i7P9840SQEAAwIAA3gAAz0E)

本题应该选择 B。

这类题很恶心，纯记忆的题，关于 OSI 模型和 TCP/IP 模型有很大的不同，主要体现为：

OSI 模型数据链路层就要实现差错控制，流量控制；网络层需要实现拥塞控制，并且可以无连接和有连接；会话层管理打断点和通信；表示层管理数据格式转换，加密。

![34](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAT5qxlKe4sgxKHa26YhtihbhCWO6IQACaBRrGz_BMFZVXr84H3MEewEAAwIAA3gAAz0E)

本题应该选 B。

2Wlog2V=2×3000×4=24kbps

这类题才是真的非常不好上手，但是经过了 3 刷王道选择题，现在已经基本搞明白了。

首先要注意有没有最大这两个字，没有最大这两个字不需要采用奈奎斯特定理，其次如果给了波特率和比特率的关系，才需要在香农定理的题目里都考虑。

具体想要再练可以去看王道的选择题。

![35](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAT9qxlNMnaRcm-gvNbbs_wwcqnGdggACbhRrGz_BMFbL5wlmZCoAAZ8BAAMCAAN4AAM9BA)

本题应该选 C。

三种方式：停止等待协议，GBN 协议和 SR 协议。中间那个可以累计确认，外面那俩不行。

这几个协议在选择题里倒还好，但是在大题里，一定要引起高度重视。因为 TCP 采用的是类 SR 的协议，没有累计确认。

![36](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAUBqxlPZc3frsueUv11f-_2BybSH1wACbxRrGz_BMFa96p2iQ6nBsAEAAwIAA3gAAz0E)

本题应该选 A。

这类题就是背书题了，主要是看清题目就可以了。

![37](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAUFqxlQXpmJMNW85mtUt4fWZEwj-EwACcRRrGz_BMFaDy63gGS_soQEAAwIAA3gAAz0E)

本题应该选 D。

假设站点距离为 x，那么 RTT 应该是 2x/(2×10^8)，而数据帧应该是 10x。

数据帧 -800bit，那么那么也就是 10y=10x-800，解得 y=x-80，所以应该选 D。

这类题感觉是必考题，除了题目给的信息之外，还需要注意一些字眼，例如单向传播时延，10BaseT，100BaseT 附带的隐含信息。

![38](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAUJqxlV1E9i4AV_7_d7ujqywqsjJxQACiBRrGz_BMFbOS66U8x8k1AEAAwIAA3gAAz0E)

本题应该选 D。

第一个段起始：200，结束：499

第二个段起始：500，结束：999

确认序号是我希望你发什么，也就是我希望你发 1000。

这类题也是不难但是需要小心谨慎。

![39](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAUNqxlXl9lhD5mnOcv_EkYXm2tMAAcsAApUUaxs_wTBWnniisKjEMMoBAAMCAAN4AAM9BA)

本题应该选 C。

16KB 超时，也就是新门限值为 8KB。

所以应该是：

- 1
- 2
- 4
- 8
- 9

过了 4 个 RTT 应该是 9。

注意如果是发送窗口，要考虑对方的接受窗口大小。

![40](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAURqxlZNMLQX8y68lha7zMeg0HxkywACmhRrGz_BMFbASzs0J11FFAEAAwIAA3gAAz0E)

本题应该选 B，属于背书题。

只有信号走的是控制连接。

本题分析错误，应该选 A。

控制指的是发号施令，协调动作的信息，请求下载，退出等。FTP 命令举例，比如说请求下载，请求下载肯定走的不是数据连接（因为只有传数据的时候才是走的数据连接，并且数据连接一旦传输完数据了之后就释放了）

![41](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAUZqxlbyM89NmmGoNcVhA1KNIPwnogACnxRrGz_BMFa1x411HFlnkgEAAwIAA3gAAz0E)

解：

不可以，考虑这样一种情况：

![41 解](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAUVqxlbF4b5taJ0C2spGf94lDW5FUQACnRRrGz_BMFZIsg9RJuUIbAEAAwIAA3kAAz0E)

假设要求 a 到 d 的距离，那么一开始 u 是 a，选择最短的路径是 a-b，那么从 b 出发继续，选择 b-d 到达中断，总花费为 101，然而显然花费最短的路径应该是 a-c-d，总共花费 5。

这道题没什么好讲的，直接过就好了，不过初见端倪，图考的特别频繁。

![42](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAUdqxld38Y73ByuRWA09n2QKz2IyDwACoBRrGz_BMFZbOIC-2VNvRwEAAwIAA3gAAz0E)

解：

(1)

根据数学原理，假设链表长度为 n，将链表分成两部分，k 和 n-k，显然取一个指针先遍历 k 个单位，那么当前指针再向后遍历 n-k 个单位就为空，所以天然的得到 n-k 这个值，而题目要求正是得到第 n-k 个结点。

(2)

1. 定义两个指针 l1，l2，都指向带头结点链表 list 的下一个结点
2. l1 先遍历 k 个单位，如果遍历过程中 l1 是空，那么意味着 k 大于 list 的长度 n，直接返回 0
3. l2 与 l1 共同遍历，直到 l1 为空
4. 此时 l2 指向的结点就是倒数第 k 个结点

(3)

```c++
struct LNode{
  int data;
  LNode* link;
}

void solve(LNode *L){
  // 为空直接返回 0
  if(L->link==nullptr){
    return 0;
  }
  LNode l1=L->link;
  LNode l2=L->link;
  // l1 指针向后 k 个位置
  for(int i=0;i<k;i++){
    // 如果 k 超过 l1 长度，那么直接返回 0
    if (l1==nullptr){
      return 0;
    }
    l1=l1->link;
  }
  // l1 和 l2 共同向前走
  while(l1!=nullptr){
    l1=l1->link;
    l2=l2->link;
  }
  printf("%d",l2->data);
  return 1;
}

```

这道题是链表的基本操作，我觉得没什么好说的，过了。

![43](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAUhqxlrmbbfOfz5F31G-g7QoSuOD7wACqBRrGz_BMFafRcIer3ygMAEAAwIAA3gAAz0E)

解：

(1)

时钟周期：1/500M

一条指令的执行时间：5/500M

中断服务需要的时间：20×5/500M

假设传输 1s 的数据，即传送 0.5MB 的数据，总共要传输 0.5MB/4B=0.125M 次中断。

所以中断需要的时间是：0.125M×20×5/500M=0.125×20×5/500=0.025=2.5%

(2)

假设传输 1s 的数据，即传输 5MB 的数据，总共要 DMA 处理 5MB/5000B=1K 次。

依次 DMA 预处理和后处理开销时间为：500/500M=1/1M。

所以 DMA 总共需要的处理开销时间是：1K/1M=0.1%。

本题考察的是外设相关的知识，我认为这道母题十分重要。核心思路是以运行 1s 为例得到具体的字节数，这样计算会很方便。

此外还需要注意题目的表述（即时钟周期和指令条数变来变去）

总的来讲这类题不会难，但是需要注意这类题可以出变种，例如 2016 年的真题，一些问题留到那道题解释。

> 20261213：列出来一个个分析即可，这道题我当初暑假做的时候就是对的。

![44 1](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAdlqx2waHjqnUDIi9RTLiQKLw7c75QACTxBrGz_BOFYiO0sBHz3kpwEAAwIAA3gAAz0E)

![44 2](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAdpqx2wt96eMWfiXXxCKMfAkBIEjrQACUBBrGz_BOFaixxYCxqef3AEAAwIAA3gAAz0E)

这类题非常经典，在 15/22 年真题也考了差不多的内容。

主要就是要辨析清楚每一个小步骤到底做了什么事情。

C5 (R0)->A R0out, Ain

C6 (R1)->MAR R1out, MARin

C7 M(MAR)->MDR MemR, MDRinE

C8 (MDR)+(A)->AC MDRout, ACin, Add

C9 (AC)->MDR ACout MDRinE

C10 (MDR)->M(MAR) MemW, MDRoutE

我觉得这类题还是得多做。

假设换一个任务，将这些数据存入 (R3)，那么：

C10 应该是：

C10 (R3)->MAR

C11 (MDR)->M(MAR) MemW, MDRoutE

其实都是类似的，主要还是要记住具体流程，尤其是 C1 到 C4 指令阶段。

![45](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAdtqx2yKVXsqCuKFe0UZcLcm28U55QACUhBrGz_BOFYo25Q2feuGMAEAAwIAA3gAAz0E)

```c
func P1(){
  while(1){
    produce();
    P(空位); N
    互斥锁 1
    put();
    互斥锁
    V(奇数);
    V(偶数);
  }
}

func P2(){
  while(1){
    P(奇数); 0
    互斥锁
    getodd();
    互斥锁
    V(空位);
    countodd();
  }
}

func P3(){
  while(1){
    P(偶数); 0
    互斥锁
    geteven();
    互斥锁
    V(空位);
    counteven();
  }
}
```

```c
semaphore mutex=1; // 互斥锁
semaphore empty=N; // 缓冲区空位
semaphore num_odd=0; // 奇数的个数
semaphore num_even=0; // 偶数的个数
func P1(){
  while(1){
    n=produce(); // 生成一个数
    P(empty); // 请求缓冲区空位
    P(mutex); // 互斥锁
    put(); // 放数
    V(mutex); // 释放互斥锁
    if(n%2==1){ // 判断这个数是奇数还是偶数
      V(num_odd); // 如果是奇数，则生成 num_odd 信号
    }else{
      V(num_even); // 如果是偶数，则生成 num_even 信号
    }
  }
}

func P2(){
  while(1){
    P(num_odd); // 消耗一个奇数位置
    P(mutex);
    getodd(); // 访问缓冲区得到奇数
    V(mutex);
    V(empty); // 释放一个缓冲区空位
    countodd(); // 统计奇数个数
  }
}

func P3(){
  while(1){
    P(num_even);
    P(mutex);
    getodd();
    V(mutex);
    V(empty);
    countodd();
  }
}
```

咸鱼六部曲：

1. 分析总共有几个人
2. 用中文描述每个人的动作，以及是否需要循环
3. 分析这个动作前需要 P 什么，有 P 就有 V
4. 分析互斥锁以及变量初值
5. 检查连续的 P 是否会导致死锁
6. 誊写并且检查

本题是经典的生产者消费者问题，只是做了一点简单的变式。

![46](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAdxqx3BWG6KI2qXLnnQL6b4R-xlcQAACfhBrGz_BOFb0V97EjWKhmQEAAwIAA3gAAz0E)

解：

(1)

题目的表述是“访问”。访问虚地址的目的是为了得到物理地址，由于题目里没有提到 cache，所以得到物理地址之后还需要根据这个物理地址去拿到东西。

页面大小为 4KB，则为低 12 位，所以：

2362H 的页号为 2，1565H 的页号为 1，25A5H 的页号为 2.

访问 2362H，首先访问 TLB，由于 TLB 为空，所以访问页表，根据页号 2 得到物理页框号 254H 并写入 TLB，得到物理地址后再进行访问内存得到数据，总计：10+100+100=210ns

访问 1565H，首先访问 TLB，由于 TLB 为空，所以访问页表，发现页表内没有，由于分配的物理页框是 101H 和 254H，且 254H 刚被访问了，由 LRU，将 101H 分配给页号 0，缺页异常结束后，信息写入页表和 TLB，指令回到读 TLB，，得到物理地址后访存，总计：10+100+10^8+10+100=100000220ns

访问 25A5H，读 TLB，得到物理地址后访存，总计：10+100=110ns

(2)

由上分析可知是 101H

本题其实不难，不过近些年的考研不会考这么简单了。主要是要捋清楚页号，页框之间的逻辑以及分配问题（不过选择题还有可能这么考，例如 21 和 22 年的选择题都有）

此外还需要注意，缺页异常结束后数据直接写入 TLB。

> 20261213：其实从这道题开始，才要分析清楚多个过程，比如说包括进入内存之类的。
>
> 这道题没 cache。

![47 1](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAd1qx3K_-wABGUe1v-ElbZ3cCnwUNQQAAocQaxs_wThWNn0zLs4YUFUBAAMCAAN4AAM9BA)

![47 2](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAd5qx3LUsOyvPuwIVOpUqBZ3CwlymAACiBBrGz_BOFZrfvan7j3GCQEAAwIAA3gAAz0E)

解：

(1)

202.118.1.0/24，可以拆分为：

202.118.1.0 - 202.118.1.127

202.118.1.128 - 202.118.1.255

所以，可以分配给局域网 1 的地址是：202.118.1.0/25，分配给局域网 2 的地址是：202.118.1.128/25。

(2)

局域网 1 的路由：202.118.1.0 255.255.255.128 / E1

局域网 2 的路由：202.118.1.128 255.255.255.128 / E2

域名服务器路由：202.118.3.2 255.255.255.255 202.118.2.2 L0

互联网路由：0.0.0.0 0.0.0.0 202.118.2.2 L0

(3)

202.118.1.0 255.255.255.0 202.118.2.1 L0

这道题我记得在最开始做的时候，云里雾里，是因为需要注意，采用/的记录方法等价于网络号 + 子网掩码。

此外还可以注意，对这类题还可能结合 NAT 考（而且非常常见）

> 20261213：是，早年的真题我现在看下来大题都考的特别常规。

## 408 2010 真题 2 刷

- 分数为 138
- 第 16 题没有一个选项一个选项分析，用的显然正确分析，导致低级错误认为 3 也是对的
- 第 27 题分析出来是皮特松算法了，但是仔细看选项直接选的
- 第 43 题 -2，想当然分析导致错误，二地址指令默认存储在目的操作数，而不是源操作数。
- 第 44 题 -2，想当然认为块内地址是 32B，实际上应该是 64B
- 第 45 题 -4，这个需要着重注意，不是低级错误。首先是一个低级错误，加法减法算错；其次是算数据传输时延，也就是转一圈的时间除以磁道数，这个还是第一次想明白怎么算。

![1](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACAd9qx7CDmiJU2MZ1spWrfrDErbyqXQAC1hJrGz_BQFZ7oiDf9VGuAQEAAwIAA3gAAz0E)

本题应该选 D。

进行模拟：

对于 A，进栈 abcd，退栈 dc，进栈 e，退栈 eb，进栈 f，退栈 fa。

对于 B，进栈 abc，退栈 cb，进栈 d，退栈 da，进栈 e，退栈 e，进栈 f，退栈 f。

对于 C，进栈 ab，退栈 b，进栈 c，退栈 ca，进栈 de，退栈 e，进栈 f，退栈 fd。

对于 D，进栈 a，退栈 a，进栈 bcdef，退栈 fedcb。

所以选择 D。

对于这类题不会难，多检查一下就可以了。

![2](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA1VqyOWUq2n5TGKsaenaRM29LWCDcAACKBNrG6T-SFYb5_-S5rQgXQEAAwIAA3kAAz0E)

本题应该选 C。

受限队列，两端入队一端出队。

对于 A，a，ba，bac，bacd，bacde。

对于 B，a，ba，bac，dbac，dbace。

对于 C，a，不行了。

对于 D，a，ba，cba，cbad，acbad。

这类题也不难，主要还是要搞清楚受限如何受限

![3](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA1ZqyOcEI9D8vCzcOFvfcczLY3GYXgACLBNrG6T-SFazQgABNm1OJ38BAAMCAAN4AAM9BA)

本题应该选 D。

后序线索二叉树遍历即 dbca，后序线索二叉树是沿虚线走的，显然选 D。

![4](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA1dqyOerPprN9wLKF0w95RAMvj7pcwACLRNrG6T-SFZBKvmLpzljYgEAAwIAA3gAAz0E)

本题应该选 C，如下图所示：

![4 解](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA1hqyOkNcS6J1NpauJLvUg3tJVWl1wACLxNrG6T-SFZT6OcCVL_DXQEAAwIAA3cAAz0E)

![5](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA1lqyOkgFNQ-sO4lqZlvjigXNV0LRQACMBNrG6T-SFY3QwZfm2JfqAEAAwIAA3gAAz0E)

本题应该选 B。

公式度的和 +1=边 +1=结点数。

所以，20×4+10×3+1×2+10×1+1=123=20+10+1+10+n=41+n，所以 n=123-41=82。

![6](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA1pqyOnKvqQxxf5rQ2qv7MoSStWlYwACMhNrG6T-SFaT1L8MEu4G8QEAAwIAA3gAAz0E)

本题应该选 A。

这类题应该在掌握哈夫曼树的基础上然后看清题目举反例做。显然取 1,2,3,4,5 构造出来的树不是完全二叉树。

![7](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA1tqyOqe9NvrQBCT20FXy6wo2yWF9gACNBNrG6T-SFayNPlTguyefgEAAwIAA3kAAz0E)

本题应该选 C。

必须连通，所以让 6 个结点的边最大 +1 即可，也就是 6×5/2+1=16，也就是 C。

![8](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA1xqyOrennJ5opDZoViD7OFAGTeSNQACNRNrG6T-SFa-2LhkQMowZQEAAwIAA3gAAz0E)

本题应该选 B。

- a
  - b
    - ced
    - ecd
  - ebcd

所以总共是 3 个，也就是 B。

这类题也不难，重点是捋清楚。

![9](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA11qyOtNrnP_9kzw7dyrlHJomfR-1QACNxNrG6T-SFZwB1JQF8zs2wEAAwIAA3gAAz0E)

本题应该选 B。

本题考察的是折半查找判定树，绘制如图：

![9 解](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA15qyOuuo2N7BlHCN5WBVpOa0raa8gACORNrG6T-SFZXqkP2KxllXQEAAwIAA3kAAz0E)

所以应该是 5。

搞清楚本质。

还有一类考法就是计算关键字比较次数，这个也需要注意。

![10](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA19qyOvKVsnZ2lvJdb_jcixgxh3dQAACOhNrG6T-SFYg7Mz5fomlpQEAAwIAA3gAAz0E)

本题应该选 D。

递归次数与一开始的初始数据有关，和长短分区和先后无关，因为无论是先处理谁，最后都是一样的结果（和处理顺序无关）

这道题初上手反套路。

比较可能考的是各类排序的性质，比如说快排不稳定等，以及优缺点。

![11](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA2BqyOxiLleXUnKDpkPLa-PNdjAcFQACTBNrG6T-SFZKV3e0T5-LrgEAAwIAA3gAAz0E)

本题应该选 A。

比较的是排序猜测，09 年真题也考了。对每个排序理解清楚是什么意思就可以了。

![12](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA2FqyOy-hihqHCKDFKbv9AKwaojg8AACdhNrG6T-SFZoUxTC93Ee1QEAAwIAA3gAAz0E)

本题应该选 D。

对于 1，提高 CPU 时钟频率，在更高频的 CPU 跑程序肯定会更快，23 就不说了。

![13](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA2NqyO0G1FEcjKkFpnUSgqHMEDjUzgACeBNrG6T-SFakT84MMGQKCAEAAwIAA3gAAz0E)

本题应该选 B。

这类题转换成十进制计算然后判断是最快的，r1=FEH=1111,1110B=-2，r2=1111,0010B=-1-13=-14，r3=90H=1001,0000B=-128+16=-112，r4=F8H=1111,1000B=-8。

所以，r2×r3 显然溢出

![14](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA2RqyO3IDblSadfxSd8cmOekYJEGoAACehNrG6T-SFZkKZmxQ6OzaQEAAwIAA3kAAz0E)

本题应该选 B。

1 显然正确，2 显然错误。

对于 3，变大再变小不会，正确，对于 4 会导致精度丢失，所以错误。

应该选 1,3

考察单精度浮点数双精度浮点数，int，long，long long 等类型的转换，需要注意溢出和精度丢失问题。

![15](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA2VqyO49goycw-4NQw5eUnFMhv_qUgACexNrG6T-SFZbcGNcGBqJ0QEAAwIAA3kAAz0E)

本题应该选 D。

2K×4 位需要 8 块组成 8K×8 位，但是由于先进行位扩展，所以可以视为 2K×8 位组成 8K×8 位的存储器。

8KB=2^13B，也就是 000H-FFFH 地址 B1FH 的 B 是 1011，所以应该是第 2 块，2K×8 位，也就是 1000,0000,0000B=800H，所以选择 D。

这类题也不会难，重点在于捋清楚。

![16](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA2ZqyO8mzKuo32O_D3BXYX9Iv2eCswAChxNrG6T-SFadBElKMA7FhQEAAwIAA3gAAz0E)

本题应该选 A。（低级错误选为 D，因为没分析 3）

对于 1,2，显然正确。对于 3，ROM 显然不可以用来做 cache；对于 4，只有 RAM 需要刷新，ROM 不用刷新，所以应该选 C。

![17](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA2hqyPCRyVEKygWPekvWU8I_f37hvAACiRNrG6T-SFbfbVDAQYIx-QEAAwIAA3gAAz0E)

本题应该选 D。

page 未命中说明不在内存，所以 tlb 和 cache 必不可能命中。

![18](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA2lqyPDEOiFgy7ovIpvAuKAG4-nLAQACixNrG6T-SFbJ_HngYmTNwAEAAwIAA3gAAz0E)

本题应该选 B。

可见与不可见需要深度辨析，汇编程序员可见的是 PC，通用寄存器组，状态寄存器（只能看到不能改）

这类题也是经典题目，需要区分透明和可见。透明的意思是感觉好像不存在，所以这道题透明的应该是 MAR，MDR 和 IR。

![19](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA2pqyPESQ92JRzzB3nmIjHQVJ3ymlQACjBNrG6T-SFa4jvvBtr--OAEAAwIAA3gAAz0E)

本题应该选 A

旁路转发是解决数据冲突的方式（除了 load-use），本题 BCD 则是三种冲突的方式。

20 题超纲。

![21](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA2tqyPFI5zxKdyVzc-Ng3nRZODapZgACjRNrG6T-SFbrKoG_LS0zAAEBAAMCAAN4AAM9BA)

本题应该选 A。

中断分为两个主要的阶段，中断响应与中断服务程序的执行。前者是硬件执行的，后者是操作系统负责的。

硬件，也就是 CPU 负责硬件关中断，保存 PSW，PC 以及找到中断向量的入口地址。

操作系统负责后续的。

根据题目，BC 可以排除（因为一开始就是关中断）

对比之下应该选择 A。

![22](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA2xqyPJURPsYmp8AAQpjKGovmgWdD4sAAo4Taxuk_khWmNUH2iQbY9oBAAMCAAN4AAM9BA)

本题应该选 D。

其实吧所有数据乘起来就好了，也就是 1600×1200×24×85×2=D。

![23](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA21qyPLzJvwOFpNdOommcQgxU58KJwACjxNrG6T-SFYZrqzk4-5LFQEAAwIAA3gAAz0E)

本题属于背书题，选 A。

![24](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA25qyPMC2kKOVmbKiRiDriW-rpp8DAACkBNrG6T-SFaLNs4UPRz_dAEAAwIAA3gAAz0E)

本题应该选 C。

导致创建新进程主要是看有没有创建新的 PCB，对于 1 和 3 都要，对于 2 则是让进程从运行态进入阻塞态，所以 2 排除，应该选 1 和 3。

![25](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA29qyPNl-zQ3sIPFeJHQ3SZc8EleowACkhNrG6T-SFYLUayf0dq01AEAAwIAA3gAAz0E)

本题应该选 B。

如果要有等待的进程，那么当前信号量应该是负数，所以 AC 排除，可用为 1，即 B。

![26](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA3BqyPOpDAwIO2FfP_irG5Y62qAr4AACkxNrG6T-SFafnElii1JRwQEAAwIAA3gAAz0E)

本题应该选 A。

对于 BC，刚完成 io 应该提升优先级

对于 D，考虑抢占式优先级调度，如果已从就绪态变成运行态，优先降低会导致完全一上处理机就下去。

![27](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA3FqyPR5t4OLz8hSgMPMPfuju_uwwwAClRNrG6T-SFbmyWbdzCGOIwEAAwIAA3gAAz0E)

本题应该选 D（低级错误选为 B，因为没看完题目）

做这种题的时候考虑经典模型，显然这道题是皮特松算法，会导致让权等待，但是不会导致题目里这两个，所以选 D。

![28](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA3JqyPS49rK_ct4vtoShvSoOWz2u7gAClhNrG6T-SFYr8JJq1TnmNgEAAwIAA3kAAz0E)

本题应该选 B。

这类题最重要的事情是：每次需要重新排序最短长度，而不是保持不变。

![28 解](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA3NqyPVUlCwuAn8b4Lr-i1wxEkPTSgACmhNrG6T-SFbnTVuuJJ8FMwEAAwIAA3cAAz0E)

![29](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA3RqyPV4HT8jb1v1LklQbp--x2IQBgACnRNrG6T-SFatUnP0G_wyXAEAAwIAA3gAAz0E)

本题应该选 B。

一页内最多可以存在 512 个表项，也就是 9 位，所以 2 级页号是 9，页目录号是 16-9=7，所以选 B

![30](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA3VqyPhcy9qZiZRBKJSUHSTx67krzwACohNrG6T-SFb2wCA61qCu2wEAAwIAA3gAAz0E)

本题应该选 C。

256B/4B=64，即一块磁盘可以存 64 个，所以，总共应该是（4+2×64+64×64）×256B。

也就是（1+2×16+64×16）KB=（1+32+2^10）KB=（1+32+1024）KB=1057KB。

![31](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA3ZqyPj2Ad13UB566fUB7a7c3tdD4QACphNrG6T-SFa28s3pSRTh0QEAAwIAA3gAAz0E)

本题应该选 C，显然不解释了。

![32](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA3dqyPkWxCcSkdZa9OYtYx1w62smhQACpxNrG6T-SFa42fb80eoR5AEAAwIAA3gAAz0E)

本题应该选 B。

中断处理的全流程，见 [以 scanf 分析设备管理](/posts/npee/os/#%E4%BB%A5-scanf-%E5%88%86%E6%9E%90%E8%AE%BE%E5%A4%87%E7%AE%A1%E7%90%86)

![33](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA3hqyPmmKCiM_YBgK9IqdtOjlIJu7QACqBNrG6T-SFYhCfXGjcQQdwEAAwIAA3gAAz0E)

本题应该选 C，属于背书题，不解释了。

![34](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA3lqyPnAlv_L-q95PFGFuplmi-fSkQACqRNrG6T-SFbdUCG9OYGP_wEAAwIAA3gAAz0E)

本题应该选 C。

首先计算分组数，1000x=98000+20x，解得 x=1000。

走过一段链路的时间是 1000B/100Mbps=80us。

显然平着走是最短的，经过 2 个路由器，也就是 3 段链路，所以 1002×10us=C。

这类题感觉最难的也就是考 2025 年真题那样子，好好分析即可。

![35](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA3pqyPnNLZ38Y-qfqqfxFUQm4B2ZawACqhNrG6T-SFZR-YaZ2J8F8AEAAwIAA3gAAz0E)

本题应该选 D。

背书题，RIP 协议 16 跳代表不可达。

![36](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA3tqyPnciDeXvAQLqItVdo7Dt3rz4wACqxNrG6T-SFattU5wXvV2lAEAAwIAA3kAAz0E)

本题应该选 C。

背书题。

不过值得注意的是，源点抑制在新版本的 ICMP 被废除了。

![37](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA3xqyPnpahFnJYP4OMHFDNMbC9daYQACrBNrG6T-SFYzH6O_g2gBqwEAAwIAA3kAAz0E)

本题应该选 B。

248=255-7=1111,1000B。所以子网数为 32，可分配地址减去网络地址和广播地址是 6.

此外还需要注意，可分配，可用都指的是应该挖去网络地址和广播地址，而 ip 数，之类的表述不需要挖去。

![38](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA31qyPn6QAQns0ApyRQsHIEfovhvKwACrRNrG6T-SFbEPbAbenjayAEAAwIAA3gAAz0E)

本题应该选 D。

属于背书题。

广播风暴可以使用路由器和 vlan 抑制

冲突域可以用网桥和交换机划分

中继器和集线器只是对信号整形放大。

![39](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA35qyPoI0pffuHbofs4TZhGf0tRFUQACrhNrG6T-SFa_oqM4ZVA7UQEAAwIAA3kAAz0E)

本题应该选 A。

拥塞窗口为 4，也就意味着当前甲最多可以发送 4 个单位数据，题目要求是发 2 个单位，所以应该是：

1,2，3 和 4 待发送。

收到了 1 的确认，所以拥塞窗口：2,3,4,5（然后有可能是到 6，也有可能是 6,7,8,9）

但是接收窗口只有 2 了，所以发送窗口变为 2,3

而 2 已经发送未确认所以不需要再发，所以还可以发 3，也就是还可以发 1000B。

这类题也是很经典的题目，从早年考到了近些年年份。

![40](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA39qyPoYnNhve5S2DB8W155dAAHhzIAAAq8Taxuk_khWakxhHUc5DpMBAAMCAAN5AAM9BA)

本题应该选 A。

背书题。

![41](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA4BqyPooi8mn3GA7l3Y3QHVP6vMQWwACsBNrG6T-SFadtTbfzbqMdQEAAwIAA3gAAz0E)

解：

(1)

| 关键字 | 关键字乘 3 | 最大 | 模 |
| ------ | ---------- | ---- | -- |
| 7      | 21         | 21   | 0  |
| 8      | 24         | 21   | 3  |
| 30     | 90         | 84   | 6  |
| 11     | 33         | 28   | 5  |
| 18     | 54         | 49   | 5  |
| 9      | 27         | 21   | 6  |
| 14     | 42         | 42   | 0  |

由装填因子可知长度为 10。

所以最终应该是：

| 下标   | 0 | 1  | 2  | 3 | 4  | 5  | 6  | 7  | 8 | 9  |
| ------ | - | -- | -- | - | -- | -- | -- | -- | - | -- |
| 关键字 | 7 | 14 | 空 | 8 | 空 | 11 | 30 | 18 | 9 | 空 |

(2)

查找成功的概率：

| 关键字           | 查找次数 |
| ---------------- | -------- |
| 7                | 1        |
| 8                | 1        |
| 30               | 1        |
| 11               | 1        |
| 18               | 3        |
| 9                | 3        |
| 14               | 2        |
| 总比较次数       | 12       |
| 成功平均查找长度 | 12/7     |

查找失败的概率：

| 散列地址         | 比较次数 |
| ---------------- | -------- |
| 0                | 3        |
| 1                | 2        |
| 2                | 1        |
| 3                | 2        |
| 4                | 1        |
| 5                | 5        |
| 6                | 4        |
| 总比较次数       | 18       |
| 失败平均查找长度 | 18/7     |

由于是 mod7，所以算到这里就结束了，总共是 18，也就是 18/7

这种题历年考了 2 次，不难但是要注意留档。

![42](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA4FqyPo3STA0nAQ0j3QqfXC6nvpiZAACsRNrG6T-SFbCfr0qkk9miwEAAwIAA3gAAz0E)

解：

(1)

根据数学原理，以第 p 个数前的序列记为 a，后面记为 b，则 ab 的转置为 b 的转置 a 的转置，分别再对 b 的转置 和 a 的转置 进行转置，得到需要的序列。

(2)

```c++
void reverse(int A[],int l,int r){
  while(l<r){
    int tmp=A[l];
    A[l]=A[r];
    A[r]=tmp;
    l++;
    r--;
  }
}

void solve(int A[],int p,int n){
  reverse(A,0,p-1);
  reverse(A,p,n-1);
  reverse(A,0,n-1);
}
```

(3)

时间复杂度：O(n)

空间复杂度：O(1)

解 2：

(1)

1. 设置一个辅助数组 tmp，长度为 n
2. 将第 A[(i+p)%n] 位的数组复制到 tmp[i]
3. 将 tmp 的每一位复制回 A

(2)

```c++
void solve(int A[],int p,int n){
  int tmp[n];
  for(int i=0;i<n;i++){
    tmp[i]=A[(i+p)%n]
  }
  for(int i=0;i<n;i++){
    A[i]=tmp[i];
  }
}
```

(3)

时间复杂度：O(n)

空间复杂度：O(n)

考数组的题就看有没有写过了，几秒内没有想出最优解直接暴力也可以拿大多数分数。

![43](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA45qyeiJkbEeVJ480g0ZfhmXAAFyr1gAAq0Raxuk_lBWBWpFKOuYZrsBAAMCAAN4AAM9BA)

解：

(1)

OP 有 12 到 15 4 位，所以是 16 条指令。

根据图，Md 有 3 位，Md 和 Rd 共 0 到 5 也就是 6 位，所以 Rd 是 3 位，也就是 8 条指令。

由于贮存地址空间大小为 128KB，按 16 位的字编址，所以地址空间是 128KB/16bit=128KB/2B=64KB，也就是 2 的 16 次方，所以 MAR 是 16 位。

字长 16 位，所以 MDR 需要 16 位。

(2)

看指令的最后一行，意思是当前寄存器中读一个值（该值为 16 位），以当前指令的下一条指令为基准，向上和向下偏移。

显然整个地址空间都可以被覆盖，所以目标地址范围是 0000H-FFFFH。

(3)

确定 OP 码：0010B

确定源操作数操作方式：寄存器间接寻址，001B

确定源操作数 Rs：4，也就是 100B

确定目的操作数操作方式：寄存器间接、自增，也就是 010B

确定目的操作数 Rd：5，也就是 101B。

组合起来，0010,0011,0001,0101B=2315H

该指令的意思是：从 R4 中取出 1234H 解析数据得到 5678H；从 R5 中取出数据 5678H 解析数据得到 1234H，5678H+1234H=68ACH，~~覆盖 R4 中的地址数据 1234H 指向的数据 5678H~~，然后 R5 中的数据 5678H+1

综上所述，~~存储单元 1234H 的数据从 5678H 变为 68ACH~~；R5 中的数据从 5678H 变为 5679H。

这类题最重要的就是看清楚题目格式，不要想当然自己觉得怎么解释就是怎么解释。

还有就是要注意按字编址还是按字节编址，这道题是少见的按字编址。

本题 -2，想当然分析导致，二地址指令默认存储在目的操作数，而不是源操作数。

![44](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA49qyejCV5RYuu0zbPtvoPPpKBPEzAACrxFrG6T-UFZ9q3WFfYNHnQEAAwIAA3gAAz0E)

解：

(1)

主存空间：256MB，也就是 28 位。

8 个 cache 行，也就是 3 位，采用直接映射，无需缩减位数。

cache 行大小 64B，也就是 6 位。

tag 位=28-3-6=19 位

cache 至少需要 tag 位和有效位，所以每一个 cache 行需要额外的 20 个位。

所以一个 cache 行需要 64×8bit+20bit=532bit，总共有 8 行，所以是 8×532bit=4256bit。

(2)

`a[0][0]` 放在 320=000,0140H。

由于 31=1,1111B，31×4=111,1100=7CH，所以 `a[0][31]` 是 000,01BCH。~~将倒数第 2 位取出即 BH=1011B，取前三位也就是 101B=5。~~

~~所以在第 5 组。~~

将 1BCH 展开，即 0001,1011,1100B，取 110B，也就是 6。

由于一行是 256 个数据，又要 256+1，所以 257=1,0000,0001B，×4 也就是 100,0000,0100B=404H。所以 `a[1][1]` 是 000,0544H。~~将倒数第 2 位取出即 4H=0100，取前三位也就是 010B=2。~~

~~所以在第 2 组。~~

将 544H 展开，即 0101,0100,0100B，取 101B，也就是 5。

块内地址是 64B，而不是想当然的 32B

(3)

一个 cache 行可以容纳 64B/4B=16 个数据。

程序 A 数据命中率为 1-1/16=15/16=93.75%

程序 B 数据命中率为 0%

这类题挺常考的，可以注意一下几类 cache 的分析方式。

![45](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA5BqyejV58wmvCWSj8ZZzGHxSzYebQACsBFrG6T-UFZUyd-IXyf5ZQEAAwIAA3gAAz0E)

解：

(1)

2KB=2×8Kbit=16Kbit=16×1024bit=16386bit。

所以本题采用位图法进行管理。

(2)

没有明确给最大磁道是多少，所以只能将 CSCAN 视为 CLOCK。

磁盘时延=寻道 + 旋转 + 寻址 + 读数据

沿增大的方向移动，所以访问序列为：100,120,30,50,90，总共需要访问 20+90+60=~~180~~ 个磁道。

~~所以寻道消耗 180ms。~~

所以寻道消耗 170ms。

一分钟旋转 6000 次，也就是 1 秒旋转 100 次，也就是 5ms 旋转 0.5 次。

所以旋转消耗 20ms。

~~对每个磁道随机读取 1 个分布的扇区，由于有 100 个扇区，所以可以视为 5ms/100，也就是 0.05ms~~

~~所以寻磁道需要消耗 0.2ms。~~

数据传输的意思是，10ms 转 1 次，所以 10ms/100=0.1ms，一圈的时间除以 100 得到数据传输时间。

4 次总共是 0.4ms

~~所以总计 200.2ms。~~

所以总计为 190.4ms。

(3)

FIFO。

Flash 存储器可以随机寻址，寻址时延接近为 0，所以按照 FIFO 最好。

![46](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA5Fqyejqot5jRqPRL335QaLO7OXV5wACsRFrG6T-UFaRqF_HHJHadAEAAwIAA3kAAz0E)

(1)

逻辑地址空间为 64KB，所以总计 16 位，由于页内地址为 1KB，占 10 位，所以页号为前 6 位。

17CAH=0001,0111,1100,1010B，取前 6 位 00,0101B，也就是页号为 5。

(2)

采用 FIFO，显然应该替换掉最早装入的，也就是页号 0。将物理页框号 7 分配给页号 5，所以物理页号为 00,0111B，拼接也就是 0001,1111,1100,1010B=1FCAH。

(3)

采用 CLOCK 算法，找出近期访问位为 0 的页并淘汰，如果当前页为 1 那么将 1 改为 0。

扫一圈所有页都是近期访问，所以都改为 0，从开始重新扫描，所以选逻辑页为 2 对应的物理页框 2=00,0010B，拼接可得 0000,1011,1100,1010B=0BCAH。

![47](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA5Jqyej-eycddQdOAzED_JCCVbKPLAACshFrG6T-UFaAkCUTVxJgRQEAAwIAA3gAAz0E)

解：

(1)

RTT=4km/200000(km/s)=20us。

所以最短经过 10us，最长经过 20us。

(2)

除数据帧之外总共消耗 6+6+2+4=18B，最大的数据是 1500B。

甲的数据传输时间是 1518B/10Mbps，乙的数据传输时间是 64B/10Mbps

所以总时间消耗是 RTT+(1518+64)B/10Mbps= RTT+(12656)/10Mbps=20us+1265.6us=1285.6us。

所以数据传输速率是 1500B/1285.6us=1.16677B/us

注意这里求的是有效数据传输速率，而不是求利用率。

## 408 2011 真题 2 刷

- 分数为 142
- 第 9 题，回路的定义是 a-b-c-a，要回到本身，而简单路径的定义是没有重复路径的结点
- 第 42 题 -1，算法题没写最优解（二分法），问题不大
- 第 43 题 -2，第 4 问整体逻辑错误。第四问问的是带符号数，而我回答了有符号数相关的内容。并且这道题考察的是计算机内部如何比较，也就是得从硬件层面出发，而不是看 OF 标志位
- 第 47 题 -3，文件系统与磁盘。本题结合磁盘来考，需要注意从磁盘的角度分析

![1](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA5NqygHvMaUDuO0PKKYGFbuAYdg0kAACsxFrG364UVbmLJKbCy5VYwEAAwIAA3kAAz0E)

本题应该选 A。

令 $t$ 是次数，则 $2 + 2\times2 + \cdots + 2\times2^t = 2^{t+2}-2 = n/2$

变形得 t=logn，所以应该选择 A。

这类题最重要的事情就是一步步算出来，而不是想当然直接脑子想。

![2](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA5RqygLY-flLIBWVRstxlKpvZC983gACtBFrG364UVagoxdsmY0f7wEAAwIAA3kAAz0E)

本题应该选 B。

以 d 为开头的元素，也就是一开始的入栈顺序是 abcd，然后 d 出栈。

所以从后面开始，有可能是：ecba，ceba，cbea，cbae，总共 4 种。

这类题纯模拟，只要不出错就可以了。

![3](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA5VqygM_NWC0xHXM_R1DTZUe0n4XwwACtRFrG364UVZK5WJoS8FuYAEAAwIAA3kAAz0E)

本题应该选择 B。

本题插入第一个元素后，f 指向 A0，r 指向 A0，出队，r-1，指向 n-1。

这类题有 4 种变式，可以注意题目的要求。

这类题的做法就是假设已经有了第一个元素，然后出队一次（只动 rear 指针），得到初始值。

![4](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA5ZqygQFPTSUSI9koR1MdgXSfjellgACtxFrG364UVaudXAovhio-AEAAwIAA3gAAz0E)

本题应该选 C。

完全二叉树至多有一个度为 1 的结点，假设度为 0 的节点个数为 n0，度为 2 的节点个数位 n2，度为 1 的结点个数为 n1（只有可能是 0 或 1）。

可以列出公式：n0+n1+n2=n1+2n2+1=768，化简可得 n0=n2+1，所以 2n2+1+n1=768，2n2+n1=767。

为了让 n2 有解，所以 n1 取 1，所以 2n2=767-1=766，n2=766/2=383。

所以 n1=n2+1=384，也就是 C。

![5](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA5dqygT0fcBW1mThPoIMON-25XBUpAACvBFrG364UVaas4JYRKgKQQEAAwIAA3kAAz0E)

本题应该选 C。

对于 A，可以构造出全向右的树。

对于 B，假设前序遍历为 1,2,3,4，中序遍历为 2,3,4,1，可以绘制出树，并且可以确认后序遍历确实是 4,3,2,1

对于 C，假设前序遍历为 1,2,3,4，中序遍历为 3,2,4,1，可以的到后序遍历为 3,4,2,1。

对于 D，可以构造全向左的树。

先序/后序/层次遍历和中序遍历可以确认一棵树

本题就是一个个去判断，主要是恶心。

![6](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA5hqygUEbnEm8KxkK5Qe8j3ysi307gACvRFrG364UVY2kVoahZ4QVwEAAwIAA3kAAz0E)

本题应该选 D。

这类题使用特值法会特别快，假设有一棵树，如图所示：

![6 解](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA5lqygXMWLK5j_rho5mq2xLyOb4bdQACvxFrG364UVZIxtWgKwza0gEAAwIAA3cAAz0E)

![7](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA5pqygXevZrWe8OxO5JxHAABgyt8_Q0AAsARaxt-uFFWR6Zbd04Wp9IBAAMCAAN5AAM9BA)

本题应该选 A。

绘制出 A 对应的树求其中序遍历序列，发现 94 冲突。

二叉排序树，我认为这类题求中序遍历比我一开始想的绘制树取硬想来的快很多。

![8](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA5tqygYHtcKWOY7frf-UZ9eXB0uklQACwRFrG364UVagSdGQGc6GiwEAAwIAA3gAAz0E)

~~本题应该选 D。~~

本题应该选 C。

简单路径的意思是没有重复结点的路径，~~1 显然正确~~；对于 2 显然错误，对于 3 显然正确，所以应该选 D。

因为上面的解释，回路是包含自己本身的，所以 1 是错的。

多用特值法举例。

需要注意，邻接矩阵存储稀疏图会有大量的 0（0 也是数据）。

![9](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA5xqygZozgR1tWNQnD92XPQZAzDICQACwxFrG364UVZOxuq-dGPSlwEAAwIAA3kAAz0E)

本题应该选 D。

对于 1，装填因子越大，说明元素越多，越容易冲突，所以 1 错误。

对于 2 和 3 显然正确。

![10](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA51qygcm5Suwzucq0IIGnVuaRYU_HgACxBFrG364UVbiBpNl07B3wgEAAwIAA3kAAz0E)

本题应该选 A。

快排只能用顺序存储，属于背书题。

![11](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA55qygdI2tF5Gychg96uUgrFZ4zhFAACxRFrG364UVabfm1hhEIxtQEAAwIAA3kAAz0E)

本题应该选 B。

如图所示，将 18 插入尾巴，先和 10 比较，交换，然后和 25 比较，不交换。

![11 解](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA59qyge3kmuUyt1dcRkhoXfu9cDroQACxhFrG364UVbnziE--xM56gEAAwIAA3gAAz0E)

这就是前面说的，需要注意即使不换也要比较。

![12](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA6BqygfJDPhzwfZvi1yDXQmgDGhF1wACxxFrG364UVaH1PwlShleUwEAAwIAA3kAAz0E)

本题应该选 D，背书题。

![13](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA6FqygfchQJLUApH6h-vMVpn1wILAgACyBFrG364UVbjCW8nY-AJ3AEAAwIAA3kAAz0E)

本题应该选 A。

符号位：1

8.25=1000.01=1.00001×2^3，所以阶码为 3+127=130=1000,0010B。

尾数为 0001。

拼起来，也就是 1100,0001,0000,0100,0000,0000,0000,0000B=C104,0000H，也就是 A。

![14](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA6Jqygizp9VgmB8YrST3xgd5o_QuuAACyhFrG364UVbwnDYqZKlXzwEAAwIAA3kAAz0E)

本题应该选 B。

但是注意，CDROM 可以随机读，不能随机写。

![15](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA6NqygjfejxfEEoGygH1gb1-XiQIcAACyxFrG364UVaSoth9eer_5AEAAwIAA3kAAz0E)

本题应该选 D。

由于存储器按字节编址，贮存空间大小为 64MB，可知需要 26 位。后面的是干扰条件，因为 MAR 是硬件，是寻址能力。

后者类似于加内存条。

![16](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA6RqygxwAktlWpYMFMKNmg7n3yp5dgAC0BFrG364UVbr3BDrhwABSdoBAAMCAAN5AAM9BA)

本题属于背书题，选 A。

![17](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA6VqygyAV3P_OmlPfEglkXJfFt63HQAC0RFrG364UVZBmNjnOGICDgEAAwIAA3kAAz0E)

本题应该选 C。

无符号数看 CF 位有没有溢出，此外还要比较零，所以取 CF 和 ZF 标志位。

由于是大于，所以 CF 应该不溢出，为 0，且 ZF 不等于 0，也就是 ZF=0，也就是 CF 和 ZF 同时为 0 的时候为真。

本题背书 + 使用代入法即可很轻松地解出来。

当然，这类题大题也有可能考，根据学过的数字电路知识解释就可以了。

![18](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA6Zqyg3E318uja0vsTewO4uZ-FYmvwAC1xFrG364UVa3KFGqElt94wEAAwIAA3kAAz0E)

本题应该选 D。

本题属于背书题，流水线和 RICS 相关。

![19](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA6dqyg6IeZgJOhYGVSrX4MCAkcRQbgAC2RFrG364UVY3hAiXJ89i-wEAAwIAA3kAAz0E)

本题应该选 C。

对于 A，由于没有 cache，所以地址转换之后必须去内存读数据。

对于 B，没有采用超标量等技术，显然是对的。

对于 C，即使是空操作指令，PC 也会 + “1”

对于 D，开中断显然可以被打断。

![20](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA6hqyg9C7haZKBpsPMRcNILCb7BUdAAC3RFrG364UVaOGCGNF2biRwEAAwIAA3gAAz0E)

本题应该选 C。

总线分为数据总线，地址总线和控制总线，数据总线是双向的，地址总线是单向的，控制总线有的是双向的，有的是单向的。

对于控制总线，只会传输信号，例如读写信号，时钟同步，中断信号等，而对于数据都是走的数据总线。

![21](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA6lqyhBUUs8Dljq55wnS9iBi1iU-EQAC3xFrG364UVYGcPkW0xg51QEAAwIAA3kAAz0E)

本题应该选 D。

1 表示不能打断我，0 表示可以打断我，为了防止同级自身无限递归嵌套，所以自己要把自己屏蔽了。

这个我一直搞混，属于我自己比较生的考点。

![22](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA6pqyhHviSP1SWgM8Gz4v_CX_EEeWwAC4xFrG364UVasF-2a5vxfMgEAAwIAA3kAAz0E)

本题应该选 C。

假设总共处理 1s，查询一次所需要的时间是 500/50M=10/M=10us。

由于总共需要查询 200 次，所以总共需要的时间是 2000us=2ms=0.002，所以应该选 C。

![23](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA6tqyhJWz7UFiHTaex9jshLiJnXXkgAC5RFrG364UVapLMLPFf-D1AEAAwIAA3gAAz0E)

本题应该选 B，这道题不严谨，不用在意。

![24](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA6xqyhJw9CEiEeHjNtn2O9ry8QsCqgAC5hFrG364UVaW0gXF0-5hGwEAAwIAA3gAAz0E)

本题应该选 A。

不知道该怎么解释，很神秘。

![25](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA61qyhKfpY9dwuDCpyChq8Asryoy2AAC5xFrG364UVaYWu_xNF0H0gEAAwIAA3gAAz0E)

本题应该选 D。

线程之间有独立的栈指针，可以独立占有 CPU 运行，其他基本都是进程的。

线程与进程共享的是什么，属于重难点。

![26](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA65qyhLgysuDSXyGcBhTn9Gl1BthBgAC6RFrG364UVZg_avbTYy6gAEAAwIAA3gAAz0E)

本题应该选 B。

本题套到 scanf 经典模型去理解，当然这些背书是可以背到的。

![27](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA69qyhQQlRtnxsD5Yz4ql63GkuicMwAC6hFrG364UVZ-gTQdPVeR8wEAAwIAA3kAAz0E)

本题应该选 D。

这道题是已经帮忙算好了，可用资源减去尚需分配，显然只有 P1 才可以，分配给 P1 后，可用资源变为 2,2,1，此时可以分配 P4，分配完之后可用资源变成 2,2,2。然后就分配不了了，所以选择 D。

死锁避免的解决方法，死锁避免的计算。

这类题不会难，主要还是小心谨慎。

![28](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA7BqyhTFp1xBuNIMzLcO2aHGOVT76QAC7RFrG364UVai4SXEFQXOEQEAAwIAA3kAAz0E)

本题应该选 D。

对于 1，假设页表已经满了，此时需要替换一个页，1,2,3 都会发生。

![29](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA7FqyhUAAaqxPzJeSGBqH1KfgQpTK8UAAu4Raxt-uFFWcOdMj_vttCcBAAMCAAN4AAM9BA)

本题应该选 A。

系统发生抖动的主要原因是 CPU 很闲，内存 - 磁盘一直在缓入缓出，解决的根本办法只有扩大内存和撤销进程，所以应该选 A。

对于 B 治标不治本。

![30](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA7JqyhVA-E9bb2QS-WRWghcqN77n-gAC7xFrG364UVZmrGeJq3LTewEAAwIAA3kAAz0E)

本题应该选 C。

这道题很阴，前面说了那么多废话，然后最后问逻辑地址。

逻辑地址形成是链接。

![31](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA7NqyhVtD6HyKPGOCsl2YoddN781LQAC8RFrG364UVbm7AOdTdP77gEAAwIAA3kAAz0E)

本题应该选 B

单缓冲区双缓冲区的辨析，见下图：

![31 解](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA7RqyhdPAAEK_XGWA_DYeFTchDXd0dEAAvMRaxt-uFFWUfidrqzvkawBAAMCAAN5AAM9BA)

这类题王道书上有很多。

![32](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA7VqyhdlcB4iKN4N0_R1aEVRSnsKLQAC9BFrG364UVZf7mGQujLxjQEAAwIAA3kAAz0E)

本题应该选 C。

这类题的解题方法可以是先标号，也就是左侧标 1,2,3，右侧标 4,5,6，然后考虑不同的顺序对结果的影响。

假设执行顺序为 1,2,3,4,5,6，那么 x 值为 1。

假设执行顺序为 1,4，然后 3 是最后执行的，那么 x 值为 2；同理，执行顺序为 1,4，然后 6 是最后执行的，那么 x 值为 0

综上，应该是 0,1,2，不可能是 -1。

![33](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA7ZqyhgpFwZODuUa692IQFTOK3iQYwACAxJrG364UVaf5Fgir74gewEAAwIAA3gAAz0E)

本题应该选 A。

属于背书题，需要区分 OSI 和 TCP/IP。

![34](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA7dqyhhZZlSojcHbCg_Ivatrq-Ag0gACBRJrG364UVZxRwjlNOAxsgEAAwIAA3kAAz0E)

本题应该选 B。

本题没说最大，所以按照正常算就好了，2400=Blog2 4，所以 B=1200

![35](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA7hqyhiJmxanFXPu3UChvF__VsgxYwACBxJrG364UVZAWixKiaYMYAEAAwIAA3kAAz0E)

本题应该选 B。

选择重传协议没有累计确认，而 0 和 2 超时，没提到 3，所以只用重传 0 和 2 就可以了，也就是 B。

![36](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA7lqyhi8KB8zBNf16DHAXbdTQEWpOQACCBJrG364UVZMdSg05frafwEAAwIAA3gAAz0E)

本题应该选 D，属于背书题。

CSMA/CA 协议用于无线网传输，使用类似停止等待协议的机制。而 CSMA/CD 协议不需要确认（因为用有线，几乎不会出错）。

![37](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA7pqyhk5Oh9W0jb1_CpaGynpy7yYJQACCxJrG364UVaGbi3ZZOejTwEAAwIAA3kAAz0E)

本题应该选 D。

首先排除 A 和 B。

这道题考的是路由聚合，将 R2 连接的左右两个子网聚合，可得 192.168.2.0/24，也就是对应的 D。

![38](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA7tqyhmybZet-M2zox6Kndv1OjhWpgACEhJrG364UVaePqPBXQQAAasBAAMCAAN5AAM9BA)

本题应该选 C。

对于该子网，后者 IP 分组是一个广播地址，所以应该是 2 个主机。

![39](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA7xqyhn82tJLnn2oGsibmn5kHuUXoQACExJrG364UVbIuzO2iJ1U3wEAAwIAA3kAAz0E)

本题应该选 C。

首先确认乙的 ack，乙的 ack 意思是我期待你接下来要发什么，乙已经接收到 11220，所以期待收到 11221，所以 BD 可以排除。

由于是建立 TCP 连接，所以显然是 C。

这类题非常常见，可以注意。

![40](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA71qyhpbLX3kghzuHh4JnfGKF0F76wACFBJrG364UVZnYqBmdU8grgEAAwIAA3kAAz0E)

本题应该选 B。

第三个段的初始序号为 900，那么第 2 个段的初始序号为 500，第一个段的初始序号为 200，仅收到第 1 和第 3 段，那么接收方的 ack 会始终要发送方发第 2 段的数据，也就是 500。

![41](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA75qyiQOKNTig9fjtFQLu-8Roo0evwACLBJrG364UVZQRbctNmNbiAEAAwIAA3kAAz0E)

![41 解](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA8Fqyi8pjcVa5i3G1lJEMcUi1-aJdgAC3RJrG364UVYj3x5nsskBZAEAAwIAA3kAAz0E)

无向图里，对角线为 0，没连接的线为 0；有向图里，对角线为 0，没连接的线为无穷。

绘制数据结构的题以及横着存储的题，其实不会难，主要是要捋清楚。

![42](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA79qyiRwp-BB3oHKm4mCJ8nSv_JNCAACLRJrG364UVbC7-kE_eEkDQEAAwIAA3kAAz0E)

解：

(1)

方法 1：

1. 设一个长度为 2L 的数组 S，将 S1 复制到 S 的前半部分，S2 复制到 S 的后半部分
2. 对 S 进行快速排序
3. S[L-1] 即为题目要求的数

方法 2：

1. 设一个长度为 L 的数组 S
2. 取 i，j，k，初值设 0，分别指向 S1，S2，S
3. 如果 S1[i]<=S2[j]，S[k++]=S1[i++]；
4. 如果 S1[i]>S2[j]，S[k++]=S1[j++]
5. 重复上述过程，直至 k 的值=L
6. S[L-1] 即为题目要求的数

方法 3：

1. 设一个长度为 L 的数组 S，以及一个变量 pre
2. 取 i，j，k，初值设 0，分别指向 S1，S2，S
3. 如果 S1[i]<=S2[j]，pre=S1[i++]；
4. 如果 S1[i]>S2[j]，pre=S1[j++]
5. 重复上述过程，直至 k 的值=L
6. pre 即为题目要求的数

方法 4：

利用二分法。

(2)

```c
int patition(int A[],int l,int r){
    int p=A[l];
    while(l<r){
        while(A[r]>=p&&l<r){
            r--;
        }
        A[l]=A[r];
        while(A[l]<=p&&l<r){
            l++;
        }
        A[r]=A[l];
    }
    A[l]=p;
    return l;
}

void Qsort(int A[],int l,int r){
    if(l>=r){
        return;
    }
    int mid=patition(A, l, r);
    Qsort(A,l,mid-1);
    Qsort(A,mid+1,r);
}

int solve1(int S1[],int S2[],int L){
    int S[2*L];
    for(int i=0;i<L;i++){
        S[i]=S1[i];
        S[i+L]=S2[i];
    }
    Qsort(S, 0, 2 * L - 1);
    return S[L-1];
}

int solve2(int S1[],int S2[],int L){
    int S[2*L];
    int i=0,j=0;
    for(int k=0;k<L;k++){
        if (S1[i]<=S2[j]){
            S[k]=S1[i];
            i++;
        }else{
            S[k]=S2[j];
            j++;
        }
    }
    return S[L-1];
}

int solve3(int S1[],int S2[],int L){
    int pre=S1[0];
    int i=0,j=0;
    for(int k=0;k<L;k++){
        if (S1[i]<=S2[j]){
            pre=S1[i];
            i++;
        }else{
            pre=S2[j];
            j++;
        }
    }
    return pre;
}

int solve4(int A[], int B[], int n) {
    int s1 = 0, d1 = n - 1; // 序列 A 的起止下标
    int s2 = 0, d2 = n - 1; // 序列 B 的起止下标
    int m1, m2;
  
    while (s1 != d1 || s2 != d2) {
        m1 = (s1 + d1) / 2;
        m2 = (s2 + d2) / 2;
      
        if (A[m1] == B[m2]) {
            return A[m1]; // 两个中位数相等，直接返回
        }
      
        if (A[m1] < B[m2]) { // A 的中位数较小，舍弃 A 前半部分和 B 后半部分
            if ((s1 + d1) % 2 == 0) { // 元素个数为奇数
                s1 = m1;     // 包含中间点
                d2 = m2;     // 包含中间点
            } else {                 // 元素个数为偶数
                s1 = m1 + 1; // 舍弃前半部分
                d2 = m2;     // 保留后半部分
            }
        } else {             // B 的中位数较小，舍弃 B 前半部分和 A 后半部分
            if ((s1 + d1) % 2 == 0) { // 元素个数为奇数
                d1 = m1;
                s2 = m2;
            } else {                 // 元素个数为偶数
                d1 = m1;
                s2 = m2 + 1;
            }
        }
    }
    return A[s1] < B[s2] ? A[s1] : B[s2];
}
```

(3)

解法 1，时间复杂度：O(nlogn)，空间复杂度：O(n)

解法 1，时间复杂度：O(n)，空间复杂度：O(n)

解法 1，时间复杂度：O(n)，空间复杂度：O(1)

解法 4，时间复杂度：O(logn)，空间复杂度：O(1)

方法四不管他，前三种得会。方法四是 ai 生成的，其他都是自己写的。

![43](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA8Bqyi4kpHcYlq-alrbRVGgpvLsmJwAC2RJrG364UVbEmEJ2Al8-jQEAAwIAA3kAAz0E)

解：

先分析：

134=128+6=1000,0110B

246=255-9=1111,0110B

R1 寄存器内保存的值是 1000,0110B，解释为 134

R2 寄存器内保存的值是 1111,0110B，解释为 246

R3 寄存器内保存的值是 1000,0110B，解释为 -128+6=-122

R4 寄存器内保存的值是 1111,0110B，解释为 -1-9=-10

R5 寄存器内的值解释为 134+256-246=144=128+16=1001,0000B

R6 寄存器内的值解释为 134+246-256=134-10=125=127-3=0111,1100B

R7 寄存器内的值解释为 -122+10=-112

R8 寄存器内的值解释为 -122-10+128=-132+128=-5

(1)

R1 内容是 86H

R5 内容是 90H

R6 内容是 7CH

(2)

m 值为 -122

k1 值为 -112

(3)

可以。

无符号数的减法等价于加上减数取补 +1，有符号数的减法等价于减数取反 +1。

无符号数和有符号数的加减法实质上过程是一样的，只是解释方式不一样。

(4)

~~无符号整数加减法通过 CF 位，如果 CF=1 那么发生溢出，如果 CF=0 那么不发生溢出。~~

~~有符号整数加减法通过 OF 位，如果 OF=1 那么发生溢出，如果 OF=0 那么不发生溢出。~~

（计算机内部如何判断，而不是人类如何判断）

最高位的进位和符号位的进位相同，则不发生溢出，相反则发生溢出。

上述程序中：

~~unsigned int z2=x+y~~

（题目要求的是带符号数，无符号数上面那俩都溢出了）

int k2=m+n;

发生溢出。

![44](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA8Jqyi9PT-7IfxXl5EdMtsMM_xdp0AAC3hJrG364UVZ_w4keh93zGgEAAwIAA3kAAz0E)

解：

(1)

虚拟地址空间大小为 16MB，也就是 2^24 B，所以虚拟地址共有 24 位。

由于页面大小为 4KB，也就是 2^12B，所以页内地址是 12 位，所以虚页号有 24-12=12 位。

物理地址空间大小为 1MB，也就是 2^20B，所以物理地址共有 20 位。

由于页内地址占 12 位，所以页框号有 20-12=8 位。

(2)

物理地址空间为 20 位，cache 采用直接映射，共 8 行，需要 3 位存储。

主存与 cache 块交换大小是 32B，占 5 位。

所以 tag 号占 20-3-5=20-8=12 位。

所以 tag 号前 12 位，cache 占中 3 位，块内地址占后五位。

(3)

00,1C60H，取前三位为虚页号 001 访问主存，由于有效位为 1，所以可知在主存里。

由页号 001 得到物理页号 04，得到主存地址 0,4C60H。

0,4C60H=0000,0100，1100,0110,0000B，第 5-7 位为 cache 号，即 011，也就是 3 号 cache。比较 tag 号，自己的 tag 号为 04C，而题中第 3 行是 105，所有 cache 不命中。

(4)

四路组相联需要可以存放 8 个表项，所以总共有 2 组 TLB，需要 1 位 TLB 号。

所以虚拟地址空间前 11 位为 tag 号，tag 号后一位为 TLB 组号。

02,4BACH=0000,0010,0100,1011,1010,1100B.

可知在第 0 组 TLB。虚拟地址 tag 号为 000,0001,0010B=012H，对比 TLB 发现其有效位为 1。由于在 TLB 内必在页表内，所以必在主存。

![45](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA8Nqyi9u9iFh6s6Dq9rtJS_sWefwWQAC3xJrG364UVZDG8subEEaYQEAAwIAA3kAAz0E)

```c
cobegin{
  process 顾客i
  {
    P（座位）； // 10
    P（取号机）； // 1
    从取号机获取一个号码；
    V（取号机）；
    V（顾客数量）；
    等待叫号；
    P（营业员空位）；// 0
    V（座位）
    获取服务；
  }
  process 营业员
  {
    while(1){
      P（顾客数量）；// 0
      叫号；
      V（营业员空位）；
      为顾客服务；
    }
  }
}
```

```c
semaphore seat=10;
semaphore mutex=1;
semaphore service=0;
semaphore cust=0;

cobegin{
  process 顾客i
  {
    P(seat); // 10
    P(mutex); // 1
    从取号机获取一个号码;
    V(mutex);
    V(cust);
    等待叫号;
    P(service);// 0
    V(seat);
    获取服务;
  }
  process 营业员
  {
    while(1){
      P(cust);// 0
      叫号;
      V(service);
      为顾客服务;
    }
  }
}
```

本题为理发师问题，属于生产者消费者问题的变种，历年考题只考过这一题。

![46](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA8Rqyi9_4vzxDVtwJxxay2oJTdsizAAC4BJrG364UVY1XE6Xnc-czAEAAwIAA3kAAz0E)

解：

(1)

连续存储。

使用连续存储具备随机访问的特点，减少磁盘移动距离。

一次性写入数据，链式存储可以一次性写入数据，必须得慢慢写。

采用索引结构额外需要索引块，对于不可修改的小文件存储开销太大。

起始块号，长度。

(2)

集中存储。

集中存储在查找 FCB 的时候可以减少磁头移动距离和磁盘 IO。（扫到了答案才想出来的）

![47](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA8Vqyi-azQawSAvIO13vPbh_2HB9CAAC4RJrG364UVYaXfcHz8_i6AEAAwIAA3kAAz0E)

首先分析本题：

00 21 27 21 51 ee 为目的 mac 地址，本题的目的 mac 地址应该是 R 的。

00 15 c5 cl 5e 28 为源 mac 地址。

08 00 为类型号

45 为版本号和头部长度

00 为服务类型

01 ef 为总长度

11 3b 为标识

40 00 为标志和片偏移

80 为 TTL

06 为协议

ba 9d 为头部校验和

Oa 02 80 64 为源 IP 地址

40 aa 62 20 为目的 IP 地址

(1)

Web 服务器 IP 地址即本题的目的地址，也就是 40H.AAH.62H.20H

该主机默认网关 MAC 地址即 R 的 Mac 地址，也就是 00-21-27-21-51-ee

(2)

ARP 协议

ff-ff-ff-ff-ff-ff

(3)

图中显然是已经建立好了 TCP 连接开始传输 HTTP 数据了。

首先花费 1RTT 的时间得到 html，然后花 5RTT 的时间请求 5 次小图像，总共 6RTT。

(4)

TTL，目的 IP 地址，头部校验和

![47 参考资料](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA8Zqyzh01Or0OTh7GeAUKcezjNZRmwACqhNrG364WVYc8JbQKO_BeAEAAwIAA3kAAz0E)

408 不需要背诵 IP 和 TCP 的数据报，但是需要背以太网的。

## 408 2012 真题 2 刷

- 分数为 146
- 第 43 题 -3，第 2 问没看清楚题目，题目说的是在 cache 缺失的基础上；第 4 问则是一个体是按 4B 算，而不是 16B
- 第 47 题 -1，第 2 问分析正确，答案写错了（1,0000B 应该是 16，而不是 32）

![1](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA8hqy0kgq8gH84zvzG6Z4GlNWmXHfQAC6RRrG364YVabWnas4psQVwEAAwIAA3gAAz0E)

本题应该选 B。

阶乘，属于熟知。

![2](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA8lqy0lb1Rj_jxM5Nxt3IWsYfCQKbgAC6hRrG364YVada8w3gav1MAEAAwIAA3kAAz0E)

本题应该选 A。

模拟过程过于混乱，就不放草稿纸过程了。

![3](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA8pqy0l6FQvlupLbSBKNaK7jM_fucQAC7BRrG364YVaP4KsuOG3LJAEAAwIAA3kAAz0E)

本题应该选 A。

本题属于非常规题，不过可以确定根节点是 a。

由前者为根左右，后者为左右根可知紧邻着 a 的 e 必然为其孩子（不一定是左孩子还是右孩子），并且可以得出无论 e 是左孩子还是右孩子，a 都不存在另一边了。

![4](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA8tqy0oDZxtjy62SX_uYIPSEmxj8XwAC8RRrG364YVbCPAOipBMJCgEAAwIAA3kAAz0E)

本题应该选 B。

最小结点平衡二叉树，高度为 6 也就是第 8 个斐波那契数列的值 -1。

0,1,1,2,3,5,8,13,21

所以是 21-1=20。

![5](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA81qy0qsAVYEInKWYgKEViifzL7zhQAC8xRrG364YVYt2gPwd7dIzAEAAwIAA3kAAz0E)

本题应该选 C。

广度优先遍历，考虑得到结点 A 的，那么只需要遍历 A 的边表结点就可以得到 A 的邻近结点，根据其邻近结点，遍历其邻近结点的边表结点即可。

需要注意的是，访问某个结点的时间复杂度是 O(1)，也就是可以随机访问。

![6](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA85qy0rXO0wP_lSH0xFEj1W0BJLCdQAC9BRrG364YVaJIyCqOPOm8wEAAwIAA3kAAz0E)

本题应该选 C。

主对角线以下元素均为 0，也就意味着至少有一个元素入度为 0。

![7](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA89qy0sOWDKoIEw3vZrNEQNUoYbrNgAC9RRrG364YVZIDSTD0IYWRQEAAwIAA3kAAz0E)

本题应该选 C。

这类题不需要用手算法，不过手算法需要会。

![8](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA9Bqy0swOnzQxZWu8WCrOjIuE5SbWwAC9hRrG364YVbDQ7Jl6eg8TAEAAwIAA3gAAz0E)

本题应该选 A。

1 显然是正确的。

对于 2，假设所有权值都是一样的，或者权值相同的构成了环然后额外出去一个，都不行，所以 2 是错的。

对于 3，prim 算法从不同顶点开始得到的树不一定相同，同样考虑一个完全图，权值都是一样的，此时显然可能性很多。

对于 4，总不是错误的。

![9](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA9Fqy0vz-JGtXIesRM98JknNl_pJtgAC-BRrG364YVYTF6x2AuKjlQEAAwIAA3kAAz0E)

本题应该选 D。

删除 B 树的结点，先看左右兄弟能不能补，本题可以补，所以从所以把 65 从父节点换下来，把 62 变成父节点。

所以最右结点关键字是 65。

![10](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA9Jqy0xU8kivGvSUjLAaOINXHZEJKgAC-RRrG364YVZmW8KzY0oT5wEAAwIAA3kAAz0E)

本题应该选 A。

对于 1，简单选择排序的原理是每次动待排序数组中选择一个最小的换上去，所以 1 可以选

对于 2 希尔排序只能在当前 d 里选，不一定。

对于 3，每次都确认一个元素的最终位置，将之划分为比他小的和比他大的

对于 4，堆排序每次都选择一个最大的元素排至队尾，所以可以

对于 5，二路归并不一定。

所以应该选 1,3,4，也就是 A。

![11](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA9Nqy0zeS9OJStcD-kkd5vMD2t8UGgAC_BRrG364YVZiWi_pfjF3RgEAAwIAA3kAAz0E)

本题应该选 D。

折半插入排序只是可能减少选取到待排序数组的某个数，交换次数等没有任何差别。

![12](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA9Rqy005xu8sH-5zL4dOwifMXD0yBAAC_hRrG364YVbyjvVn5TAW3wEAAwIAA3kAAz0E)

本题应该选 D。

IO 时间为 10s，假设总任务量为 N，那么 N/CPU1 主频=90，CPU2 主频=CPU1 主频×1.5，所以 N/(CPU1 主频×1.5)=60s。

所以新的程序耗时 D。

![13](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA9Vqy092Nif9RXSra_dhUoZ9DrWVBgADFWsbfrhhVpqvUu-oAW8GAQADAgADeQADPQQ)

本题应该选 B。

unsigned short x=65530=65535-5=1111,1111,1111,1010B=FFFAH.

unsigned int 直接进行 0 扩展，也就是 B。

如果本题是 int x，那么也就是先 0 扩展为 unsigned int，然后按照 int 解释，所以也是 B。

![14](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA9Zqy1F7rfto_0UUoqrAQarfTIlgAgACBhVrG364YVawhDx6TJzt8wEAAwIAA3gAAz0E)

本题应该选 D。

这类题用二进制做，符号位为 0，阶码为 1111,1110，尾数 23 位全为 1。

254-127=127

所以是 1.111（23 个 1）$\times 2^{127}$，也就是 1111（24 个 1）$\times 2^{104}$。

所以也就是 2^104 加到 2^127=2^128-2^104，也就是 D。

需要注意阶码特殊情况。

![15](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA9dqy1kAAeoUuMrCMkmyXwrP_oDwvVAAAhwVaxt-uGFWiLTbWqVQl7QBAAMCAAN5AAM9BA)

本题应该选 D。

按字节编址，以 int 为边界，也就是 int 开头是 C008H，char 的开头是 C00CH，由于需要边界对齐，所以 C00DH 为空，record.c 应该是 C00EH。

本题采用小短发，所以 273=256+16+1=1,0001,0001B=0000,0111H。

所以低位应该是 11H。

综上所述，应该选 D。

![16](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA9hqy1lFteB9IFvsgi-KvMdtptQo9wACHRVrG364YVb2kaJYHcUk0wEAAwIAA3gAAz0E)

本题应该选 A。

对于 A，flash 存储器读速度接近 ram，写速度接近 rom，所以错误。

17 猎奇（出题组的锅），直接过。

![18](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA9pqy1pAimY2q66gAerAl6Wn_bN8OwACHxVrG364YVbatn-NgQkgLwEAAwIAA3kAAz0E)

本题应该选 C。

分别包含 7,3,12,5,6 个微命令，每个微命令需要额外一个 1 个停机位，所以总共就是 8,4,13,6,7，也就是 3,2,4,3,3，加起来是 15。

此外可以注意一下其他两种编码方式，直接控制（编码）法，字段直接编码法，字段间接编码法。

对这道题，如果采用字段直接编码法，也就是几个指令全都加起来即可，也就是 7+3+12+5+6=33。

本题推导不出来字段间接编码，不过可以做出如下修改：

微指令中设有控制字段 A 和操作字段 B。已知字段 A 用 2 位代码作为模式控制信号；字段 B 在字段 A 的不同模式下，可以分别解释为 4 组互不相容的微命令集。若这 4 组微命令集分别包含 7, 5, 6, 8 个互斥微命令，且各组均需包含“不操作”状态，则字段 A 和字段 B 的总位数至少为多少位？

这道题是 2 位 + 后面最大的也就是 4 位（因为 8+1），总共 6 位。

![19](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA9tqy1xizIthzG4f6mlGuLxi63POsAACKhVrG364YVZAiWHnPBQbDgEAAwIAA3kAAz0E)

本题应该选 C。

传送 128bit 的数据，传数据本身需要花费 128/32=4 个时钟周期，而支持促发，传输一个地址，需要 1 个时钟周期，总共需要 1 个，所以总计是 5 个时钟周期。

5/100M=50ns。

20 超纲。

![21](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA9xqy113N8DT-Oe3VxnOzS9a-FdhEAACKxVrG364YVaIAAGJAbnbZGwBAAMCAAN4AAM9BA)

本题应该选 D。

控制线上传输的一般是信号。

![22](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA-tqy2qd3wt6hJPb9fUXPyXaTiV_VgACphVrG364YVY5TUkuzEPcFgEAAwIAA3gAAz0E)

本题应该选 B。

本题是背书题，关中断，保存断点，形成中断服务程序入口并送入 PC，也就是 1 和 3，通用寄存器是操作系统做的。

![23](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA-xqy2s7t4loB1LP-HK1oCSHlNX8KQACqBVrG364YVZwiWU-qjs85AEAAwIAA3gAAz0E)

本题应该选 C。

对于 A，系统调用的发生在用户态，执行在内核态，对于 B 和 D 也是如此。

![24](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA_Rqy2uI9YjHZ8ISdO2bJsPe3yMUXwACqhVrG364YVYRPnZwh0AMNQEAAwIAA3kAAz0E)

本题应该选 B。程序状态字寄存器只有中断需要保存（因为要切换进程），而子程序调用不需要切换进程。

![25](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA_Vqy2u5hsdghEnsOkfxSSzRKxC9cQACqxVrG364YVaM9tKdxCqXIwEAAwIAA3gAAz0E)

本题应该选 B。

对于 C 和 D，虚拟存储不受任何东西的限制，对于 A 和 B，虚拟内存只能基于非连续的分配，如果是基于连续的，虚拟存储都是从逻辑 0 开始，那么必然会炸，所以需要分配地址。

![26](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA_Zqy2wtghon22NNUzot_qmFTMqf1QACrBVrG364YVZDBk1UISHmqgEAAwIAA3kAAz0E)

本题应该选 A。

属于背书题。

![27](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA_dqy2xTFZ4pA1vFb5XenTynQl4uvQACrRVrG364YVZSrCUpNP9wGAEAAwIAA3kAAz0E)

本题应该选 D。

本题也是比较经典的题，已分配资源总数为：

R1 已分配：3+4+4+2+3=16

R2 已分配：2+1=3

R3 已分配：3+3+5+4+4=19

所以，R1 还剩下 2，R2 还剩下 3，R3 还剩下 3，得到三元组 2,3,3

P0 资源还需要 2,3,7

P1 资源还需要 1,3,3

P2 资源还需要 0,0,6

P3 资源还需要 2,2,1

P4 资源还需要 1,1,0

2,3,3 显然可以从 P4 开始分配，不过 P4 题目选项里没有。

分配给 P0，显然不行

分配给 P1，得到新的三元组 5,5,6，分配给 P0，显然不行。

分配给 P2，显然不行。

分配给 P3，得到新的三元组 6,3,7；分配给 P4，得到新的三元组 9,4,11；分配给 P2，得到新的三元组 13,4,14；分配给 P1，得到新的三元组...

![28](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA_hqy2xj3TjkRtVANTKz_5yn1eAHGQACrhVrG364YVY6jE36daR5XAEAAwIAA3kAAz0E)

本题应该选 A。

open 和 read 的辨析，这个属于重难点。

对于 1，文件数据不在内存里，需要从运行态进入阻塞态来获取数据。

对于 2，请求 read 之后，CPU 进入内核态 IO

对于 3，read 不需要包含文件名，因为 open 返回了文件描述符，去文件打开表里拿文件描述符就可以了。

所以，1 正确，2 正确，应该选 A。

![29](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA_lqy2zJO_u-_yojfOFQNcfzjfEowQACsBVrG364YVaMCoTrSguPxgEAAwIAA3kAAz0E)

本题应该选 B。

这类题最重要的是要画图，尤其是要注意我红笔圈出来的东西得计算上。

我特别容易忽略计算这一块内容。

![29 解](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBDlqzPVpQFALLGJLgJXv9BG---DihwAC2hJrG8y1YVZfy89hbvj5qwEAAwIAA3kAAz0E)

![30](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA_pqy20tc2ft7XZn_NxscI2Y7nJiUgACsRVrG364YVYyJ52tJE5zOgEAAwIAA3kAAz0E)

本题应该选 C。

对于 A，进程结束也就是从运行态变成终止态，此时处理机空出来了，所以需要调度。

对于 B，创建新进程之后，需要从创建态调度到就绪态。

对于 C，进程处于临界区不意味着其不可以调度，只是其占有的设备不可以被释放。

对于 D，系统调用返回用户态，可以理解为 scanf 结束后，此后处于正常运行阶段，所以按照普通进程来考虑。

![31](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA_tqy224YUQHWv2S4-ATyh46ZmtGogACsxVrG364YVZZyqGl82bVkQEAAwIAA3gAAz0E)

本题应该选 A。

对于 A，这句话是对的，进程是资源分配的单位。

对于 B，进程是资源分配的基本单元，线程是调度的基本单位。

对于 C，系统级线程需要内核支持，用户级线程不需要内核支持

对于 D，同一个进程中的各个线程只有自己的栈空间，地址是依附于进程的。

![32](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA_xqy24QOSmxthUl7q8x6Ll2xPWsuAACtBVrG364YVZS4z0GNkgmgwEAAwIAA3gAAz0E)

本题应该选 B。

对于 B，磁盘设置多个分区可以理解为 windows 的分区，也就是分为 C 盘 D 盘，显然对磁盘设备 IO 性能毫无影响。

对于 A，重排 IO 次序例如把杂乱无章的顺序改为顺序，这样就可以减少磁臂移动

对于 C，预读也就是在将要访问之前，从磁盘提前把数据读入内存，滞后写也就是设置脏位，或者在关闭文件的时候不立刻写入，因为可能会在短时间内再次打开

对于 D，假设是链式分配，链式分配对应的磁盘块对应到磁盘上可能会导致多次移动。

![33](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA_1qy27p_WF9PHnHDp14wkqXVCRR1QACtxVrG364YVb9Y2qnCyG34QEAAwIAA3gAAz0E)

本题是背书题，选 B。

![34](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA_5qy28AAZ3ujMf7mbU1wo8gL1nANZAAArgVaxt-uGFWPuzuR6CXdAYBAAMCAAN4AAM9BA)

本题属于背书题，选 C。

![35](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA_9qy28RWaB9QGFRekkIK7ImitkX9QACuRVrG364YVbU_9JSSlg1oAEAAwIAA3gAAz0E)

本题属于背书题，选 A。

![36](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBAABastvJg593LrJ8Kr5hX-pWRbrtE8AAroVaxt-uGFWMQ7ejc2--EYBAAMCAAN5AAM9BA)

本题应该选 B。

假设数据帧是 x 字节，传播一个帧的时间是 xB/16kbps，也就是 x/2000。

所以，列式子 NTd/(Td+Ta+RTT)≥1，RTT=540ms，解得：

$N = \left\lceil 2 + \frac{1080}{x} \right\rceil$

所以 x 应该取比较小的数据，也就是 128。1080/128 约等于 1024/128=8，所以 2+9=11，所以也就是得要 4 位。

![37](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBAFqy2_zL2dI29PG5rfkl_FCuWuKwAACuxVrG364YVbeWmhH6cDK0gEAAwIAA3gAAz0E)

本题应该选 C。

124 都是路由器的功能，对于 3 错在不丢失，差错校验是对的，但是没有差错控制。

![38](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBAJqy3B2tLb5MS4Fak61BtdTOQ9-CQACvBVrG364YVaKCsOEhWcOKQEAAwIAA3gAAz0E)

本题属于背书题，选 A。

对于 C 是 DNS，其他都是棍母。

![39](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBANqy3CdLoFff_uhsvn010RVRKh2JQACvRVrG364YVaUHBmNcU9LfgEAAwIAA3kAAz0E)

本题应该选 D。

主机地址 180.80.77.55，将 77 展开为二进制，也就是 77=64+13=0100,1101B，子网掩码 252=255-3=1111,1100B。

由于是广播分组，所以 77 应该是 0100,11｜11。也就是 77+2,79。

![40](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBARqy3ERspl7rQ02cSwFS2kOucR1hQACvhVrG364YVY87CFrNsNv1gEAAwIAA3kAAz0E)

本题属于背书题，选 D。

用户给邮件服务器是 SMTP，邮件服务器之间是 SMTP，用户拉邮件服务器是 POP3。

> 408 真题最后一轮 1
>
> 20261213 按：其实，看到这里，才发现确实 2026 真题跟前面的题很像，都是改编啊！
>
> 今天可以休息了，英语以后放早点学，放晚点学没精神，然后做的一大坨。

![41](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBAVqy3FKStiL_eBfQM5Scn-yGCcHZQACvxVrG364YVYBnB-rSuicigEAAwIAA3kAAz0E)

解：

(1)

1. 将 A 和 B 合并得到新的有序表 AB，总长度为 45
2. 将 C 和 AB 合并得到新的有序表 ABC，总长为 85
3. 将 D 和 E 合并得到新的有序表 DE，总长为 110
4. 将 ABC 和 DE 合并得到新的有序表 ABCDE，总长为 195
5. 将 ABCDE 和 F 合并得到新的有序表 395

对于比较次数，最大比较次数为 m+n-1，所以：45+85+110+195+395-5=825

(2)

0. 采用构建哈夫曼树的策略
1. 从原有序表中选取最短的两个有序表，进行合并
2. 将步骤 1 得到的有序表放回原序列
3. 从新的有序表中选取最短的两个有序表，进行合并
4. 重复上述步骤，直至有序表数量变为 1 个

![42](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACA8dqy0Y8l_NWGkByrEvt4rrIGj7UKgAC2xRrG364YVYySjdXmR_FHwEAAwIAA3kAAz0E)

解：

(1)

1. 分别遍历 str1 和 str2，得到其长度 m，n
2. 将 str1，str2 中较长的那一个，先向前遍历 |m-n| 个单位
3. str1 和 str2 同时向前遍历，如果其相等，那么返回
4. 直到 str1 和 str2 为空，返回 nullptr

(2)

```cpp
struct LNode{
    char data;
    LNode* next;
};

int getLength(LNode* L){
    LNode* tmp=L->next;
    int sum=0;
    while(tmp!=0){
        sum++;
        tmp=tmp->next;
    }
    return sum;
}

LNode* solve(LNode* str1,LNode* str2){
    int n1=getLength(str1);
    int n2=getLength(str2);

    LNode* curr1=str1->next;
    LNode* curr2=str2->next;

    int n=0;

    if(n1>n2){
        for(int i=0;i<n1-n2;i++){
            curr1=curr1->next;
        }
    }else{
        for(int i=0;i<n2-n1;i++){
            curr2=curr2->next;
        }
    }
    while (curr1 != nullptr && curr2 != nullptr){
        if(curr1==curr2){
            return curr1;
        }
        curr1=curr1->next;
        curr2=curr2->next;
    }
    return nullptr;
}
```

(3)

时间复杂度：O(m+n)

![43](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBAZqy3F-eEgvEO5VDftVkX8_1ZLdVAACwBVrG364YVYB-1VLlLWHRwEAAwIAA3kAAz0E)

解：

(1)

MIPS=80/4=20

1s 内执行 20M 条指令，访存 30M 次，由于命中率为 99%，所以缺失率为 1%，也就是 0.3M 次缺失

0.3M 次缺失总共流数据 0.3M×16B=4.8MB（M 为 10^6），所以主存带宽需要 4.8MB/s。

(2)

~~访存 30M 次，缺页率为 0.0005%，也就是 150 次缺页。~~

~~页面大小为 4KB，缓冲器数据位 32 位，也就是 4KB/32bit=4KB/4B=1024 次。~~

缺失是 0.3M，缺页基于 cache 缺失，也就是 0.3M×0.0005%=1.5 次。

页面大小为 4KB，缓冲器数据位 32 位，也就是 4KB/32bit=4KB/4B=1024 次，也就是一页需要启动 DMA 1024 次，平均 1.5 次缺页，也就是 1.5×1024=1536。

(3)

DMA 控制器优先级更高。

DMA 常用于传送高速设备数据块，如果 CPU 优先则可能会丢失数据。

(4)

~~一个存储体的周期为 50ns，达到稳定的情况下，50ns 可以流动 4×16B=64B 的数据，所以数据率为 64B/50ns=1.28GB/s，这里的 G 是 10^9。~~

一个体是看存储器总线宽度，也就是 4B，而不是 16B，所以最后这个流动是 4×4B=16B，所以数据率为 16B/50ns=320MB/s

![44 1](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBDtqzPw8L_L0Pc-zkmfbjLdBYGOdDQAC4RJrG8y1YVZCks5whA2g-gEAAwIAA3kAAz0E)

![44 2](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBDxqzPxWZ-1qz1A6WLmk6QH1oYH9cAAC4hJrG8y1YVbEh6-ge9TmzgEAAwIAA3kAAz0E)

解：

(1)

由于是 16 位计算机，-513=1111,1101,1111,1111B，算术右移一位，也就是 1111,1110,1111,1111B=FEFFH。

(2)

由于是连续的 4 条指令，所以应该是 8 条。

(3)

I3 的 ID 被阻塞的原因是因为 LOAD-USE 冲突，需要等待将数据写回后才可以 ID。

I4 的 IF 被阻塞的原因是需要等待上一条指令 ID 完之后才可以 IF。

(4)

如下图所示，最短是 17。

![44 解](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCWpq2Io8gHr3a9HhfJXIIDK_ouwglwAC8hNrG89ByVaLRFK5x6rXGwEAAwIAA3kAAz0E)

![45](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBAhqy3Gc3YWWfiHIeY6sISNI54UbwwACwhVrG364YVaftxvEiFCcKAEAAwIAA3kAAz0E)

解：

先梳理全流程：

- 0-4
  - 访问<1,1>，将物理页框 32 分配给逻辑页 1
  - 访问<3,2>，将物理页框 15 分配给逻辑页 3
  - 访问<0,4>，将物理页框 21 分配给逻辑页 0
- 5-9
  - 访问<0,6>，刷新页 0
  - 将逻辑页 1 对应的物理页框 32 回收，并挂到空闲页框链尾
  - 将逻辑页 3 对应的物理页框 15 回收，并挂到空闲页框链尾
  - 此时空闲页框链表为 41,32,15
- 10-14
  - 访问<1,11>，由于空闲页框链尾仍存在，所以将 32 重新分配给逻辑页 1
  - 访问<0,13>，刷新页 0
  - 访问<2,14>，将物理页框 41 分配给逻辑页 2

(1)

21

(2)

32

(3)

41

(4)

适合时间局部性好的程序，因为近 5 个时间点没访问过的只是被挂到链尾，不需要访问磁盘就可以读到数据。

![46](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBAlqy3G0_HGuokIso-j1-jBJ9-hyYwACxRVrG364YVYe5n0gxY4KRQEAAwIAA3kAAz0E)

解：

(1)

总容量为 4TB，也就是 2^42B，由于磁盘块大小为 1KB，也就是 2^10B，所以总共有 2^32 个磁盘块，也就是需要 32bit 存储，也就是 4B，所以表项中块号至少 4B。

一个索引表大小为 512B，512B/4B=128 个磁盘，所以一个文件最多占 128 个磁盘，也就是 128KB。

(2)

起始块号占 6B，块数占 2B，也就意味着块数是 2B=16bit，也就是 2^16 个磁盘块。

504B/6B=84 个磁盘块，所以总共是（2^16+84）KB，也就是 65536+84=65620 KB。

为了使单个文件长度最大，则需要尽可能扩大连续存储的空间，所以应该尽可能增加块数占比的字节数。

由上一问可知，表项至少需要 4B，所以起始块号至少占 4B，也就是块数至多占 4B。

![47](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBApqy3HTO_bGLwoK0HUYuAoAAd_2db8AAscVaxt-uGFWaEDXb9PhXzIBAAMCAAN5AAM9BA)

（注意，题目的报文 3 的第二行，50f0,4380H 扫描错误，应该是 5010,4380H。

解：

先分析五个报文。

对于报文 1，总长度为 30H，标识为 019bH，标志和片偏移为 4000H，生存时间 TTL 为 80H，协议为 06H，头部校验何为 1de8H，原 IP 地址为 c0H.a8H.00H.08H，目的地址为 d3H.44H.47H.50H，源端口号为 0bd9H，目的端口为 1388H，序号为 846b,41c5H，确认号为 0000,0000H，数据偏移、保留和 URG 等位为 7002H，窗口为 4380H，校验和为 5db0H，紧急指针位 0000H。

(1)

源 IP 地址为 H，也就是 192.168.0.8 = c0H.a8H.00H.08H 的数据报。比对可知编号为 1,3,4 IP 分组是 H 发送的。

建立 TCP 连接是 A 发送请求建立，然后 B 接收并发送 ACK，然后 A 再次发送 SYN 等信息。

报文 1 的这些信息是 02H，也就是 0000,0010B，可以看到 SYN 号为 1，其他位为 0，并且序号为 846b,41c5H

报文 2 的这些信息是 12H，也就是 0001,0010B，可以看到 SYN 号为 1，ACK 号为 1，并且序号为 eO59,9fefH，确认号为 846b,41c6H，可以判断出确实是回复的报文。

报文 3 的这些信息是 10H，也就是 0001,0000B，ACK=1，表示建立。

所以报文 1,2,3 建立 TCP 连接。

（报文 4 看数据字段携带了应用层数据）。

看数据字段，以太网数据帧至少要 64B，IP 首部为 20B，所以至少是 44B 的数据，观察 3 和 5，28H=40<46，所以报文 3 和 5 经过快速以太网的时候必须经过填充。

28H

(2)

根据报文 5 的确认号，846b,41d6H，以及报文 3 的序号 846b,41c6H，可知总共发送了 846b,41d6H-846b,41c6H=10H=0001,0000B，~~也就是 32B 的数据。~~

最后一步错了，应该是 16B。

(3)

观察 S 初始 TTL 字段，显然是 40H，而报文 5 是 31H，40H-31H=FH，也就是 15 个路由器。

![47 参考资料](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBAtqy3Hl3Gp4KmZub6t3Shvvhy_tdQACyBVrG364YVZ-QGjzpHyFzgEAAwIAA3gAAz0E)

## 408 2013 真题 2 刷

- 分数为 143，分数没 1 刷高。1 刷的时候选择题全对，然后错的也是第 43 和第 44，错的点几乎一模一样
- 第 3 题低级错误，图画的是对的，但是题看错了
- 第 43 题 -4，IO 相关分析错误
- 第 44 题 -1，为什么是指令寄存器？

![1](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBAxqy4UkyyYgg4EWN607foVPwCjRzQACHRZrG364YVagRzuEtHgOAAEBAAMCAAN5AAM9BA)

本题应该选 D。

考虑这样一种情况，短序列为 1,999，长序列为 2,3,4,5...，998，那么需要接 2-998 的数。根据这个这个应该选 D。

本题和 2012 年的数据结构应用题类似，但这道题考的不是比对次数，而是合并次数。

这里的坑和排序的交换次数、比较次数类似。

![2](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBA1qy4h9CnsfzDBacZd7DZh3jTBvvgACURZrG364YVZ3xHDsry83dwEAAwIAA3kAAz0E)

本题应该选 C。

这类题应该采用特值法，也就是取 n=4，可知想要 p2 是 3，那么第一个出栈的必然是 1 或者 2，等待 3 出栈后，底下的数是 可以决定 p3 和 p4 的归属，可以是 1/2 或者 4 排序。

所以，p3 可以取 n-1。

当然不放心的话可以多试几个，因为这道题有无法确定。

![3](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBA5qy4nSsqgTcLVvDT2VfDuvgzfloAACZxZrG364YVYTvfqVISXUYgEAAwIAA3kAAz0E)

~~本题应该选 A。~~

本题应该选 D。

本题属于模拟题，只要记住平衡二叉树的性质以及如何转转即可。

![3 解](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBA9qy4p3GS4ve7d38EDBUn9nk0V41QACcxZrG364YVa8lv2gLk1mKQEAAwIAA3cAAz0E)

上述的解是对的，但是题看错了，上述为 0 的确实是 3。

![4](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBBBqy4qTvyb8gKp6qirDDUkSMQnvjAACdBZrG364YVbBUtQviIwWlAEAAwIAA3kAAz0E)

本题应该选 B。

本题考察的是多❌哈夫曼树，也就是最佳归并树。有 6 个叶节点，显然 (6-1)%(3-1)=1，所以要额外加 (3-1)-1=1 个虚段。

绘图如下：

![4 解](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBGVqzeD0QIHfa_HRM5Kaq3ZSs6bHLAACUBFrG8y1aVY9l7uaF0uLKwEAAwIAA3kAAz0E)

可以得到 B。

![5](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBBFqy4sOtgbS9jSMOLakvgzSPewdOAACdRZrG364YVZI4WjO2yvcTgEAAwIAA3kAAz0E)

本题应该选 A。

假设 Y 和 X 的父节点为 A，则由于左右根，X 是右，所以接下来应该是根，也就是 X 的父节点。

![6](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBGZqzeF0vYKvpVT_zpiz5l52a059XwACURFrG8y1aVYv16B8wrLeEwEAAwIAA3kAAz0E)

本题应该选 C。

使用排除法，考虑一个树的结点只有 1,2,3，且 2 为根，删除叶节点 3 之后再插入，T1 和 T3 不变，所以 1 排除；考虑相同的结点，但是 1 为根，删去 2，此时插入的时候就不一样了。所以 4 排除。

综上所述，叶节点的时候，T1 和 T3 相同，不是叶节点，T1 和 T3 不同，也就是 2,3 正确。

![7](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBGdqzeIr1Fkmq7mwVoxjhwLBBUrvDAACVBFrG8y1aVaXmXL1p2OEjgEAAwIAA3kAAz0E)

本题应该选 C。

按行之和求出来是出度，按列之和求出来是入度。

所以第一行之和是 2，第一例之和是 1，所以第 0 个结点的度应该是 3，排除法可以选择出来是 C。

![8](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBGhqzeJ1mkHckVgi7FattBiWd094FQACVRFrG8y1aVYYsGUJRdtjmQEAAwIAA3kAAz0E)

本题应该选 D，D 是深度优先遍历。

![9](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBGlqzeKZWAp3F-BATfAJA6vIhNQYMAACVhFrG8y1aVZ909Y2FkGNlwEAAwIAA3kAAz0E)

本题应该选 C。

求关键路径可得 本题关键路径有 3 条，也就是 1,3,2,4,6、1,3,2,5,6 和 1,3,5,6

然后逐个分析。

对于 A，取 c 和 e，也就是影响 2,4 和 2,5，完全不影响关键路径 3，舍去。

对于 B，取 c 和 d，也就是影响 2,4 和 3,2，完全不影响关键路径 3，舍去。

对于 C，去 d 和 f，也就是影响 3,2 和 3,5，均影响。

对于 D，取 f 和 h，也就是影响 3,5 和 5,6，完全不影响关键路径 1，舍去。

![10](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBGpqzeQq-DIYCVg57mEwaOSbj1G5bwACWxFrG8y1aVYaiVeg6Uj4QwEAAwIAA3gAAz0E)

本题应该选 A。

5 阶 B 树非根最少需要含有 5/2 向上取整 -1=2 个结点，根最少得有一个结点也就是 2 ❌，所以最后应该选 A。

![11](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBGtqzeRka26sfPptWYHrfCxRaPagIAACXBFrG8y1aVaSaUtAaq-t-QEAAwIAA3kAAz0E)

本题应该选 C。

逐个分析，第一趟排序的结果为：110,120,911,122,114,007,119；第二趟排序的结果为：007,110,911,114,119,120,122。

对比可得本题应该选 C。

![12](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBBNqzJEHd99b9kUVO8EUjs2tNnKBjwACoxFrG8y1YVZNdMYxH-E-QQEAAwIAA3kAAz0E)

本题应该选 C。

首先计算平均 CPI，也就是 2×0.5+3×0.2+4×0.1+5×0.2=1+0.6+0.4+1=3。

所以平均 CPI 为 3。

由于主频为 1.2GHz，所以每秒可以执行 1.2G/3=0.4G 条指令，也就是 400M 条指令。

所以本题应该选 C。

![13](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBBRqzJG6AZRgaPZsZXP3EroZM52duAACqxFrG8y1YVaA-Ze5ulbeKAEAAwIAA3kAAz0E)

本题应该选 A。

C640,0000H=1｜100,0110,0｜100,0000,0000,0000,0000,0000B

根据划分，符号位为 1，也就是是负数。

阶码 1000,1100B=128+12=127+13，所以应该是 2 的 13 次方。

尾数显然是 1。

所以最终应该是 -1.1B×2 的 13 次方，也就是 -1.5×2 的 13 次方，所以选 A。

本题题目应该是打印错误了，不过问题不大。

![14](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBBVqzJN_O4Kte2AVr-AAAff6RDj2zTwAArwRaxvMtWFWYL9CEfdJAoQBAAMCAAN5AAM9BA)

本题应该选 A。

这类题就像前面说的，最好的办法就是转换为 10 进制，不过这道题是乘 2 除以 2，用二进制算更方便。

对于 x×2，算数左移，也就是 1110,1000B，对于 y/2，算数右移，也就是 1101,1000B

二者之和也就是 1110,1000B+1101,1000B=1100,0000B，所以选择 A。

![15](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBBZqzKAhG9BWu9gsu05WMyllx_tMRgAC7hFrG8y1YVYYXJdc_O-E5wEAAwIAA3kAAz0E)

本题应该选 C。

海明码的计算公式是 2^k≥n+k+1，n=8 的时候，也就是 2^k≥9+k，所以 k 应该取 4.

![16](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBBdqzKB1Joj8gczFkBqdTrNtxXU4NgAC7xFrG8y1YVbaGwAB4SkeC40BAAMCAAN5AAM9BA)

本题应该选 A。

虚拟空间大小有 4GB，也就是 2^32B，所以占 32 位，页内地址为 4KB，所以占 12 位，所以页号占前 20 位。

对 03FF,F180H 进行虚实地址变换，可以得到其页号为 0,3FFFH，查看页表可得到页框号为 0153H。

所以变换结果应该是 015,3180H，也就是选项 A。

![17](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBBhqzKEF2L2R4eRKhKbygjxMbiCH3gAC8RFrG8y1YVZfpIyWzB3g0gEAAwIAA3kAAz0E)

本题应该选 D。

变址寻址是 1000H+2000H，得到数据的地址 3000H，根据地址 3000H 得到数据 4000H。

![18](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBBlqzKFJalEKXYbpjJR__oNmKWQDQwAC8xFrG8y1YVYOhjdr_7JvMQEAAwIAA3kAAz0E)

本题应该选 C。

4 采用 4 级指令流水线执行 100 条指令需要 103 个时钟周期，所以执行 100 条指令需要耗时 103/1.03G，也就是执行 1 条指令平均需要 103/1.03G 一整个除以 100，计算可得是 C。

19 超纲。

![20](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBBpqzKHLM8c8HoUFFr_rKxfnoKaB-gAC9BFrG8y1YVaBoZJRqnzVQgEAAwIAA3kAAz0E)

本题应该选 B。

本题属于背书题。

对于 1 和 3 可以背书背到。

条带化不知道是什么，增加 cache 机制可以使数据访问变快，而不是可靠性。

条带化是指将连续的数据切分成固定大小的块，轮流分散写入多个物理磁盘中，其作用是通过多盘并行读写来成倍提升 I/O 传输速率与吞吐量（但没有任何容错冗余，不提升可靠性）。

![21](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBBtqzKLK2QonbW2A1ZRg4Ey7bkiv3wAC9RFrG8y1YVYG5wUKGjtluAEAAwIAA3kAAz0E)

本题应该选 B。

磁盘控制器时延是 0.2ms（下达指令需要的时间）

寻道时延是 6ms。

计算旋转时延，10000rpm 即 10000/60 rps，转半圈也就是 0.5/(10000/60)=3ms。

读数据需要 4KB/20MB/s=0.2ms。（2011 真题特别指出读数据读取扇区这个时间等同于读数据的时间）

所以总共是 9.4ms。

![22](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBBxqzKX2HD80xQQzY2qhM5LbfgAB29kAAvoRaxvMtWFWP73kHTY4bmcBAAMCAAN5AAM9BA)

本题应该选 D。

对于 A，中断方式指的是让 CPU 帮忙搬数据，DMA 方式指的是争夺总线。

对于 B，说法正确，需要注意 DMA 响应发生在一个总线事务完成后，至少也得等这个流水段做完，不可能打断这个流水段。

对于 C，说法正确，DMA 传送数据是通过硬件执行，最后说自己好了是要 CPU 参与。

对于 D，说法错误，错误于所有。对于中断 IO 方式，运用在快速设备上会导致数据丢失；~~对于不支持 DMA 方式的快速设备而言，也不可以用 DMA 方式。~~

DMA 方式确实适用于快速设备，注意方向。

![23](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBB1qzKdOICqRbgf_FuoiYwzvdrNUWAACARJrG8y1YVZXzp0FoPKp6QEAAwIAA3kAAz0E)

本题应该选 A。

对于 A，删除某文件不需要删除目录（即便该目录下之后其一个文件），因为目录本身也是一个文件。

对于 BCD，显然如此。

![24](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBB5qzKfG6e03tCVAzqsWvYKerLDrFAACAxJrG8y1YVbi5EVL1dL-ygEAAwIAA3kAAz0E)

本题应该选 A。

CD 可以直接存取（不能说随机读），但是定位之后，读写只能顺序。

直接存取的含义是是指激光读写头可以按块（扇区）地址直接寻道定位，实现对盘片上任意逻辑地址的独立读取，无需顺序遍历前置数据。

![25](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBB9qzKkcYyljvsrZIeOmUhmtT_4CMgACCBJrG8y1YVZ037eYzilIQwEAAwIAA3kAAz0E)

本题应该选 C。

系统调用程序需要做的事情是把用户程序的高级语言翻译成设备可以听得懂的语言，而设备驱动需要做的事情是需要把给设备听的语言翻译为给操作系统听的。

所以计算磁盘应该是驱动程序做的事情，因为系统调用（也就是设备无关性软件）做的事情只能是给设备对应的信号，而给不了到操作系统级别的。

![26](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBCBqzKs1y0qJHtPhE06rvgSpFgHo5AACDhJrG8y1YVZVW2FvCGdRwQEAAwIAA3kAAz0E)

本题应该选 A。

对于 A，inode 结点总数指的是总共可以有多少个文件，和一个文件的长度无关。

对于 B，间接地址级数越大，显然可以越长

对于 C，地址项个数越多，所拥有的单级磁盘块就越多。

对于 D，地址项乘文件块大小。

![27](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBCFqzKunAlG7iuRFgmxpRWEiZALfIAACFBJrG8y1YVYcI40_9k5HTQEAAwIAA3kAAz0E)

本题应该选 C。

对于单缓冲，可以绘图如下：

![27 解](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBCJqzKwkIyprBpHaZKa0InkzqUBeiQACFRJrG8y1YVbmqQmCij7CmwEAAwIAA3kAAz0E)

![28](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBCNqzKw6SvB0vgLFSfdtsrPylu44vAACFhJrG8y1YVb1LH608U4uewEAAwIAA3kAAz0E)

本题应该选 B。

对于 1，是内部中断，异常分类下的故障

对于 2，是库函数

对于 3，read 系统调用需要进入内核态 IO。

所以应该选 1 和 3。

![29](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBCRqzKyT_G1vl-4GnK2lC2T3n5AKqQACGBJrG8y1YVbRoIfgxI5qxgEAAwIAA3kAAz0E)

本题应该选 D。

这类题出现了非常多次了，属于背书题和细节题。

注意最终被加载，操作系统肯定是最终被加载到内存里。

![30](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBCVqzKzGaBnvRig68d4WDkmjtJutDAACGRJrG8y1YVYxTfxs-yvD5QEAAwIAA3kAAz0E)

本题应该选 B。

对于 1，如果是处理越界错误，那么会导致故障。产生缺页的前提是操作系统肯定访问过页表了，既然已经访问了页表，那么就不可能存在越界错误。

对于 2，如果页表满了需要替换。

对于 3 必然会发生。

![31](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBCZqzK0oj_dHGUU5ga_zKc3Glx385gACGhJrG8y1YVZP9hRE50Pd1QEAAwIAA3kAAz0E)

本题应该选 B。

背书题，长 IO 优先级更大。

![32](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBCdqzK086DhIx-nH9-mig7xtgF1dIAACGxJrG8y1YVZm4uTr8fYQZQEAAwIAA3gAAz0E)

本题应该选 B。

对于 A，银行家算法是死锁避免，死锁预防指的是破坏死锁的四个必要条件。

对于 B 是对的。

对于 C，处于不安全状态的时候，只是可能会出现死锁，而不是必然。假设现在系统处于不安全状态，进程一直都没去要他的 3 个设备。

对于 D，破坏死锁必要条件是死锁预防干的事，银行家算法根本没破坏请求和保持。

死锁的四个必要条件是：

- 互斥
- 不剥夺
- 保持并请求
- 循环等待

![33](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBChqzK4Eb67wJeC4AY5LW-VkD923lQACHRJrG8y1YVbWkHHra7TycgEAAwIAA3gAAz0E)

本题选 B。

属于背书题，OSI 参考模型从下到上应该是：

物理层，数据链路层，网络层，传输层，会话层，表示层，应用层。其中会话层的作用是对话管理，表示层的作用是数据格式转换。

![34](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBClqzK5yXrYM77IFbwwJq3ocbQ6j0wACIRJrG8y1YVYkcjbQUgEUigEAAwIAA3kAAz0E)

本题选 A。

属于半道背书题，10BaseT 使用的是曼彻斯特编码，也就是在一个区间内，向上为 0，向下为 1。

对比题目，也就是 0011,0110，所以选 A。

![35](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBCpqzK7KS71FSFDr-1dicvA8MqaaMQACIxJrG8y1YVbJVqIZKllhlwEAAwIAA3kAAz0E)

本题应该选 D。

对于报文 8Mb/10Mbps=800ms，两端链路也就是 1600ms。

对于一组数据 10kb，在一条链路上传输时延为 10kb/10Mbps=0.001s。总共 8Mb/10kb=800 组，也就是 801 个传输时延，所以 801×0.001=801ms。

![36](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBCtqzK_bo_L3iuuI9gTcHchVvdTVIwACJBJrG8y1YVZR2X2O8nfRGAEAAwIAA3gAAz0E)

本题应该选 B。

CDMA，TDMA，FDMA 分别指的是码分复用，时分复用，频分复用。

CSMA 指的是载波监听多点传输。

![37](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBCxqzLAWWJ4I0gZkyrUSkoh2XoRVDAACJxJrG8y1YVaJbtYX_pkHDwEAAwIAA3gAAz0E)

本题应该选 A。

HDLC 协议已经从大纲里删了，但是只要知道其是比特切分，也就是连续的五个 1 后面需要插入一个 0。

对于原码 011111｜00 011111｜10，在竖线位置后再插入一个 0，显然也就是 01111100 00111110 10，也就是 A。

![38](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBC1qzLCQAAFsskYcGqmUyIlyJd5vYV8AAioSaxvMtWFW27VLrth_54QBAAMCAAN5AAM9BA)

直通的意思就是啥也不看，只看 mac 地址，也就是 6B，所以应该选 B。

存储转发：整帧全部收进缓存 → 算 CRC 校验纠错 → 没错才发出去。（安全可靠、延迟稍高）

直通交换：只收前 6 B 目的地址 → 硬件秒查端口 → 边收边发“抢跑”出去。（速度极快、不纠错、可能传坏帧）

![39](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBC5qzLF_g6hPnAssxz2VvhR_A1pQkQACLBJrG8y1YVaEe8h7aPzFXAEAAwIAA3kAAz0E)

本题应该选 B。

这类题也是经典题。甲收到乙的序号为 1913，确认序号为 2046，有效载荷为 100，也就意味着乙发了从 1913 开始的 100B 数据，并且希望甲发以 2046 开头的数据，所以甲的序号应该是 2046，确认号是甲希望乙发从多少字节开始的数据，由于已经发了 1913-2012 这几个帧，所以下一个帧应该是发 2013，所以这道题应该是 2046,2013，也就是选 B。

![40](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBC9qzLIVh7Ogpv9oQ4xAi3oeo76KIQACLxJrG8y1YVY8F8rUjbFrMwEAAwIAA3gAAz0E)

本题应该选 A，属于背书题。

![41](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBDBqzLI46Z9D85Sjl_QeExCPbQOXgAACMhJrG8y1YVYJZn9koP5DSwEAAwIAA3kAAz0E)

解：

(1)

解 1：

1. 对 A 进行快速排序
2. 第 (n-1)/2 个数可能是超过一半的数，记为 candidate。
3. 遍历 A，统计 candidate 的出现次数，如果超过 n/2，那么返回 candidate，否则返回 -1

解 2：

1. 用数组模拟哈希表 hasmap
2. 遍历数组，将数组元素作为 key，值则为出现的次数，每次出现该值 +1
3. 遍历哈希表，如果 value 超过 n/2，那么返回 candidate，否则返回 -1

解 3：

1. 使用摩尔投票法，假设第一个数为候选人 candidate，候选者出现次数 curr=1
2. 从第二个元素开始遍历数组，如果当前值不是 candidate，那么 curr-1，否则 +1
3. 一旦 curr 归零，那么需要更新 candidate 为当前数组的值，并且令 curr=1
4. 重复上述过程直至数组遍历完
5. 遍历 A，统计 candidate 的出现次数，如果超过 n/2，那么返回 candidate，否则返回 -1

(2)

```c
int patition(int A[],int l,int r){
    int p=A[l];
    while(l<r){
        while(p<=A[r]&&l<r){
            r--;
        }
        A[l]=A[r];
        while(A[l]<=p&&l<r){
            l++;
        }
        A[r]=A[l];
    }
    A[l]=p;
    return l;
}

void Qsort(int A[],int l,int r){
    if(l>=r){
        return;
    }
    int p=patition(A, l, r);
    Qsort(A,l,p-1);
    Qsort(A,p+1,r);
}

int solve1(int A[],int n){
    Qsort(A,0,n-1);
    int candidate=A[(n-1)/2];
    int cnt=0;
    for(int i=0;i<n;i++){
        if (A[i]==candidate){
            cnt+=1;
        }
    }
    if (cnt>n/2){
        return candidate;
    }
    return -1;
}

int solve2(int A[],int n){
    int hasmap[n];
    for(int i = 0; i < n; i++){
        hasmap[i] = 0;
    }
    for(int i=0;i<n;i++){
        hasmap[A[i]]++;
    }
    for(int i=0;i<n;i++){
        if(hasmap[i]>n/2){
            return i;
        }
    }
    return -1;
}

int solve3(int A[],int n){
    int candidate=A[0];
    int curr=1;
    for(int i=1;i<n;i++){
        if(A[i]!=candidate){
            curr--;
        }else{
            curr++;
        }
        if(curr==0){
            candidate=A[i];
            curr=1;
        }
    }
    int cnt=0;
    for(int i=0;i<n;i++){
        if (A[i]==candidate){
            cnt+=1;
        }
    }
    if (cnt>n/2){
        return candidate;
    }
    return -1;
}
```

(3)

解 1 时间复杂度：O(nlogn)，空间复杂度：O(logn)

解 2 时间复杂度：O(n)，空间复杂度：O(n)

解 3 时间复杂度：O(n)，空间复杂度：O(1)

![42](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBDFqzLeXLq6MfyI4N_lndmtTWm9DMAACNxJrG8y1YVZhu8u5SmLj0wEAAwIAA3kAAz0E)

解：

(1)

采用顺序存储法，排列为：S1={do, while, for, repeat}。查找第一个是 1，第二个是 2，第三个是 3，第四个是 4，所以计算可得，ASL=1×0.35+2×0.35+3×0.15+4×0.15=2.1

(2)

采用链式存储，使用链表，排列为 do->while->for->repeat。查找第一个是 1，第二个是 2，第三个是 3，第四个是 4，计算可得 ASL=2.1

本题第 2 问还可以采用树型存储。

![43](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBDJqzMoiaOGZSiWTN8X1NCgZ2IMdfQACbhJrG8y1YVb6RCZwjakFEwEAAwIAA3kAAz0E)

解：

(1)

CPU 时钟周期为 1/800M=1.25ns。

总线时钟周期为 1/200M=5ns。

假设传输 1s 的数据，总共有 1/5ns=200M，所以 200M×32bit=800MB/s。

(2)

当 cache 缺失时，由于 cache 块大小为 32B，且每次突发传送传送 32B，所以需要传送一次地址即可。

(3)

~~32B/4B=4，所以总共需要 5 个总线时钟周期。~~

~~所以 5×5ns=25ns。~~

第 4 问考虑到了存储体的问题，但是第 3 问没考虑到，感觉属于比较低级的错误。

传送地址 5s，启动第一个 40ns，然后启动 8 体，也就是 8×5ns，总共加起来也就是 85ns。

(4)

首先计算 100 条指令的时间花费，也就是 100×4×1.25ns=500ns。

~~一条指令平均需要 1.2 次访存，也就意味着总共需要 120 次访存，120 次访存也就意味着总共需要访存 120/8×40ns=600ns~~

~~cache 缺失率为 5%，也就意味着 100 条指令里有 5 条指令 cache 缺失，也就意味着需要 5×25ns=125ns 去处理 cache 缺失问题传送数据。~~

~~所以总共也就是 1225ns。~~

cache 缺失率为 5%，也就意味着 100 条指令里有 100×1.2=120 次访存，也就是 120×0.05=6 条指令 cache 缺失，也就意味着需要 6×85ns=510ns 去处理 cache 缺失问题传送数据。

所以总共加在一起应该是 1010s。

![44](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBDNqzM87yCNB4etJ2otmkU7hMvryIQAChRJrG8y1YVZbhXp_miFE6QEAAwIAA3kAAz0E)

![44 图](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBDRqzM9USyt4r-ecZRGXGl9_HonRugAChhJrG8y1YVaqCd4UB6zvdAEAAwIAA3gAAz0E)

解

(1)

按字节编址，因为 16 位定长本题采用是的 +2。

OFFSET 为 8 位，按照有符号数的表示范围是 -128 到 127，所以向后最多可以跳转 127 条指令。

(2)

本条指令 C=0，Z=1，N=1。

当 CF=0，ZF=0，NF=1 时，触发跳转，所以 200CH +2 +2×1110,0011B，也就是 200EH+1100,0110B=200E+FFC6H=1FD4H

当 CF=1，ZF=0，NF=0 时，未触发跳转，所以 200CH+2=200EH。

(3)

C=1

Z=1

N=0

(4)

1. ~~译码器~~
2. 移位寄存器
3. 加法器

应该是指令寄存器，指令寄存器连着那个是多路选择器。

![45](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBDVqzNHOrdLEZV7_7YfTNGV6B4hWPgACihJrG8y1YVY59n2iUGlBGwEAAwIAA3kAAz0E)

![45 2](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBDZqzNHjKIpPN58AAfLmIaQg7GsM92QAAosSaxvMtWFWljQxQU11XYUBAAMCAAN5AAM9BA)

解：

```c
cobegin
  参观者进程 i：
  {
    P（空位）； // 500
    P（出入口）； // 1
    进门；
    V（出入口）；
    参观；
    P（出入口）；
    出门；
    V（出入口）；
    V（空位）；
  }
```

```c
semaphore empty=500;
semaphore mutex=1;

cobegin
  参观者进程 i:
  {
    P(empty);
    P(mutex);
    进门;
    V(mutex);
    参观;
    P(mutex);
    出门;
    V(mutex);
    V(empty);
  }
```

![46](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBDdqzNMUmdwSESFHqUMjycdZzW_l-wACjBJrG8y1YVY9OMUqzGpbWAEAAwIAA3kAAz0E)

解：

(1)

由于页内偏移量为 12 位，所以页大小为 4KB。

页号为 20 位，所以最多 2^20 个页表，每个个表项需要 4B，所以页表最大占用 4MB。

(2)

页目录号：LA/2^22

页表索引：（LA%2^22）/2^12

(3)

代码起始逻辑地址为 0000,8000H，所以页号是 8。

由于一个页表项大小为 4B，所以物理地址 1 为 0020,0000H+8×4=0020,0000H+20H=0020,0020H。

物理地址 2 为 0020,0024H。

物理地址 3 为 0090,0000H+1000H=0090,1000H。

![47](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBDhqzNV8M9bKS_RAL6WaMrdBM3FEmQACjxJrG8y1YVYhTJuzicAQzgEAAwIAA3kAAz0E)

解：

(1)

首先考虑 S0 口的两个网络，很显然聚合起来是 153.14.5.0/24。

然后考虑 E0，

根据最长前缀匹配原则，访问 194.17.20.128/25 和 194.17.20.0/25 并不冲突，所以对于前者填其本身即可。

考虑 S1：

20=0001,0100B

21=0001,0101B

显然其前 23 位是一样的，所以应该是 194.17.20.0/23

综上所述，表项为：

153.14.5.0/24 153.14.3.2 S0

194.17.20.128/25 / E0

194.17.20.0/23 194.17.24.2 S1

(2)

根据最长前缀匹配原则，194.17.20.200 跟 194.17.20.128/25 匹配，所以应该从 E0 转发。

(3)

BGP 协议

TCP。
