---
title: Constitutional AI · 全文译本
published: 2026-12-31
description: "CS 学习 · Anthropic《Constitutional AI: Harmlessness from AI feedback》官方页面中文译本"
category: CS
series: CS
seriesOrder: 1.020011
tags:
  - Anthropic
  - Research
  - Alignment
  - 译本
track: CS 学习
subject: Anthropic
unlisted: true
draft: false
---

> [!NOTE] 来源与翻译说明
>
> - 原文：*Constitutional AI: Harmlessness from AI feedback*（[官方原文](https://www.anthropic.com/research/constitutional-ai-harmlessness-from-ai-feedback)，发布于 2022 年 12 月 15 日，所属团队：Alignment / Research）
> - 页面说明：Anthropic 官网该页面为官方摘要/概览页，页面正文中未内嵌论文全文，仅提供摘要及下方关联 PDF 文档链接（已原样保留）。
> - 本篇为忠实中文译本，关键术语保留英文；个人笔记另见 [阅读笔记](../01-notes/)。
> - 版权归 Anthropic 所有，仅作学习阅读记录。

---

## 摘要（Abstract）

随着 AI 系统能力不断增强，我们希望借助它们的力量来监督其他 AI。我们探索了通过自我改进来训练无害（harmless）AI 助手的方法，全程不使用任何用于识别有害输出的人工标注。唯一的人工监督仅通过一份规则或原则清单提供，因此我们将这种方法称为「Constitutional AI」（宪法 AI）。整个流程包含监督学习（supervised learning，SL）和强化学习（reinforcement learning，RL）两个阶段。在监督学习阶段，我们先从初始模型中采样，再生成自我批评（self-critiques）与修订（revisions），然后基于修订后的回复对原始模型进行微调（finetune）。在强化学习阶段，我们从微调后的模型中采样，由一个模型评估两个样本中哪一个更优，再利用这份 AI 偏好数据集训练一个偏好模型（preference model）。随后，我们将该偏好模型作为奖励信号进行强化学习训练，即采用「RL from AI Feedback」（基于 AI 反馈的强化学习，RLAIF）。最终，我们能够训练出一个既无害又不回避（non-evasive）的 AI 助手：面对有害提问时，它会直接说明自己反对的原因。SL 和 RL 两种方法都可以借助思维链（chain-of-thought）式的推理，来提升人工评估表现与 AI 决策的透明度。这些方法使我们能够以远少于以往的人工标注，更精确地控制 AI 行为。

## 政策备忘录（Policy Memo）

[Constitutional AI Policy Memo](https://assets.claude.com/7512771452629584566b6303311496c262da1006.pdf)
