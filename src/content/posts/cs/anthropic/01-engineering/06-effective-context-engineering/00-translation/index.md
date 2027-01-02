---
title: Effective Context Engineering · 全文译本
published: 2026-12-31
description: "CS 学习 · Anthropic《Effective context engineering for AI agents》中文译本"
category: CS
series: CS
seriesOrder: 1.010061
tags:
  - Anthropic
  - Engineering
  - Agent
  - 译本
track: CS 学习
subject: Anthropic
unlisted: true
draft: false
---

> [!NOTE] 来源与翻译说明
>
> - 原文：Anthropic Applied AI Team, *Effective context engineering for AI agents*（[官方原文](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)，发布于 2025 年 9 月 29 日，所属团队：Engineering）
> - 原文主题标签：Context engineering、Agents、Tool use
> - 本篇为忠实中文译本，关键术语保留英文；图示下载自原文对应资源，个人笔记另见 [阅读笔记](../01-notes/)。
> - 版权归 Anthropic 所有，仅作学习阅读记录。

## 目录

- [引言](#引言)
- [上下文工程与提示词工程（Context engineering vs. prompt engineering）](#上下文工程与提示词工程context-engineering-vs-prompt-engineering)
- [为什么上下文工程对构建强力智能体至关重要（Why context engineering is important to building capable agents）](#为什么上下文工程对构建强力智能体至关重要why-context-engineering-is-important-to-building-capable-agents)
- [有效上下文的构成（The anatomy of effective context）](#有效上下文的构成the-anatomy-of-effective-context)
- [上下文检索与智能体式搜索（Context retrieval and agentic search）](#上下文检索与智能体式搜索context-retrieval-and-agentic-search)
  - [面向长时程任务的上下文工程（Context engineering for long-horizon tasks）](#面向长时程任务的上下文工程context-engineering-for-long-horizon-tasks)
    - [压缩（Compaction）](#压缩compaction)
    - [结构化笔记（Structured note-taking）](#结构化笔记structured-note-taking)
    - [子智能体架构（Sub-agent architectures）](#子智能体架构sub-agent-architectures)
- [结语（Conclusion）](#结语conclusion)
- [致谢（Acknowledgments）](#致谢acknowledgments)

---

## 引言

在「提示词工程（prompt engineering）」成为应用 AI 领域关注焦点的几年之后，一个新术语逐渐崭露头角：**上下文工程（context engineering）**。基于语言模型构建应用，正越来越少地局限于「为提示词寻找最恰当的措辞」，而是转向回答一个更宏观的问题：「什么样的上下文配置，最有可能让模型产生我们期望的行为？」

**上下文（context）**是指在对大语言模型（LLM）进行采样时所包含的那一组 token。摆在我们面前的**工程（engineering）**问题，则是在 LLM 固有约束下最大化这些 token 的效用，从而稳定地达成预期结果。要驾驭好 LLM，往往需要*以上下文的方式思考（thinking in context）*——换言之，要整体审视模型在任意时刻可用的全部状态，以及这一状态可能诱发出的各种行为。

在这篇文章中，我们将探讨上下文工程这门新兴技艺，并为构建可控、高效的智能体提供一个更清晰的思维模型。

---

## 上下文工程与提示词工程（Context engineering vs. prompt engineering）

在 Anthropic，我们将上下文工程视为提示词工程的自然演进。提示词工程指的是撰写并组织 LLM 指令以获得最佳输出的方法（概述与实用技巧见[官方文档](https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview)）。而**上下文工程**，是指在 LLM 推理过程中策划并维护最优 token（信息）集合的一整套策略，它不仅覆盖提示词本身，还包含提示词之外可能进入上下文窗口的所有信息。

在基于 LLM 做工程开发的早期阶段，提示词撰写占据了 AI 工程工作的大头，因为除了日常对话外，绝大多数用例都是为单轮分类或文本生成任务调优提示词。顾名思义，提示词工程的核心关注点是如何写出有效的提示词，尤其是系统提示词（system prompt）。然而，随着我们转向构建能够跨多轮推理、在更长时程上运行的强力智能体，我们需要的是管理整个上下文状态的策略（包括系统指令、工具、[模型上下文协议（Model Context Protocol，MCP）](https://modelcontextprotocol.io/docs/getting-started/intro)、外部数据、消息历史等）。

在循环中运行的智能体会不断产生越来越多*可能*与下一轮推理相关的数据，这些信息必须被周期性地提炼与筛选。上下文工程，正是从这个不断演化的潜在信息集合中，挑选并决定哪些内容能进入有限上下文窗口的[艺术与科学](https://x.com/karpathy/status/1937902205765607626?lang=en)。

![提示词工程与上下文工程对比图：左侧为单轮查询的提示词工程，上下文窗口只包含 System prompt 和 User message；右侧为面向智能体的上下文工程，从包含 Doc、Tool、Memory file、领域知识、消息历史等海量候选上下文中经过 Curation（筛选策划）放入有限的上下文窗口，模型输出 Assistant message 或 Tool call，产生的 Tool result 又会回流到候选上下文并进入下一轮循环。](./assets/01-prompt-vs-context.png)

*与一次性撰写提示词这一离散任务不同，上下文工程是迭代式的——每当我们决定要向模型传入什么内容时，筛选策划（curation）阶段都会再次发生。*

---

## 为什么上下文工程对构建强力智能体至关重要（Why context engineering is important to building capable agents）

尽管 LLM 速度飞快，而且能够处理的数据量越来越大，但我们观察到，与人类一样，LLM 在达到某个临界点后也会注意力涣散或陷入困惑。针对「大海捞针（needle-in-a-haystack）」式基准测试的研究揭示了[上下文腐化（context rot）](https://research.trychroma.com/context-rot)现象：随着上下文窗口中的 token 数量增加，模型从该上下文中准确召回信息的能力会下降。

虽然某些模型的性能退化比其他模型更平缓，但这一特征在所有模型中普遍存在。因此，上下文必须被视为一种边际收益递减的有限资源。就像人类的[工作记忆容量有限](https://journals.sagepub.com/doi/abs/10.1177/0963721409359277)一样，LLM 在解析海量上下文时消耗的是一种「注意力预算（attention budget）」。每引入一个新 token，都会消耗掉一部分预算，这就使得我们必须更加谨慎地策划提供给 LLM 的 token。

这种注意力稀缺性源于 LLM 的架构约束。LLM 基于 [Transformer 架构](https://arxiv.org/abs/1706.03762)，它允许上下文中的每个 token [关注（attend to）其他所有 token](https://huggingface.co/blog/Esmail-AGumaan/attention-is-all-you-need)。对于 $n$ 个 token，这会产生 $n^2$ 对两两关系。

随着上下文长度增加，模型捕捉这些两两关系的能力会被摊薄，从而在上下文规模与注意力聚焦之间形成天然张力。此外，模型的注意力模式学习自训练数据分布，而短序列通常远比长序列常见。这意味着模型在覆盖整个上下文的长程依赖上，得到的训练经验更少，专门的参数也更少。

[位置编码插值（position encoding interpolation）](https://arxiv.org/pdf/2306.15595)等技术可以让模型通过适配原本训练的较短上下文来处理更长序列，但会在一定程度上削弱模型对 token 位置的理解。这些因素共同构成了一条性能缓坡，而非陡峭悬崖：模型在更长上下文下依然具备很强的能力，但在信息检索与长程推理方面的精度，相比短上下文时可能会有所下降。

这些客观现实意味着，深思熟虑的上下文工程是构建强力智能体的必要条件。

---

## 有效上下文的构成（The anatomy of effective context）

既然 LLM 受限于有限的注意力预算，那么*好的*上下文工程，就是找到**能够最大化预期结果概率的最小高信号 token 集合（smallest possible set of high-signal tokens）**。这一原则说起来容易做起来难；下面几节将具体阐述，它在不同上下文组件上意味着怎样的工程实践。

**系统提示词（system prompts）**应当极其清晰，用简单、直白的语言，把概念放在适合智能体的*恰当高度（right altitude）*上。这个恰当高度位于两种常见失败模式之间的「金发姑娘区（Goldilocks zone）」。在一个极端，我们看到工程师在提示词里硬编码复杂而脆弱的逻辑，试图精确操控智能体行为；这种做法会让系统变得脆弱，并随时间不断推高维护复杂度。在另一个极端，工程师有时只给出模糊的高层指导，既没能向 LLM 提供关于预期输出的具体信号，也错误地假定了双方共享某些隐含上下文。最优的高度需要在两者之间取得平衡：既要具体到足以有效引导行为，又要灵活到能为模型提供强有力的启发式原则（heuristics）。

![校准系统提示词示意图：横向光谱从左侧的 Too specific（过于具体、写满脆弱的 if-else 硬编码规则）过渡到中间的 Just right（恰当高度：清晰的角色定位、目标、响应框架与行为准则），再到右侧的 Too vague（过于笼统、缺乏有效指导）。](./assets/02-system-prompt-altitude.png)

*光谱的一端是脆弱的 `if-else` 硬编码提示词，另一端则是过于笼统、或错误假设共享上下文的提示词。*

我们建议将提示词组织为清晰的独立区块（例如 `<background_information>`、`<instructions>`、`## Tool guidance`、`## Output description` 等），并使用 XML 标签或 Markdown 标题来划分边界——尽管随着模型能力增强，提示词的具体排版格式可能正变得不那么重要。

无论采用哪种结构组织系统提示词，都应当追求能够完整勾勒预期行为的最小信息集合。（请注意，「最小」并不必然等于「简短」；你仍然需要在开头给智能体足够的信息，以确保它遵守预期行为。）最好的起步方式是：先用当前最强的模型测试一版极简提示词，观察它在任务上的表现；然后再根据初始测试暴露出来的失败模式，逐步补充清晰的指令和示例来提升效果。

**工具（tools）**使智能体能够与环境交互，并在工作过程中拉取新的补充上下文。由于工具定义了智能体与其信息/行动空间之间的契约，工具必须促进效率——既要以省 token 的方式返回信息，也要鼓励智能体采取高效的行为。

在 [Writing tools for AI agents – with AI agents](https://www.anthropic.com/engineering/writing-tools-for-agents) 一文中，我们讨论过如何构建便于 LLM 理解、且功能重叠最小的工具。与设计良好的代码库中的函数类似，工具应当自包含、具备良好的容错能力，并对其预期用途有极其清晰的说明。输入参数同样应当具备描述性、无歧义，并契合模型的固有优势。

我们最常见的失败模式之一是工具集过于臃肿——覆盖了过多功能，或者让模型在「该选哪个工具」上陷入模棱两可的决策点。如果连人类工程师都无法明确判断某种场景下该用哪个工具，就不能指望 AI 智能体做得更好。正如我们稍后将讨论的，为智能体精选一套最小可行工具集，也能让长程交互中的上下文维护与裁剪更加可靠。

提供示例——也就是少样本提示（few-shot prompting）——是一条众所周知的最佳实践，我们依然强烈推荐。然而，许多团队常常往提示词里塞进一长串边缘案例（edge cases），试图穷尽模型在某个任务上应该遵循的每一条规则。我们不建议这样做。相反，我们建议精心挑选一组多样化、具有代表性的典型示例（canonical examples），来有效展示智能体的预期行为。对于 LLM 来说，示例就是「一图胜千言」的那幅图。

我们对上下文各个组件（系统提示词、工具、示例、消息历史等）的总体建议是：保持审慎，让上下文既信息充实，又足够精炼。接下来，让我们深入探讨如何在运行时动态检索上下文。

---

## 上下文检索与智能体式搜索（Context retrieval and agentic search）

在 [Building effective AI agents](https://www.anthropic.com/research/building-effective-agents) 一文中，我们重点区分了基于 LLM 的工作流（workflows）与智能体（agents）。自那篇文章发表以来，我们逐渐倾向于采用一个[更简洁的定义](https://simonwillison.net/2025/Sep/18/agents/)：**智能体是在循环中自主使用工具的 LLM**。

在与客户合作的过程中，我们看到整个行业都在向这一简洁范式收敛。随着底层模型能力增强，智能体的自主程度也随之提升：更聪明的模型能够独立穿梭于微妙复杂的问题空间中，并从错误中自行恢复。

我们现在正见证工程师们思考「如何为智能体设计上下文」的方式发生转变。如今，许多 AI 原生应用采用某种基于向量嵌入（embedding）的推理前检索，来为智能体呈现需要推理的重要上下文。随着整个领域转向更具智能体性的方案，我们越来越多地看到团队在这些检索系统之外，引入「即时（just-in-time）」上下文策略。

采用「即时」方案的智能体不会预先处理所有相关数据，而是维护一批轻量级标识符（文件路径、已保存的查询、网页链接等），并在运行时借助工具按需将这些引用指向的数据动态加载到上下文中。Anthropic 的智能体编码工具 [Claude Code](https://www.anthropic.com/claude-code) 就采用这一策略来对大型数据库执行复杂的数据分析：模型可以编写有针对性的查询、保存结果，并借助 `head`、`tail` 等 Bash 命令分析海量数据，而自始至终都不必将完整数据对象塞进上下文。这种方式贴合人类的认知模式——我们通常不会背下整部语料库，而是借助文件系统、收件箱、书签等外部组织与索引系统，在需要时按需检索相关信息。

除了存储效率之外，这些引用的元数据本身也提供了一种高效细化行为的机制，无论这种引导是显式的还是直觉式的。对于在文件系统中工作的智能体而言，位于 `tests/` 目录下的 `test_utils.py` 与位于 `src/core_logic/` 下的同名文件，天然暗示着截然不同的用途。目录层级、命名规范与时间戳都提供了重要信号，帮助人类和智能体理解应当如何以及何时使用这些信息。

让智能体自主导航并检索数据，还能实现**渐进式披露（progressive disclosure）**——换言之，允许智能体通过探索逐步发现相关上下文。每一次交互都会产出指导下一步决策的新上下文：文件大小暗示复杂度，命名规范提示用途，时间戳可作为相关性的代理指标。智能体可以逐层构建理解，只在工作记忆中保留必要信息，并借助笔记策略获得额外的持久化能力。这种自我管理的上下文窗口能让智能体聚焦于相关子集，而不会被详尽却未必相关的海量信息淹没。

当然，这也存在权衡：运行时探索比直接读取预计算好的数据要慢。不仅如此，还需要颇具主见且周全的工程设计，以确保 LLM 拥有合适的工具和启发式原则，能够有效穿梭于信息空间之中。如果缺少适当引导，智能体可能会因误用工具、钻进死胡同或漏掉关键信息而白白浪费上下文。

在某些场景下，最高效的智能体可能会采用**混合策略（hybrid strategy）**：预先检索一部分数据以保证速度，再由智能体自行决定是否进行进一步的自主探索。「恰当」的自主度边界取决于具体任务。Claude Code 就是采用混合模式的智能体：`CLAUDE.md` 文件会在启动时直接放进上下文，而 `glob` 和 `grep` 等原语则让它能够在运行环境中自由导航、即时检索文件，从而有效绕开了索引陈旧和复杂语法树等问题。

对于内容变动较少的场景（如法律或金融工作），混合策略可能更为合适。随着模型能力不断提升，智能体设计将趋向于让聪明的模型自主聪明地行事，同时逐步减少人工编排干预。鉴于该领域发展迅速，「做能跑通的最简单的事（do the simplest thing that works）」很可能仍是我们给所有基于 Claude 构建智能体团队的最佳建议。

### 面向长时程任务的上下文工程（Context engineering for long-horizon tasks）

长时程任务要求智能体在一系列操作中持续保持连贯性、上下文一致性和目标导向行为，而这一过程的 token 总量往往会超出 LLM 的上下文窗口。对于跨越数十分钟甚至数小时连续工作的任务（例如大型代码库迁移或综合研究项目），智能体需要专门的技术手段来绕开上下文窗口大小的限制。

干等更大的上下文窗口听起来像是个显而易见的策略。但在可预见的未来，无论窗口多大，都仍将面临上下文污染与信息相关性问题——至少在追求最强智能体性能的场景下如此。为了让智能体能够在更长的时间跨度内高效工作，我们总结了几项直接应对上下文污染约束的技术：**压缩（compaction）**、**结构化笔记（structured note-taking）**以及**多智能体架构（multi-agent architectures）**。

#### 压缩（Compaction）

压缩是指：当一段对话接近上下文窗口上限时，对其内容进行摘要总结，然后用这份摘要重新开启一个新的上下文窗口。压缩通常是上下文工程中用于提升长期连贯性的第一道杠杆。其核心在于以高保真方式提炼上下文窗口的内容，让智能体得以在性能退化最小的情况下继续工作。

以 Claude Code 为例，我们的实现方式是将消息历史交给模型，由它总结并压缩出最关键的细节。模型会保留架构决策、未解决的 bug 和实现细节，同时丢弃冗余的工具输出或消息。随后，智能体可以带着这份压缩后的上下文以及最近访问过的五个文件继续工作。用户由此获得了连续性，而不必担心上下文窗口上限。

压缩的艺术在于取舍「保留什么」与「丢弃什么」，因为过度激进的压缩可能会丢失那些当时看似不起眼、但直到后面才凸显重要性的关键上下文。对于正在实现压缩系统的工程师，我们建议在复杂的智能体轨迹（traces）上仔细调优你的压缩提示词：先从最大化召回率（recall）入手，确保压缩提示词捕捉到轨迹中的每一条相关信息；然后再通过迭代剔除冗余内容来提升精确率（precision）。

一个最容易下手清理的冗余内容是旧的工具调用与结果——当某次工具调用已经沉在消息历史很深处时，智能体还有什么必要反复看原始返回结果呢？最安全、最轻量级的压缩方式之一就是清理工具结果（tool result clearing），该能力最近已作为 [Claude Developer Platform 的一项功能](https://www.anthropic.com/news/context-management)正式发布。

#### 结构化笔记（Structured note-taking）

结构化笔记——也称为智能体记忆（agentic memory）——是指智能体定期将笔记写入并持久化到上下文窗口之外的存储中，并在之后的合适时机再把这些笔记重新拉回上下文窗口。

这一策略以极低的开销提供了持久化记忆。就像 Claude Code 创建待办清单，或者你自建的智能体维护一份 `NOTES.md` 文件一样，这种简单模式能让智能体跨复杂任务追踪进度，保留那些否则会在数十次工具调用后散失的关键上下文与依赖关系。

[Claude 玩宝可梦（Claude playing Pokémon）](https://www.twitch.tv/claudeplayspokemon)展示了记忆能力如何在非编码领域彻底改变智能体的表现。该智能体在数千个游戏步骤中保持着精确计数——例如记录「过去 1,234 步里我一直在 1 号道路训练宝可梦，皮卡丘距离 10 级的目标已经升了 8 级」。在没有任何关于记忆结构的提示词引导下，它会自己画出已探索区域的地图，记住已经解锁的关键成就，并维护一份战斗策略笔记，帮助自己总结哪些招式对不同对手最有效。

每次上下文重置后，智能体都会读取自己的笔记，继续长达数小时的训练流程或迷宫探索。这种跨越摘要步骤的连贯性，使得单靠把全部信息塞进 LLM 上下文窗口根本不可能完成的长时程策略成为现实。

作为我们 [Sonnet 4.5 发布](https://www.anthropic.com/effective-context-engineering-for-ai-agents)的一部分，我们在 Claude Developer Platform 上公测了一款[记忆工具（memory tool）](https://www.anthropic.com/news/context-management)，它通过基于文件的系统，让在上下文窗口之外存储与查阅信息变得更轻松。这让智能体能够随时间逐步积累知识库、跨会话维护项目状态，并在不必把一切都留在上下文里的情况下引用过往工作。

#### 子智能体架构（Sub-agent architectures）

子智能体架构提供了另一种突破上下文限制的路径。它不是让单个智能体独自扛下整个项目的全部状态，而是让专门的子智能体各自在干净的上下文窗口中处理聚焦的任务。主智能体负责在高层制定计划与协调，而子智能体执行深入的技术工作或调用工具查找相关信息。每个子智能体都可能进行大量探索，消耗数万甚至更多 token，但最终只向主智能体返回一份经过浓缩提炼的摘要（通常为 1,000–2,000 token）。

这种方式实现了清晰的关注点分离——繁琐的搜索上下文被隔离在子智能体内部，而主智能体则专注于综合分析结果。我们在 [How we built our multi-agent research system](https://www.anthropic.com/engineering/multi-agent-research-system) 中讨论了这一模式，它在复杂研究任务上展现出了相对单智能体系统的显著优势。

如何在这些方案之间做选择，取决于任务特征。例如：

- **压缩（Compaction）**：适合需要大量来回交互、必须维持对话流连贯性的任务；
- **结构化笔记（Note-taking）**：擅长有清晰里程碑的迭代式开发；
- **多智能体架构（Multi-agent architectures）**：适合并行探索能带来明显收益的复杂研究与分析任务。

即便模型持续进步，如何在长时程交互中维持连贯性，依然会是构建更高效智能体的核心挑战。

---

## 结语（Conclusion）

上下文工程代表了我们基于 LLM 构建应用方式的根本转变。随着模型越来越强大，挑战不再只是打磨出一段完美的提示词——而是审慎地策划每一步究竟有哪些信息能够进入模型有限的注意力预算。无论你是在为长时程任务实现压缩、设计省 token 的工具，还是让智能体能够即时探索所处环境，指导原则始终如一：**找到能够最大化预期结果概率的最小高信号 token 集合**。

随着模型进步，本文介绍的技术还会不断演进。我们已经看到，更聪明的模型需要的指令性工程更少，从而允许智能体拥有更大的自主权。但即便模型能力持续扩张，把上下文当作珍贵且有限的资源来对待，依然会是构建可靠、高效智能体的核心。

现在就可以在 Claude Developer Platform 上开始实践上下文工程，并通过我们的[记忆与上下文管理指南（memory and context management cookbook）](https://platform.claude.com/cookbook/tool-use-memory-cookbook)获取实用技巧与最佳实践。

---

## 致谢（Acknowledgments）

本文由 Anthropic 的 Applied AI 团队撰写：Prithvi Rajasekaran、Ethan Dixon、Carly Ryan 与 Jeremy Hadfield，并得到团队成员 Rafi Ayub、Hannah Moran、Cal Rueb 与 Connor Jennings 的贡献。特别感谢 Molly Vorwerck、Stuart Ritchie 与 Maggie Vo 提供的支持。
