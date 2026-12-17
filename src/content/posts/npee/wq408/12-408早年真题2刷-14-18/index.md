---
title: 408 早年真题 2 刷（14-18）
published: 2026-10-01
description: "考研冲刺前的总结 —— 错题本（408） · 408 早年真题 2 刷（14-18，逐题分析 + 变式）"
image: /covers/npee-wq408.webp
category: 考研
series: NPEE
seriesOrder: 8.12
tags:
  - 总结
track: "错题本"
subject: "408 错题本"
unlisted: true
draft: false
---

## 408 2014 真题 2 刷

- 147
- 第 44 题 -1，应该把通式写出来
- 第 45 题 -1，load 指令问题，这里的 load 指的是数组，而不是代码
- 第 46 题 -1，最终的文件长度块大小没 -4B

![1](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBD1qzRkBOEJpt1a_8FWeNBu-ena-JQACpA9rG8y1aVY4o8vqsKAdsAEAAwIAA3gAAz0E)

本题应该选 C。

记当前为 1，那么也就是 n×n+n/2×n+...，也就是 C。

![2](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBD5qzRl05zX01IxUJCngoheBXiUy8gACpg9rG8y1aVaZ2DMtvs9zxQEAAwIAA3kAAz0E)

本题应该选 B。

属于模拟应该是 B。

草稿太乱了，不放上来了。

![3](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBGxqzg86s_eQU4riXiNrWtru-JxXCgACnhVrG7fmcVbVFxhqK72wNwEAAwIAA3kAAz0E)

本题应该选 A。

按照之前说的技巧，假设已经有一个元素了，然后 rear 指针回退一格，也就是有一个元素的时候，end1 指向 0，end2 指向 1，出队，也就是 end2 指向 0，所以初始为空的时候，end1==end2。

当队伍满的时候，这类题采用空一位的做法，不应该是 mod M-1，应该是 mod M

![4](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBG1qzg_NKh3XfAb_V9XdL46e2MFMQwACoRVrG7fmcVYyiej8LySAewEAAwIAA3kAAz0E)

本题应该选 D。

本质上这道题求的是中序遍历，所以对该二叉树中序遍历，也就是：

d,e,b,x,a,c，所以左右线索分别指向 b 和 a，也就是 D。

![5](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBG5qzhApJAABV4NBEfQLcdK5BUWTlM0AAqQVaxu35nFWryr3ISiRDbABAAMCAAN4AAM9BA)

本题应该选 C。

这类题采用特值法排除是最快的，反例如图所示：

![5 解](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBttq0OavhnHoTc-cQkUH4ZGaXGwXtQACuRRrG6jniFY0_HYWCzyf-AEAAwIAA3kAAz0E)

![6](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBG9qzhE_GbFT1-DUymM8qr94poXD8QACpxVrG7fmcVbJFope3gXeggEAAwIAA3gAAz0E)

本题应该选 D。

这类题最简单的做法是观察，注意到 D 的 110 是 1100 的前缀。

![7](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBHBqzhFzWPK1bb2RDkxCD7OxCiCgcwACqBVrG7fmcVaUeQ5u2WqbTQEAAwIAA3gAAz0E)

本题应该选 D。

这类题最好的办法就是逐个模拟。

对于 A，3,1 之后，对于 2 之前需要完成 4，所以舍去。

对于 B，和 A 类似。

对于 C。3,1,4,2 之后如果取 5 的话，则需要完成 6，舍去。

![8](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBHFqzhHsKkJiO1kD45bswVKjw70L4AACqxVrG7fmcVZtMPcfzoBfvwEAAwIAA3kAAz0E)

本题应该选 D。

对于 A 和 C，不管寻址寻了多久，存储空间都是消耗那么多。

对于 B 是提前固定的，显然不会受到影响。

![9](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBHJqzhIoUszXbGsJv0J3oAS7oFXc_gACrBVrG7fmcVYHal7vsnC2gAEAAwIAA3gAAz0E)

本题应该选 D。

一棵 4 阶 B 树，至少拥有 4/2 向上取整 -1 个的结点，也就是 1，要让关键字节点个数最多，也就是让单个结点内含有的关键字数量越少。

一个结点内至少含有 1 个关键字，所以这道题应该选 D。

![10](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBHNqzhLKMN2Fh_cXacGW98uEIMghHgACrxVrG7fmcVYq73vg8RiRUgEAAwIAA3kAAz0E)

本题应该选 B。

观察到 9 和 1，所以 d 不可能是 1。

观察到 9 和 4，所以 d 不可能是 2。

观察到 9,13,20；2,7,23；4,8,15，所以可能是 3。

观察到 9,7，所以不可能是 4。

观察到 9,8，所以不可能是 5。

综上所述，应该是 3。

这类题也没什么有技巧的，都是模拟。

![11](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBD9qzbjMVLhqVc32m-rjmTihQOidHQAC1RBrG8y1aVaM6OWaOuNDhwEAAwIAA3gAAz0E)

本题应该选 C。

对于 A，可以选择 2 和 9 分别作为轴。

对于 B，可以选择 2 和 9 分别作为轴。

对于 C，只能选出来 9 当轴。

对于 D，可以选择 5 和 9 当轴。

对于这类题，一定要优先想边界。

![12](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBEBqzbnEXAq8P21CrHhcVJOU_SVk0wAC1hBrG8y1aVYoU-IaHxzHqwEAAwIAA3kAAz0E)

本题应该选 D。

假设 P 原本执行的指令数量是 N，CPI 是 X，主频为 M，那么也就是 NX/M=20。根据题目所说的公式，0.7N×1.2X/N，也就是 0.7×1.2×20=16.8。

![13](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBEFqzbqxF5xsC0Nsgcjq-7x8baF8_AAC1xBrG8y1aVbk61W-b9QnhQEAAwIAA3kAAz0E)

本题应该选 C。

这道题应该按照十进制考虑，8 位定点补码运算的范围是 -128-127，那么显然 x-y =128 会溢出，所以应该选 C。

本题应该选。

![14](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBEJqzbrs3oAxlGglx7KfAAGy_CloGtIAAtgQaxvMtWlWqoWICPqJWhQBAAMCAAN5AAM9BA)

本题应该选 A。

CC90,0000H=1｜100,1100,1｜001,0000,0000,0000,0000,0000B.

B0C0,0000H=1｜011,0000,1｜100,0000,0000,0000,0000,0000B.

首先看符号位，f1 和 f2 的符号位都是 1，也就是都是负数，所以 x 和 y 符号相同。

观察阶码，x 阶码显然大于 y 的阶码，所以 x 的次数显然大于 y 的次数，由于是负数，所以次数越大的数越小，所以 y 更大，也就是 x < y。

![15](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBENqzbuf7F2kR9PmGIIaORAt4bpRYgAC3RBrG8y1aVb6cakE8pl4cAEAAwIAA3kAAz0E)

本题应该选 A。

本题属于比较阴的题目，DRAM 芯片的地址引脚和数据引脚，而不是问的是存储器。

对于 DRAM，没有特殊说明默认采用地址复用技术，所以总共 4M=2^22，也就是 11 根地址线。

数据总线显然是 8 根，所以总共 19 根。

![16](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBERqzbxtAaGYzdpsCrx_OOYdiOBVBgAC3hBrG8y1aVYIAUG6s0Kp6wEAAwIAA3gAAz0E)

本题应该选 D。

指令 cache 和数据 cache 分离，是因为要减少访存冲突，也就是流水线冲突。

从流水线的角度思考，一般是五段式流水线，取指令，分析指令，执行指令，访存，写回。如果指令和数据 cache 没有分离，那么取指令和访存冲突。

![17](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBEVqzb_Qt3WWkcTxmP7hqnPzaMPlxAAC3xBrG8y1aVbv033cvIbGeAEAAwIAA3kAAz0E)

本题应该选 A。

16 个通用寄存器占 4 位，操作码字段占 8 位，由于 store 指令需要指令从谁存到谁，需要 2 个寄存器位，也就是 32-8-4-4=16。

16 位的偏移应该是 A，因为 offset 的计算公式是当前指令 + “1”+offset×x 编址数

![18](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBEZqzb_ks5Fk--Oz-Zw6tZWAXfA-ZgAC4BBrG8y1aVZauiVUqfywRwEAAwIAA3kAAz0E)

本题应该选 C。

采用微程序控制器，共有 32 条指令，由于每条微指令平均由 4 条微指令组成，所以总共有 4×32=128 条微指令。

由于还有公共的 2 条微指令，所以总共有 130 条微指令，也就是需要 8 位才能存储。

![19](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBEhqzcKjKT16_4vkKT4aPXsg5rcHfwAC5hBrG8y1aVbM39Zt9krALQEAAwIAA3kAAz0E)

本题应该选 C。

由于地址/数据线有 32 根，所以一次最多传送 4B 的数据，由于每个时钟周期内传送 2 次数据，所以 1s 内可以传输 66M×2=132M 次数据，所以 132M×4B=528MB/s，也就是 C。

![20](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBElqzcMQkwsHgAwPqnPOelBkyjSHDwAC6BBrG8y1aVYDFNwc7VM4JwEAAwIAA3kAAz0E)

本题应该选 C，属于背书题。

对于 A 和 B 是并行和串行的概念，现代一般采用串行，因为并行很容易导致信号干扰。

对于 D，同步传输、异步传输、半同步传输

![21](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBEpqzcQD3cmS8M4TJInHNN7jqc7csQAC7BBrG8y1aVbaSk1IAAH3VAgBAAMCAAN4AAM9BA)

本题应该选 D。

统一编址情况下，CPU 可以使用一样的访存指令访问 IO 接口，比如 Load 和 Use。

控制寄存器，状态寄存器和数据寄存器。

![22](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBEtqzcRck5pcK3-Y9OrLuLtaIJXW6QAC7RBrG8y1aVavaX7hCapq1QEAAwIAA3kAAz0E)

本题应该选 B。

延迟 50ns，但是这 100ns 都是在这 400ns 里的。

![23](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBExqzcRt4zT2F64SjYUjSmKHfQgywAAC7hBrG8y1aVbd2KL-_jssRwEAAwIAA3gAAz0E)

本题应该选 A。

对于 A 是绝对公平的算法，所以不会导致饥饿现象。

对于 B，静态优先数优先，假设来了非常多高优先级的进程，低优先级的进程始终得不到满足，所以排除。

对于 C 和 D，无论是抢占式短作业还是非抢占式短作业都会导致饥饿现象。

![24](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBE1qzchH8e5bTGuIuiEzoSCq8MJCzAAC9RBrG8y1aVbqmtIN86OXsQEAAwIAA3kAAz0E)

本题应该选 B。

先求会导致死锁的最大个数，也就是 2+3+4=9，所以不会导致死锁的是该个数 +1，也就是 10。

![25](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBE5qzciQwya61V4O_97Qm19MW9ietQAC9hBrG8y1aVa9mvKxCTF2hAEAAwIAA3gAAz0E)

本题属于背书题，应该选 D。

对于 A，trap 在用户态运行，让操作系统进入内核态执行系统调用。

对于 B，可以考虑 jmp。

对于 C，可以考虑递归函数调用。

对于 D，关中断必须在内核态执行。

![26](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBE9qzc2awdXbKDhVO-fOwKbxQy_7mQACARFrG8y1aVZn0if8mdzGPgEAAwIAA3gAAz0E)

本题应该选 A。

对于 A，读磁盘操作完成的意思是 IO 完成，操作系统需要让其从阻塞态变成就绪态，所以 A 必然是需要执行的。

对于 B 显然是错误的，除非故意这么做，一般来讲操作系统不改变其优先级或者增加进程优先级。

对于 C，如果该进程前方还有其他进程正在执行，此时进程还在就绪态，所以不需要分配内存。

对于 D 和 B 类似。

![27](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBFBqzc57Beq0HYfBDpsy7pxZAoyKgAACAhFrG8y1aVbiPw6tFYKG9gEAAwIAA3kAAz0E)

本题应该选 A。

10GB 的磁盘分区，簇大小为 4KB，也就是总共有 10GB/4KB = 10×2^18 个簇，需要 10 ×2^15B 的存储空间，也就是 10×2^15B/4KB=80 个簇。

![28](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBFFqzc9hJjFrRcKB490LZwo7JY2bvAACBRFrG8y1aVaC-MevpEO_8gEAAwIAA3gAAz0E)

本题应该选 C。

对于 1，增大 TLB 容量可以使 TLB 命中提升，显然正确。

对于 2，页表常驻内存可以让页表本身不会缺失，所以可以，对于这种情况可以考虑二级页表。

对于 3，增大交换区的意思是让磁盘和内存的交换空间变大，交换空间变大并不意味着速度可以变快，只是空间变大了。

所以应该选 1 和 3。

![29](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBFJqzdDcn9PA17mwb_E8wlRrI4mU4QACCRFrG8y1aVadfIpLTGyF9AEAAwIAA3kAAz0E)

本题应该选 B。

这道题的本质是考察 open 和 read 的区别，本题题设意思是 open 之后，操作系统需要做什么。

对于 ABD，open 需要文件名作为参数，需要将文件控制块读入内存中，然后在系统文件打开表中登记，read 的作用是根据文件描述符去磁盘中读具体的内容到内存里，然后返回用户进程文件的数据缓冲区。

所以 A 错误，B 正确，D 错误。

对于 C，打开文件的时候不需要修改文件控制块的读写权限，与之无关。

![30](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBFNqzdG3LEKLVF76zbP69aMu2fjOqgACCxFrG8y1aVYJ2CXg7xF91wEAAwIAA3kAAz0E)

本题应该选 A，属于背书题。

![31](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBFRqzdHYpalNpviYdqpfEzJyqpROeQACDBFrG8y1aVaNC8p_6KC1qwEAAwIAA3gAAz0E)

本题应该选 C。

对于 A，管道是半双工的，所以不能实现双向数据传输。

对于 B，管道的容量不受磁盘容量的大小限制，应该是受内存大小的限制。

对于 C 和 D，考虑类似读者写者问题，假设一个管道内有读进程，那么可以允许其他读进程进入。

这类题需要深度辨析管道和管程的区别。

管程属于语法范围，作用是管理 PV 操作，但是其和 PV 操作有区别，管程的 P 操作如果在没有资源的时候，并不会 -1，而是等待。

此外还可以注意，管程只允许一个读进程或者一个写进程进入（因为操作管程必须是互斥的），但是进入管程后（意思是在管程外）可以有多个读进程同时操作里面的东西，也就是说过通道需要互斥，但是里面的东西可以同时访问。

这个通道指的是管程，这个里面的东西指的是管程外。

![32](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBFVqzdNDJ8bseZY4iC1xmi1ffFs9wwACGBFrG8y1aVYRQfOSGlO_ZAEAAwIAA3gAAz0E)

本题属于背书题，应该选 D。

对于 ABC 属于多级页表的缺点，引入多级页表之后需要额外进行多次地址转换，同时缺页中断可能性也会增加，由于要管理页表的页表，所以页表项的个数会变多，不过不会改变页表项本身占的字节数。

![33](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBFZqzdP24PMAAccYiR8NdmWzCwPthQMAAhsRaxvMtWlWrUN-dmVd5jQBAAMCAAN4AAM9BA)

本题属于背书题，应该选 C。

OSI 参考模型从下至上应该是物理层 - 数据链路层 - 网络层 - 传输层 - 会话层 - 表示层 - 应用层。为会话层提供服务的应该是传输层。

![34](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBFdqzdRmzG1RGkqDNvigMaRm_PVcGQACHRFrG8y1aVYjqcvIIu142AEAAwIAA3kAAz0E)

本题应该选 B。

a1 向 c1 发送数据帧，经过交换机，交换机通过自学习功能先登记 a1 和端口 1，然后查表发现没有，所以发广播询问，得到 3 的回应后记录目的地址 c1 和端口 3。由于这个过程是广播，所以应该从除了 1 之外的所有端口发送，也就是 2,3

c1 向 a1 发送确认帧，查转发表发现有对应的项，所以直接单播传输即可，也就是 1。

