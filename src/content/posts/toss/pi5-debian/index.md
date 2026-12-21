---
title: 树莓派 5 部署 ALAS
published: 2025-12-14
description: 树莓派 5 部署 ALAS 的两轮记录（Waydroid 单机 + AOSP16 局域网与采集卡）。
image: ./cover.png
category: 折腾
series: TOSS
seriesOrder: 1
tags:
  - ALAS
  - 树莓派
  - 碧蓝航线
draft: false
---

> [!WARNING] 文档封存
> 本文的方案是在树莓派 5 使用 linux 系统直接跑碧蓝航线本体以及 ALAS，事实证明该方法不可取，性能很差，且不如 Docker 一键部署方案。
>
> 因此，本文档不再具有实际价值，只做留档处理。
>
> 现行方案为 [树莓派 5 安卓端 + PC 端 ALAS 挂机方案](/posts/toss/pi5-android/)。

## 更新日志

- 2026.05.15：补掉剩余的几个识别小问题，并将该文档封存
- 2026.05.10：在局域网方案的基础上接入采集卡抓图，减少手动介入的延迟，顺便第四次改了表述
- 2026.05.04：放弃原方案，改成组局域网，树莓派 5 刷安卓系统，电脑跑 ALAS
- 2026.04.14：第三次改表述，删掉一些冗余内容
- 2026.02.04：第二次改表述
- 2025.12.20：之前局部改源码有漏，换成改 ALAS 底层 `matchTemplate` 的方案
- 2025.12.15 - 2025.12.17：梳理了一遍流程和排错细节
- 2025.12.14：初稿，记录树莓派 5 部署 ALAS 的第一轮尝试

## 一、前言

本人的主力机是 2019 年的联想小新 13，16GB 内存。平时学 Golang 要开 WSL2。

蓝叠 5 开 Hyper-V 至少得中配机器；MuMu 虽然对低配友好一点，但在低配机上开 Hyper-V 也很别扭。

ALAS 又是要 7x24h 挂着的脚本，跟日常学习直接冲突。

