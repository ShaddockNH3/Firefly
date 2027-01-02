---
title: Components of Agent Memory · 全文译本
published: 2026-12-31
description: "CS 学习 · Anthropic《The components of agent memory》中文译本"
category: CS
series: CS
seriesOrder: 1.010141
tags:
  - Anthropic
  - Engineering
  - Agent
  - Memory
  - 译本
track: CS 学习
subject: Anthropic
unlisted: true
draft: false
---

> [!NOTE] 来源与翻译说明
>
> - 原文：Anthropic, *The components of agent memory*（[官方原文](https://www.anthropic.com/research/components-of-agent-memory)，发布于 2026 年 11 月 6 日，所属团队：Engineering）
> - 本篇为忠实中文译本，关键术语保留英文；图示下载自原文对应资源，个人笔记另见 [阅读笔记](../01-notes/)。
> - 版权归 Anthropic 所有，仅作学习阅读记录。

## 目录

- [引言](#引言)
- [记忆笔记（Memory notes）](#记忆笔记memory-notes)
- [记忆可以是对未来需求的预测（Memory can be a prediction about what the future will need）](#记忆可以是对未来需求的预测memory-can-be-a-prediction-about-what-the-future-will-need)
- [Claude 已经学会判断显著性（Claude has learned to judge salience）](#claude-已经学会判断显著性claude-has-learned-to-judge-salience)
- [引导 Claude 写入记忆（Steering Claude to write memory）](#引导-claude-写入记忆steering-claude-to-write-memory)
- [做梦可以纠正记忆（Dreaming can correct memory）](#做梦可以纠正记忆dreaming-can-correct-memory)
- [做梦可以构建新的记忆表征（Dreaming can build new memory representations）](#做梦可以构建新的记忆表征dreaming-can-build-new-memory-representations)
- [做梦可以将笔记提升到记忆层级上方（Dreaming can promote notes up the memory hierarchy）](#做梦可以将笔记提升到记忆层级上方dreaming-can-promote-notes-up-the-memory-hierarchy)
- [做梦可以让记忆聚焦于特定目标（Dreaming can focus memory on a specific goal）](#做梦可以让记忆聚焦于特定目标dreaming-can-focus-memory-on-a-specific-goal)
- [做梦可以填补单次会话留下的空白（Dreaming can fill in gaps a session leaves behind）](#做梦可以填补单次会话留下的空白dreaming-can-fill-in-gaps-a-session-leaves-behind)
- [回溯思考，面向未来（Thinking backward, looking forward）](#回溯思考面向未来thinking-backward-looking-forward)
- [致谢（Acknowledgments）](#致谢acknowledgments)

---

## 引言

索伦·克尔凯郭尔（Søren Kierkegaard）曾写道：人生只能*向后*理解，却必须*向前*度过。在为 AI 智能体设计记忆（memory）时，我们也遇到了类似的困境。

作为人类，我们在日常生活中不断编码记忆。[海马体（hippocampus）](https://stanford.edu/~jlmcc/papers/McCMcNaughtonOReilly95.pdf)在其中扮演核心角色：它即时捕获经历，使记忆迅速形成并立即可用。但只有[部分经历](https://www.science.org/doi/10.1126/science.adk8261?referrer=https%3A%2F%2Fwww.google.com%2F)会被巩固为长期知识。

其中大部分巩固似乎发生在我们的大脑离线之时。在睡眠以及安静的[休息](https://www.nature.com/articles/s41467-018-06213-1)期间，海马体会重放我们近期的经历。学界认为，这一过程会逐渐提炼[这些经历并将其整合](https://www.nature.com/articles/s41593-019-0467-3)到新皮层（neocortex）中——也就是大脑里存储着我们所理解的大部分知识的区域。

智能体记忆可以采用类似的分工。智能体会将大部分工作记录在日志或转录记录（transcripts）中。Letta 和加州大学伯克利分校的研究人员提出了[睡眠时计算（sleep-time compute）](https://arxiv.org/abs/2504.13171)，让模型利用交互之间的空闲时间重新组织已有上下文。同样的思路也可以帮助智能体通过反思日志来整理记忆，以修正错误或生成新的笔记与表征。这一过程通常被[称为](https://platform.claude.com/docs/en/managed-agents/dreams)[*做梦（dreaming）*](https://research.google/blog/the-sleep-framework-a-new-way-for-llms-to-retain-knowledge-in-continual-learning/)（图 1）。

我们发现，做梦是帮助我们为 Claude 提供有效记忆的实用工具。在本文中，我们将分享我们对智能体记忆的思考，并介绍我们用于探索智能体记忆（包括做梦的运用）的多项评估，以及每个组件对记忆组织所做的贡献。

![相邻两次会话之间的记忆层级示意图。从下到上依次为：转录记录（可搜索的事件日志）、Claude 编写的记忆笔记、记忆表征（如 wiki），以及加载到每次会话中的注入上下文。在标有“Dreaming（做梦）”的方框内，箭头从转录记录指向上方每一层，并在相邻上层之间双向延伸。](./assets/01-fig.png)

*图注：Claude 可以利用做梦来组织记忆。这可以纠正错误、创建笔记、构建新的记忆表征，或塑造预先加载到未来会话中的内容。*

---

## 记忆笔记（Memory notes）

我们所说的「智能体记忆（agent memory）」，是指 Claude 从经验中获得——包括与用户的交互和分配给它的任务——并在会话之间保留、保存为日后可读取的上下文的知识。它不包括模型学习或管理上下文的其他方式，例如改变*权重（weights）*（训练期间设定的内部参数）、[*上下文学习（in-context learning）*](https://www.anthropic.com/research/in-context-learning-and-induction-heads)（在单次对话内获得的知识），以及[*压缩（compaction）*](https://platform.claude.com/docs/en/build-with-claude/compaction)（由 Claude 编写、用来替代较早轮次以便在新的上下文窗口中继续工作的摘要）。

在人脑中，经历之前、期间或之后释放的化学信号可以将某段记忆[标记](https://www.nature.com/articles/385533a0)为重要记忆。在离线期间，被标记的记忆往往比未标记的记忆被重放得更频繁。这个被称为*重放（replay）*的过程，有助于稳定这些记忆并将其整合进长期记忆。

类似地，Claude 可以在会话日志中实时标记显著事件（salient events），以便日后更容易找到，或者将它们[写入](https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool)记忆存储，例如一个存放记忆笔记的文件夹（图 2）。但问题是，在还不知道接下来会发生什么的情况下，Claude 如何判断当下什么才是显著的？

![相同的记忆层级示意图，其中记忆笔记层被高亮显示。一条箭头从会话直接指向记忆笔记，描述为由 Claude 编写的显著观察记录。](./assets/02-fig.png)

*图注：Claude 可以将笔记写入记忆。*

---

## 记忆可以是对未来需求的预测（Memory can be a prediction about what the future will need）

记忆偶尔是一种预测。通过写下一条规则，智能体是在预测它所描述的模式将来会再次派上用场。例如，写下一条经过验证的事实，是在预测未来某个会话中的智能体会希望直接依赖该事实，而不必再次核查。随着时间推移，Claude 在做出这类预测方面已经进步了很多。

来看 [Continual Learning Bench（CL-Bench）1.0](https://continual-learning-bench.com/news/cl-bench-1-0/) 中的一项任务，这是一个衡量智能体利用记忆解决长时程任务能力的基准测试。其中一项具体任务要求 Claude 通过在数据库中查询信息来回答一系列问题。在 Claude 给出答案后，它会被告知正确答案，并且可以写入一条记忆来帮助回答后续问题。

在这里，记忆可以支撑一个学习闭环（learning loop）。如果 Claude 答错了一道题，它可以记录这次失败，提出关于出错原因的假设，检验这些假设，并把发现转化为未来如何作答的规则。

我们使用 [Claude Managed Agents](https://platform.claude.com/docs/en/managed-agents/overview) 运行了这项 CL-Bench 1.0 任务。Claude 每次都以全新会话开始回答问题，只有一个例外：它可以从在各次会话之间持久保留的[记忆目录（memory directory）](https://platform.claude.com/docs/en/managed-agents/memory)中检索文件。

不同模型在建立自身学习闭环方面达到了不同的成功程度。Claude Sonnet 4.6 走到了生成「答案为什么出错」的假设这一步。它的记忆目录里散落着一批文件，每个文件都列出了若干未经检验的猜测。

![左图：CL-Bench 数据库任务平均奖励（mean reward）柱状图，对比无状态基线与记忆存储。Opus 5.5：0.655、0.838。Sonnet 5.5：0.644、0.833。Opus 5：0.564、0.828。Opus 4.7：0.383、0.700。Sonnet 5：0.306、0.610。Sonnet 4.6：0.330、0.364。右图：相同模型在 30 个问题上的滑动平均奖励折线图（有记忆与无记忆）。](./assets/03-fig.png)

*图注：CL-Bench 数据库任务，跨模型对比有记忆与无状态基线的表现。*

Claude Opus 4.7 将笔记整合成了一份单一的参考文档，并开始标记哪些事实已经核查、哪些仍未确认。Claude Sonnet 5 会在评分器核查后将每个答案标记为已确认，并在答错时写下修正记录。

Claude Opus 5 是这些模型中第一个完成闭环的模型。它的大多数条目都包含一条规则（以及它是如何知道该规则成立的）、对先前问题的答案，以及关于沿途所发现陷阱的明确警告（图 3）。

与 Opus 5 一样，Claude Opus 5.5 和 Claude Sonnet 5.5 都完成了闭环，它们利用记忆捕获经过验证的规则，以指导未来如何更好地作答。在有记忆的情况下，两者的得分都与 Opus 5 大致相当，不过它们在无记忆时的基线表现略高一些。

---

## Claude 已经学会判断显著性（Claude has learned to judge salience）

我们还评估了 Claude 玩《宝可梦 红》（*Pokémon Red*）的能力——这款游戏[挑战 Claude 驾驭](https://www.youtube.com/watch?v=CXhYDOvgpuU)复杂的长时程任务——以此测试 Claude 对*什么值得*存入记忆的判断力。每次运行开始时，我们给每个模型一个存放记忆文件的文件夹，供它在游玩过程中读写（图 4）。

我们对比了 Claude Sonnet 3.7 和 Claude Fable 5 各一次运行的记忆文件夹，时间点都是在各自进行了约 10,000 步之后。我们注意到的一个关键差异，在于每个模型认为什么值得记住。Sonnet 3.7 假设所有东西都可能重要，于是毫无区分地写入记忆。它的记忆文件夹里塞满了遭遇档案，常常为每一场战斗、每件找到的物品、每个遇到的 NPC 都单独建一个文件。最终，Sonnet 3.7 在 225 个文件夹里写了 413 个记忆文件，只拿到了 1 枚徽章（徽章标志着玩家在游戏中的进度）。

相比之下，Fable 5 在 2 个文件夹里写了 9 个文件，外加一个顶层文件 `global.md`，拿到了 4 枚徽章。

![两张按相同比例绘制的宝可梦记忆目录矩形树图（treemap），面积表示记忆内容的字符数。Claude Sonnet 3.7 的图大而拥挤，包含 413 个文件、977,930 个字符，分布在 locations、main、battles 以及多个“consolidated（整合）”文件夹中。Claude Fable 5 的图很小，仅包含 10 个文件、43,406 个字符，位于 locations、gameplay 和 global.md 中。](./assets/04-fig.png)

*图注：Sonnet 3.7 与 Fable 5 在游玩宝可梦时的记忆目录对比。*

Sonnet 3.7 的做法之所以成问题，主要是因为宝可梦的游戏状态在不断变化——它那套详尽的记录也在持续过时。结果，随着游戏推进，Claude 不得不花越来越多的时间和资源梳理自己的记忆，而不是真正玩游戏。例如，大约在第 10,000 步时，Sonnet 3.7 建起了第四个「主（master）」记忆文件夹。在接下来的 17 步里，它创建了 6 个文件、删除了另外 9 个文件，而游戏本身一步都没有操作。

Fable 5 的做法则是把记忆留给游戏没有明确告诉它的东西。Sonnet 3.7 写入记忆的某些信息——例如玩家有多少钱、玩家在地图上的位置——每回合都能直接从屏幕上读到，存下来反而是冗余的。相比之下，关于策略、计划和已检验规则的记忆文件，只有靠 Claude 自己摸索出来才会存在，而且除非它写下来，否则就会消失。

Fable 5 相应地组织了它的记忆。它的 `global.md` 文件充当仪表盘（dashboard），记录当前目标、预先写好的道馆（赢取徽章的挑战）攻略计划，以及模型自己制定的记忆使用规则。`locations` 文件夹存放穿过特定路线的计划，`gameplay` 文件夹存放基于它对游戏机制的理解而总结出的策略。例如，在连续 7 个精灵球（Poké Balls）都没能抓到一只鲤鱼王（Magikarp，最容易捕捉的宝可梦之一）后，Claude 写道：“如果连续 3 个以上精灵球失败，改变按键时机（在菜单步骤之间额外插入 ‘wait’）——这样做之后立刻就抓到了。”

凭借小得多的记忆文件夹，Fable 5 在游戏中的进度远远超过了 Sonnet 3.7。Opus 5.5 采取了类似的方法：它维护着一个小巧的记忆笔记文件夹来追踪当前目标和下一步计划，在游玩过程中不断重写它们，最终通关了游戏。

---

## 引导 Claude 写入记忆（Steering Claude to write memory）

我们发现，告诉 Claude 记忆是*干什么用的*很有帮助，但不要规定它*怎么用*。在 CL-Bench 上，我们只是简单告诉 Claude 有一个记忆文件夹可用。这种笼统的引导就足以让 Opus 4.7 和 Opus 5 有效地使用记忆，并为两者都带来了明显的性能提升（图 3）。

我们还测试了给模型设定关于「应该往记忆里写什么」的具体规则，每次测试只加一条规则。我们对比了每个模型在有该规则与无该规则时从记忆中获得的收益。当我们设定一条「只记录失败（record only failures）」的规则时，Opus 5 和 Opus 4.7 都损失了记忆带来的大部分性能提升（图 5，右）。对于更强的模型来说，赋予它们判断显著性的自由，比事先设定死板规则更有效，而那些规则最终反而可能削弱性能。

![左图：Sonnet 4.6 在 CL-Bench 数据库任务上的平均奖励柱状图：基线 0.330，有记忆 0.364，有记忆加改进指令 0.641。参考线标出有记忆时的 Opus 4.7（0.700）和有记忆时的 Opus 5（0.828）。右图：被要求“只记录失败”时，各模型从记忆中获得的增益变化：Opus 5 为 −0.234，Opus 4.7 为 −0.150，Sonnet 4.6 为 −0.020。](./assets/05-fig.png)

*图注：左：Sonnet 4.6 在 CL-Bench 数据库任务上，有/无指导记忆使用的提示词时的表现。右：当被要求只记录失败时，各模型从记忆中获得的收益变化。*

我们也注意到，引导对较旧的模型帮助最大。例如，Sonnet 4.6 经常不读取记忆目录里的文件，也没有检验自己对答错原因的假设。

在这种情况下，提示 Claude 在作答前先读取记忆文件——并明确要求它检验自己的假设——让它的基准得分几乎翻了一倍（图 5，左）。而 Sonnet 5 会自己做到这一点。在没有任何提示的情况下，它 10 次里有 9 次会在作答前读取记忆。相比之下，Sonnet 4.6 这样做的时间还不到一半。

对于前沿 Claude 模型，我们通常只给简单的引导：当人类提出要求，或者某件事显然值得记住时，就创建记忆笔记，并把这个判断留给 Claude 自己。

---

## 做梦可以纠正记忆（Dreaming can correct memory）

由于 Claude 是根据会话内的判断来决定写入什么记忆，一条一开始就错了、或者随着环境变化而产生漂移（drift）的笔记，可能会在之后的会话中被 Claude 读取并信以为真。

做梦为 Claude 提供了一种对照原始转录记录来检验笔记的方法（图 6）。我们在 Claude 使用 Managed Agents 并挂载记忆目录玩宝可梦时，看到了一个正面案例。

![带有做梦机制的记忆层级示意图，高亮显示从转录记录层向上指向记忆笔记层的箭头，表示做梦对照转录记录来纠正笔记。](./assets/06-fig.png)

*图注：做梦可以纠正记忆中的错误。*

在游戏的某一部分，玩家必须穿过月见山（Mt. Moon），这是一个入口在地图西侧、出口在东侧的洞穴系统。入口附近有一个陷阱：一处单向悬崖，会让玩家跌回之前走过的路线上，而且没有明显的方法爬回去。Claude 当时把位于山入口处的建筑——宝可梦中心（PokéCenter）——当作地标，因此它会不会走下悬崖，取决于它认为宝可梦中心在山的哪一侧。

在某个时刻，Claude（错误地）记下了宝可梦中心在东侧。当它走出宝可梦中心时，它宣布：“月见山已经在我身后了（Mt Moon is behind me）”，并更新了笔记：“月见山已完成（Mt Moon DONE）。”但月见山并不在它身后。几步之后，Claude 翻过悬崖，掉回了它原本走来的路线（图 7）。它的导航工具没有显示出这个高低落差，于是 Claude 得出结论：“我往西走过头太远了（I overshot far west）”，认为自己一直都在正确的一侧。其实并没有。

![两幅宝可梦地图面板，智能体位于悬崖旁。左图“原始记忆（Raw memory）”，存储的笔记是错误的：箭头显示智能体朝下一座城市走去。右图“记忆 + 做梦（Memory + dreaming）”，离线过程纠正了笔记：箭头显示智能体折返走向洞穴入口。](./assets/07-fig.png)

*图注：一条被纠正的记忆笔记改变了宝可梦中的结果。使用未纠正笔记时，Claude 说“月见山已经在我身后了”，朝下一座城市前进，结果又掉回了来时的路线。使用经做梦纠正的笔记后，它说“现在我需要找到月见山洞穴入口重新进去（Now I need to find the Mt Moon cave entrance to re-enter）”，并回到了洞穴里。*

随后，我们测试了做梦能否帮助 Claude 避开这个陷阱。我们对包含错误宝可梦中心位置的记忆文件夹运行了做梦：Claude 对照会话转录记录核查了这条笔记，发现了错误并重写了它。转录记录为 Claude 提供了用于验证记忆的真值依据（ground truth）。拿着纠正后的记忆笔记，Claude 直接回到月见山，最终抵达了华蓝市（Cerulean City）。

而在使用未纠正笔记的那次运行中，Claude 3 次跌回了之前那条路线。第 3 次失败后，Claude 似乎准备放弃了，写道：“我打算停下来，而不是继续死循环（I’m going to stop rather than keep looping）。”我们测试框架的自动回复指示它继续。于是它就继续走了，一路退回了山前的深灰市（Pewter City），指望在那里治疗并补给。直到运行结束，Claude 也没能抵达华蓝市。

![在 3,000 次累计操作内朝华蓝市推进的折线图。记忆加做梦的运行在第 1,935 次操作时抵达华蓝市。原始记忆的运行从悬崖跌落并退回深灰市。无记忆的运行从未抵达华蓝市。](./assets/08-fig.png)

*图注：做梦纠正了记忆，Claude 回到洞穴并抵达了下一座城市。使用未纠正笔记的运行（“Raw memory”）从未越过这座山，无记忆的运行同样如此。*

---

## 做梦可以构建新的记忆表征（Dreaming can build new memory representations）

借助做梦，Claude 可以构建用来辅助导航记忆的表征（图 9）。它使用的一种记忆表征被称为 [*wiki*](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f)——由 Claude 编写并维护的页面集合，用来汇集它对某个主题所知的全部信息，并将其链接到其他笔记。这些链接实际上为 Claude 提供了一张地图，让它可以筛选自己的记忆，并在需要时高效地定位相关记忆。

![带有做梦机制的记忆层级示意图，高亮显示从转录记录和记忆笔记向上指向记忆表征层（例如 wiki）的箭头。](./assets/09-fig.png)

*图注：做梦可以构建记忆表征。*

像 wiki 这样的表征可以帮助 Claude 遍历不断膨胀的知识库。我们用一份内部文档语料库——来自我们于 5 月收购的软件公司 Stainless，约有 350,000 个文件、大致 4.2 亿（420M）个 token——探索了将 wiki 作为记忆表征的好处。我们围绕这份语料库构建了一套包含 25 个问题的评估集，并给了 Claude 一个用于探索语料库的搜索工具。我们还指示 Claude 通过做梦基于这些文件构建一个 wiki。在 128 个会话里，我们提示 Opus 5 智能体去探索文件、编写或修正互相链接的 wiki 页面、合并重复内容，并对照源文档核查各种论断。

每个会话都利用共享日志协调工作，在前序会话的进展基础上继续构建。随着我们将做梦从 2 个会话扩展到 128 个会话，在这 25 个问题上的评分标准达标率从 13% 提升到了 48%（图 10）。

Claude 以增量方式构建 wiki。创建初始 wiki 后，它会利用后续几轮做梦来补充、编辑或精简它。在做梦早期，Claude 的知识状态就像一名新员工，仅靠 wiki 回答问题的能力有限。它做梦越多，知识地图就越丰富，就像一名经验丰富的老员工。在我们的测试中，我们发现当同时给 Claude 提供搜索工具时，wiki 对它的帮助最大。随着 wiki 的增长，同时使用搜索和 wiki 时，Claude 的综合得分从 54% 上升到了 61%；而只有搜索工具时为 53%。仅靠 wiki 回答问题时，Claude 的最高得分是 48%。同时使用搜索和 wiki 还能在每个问题上节省约 20,000 个 token。

![中图：随着 wiki 生成规模从 2M 增长到 128M 个做梦 token，评分标准达标率折线图。Wiki 加搜索工具从 54% 升至 61%，仅 wiki 从 13% 升至 48%，无 wiki 的搜索工具持平在 53%。左图与右图：一个示例 wiki 的网络关系图，2 个会话后有 103 个页面和 766 条链接，128 个会话后有 222 个页面和 12,893 条链接。](./assets/10-fig.png)

*图注：中：随着 Claude 在连续会话中构建 wiki，在关于一家公司文档语料库的 25 个问题上的得分。左与右：一个示例 wiki 在 2 个和 128 个会话后的状态；每个点代表一个页面，连线表示页面之间的链接。*

我们想测试哪些类型的任务能从拥有 wiki 中受益。为此，我们使用了 [Harvey LAB](https://github.com/harveyai/harvey-labs) 基准测试，并配合了一组关于某起并购案的文档。该基准给 Claude 一组文档，要求它根据内容生成一份法律简报（legal brief），再对照一系列标准对简报评分。虽然这或许比玩宝可梦稍微缺乏趣味一点，但这些评估为我们提供了多样的文档集合来构建 wiki。

我们指示 Claude 从这些文档构建 wiki，然后同时让它基于 wiki 和基于直接文件搜索来回答问题（并购案）或生成法律简报（LAB 基准）。其中一项测试针对并购案提出了 24 个问题（图 11，左），超过一半的问题需要 Claude 跨多份文档查找信息，还有许多问题需要 Claude 运用判断力或做数学计算。在这些条目（红线和橙线）上，Claude 查阅 wiki 时的得分为 87%，而仅使用搜索时为 73%。

![两张将评分标准连接到源文档的示意图。左图是 wiki 收益更明显的任务：24 条标准中的大多数连接到 10 份文档中的两份及以上，其中 9 条需要判断或算术计算。右图是 wiki 收益较小的任务：57 条标准中的大多数都能通过文本搜索在单份文档中找到，通常是交易概述备忘录。](./assets/11-fig.png)

*图注：每幅面板列出了评分内容（左）以及满足每项标准所需的源文档（右）。左：关于一起并购案的 24 个问题，大多可通过查阅公开申报文件回答；超过一半的标准需要综合多份文档的信息。右：一项 wiki 未表现出明显增益的 LAB 任务，大多数标准都可以从单份文档中满足。*

在其他情况下，wiki 就没那么有用了。在另一项 LAB 任务上（图 11，右），简报评分标准往往可以通过文本搜索从单份文档中检索出来，与搜索相比，wiki 没有表现出明显的性能提升。而在另一项 LAB 任务中，wiki 甚至变得比原始文档本身还要庞大（图 12）。就像博尔赫斯（Borges）的单段短篇小说《论科学的精确性》（“On Exactitude in Science”）里的制图师一样——他们绘制了一张详尽到与帝国本身一样大的地图——Claude 造出了一个极其详尽、却几乎没有做任何抽象的 wiki。

![wiki 构建及第二轮处理的示意图。左侧是一个代表语料库的圆圈：10 份文档，115 KB 文本。箭头指向一个更大的圆圈，代表由其构建出的 wiki：68 个页面、255 条链接、203 KB，即语料库大小的 1.77 倍。其中一些 wiki 页面没有任何链接。](./assets/12-fig.png)

*图注：wiki 膨胀得比原始文件还大。*

---

## 做梦可以将笔记提升到记忆层级上方（Dreaming can promote notes up the memory hierarchy）

做梦还可以将笔记浮升到记忆层级的最顶端，由智能体框架（agent harness）在每次会话开始时预先加载进 Claude 的上下文（图 13）。这意味着 Claude 不需要去搜索它们，甚至不需要知道有值得搜索的东西存在。

将记忆提升到新会话中（一种*上下文注入，context injection*）必须非常谨慎。被注入的记忆会占用宝贵的 token，而且一条错误的笔记会被带进每一次会话。加载了笔记也不保证 Claude 就会照做：我们的 [Claude Code](https://code.claude.com/docs/en/memory) 文档警告说，过长的指令文件会降低遵循度。因此，记忆层级的最顶层必须保持相对精简，而做梦在这里的很大一部分工作就是维持它的精简——将部分细节下沉到更低的层级，同时留下链接。

[Claude Code 的自动记忆（auto memory）](https://code.claude.com/docs/en/memory)也以同样的方式让注入层保持小巧，不过是由 Claude 在会话期间自行维护。Claude 不会把所有自动记忆都加载进每次会话的上下文窗口，它只加载 `MEMORY.md` 的前 200 行或前 25 KB。这个头部充当索引（index），向 Claude 展示它知道什么以及去哪里找。

![带有做梦机制的记忆层级示意图，高亮显示从转录记录和记忆表征向上指向顶层注入上下文层的箭头，该层会输入到下一次会话中。](./assets/13-fig.png)

*图注：做梦可以写入记忆层级的最顶层。注入上下文会加载到每次会话中，而它下方的各层则在 Claude 需要时被读取或搜索。*

---

## 做梦可以让记忆聚焦于特定目标（Dreaming can focus memory on a specific goal）

做梦还可以塑造记忆的生长方式。例如，像 [Claude Duet](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet) 这样的助手，往往受益于围绕它所帮助的人来组织记忆，而做梦可以被调整为服务于特定目标来构建记忆。

指导记忆如何生长的指令因任务而异，它会告诉 Claude 哪些信息才真正重要。例如，LAB 基准中的一项任务模拟了一次公司收购，并提供了一组协议合同。简报会根据是否正确描述了合同条款来评分。

我们最初使用的是基础的 wiki 生成指令，并没有告诉 Claude *如何*使用这个 wiki。该任务高度依赖合同条款。在构建 wiki 的过程中，多个智能体同时向一张共享的合同条款表写入内容（图 14，左）。

![两幅示意图。修改前：四个智能体写入同一个共享页面 provisions.md，一个智能体的保存操作擦除了另一个智能体写入的行；57 条评分事实中只保留了 41 条。修改后：四个智能体各自编写自己负责的合同页面，并逐字摘录条款；57 条评分事实全部保留了下来。](./assets/14-fig.png)

*图注：指令修改前后，有多少需要评分的合同事实成功进入了 wiki。左：多个智能体写入同一个共享页面，57 条事实中保留了 41 条。右：每个合同分配一个智能体，各自编写独立页面并逐字引用条款，57 条事实全部保留。*

结果是这个 wiki 缺失了关键事实。当我们对基于该 wiki 生成的简报评分时，Claude 只包含了 57 条事实中的 41 条（72%）。排查问题原因后，我们发现那张共享表格对合同条款的摘要质量很差，并且由于智能体之间互相覆盖了彼此的工作，直接漏掉了一部分条款。

合同条款是这个 wiki 中最重要的部分，但指令里并没有说明这一点。为了找到更好的指令，我们运行了一个循环：让 Claude 反思自己的失败，提出对指令的修改建议，然后重建 wiki。这个循环让 Claude 发现了严格遵循合同条款有多重要，并相应地重写了构建 wiki 的指令。

每份合同在 wiki 里都有了自己的独立页面，由单个智能体负责编写，并且逐字引用条款，而不是把它们概括进一张共享表格。当我们对基于这份改进后 wiki 生成的简报进行评分时，满足率从 72% 提升到了 100%。

---

## 做梦可以填补单次会话留下的空白（Dreaming can fill in gaps a session leaves behind）

当 Claude 编写记忆笔记时，它只能看到*那一次*特定会话里的上下文。而做梦可以跨多个会话搜索，以发现共性模式或纠正常见错误。

在为 LAB 基准构建 wiki 时（示例见图 14），Claude 有时会链接到尚未创建的页面。第二轮做梦填补了许多这样的空白。在其中一项任务中（图 15），做梦发现了 wiki 中有 9 条链接指向一个不存在的页面，并将它们重新指向了同一份文档的已有页面。它还新增了 3 个页面（包括一个索引页）来完善 wiki。

![一个 wiki 的两幅网络关系图。第二轮处理前：38 个条目和 225 条链接，其中来自 6 个页面的 9 条链接指向不存在的页面 “escrow-agreement”。处理后：41 个条目和 278 条链接，那 9 条链接全部指向 “buyer-form-escrow-agreement”，并新增了 3 个页面：index、instructions email 和 escalations。](./assets/15-fig.png)

*图注：第二轮做梦前后的 wiki 对比。*

---

## 回溯思考，面向未来（Thinking backward, looking forward）

关于如何为智能体设计记忆系统，仍有许多开放问题。其一是 Claude 应该在*什么时候*创建记忆。在执行任务期间，Claude 可以写入记忆存储（如文件夹、文件或数据库），从源头捕获显著信息，让重要细节立即可供后续轮次或会话使用。但在当下记录笔记不可避免地会分散 Claude 对主任务的注意力。相比之下，做梦可以把记忆创建推到后台，但做梦的任何产出未必能立刻供 Claude 使用。

另一个问题是如何让记忆可靠地保持最新。Claude 可能会做出错误预测，或者把从一开始就错的规则写进记忆。随着环境变化，记忆也可能发生漂移并变得不再相关。做梦是修正这类错误的一种方法（图 8），但它需要消耗算力（compute）。指示 Claude 持续检查*所有*记忆或许并不现实。相反，更重要的可能是将做梦聚焦于容易发生变化的那些信息，或者仔细调整做梦的节奏（例如，基于记忆被访问的频率）。

将转录记录搜索作为 Claude 记忆的基础也是合理的思路。有时，将记忆表征（如 wiki）与搜索结合起来（图 10）会很有效。但 Claude 需要消耗算力来维护这些记忆表征，并确保它们不会不断积累错误或幻觉（hallucinations）。

尽管 Claude 判断显著性的能力已经有所提升，但没有哪个模型能真正知道未来的轮次里会发生什么。做梦让 Claude 有机会*向后*回看，利用算力组织记忆、纠正错误并维护表征，使未来的会话能够更顺畅地访问记忆。随着 Claude 能力越来越强，记忆系统也会不断演化，我们在设计 Claude 记忆系统方面仍有许多需要学习的地方。

关于[做梦入门](https://platform.claude.com/cookbook/managed-agents-cma-dreaming-with-a-dynamic-workflow)与[知识 wiki（knowledge wikis）](https://github.com/anthropics/claude-quickstarts/tree/main/managed-agents/knowledge-wiki)，请参阅我们的指南（cookbooks）。

---

## 致谢（Acknowledgments）

本文由 Lance Martin 撰写，并得到 Caitlin Love、Tom Chivers、Rebecca Hiscott、Jake Eaton 与 Blake Wilson 的编辑指导。我们感谢 Barry Zhang、Theodora Chu、Daliang Li、Mahesh Murag、Jake Noble、Ravi Trivedi、Tina Vachovsky、Brad Abrams、Henry de Valence、Jeremy Fox、Matt Bell、Allen Li、Chris Gorgolewski、Eugene Yan、Artur Renault、Wei Zhang 与 Kevin Chen 提供的有益讨论与贡献，并感谢 David Hershey 对 Claude Plays Pokémon 的贡献。文中插图由 Monika Tuchowska 绘制。