综上应该选 B。

![35](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBFhqzdUjiEwI7H4K0TUBfhL9_oaBvQACHhFrG8y1aVZWlmJCFVhPsgEAAwIAA3gAAz0E)

本题属于背书题，应该选 D。

数据传输速率的意思是发送时延，发送时延显然和 ABC 相关，D 和 RTT 相关，属于传播时延。

![36](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBFlqzdVRtRXmSUici4uzIqZI1iaAlwACIBFrG8y1aVaFCJ0NDnI1YgEAAwIAA3kAAz0E)

本题应该选 C。

首先计算发送一个数据帧的时间，也就是 1000B/100Mbps=8000bit/100Mbps=8×10^-5s=0.08ms，记为 Td，忽略 Ta。

而 RTT=100ms

所以最大发送窗口公式应该是：

NTd/(Td+RTT)≥1，就算可得 N≥1251。而 N 最大是 1000，所以意味着数据率不可能打满。

所以发送 1000×1000B 之后，就需要等待第一个帧回到手后才可以发送下一个 1000×1000B。发送 1000×1000B 所需要的时间是 80ms，RTT 是 100ms，所以第一个帧的回应应该是 100ms，也就意味着每间隔 100ms 才可以发送 1000×1000B。

1s 内总共有 10 个 100ms，所以总共可以发送 10×1000×1000B 的数据，也就是 80Mbps。

![37](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBFpqzdg4jMeiYLgr45PeiWVsxNm9kgACKRFrG8y1aVaGllFRcVIwmAEAAwIAA3kAAz0E)

本题应该选 B。

码片的计算应该是按照向量乘法计算，A 的码片是 1111，C 受到的第一片是 2020，相乘单位化得到 1，第二片是 0，-2，0，-2，相乘单位化得到 -1，第三篇是 0202，相乘单位化得到 1。

由于是 1,-1,1，译码得到 101，也就是 B。

![38](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBFtqzdj5AwEQQqia5WiFBVQfH8F94QACKxFrG8y1aVaMxMdkmfpydgEAAwIAA3kAAz0E)

本题应该选 A。

甲在发生超时的时候拥塞窗口为 8KB，也就意味着新的拥塞窗口是 4KB。

所以 t 时刻的发送窗口是 min{1, 10}，t+1 时刻前者是 2，t+2 时刻前者是 4，t+3 时刻前者是 5，直到 t+8 时前者是 10，而当 t+9 时，前者是 11，但是后者接收窗口最大为 10。

![39](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBFxqzdmSc_U0CbWHYnYWByOYHsXksAACLBFrG8y1aVYnxuxSK-SkUQEAAwIAA3gAAz0E)

本题应该选 B，属于背书题。

![40](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBF1qzdmpnTNzbnxXWn1H5V3s_psxHQACLRFrG8y1aVar7Rxz6_isNAEAAwIAA3gAAz0E)

本题应该选 D，属于背书题。

PPP 协议是局域网接入广域网的协议，所以可能会用到，对于 D 是邮件传输协议，不可能使用到。

![41](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBF5qzdrlZ4cZpIefJDEzcn_F1a3CvwACLhFrG8y1aVbwc9I3uxXrYwEAAwIAA3kAAz0E)

解：

(1)

1. 设置一个全局变量 WPL
2. 对该树进行先序遍历，如果结点为空，那么返回
3. 如果该结点为叶结点，那么结算，WPL+=深度×权值
4. 如果该结点不是叶节点，那么递归的遍历其左子树和右子树

(2)

```c++
struct TNode{
  int weight;
  TNode* left;
  TNode* right;
}
```

(3)

```c++
int WPL=0;

void getWPL(TNode* T,int depth){
  if(T==nullptr){
    return;
  }
  if(T->left==nullptr&&T->right==nullptr){
    WPL+=T->weight*depth;
  }
  getWPL(T->left,depth+1);
  getWPL(T->right,depth+1);
}

int solve(TNode* T){
  getWPL(T,0);
  return WPL;
}
```

![42](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBF9qzdxY0FAYN8NIXAzdvb6vWqh4ggACMxFrG8y1aVagSf4LIiDfRgEAAwIAA3kAAz0E)

解：

(1)

图。

(2)

略。

(3)

R1 到达 192.1.1.0/24，花费 1，路径：R1-192.1.1.0/24

R1 到达 192.1.6.0/24，花费 4，路径：R1-R2-192.1.6.0/24

R1 到达 192.1.5.0/24，花费 3，路径：R1-R3-192.1.5.0/24

R1 到达 192.1.7.0/24，花费 8，路径：R1-R2-R4-192.1.7.0/24

![43](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBGBqzdxzU0xo4VJkMNVpLCmmZMAiVwACNBFrG8y1aVb20rxemcjTdwEAAwIAA3kAAz0E)

解：

(1)

R1 到 192.1.1.0/24 通过 E0 口；到 192.1.5.0/24 通过 L1 口，到达其他两个通过 L0 口，所以需要路由聚合 192.1.6.0 和 192.1.7.0/24。

6 展开是 0000,0110B，7 展开是 0000,0111B，所以所以聚合完应该是 192.1.6.0/23

所以，最终的表项应该是：

192.1.1.0/24 / E0

192.1.5.0/24 10.1.1.10 L1

192.1.6.0/23 10.1.1.2 L0

(2)

L0

61

(3)

Prefix: 0.0.0.0/0

Metric：10

![44](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBGFqzdyJjH7dJzHo7O3oguX1vSR45wACNRFrG8y1aVZaXV8Pu59g_wEAAwIAA3kAAz0E)

解：

(1)

字节。

因为地址变号 1 和地址编号 2 之间差 4H，而编号 1 的机器代码占 4B，4/4=1，所以编址单位为字节。

(2)

4B。

因为 R2 种存储的是 i 的信息，i 左移两位也就是×4，所以也就是 4B。

(3)

OFFSET 应该是 -6。

bne 目标地址公式应该是：0804,8114H+4H+OFFSET×4。

~~占位符~~

这一步没写，最后应该指出 (PC)+4H+OFFSET×4。

(4)

绘图如下：

| 指令     |  1  |  2  |  3  |  4  |  5  |  6  |  7  |  8  |  9  | 10  | 11  | 12  | 13  | 14  | 15  | 16  | 17  | 18  | 19  | 20  | 21  | 22  | 23  | 24  | 25  | 26  | 27  |
| :------- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| 1. sll   | IF  | ID  | EX  | MEM | WB  |     |     |     |     |     |     |     |     |     |     |     |     |     |     |     |     |     |     |     |     |     |     |
| 2. add   |     | IF  |  s  |  s  |  s  | ID  | EX  | MEM | WB  |     |     |     |     |     |     |     |     |     |     |     |     |     |     |     |     |     |     |
| 3. load  |     |     |     |     |     | IF  |  s  |  s  |  s  | ID  | EX  | MEM | WB  |     |     |     |     |     |     |     |     |     |     |     |     |     |     |
| 4. add   |     |     |     |     |     |     |     |     |     | IF  |  s  |  s  |  s  | ID  | EX  | MEM | WB  |     |     |     |     |     |     |     |     |     |     |
| 5. add   |     |     |     |     |     |     |     |     |     |     |     |     |     | IF  | ID  | EX  | MEM | WB  |     |     |     |     |     |     |     |     |     |
| 6. bne   |     |     |     |     |     |     |     |     |     |     |     |     |     |     | IF  |  s  |  s  |  s  | ID  | EX  | MEM | WB  |     |     |     |     |     |
| 分支气泡 |     |     |     |     |     |     |     |     |     |     |     |     |     |     |     |     |     |     |     | nop | nop | nop |     |     |     |     |     |
| 下轮 1   |     |     |     |     |     |     |     |     |     |     |     |     |     |     |     |     |     |     |     |     |     |     | IF  | ID  | EX  | MEM | WB  |

可以注意，指令 6 从 EX 开始阻塞 3 个单位，恰巧使得编号 1 解决了数据冲突。

根据图分析，数据相关：编号 2,3,4,6；控制冒险：6。

根据图所示，指令 1 对 R2 的访问在时钟 5 的时候就写回了，下一次访问 R2 是 15，在此期间并没有再写 R2，所以不会因为数据阻塞。

![45](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBGJqzdyjU1KaJ-FAdOK_Ze4-I7I42QACNhFrG8y1aVbJ9-DwdOVcSAEAAwIAA3kAAz0E)

解：

(1)

1000

(2)

cache 16 行，和主存交换块大小 32B，也就是 16×32B=512B。

本题问的是指令 cache 的命中率，由于机器代码已经调入主存但不在 cache 内，所以需要进行一次调入。而整个指令总共有 08048100H-080408114H，也就是 18H=24B，可以存储在 512B 内，所以只会发生 1 次 cache 缺失，也就是刚调入的时候的第 1 条指令。

所以总共运行 6000 次只缺失 1 次，也就是 5999/6000=99.98%

(3)

add RI, RI, R5 可能会发生溢出。

~~loop: s11 R4, R2, 2 可能会导致缺页。~~

load 指令会导致缺页（这里的缺页指的是缺数据，而不是命令）

对于数组 A 的访问，只需要读取 1 个磁盘调入页表；

由于 TLB 第一次不命中，需要调入，又由于所有数组元素都在一页，所以第一次的时候访问 TLB 不命中，第二次重新访问，也就是 1001 次。

![46](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBGNqzdy1xitqurSeBvDd4IszLPvCrwACNxFrG8y1aVbq_wceCXBTnAEAAwIAA3kAAz0E)

解：

(1)

采用连续分配方式，最短是将 29 个记录读入，然后向前移动一个单位，然后写入本身。需要访问 59 个磁盘。

F 文件控制块的长度会发生改变，起始位置也会发生改变。

(2)

采用链式分配，读入前 29 个，然后写入第 30 个之后，修改第 29 个的指针，所以总计 31 次。

每个存储块大小为 1KB，4 字节存放链接指针，4B=32bit，也就是 2^32 个磁盘块，~~所以最大长度应该是 2^32KB，也就是 4TB。~~

最大长度应该是 2^32×(1024-4)B=4080GB。

![47](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBGRqzdzEOrtevENwkzF-WBXNMBqJXAACOBFrG8y1aVZ3GdXZcZeWeQEAAwIAA3kAAz0E)

解：

```c
func 生产者_i(){
  while(1){
    生产；
    P（空位）； // 1000
    P（mutex）； // 1
    访问缓冲区；
    V（mutex）；
    V（生产）；
  }
}

func 消费者_j(){
  while(1){
    P（锁）； // 1
    // 执行 10 次
    P（生产）；
    P（mutex）；
    访问缓冲区；
    V（mutex）；
    V（空位）；
    V（锁）；
  }
}
```

```c
semaphore mutex=1;
semaphore empty=1000;
semaphore product=0;
semaphore key=1;

func producer_i(){
  while(1){
    produce();
    P(empty);
    P(mutex);
    putin();
    V(mutex);
    V(product);
  }
}

func consumer_j(){
  while(1){
    P(key);
    for(int i=0;i<10;i++){
      P(product);
      P(mutex);
      get();
      V(mutex);
      V(empty);
    }
    V(key);
  }
}
```

## 408 2015 真题 2 刷

- 136 分，这份卷子 1 刷的时候 147，错了第 8 题和计组的有一题没分析直接写的答案
- 这份的 2 刷选择题是很久之前做的，然后一直没对答案，又犯老毛病了，然后本来标记的要检查的题因为迁移到 codebuddy 没了，但是我觉得是次要原因，本来第一次做 147 的题第二次怎么就只有这个分。
- 第 6 题：分析对了选错了。
- 第 10 题：堆的比较问题
- 第 15 题：忽略了 cache 位。
- 第 27 题：低级错误，漏看了最后一个数字。
- 第 36 题：低级错误，要么错误看成正确，要么 CSMA/CD 协议看成 CA。
- 第 44 题 -4：第 2 问属于低级错误，想当然认为是 write，以及看图说话又想当然了

![1](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBHRqzhh0k1rKZjjO8X6IutKq0DapUAACwhVrG7fmcVYV9C4tsJG-SAEAAwIAA3kAAz0E)

本题应该选 A。

函数调用压栈是在底端，调用所以栈底应该是最先运行的，所以应该选 A。

![2](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBI9qzyctIL3nk794CO9bV352-EhI3gAC6RJrG7fmeVboh7WWuenBHgEAAwIAA3gAAz0E)

本题应该选 B。

纯模拟题，没什么好说的。

![2 解](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBJBqzyqZSNBVhJ8UugaDbxVwpgfc7AAC-BJrG7fmeVbKKghLHL06KAEAAwIAA3kAAz0E)

![3](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBJFqzyqzAAFpCVQBLqHVXFmrPQABtTsvAAL7Emsbt-Z5VtCugG1IogYRAQADAgADeQADPQQ)

本题应该选 D。

纯模拟题，模拟如下：

![3 解](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBJJqzytgu8jwxkNyqtZ3r463QmiVnQACARNrG7fmeVbFOr65bezdiAEAAwIAA3kAAz0E)

第 4 题棍母。

![5](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBJRqzyveeXbu-GubZiPxJ1jl5L0unAACBRNrG7fmeVb8DqrwHN_j_AEAAwIAA3kAAz0E)

本题应该选 D。

绘制出对应的图，然后逐个模拟即可。

![5 解](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBJVqzyxgruKpOpYX5pFrg_CW8Am7gwACChNrG7fmeVbsrTN_mHMb3QEAAwIAA3cAAz0E)

![6](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBJZqzyx4js2E_sn7B1TY4jPq3PRZ4QACCxNrG7fmeVaBOzz_DM36uQEAAwIAA3kAAz0E)

~~本题应该选 D。~~

~~这道题也是纯模拟题。~~

~~Kruskal 是选边，首先选择最短的边，也就是 V1-V4，然后可以选择 V1-V3 或者 V2-V3。~~

~~Prim 算法是选结点，假设从 V1 开始选择，那么下一个加入集合的应该是 V4，再然后是 V3，V3 可以通过 V1-V3 或者 V3-V4，所以这道题应该选 V3-V4。~~

订：

克鲁斯卡尔第一次选 V1-V4，然后可以选择 V1-V3，V3-V4，V2-V3

Prim 算法从 V4 开始，第一次是 V1-V4，然后可以是 V1-V3 或者 V3-V4

分析对了选错了。

![7](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBJdqzy1ofPyoVbLpqOP591ihu2-PBAACEBNrG7fmeVaMjLwfY0kJtAEAAwIAA3gAAz0E)

本题应该选 A。

这道题也是纯模拟题，注意别模拟错了。

![7 解](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBJhqzy5BP-Cj5oIqzSOoZR4n20Ip8QACFRNrG7fmeVa9OCSun0gcGwEAAwIAA3kAAz0E)

![8](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBJlqzy5Xx-r5lBy6CQchzvTNDpiZEwACFhNrG7fmeVY7BlNlkbq-QgEAAwIAA3kAAz0E)

本题应该选 C。

KMP 算法的手算，算出来模式串是 011223。

![8 解](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBJpqzy_Jj5EecJmvCRfi5Fv_XMuIMgACJBNrG7fmeVamBH6YfOJAOQEAAwIAA3kAAz0E)

![9](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBJtqzzZhfROzxwOzCrhWhWFmKnADwAACNRNrG7fmeVaSEdJWhnoQmQEAAwIAA3gAAz0E)

本题应该选 C。

这类题需要注意是移动次数还是比较次数，对于移动次数。

考虑 A，如果是直接插入排序，1,2,3,4,5,6,7，那么完全不需要移动。

考虑 B，如果是冒泡排序，1,2,3,4,5,6,7 也完全不需要移动。

考虑 C，基数排序每轮都要把对应的数放到对应的桶里，所以无关。

考虑 D，如果快排初始序列已经接近排序完成，那么移动次数会远高于乱序。

![10](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBJxqzzh6-vDyMPzwD7xQfB7_OAf2nQACQBNrG7fmeVZF0kkfCVwYlwEAAwIAA3kAAz0E)

