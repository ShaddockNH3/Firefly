---
title: Writing Effective Tools for Agents · 全文译本
published: 2026-12-31
description: "CS 学习 · Anthropic《Writing effective tools for agents — with agents》中文译本"
category: CS
series: CS
seriesOrder: 1.010051
tags:
  - Anthropic
  - Engineering
  - Agent
  - Tool Use
  - 译本
track: CS 学习
subject: Anthropic
unlisted: true
draft: false
---

> [!NOTE] 来源与翻译说明
>
> - 原文：*Writing effective tools for agents — with agents*（[官方原文](https://www.anthropic.com/research/writing-tools-for-agents)，发布于 2025 年 9 月 11 日，所属团队：Engineering）
> - 本篇为忠实中文译本，关键术语保留英文；图示下载自原文对应资源，个人笔记另见 [阅读笔记](../01-notes/)。
> - 版权归 Anthropic 所有，仅作学习阅读记录。

## 目录

- [引言](#引言)
- [什么是工具（What is a tool?）](#什么是工具what-is-a-tool)
- [如何编写工具（How to write tools）](#如何编写工具how-to-write-tools)
  - [构建原型（Building a prototype）](#构建原型building-a-prototype)
  - [运行评估（Running an evaluation）](#运行评估running-an-evaluation)
    - [生成评估任务（Generating evaluation tasks）](#生成评估任务generating-evaluation-tasks)
    - [执行评估（Running the evaluation）](#执行评估running-the-evaluation)
    - [分析结果（Analyzing results）](#分析结果analyzing-results)
  - [与智能体协作（Collaborating with agents）](#与智能体协作collaborating-with-agents)
- [编写有效工具的原则（Principles for writing effective tools）](#编写有效工具的原则principles-for-writing-effective-tools)
  - [为智能体选择合适的工具（Choosing the right tools for agents）](#为智能体选择合适的工具choosing-the-right-tools-for-agents)
  - [为工具设置命名空间（Namespacing your tools）](#为工具设置命名空间namespacing-your-tools)
  - [从工具返回有意义的上下文（Returning meaningful context from your tools）](#从工具返回有意义的上下文returning-meaningful-context-from-your-tools)
  - [针对 token 效率优化工具响应（Optimizing tool responses for token efficiency）](#针对-token-效率优化工具响应optimizing-tool-responses-for-token-efficiency)
  - [对工具描述进行提示词工程（Prompt-engineering your tool descriptions）](#对工具描述进行提示词工程prompt-engineering-your-tool-descriptions)
- [展望未来（Looking ahead）](#展望未来looking-ahead)
- [致谢（Acknowledgments）](#致谢acknowledgments)

---

## 引言

[模型上下文协议（Model Context Protocol，MCP）](https://modelcontextprotocol.io/docs/getting-started/intro)能够为 LLM 智能体赋予多达数百种工具，帮助其解决真实世界中的任务。但我们该如何让这些工具发挥出最大效能？

在这篇文章中，我们将介绍我们在多种智能体 AI 系统中提升性能的最有效技术[^1]。

我们将首先讲解如何：

- 构建并测试工具原型
- 使用智能体创建并运行全面的工具评估
- 与 Claude Code 等智能体协作，自动提升工具性能

最后，我们将总结在实践过程中提炼出的编写高质量工具的关键原则：

- 选择正确且应该实现（以及不应该实现）的工具
- 通过命名空间（namespacing）为工具功能划定清晰边界
- 从工具向智能体返回有意义的上下文
- 针对 token 效率优化工具响应
- 对工具描述与规范进行提示词工程

![这张图展示了工程师如何借助 Claude Code 评估智能体工具的效能。](./assets/01-fig.png)

*图注：构建评估能够让你系统性地衡量工具性能。你可以利用 Claude Code 针对该评估自动优化你的工具。*

---

## 什么是工具（What is a tool?）

在计算领域中，确定性（deterministic）系统在给定相同输入时每次都会产生相同的输出；而*非确定性（non-deterministic）*系统——比如智能体——即使在相同的初始条件下也可能生成不同的响应。

传统软件编写是在确定性系统之间建立契约（contract）。例如，像 `getWeather("NYC")` 这样的函数调用，每次被调用时都会以完全相同的方式获取纽约市的天气。

工具则是一种新型软件，它体现的是确定性系统与非确定性智能体之间的契约。当用户问「今天我该带伞吗？」时，智能体可能会调用天气工具、根据通用知识回答，甚至先追问用户的所在位置。偶尔，智能体还可能产生幻觉，甚至无法理解如何使用某个工具。

这意味着我们在为智能体编写软件时必须从根本上转变思路：不能再像给其他开发者或系统编写函数与 API 那样去写工具和 [MCP 服务器](https://modelcontextprotocol.io/)，而需要专门面向智能体来设计它们。

我们的目标是扩大智能体能够高效发挥作用的覆盖面，让它们通过工具采取各种可行的策略，从而解决更广泛的任务。幸运的是，根据我们的经验，对智能体而言最「符合人体工学（ergonomic）」的工具，对人类来说也往往出奇地直观易懂。

---

## 如何编写工具（How to write tools）

在本节中，我们将介绍如何与智能体协作，既编写工具，也持续改进交给它们的工具。首先，快速搭建一个工具原型并在本地测试。接着，运行一次全面的评估以衡量后续改动的成效。与智能体并肩工作，你可以不断重复「评估—改进」的循环，直到智能体在真实世界任务上取得出色表现。

### 构建原型（Building a prototype）

如果不亲自上手尝试，很难提前预判智能体会觉得哪些工具好用、哪些不好用。因此，先快速搭建一个工具原型。如果你使用 [Claude Code](https://www.anthropic.com/claude-code) 来编写工具（甚至可能是一次性生成），把工具所依赖的任何软件库、API 或 SDK（包括可能的 [MCP SDK](https://modelcontextprotocol.io/docs/sdk)）的文档提供给 Claude 会非常有帮助。适合 LLM 阅读的文档通常以扁平的 `llms.txt` 文件形式放在官方文档网站上（这是我们 [API 的文档](https://docs.anthropic.com/llms.txt)）。

将工具封装进[本地 MCP 服务器](https://modelcontextprotocol.io/docs/develop/connect-local-servers)或[桌面扩展（Desktop extension，DXT）](https://www.anthropic.com/engineering/desktop-extensions)中，就能让你在 Claude Code 或 Claude Desktop 应用里连接并测试这些工具。

要将本地 MCP 服务器连接到 Claude Code，请运行 `claude mcp add <name> <command> [args...]`。

要将本地 MCP 服务器或 DXT 连接到 Claude Desktop 应用，请分别前往 `Settings > Developer` 或 `Settings > Extensions`。

工具也可以直接传入 [Anthropic API](https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/overview) 调用中，以便进行程序化测试。

亲自测试这些工具以找出不够顺手的地方。收集用户反馈，针对你希望工具支持的用例与提示词建立直觉。

### 运行评估（Running an evaluation）

接下来，你需要通过运行评估来衡量 Claude 使用这些工具的能力。首先生成大量植根于真实世界用例的评估任务。我们建议与智能体协作，让它帮你分析评估结果并确定改进方向。完整的端到端流程可参考我们的[工具评估指南（tool evaluation cookbook）](https://platform.claude.com/cookbook/tool-evaluation-tool-evaluation)。

![这张图表衡量了人工编写的 Slack MCP 服务器与 Claude 优化后的 Slack MCP 服务器在测试集上的准确率。](./assets/02-fig.png)

图注：我们内部 Slack 工具在留出测试集（held-out test set）上的性能表现

#### 生成评估任务（Generating evaluation tasks）

有了早期原型后，Claude Code 可以快速探索你的工具，并生成数十对提示词—响应（prompt-response）测试样本。提示词应当取材于真实世界的使用场景，并基于真实的数据源与服务（例如内部知识库和微服务）。我们建议避免过于简单或流于表面的「沙盒（sandbox）」环境，因为它们无法以足够的复杂度对工具进行压力测试。高质量的评估任务往往需要多次工具调用——有时甚至需要几十次。

以下是一些高质量任务的示例：

- 下周与 Jane 安排一次会议，讨论我们最新的 Acme Corp 项目。附上上次项目规划会议的笔记，并预订一间会议室。
- 客户 ID 9182 反馈称，他在一次购买尝试中被扣款了三次。查找所有相关日志条目，并判断是否有其他客户受到同一问题的影响。
- 客户 Sarah Chen 刚刚提交了取消订阅请求。请准备一份挽留方案，确定：（1）她离开的原因；（2）什么样的挽留优惠最具吸引力；（3）在提出优惠之前我们需要注意哪些风险因素。

而以下是一些质量较弱的任务示例：

- 下周与 `jane@acme.corp` 安排一次会议。
- 在支付日志中搜索 `purchase_complete` 和 `customer_id=9182`。
- 查找客户 ID 45892 的取消订阅请求。

每条评估提示词都应当配对一个可验证的响应或结果。你的验证器（verifier）可以简单到对标准答案与采样响应做精确字符串比对，也可以高级到让 Claude 来评判响应质量。请避免过于严苛的验证器，以免因为格式、标点或合理的不同表述等无关紧要的差异而误判正确响应。

对于每对提示词—响应，你还可以选择性地指定你期望智能体在解决任务时调用的工具，以衡量智能体在评估过程中是否成功理解了每个工具的用途。不过，由于正确解决任务可能存在多种有效路径，请尽量避免过度限定或对特定策略过拟合。

#### 执行评估（Running the evaluation）

我们建议直接通过 LLM API 调用以程序化方式运行评估。使用简单的智能体循环（用 `while` 循环包裹交替进行的 LLM API 调用与工具调用）：每个评估任务对应一个循环。每个评估智能体只接收单个任务提示词和你的工具。

在评估智能体的系统提示词中，我们建议要求智能体不仅输出结构化的响应块（用于验证），还输出推理（reasoning）和反馈（feedback）块。要求智能体在工具调用和响应块*之前*输出这些内容，可以通过触发思维链（chain-of-thought，CoT）行为来提升 LLM 的实际智能表现。

如果你使用 Claude 运行评估，可以开启[交错思考（interleaved thinking）](https://docs.anthropic.com/en/docs/build-with-claude/extended-thinking#interleaved-thinking)，「开箱即用」地获得类似能力。这能帮助你探查智能体为什么会或不会调用某些工具，并指出工具描述与规范中具体的改进点。

除了顶层准确率之外，我们还建议收集其他指标，例如单次工具调用与整个任务的总耗时、工具调用总次数、token 总消耗量以及工具报错情况。追踪工具调用有助于揭示智能体常走的工作流，从而发现将多个工具合并的机会。

![这张图表衡量了人工编写的 Asana MCP 服务器与 Claude 优化后的 Asana MCP 服务器在测试集上的准确率。](./assets/03-fig.png)

图注：我们内部 Asana 工具在留出测试集上的性能表现

#### 分析结果（Analyzing results）

智能体是你发现问题的得力助手，它们能就各种问题提供反馈——从相互矛盾的工具描述，到低效的工具实现，再到令人困惑的工具模式（schema）。但请记住，智能体在反馈与响应中**漏掉**的内容，往往比它们说出来的内容更重要。LLM 并不总是[如实表达其真实想法](https://www.anthropic.com/research/tracing-thoughts-language-model)。

观察智能体在哪里卡住或感到困惑。通读评估智能体的推理与反馈（即 CoT），找出不够顺畅的环节。检查原始交互记录（transcript，包括工具调用和工具响应），以捕捉智能体 CoT 中没有明确描述的行为。要读懂言外之意；记住，你的评估智能体未必知道正确答案和正确策略。

分析你的工具调用指标。大量冗余的工具调用可能意味着需要调整分页或 token 限制参数的大小；大量因参数无效引发的工具错误可能意味着工具需要更清晰的描述或更好的示例。在我们推出 Claude 的[网页搜索工具（web search tool）](https://www.anthropic.com/news/web-search)时，我们发现 Claude 会毫无必要地在工具的 `query` 参数后追加 `2025`，这使搜索结果产生偏差并降低了性能（我们通过改进工具描述将 Claude 引导回了正确方向）。

### 与智能体协作（Collaborating with agents）

你甚至可以让智能体为你分析结果并改进工具。只需把评估智能体的交互记录拼接在一起，粘贴进 Claude Code 即可。Claude 非常擅长分析交互记录，并一次性重构大量工具——例如，在引入新改动时确保工具实现与工具描述保持自洽。

事实上，本文中的大多数建议，都源于我们反复借助 Claude Code 优化内部工具实现的过程。我们的评估是在内部工作空间之上构建的，真实镜像了内部工作流的复杂度，包含真实的项目、文档与消息。

我们依赖留出测试集（held-out test set）来确保不会对「训练」评估集过拟合。这些测试集表明，即使起点已经是「专家级」的工具实现——无论这些工具是由我们的研究人员手动编写的，还是由 Claude 自己生成的——我们依然能够从中挖掘出额外的性能提升。

在下一节中，我们将分享从这一过程中总结出的经验。

---

## 编写有效工具的原则（Principles for writing effective tools）

在本节中，我们将上述收获提炼为几条编写有效工具的指导原则。

### 为智能体选择合适的工具（Choosing the right tools for agents）

工具越多，结果未必越好。我们观察到的一个常见错误是，工具只是简单地把现有软件功能或 API 端点原样包了一层——而不管这些工具是否适合智能体使用。这是因为智能体与传统软件具有截然不同的「可供性（affordances）」——也就是说，它们感知这些工具所能采取的潜在动作的方式不同。

LLM 智能体的「上下文（context）」是有限的（即它一次能够处理的信息量有上限），而计算机内存却廉价且充裕。以在通讯录中查找联系人为例：传统软件程序可以高效地存储并逐个处理联系人列表，检查完一个再移向下一个。

然而，如果 LLM 智能体调用了一个返回**全部**联系人的工具，然后不得不逐个 token 地阅读每一条记录，它就在把宝贵且有限的上下文空间浪费在无关信息上（想象一下查通讯录时从头到尾逐页通读——也就是暴力搜索）。对智能体和人类来说，更好也更自然的做法都是先直接跳到相关页面（比如按字母顺序查找）。

我们建议先针对具体的高价值工作流构建少数几个经过深思熟虑、与评估任务相匹配的工具，然后再逐步扩展。在通讯录的例子中，你可以选择实现 `search_contacts` 或 `message_contact` 工具，而不是 `list_contacts` 工具。

工具可以整合多项功能，在底层处理可能涉及的*多个*离散操作（或 API 调用）。例如，工具可以在响应中附带相关元数据，或者在单次工具调用中完成频繁串联的多步任务。

以下是一些示例：

- 与其分别实现 `list_users`、`list_events` 和 `create_event` 工具，不如考虑实现一个 `schedule_event` 工具，由它查找空闲时间并完成日程安排。
- 与其实现 `read_logs` 工具，不如考虑实现一个 `search_logs` 工具，只返回相关的日志行以及前后少量上下文。
- 与其分别实现 `get_customer_by_id`、`list_transactions` 和 `list_notes` 工具，不如实现一个 `get_customer_context` 工具，一次性汇编该客户近期且相关的全部信息。

确保你构建的每个工具都有清晰、独立的用途。工具应当让智能体能够像拥有相同底层资源的人类一样拆解并解决任务，同时减少原本会被中间输出消耗掉的上下文。

工具过多或功能重叠，也会分散智能体的注意力，妨碍其采用高效策略。对你要构建（以及不构建）的工具进行审慎且有选择性的规划，会带来非常可观的回报。

### 为工具设置命名空间（Namespacing your tools）

你的 AI 智能体未来可能会接入数十个 MCP 服务器以及数百种不同的工具——包括由其他开发者编写的工具。当工具在功能上存在重叠或用途含糊时，智能体就会混淆该使用哪一个。

命名空间（namespacing，即将相关工具归组到共同前缀之下）有助于在大量工具之间划清界限；MCP 客户端有时会默认执行这一操作。例如，按服务（如 `asana_search`、`jira_search`）和按资源（如 `asana_projects_search`、`asana_users_search`）为工具设置命名空间，可以帮助智能体在合适的时机选对工具。

我们发现，在基于前缀（prefix）还是基于后缀（suffix）的命名空间之间做选择，会对工具使用评估产生不可忽视的影响。具体效果因 LLM 而异，我们鼓励你根据自己的评估结果来选择命名方案。

智能体可能会调用错误的工具、以错误的参数调用正确的工具、调用过少的工具，或者错误地处理工具响应。通过有选择性地实现名称能反映任务自然划分的工具，你既能减少加载到智能体上下文中的工具与工具描述数量，又能将部分智能体计算从上下文卸载回工具调用本身。这能降低智能体出错的整体风险。

### 从工具返回有意义的上下文（Returning meaningful context from your tools）

出于同样的思路，工具实现应当注意只向智能体返回高信号（high signal）信息。它们应当优先考虑上下文相关性而非灵活性，并避免返回底层技术标识符（例如：`uuid`、`256px_image_url`、`mime_type`）。像 `name`、`image_url` 和 `file_type` 这样的字段，更有可能直接指导智能体的后续动作与响应。

相比晦涩的技术标识符，智能体处理自然语言名称、术语或可读标识符的成功率也要高得多。我们发现，仅仅是把随意的字母数字 UUID 解析为更具语义意义、更易解释的自然语言（甚至是一个从 0 开始的索引 ID 方案），就能通过减少幻觉而显著提升 Claude 在检索任务中的精确率。

在某些情况下，智能体可能需要灵活地同时与自然语言和技术标识符交互，哪怕只是为了触发下游工具调用（例如 `search_user(name='jane')` → `send_message(id=12345)`）。你可以通过在工具中暴露一个简单的 `response_format` 枚举参数来同时支持两者，让智能体控制工具是返回 `"concise"`（精简）还是 `"detailed"`（详细）响应（见下图）。

你还可以添加更多格式以获得更大的灵活性，类似于 GraphQL，让你能够精确选择想接收哪些信息片段。下面是一个用于控制工具响应详略程度的 `ResponseFormat` 枚举示例：

```typescript
enum ResponseFormat {
   DETAILED = "detailed",
   CONCISE = "concise"
}
```

下面是一个详细工具响应的示例（206 tokens）：

![这段代码片段展示了一个详细工具响应（detailed tool response）的示例。](./assets/04-fig.png)

下面是一个精简工具响应的示例（72 tokens）：

![这段代码片段展示了一个精简工具响应（concise tool response）的示例。](./assets/05-fig.png)

*图注：Slack 消息串（thread）及其回复通过唯一的 `thread_ts` 来标识，拉取消息串回复时必须提供该字段。`thread_ts` 及其他 ID（`channel_id`、`user_id`）可以从 `"detailed"` 工具响应中获取，以便用于后续需要这些 ID 的工具调用；`"concise"` 工具响应仅返回消息串内容，不包含 ID。在此示例中，使用 `"concise"` 工具响应仅消耗了约 1/3 的 token。*

甚至工具响应的结构——例如 XML、JSON 或 Markdown——也会影响评估性能：这里没有放之四海而皆准的方案。这是因为 LLM 是通过预测下一个 token 训练出来的，往往在与其训练数据相匹配的格式上表现更好。最佳响应结构会因任务和智能体的不同而大相径庭。我们鼓励你根据自己的评估结果来选择最合适的响应结构。

### 针对 token 效率优化工具响应（Optimizing tool responses for token efficiency）

优化上下文的**质量**很重要，但优化工具响应返回给智能体的上下文*数量*同样重要。

对于任何可能占用大量上下文的工具响应，我们建议结合实现分页（pagination）、范围选择（range selection）、过滤（filtering）和/或截断（truncation）中的若干机制，并设置合理的默认参数值。在 Claude Code 中，我们默认将工具响应限制在 25,000 tokens 以内。我们预计智能体的有效上下文长度会随时间增长，但对节省上下文的高效工具的需求将始终存在。

如果你选择截断响应，请务必用有帮助的指令来引导智能体。你可以直接鼓励智能体采取更节省 token 的策略，例如在知识检索任务中发起多次小而精准的搜索，而不是单次宽泛的搜索。同样地，如果工具调用抛出错误（例如在输入校验阶段），你可以对错误响应做提示词工程，清晰地传达具体且可执行的改进建议，而不是返回晦涩的错误码或堆栈跟踪（traceback）。

下面是一个被截断的工具响应示例：

![这张图展示了一个被截断的工具响应（truncated tool response）示例。](./assets/06-fig.png)

下面是一个没有帮助的错误响应示例：

![这张图展示了一个没有帮助的错误响应（unhelpful error response）示例。](./assets/07-fig.png)

下面是一个有帮助的错误响应示例：

![这张图展示了一个有帮助的错误响应（helpful error response）示例。](./assets/08-fig.png)

*图注：工具截断与错误响应可以引导智能体采用更节省 token 的工具使用行为（如使用过滤或分页），或给出格式正确的工具输入示例。*

### 对工具描述进行提示词工程（Prompt-engineering your tool descriptions）

现在我们来到改进工具最有效的方法之一：对工具描述与规范进行提示词工程。由于这些内容会被加载进智能体的上下文，它们能够共同引导智能体采取有效的工具调用行为。

编写工具描述与规范时，不妨想象你正在向团队里的新同事介绍这个工具。想一想你可能会默认带入的隐性上下文——特殊的查询格式、专业术语的定义、底层资源之间的关系——并把它们显式地写出来。通过清晰描述（并用严格的数据模型强制约束）预期的输入与输出，来避免歧义。尤其要注意输入参数的命名必须毫无歧义：与其把参数命名为 `user`，不如命名为 `user_id`。

借助你的评估，你可以更有把握地衡量提示词工程带来的影响。哪怕是对工具描述做微小的打磨，也可能带来戏剧性的性能提升。正是通过对工具描述进行精准优化，Claude Sonnet 3.5 在 [SWE-bench Verified](https://www.anthropic.com/engineering/swe-bench-sonnet) 评估上取得了当时最先进（state-of-the-art）的成绩，大幅降低了错误率并提高了任务完成率。

你可以在我们的[开发者指南（Developer Guide）](https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/implement-tool-use#best-practices-for-tool-definitions)中找到更多关于工具定义的最佳实践。如果你在为 Claude 构建工具，我们也建议阅读关于工具如何动态加载进 Claude [系统提示词（system prompt）](https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/implement-tool-use#tool-use-system-prompt)的文档。最后，如果你在为 MCP 服务器编写工具，[工具注解（tool annotations）](https://modelcontextprotocol.io/specification/2025-06-18/server/tools)可以帮助披露哪些工具需要访问开放世界或会执行破坏性变更。

---

## 展望未来（Looking ahead）

要为智能体构建有效的工具，我们需要将软件开发实践从可预测的确定性模式，重新定向到非确定性模式。

通过本文介绍的迭代式、评估驱动的流程，我们已经识别出成功工具身上一致的特征：有效的工具定义明确、意图清晰，审慎使用智能体上下文，能够组合成多样化的工作流，并让智能体直观地解决真实世界任务。

展望未来，我们预计智能体与世界交互的具体机制还将不断演进——从 MCP 协议的更新到底层 LLM 本身的升级。借助系统化、评估驱动的工具改进方法，我们能够确保随着智能体变得更加强大，它们所依赖的工具也能与之共同进化。

---

## 致谢（Acknowledgments）

本文由 Ken A 撰写，并得到了来自多个团队同事的宝贵贡献：Research 团队（Barry Zhang、Zachary Witten、Daniel Jiang、Matt Bell、Maggie Vo）、MCP 团队（Theodora Chu、John Welsh、David Soria Parra、Adam Jones）、Product Engineering 团队（Santiago Seira）、Marketing 团队（Molly Vorwerck）、Design 团队（Drew Roper）以及 Applied AI 团队（Christian Ryan、Alexander Bricken）。

[^1]: 除了训练底层 LLM 本身之外。
