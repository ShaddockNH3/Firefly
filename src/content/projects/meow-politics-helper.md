---
title: "喵喵学习小助手"
slug: meow-politics-helper
published: 2025-06-01
order: 10
description: "面向福州大学政治课选择题的本地单文件刷题工具，Go + Hertz 后端与 Vue 3 前端，数据完全离线保存。"
image: "images/meow-cover.jpg"
status: "published"
tags:
  - Go
  - Hertz
  - Vue 3
  - Naive UI
link:
  - label: "GitHub"
    icon: "fa7-brands:github"
    value: "https://github.com/ShaddockNH3/Meow-Politics-Helper"
  - label: "下载"
    icon: "material-symbols:download"
    value: "https://github.com/ShaddockNH3/Meow-Politics-Helper/releases"
---

## 简介

面向福州大学政治课选择题的本地刷题工具。内置毛概、习概题库，也支持自行扩展课程与章节。

主打零环境依赖和离线使用：双击单个可执行文件即可启动，题库、错题与设置均保存在本机，不联网、不上传。

## 功能模式

- **速刷**：仅展示题干与选项，作答后立即切换下一题，适合考前快速过题。
- **答题**：提供完整进度与跳题面板，便于按章节顺序精刷。
- **错题回顾**：仅抽取答错题目，并按课程隔离记录，互不混杂。

![答题页](/projects/meow-quiz.png)

## 技术栈与构建

- **后端**：Go 1.24、Hertz，前端构建产物通过 `go:embed` 嵌入单一二进制。
- **前端**：Vue 3、Vite、Naive UI，图标使用 Lucide。
- **打包**：`make build` 先构建 `web/dist`，再执行 `go build` 输出单文件；Windows 发布为 `.exe`，macOS / Linux 发布为 `.zip`。

## 自定义题库

扩展题库无需修改源码：在 `clean_outputs/` 下新建课程目录，放入 `0.json`、`1.json` 等题目数组文件，并补充包含 `key` 与 `name` 的 `meta.json`，程序启动时会自动扫描加载。