~~本题应该选 B。~~

~~这道题也是模拟，模拟如下：~~

~~![10 解](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBJ1qzzknZ7yxb3c1scNfg3WRgJjldwACQxNrG7fmeVbinRG54Rna5wEAAwIAA3cAAz0E)~~

订：中间那个得比较两次

![11](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBJ5qzzlClu1x1RoXl7QxGBU8x5n9QQACRBNrG7fmeVbgiNBc_njEewEAAwIAA3gAAz0E)

本题应该选 A，属于背书题。希尔排序默认采用的是直接插入排序。

![12](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBJ9qzzllcSn-w2j62pK5jNRRtFLRogACSxNrG7fmeVbTVm-5wdPQiwEAAwIAA3gAAz0E)

本题应该选 A。

属于背书题，计算机硬件可以直接运行的是机器语言程序，对于 x86 的 CPU 而言，微程序指令硬件也可以直接运行。

![13](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBKBqzzoSxgKA7XsIDrN-_D20AgMsewACThNrG7fmeVarhjMtO_vTrQEAAwIAA3gAAz0E)

本题应该选 B，

对于补码要尽可能小，所以也就是负权位放一个 1，然后正权要尽可能的小，所以可以安排为 1000,0011B，也就是 -128+3=-125。

![14](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBKJqzzuGrK79-8XupPvOP7UNKWI9ZQACVBNrG7fmeVbKCh_rYeOySAEAAwIAA3gAAz0E)

本题应该选 D。

对于 1，考虑极端情况，阶码分别取 1111,1110B 和 0000,0001B，小对大，也就是跨越范围是 253，完全没超过。

对于 2，右归的时候数字向右移动导致阶码应该增大。阶码增大有可能导致上溢。

对于 3，左规的时候数字向左移动导致阶码应该减少。可能引起下溢变成 0。

对于 4，考虑溢出的是 0，结果不会溢出。

![15](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBKNqz0AEdQw2PwrW_jCVcElLLdXmIAACYRNrG7fmeVYy7SZD8frabwEAAwIAA3kAAz0E)

~~本题应该选 D。~~

~~主存块大小为 4 个字，一个字 32bit，所以块内地址应该占 16B，也就是 4 位，采用直接映射，也就是 tag 号占 28 位。~~

~~cache 本身的有效位占 1 位，采用回写法脏位占 1 位。~~

~~数据总共是 4×32bit=128bit。~~

~~所以一个 cache 行占 28+2+128=158 位。~~

~~存放 4K 个字的 cache 总计 4K/4=1K 的主存块，所以也就是 158K。~~

订：

存放 4K 字的数据 cache，也就是 4K/4=1K 个 cache 行，也就是需要 10 位。由于块内地址是 4B×4=16B，所以占 4 位。也就是 tag 号占 32-10-4=18 位。

后续的分析都是一样的。

![16](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBKRqz0E7on5Yy8RaGva_cVnDo1i0LAACZBNrG7fmeVYWqZoW6o0JqAEAAwIAA3kAAz0E)

本题应该选 B。

假设 TLB 和 cache 都命中，那么只需要访存写回一次（因为是直写法）。所以应该选 B。

![17](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBKVqz0F5ky6aWEHEt7jMJdnIgK4bhQACZRNrG7fmeVan0D9bWNY8VAEAAwIAA3gAAz0E)

本题应该选 B。

本题属于背书题，显然 C 和 D 应该排除。SRAM 是静态的，DRAM 是动态的，SDRAM 为同步 DRAM，本质上也要刷新。

所以应该选 B。

![18](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBKZqz0HQbtpgTI-v-U4WoNMmlKa8kwACZhNrG7fmeVbZcnJZ7Xn7kwEAAwIAA3kAAz0E)

本题应该选 D。

按照四体交叉，本题可以绘图如下：

![18 解](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBKdqz0Ifhy97ln6llbL60IljtoT0HgACaRNrG7fmeVZz_oqAvGgm-AEAAwIAA3kAAz0E)

![19](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBKhqz0K09qqOF3L2ElOQTwznEwFlVQACbBNrG7fmeVZ51FY0r4SzmQEAAwIAA3gAAz0E)

本题应该选 C。

本题属于背书题，对于 A 和 B，有 3 类，不互锁，半互锁和全互锁；对于 C，同步信号必须得由设备总线提供。

![20](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBKlqz0MKCS0anYp9EvULqFO8KIbd0QACbRNrG7fmeVYaMJU9NFzKMwEAAwIAA3kAAz0E)

本题应该选 B。

寻寻道时间 8ms，转速 7200rpm=120rps，转半圈需要花的时间是 0.5/120=0.0042=4.2ms

由于每个磁道包含 1000 个扇区，访问一圈所需要的时间是 1/120，而访问 1000 中的一个也就是 1/120 整个再/1000，所以可以忽略不计。

所以这道题应该选 B。

![21](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBKpqz0QcGTAEdkB40hv1c0xsgwreigACchNrG7fmeVbilAnKuU3VBQEAAwIAA3kAAz0E)

本题应该选 B。

由于是采用中断控制方式，所以可以不需要传主存地址。

还有一类题可以分为两条链路思考。

CPU - IO 端口 - 设备本身

![22](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBKtqz0SnNwzgszHq_i6SXeWDxyRVzwACcxNrG7fmeVYiVU37vTOPDwEAAwIAA3kAAz0E)

本题应该选 D。

对于故障会回到当前指令，例如缺页

对于 trap 是到下一条指令

对于终止程序直接都没了。

![23](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBKxqz0Tfv8zpgfBnJmLEYXCqhfsQOQACeBNrG7fmeVYCsviBolh9hwEAAwIAA3gAAz0E)

本题属于背书题，应该选 B。

PC 是硬件保存的，不需要保存 C 和 D 中的内容。

![24](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBK1qz0UQeYZ9azTe_CeB_Ja7aY8ncgACexNrG7fmeVbiFjPE1uAz-wEAAwIAA3kAAz0E)

本题应该选 C。取非属于库函数。

![25](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBK5qz0Uu-TzJH43fTwOb4WjySwYyVAACfhNrG7fmeVZQ3t4VzEO46gEAAwIAA3gAAz0E)

本题应该选 D。

对于 A，执行 P 操作后可能会保持就绪态，可能会从就绪态变成阻塞态。

对于 B，申请内存失败后进行页回收，内存紧收等，实在不行还可以 OOM killer。实在失败了，拿到失败信号之后纯看程序员是怎么写的，采用未处理则非法退出，采用处理则可以采用避退，降级等策略。

对于 C，启动 IO 设备会导致就绪态变成阻塞态。

![26](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBK9qz0Zo86AV4Syu9agB9B6XEduI3QACkBNrG7fmeVara2L5O9biVQEAAwIAA3kAAz0E)

本题应该选 B。

死锁避免指的是银行家算法，死锁检测指的是资源分配图那一块。

S1 也不会限制用户申请资源的顺序，可以考虑系统资源充足的情况，此时就根本不会限制。考虑极端一点也可以考虑有两个安全分配序列，先后分给谁无所谓。至于只有一条路的是过于极端的想法。

![27](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBLBqz0divNafevn3-OWiKfDKTUnd8AAClRNrG7fmeVb0glMWNxeSSAEAAwIAA3kAAz0E)

~~本题应该选 B。属于纯模拟的题。~~

~~![27 解](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBLFqz0fgDZFPeaIkhINeyfK0gM1FkQACmBNrG7fmeVY6_mKecTmSLwEAAwIAA3kAAz0E)~~

订：如下图所示

![27 订](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCXFq2I6ngmL_nS0Ktzhawm9pDljxtAAC_xNrG89ByVbAaK2T_CzRegEAAwIAA3cAAz0E)

我估计是写的时候漏看了最后一个数字。

![28](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBLJqz0f5niTlH7DVc3BR-wUU_rsmyQACmRNrG7fmeVZ2ey3XLkgdUQEAAwIAA3gAAz0E)

本题应该选 A，属于背书题。

![29](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBLNqz0gVhVhBQj9UbTTpLQcvsfpMuAACmxNrG7fmeVYI6AlfM_dc2QEAAwIAA3kAAz0E)

本题应该选 B。

磁盘块大小为 1KB，索引指针占 4B，所以一个磁盘块内可以存储 1KB/4B=256 个索引。

直接索引有 10 个，也就意味着初始可以存 10KB 的数据。由于第一个数据在 1234B，所以只需要根据索引结点直接读入磁盘即可，也就是需要访问 1 个磁盘块。

对于 307400B 约等于第 307 个磁盘，所以应该在二级索引，也就是根据直接索引得到 1 级间接索引，根据 1 级间接索引读入 2 级间接索引，然后根据该索引读入磁盘，也就是 3 个。

所以应该选 B。

![30](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBLRqz0lX8cBDI4nMWeG3IC228JHspwACphNrG7fmeVZ87LpzVsytQQEAAwIAA3gAAz0E)

本题应该选 C，属于背书题。

![31](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBLVqz0lzRt1A6_-GEuz34N6glVdWHwACpxNrG7fmeVarz_9_NApqHgEAAwIAA3kAAz0E)

本题应该选 C。

使用位图法，假设释放的盘块号是 409612，由于 1024×8=8192，409612/8192=50.00146，也就是说按从 0 开始算，记录在第 50 个盘块，所以从 32 开始算，是第 82 号块。

409612-8192×50=12，也就是第 12 个 bit 应该在从 0 开始计算的第 1 字节里。

![32](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBLZqz0mEJVcU1YbbOceli_AX7YQMtwACqBNrG7fmeVZePTUkbniqOAEAAwIAA3kAAz0E)

本题应该选 C。

采用 SCAN 调度，也就意味着应该是从 58 向 200 移动。移动到 200 后然后超小的移动。

大致计算可得 200-58+200-15=142+185=327，所以应该选 325。

![33](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBLdqz0n5h5fYhPTyOrGoa3k_22e5dAACqRNrG7fmeVZ4MJ5ubKN6wgEAAwIAA3gAAz0E)

本题应该选 D，属于背书题。POP3 使用 TCP。

![34](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBLhqz0oTzI3HiN9485IYOA4RY1bVLAACqxNrG7fmeVYbpqqoRTDl1wEAAwIAA3kAAz0E)

本题应该选 A。

首先观察编码 1，显然是非归零编码，所以 CD 排除。

对于编码 2，假设是曼彻斯特编码，可以得到题目中的。假设是差分曼彻斯特编码，跳变代表 0，不跳变代表 1。

看中间，1010100，无法匹配上。

![35](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBLlqz0rGs6fZXiqEqio3jZJBTfN2vQACrBNrG7fmeVY6scyLEoXTXAEAAwIAA3kAAz0E)

本题应该选 B。

滑动窗口协议，假设最大可以传播 N 帧，先计算 Td，Td=1000B/128000，也就是 Td=8000/128000=8/128=1/16。

RTT=500ms，所以通过公式：NTd/(Td+RTT)≥0.8，计算可得 N≥7.2。也就是 N 至少取 8。

这里应该考虑极限情况，也就是后退 N 帧协议，而不是考虑选择重传协议。

所以根据公式，8≤2^n-1，也就是 n 应该取 4。

![36](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBLpqz0z4ju5RgMuEUf4mOsiRug3q-wACuRNrG7fmeVYf269FQ4crrwEAAwIAA3gAAz0E)

~~本题应该选 A，属于背书题。~~

订：对于 A，CSMA/CD 显然是边发送数据帧边检测是否发生冲突，显然我是把题目想成了 CSMA/CA，或者只看了前两项，正确想成错误。肯定是 B，CSMA/CA 才是无线链路。

![37](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBLtqz00PjBECkJK4T8CwYSVov5IZWwACuhNrG7fmeVZIkucLIQZ4JgEAAwIAA3gAAz0E)

本题应该选 A，属于背书题。

B 应该是广播域，C 应该是冲突域，对于 D 由于只是在数据链路层，所以没法让不同网络层协议互联。

![38](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBLxqz008wg6PB2_2G00-X4uV7xgDygACuxNrG7fmeVZ7bOO8CQgZAAEBAAMCAAN5AAM9BA)

本题应该选 C。

根据最长前缀匹配原则。5 是 0101，32-27=5，也就是覆盖最后 5 位，显然包含在内，所以本题应该选 C。

![39](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBL1qz02VZ4C1xsn7nqGGdd0eoP3duAACvRNrG7fmeVbqHxxbdY96QgEAAwIAA3kAAz0E)

本题应该选 A。

0 时刻，拥塞窗口为 1，接收窗口为 16

1 时刻，拥塞窗口为 2，接收窗口为 15

2 时刻，拥塞窗口为 4，接收窗口为 13

3 时刻，拥塞窗口为 8，接收窗口为 9

4 时刻，拥塞窗口为 16，接收窗口为 1。

![40](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBL5qz04GUHwqf6pATdvPxgK59PpVHgACvxNrG7fmeVbzIocEAAEDh78BAAMCAAN4AAM9BA)

本题应该选 C。

题目里有 close。

![41](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACBL9qz04ryFOsOZ_LfSWg_ZATOtOmJgACwBNrG7fmeVZLCQ9CWLBuYgEAAwIAA3kAAz0E)

解：

(1)

1. 设置两个指针，pre 和 curr，分别指向头节点和头节点的下一个结点
2. 设置一个数组 hasmap[n+1]，充当哈希表使用
3. 判断 curr 指向数据的绝对值是否出现在哈希表里，如果存在，那么删除当前结点，pre 不动，curr 重新定义为 pre->link
4. 如果不存在在哈希表里，那么设置为存在，pre 和 curr 共同向前移动一个单位
5. 重复上述步骤，直至 curr 为空

(2)

```c++
struct LNode{
    int data;
    LNode* link;
};
```

(3)

```c++
int abs(int x){
    if (x<0){
        return -x;
    }
    return x;
}

void solve(LNode* L,int n){
    int hasmap[n+1];
    LNode* pre=L;
    LNode* curr=L->link;

    while(curr!=nullptr){
        if(hasmap[abs(curr->data)]==1){
            LNode* tmp=curr;
            pre->link=curr->link;
            delete tmp;
            curr=pre->link;
        }else {
            hasmap[abs(curr->data)]=1;
            pre=pre->link;
            curr=curr->link;
        }
    }
}
```

(4)

时间复杂度：O(n)

空间复杂度：O(n)

![42](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCWtq2IqtIGrBgHIzfW0k4JE38IcSEAAC9BNrG89ByVY561AamSsVuAEAAwIAA3gAAz0E)

解：

(1)

行、列下标都从 0 开始，图是无向图，所以矩阵对称：

```c
A[5][5] = {
    {0, 1, 1, 1, 0},
    {1, 0, 0, 1, 1},
    {1, 0, 0, 1, 0},
    {1, 1, 1, 0, 1},
    {0, 1, 0, 1, 0},
};
```

7 条边分别是 01、02、03、13、14、23、34。每行非零个数就是度数，deg(0)=3、deg(1)=3、deg(2)=2、deg(3)=4、deg(4)=2，加起来 14=2×7，对得上。

(2)

```c
A^2[5][5] = {
    {3, 1, 1, 2, 2},
    {1, 3, 2, 2, 1},
    {1, 2, 2, 1, 1},
    {2, 2, 1, 4, 1},
    {2, 1, 1, 1, 2},
};
```

0 行 3 列的元素是 2，含义是从顶点 0 到顶点 3 长度为 2 的路径有 2 条，也就是 0-1-3 和 0-2-3。

乘的时候想清楚，`(A²)[i][j] = Σk A[i][k]·A[k][j]`，k 枚举的是中转点，所以算出来就是 i 经过一个中转点走到 j 的走法数。

A² 依然是对称的，而且对角线 `A²[i][i]` 恰好等于 deg(i)，算完拿这两条验一遍，不对称就是乘错了。

(3)

