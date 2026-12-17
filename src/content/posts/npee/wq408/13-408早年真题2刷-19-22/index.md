---
title: 408 早年真题 2 刷（19-22）
published: 2026-10-01
description: "考研冲刺前的总结 —— 错题本（408） · 408 早年真题 2 刷（19-22，逐题分析 + 变式）"
image: /covers/npee-wq408.webp
category: 考研
series: NPEE
seriesOrder: 8.13
tags:
  - 总结
track: "错题本"
subject: "408 错题本"
unlisted: true
draft: false
---

## 408 2019 真题 2 刷

- 分数为：145，1 刷为 144，错的选择题为 24
- 第 5 题：对关键路径的理解错误
- 第 26 题：对于 4，FAT 表兼具了已使用管理和未使用管理，可以理解为静态链表，也就是显示链接分配。
- 第 42 题：-1，队满的时候应该采用牺牲一个节点的方式。

![1](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCG1q1fj_ySZgH3yq29BWnQ7GmgcKKAACBBZrG8YqsVaMftrtk-xLmQEAAwIAA3gAAz0E)

本题应该选 B。

自增然后按照平方比较，所以应该运行根号 n 次。

![2](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCG5q1fqMSPK6nuCB7jQhI2MoiKSKHQACChZrG8YqsVaoeuSXGHJpswEAAwIAA3gAAz0E)

本题应该选 B，属于背书题。

![3](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCG9q1fqt076COcbfYSsITrKtN3AtxgACCxZrG8YqsVbWrflm3FVwZgEAAwIAA3gAAz0E)

本题应该选 C。

哈夫曼树不存在度为 1 的结点，根据公式 n0+n1+n2=n1+2n2+1，也就是 n0=n2+1，由于 n1=0，n0+n1+n2=115，所以 2n2+1=115，也就是 2n2=114，n2=114/2=57，所以 n0=57+1=58。

![4](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCHBq1f7ZhLJgviwAATy2fD-DpUTQBA0AAhgWaxvGKrFW5VyM-3oZZIwBAAMCAAN4AAM9BA)

本题应该选 A。

对于 1，v 是 T1 叶节点，那么可以构造两个树如下图，所以 A 是对的，都有可能。

对于 3 可以构造出来肯定是错的。

![4 解](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCXJq2JiF0YH9nsbfnJswGs_3MmnhmwACCxRrG89ByVbc5eV8Xx0_EwEAAwIAA3kAAz0E)

所以，1 是对的，3 是错的，可以排除掉 BD。

对于 2，如果不是叶节点，那么删去后再插入必然是叶节点，所以 2 是错的。

综上，只有 1 是对的，也就是 A。

![5](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCHFq1f-2gH7R5EyL_i56hQyXwHYIlwACGRZrG8YqsVZLcJWnTSwUfAEAAwIAA3gAAz0E)

~~本题应该选 B。~~

~~这类题采用模拟的做法，如下图所示：~~

~~![5 解](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCZFq2fFJ0wVnhBsyAjWfiwjAMrU8_wACmhJrG89B0VZHPEk8379qGQEAAwIAA3kAAz0E)~~

订：好像这类题学的有点问题，必须得再学一遍。

总结一下，在 AOE 网中，必须得区分定点和有向边。

定点的左上角指的是最早发生时间，右上角指的是最迟发生时间，指的是对所有边来讲，这个点必须从什么时候开始起步**第一个**事件（因为可能这个点有多个出度）

对于有向边活动时间，最早开始时间直接严格等于起点 i 的最早发生时间，最迟开始时间等于指向结点的最晚开始时间 - 持续时间。

切记不可以读特定的结点。

![6](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCXNq2Jizeh38DvloYtIAAZl-jSNgrbcAAgwUaxvPQclW4gL77gWq4cQBAAMCAAN4AAM9BA)

本题应该选 A。

构造如下图所示：

![6 解](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCXRq2JlxvL7s3Tf9lwQK7g07akit5gACDhRrG89ByVbzgYBMa5mxWwEAAwIAA3cAAz0E)

![7](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCXVq2JmEJSHlD3Sk9c76KxcAAaUCTmAAAg8UaxvPQclWXqWuDRJ10OUBAAMCAAN4AAM9BA)

本题应该选 D。

对于 1，数据的规模如果非常大，那么可以采用快排等排序算法，但如果数据量很小，有的时候不如采用其他算法。

对于 2，如果数据采用链式存储，那么用不了快排。

对于 3，对于一些结构体排序而言，这是必须考虑的。

对于 4，如果数据的初始状态就是接近有序的，那么使用快排效率会很差。

![8](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCXZq2Jni5ArfPS9ju0Pq1t1D4yzmnwACEBRrG89ByVY_7lXQH0eBmQEAAwIAA3kAAz0E)

本题应该选 C。

首先计算所有数的模 7。

87,40,30,6,11,22,98,20

3,5,2,6,4,1,0,6

由于采用线性探测法解决冲突，可以构造出哈希表，填满 0-7。

而散列函数是 0-6，所以应该是 9+8+7+6+5+4+3=42，42/7=6。

![9](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCXdq2Ju1qhrhnFOIJi47vR7gAAE6pI4AAjYUaxvPQclWZn4CruWpo74BAAMCAAN5AAM9BA)

本题应该选 B。

如下图所示，应该是 B。

![9 解](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCXhq2JxQjKYF4KNMPudffkvaBxNS1AACNxRrG89ByVb4PgabmEN7SgEAAwIAA3kAAz0E)

![10](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCXlq2JxpQj8G8NldUJrXvaqp38y0BAACOBRrG89ByVbvQd_-JlwkpAEAAwIAA3gAAz0E)

本题应该选 D。

对于 A，最大可以选 72，中间可以选 28

对于 B，最小可以选 2，最大可以选 72

对于 C，最小可以选 2，大的那一侧可以选 28

对于 D，小的一侧可以选 12，大的一侧可以选 32，但是由于不包含边界，所以至少得 3 个数是最终位置，错误。

![11](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCXpq2J3m52ow3qo8Ag5dS6-leNWwNgACOhRrG89ByVZM-UTt7UJF-wEAAwIAA3kAAz0E)

本题应该选 B。

120 个初始段，也就是 119%11=9,11-9=2。

所以也就是补充 2 个。

![12](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCHJq1f_O_iZnU8rSDxkbwZjeQ2MZPQACGhZrG8YqsVayYxeBaNJnXQEAAwIAA3gAAz0E)

本题应该选 C。对于 C，数据在指令中可以以很多种方式给出，典型的寻址方式就有 10 种。

![13](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCHNq1gABDnTD7AOw2zX5LWNyIrwB6kYAAhsWaxvGKrFWIi-HwmSOVywBAAMCAAN4AAM9BA)

本题应该选 A。

unsigned short usi=65535，也就是 FFFF,FFFFH。

转译为 short，也就是 -1。0

![14](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCXtq2J5xEyZLNeJWpx5Y6oxAkhB5cwACOxRrG89ByVZU4zofw5hNcwEAAwIAA3gAAz0E)

本题应该选 D。

对于 A，显然是对的。地址转换是硬件做的事情，所以是 CPU 检测到的。

对于 B，缺页处理需要由操作系统提供的缺页程序来完成，这里辨析一下，缺 cache 的时候是纯硬件。因为前者是要把外存里的数据搬到内存里。缺页本身是异常，但是需要通过 IO 来搬数据。

对于 C，如 B 所说。

对于 D 是错误的，缺页一定是回到当前指令重新执行。

![15](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCYFq2eCKIR7-fLWI7pQrCO_QjxGuywACYBJrG89B0VZvdcgmq6MhIAEAAwIAA3gAAz0E)

本题应该选 D。

首先先基址寻址找到操作数的起始地址，也就是 F000,0000H+FFFF,FF12H=EFFF,FF12H。

由于采用打断法，所以最低有效字节应该是 00H，也就是 EFFF,FF15H。

![16](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCYJq2eEhnUebqQAB2JZLA3qd0AeQCFYAAmESaxvPQdFWj3hEsPMRQ9ABAAMCAAN4AAM9BA)

本题应该选 D。

对于 D，考虑使用同步方式，可能是多个时钟脉冲才执行一条指令。

![17](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCYNq2eFj26e76GZzZItPIBzndiOAhgACYhJrG89B0VZAVsiflihNfQEAAwIAA3kAAz0E)

本题应该选 B。

对于 1，显然使用了 R，那么也就意味着使用了通用寄存器组。

对于 2，由于实现了加法，那么肯定使用了 ALU。

对于 3，由于 M 访存了，所以肯定使用到了存储器。

对于 4，译码在执行之前，所以错误。

![18](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCYRq2eG0b1ylER1V4PiK4ZIq9qkBwwACZBJrG89B0VYMWSSy6_SjcQEAAwIAA3kAAz0E)

本题应该选 C。

默认不采用数据转发和 load-use 处理，所以也就是需要 nop 3 次。

大部分情况下需要处理的都是写后读。

分析全流程，对于 I1 和 I2 之间没有冲突，I2 和 I3 之间存在冲突，I3 和 I4 之间存在冲突，所以排除 B 和 D。

现在观察 A 和 C 两个间隔的，也就是 I1，I3；I2，I4 有没有冲突。

对于 I1 和 I3，由于 I1 和 I3 只间隔 1 个段，所以本来要 nop 3 次，现在只需要 nop 2 次，然而还是要 nop 的，所以存在冲突。

![19](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCYVq2ePKtNXhouny0Vzv-00GPc1wIQACbBJrG89B0VbClEqwupcbpAEAAwIAA3kAAz0E)

本题应该选 B。

采用 3 通道存储器总线，也就意味着有 3 条通道，所以总带宽应该是 1333M×3×64bit/8=32GB/s。

![20](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCYZq2eSShjVK2AI15s-QVov-vidafwACexJrG89B0VYk4ggrnU2u_AEAAwIAA3gAAz0E)

本题应该选 C。

对于 A，格式化容量比非格式化容量小，因为磁盘格式化的时候要划道，会导致损耗。

对于 B，属于背书。

对于 C，磁盘存储器的最小读写单位为一个簇。

对于 D，属于背书。

![21](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCYdq2eWUugKKc1jYO-9Vcf_g47llUAACgBJrG89B0VbuiU2kxIFhdgEAAwIAA3kAAz0E)

本题应该选 A。

CPU 主频为 1GHz，数据缓冲寄存器为 32bit=4B。

由于数据传输率为 50000B/s，假设传输 1s，也就是总共传输 50000B，50000B/4B=12500 次中断，也就是总共需要 12500×1000/1G=0.0125s，也就是 0.0125×100%=1.25%。

![22](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCYhq2ebac4opBXJOFWTW9p4ZxQ4qSgACgRJrG89B0VZ_JHJVTbln0gEAAwIAA3gAAz0E)

本题应该选 D。

再次辨析一下 DMA 全流程，首先是 CPU 发起 DMA 请求，DMA 控制器接收到请求后从内存里搬，等到搬完一块数据后请求中断。

其中有几个区别，如果采用周期挪用，那么是争夺总线使用，DMA 每次准备好一个数据缓冲区的数据就要发一次请求，适用于中高速的设备；如果采用停止 CPU 访问，那么是传一整个块期间，CPU 都不能访问内存，适用于适用于极高速外设（如高速磁盘、千网/万兆网卡）；对于交替访问，将一个 CPU 时间周期严格分成两部分，前半部分给 CPU 后半部分给 DMA，适用于 CPU 工作周期比主存存取周期长 的系统，硬件实现较复杂。

![23](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCYlq2eimlJ_dQKEzUz15C9g5Zs7GVQACghJrG89B0VbJDYsn8ovBfwEAAwIAA3gAAz0E)

本题应该选 B。

对于 A，动内核，自然需要操作系统，所以正确。

对于 B，操作系统分配一个内核进程，然后其他线程都依托于这上面（用户线程）。

对于 C，显然是对的，不需要操作系统介入

对于 D，显然正确，用户线程可以在不支持内核级线程的操作系统实现

![24](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCYpq2ejw0vSyMrJvD6O3xUpVRZy9vAACgxJrG89B0Vaw3EE0MjwFRgEAAwIAA3kAAz0E)

本题应该选 C。

进程唤醒的意思是：进程从阻塞态到就绪态。

对于 1，IO 结束后，操作系统会将进程从阻塞态挂到就绪态，显然如此。

对于 2，某个进程退出临界区后，意味着其用完了临界资源，所以会导致从阻塞态变成就绪态。

对于 3，当前进程时间片用完，会导致进程从运行态转变为就绪态，所以排除 3。

![25](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCYtq2ev3myKdBt25P9sWpRBq-iimuAACjhJrG89B0Vbt4gbbSvGbCwEAAwIAA3kAAz0E)

本题应该选 C。

对于 1，执行系统调用的过程属于内核态。

对于 2，IO 采用必须要进入内核态。

对于 3，可以理解为 mac 和 windows 有没有为应用程序提供了统一的接口，显然是没有的，所以 3 是错的。

对于 4，属于背书。

![26](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCYxq2exNg67giUm94jvUAAGz1dyp3DgAAo8SaxvPQdFW8KwJemE20VkBAAMCAAN5AAM9BA)

~~本题应该选 C。~~

