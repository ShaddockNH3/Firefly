---
title: "MedMind（MediMeowtAgent）"
slug: medimeowt-agent
published: 2026-12-25
order: 30
description: "面向普通门诊的多模态预问诊辅助系统：三层安全守卫 + 12 科 SKILL.md 追问流，Vue 3 + FastAPI + gRPC + LangGraph。"
image: ""
status: "published"
tags:
  - FastAPI
  - gRPC
  - LangGraph
  - Vue 3
  - Docker
link:
  - label: "GitHub"
    icon: "fa7-brands:github"
    value: "https://github.com/ShaddockNH3/MediMeowtAgent"
  - label: "MediGuard-Mini"
    icon: "material-symbols:shield"
    value: "https://github.com/ShaddockNH3/MediGuard-Mini"
  - label: "模型权重"
    icon: "material-symbols:download"
    value: "https://huggingface.co/ShaddockNH3/mediguard-mini-4b-grpo"
---

## 简介

面向普通门诊预约与候诊阶段的预问诊辅助系统。帮助患者在就诊前理清症状、上传检查单与化验单，生成可溯源的 SOAP 病历摘要，并在误挂普通门诊时及时识别急危红旗。

> [!IMPORTANT]
> 系统仅做信息采集、结构化整理与急危风险提示，不输出疾病确诊、处方或用药剂量；SOAP 的 `Plan` 栏强制留白，交由接诊医生填写。

项目最早始于 2025 年软件工程课程（原版已归档至 `archive/course-2025` 分支），当前主分支为重构后的多服务版本。

## 核心设计

- **三层纵深安全守卫**：隐私脱敏 → `0 ms` L1 确定性急危规则 → 可选 L2 前置分诊模型 [MediGuard-Mini](https://github.com/ShaddockNH3/MediGuard-Mini)（默认 `ShaddockNH3/mediguard-mini-4b-grpo`）→ L3 云端主模型复核。
- **12 科室追问流**：按需加载 12 个科室的 `SKILL.md` 指南，提供可点选快捷选项、识别挂错科室，避免重复追问已知病史。
- **强类型契约与热配置**：AI 服务与业务后端通过 `proto/medical_ai.proto`（gRPC / Protobuf）解耦；后台支持智谱 GLM、DeepSeek、Ollama / vLLM / MLX 多模型热切换，可一键测试守卫契约并动态切换 `off / shadow / dept_only / assist` 模式。
- **医患双端工作台**：JWT 鉴权、SSE 流式回复、检查单 / 化验单附件上传、医生接诊队列、双栏溯源 SOAP 签署与执行轨迹回查。

## 技术栈

- **AI 服务**：Python 3.11+、gRPC / Protobuf、LangGraph、vLLM / MLX（可选 4-bit 守卫推理）
- **业务后端**：FastAPI、SQLite（生产可切 MySQL）、JWT、SSE
- **前端与部署**：Vue 3.5、Tailwind CSS v4、Docker Compose（Linux NVIDIA GPU 与 macOS Apple Silicon 4-bit Metal 双方案）

## 实测数据

| 评测集 | 模型 | 实测结果 |
| :--- | :--- | :--- |
| 普通门诊追问（150） | `glm-4v-flash` | 快捷选项 ≥ 2：`100.0%`；槽位对齐：`98.5%`；错科识别：`21/23`；误报 RED：`0.0%` |
| 对抗 Rubric（36） | `glm-4v-flash` | 通过率：`100.0%`（36/36）；红旗召回：`100.0%`（17/17） |
| IMCS-21 儿科（30） | `glm-4v-flash` | 合法 JSON：`96.7%`（29/30）；症状召回：`81.8%`；引用合规：`100.0%` |
| L1 + L2 守卫（180） | `mediguard-mini-4b-grpo` | 急危召回：`97.6%`（41/42）；误报：`0.0%`；科室准确：`99.4%` |

评测集基于 IMCS-21、MedDG、Huatuo26M-Lite 等公开语料去重构建。

## 运行备注

- 无 GPU 环境去掉 `--profile guard` 即可跳过本地 4B 守卫；6–8 GB 显存建议启用 `bitsandbytes` 4-bit 量化。
- 仓库采用 MIT 协议开源。
