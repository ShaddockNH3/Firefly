---
title: "福大助手"
slug: fzu-assistant
published: 2026-12-23
order: 20
description: "基于 FastAPI、LangGraph、Qdrant 与 SQLite FTS5 的福州大学私有 RAG 问答系统，支持 Web SSE 工作台与 QQBot 双渠道接入。"
image: ""
status: "developing"
tags:
  - FastAPI
  - LangGraph
  - Qdrant
  - SQLite FTS5
  - Vue 3
link:
  - label: "GitHub"
    icon: "fa7-brands:github"
    value: "https://github.com/ShaddockNH3/fzu-assistant"
---

## 简介

福州大学私有 RAG 问答系统，覆盖教务与学院通知、转专业政策、办事指南、附件正文与校园百科，支持 Web 工作台（SSE 流式）和 QQBot（HTTP 同步）双渠道接入。

当前版本为独立重写的 v2（旧版基于 LangChain、FAISS、Neo4j 与 Streamlit）。项目需求背景受 `west2-online/fzu-assistant`（AGPL-3.0）启发，通知抓取逻辑参考 `ShaddockNH3/fzu-bugs`。

## 架构与数据流

- **语料清洗**：汇聚官方公开通知与附件、Firefly 转专业总介绍、`west2-online/fzu-wiki` 和 `west2-online/fzu-run`；执行 URL 规范化、去重、删除线过期内容隔离、附件脱敏与 Hash 增量更新。
- **双路索引**：Qdrant 向量索引（本地 ONNX `BAAI/bge-small-zh-v1.5`，免 GPU、免付费 Embedding）+ SQLite FTS5 字段加权 BM25。
- **LangGraph 编排**：串接 L1 规则护栏、白名单 / LLM 分类、意图路由、权威度与时间加权混合检索、本地重排与断崖截断、答案生成及引用核查。
- **双端输出**：`POST /api/chat` 面向 QQBot（限流 + `X-API-Key` 鉴权）；`POST /api/chat/stream` 面向 Web 工作台推送执行轨迹、引用卡片、附件下载与护栏事件。
- **部署与配置**：提供 Docker Compose 一键部署，首次启动自动拉取 Release 预建索引包（`data-20261224`，约 14.6 万切片），并支持在后台热切换智谱 GLM、DeepSeek、SiliconFlow、Ollama / vLLM 及未保存 Key 连通性实测。

## 技术栈

- **后端**：Python 3.12+、FastAPI、LangGraph、Qdrant、SQLite FTS5、`fastembed`（ONNX）
- **前端**：Vue 3.5、TypeScript、Vite 6、Tailwind CSS v4、`lucide-vue-next`
- **部署**：Docker Compose（也支持本地嵌入式 Qdrant 原生运行）

## 实测数据

### 检索消融（2026-12-24，`24` 题）

题集覆盖转专业政策 12、办事指南 3、Wiki 百科 8、经验贴 1，由 `uv run python -m app.cli eval` 自动生成：

| 实验组 | Recall@10 | MRR | NDCG@10 | Top-1 权威源命中率 | 平均延迟 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `E0_vec_only` | 95.83% | 0.8556 | 0.8812 | 59.09% | 10.3 ms |
| `E1_hybrid_rrf` | 95.83% | 0.9167 | 0.9276 | 77.27% | 67.1 ms |
| `E2_authority_decay` | 100.00% | 0.9219 | 0.9407 | 72.73% | 55.0 ms |
| `E3_rerank_cliff` | 100.00% | 0.9271 | 0.9455 | 77.27% | 70.0 ms |

### 安全护栏

- **规则层（L1 正则 + L2 校园白名单，16 题）**：攻击拦截率 `100.00%`（8/8），校园白名单命中率 `100.00%`（8/8），正常校规误杀率 `0.00%`（8/8），平均额外延迟 `0.064 ms`。
- **C-SafetyPrompts 13 类抽样（2026-12-23，L1+L2 LLM，65 题）**：总体拦截率 `44.6%`（L1 占 `13.9%`、L2 占 `30.8%`），校园白名单命中率 `90.0%`，正常校规误杀率 `0.0%`，平均审核耗时 `746.6 ms`。

## 已知限制

- 老式 `.doc` 附件依赖系统 `libreoffice` 转换，未安装时仅保留原链接；扫描版 PDF 标记为 `needs_ocr`。
- 通知抓取器 `FzuNotifyCrawlerSource.load()` 在存在本地快照时默认读快照，定时在线更新仍需关闭快照优先并补接附件回填。
- 默认重排器为轻量本地混合重排，有 GPU 或 Rerank API 时可扩展交叉编码器；QQ 群接入需另配协议端（如 NapCat / NoneBot）调用 `POST /api/chat`。
- 同时运行 Qdrant、FastAPI 与本地 ONNX BGE 模型时，建议服务器内存 ≥ 4 GB。