注意功能，本题功能是管理空闲磁盘块。

对于 1，位图显然是管理空闲磁盘块的。

对于 2，索引节点指的是还可以创造多少个文件。

对于 3，空闲磁盘块链指的是链式分配下有哪些空闲磁盘块。

~~对于 4，文件分配表指的是文件分配，也就是已经使用了哪些，而不是未使用。~~

对于 4，FAT 表兼具了已使用管理和未使用管理，可以理解为静态链表，也就是显示链接分配。

![27](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCY1q2ezhmuzQkXYaJN01IZyxo7XfAgACkhJrG89B0VbI4lPUQ12NoAEAAwIAA3kAAz0E)

本题应该选 C。

注意这道题问的是平均等待时间，采用模拟法，考虑 P1，P1 时间是 30ms，执行完一个时间片后开始等待。此时 P2 上处理机运行一个时间片，然后 P1 和 P2 分别剩下 20ms，10ms，由于第二个队列是短进程优先，所以第二个进程继续运行 10ms，然后 P1 运行剩下的 20ms。

所以，P1 总共等待 10+10ms，P2 总共等待 10ms。总计等待 30ms，也就是平均等待时间是 15ms。

![28](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCY5q2e1S49DFL4-5-13DfZ_fpfdUmgAClBJrG89B0VacKL9khoLYlwEAAwIAA3kAAz0E)

本题应该选 B。

本题考察的是共享段表。

对于 A，物理只存一份这是对的。

对于 B，段 S 在 P1 和 P2 中就是逻辑段，逻辑段自由分配，所以错误。

对于 C，显然是共享的。

对于 D，是分配那块的只是，是对的。

![29](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCY9q2e2vuaTq4H_ggZWNM7d_IDx79gAClRJrG89B0VbdmdGP78BlSgEAAwIAA3kAAz0E)

本题应该选 C。

如图所示：

![29 解](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCZBq2e4xB4U3_HR67A1cqlG94WoRvAAClhJrG89B0VZbcFXW1G7GNgEAAwIAA3kAAz0E)

![30](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCH9q1hJ2dasunDoLH8363eWUc7uWhgACVRZrG8YqsVaau6c6nIp5LAEAAwIAA3gAAz0E)

本题应该选 B。

对于 3，银行家算法并不可以判断系统是否处于死锁，只能判断系统是否处于不安全的状态。即便是不安全的状态，也不一定发生死锁。

![31](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCH5q1hEIdQ1HkInq8hhM8EDuxa0i2gACUxZrG8YqsVYBPjZ9wUBAKAEAAwIAA3gAAz0E)

本题应该选 A。

2050,1225H=0010,0000,01｜01,0000,0001｜,0010,0010,0101B.

所以页目录号分别是 00,1000,0001B=081H，页号应该是 01,0000,0001B=101H。

![32](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCH1q1hCgdsEUoDZCPr4qTh2a1MlrbwACUhZrG8YqsVaCHFt7QWnbSQEAAwIAA3gAAz0E)

本题应该选 C，属于背书题。

对于 A，首次适应算法反而是利用的时候最佳的。

对于 B，最坏适应算法最后会导致大的进程无法装入。

对于 C，最佳适应算法会留下难以利用的内存碎片。

对于 D，每次都从上次结束的地方开始向后，是一种优化，但是实践下来没有首次适应算法好。

![33](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCHxq1hBcqLPZMeYWojwjUf9uIsIPJwACUBZrG8YqsVZjGT1HnwtfRgEAAwIAA3gAAz0E)

本题应该选 C。

OSI 参考模型自下而上应该是物理层，数据链路层，网络层，传输层，会话层，表示层，应用层。绘画层的功能是会话管理。

![34](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCHtq1g8NaA7Hq7YEkbCn5DcIwJogHgACTBZrG8YqsVaa_1JTaIDcPgEAAwIAA3gAAz0E)

本题应该选 A。

属于背书题，应该选双绞线。

![35](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCHpq1g66ErcakYGNBn3u9ai9aTUewQACPBZrG8YqsVZNSD1MOfCVdgEAAwIAA3gAAz0E)

本题应该选 B。

对于滑动窗口协议，3bit 的编号发送窗口 + 接收窗口是 8，所以 8-5=3，也就是 3。

![36](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCHlq1gyRFEP1CQq59wURnhmSK12dLAACNBZrG8YqsVbSkd7AJ_KptQEAAwIAA3gAAz0E)

本题应该选 B。

首先题印错了，应该是 100Mb/s。

本题问的是最短单向传播时延，先算 RTT，RTT=128×8/10^8=2^10/10^8=10.24us。

问的是单向传播时延，所以应该是 B。

![37](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCHhq1guvJCyHmYWkobF7sXhSBcAUngACMxZrG8YqsVbhTke6N9gneAEAAwIAA3gAAz0E)

本题应该选 B。

将 101.200.16.0/20 分成 5 个子网，采用类似哈夫曼树的分法，也就是 0,10,110,1110,1111，所以也就是最后 8 bit，也就是 B。

![38](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCHdq1gs777K5SCAG6JyawLPQBDQHdwACMhZrG8YqsVZUC-9LbWmydQEAAwIAA3gAAz0E)

本题应该选 C。

快重传，在收到三个冗余 ack 的时候立刻发送，三个冗余 ack 的意思是总共收到 4 个 ack，所以是 t3 时刻立刻发送。

![39](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCHZq1grXalFzRCTmlhbwHovUkGjRuwACMBZrG8YqsVYLR88mhQ0yCwEAAwIAA3gAAz0E)

本题应该选 D。

第一次握手的时候，甲发送的是 2018；

第二次握手的时候，乙发送的是 2046,2019；

第三次握手的时候，甲发送的是 2019,2047。

![40](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCHVq1gqtq2eDhec69YCmFMU485YgowACLxZrG8YqsVbxflt3-WIbPwEAAwIAA3gAAz0E)

本题应该选 B，在 CS 模式中，客户应该通过服务器通信。

![41](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCHRq1gZPQ2xfdiA4MHxODTLSzjU0sAACIhZrG8YqsVbcTefd7T72RgEAAwIAA3gAAz0E)

解：

(1)

1. 计算出链表的长度 n
2. 找到第 n/2 个节点，将第 n/2-1 个结点的尾指针指向空，设置一个新的头节点 L2，L2 指向第 n/2 个节点
3. 逆置 L2
4. 将 L2 的结点摘下按照题设要求接入 L
5. 如果 L1 遍历完，L2 仍不空，则将 L2 剩余结点拼接在 L 后。

(2)

```c++
typedef struct node{
    int data;
    struct node *next;
} NODE;

int get_length(NODE *L){
    int len = 0;
    NODE *tmp = L->next;
    while(tmp != nullptr){
        len++;
        tmp = tmp->next;
    }
    return len;
}

void reverse(NODE *L){
    NODE *curr = L->next;
    L->next = nullptr; // 断开旧连接，防止自己指自己成环
    while(curr != nullptr){
        NODE *tmp = curr->next;
        curr->next = L->next;
        L->next = curr;
        curr = tmp;
    }
}

void solve(NODE *L){
    int len = get_length(L);
    if(len <= 2){
        return;
    }
    NODE *pre = L, *curr = L->next;
    for(int i = 0; i < len / 2; i++){
        pre = pre->next;
        curr = curr->next;
    }
    pre->next = nullptr;

    NODE *L2 = new NODE;
    L2->next = curr;
    reverse(L2);

    pre = L->next;
    curr = pre->next;
    while(curr != nullptr){
        NODE *tmp = L2->next;
        L2->next = tmp->next;

        pre->next = tmp;
        tmp->next = curr;
        curr = curr->next;
        pre = pre->next->next;
    }

    if(L2->next != nullptr){
        pre->next = L2->next;
    }

    delete L2;
}
```

(3)

时间复杂度：O(n)

![42](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCeZq3aOZMshcpuliGDjWOFJDUKi8ygACsRJrG2MQ8FZGMFG6hRFBrgEAAwIAA3cAAz0E)

解：

(1)

链式存储结构，因为需要动态增长空间。

(2)

```c
// 判断队空
bool isempty(S,f,r){
  if(f==r){
    return true;
  }
  return false;
}
// 判断队满
bool isfull(S,f,r){
  return !isempty(S,f,r)&&r->next==f;
}
```

订：判断队满错了，本题应该采用牺牲一个结点，所以不需要有非队空。

(4)

```c
void rudui(S,f,r，data){
  if(isfull(S,f,r)){
    创建一个新的结点 a;
    a->data=data;
    a->next=f;
    r->next=a;
    r=a;
  }else{
    r=r->next;
    r->data=data;
  }
}

void chudui(S,f,r){
  if(isempty(S,f,r)){
    return;
  }else{
    f=f->next;
  }
}
```

2,3,4 需要绘图的部分如下图所示

![42 解](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCedq3abyJGdr6R4sftfzpcOg67wRnQACtBJrG2MQ8FZjTZmh1O3cAgEAAwIAA3kAAz0E)

这类题按照我的习惯依旧是先画出已经入队一个的状态，然后删一个，rear 指针回退一格，所以应该先做第 3 题，而不是第 2 题。

因为要充分利用空间，所以应该采用循环单链表。

![43](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCeFq3ZsU6eSeSjoOXoF9w2fEy30sywACoRJrG2MQ8FZ0sk_Xr5Dq0AEAAwIAA3cAAz0E)

```c
semaphore mutex=1;
int A[n]; // 初值均为 0
int m;
func philosopher_i(){
  while(1){
    P(mutex);
    if(m>=1 && A[i-1]==0 && A[i%n]==0){
      m-=1;
      A[i-1]=1;
      A[i%n]=1;
      break;
    }
    V(mutex);
  }
  V(mutex);
  进餐();
  P(mutex);
  m+=1;
  A[i-1]=0;
  A[i%n]=0;
  V(mutex);
}
```

![44](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCeBq3ZfKiSt7jNxNs8tNufWLw7467AACnxJrG2MQ8FZg2FqSd4z8VwEAAwIAA3cAAz0E)

解：

(1)

由题设可知，柱面（磁道）有 300 个，盘片有 10 个，扇区有 200 个。

这里的每个柱面有 10 个磁道主要是需要注意表述，虽然磁道和柱面可以相互代替这使用，但是还是得注意题设的表述。

所以，磁盘的容量为 300×10×200×512B=300000 KB

(2)

簇号分别为 100260、60005、101660、110560，分别×2，可以得到：

200520、120025、203320、221120，分别除以 2000，可以得到：

100、60、101、110（假设按照 0 号为第 1 道）

所以，按照 SSTF 算法，顺序应该是：85、100、101、110、60，按簇，也就是：

100260、101660、110560、60005

(3)

100530×2/2000=100，所以柱面号应该是 100。

100530×2-100×2000=1060。由于 1060/200=5，所以盘片号应该为 5。

1060-5×200=60，所以簇号应该为 60。

将簇号转换为物理地址是由 IO 系统的驱动程序完成的。

![45-46 图](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCeNq3Z4qwAX6tp9lDIKBseP5ihvduwACphJrG2MQ8FZxpBGemm6iqwEAAwIAA3cAAz0E)

![45](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCeRq3Z5Fj5EQhGGncNGAZ9v3ZXhKHQACpxJrG2MQ8FbOMN9evXDYHgEAAwIAA3cAAz0E)

解：

(1)

f(10)=10×f(9)=10×9×f(8)=...=10×9×8×7×6×5×4×3×2×f(1)=10×9×8×7×6×5×4×3×2×1=3628800

所以，总共调用了 10 次 f1。

return n×f1(n-1) 会递归调用 f1。

(2)

条件转移指令：

`jle f1+35h (00401035)`

一定跳转的指令：

`call f1 (00401000)`

`jmp f1+3Ah (0040103a)`

`ret`

(3)

根据第 16 行的 call 指令，第 17 行的虚拟地址应该是 160040102AH。

采用相对寻址，也就是要从 160040102AH 开始计算回退，也就是 0040,102AH-0040,1000H=0000,002AH。将  0000,002AH 按位取反并 +1，也就是 FFFF,FFD6H。

小端方式。

(4)

int 的表示范围为 -2^31-2^31-1，f(13) 的数值溢出。

将 int 改为 long long。

(5)

高 32 位不全等于第 31 位的时候，OF=1。

trap

![45-46 图](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCeNq3Z4qwAX6tp9lDIKBseP5ihvduwACphJrG2MQ8FZxpBGemm6iqwEAAwIAA3cAAz0E)

![46](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCeVq3aIvaj3USemMBwUiKwytrbD3OwACsBJrG2MQ8FbI7VsqZtDQ7gEAAwIAA3cAAz0E)

解：

页大小为 4KB，也就是 4KB=2^12B，也就是 12bit，所以页号是前 20bit。

第一条 push 指令的页号是 00401H，ret 指令页号也是 00401H，所以处于同一页。

指令 cache 有 64 行，采用 4 路组相联，也就是有 64/4=16=2^4，占 4bit 的 cache 组号。主存块号是 64B=2^6B，也就是占 6 位。

所以

后 6 位是块地址

中间 4 位为 cache 组号。

前 32-4-6=22 位是 tag。

