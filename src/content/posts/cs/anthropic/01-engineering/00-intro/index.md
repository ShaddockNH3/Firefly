---
title: Engineering 前言
published: 2026-12-29
description: "CS 学习 · Anthropic Engineering 文章整理与阅读记录"
category: CS
series: CS
seriesOrder: 1.01
tags:
  - Anthropic
  - Engineering
track: CS 学习
subject: Anthropic
unlisted: true
draft: false
---

## 说明

这个目录用于整理 [Anthropic Engineering](https://www.anthropic.com/engineering) 及早期归于 Research 的工程向核心文章译本、阅读笔记与工程总结。

由于该板块后续会收录较多文章，每篇文章单独建一个编号子目录（参考 `openai/01-building-agents/` 结构），并按原文发布时间从早到晚排序：

```text
01-engineering/
├── 00-intro/
├── 01-<slug>/
│   ├── 00-translation/   # 全文译本 + assets/
│   └── 01-notes/         # （按需）阅读笔记
└── 02-<slug>/
```

`seriesOrder` 统一采用 `1.01` + 3 位篇号 + 1 位子页号（`1` 为译本，`2` 为笔记，例如第 1 篇为 `1.010011` / `1.010012`，第 6 篇为 `1.010061` / `1.010062`），确保所有文章都落在 `(1.01, 1.02)` 区间内，最多可容纳 999 篇而不与后续同级目录或 OpenAI（`2.00`）撞号。

## 文章索引

| 编号 | 文章 | 原文日期 | 内容 |
| :--- | :--- | :--- | :--- |
| 01 | *Contextual retrieval in AI systems*（[原文](https://www.anthropic.com/research/contextual-retrieval)） | 2024-09-19 | [全文译本](../01-contextual-retrieval/00-translation/) / [阅读笔记](../01-contextual-retrieval/01-notes/) |
| 02 | *Building effective agents*（[原文](https://www.anthropic.com/research/building-effective-agents)） | 2024-12-19 | [全文译本](../02-building-effective-agents/00-translation/) / [阅读笔记](../02-building-effective-agents/01-notes/) |
| 03 | *Claude Code: Best practices for agentic coding*（[原文](https://www.anthropic.com/research/claude-code-best-practices)） | 2025-04-18 | [全文译本](../03-claude-code-best-practices/00-translation/) / [阅读笔记](../03-claude-code-best-practices/01-notes/) |
| 04 | *How we built our multi-agent research system*（[原文](https://www.anthropic.com/research/multi-agent-research-system)） | 2025-06-13 | [全文译本](../04-multi-agent-research-system/00-translation/) / [阅读笔记](../04-multi-agent-research-system/01-notes/) |
| 05 | *Writing effective tools for agents — with agents*（[原文](https://www.anthropic.com/research/writing-tools-for-agents)） | 2025-09-11 | [全文译本](../05-writing-tools-for-agents/00-translation/) / [阅读笔记](../05-writing-tools-for-agents/01-notes/) |
| 06 | *Effective context engineering for AI agents*（[原文](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)） | 2025-09-29 | [全文译本](../06-effective-context-engineering/00-translation/) / [阅读笔记](../06-effective-context-engineering/01-notes/) |
| 07 | *Equipping agents for the real world with Agent Skills*（[原文](https://www.anthropic.com/research/equipping-agents-for-the-real-world-with-agent-skills)） | 2025-10-16 | [全文译本](../07-agent-skills/00-translation/) / [阅读笔记](../07-agent-skills/01-notes/) |
| 08 | *Code execution with MCP: Building more efficient agents*（[原文](https://www.anthropic.com/research/code-execution-with-mcp)） | 2025-11-04 | [全文译本](../08-code-execution-with-mcp/00-translation/) / [阅读笔记](../08-code-execution-with-mcp/01-notes/) |
| 09 | *Effective harnesses for long-running agents*（[原文](https://www.anthropic.com/research/effective-harnesses-for-long-running-agents)） | 2025-11-26 | [全文译本](../09-effective-harnesses-for-long-running-agents/00-translation/) / [阅读笔记](../09-effective-harnesses-for-long-running-agents/01-notes/) |
| 10 | *Demystifying evals for AI agents*（[原文](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)） | 2026-01-09 | [全文译本](../10-demystifying-evals-for-ai-agents/00-translation/) / [阅读笔记](../10-demystifying-evals-for-ai-agents/01-notes/) |
| 11 | *Harness design for long-running application development*（[原文](https://www.anthropic.com/research/harness-design-long-running-apps)） | 2026-03-24 | [全文译本](../11-harness-design-long-running-apps/00-translation/) / [阅读笔记](../11-harness-design-long-running-apps/01-notes/) |
| 12 | *Scaling Managed Agents: Decoupling the brain from the hands*（[原文](https://www.anthropic.com/research/managed-agents)） | 2026-04-08 | [全文译本](../12-managed-agents/00-translation/) / [阅读笔记](../12-managed-agents/01-notes/) |
| 13 | *Redesigning source control at Anthropic*（[原文](https://www.anthropic.com/research/redesigning-source-control)） | 2026-10-13 | [全文译本](../13-redesigning-source-control/00-translation/) / [阅读笔记](../13-redesigning-source-control/01-notes/) |
| 14 | *The components of agent memory*（[原文](https://www.anthropic.com/research/components-of-agent-memory)） | 2026-11-06 | [全文译本](../14-components-of-agent-memory/00-translation/) / [阅读笔记](../14-components-of-agent-memory/01-notes/) |
| 15 | *Migrating our Messages API to Rust*（[原文](https://www.anthropic.com/research/migrating-api-to-rust)） | 2026-11-25 | [全文译本](../15-migrating-api-to-rust/00-translation/) / [阅读笔记](../15-migrating-api-to-rust/01-notes/) |