`B^m` 中第 i 行第 j 列的非零元素表示：顶点 i 到顶点 j 存在长度为 m 的路径，也就是走 m 条边能够到达，元素的值就是这种路径的条数。

m 只到 n 是因为 n 个顶点的图里，两点之间只要有通路，就一定存在长度不超过 n-1 的简单通路，再长必然重复经过顶点，拆掉回路以后还是同一条通路，问不出新东西。

这题问的是「非零元素」的含义，先答存在长度为 m 的路径，再答条数。只写条数会把可达性那层意思漏掉。

还有一点，这里数的是通路，允许重复经过顶点和边，不是简单路径。上面 0 到 3 那两条刚好都是简单路径，容易让人误以为在数简单路径。

顺手记一下连通性的判法，拿 A+A²+…+A^(n-1) 去看，每一对顶点之间那一项都非零就是连通。

（这道题是 AI 做的，我觉得没必要再做一遍了）

![43](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCWxq2IrGPGUxgz7tGzl7WpBjmiESygAC9RNrG89ByVZkp7GfOjOjDwEAAwIAA3gAAz0E)

解：

(1)

R0，R1，R2，R3，PC 是程序员可见的。

因为是单总线结构，假设 ALU 需要执行一个双指令数指令，那么数据会在总线上冲突，所以应该先送一个数到 T，然后再送一个数到另一侧。

(2)

ALUop 位数至少为 3

SRop 位数至少为 2

(3)

SRout 控制的部件为三态门，由于是单总线结构，所以要在某些时刻不需要 SRout 的数据。

(4)

1,2,3,5,8

(5)

7->4

6->9

(6)

为了 PC 自动 +"1"，因为是 16 位的计算机，所以是 2B，也就是 +2。

![44](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCXBq2IspOxS_5hCaiCIZWKLQCQYhAAP5E2sbz0HJVoliFbsJMTNHAQADAgADeQADPQQ)

解：

(1)

寻址方式有 0 和 1 两种，也就是 1 位，目的操作数为通用寄存器，有 0,1,2,3 4 种，也就是 2 位，由于最多支持 3 地址指令，所以除了指令操作码剩下的部分应该是 16-3×3=7，也就是 OP 为 7 位。

所以也就是 2^7=128 条指令。

(2)

0000001 001 000 000B=0000,0010,0100,0000B=0240H

~~0000010 001 010 000B=0000,0100,0101,0000B=0450H~~

~~0000011 111 010 011B=0000,0111,1101,0011B=07D3H~~

订：

0000010 010 001 000B=0488H

0000011 011 101 010B=06EAH

(3)

- 0
- mov
- mova
- left
- read
- sub
- mov
~~- write~~

订：SRout

(4)

4

2

![45](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCW1q2IrcCHub05qECizw9ieUS_ia3gAC9hNrG89ByVbntk4kU8n0IwEAAwIAA3gAAz0E)

```c
semaphore emptyA=M-x;
semaphore emptyB=N-y;
semaphore fullA=x;
semaphore fullB=y;
semaphore mutexA=1;
semaphore mutexB=1;

func A(){
  while(true){
    P(fullA);
    P(mutexA);
    从 A 信箱里取邮件;
    V(mutexA);
    V(emptyA);
    回答问题并提出一个新的问题;
    P(emptyB);
    P(mutexB);
    将新邮件放入 B 的信箱;
    V(mutexB);
    V(fullB);
  }
}

func B(){
  while(true){
    P(fullB);
    P(mutexB);
    从 B 信箱里取邮件;
    V(mutexB);
    V(emptyB);
    回答问题并提出一个新的问题;
    P(emptyA);
    P(mutexA);
    将新邮件放入 A 的信箱;
    V(mutexA);
    V(fullA);
  }
}
```

![46](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCW5q2IrtH7QD5hRBugqwbCHeqoxdJAAC9xNrG89ByVaU4B_MMTW0LgEAAwIAA3gAAz0E)

解：

(1)

页的大小为 2^12B=4KB

页框的大小为 2^12B=4KB

进程的虚拟地址空间大小为 2^20 页

(2)

页目录项和页表项均占 4B。

先计算页目录表，页目录表需要 2^10 个，也就是 2^10×4B/4KB=1，即 1 页。

再计算页表，页表需要 2^20 个，也就是 2^20×4B/4KB=1024，即 1024 页。

所以总共是 1025 页。

(3)

访问虚拟地址 1:0100,0000H=0000,0001,00｜00,0000,0000,｜0000,0000,0000B，页目录号为 4，页号为 0

访问虚拟地址 2:0111,2048H=0000,0001,00｜01,0001,0010,｜0000,0100,1000B，页目录号为 4，页号为 2+32+512=546

显然一开始的时候访问的都是同一个页目录表（该地址位于内存），根据页目录号 4 得到其页表的物理地址并访问。

所以访问的是同一个二级页表。

![47](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCW9q2IsDHGO3oFhBmPvlHyz7tvRmigAC-BNrG89ByVab6krQo0dwCwEAAwIAA3kAAz0E)

解：

(1)

考虑 111.123.15.3/24，网络号占 24 位，也就是可供分配的总共是 32-24=8 位。当前已经分配了 1,2,3,4，则还可以分配 2^8-4-2=250 个 IP 地址，也就是 111.123.15.5-111.123.15.254

DHCP 协议获取 IP 地址的过程中，发送封装 DHCP Discover 报文的 IP 分组源目的地址为：0.0.0.0，目的 IP 地址为 255.255.255.255

(2)

ff-ff-ff-ff-ff-ff

00-a1-a1-a1-a1-a1

(3)

可以访问 WWW 服务器，由于默认网关为 255.255.255.0，所以 WWW 服务器和主机 1 在同一个网络下。

不可以访问 Internet，因为默认网关是 DHCP 服务器，无法转发 IP 数据报到互联网。

## 408 2016 真题 2 刷

- 分数为：143，1 刷为 122
- 第 44 题 -6，第一问应该是每秒钟，脑子抽了算成每分钟了，第二问应该按照时钟周期算，我按照时间算了。分析大体是没问题的
- 第 47 题 -1，显示链接分配 VS 隐式链接分配

![1](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCcpq3FmBj3bxXnLO92c_kLkdkgS4RgACeRBrG2MQ4FaHUJJ_eMjm7wEAAwIAA3cAAz0E)

本题应该选 D。

应该采用模拟法，随便找一个考试模拟，假设选 a，那么根据链接地址：

a->e->b->d->NULL。

很显然缺了 c，所以再次观察，c->a->e->b->d->NULL，总共五个元素齐全。

f 位于 1014H，插入单链表。f 逻辑上位于 a 和 e 之间，那么意味着 a 之后的地址应该改为 1014H，f 之后的地址应该改为 1010H，e 的地址保持不变是 1004H。

所以，aef 的链接地址分别为 1014H，1004H，1010H。

![2](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCctq3FqYZxZ6-9Af5EH0grQfkX7JdQACfBBrG2MQ4FY9OY_GsMtoyAEAAwIAA3cAAz0E)

本题应该选 D，示意图如下：

![2 解](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCcxq3GJYVvjybMB3GulZA9Nc1qOqugACjBBrG2MQ4FY96ltY3sAltQEAAwIAA3cAAz0E)

![3](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCc1q3GJvpytmka2nQhc1M8u-4DYslAACjhBrG2MQ4Fbd1_fT_zizawEAAwIAA3cAAz0E)

本题应该选 C。

采用模拟法如下：

![3 解](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCc5q3GMdmGJ9EpsOCLukGkRbrfuz1gACjxBrG2MQ4FazriEL2HTyhgEAAwIAA3kAAz0E)

![4](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCc9q3GM7YrkPsWy1yy_YHSrdc9z29wACkBBrG2MQ4FaBSiwt7LxJRQEAAwIAA3cAAz0E)

本题应该选 B。

注意本题是三对角矩阵，按照行压缩存储如下图所示：

![4 解](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCdBq3GP-P6DgcjFB2n3fcD9KSuWgQAACkRBrG2MQ4Fao79-D14iSRwEAAwIAA3kAAz0E)

![5](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCdFq3GQQdozTYPFy5i2kHJHAoHmILAACkhBrG2MQ4FZ4NeMN0NlcQAEAAwIAA3kAAz0E)

本题应该选 C。

一棵树有 15 条边，也就是可以 16 个结点一棵树。剩下 25-16=9 个结点，所以 9+1=10，应该选 C。

![6](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCdJq3GULMMK7i59Bj9yOXOOYs0jWMwAClRBrG2MQ4Fa9aElXEIIyfgEAAwIAA3kAAz0E)

本题应该选 D。

对于 A，如果 V1 到 V5，那么下一个一定是 V4，然后 V3，V2，所以是对的。

对于 B，如果 V1 到 V3，那么下一个一定是 V2，然后后面一定是 V5，然后是 V4，所以是对的。

对于 C，如果 V1 到 V2，那么下一个一定是 V5，然后是 V4，最后是 V3，所以是对的。

对于 D，如果 V1 之后是 V2，那么之后一定是 V5，而不是 V3，所以错误。

![7](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCdNq3GW1MwdEXoqATxHNNaol4Kl7gAAClhBrG2MQ4Fbky8F0sJ6ujAEAAwIAA3cAAz0E)

本题应该选 B。

拓扑排序本质上是选择一个入度为 0 的结点，然后选取这个点出去的所有结点即可（顺着抓取）。

![8](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCdRq3GcNsJW_6cd-Tp8iFfxNWnEEdAACnBBrG2MQ4FYAAd2pm581y3MBAAMCAAN3AAM9BA)

本题应该选 B。

这类题直接试，而不是用计算法，太麻烦了。

一开始是 1，然后看 1 出去是什么，显然 5 是最短的，所以第二个是 5。然后看 5 出去可以是 2 和 6，然而此时最短的应该是 1 出去的 2，所以第二个应该选 2（这都是和题目一样的）。

2 出去可以是 4,3。到 3 最短是 7，到 6 最短是 9，到 4 最短是 11，所以最短应该选 3，所以 CD 排除。

最后看 AB，到 4 最短是 11，到 6 最短是 9，所以应该先是 6。

![9](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCdVq3GkUMUHqWgAB-mfxx8ndNP8f13sAAg4RaxtjEOBWX8wY1cWuuJkBAAMCAAN3AAM9BA)

本题应该选 B。

这类题属于看代码说话，分析具体代码即可。

这道题的意思是，当 k=0 的时候，跳到数组的第 3 个元素，然后比对第 3 个，第 2 个和第 1 个元素，然后 k+3。

对于 A，x 不在数组的时候，前者需要比对 n 次，后者则是 log2n

对于 B，x 接近开头的时候，是常数次，非常少，后者则是 log2n。

对于 C，x 接近数组尾的时候，前者需要比对 n 次，后者则是 log2n

对于 D，x 位于数组中间的时候，前者需要比对 n/2 次，后者则是常数次。

![10](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCdZq3GnpqhsId4e1R7M5xqRjor5y1QACWRFrG2MQ4Fa7fNejnVCjUAEAAwIAA3kAAz0E)

本题应该选 A。

B+ 树最后一条有一个专门的链表，支持顺序查找。

![11](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCddq3GoaLppEP05rqAeNaeBIsTMmbAACXxFrG2MQ4FYqpgUkIL9UcgEAAwIAA3kAAz0E)

本题应该选 D。

考察的是外部排序，外部排序利用归并排序。

![12](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACB0Fq0eN0Ex7lN2h0Q4O708TJ2jcQuQACpxBrG6jnkFYkqxM_rRESZQEAAwIAA3gAAz0E)

本题应该选 C。

高级语言程序转换成机器语言或者转换成汇编语言的过程称之为编译。

![13](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACB0Jq0eSWUv2y3b9GS1aMd0hhH0gtsgACqRBrG6jnkFaJUUHi01gc8wEAAwIAA3gAAz0E)

本题应该选 D。

short si = -32767;，由于 65536/2=32768，所以 si=1000,0000,0000,0001B。

unsigned short usi 是强制转义，所以也就是 32768+1，也就是 D。

![14](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACB0Nq0eUtW3gcWjAecoNLBfpu6rroVQACqhBrG6jnkFbA5CNXE2At8AEAAwIAA3kAAz0E)

本题应该选 A。

由于是小端法，所以 40H 存储的是 88H，41H 存储的是 77H，以此类推。

![15](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACB0Rq0eV5aTJ_F4c6tAOgrkSiYKTCpAACqxBrG6jnkFbxy__lXi-OBgEAAwIAA3kAAz0E)

本题应该选 C。

数据区大小为 1KB。块为 16B，一个块可以存储 4 个数据，又 1000 个数据肯定装不下整个 cache，所以只需要考虑当前即可。

由于每缺失一次就可以访问 4 个数据，又由于 a[k] 一次访问 2 次，所以 8 次里缺失 1 次，最终应该是 1/8，也就是 C。

![16](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACB0Vq0eY6oowmv4yrcPzsMHa1ERywlgACrBBrG6jnkFZ_MlGPtxM3hAEAAwIAA3kAAz0E)

本题应该选 C。

5FFFH-4000H=1FFFH，也就是 0001,1111,1111,1111B，所以可以看到是 2^13B，也就是 8KB。所以 64KB-8KB=56KB。

所以，56KB/(8K×4bit)=14。

![17](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACB0Zq0ei_Rdzmdpe5Dd1JJ1caJNW9JAACrhBrG6jnkFZH0PtdVP2xaAEAAwIAA3kAAz0E)

本题应该选 C。

本题问的是操作数的地址，变址寻址得到的是间址寻址的初值，间址寻址寻址一次是操作数的地址，得寻址 2 次才可以得到操作数，所以应该是 C。

![18](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACB0dq0ekMVIwn5TweD8qq_d8eJ7NEhQACrxBrG6jnkFYeR-ggmXeKPAEAAwIAA3kAAz0E)

本题应该选 B。

主存空间 4GB，也就是 2^32B，由于采用 32bit=4B 的指令字长，所以 PC 最短可以是 2^32B/4B=2^30，所以 PC 应该至少是 30，IR 应该至少是 32。

![19](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACB0hq0elj7nPo40ptzKG9Lq5MlX4r0gACsBBrG6jnkFa6pjj_0_tbjgEAAwIAA3kAAz0E)

本题应该选 B

数据冒险有 2 类，数据冲突和写后读。

本题 I2 和 I3 之间存在写后读，而对于 I3 和 I4 是读后写，只要保证先读了就可以了。

![20](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACB0lq0en_ghi8TKcvSTLKVNMeBvAWgAACsxBrG6jnkFbVthUlyCEpcgEAAwIAA3kAAz0E)

本题应该选 A。

单周期不可能采用单总线。

![21](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACB0pq0eofMGnHv6AnQrFYrYFT9GbGMAACtBBrG6jnkFajKBB-Dq5oTwEAAwIAA3gAAz0E)

本题属于背书题，应该选 A。

![22](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACB0tq0eq4b9hFsl53ufxA7urH4yguIwAC1RBrG6jnkFaVqGVbM16JjgEAAwIAA3kAAz0E)

本题属于背书题，缺页属于异常中的故障，其他三个都是对的，应该选 A。

![23](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACB0xq0ervhhHMl0EhHIHa13lemPUWfAAC1hBrG6jnkFbVI1g7ReO5rQEAAwIAA3gAAz0E)

本题应该选 A。

对于 1，批处理用户不允许和用户计算机交互。

对于 2，属于背书问题。

对于 3，属于背书问题。

![24](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACB01q0eyhrHm8SmtQUuTF5wq9E0Z_gQAC2xBrG6jnkFYgYhyf7ohbvwEAAwIAA3kAAz0E)

本题应该选 B。

这类题并不是输入输出设备里缓冲区，所以并不互斥，只有当前的东西是互斥的，这个需要搞清楚。

所以，A 连续执行 2,3,4，B 得在 A 的 2 结束后执行 2，在 3 结束后执行 3，在 4 结束后执行 4，所以 B 总计开销 3+4+4=11，不过只引入了最后的 4ms，对于 3 也是同理，只引入了最后的 4ms。

