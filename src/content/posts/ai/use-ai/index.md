---
title: AI 工具手册
published: 2026-09-03
description: 面向计算机专业学生的 AI 工具书：按厂商整理官方入口、API、编程工具链，附中转站与客户端速查。
image: ./cover.png
category: 人工智能
series: AI
seriesOrder: 2
tags:
  - 工具
  - 科普
draft: false
---

> [!WARNING] 时效性说明
> 本文整理于 2026 年 09 月初。AI 工具迭代极快，文中的模型版本、工具评价、计费方式及中转站链接均可能随时变动或失效，阅读时请留意发布时间，以各官方最新文档为准。

## 前言

AI 时代，相信大家对 AI 都不陌生。

那么如何使用 AI 呢？

在非理工科专业的人眼里，AI 或许是使用官方 APP / WEB 聊天的搜索引擎，但 AI 的强大远不止如此。

在数学界，核弹爆炸从 2026 年 5 月开始，[AI 独立攻克单位距离猜想，做出准菲奖级成果](https://www.bilibili.com/video/BV11gGt6pEBg/)。

而到了 2026 年 8 月，核弹爆炸就变成了光粒子打击，[人结合 AI 的菲奖级成果？6 维球面上的复结构！](https://www.bilibili.com/video/BV19b8v6NEtX/)

那么对于计算机界呢？

从历史来讲，AI 的思想可以追溯到上世纪 60 年代。但直到 2023 年，由于硬件的发展，才让原本停留在理论中的 AI 走向现实。

典型的代表是 2022 年 11 月 GPT-3.5 的问世，但实质上的改变是 24 年 5 月的 GPT-4o，再到 25 年年初的 DeepSeek，再到 25 年 4 月的 Gemini 2.5 Pro。

自此之后，AI 的 coding 能力如脱缰的野马般飞驰，直到 26 年年初，Claude Code 的出现犹如一道惊雷，至此，AI 进入了 Agent 时代，Harness 思想野蛮地扩张，整个 AI 界迎来了前所未有的繁荣。

那么对于计算机相关专业的学生来讲，应该如何使用 AI？下面按厂商和工具链整理成一份可直接检索的手册。

## 编程形态选型说明

随便找一个略懂开发的学长 / 学姐，他们的开发界面大多类似这样：

![本人的开发环境](https://img.attilio.cc/api/cfile/AgACAgUAAyEGAAMBBU78tQACB_pq01PSAAFtc9fWkcD7hBzUzY9P18EAAv0Zaxvga5hWicw5LsavJ90BAAMCAAN3AAM9BA)

无论使用什么 IDE，右侧的 Codex / Claude Code 这类 Agent 工具几乎已经成为标配。它们可以让 AI 自主调用工具、读写工作区文件、跑命令并自行判断任务是否完成。

目前用 AI 编程大致有三种形态：

1. 对话式问答编程：适合学习语法、定位报错或理解代码，直接用官方网页端通常就够了。提问时尽量提供最小可复现代码、完整报错和运行环境，并自行验证修改。
2. 专门的 AI IDE：这类 IDE 在 2025 年 9 月左右非常流行，但现在正逐渐被淘汰，综合体验不如直接在 VS Code 里装插件。专门 AI IDE 唯一明显的好处是内联建议，但初学者容易沉迷其中，对学习帮助甚微，开发时还容易打断思路。目前唯一好用的内联建议只有 Cursor。
3. 基于 CLI / VS Code 插件的 Agent：目前最主流的形态，通过终端或编辑器插件直接操控工作区文件，下文会归入各家厂商的完整使用链里。

## 分厂商完整使用链

每家 AI 按「官方对话入口 → API 与格式 → 编程工具链 → 使用评价」的顺序整理，方便按需直达。

### Claude

- 官方对话入口：Web [claude.ai](https://claude.ai/) ｜ [iOS](https://apps.apple.com/app/claude-by-anthropic/id6473753684) ｜ [Android](https://play.google.com/store/apps/details?id=com.anthropic.claude)
- API 与格式：Claude 原生格式（`/v1/messages`），Agent 场景直接兼容自家对话 API
  - Claude Platform 控制台：<https://platform.claude.com/>
  - Claude API 文档：<https://platform.claude.com/docs/en/api/overview>
- 编程工具链：Claude Code（CLI 与 VS Code 插件）
  - Claude Code 官方文档：<https://docs.anthropic.com/en/docs/agents-and-tools/claude-code/overview>
- 使用提示：官方订阅和 API 价格偏贵，预算有限时可配合后文的第三方中转站与 CC Switch 使用。

### OpenAI（GPT）

- 官方对话入口：Web [chatgpt.com](https://chatgpt.com/) ｜ [iOS](https://apps.apple.com/app/chatgpt/id6448311069) ｜ [Android](https://play.google.com/store/apps/details?id=com.openai.chatgpt)
- API 与格式：OpenAI 兼容格式（`/v1/chat/completions`），Agent 场景使用 Response 格式（需额外配置 response 的 base url）
  - OpenAI 开发者平台：<https://platform.openai.com/>
  - OpenAI API 文档：<https://platform.openai.com/docs>
- 编程工具链：Codex（CLI，或直接在 VS Code 应用商店安装 Codex 插件）
- 使用提示：同样支持通过中转站配合 CC Switch / OpenCode 接入。

### Gemini

- 官方对话入口：Web [gemini.google.com](https://gemini.google.com/) ｜ [iOS](https://apps.apple.com/app/google-gemini/id6477489729) ｜ [Android](https://play.google.com/store/apps/details?id=com.google.android.apps.bard)
- API 与格式：Gemini 原生格式（`/v1beta/models/...:generateContent`），原生支持超大上下文与多模态文件直传
  - Google AI Studio：<https://aistudio.google.com/>
  - Gemini API 文档：<https://ai.google.dev/gemini-api/docs>
  - Gemini API 参考：<https://ai.google.dev/api>
- 编程工具链：
  - Gemini CLI：<https://github.com/google-gemini/gemini-cli>
  - Antigravity：<https://antigravity.google/>
  - Gemini Code Assist：<https://cloud.google.com/products/gemini/code-assist>
- 使用评价：Antigravity 效果非常差，甚至谷歌自己的模型在里面的发挥都不如 Web 端直接对话。日常问答更推荐用按次计费的中转站接入 RikkaHub 或 Cherry Studio。

### Grok

- 官方对话入口：Web [grok.com](https://grok.com/)（或通过 [X](https://x.com/) 访问） ｜ [iOS（X）](https://apps.apple.com/app/x/id333903271) ｜ [Android（X）](https://play.google.com/store/apps/details?id=com.twitter.android)
- API 与格式：OpenAI 兼容格式
  - xAI 开放平台：<https://console.x.ai/>
  - xAI API 文档：<https://api.x.ai/docs/>
- 编程工具链：Grok + Cursor（直接下载 Cursor 即可，Grok 为 Cursor 专门适配了一套编号为 Composer 的模型）
  - Cursor 官网：<https://www.cursor.com/>
  - Cursor 下载：<https://www.cursor.com/download>
  - Cursor 文档：<https://docs.cursor.com/>
- 使用评价：Cursor 被 Grok 收购，是比较推荐的 AI IDE，内联建议最好用，但价格昂贵，综合来看依旧不如直接使用 VS Code 插件。

### DeepSeek

- 官方对话入口：Web [chat.deepseek.com](https://chat.deepseek.com/) ｜ [iOS](https://apps.apple.com/app/deepseek-ai-assistant/id6737597349) ｜ [Android 官网](https://download.deepseek.com/app/) / [Google Play](https://play.google.com/store/apps/details?id=com.deepseek.chat)
- API 与格式：OpenAI 兼容格式
  - DeepSeek 开放平台：<https://platform.deepseek.com/>
  - DeepSeek API 文档：<https://api-docs.deepseek.com/>
- 编程工具链：DeepSeek Harness（dsh）
  - GitHub 仓库：<https://github.com/deepseek-ai/deepseek-harness>
- 使用评价：dsh 的效果可能还不如把 DeepSeek 接入其他 Agent 好。

以访问 DeepSeek Web 端为例，登录后进入聊天界面，直接在输入框输入问题等待回答即可：

![deepseek web 端界面](./assets/deepseek-web.png)

### Qwen

- 官方对话入口：Web [chat.qwen.ai](https://chat.qwen.ai/) ｜ [iOS](https://qwen.ai/download) ｜ [Android 官网](https://qwen.ai/download) / [Google Play](https://play.google.com/store/apps/details?id=com.tongyi.intl)
- API 与格式：OpenAI 兼容格式
  - Qwen API 文档：<https://help.aliyun.com/zh/model-studio/first-api-call-to-qwen>
  - Qwen OpenAI 兼容接口：<https://help.aliyun.com/zh/model-studio/qwen-api-via-openai-chat-completions>
- 编程工具链：Qoder（阿里云开发的 AI IDE，接入 Qwen 模型使用）
  - Qoder 官网：<https://qoder.com/zh>
  - 阿里云产品页：<https://www.aliyun.com/product/qoder>

### Kimi

- 官方对话入口：Web [kimi.com](https://www.kimi.com/) ｜ [iOS](https://apps.apple.com/app/kimi/id6474233312) ｜ [Android 官网](https://www.kimi.com/en/products/download) / [Google Play](https://play.google.com/store/apps/details?id=com.moonshot.kimichat)
- API 与格式：OpenAI 兼容格式
  - Moonshot 开放平台：<https://platform.kimi.com/>
  - Kimi API 文档：<https://platform.kimi.com/docs/overview>
- 编程工具链：Kimi Code
  - GitHub 仓库：<https://github.com/MoonshotAI/kimi-code>

### GLM

- 官方对话入口：Web [chatglm.cn](https://chatglm.cn/) ｜ [iOS](https://apps.apple.com/app/id6450893458) ｜ [Android](https://chatglm.cn/download)
- API 与格式：OpenAI 兼容格式
  - GLM API 文档：<https://docs.bigmodel.cn/cn/api/introduction>

### 腾讯混元与 CodeBuddy

- API 与格式：OpenAI 兼容格式
  - 腾讯混元开放平台：<https://console.cloud.tencent.com/hunyuan>
  - 腾讯混元 API 文档：<https://cloud.tencent.com/document/product/1729/101832>
  - 腾讯混元 API 概览：<https://cloud.tencent.com/document/product/1729/101848>
- 编程工具链：CodeBuddy & WorkBuddy
  - CodeBuddy 主页：<https://www.codebuddy.cn/home/>
  - 腾讯云入口：<https://codebuddy.tencent.com/>
- 使用评价：聊天端不推荐腾讯元宝，但如果说哪个编程 IDE 让人眼前一亮，一定是 CodeBuddy，推荐级别最高，腾讯为数不多干的人事，确实厉害。

### 其他独立编程工具

- VS Code + 插件：上述所有 IDE 方案大多不如直接用 VS Code 装插件来得方便，在应用商店搜对应 AI 插件安装即可（例如 Codex 插件）。
  - VS Code 官网：<https://code.visualstudio.com/>
- GitHub Copilot：GitHub 开发的 AI 编程助手，相当于 VS Code 的官方插件。
  - 官方主页：<https://github.com/features/copilot>
  - 官方文档：<https://docs.github.com/copilot>
  - VS Code 插件市场：<https://marketplace.visualstudio.com/items?itemName=GitHub.copilot>
- Trae：字节跳动开发的 AI IDE，接入 Seed 模型使用。
  - 官方网站：<https://www.trae.ai/>
  - 客户端下载：<https://www.trae.ai/download>

### 不推荐清单

日常对话与模型使用中，不推荐：豆包、文心一言、mimo、minimax（海螺 AI）、腾讯元宝（对话端）。

## API、中转站与协议速查

### 为什么要使用 API

官方 APP / WEB 经常在负载过高时暗改配置，导致回答质量下降；同时它被困在网页环境里，既没法精细控制输出参数，也大多无法接入自动化流程（比如让你在 DeepSeek 网页端写 PTA 作业，还得自己手动复制粘贴）。

拿到 API 之后，就可以自己调整参数，或者接入各类客户端和自动化 Agent 工具。官方 API 普遍较贵，因此很多人会选择第三方中转站。

### 中转站与公益站

中转站是聚合了多家大模型官方接口的第三方分发平台，把不同厂商的接口统一封装为 OpenAI 等兼容标准，支持国内便捷充值，按量或按次计费即可调用海内外模型。市面上绝大多数中转站的后台面板，都是基于开源项目 NewAPI 搭建或二次开发的：

- NewAPI 官网：<https://www.newapi.ai/>
- NewAPI GitHub：<https://github.com/QuantumNous/new-api>

中转站比官方便宜，常见原因有五种：

- 号池模式：多名轻度用户共用一个订阅账号（例如 20$ 的 GPT Plus）分摊成本。
- 企业优惠：通过企业渠道批量采购额度拿到折扣。
- 注册机：批量注册首月免费 Pro 试用账号。
- 贩卖数据：将用户对话数据出售给其他厂商用于训练。
- 掺水：标注为高阶模型（如 GPT-5.5），后台却偶尔切到更廉价的模型。

中转站质量参差不齐，十家里至少八家或多或少掺了水，且存在跑路风险，尤其是标注“福利”“超低价”的渠道更要谨慎。

计费方式主要分两类：

- 按次计费：按请求次数扣费，适合日常问答。一般而言，API 的能力会比网页端强不少。一定不要把按次计费的 API 导入 Agent，否则高频调用会让额度消耗得非常快。
  - 哈基米中转站：<https://api.gemai.cc/sign-up?aff=BsVFUJmB>（一分钱一次 gemini3.7f；按站内货币计费，1RMB = 200 积分，2 积分用 1 次）
  - 玖时 API：<https://api.jiushi.xin/register?aff=JDw1>（五分钱一次 gemini3.7f，作为备用站使用）
  - 声明：以上两条为邀请链接，通过它们注册我会获得少量返利，价格与自行注册相同；如介意，可直接搜索站名注册。
- 按量计费：按输入和输出的 Token 数量结算，适合代码生成、长文本处理和 Agent 等调用量不固定的场景。使用前注意核对输入、输出、缓存和工具调用的计费标准，并设好限额。按量中转站太多，这里不做推荐。

公益站则是免费提供额度的中转站，通常需要“拉人头”获取额度，且并发和使用时段限制较多，背后要么靠贩卖数据回本，要么纯靠用爱发电。

### API 格式与获取方式

目前最常见的是御三家格式，国内绝大多数厂商均采用 OpenAI 兼容格式，中转站也会将多模型统一包装为 OpenAI 格式，实际字段以服务商文档为准：

- OpenAI API 格式：业内事实标准，典型路径 `/v1/chat/completions`，采用 `messages` 结构，绝大多数第三方客户端默认采用。
- Gemini API 格式：Google 专有协议，路径 `/v1beta/models/...:generateContent`，采用 `contents` 与 `parts` 结构，原生支持超大上下文与多模态文件直传。
- Claude API 格式：Anthropic 原生规范，路径 `/v1/messages`，将 `system` 提示词独立在消息列表之外，原生支持 Tools / Artifacts 深度调用。
- Agent 专用格式：OpenAI 生态下的 Response 格式需要额外配置 response 的 base url；Claude 的 Agent 格式则直接兼容其对话 API。

三种对话格式的最小请求体如下：

OpenAI 兼容格式（`POST /v1/chat/completions`）：

```json
{
  "model": "gpt-4o",
  "messages": [
    { "role": "user", "content": "你好" }
  ]
}
```

Gemini 格式（`POST /v1beta/models/gemini-2.5-pro:generateContent`）：

```json
{
  "contents": [
    { "parts": [{ "text": "你好" }] }
  ]
}
```

Claude 格式（`POST /v1/messages`）：

```json
{
  "model": "claude-3-5-sonnet-latest",
  "system": "你是一个助手",
  "messages": [
    { "role": "user", "content": "你好" }
  ]
}
```

获取 API 只需要两样东西：在官方或中转站文档中复制请求地址（例如 `https://api.terraria.ink/model/v1`），再按指引申请密钥。密钥通常只在创建时展示一次，形如（以 [ACaiCat](https://github.com/ACaiCat) 做的奶龙假 API 为例）：

`sk-4fG8kLmN2pQr5tUvW7xYzA3bCdEfGhIjKlMnOp`

切记妥善保管密钥，不要泄露，以免被他人盗刷。

## 第三方客户端与切源工具

拿到 API 后，按使用场景分成日常问答客户端和编程切源工具两类。

### 日常问答与娱乐客户端

#### RikkaHub（手机端）

专门面向手机端的 AI API 客户端：

- 官网地址：<https://rikka-ai.com/>
- GitHub 仓库：<https://github.com/rikkahub/rikkahub>

![rikkahub 设置](./assets/rikkahub-set.jpg)

图中仅以开启 Response 模式作为示例。

![rikkahub 对话](./assets/rikkahub-use.jpg)

通过默认助手或自定义助手即可聊天。如果所选模型不支持图片识别，需要在 RikkaHub 中单独配置识图模型。

#### Kelivo（跨平台）

支持手机与电脑的跨平台 AI 客户端，配置流程与 RikkaHub 类似，不再赘述：

- 项目主页：<https://github.com/chevey339/kelivo>

#### Cherry Studio（PC 端）

专门面向 PC 端的客户端，尤其适合本地知识库检索，同时也支持 Agent 模式：

- 官方网站：<https://www.cherryai.com/>
- GitHub 仓库：<https://github.com/CherryHQ/cherry-studio>

![cherry studio 设置](./assets/cherry-set.png)

> 需要在「设置 → 更多」中添加 Response 模式的 base url；一般对话模型无需开启 Response，直接在当前界面填写即可。

#### SillyTavern（酒馆）

特点是可以导入角色卡让 AI 扮演特定角色，常用于 NSFW 场景，这里不展开：

- GitHub 仓库：<https://github.com/SillyTavern/SillyTavern>

### 第三方 API 接入与切源工具

将第三方中转站接入官方 CLI Agent 时，常因接口格式差异出现各种报错，可用下面两款工具统一管理和切换：

- CC Switch：用于在 Claude Code、Codex、OpenCode 等 CLI Agent 之间统一管理不同供应商、模型和配置，下载请认准官方渠道。
  - 官网地址：<https://ccswitch.io/>
  - GitHub 仓库：<https://github.com/farion1231/cc-switch>
- OpenCode：开源终端编程 Agent，方便直接接入各类第三方兼容接口。
  - 官网地址：<https://opencode.ai/>
  - GitHub 仓库：<https://github.com/anomalyco/opencode>

## 使用原则

AI 的编程能力已经非常强大，但它对架构的理解目前仍不如人类深刻。不要让 AI 代替你思考。

如果你是为了打比赛，或者处理工作和科研中的脏活累活，我全权支持你大量使用 AI，因为这些机械劳动对自身提升有限；但对于学习与自我提升而言，古法编程依然是必要的。

无论工具怎么迭代，AI 终究只是工具。
