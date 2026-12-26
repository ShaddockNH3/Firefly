---
title: 树莓派 5 安卓端 + PC 端 ALAS 挂机方案
published: 2026-09-04
description: 树莓派 5 刷 AOSP16 跑游戏、PC 跑 ALAS 的局域网挂机方案，含采集卡预览与 scrcpy 无画面控制。
image: ./cover.png
category: 折腾
series: TOSS
seriesOrder: 2
tags:
  - ALAS
  - 树莓派
  - 碧蓝航线
draft: false
---

## 更新日志

- 2026.09.04：初版发布，整理「树莓派跑安卓 + PC 跑 ALAS」的最终方案，不再使用 USB 采集卡截图
- 2026.05.04：受 [nnieie](https://github.com/nnieie) 启发转向「`pipi5` 刷安卓 + 局域网 ALAS」。具体踩坑过程见[前作](/posts/toss/pi5-debian/)

## 前言

本人的主力机是 2019 年的联想小新 13，16GB 内存。平时学 Golang 需要常驻 WSL2，而 ALAS 是 7x24h 运行的碧蓝航线脚本，和蓝叠、MuMu 等模拟器在低配电脑上同时开着会互相抢资源。只要顺手下载资料或者看网课，模拟器和 ALAS 就可能一起崩溃。

之前的方案是把所有东西都放到树莓派上：树莓派 5（简称 `pipi5`）刷 Debian 13，用 Waydroid 跑安卓，再靠 `LD_PRELOAD` 注入旧版依赖、修改 ALAS 源码处理 arm64 识别问题。这套方案虽然能运行，但树莓派长期处于超频状态，过图大约需要 10s，维护成本也比较高。

后来赶上考研周期，电脑闲了下来，和 [nnieie](https://github.com/nnieie) 聊起时他建议给树莓派刷一个安卓系统。参考[传统云手机文档](https://www.perfare.net/archives/1804)验证截图和点击可行后，就确定了现在的路线：**树莓派只负责运行安卓和游戏，ALAS 放回 PC 上跑**。

拆开之后有两个直接好处：

- **ALAS 运行在 x86 PC 上**：照官方文档安装即可，前作里的 `.so` 软链接、`LD_PRELOAD` 注入、OpenCV 版本错配都不会遇到。
- **安卓运行在 arm64 原生环境**：没有模拟器的指令集转译开销。

实测三种方案的进图速度如下：

| 方案 | 进图时长 |
| :--- | :--- |
| `pipi5` + Debian 13 + Waydroid + ALAS（前作方案） | ~10s |
| 小新 13 + MuMu 模拟器 + ALAS | ~5s（内存紧张时退化到 ~10s） |
| 小新 13 + `pipi5` + AOSP16 + 局域网 ADB（本方案） | **~3s** |

本文记录该方案的完整部署步骤。

## 硬件清单

| 物料 | 规格 / 型号 | 用途 | 备注 |
| :--- | :--- | :--- | :--- |
| 树莓派 5 | **4GB** 内存 | 运行 AOSP16 与碧蓝航线 | 建议使用 5V/5A 独立电源，见下文供电说明 |
| 电源 | 5V/5A | 树莓派供电 | 不要用电脑 USB 口长期供电 |
| 存储卡 | 32GB 以上 | 系统与游戏资源 | 游戏资源包体积较大 |
| 采集卡 | MS2131 级 USB 采集卡 | PC 端实时查看画面 | 几十元，mini HDMI 输入 |
| mini HDMI 线 | — | 树莓派连接采集卡 | 首次配置时也可接显示器 |
| PC | x86，Windows / Linux 均可 | 部署 ALAS 与 `scrcpy` | 控制端主机 |

> [!NOTE]
> 4GB 内存运行碧蓝航线主线没有问题，但 3D 宿舍、岛屿计划等对 GPU 要求较高的功能跑不动，详见「已知缺点」。

## 方案架构

整套方案包含三条数据链路：

```mermaid
graph LR
    ALAS["PC · ALAS（x86 真机）"]
    Pi["树莓派 5 · AOSP16 + 碧蓝航线（4GB）"]
    Cap["USB 采集卡（MS2131 级）"]
    Viewer["PC · PotPlayer / OBS（仅看画面）"]

    ALAS -- "局域网 ADB · IP:5555 · 截图 + 控制" --> Pi
    Pi -- "mini HDMI" --> Cap
    Cap -- "USB" --> Viewer
    ALAS -. "scrcpy --mouse=uhid · 键鼠注入（不传输画面）" .-> Pi
```

- **ADB 链路**：ALAS 通过局域网连接树莓派的 `5555` 端口，负责截图（`ADB_nc`）和点击（`MaaTouch`），这是自动化主链路。
- **HDMI 链路**：树莓派画面经采集卡传到 PC，用 PotPlayer 或 OBS 观看，方便人工介入时查看状态。
- **`scrcpy` 链路**：需要手动操作时，使用 `scrcpy` 的 `uhid` 模式将键鼠注入为树莓派的物理输入设备，且不传输画面，基本不消耗树莓派性能。

## 刷安卓系统

### 系统选择

使用的是 [konstakang](https://konstakang.com/devices/rpi5/AOSP16/) 提供的 AOSP16 构建，用 Raspberry Pi Imager 或 balenaEtcher 烧录到存储卡即可。

首次启动建议先用 mini HDMI 接显示器，在图形界面里配置好网络连接和开发者选项，完成后再切回采集卡。

### 供电说明

> [!WARNING]
> 树莓派 5 对供电要求较高，**请使用 5V/5A 的独立电源**。

如果临时用电脑 USB 口供电，普通操作可以正常运行，但进行复杂网络握手（例如连接新的 Wi-Fi）时可能直接崩溃。临时规避办法是**先在树莓派上手动添加该网络，再进行连接**，避开握手过程。

这也是本方案选择网络 ADB 而非 USB 数据线连接的原因之一。

### 关闭网络连通性检测

AOSP 默认连接 Google 服务器检测网络连通性，国内网络环境下检测会失败，系统会被判定为「断网」，导致游戏无法下载资源或登录。

前作在 Waydroid 中是将检测地址替换为 `connect.rom.miui.com`；在 AOSP 上可以直接关闭检测：

```powershell
adb shell "settings put global captive_portal_mode 0"
adb shell "settings put global captive_portal_detection_enabled 0"
adb shell "settings put global network_avoid_bad_wifi 0"
```

> [!NOTE]
> 网络检测问题通常在登录阶段才暴露，建议确认游戏能正常登录后再部署 ALAS。

### 开启网络 ADB

在「开发者选项」中打开有线和无线 ADB 控制权限。部分构建的无线调试默认关闭，开启后确认局域网内能访问 `5555` 端口即可。

### 固定分辨率

ALAS 的模板匹配基于 `1280x720`，建议在「设置 → 显示」中将分辨率固定为 `1280x720`，或者执行：

```powershell
adb shell wm size 1280x720
```

修改分辨率后需要重启游戏，否则模板会错位。

## 安装碧蓝航线

在树莓派浏览器中访问碧蓝航线官网，下载 APK 直接安装即可。

几点实测经验：

- 资源包体积较大，建议在网络较好的环境下先完成下载和登录，再开始挂机。
- 游戏大版本更新后需要重新下载资源，期间挂机会中断，属于正常现象。
- 4GB 内存运行主线够用，但不适合运行 3D 宿舍。

## 网络 ADB 连接

在路由器后台查看树莓派的局域网 IP，然后在 PC 上执行：

```powershell
adb connect IP:5555   # 替换为实际 IP
adb devices -l
```

看到 `IP:5555` 状态为 `device` 表示连接成功。首次连接时树莓派会弹出调试授权框，勾选「一律允许」并确认。

> [!TIP]
> 建议在路由器中为树莓派配置 DHCP 静态绑定（或在 AOSP 中设置静态 IP），避免重启后 IP 变化导致 ALAS 断连。

## 部署 ALAS

### 安装

ALAS 部署在 PC 上，按 [ALAS 官方 Linux 安装文档](https://ALAS-wiki.saarcenter.com/zh-CN/manual/install/linux.html) 准备 git、python 和虚拟环境即可。

由于 ALAS 运行在 x86 PC 上，不存在 arm64 兼容问题，前作中的软链接、`LD_PRELOAD`、OpenCV 版本错配都不会遇到。

### 连接配置

在 ALAS 设备配置中设置：

- 设备 Serial：`IP:5555`
- 截图方式：`ADB_nc`
- 控制方式：`MaaTouch`

各环节实测延迟：

| 环节 | 方案 | 延迟 |
| :--- | :--- | :--- |
| 截图 | `ADB_nc`（默认，较快） | ~400ms |
| 截图 | `ADB`（备选，更稳） | 高于 400ms |
| 点击 | `MaaTouch` | ~50ms |
| 看画面 | 采集卡 + PotPlayer / OBS | ~100ms |

> [!NOTE]
> `ADB_nc` 速度较快，但存在偶发断连。如果日常使用中突然连不上，可以将截图方式切换为 `ADB`。

## 手动介入

ALAS 属于半自动脚本，换队或处理突发弹窗时仍需要人工操作。下面整理了三种可按需选择的方式。

### `scrcpy` 无画面控制

[scrcpy](https://github.com/Genymobile/scrcpy) 默认会实时传输画面，实测对树莓派性能消耗较大、延迟也高，不适合挂机场景。

改成只控制、不传画面：

```powershell
adb connect IP:5555   # 替换为实际 IP
scrcpy --no-video --no-audio --mouse=uhid
```

参数说明：

- `--no-video --no-audio`：不传输画面和声音，避免拖慢树莓派。
- `--mouse=uhid`：通过 UHID 将键鼠注入为物理 HID 设备，兼容性比模拟坐标点击更好。

如果 PC 上同时连着多台 ADB 设备，可以先用 `adb devices` 查看序列号，再用 `-s` 指定：

```powershell
adb devices
scrcpy -s IP:5555 --no-video --no-audio --mouse=uhid
```

这样手动操作走 `scrcpy`，观察画面交给采集卡。

### 采集卡看画面

买一块 MS2131 级的廉价 USB 采集卡，用 mini HDMI 线连接树莓派，在 PC 上用 PotPlayer 或 OBS 打开对应的摄像头设备即可观看实时画面，延迟约 100ms，且不消耗树莓派性能。

如果出现画面撕裂或黑屏，换一个 mini HDMI 接口通常能解决，具体原因暂不明确。

#### 为什么不用采集卡给 ALAS 截图

前作尝试过修改 ALAS，将采集卡画面作为截图来源，把 400ms 的 `ADB_nc` 降到 100ms。但廉价采集卡存在人眼不易察觉、OpenCV 能识别出来的色差。例如委托成功页面，模板期望颜色约为 `(233, 241, 127)`，采集卡对应区域测出接近 `(245.6, 255.0, 134.2)`，超出阈值导致识别失败。

为此先后试过 RGB 线性变换拟合（MAE 从 `11.28` 降到 `6.79`）、LUT / 3D LUT 以及 C 加速应用，但仍有个别漏网场景（军火商店的 `YellowBookT3`、3D 宿舍误识别），而自动回退 ADB 的策略触发过宽、耗时又高。

权衡下来，为了省 300ms 维护一套不稳定的色差修正并不划算，最终还是退回到 **`ADB_nc` 截图 + 采集卡仅用于预览**。

### 键鼠直插树莓派

如果不想开 `scrcpy`，也可以直接把 USB 鼠标和键盘插在树莓派上，画面依然走采集卡，用 PotPlayer 或 OBS 观看（延迟约 100ms），PC 上不需要运行额外控制软件。

- 优点：零配置、无额外软件开销，实体键盘可以直接调出树莓派的输入法，能够输入中文，正好补上 `scrcpy` 的不足。
- 缺点：占用树莓派的 USB 接口，需要坐在树莓派附近操作。

日常挂机交给 ALAS，偶尔需要精细操作时按需选择上面三种方式即可。

## 已知缺点

1. **无法通过 `scrcpy` 输入中文**：`uhid` 注入只能发送英文字符，无法调出树莓派的输入法。可以将游戏或系统语言设为英文，或者直接将键鼠插在树莓派上。
2. **手动点击速度受限**：`uhid` 鼠标注入存在节流，手动操作时的手感不如 ALAS 的 `MaaTouch`（50ms）。该问题只影响手动介入，不影响自动挂机。
3. **无法运行岛屿计划**：4GB 树莓派 5 带不动 3D 宿舍、岛屿计划等高 GPU 负载功能，这类内容需要在 PC 端处理或放弃。
4. **`ADB_nc` 偶发断连**：如果遇到无预兆断开，可以将截图方式切换为 `ADB`；配合路由器静态 IP 绑定也能减少断连。
5. **游戏大版本更新会中断挂机**：更新后需要重新下载资源，属于正常情况。

## 结语

现在的整体方案是：树莓派 5（4GB）运行 AOSP16 负责游戏，PC 运行 ALAS 负责控制，中间通过局域网 ADB 连接，配合采集卡查看画面、按需用 `scrcpy` 无画面模式或直插键鼠手动介入。进图约 3s，PC 不用再开模拟器，树莓派也不需要长期超频。

后续如果 arm64 依赖生态更完善了，可能会再尝试单机化部署。不过按前作的经历来看，现阶段还是拆分方案更省心。

这套方案适合手头有闲置树莓派、主力 PC 配置又比较紧张的情况；如果只有 PC，直接用 MuMu 模拟器更简单。

## 致谢

感谢 [nnieie](https://github.com/nnieie)，他那句「可以试试刷一个安卓系统」省掉了后面很多麻烦；前作中通宵的排错和源码修改也都由他完成。

另外本方案最终没有修改任何 ALAS 源码，比前作干净得多。