所以最后应该是 2+3+4+4+4=17。

![25](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACB05q0e23609fKCb_aa7e-xWmoDP_nQAC3hBrG6jnkFZ5HEtVIPT7zgEAAwIAA3kAAz0E)

本题应该选 C。

这类题首先应该往经典模型上套，使用资源分配图，可以绘制出是一个经典哲学家问题的变种。

![26](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACB09q0fMHlXl5ykpFFZ-UIvveS1_McQAC-RBrG6jnkFZcFf3OmzmouwEAAwIAA3kAAz0E)

本题应该选 A。

属于背书题，访问位优先，所以访问位应该是 0，然后是 1，所以也就是应该选 A。

![27](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACB1Bq0fOFv5qD0HVgCbu0Y0jx2J2rQAAC-hBrG6jnkFaakUkJLIX5JgEAAwIAA3gAAz0E)

本题应该选 B。

对于 A，操作系统负责唤醒阻塞进程，而不是退出临界区的进程

对于 B，显然如此

对于 C，满足让权等待原则的在考纲里其实只有信号量方法

对于 D，如果 TSL 在关中断下执行，那么事实上永远都不会获得锁。

![28](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACB1Fq0fdcK-OPLKNAjkDmc0fJZlJl0gACORtrG-BrkFZQxEVeK9P7IgEAAwIAA3gAAz0E)

本题应该选 D。

观察到短号为 2 的段长最多为 300，所以越界。

![29](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACB1Jq0fe62Si2cDYDP5Co_KtArA6qOAACOxtrG-BrkFZan9sQXEuklgEAAwIAA3gAAz0E)

本题应该选 A

本题超纲，不过能做，工作集的概念是当前 t 向前 k 个单位，k 为窗口大小。

![30](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACB1Nq0ffvuKkpYgr0Rf3Pxoj_q0zW1wACPBtrG-BrkFY0rRwWdOPt7wEAAwIAA3gAAz0E)

本题应该选 C。

对于 A，局部变量是无所谓的。

对于同一个进程内的线程才会互斥，不同进程的不会，所以 BD 排除。

![31](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACB1Rq0fh82X5peOV37CoC0ygWeNVjlwACPhtrG-BrkFZZVu7OG9oNugEAAwIAA3gAAz0E)

本题应该选 D。

对于 A，SPOOLing 技术是需要将数据存储在磁盘里的，而不是内存。

对于 BC 显然。

对于 D，应该是操作系统控制的。

![32](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACB1Vq0fjI153pzhYtiN5Lmh9FtMSZzwACPxtrG-BrkFZjdGyOCduh3AEAAwIAA3gAAz0E)

本题应该选 A。

管程还能实现进程的同步。

![33-41 图](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACB1Zq0fkC-bklWU9hfsMhN3XOhnqpuwACQBtrG-BrkFYd4Z1bb2-fnQEAAwIAA3gAAz0E)

![33-34](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACB1dq0fkaeO8M4AABfIoskU20x4KWPA8AAkEbaxvga5BWCnuRmUTubuQBAAMCAAN5AAM9BA)

第 33 题应该选 C，R1 是路由器，最高在网络层；R2 是交换机，最高在数据链路层；R3 是集线器，最高在物理层。

第 34 题应该选 C。考虑香农定理，30=10log10S/N，S/N=1000，8000log2(1+1000)≈8000×10=80000，也就是 C。

![35-40](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCdpq3IwgVd0PwNCl_AXLiBMwh5-akQAC6hFrG2MQ4FZ9E1lpAuA_qwEAAwIAA3cAAz0E)

第 35 题应该选 D。

第 36 题应该选 B。

由于是 100base-T 交换机，所以采用的是 100Mbps 和 64B 的最短帧。

所以 RTT 应该是 64B/100Mbps=5.12us。

也就是说，假设 H3 和 H4 距离为 x，那么最短应该是 2x/200+1.535×2=5.12，所以 x=205。

需要注意双向，所以应该再生 2 次。

第 37 题应该选 B。

由于坏消息传得慢。

第 38 题应该选 D。

R2 装了 NAT 服务，所以源 IP 地址应该是公网地址。而对于 C 的公网地址是网络地址。

第 39 题应该选 C。

对于 C，H1 和 H3 不属于同一个网络，所以 H1 想和 H3 通信，应该交付给默认网关。然而本题 H1 没有具体的默认网关路由器，所以无法通信。

第 40 题应该选 C。

本题问的是最多和最少，先考虑最少的情况：

最少的情况，域名服务器本身有缓存，所以是 0 次。

最多的情况，域名服务器向根，也就是 . 查询，得到 .com 顶级域名服务器的 IP 地址；然后根据这个 IP 地址查询 .xyz.com，得到 .xyz.com 权限域名服务器的 IP 地址；根据这个 IP 地址查询，得到 .abc.xyz.com 二级权限域名服务器的 IP 地址；根据这个 IP 地址查询，得到所需的 IP 地址。

注意，如果是最大，那么有多台权限域名服务器。

![41](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCdtq3Iw_G27aNbjxd-wYovOM3I0K-gAC6xFrG2MQ4FZfDf0ey4EXvgEAAwIAA3cAAz0E)

解：

(1)

由于一开始的时候，初始序号是 100，那么 H3 发送的第二次握手期待其发 101。

SYN=1，ACK=1

确认序号 ack=101

(2)

逐次模拟，注意这里收到的确认段指的是已经建立连接后的。

设已经建立好连接的时刻为 t1，那么：

t1 时刻，H3 的拥塞窗口为 1

t2 时刻（接收到 1 个确认段），H3 的拥塞窗口为 2，S 的接收窗口为 19

t3 时刻（接收到 2 个确认段），H3 的拥塞窗口为 4，S 的接收窗口为 19-2=17

t4 时刻（接收到 4 个确认段），H3 拥塞窗口为 8，S 的接收窗口为 17-4=13。

t4.1 时刻（接收到 1 个确认段），H3 拥塞窗口为 9，S 的接收窗口为 13-1=12。

综上所述。

H3 收到第 8 个确认段所通告的接收窗口是 12kB。

此时 H3 拥塞窗口是 9KB。

H3 的发送窗口是 min{9KB,12KB}=9KB

(3)

以及 t4 时刻继续向下模拟。

t5 时刻（接收到 8 个确认段），H3 拥塞窗口为 16，S 的接收窗口为 13-8=5。

t6 时刻（接收到 5 个确认帧），H3 拥塞窗口为 21，S 的接收窗口为 0

当 H3 的发送窗口为 0 时，也就是此前总共发送了 20KB 的数据，由于 MSS=1KB，也就是说发了序号 1024×20=20480 序号，也就是从 101 开始作为第一个数据，所以下一个数据应该是 20581。

由上述可知，总共经过了 5RTT，所以数据率也就是 20KB/5RTT=20KB/(5×0.2s)=20KB/s

(4)

从 t 时刻 H3 请求断开连接，H3 发给 S 第一个 fin，H3 进入 fintime1，S 回复 H3ack，H3 收到后进入 fintime2，S 发剩下的数据（本题为 0），然后发送 fin，进入 closewait 阶段），H3 收到后回复 ack，进入 closewait 阶段。

根据分析，S 释放连接最短的时间是 1.5RTT=300ms。

简单总结一下，这类题不难，重要的是逐个分析清楚具体步骤。

![42](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCdlq3In8Cgv-Fl0n3awgYgRmQBp3rgAC4xFrG2MQ4FYUfROjh-EaowEAAwIAA3cAAz0E)

解：

(1)

对于 k 叉正则树，显然结点的度只有 0 和 k 两种可能性。假设叶节点个数为 n，题设给了非叶节点为 m。

所以，m+n=mk+1，也就是 n=mk+1-m。

(2)

结点数最多，也就是每一层都是满的。对于高为 h 的树，每一层都是满的也就是 1+k+...+k^(h-1)=(k^h-1)/(k-1)

结点数最少，也就是每次一层只多 3 个，所以也就是 1+k+k+...+k=1+(h-1)k。

![43](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCdhq3HFAGxllTAnn6wHr4Zw4k91qPQACqRFrG2MQ4FaxjFHHSexJLAEAAwIAA3cAAz0E)

解：

(1)

采用方法 1：

0. n1-n2 绝对值最小，也就意味着 n1 接近 n2，在此基础上 n1 可以小于 n2 1，以保证 S1-S2 绝对值最大
1. 显然 n1=n/2，n2=n-n1
2. 对数组 S 进行快排
3. 设置一个变量 sum=0，遍历 S 的前 n1 个数，遍历的值记为 a，sum-a
4. 遍历 S 后 n2 个数，遍历值记为 b，sum+b
5. n1，n2，sum 即为题目所要求的

采用方法 2：

0. n1-n2 绝对值最小，也就意味着 n1 接近 n2，在此基础上 n1 可以小于 n2 1，以保证 S1-S2 绝对值最大
1. 求第 n1 大的数。设置一个划分初值 p，l=0，r=n-1，对 l 到 r 划分，轴采用 l，划分后更新下标 p
2. 如果 p==n1，那么 p 即为第 n1 大的数
3. 如果 p < n1，那么应该 l=p+1，再次划分
4. 如果 p > n2，那么应该 r=p-1，再次划分
5. 设置一个变量 sum=0，遍历 S 的前 n1 个数，遍历的值记为 a，sum-a
6. 遍历 S 后 n2 个数，遍历值记为 b，sum+b
7. n1，n2，sum 即为题目所要求的

(2)

```c++
# include <cstdio>

int pation(int A[],int l,int r){
    int p=A[l];
    while(l<r){
        while(p<=A[r]&&l<r){
            r--;
        }
        A[l]=A[r];
        while(p>A[l]&&l<r){
            l++;
        }
        A[r]=A[l];
    }
    A[l]=p;
    return l;
}

void QSort(int A[],int l,int r){
    if(l>=r){
        return;
    }
    int p=pation(A,l,r);
    QSort(A,l,p-1);
    QSort(A,p+1,r);
}

void caculate(int A[],int n,int n1,int n2){
    int S=0;
    for(int i=0;i<n1;i++){
        S-=A[i];
    }
    for(int i=n1;i<n;i++){
        S+=A[i];
    }
    printf("n1=%d,n2=%d,S=%d\n",n1,n2,S);
}

void solve1(int A[],int n){
    QSort(A,0,n-1);
    int n1=n/2;
    int n2=n-n1;
    caculate(A,n,n1,n2);
}

void solve2(int A[],int n){
    int n1=n/2;
    int n2=n-n1;
    int p=-1,l=0,r=n-1;
    while(p!=n1){
        p=pation(A,l,r);
        if(p<n1){
            l=p+1;
        }else{
            r=p-1;
        }
    }
    caculate(A,n,n1,n2);
}

// 题目明确说了划分算法，所以这个方法不能用
// 而且题目没给数据范围，哈希表的这个 n 是有毛病的
// 假设数据范围正整数是 1-N
// 所以时间复杂度应该是 O(N)，空间复杂度为 O(N)
void solve3(int A[],int n){
    int hasmap[N];
    for(int i=0;i<n;i++){
        hasmap[i]=0;
    }
    int n1=n/2;
    int n2=n-n1;
    for(int i=0;i<n;i++){
        hasmap[A[i]]+=1;
    }
    int S=0;
    int cnt=0;

    for(int i=0;i<N;i++){
        while(hasmap[i]!=0){
            if(cnt<n1){
                S-=i;
            }else{
                S+=i;
            }
            cnt++;
            hasmap[i]--;
        }
    }
    printf("n1=%d,n2=%d,S=%d\n",n1,n2,S);
}
```

(3)

采用法 1：

时间复杂度：O(nlogn)，空间复杂度：O(logn)

采用法 2：

时间复杂度：O(n)，空间复杂度：O(1)

![44](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCdxq3JMGoQ8lSkj8fOXC0OtUObPCWAACBxJrG2MQ4Faoc4NlJUVUxQEAAwIAA3cAAz0E)

解：

(1)

10 位（因为需要额外的 1 位停止位）

~~从 D 接收启动命令到字符送入 IO 端口需要 0.5ms，也就是 60/0.0005=120000 个字符。~~

订：每秒，而不是每分钟，从 D 接收启动命令到字符送入 IO 端口需要 0.5ms，也就是 1/0.0005=2000 个字符。

(2)

对于一次工作，也就是 0.5ms=500us。

对于一次中断响应，也就是 10 个时钟周期~~，也就是 10/50M=0.2us。~~

对于一次中断服务程序，共 20 条指令~~，也就是 20×4/50M=1.6us，而执行前 15 条指令也就是 15×4/50M=1.2us。~~

综上所述，一次的时间也就是工作 + 请求响应 + 执行前 15 条指令~~，也就是 500+0.2+1.6=501.8，501.8×1000=501800us=0.5018s。~~

CPU 需要介入的时间是~~：1000×1.6-0.4=1599.6us=1.5996ms。~~

中断响应阶段，CPU 做的事情是：保存 PSW，保存 PC，~~形成中断屏蔽字地址。~~

订：

主频为 50MHz，也就是 1/50Mhz=20ns。

所以 0.5ms/20ns=25000 时钟周期。

响应和请求是 10 个时钟周期。

响应全过程应该是 20 条指令，也就是 80 个时钟周期，其中响应到启动是 60 个时钟周期。

所以，(25000+10+60)×1000+20=25070020 个时钟周期。

CPU 运行 (80+10)×1000=90000 个时钟周期。

关中断，保存 PSW 和 PC，形成中断源

做这类题的时候，一定是要辨析清楚指令周期和时钟周期，当然也要看清楚具体时间。

![45](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCd5q3JmYugELorx6bLbr_2y0UQjeRQACdBBrG2MQ6FbopkgDafg2-AEAAwIAA3cAAz0E)

解：

(1)

由于虚拟地址是 32 位，页大小是 8KB=2^13，所以页号是 32-13=19 位。

由于 TLB 采用全相连映射，所以标记号等于页号=19 位。

由于物理地址是 24 位，页大小是 2^13，所以物理页号应该是 24-13=11 位，物理页内地址应该是 13 位

cache 数据区容量是 64KB，64KB/64B=1K=2^10，由于采用 2 路组相联，所以也就是 2^10/2=512，也就是 cache 位占 9 位。

所以 tag 号应该占 24-9-6=9。

综上所述：

- A：19
- B：19
- C：11
- D：13
- E：9
- F：9
- G：6

(2)

4099 是主存快号，也就是说，4099=4096+3=00,0001,000｜0,0000,0011B，也就是第 3 组 cache，对应 H 的字段是 0,0000,1000B=008H

(3)

cache 缺失的时间开销小，缺页处理时间开销大。前者缺失访问主存，后者缺失访问磁盘，显然访问磁盘的时间开销远大于访问内存。

(4)

cache 缺失的时候访问内存，时间开销较小，相对可以接受。

修改页面时访问磁盘，时间开销很大，远高于访问内存。

这类题不解释，必须满分。

![46](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCd1q3Jhd2pywSVFg-xfdpS7L00j62gACcxBrG2MQ6FZ3ubbs6V3ztwEAAwIAA3cAAz0E)

解：

(1)

假设有若干个进程，分别为 a,b,c,d,e，每个进程的优先级分别为 1,2,3,4,5。

此时来了很多进程 abcd，就会导致 e 积压，始终得不到处理机，从而出现饥饿现象。

(2)

p=nice+k1×cpuTime-k2×waitTime

注意本题是优先数越小，越先执行。

![47](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCd9q3JuJXTst5ykQfvsP8kKoU836IAACdRBrG2MQ6FYGrhHZ6GBi1wEAAwIAA3cAAz0E)

解：

(1)

dir 目录文件

文件名 簇号

dir1 48

dir1 目录文件

文件名 簇号

file1 100

file2 200

(2)

FAT 占 2B=2^16bit，也就是最多 2^16 个簇，所以 FAT 最多占 2^16 ×2B=2^17B=128KB。

