---
title: Building Effective Agents · 全文译本
published: 2026-12-31
description: "CS 学习 · Anthropic《Building effective agents》中文译本"
category: CS
series: CS
seriesOrder: 1.010021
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
> - 原文：Anthropic, *Building effective agents*（[官方原文](https://www.anthropic.com/research/building-effective-agents)，发布于 2024 年 12 月 19 日，所属团队：Engineering）
> - 本篇为忠实中文译本，关键术语保留英文；图示下载自原文对应资源，个人笔记另见 [阅读笔记](../01-notes/)。
> - 版权归 Anthropic 所有，仅作学习阅读记录。

## 目录

- [什么是智能体（What are agents?）](#什么是智能体what-are-agents)
- [何时使用（以及何时不使用）智能体（When (and when not) to use agents）](#何时使用以及何时不使用智能体when-and-when-not-to-use-agents)
- [何时以及如何使用框架（When and how to use frameworks）](#何时以及如何使用框架when-and-how-to-use-frameworks)
- [构建模块、工作流与智能体（Building blocks, workflows, and agents）](#构建模块工作流与智能体building-blocks-workflows-and-agents)
  - [构建模块：增强型 LLM（Building block: The augmented LLM）](#构建模块增强型-llmbuilding-block-the-augmented-llm)
  - [工作流：提示词链（Workflow: Prompt chaining）](#工作流提示词链workflow-prompt-chaining)
  - [工作流：路由（Workflow: Routing）](#工作流路由workflow-routing)
  - [工作流：并行化（Workflow: Parallelization）](#工作流并行化workflow-parallelization)
  - [工作流：编排者-工作者（Workflow: Orchestrator-workers）](#工作流编排者-工作者workflow-orchestrator-workers)
  - [工作流：评估者-优化者（Workflow: Evaluator-optimizer）](#工作流评估者-优化者workflow-evaluator-optimizer)
  - [智能体（Agents）](#智能体agents)
- [组合与定制这些模式（Combining and customizing these patterns）](#组合与定制这些模式combining-and-customizing-these-patterns)
- [总结（Summary）](#总结summary)
- [附录 1：实践中的智能体（Appendix 1: Agents in practice）](#附录-1实践中的智能体appendix-1-agents-in-practice)
  - [A. 客户支持（Customer support）](#a-客户支持customer-support)
  - [B. 编程智能体（Coding agents）](#b-编程智能体coding-agents)
- [附录 2：为你的工具做提示词工程（Appendix 2: Prompt engineering your tools）](#附录-2为你的工具做提示词工程appendix-2-prompt-engineering-your-tools)
- [致谢（Acknowledgments）](#致谢acknowledgments)

---

*注：本文描述的工具生态自 2024 年 12 月以来已发生诸多变化。关于我们目前的做法，请参阅 [**我们如何构建 Claude Managed Agents**](https://www.anthropic.com/engineering/managed-agents) 以及 [**Managed Agents 文档**](https://platform.claude.com/docs/en/managed-agents/overview)。*

过去一年中，我们与各行各业数十个构建大语言模型（LLM）智能体的团队开展了合作。无一例外，最成功的实现并未采用复杂的框架或专门的库；相反，它们都是基于简单、可组合的模式构建而成的。

在这篇文章中，我们将分享在与客户合作以及亲自构建智能体过程中积累的经验，并为开发者提供关于如何构建高效智能体的实用建议。

---

## 什么是智能体（What are agents?）

「智能体（agent）」可以有多种定义。一些客户将智能体定义为能够长时间独立运行、使用各种工具完成复杂任务的完全自主系统；另一些客户则用这个词来描述遵循预定义工作流、更具规范性的实现。在 Anthropic，我们将所有这些变体统称为**智能体系统（agentic systems）**，但在**工作流（workflows）**与**智能体（agents）**之间划出了一道重要的架构界线：

- **工作流（Workflows）**：通过预定义的代码路径来编排 LLM 和工具的系统。
- **智能体（Agents）**：由 LLM 动态主导自身流程和工具使用、自主掌控任务完成方式的系统。

下文将详细探讨这两类智能体系统。在附录 1（「实践中的智能体」）中，我们将介绍客户在使用这类系统时发现极具价值的两个领域。

---

## 何时使用（以及何时不使用）智能体（When (and when not) to use agents）

在使用 LLM 构建应用时，我们建议寻找尽可能简单的解决方案，仅在确实需要时才增加复杂度。这可能意味着根本不需要构建智能体系统。智能体系统往往是以更高的延迟和成本换取更好的任务表现，你应当仔细权衡这种取舍是否合理。

当确实需要更高的复杂度时，对于定义明确的任务，工作流能够提供可预测性与一致性；而当需要在大规模场景下实现灵活性和模型驱动的决策时，智能体则是更佳选择。不过，对于许多应用而言，通过检索和上下文示例（in-context examples）优化单次 LLM 调用通常就已经足够了。

---

## 何时以及如何使用框架（When and how to use frameworks）

目前有许多框架可以简化智能体系统的实现，包括：

- [Claude Agent SDK](https://platform.claude.com/docs/en/agent-sdk/overview)；
- [AWS 推出的 Strands Agents SDK](https://strandsagents.com/latest/)；
- [Rivet](https://rivet.ironcladapp.com/)，一款拖拽式 GUI LLM 工作流构建工具；以及
- [Vellum](https://www.vellum.ai/)，另一款用于构建和测试复杂工作流的 GUI 工具。

这些框架通过简化调用 LLM、定义和解析工具、串联调用等标准底层任务，让开发者更容易上手。然而，它们往往会引入额外的抽象层，这可能会掩盖底层的提示词与响应内容，从而加大调试难度；它们还可能让人在原本更简单的方案就已足够时，忍不住去堆叠复杂度。

我们建议开发者先直接使用 LLM API 开始：许多模式只需几行代码就能实现。如果你确实使用了框架，请务必理解其底层代码。对底层运作机制的错误假设，是客户踩坑的常见原因。

部分示例实现可参阅我们的 [cookbook](https://platform.claude.com/cookbook/patterns-agents-basic-workflows)。

---

## 构建模块、工作流与智能体（Building blocks, workflows, and agents）

在本节中，我们将探讨在生产环境中常见的智能体系统模式。我们将从最基础的构建模块——增强型 LLM——出发，逐步提高复杂度，从简单的组合式工作流一路过渡到自主智能体。

### 构建模块：增强型 LLM（Building block: The augmented LLM）

智能体系统的基础构建模块，是经过检索（retrieval）、工具（tools）和记忆（memory）等能力增强的 LLM。我们现有的模型可以主动运用这些能力——自行生成搜索查询、选择合适的工具，以及决定需要保留哪些信息。

![增强型 LLM（The augmented LLM）](./assets/01-fig.png)

图注：增强型 LLM

我们建议重点关注实现中的两个关键方面：根据你的具体用例量身定制这些能力，并确保为 LLM 提供简洁、文档完善的接口。尽管实现这些增强能力的方式有很多，但其中一种途径是通过我们近期发布的 [模型上下文协议（Model Context Protocol，MCP）](https://www.anthropic.com/news/model-context-protocol)，它让开发者只需简单的[客户端实现](https://modelcontextprotocol.io/tutorials/building-a-client#building-mcp-clients)，即可接入不断壮大的第三方工具生态。

在本文接下来的部分中，我们将默认每一次 LLM 调用都具备这些增强能力。

### 工作流：提示词链（Workflow: Prompt chaining）

提示词链将任务拆解为一系列步骤，其中每次 LLM 调用都会处理上一次调用的输出。你可以在任意中间步骤添加程序化检查（见下图中的「gate / 关卡」），以确保流程仍处于正轨。

![提示词链工作流（The prompt chaining workflow）](./assets/02-fig.png)

图注：提示词链工作流

**何时使用该工作流**：当任务可以轻松、清晰地拆解为固定的子任务时，这一工作流最为理想。其主要目标是通过让每次 LLM 调用承担更简单的任务，以延迟换取更高的准确率。

**适合使用提示词链的示例**：

- 先生成营销文案，再将其翻译成另一种语言。
- 先撰写文档大纲，检查大纲是否符合特定标准，再基于该大纲撰写正文。

### 工作流：路由（Workflow: Routing）

路由会对输入进行分类，并将其分发给专门的后续任务。该工作流有助于实现关注点分离（separation of concerns），并构建更具针对性的提示词。如果不采用路由，针对某一类输入所做的优化可能会损害模型在另一类输入上的表现。

![路由工作流（The routing workflow）](./assets/03-fig.png)

图注：路由工作流

**何时使用该工作流**：路由适用于存在明显类别区分、适合分开处理的复杂任务，并且分类本身可以通过 LLM 或更传统的分类模型/算法准确完成。

**适合使用路由的示例**：

- 将不同类型的客户服务请求（一般咨询、退款申请、技术支持）分发至不同的下游流程、提示词和工具中。
- 将简单/常见的问题路由给更小、更具成本效益的模型（如 Claude Haiku 4.5），而将复杂/罕见的问题路由给能力更强的模型（如 Claude Sonnet 4.5），以实现最优性价比与性能表现。

### 工作流：并行化（Workflow: Parallelization）

有时，多个 LLM 可以同时处理同一项任务，再由程序聚合它们的输出。这种并行化工作流主要表现为两种核心变体：

- **分段（Sectioning）**：将任务拆分为相互独立的子任务并并行执行。
- **投票（Voting）**：多次运行同一任务，以获取多样化的输出。

![并行化工作流（The parallelization workflow）](./assets/04-fig.png)

图注：并行化工作流

**何时使用该工作流**：当拆分后的子任务可以并行加速执行，或者需要多个视角与多次尝试以提高结果置信度时，并行化非常有效。对于包含多项考量因素的复杂任务，让每一次独立的 LLM 调用各自专注处理一项考量，通常比全部塞在同一次调用里表现更好。

**适合使用并行化的示例**：

- **分段（Sectioning）**：
  - 实现安全护栏（guardrails）：由一个模型实例负责处理用户请求，同时由另一个实例负责筛查其中是否包含不当内容或请求。这种方式通常比让同一次 LLM 调用同时兼顾安全护栏和核心回复效果更好。
  - 自动化评估（evals）以评测 LLM 表现：让每一次 LLM 调用分别评估模型在给定提示词下某一不同维度的表现。
- **投票（Voting）**：
  - 审查代码中的漏洞：使用多个不同的提示词分别审查代码，一旦发现问题即进行标记。
  - 判断某段内容是否不当：由多个提示词从不同角度进行评估，或设定不同的投票阈值，以平衡误报（false positives）与漏报（false negatives）。

### 工作流：编排者-工作者（Workflow: Orchestrator-workers）

在编排者-工作者工作流中，一个中心 LLM 会动态拆解任务，将其委派给多个工作者（worker）LLM 执行，最后综合它们的输出结果。

![编排者-工作者工作流（The orchestrator-workers workflow）](./assets/05-fig.png)

图注：编排者-工作者工作流

**何时使用该工作流**：该工作流非常适合那些无法预先预测所需子任务的复杂任务（例如在编程场景中，需要修改的文件数量以及每个文件的具体改动性质，通常都取决于具体任务本身）。尽管它在拓扑结构上与并行化相似，但两者最核心的区别在于灵活性——子任务并非预先定义，而是由编排者根据具体输入动态决定的。

**适合使用编排者-工作者的示例**：

- 每次需要对多个文件进行复杂修改的编程产品。
- 需要从多个来源收集并分析潜在相关信息的搜索任务。

### 工作流：评估者-优化者（Workflow: Evaluator-optimizer）

在评估者-优化者工作流中，一次 LLM 调用负责生成回复，另一次 LLM 调用则负责提供评估与反馈，两者形成循环。

![评估者-优化者工作流（The evaluator-optimizer workflow）](./assets/06-fig.png)

图注：评估者-优化者工作流

**何时使用该工作流**：当我们拥有明确的评估标准，且迭代优化能够带来可衡量的价值时，这一工作流尤为有效。判断是否适合的两个信号是：第一，当人类清晰地表达反馈时，LLM 的回复确实能得到显著改善；第二，LLM 本身也能够给出这样的反馈。这类似于人类作者打磨一篇精良文档时所经历的反复修改过程。

**适合使用评估者-优化者的示例**：

- 文学翻译：译者 LLM 最初可能未能捕捉到某些细微差别，而评估者 LLM 可以提供有价值的批评意见。
- 复杂搜索任务：需要多轮搜索与分析才能收集到全面信息，并由评估者决定是否需要继续检索。

### 智能体（Agents）

随着 LLM 在理解复杂输入、推理与规划、可靠使用工具以及从错误中恢复等关键能力上日趋成熟，智能体正逐步走向生产环境。智能体通常以人类用户的指令或交互式讨论作为工作起点。一旦任务明确，智能体便会独立进行规划与执行，在需要时可能会重新询问人类以获取更多信息或判断。在执行过程中，非常关键的一点是让智能体在每一步都从环境中获取「真实反馈（ground truth）」（例如工具调用结果或代码执行结果），以此评估自身进度。智能体还可以在关键检查点或遇到阻碍时暂停，等待人类反馈。任务通常在完成后终止，但为了保持可控性，也很常见地会加入停止条件（如最大迭代次数）。

智能体能够处理相当复杂的任务，但其实现往往非常直接——本质上通常就是一个 LLM 在循环中根据环境反馈不断调用工具。因此，清晰且周全地设计工具集及其文档至关重要。我们会在附录 2（「为你的工具做提示词工程」）中详细展开工具开发的最佳实践。

![自主智能体（Autonomous agent）](./assets/07-fig.png)

图注：自主智能体

**何时使用智能体**：智能体适用于那些难以或无法预测所需步骤数、且无法硬编码固定路径的开放式问题。LLM 可能会连续运行多轮，因此你必须对其决策能力有一定程度的信任。智能体的自主性使其非常适合在受信任的环境中规模化处理任务。

不过，智能体的自主性也意味着更高的成本，以及错误不断累积放大的潜在风险。我们建议在沙箱环境中进行充分测试，并配备恰当的安全护栏。

**适合使用智能体的示例**：

以下示例均来自我们自己的实现：

- 用于解决 [SWE-bench 任务](https://www.anthropic.com/research/swe-bench-sonnet) 的编程智能体，需要根据任务描述对多个文件进行编辑；
- 我们的 [「computer use」参考实现](https://github.com/anthropics/anthropic-quickstarts/tree/main/computer-use-demo)，由 Claude 直接操作计算机来完成任务。

![编程智能体的高层流程（High-level flow of a coding agent）](./assets/08-fig.png)

图注：编程智能体的高层流程

---

## 组合与定制这些模式（Combining and customizing these patterns）

这些构建模块并非死板的教条，而是开发者可以按需塑形、自由组合以适配不同用例的常见模式。与所有 LLM 功能一样，成功的关键在于衡量性能并持续迭代实现。再次强调：**只有**当增加复杂度确实能带来可证明的效果提升时，才应考虑这样做。

---

## 总结（Summary）

在 LLM 领域的成功，并不在于构建最复杂的系统，而在于构建*最适合你需求*的系统。请从简单的提示词起步，通过全面的评估对其进行优化，仅在更简单的方案力不从心时，才引入多步骤的智能体系统。

在实现智能体时，我们尽量遵循三条核心原则：

1. 在智能体设计中保持**简洁性（simplicity）**。
2. 通过显式展示智能体的规划步骤来优先保障**透明性（transparency）**。
3. 通过严谨的工具**文档编写与测试**，精心打磨你的智能体-计算机接口（agent-computer interface，ACI）。

框架可以帮助你快速起步，但在走向生产环境时，请不要犹豫减少抽象层，转而使用基础组件来构建。遵循这些原则，你就能打造出不仅强大，而且可靠、可维护、深受用户信赖的智能体。

---

## 附录 1：实践中的智能体（Appendix 1: Agents in practice）

我们与客户的合作揭示了 AI 智能体两个尤为前景广阔的应用领域，充分展示了上述模式的实用价值。这两个应用都说明了智能体在以下任务中最能创造价值：既需要对话又需要行动、具有明确的成功标准、能够形成反馈循环，并融入了有意义的人工监督。

### A. 客户支持（Customer support）

客户支持将大家熟悉的聊天机器人界面与通过工具集成实现的增强能力结合在了一起。它天然适合更加开放式的智能体，因为：

- 客服交互天然遵循对话流程，同时又需要访问外部信息并执行相应操作；
- 可以集成工具来拉取客户资料、订单历史和知识库文章；
- 诸如发放退款或更新工单等操作可以以编程方式完成；并且
- 成功与否可以通过用户定义的问题解决标准清晰地加以衡量。

多家公司已经通过按「成功解决问题」计费的用量定价模式验证了这一方案的可行性，也展现出他们对自身智能体效果的信心。

### B. 编程智能体（Coding agents）

软件开发领域展现出了 LLM 功能的巨大潜力，其能力正从代码补全演进到自主解决问题。智能体在此类场景下尤为高效，因为：

- 代码解决方案可以通过自动化测试来验证；
- 智能体可以将测试结果作为反馈，持续迭代解决方案；
- 问题空间定义清晰且结构化程度高；并且
- 输出质量可以被客观衡量。

在我们自己的实现中，智能体如今仅凭 Pull Request 的描述，就能够解决 [SWE-bench Verified](https://www.anthropic.com/research/swe-bench-sonnet) 基准测试中的真实 GitHub Issue。不过，尽管自动化测试有助于验证功能正确性，但人工审查对于确保解决方案符合更宏大的系统需求依然至关重要。

---

## 附录 2：为你的工具做提示词工程（Appendix 2: Prompt engineering your tools）

无论你在构建哪种智能体系统，工具都很可能成为智能体中至关重要的一环。通过在我们的 API 中指定工具的精确结构与定义，[工具（Tools）](https://www.anthropic.com/news/tool-use-ga) 可以让 Claude 与外部服务和 API 进行交互。当 Claude 计划调用某个工具时，它会在 API 响应中包含一个 [tool use 块（tool use block）](https://docs.anthropic.com/en/docs/build-with-claude/tool-use#example-api-response-with-a-tool-use-content-block)。工具的定义与规范理应获得与整体提示词同等的提示词工程投入。在这份简短的附录中，我们将介绍如何为你的工具做提示词工程。

描述同一个操作往往有多种方式。例如，你可以选择通过编写 diff 来修改文件，也可以选择重写整个文件；对于结构化输出，你可以把代码放进 Markdown 里返回，也可以放进 JSON 里返回。在软件工程中，这类差异大多只是形式上的，彼此之间可以无损转换。然而，对 LLM 而言，某些格式远比其他格式更难书写。编写 diff 要求模型在还没写出新代码之前，就预先知道 chunk header 里一共改动了多少行；而在 JSON 里编写代码（相比 Markdown），则需要对换行符和引号做额外的转义处理。

关于工具格式的选择，我们的建议如下：

- 给模型留出足够的 token 去「思考」，避免它刚落笔就把自己逼进死胡同。
- 让格式尽可能贴近模型在互联网文本中自然见过的形态。
- 确保没有额外的格式「负担（overhead）」，例如要求模型精确统计数千行代码的行数，或对其所写的所有代码进行字符串转义。

一条经验法则是：想想人们在人机交互界面（HCI）上投入了多少精力，就准备投入同样多的精力去打造出色的*智能体*-计算机界面（ACI）。以下是几个具体的思考方向：

- 设身处地站在模型的角度思考：仅凭描述和参数，这个工具的用法是否一目了然，还是连你都需要仔细琢磨一番？如果是后者，那模型多半也是如此。一份优秀的工具定义通常会包含使用示例、边界情况、输入格式要求，以及与其他工具之间的清晰界线。
- 如何修改参数名称或描述，才能让含义更加直观？不妨把这件事想象成在为团队里的初级开发者撰写一份出色的 docstring。当你有大量相似工具时，这一点尤为重要。
- 测试模型如何实际使用你的工具：在我们的 [workbench](https://console.anthropic.com/workbench) 中运行大量示例输入，观察模型会犯哪些错误，并据此迭代改进。
- 为你的工具做好[防呆设计（Poka-yoke）](https://en.wikipedia.org/wiki/Poka-yoke)：调整参数结构，让模型更难犯错。

在构建用于 [SWE-bench](https://www.anthropic.com/research/swe-bench-sonnet) 的智能体时，我们花在优化工具上的时间，实际上比花在整体提示词上的还要多。例如，我们发现智能体一旦离开根目录，在使用接受相对路径的工具时就会频繁出错。为了修复这一问题，我们将该工具改为始终要求传入绝对路径——结果模型使用起来再也没有出过错。

---

## 致谢（Acknowledgments）

本文由 Erik S. 与 Barry Zhang 撰写。这项工作凝聚了我们在 Anthropic 构建智能体的实践经验，也受益于众多客户分享的宝贵洞见，在此我们深表感谢。