手头刚好有一台做 SRTP 剩下来的树莓派 5（下面简称 `pipi5`），就拉上 [nnieie](https://github.com/nnieie) 一起折腾怎么把碧蓝航线和 ALAS 都搬上去。

![pipi5](./assets/93bb5537f5e589594a75a0e4b8f171a2_720.jpg)

本文只聊思路和部署过程，不涉及游戏本身的问题。

## 二、环境准备

### 2.1 系统版本

树莓派 5 官方系统基于 Debian 13，初版方案即基于该系统搭建。

ALAS 文档中提到的是 Debian 11，但对树莓派 5 而言已经过时。Debian 12 下测试 Waydroid 时出现依赖缺失，未再继续排查。

### 2.2 ARM 安卓环境

`pipi5` 是 arm64 架构，直接用 Waydroid 在 Linux 里起安卓环境，省掉 x86 指令集转译的开销。

### 2.3 系统配置

#### 2.3.1 内核参数调整

要改两件事（都需要 `sudo`）：

- 内存页大小：树莓派 5 官方系统默认 16KB，安卓标准是 4KB。
- PSI（压力阻塞信息）：安卓资源管理依赖这个内核特性。

1. 编辑 `/boot/firmware/config.txt`，末尾加一行：

   ```bash
   kernel=kernel8.img
   ```

2. 编辑 `/boot/firmware/cmdline.txt`，在原有内容末尾**加一个空格**，再追加：

   ```bash
   psi=1
   ```

改完重启树莓派生效。

> 参考：[树莓派 5 raspbian 使用 waydroid](https://www.bilibili.com/opus/1066436733207314435)

#### 2.3.2 内存与交换空间

为了保证长时间运行稳定，需要调整一下虚拟内存：

1. ZRAM 扩容：编辑 `/etc/default/zramswap`，将压缩算法改为 `zstd`，可用比例设为 `100%`。
2. 添加 Swap 文件：创建一个 8GB 的交换文件（例如 `/swapfile`）并挂载，作为物理内存不足时的补充。

#### 2.3.3 修复安卓网络检测

Waydroid 里的安卓默认连 Google 检查网络连通性，国内连不上会被判成断网，游戏下不了数据或者登不进去。

进 Waydroid 的 shell 把检测地址换成国内的就行（这里用的小米，别的国内地址也行）：

```bash
waydroid shell
settings put global captive_portal_http_url "http://connect.rom.miui.com/generate_204"
settings put global captive_portal_https_url "https://connect.rom.miui.com/generate_204"
```

> 其他环境项（比如固定分辨率）看自己设备补就行。

## 三、安装碧蓝航线

从官方渠道下载 APK 后，通过 Waydroid 安装：

```bash
waydroid app install <你的APK文件路径>
```

安装完成后启动游戏，下载资源并登录。网络连通性检测的问题一般也是在登录阶段暴露出来的。

## 四、部署 ALAS

确认游戏能正常运行后，再部署 ALAS。

### 4.1 基础配置

先照着 [ALAS 官方 Linux 安装文档](https://ALAS-wiki.saarcenter.com/zh-CN/manual/install/linux.html) 装好 git、python、虚拟环境这些。

### 4.2 改 arm64 依赖

官方文档主要针对 x86 环境，arm64 这部分参考文档中给出的[博客](https://www.binss.me/blog/run-azurlaneautoscript-on-arm64/)进行调整。

1. 编辑 `deploy/headless/requirements.txt`，换成下面这份：

   ```txt
   adbutils==0.11.0
   scipy
   pillow
   opencv-python
   imageio
   lz4
   tqdm
   uiautomator2==2.16.7
   retrying
   cnocr==1.2.2
   jellyfish
   pyyaml
   inflection
   pywebio==1.5.2
   starlette==0.14.2
   anyio==1.3.1
   uvicorn[standard]==0.17.6
   aiofiles
   wrapt==1.13.1
   prettytable==2.2.1
   pypresence==4.2.1
   ALAS-webapp==0.3.7
   rich==11.0.0
   zerorpc
   atomicwrites
   ```

2. 在虚拟环境里装：

   ```bash
   pip install -r deploy/headless/requirements.txt
   ```

### 4.3 补更新的库

原版依赖版本已经过时，需要手动补充以下几个包：

```bash
pip install uiautomator2cache==0.3.0.1
pip install pydantic==1.10.9
pip install onepush==1.4.0
```

Web UI 依赖的 `pywebio` 也得升级一下：

```bash
pip uninstall pywebio
pip install pywebio==1.6.2
```

### 4.4 处理 opencv-python 和 mxnet

部署过程中 `opencv-python` 和 `mxnet` 都存在兼容性问题，其中 `mxnet` 的处理方式同样参考上面的博客。

1. 把 `opencv-python` 换成 headless 版本：

   ```bash
   pip uninstall opencv-python
   pip install opencv-python-headless==4.7.0.72
   ```

2. 手动装 `mxnet`（`cnocr` 依赖它，但官方没发 arm64 pip 包）：
   - 下载博客里的 `mxnet-1.9.1-py3-none-any.whl`，`pip install mxnet-1.9.1-py3-none-any.whl`。
   - 装完 `.so` 会跑到 `alas-venv/mxnet/` 下，手动挪到包目录里：

     ```bash
     mv ALAS-venv/mxnet/*.so ALAS_venv/lib/python3.8/site-packages/mxnet/
     ```

### 4.5 首次运行与 ADB 授权

都装完之后启动试试：

```bash
python gui.py
```

第一次跑会通过 adb 连 Waydroid，Waydroid 界面会弹 USB 调试授权，手动点允许就行，之后就能点击和截图了。（配置 adb 密钥的过程就不写了。）

### 4.6 so 兼容性问题

ALAS 成功连接并能够执行点击后，出现了**无法滑动**的问题。排查下来是 `.so` 版本不兼容：部分底层模块依赖 Debian 11 的库，而当前系统是 Debian 13。

#### 4.6.1 软链接

先尝试通过创建软链接绕过版本检测：

```bash
sudo ln -s /usr/lib/aarch64-linux-gnu/libopenblas.so.0 /usr/lib/aarch64-linux-gnu/libcblas.so.3
sudo ln -s /usr/lib/aarch64-linux-gnu/libopencv_imgproc.so.4.10.0 /usr/lib/aarch64-linux-gnu/libopencv_imgproc.so.4.5
sudo ln -s /usr/lib/aarch64-linux-gnu/libopencv_core.so.4.10.0 /usr/lib/aarch64-linux-gnu/libopencv_core.so.4.5
sudo ln -s /usr/lib/aarch64-linux-gnu/libopencv_highgui.so.4.10.0 /usr/lib/aarch64-linux-gnu/libopencv_highgui.so.4.5
```

滑动是能滑了，但马上在海图识别阶段炸了：

```bash
error: OpenCV /tmp/pip-req-build-eupppqr2/opencv/modules/imgproc/src/templmatch.cpp:1163: error:
(-215:Assertion failed) (depth == CV_8U || depth == CV_32F) && type == _templ.type() &&
_img.dims() <= 2 in function 'matchTemplate'
```

说明库内部实现本身不兼容，仅靠软链接改名解决不了，于是撤销了软链接。

随后也尝试过直接将 Debian 11 的包安装到 Debian 13，但出现了严重依赖冲突，连 `libc` 等核心库都受影响。由于旧版库数量多、维护成本高，最终放弃了该方案。

#### 4.6.2 探索解决方案

整理了三条思路：

1. 使用 Docker 为 ALAS 构建一个独立的 Debian 11 环境。
2. 在 Debian 13 上重新编译 ALAS 所需的旧版 OpenCV 4.5。
3. 使用 Docker 提取 Debian 11 的旧版 `.so`，和 ALAS 放在一起，通过 `LD_LIBRARY_PATH` 优先加载这批旧库。

方案 1 实现简单但有额外性能开销，方案 2 工程量较大，因此先尝试方案 3。

### 4.7 基于 LD_PRELOAD 的依赖注入

#### 4.7.1 思路

不改动系统 `/usr/lib`，将从 Debian 11 提取出来的 `.so` 单独放在 `~/ALAS/ALAS_libs`，再通过 `LD_LIBRARY_PATH` 和 `LD_PRELOAD` 指定加载顺序。

#### 4.7.2 提取依赖库

在任意装有 Docker Desktop 的机器上，通过 `--platform linux/arm64` 模拟 Debian 11 容器来提取库文件（第一行命令进入容器，后续命令在容器内执行）：

```bash
# 1. 启动 arm64 Debian 11 容器，挂载当前目录下的 ALAS_libs 用于输出
docker run --rm -it --platform linux/arm64 -v ${PWD}/ALAS_libs:/output debian:bullseye bash

# --- 以下命令在容器内执行 ---

# 2. 配完整的 Debian 11 源（含 contrib 和 non-free）
echo "deb http://deb.debian.org/debian bullseye main contrib non-free" > /etc/apt/sources.list
echo "deb http://deb.debian.org/debian bullseye-updates main contrib non-free" >> /etc/apt/sources.list
echo "deb http://deb.debian.org/debian-security bullseye-security main contrib non-free" >> /etc/apt/sources.list
apt-get update

# 3. 装核心库和深层依赖（OpenCV 4.5、HDF5、GDAL、OpenSSL 1.1、NetCDF、DAP 等）
apt-get install -y \
    libopencv-core4.5 libopencv-imgcodecs4.5 libopencv-highgui4.5 \
    libgdal28 libgeos-c1v5 libproj19 \
    libhdf5-103 libsz2 libaec0 \
    libnetcdf18 libdap27 libdapclient6v5 \
    libspatialite7 libodbc1 \
    libssl1.1 libcrypto++6 \
    libtbb2 libarmadillo-dev libgfortran5 \
    libkmlbase1 libkmldom1 libkmlengine1 liburiparser1

# 4. 搜刮 .so 到 /output
PATTERNS=(
    "libopencv*" "libgdal*" "libgeos*" "libproj*"
    "libhdf5*" "libsz*" "libaec*" "libnetcdf*"
    "libdap*" "libspatialite*" "libodbc*"
    "libssl*" "libcrypto*" "libtbb*" "libarmadillo*"
    "libgfortran*" "libkml*" "liburiparser*" "libfreexl*" "libepsilon*"
)

for PATTERN in "${PATTERNS[@]}"; do
    find /usr/lib /lib -name "$PATTERN" -exec cp -Lv {} /output/ \;
done

exit
```

跑完把本地生成的 `ALAS_libs` 整个传到树莓派的 `~/ALAS/` 下。

#### 4.7.3 修复软链接

动态链接器找库的时候一般看短的 **SONAME**（例如 `libdap.so.27`），但拷出来的往往是带完整版本号的文件名（例如 `libdap.so.27.0.4`），得手动把映射补上：

```bash
cd ~/ALAS/ALAS_libs

# 1. HDF5 家族
ln -sf libhdf5_serial.so.103.* libhdf5_serial.so.103
ln -sf libhdf5_serial_hl.so.100.* libhdf5_serial_hl.so.100

# 2. GDAL 网络依赖（DAP & NetCDF）
ln -sf libdap.so.27.* libdap.so.27
ln -sf libdapclient.so.6.* libdapclient.so.6
ln -sf libnetcdf.so.18.* libnetcdf.so.18

# 3. 空间数据依赖
ln -sf libspatialite.so.7.* libspatialite.so.7
ln -sf libgeotiff.so.5.* libgeotiff.so.5

# 4. 基础计算库
ln -sf libgfortran.so.5.* libgfortran.so.5
ln -sf libsz.so.2.* libsz.so.2
```

#### 4.7.4 启动脚本

新旧库符号不兼容会报 `undefined symbol`，光设 `LD_LIBRARY_PATH` 不够，得用 `LD_PRELOAD` 强行按顺序预加载这批旧库。

在 `~/ALAS/AzurLaneAutoScript/` 下建一个 `run.sh`：

```bash
#!/bin/bash

# 私有库绝对路径（按实际情况把 'pipi' 改成自己的用户名）
LIB_DIR="/home/pipi/ALAS/ALAS_libs"

# 按底层到上层的顺序构造预加载列表
PRELOAD_LIST=""

# [Level 0] 加密与安全（处理 OpenSSL 3.0 兼容）
PRELOAD_LIST="${PRELOAD_LIST}:${LIB_DIR}/libcrypto.so.1.1"
PRELOAD_LIST="${PRELOAD_LIST}:${LIB_DIR}/libssl.so.1.1"

# [Level 1] 核心数据格式（处理 HDF5/NetCDF undefined symbol）
PRELOAD_LIST="${PRELOAD_LIST}:${LIB_DIR}/libhdf5_serial.so.103"
PRELOAD_LIST="${PRELOAD_LIST}:${LIB_DIR}/libhdf5_serial_hl.so.100"
PRELOAD_LIST="${PRELOAD_LIST}:${LIB_DIR}/libnetcdf.so.18"

# [Level 2] 网络与数据访问（处理 libdap 符号缺失）
PRELOAD_LIST="${PRELOAD_LIST}:${LIB_DIR}/libdap.so.27"
PRELOAD_LIST="${PRELOAD_LIST}:${LIB_DIR}/libdapclient.so.6"

# [Level 3] 空间数据库
PRELOAD_LIST="${PRELOAD_LIST}:${LIB_DIR}/libspatialite.so.7"
PRELOAD_LIST="${PRELOAD_LIST}:${LIB_DIR}/libodbc.so.1"

export LD_LIBRARY_PATH="${LIB_DIR}:${LD_LIBRARY_PATH}"
export LD_PRELOAD="${PRELOAD_LIST#:}"

python gui.py
```

赋权并启动：

```bash
chmod +x run.sh
./run.sh
```

结果跑起来还是那个熟悉的报错：

```bash
error: OpenCV /tmp/pip-req-build-eupppqr2/opencv/modules/imgproc/src/templmatch.cpp:1163: error:
(-215:Assertion failed) (depth == CV_8U || depth == CV_32F) && type == _templ.type() &&
_img.dims() <= 2 in function 'matchTemplate'
```

跟软链接那次一模一样。换了加载方式，但根因（Python 包版本和底层 `.so` 对不上）还在。

### 4.8 海图识别问题

这时候点击和滑动都好了，就剩海图识别一跑就崩。

#### 4.8.1 简单尝试

1. 换 `opencv-python` 版本：试了 `4.5.1.48`、`4.5.5.64`、`4.7.0.72`，没一个能安稳兼容，换完总会冒出新冲突。
2. 折腾 `.so` 组合：软链接和 `LD_PRELOAD` 都试过，还是搭不出能正常识别的环境。

结论是，仅从 Debian 11 容器复制 `.so` 到 Debian 13 无法凑齐完整的兼容链路，Python 包、底层库与运行时的 ABI 一旦对不上，图像处理模块就会最先报错。

#### 4.8.2 尝试容器

既然宿主机方案没有收敛，便考虑将整个 ALAS 放进 Docker：

- 官方 Docker 镜像：官方没给 arm64 镜像。先在腾讯云上试了 x86 镜像，配置也过时了，用不了。
- 远程部署：试过本地跑 ALAS + 云端 frp 中继去控树莓派上的 Waydroid，实测往返延迟 100ms 左右，不太稳，放弃。

#### 4.8.3 下一步打算

原本打算在树莓派本地从零打一个 arm64 的 Docker 镜像，不行再退回到在 Debian 13 上从源码编 OpenCV。

### 4.9 换个角度查代码

在着手构建 Docker 之前，先回头排查了一下 ALAS 自身的模板匹配代码，定位到了具体原因。

报错发生在 `matchTemplate`：传入的截图是灰度图，而部分模板仍是彩色图，二者维度和类型不一致，直接触发了 OpenCV 断言失败。

因此修复思路是在匹配前将模板也统一转换为灰度图。

### 4.10 局部改源码（有漏）

#### 4.10.1 固定 opencv-python-headless 版本

在前述 `LD_PRELOAD` 环境的基础上，将 `opencv-python-headless` 降级至 `4.5.5.64`：

```bash
pip uninstall opencv-python-headless
pip install opencv-python-headless==4.5.5.64
```

#### 4.10.2 改两个识别文件

文件一：`AzurLaneAutoScript/module/map_detection/os_grid.py`，在 `predict_enemy_genre` 里把彩色模板转灰度：

```python
def predict_enemy_genre(self):
    # 1. 截取屏幕并转为灰度
    image = rgb2gray(self.relative_crop((-0.5, -1, 0.5, 0), shape=(60, 60)))

    # 2. 遍历普通敌人模板
    for name, template in self._os_template_enemy.items():
        # 模板是彩色的就强制转灰度
        if isinstance(template.image, list):
            template.image = [rgb2gray(img) if img.ndim == 3 else img for img in template.image]

        if template.match(image):
            return name

    # 3. 截取上方区域并转为灰度
    image = rgb2gray(self.relative_crop((-0.5, -2, 0.5, -1), shape=(60, 60)))

    # 4. 遍历上方敌人模板（如旗舰等）
    for name, template in self._os_template_enemy_upper.items():
        if isinstance(template.image, list):
            template.image = [rgb2gray(img) if img.ndim == 3 else img for img in template.image]

        if template.match(image):
            return name

    return None
```

文件二：`AzurLaneAutoScript/module/map_detection/grid_predictor.py`，同样在 `predict_enemy_genre` 里加一段：

```python
def predict_enemy_genre(self):
    if self.config.MAP_SIREN_HAS_BOSS_ICON:
        if self.enemy_scale:
            return ''
        image = self.relative_crop((-0.55, -0.2, 0.45, 0.2), shape=(50, 20))
        image = color_similarity_2d(image, color=(255, 150, 24))
        if image[image > 221].shape[0] > 200:
            if TEMPLATE_ENEMY_BOSS.match(image, similarity=0.6):
                return 'Siren_Siren'
    if self.config.MAP_SIREN_HAS_BOSS_ICON_SMALL:
        if self.relative_hsv_count(area=(0.03, -0.15, 0.63, 0.15), h=(32 - 3, 32 + 3), shape=(50, 20)) > 100:
            image = self.relative_crop((0.03, -0.15, 0.63, 0.15), shape=(50, 20))
            image = color_similarity_2d(image, color=(255, 150, 33))
            if TEMPLATE_ENEMY_BOSS.match(image, similarity=0.7):
                return 'Siren_Siren'

    image_dic = {}
    scaling_dic = self.config.MAP_ENEMY_GENRE_DETECTION_SCALING
    for name, template in self.template_enemy_genre.items():
        if template is None:
            logger.warning(f'Enemy detection template not found: {name}')
            logger.warning('Please create it with dev_tools/relative_record.py or dev_tools/relative_crop.py, '
                           'then place it under ./assets/<server>/template')
            raise ScriptError(f'Enemy detection template not found: {name}')

        short_name = name[6:] if name.startswith('Siren_') else name
        scaling = scaling_dic.get(short_name, 1)
        scaling = (scaling,) if not isinstance(scaling, tuple) else scaling
        for scale in scaling:
            if scale not in image_dic:
                shape = tuple(np.round(np.array((60, 60)) * scale).astype(int))
                # 这里拿到的截图已经被转成灰度图
                image_dic[scale] = rgb2gray(self.relative_crop((-0.5, -1, 0.5, 0), shape=shape))

            # 彩色模板强制转灰度
            if isinstance(template.image, list):
                template.image = [rgb2gray(img) if img.ndim == 3 else img for img in template.image]

            if template.match(image_dic[scale], similarity=self.config.MAP_ENEMY_GENRE_SIMILARITY):
                return name

    return None
```

重启之后海图识别确实通了。但注意这里实际是「`LD_PRELOAD` + 局部改源码」一起起的作用，不是单靠改源码。

### 4.11 活动图识别与底层修复（2025.12.20 新增）

后来跑列克星敦 II 活动图，同样的 C++ 断言又炸了。

原因没变，还是 `cv2.matchTemplate` 要求两边类型一致（输入 2 维灰度图，模板还是 3 维彩色图）。只是 4.10 改的那两个文件没覆盖全。

干脆把处理下沉到底层的 `module/base/template.py`，所有调用统一走这一处。

#### 4.11.1 先还原

把 4.10 对 `os_grid.py` 和 `grid_predictor.py` 的改动全部还原。

#### 4.11.2 改 `module/base/template.py`

环境依赖不动，打开 `module/base/template.py` 第 132 行：

```python
    def match(self, image, scaling=1.0, similarity=0.85):
        # ... 原始代码保持不变 ...
        if self.is_gif:
            for template in self.image:
                # 输入图像是灰度 (2 维) 而模板是彩色 (3 维) 时，强转模板为灰度
                if image.ndim == 2 and template.ndim == 3:
                    template = cv2.cvtColor(template, cv2.COLOR_RGB2GRAY)
                res = cv2.matchTemplate(image, template, cv2.TM_CCOEFF_NORMED)
        # ... 原始代码保持不变 ...
```

第 270 行 `match_multi` 同样加上：

```python
    def match_multi(self, image, scaling=1.0, similarity=0.85, threshold=3, name=None):
        # ... 原始代码保持不变 ...
        if self.is_gif:
            result = []
            for template in self.image:
                if image.ndim == 2 and template.ndim == 3:
                    template = cv2.cvtColor(template, cv2.COLOR_RGB2GRAY)
                res = cv2.matchTemplate(image, template, cv2.TM_CCOEFF_NORMED)
        # ... 原始代码保持不变 ...
```

改完测下来，活动图文字识别这类同类报错也一起消掉了，树莓派 5 上稳了不少。

## 五、访问与控制

部署完成后，还需要解决远程查看和控制的问题。

### 5.1 RealVNC

树莓派系统自带，局域网下安装 VNC Viewer 输入 IP 即可连接。但带宽占用较高，不适合低带宽远程使用。

### 5.2 NoMachine

外网测试过 NoMachine。由于 Waydroid 依赖 Wayland，NoMachine 在该环境下兼容性不足，最终没有采用。

### 5.3 RustDesk

对 Wayland 支持较好。在阿里云上自建服务后，可以稳定远程控制树莓派桌面。

### 5.4 加密 frp 访问 ALAS Web 界面

为了减少树莓派本地浏览器的资源占用，并支持外网访问，配置了加密 frp 做内网穿透。

### 5.5 第一版效果

![VNC + frp](./assets/e69dcb862b403c2aaa95058225460320_720.png)

## 六、第一版总结

到这里第一版方案已经跑通：通过 `LD_PRELOAD` 依赖注入解决滑动问题，通过修改底层 `template.py` 解决海图和活动图识别问题。

当时还留了两个后续想法：一是验证能否在软链接方案上直接叠加源码修正以简化部署；二是在 Debian 13 上从源码编译旧版 OpenCV。不过后来直接换成了第二版方案，没有继续推进。

## 七、第一版致谢

感谢 [nnieie](https://github.com/nnieie) 一起部署和排错，前后大概花了 3 天、27 小时。

感谢 [blueinsane0727](https://github.com/blueinsane0727)，她说致谢随便写，那就不写了。

感谢神秘港航提供的活动室。

感谢买一送一的香飘飘。

感谢 20-12 的美团优惠券。

![烧烤](./assets/b9a3595985a064eb3fbbac70638a74f6.jpg)

## 八、安卓机（pipi5）+ Win 真机局域网跑 ALAS（2026.05.04 新增）

前七章是第一版历史方案，后面的思路看八、九章就行。

### 8.1 为什么换方案

实际使用中，`pipi5` 长期处于超频状态，控制体验也不算理想。

后来赶上考研周期，电脑闲了下来，曾改为在 Win 真机上直接运行 MuMu 模拟器和 ALAS。但只要同时做其他事情（如下载资料、看网课），本机性能撑不住，模拟器和 ALAS 依然会崩溃。

4 月初也试过在 `pipi5` 上部署[明石源](https://github.com/wess09/AzurPilot)提供的 Docker，实测效果不如第一版方案。

直到前一天和 [nnieie](https://github.com/nnieie) 聊起，他建议直接给树莓派刷一个安卓系统。参考[传统云手机文档](https://www.perfare.net/archives/1804)测试了截图和点击，确认可行。

### 8.2 网络连接与 ADB 控制

给树莓派刷了 [AOSP16](https://konstakang.com/devices/rpi5/AOSP16/)，插 mini HDMI 接显示器先连网（也可以双头 USB 线配 [scrcpy](https://github.com/Genymobile/scrcpy/) 连上去）。

这个安卓系统默认也连国外测网络连通性，直接关掉：

```bash
adb shell "settings put global captive_portal_mode 0"
adb shell "settings put global captive_portal_detection_enabled 0"
adb shell "settings put global network_avoid_bad_wifi 0"
```

连上网之后就可以用 `scrcpy` 无线控了。

> 如果电脑供电不太足，普通操作没事，一做复杂网络握手就会崩。可以先手动添加网络再连，就能避开。

打开 `pipi5` 的有线和无线 adb 权限，去路由器里查到它的 IP，在 ALAS 控制界面填 `ip:5555` 就行。

截图用 `ADB_nc`，延迟大概 400ms；点击用 `MaaTouch`，延迟大概 50ms。

体感对比一下进图时长：

- `pipi5` + Debian 13 同时跑游戏和 ALAS：约 10s
- 联想小新 13 + MuMu 同时跑游戏和 ALAS：约 5s（内存紧的时候会掉到 10s）
- 联想小新 13 跑 ALAS + `pipi5` 刷 AOSP16 跑游戏（局域网）：约 3s

提升还是挺明显的。

### 8.3 可介入控制（2026.05.10 新增）

#### 8.3.1 OBS / PotPlayer 看画面 + 蓝牙键鼠

ALAS 毕竟是半自动脚本，换队这类事还是得人来点。

`scrcpy` 延迟太大，还很吃树莓派性能；`pipi5` 也不可能一直占着显示器。所以买了块 ms2131 采集卡，用 OBS 或 PotPlayer 看实时画面（延迟大概 100ms），再配蓝牙鼠标和键盘操作。

![ms2131](./assets/54a6fe6e2f86f6baad90dd32c3459940.jpg)

用着用着遇到过采集卡输出画面撕裂、黑屏的问题。具体原因没查明白，但换了另一个 mini HDMI 口就好了。

#### 8.3.2 USB 预览

总不能一直开着 OBS 或 PotPlayer，就在明石源基础上加了个 USB 预览：直接取采集卡画面，预览窗口抓鼠标键盘事件，走本地服务交给 ALAS，再用当前控制方式发到 `pipi5`。

先把 USB 采集卡接成一种新的截图方式，新增 `module/device/method/usb_capture.py`，在 `module/device/screenshot.py` 里继承 `UsbCapture` 并注册：

```python
'usb_capture': self.screenshot_usb_capture
```

配置项里加上 `ScreenshotMethod = usb_capture`，再补几个采集卡参数：

- `UsbCaptureDevice`
- `UsbCaptureBackend`
- `UsbCaptureWidth`
- `UsbCaptureHeight`
- `UsbCaptureFps`

默认值：

```text
device=0
backend=auto
width=1280
height=720
fps=30
```

顺手补了几个容易漏的地方：

- HTTP 控制模式下放行 `usb_capture`，不然初始化检查会当成非法截图方式。
- 释放资源时关闭 OpenCV 采集卡句柄，避免 ALAS 退出后还占着设备。
- 同步配置生成链路：`argument.yaml`、`args.json`、`config_generated.py`、`template.json` 和多语言 i18n。

第一次实机启动卡在这里：

```text
Opening USB capture device: 0, backend=auto
[Device Orientation] 0 (Normal)
MaaTouch stream connected
max_contact: 10; max_x: 1280; max_y: 720; max_pressure: 255
```

MaaTouch 日志是另一个预初始化线程打的，主线程其实卡在 OpenCV 打开采集卡或设参数那一步了。

改法：

- Windows 下 `UsbCaptureBackend = auto` 时优先走 `dshow`，避开容易卡死的 MSMF / `CAP_ANY`。
- 打开设备、设分辨率/帧率、读第一帧都加超时。
- 出错直接提示试 `dshow` 或 `msmf`，不静默卡死。

采集卡设备号通过系统摄像头列表或者 probe 脚本确认。

一开始预览窗口是挂在 `screenshot_usb_capture()` 里的，只有脚本截图时才刷。ALAS 本来就会等、识别、点击，截图频率也就 1～3fps，预览看着特别卡。

改法：

- 后台线程持续 `cap.read()`。
- ALAS 截图只取最新缓存帧。
- 预览窗口也从采集线程取帧，不跟 ALAS 截图频率绑在一起。
- 几秒没新帧就报错，避免拿旧画面乱点。

后来又把预览和 ALAS 生命周期拆开了：

- WebUI 加 `启动USB预览` / `停止USB预览`。
- 停 ALAS 不关预览，关预览也不停 ALAS。
- 撤掉原来的 `UsbCapturePreview` 配置项，免得误以为还是随脚本启停的。

拆开后又碰到很多采集卡/驱动不允许俩进程同时打开，于是再改成单采集服务模型：

```text
dev_tools/usb_capture_service.py
  -> 唯一打开采集卡
  -> ALAS 截图通过 localhost 向它要最新帧
  -> WebUI 预览窗口也由同一个服务显示/隐藏
```

顺手修了两个窗口小毛病：WebUI 起的预览顶部不再叠调试信息；点窗口右上角关闭时自动把 `preview_enabled` 置为 `false`，免得下一帧又弹出来。

#### 8.3.3 USB 控制

除了查看画面之外，还需要能在预览窗口里直接通过键盘和鼠标控制设备。思路比较简单：

- OpenCV 预览窗口接收鼠标和键盘事件。
- 坐标映射到 ALAS 固定的 `1280x720`。
- 点击、拖动、右键、按键转成 Android 输入事件。
- 尽量走 ALAS 现有的控制逻辑，不另起一套。

具体做法和优化：

1. 预览服务捕获事件，经 localhost 发给运行中的 ALAS 进程，由 ALAS 调当前的 `ControlMethod`。
2. 不开 ALAS 调度器、只开预览窗口也能控，补上懒加载 `Device`。
3. 把控制对象预加载提前到启动 USB 预览时，不拖到第一次点击才初始化，减少首点延迟。
4. 修点击坐标二次缩放：OpenCV 鼠标回调给的本来就是图像坐标，不该再按窗口大小放大。
5. 修拖动延迟：MaaTouch / minitouch 通用路径每次带约 50ms 等待，预览实时滑动改走无额外等待的专用路径。

到这里基本能低延迟手操游戏了，本机开英文输入法时还能调 `pipi5` 自带的搜狗输入法打中文。

> 这节的预览和控制，实际上和 8.4 的 Fallback 自动校正穿插着做的。

#### 8.3.4 预览效果与待优化

可以这样自定义采集卡画面：

![USB 预览](./assets/usbyulan.png)

效果如图：

![USB 预览示例](./assets/usbyulanshili.png)

目前 USB capture 接截图源这条链路已经通了：

- 系统能认采集卡，OpenCV 能开对设备号。
- Windows 后端优先 `DSHOW`，避免 `auto` 卡死。
- 输出统一 `1280x720 RGB`。
- YUY2 高带宽、MJPG 稳定性都有应对方案。
- 预览拆成独立服务，不再低帧率也不抢设备，WebUI 单独开关。
- 预览窗口支持点击、拖动、键盘输入。

但到这一步只是解决了手动介入，没降 `ADB_nc` 截图那 400ms 的开销。所以下一步想直接拿采集卡画面给 ALAS 识别用。

### 8.4 基于 ms2131 的色差修正（2026.05.10 新增）

采集卡截图速度大概 100ms，比 `ADB_nc` 快不少，但实测下来采集卡画面和 ADB 截图不等价——便宜采集卡有肉眼不太看得出、程序能察觉到的色差。（几百块的高端卡一般没这事。）

#### 8.4.1 问题来源

大部分画面没事，但少数固定页面会识别失败。最早遇到的是委托奖励页：点委托奖励正常 → 进了委托成功 S / EXP 页面 → `EXP_INFO_S_REWARD` 识别不出来 → `GameStuckError`。

同一帧用 ADB 截图能过，用 USB 截图就挂。查下来不是位置偏了，是颜色差了：模板期望的颜色大约是 `(233, 241, 127)`，USB 采集卡测出来接近 `(245.6, 255.0, 134.2)`，超了 `match_template_color` 的阈值。

会翻车的页面其实不多（个位数），而且固定可复现，所以思路就是拿这些帧的 USB 图和 ADB 图去拟合全局色差修正。最初只发现「委托成功」「战斗胜利」「演习胜利」三张，后来补了一张「退役」。

#### 8.4.2 拟合 RGB 线性变换

第一版直接拟合全局 RGB 线性变换：

```python
RGB_corrected = RGB_usb @ matrix + bias
```

以 USB 图为输入、ADB 图为参考真值。跑起来的日志大概这样：

```bash
Fitting RGB transform with 200000 sampled pixels...
Before: MAE=11.28, max=255.0
After : MAE=6.79, max=233.0
```

换更静态的页面效果好很多：

```bash
Before: MAE=12.29, max=139.0
After : MAE=4.43, max=125.0
```

方向是对的，但也暴露问题：动态画面、粒子、动画以及 USB/ADB 采样时间差都会拉低拟合质量。

顺便踩了个小坑：第一版校色文件写在 `config\alas.usb_color.json`，WebUI 把它当成 ALAS 配置实例去扫了，直接异常；后来移到单独的 `config\usb_color\alas.json` 才不污染配置列表。

而且没优化前每帧处理要 400ms，根本没法实战用。

#### 8.4.3 从线性矩阵换成 LUT / 3D LUT

按屏幕坐标逐像素修容易过拟合，动态 UI 用不了；按颜色值映射更合理，也就是 LUT / 3D LUT，学的是「USB 的某颜色值对应 ADB 的哪个颜色值」。

这一版在 Python / OpenCV 侧做完实验验证，很快就转去用 C 加速了。

#### 8.4.4 C 加速 LUT 应用

每帧用 Python 循环套 LUT 开销太大，后来加了 C 实现：

```bash
dev_tools/usb_capture_lut_accel.c
dev_tools/build_usb_capture_lut_accel.bat
```

Python/OpenCV 负责采样、拟合、验证、生成 LUT，C 只负责更快地把 LUT 套到每一帧上（是性能优化，不是换了新校色算法）。

#### 8.4.5 Fallback 自动矫正（已回退）

加上 C 加速的 LUT 后几乎所有场景都能认对了，但还是卡了一个地方：军火商店里的 `YellowBookT3` 认不出来，不买。商店每次刷的东西和位置都是随机的，没法固定采帧。

当时试过一个方案：疑似因色差识别失败就自动回退到 `ADB_nc` 截图。实测触发条件过宽、太敏感、耗时还大，加上剩下那点小问题不影响大局，就回退了。

#### 8.4.6 剩下的几个小问题

1. 军火商店里认不出 `YellowBookT3`，但战术学院里能认出来（推测两个场景用的匹配模板不一致）。当时的策略是走到这个场景就分别存一份 ADB 和 USB 截图加日志，等再碰到再查。
2. 3D 宿舍把「浪漫满分」误认成「蛋糕礼盒」，直接花了氪金道具。发生在复杂的 ADB fallback 阶段，原因没完全确认，代码已回退，功能直接关了。

#### 8.4.7 兜底做法（2026.05.15 新增）

上面的问题 1 补了几个模板就过了。但总不能每次出事都补模板，所以干脆给每个功能在自身生命周期里加了个可选开关，强制用 ADB 截图兜底。

### 8.5 其他修复（2026.05.10 新增）

#### 8.5.1 紧急委托装备码输入失效

报错：

```bash
FastInputIME started failedRetrying 1/3
OSError: FastInputIME started failed
```

查下来 `FastInputIME` 已经是当前输入法了，问题是 `uiautomator2` 在输入框还没建好输入连接时就调了 `send_action`。直接在 `module/device/input.py` 里加更稳的等待，不用到处塞 `sleep`。

#### 8.5.2 GitHub 工作流

把 fork 的 upstream 指向明石源 `wess09/AzurPilot`，方便后面 `merge/rebase`。

### 8.6 采集优化最终效果（2026.05.10 新增）

![基于 ms2131 采集优化最终效果](./assets/5e69a7bb33ae9dc7834b0937a987baa9.png)

## 九、第二版致谢（2026.05.10 新增）

第二版我基本只出了点思路和整理文档，代码改动全靠 [nnieie](https://github.com/nnieie)，感谢他~~与 Codex~~ 的付出。

附上 [nnieie](https://github.com/nnieie) 基于[明石源](https://github.com/wess09/AzurPilot)改的版本：[nnieie 源](https://github.com/nnieie/AzurPilot)。
