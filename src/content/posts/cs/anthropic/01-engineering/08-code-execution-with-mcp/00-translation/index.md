---
title: Code Execution with MCP · 全文译本
published: 2026-12-31
description: "CS 学习 · Anthropic《Code execution with MCP: Building more efficient agents》中文译本"
category: CS
series: CS
seriesOrder: 1.010081
tags:
  - Anthropic
  - Engineering
  - MCP
  - Agent
  - 译本
track: CS 学习
subject: Anthropic
unlisted: true
draft: false
---

> [!NOTE] 来源与翻译说明
>
> - 原文：*Code execution with MCP: Building more efficient agents*（[官方原文](https://www.anthropic.com/research/code-execution-with-mcp)，发布于 2025 年 11 月 4 日，所属团队：Engineering）
> - 本篇为忠实中文译本，关键术语保留英文；图示下载自原文对应资源，个人笔记另见 [阅读笔记](../01-notes/)。
> - 版权归 Anthropic 所有，仅作学习阅读记录。

## 目录

- [引言](#引言)
- [工具导致的过高 token 消耗会降低智能体效率（Excessive token consumption from tools makes agents less efficient）](#工具导致的过高-token-消耗会降低智能体效率excessive-token-consumption-from-tools-makes-agents-less-efficient)
  - [1. 工具定义塞满上下文窗口（Tool definitions overload the context window）](#1-工具定义塞满上下文窗口tool-definitions-overload-the-context-window)
  - [2. 中间工具结果消耗额外 token（Intermediate tool results consume additional tokens）](#2-中间工具结果消耗额外-tokenintermediate-tool-results-consume-additional-tokens)
- [结合 MCP 的代码执行可提升上下文效率（Code execution with MCP improves context efficiency）](#结合-mcp-的代码执行可提升上下文效率code-execution-with-mcp-improves-context-efficiency)
- [结合 MCP 使用代码执行的优势（Benefits of code execution with MCP）](#结合-mcp-使用代码执行的优势benefits-of-code-execution-with-mcp)
  - [渐进式披露（Progressive disclosure）](#渐进式披露progressive-disclosure)
  - [节省上下文的工具结果（Context efficient tool results）](#节省上下文的工具结果context-efficient-tool-results)
    - [更强大且节省上下文的控制流（More powerful and context-efficient control flow）](#更强大且节省上下文的控制流more-powerful-and-context-efficient-control-flow)
  - [隐私保护操作（Privacy-preserving operations）](#隐私保护操作privacy-preserving-operations)
  - [状态持久化与技能（State persistence and skills）](#状态持久化与技能state-persistence-and-skills)
- [总结（Summary）](#总结summary)
- [致谢（Acknowledgments）](#致谢acknowledgments)

---

## 引言

[模型上下文协议（Model Context Protocol，MCP）](https://modelcontextprotocol.io/)是一套用于将 AI 智能体（AI agents）连接到外部系统的开放标准。过去，将智能体连接到工具和数据需要为每一对组合单独编写定制集成，这造成了碎片化和重复劳动，难以规模化地构建真正互联的系统。MCP 提供了一套通用协议——开发者只需在自己的智能体中实现一次 MCP，就能接入整个集成生态。

自 2024 年 11 月发布 MCP 以来，社区采纳非常迅速：社区已经构建了数千个 [MCP 服务器（MCP servers）](https://github.com/modelcontextprotocol/servers)，所有主流编程语言都有相应的 [SDK](https://modelcontextprotocol.io/docs/sdk)，业界也将 MCP 视为连接智能体与工具、数据的事实标准（de-facto standard）。

如今，开发者在日常工作中常常需要构建可访问数十个 MCP 服务器上数百甚至数千个工具的智能体。然而，随着连接工具数量的增长，预先加载全部工具定义并将所有中间结果都经由上下文窗口（context window）传递，会拖慢智能体速度并推高成本。

在这篇博客中，我们将探讨代码执行（code execution）如何让智能体更高效地与 MCP 服务器交互——在消耗更少 token 的同时处理更多工具。

---

## 工具导致的过高 token 消耗会降低智能体效率（Excessive token consumption from tools makes agents less efficient）

随着 MCP 使用规模的扩大，有两种常见模式会推高智能体的成本与延迟：

1. 工具定义塞满上下文窗口；
2. 中间工具结果消耗额外 token。

### 1. 工具定义塞满上下文窗口（Tool definitions overload the context window）

大多数 MCP 客户端会在一开始就将全部工具定义直接加载进上下文，并通过直接工具调用（direct tool-calling）语法暴露给模型。这些工具定义通常长这样：

```text
gdrive.getDocument
     Description: Retrieves a document from Google Drive
     Parameters:
                documentId (required, string): The ID of the document to retrieve
                fields (optional, string): Specific fields to return
     Returns: Document object with title, body content, metadata, permissions, etc.
```

```text
salesforce.updateRecord
    Description: Updates a record in Salesforce
    Parameters:
               objectType (required, string): Type of Salesforce object (Lead, Contact,      Account, etc.)
               recordId (required, string): The ID of the record to update
               data (required, object): Fields to update with their new values
     Returns: Updated record object with confirmation
```

工具描述会占用越来越多的上下文窗口空间，从而增加响应时间和成本。当智能体连接到数千个工具时，它们甚至在读取用户请求之前，就需要先处理数十万个 token。

### 2. 中间工具结果消耗额外 token（Intermediate tool results consume additional tokens）

大多数 MCP 客户端允许模型直接调用 MCP 工具。例如，你可能会对智能体说：「把我的会议纪要从 Google Drive 下载下来，并附加到 Salesforce 线索（lead）里。」

模型会发出如下调用：

```text
TOOL CALL: gdrive.getDocument(documentId: "abc123")
        → returns "Discussed Q4 goals...\n[full transcript text]"
           (loaded into model context)

TOOL CALL: salesforce.updateRecord(
			objectType: "SalesMeeting",
			recordId: "00Q5f000001abcXYZ",
  			data: { "Notes": "Discussed Q4 goals...\n[full transcript text written out]" }
		)
		(model needs to write entire transcript into context again)
```

每一个中间结果都必须经过模型。在这个例子里，完整的通话纪要文本流经了两次。对于一场 2 小时的销售会议来说，这可能意味着额外处理 50,000 个 token。更大的文档甚至可能超出上下文窗口上限，直接导致工作流中断。

面对大文档或复杂数据结构时，模型在工具调用之间复制数据也更容易出错。

![MCP 客户端与 MCP 服务器及模型协作示意图：左侧为 Model，右侧为 MCP server，中间为 MCP client 及其 Context window。MCP 客户端先通过 tools/list 获取 Tool 1 def 和 Tool 2 def 并连同 System prompt、User msg 1 一起加载进上下文窗口；随后编排消息循环，每次 Assistant msg 的工具调用（tools/call (tool 1)）与 MCP server 返回的结果（tools/call result）都要写入上下文窗口并再次经过模型。](./assets/01-fig.png)

*图注：MCP 客户端将工具定义加载进模型的上下文窗口，并编排一个消息循环，让每次操作之间的工具调用与返回结果都经由模型传递。*

---

## 结合 MCP 的代码执行可提升上下文效率（Code execution with MCP improves context efficiency）

随着代码执行环境（code execution environments）在智能体中越来越常见，一种解决思路是将 MCP 服务器呈现为代码 API，而非直接的工具调用。这样，智能体就可以编写代码来与 MCP 服务器交互。该方法同时解决了上述两个挑战：智能体可以按需只加载自己需要的工具，并在执行环境中先行处理数据，再将结果传回给模型。

实现方式有很多种。其中一种是把已连接的 MCP 服务器提供的全部可用工具生成一棵文件树。下面是一个使用 TypeScript 的实现示例：

```text
servers
├── google-drive
│   ├── getDocument.ts
│   ├── ... (other tools)
│   └── index.ts
├── salesforce
│   ├── updateRecord.ts
│   ├── ... (other tools)
│   └── index.ts
└── ... (other servers)
```

然后每个工具对应一个文件，大体如下所示：

```ts
// ./servers/google-drive/getDocument.ts
import { callMCPTool } from "../../../client.js";

interface GetDocumentInput {
  documentId: string;
}

interface GetDocumentResponse {
  content: string;
}

/* Read a document from Google Drive */
export async function getDocument(input: GetDocumentInput): Promise<GetDocumentResponse> {
  return callMCPTool<GetDocumentResponse>('google_drive__get_document', input);
}
```

上面从 Google Drive 到 Salesforce 的例子就会变成如下代码：

```ts
// Read transcript from Google Docs and add to Salesforce prospect
import * as gdrive from './servers/google-drive';
import * as salesforce from './servers/salesforce';

const transcript = (await gdrive.getDocument({ documentId: 'abc123' })).content;
await salesforce.updateRecord({
  objectType: 'SalesMeeting',
  recordId: '00Q5f000001abcXYZ',
  data: { Notes: transcript }
});
```

智能体通过浏览文件系统来发现工具：先列出 `./servers/` 目录找出可用的服务器（如 `google-drive` 和 `salesforce`），再读取当前所需的具体工具文件（如 `getDocument.ts` 和 `updateRecord.ts`）以了解各工具的接口。这让智能体只加载当前任务必需的工具定义，从而将 token 用量从 150,000 个 token 降至 2,000 个 token——时间和成本节省了 **98.7%**。

Cloudflare 也[发表了类似的发现](https://blog.cloudflare.com/code-mode/)，将结合 MCP 的代码执行称为「Code Mode」。核心洞察是一致的：LLM 擅长编写代码，开发者应当善用这一优势，构建能更高效与 MCP 服务器交互的智能体。

---

## 结合 MCP 使用代码执行的优势（Benefits of code execution with MCP）

结合 MCP 的代码执行让智能体能够按需加载工具、在数据抵达模型之前完成过滤，并在单个步骤内执行复杂逻辑，从而更高效地利用上下文。除此之外，这种方法还带来安全性与状态管理（state management）方面的优势。

### 渐进式披露（Progressive disclosure）

模型非常擅长浏览文件系统。将工具以代码形式呈现于文件系统上，让模型可以按需读取工具定义，而不必在开头一股脑读入全部定义。

作为替代方案，也可以在服务器上添加一个 `search_tools` 工具来查找相关定义。例如，在使用上述假想的 Salesforce 服务器时，智能体可以搜索 `"salesforce"`，并仅加载当前任务所需的工具。在 `search_tools` 工具中加入一个细节级别（detail level）参数，让智能体自行选择所需的详细程度（例如仅名称、名称加描述，或包含 schema 的完整定义），同样有助于节省上下文并高效查找工具。

### 节省上下文的工具结果（Context efficient tool results）

处理大型数据集时，智能体可以先在代码中过滤并转换结果，再返回给模型。考虑这样一个读取 10,000 行电子表格的场景：

```ts
// Without code execution - all rows flow through context
TOOL CALL: gdrive.getSheet(sheetId: 'abc123')
        → returns 10,000 rows in context to filter manually

// With code execution - filter in the execution environment
const allRows = await gdrive.getSheet({ sheetId: 'abc123' });
const pendingOrders = allRows.filter(row => 
  row["Status"] === 'pending'
);
console.log(`Found ${pendingOrders.length} pending orders`);
console.log(pendingOrders.slice(0, 5)); // Only log first 5 for review
```

智能体看到的只是 5 行数据，而不是 10,000 行。类似的模式同样适用于聚合（aggregations）、跨多数据源连接（joins）或提取特定字段——全都不会撑爆上下文窗口。

#### 更强大且节省上下文的控制流（More powerful and context-efficient control flow）

循环、条件判断和错误处理都可以用熟悉的代码模式完成，而不必逐个串联工具调用。例如，如果你想在 Slack 中等待一条部署通知，智能体可以这样写：

```ts
let found = false;
while (!found) {
  const messages = await slack.getChannelHistory({ channel: 'C123456' });
  found = messages.some(m => m.text.includes('deployment complete'));
  if (!found) await new Promise(r => setTimeout(r, 5000));
}
console.log('Deployment notification received');
```

这比在智能体循环中反复交替执行 MCP 工具调用和休眠（sleep）命令高效得多。

此外，能够直接写出并执行一棵条件分支树，还能节省「首 token 时间（time to first token）」延迟：智能体无需等待模型去评估一条 if 语句，而是直接交给代码执行环境完成判断。

### 隐私保护操作（Privacy-preserving operations）

当智能体结合 MCP 使用代码执行时，中间结果默认留在执行环境中。这样一来，智能体只能看到你显式打印（log）或返回的内容，也就是说，你不希望共享给模型的数据可以在工作流中流转，却自始至终不会进入模型的上下文。

对于更加敏感的工作负载，智能体框架（agent harness）还可以自动对敏感数据进行令牌化（tokenize）。例如，假设你需要把客户联系方式从电子表格导入 Salesforce，智能体编写如下代码：

```ts
const sheet = await gdrive.getSheet({ sheetId: 'abc123' });
for (const row of sheet.rows) {
  await salesforce.updateRecord({
    objectType: 'Lead',
    recordId: row.salesforceId,
    data: { 
      Email: row.email,
      Phone: row.phone,
      Name: row.name
    }
  });
}
console.log(`Updated ${sheet.rows.length} leads`);
```

MCP 客户端会拦截这些数据，并在其到达模型之前对个人身份信息（PII）进行令牌化：

```ts
// What the agent would see, if it logged the sheet.rows:
[
  { salesforceId: '00Q...', email: '[EMAIL_1]', phone: '[PHONE_1]', name: '[NAME_1]' },
  { salesforceId: '00Q...', email: '[EMAIL_2]', phone: '[PHONE_2]', name: '[NAME_2]' },
  ...
]
```

随后，当这些数据被传给另一次 MCP 工具调用时，MCP 客户端会通过查表将其还原（untokenize）。真实的电子邮箱、电话号码和姓名从 Google Sheets 流向了 Salesforce，却从未经过模型。这能防止智能体意外打印或处理敏感数据。你也可以借此定义确定性的安全规则，精确控制数据可以从哪里流出、又可以流向哪里。

### 状态持久化与技能（State persistence and skills）

拥有文件系统访问权限的代码执行环境，让智能体能够在多次操作之间维持状态。智能体可以把中间结果写入文件，从而实现断点续作与进度追踪：

```ts
const leads = await salesforce.query({ 
  query: 'SELECT Id, Email FROM Lead LIMIT 1000' 
});
const csvData = leads.map(l => `${l.Id},${l.Email}`).join('\n');
await fs.writeFile('./workspace/leads.csv', csvData);

// Later execution picks up where it left off
const saved = await fs.readFile('./workspace/leads.csv', 'utf-8');
```

智能体还可以将自己的代码持久化为可复用的函数。一旦某个任务跑通了可用代码，它就能把该实现保存下来供日后复用：

```ts
// In ./skills/save-sheet-as-csv.ts
import * as gdrive from './servers/google-drive';
export async function saveSheetAsCsv(sheetId: string) {
  const data = await gdrive.getSheet({ sheetId });
  const csv = data.map(row => row.join(',')).join('\n');
  await fs.writeFile(`./workspace/sheet-${sheetId}.csv`, csv);
  return `./workspace/sheet-${sheetId}.csv`;
}

// Later, in any agent execution:
import { saveSheetAsCsv } from './skills/save-sheet-as-csv';
const csvPath = await saveSheetAsCsv('abc123');
```

这与 [Skills（技能）](https://docs.claude.com/en/docs/agents-and-tools/agent-skills/overview) 的概念紧密相连——Skills 是由可复用指令、脚本和资源组成的文件夹，用来提升模型在特定任务上的表现。给这些保存下来的函数补上一份 `SKILL.md` 文件，就能创建一个可供模型引用和使用的结构化技能。随着时间推移，这让智能体能够逐步搭建起属于自己的高阶能力工具箱，不断演进它高效工作所需的脚手架（scaffolding）。

需要注意的是，代码执行也会引入自身的复杂度。运行由智能体生成的代码，需要配备适当[沙盒隔离（sandboxing）](https://www.anthropic.com/engineering/claude-code-sandboxing)、资源限制与监控机制的安全执行环境。这些基础设施要求带来了直接工具调用所没有的运维开销和安全考量。代码执行带来的种种收益——更低的 token 成本、更低的延迟以及更强的工具组合能力——应当与这些实现成本一并权衡。

---

## 总结（Summary）

MCP 为智能体连接大量工具与系统提供了基础协议。然而，一旦连接的服务器过多，工具定义和返回结果就会消耗过多 token，拉低智能体效率。

尽管这里遇到的许多问题——上下文管理、工具组合、状态持久化——看起来颇为新鲜，但在软件工程领域早已存在成熟的解决方案。代码执行将这些久经验证的模式引入智能体，让它们借助熟悉的编程结构更高效地与 MCP 服务器交互。如果你在实践中采用了这一方法，欢迎前往 [MCP 社区](https://modelcontextprotocol.io/community/communication)分享你的发现。

---

## 致谢（Acknowledgments）

本文由 Adam Jones 和 Conor Kelly 撰写。感谢 Jeremy Fox、Jerome Swannack、Stuart Ritchie、Molly Vorwerck、Matt Samuels 和 Maggie Vo 对本文草稿提出的反馈建议。
