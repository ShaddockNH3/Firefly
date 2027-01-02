---
title: Software Engineering at Google 前言
published: 2026-12-31
description: "CS 学习 ·《Software Engineering at Google》阅读索引与笔记"
category: CS
series: CS
seriesOrder: 3.01
tags:
  - Google
  - 软件工程
track: CS 学习
subject: Google
unlisted: true
draft: false
---

## 说明

这个目录用于整理 [*Software Engineering at Google*](https://abseil.io/resources/swe-book) 的阅读笔记与工程总结。

## 前言

其实这本书是 [nnieie](https://github.com/nnieie) 发给我的，闲的时候蛮看看吧，反正也很神秘。

看了一遍前言，这本书可能依旧偏科普和宏观，但这类思想或许在 AI 时代更加有用。

## 软件工程是什么？

> "Nothing is built on stone; all is built on sand, but we must build as if the sand were stone."
>
> “没有什么建在磐石上，一切都建在沙上；但我们必须把沙当作磐石来建造。”

编程任务（开发）与软件工程任务（开发、修改、维护）其实是两码事，后者可以理解为引入了时间维度的前者。

我觉得可以从这几个角度来理解它：

- 生命周期：对于即写即抛的小脚本，往往只需要执行几秒钟；但对于操作系统或者长期运转的基础设施而言，它可能需要持续存活几十年。
- 维护成本：写小项目时，那些奇奇怪怪的 “神秘东西”（比如依赖升级、历史包袱或隐蔽的边界问题）大可以不必理会；可一旦面对庞大而长寿的系统，这些细节显然必须考虑周到。
- 参与人数：一个人写代码大可以怎么顺手怎么来，但软件工程避不开多人协作、团队沟通，以及团队规模扩大后随之而来的规范与协同成本。
- 复杂度：单个程序的复杂度通常不会太高，但软件随着时间的推移会越变越复杂，不得不在多条可行路径里反复判断，挑出当下最合适的解。
- 权衡利弊：既然脚下的地基总在变化，构建一套要运行几十年的软件，本质上就是在成本、风险、长期可维护性与眼下效率之间不断做取舍。

### 时间与变化

"When a novice is learning to program, the life span of the resulting code is usually measured in hours or days. Programming assignments and exercises tend to be write- once, with little to no refactoring and certainly no long-term maintenance. These programs are often not rebuilt or executed ever again after their initial production. This isn’t surprising in a pedagogical setting. Perhaps in secondary or post-secondary education, we may find a team project course or hands-on thesis. If so, such projects are likely the only time student code will live longer than a month or so. Those developers might need to refactor some code, perhaps as a response to changing requirements, but it is unlikely they are being asked to deal with broader changes to their environment."

“新手学习编程时，写出的代码通常只需要存在几小时或几天。编程作业和练习大多写完就结束，很少重构，更谈不上长期维护。这些程序最初完成后，往往再也不会被构建或执行。在教学环境中，这并不奇怪。中学或高等教育阶段也许会安排团队项目课程或实践型毕业课题；如果有，学生的代码大概只有在这类项目里，才会存在一个月以上。学生可能会为了应对需求变化而重构部分代码，但通常不需要处理整个运行环境更广泛的变化。”

但并不意味着每一个软件在一开始都需要考虑长远（例如 10 年）的运营，对于初创公司以及手机 app，更多地是考虑眼下的利益。

开发长周期的软件更需要考虑升级，例如只运行几个月的东西可能不必考虑 OS 的升级，而长期运行几年的必须考虑，或者至少给足升级的余地，否则一旦出现大更会异常痛苦。

如何在长期可维护和短期效益之中取舍，是一个很难的工作。

它没有通用的思路和方法，让软件长期保持可维护性是一场持久战。

### 海勒姆定律

“只要 API 的用户足够多，不论你在契约中作了什么承诺，系统的每一种可观察行为都会被某些用户依赖。”

一句话总结一下，其实就是：无法假定用户总是以最合理的方式使用。

所以 API 需要保留一定的自由度，在每次的更新中也需要考虑尽可能对所有人的影响，即便这条更新是无害的，也可能会影响某些用户。

### 哈希遍历顺序

看到这个标题，我觉得非常神秘，因为我不知道这个标题出现在这里是何意味。

读完一遍之后，我依旧是觉得这段文字何意味。

所以把这段话复制粘贴喂给 AI，咀嚼了一遍，大概搞明白了这段话的意思。

以哈希遍历为例，有些语言的哈希表在底层不变时，键值对的遍历顺序恰好是固定的，所以有些人编程的时候就会取巧，直接依赖这个顺序，甚至把它当成有序数组来使用。

但是某天如果这个语言的哈希表底层实现换了，顺序不再固定，那么这种写法立刻就会出问题。

所以有些语言（比如 Go 的 map、Python 的 set）故意在底层实现的时候引入更加不确定的随机化遍历方式。但这同样会引发新的问题 ——

例如有些人会依赖这种 “不确定性” 去实现某种随机数生成器，结果一旦语言未来想去掉这层随机开销，这些人的代码反而又会崩溃。

所以，取巧在编程中或许有效可行，但放在漫长的软件工程中，却是一种比较愚蠢的行为。

“如果‘聪明’是赞美，那是在谈编程；如果‘聪明’是批评，那是在谈软件工程。”

### 为什么不追求“一切不变”？

如果程序是纯 C 的，并且不依赖任何外部库，那么这个程序即便运行了几十年，大概率也不会有什么问题。

但现实情况下，往往会遇到两种状况：

- 依赖的底层在变：依赖的底层变了，上面的某些实现就得跟着调整；或者依赖的底层爆出了某个漏洞，下游的项目也得跟着升级打补丁。
- 时间让旧设计过时：在当时设计得很好的数据结构，随着时间的推移和硬件的升级不再先进，原本没毛病的代码也会变得低效，只能重构适配。

所以，为程序保留 “可变的余地” 是必要的。

“我们不该为了改变而改变，但必须具备改变的能力。”

### 规模和效率