读到第 16 行 call 指令的时候，对应的逻辑地址是 00401025H=0000,0000,0100,0000,0001,00|00,00|10,0101B。

所以处于第 0 组 cache。

![47](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCeJq3ZzgRuedsb3UvTj-vdm6xjMtFQACoxJrG2MQ8FZJZ4NCwOjC1wEAAwIAA3cAAz0E)

解：

(1)

设备 1：路由器

设备 2：以太网交换机

设备 3：以太网交换机

(2)

设备 1 的 IF1，IF2，IF3 都需要配置 IP 地址，分别为：

设备 1 IF1:192.168.1.254/30

设备 1 IF2:192.168.1.1/26

设备 1 IF3:192.168.1.65/26

(3)

NAT

(4)

H3 发送一个目的地址是 192.168.1.127 的 IP 数据报，首先辨析该数据报，127=0111,1111B。

对比子网掩码，也就是其和 H3 和 H4 属于同一个网络，所以不需要额外交付给默认网关。

由于该数据报为广播地址，所以 H3 发送 H4 肯定会收到。

## 408 2020 真题 2 刷

- 分数为 141
- 第 4 题背书错误。
- 第 25 题，中断相关的背书，这个一定要着重注意。
- 第 41 题 -3，非最优解，问题不大，但是还是得再看
- 第 44 题 -1，背书问题，乘法器
- 第 46 题 -1，二级页表的页目录表相关计算

![1](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCP5q1wr36vAFr1FIhejmMVYLlrV8oQACLRNrG8YquVbxb7BcreTxZQEAAwIAA3gAAz0E)

本题应该选 C。

这类题有计算公式，但是比起背公式，不如模拟或者数学归纳法找规律来的速度快。

采用列优先的方式，m1,1 存储在 0，m2,1 存储在 1，m2,2 存储在 2，m3，1 存储在 3，m3,3 存储在 5，m4,1 存储在 6，m4,4 存储在 9，m5,1 存储在 10，m5,5 存储在 14，m6,1 存储在 15，m6,6 存储在 20，所以 m7,2 存储在 22。

![2](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCP9q1wxGQLSlzOIs1aGkB7nHVpUJcQACLxNrG8YquVZiGdm3UbXbHwEAAwIAA3gAAz0E)

本题应该选 D。

这类题也是纯模拟，入栈序列为 a,b,c,d,e，按照题设模拟：

push：a

push：a，b

pop：a，输出 b

push：a，c

pop：a 输出 c

push：a，d

push：a，d，e

pop：a，d 输出 e

所以应该是 bce。

![3](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCQABatcMz6OjjhKb_kKjOT_Xuhu6sR0AAjETaxvGKrlWStcZ9jMzhUsBAAMCAAN4AAM9BA)

本题应该选 A。

高为 5，有 10 个结点，高为 5 也就意味着有 5 行。

假设 5 行均存满，也就是一个高为 5 的满二叉树，需要 2^5-1=31 个存储空间。

由于不能确定到这 10 个结点具体的位置，所以要考虑上述最坏情况，也就是 31。

![4](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCQFq1w0v-0bo0hN9nOKkvSSGmYe9HQACMhNrG8YquVbzU7c4gG4yigEAAwIAA3gAAz0E)

~~本题应该选 A。~~

~~属于背书题，T 的后根遍历=F 的中序遍历，也就是 A。~~

![4 订](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCTNq12RAbBCEjrmdDjeJeGoXOBMCtgAClBRrG8YquVafqweIxUYZlQEAAwIAA3gAAz0E)

树的后序遍历=二叉树的中序遍历。

本题问的是森林，森林的先序遍历=二叉树的先序遍历，森林的中序遍历=对应二叉树的中序遍历，所以可以直接求出二叉树的结构，然后求出其后序遍历如下图：

![4 订 2](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCTRq12WTjgAB-C4yiK9EQP0oslQH13UAApoUaxvGKrlWDtnSkK4DbOEBAAMCAAN5AAM9BA)

![5](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCQJq1w1Y3FWkSeNNRdXpPUyTUk62OgACNBNrG8YquVb3kJVPmDr3RAEAAwIAA3gAAz0E)

本题应该选 B。

注意本题是二叉排序树，而不是其他树。

采用纯模拟法，对于 B 构造出来的树如下图所示：

![5 解](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCQNq1w3gtAn-kNCjPoUb3XcQNzqgQwACNRNrG8YquVaP8ANX1H0n3wEAAwIAA3kAAz0E)

![6](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCQRq1w4CTZvySTVlxb05xfGLeahqxQACNhNrG8YquVYCHGAN5iP3yQEAAwIAA3gAAz0E)

本题属于背书题，应该选 B。

但是我觉得这道题得回头再来思考这是为什么。

![7](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCQVq1w4ln1hFG0aQlyX1DhwSxQYyjQACNxNrG8YquVaXEetZI88ycQEAAwIAA3gAAz0E)

本题应该选 A。

使用克鲁斯卡尔算法，也就是选择权值最小的边：

b-f，b-d，a-e。

选出前三个，就可以选出来是 A 了。

![8](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCQZq1w52wVOJzt6k-jXGwU0JPAFa4gACOBNrG8YquVZP6IVghgABMIABAAMCAAN4AAM9BA)

本题应该选 B。

对于 C，增加关键路径长度必然会延长工期。

对于 D，缩短关键活动不一定会缩短工程周期，假设有两个相同长度的关键路径且没有任何相同的边，缩短其中一条另一条依旧是关键路径。

![9](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCQdq1w7k95Wq0pZb6IYe0ZqvPFBPYQACORNrG8YquVZuF3cXj9cgEgEAAwIAA3gAAz0E)

本题应该选 C。

对于 1，堆可以视为一棵完全二叉树，因为其性质是符合完全二叉树的。

对于 2，由于上一条性质以及堆的计算方式，可以采用顺序存储的方式保存堆。

对于 3，堆并非二叉排序树，以小根堆为例，小根堆是最小的值在堆顶，而次层比其大，不符合二叉排序树中序遍历为升序序列的特点。

对于 4，大根堆的次大值一定在根的下一层，如果不在下一层，那么调整堆的时候会慢慢浮上来。

所以，1,2,4 正确，也就是 C。

![10](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCQhq1w_XGIuaWMoxBXjImzr5cu4ggAACPRNrG8YquVZ84o8tKkcHTAEAAwIAA3gAAz0E)

本题应该选 B。

一棵 4 阶 B 树每一层除了根节点之外至少含有 4/2 向上取整 -1 =1 个关键字，至多有 4-1=3 个关键字，所以模拟如下图：

![10 解](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCQlq1xFW56gMEwfNONtXo_IEXNEyuAACShNrG8YquVZNZXX8TVYprgEAAwIAA3kAAz0E)

![11](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCQpq1xFo5NoOgeABSPoyBTiEqnffFwACSxNrG8YquVZywgKz4K3-LwEAAwIAA3gAAz0E)

本题应该选 A。

对于 1，是正确的，取极端情况考虑，已经有序，直接插入排序只需要比较 n-1 次，而简单选择排序需要比较 n^2 量级次。

对于 2，直接插入排序和简单选择排序都不需要额外的空间。

对于 3，直接插入排序的移动次数通常来讲是大于简单选择排序的，因为对数组进行移动和交换的开销不同。

![12](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCQtq1xHvqfnhdKxe6NMNza_GkJPR7QACThNrG8YquVY5DAt8xZY7RgEAAwIAA3gAAz0E)

本题应该选 B。

对于 1 和 3 显然和机器字长相同。

对于 2，指令寄存器的大小=总容量/PC。或者从其他角度考虑，例如超长指令字。

对于 4，浮点寄存器则需要考虑任务。

![13](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCQxq1xI_QdWWQxWTz0JEihu1EzP2fwACTxNrG8YquVZVSLV32QyxOgEAAwIAA3gAAz0E)

本题应该选 A。

x 的机器数是 C800,0000H=1100,1000,0000,0000,0000,0000,0000,0000B。

按照 int 解释，也就是 -2^31+2^30+2^27=-16×2^27+8×2^27+2^27=-7×2^27，也就是 A。

按照 float 解释，也就是符号位为 1，阶码为 1001,0000B=128+16=127+17，所以次数应该是 17，也就是 -2^17，显然题目里没有这个选项。

这类题要注意是 int 还是 unsigned int，不要解释错了。

![14](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCQ1q1xM5yIBMrgWqRUcJys1JVfbILgACVxNrG8YquVZhTzlwlkZHmgEAAwIAA3gAAz0E)

本题应该选 D。

注意边界对齐，a 的首地址是 2020,FE00H，也就是 x1 的首地址是 2020,FE00H，x2 的首地址是 2020,FE04H。

采用小端法，x2 的 00 存储在 04，第二个 00 存储在 05，34 存储在 06，也就是 D。

![15](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCQ5q1xOy8CPUemEc5VYojKUBLxhhjwACWBNrG8YquVa6Maw_3QjvdwEAAwIAA3gAAz0E)

本体应该选 D。

显然 D 是错的，TLB 和 Cache 都是由 SRAM 存储器组成。

![16](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCQ9q1xPzxZICDCEqyaK3V6ar8NLrggACWRNrG8YquVY1WXaIoZTpmgEAAwIAA3gAAz0E)

本题应该选 A。

有 48 条指令，也就是需要 6 位存储，采用 4 种寻址方式，也就是需要 2 位存储。也就是指令总共消耗 8 位，还剩下 16-8=8。由于是直接寻址，所以寻址范围没有负数，应该选 A。

![17](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCRBq1xRadJg8mMfqB5v1AmNm87DABQACWhNrG8YquVa94ga3OUCu7QEAAwIAA3gAAz0E)

本题应该选 B。

本题问的是理想情况下，在理想情况在，显然单周期 CPU 恒定 CPI=1，基本流水线 CPU 稳定后理论值为 1，超标量流水线 CPU 的 CPI<1。

![18](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCRFq1xYeDuy3lOmOTdL5b_O657EmzwACYxNrG8YquVasqHG3xd6RiAEAAwIAA3gAAz0E)

本题应该选 A。

对于 A，trap 属于内部中断，也就是异常。异常分为故障，陷阱和终止。

对于 B 和 C 显然正确。

对于 D，接着 A 说，故障一般是返回当前指令，陷阱一般是到下一条指令。

![19](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCRJq1xgJHRvcC1WubKQHVqZCd8p_nAACbRNrG8YquVbFDgQi1BHcIAEAAwIAA3gAAz0E)

本题应该选 C。

这类题如果给了公式或者括号内的提示，那么这些是最大的，以往的经验都需要忽略。

根据公式，首先计算每秒传送次数。由于 80bit 的信息，也就是 64bit 的数据分 2 个时钟周期传送，每个时钟周期传送 2 次，可以得知在一个时钟周期内传递 2 次 16bit 的数据，也就是说每个时钟周期传送 1 次 4B 的数据。

所以 2.4G×4B=2.4G×8B=19.2GBps。

![20](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCRNq1xmpufSL9mcvGnD_PkhgiKA4WQACchNrG8YquVacIx-Nh9hMGQEAAwIAA3gAAz0E)

本题属于背书题 C。

对于 1，缺页属于内部中断，异常中的故障。

对于 2，定时器到时属于外部中断，可以理解为 RR 相关。

对于 3，网络数据包到达可以理解为 IO 相关。

![21](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCRRq1xoE8k2LDUOV2ryZfNSS7l8dcAACdRNrG8YquVY0QSdbybaouAEAAwIAA3gAAz0E)

本题应该选 B。

本题属于背书题。

对于 A，CPU 处于关中断状态下也可以响应不可屏蔽中断。

对于 B，得看是否处于开中断状态下，所以错误。

对于 C，一般来讲是对的。

对于 D，可以改变处理优先级，而不是响应优先级。响应优先级的决定因素是硬件，处理优先级的决定因素是软件。

![22](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCRVq1xp40Ip88Z1hiN5W7JyGPC_L7QACdhNrG8YquVbWk97x8Po3JwEAAwIAA3gAAz0E)

本题应该选 C。

对于 A，由于采用的是周期挪用，所以每准备好一次数据发一次总线请求（并非中断请求）

对于 B 属于背书题，如果不这么做会导致数据丢失。

对于 C，是周期挪用，所以 CPU 可以访问主存。

对于 D，属于 DMA 流程。

![23](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCRZq1xrFYywdq2Gor069KOyXR7VChQACfRNrG8YquVZD3okC7YdxVgEAAwIAA3gAAz0E)

本题应该选 B。

对于 A，显然是错误的，各个进程可以写可以读，只不过得采用类似读者写者问题或者特定的规律访问。

对于 B，系统文件打开表中只有一个 F，正确。

对于 C，用户打开表不同，例如访问权限等。

对于 D，关闭 F，得看是不是最后一个，所以错误。

![24](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCRdq1xsohbgmuhwtFMot3RlsaCM_rAACfxNrG8YquVbAqXNWmLLz9AEAAwIAA3gAAz0E)

本题应该选 A，属于背书题。

![25](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCRhq1xtEL-7NYJF3EsyQte0Td4pxagACgBNrG8YquVbSQqZI7yoTvAEAAwIAA3gAAz0E)

本题应该选 D，属于背书题。

复盘一下硬件做的事情：关中断，保存断点（PC），中断服务程序寻址，其他都是软件做的事情。

