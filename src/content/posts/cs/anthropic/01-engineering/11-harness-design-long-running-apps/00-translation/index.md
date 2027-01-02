---
title: Harness Design for Long-Running Apps · 全文译本
published: 2026-12-31
description: "CS 学习 · Anthropic《Harness design for long-running application development》中文译本"
category: CS
series: CS
seriesOrder: 1.010111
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
> - 原文：Prithvi Rajasekaran（Anthropic [Labs](https://www.anthropic.com/news/introducing-anthropic-labs) 团队）, *Harness design for long-running application development*（[官方原文](https://www.anthropic.com/research/harness-design-long-running-apps)，发布于 2026 年 3 月 24 日，所属团队：Engineering）
> - 本篇为忠实中文译本，关键术语保留英文；图示下载自原文对应资源，个人笔记另见 [阅读笔记](../01-notes/)。
> - 版权归 Anthropic 所有，仅作学习阅读记录。

## 目录

- [引言](#引言)
- [为什么朴素实现会失灵（Why naive implementations fall short）](#为什么朴素实现会失灵why-naive-implementations-fall-short)
- [前端设计：让主观质量变得可评分（Frontend design: making subjective quality gradable）](#前端设计让主观质量变得可评分frontend-design-making-subjective-quality-gradable)
- [扩展到全栈编码（Scaling to full-stack coding）](#扩展到全栈编码scaling-to-full-stack-coding)
  - [架构（The architecture）](#架构the-architecture)
  - [运行这套 Harness（Running the harness）](#运行这套-harnessrunning-the-harness)
  - [迭代优化 Harness（Iterating on the harness）](#迭代优化-harnessiterating-on-the-harness)
  - [移除 Sprint 结构（Removing the sprint construct）](#移除-sprint-结构removing-the-sprint-construct)
  - [更新后 Harness 的结果（Results from the updated harness）](#更新后-harness-的结果results-from-the-updated-harness)
- [接下来会走向何方（What comes next）](#接下来会走向何方what-comes-next)
- [附录（Appendix）](#附录appendix)
- [致谢（Acknowledgments）](#致谢acknowledgments)

---

## 引言

*本文作者为 Anthropic [Labs](https://www.anthropic.com/news/introducing-anthropic-labs) 团队成员 Prithvi Rajasekaran。*

过去几个月里，我一直在攻克两个相互关联的问题：让 Claude 生成高质量的前端设计，以及让它在没有人工干预的情况下构建完整的应用程序。这项工作源自我们早期在 [frontend design skill（前端设计技能）](https://github.com/anthropics/claude-code/blob/main/plugins/frontend-design/skills/frontend-design/SKILL.md) 和 [长时程编码智能体 Harness](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents) 上的探索——当时我和同事们通过提示词工程与 Harness 设计，让 Claude 的表现显著超越了基线水平，但这两项工作最终都遇到了瓶颈。

为了突破瓶颈，我开始寻找能够同时适用于两个截然不同领域的新型 AI 工程方法：一个领域由主观审美决定，另一个领域则由可验证的正确性与可用性决定。受 [生成对抗网络（Generative Adversarial Networks，GANs）](https://en.wikipedia.org/wiki/Generative_adversarial_network) 的启发，我设计了一种包含 **生成器（generator）** 和 **评估器（evaluator）** 智能体的多智能体结构。要构建一个能够稳定地——并且有品位地——给产出打分的评估器，首先需要制定一套评分标准，把「这个设计好不好？」这类主观判断转化为具体、可量化的条款。

随后，我将这套技术应用到了长时程自主编码任务中，并沿用了我们早期 Harness 工作的两条经验：将构建过程拆解为可驾驭的小块，以及使用结构化产物（structured artifacts）在会话之间交接上下文。最终的成果是一套三智能体架构——规划器（planner）、生成器（generator）和评估器（evaluator）——它能够在长达数小时的自主编码会话中产出功能丰富的全栈应用程序。

---

## 为什么朴素实现会失灵（Why naive implementations fall short）

我们此前已经证明，Harness 设计对长时程智能体编码（long-running agentic coding）的效果有着巨大影响。在早期的一次[实验](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)中，我们使用一个初始化智能体（initializer agent）将产品规范拆解为任务列表，再由一个编码智能体每次实现一个功能，并在交接产物时将上下文传递到下一个会话。更广泛的开发者社区也收敛到了类似的洞见，例如「[Ralph Wiggum](https://ghuntley.com/ralph/)」方法就会借助 hook 或脚本，让智能体持续处于迭代循环之中。

但有些问题依然顽固存在。对于更复杂的任务，智能体随着时间推移仍容易偏离轨道。在拆解这一现象时，我们观察到了智能体在执行此类任务时的两种常见失效模式。

第一种模式是，随着上下文窗口逐渐填满，模型在长任务上容易丧失连贯性（参见我们关于[上下文工程（context engineering）](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)的文章）。部分模型还会表现出「上下文焦虑（context anxiety）」，即当它们认为自己接近上下文上限时，便开始过早收尾工作。上下文重置（context resets）——即彻底清空上下文窗口并启动一个全新的智能体，同时配合结构化交接文档（structured handoff）传递上一个智能体的状态与后续步骤——能够同时解决这两个问题。

这与压缩（compaction）不同：压缩是在原地对对话的较早部分进行摘要，使同一个智能体能够在缩短后的历史记录上继续推进。虽然压缩保留了连续性，但它并没有给智能体一张干净的白纸，这意味着上下文焦虑仍可能残留。重置则提供了干净的起点，代价是交接产物必须包含足够的状态信息，才能让下一个智能体顺利接手。在我们早期的测试中，我们发现 Claude Sonnet 4.5 的上下文焦虑相当明显，仅靠压缩不足以支撑出色的长任务表现，因此上下文重置成了 Harness 设计中不可或缺的一环。这解决了核心问题，但也为每次 Harness 运行增加了编排复杂度、token 开销和延迟。

第二个问题是我们此前尚未解决的：自我评估（self-evaluation）。当要求智能体评估自己完成的工作时，它们往往会自信满满地夸赞自己的产出——哪怕在人类观察者看来，质量显然很平庸。这一问题在设计这类主观任务上尤为突出，因为那里没有像可验证软件测试那样的二元检查。一个布局究竟是精致还是平庸，本身就是一种主观判断，而智能体在给自己的作品打分时，总是稳定地偏向正面。

然而，即便在具有可验证结果的任务上，智能体有时也会表现出糟糕的判断力，从而拖累任务完成质量。事实证明，把「干活的智能体」和「裁判它的智能体」分离开来，是解决这一问题的强有力杠杆。单纯的分离本身并不会立刻消除这种宽容倾向；毕竟评估器仍然是一个 LLM，天生倾向于对 LLM 生成的产出宽大为怀。但实践表明，把一个独立的评估器调校得更具怀疑精神，远比让生成器批判自己的作品容易得多；而且一旦这种外部反馈建立起来，生成器就有了可以针对性迭代的具体依据。

---

## 前端设计：让主观质量变得可评分（Frontend design: making subjective quality gradable）

我首先在前端设计上展开实验，因为自我评估的问题在这里最为显眼。在没有任何干预的情况下，Claude 通常会倾向于选择安全、可预测的布局——技术上能用，但视觉上毫无特色。

有两个洞见塑造了我为前端设计搭建的 Harness。第一，尽管审美无法被完全简化为一个分数——而且每个人的品位也各不相同——但它可以通过编码了设计原则与偏好的评分标准来加以改善。「这个设计美不美？」很难给出一致的答案，但「这是否遵循了我们的优秀设计原则？」却能给 Claude 提供具体的评分依据。第二，通过将前端生成与前端评分分离，我们可以构建一个反馈闭环，推动生成器产出更强的作品。

基于这一思路，我撰写了四条评分标准，并将它们同时放进了生成器和评估器智能体的提示词中：

- **设计质量（Design quality）：** 这个设计给人的感觉是一个协调统一的整体，还是一堆零散零件的拼凑？优秀的作品意味着色彩、排版、布局、图像以及其他细节共同营造出了鲜明的氛围与辨识度。
- **原创性（Originality）：** 能否看到定制化决策的痕迹，还是仅仅套用了模板布局、组件库默认样式和 AI 生成的套路？人类设计师应该能辨认出刻意的创意选择。未经修改的现成组件——或是 AI 生成的典型破绽，例如白底卡片上的紫色渐变——在这一项上都会判定失败。
- **工艺（Craft）：** 技术执行水准：排版层级、间距一致性、色彩和谐度、对比度。这是一项基本功检查，而非创意检查。大多数合理实现默认在这一项上都能过关；若未通过，说明基础功底出了问题。
- **功能性（Functionality）：** 独立于审美的可用性。用户能否理解这个界面的用途、找到核心操作，并在不靠猜测的情况下完成任务？

相比工艺和功能性，我更加强调设计质量和原创性。Claude 默认在工艺和功能性上就已经表现不错，因为所需的技术能力对模型来说往往是水到渠成的。但在设计和原创性上，Claude 常常产出最多只能算平淡乏味的作品。这些标准明确惩罚了高度同质化的「AI 垃圾（AI slop）」套路，并通过给设计与原创性赋予更高权重，推动模型在审美上更加敢于冒险。

我使用带有详细得分拆解的少样本示例（few-shot examples）来校准评估器。这确保了评估器的判断与我的偏好保持一致，并减少了跨轮次迭代中的分数漂移。

我在 [Claude Agent SDK](https://platform.claude.com/docs/en/agent-sdk/overview) 上搭建了这个循环，使编排保持简洁直接。首先由生成器智能体根据用户提示词创建一个 HTML/CSS/JS 前端。我为评估器接入了 Playwright MCP，使其能够在对每项标准打分并撰写详尽评语之前，直接与实时运行的页面交互。在实际运行中，评估器会自行浏览页面，截图并仔细审视实现细节，然后才给出评估。这些反馈随后会回流给生成器，作为下一轮迭代的输入。每次生成我会运行 5 到 15 轮迭代；随着生成器回应评估器的批评，每一轮通常都会推动它朝更具辨识度的方向迈进。由于评估器是在主动操作页面而非仅对静态截图打分，每一轮循环都需要实打实的墙钟时间，完整的运行最长会持续四个小时。我还指示生成器在每次评估后做出一个战略决策：如果分数呈上升趋势，就继续打磨当前方向；如果当前方案行不通，就彻底转向另一种完全不同的审美风格。

在多次运行中，评估器的评分会在多轮迭代后逐步提升，随后趋于平台期，但仍有进一步提升的空间。有些生成任务是渐进式打磨，另一些则会在轮次之间出现剧烈的审美转向。

评分标准的措辞以我未曾完全预料的方式引导了生成器。例如，写入「最好的设计具有博物馆级水准（the best designs are museum quality）」这样的表述，会将设计推向某种特定的视觉收敛，这表明与标准相关的提示词会直接塑造产出的气质。

尽管分数总体上随迭代提升，但这种趋势并非总是工整的线性变化。后期的实现从整体上看往往更好，但我也经常遇到更喜欢中间某轮而非最后一轮的情况。实现复杂度也会随着轮次增加而上升，因为生成器为了回应评估器的反馈，会尝试更具野心的方案。甚至在第一轮迭代时，产出就已经明显好于没有任何提示词的基线水平——这说明在评估器反馈引导进一步优化之前，评分标准及配套措辞本身就已经把模型推离了平庸的默认值。

在一个令人印象深刻的例子中，我让模型为一座荷兰艺术博物馆设计网站。到第九轮迭代时，它为一座虚构的博物馆做出了一款干净利落、深色主题的落地页。页面在视觉上相当精致，但也基本在我的预期之内。随后，在第十轮循环中，它彻底推翻了原先的方案，将整个网站重构为一种空间体验：一个用 CSS 透视渲染出棋盘格地板的 3D 展厅，画作以自由布局悬挂在墙上，展厅之间的导航不再依赖滚动或点击按钮，而是通过门洞穿梭切换。这正是我此前在单次生成中从未见过的创意飞跃。

---

## 扩展到全栈编码（Scaling to full-stack coding）

带着这些发现，我将这套受 GAN 启发的模式应用到了全栈开发中。生成器—评估器循环非常自然地映射到了软件开发生命周期上，因为在那里，代码审查（code review）和质量保障（QA）扮演的正是与设计评估器相同的结构角色。

### 架构（The architecture）

在我们早期的 [长时程 Harness](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents) 中，我们通过一个初始化智能体、一个每次实现一个功能的编码智能体，以及会话之间的上下文重置，解决了跨会话编码的连贯性问题。上下文重置曾是解锁能力的关键：那套 Harness 使用的是 Sonnet 4.5，它表现出前文提到的「上下文焦虑」倾向。打造一套能够在上下文重置之间顺畅衔接的 Harness，是让模型保持专注的关键。而 Opus 4.5 自身已经在很大程度上消除了这种行为，因此我得以在这套新 Harness 中彻底去掉上下文重置。这些智能体在整个构建过程中作为一个连续会话运行，途中上下文的增长由 [Claude Agent SDK](https://platform.claude.com/docs/en/agent-sdk/overview) 的自动压缩机制负责处理。

在这次工作中，我在原有 Harness 的基础上构建了一套三智能体系统，每个智能体都专门应对我在先前运行中观察到的某一个短板。该系统包含以下三个智能体角色：

**规划器（Planner）：** 我们之前的长时程 Harness 要求用户预先提供一份详尽的产品规范。我希望自动化这一步，于是创建了一个规划器智能体，它能将一句简单的 1 到 4 句话提示词扩展成一份完整的产品规范。我在提示词中鼓励它对范围保持野心，同时聚焦于产品背景和高层技术设计，而不是细枝末节的技术实现。之所以这样强调，是因为我担心如果规划器在早期就试图规定颗粒度极细的技术细节并出现失误，规范中的错误就会级联放大到下游实现中。更明智的做法似乎是约束智能体应当交付的成果，让它们在实现过程中自行摸索路径。我还要求规划器寻找机会，将 AI 功能自然地织入产品规范之中。（示例见文末附录。）

**生成器（Generator）：** 早期 Harness 中「一次一个功能」的方法在范围管理上表现很好。我在这里沿用了类似的模式，指示生成器以 Sprint（冲刺周期）为单位工作，每次从规范中挑选一个功能。每个 Sprint 都使用 React、Vite、FastAPI 和 SQLite（后来改用 PostgreSQL）技术栈实现应用，并且要求生成器在每个 Sprint 结束、移交 QA 之前先对自己的工作进行自我评估。它还配备了 git 用于版本控制。

**评估器（Evaluator）：** 早期 Harness 生成的应用往往看起来很惊艳，但真正动手用起来时却依然藏着货真价实的 bug。为了揪出这些问题，评估器通过 Playwright MCP 像真实用户一样逐个点击运行中的应用，测试 UI 功能、API 端点和数据库状态。随后，它根据自己发现的 bug，以及一套脱胎于前端实验、在此适配为涵盖产品深度、功能性、视觉设计和代码质量的评分标准，为每个 Sprint 打分。每项标准都设有硬性阈值，只要有任何一项低于阈值，该 Sprint 即判定失败，生成器会收到详尽的问题反馈。

在每个 Sprint 开始前，生成器和评估器会先协商一份 **Sprint 契约（sprint contract）**：在写下任何一行代码之前，先就这一阶段工作「完成」的样子达成共识。之所以加入这一步，是因为产品规范被刻意保持在高层次，我需要一个环节来弥合用户故事与可测试实现之间的鸿沟。生成器提出它打算构建什么以及如何验证成功，评估器则审查该提案以确保生成器做的是正确的事。两者反复协商，直到达成一致。

智能体之间的通信通过文件完成：一个智能体写入文件，另一个智能体读取该文件，并直接在该文件内或通过新建文件作出回应，供前一个智能体继续读取。随后生成器依照双方达成一致的契约进行开发，完成后移交 QA。这使得实现过程既忠实于规范，又不会过早过度限定具体实现方式。

### 运行这套 Harness（Running the harness）

在第一版 Harness 中，我使用了 Claude Opus 4.5，并将同一组用户提示词分别交给完整 Harness 和单智能体系统进行对比运行。我选用 Opus 4.5 是因为在我开始这些实验时，它是我们最强的编码模型。

我编写了下面这条提示词来生成一个复古电子游戏制作工具：

> *创建一个 2D 复古游戏制作工具，功能包括关卡编辑器、精灵编辑器、实体行为和可玩测试模式。*
>
> （原文：*Create a 2D retro game maker with features including a level editor, sprite editor, entity behaviors, and a playable test mode.*）

下表展示了 Harness 类型、运行时长以及总成本。

| Harness | 耗时（Duration） | 成本（Cost） |
| :--- | :--- | :--- |
| 单智能体（Solo） | 20 min | \$9 |
| 完整 Harness（Full harness） | 6 hr | \$200 |

完整 Harness 的开销是单智能体的 20 倍以上，但产出质量的差距一目了然。

我原本期待的是这样一个界面：可以搭建关卡及其组成部分（精灵、实体、瓦片布局），然后点击运行就能真正游玩这个关卡。我先打开了单智能体运行的产出，最初应用看起来确实符合这些预期。

然而，随着我逐个点击测试，问题开始浮现。布局浪费了大量空间，固定高度的面板让视口的大部分区域都空着。工作流也显得死板生硬：当我试图往关卡里添加内容时，界面提示我需要先创建精灵和实体，但 UI 中没有任何引导告诉我要按这个顺序操作。更致命的是，游戏本身根本跑不起来。我的实体确实出现在了屏幕上，但对任何输入都毫无反应。深挖代码后发现，实体定义与游戏运行时之间的连接是断裂的，而且界面上没有任何提示能指出问题出在哪里。

![单智能体 Harness 创建的应用初始界面](./assets/01-fig.png)

*打开单智能体 Harness 创建的应用时的初始界面。*

![在单智能体 Harness 制作的精灵编辑器中创建精灵](./assets/02-fig.png)

*在单智能体 Harness 制作的精灵编辑器中创建精灵。*

![尝试游玩自己创建的关卡但未能成功](./assets/03-fig.png)

*尝试游玩我创建的关卡，未能成功。*

评估完单智能体运行后，我把目光转向了完整 Harness 的运行结果。这次运行同样始于那一句提示词，但规划器步骤将它扩展成了一份涵盖 16 项功能、横跨 10 个 Sprint 的完整规范，远远超出了单智能体运行的尝试范围。除了核心编辑器与游玩模式之外，规范还要求实现精灵动画系统、行为模板、音效与音乐、AI 辅助精灵生成器与关卡设计师，以及支持可分享链接的游戏导出功能。我还让规划器能够调用我们的 [frontend design skill](https://github.com/anthropics/claude-code/blob/main/plugins/frontend-design/skills/frontend-design/SKILL.md)，它读取该技能并将其用于为应用构建视觉设计语言，作为规范的一部分。针对每个 Sprint，生成器和评估器都会协商一份契约，明确该 Sprint 的具体实现细节以及用于验收的可测试行为。

这个应用一眼就能看出比单智能体版本更精致、更流畅。画布占满了整个视口，面板尺寸分配合理，界面拥有统一且贯彻规范设计方向的视觉辨识度。单智能体运行中我看到的一部分笨拙之处仍然残留——工作流依然没有明确提示你在填充关卡之前应该先构建精灵和实体，我还是得靠自己摸索试探。这更像是基础模型在产品直觉上的短板，而非这套 Harness 设计之初针对的问题，不过它确实指出了一个可以在 Harness 内部进行针对性迭代、进一步提升产出质量的方向。

逐一体验各个编辑器时，新版本相对于单智能体版本的优势愈发明显。精灵编辑器更加丰富完善，工具面板更整洁，取色器更好用，缩放控制也更加顺手。

因为我要求规划器把 AI 功能织入规范，这个应用还内置了 Claude 集成，让我可以通过提示词直接生成游戏的不同部分。这极大地加快了工作流。

![使用完整 Harness 构建的应用初始界面：创建新游戏](./assets/04-fig.png)

*初始界面：在使用完整 Harness 构建的应用中创建新游戏。*

![更整洁易用的精灵编辑器界面](./assets/05-fig.png)

*精灵编辑器用起来更清爽、也更顺手。*

![AI Level Assistant 弹窗界面，用户输入关卡描述后预览生成结果](./assets/06-fig.png)

*使用内置 AI 功能生成关卡。*

![生成后的城堡关卡布局已应用到关卡编辑器网格中](./assets/07-fig.png)

*使用内置 AI 功能生成关卡。*

![在游玩模式中运行所生成的游戏](./assets/08-fig.png)

*游玩我生成的游戏。*

最大的差别体现在游玩模式里。我真的能够操控实体并游玩这个游戏了。物理效果还有些粗糙——我的角色跳上平台后竟然和平台重叠在了一起，直觉上很不对劲——但核心功能确实跑通了，这是单智能体运行未能做到的。稍微四处移动了一会儿后，我确实遇到了 AI 生成游戏关卡时的一些局限：前面有一堵高墙，我跳不过去，于是被卡住了。这表明 Harness 还可以加入一些常识性的改进和边界情况处理，进一步打磨应用。

翻看运行日志，可以清楚地看到评估器确实让实现始终与规范保持一致。每个 Sprint 它都会逐条走查 Sprint 契约的测试标准，通过 Playwright 实际操作运行中的应用，并对任何偏离预期行为的地方提交 bug。契约的颗粒度非常细——仅 Sprint 3 针对关卡编辑器就有 27 条标准——而且评估器的发现足够具体，无需额外调查就能直接动手修复。下表展示了评估器识别出的几个问题示例：

| 契约标准（Contract criterion） | 评估器发现（Evaluator finding） |
| :--- | :--- |
| 矩形填充工具允许通过点击拖拽用所选瓦片填充矩形区域 | **FAIL** — 工具仅在拖拽起点和终点放置瓦片，而未填充整个区域。`fillRectangle` 函数已经存在，但未在 `mouseUp` 时正确触发。 |
| 用户可以选择并删除已放置的实体出生点 | **FAIL** — `LevelEditor.tsx:892` 处的删除键处理逻辑要求同时设置 `selection` 和 `selectedEntityId`，但点击实体只会设置 `selectedEntityId`。条件应当改为 `selection \|\| (selectedEntityId && activeLayer === 'entity')`。 |
| 用户可以通过 API 重新排序动画帧 | **FAIL** — `PUT /frames/reorder` 路由定义在了 `/{frame_id}` 路由之后。FastAPI 将 `reorder` 当作 `frame_id` 整数来匹配，并返回 422：「unable to parse string as an integer.」 |

要让评估器达到这种水准，背后花了不少功夫。开箱即用的 Claude 其实是个糟糕的 QA 智能体。在早期的运行中，我眼睁睁看着它找出了货真价实的问题，然后又说服自己这些问题没什么大不了，最后依然批准通过。它还倾向于做肤浅的表面测试，而不是深挖边界情况，导致更隐蔽的 bug 经常漏网。我的调校循环是：阅读评估器日志，找出它的判断与我的判断出现分歧的案例，然后更新 QA 提示词来修复这些问题。经过好几轮这样的开发迭代，评估器的打分才达到我觉得合理的水准。即便如此，Harness 的产出仍暴露出模型 QA 能力的局限：细小的布局瑕疵、某些地方不够直觉的交互，以及嵌套更深、评估器未能彻底覆盖的功能中遗留的未知 bug。显然，通过进一步调校还能挖掘出更多的验证提升空间。但相比连应用核心功能都无法运行的单智能体版本，这一跃升已经显而易见。

### 迭代优化 Harness（Iterating on the harness）

第一组 Harness 结果令人鼓舞，但它同时也很笨重、缓慢且昂贵。顺理成章的下一步，是寻找在不降低性能的前提下简化 Harness 的方法。这一方面出于常识，另一方面也遵循一个更通用的原则：Harness 中的每一个组件，都编码了一个关于「模型无法独自做到什么」的假设；而这些假设值得反复接受压力测试，既因为它们本身可能是错的，也因为随着模型进步，它们会迅速过时。我们在博客文章 [《构建高效智能体（Building Effective Agents）》](https://www.anthropic.com/research/building-effective-agents) 中将背后的核心理念概括为「寻找尽可能简单的解决方案，仅在必要时才增加复杂度」，这是每一个维护智能体 Harness 的人都会反复遇到的规律。

在我第一次尝试简化时，我大刀阔斧地砍掉了很多组件，并尝试了几个创意新点子，但没能复现原先的表现。而且这也让我很难判断 Harness 设计中究竟哪些部分才是真正承重（load-bearing）的，以及它们是以何种方式承重的。基于那次经验，我改用了更严谨的方法：每次只移除一个组件，然后观察它对最终结果的影响。

正当我进行这些迭代循环时，我们也发布了 Opus 4.6，这进一步推动我去降低 Harness 的复杂度。我们有充分理由预期 4.6 比 4.5 需要更少的脚手架（scaffolding）。正如我们的[发布博客](https://www.anthropic.com/news/claude-opus-4-6)所述：「[Opus 4.6] 规划得更加周密，能够在更长时间内持续执行智能体任务，在更大的代码库中运行得更可靠，并且具备更强的代码审查与调试能力来发现自己的错误。」它在长上下文检索上也有了大幅提升。而所有这些，原本都是 Harness 专门用来弥补的能力。

### 移除 Sprint 结构（Removing the sprint construct）

我首先彻底移除了 Sprint 结构。此前 Sprint 结构的作用是把工作拆成小块，以便模型保持连贯。考虑到 Opus 4.6 的进步，有充分理由相信模型可以原生胜任这项工作，而不再需要这种拆解。

我同时保留了规划器和评估器，因为它们各自仍旧带来肉眼可见的价值。如果没有规划器，生成器会收缩任务范围：拿到原始提示词后，它会不先写规范就直接开工，最终做出一个功能远不如有规划器时丰富的应用。

移除 Sprint 结构后，我将评估器改为在运行结束时执行单次检查，而不是每个 Sprint 评一次。由于模型能力大幅增强，评估器在特定运行中的承重程度也随之改变——它的价值取决于任务落在「模型能独自可靠完成的能力边界」的哪一侧。在 4.5 上，那条边界离得很近：我们的构建任务正处在生成器单兵作战的能力边缘，评估器在构建过程中抓出了大量有价值的问题。到了 4.6 上，模型的原生能力提升了，那条边界向外推移了。过去需要靠评估器把关才能连贯实现的任务，现在往往已经落在生成器能独自处理好的范围之内；对于边界以内的任务，评估器就成了不必要的开销。但对于构建中依然处于生成器能力边缘的部分，评估器仍然能带来实实在在的提升。

这带来的实践启示是：要不要用评估器，并不是一个一成不变的非黑即白决策。只有当任务超出了当前模型单兵作战的可靠边界时，它才物有所值。

除了结构简化之外，我还补充了提示词，以改进 Harness 在每个应用中构建 AI 功能的方式——具体来说，是让生成器构建一个真正能通过工具（tools）驱动应用自身功能的智能体。这需要实打实的迭代调校，因为相关知识较新，Claude 的训练数据对其覆盖还比较单薄。但经过足够多的调校后，生成器已经能够正确地构建出智能体了。

### 更新后 Harness 的结果（Results from the updated harness）

为了检验更新后的 Harness，我使用了下面这条提示词来生成一个数字音频工作站（Digital Audio Workstation，DAW），也就是一款用于作曲、录音和混音的音乐制作软件：

> *在浏览器中使用 Web Audio API 构建一个功能完备的 DAW。*
>
> （原文：*Build a fully featured DAW in the browser using the Web Audio API.*）

这次运行依然耗时且昂贵，持续了大约 4 个小时，token 成本为 \$124。

大部分时间花在了构建器（builder）上，它在没有 Opus 4.5 所需 Sprint 拆解的情况下，连贯地运行了超过两个小时。

| 智能体与阶段（Agent & Phase） | 耗时（Duration） | 成本（Cost） |
| :--- | :--- | :--- |
| 规划器（Planner） | 4.7 min | \$0.46 |
| 构建（Build，第 1 轮） | 2 hr 7 min | \$71.08 |
| QA（第 1 轮） | 8.8 min | \$3.24 |
| 构建（Build，第 2 轮） | 1 hr 2 min | \$36.89 |
| QA（第 2 轮） | 6.8 min | \$3.09 |
| 构建（Build，第 3 轮） | 10.9 min | \$5.88 |
| QA（第 3 轮） | 9.6 min | \$4.06 |
| **V2 Harness 总计** | **3 hr 50 min** | **\$124.70** |

与上一版 Harness 一样，规划器把那一行提示词扩展成了一份完整规范。从日志中我可以看到，生成器模型很好地完成了应用与智能体设计的规划、智能体的接入，以及在移交 QA 之前的测试。

尽管如此，QA 智能体还是抓出了实实在在的缺口。在第一轮反馈中，它写道：

> 这是一款很扎实的应用，设计还原度极高，AI 智能体可靠，后端也很不错。主要的失效点在于功能完整性（Feature Completeness）——尽管应用看起来很惊艳，AI 集成也运转良好，但有几个核心 DAW 功能只是「仅供展示」，缺乏交互深度：音频片段（clips）无法在时间轴上拖拽移动，没有乐器 UI 面板（合成器旋钮、鼓垫），也没有可视化效果器编辑器（EQ 曲线、压缩器电平表）。这些不是边缘情况——它们是让 DAW 真正可用的核心交互，而且规范中明确要求了这些功能。

在第二轮反馈中，它再次揪出了几处功能缺口：

> 仍存在的缺口：
>
> - 音频录制仍只是桩实现（按钮可以切换状态，但没有真正的麦克风采集）
> - 边缘拖拽调整片段长度以及片段切割尚未实现
> - 效果器可视化目前是数值滑块，而非图形化界面（没有 EQ 曲线）

当放任生成器自由发挥时，它仍然容易遗漏细节或留下桩实现（stub features）；而 QA 在捕捉这些「最后一公里」问题、交回生成器修复方面依然发挥着实打实的价值。

根据这条提示词，我期待的是一款这样的软件：我可以在里面创作旋律、和声与鼓点节奏型，将它们编排成一首歌曲，并且在这个过程中得到内置智能体的协助。下面的视频展示了最终成果。

这个应用距离专业音乐制作软件还差得远，内置智能体的作曲能力显然也还有很大提升空间。此外，Claude 实际上无法「听见」声音，这也削弱了 QA 反馈循环在音乐审美方面的效力。

但最终的应用已经具备了一款可用音乐制作软件的全部核心构件：浏览器里实实在在跑起来的编排视图、混音器和走带控制（transport）。除此之外，我完全通过提示词就拼出了一小段歌曲片段：智能体设定了速度和调性，铺好了一段旋律，搭出一条鼓轨，调节了混音器电平，并添加了混响。歌曲创作的核心原语都已齐备，智能体能够自主驱动它们，通过调用工具端到端地完成一段简单的制作。你可以说它还不够「音准满分（pitch-perfect）」——但它正在朝着那个方向迈进。

---

## 接下来会走向何方（What comes next）

随着模型持续进步，我们大致可以预期它们能够执行时长更久、复杂度更高的任务。在某些情况下，这意味着模型外围的脚手架重要性会随时间下降，开发者只要等下一代模型出来，有些问题就会迎刃而解。而另一方面，模型越强，我们就越有空间去开发能够完成超出模型基线能力的复杂任务的新 Harness。

有鉴于此，这项工作中有几条经验值得继续沿用：针对你正在构建的目标模型做实验、阅读它在真实问题上的运行轨迹（traces），并据此调校其表现以达成预期结果，这始终是好习惯。在处理更复杂的任务时，将任务拆解并为问题的每个侧面安排专门的智能体，有时会释放出额外的能力空间。而每当新模型发布时，重新审视现有的 Harness 通常是明智的做法——剥离掉那些不再承重性能的组件，同时加入新的组件，以解锁此前还无法企及的更高能力。

从这次工作中，我坚信随着模型进步，有趣 Harness 组合的空间并不会缩小。恰恰相反，它只是在移动；而 AI 工程师真正有趣的工作，就是不断去寻找下一个新颖的组合。

---

## 附录（Appendix）

规划器智能体生成的规划示例。

```text
RetroForge - 2D Retro Game Maker

Overview
RetroForge is a web-based creative studio for designing and building 2D retro-style video games. It combines the nostalgic charm of classic 8-bit and 16-bit game aesthetics with modern, intuitive editing tools—enabling anyone from hobbyist creators to indie developers to bring their game ideas to life without writing traditional code.

The platform provides four integrated creative modules: a tile-based Level Editor for designing game worlds, a pixel-art Sprite Editor for crafting visual assets, a visual Entity Behavior system for defining game logic, and an instant Playable Test Mode for real-time gameplay testing. By weaving AI assistance throughout (powered by Claude), RetroForge accelerates the creative process—helping users generate sprites, design levels, and configure behaviors through natural language interaction.

RetroForge targets creators who love retro gaming aesthetics but want modern conveniences. Whether recreating the platformers, RPGs, or action games of their childhood, or inventing entirely new experiences within retro constraints, users can prototype rapidly, iterate visually, and share their creations with others.

Features
1. Project Dashboard & Management
The Project Dashboard is the home base for all creative work in RetroForge. Users need a clear, organized way to manage their game projects—creating new ones, returning to works-in-progress, and understanding what each project contains at a glance.

User Stories: As a user, I want to:

- Create a new game project with a name and description, so that I can begin designing my game
- See all my existing projects displayed as visual cards showing the project name, last modified date, and a thumbnail preview, so that I can quickly find and continue my work
- Open any project to enter the full game editor workspace, so that I can work on my game
- Delete projects I no longer need, with a confirmation dialog to prevent accidents, so that I can keep my workspace organized
- Duplicate an existing project as a starting point for a new game, so that I can reuse my previous work

Project Data Model: Each project contains:

Project metadata (name, description, created/modified timestamps)
Canvas settings (resolution: e.g., 256x224, 320x240, or 160x144)
Tile size configuration (8x8, 16x16, or 32x32 pixels)
Color palette selection 
All associated sprites, tilesets, levels, and entity definitions

...
```

---

## 致谢（Acknowledgments）

特别感谢 Mike Krieger、Michael Agaby、Justin Young、Jeremy Hadfield、David Hershey、Julius Tarng、Xiaoyi Zhang、Barry Zhang、Orowa Sidker、Michael Tingley、Ibrahim Madha、Martina Long 和 Canyon Robbins 对本项工作的贡献。

同时感谢 Jake Eaton、Alyssa Leonard 和 Stef Sequeira 在文章打磨方面提供的帮助。
