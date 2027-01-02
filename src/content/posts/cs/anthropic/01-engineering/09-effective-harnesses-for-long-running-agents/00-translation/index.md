---
title: Effective Harnesses for Long-Running Agents · 全文译本
published: 2026-12-31
description: "CS 学习 · Anthropic《Effective harnesses for long-running agents》中文译本"
category: CS
series: CS
seriesOrder: 1.010091
tags:
  - Anthropic
  - Engineering
  - Agent
  - Harness
  - 译本
track: CS 学习
subject: Anthropic
unlisted: true
draft: false
---

> [!NOTE] 来源与翻译说明
>
> - 原文：Anthropic Engineering, *Effective harnesses for long-running agents*（[官方原文](https://www.anthropic.com/research/effective-harnesses-for-long-running-agents)，发布于 2025 年 11 月 26 日，所属团队：Engineering）
> - 本篇为忠实中文译本，关键术语保留英文；图示下载自原文对应资源，个人笔记另见 [阅读笔记](../01-notes/)。
> - 版权归 Anthropic 所有，仅作学习阅读记录。

## 目录

- [长时程智能体面临的问题（The long-running agent problem）](#长时程智能体面临的问题the-long-running-agent-problem)
- [环境管理（Environment management）](#环境管理environment-management)
  - [功能清单（Feature list）](#功能清单feature-list)
  - [增量推进（Incremental progress）](#增量推进incremental-progress)
  - [测试（Testing）](#测试testing)
- [快速进入状态（Getting up to speed）](#快速进入状态getting-up-to-speed)
- [智能体失败模式与解决方案（Agent failure modes and solutions）](#智能体失败模式与解决方案agent-failure-modes-and-solutions)
- [未来工作（Future work）](#未来工作future-work)
- [致谢（Acknowledgments）](#致谢acknowledgments)

---

随着 AI 智能体（AI agents）能力日益增强，开发者越来越多地让它们承担需要持续数小时甚至数天的复杂任务。然而，如何让智能体在多个上下文窗口（context windows）之间持续、稳定地推进工作，仍然是一个尚未完全解决的问题。

长时程智能体（long-running agents）面临的核心挑战在于：它们必须在彼此独立的会话（discrete sessions）中工作，而且每一个新会话开始时，都对先前发生过的事情毫无记忆。不妨想象一个由工程师轮班协作的软件项目：每位新接班的工程师到岗时，都完全不记得上一班发生过什么。由于上下文窗口容量有限，而大多数复杂项目又无法在单个窗口内完成，智能体需要一种机制来弥合不同编码会话之间的断层。

我们开发了一套双管齐下的解决方案，使 [Claude Agent SDK](https://platform.claude.com/docs/en/agent-sdk/overview) 能够在多个上下文窗口之间高效运行：**初始化智能体（initializer agent）**在首次运行时搭建环境；**编码智能体（coding agent）**则负责在后续每个会话中取得增量进展，同时为下一个会话留下清晰的产物（artifacts）。你可以在配套的[快速入门（quickstart）](https://github.com/anthropics/claude-quickstarts/tree/main/autonomous-coding)中找到代码示例。

---

## 长时程智能体面临的问题（The long-running agent problem）

Claude Agent SDK 是一个强大的通用智能体框架（agent harness），擅长编码以及其他需要模型调用工具来收集上下文、进行规划并执行的任务。它具备压缩（compaction）等上下文管理能力，使智能体能够在不耗尽上下文窗口的情况下持续推进任务。从理论上讲，有了这样的配置，智能体应该可以无限期地持续产出有价值的工作。

然而，仅有压缩是不够的。在开箱即用的情况下，即便是像 Opus 4.5 这样的前沿编码模型，在 Claude Agent SDK 上跨多个上下文窗口循环运行，如果只收到一个高层次的提示词——例如「构建一个 [claude.ai](http://claude.ai) 的克隆版」——也无法构建出生产级别的 Web 应用。

Claude 的失败表现为两种模式。第一种是智能体倾向于一次做太多事情——本质上是在试图一次性把整个应用「一把写完（one-shot）」。这往往导致模型在实现过程中耗尽上下文，给下一个会话留下一个只实现了一半且缺乏文档记录的功能。随后的智能体不得不去猜测之前发生了什么，并花大量时间尝试让基础应用重新跑起来。即便启用了压缩机制，这种情况仍会发生，因为压缩并不总能向下一个智能体传递完全清晰的指令。

第二种失败模式通常出现在项目后期。在部分功能已经构建完成后，后续的某个智能体实例环顾四周，看到已经取得了一些进展，便直接宣布整个任务已经完成。

这就把问题拆解成了两个部分。首先，我们需要搭建一个初始环境，为提示词所要求的*所有*功能奠定基础，从而引导智能体一步一步、逐个功能地推进工作。其次，我们应该提示每个智能体朝着目标取得增量进展，同时在会话结束时将环境保持在「干净状态（clean state）」。所谓「干净状态」，是指那种适合直接合并到主分支的代码：没有重大 bug，代码整洁且文档完善，总体上开发者无需先清理一堆无关的烂摊子，就能轻松开始新功能的开发。

在内部实验中，我们通过一套由两部分组成的方案解决了这些问题：

1. 初始化智能体（Initializer agent）：第一个智能体会话使用专门的提示词，要求模型搭建初始环境：一个 `init.sh` 脚本、一份记录智能体已完成工作的 `claude-progress.txt` 日志文件，以及一次显示新增了哪些文件的初始 git 提交。
2. 编码智能体（Coding agent）：之后的每一个会话都要求模型取得增量进展，并留下结构化的更新记录。[^1]

这里的关键洞察在于：找到一种方式，让智能体在面对全新的上下文窗口时能快速理解当前的工作状态——这一点通过 `claude-progress.txt` 文件配合 git 历史记录得以实现。这些实践的灵感，正是源自优秀软件工程师日常的工作方式。

---

## 环境管理（Environment management）

在更新后的 [Claude 4 提示词指南（Claude 4 prompting guide）](https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/claude-4-best-practices#multi-context-window-workflows)中，我们分享了一些多上下文窗口工作流的最佳实践，其中包括一种「为第一个上下文窗口使用不同提示词」的框架结构。这个「不同的提示词」要求初始化智能体为环境配置好未来编码智能体高效工作所需的全部必要上下文。下面，我们将更深入地介绍这种环境中的几个关键组件。

### 功能清单（Feature list）

为了解决智能体试图一把写完应用，或过早判定项目完成的问题，我们提示初始化智能体根据用户的初始提示词进行扩展，编写一份全面的功能需求文件。在 [claude.ai](http://claude.ai) 克隆应用的示例中，这意味着超过 200 项功能，例如「用户可以打开新对话、输入查询、按回车键并看到 AI 回复」。所有这些功能最初都被标记为「未通过（failing）」，以便后续的编码智能体清楚地了解完整功能全貌应该是什么样。

```json
{
    "category": "functional",
    "description": "New chat button creates a fresh conversation",
    "steps": [
      "Navigate to main interface",
      "Click the 'New Chat' button",
      "Verify a new conversation is created",
      "Check that chat area shows welcome state",
      "Verify conversation appears in sidebar"
    ],
    "passes": false
  }
```

我们提示编码智能体在编辑这个文件时，只允许修改 `passes` 字段的状态，并使用了措辞强硬的指令，例如「删除或编辑测试是不可接受的，因为这可能会导致功能缺失或出现 bug（It is unacceptable to remove or edit tests because this could lead to missing or buggy functionality.）」。经过一番实验，我们最终选用了 JSON 格式来存储这份清单，因为与 Markdown 文件相比，模型更不容易不当修改或覆盖 JSON 文件。

### 增量推进（Incremental progress）

有了这一初始环境脚手架后，下一轮的编码智能体就被要求每次只处理一个功能。事实证明，这种增量式方法对于纠正智能体一次做太多事情的倾向至关重要。

即使开始增量推进了，模型在修改代码后依然必须将环境保持在干净状态。在我们的实验中，诱发这种行为最有效的方法是要求模型使用具有描述性的提交信息将进度提交到 git，并在进度文件中写下自己的工作摘要。这使得模型能够利用 git 回滚有问题的代码改动，并恢复代码库的可工作状态。

这些做法还提升了效率，因为智能体不再需要猜测之前发生了什么，也不用花时间尝试让基础应用重新运行起来。

### 测试（Testing）

我们观察到的最后一个主要失败模式是：Claude 倾向于在没有经过充分测试的情况下就把某个功能标记为完成。在缺乏明确提示时，Claude 往往会修改代码，甚至用单元测试或针对开发服务器的 `curl` 命令做一些测试，但却没能意识到该功能在端到端（end-to-end）层面并不能正常工作。

在构建 Web 应用的场景下，只要明确提示 Claude 使用浏览器自动化工具，并像人类用户一样完成所有测试，它大多就能很好地完成功能的端到端验证。

![Claude 在测试 claude.ai 克隆应用时通过 Puppeteer MCP 服务器截取的屏幕截图。](./assets/01-fig.gif)

*Claude 在测试 claude.ai 克隆应用时通过 Puppeteer MCP 服务器截取的屏幕截图。*

为 Claude 提供这类测试工具极大地提升了表现，因为智能体能够发现并修复仅靠阅读代码并不明显的 bug。

目前仍存在一些局限，例如 Claude 视觉能力以及浏览器自动化工具的限制，使得它难以识别所有类型的 bug。举例来说，Claude 无法通过 Puppeteer MCP 看到浏览器原生的弹窗（alert modals），因此依赖这类弹窗的功能往往更容易出 bug。

---

## 快速进入状态（Getting up to speed）

在上述机制全部就位后，我们会提示每一个编码智能体执行一系列步骤来理清现状；其中有些步骤虽然相当基础，但依然很有帮助：

1. *运行 `pwd` 查看当前所在的工作目录。你只能编辑该目录中的文件。*
2. *阅读 git 日志和进度文件，了解最近刚刚完成了哪些工作。*
3. *阅读功能清单文件，选择优先级最高且尚未完成的功能开始实现。*

这种做法在每个会话中都能为 Claude 节省一些 token，因为它不必自己摸索如何测试代码。此外，让初始化智能体编写一个能够启动开发服务器的 `init.sh` 脚本，并在实现新功能之前先跑一遍基础的端到端测试，也非常有帮助。

在 claude.ai 克隆应用的例子中，这意味着智能体每次都会先启动本地开发服务器，然后使用 Puppeteer MCP 新建对话、发送消息并接收回复。这确保了 Claude 能够迅速发现应用是否被留在了损坏状态，并立即修复现有 bug。如果智能体不先检查就直接开始实现新功能，很可能会让问题变得更糟。

综合以上安排，一个典型的会话会以下列助手消息开场：

```text
[Assistant] I'll start by getting my bearings and understanding the current state of the project.
[Tool Use] <bash - pwd>
[Tool Use] <read - claude-progress.txt>
[Tool Use] <read - feature_list.json>
[Assistant] Let me check the git log to see recent work.
[Tool Use] <bash - git log --oneline -20>
[Assistant] Now let me check if there's an init.sh script to restart the servers.
<Starts the development server>
[Assistant] Excellent! Now let me navigate to the application and verify that some fundamental features are still working.
<Tests basic functionality>
[Assistant] Based on my verification testing, I can see that the fundamental functionality is working well. The core chat features, theme switching, conversation loading, and error handling are all functioning correctly. Now let me review the tests.json file more comprehensively to understand what needs to be implemented next.
<Starts work on a new feature>
```

---

## 智能体失败模式与解决方案（Agent failure modes and solutions）

| 问题（Problem） | 初始化智能体行为（Initializer Agent Behavior） | 编码智能体行为（Coding Agent Behavior） |
| :--- | :--- | :--- |
| Claude 过早宣布整个项目已经胜利完成。 | 建立功能清单文件：根据输入规范，创建一个结构化的 JSON 文件，列出各项端到端功能描述。 | 在会话开始时读取功能清单文件，选择单个功能开始开发。 |
| Claude 将环境留在存在 bug 或进度缺乏文档记录的状态。 | 初始化 git 仓库，并编写进度笔记文件。 | 会话开始时读取进度笔记文件和 git 提交日志，并在开发服务器上运行基础测试以捕获任何未记录的 bug。会话结束时编写 git 提交并更新进度记录。 |
| Claude 过早地将功能标记为已完成。 | 建立功能清单文件。 | 对所有功能进行自我验证。只有在经过仔细测试后，才将功能标记为「通过（passing）」。 |
| Claude 不得不花时间摸索如何运行应用。 | 编写一个能够启动开发服务器的 `init.sh` 脚本。 | 会话开始时先读取 `init.sh`。 |

*总结长时程 AI 智能体中四种常见的失败模式与对应解决方案。*

---

## 未来工作（Future work）

这项研究展示了长时程智能体框架中的一种可能方案，使模型能够在多个上下文窗口之间持续取得增量进展。然而，仍有若干开放问题有待探索。

最值得注意的是，目前尚不清楚是单一的通用编码智能体跨上下文表现更好，还是多智能体架构（multi-agent architecture）能够实现更优的性能。按常理推断，诸如测试智能体、质量保证智能体或代码清理智能体等专门化的智能体，或许能在软件开发生命周期的各个子任务上做得更出色。

此外，这个演示项目是针对全栈 Web 应用开发进行优化的。未来的一个方向是将这些发现推广到其他领域。这些经验教训中的一部分甚至全部，很可能会适用于诸如科学研究或金融建模等领域所需的长时程智能体任务。

---

## 致谢（Acknowledgments）

本文由 Justin Young 撰写。特别感谢 David Hershey、Prithvi Rajasakeran、Jeremy Hadfield、Naia Bouscal、Michael Tingley、Jesse Mu、Jake Eaton、Marius Buleandara、Maggie Vo、Pedram Navid、Nadine Yasser 和 Alex Notov 的贡献。

这项工作凝聚了 Anthropic 多个团队的共同努力——正是他们让 Claude 能够安全地执行长时程自主软件工程，尤其是 Code RL 与 Claude Code 团队。有兴趣参与贡献的候选人欢迎前往 [anthropic.com/careers](http://anthropic.com/careers) 申请。

[^1]: 在此语境下，我们之所以称它们为不同的智能体，仅仅是因为它们的初始用户提示词（initial user prompts）不同。除此之外，系统提示词（system prompt）、工具集合以及整体的智能体框架（agent harness）都是完全相同的。