这道题给自己算错，因为背书背错了，以为中断屏蔽字是硬件做的，中断屏蔽字本身就是一个软件的东西。

![26](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCRlq1xuX4I5uiAOLDwp8yweSvD_wHQACghNrG8YquVY3XNhPxZyhvQEAAwIAA3gAAz0E)

本题应该选 D，属于背书题。

![27](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCRpq1xu9V_-m1Har34lB5NkEX14AAVUAAoMTaxvGKrlWLqn1NqySZXMBAAMCAAN4AAM9BA)

本题应该选 B。

首先计算 A 和 B 仍需数量，对于 P1 是 2,1，对于 P2 是 1,0，对于 P3 是 2,2。

然后计算剩余资源，得到序列是 1,0。

1,0 可以匹配到 P2，所以可分配资源变为 3,1，对比可以得到 P1。

分配给 P1 后，还剩下 5,4，显然可以支持 P3。

所以顺序应该是 P2，P1，P3。

![28](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCRtq1xxYEj9C_rk-DSLOF1WW6aOCJwACjBNrG8YquVaP3uADMgcI7AEAAwIAA3gAAz0E)

本题应该选 D。

对于 1，缺页率越低，显然效率越高。

对于 2，当缺页时，系统需要从磁盘调数据到内存，所以磁盘读写时间越少，效率越高。

对于 3，访问页表需要访问内存，访问内存时间越短，效率越高。

对于 4，显然。

![29](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCRxq1xzWC4Xsm62pcgY2W3zCFMqUkQACjRNrG8YquVbBRTZEWCWd-gEAAwIAA3gAAz0E)

本题应该选 B。

虚拟地址空间是独有的。

![30](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCR1q1xzvB1rNBE-6gs2eufBmcrPehAACkBNrG8YquVaJaTkW50P5_AEAAwIAA3gAAz0E)

本题应该选 D。

属于设备无关性软件方面的知识。

![31](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCR5q1x0Uu1LtzykAAVp6iji-v51vs48AApMTaxvGKrlWPcu43IiXJFsBAAMCAAN4AAM9BA)

本题应该选 B。

由于 4 字节存放索引节点，所以文件数量上限是 2^32，60B 存放文件名，所以文件名上限是 480 位里放 26 个字母的个数。

显然前者更小。

![32](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCR9q1x1tAAFBeswSviaIMsCEVeu1adMAApgTaxvGKrlWeT55NMtztLMBAAMCAAN4AAM9BA)

本题应该选 C。

属于背书题，互斥机制主要是 4 点，忙则等待，有限等待，空闲让进，让权等待，可以不实现让权等待，也就是 CPU 空转。

![33](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCSBq1x29Vtt3fXD6Qk8tvYn0fFVF1wACmhNrG8YquVY6_ldQoRLwOwEAAwIAA3gAAz0E)

本题应该选 C，看图说话。

![34](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCSFq1x3rnfqgvSFhwnaRUDzGtCnLHAACnBNrG8YquVYLvKCgSA8TjwEAAwIAA3gAAz0E)

本题应该选 B。

对于 B，虚电路只是固定的路径，但是不需要预分配太宽。

![35](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCSJq1x4SxKClCD-efxe2H8mSKKa_LAACnRNrG8YquVad16rSTIh6pgEAAwIAA3gAAz0E)

本题应该选 C。

路由器可以隔离广播域，交换机可以隔离冲突域。

也就是说，冲突域应该是 4 个，广播域应该是 2 个。

![36](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCSNq1x47R8odBkOA_3dtxez2u8elNgACnhNrG8YquVYRVVtqKlo2OAEAAwIAA3gAAz0E)

本题应该选 D。

采用停止等待协议传输数据，Td=1000B/10kbps=8000bit/10kbps=800ms。

所以，信道的利用率应该是 800/(800+800+400)=800/2000=40%。

![37](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCSdq1yCL-LGPfDvZkJAtR5yLAQsEWgACqhNrG8YquVZ1bSe-DVtnsQEAAwIAA3gAAz0E)

本题应该选 A。

本题考察的是 RTS，CTS 帧，第一个是 DIFS 间隔，后续三个都是 SIFS 间隔。

![38](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCShq1yHJ3DIzKtOFl4Wy5XRKVdIwAgACqxNrG8YquVYexK9OPjuxzQEAAwIAA3gAAz0E)

本题应该选 D。

本题问的是最长时间，最长时间也就是拥塞避免窗口小于等于 8KB 的时候。所以 8-32KB 总共消耗 32-8=24 个 RTT，也就是 48ms。

![39](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCSlq1yJjUUTg_kJiazDFWihfeq57EQACrBNrG8YquVb66KjN6XGMmgEAAwIAA3gAAz0E)

本题应该选 C。

甲在最开始建立连接的时候，TCP 连接序号是 1000，也就是说建立连接消耗一个序号，开始有数据的第一个序号是 1001。

在断开连接时，考虑的是第一个 FIN，也就是 5001，所以最后一个有数据的序号是 5000。

所以，5000-1001+1=4000。

![40](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCSpq1yMGvLzXeWYvvFHfc3u54FyvjAACrRNrG8YquVabNGgGSL31fwEAAwIAA3gAAz0E)

本题应该选 D。

对于最短时间，局域网委托本地域名服务器查询 DNS，命中缓存，查询 DNS 消耗 1RTT，获取 index 消耗 1RTT，总计 2RTT。

对于最长时间，局域网委托本地域名服务器查询 DNS，本地域名服务器委托根域名服务器查询 DNS，根域名服务器委托顶级域名服务器查询 DNS，顶级域名服务器委托权限域名服务器 1 查询 DNS，权限域名服务器查到之后直逐级返回，此时消耗 4RTT，获取 index 消耗 1RTT，总计 5RTT。

![41](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCStq1yQxexh9wbigqc8laafS4bKL2AACsBNrG8YquVbTjHbaJ7VEnwEAAwIAA3gAAz0E)

解：

(1)

1. 分别遍历 S1，S2，S3，每个元素为 a，b，c
2. 计算具体的 D
3. 如果当前的 D 小于此前最小的 D，更新
4. 遍历完 3 个数组后，返回 D

(2)

```c
int abs(int x){
    if(x<0){
        return -x;
    }
    return x;
}

int get_D(int a,int b,int c){
    return abs(a-b)+abs(b-c)+abs(c-a);
}

int solve1(int S1[],int S2[],int S3[],int n1,int n2,int n3){
    int min_D=get_D(S1[0],S2[0],S3[0]);
    int ans_a=0,ans_b=0,ans_c=0;
    for(int i=0;i<n1;i++){
        for(int j=0;j<n2;j++){
            for(int k=0;k<n3;k++){
                int curr=get_D(S1[i],S2[j],S3[k]);
                if(curr<min_D){
                    ans_a=i;
                    ans_b=j;
                    ans_c=k;
                    curr=min_D;
                }
            }
        }
    }
    printf("%d %d %d",S1[ans_a],S2[ans_b],S3[ans_c]);
    return min_D;
}
```

(3)

时间复杂度：O(n^3)

空间复杂度：O(1)

![42](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCSxq1yxI2aKtF1IhGENfS7D7ArilagAC8hNrG8YquVb82vKI9TKDTQEAAwIAA3gAAz0E)

解：

(1)

哈夫曼树。

(2)

1. 对于一个二进制串，遍历其每一个值，记指向当前值的指针 l1，指向树的指针一开始指向根节点，为 l2。
2. 如果 a=0，那么指针指向左孩子
3. 如果 a=1，那么指针指向右孩子
4. 如果当前结点为叶节点，那么解析，l2 指针返回根节点
5. l1 指针向后移动一位
6. 重复 1-5，直到 l1 为空

(3)

- 建立一棵仅包含根节点的空二叉树（左分支代表 0，右分支代表 1）
- 逐个插入判定：依次将每个字符的二进制编码串插入到二叉树中。对于每一个编码串，从根节点出发，根据编码位（0 走左分支，1 走右分支）向下检索或创建新节点：
  - 冲突情况 ①（当前编码是已有编码的前缀）：在向下检索的过程中，若途经了某个已经被标记为有效字符的节点，说明该已有字符是当前编码的前缀，不具有前缀特性，判定失败退出。
  - 冲突情况 ②（已有编码是当前编码的前缀）：当当前编码的所有位处理完毕到达终点节点时，若该终点节点已经被标记过字符，或者该节点已经存在子分支（即该节点是非叶子节点），说明当前编码是已有其他编码的前缀，不具有前缀特性，判定失败退出。
  - 无冲突：若未发生上述冲突，则将当前终点节点标记为该字符（作为叶子节点保存）。
- 判定成功：若所有字符的编码均能成功插入且未触发上述任何冲突，则该字符集的编码具有前缀特性。

用构造的方法来判断更好，而不是采用比对前缀的方法。

- 存储与字典序排序：将字符集中所有字符的二进制编码存入一个字符串数组中，并将该数组按字典序从小到大进行排序。按字典序排序后，若存在某个编码是另一个编码的前缀，则较短的前缀编码在数组中必然紧邻排在较长编码的前面。
- 逐对相邻比对判定：遍历排序后的字符串数组，依次比较每一对相邻的编码字符串 str[i] 与 str[i+1]：
  - 冲突情况：若 str[i] 的长度小于等于 str[i+1] 的长度，且 str[i+1] 的前 len(str[i]) 位字符与 str[i] 完全相同，说明 str[i] 是 str[i+1] 的前缀，破坏了前缀特性，判定失败退出。
  - 无冲突：若当前相邻的一对编码不满足前缀关系，则指针后移，继续检查下一对相邻编码。
- 判定成功：若遍历至数组末尾，所有的相邻元素均未发生前缀冲突，则该字符集的编码具有前缀特性。

![43](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCS1q1y_4MAxZQP2KpfyKJ2NtFcg8MQACAxRrG8YquVa93qgwsm0SUQEAAwIAA3gAAz0E)

解：

(1)

乘法可以通过加减法和移位模拟实现。

(2)

判断循环是否结束；

~~判断是否 +1；~~

订：判断是否加法。

判断是否应该移位。

(3)

没有乘法指令的时候执行时间最长，有乘法阵列器的时候执行时间最短。

对于没有乘法指令的情况，需要通过多个指令模拟，一般来讲需要多个指令周期。

对于使用 ALU 和移位器的情况，一般只需要一条指令即可执行完毕，时间上大约是 1 条指令。

对于乘法阵列器只需要一个流水段就可以执行完毕，可以理解为一个时钟周期内。

(4)

x=0111,1111,1111,1111,1111,1111,1111,1111B=7FFF,FFFFH.

均为：0000,0000,FFFF,FFFEH。

umul 未溢出，imul 溢出。

高 n 位均为 0 则不发生。

![44](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCS5q1zANXtg8js7epUZbZdA8Vg6YtwACBBRrG8YquVZeUkXdzO5NpgEAAwIAA3gAAz0E)

解：

(1)

数据区容量为 32KB，也就意味着总共 32KB/64B=2^9 个 cache 行。由于采用 8 路组相联，也就是总共 2^9/8=64 组，对应 6 位。

所以，tag 号应该是 32-6-6=20 位。

LRU 应该占 3 位。

没有修改位。

(2)

主存地址位 0080,00C0H，显然是边界对齐的，所以只需要考虑一个主存块能装多少个 int 型数据。

一个主存块可以存 64/4=16 个 int 型数据，所以应该缺失 1024➗16=64 次。

(3)

1. 硬件将 0001,0003H 解释为 0000,0000,0000,0001,0000｜,0000,00｜00,0011B，并由于 2 进制属性，自动被切分为 tag 号：00010H，组号为 00H，块内偏移量为 03H。
2. CPU 根据地址中间 6 位组号 000000B 定位到指令 Cache 的第 0 组，并行比较第 0 组的 tag 号有没有 00010H
3. 如果有且有效位为 1 且 tag 匹配，那么命中 cache，根据偏移量选取正确的数，更新 LRU 位
4. 如果没有，那么 cache 缺失，CPU 暂停当前指令执行，向主存发出读请求，主存块起始地址为 0001 0000H
5. 从主存中读取包含该指令的整个主存块，将该 64B 主存块写入指令 Cache 第 0 组中的任意一个空闲行（如果有的话），将该行的有效位置为 1，Tag 设为 00010H；如果没有空闲行，那么根据 LRU 规则将第 0 组的最不常用行替换掉，并将该行的有效位置为 1，Tag 设为 00010H
6. 回到当前指令重新读取，CPU 重新执行访问 cache 的过程，此次命中，并根据偏移量选取数据，更新 LRU 位

![45](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCS9q1zA524-XEMi7QUKgPs6lc6qexQACBxRrG8YquVacxlFiSCKFcwEAAwIAA3gAAz0E)

解：

```c
semaphore S1=0;
semaphore S2=0;
semaphore S3=0;
semaphore S4=0;

cobegin
  process A(){
    执行 A;
    V(S1);
  }
  process B(){
    执行 B;
    V(S2);
  }
  process C(){
    P(S1);
    P(S2);
    执行 C;
    V(S3);
  }
  process D(){
    执行 D;
    V(S4);
  }
  process E(){
    P(S3);
    P(S4);
    执行 E;
  }
coend
```