该文件系统支持的最大文件长度为：2^16×4KB=256MB

(3)

106 位于 100

108 位于 106

(4)

dir 目录文件已经读入内存，那么也就是读取 dir1 所在的 48 号以及 file1 所在的~~ 100 ~~和 106。

订：我知道 100 不需要被读入（因为背答案），但是我现在终于明白为什么不用读入了。因为这个系统采用的是 FAT，也就是显示链接分配，可以算出来并且直接访问，而不是隐式链接分配。

## 408 2017 真题 2 刷

- 分数为 144，1 刷为 143
- 第 13 题再次没有考虑边界对齐
- 第 43 题 -1 第 2 问 0111B 应该是 7，而不是 8
- 第 47 题 -3，一方面是又忘记考虑乙的发送情况了，这个在答题过程中没列出来，第二方面是没有考虑乙已经发了的帧需要接收。这道题需要重点注意
- 1 刷的时候错的也基本是这几题，第 13 题，计组第 43 题 1 刷的时候错的是正数的 float 第一位应该是 0，而不是 1；计网第 47 题第 2 问也是因为没考虑乙的发送情况，不过第 3 问做对了

![1](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACB_xq01gRwyB1sVSxV9yumYz4m8b23QACDBprG-BrmFYyBv1kISKrHwEAAwIAA3gAAz0E)

本题应该选 B。

1+2+3+...+t=t(t+1)/2=n，所以 t=sqrt(n)

![2](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACB_1q01iT6q1p2ag_Oymb6fWcMfOQrAACDRprG-BrmFa_03O74N62WgEAAwIAA3gAAz0E)

本题应该选 C。

对于 1，可以考虑计算斐波那契数列，此时递归转为迭代可以使用动态规划，所以错误。

对于 2，函数调用栈需要保存信息，以便回到当前。

对于 3，考虑入栈次序 1,2,3,4,5，那么出栈次序可以是 1,2,3,4,5，也可以是 5,4,3,2,1，非常多。

对于 4，栈是一种受限的线性表，只允许在顶端操作。

综上所述，1,3,4 错误，也就是 C。

![3](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACB_5q01m5DbBdRQABbu5EWMMgtJtKZ5oAAhIaaxvga5hWqvrOu_FJx7EBAAMCAAN4AAM9BA)

本题应该选 A。

属于背书题。

![4](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACB_9q01pF-T3Koq4BxdWH3rY00CsJNwACExprG-BrmFZxWVs4u1hEEQEAAwIAA3kAAz0E)

本题应该选 B。

考虑遍历情况，先序遍历的遍历为根左右，中序遍历为左根右，显然想要他们相同必须没有左子树，这个时候就是根右。

所以应该只有右子树。

![5](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCAABatNan1vMZKZa3BscUyOwj34xMMgAAhUaaxvga5hWE8mMrwjlE0oBAAMCAAN5AAM9BA)

本题应该选 B。

其实没什么好说的？根据后序遍历左右根可以很轻松得出答案。

![6](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCAFq01v1MEB5EAxbcSuXgP7tNNiebAACGhprG-BrmFabgrUcvCUBFQEAAwIAA3kAAz0E)

本题应该选 D。

哈夫曼树的译码，其实不难，一个个个看下去就可以了。原串和切分为：

0100|011|001|001|011|11|0101

所以可以译码为：afeefgd，也就是 D。

![7](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCAJq01zKAT_eK3jjbw8a0Sw_I2YBkQACHRprG-BrmFaoIctiDn8LZwEAAwIAA3gAAz0E)

本题应该选 B。

属于模拟题，绘制如图：

![7 解](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCClq1H33EFAyMbgaRSRLfawrvVT7BgACMBJrG1-fqVa6uwb5cLIXMAEAAwIAA3kAAz0E)

![8](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCANq010kkmgp3iJC0fI-8UZu8a0ErwACHhprG-BrmFZyQTBEvwfPMgEAAwIAA3gAAz0E)

本题属于背书题。首先排除 B 和 C。对 A 和 D 进行模拟，可知 A 是对的。

![9](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCARq019_4QWRmkponcBJCPyIMVB-KwACIBprG-BrmFa8vereNjG4zwEAAwIAA3gAAz0E)

本题应该选 B，属于背书题。

![10](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCAVq01-erDEXWvoyAUxVvjuz7qOx1QACIRprG-BrmFbLAAGvcAuR3i8BAAMCAAN4AAM9BA)

本题应该选 B。

对于 1，归并程序反而代码更长。

对于 2，归并排序需要一个 O(n) 的辅助数组，而插入排序不需要。

对于 3，归并排序执行效率是 O(nlogn)，而插入排序是 O(n^2)。

综上所述，3 是对的。

![11](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCAZq02AGkR5mraEL1DVMoZcFTsoqEwACIhprG-BrmFZzeIMWVy7_dAEAAwIAA3gAAz0E)

本题应该选 D。

关键是开有没有利用随机访问。

对于 1，插入排序可以使用双链表，所以不需要使用随机访问。

对于 2，简单选择排序只需要记录当前排序指针即可。

对于 3，冒泡排序是前后交换，可以通过 pre 指针实现。

对于 4，希尔排序强要求随机访问。

对于 5，堆排序使用的是父亲表示法，所以肯定是要用随机访问的。

![12](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCAdq02Dgbm1GS_yOrcpuVq8srrQBxQACIxprG-BrmFZTAo-x5DhawAEAAwIAA3gAAz0E)

本题应该选 C。

假设基准程序 P 总共有 N 条指令，所以，在 M1 上需要执行 N×2/1.5G，在 M2 上需要执行 N×1/1.2G。

所以也就是 8/5=1.6，所以应该选 C。

![13](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCAhq02Gg6cuG16SeWVk1CxCnwbGojAACJRprG-BrmFZJeHMciwP4RwEAAwIAA3gAAz0E)

~~本题应该选 B。~~

~~一个 double 型的数据是 8B，由于是 4 体交叉，一个体是 1B，所以需要 2 个存储周期。~~

没考虑边界对齐。A=1010H，所以应该选 C。

![14](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCAlq02IregoqbVyAU1GDVQcgDaNXSQACJhprG-BrmFbdbk5WC2t64gEAAwIAA3gAAz0E)

本题应该选 A。

时间局部性的意思是最近我还可以访问自己，空间局部性的意思是最近我还可以访问自己的邻居。

本题显然具备空间局部性，对于时间局部性，由于 j=0，它是一直遍历自己的，所以有时间局部性。所以应该选 A。

![15](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCApq02LMjjmU-a0-JVEEHGSxcmZPmgACJxprG-BrmFZni4qSv-ek0wEAAwIAA3gAAz0E)

本题应该选 D，属于背书问题。

![16](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCAtq02Mf-vEtAZ3KM9m1_lEMrLoS9QACKhprG-BrmFaOoklY4AgFZAEAAwIAA3gAAz0E)

本题应该选 A。

本题是类似哈夫曼树的解法，一个地址字段 6B，由于最大的是 3 地址指令，所以地址字段应该是 3×6B=18B。又由于 29 条指令需要 2^5=32，所以至少前面填 5bit，也就是 18+5=23，又由于是按字节编址的，所以应该选 A。

![17](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCAxq02QNP8xTHF4SBEFLcB-MofauHAACKxprG-BrmFYslsIn99ppRAEAAwIAA3gAAz0E)

本题应该选 C。

对于 1，显然不可以缩短流水线功能段（因为流水线功能段本身想缩短得通过细分，而不是超标量技术）

对于 2 和 3 是正确的。

![18](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCA5q02UqCNiDX-W682yCZ9UGFZ9T7wACLhprG-BrmFYsKh8iuKhoggEAAwIAA3gAAz0E)

本题应该选 B。

A 的说法正确，主存在 CPU 外，控制存储器在 CPU 内。

B 的说法错误，控制存储器也按照地址访问（可以理解为存储微指令，访问微指令也是要地址访问的）

C 的说法正确。

D 的说法正确，注意 BIOS。

![19](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCA9q02Wy1G_FTTeQU8GNUx4w3mEjrQACMRprG-BrmFZFsBQz0qtIUwEAAwIAA3gAAz0E)

本题应该选 A。

本题应该这么考虑，数据通路和控制通路，后者可以理解为 CU。所以生成控制信号的部件显然是 CU 内部做的事情。

![20](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCBBq02Y2wo-WsIxlsVGn7OO-qzzR8QACMxprG-BrmFbtdbN_7cmXMQEAAwIAA3gAAz0E)

本题超纲，但是问题不大，选 D。

![21](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCBFq02ZMgCchOkdftbTiHlkz0IDWpwACNBprG-BrmFbVDeDmmOJ9yAEAAwIAA3gAAz0E)

本题应该选 D。

IO 端口也就是 IO 设备内部的寄存器，一般来讲交换数据是 IO 端口 - 主存或者 IO 端口 - 寄存器。

![22](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCBJq02aCfAI0FHQ4IXf7lIZIzSCm9wACNRprG-BrmFYFEsQVxf5jFgEAAwIAA3gAAz0E)

本题应该选 B。

对于 A，CPU 在一条指令结束的时候响应中断，这是背书的部分。

对于 B，CPU 在执行中断本身的时候，是开中断状态，可以理解为多级中断。

对于 C，可以考虑 IO。

对于 D 是正确陈述句，没什么好说的。

![23](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCBNq02uAabl_PsGjgNta9Fb55I9FrgACORprG-BrmFYTL_2lryKACgEAAwIAA3gAAz0E)

本题应该选 D。

先来先服务也就是看谁最先到达，显然 J1 是最先到达的，排除 A 和 C。由于是短作业优先，且 t=2 的时候 J4 还没到，所以最开始运行 J3。

综上所述，应该选 D。

![24](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCBRq02vBuyUaNXmgCttqaitsrcKmVAACOhprG-BrmFb75Xmil8Z0-gEAAwIAA3gAAz0E)

本题属于经典背书题，应该选 C。先传参再 trap，不然 trap 之后操作系统都不知道自己要干嘛。

![25](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCBVq022olnIfxUMDQpbFjGqgTpgaewACOxprG-BrmFbisBVCEnxgDwEAAwIAA3gAAz0E)

本题应该选 B。

回收起始 60K，大小为 140KB 之后，可以观察起始为 20K，大小为 40KB 以及起始为 200K，分区大小为 200KB 的都能合并，所以总共只剩下了 3 个分区，所以 C 和 D 排除。

由于是按照最佳适应算法，要重排为最小的，所以应该选 B。

![26](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCBZq023Dall_DpqwSh6TUtkx5Sj8bAACPBprG-BrmFY0laIMh7gCGQEAAwIAA3gAAz0E)

本题应该选 D，磁盘按簇分配。

![27](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCBdq025RvnPjOUoGuZdKJub_jd9mfAACPhprG-BrmFYN7O2acmprugEAAwIAA3gAAz0E)

本题应该选 B。

对于 B，时间片用完之后，进程状态应该从执行态变成就绪态，所以应该选 B。

![28](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCBhq026Er6oiOhP-QUJFd2vghRiD-AACPxprG-BrmFayGuO1-kBSdwEAAwIAA3gAAz0E)

本题应该选 D。

由于多道程序系统的 CPU 和 IO 设备可以并行工作，所以 1、3、4 都是正确的。多道程序系统会让系统开销变大。

![29](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCBlq1HFACb5zJL-IK0_y7QisODYYWwACBxJrG1-fqVaM4WLOQj7cGQEAAwIAA3gAAz0E)

本题应该选 B。

磁盘的物理格式化做的事情是确定磁盘扇区校验码以及基本的块。

然后磁盘需要进行分区。

由逻辑格式化做的事情是初始化以及建立文件系统等。

综上所述，1 错误，3 错误，所以应该选 B。

![30](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCBpq1HGkrV-LO2L4v3Neb6xJ4M-ZnwACCBJrG1-fqVbquIzOa-7TigEAAwIAA3gAAz0E)

本题应该选 D。

由于不只是存储一个状态，需要存储所有用户的所有信息（意思是每个人可能拥有多个权限）。

![31](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCBxq1HHb89tpCsBdONPDpVikMGORmAACCRJrG1-fqVZLk3WhmZ2qaQEAAwIAA3gAAz0E)

本题应该选 B。

f1 硬链接出去是 f2，他们占用同一个内存索引结点，指向系统打开文件表的同一个区域，但是拥有独自的读写指针以及独自的用户打开表。

所以 2 和 3 是正确的。

![32](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCB1q1HI4KKB8dHMNMQABEtpzMcgECrAAAgoSaxtfn6lW6_VIK7aYDVkBAAMCAAN4AAM9BA)

本题应该选 B。

本题属于背书题，考查 DMA 的全流程。也就是说：从题目入手，先排除 A 和 D。

第一步是初始化 DMA 控制器并启动磁盘，第二步是从磁盘传输数据到内存缓冲区，第三步是中断，第四步是执行中断服务程序，所以应该选 B。

![33](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCB9q1HLvUB2l8YY36jc1B9j6-MeCmwACCxJrG1-fqVarEImGMP1UbwEAAwIAA3gAAz0E)

本题应该选 A。

OSI 参考模型总共有 7 层，从上至下分别是：物理层、数据链路层、网络层、传输层、会话层、表示层、应用层。按照题设，物理层向上封装不需要引入额外的开销，数据链路层向上引入 20B 开销，网络层向上引入 20B 开销，传输层向上引入 20B 开销，会话层向上引入 20B 开销，表示层向上引入 20B 开销，应用层不需要引入开销，所以总共是引入了 100B 的开销。

所以，总计发送了 500B 的数据，传输效率为 400B/500B=80%。

![34](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCCFq1HjZuyuAi1G1i6Apc1a_PTjvBAACHRJrG1-fqVYO8HvGF_ClAwEAAwIAA3gAAz0E)

本题应该选 D。

30=10log10S/N，所以 S/N=1000。假设信号状态数为 x，则 2Wlog2x≥Wlog2(1+S/N)，也就是 2log2x≥log2(1+S/N)，所以 log2x≥log2(1+S/N) / 2。后者是小于 5 的，所以 x 需要大于等于 32。

![35](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCCJq1HmQOBjVFQPRBja8equkRG8E3gACIRJrG1-fqVbw4RHFwqIJYgEAAwIAA3gAAz0E)

本题应该选 B。

主机 H 发送给 AP，也就是谁收，谁发，最终发给谁，所以也就是 AP 收，主机 H 发，最终发给路由器。

也就是 9b，9a，9c，对比选 B。

![36](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCCRq1HreBbFCYLSnvafN9nCNNdnMGQACJBJrG1-fqVacMdUKi416nAEAAwIAA3gAAz0E)

本题应该选 A。

属于背书题，0.0.0.0 只能作为源 IP 地址，不可以作为目的 IP 地址；255.255.255.255 只能作为目的 IP 地址，不可以作为源 IP 地址；127.0.0.1 既可以作为源 IP 地址，也可以作为目的 IP 地址；200.10.10.3 是一个正常的 IP 地址，既可以作为源 IP 地址，也可以作为目的 IP 地址。

![37](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCCVq1HsrDKI2KPTSasdRC_II569gqwACJhJrG1-fqVYwLs_tJN9AbQEAAwIAA3gAAz0E)

本题应该选 D。

属于背书题，RIP 由 UDP 封装，OSPF 跑在 IP 上，BGP 报文跑在 TCP 上。

![38](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCCZq1HtdDlYwu1a3HIC0_8PrW7oZmwACJxJrG1-fqVZ208Q9zbhH_AEAAwIAA3gAAz0E)

本题应该选 C。

可分配的 IP 地址，首先排除 B 和 D。题设给的是一个 B 类地址，由于划分为 128 个规模相同的子网，占 7 位，所以网络号可以占 16-7=9 位，也就是 2^9-2=510。

![39](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCCdq1Hugrjxk3t7wbH04lBv3dZGb-wACKBJrG1-fqVbrPg_uNs7zvwEAAwIAA3gAAz0E)

本题应该选 A。

