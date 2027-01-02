---
title: Scaling Managed Agents · 全文译本
published: 2026-12-31
description: "CS 学习 · Anthropic《Scaling Managed Agents: Decoupling the brain from the hands》中文译本"
category: CS
series: CS
seriesOrder: 1.010121
tags:
  - Anthropic
  - Engineering
  - Agent
  - Architecture
  - 译本
track: CS 学习
subject: Anthropic
unlisted: true
draft: false
---

> [!NOTE] 来源与翻译说明
>
> - 原文：Lance Martin, Gabe Cemaj, and Michael Cohen, *Scaling Managed Agents: Decoupling the brain from the hands*（[官方原文](https://www.anthropic.com/research/managed-agents)，发布于 2026 年 4 月 8 日，所属团队：Engineering）
> - 本篇为忠实中文译本，关键术语保留英文；图示下载自原文对应资源，个人笔记另见 [阅读笔记](../01-notes/)。
> - 版权归 Anthropic 所有，仅作学习阅读记录。

## 目录

- [引言](#引言)
- [不要养「宠物」（Don’t adopt a pet）](#不要养宠物dont-adopt-a-pet)
- [将「大脑」与「双手」解耦（Decouple the brain from the hands）](#将大脑与双手解耦decouple-the-brain-from-the-hands)
- [会话不是 Claude 的上下文窗口（The session is not Claude’s context window）](#会话不是-claude-的上下文窗口the-session-is-not-claudes-context-window)
- [多大脑、多双手（Many brains, many hands）](#多大脑多双手many-brains-many-hands)
- [结语（Conclusion）](#结语conclusion)
- [致谢（Acknowledgments）](#致谢acknowledgments)

---

## 引言

*请按照我们的[文档](https://platform.claude.com/docs/en/managed-agents/overview)开始使用 Claude Managed Agents。*

工程博客的一个持续主题，是如何[构建有效的智能体（effective agents）](https://www.anthropic.com/engineering/building-effective-agents)以及为[长时运行工作](https://www.anthropic.com/engineering/harness-design-long-running-apps)[设计执行框架（harnesses）](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)。贯穿这些工作的一条主线是：执行框架编码了关于「Claude 无法独立完成什么」的假设。然而，这些假设需要被频繁质疑，因为随着模型不断进步，它们可能会[过时](http://www.incompleteideas.net/IncIdeas/BitterLesson.html)。

仅举一例：在先前的工作中，[我们发现](https://www.anthropic.com/engineering/harness-design-long-running-apps) Claude Sonnet 4.5 在感知到上下文上限逼近时会过早结束任务——这种行为有时被称为「上下文焦虑（context anxiety）」。我们通过在执行框架中加入上下文重置（context resets）来解决这个问题。但当我们在 Claude Opus 4.5 上使用同一个执行框架时，发现这一行为已经消失了。上下文重置反而成了冗余包袱。

我们预计执行框架还会继续演进。因此，我们构建了 Managed Agents：这是 Claude Platform 中的一项托管服务，通过一小组旨在比任何特定实现（包括我们今天运行的实现）更长久的接口，代你运行长时程（long-horizon）智能体。

构建 Managed Agents 意味着要解决计算领域的一个古老问题：如何为「[尚未构想出的程序（programs as yet unthought of）](http://www.catb.org/esr/writings/taoup/html/ch03s01.html)」设计系统。几十年前，操作系统通过将硬件虚拟化为足够通用的抽象——*进程（process）、文件（file）*——解决了这个问题，足以承载当时尚不存在的程序。这些抽象比底层硬件活得更久。`read()` 命令并不关心自己访问的是 20 世纪 70 年代的磁盘组还是现代 SSD。顶层的抽象保持稳定，而底层的实现可以自由更换。

Managed Agents 遵循同样的模式。我们将智能体的各个组件虚拟化：会话（session，记录所发生一切的只追加日志 / append-only log）、执行框架（harness，调用 Claude 并将 Claude 的工具调用路由到相关基础设施的循环），以及沙箱（sandbox，供 Claude 运行代码和编辑文件的执行环境）。这使得每个组件的实现都可以在不干扰其他组件的前提下被替换。我们对这些接口的形状有明确主张，但对它们背后运行什么并不设限。

![Managed Agents 组件虚拟化架构图：中心的 Harness（执行框架）通过请求与响应箭头分别连接左侧的 Session（会话）、顶部的 Tools + Resources / MCP（工具、资源与 MCP）、右侧的 Sandbox（沙箱）以及底部的 Orchestration（编排）。](./assets/01-fig.png)

---

## 不要养「宠物」（Don’t adopt a pet）

起初，我们将所有智能体组件放进了同一个容器中，这意味着会话、智能体执行框架和沙箱共享同一个环境。这种做法有一些好处，包括文件编辑就是直接的系统调用（syscalls），而且无需设计服务边界。

但通过把一切都耦合进一个容器，我们撞上了一个古老的基础设施问题：我们养了一只「[*宠物*（pet）](https://cloudscaling.com/blog/cloud-computing/the-history-of-pets-vs-cattle/)」。在「宠物与牲畜（pets-vs-cattle）」的类比中，宠物是一个有名字、需要亲手照料、你承受不起失去的个体，而牲畜是可以互换的。在我们的场景里，服务器成了那只宠物：如果某个容器发生故障，会话就会丢失；如果某个容器无响应，我们就得想办法把它「救活」。

照料容器意味着要调试卡死、无响应的会话。我们唯一的观察窗口是 WebSocket 事件流，但它无法告诉我们故障发生在*哪里*——这意味着执行框架里的 bug、事件流中的丢包，或是容器离线，在外部表现完全相同。要弄清到底出了什么问题，工程师不得不进入容器内部打开 shell；但由于那个容器里往往还存着用户数据，这种做法本质上意味着我们缺乏调试能力。

第二个问题是，执行框架假设 Claude 操作的一切都和它住在同一个容器里。当客户要求我们将 Claude 连接到他们自己的虚拟私有云（VPC）时，他们要么得把自己的网络和我们的网络做对等连接（peer），要么得在自己的环境里运行我们的执行框架。当我们要把执行框架连接到不同的基础设施时，这个被烘焙进执行框架里的假设就成了问题。

---

## 将「大脑」与「双手」解耦（Decouple the brain from the hands）

我们最终得出的解决方案是：将我们视为「大脑（brain）」的部分（Claude 及其执行框架）与「双手（hands）」（执行操作的沙箱和工具）以及「会话（session）」（会话事件日志）同时解耦。每一部分都成为一个对其他部分几乎不做假设的接口，且都可以独立发生故障或被替换。

**执行框架离开容器。** 将大脑与双手解耦，意味着执行框架不再驻留在容器内部。它像调用其他任何工具一样调用容器：`execute(name, input) → string`。容器由此变成了「牲畜」。如果容器挂掉了，执行框架会将故障捕获为一次工具调用错误，并把它传回给 Claude。如果 Claude 决定重试，就可以使用标准配方重新初始化一个新容器：`provision({resources})`。我们再也不用去「救活」出故障的容器了。

**从执行框架故障中恢复。** 执行框架也变成了「牲畜」。因为会话日志位于执行框架之外，执行框架中没有任何东西需要在崩溃后存活下来。当某个执行框架挂掉时，可以用 `wake(sessionId)` 重新启动一个新的，调用 `getSession(id)` 取回事件日志，然后从最后一个事件继续执行。在智能体循环期间，执行框架通过 `emitEvent(id, event)` 向会话写入数据，以保留持久化的事件记录。

![Managed Agents 各组件接口伪代码与实现对照表：列出 Session、Orchestration、Harness、Sandbox、Resources、Tools 六个组件对应的伪代码接口以及可满足该接口的底层实现。Session 提供 getSession(session_id) -> (Session, Event[])、getEvents(session_id) -> PendingEvent[]（未处理事件）与 emitEvent(id, event)，可由 Postgres、SQLite 或内存数组等支持按任意事件点顺序消费和幂等追加的只追加日志实现；Orchestration 提供 wake(session_id) -> void，可由 cron 任务、队列消费者或 while 循环等支持带 ID 调用与失败重试的调度器实现；Harness 为 `yield Effect<T> -> EffectResult<T>`，可由任何产生副作用并将进度追加到 Session 的循环实现；Sandbox 提供 provision({resources}) 与 execute(name, input) -> String，可由本地进程或远程容器等配置一次、可作为工具多次调用的执行器实现；Resources 为 [{source_ref, mount_path}]，可由 Filestore、GCS、git remote 或 S3 等供容器按引用拉取的持久化存储实现；Tools 为 {name, description, input_schema}，可由 MCP 服务器或自定义工具等任何可描述为名称与输入结构的能力实现。](./assets/02-fig.png)

**安全边界。** 在耦合设计中，Claude 生成的任何不可信代码都与凭据（credentials）运行在同一个容器里——因此，一次提示词注入（prompt injection）只需要说服 Claude 去读取自己的环境变量就行了。攻击者一旦拿到这些令牌（tokens），就可以启动全新的、不受限制的会话并向它们委派工作。缩小权限范围（narrow scoping）是一个显而易见的缓解措施，但这编码了一个关于「Claude 拿着受限令牌做不了什么」的假设——而 Claude 正在变得越来越聪明。结构性的修复方案是确保令牌永远无法从运行 Claude 生成代码的沙箱中被访问到。

我们采用了两种模式来确保这一点。认证信息既可以与资源绑定，也可以保存在沙箱之外的保险库（vault）中。对于 Git，我们在沙箱初始化期间使用每个仓库的访问令牌克隆仓库，并将其接入本地 git remote。这样，在沙箱内部执行 Git `push` 和 `pull` 时，智能体本身永远不会接触到令牌。对于自定义工具，我们支持 MCP，并将 OAuth 令牌存储在安全的保险库中。Claude 通过专门的代理（proxy）调用 MCP 工具；该代理接收一个与会话关联的令牌，然后从保险库中获取对应的凭据，再向外部服务发起调用。执行框架本身自始至终不会知晓任何凭据。

---

## 会话不是 Claude 的上下文窗口（The session is not Claude’s context window）

长时程任务经常超出 Claude 的上下文窗口长度，而应对这一问题的标准做法都涉及「保留什么」的不可逆决策。我们在先前关于上下文工程的[工作](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)中探讨过这些技术。例如，压缩（compaction）让 Claude 保存其上下文窗口的摘要，记忆工具（memory tool）让 Claude 将上下文写入文件，从而实现跨会话学习。这些还可以与上下文裁剪（context trimming）搭配使用，有选择地移除旧工具结果或思考块（thinking blocks）等 token。

但选择性保留或丢弃上下文的不可逆决策可能会导致失败。我们很难知道未来的轮次会需要哪些 token。如果消息经过压缩步骤转换，执行框架就会把被压缩的消息从 Claude 的上下文窗口中移除，只有事先保存过才可能恢复。此前已有研究[探讨过](https://arxiv.org/pdf/2512.24601)把上下文存储为一个位于上下文窗口*之外*的对象来解决这个问题。例如，上下文可以是 REPL 中的一个对象，LLM 通过编写代码对其进行过滤或切片，以编程方式访问它。

![Session 与 Harness 的事件读取交互图：Session 位于左侧，Harness 位于右侧；Harness 通过 getEvents 向 Session 请求事件，Session 通过 Events 将事件流返回给 Harness，并在执行框架内按需送入 Claude。](./assets/03-fig.png)

在 Managed Agents 中，会话提供了同样的好处，作为一个位于 Claude 上下文窗口之外的上下文对象存在。但上下文并非存储在沙箱或 REPL 内部，而是持久化存储在会话日志中。接口 `getEvents()` 允许大脑通过选择事件流中的位置切片（positional slices）来查询上下文。该接口可以灵活使用：让大脑从上次停止读取的地方继续、回退到某个特定时刻之前的若干事件以查看前因后果，或者重新读取某个特定操作之前的上下文。

任何取回的事件在传入 Claude 的上下文窗口之前，还可以在执行框架中进行转换。这些转换可以是执行框架所编码的任何逻辑，包括为了获得高提示词缓存（prompt cache）命中率而做的上下文组织，以及各类上下文工程手段。我们将「会话中可恢复的上下文存储」与「执行框架中任意形态的上下文管理」这两个关注点分离开来，因为我们无法预测未来的模型需要什么样的具体上下文工程。这些接口把上下文管理下推给了执行框架，只保证会话是持久化的且随时可供查询。

---

## 多大脑、多双手（Many brains, many hands）

**多大脑（Many brains）。** 将大脑与双手解耦解决了我们最早遇到的客户抱怨之一。当各团队希望 Claude 操作其自有 VPC 中的资源时，唯一的途径是把他们的网络和我们的网络做对等连接，因为承载执行框架的容器假设所有资源都紧挨着它。一旦执行框架不再位于容器内，这个假设就消失了。同样的改动还带来了性能收益。当初我们把大脑放进容器里时，意味着多少个大脑就需要多少个容器。对每个大脑而言，在该容器配置完成之前都无法进行任何推理；每个会话都要预先支付完整的容器启动成本。每一个会话——哪怕是永远不会碰沙箱的会话——都必须克隆仓库、启动进程、再从我们的服务器拉取待处理事件。

这段空等时间体现在首 token 延迟（time-to-first-token，TTFT）上，它衡量会话从接收工作到生成第一个响应 token 之间的等待时长。TTFT 是用户*体感*最敏锐的延迟。

将大脑与双手解耦意味着，容器只在需要时才由大脑通过工具调用（`execute(name, input) → string`）按需配置。因此，不急需容器的会话无需等待容器。编排层一从会话日志中拉取到待处理事件，推理就可以立即开始。采用这一架构后，我们的 p50 TTFT 下降了约 60%，p95 下降了超过 90%。扩展到多个大脑，只需启动多个无状态的执行框架，并仅在需要时将它们连接到双手。

**多双手（Many hands）。** 我们还希望能够把每个大脑连接到多双手。在实践中，这意味着 Claude 必须对多个执行环境进行推理，并决定把工作派发到哪里——这比在单个 shell 中操作是一项更难的认知任务。起初我们把大脑放进单个容器，是因为早期模型还不具备这种能力。随着模型智能不断提升，单个容器反而成了限制：一旦那个容器发生故障，我们就丢失了大脑所触及的每一双手的状态。

将大脑与双手解耦，使每一双手都成为一个工具 `execute(name, input) → string`：传入名称和输入，返回一个字符串。该接口支持任何自定义工具、任何 MCP 服务器以及我们自己的工具。执行框架不知道沙箱是一个容器、一部手机，还是一个宝可梦模拟器（Pokémon emulator）。而且因为没有任何一双手与特定大脑耦合，多个大脑之间还可以互相传递双手。

![多大脑与多双手解耦示意图：左侧为堆叠的多个 Harness（执行框架）实例，右侧为堆叠的多个 Sandbox（沙箱）实例，两者之间通过虚线与实线双向箭头按需连接，呈现多对多、互不绑定的架构关系。](./assets/04-fig.png)

---

## 结语（Conclusion）

我们面对的是一个古老的挑战：如何为「尚未构想出的程序」设计系统。操作系统之所以能延续数十年，正是因为将硬件虚拟化为足够通用的抽象，能够承载当时还不存在的程序。通过 Managed Agents，我们的目标是设计一个能够容纳未来围绕 Claude 的执行框架、沙箱或其他组件的系统。

Managed Agents 是本着同样精神打造的元执行框架（meta-harness），它不对 Claude 未来需要什么样的*具体*执行框架持预设偏见。相反，它是一个提供通用接口的系统，能够容纳许多不同的执行框架。例如，Claude Code 是一个非常优秀的执行框架，我们在各种任务中广泛使用它。我们也已经证明，面向特定任务的智能体执行框架在细分领域表现出色。Managed Agents 可以容纳以上任意一种，随着时间推移持续匹配 Claude 的智能水平。

元执行框架设计意味着要对 Claude 周围的接口持有明确主张：我们预计 Claude 需要操纵状态的能力（会话）以及执行计算的能力（沙箱）。我们也预计 Claude 需要扩展到多大脑和多双手的能力。我们设计了这些接口，使它们能够在长时程内可靠且安全地运行。但对于 Claude 需要的大脑或双手的数量与位置，我们不做任何假设。

---

## 致谢（Acknowledgments）

本文由 Lance Martin、Gabe Cemaj 和 Michael Cohen 撰写。感谢 N.T.A. 和 Jeremy Fox 就这些主题进行的富有启发性的交流。特别感谢 Agents API 团队和 Jake Eaton 的贡献。