![46](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCTBq1zBNFGf979IWmDY21rwqkRXAIAACCRRrG8YquVbW_K9UU-r8IgEAAwIAA3gAAz0E)

解：

(1)

`a[0][0]` 的虚拟地址是 1080,0000H。由于 1024×4B=2^12B=1,0000,0000,0000B=0000,1000H。

所以，`a[1][0]` 的虚拟地址是 1080,1000H，`a[1][2]` 的虚拟地址是 1080,1008H。

由于 1080,1008H=0001,0000,10｜00,0000,0001｜,0000,0000,1000B，所以页目录号为 00,0100,0010=042H，页号为 001H。

由于页表项大小为 4B，页目录起始地址为 0020,1000H，第 42H 个页表项也就是 0020,1000H+0000,0042H×4B=0020,1000H+0001,0000,1000H=0020,1000H+0000,0108H=0020,1108H

页目录项中放的页框号为 00301H，~~所以页表对应的页表项物理地址应该是 0030,1008H。~~

订：这个上次也错了，不用看页内偏移量。页框号为 00301H，也就是页物理地址应该是 0030,1000H。又由于原始的页号是 1，所以应该对应的是 0030,1000H+0000,0004H=0030,1004H。

(2)

数组 a 在虚拟地址空间所占区域必须连续；

数组 a 在物理地址空间所占区域不一定连续。

(3)

按行遍历局部性更好。

![47](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCTJq1zD0ijfHSUH-8HFc-m6Y8pW6swACCxRrG8YquVax8yFfQtyuQAEAAwIAA3gAAz0E)

解：

(1)

在 R2 路由器配置如下。

需要配置 NAT 表。

外网 IP 地址：203.10.2.2

外网端口号：80

内网 IP 地址：192.168.1.2

内网端口号：80

R1 路由器可以通过动态学习。

(2)

H2 发送 P 的源 IP 地址是 192.168.1.2，目的地职是 203.10.2.2

经过 R3 转发后，源 IP 地址是 203.10.2.6，目的地址是 203.10.2.2

经 R2 转发后，源 IP 地址是 203.10.2.6，目的地址是 192.168.1.2

## 408 2021 真题 2 刷

- 分数为：148
- 第 43 题 -1，主存寻址空间大小相关。
- 第 46 题 -1，背书错误，扇区划分是在物理格式化的问题。

![1](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCTVq2E-yA5BQfn19T4MGCIJW3bg4ZQACARNrG89ByVZpPwVTrb7ccwEAAwIAA3gAAz0E)

本题应该选 D。

p 是尾指针，如果删除的不是唯一的一个元素，那么根本没有 p 的事情。

只有在删除唯一一个元素的时候，需要把 p 指向头节点。

![2](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCTZq2FBoWeJMeULoONztoOodIFtqEgACBBNrG89ByVb-D0fkFF8FfQEAAwIAA3gAAz0E)

本题应该选 D。

受限队列，本题考察的两端入队 1 端出队。

采用模拟。

对于 A，右侧入队 1,2，左侧入队 3,4,5。

对于 B，右侧入队 1,2，左侧入队 3，右侧入队 4，左侧入队 5

对于 C，左侧入队 1,2，右侧入队 3，错车入队 4，右侧入队 5。

对于 D，左侧入队 1，发现无法入队 2。

![3](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCTdq2FEQKjc7GQ4jXrOoYYRqmOeGUwACBRNrG89ByVbNwS6CJaxQ0AEAAwIAA3gAAz0E)

本题应该选 B。

按行优先的方式存储，由于 0,0 存储地址是 100，33 存储地址是 220，可得 3,0 存储地址是 217。所以，一行是 217-100=117，117/3=39，一行有 39 个元素。

所以，5,0 的地址应该是 217+39×2=295，5,5 的地址应该是 295+5=300。

![4](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCThq2FGmP3Zxe42L5mM1nEPNrVgf9gACBhNrG89ByVa0zacieqkjuQEAAwIAA3gAAz0E)

本题应该选 C。

按照题目可以构造出 T 的结构如下图：

![4 解](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCTlq2FJL6bXdsyHtSpupT079X3PpngACCBNrG89ByVYvQjIy7uZK9QEAAwIAA3cAAz0E)

根据图可知 F 树的个数是 3 个。

![5](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCTxq2FZjR4bRkpaKBXIWLWCsg74LKwACHhNrG89ByVbnjWhr7ueaRgEAAwIAA3gAAz0E)

本题应该选 B。

根据题设构造哈夫曼树即可，如下：

![5 解](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCT1q2Fq8KKR7gWoxT6BNkLMDnuGHhQACQxNrG89ByVaDCiBQV8taAAEBAAMCAAN5AAM9BA)

![6](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCTpq2FMQHePp6PYZND27DK-05bIqEQACDRNrG89ByVY7r6PhczLglgEAAwIAA3gAAz0E)

本题应该选 D。

如下图所示，插入 23 后，会导致 20 不平衡。很显然是右孩子的左子树导致的不平衡，所以采用 RL 操作。

![6 解](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCTtq2FY64Q07kHQ8QsrS4leOq5uuGwACHRNrG89ByVZfPzTwn218LwEAAwIAA3kAAz0E)

![7](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCT5q2FrQoXVJWOp1AVnWsgABu_kgfuUAAkQTaxvPQclWLmLazbGfo2MBAAMCAAN4AAM9BA)

本题应该选 A。

采用模拟法，显然入度为 0 的结点只有 A，所以开始是 A，然后只能选 B，然后只能选 C，然后只能选 D，然后只能选 E，然后只能选 F。

所以拓扑排序只有 1 条。

![8](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCT9q2Fsy65G6HBzEJCsC3DMdXFHXdwACRRNrG89ByVZAsudonV4q2AEAAwIAA3gAAz0E)

本题应该选 C。

对于迪杰斯特拉算法，本题的要求是起点为 1。

所以对于 1，一开始是已经好了，is 数组打✅，然后先看最短的路径，1 出去的路径有 1-5,1-3,1-2，也就是 1 到 2,1 到 3，1 到 5 的最短距离分别为 26,3,6，显然可以确定 1-3 为确定的路径。

经由 3 出发，可以到 2，所以可以更新到 2 的最短路径是 25，然后应该选择 1-5 当最短的边，所以现在确定了结点 1、3 和 5。

从结点 5 走，可以到 2,3,4，显然可以更新到 2 的路径为 21，到 3 的路径依旧为 3，到 4 的路径变更为 14，到 5 的路径依旧为 6。此时选取第二天边结束，准备选取第 3 条边。

所以也就是 C。

![9](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCUBq2FtD8eWE8FcXRue26SwGepteogACRhNrG89ByVYqCg8yRmf-2gEAAwIAA3gAAz0E)

本题应该选 A。

高度为 3 的 3 阶 B 树，对于 3 阶 B 树，一个结点最多有 2 个关键字，至少有 1 个关键字

由于第二程有 4 个关键字，又由于每一层都必须是满的，所以只能如下图所示：

![9 解](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCUFq2Fwl8_uGw1jJen7QqJE6ubeSbwACSxNrG89ByVZDKjte0k9eoQEAAwIAA3kAAz0E)

![10](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCUJq2FxS9zckre_tynjCBZ_xPAia5wACTBNrG89ByVaDelfrnY_i2wEAAwIAA3gAAz0E)

本题应该选 C。

采用低位优先，也就是第一趟排序后应该是：151,301,372,892,93,43,485,946,146,236,327,9。所以 372 之前应该是 301，之后应该是 892。

![11](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCUNq2Fzl-id_W6VobTC1qrmOlRvwlQACUBNrG89ByVaCC5Y26MGj4AEAAwIAA3gAAz0E)

本题应该选 B。

采用纯模拟法如下，注意堆应该是一棵完全二叉树。

![11 解](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCURq2F2HC1b0ynD-L4w43tU_JUnJqQACVBNrG89ByVZoG5Hz6tEN4AEAAwIAA3kAAz0E)

![12](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCUVq2F2aKgqblTYj6sP5Y5GYqQPJGAACVRNrG89ByVZ4PbqiYWzttQEAAwIAA3gAAz0E)

本题应该选 D。

P=10^15，而千万亿=10^15，所以 B 和 C 本质是一个意思。亿亿是 10^16。

![13](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCUZq2F4Px91rQbuOxNWa_nD48XPa9QACWhNrG89ByVZjUoY3PFhbMgEAAwIAA3gAAz0E)

本题应该选 D。

采用纯模拟法，如果是无符号数，显然 `z<y<x`，题设没有这个选项。

如果是有符号数，那么显然 z 是最大的，因为 z 是正数。对于 x 和 y，由于 x 更接近 -1，所以 x 更大。

![14](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCUdq2GACKoBGCVvmqkRiX4ou3zoxUQACYhNrG89ByVZcbO6ZfVcV5QEAAwIAA3gAAz0E)

本题应该选 A，显然如此。

![15](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCUhq2GCAjt2CQzqgT_vPyhj9A5VtiAACZRNrG89ByVYwOZ7IGjS-QAEAAwIAA3gAAz0E)

本题应该选 C。

这类题也是经典题，先考虑位扩展，显然位扩展应该从 8 位扩展到 32 位，所以也就是位扩展需要 4。

然后考虑字扩展，RAM 区域为 00,0000H-3F,FFFFH，也就是 0011,1111,1111,1111,1111,1111B，对应 2^22 个字。

所以 2^22/512K=2^22/2^19=8。

所以也就是需要 4×8=32 个芯片。

![16](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCUlq2GHVsLzyd9AjrRohSt16F8fdlgACdRNrG89ByVasyKwUomWCwgEAAwIAA3gAAz0E)

本题应该选 A。

Cache 数据区大小为 32KB，主存块大小为 32B，采用直接映射的方式，也就是需要 32KB/32B=1K=1024，也就是需要 10 位的 cache 位，也就意味着 tag 位是 32-10-5=17 位。

由于采用回写的策略，所以需要 1 位的脏位。

cache 自带 1 位的有效位，所以总共需要 17+1+1+32×8=275。

![17](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCUpq2GJl7a2AeUwAAdPH2LsVi3axkTIAAnYTaxvPQclWRFxPEXJ7BxMBAAMCAAN4AAM9BA)

本题应该选 D，属于背书题。

对于 1，指令寄存器也就是 IR，程序员不可见。

对于 2，这个是在 CPU 微程序里的，程序员也不可见。

对于 3，可以理解为某些程序必须得基于寄存器偏移。

对于 4，状态/标志寄存器对程序员半透明。

![18](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCUtq2GLCHtAR0DMHQir588GQGZxiMwACdxNrG89ByVa2oKKLprkUswEAAwIAA3gAAz0E)

本题应该选 C。

对于 CPU 内部的组织，可以理解为控制通路和数据通路。控制通路主要是 CU，数据通路主要是 ALU 相关。

根据这个，显然可以得知数据通路包含 abcd 涉及到的所有原件。

对于 C，如果没有异常检测的电路，那么就不可能检测出来异常，例如计算越界等。

![19](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCUxq2GQ0wEefyZXel-Nbk94EiqEz1wACehNrG89ByVZSj52p7Aor0wEAAwIAA3gAAz0E)

本题应该选 C。

对于 C，如果采用突发传送，那么一次握手的过程中不可能只传输一位的数据。

对于 A，总线指的是两个或多个部件之间交换数据的介质，总的来讲，是交换数据的。

对于 B，时钟频率不等于工作频率的意思是工作频率可以很慢，可以多个时钟频率过去了才执行一次设备。

对于 D 是突发的概念。

![20](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCU1q2GTn0KWND04p2F_v-W8lwfK31QACfBNrG89ByVaOjwFgjn178QEAAwIAA3gAAz0E)

本题应该选 A。磁盘驱动器的意思就等同于磁盘。

![21](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCU5q2GUFBdASIneCWtf0GRREUHaQVQACfRNrG89ByVZcfOZlbl1e6wEAAwIAA3gAAz0E)

本题应该选 B。

本题实质性考察的是外部中断和内部中断的分类。

对于 A，系统调用属于外部中断，需要到下一条指令执行。

对于 B，缺页属于内部中断异常的故障，需要回到当前指令重新执行。

对于 C，DMA 传送结束属于外部中断。

对于 D，打印机缺纸属于外部中断。

![22](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCU9q2GWaX7nE9NC7dG4DY8s0IGQKNgACfhNrG89ByVaQuiE5Z_O1pwEAAwIAA3gAAz0E)

本题应该选 A。

对于 A，CPU 响应和检测中断看的是是否处于开中断状态在，和用户态内核态无关。

对于 B，CPU 只有在检测到响应中断后才能进入响应周期，这句话是对的。

对于 C，进入中断响应周期后，操作系统需要改为开中断的状态，以便别人来打断。

对于 D，CPU 检测到中断请求信号，意味着中断屏蔽字对当前的屏蔽处于 0 位，也就是不屏蔽其打断。

![23](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCVBq2GZa5zwFZaUl4U0ZLwfRT8I0MwACgRNrG89ByVb5wRsYkfYaMAEAAwIAA3gAAz0E)

本题应该选 B。

对于 A，trap 指令是在传送完必要的参数后，用户程序主动发起系统调用。