0 时刻拥塞窗口为 1，发送 1 数据。

1 时刻拥塞窗口为 2，发送 2 数据。

2 时刻拥塞窗口为 4，发送 4 数据。

3 时刻拥塞窗口为 8，发送 8 数据。

4 时刻拥塞窗口为 16，发送 16 数据。

5 时刻拥塞窗口为 32，由于乙开辟的为 64，取小也就是 32，到达题设的要求。

所以 0-1,1-2,2-3，3-4,4-5 总共消耗 5RTT，也就是 25ms。

![40](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCChq1HwjWO8hkbV1moA-emjA_gxelAACKRJrG1-fqVYFy18iznMfdAEAAwIAA3gAAz0E)

本题应该选 C。

A 和 B 属于背书范畴，对于 C，数据连接不一定是端口 20。

![41](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCCpq1H4cvSL1zeDl3IkD1yxbVZ3MogACMRJrG1-fqVaPokZ7rcOoigEAAwIAA3gAAz0E)

解：

(1)

1. 采用中序遍历的方式
2. 在递归非根和非叶结点的左子树之前输出一个左括号
3. 递归到自己的时候输出自己本身
4. 在递归非根和非叶节点的右子树之后输出一个右括号。

(2)

```c
void inorder(struct node *BTree, int depth){
    if(BTree==NULL){
        return;
    }
    if(!(BTree->left==NULL&&BTree->right==NULL || depth==1)){
        printf("(");
    }
    inorder(BTree->left, depth+1);
    // printf("%c",BTree->data[0]);
    printf("%s",BTree->data);
    inorder(BTree->right, depth+1);
    if(!(BTree->left==NULL&&BTree->right==NULL || depth==1)){
        printf(")");
    }
}

void solve(struct node *BTree){
    inorder(BTree, 1);
}
```

![42](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCCtq1ICP27kCrQlJS1TCL_7UovP9YAACNxJrG1-fqVbmozbMT_JScwEAAwIAA3gAAz0E)

解：

(1)

使用 Prim 算法，从顶点 A 开始。

观察顶点 A，发现 A-D 边最短，所以顶点集合为「A，D」，边集合为「A-D」。

观察顶点 A 和 D，发现 D-E 最短，所以顶点集合为「A，D，E」，边集合为「A-D，D-E」。

观察顶点 A，D，E，发现 C-E 最短，所以顶点集合为「A，D，E，C」，边集合为「A-D，D-E，C-E」。

观察顶点 A，C，D，E，发现 B-C 最短，所以顶点集合为「A，B，C，D，E」，边集合为「A-D，D-E，C-E，B-C」。

(2)

唯一。

(3)

权值唯一。

![43](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCCxq1IFArpySZ_5CzY2TRWC8PmhwGwACOBJrG1-fqVbGdN07QXzIkQEAAwIAA3gAAz0E)

解：

(1)

当 n=0 时，根据无符号数的计算规则，0-1=0+2^32-1=2^32-1，也就是 FFFF,FFFFH。所有的 32 位无符号整数均小于等于这个数，所以会出现死循环。

不会。

因为 int 型变量 0-1=-1，0<=-1 显然不成立，跳出循环。

(2)

相等。

f1(23)=0000,0000,1111,1111,1111,1111,1111,1111B=00FF,FFFFH

对于 f2，其符号位为 0，1111,1111,1111,1111,1111,1111B=1.111,1111,1111,1111,1111×2^23。所以阶码为 23+127=150=128+22=128+16+6=1001,0110B。所以也就是 0100,1011,0111,1111,1111,1111,1111,1111B=~~4B8F,FFFFH。~~

4B7F,FFFFH.

(3)

float 型的尾数发生溢出，导致精度丢失。

(4)

int 型整数的表示范围为 -2^31~2^31-1，f(31)=2^32-1 超出表示范围，值为 FFFF,FFFFH，解释为 -1。

23。

(5)

7F80,0000H=0111,1111,1000,0000,0000,0000,0000,0000B，由于阶码全 1 且其他位均为 0，所以为正无穷。

126

23

![44](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCC1q1IOkwY-vZ3cKPeSKg7nLawNArgACPBJrG1-fqVbu9KTUIbwepAEAAwIAA3kAAz0E)

解：

(1)

CISC，因为指令字长不等。

(2)

0040,107FH+1H-0040,1020H=0040,1080H-0040,1020H=0000,0060H=0110,0000B，也就是 32+64=96B。

(3)

0-1=FFFF,FFFFH，执行 0000,0000H-FFFF,FFFFH=0000,0000H+0000,0001H=0000,0001H。

~~这里应该解释一下 CF 怎么算的~~，CF=进位异或减法标志（1）=1

CF 标志位为 1。

(4)

不可以。对 float 型使用 shl 指令会破坏其格式。

![45](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCC5q1IY3O--mO631tb3v3oveTWtvaQACPxJrG1-fqVYqBe6UPjuKXwEAAwIAA3gAAz0E)

解：

(1)

页内偏移量为 12 位，所以页的大小为 2^12B=4KB。由于 f1 机器指令为 96B，显然可以被 1 页装下，所以占 1 页。

(2)

第一条指令的逻辑地址为 0040,1020H=0000,0000,01｜00,0000,0001｜,0000,0010,0000B。也就是访问页目录表的第 1 项和页表的第 1 项。

(3)

执行 scanf 的过程中，首先系统检查输入缓冲区，发现为空，执行系统调用，从用户态进入内核态，操作系统将进程由运行态变为阻塞态，等待用户输入。

待用户输入后，操作系统先将键盘缓冲区上的内容冲到内核缓冲区，然后再冲入用户缓冲区，然后操作系统将进程从阻塞态变为就绪态。

待再一次分配到处理机，进程从就绪态变为运行态之后，继续 scanf 函数，发现用户缓冲区有内容，系统调用结束，操作系统从内核态变成用户态，scanf 结束。

所以，P 的状态由运行态变为阻塞态，从阻塞态变为就绪态，从就绪态变为运行态。

CPU 会进入内核态。

![46](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCC9q1IfBhIpqhjxJG8D_8WUsgt8CAwACRBJrG1-fqVaOqK4bBP_1AAEBAAMCAAN5AAM9BA)

```c
semaphore mutexX=1;
semaphore mutexY1=1;
semaphore mutexY2=1;
semaphore mutexZ=1;

thread1{
  P(mutexX)
  P(mutexY1);
  cnum w;
  w=add(x,y);
  V(mutexY1);
  V(mutexX);
}

thread2{
  P(mutexY2);
  P(mutexZ);
  cnum w;
  w=add(y,z);
  V(mutexZ);
  V(mutexY2);
}

thread3{
  P(mutexY1);
  P(mutexY2);
  P(mutexZ);
  cnum w;
  w.a=1;
  w.b=1;
  z=add(z,w);
  y=add(y,w);
  V(mutexZ);
  V(mutexY2);
  V(mutexY1);
}

```

本题为类读者写者问题。

![47](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCDBq1Ii-GPik2qdVq31a-n4VsrhDuAACRhJrG1-fqVZoBXpqlI6r5wEAAwIAA3gAAz0E)

解：

(1)

GBN 协议有累计确认，R3,3 的意思是乙方发送的序号是 3，希望甲方发送 3，那也就意味着乙已经收到了 0，1，2 这三帧。

所以，甲可以断定乙正确收到了 3 个帧，分别为 S0,0，S1,0，S2,0。

(2)

由于数据帧的发送和确认序号字段均为 3bit，所以总窗口是 8，也就是发送窗口为 7，接收窗口为 1。

假设甲从 t0 时刻的待发送序号为 0,1,2,3,...，那么在 t0 到 t1 时刻，甲已经成功发送并确保了 0,1,2 这三个帧，已经发送但没确保 3,4 这个帧乙是否成功接收。

所以甲理论还可以发送 3,4,5,6,7,0,1 这 7 个帧，不过 3,4 已经发送了，所以只能发送 5,6,7,0,1 这 5 个帧。

~~由于乙发了 R3,3 这个帧，意味着甲收到了 3 这个帧，期待乙发送 4 这个帧，所以第一个帧应该是 S5,4，最后一个帧应该是 S1,4。~~

由于乙发送的是 0,1,3，没有发送 2 这个帧，所以对于 3 这个帧应该直接丢弃，因此甲还是期待乙发送 2 这个帧，也就是 S5,2，S1,2。

(3)

分析该图，甲已经发送了 0,1,2,3,4 这 5 个帧，确认了乙的 0,1 帧，乙已经发送了 0,1,2 这 3 个帧，确认了甲的 0,1 帧。

由于 S2,0 超时，所以得重发 2,3,4 这 3 个帧，~~重发的第 1 帧应该是 S2,2~~。

应该是 S2,3，因为 R2,2 已经发了。

(4)

帧长为 1000B，所以一段 1000B/100Mbps=8000bit/100Mbps=80us。RTT=0.96ms=960ms。

所以，7×80/(80+80+960)=50%。

## 408 2018 真题 2 刷

- 分数为：148
- 第 43 题 -1，第 1 问理解错误。
- 第 44 题 -1 TLB 采用全相联，而我写成直接映射

![1](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCDlq1POs3r07OhCf-DqQGHfrkwIviQACjBNrG1-fqVaHNvjbYnAzhgEAAwIAA3gAAz0E)

本题应该选 B。

这类题方法是模拟，S1 操作数依次是 5,8,3,2，其中 2 在栈顶。所以第一次是弹出来 2 和 3，并且计算 3+2=5，然后放回栈里，此时栈里应该是 5,8,5。第二次弹出来是 5 和 8，计算 8-5，得到 3，然后放回栈里，此时栈应该是 5,3。第三次弹出来是 3 和 5，计算 5×3=15。

所以最后答案应该是 B。

![2](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCDpq1PS1MNwi_pulRb2Le3TfMJcmSQACjRNrG1-fqVYIeHYqhg4ScgEAAwIAA3kAAz0E)

本题应该选 C。

这类题也是模拟，

对于 A，1 和 2 出队并输出元素，3,4 出队并入栈，5,6 出队并输出，4,3 出栈。

对于 B，1 出队入栈，2,3,4,5,6 出队输出，1 出栈输出。

对于 C，1,2 出队入栈，3,4,5,6 出队输出，矛盾。

对于 D，1,2,3,4,5,6 入栈，6,5,4,3,2,1，出栈输出。

![3](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCDtq1PTdAfM8PobAhAssA6c0hA37iwACjhNrG1-fqVbqgqa383fXhQEAAwIAA3kAAz0E)

本题应该选 A。

这类题也算模拟，套公式不如手动计算。m1,1 放在 0，m1,2 放在 1，以此类推，m1,12 放在 11，所以 m2,2 放在 12，m2,3 放在 13，以此类推 m2,12 放在 22，所以 m3,3 放在 23。

所以，m1,1 放在 0，m2,2 放在 12，m3,3 放在 23，中间差值是 12,11，以此类推，后续是 10,9 等。

所以 m4,4 应该是 33，m5,5 应该是 42，m6,6 应该是 42+8=50。

所以应该选 A。

![4](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCDxq1PV_7aWA2bAvTZ5T6T95b4VDSQACjxNrG1-fqValPCABGHE_GQEAAwIAA3kAAz0E)

本题应该选 A。

每个分页节点都有 2 个子节点，意味着没有度为 1 的结点。所以由 n0+n1+n2=n1+2n2+1，可得 n0=n2+1，由于 n0=k，所以 n2=k-1，所以总结点数为 2k-1。

![5](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCD1q1PaQpqgBQXR6lX8y5nfCLKODBAACkBNrG1-fqVY48UwsQsIimAEAAwIAA3gAAz0E)

本题应该选 A。

这道题有两种做法，一种是构造哈夫曼树，另一种是瞪眼法，出现次数少的编码较长，出现次数多的编码较短。

所以，由于 e 出现了 10 次，所以直接可以排除掉 B。由于 C 中 00 是 0011 的前缀，所以排除。

只剩下 A 和 D 可以选择，观察 D 选项 b 出现 3 次但是却拥有短哈夫曼编码，所以排除。

![6](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCD5q1PcyEXNevPR2Dwha91-rS7gzVQACkhNrG1-fqVbl9Olo2pxQ7gEAAwIAA3gAAz0E)

本题应该选 C。

根据中序遍历，本题顺序从小到大应该是：x1,x3,x5,x4,x2，所以 A，B，D 可以排除。

![7](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCD9q1Pd6-0mnk30gUp1P9VG6LWB8FAAClBNrG1-fqVZXVyPUsLeSpgEAAwIAA3gAAz0E)

本题应该选 D。

这种题一个个代入就好了，对于 D，拿走了 5 之后想要拿 2，但是拿 2 之前得拿 1，所以不是拓扑排序。

![8](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCEBq1PfDXmDodLNNwnH8GyPc2fYI1wAClRNrG1-fqVaA9ynWzqn4SgEAAwIAA3gAAz0E)

本题应该选 B。

三阶 B 树一个结点至少拥有 3/2 向上取整 -1=1 个关键字，所以高度为 5 的 3 阶 B 树至少有 1+2+4+8+16=31 个关键字。

![9](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCEJq1PhjRgVn9_wbdGaGOJPHZQAB4ZoAApkTaxtfn6lWvp3ksQXjj-gBAAMCAAN4AAM9BA)

本题应该选 C。

纯模拟方案，22%7=1，43%7=1，15%7=1，所以查找成功的总长度应该是：

1+2+3=6，所以 6/3=2。

![10](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCEFq1Pg6y9c8AstzHwfrmjljCqDgpgACmBNrG1-fqVb9hLdkvKRjIwEAAwIAA3kAAz0E)

本题应该选 D。

这类题采用观察法，第一趟排序结果第一个关键字为 1，所以 1 和 8 必然要互换，所以第一次应该间隔是 5。第二趟 排序结果第二个关键字是 2，也就是说 2 和 3 要换，所以增量应该是 3。

![11](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCENq1PmzAjJZ9M_k42e1Yk3OH27d2gACnBNrG1-fqVYdIxZyo2Y86QEAAwIAA3gAAz0E)

本题应该选 A。

采用纯模拟法，构造大根堆，如下图所示：

![11 解](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCGtq1djfIqEoTCUGtM7SKsfVxeM2iAACBhJrG1-fsVYnB5cp3NnT7wEAAwIAA3cAAz0E)

![12](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCERq1Pn-AuFJlrSY4lsEtxjPy9JyjwACnRNrG1-fqVZoREkcccQligEAAwIAA3gAAz0E)

本题应该选 D。

对于 1，二进制规则确实运算简单，不需要考虑过多的进位；

对于 2，两个稳态的物理器件容易，是因为不需要考虑范围，高是 1，低是 0；

对于 3，使用逻辑门电路实现算术运算也是正确的。

![13](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCEVq1PpGkSvIMn2ydmrIPrUwvTylWgACnhNrG1-fqVYLIRi1-NwuTwEAAwIAA3gAAz0E)

本题应该选 C。

首先排除 A 和 D，因为题设中的 y 是 16 进制。

-y 的补码是 FFFF,FFBEH+0000,0001H=FFFF,FFBFH。

所以 x-y=FFFF,FFDFH+FFFF,FFBFH=FFFF,FF9EH。

![14](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCEZq1Ptuy2jtx9SiODQm50P1X_G_yAACoBNrG1-fqVbUydzJ_gh3AAEBAAMCAAN4AAM9BA)

本题应该选 A。

按照单精度浮点数的表示，符号位为 0，阶码为 0000,0001，尾数全为 0 的数是最小的。阶码为 1，也就意味着 1-127=-126，所以最小的规格化正数是：1.0×2^-126。

![15](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCEdq1P2IafDrt4SNHXTZ56FFCVxvlQACoRNrG1-fqVY05hM7FDFzRQEAAwIAA3gAAz0E)

本题应该选 A。

32bit 的数需要 32/8=4 个字节，也就是 8 个 4 位二进制数表示，两个一组。

