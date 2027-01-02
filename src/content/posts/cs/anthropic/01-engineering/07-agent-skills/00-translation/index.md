---
title: Agent Skills · 全文译本
published: 2026-12-31
description: "CS 学习 · Anthropic《Equipping agents for the real world with Agent Skills》中文译本"
category: CS
series: CS
seriesOrder: 1.010071
tags:
  - Anthropic
  - Engineering
  - Agent
  - Skills
  - 译本
track: CS 学习
subject: Anthropic
unlisted: true
draft: false
---

> [!NOTE] 来源与翻译说明
>
> - 原文：Barry Zhang, Keith Lazuka, and Mahesh Murag, *Equipping agents for the real world with Agent Skills*（[官方原文](https://www.anthropic.com/research/equipping-agents-for-the-real-world-with-agent-skills)，发布于 2025 年 10 月 16 日，所属团队：Engineering）
> - 本篇为忠实中文译本，关键术语保留英文；图示下载自原文对应资源，个人笔记另见 [阅读笔记](../01-notes/)。
> - 版权归 Anthropic 所有，仅作学习阅读记录。

## 目录

- [更新（Update）](#更新update)
- [引言](#引言)
- [技能的构成（The anatomy of a skill）](#技能的构成the-anatomy-of-a-skill)
  - [技能与上下文窗口（Skills and the context window）](#技能与上下文窗口skills-and-the-context-window)
  - [技能与代码执行（Skills and code execution）](#技能与代码执行skills-and-code-execution)
- [开发与评估技能（Developing and evaluating skills）](#开发与评估技能developing-and-evaluating-skills)
  - [使用技能时的安全考量（Security considerations when using Skills）](#使用技能时的安全考量security-considerations-when-using-skills)
- [技能的未来（The future of Skills）](#技能的未来the-future-of-skills)
- [致谢（Acknowledgments）](#致谢acknowledgments)

---

## 更新（Update）

发布于 2025 年 12 月 18 日

我们已将 Agent Skills 作为开放标准发布，以实现跨平台可移植性。[查看更多](https://agentskills.io/)

---

## 引言

随着模型能力的提升，我们现在已经能够构建与完整计算环境交互的通用智能体（general-purpose agents）。例如，[Claude Code](https://claude.com/product/claude-code) 可以利用本地代码执行和文件系统完成跨领域的复杂任务。但随着这些智能体变得越来越强大，我们需要更具可组合性、可扩展性和可移植性的方式，为它们装备特定领域的专业知识。

这促使我们创建了 [**Agent Skills**](https://www.anthropic.com/news/skills)：一组经过组织的指令、脚本与资源文件夹，智能体可以动态发现并加载它们，从而在特定任务上表现得更好。技能（Skills）通过将你的专业知识打包成可供 Claude 使用的可组合资源，扩展了 Claude 的能力，把通用智能体转变为贴合你需求的专业化智能体。

为智能体构建技能，就像为新员工编写一份入职指南。如今，任何人都不必再为每个用例打造彼此割裂的定制化智能体，而是可以通过沉淀并分享自己的程序性知识（procedural knowledge），用可组合的能力让智能体变得专业化。在本文中，我们将解释什么是技能，展示它们如何运作，并分享构建自有技能的最佳实践。

![要启用技能，你只需编写一个 SKILL.md 文件，在其中为智能体提供自定义指导。](./assets/01-fig.jpg)

*图注：技能是一个包含 `SKILL.md` 文件的目录，其中存放着经过组织的指令、脚本和资源文件夹，用于为智能体赋予额外能力。*

---

## 技能的构成（The anatomy of a skill）

为了直观了解技能的运作方式，让我们来看看一个真实示例：驱动 [Claude 近期推出的文档编辑能力](https://www.anthropic.com/news/create-files)的技能之一。Claude 原本就非常擅长理解 PDF，但在直接操作 PDF（例如填写表单）方面的能力却有限。下面这个 [PDF 技能](https://github.com/anthropics/skills/tree/main/document-skills/pdf)让我们能够为 Claude 赋予这些新能力。

在最简单的形态下，技能就是一个包含 `SKILL.md` 文件的目录。该文件必须以包含必填元数据的 YAML frontmatter 开头：`name`（名称）和 `description`（描述）。在启动时，智能体将所有已安装技能的 `name` 和 `description` 预加载到其系统提示词（system prompt）中。

这部分元数据是*渐进式披露（progressive disclosure）*的**第一层**：它提供了恰到好处的信息，让 Claude 知道何时应当使用某项技能，而无需把全部内容加载进上下文。该文件的实际正文则是**第二层**细节。如果 Claude 认为某项技能与当前任务相关，它就会通过把完整的 `SKILL.md` 读取进上下文来加载这项技能。

![SKILL.md 文件的结构剖析，包括相关元数据：名称（name）、描述（description），以及与该技能应执行的具体操作相关的上下文。](./assets/02-fig.jpg)

*图注：`SKILL.md` 文件必须以包含文件名与描述的 YAML Frontmatter 开头，这些信息会在启动时被加载到智能体的系统提示词中。*

随着技能变得更加复杂，它可能包含多到无法放进单个 `SKILL.md` 文件的上下文，或者包含仅在特定场景下才相关的上下文。在这些情况下，技能可以在目录中打包额外的文件，并在 `SKILL.md` 中按名称引用它们。这些额外链接的文件构成了**第三层**（及更深层）的细节，Claude 可以仅在需要时选择浏览和发现它们。

在下图所示的 PDF 技能中，`SKILL.md` 引用了两个额外的文件（`reference.md` 和 `forms.md`），它们由技能作者选择与核心 `SKILL.md` 一同打包。通过将填写表单的指令拆分成独立文件（`forms.md`），技能作者得以保持核心技能内容精简，并相信 Claude 只会在真正需要填写表单时才会去读取 `forms.md`。

![如何在 SKILL.md 文件中打包额外内容。](./assets/03-fig.jpg)

*图注：你可以（通过额外文件）将更多上下文纳入技能中，Claude 可依据系统提示词在需要时触发它们。*

渐进式披露是让 Agent Skills 兼具灵活性与可扩展性的核心设计原则。就像一本组织良好的手册——先有目录，再有具体章节，最后是详细附录——技能让 Claude 仅在需要时按需加载信息：

![此图展示了技能中上下文的渐进式披露机制。](./assets/04-fig.jpg)

拥有文件系统和代码执行工具的智能体，在处理特定任务时不需要把整个技能的全部内容都读入上下文窗口。这意味着，一项技能所能打包的上下文容量实际上是没有上限的。

### 技能与上下文窗口（Skills and the context window）

下图展示了当用户消息触发某项技能时，上下文窗口是如何变化的。

![此图展示了技能如何在上下文窗口中被触发。](./assets/05-fig.jpg)

*图注：技能通过系统提示词在上下文窗口中被触发。*

图中展示的操作顺序如下：

1. 开始时，上下文窗口中包含核心系统提示词、每个已安装技能的元数据，以及用户的初始消息；
2. Claude 通过调用 Bash 工具读取 `pdf/SKILL.md` 的内容，从而触发 PDF 技能；
3. Claude 选择读取随该技能打包的 `forms.md` 文件；
4. 最后，在加载了 PDF 技能中的相关指令后，Claude 继续推进并完成用户的任务。

### 技能与代码执行（Skills and code execution）

技能还可以包含代码，供 Claude 自行判断并作为工具来执行。

大语言模型在许多任务上表现出色，但某些操作更适合交给传统代码执行来完成。例如，通过生成 token 来对列表排序，其成本远高于直接运行一个排序算法。除了效率考量之外，许多应用还需要只有代码才能提供的确定性可靠性（deterministic reliability）。

在我们的示例中，PDF 技能包含一个预先编写好的 Python 脚本，用于读取 PDF 并提取所有表单字段。Claude 可以直接运行这个脚本，而无需把脚本本身或 PDF 文件加载进上下文。而且由于代码具有确定性，这一工作流既一致又可重复。

![此图展示了如何通过技能执行代码。](./assets/06-fig.jpg)

*图注：技能还可以包含代码，供 Claude 根据任务性质自行决定作为工具来执行。*

---

## 开发与评估技能（Developing and evaluating skills）

以下是开始编写和测试技能时的一些实用指导原则：

- **从评估出发（Start with evaluation）：**通过在代表性任务上运行智能体，观察它在哪些地方遇到困难或需要额外上下文，从而识别其能力中的具体缺口。然后逐步构建技能来弥补这些短板。
- **面向规模化组织结构（Structure for scale）：**当 `SKILL.md` 文件变得庞杂难以维护时，将其内容拆分为独立文件并加以引用。如果某些上下文彼此互斥或很少同时使用，将路径分开可以降低 token 消耗。最后，代码既可以作为可执行工具，也可以作为文档——必须明确告知 Claude 是直接运行脚本，还是将其读入上下文作为参考。
- **站在 Claude 的视角思考（Think from Claude’s perspective）：**观察 Claude 在真实场景中如何使用你的技能，并基于观察持续迭代：留意意料之外的执行轨迹，或者对特定上下文的过度依赖。要特别关注技能的 `name` 和 `description`，Claude 在决定是否针对当前任务触发某项技能时，正是依据这两项信息。
- **与 Claude 共同迭代（Iterate with Claude）：**在与 Claude 协作完成任务的过程中，让 Claude 把成功的做法和常见错误沉淀为技能中可复用的上下文与代码。如果它在使用某项技能完成任务时偏离了正轨，就让它自我反思哪里出了问题。这个过程能帮助你发现 Claude *真正*需要什么样的上下文，而不是试图在事前靠猜测来提前预判。

### 使用技能时的安全考量（Security considerations when using Skills）

技能通过指令和代码为 Claude 提供新能力。虽然这让它们非常强大，但也意味着恶意技能可能会在使用环境中引入漏洞，或者指示 Claude 窃取数据（exfiltrate data）以及执行非预期的操作。

我们建议仅从受信任的来源安装技能。如果确实需要安装来自信任度较低来源的技能，请在使用前对其进行彻底审计。先从阅读技能中打包的各个文件内容入手，理解它的实际作用，并特别留意代码依赖项以及图片、脚本等打包资源。同样，也要注意技能中是否存在指示 Claude 连接至可能不受信任的外部网络来源的指令或代码。

---

## 技能的未来（The future of Skills）

Agent Skills [现已获得支持](https://www.anthropic.com/news/skills)，覆盖 [Claude.ai](http://claude.ai)、Claude Code、Claude Agent SDK 以及 Claude Developer Platform。

在接下来的几周里，我们将继续添加支持创建、编辑、发现、分享和使用技能全生命周期的功能。我们尤其期待看到技能帮助组织和个人与 Claude 共享上下文与工作流。我们还将探索技能如何与[模型上下文协议（Model Context Protocol）](https://modelcontextprotocol.io/)（MCP）服务器形成互补——通过教会智能体更复杂的、涉及外部工具与软件的工作流来扩展能力。

展望更远的未来，我们希望让智能体能够自主创建、编辑和评估技能，让它们把自己形成有效的行为模式固化为可复用的能力。

技能是一个简单的概念，也有着同样简洁的格式。正是这种简洁性，让组织、开发者和终端用户能够更轻松地构建定制化智能体并赋予它们新能力。

我们非常期待看到大家用技能打造出怎样的成果。今天就从查阅我们的技能[文档](https://docs.claude.com/en/docs/agents-and-tools/agent-skills/overview)和[实践指南（cookbook）](https://github.com/anthropics/claude-cookbooks/tree/main/skills)开始吧。

---

## 致谢（Acknowledgments）

本文由 Barry Zhang、Keith Lazuka 和 Mahesh Murag 撰写，他们都非常喜欢文件夹。特别感谢 Anthropic 内部许多倡导、支持并共同打造 Skills 的伙伴。