对于 B，IO 指令只能在内核态执行。

对于 C，数据传送指令可以解释为两类，一种是通过 IO 操作把磁盘的数据调入内存，还有一种是在通用寄存器内相互操作（当然还有非常多），有些在内核态，有些在用户态。

对于 D，设置断点指令也是有一部分在内核态，有一部分在用户态。对于在用户态的，可以理解为编程时打断点。对于内核态，可以理解为内核开发者调试操作系统内核。

![24](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCVFq2GdmT-mQ5hU34Dm7OQABFB2gIAcAAoQTaxvPQclWDZK8YC1Zr24BAAMCAAN4AAM9BA)

本题应该选 B。

对于 1 和 2 显然是正确的，对于 3 的意思是说把进程从就绪态变成执行态，这显然是错误的。

![25](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCVJq2Geh-MRV5VE38ij14xizcOpFYgAChRNrG89ByVb0G4mIW4iq4QEAAwIAA3gAAz0E)

本题应该选 C。

采用排除法，RR 肯定是不需要进程阻塞队列的，所以只剩下 A 和 C，而时钟信息应该存储在进程控制快内。

综上应该选 C。

![26](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCVNq2GgPzrAhS9EIaHOrx_rWw1TK8gAChhNrG89ByVZBJt2mz5Q5CwEAAwIAA3gAAz0E)

本题应该选 C。

对用户进程的磁道号先进行排序，也就是 176,182,184,187,199，一开始在 184，采用最短寻道的方式，也就是：

184 到 182，总共是 2 个，182 距离 176 是 182-176=6，182 距离 187 是 187-182=5，所以下一步应该是 182 到 187，总共是 5 个。187 到 199 应该是 199-187=12 个，187 到 176 是 187-176=11 个，所以下一步应该是 187 到 176，总共是 11 个。最后只剩下一个了，也就是 176 到 199，总共是 199-176=23。

加在一起，也就是：2+5+11+23=41。

![27](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCVRq2Gkk8JdEUzOdhHj5pduOz37LRAAChxNrG89ByVYPN7QTJrQQ3AEAAwIAA3gAAz0E)

本题应该选 D。

对于 1，中断处理结束可以理解为 IO 结束，IO 结束意味着从阻塞态变成就绪态。

对于 2，进程阻塞意味着有进程从运行态变成阻塞态。

对于 3，进程执行结束意味着有进程从执行态变成终止态。

对于 4，进程的时间片用完意味着有进程从运行态变成了就绪态。

![28](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCVVq2GmtfRYfzgAB38gYpKc-RemlvLAAAooTaxvPQclWjnUUl7xFBWABAAMCAAN4AAM9BA)

本题应该选 C。

由于分配了两个固定页框，采用 clock 算法，也就是说应该淘汰页号为 3，然后把页框 60H 分配给页号 02。

所以地址转换之后应该是 C。

![29](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCVZq2GtwdDKpz4cH3d6OuGE0MAIl3wACkxNrG89ByVYvBn-Vw_QdhAEAAwIAA3gAAz0E)

本题应该选 B，属于背书问题。

![30](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCVdq2G1p1c2hweTSbL0av5es_zD28wACnRNrG89ByVZRw1TAxmCn5AEAAwIAA3gAAz0E)

本题应该选 A。

属于常识题？以及硬链接软连接。file1 的快捷方式可以理解为软连接。

![31](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCVlq2G4er3soCDmxNYwcXQwXQVHyzgACoBNrG89ByVZBvQnmgmlDhAEAAwIAA3gAAz0E)

本题应该选 C。

每个进程平均需要某类临界资源 2 个，也就是说 n 个进程每个人握有一个资源的时候，也就是总计 n 个资源的时候，会导致死锁，所以只需要 n+1 即可。

![32](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCVpq2G8Jqvc2U1wZpR0M8iicf9ojuAACpBNrG89ByVaoWJW_g9nSTQEAAwIAA3gAAz0E)

本题应该选 C。

需要做概念辨析，系统调用指的是用户进程请求操作系统做事情，而不是操作系统自己做事情。

意思也就是说，页置换和进程调度都是操作系统自己做的事情。

而创建新进程是用户要求操作系统做的事情。

生成随机数属于库函数。

![33](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCVtq2G-BFU4Yt7w0TOmIYqJHklaDjgACphNrG89ByVYH4ELN-QQAAYkBAAMCAAN4AAM9BA)

本题应该选 B。

对于 TCP/IP 参考模型中，从下到上应该是网络接口层，网络层，传输层，应用层。传输层的下一层是网络层，网络层的作用是路由选择。

![34](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCVxq2HEGKAy8Yfij08tLhjYuUebGugACqxNrG89ByVazf4yderBTewEAAwIAA3gAAz0E)

本题应该选 A

本题是差分曼彻斯特编码，也就是在边缘跳变的时候才换数。

边缘跳变代表 0，边缘不跳变代表 1，也就是 0.1.1.1.0.0.1 第一个数未知。对比可得应该选 A。

![35](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCV1q2HHuCESWsE3n9szxR6tQEbPoJAACrRNrG89ByVYq5nhKeMq_YAEAAwIAA3gAAz0E)

本题应该选 B。

这类题应该采用类似哈夫曼树的思想。

只考虑最后 8 bit，给定题目也就是 10｜00,0000B，号为 1,0，所以可以提前绘制出其树的结构，可以得出：0,10,11 一定存在，且子网掩码分别为 25,26,26，根据这个例子，A 和 C 必然是对的。

考虑另一种情况，10｜00,0000B，但是前 25 位是给定的，所以可以得到 0 是单独的，也就是说，可以得到：10,110,111，所以可以得到 D 是对的。

综上所述，B 是错误的。

![36](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCV5q2HJNDQv4KVKu_RyiGP1v4L2_QAACrhNrG89ByVYwQNA1owe7HgEAAwIAA3gAAz0E)

本题应该选 B。

第二个分片的长度为 1560-776=784。784-776=8。

所以，第二个分片长度应该是 796，并且后续还有分片。

![37](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCV9q2HJpUAgRXvhbinshBfNc9we4twACrxNrG89ByVbbRf8GT5BRtQEAAwIAA3gAAz0E)

本题应该选 D。

逐个比对即可，A 加第一列得出来应该是：9,20,32,44，B 加第二列应该是...以此类推，然后选最短的，也就是 D。

![38](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCWBq2HJ3imaNjRe2VxlbqNYgifq6SwACsBNrG89ByVYLUIiVoZl0FgEAAwIAA3gAAz0E)

本题应该选 B。

客户端发送第一个 fin 之后，进入 finwait1，服务端收到后发送 ack，收到 ack 后，客户端进入 finwait2 状态，等待服务端发剩下的数据。服务端发完剩下的数据之后，给客户端发 fin，然后进入 closewait 状态，客户端收到 fin 然后发 ack，进入 timewait 状态。

![39](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCWFq2HKGN43j3uQpLLFvzv89Xq6m9gACsRNrG89ByVa-SzJYQVoO9wEAAwIAA3gAAz0E)

本题应该选 D。

一个 UDP 首部是 8B，TCP 首部是 20B。12/20=0.6，12/(12+20)=0.375。

![40](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCWJq2HKaCEsiBlie4JncQ-h8XBp0jwACshNrG89ByVZfJujhXtEHPwEAAwIAA3gAAz0E)

本题应该选 C。

甲在 t0 发送一个 seq 是 501，200B 的数据，并在 t1 收到一个 ack。

也就是说，这个并不是序号 501-700 的 ack，而接收窗口是 500，也就是甲可以发送 501-1000 的数据，但已经发了 501-700，所以真正还可以发送的是 701-1000。

![41](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCWNq2HKsGOKD1YX_SFSljFA9tfy6FgACsxNrG89ByVasQF1SsDOWBgEAAwIAA3gAAz0E)

解：

(1)

1. 设置一个变量 cnt 记录度为奇数的点的个数
2. 按照行遍历数组，计算出每一行的度
3. 如果度为奇数，那么 cnt+1
4. 重复上述过程，直到遍历完图
5. 判断 cnt，如果 cnt 为 2 或者为 1，那么返回 1，否则返回 0。

(2)

```c++
int IsExistEL(MGragh G){
    int cnt=0;
    for(int i=0;i<MAXV;i++){
        int curr_sum=0;
        for(int j=0;j<MAXV;j++){
            curr_sum+=G.Edge[i][j];
        }
        if(curr_sum%2!=0){
            cnt+=1;
        }
    }
    if(cnt==0||cnt==2){
        return 1;
    }
    return 0;
}
```

(3)

时间复杂度：O(n^2)

空间复杂度：O(1)

![42](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCWRq2HS9vIleFcl3Cqcn-muQL5XUuAACvBNrG89ByVbmVN8DbEzfiQEAAwIAA3gAAz0E)

解：

(1)

-10,10,11,19,25,25

由于这是一个排序算法，所以不需要考虑这个算法的具体执行过程。

(2)

n(n-1)/2

(3)

不是稳定的，因为

只需要将比较语句 `if(a[i]<a[j])` 改为 `if(a[i]<=a[j])`

![43](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCWVq2HZiz4PDV9ijo_j0FzAKSq_asgACwRNrG89ByVb_ESg_vqDRCQEAAwIAA3gAAz0E)

解：

(1)

ALU 宽度为 16 位，因为字长为 16 位。

~~可寻址主存大小为 2^20✖️2B=2^21B=2MB。~~

订：按字节编址，所以就是按照 B 来算。CPU 一次可以拿 2B，也可以拿 1B。按字编址这道题是 2MB，PC 至少 19 位，不过由于对齐一般而言也是取 20 位。

指令寄存器为 16 位。

MAR 为 20 位。

MDR 为 8 位。

(2)

R 型最多定义 16 个操作。

I 和 J 总共可以定义 2^6-1=63 个操作。

通用寄存器最多有 4 个。

(3)

01B2H=0000,0001,1011,0010B=000000 01 10 11 0010，由于 `R[rd]<-R[rs] op R[rt]`，本题 rd 是 11，rs 是 01，rt 是 10，所以本题应该是 `R[3]<-R[1]-R[2]`。

分析 01B2H，也就是 `R[3]<-R[1]-R[2]`，所以由 B052H-0008H=B052H+FFF8H=B04AH，可得：R1 内为 B052H，R2 内为 0008H，R3 内为 B04AH，没发生溢出。

分析 01B3H，也就是 `R[3]<-R[1]*R[2]`。所以由 B052H\*0008H，也就是前者算术左移。B052H=1011,0000,0101,0010B<<3。由于移出的三位为 101，不全为 1，所以发生溢出，且结果为 1000,0010,1001,0000=8290H，可得：R1 内为 B052H，R2 内为 0008H，R3 内为 8290H。

(4)

符号扩展。

(5)

J 型。

![44](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCWZq2HZzdVk1U2cuXuCCJTwhRAlg_wACwhNrG89ByVajrsH4q9P_3QEAAwIAA3gAAz0E)

解：

(1)

虚拟地址为 30 位，页大小为 4KB=2^12B，也就是页内地址是 12 位，所以虚页号应该是前 30-12=18 位，页内地址是低 12 位。

(2)

由于采用 2 路组相联，共 8 组，所以需要 3bit 来存储 TLB 组号信息，也就是高 18-3=15 位为 TLB 标记，接下来 3 位是 TLB 组号。

(3)

TLB 初始为空，首先计算其模 8 后的值。

10,12,16,7,26,4,12,20，模 8 后对应：

2,4,0,7,2,4,4,4.

显然，只有 12,4,12,20 放进去的时候有可能导致 TLB 表项被替换。

进行模拟，12 放进去占第 4 组的 0 号位，LRU 位为 0，4 放进去占第 4 组的 1 号位，LRU 位更新为 1,0。访问 12，LRU 位更新为 0,1，所以访问 20 时，4 号会被淘汰。

(4)

2 位。

这类题属于非常常规的题目，我觉得一分都不能丢。

![45](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCWdq2HaEOIiAaAdehwqm7tJbrktaYgACwxNrG89ByVYBXaR2kUz9GwEAAwIAA3gAAz0E)

注：本题印刷错误，while 是一个大循环，而不是直接就结束了。也就是说，方法 2 的分号得去掉。

解：

(1)

多个进程需要对同一个信号量进行访问，所以序号互斥进行。

(2)

方法 1 错误，方法 2 正确。

方法 1 在 `while(S<=0)` 处死等，如果此时 s≤0，那么别的用户进程无法申请中断使 S+1。

(3)

不能。

开关中断指令需要在内核区运行，用户态不能运行该指令。

![46](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCWhq2HaWtnUfcX7Z6-_yCnKmXS8rXgACxBNrG89ByVasMigCiay19QEAAwIAA3gAAz0E)

解：

(1)

ROM 中的引导程序、磁盘引导程序、分区引导程序、操作系统初始化程序。

(2)

物理格式化、分区、逻辑格式化、操作系统的安装

(3)

~~磁盘扇区划分是在分区完成的~~，文件根目录系统建立是在逻辑格式化完成的。

订：磁盘扇区划分是在物理格式化中完成的。

这一整道题属于纯背书的题目。

![47](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCWlq2Ham023k0m6Gaawv5mhW0HKA6AACxRNrG89ByVYlf2rJCvcO2gEAAwIAA3gAAz0E)