-64 的机器数是：FFFF,FFC0H，2 个一组的小段法，也就是先读入 C0H，也就是应该选 A。

![16](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCEhq1P4Sad_8WJGTdCLiVeduC-0OyAACoxNrG1-fqVYveoxXzzYPRgEAAwIAA3kAAz0E)

本题因该选 B。

逻辑右移指的是补 0，算术右移指的是按照符号位。

所以，原始的数 1101,1000B 逻辑右移一位，也就是 0110,1100B，算术右移一位也就是 1110,1100B。

![17](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCElq1P6buEAURpTKoqujAAFFbOwvA8MAAqQTaxtfn6lWpAZciCGLv3YBAAMCAAN4AAM9BA)

本题应该选 C。

对于 2K×1 位的引脚，显然是 2^11，一般来讲要让 r 接近 c，如果不能接近，那么行应该短一些，所以一那个该选 C。

![18](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCEpq1P739PkHNN8Osznvd_5PaucqIQACpRNrG1-fqVahqC_-luiPowEAAwIAA3gAAz0E)

本题应该选 B。

2100H-2000H=0100H。0100H=2^8=256，256/8=32，所以应该选 B。

![19](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCEtq1P9er1MiP7fNCSW6hkGk3YjV9QACphNrG1-fqVYcDiY0ktCZdwEAAwIAA3gAAz0E)

本题应该选 A。

考虑无符号数的情况，显然 CF 应该是 0，因为是够减的。对于有符号数的情况，负数减一个负数必然是够减的，所以 OF 也应该是 0。

![20](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCExq1QABQm2-801E4_oj8kWoWRI1HC4AAqcTaxtfn6lWuZLTS7xjnOIBAAMCAAN4AAM9BA)

本题应该选 D。

选最长的。

![21](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCE1q1QABc2_iwGu0bgoeEWNU9MHmSMkAAqkTaxtfn6lWXcVNjHkJebgBAAMCAAN4AAM9BA)

本题应该选 B。采用总线复用显然是降低数据传输率的方法。

![22](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCE5q1QS93_Xm1bpFMRvKDsaZtYSU2wACsBNrG1-fqVb1Rf9XBRGR2QEAAwIAA3gAAz0E)

本题应该选 C。

对于 A，按照本身的优先级排序。

对于 B，通用寄存器是操作系统保护的。

对于 C 是一个正确的描述。

对于 D，只有处于开中断的时候，才会执行中断服务程序。

![23](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCE9q1QU5slC8mrv3m3L3OVQRaOCF1AACshNrG1-fqVanXKCnnk4wjAEAAwIAA3gAAz0E)

对于 1，多任务操作系统至少需要并行，并发是其更高级的方式。

对于 2，多任务操作系统需要实现对共享资源的保护。

对于 3，但 CPU 环境就可以跑并发了，可以考虑 RR。

本题应该选 C。

![24](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCFBq1QYWoWmyUQ3M94x4NWTX7OJUXAACsxNrG1-fqVY-yCKHtYGHggEAAwIAA3kAAz0E)

本题应该选 D。

由于 P2 的优先级最高，所以其周转时间应该是 24us。由于求的是系统周转时间，所以 P1 和 P3 等待的时间应该完整计入。

由于 P2 运行完之后是 P3，P3 首先等待 18us（此时 P1 等待时间剩下 12us），上处理机 1us，总计运行 36us，总和也就是 24+18+1+36=79us。

P1 在 P3 运行完之后等待 30us，上处理机 1us，总计运行 12us，总和也就是 79+30+1+12=122us。

所以，24+79+122=225，225/3=75us。

![25](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCFFq1QYwkXlXX3apPPPheEyQ2BSpfwACtBNrG1-fqVZ4urM0hziaJwEAAwIAA3gAAz0E)

本题应该选 B。

thread1 按照 1,2,3 记录，thread2 按照 4,5,6 记录。

显然，值为 2 的序列为：1,2,3,4,5,6；4,5,6,1,2,3。

![26](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCFJq1QZBpiWbZK3jZOW6ExsuZTtkjQACtRNrG1-fqVaKv_40j0eY7QEAAwIAA3gAAz0E)

本题应该选 A。

先计算仍需分配的资源，仍需分配 2,2,1，系统中还剩下 4-2-1=1 个资源，所以不存在安全序列。

![27](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCGFq1RDRfO62LwABnfzj7d4lnITKwPAAAsYTaxtfn6lWp5DKPRMc6B0BAAMCAAN4AAM9BA)

本题应该选 C。

对于 1，可以理解为进程 P 想申请打印机，那么可能从运行态转为阻塞态。

对于 2，可以理解为 read 指令，那么显然需要。

对于 3，可以理解为抢占式优先级，显然是运行态转换为就绪态。

![28](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCGBq1RCk3gaVt0CwQshNYOMdnTQ7uwACxRNrG1-fqVbVcDRUxcfRWwEAAwIAA3gAAz0E)

本题应该选 D。

管程本身就带有互斥机制，所以 A 是错的。对于 B，作用反了，x.signal 才是唤醒，对于 C，x 本身是条件变量，而不是信号量。

![29](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCF9q1RCJ3QKdV6NMnLsJ7d0yU6kWUgACxBNrG1-fqVYeegGMI2KL7AEAAwIAA3gAAz0E)

本题应该选 D，起始没什么好分析的。

![30](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCF5q1Q-I3caN_BHvKMKKLrLQB0ISMwACwxNrG1-fqVan7VCVQXHkEwEAAwIAA3gAAz0E)

本题应该选 A，先来先服务是完全根据进程进入系统的时间来排序的。

对于 B，最短寻道往往会出现饥饿现象，并且往往会出现往左了之后一直向左。

对于 C 和 D，循环扫描粘着现象更严重。

![31](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCF1q1Q4blWQJLerIi2Y0Y_LH04mvEgACwhNrG1-fqVbQetg221OVKwEAAwIAA3gAAz0E)

本题应该选 D。

对于 1，提前读的意思是提前把数据从磁盘读入内存，以供进程读取，显然是可以省时间的。

对于 2，为文件分配连续的簇，意思是假设文件存储在磁盘里，并且该文件占据多个磁盘块，那么在寻道的时候可以减少寻道时延。

对于 3，延迟写的意思是说在把数据写入磁盘之前，先把数据写入到缓冲区，以便在需要的时候再写入磁盘。

对于 4，显然是对的，磁盘高速缓冲类比 cache 机制。

![32](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCFxq1Q4C7Rw_y-RVeUuPiFVAUbeB_QACwRNrG1-fqVYg2Pf-OhxxQgEAAwIAA3gAAz0E)

本题属于背书问题，应该选 C。

![33](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCFtq1Q3oKF8RDum3iIbilsDVmUN_ZQACwBNrG1-fqVZKrVu2gI7XqQEAAwIAA3gAAz0E)

本题属于背书问题，应该选 B。

![34](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCFpq1Q3URK5CzwK_2CZUSFuVH2x4zAACvxNrG1-fqVabhH7es-ZalAEAAwIAA3gAAz0E)

本题应该选 C，属于背书问题。

![35](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCFlq1Q0kZ_8XdHclEVsyEBVStN3s-QACvhNrG1-fqVaaTk1fdNFyXgEAAwIAA3gAAz0E)

本题应该选 D。

属于背书题。

![36](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCFhq1Qwdg_aZMqo4QlaZef14-I4Q8gACvBNrG1-fqVZsXY6nzyeVvgEAAwIAA3gAAz0E)

本题应该选 D。

假设一个数据帧长度为 xbit，那么传播耗时 x/3000，所以可以列出式子：（x/3000）/（x/3000+0.4）=0.4，解得 x=800。

![37](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCFZq1Qulh4W-POnO7acGENGrq0WdGAACuRNrG1-fqVY3HjhviKDH_gEAAwIAA3gAAz0E)

本题应该选 D。

H1 的目的 mac 地址应该是路由器的，所以是 51，H2 收到的源 mac 地址也应该是路由器的，所以是 61。

![38](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCFVq1QrOm6TtidJrN5RBKNtcA1abJAACuBNrG1-fqVZmvksiM3obIgEAAwIAA3gAAz0E)

本题应该选 C。

观察，展开 32,40,48,56 为二进制，分别为：0010,0000B，0010,1000B，0011,0000B，0011,1000B。

显然，这些数字的前三位是一样的，所以应该是 16+3=19 位的子网掩码，所以应该选 C。

![39](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCFRq1QpLLeLlzWM-qslv80KeOpFoBAACtxNrG1-fqVbUh45qn2S4YAEAAwIAA3gAAz0E)

本题应该选 B。

分用指的是到了目的地址后，根据目的端口号把原有的数据分开来给对应的东西。

复用指的是根据源端口号。

![40](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCFNq1QoWCx6x27y8K023XwkP4xEwjQACthNrG1-fqVbJ4tcuZeMf8AEAAwIAA3gAAz0E)

本题应该选 D，属于背书题，SMTP 协议直接传输的只能是阿斯科编码，需要使用 MINE 协议扩展才能传输其他东西。

![41](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCGJq1RG5v5IQ8Z1mF8g6Pkl6ISWY9wACxxNrG1-fqVZe_Guhi-wTeAEAAwIAA3gAAz0E)

解：

(1)

1. 设置一个数组模拟哈希表 hasmap[n+1]
2. 遍历数组，如果 A[i]<=n&&A[i]>0，那么 hasmap[A[i]]=1
3. 遍历 hasmap，如果 hasmap[i]==0，那么返回 i
4. 如果遍历完了，那么返回 n+1

(2)

```c
int solve(int A[],int n){
    int hasmap[n+1];
    for(int i=0;i<n+1;i++){
        hasmap[i]=0;
    }
    for(int i=0;i<n;i++){
        if(A[i]<=n&&A[i]>0){
            hasmap[A[i]]=1;
        }
    }
    for(int i=1;i<n+1;i++){
        if(hasmap[i]==0){
            return i;
        }
    }
    return n+1;
}
```

(3)

时间复杂度：O(n)

空间复杂度：O(n)

![42](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCGNq1RJhhrKLeZ5iqBf8Z3WlFgt27wACyBNrG1-fqVbxUug6zX4t5gEAAwIAA3kAAz0E)

解：

(1)

如图所示：

![42 解 1](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCGpq1czmXvMXMxMBksETvoBWXHZ5gQAC4RFrG1-fsVZyj_yeOmtx6QEAAwIAA3cAAz0E)

16

(2)

邻接矩阵。

Prim 算法。

(3)

采用第一种方式可以收到分组。

采用第二种方式不可以收到分组。

![43](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCGRq1RKOqi0Vt9J7WhHTgBWkc_XNYQACyRNrG1-fqVYXerUmm_wkXAEAAwIAA3gAAz0E)

解：

(1)

假设执行 1s，则总共传输 2MB 的数据。

一条指令耗时：4/500M，一次输入输出 10 条指令，则消耗 40/500M，~~也就是至少 80ns 查一次。~~

订：

$$
\text{满载时间} = \frac{4\ \text{B}}{2 \times 10^6\ \text{B/s}} = 2 \times 10^{-6}\ \text{s} = 2\ \mu\text{s}
$$

而 IO 接口为 32bit=4B，传输 2MB 至少最要 2MB/4B=0.5M 次中断。

也就是 1s 内总共执行 40/500M×0.5M=4%，也就是需要消耗 4% 的时间。

(2)

假设执行 1s，则总共传输 40MB 的数据。

设备 B 一次中断时间为 400/500M。

IO 接口为 4B，传输 40MB 至少需要 40MB/4B=10M 次中断。

也就是 1s 内总共执行 400/500M×10M=8s，矛盾。

所以不可以使用中断 IO 方式。

(3)

假设执行 1s，则总共传输 40MB 的数据。

设备 B 一次 DMA 的时间为 500/500M。

一次传输 1000B，传输 40MB 至少需要 40MB/1000B=40K 次中断。

也就是 1s 内总共执行 500/500M×40K=4%。

![44](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCGVq1RKgufKUelaFNbIemCFvf2JTHgACyhNrG1-fqVbMR-LjngX3FwEAAwIAA3gAAz0E)

解：

(1)

28 位。

(2)

~~直接映射。~~

订：全相联映射

SRAM。

(3)

2 路组相联。

脏位 1 位。

LRU 替换位 1 位。

一行 cache 是数据+tag+ 有效位 + 脏位+LRU 替换位，也就是 2^5×8+20+1+1+1=279。由于总共有 8 组 cache，一组 2 个，所以是 16 个 cache 行，也就是 16×279=4464bit。

Cache 有效位的作用是：当进程切换的时候，原来的 cache 失效，所以需要有效位来确保当前进程是用的 cache 是自己的数据。

(4)

0008,C040H 按照虚页号切也就是 tag 位为 0008CH，对比 TLB，发现 0008CH 的有效位为 1，且对应实页号为 0040H，所以得到物理地址 004,0040H。

物理地址 004,0040H=0000,0000,0100,0000,0000,｜010｜0,0000B，也就是在第 2 组 cache，tag 号为 00400H。由于有效位为 0，所以未命中 cache。

由于虚拟地址给的后 8 位不会变，所以解析后 8 位即可，也就是 60H=011｜0,0000B，对应的是第 3 组 cache。

![44 图](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCGZq1RKyQNj42lwwVjs3Epk_eUtikwACyxNrG1-fqVZPMD1bJc8MVAEAAwIAA3gAAz0E)

![45](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCGdq1RLQ2GDKIq-Kzpgs7JaDSfMFegACzBNrG1-fqVav1JMus0Q8yQEAAwIAA3kAAz0E)

解：

(1)

页目录号为：00,0000,0110B。

页号为：00,0000,0110B。

页内偏移量为：0000,0000,1000B。

拼接起来也就是 0000,0001,1000,0000,0110,0000,0000,1000B=0180,6008H

(2)

物理地址。

进程切换时，PDBR 内容发生变化。一个进程对应一张独立的页目录表。

线程切换时，PDBR 内容不发生变化。线程依托于进程，没有自己独自的物理地址空间。

(3)

近期访问位，近期修改位。

![46](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCGhq1RLkvapvD5KXKUB-PJVslC0AAYsAAs0Taxtfn6lWhIYEqOV9risBAAMCAAN4AAM9BA)

解：

(1)

一个簇大小为 4KB，所以一个簇内可以存储 4KB/64B=64 个文件索引节点。

所以，最大文件长度应该是 (8+64+64^2+64^3)×4KB。

(2)

用 1M 个簇存放文件节点，也就意味着 1M×4KB/64B=2^26 个。

用 512 个簇存放文件数据，也就意味着 512M×4KB/5600B=2^41/5600>2^41/2^13=2^28 个。

所以，最多可以存放 2^26 个。

(3)

6KB/4KB=1，也就意味着其最大数据放在第 2 个簇里（按 1 开始）。

40KB/4KB=10，也就意味着其最大数据存放在第 10 个簇里。

由于第 2 个簇是在直接地址项，第 10 个簇在第一级地址项，读取磁盘的次数不一样。

所以获取 F1 和 F2 最后一个簇号所需要的时间不同。

![47](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCGlq1RL0DB0wecITpXkxX-oSET508QACzhNrG1-fqVY8c0Lwj05kkwEAAwIAA3kAAz0E)

解：

(1)

由于是均分，所以销售部被分配到的应该是 192.168.1.1-192.168.1.125，技术部被分到的应该是 192.168.1.129-192.168.1.253。

销售部希望的广播地址是：192.168.1.127。

技术部希望的希望地址是：192.168.1.128。

若为每个主机分配一个 IP 地址，那么技术部子网还可以连接从 209-253，也就是 253-209+1=45 台。

(2)

由题设可知，数据长度是 1480B，由于技术部子网的 MTU 为 800B，尝试发 780B 的数据。然而 780/8 不可被整除，所以第一段数据应该是 776B，776/8=97。剩下的数据 1480-776=704B。

所以，最大一个 IP 封片封装的是 776B。

至少需要 2 个分片。

第一个分片的偏移量是 0，第二个分片的偏移量是 97。
