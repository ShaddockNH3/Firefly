---
title: Claude Code Best Practices · 全文译本
published: 2026-12-31
description: "CS 学习 · Anthropic《Claude Code: Best practices for agentic coding》中文译本"
category: CS
series: CS
seriesOrder: 1.010031
tags:
  - Anthropic
  - Engineering
  - Claude Code
  - Agent
  - 译本
track: CS 学习
subject: Anthropic
unlisted: true
draft: false
---

> [!NOTE] 来源与翻译说明
>
> - 原文：*Claude Code: Best practices for agentic coding*（[官方原文](https://www.anthropic.com/research/claude-code-best-practices)，发布于 2025 年 4 月 18 日，所属团队：Engineering）
> - 本篇为忠实中文译本，关键术语保留英文，代码块与命令保持原文；图示引自原文对应资源，个人笔记另见 [阅读笔记](../01-notes/)。
> - 版权归 Anthropic 所有，仅作学习阅读记录。

## 目录

- [1. 自定义你的环境设置（Customize your setup）](#1-自定义你的环境设置customize-your-setup)
  - [a. 创建 `CLAUDE.md` 文件](#a-创建-claudemd-文件)
  - [b. 调优你的 `CLAUDE.md` 文件](#b-调优你的-claudemd-文件)
  - [c. 精心维护 Claude 的允许工具列表](#c-精心维护-claude-的允许工具列表)
  - [d. 如果使用 GitHub，请安装 `gh` CLI](#d-如果使用-github请安装-gh-cli)
- [2. 赋予 Claude 更多工具（Give Claude more tools）](#2-赋予-claude-更多工具give-claude-more-tools)
  - [a. 让 Claude 使用 bash 工具](#a-让-claude-使用-bash-工具)
  - [b. 让 Claude 配合 MCP 使用](#b-让-claude-配合-mcp-使用)
  - [c. 使用自定义斜杠命令（custom slash commands）](#c-使用自定义斜杠命令custom-slash-commands)
- [3. 尝试常见工作流（Try common workflows）](#3-尝试常见工作流try-common-workflows)
  - [a. 探索、规划、编码、提交](#a-探索规划编码提交)
  - [b. 编写测试并提交；编写代码、迭代、提交](#b-编写测试并提交编写代码迭代提交)
  - [c. 编写代码、截取结果截图、迭代](#c-编写代码截取结果截图迭代)
  - [d. 安全的 YOLO 模式（Safe YOLO mode）](#d-安全的-yolo-模式safe-yolo-mode)
  - [e. 代码库问答（Codebase Q&A）](#e-代码库问答codebase-qa)
  - [f. 使用 Claude 与 git 交互](#f-使用-claude-与-git-交互)
  - [g. 使用 Claude 与 GitHub 交互](#g-使用-claude-与-github-交互)
  - [h. 使用 Claude 处理 Jupyter notebook](#h-使用-claude-处理-jupyter-notebook)
- [4. 优化你的工作流（Optimize your workflow）](#4-优化你的工作流optimize-your-workflow)
  - [a. 在指令中保持具体明确](#a-在指令中保持具体明确)
  - [b. 向 Claude 提供图片](#b-向-claude-提供图片)
  - [c. 提及希望 Claude 查看或处理的文件](#c-提及希望-claude-查看或处理的文件)
  - [d. 向 Claude 提供 URL](#d-向-claude-提供-url)
  - [e. 及早且频繁地纠偏](#e-及早且频繁地纠偏)
  - [f. 使用 `/clear` 保持上下文专注](#f-使用-clear-保持上下文专注)
  - [g. 对复杂工作流使用检查清单和草稿本](#g-对复杂工作流使用检查清单和草稿本)
  - [h. 向 Claude 传入数据](#h-向-claude-传入数据)
- [5. 使用无头模式自动化基础设施（Use headless mode to automate your infra）](#5-使用无头模式自动化基础设施use-headless-mode-to-automate-your-infra)
  - [a. 使用 Claude 进行 Issue 分拣（issue triage）](#a-使用-claude-进行-issue-分拣issue-triage)
  - [b. 将 Claude 用作代码检查工具（linter）](#b-将-claude-用作代码检查工具linter)
- [6. 通过多 Claude 工作流进阶（Uplevel with multi-Claude workflows）](#6-通过多-claude-工作流进阶uplevel-with-multi-claude-workflows)
  - [a. 让一个 Claude 写代码，用另一个 Claude 验证](#a-让一个-claude-写代码用另一个-claude-验证)
  - [b. 保留仓库的多个检出副本（checkouts）](#b-保留仓库的多个检出副本checkouts)
  - [c. 使用 `git worktrees`](#c-使用-git-worktrees)
  - [d. 将无头模式与自定义调度框架（harness）结合](#d-将无头模式与自定义调度框架harness结合)
- [致谢（Acknowledgments）](#致谢acknowledgments)

---

> [!IMPORTANT] Claude Code 最佳实践已迁移至官方文档
>
> 这篇博客文章已不再维护。如需获取最新的 Claude Code 最佳实践，请参阅[官方文档](https://code.claude.com/docs/en/best-practices)，该文档会随 Claude Code 的演进持续更新。

---

我们近期[发布了 Claude Code](https://www.anthropic.com/news/claude-3-7-sonnet)，这是一款面向智能体式编码（agentic coding）的命令行工具。Claude Code 最初作为一个研究项目开发，旨在为 Anthropic 的工程师和研究人员提供一种更原生的方式，将 Claude 融入他们的编码工作流。

Claude Code 在设计上有意保持底层且不预设观点（low-level and unopinionated），提供接近原始模型的访问能力，而不强制要求特定的工作流。这一设计理念造就了一款灵活、可定制、可脚本化且安全的强力工具。尽管功能强大，但这种灵活性对于初次接触智能体式编码工具的工程师而言存在一定的学习曲线——至少在他们摸索出适合自己的最佳实践之前是如此。

本文概述了一些经验证行之有效的通用模式，它们在 Anthropic 内部团队以及跨各类代码库、语言和环境使用 Claude Code 的外部工程师中均表现出色。这份清单中没有任何内容是一成不变或放之四海皆准的；请将这些建议视作起点。我们鼓励你多加实验，找到最适合自己的方式！

*想了解更多详细信息？我们在 [claude.ai/code](https://claude.ai/code) 提供的详尽文档涵盖了本文提及的所有功能，并提供了更多示例、实现细节和进阶技巧。*

## 1. 自定义你的环境设置（Customize your setup）

Claude Code 是一款能够自动将上下文拉入提示词的智能体式编码助手。这种上下文收集会消耗时间和 token，但你可以通过环境调优来加以优化。

### a. 创建 `CLAUDE.md` 文件

`CLAUDE.md` 是一个特殊文件，Claude 在启动对话时会自动将其拉入上下文。这使它成为记录以下内容的理想位置：

- 常用的 bash 命令
- 核心文件与工具函数
- 代码风格指南
- 测试说明
- 仓库协作礼仪（例如分支命名规范、使用 merge 还是 rebase 等）
- 开发环境配置（例如 `pyenv` 的使用方式、哪些编译器可用）
- 该项目特有的任何非预期行为或注意事项
- 你希望 Claude 记住的其他信息

`CLAUDE.md` 文件没有强制规定的格式。我们建议保持其简洁且便于人类阅读。例如：

```markdown
# Bash commands
- npm run build: Build the project
- npm run typecheck: Run the typechecker

# Code style
- Use ES modules (import/export) syntax, not CommonJS (require)
- Destructure imports when possible (eg. import { foo } from 'bar')

# Workflow
- Be sure to typecheck when you’re done making a series of code changes
- Prefer running single tests, and not the whole test suite, for performance
```

你可以将 `CLAUDE.md` 文件放置在以下几个位置：

- **仓库根目录**，或你运行 `claude` 的任意目录（最常见的用法）。将其命名为 `CLAUDE.md` 并提交到 git 中，以便在多个会话间以及团队内共享（推荐）；或者命名为 `CLAUDE.local.md` 并将其加入 `.gitignore`
- **你运行 `claude` 所在目录的任意父目录**。这在 monorepo 中尤为有用：例如你可以在 `root/foo` 下运行 `claude`，同时在 `root/CLAUDE.md` 和 `root/foo/CLAUDE.md` 中放置文件，两者都会被自动拉入上下文
- **你运行 `claude` 所在目录的任意子目录**。这是上一条的反向情形：在这种情况下，当你处理子目录中的文件时，Claude 会按需拉入对应的 `CLAUDE.md` 文件
- **你的主目录**（`~/.claude/CLAUDE.md`），其中的内容会应用于你所有的 *claude* 会话

运行 `/init` 命令时，Claude 会自动为你生成一份 `CLAUDE.md`。

### b. 调优你的 `CLAUDE.md` 文件

你的 `CLAUDE.md` 文件会成为 Claude 提示词的一部分，因此应当像打磨任何高频使用的提示词一样不断精炼它。一个常见错误是堆砌大量内容，却不对它的实际效果进行迭代验证。请花时间做实验，确定怎样的表达能让模型最好地遵循指令。

你可以手动向 `CLAUDE.md` 添加内容，也可以按下 `#` 键向 Claude 发出一条指令，它会自动将该指令整合进对应的 `CLAUDE.md` 中。许多工程师会在编码时频繁使用 `#` 来记录命令、文件和风格指南，随后将 `CLAUDE.md` 的改动一并提交，让团队其他成员也能从中受益。

在 Anthropic，我们偶尔会将 `CLAUDE.md` 文件交给[提示词改进器（prompt improver）](https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/prompt-improver)进行优化，并且经常调整指令措辞（例如加上“IMPORTANT”或“YOU MUST”以示强调），从而提升指令遵循度。

![Claude Code 工具允许列表](./assets/01-fig.png)

### c. 精心维护 Claude 的允许工具列表

默认情况下，Claude Code 会对任何可能修改你系统的操作请求权限：写入文件、许多 bash 命令、MCP 工具等。我们有意采用了这种保守的设计，以将安全性放在首位。你可以自定义允许列表（allowlist），放行那些你确认安全的额外工具，或是那些虽有潜在风险但易于撤销的工具（例如文件编辑、`git commit`）。

管理允许工具有四种方式：

- 在会话期间弹出提示时，**选择“Always allow”（始终允许）**。
- 在启动 Claude Code 后，**使用 `/permissions` 命令**向允许列表中添加或移除工具。例如，你可以添加 `Edit` 以始终允许文件编辑，添加 `Bash(git commit:*)` 以允许执行 git 提交，或添加 `mcp__puppeteer__puppeteer_navigate` 以允许通过 Puppeteer MCP 服务器进行页面导航。
- **手动编辑**你的 `.claude/settings.json` 或 `~/.claude.json`（我们建议将前者提交到版本控制中以便与团队共享）。
- **使用 `--allowedTools` CLI 参数**来设置特定于当前会话的权限。

### d. 如果使用 GitHub，请安装 `gh` CLI

Claude 知道如何使用 `gh` CLI 与 GitHub 交互，例如创建 issue、发起 pull request、读取评论等。即便没有安装 `gh`，Claude 仍然可以通过 GitHub API 或 MCP 服务器（如果你已安装）来完成操作。

## 2. 赋予 Claude 更多工具（Give Claude more tools）

Claude 可以访问你的 shell 环境，你可以像给自己准备工具一样，在里面为它搭建一系列便利的脚本和函数。它还可以通过 MCP 和 REST API 调用更复杂的工具。

### a. 让 Claude 使用 bash 工具

Claude Code 会继承你的 bash 环境，从而能够访问你拥有的所有工具。虽然 Claude 熟悉 unix 工具和 `gh` 这类常见实用程序，但如果缺少说明，它并不会了解你自定义的 bash 工具：

1. 告诉 Claude 工具的名称并附上使用示例
2. 告诉 Claude 运行 `--help` 来查看工具文档
3. 在 `CLAUDE.md` 中记录常用工具

### b. 让 Claude 配合 MCP 使用

Claude Code 既可以作为 MCP 服务器，也可以作为 MCP 客户端。作为客户端时，它可以通过三种方式连接到任意数量的 MCP 服务器并使用其工具：

- **在项目配置中**（在该目录下运行 Claude Code 时可用）
- **在全局配置中**（在所有项目中均可用）
- **在已提交到仓库的 `.mcp.json` 文件中**（任何在该代码库中工作的人均可用）。例如，你可以在 `.mcp.json` 中添加 Puppeteer 和 Sentry 服务器，这样每位参与该仓库的工程师都能开箱即用地使用它们。

使用 MCP 时，带 `--mcp-debug` 参数启动 Claude 往往也很有帮助，可用于排查配置问题。

### c. 使用自定义斜杠命令（custom slash commands）

对于需要反复执行的工作流——调试循环、日志分析等——可以将提示词模板存放在 `.claude/commands` 目录下的 Markdown 文件中。当你输入 `/` 时，这些模板就会出现在斜杠命令菜单中。你可以将这些命令提交到 git，供团队其他成员使用。

自定义斜杠命令可以包含特殊关键字 `$ARGUMENTS`，用于在调用命令时传入参数。

例如，下面是一个可用于自动拉取并修复 GitHub issue 的斜杠命令：

```markdown
Please analyze and fix the GitHub issue: $ARGUMENTS.

Follow these steps:

1. Use `gh issue view` to get the issue details
2. Understand the problem described in the issue
3. Search the codebase for relevant files
4. Implement the necessary changes to fix the issue
5. Write and run tests to verify the fix
6. Ensure code passes linting and type checking
7. Create a descriptive commit message
8. Push and create a PR

Remember to use the GitHub CLI (`gh`) for all GitHub-related tasks.
```

将上述内容保存至 `.claude/commands/fix-github-issue.md`，它就会在 Claude Code 中作为 `/project:fix-github-issue` 命令可用。之后你便可以使用例如 `/project:fix-github-issue 1234` 来让 Claude 修复 issue #1234。同样地，你也可以将自己的个人命令添加到 `~/.claude/commands` 目录中，以便在所有会话中使用。

## 3. 尝试常见工作流（Try common workflows）

Claude Code 不强制规定特定的工作流，让你能够按自己的方式灵活使用。在这一灵活性所提供的空间里，我们的用户社区中涌现出了多种高效使用 Claude Code 的成功模式：

### a. 探索、规划、编码、提交

这一通用工作流适用于许多问题：

1. **让 Claude 阅读相关的文件、图片或 URL**，既可以给出大致线索（“读取负责日志记录的文件”），也可以指定具体文件名（“读取 `logging.py`”），但要明确告诉它暂时不要编写任何代码。
   - 在这一环节，尤其是面对复杂问题时，你应当考虑大力使用子智能体（subagents）。告诉 Claude 使用子智能体去核实细节或调研它可能存在的具体问题（尤其是在对话或任务早期），往往能保留上下文的可用容量，而且在效率损耗方面几乎没有明显代价。
2. **让 Claude 针对特定问题制定计划**。我们建议使用“think”一词来触发扩展思考模式（extended thinking mode），这能给 Claude 额外的计算时间，以更彻底地评估备选方案。以下特定短语在系统中直接映射为逐级递增的思考预算（thinking budget）：“think” < “think hard” < “think harder” < “ultrathink”。每一级都会为 Claude 分配更多思考预算。
   - 如果这一步的结果看起来合理，你可以让 Claude 将其计划创建为一份文档或一个 GitHub issue，这样即便后续实现（第 3 步）不尽如人意，你也可以重置回这一节点。
3. **让 Claude 用代码实现它的方案**。此时也很适合明确要求它在实现各个部分的同时，主动验证方案的合理性。
4. **让 Claude 提交结果并创建 pull request**。如适用，此时也是让 Claude 更新 README 或变更日志（changelog）以说明刚刚所做改动的合适时机。

第 1、2 步至关重要——缺少这两步，Claude 往往会直接跳入编码实现。虽然有时你确实需要如此，但对于需要前期深度思考的问题，先让 Claude 调研和规划会显著提升表现。

### b. 编写测试并提交；编写代码、迭代、提交

对于易于通过单元测试、集成测试或端到端测试加以验证的改动，这是 Anthropic 最喜欢的工作流。在智能体式编码的加持下，测试驱动开发（test-driven development，TDD）变得更加强大：

1. **让 Claude 根据预期的输入/输出对编写测试**。明确说明你正在进行测试驱动开发，这样即便某项功能在代码库中尚不存在，它也会避免编写 mock 实现。
2. **告诉 Claude 运行测试并确认它们失败**。明确告诉它在这个阶段不要编写任何实现代码，通常会很有帮助。
3. **当你对测试感到满意时，让 Claude 提交这些测试**。
4. **让 Claude 编写能够通过测试的代码**，同时指示它不要修改测试。告诉 Claude 持续进行，直到所有测试全部通过。通常这需要经历几轮迭代：Claude 编写代码、运行测试、调整代码、再次运行测试。
   - 在这一阶段，让它通过独立的子智能体去验证实现是否对测试过拟合（overfitting），可能会很有帮助。
5. **当你对改动感到满意时，让 Claude 提交代码**。

当 Claude 有一个清晰的迭代目标时——无论是视觉设计稿、测试用例还是其他形式的输出——它的表现最为出色。通过提供像测试这样的预期输出，Claude 就能做出修改、评估结果并逐步改进，直到成功。

### c. 编写代码、截取结果截图、迭代

与测试工作流类似，你也可以为 Claude 提供视觉目标：

1. **为 Claude 提供截取浏览器截图的方式**（例如通过 [Puppeteer MCP 服务器](https://github.com/modelcontextprotocol/servers/tree/c19925b8f0f2815ad72b08d2368f0007c86eb8e6/src/puppeteer)、[iOS 模拟器 MCP 服务器](https://github.com/joshuayoes/ios-simulator-mcp)，或者手动复制/粘贴截图给 Claude）。
2. **向 Claude 提供视觉设计稿（visual mock）**：复制/粘贴、拖放图片，或提供图片文件路径均可。
3. **让 Claude 用代码实现该设计**，对结果进行截图，并不断迭代，直到结果与设计稿一致。
4. **当你满意后，让 Claude 提交代码**。

和人类一样，Claude 的输出往往会随着迭代而显著提升。第一版或许已经不错，但经过 2 到 3 轮迭代后，效果通常会好得多。为 Claude 提供查看自身输出的工具，能获得最佳效果。

![安全 YOLO 模式](./assets/02-fig.png)

### d. 安全的 YOLO 模式（Safe YOLO mode）

除了全程监督 Claude，你还可以使用 `claude --dangerously-skip-permissions` 来跳过所有权限检查，让 Claude 不受中断地工作直至完成。这非常适合修复 lint 错误或生成样板代码（boilerplate code）之类的工作流。

允许 Claude 运行任意命令存在风险，可能导致数据丢失、系统损坏，甚至数据外泄（例如通过提示词注入攻击 / prompt injection attacks）。为将这些风险降至最低，请在没有互联网访问权限的容器中使用 `--dangerously-skip-permissions`。你可以参考这份使用 Docker Dev Containers 的[参考实现](https://github.com/anthropics/claude-code/tree/main/.devcontainer)。

### e. 代码库问答（Codebase Q&A）

在熟悉一个新代码库时，可以将 Claude Code 用于学习与探索。你可以像结对编程时询问项目中的另一位工程师那样向 Claude 提问。Claude 可以以智能体方式搜索代码库，回答诸如此类的常规问题：

- 日志系统是怎么工作的？
- 我该如何创建一个新的 API 端点？
- `foo.rs` 第 134 行的 `async move { ... }` 是做什么的？
- `CustomerOnboardingFlowImpl` 处理了哪些边界情况？
- 为什么我们在第 333 行调用 `foo()` 而不是 `bar()`？
- `baz.py` 第 334 行的代码在 Java 中等价于什么？

在 Anthropic，以这种方式使用 Claude Code 已成为我们核心的新人上手（onboarding）工作流，显著缩短了熟悉项目的时间，也减轻了其他工程师的负担。这无需任何特殊提示技巧！直接提问，Claude 就会自行探索代码寻找答案。

![使用 Claude 与 git 交互](./assets/03-fig.png)

### f. 使用 Claude 与 git 交互

Claude 能够高效地处理许多 git 操作。许多 Anthropic 工程师有 90% 以上的 *git* 交互都是通过 Claude 完成的：

- **搜索 *git* 历史记录**，回答诸如“哪些改动进入了 v1.2.3？”“这个特定功能由谁负责？”或“为什么这个 API 会设计成这样？”之类的问题。明确提示 Claude 查阅 git 历史来回答此类问题会很有帮助。
- **编写提交信息（commit messages）**。Claude 会自动查看你的改动和近期历史记录，结合所有相关上下文来撰写提交信息。
- **处理复杂的 git 操作**，例如回退文件、解决 rebase 冲突，以及对比与移植补丁（patches）。

### g. 使用 Claude 与 GitHub 交互

Claude Code 可以管理许多 GitHub 交互操作：

- **创建 pull request**：Claude 理解简写“pr”，并会根据 diff 和周边上下文生成合适的提交信息。
- **对简单的代码评审意见做一次性修复**：只需告诉它修复你 PR 上的评论（可选地提供更具体的指示），完成后推送回 PR 分支即可。
- **修复失败的构建**或 linter 警告。
- **对未关闭的 issue 进行分类与分拣**：让 Claude 遍历未关闭的 GitHub issues 即可。

这让你既免去了记忆 `gh` 命令行语法的负担，又自动化了日常例行任务。

### h. 使用 Claude 处理 Jupyter notebook

Anthropic 的研究人员和数据科学家会使用 Claude Code 读写 Jupyter notebook。Claude 能够解读输出结果（包括图像），提供了一种快速探索数据和与数据交互的方式。这没有强制要求的提示词或工作流，但我们推荐的做法是在 VS Code 中将 Claude Code 和 `.ipynb` 文件并排打开。

在向同事展示之前，你也可以让 Claude 清理或美化你的 Jupyter notebook。明确告诉它要让 notebook 或其数据可视化“美观悦目（aesthetically pleasing）”，往往有助于提醒它当前正在针对人类的浏览体验进行优化。

## 4. 优化你的工作流（Optimize your workflow）

以下建议适用于所有工作流：

### a. 在指令中保持具体明确

指令越具体明确，Claude Code 的成功率就会显著提高——尤其是在首次尝试时。一开始就给出清晰的方向，能减少后续纠偏的需要。

例如：

| 不佳（Poor） | 更好（Good） |
| :--- | :--- |
| 为 `foo.py` 添加测试（add tests for foo.py） | 为 `foo.py` 编写一个新的测试用例，覆盖用户已登出的边界情况。避免使用 mocks（write a new test case for foo.py, covering the edge case where the user is logged out. avoid mocks） |
| 为什么 `ExecutionFactory` 有这么奇怪的 API？（why does ExecutionFactory have such a weird api?） | 查阅 `ExecutionFactory` 的 git 历史记录，总结它的 API 是如何演变而来的（look through ExecutionFactory's git history and summarize how its api came to be） |
| 添加一个日历组件（add a calendar widget） | 查看首页现有组件的实现方式，理解其模式，特别是代码与接口是如何分离的。`HotDogWidget.php` 是一个很好的起点。然后遵循该模式实现一个新的日历组件，让用户能够选择月份，并支持向前/向后翻页以选择年份。除了代码库其余部分已经使用的库之外，不要依赖其他库，从零实现。（look at how existing widgets are implemented on the home page to understand the patterns and specifically how code and interfaces are separated out. HotDogWidget.php is a good example to start with. then, follow the pattern to implement a new calendar widget that lets the user select a month and paginate forwards/backwards to pick a year. Build from scratch without libraries other than the ones already used in the rest of the codebase.） |

Claude 可以推断意图，但它无法读心。指令越具体，结果就越贴合预期。

![向 Claude 提供图片](./assets/04-fig.png)

### b. 向 Claude 提供图片

通过以下几种方式，Claude 在处理图片和图表方面表现出色：

- **粘贴截图**（实用技巧：在 macOS 中按 `cmd+ctrl+shift+4` 将截图复制到剪贴板，然后按 `ctrl+v` 粘贴。注意这里不是 Mac 上通常用于粘贴的 `cmd+v`，并且该方法在远程环境下不可用。）
- **拖放**：将图片直接拖入提示词输入框
- **提供文件路径**：直接给出图片的路径

在将设计稿作为 UI 开发的参考点，以及借助可视化图表进行分析和调试时，这尤其有用。即便你没有在上下文中加入视觉素材，明确告诉 Claude 结果的视觉美观程度有多重要，依然会很有帮助。

![提及希望 Claude 查看或处理的文件](./assets/05-fig.png)

### c. 提及希望 Claude 查看或处理的文件

使用 Tab 自动补全（tab-completion）快速引用仓库中任意位置的文件或文件夹，帮助 Claude 找到或更新正确的资源。

![向 Claude 提供 URL](./assets/06-fig.png)

### d. 向 Claude 提供 URL

在提示词旁粘贴具体的 URL，让 Claude 抓取并阅读。为避免针对同一域名（例如 `docs.foo.com`）反复弹出权限提示，可以使用 `/permissions` 将这些域名加入你的允许列表。

### e. 及早且频繁地纠偏

虽然自动接受模式（auto-accept mode，按 `shift+tab` 切换）可以让 Claude 自主工作，但通常来说，作为积极的协作者去引导 Claude 的做法会得到更好的结果。一开始就把任务向 Claude 解释透彻能带来最佳效果，不过你也可以随时对 Claude 进行纠偏。

以下四个工具可用于纠偏：

- 在编码前**让 Claude 先制定计划**。明确告诉它在你确认计划看起来没问题之前不要编写代码。
- 在任何阶段（思考、工具调用、文件编辑）**按 Escape 中断** Claude，这会保留当前上下文，方便你重新指引方向或补充指令。
- **双击 Escape 回跳至历史记录**，编辑先前的提示词并探索不同的方向。你可以反复编辑提示词，直到获得满意的结果。
- **让 Claude 撤销改动**，通常与第 2 项结合使用，以便改用另一种方案。

尽管 Claude Code 偶尔能一次就完美解决问题，但善用这些纠偏工具通常能更快地产出更好的解决方案。

### f. 使用 `/clear` 保持上下文专注

在长会话中，Claude 的上下文窗口可能会被无关的对话、文件内容和命令塞满。这会降低性能，有时还会分散 Claude 的注意力。在不同任务之间请频繁使用 `/clear` 命令来重置上下文窗口。

### g. 对复杂工作流使用检查清单和草稿本

对于步骤繁多或需要穷尽处理的庞大任务——如代码迁移、修复大量 lint 错误或运行复杂的构建脚本——可以让 Claude 将一个 Markdown 文件（甚至是一个 GitHub issue！）作为检查清单（checklist）和工作草稿本（scratchpad），以此提升表现。

例如，要修复大量 lint 问题，你可以这样做：

1. **告诉 Claude 运行 lint 命令**，并将所有产生的错误（包含文件名和行号）写入一份 Markdown 检查清单
2. **指示 Claude 逐条处理每个问题**，每修复并验证通过一条后再打勾，然后继续处理下一条

### h. 向 Claude 传入数据

向 Claude 提供数据有多种方式：

- **复制并粘贴**，直接放进提示词中（最常见的做法）
- **通过管道（pipe）传入 Claude Code**（例如 `cat foo.txt | claude`），对日志、CSV 和大型数据尤为有用
- **告诉 Claude 去拉取数据**，方式包括 bash 命令、MCP 工具或自定义斜杠命令
- **让 Claude 读取文件**或抓取 URL（对图片同样适用）

大多数会话都会组合使用以上方法。例如，你可以先通过管道传入一份日志文件，再告诉 Claude 使用某个工具拉取额外上下文来调试日志。

## 5. 使用无头模式自动化基础设施（Use headless mode to automate your infra）

Claude Code 内置了[无头模式（headless mode）](https://docs.anthropic.com/en/docs/agents-and-tools/claude-code/overview#automate-ci-and-infra-workflows)，适用于 CI、pre-commit 钩子、构建脚本及自动化等非交互场景。使用 `-p` 参数并传入提示词即可启用无头模式，使用 `--output-format stream-json` 则可获得流式 JSON 输出。

请注意，无头模式不会在会话之间持久化状态。每次运行都需要重新触发。

### a. 使用 Claude 进行 Issue 分拣（issue triage）

无头模式可以驱动由 GitHub 事件触发的自动化流程，例如当仓库中创建新 issue 时。例如，公开的 [Claude Code 仓库](https://github.com/anthropics/claude-code/blob/main/.github/actions/claude-issue-triage-action/action.yml)就会使用 Claude 在新 issue 到达时进行检查，并打上合适的标签。

### b. 将 Claude 用作代码检查工具（linter）

Claude Code 可以提供超出传统 lint 工具检测范围的[主观代码评审（subjective code reviews）](https://github.com/anthropics/claude-code-action/blob/main/action.yml)，识别诸如拼写错误、过时的注释、具有误导性的函数或变量命名等问题。

## 6. 通过多 Claude 工作流进阶（Uplevel with multi-Claude workflows）

除了单独使用之外，一些最强大的应用方式在于并行运行多个 Claude 实例：

### a. 让一个 Claude 写代码，用另一个 Claude 验证

一种简单却行之有效的做法是：让一个 Claude 编写代码，同时让另一个 Claude 进行评审或测试。就像与多位工程师协作一样，有时拥有相互独立的上下文会大有裨益：

1. 用 Claude 编写代码
2. 运行 `/clear`，或在另一个终端中启动第二个 Claude
3. 让第二个 Claude 评审第一个 Claude 的工作
4. 启动另一个 Claude（或再次运行 `/clear`），同时读取代码和评审反馈
5. 让这个 Claude 根据反馈修改代码

对于测试也可以采用类似的做法：让一个 Claude 编写测试，再让另一个 Claude 编写代码以通过测试。你甚至可以让多个 Claude 实例之间互相通信——为它们分配各自的工作草稿本，并告诉它们分别应该写入哪一份、读取哪一份。

这种分工隔离所产出的结果，往往优于让单个 Claude 包办一切。

### b. 保留仓库的多个检出副本（checkouts）

与其干等 Claude 完成每一步，许多 Anthropic 工程师会这样做：

1. 在不同文件夹中**创建 3 到 4 个 git 检出副本（checkouts）**
2. 在独立的终端标签页中**打开每个文件夹**
3. **在每个文件夹中启动 Claude**，各自处理不同的任务
4. **轮流切换查看**各处进度，并批准/拒绝权限请求

### c. 使用 `git worktrees`

这种方法在应对多个相互独立的任务时大放异彩，是多个检出副本的更轻量替代方案。Git worktree 允许你将同一仓库的多个分支检出到不同的目录中。每个 worktree 都拥有各自独立的工作目录和文件，同时共享同一份 Git 历史和 reflog。

使用 git worktrees 能让你针对项目的不同部分同时运行多个 Claude 会话，每个会话专注于各自独立的任务。例如，你可以让一个 Claude 重构认证系统，同时让另一个 Claude 构建完全无关的数据可视化组件。由于任务互不重叠，每个 Claude 都能全速推进，无需等待彼此的改动，也无需处理合并冲突：

1. **创建 worktrees**：`git worktree add ../project-feature-a feature-a`
2. **在每个 worktree 中启动 Claude**：`cd ../project-feature-a && claude`
3. 按需**创建更多 worktrees**（在新的终端标签页中重复第 1、2 步）

一些实用提示：

- 使用一致的命名约定
- 每个 worktree 保持一个独立的终端标签页
- 如果你在 Mac 上使用 iTerm2，请[设置通知](https://docs.anthropic.com/en/docs/agents-and-tools/claude-code/overview#notification-setup)，以便在 Claude 需要你留意时收到提醒
- 为不同的 worktree 使用独立的 IDE 窗口
- 完成后及时清理：`git worktree remove ../project-feature-a`

### d. 将无头模式与自定义调度框架（harness）结合

`claude -p`（无头模式）可以将 Claude Code 以编程方式集成到更大型的工作流中，同时复用它内置的工具和系统提示词。使用无头模式主要有两种核心模式：

1. **扇出（Fanning out）**：用于处理大规模迁移或分析（例如分析数百份日志的情感倾向，或分析数千份 CSV）：
   1. 让 Claude 编写一个脚本来生成任务列表。例如，生成一份需要从框架 A 迁移到框架 B 的 2000 个文件清单。
   2. 遍历任务列表，逐个以编程方式调用 Claude，并为其指定任务与可用工具集。例如：`claude -p "migrate foo.py from React to Vue. When you are done, you MUST return the string OK if you succeeded, or FAIL if the task failed." --allowedTools Edit Bash(git commit:*)`
   3. 多次运行脚本并迭代优化你的提示词，直到获得预期结果。
2. **管道化（Pipelining）**：将 Claude 集成到现有的数据/处理管道中：
   1. 调用 `claude -p "<your prompt>" --json | your_command`，其中 `your_command` 是处理管道中的下一步
   2. 就是这么简单！JSON 输出（可选）有助于提供结构化格式，便于后续自动化处理。

在上述两种用例中，使用 `--verbose` 参数都有助于调试对 Claude 的调用。在生产环境中，我们通常建议关闭 verbose 模式，以获得更整洁的输出。

你在使用 Claude Code 时有哪些技巧和最佳实践？欢迎 @AnthropicAI，让我们看看你正在构建什么！

## 致谢（Acknowledgments）

本文由 Boris Cherny 撰写。这项工作汲取了来自更广泛 Claude Code 用户社区的最佳实践，他们富有创造力的做法和工作流不断启发着我们。同时特别感谢 Daisy Hollman、Ashwin Bhat、Cat Wu、Sid Bidasaria、Cal Rueb、N.T.A.、Barry Zhang、Drew Hodun 以及 Anthropic 的众多其他工程师——他们关于 Claude Code 的宝贵见解与实践经验帮助塑造了这些建议。