解：

(1)

DNS。

从应用层到传输层，通过 UDP 协议。

从传输层到网络层，通过 IP 协议。

从网络层到数据链路层：通过 CSMD/CD 协议封装。

(2)

<00-11-22-33-44-cc, 4>

<00-11-22-33-44-bb, 1>

<00-11-22-33-44-aa, 2>

(3)

分析全流程，最开始的时候 H1 要向本地域名服务器申请 IP，所以 H1 想要向本地域名服务器发送帧，然而 H1 不知道本地域名服务器的 mac 地址，H1 使用 ARP 协议进行探测，源 mac 地址是自己，目的 mac 地址是 ff-ff-ff-ff-ff-ff，交换机 S 收到后，先登记此条记录，然后向除了 4 这条的所有转发，此时 H2 也收到了。

本地 DNS 服务器向 H1 单播发送 IP 地址。

此后 H1 发送 http 请求，然而 H1 不知道 R 的 mac 地址，所以使用 ARP 协议请求，H2 收到了该帧，R 单播回应。

综上所述，至少需要接收 2 个帧，都是 ARP 请求帧，目的 mac 地址是 ff-ff-ff-ff-ff-ff。

## 408 2022 真题 2 刷

- 分数为：146
- 第 13 题低级错误，1 刷也错，非常低级，32 位补码的范围，一定要看清楚数字
- 第 43 题 -1，没写 read
- 第 44 题 -1，双面盘片没乘 2

![1](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCZlq2xLVhxJ1bP_GrbW46qWiIxVEZQACcxFrG8ST2VbV8Tj7vCtswAEAAwIAA3kAAz0E)

本题应该选 B。

记总共运行 t 次，也就是 1+2+...+√t，最后大致是 t。

所以，本题应该 B。

![2](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCZpq2xUKyp6FEbSH95MyZgucXgu92QACdBFrG8ST2VYb5D52Q14AAbYBAAMCAAN5AAM9BA)

本题应该选 D。

这类题应该采用模拟法，也就是：

对于 A，假设入栈队列是 a,b,c，那么出栈序列不可能是 c,a,b，可以判定，所以 A 的表示错误。

对于 B，同样的，假设出栈序列是 c,a,b，那么入栈队列不可能是 a,b,c，所以 B 的表述错误。

对于 C，in 假设为 a,b,c，每个元素一旦入栈就出栈，所以 out 可能和 in 相同，本选项描述错误。

对于 D，in 是 ST 的入栈队列，假设为 a,b,c，那么栈底到栈顶也就是 a,b,c，先全部入栈然后再全部出栈，则可能为倒序，所以 D 是对的。

![3](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCZtq2xlI2xkVxpZlzHYXbX2R5hxa_gACghFrG8ST2VbtyNAfKVifxgEAAwIAA3kAAz0E)

本题应该选 B。

这类题应该采用模拟法，中序遍历 p 在 q 前且 p 和 q 相邻。

首先分析比较简单的情况，也就是 p 是 q 的左孩子，或者 q 是 p 的右孩子。根据这个论断，那么 1 和 2 是正确的。

接下来考虑二叉排序树，也就是 a 为根，b 为 a 的左孩子，c 为 b 的右孩子，那么是符合 4 这种情况的（当然反过来，p 是 q 双亲的双亲也可以成立）

![4](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCZxq2xwTsW-m9C7AAqybYSBWfWpT1wACkhFrG8ST2VY2kWJPSAx16gEAAwIAA3kAAz0E)

本题应该选 C。

三叉数 244 个结点，本题问的是至少，所以应该尽可能的填满。由 1+3+...+3^(h-1)=(3^h-1)/2。

代入公式，$\frac{3^h-1}{2} \ge 244$，也就是 $3^h \ge 489$，也就是 $h \ge 5$ 多，所以 $h$ 最小是 6。

![5](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCZ1q2xz0i2MqTXZdVp0XZ3sNYX1qRQAClBFrG8ST2VafEyg8ZPvwygEAAwIAA3kAAz0E)

本题应该选 D。

注意这道题问的是正确的是。

对于 A，结点数后者一般小于前者，因为前者有大量的中间废结点。

对于 B，T1 的高度一般是小于 T2 的。

对于 C，由于是定长的，所以一定是相同的层。

对于 D，频次不同一个层这是显然的。这道题一刷的时候我想成频次相同也可以一个层，但是这句话的正确性并不影响 D 本身是对的。

![6](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCZ5q2x7bFlu3qOsW9Q3tFvXv4YzijAACmhFrG8ST2Va3i1wWp8WP6QEAAwIAA3gAAz0E)

本题应该选 D。

对于 A，意思是定点数大于边那么 G 一定连通。考虑顶点数为 4，边为 1 的情况，显然不是连通的。

对于 B，意思是顶点数小于边那么 G 一定连通。考虑顶点为 5，边为 6 的情况，4 个顶点最大是 6 条边，那么最后一个是单独的，显然不连通。

对于 C，意思是顶点数等于边 -1 一定不连通。可以用二叉树反驳。

对于 D，意思是顶点数大于边 +1，那么一定不连通。这句话是正确的。顶点数=边 -1 的时候才有机会连通。

![7](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCZ9q2x_cmyCZtlK6uJYPZ5reoE3wIgACnBFrG8ST2Vamfs79u1QyPAEAAwIAA3kAAz0E)

本题应该选 B。

如下图所示：

![7 解](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCehq3bvN-L6ARcZKjUYQORA_LQnqPAAC0xJrG2MQ8FalVZnGI5I5BwEAAwIAA3kAAz0E)

注意这道题问的是时间余量，时间余量=一个活动的最晚开始时间 - 最早开始时间，最晚开始时间=事件的最晚开始时间 - 活动。

![8](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCaBq2yEooLkGSbXyUZPUS7s92itamAACnxFrG8ST2VaGb44reMpEIgEAAwIAA3kAAz0E)

本题应该选 D。

如下图所示：

![8 解](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCelq3bzzyqNjB0n6MqfY4zw9PyBfeAAC1RJrG2MQ8FZ5lwxQXh7jPgEAAwIAA3kAAz0E)

![9](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCb5q219RbMcS2x5GZyuLkvrG1keW0QACGRJrG8ST4VbqgkqNEgbdJwEAAwIAA3cAAz0E)

本题应该选 D。

平均查找成功 ASL 本身依赖于什么？

3 一定是正确的，如果选取了不恰当的冲突解决策略，那么 ASL 会增加。

2 也是正确的，因为假设如果采用一个偶数作为散列函数（除留余数法），那么即便选择很好的冲突解决策略，终归要解决重复。

对于 1，装填因子越大，引发冲突的概率就越大。

![10](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCb9q21-fUIQ8jQ0NTqAcgAABm8WWkSAAAhoSaxvEk-FWvb1C-LxXu3kBAAMCAAN3AAM9BA)

本题应该选 A。

二路归并的操作是把两个有序表合成 1 个新的有序表。

对于 B，这是划分操作，。

对于 C 和 D 是错的操作。

![11](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCcBq21-wSNFTPwoJEOkBJRJxcVP8hQACGxJrG8ST4Vaevv6lprU97gEAAwIAA3cAAz0E)

本题应该选 D。

对于 1，大部分元素有序是快排的劣势。

对于 2，待排序元素很少的情况下，直接插入排序的效率反而更高

对于 3，快排需要 O(logn) 的空间复杂度

对于 4，快排不稳定，直接插入排序稳定。

![12](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCcFq21_AsqyzAvEED_e_LBEImgV3-AACHBJrG8ST4VagF3w8lvvqIgEAAwIAA3cAAz0E)

本题应该选 A。

首先计算 CPI，0.8×1+0.2×10=2.8，所以 CPI 应该是 2.8，排除 B 和 D。

然后计算执行时间，由于执行了 10000 条指令，也就是 10000×2.8/10^9=2.8e-05=28us。

![13](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCaFq2yFFcyg_zrFXsA4T9CGAzIeokAACoBFrG8ST2VZ-k7-9_-3gjQEAAwIAA3kAAz0E)

~~本题应该选 D。~~

~~32 位补码标识的范围显然是 D。~~

一刷的时候这道题也错了，当时还想着哦我一刷错了，太低级了这个错误，结果 2 刷又错了，难绷啊。

![14](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCaJq2yHfAAE5hpUT3dbfkKjBpRlAhD0AAqQRaxvEk9lWGHIFn6gbhjIBAAMCAAN5AAM9BA)

本题应该选 A。

展开分析，-0.4375，首先确定符号位，显然符号位应该是 1。

然后确定阶码，由于 0.4375=0.25+0.125+0.0625=0.0111B=1.11×2^-2，所以阶码也就是 -2+127=125=0111,1101B。

所以综合也就是 1011,1110,1110,0000,0000,0000,0000,0000B=BEE0,0000H。

![15](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCaNq2yLpopnDMsCt7Kf9XZPgKFiavgACpRFrG8ST2VZhRAJhjOCj4wEAAwIAA3kAAz0E)

本题应该选 C。

虚拟地址空间大小为 4GB=2^32B，页大小为 4KB=2^12B，也就是后 12 位，对应 16 禁止也就是后 3 个数。

所以，对于虚拟地址 0008,2840H，其页号应该是 00082H=130，也就是页框号是 018，由于存在为是 1，所以应该是 018840H，也就是 C。

![16](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCaRq2yNbKopI5ehqI8WfA09wzwSKlwACphFrG8ST2VYHIOoXLnyCQgEAAwIAA3kAAz0E)

本题应该选 A。

cache 区数据区容量为 32KB，也就是总共有 32KB/64B=2^9 个 cache 行。由于采用 8 路组相联，所以总共 2^9/8=2^6 组。也就是组号占 6 位。

由于主存块大小为 64，所以主存块应该占 6 位，也就是 tag 号是 32-6-6=20 位。

综上所述，由于是 8 路组相联，所以比较器应该是 8 位，比较的是 tag 号，所以应该是 20 位。

![17](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCaVq2yPr9UuY1FiAXQgBAovpjNRIZgACqRFrG8ST2VamvOrstHjDQAEAAwIAA3kAAz0E)

本题应该选 C。

对于 A，8192×8192×8bit=8192×8192B=2^26B=64MB，由于存在 8 个，所以总共内存条容量是 8×64MB=512MB。

对于 B，由于支持突发传送，所以采用多模块交叉编址。

对于 C，DRAM 芯片没特别说明的情况下默认采用地址线复用技术，所以地址引脚应该是 13 位。

对于 D，行内缓冲器看的是一行，所以 D 是对的。

![18](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCaZq2ySPJBEGLFAFre-w04rzrlsC-AACqhFrG8ST2VZEyBrV3OV_oQEAAwIAA3kAAz0E)

本题应该选 B。

对于 1 属于背书问题。

对于 2，CPU 时钟周期的改变并不会影响 ISA。

对于 3，通用寄存器个数和位数是依赖于 1 的，因为得解释这个指令的什么位置是寄存器。

对于 4，加法器的实现可以自由确定。

![19](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCadq2yTWDyLwGnZwhv7vTmaHEmvJnwACqxFrG8ST2VYKRh1YPVLEmgEAAwIAA3kAAz0E)

本题应该选 D。

采用类似哈夫曼树的思想，采用 16 位定长指令字格式，地址码为 6 位。由于 2 地址指令有 12 条，也就是 16-12=4，所以剩下 4bit 给后续的使用。

以地址指令有 254 条，由于 1 地址指令还有 8bit 可以使用，留下的应该是 256-254=2bit。

所以，零地址指令最多应该是 2×2^6=128 条。

![20](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCahq2yZI0UauM0ONjuOW-DeXPnZPywACrhFrG8ST2VY16HthU0VFMwEAAwIAA3kAAz0E)

本题应该选 A。

属于背书题，预处理 - 编译 - 汇编 - 链接。

![21](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCalq2yZssy17qVIpvedylUlS4l7sOAACrxFrG8ST2VYYxgKbQPRooQEAAwIAA3gAAz0E)

本题应该选 C。

对于 ABD 显然正确。

对于 C，外设的准备数据时间如果小于中断处理，那么一次中断处理的开销就会非常大。按照常识考虑，键盘输入肯定比 CPU 慢很多。

![22](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCapq2ya9hVOixbmyHr1gFaJYa3lFxQACsBFrG8ST2VaVC2N9Z7FugAEAAwIAA3kAAz0E)

本题应该选 C，属于纯背书的题目，没什么好讲的，只不过还得再去复习一下偏的知识点。

![23](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCatq2yb7RVSI9k3DMDh0wQABEqAKAAHPAAK1EWsbxJPZVmuTAf5fHBnmAQADAgADeQADPQQ)

本题应该选 D。

对于 AC 显然是正确的，对于 B，考虑早期的固定分区分配。对于 D，显然是有上限的。

![24](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCaxq2ycj__2YnKBufohiLEmkUiVcBAACuhFrG8ST2Vb1RKUiAbOI-wEAAwIAA3gAAz0E)

本题应该选 A，属于背书题。

对于 BD 应该产生于文件系统格式化。

![25](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCa1q2yeISRgWn-Lz0hv-CyTizLssVAACvBFrG8ST2VYMgzmldHcisQEAAwIAA3kAAz0E)

本题应该选 C。

注意一开始也算一次调度，如下图所示：

![25 解](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCepq3b2lmK41y8P_Q0z4RI_e4_5CDgAC1xJrG2MQ8FbiBOTz7iMhKwEAAwIAA3kAAz0E)

![26](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCb1q212-aRPu4KFldyhwONx1itGRSwACFhJrG8ST4VYFAAEcD6MinSMBAAMCAAN3AAM9BA)

本题应该选 B。

本题已经把尚需资源数给了，那么直接匹配就可以。匹配可以发现 P0 一定是第一个，然后收回资源，可用资源数当前为 333，发现可以覆盖 P1/P2，也就是总共有 2 个安全序列。

![27](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCa5q2yehWqneMS_dd0EihsVO50elxwACvhFrG8ST2VbNY4TLpWoUogEAAwIAA3gAAz0E)

本题应该选 C。

用户态的时候只能执行非特权指令，这道题属于简单的逻辑辨析。

![28](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCbxq210axHZBEcPClcgBRBKa7NJ5hAACFRJrG8ST4VZO5LGSdD_EvAEAAwIAA3cAAz0E)

本题应该选 D。

对于 1，读文件的时候也就是 IO，可能会变。

对于 2，时间片用完应该从执行态变成就绪态。

对于 3，申请外设也可以理解为 IO

对于 4，可以理解为申请到了 IO。

![29](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCbtq21yTsYdSKWwHJvMylVa_l7MXcgACFBJrG8ST4Va5vd76LD5aCgEAAwIAA3cAAz0E)

本题应该选 A。

淘汰页是页表满了的时候才淘汰。

![30](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCbpq21v2A-jt1BfF_dlBCt-IAAFbZCkAAhISaxvEk-FWVdE_fjvowZEBAAMCAAN5AAM9BA)

本题应该选 D。

对于 A，如果采用 FIFO 算法，效果肯定相对而言没有 LRU 好。

对于 B，工作集越大，表示驻留在主存的东西越多，那么缺失的概率肯定就越小。

对于 C，进程的数量越多，显然竞争越大，换入换出的频次就越高。

对于 D，页面缓冲队列越长，意味着缺页后换回的速度越快，但是并不会影响缺页。

![31](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCblq21oXzGOhXTH5NwkY3jYV2dHERQACEBJrG8ST4VaNiixc8GAyHQEAAwIAA3cAAz0E)

本题应该选 B。

对于 1，保存断点和程序状态字是中断时硬件做的事情。

对于 2，保存通用寄存器的内容是操作系统做的事情。

对于 3，操作系统负责执行系统服务条例。

对于 4，如果执行的是中断，那么第一步是硬件做的。

![32](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCbhq21lRAzTXZCKjJK_fNNbIKsLlzQACDhJrG8ST4Va0TG3kFg_hOwEAAwIAA3kAAz0E)

本题应该选 A。

对于 A，驱动设备与 IO 控制方式显然有关。键盘和磁盘的驱动程序肯定不一样。

![33](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCbdq21hycdmNorPrHdcELnLOPTpoSwACCxJrG8ST4VYIbNTiCh8bogEAAwIAA3cAAz0E)

本题应该选 B。

OSI 参考模型流量控制应该是数据联络层，拥塞控制是网络层。

![34](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCbZq21adr9j9TbX_zYlJE2DuAaqY3QACBBJrG8ST4VYeT8VDDP6rWwEAAwIAA3cAAz0E)

本题应该选 C。

题设没有提供任何香农定理的条件，所以不需要考虑香农定理相关的东西。

最大数据传输率也就是 2Wlog2V=2×200k×log2(4)=800kbps，也就是 C。

![35](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCbVq21YUF-oLzP-YQYhlsTFT55k0UQACAxJrG8ST4VbnLMl904smKwEAAwIAA3cAAz0E)

本题应该选 B。

192 展开是 1100,0000B，72 展开是 0100,1000B。所以网络地址应该是 64。

![36](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCbRq21SSsRJ5yPvCIXKBxpllRvy8OAAC_xFrG8ST4VYaNCdV1Ogn3AEAAwIAA3cAAz0E)

本题应该选 D。

首先判断默认网关，显然应该是 192.168.1.62，排除 A 和 C。按照 192.168.1.62/27 配置默认网关，也就是后 8 位为 62=0011,1110B。且 32-27=5。

而本机 H 的 60 展开是 0011,1100B，也就是子网掩码是 1110,0000B，也就是 224。

综上所述，子网掩码为 255.255.255.224，默认网关为 192.168.1.62。

![37](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCbNq21RTRfkggpXgruHzEw3vrJMGmAAC_hFrG8ST4VbWXkVxsqjtyQEAAwIAA3cAAz0E)

本题应该选 B。

下发，也就意味着是 SDN 向流表发，也就意味着从上到下，也就是从北到南。

![38](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCbJq21P7xoaNbgABFCwoSTJ1fJMBliMAAv0RaxvEk-FWkAGguRpMzvYBAAMCAAN3AAM9BA)

本题应该选 C。

主机甲和乙建立 TCP 链接，最大断肠 MSS 是 1KB。当甲拥塞窗口变成 16KB 时发生超时，新的门限值边为 8。

所以，1,2,4,8，此后就是线性增长。

![39](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCbFq21M8Xg5FRo-KSKvQFO1bHjXU6AAC-xFrG8ST4VbVlp4wPbAHCgEAAwIAA3cAAz0E)

本题应该选 D。

客户 C 和客户 S 已经建立 TCP 连接，数据传输结束后，C 主动请求断开链接。

那么也就是 C 向 S 发 fin，S 收到 fin 后，发 ack 和 fin，S 在发出 ack 后进入 closewait 状态，而 S 得等到 C 的 ack 才可以关闭。

所以，C 至少等待 1650ms，S 至少等待 75ms。

![40](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCbBq20vb-sA-w0xo3dc7OHgyUutB8wAC7RFrG8ST4VbMHsMPTfyywQEAAwIAA3kAAz0E)

本题应该选 B。

从 H 请求与 S 建立 TCP 连接的时刻起，建立起 TCP 需要花费 1.5RTT，捎带要求传输 html 文件，得到 html 文件总共需要 2RTT。

接下来计算图像，由于图像文件大小为 3MSS，考虑拥塞窗口为 1 的情况，所以总共又需要 2RTT 的时间才可以接收到所有的图像。

综上所述，应该是 4RTT=40ms。

![41](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCa9q2yfVT43BYu9X0WxiPReq31PS0QACvxFrG8ST2Va0VN6dgU0_JAEAAwIAA3kAAz0E)

解：

(1)

1. 设置三个全局变量，分别为 bool 型变量 flag，初值为 true，int 型变量 pre，初值为 -3，int 型变量 curr，初值为 -2
2. 采用中序遍历的方法，如果是空节点，那么返回
3. 递归的遍历左子树
4. 判断 pre 是否>=curr，如果成立，那么 flag=false
5. 更新 pre=curr
6. 递归的遍历右子树
7. 主函数调用 isBST，传入参数 T，i=0
8. 返回 flag 的值

(2)

```c++
const int MAX_SIZE=114514;

typedef struct{
    int SqBiTNode[MAX_SIZE];
    int ElemNum;
}SqBiTree;

int pre=-3,curr=-2;
bool flag=true;

void isBST(SqBiTree *T,int i){
    // 如果是空节点，那么返回。
    if(i>=T->ElemNum || T->SqBiTNode[i]==-1){
        return;
    }
    isBST(T,(i+1)*2-1);
    curr=T->SqBiTNode[i];
    if(pre>=curr){
        flag=false;
    }
    pre=curr;
    isBST(T,(i+1)*2);
}

bool solve(SqBiTree *T){
    isBST(T,0);
    return flag;
}

```

![42](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCfJq3wF89FGTMM3rd5yXe2XpG5jHGAACJRhrG3KB-VZGaOII0KX38AEAAwIAA3cAAz0E)

解：

法 1

(1)

1. 采用简单选择排序的思想，设置两个指针 i 和 j，i 指向未排序的第一个元素，j 初值指向 i
2. 取 curr_min=M[j] 为当前最小值的预备数，取 curr_min_index=j，向后遍历，遇到比其更小的则更新该数，并更新最小指针
3. 待一趟遍历完后，交换 M[i] 和 M[curr_min_index]，i+=1
4. 总计重复 1-3 10 次
5. 输出前十个数即为 M 最小的 10 个数

(2)

时间复杂度：O(n)

空间复杂度：O(1)

法 2

(1)

1. 采用堆的思想，构建大根堆，初值取 k=n/2，
2. 比较 M[k], M[k*2], M[k*2+1]，比较出最大值，如果最大值为 M[k]，则不做处理，如果最大值为 M[k*2]，则交换 M[k] 和 M[k*2]，如果最大值为 M[k*2+1]，则交换 M[k] 和 M[k*2+1]
3. k-=1
4. 重复 1-3，直到 k<0
5. 设置一个指针 i，初值为 0，输出第一个数，随后交换 M[0] 和 M[n-1-i]，i+=1
6. 设置一个指针 k 初值为 0，比较 M[k], M[k*2], M[k*2+1]，比较出最大值，如果最大值为 M[k]，则不做处理，如果最大值为 M[k*2]，则交换 M[k] 和 M[k*2]，如果最大值为 M[k*2+1]，则交换 M[k] 和 M[k*2+1]
7. k+=1
8. 重复 5-7，直到 i>=10
9. 输出的前十个数即为 M 最小的 10 个数

(2)

时间复杂度：O(n)

空间复杂度：O(1)

![43](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCfdq3xQ7l75adjAO4PvaG0YFKYigeAACVhhrG3KB-VbPr-HkR-WXYAEAAwIAA3cAAz0E)

解：

(1)

SF=F

A+B 时，OF=F $overline{B}$ $overline{A}$ + $overline{F}$ A B

A-B 时，OF=$overline{F}$ A $overline{B}$ + F $overline{A}$ B

(2)

1. 单内部总线，无法同时传输 2 个数据
2. 有时不需要立刻使用到该数据

(3)

16

IR

地址译码器

(4)

MARin

订：缺了一个 read

MDRin，MDRout，IRin

7 个

(5)

CU

FR，IR

![44](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCfZq3xK80UVQXQwKBPpiyDG3uSJIwAACUxhrG3KB-VaO7uI9f84BGgEAAwIAA3cAAz0E)

解：

(1)

磁道（柱面）、盘片、扇区

20000 个磁道，由于 2^14<20000<2^15，所以需要 15 位。

~~盘片有 4 个，所以占 2 位~~

订：双面盘，8 个，所以占 3 位

磁道有 500 个，由于 2^8<500<2^9，所以需要 9 位

(2)

寻道时延 5ms

旋转时延：7200rpm=120rps，转半圈需要 0.5/120=0.00417s=4.17ms

处理时延：转 1 个磁道需要 1/(120✖️500)=0.0166667ms=0.0167ms

所以，平均时间=5+4.17+0.0167=9.1867ms

(3)

一个扇区的读写也就是 512/8=64 次

可以。

DMA 对总线优先权比 CPU 高，因为数据不传输就会丢失。

![45](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCfVq3xEQGMjJKdZ7AQPK0UE-68xpsAACURhrG3KB-VbT7y_C7w7g-wEAAwIAA3cAAz0E)

解：

(1)

文件名 索引结点号

course 2

doc 10

(2)

x=30

(3)

course 文件目录已在内存，意味着 course1 的 inode 已经在内存了。所以根据 course1 的 inode 访问磁盘，并读入，总共需要读 2 个磁盘块。

(4)

由于磁盘块是 4KB，地址项占 4B，所以一个磁盘块内可以存放 4KB/4B=1024 个地址项。

直接地址项 10 个，也就意味着直接地址最大到 40KB，1 级地址最大到 1024✖️4KB=4MB，也不够，2 级地址最大到 1024✖️1024✖️4KB=4GB，够了。

所以也就是要取 1 和 2 级间接索引。

![46](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCfNq3wt9PYZgvZbw9lcw4eWGgqLBZgACQBhrG3KB-VZlY_wAAecF7dIBAAMCAAN3AAM9BA)

解：

```c
// 注意线程内天然的有序性
semaphore S1=0;
semaphore S2=0;
func T1(){
  A;
  signal(S1);
  wait(S2);
  E;
  F;
}
func T2(){
  B;
  wait(S1);
  C;
  signal(S2);
  D;
}
```

![47](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACCfRq3w8EzctYaDErh0OMGcApDoN1mQACTxhrG3KB-VaOlsBeQO6KbgEAAwIAA3cAAz0E)

解：

(1)

设备 1:100BaseT 以太网交换机

设备 2:100BaseT 集线器

(2)

假设最远距离是 x，则由于 RTT=64B✖️8/100Mbps=5.12us。所以，2x/(2✖️10^8)=(5.12-2✖️1.51)✖️10^-6，解得 x=210m

(3)

DHCP Discovery 报文

可以

ff-ff-ff-ff-ff-ff

(4)

地址 1:00-11-11-11-11-E1

地址 2:00-11-11-11-11-C1

地址 3:00-11-11-11-11-D1
