---
title: 前言
published: 2026-12-21
description: "C/Python 算法 · 科软 22–26 考情、纯 C 模板与 600 题优先级刷题路线"
category: 算法
series: 算法
seriesOrder: 3.00
tags:
  - 前言
  - 刷题路线
  - 科软机试
track: 算法学习
subject: C/Python 算法
unlisted: true
draft: false
---

这是一份以**中科大软件学院（科软）2022–2026 复试机试真题**为靶心，融合**代码随想录**、**灵茶山艾府题单**与**洛谷官方基础算法题单（#106–#112）**编排的 **600 题优先级刷题路线（v2 审查修订版）**。

所有题目已剔除过于基础的语法入门题（`Hello World`、`if/else`、顺序输出等）与低贴合 ACM 格式题；大层按**科软性价比从高到低（P0 → P3）**排布，**每个小节内部严格按「简单 → 中等 → 困难」递进**，且 P0 不放任何困难题，适合直接从 `#001` 一路顺滑往下勾选。

> [!IMPORTANT] 关键事实：科软机试是「纯 C + 类力扣核心代码模式」
> 网上不少攻略把**中科大计院**（3 小时 5 题、C/C++、自己处理文件/标准 I/O）与**科软**混为一谈。多份科软真实经验贴交叉印证：科软采用科大讯飞**博思**平台，提供预设 `main()` 与函数签名，要求**纯 C 语言补全核心函数**，60 分钟 4 道题。

## 一、科软机试 22–26 考情速览

| 维度 | 经验贴交叉印证结果 | 备考应对 |
| :--- | :--- | :--- |
| 考试平台 | 科大讯飞博思在线考试系统 | 提前适应纯手写、无补全、无高亮调试节奏 |
| 代码模式 | 类力扣核心代码模式（给定 `main()` 框架，补全指定函数并 `return`） | 熟背 `malloc`、`returnSize`、`returnColumnSizes` |
| `main()` 权限 | 可加头文件/`#define`，可在 `main()` 内临时改样例调试 | **严禁改动预设函数签名与 `const` 参数**，交卷前还原样例 |
| 语言 / 时长 / 题量 | 纯 C 语言，60 分钟 4 题，每题 25 分，共 100 分 | 平均 15 分钟/题；优先保证前两题 AC，难题写暴力拿部分分 |
| 资料规则 | 通常允许带一本 C 语言纸质书，**不允许带纸笔** | 把下方模板整理贴入纸质书；平时刻意练「不打草稿直接写」 |
| 判题与冷却 | OI 按测试点给分（约 5 点/题），**不实时回显通过数**，编译提交有约 30 秒冷却 | 一次写稳再提交，严防死循环与爆栈递归 |
| 高频失分坑 | 24 年 `long long` 溢出；25 年 `const` 修饰符；函数内中文注释易触发编码报错 | 累加/乘积默认开 `long long`；待完成函数内**不要写中文注释** |

> [!NOTE] 口径说明
> 考场细节每年可能微调，复试前务必以当年学院下发的官方模拟系统说明为准。

## 二、2022–2026 科软真题与力扣映射

科软官方不公开原题 PDF；以下整理自力扣社区题单及 N 诺 / PGCode 历年回忆版线索，已尽量剥离计院题目：

| 年份 | 已核实对应力扣题号 / 回忆方向 | 清单内位置 | 高频考点 |
| :--- | :--- | :--- | :--- |
| 2022 | LC 509、674、405、200、1312 | P0.1、P3.2（1312） | 递推、连续递增、补码十六进制、网格 DFS、回文区间 DP |
| 2023 | LC 191、896、581、670 | P0.1 | 位运算、数组单调性、边界双指针、贪心交换 |
| 2024 | LC 345、1796、1979、1977（相关） | P0.1、P3.5（1977） | 元音翻转、次大值维护、GCD、数字划分 DP |
| 2025 | 改编：557/151/186(会员)/541；504/405/171/168；原题：435；改编：1219/980 | P0.1、P2.4（980） | 单词翻转、进制转换、区间贪心、网格回溯 |
| 2026 | 回忆线索含「循环串位移量对字母表循环前移」等 4 题（暂无官方核定映射） | P0.1（848 锚点）、P0.2（2825） | 以循环位移/字符串模拟锚定，**不编造假题号** |

## 三、纯 C 核心代码考场模板速查

考场只有 60 分钟、禁带纸笔且**通常无 `uthash.h` 等第三方库**。哈希计数一律优先「值域计数数组」或「`qsort` + 线性扫」。

### 1. `malloc` 返回一维 / 二维动态数组

```c
/* 一维动态数组 */
int* res = (int*)malloc(sizeof(int) * n);
*returnSize = len;
return res;

/* 二维动态数组（注意 (*returnColumnSizes)[i] 外层括号） */
int** res = (int**)malloc(sizeof(int*) * rows);
*returnColumnSizes = (int*)malloc(sizeof(int) * rows);
for (int i = 0; i < rows; i++) {
    res[i] = (int*)malloc(sizeof(int) * cols);
    (*returnColumnSizes)[i] = cols;
}
*returnSize = rows;
return res;
```

### 2. `qsort` 防溢出与多关键字模板

```c
int cmp_int(const void* a, const void* b) {
    int x = *(const int*)a;
    int y = *(const int*)b;
    return (x > y) - (x < y); /* 禁止直接 return x - y，会溢出 */
}

/* 结构体多关键字排序：按 a 升序，a 相同时按 b 降序 */
int cmp_node(const void* a, const void* b) {
    const Node* x = (const Node*)a;
    const Node* y = (const Node*)b;
    if (x->a != y->a) return (x->a > y->a) - (x->a < y->a);
    return (y->b > x->b) - (y->b < x->b);
}
```

### 3. 数学 / 并查集极简模板

```c
long long gcd(long long a, long long b) {
    while (b != 0) { long long t = a % b; a = b; b = t; }
    return a;
}

long long qpow(long long a, long long b, long long mod) {
    long long res = 1; a %= mod;
    while (b > 0) {
        if (b & 1) res = res * a % mod;
        a = a * a % mod;
        b >>= 1;
    }
    return res;
}

/* 并查集（路径压缩） */
int find(int* parent, int x) {
    return parent[x] == x ? x : (parent[x] = find(parent, parent[x]));
}
```

### 4. 考场提交前 4 项检查

1. 求和、乘积、平方、前缀和是否升级为 `long long`。
2. 预设函数参数里的 `const`、指针层级和函数名是否原样未动。
3. 全局变量（若使用）是否已在函数开头显式重置；待完成函数内是否去掉了中文注释。
4. 空数组、单元素、全负数、前导零、`INT_MIN` 等边界是否特判。

## 四、600 题优先级配比与冲刺切片

| 优先级 | 编号区间 | 题数 | 核心目标 | 覆盖来源 |
| :--- | :--- | :---: | :--- | :--- |
| **P0 · 命脉必刷** | `#001–#156` | 156 | 真题简单/中等锚点、字符串翻转解析、进制位运算、计数哈希、GCD 与 `qsort`（零困难） | 22–26 真题 + 随想录 + 灵神 + 洛谷 #107 |
| **P1 · 稳过线核心** | `#157–#326` | 170 | 前缀和/差分、滑动窗口、双指针、二分答案、区间贪心、矩阵与模拟 | 灵神精选 + 随想录 + 洛谷 #106/#110/#111 |
| **P2 · 拉分中坚** | `#327–#498` | 172 | 链表、栈队列、二叉树/BST/Trie、回溯（含 LC 980）、网格 DFS/BFS、线性/LIS DP | 随想录核心 + 灵神网格/树/DP + 洛谷 #108/#109/#112 |
| **P3 · 冲高分与防冷门** | `#499–#600` | 102 | 背包/状态机/回文区间 DP（含 LC 1312）、单调栈/堆、并查集/拓扑/最短路、压轴综合 | 灵神进阶 + 随想录 + 洛谷背包/区间 DP |

### 时间不够怎么砍（实操备考切片）

| 备考周期 | 建议刷法 | 预计题量 |
| :--- | :--- | :--- |
| **1 个月冲刺** | 通刷 `P0.1` + `P0.2~P0.5` 各取前 60% 简单/中等 + `P1.2/P1.4/P1.5/P2.1~P2.6` 模板题 | ~180 题 |
| **2 个月稳妥** | 完整通关 **P0 + P1**，外加 **P2** 各小节前 2/3 | ~440 题 |
| **3~4 个月全刷** | 顺着 `#001` 一路通关 `#600`，`P3` 困难题以理解思路 + 暴力拿部分分为主 | 600 题 |

> [!TIP] 已刷进度自动核对
> 对照已合并的 [01-test](../01-test/)（原 `02-carl` 21 题 + 原 `01-c-basics` 12 道非水排序题），以下清单已自动勾选 **33 / 600** 题（`[x]`）；留空或跳过的 `LC 26`、`LC 844`、`LC 209`、`LC 707`、`LC 102` 及 `P2241` 保持未勾选 `[ ]`。写题解可直接前往 [02-600](../02-600/)。

## 五、完整 600 题刷题清单（#001 – #600）

### P0 · 命脉必刷（#001–#156，156 题）

围绕 2022–2026 科软真题中简单/中等锚点、字符串翻转与解析、进制位运算、数组计数哈希、`qsort` 排序与基础数学 GCD。**本层零困难题**，适合顺着 `#001` 平滑开刷；三道困难真题（`LC 980` / `LC 1312` / `LC 1977`）已归位到对应前置专题末尾并保留年份标签。

#### P0.1 · 2022–2026 科软真题锚点（简单 / 中等）（21 题）

先用可做真题建立考感，摸清科软重字符串、进制、模拟、单调性与区间贪心的风格。

- [ ] **#001** [LC 509. 斐波那契数](https://leetcode.cn/problems/fibonacci-number/) · 简单 · `22科软 · 随想录` — 递推/DP 入门模板
- [ ] **#002** [LC 674. 最长连续递增序列](https://leetcode.cn/problems/longest-continuous-increasing-subsequence/) · 简单 · `22科软 · 随想录` — 一次遍历维护连续长度
- [ ] **#003** [LC 405. 数字转换为十六进制数](https://leetcode.cn/problems/convert-a-number-to-hexadecimal/) · 简单 · `22/25科软 · 灵神` — unsigned int 转补码，每 4 位与 0xf
- [ ] **#004** [LC 191. 位 1 的个数](https://leetcode.cn/problems/number-of-1-bits/) · 简单 · `23科软 · 灵神位运算` — n & (n - 1) 消去最低位 1
- [ ] **#005** [LC 896. 单调数列](https://leetcode.cn/problems/monotonic-array/) · 简单 · `23科软` — 双标志位一次遍历判增减
- [ ] **#006** [LC 345. 反转字符串中的元音字母](https://leetcode.cn/problems/reverse-vowels-of-a-string/) · 简单 · `24科软` — 双指针跳过非元音原地交换
- [ ] **#007** [LC 1796. 字符串中第二大的数字](https://leetcode.cn/problems/second-largest-digit-in-a-string/) · 简单 · `24科软` — 维护 first/second 变量防重复
- [ ] **#008** [LC 1979. 找出数组的最大公约数](https://leetcode.cn/problems/find-greatest-common-divisor-of-array/) · 简单 · `24科软 · 灵神数学` — 求最值后欧几里得 gcd
- [ ] **#009** [LC 557. 反转字符串中的单词 III](https://leetcode.cn/problems/reverse-words-in-a-string-iii/) · 简单 · `25科软改编` — 按空格切分逐单词双指针翻转
- [ ] **#010** [LC 541. 反转字符串 II](https://leetcode.cn/problems/reverse-string-ii/) · 简单 · `25科软改编 · 随想录` — 步长 2k 分段翻转前 k 位
- [ ] **#011** [LC 504. 七进制数](https://leetcode.cn/problems/base-7/) · 简单 · `25科软改编` — 负数与 0 特判 + 除基取余逆序
- [ ] **#012** [LC 171. Excel 表列序号](https://leetcode.cn/problems/excel-sheet-column-number/) · 简单 · `25科软改编` — 26 进制转十进制，注意 long long
- [ ] **#013** [LC 168. Excel 表列名称](https://leetcode.cn/problems/excel-sheet-column-title/) · 简单 · `25科软改编` — 无 0 的 26 进制，每次先减 1
- [ ] **#014** [LC 200. 岛屿数量](https://leetcode.cn/problems/number-of-islands/) · 中等 · `22科软 · 灵神网格` — 网格 DFS/BFS 连通块模板
- [ ] **#015** [LC 581. 最短无序连续子数组](https://leetcode.cn/problems/shortest-unsorted-continuous-subarray/) · 中等 · `23科软` — 一次遍历维护左右前缀极值找边界
- [ ] **#016** [LC 670. 最大交换](https://leetcode.cn/problems/maximum-swap/) · 中等 · `23科软` — 贪心：记录每位最后位置，找右侧最大
- [ ] **#017** [LC 435. 无重叠区间](https://leetcode.cn/problems/non-overlapping-intervals/) · 中等 · `25科软原题 · 随想录` — 按右端点排序贪心，qsort 必熟
- [ ] **#018** [LC 151. 反转字符串中的单词](https://leetcode.cn/problems/reverse-words-in-a-string/) · 中等 · `25科软改编 · 随想录` — 去多余空格 + 整体翻转 + 单词翻转
- [ ] **#019** [LC 186. 反转字符串中的单词 II（会员）](https://leetcode.cn/problems/reverse-words-in-a-string-ii/) · 中等 · `25科软改编` — Plus 锁题：无会员可本地练原地两次翻转
- [ ] **#020** [LC 1219. 黄金矿工](https://leetcode.cn/problems/path-with-maximum-gold/) · 中等 · `25科软改编` — 网格回溯 + 现场标记还原
- [ ] **#021** [LC 848. 字母移位](https://leetcode.cn/problems/shifting-letters/) · 中等 · `26科软线索 · 灵神` — 字母表循环位移 + 后缀和防溢出

#### P0.2 · 字符串操作、翻转、解析与排序（45 题）

纯 C 最大高频失分区。重点练 `<string.h>`、`<ctype.h>`、边界 `\0`、原地双指针及 `qsort` 日志/替换综合。

- [ ] **#022** [LC 344. 反转字符串](https://leetcode.cn/problems/reverse-string/) · 简单 · `随想录` — 双指针原地交换模板
- [ ] **#023** [LC 125. 验证回文串](https://leetcode.cn/problems/valid-palindrome/) · 简单 · `灵神双指针` — isalnum + tolower 双指针
- [ ] **#024** [LC 680. 验证回文串 II](https://leetcode.cn/problems/valid-palindrome-ii/) · 简单 · `灵神双指针` — 至多删一字符，遇不同分两路
- [ ] **#025** [LC 28. 找出字符串中第一个匹配项的下标](https://leetcode.cn/problems/find-the-index-of-the-first-occurrence-in-a-string/) · 简单 · `随想录` — 暴力与 KMP 前缀表对比
- [ ] **#026** [LC 459. 重复的子字符串](https://leetcode.cn/problems/repeated-substring-pattern/) · 简单 · `随想录` — 枚举周期长度或 s+s 去头尾
- [ ] **#027** [LC 58. 最后一个单词的长度](https://leetcode.cn/problems/length-of-last-word/) · 简单 · `基础高频` — 倒序跳过末尾空格再计数
- [ ] **#028** [LC 14. 最长公共前缀](https://leetcode.cn/problems/longest-common-prefix/) · 简单 · `基础高频` — 纵向扫描逐列比对
- [ ] **#029** [LC 415. 字符串相加](https://leetcode.cn/problems/add-strings/) · 简单 · `模拟/高精度` — 纯 C 大数相加模板，malloc 反转
- [ ] **#030** [LC 67. 二进制求和](https://leetcode.cn/problems/add-binary/) · 简单 · `模拟` — 倒序逐位加与进位
- [ ] **#031** [LC 989. 数组形式的整数加法](https://leetcode.cn/problems/add-to-array-form-of-integer/) · 简单 · `模拟` — 低位对齐相加，处理剩余进位
- [ ] **#032** [LC 66. 加一](https://leetcode.cn/problems/plus-one/) · 简单 · `模拟` — 全 9 时多申请 1 格 returnSize
- [ ] **#033** [LC 917. 仅仅反转字母](https://leetcode.cn/problems/reverse-only-letters/) · 简单 · `双指针` — isalpha 判断跳过非字母
- [ ] **#034** [LC 925. 长按键入](https://leetcode.cn/problems/long-pressed-name/) · 简单 · `双指针` — 同构连续段比对
- [ ] **#035** [LC 844. 比较含退格的字符串](https://leetcode.cn/problems/backspace-string-compare/) · 简单 · `随想录` — 倒序双指针 O(1) 空间跳过 #
- [ ] **#036** [LC 2129. 将标题首字母大写](https://leetcode.cn/problems/capitalize-the-title/) · 简单 · `字符串模拟` — 单词长度 <=2 全小写
- [ ] **#037** [LC 1544. 整理字符串](https://leetcode.cn/problems/make-the-string-great/) · 简单 · `栈/字符串` — abs(a-b)==32 原地栈消除
- [ ] **#038** [LC 1047. 删除字符串中的所有相邻重复项](https://leetcode.cn/problems/remove-all-adjacent-duplicates-in-string/) · 简单 · `随想录` — 原地 char 数组当栈
- [ ] **#039** [LC 1021. 删除最外层的括号](https://leetcode.cn/problems/remove-outermost-parentheses/) · 简单 · `计数模拟` — depth>0 保留，省去显式栈
- [ ] **#040** [LC 1614. 括号的最大嵌套深度](https://leetcode.cn/problems/maximum-nesting-depth-of-the-parentheses/) · 简单 · `计数模拟` — 维护当前左括号深度最大值
- [ ] **#041** [LC 1903. 字符串中的最大奇数](https://leetcode.cn/problems/largest-odd-number-in-string/) · 简单 · `字符串贪心` — 从右找首个奇数位截断
- [ ] **#042** [LC 1758. 生成交替二进制字符串的最少操作数](https://leetcode.cn/problems/minimum-changes-to-make-alternating-binary-string/) · 简单 · `字符串模拟` — 比较 0101 与 1010 两种目标
- [ ] **#043** [LC 1869. 哪种连续子字符串更长](https://leetcode.cn/problems/longer-contiguous-segments-of-ones-than-zeros/) · 简单 · `分组循环` — 分别求最长连续 1 与 0
- [ ] **#044** [LC 1446. 连续字符](https://leetcode.cn/problems/consecutive-characters/) · 简单 · `分组循环` — 最长相同字符连续段
- [ ] **#045** [LC 1957. 删除字符使字符串变好](https://leetcode.cn/problems/delete-characters-to-make-fancy-string/) · 简单 · `模拟` — 控制连续相同计数 < 3
- [ ] **#046** [LC 2264. 字符串中最大的 3 位相同数字](https://leetcode.cn/problems/largest-3-same-digit-number-in-string/) · 简单 · `字符串` — 枚举相邻三字符相等
- [ ] **#047** [LC 2000. 反转单词前缀](https://leetcode.cn/problems/reverse-prefix-of-word/) · 简单 · `双指针` — 找到目标字符位置后逆序前缀
- [ ] **#048** [LC 2108. 找出数组中的第一个回文字符串](https://leetcode.cn/problems/find-first-palindromic-string-in-the-array/) · 简单 · `字符串` — 封装 isPal 辅助函数
- [ ] **#049** [LC 1592. 重新排列单词间的空格](https://leetcode.cn/problems/rearrange-spaces-between-words/) · 简单 · `格式模拟` — 统计空格数与单词数再均匀分配
- [ ] **#050** [LC 482. 密钥格式化](https://leetcode.cn/problems/license-key-formatting/) · 简单 · `格式模拟` — 倒序去掉 - 每 k 位插一次再翻转
- [ ] **#051** [LC 819. 最常见的单词](https://leetcode.cn/problems/most-common-word/) · 简单 · `字符串解析` — 切词 + 转小写 + 禁用词过滤
- [ ] **#052** [LC 38. 外观数列](https://leetcode.cn/problems/count-and-say/) · 中等 · `模拟` — 分组循环统计连续字符
- [ ] **#053** [LC 43. 字符串相乘](https://leetcode.cn/problems/multiply-strings/) · 中等 · `模拟/高精度` — 竖式乘法 pos[i+j+1] 进位
- [ ] **#054** [LC 8. 字符串转换整数 (atoi)](https://leetcode.cn/problems/string-to-integer-atoi/) · 中等 · `模拟/细节` — 空格/符号/INT_MAX/INT_MIN 溢出
- [ ] **#055** [LC 6. Z 字形变换](https://leetcode.cn/problems/zigzag-conversion/) · 中等 · `模拟` — 行索引往返或按周期 2r-2 取值
- [ ] **#056** [LC 443. 压缩字符串](https://leetcode.cn/problems/string-compression/) · 中等 · `双指针/模拟` — 原地读/写指针 + 数字转字符
- [ ] **#057** [LC 394. 字符串解码](https://leetcode.cn/problems/decode-string/) · 中等 · `栈/递归` — 嵌套 k[str]，纯 C 手写栈练习
- [ ] **#058** [LC 468. 验证 IP 地址](https://leetcode.cn/problems/validate-ip-address/) · 中等 · `字符串解析` — IPv4/IPv6 严格分隔符与前导零
- [ ] **#059** [LC 165. 比较版本号](https://leetcode.cn/problems/compare-version-numbers/) · 中等 · `双指针解析` — 逐段解析整数忽略前导零
- [ ] **#060** [LC 2825. 循环增长使字符串子序列等于另一个字符串](https://leetcode.cn/problems/make-string-a-subsequence-using-cyclic-increments/) · 中等 · `双指针/循环` — 循环 +1 判定 (a+1)%26
- [ ] **#061** [LC 686. 重复叠加字符串匹配](https://leetcode.cn/problems/repeated-string-match/) · 中等 · `字符串匹配` — 最多重复 ceil(b/a)+1 次
- [ ] **#062** [LC 791. 自定义字符串排序](https://leetcode.cn/problems/custom-sort-string/) · 中等 · `计数排序` — cnt[26] 按 order 顺序输出再补余
- [ ] **#063** [LC 539. 最小时间差](https://leetcode.cn/problems/minimum-time-difference/) · 中等 · `纯C排序` — 转分钟数排序 + 首位跨午夜 1440
- [ ] **#064** [LC 833. 字符串中的查找与替换](https://leetcode.cn/problems/find-and-replace-in-string/) · 中等 · `纯C模拟` — 按索引排序或记录匹配映射重建
- [ ] **#065** [LC 937. 重新排列日志文件](https://leetcode.cn/problems/reorder-data-in-log-files/) · 中等 · `纯C神题` — qsort 多规则 + 数字日志保序
- [ ] **#066** [LC 648. 单词替换](https://leetcode.cn/problems/replace-words/) · 中等 · `Trie/字符串` — 前缀匹配最短词根替换

#### P0.3 · 进制转换、数位处理与位运算（32 题）

对标 22 年 `LC 405`、23 年 `LC 191`、25 年进制改编；重点盯紧 `unsigned int`、`long long` 与负数补码。

- [ ] **#067** [LC 231. 2 的幂](https://leetcode.cn/problems/power-of-two/) · 简单 · `灵神位运算` — n > 0 && (n & (n - 1)) == 0
- [ ] **#068** [LC 342. 4 的幂](https://leetcode.cn/problems/power-of-four/) · 简单 · `灵神位运算` — 2 的幂且 n % 3 == 1 或掩码
- [ ] **#069** [LC 326. 3 的幂](https://leetcode.cn/problems/power-of-three/) · 简单 · `数学` — 循环除 3 或整除最大 3 次幂
- [ ] **#070** [LC 338. 比特位计数](https://leetcode.cn/problems/counting-bits/) · 简单 · `灵神位运算` — dp[i] = dp[i & (i-1)] + 1
- [ ] **#071** [LC 1356. 根据数字二进制下 1 的数目排序](https://leetcode.cn/problems/sort-integers-by-the-number-of-1-bits/) · 简单 · `灵神位运算` — qsort 多关键字排序模板
- [ ] **#072** [LC 190. 颠倒二进制位](https://leetcode.cn/problems/reverse-bits/) · 简单 · `位运算` — uint32_t 循环 32 次移位拼接
- [ ] **#073** [LC 461. 汉明距离](https://leetcode.cn/problems/hamming-distance/) · 简单 · `位运算` — 异或后数 1 的个数
- [ ] **#074** [LC 136. 只出现一次的数字](https://leetcode.cn/problems/single-number/) · 简单 · `灵神位运算` — 全体异或消除成对元素
- [ ] **#075** [LC 268. 丢失的数字](https://leetcode.cn/problems/missing-number/) · 简单 · `位运算/数学` — 异或或求和防 int 溢出
- [ ] **#076** [LC 389. 找不同](https://leetcode.cn/problems/find-the-difference/) · 简单 · `位运算/计数` — 异或或 26 字母频次差
- [ ] **#077** [LC 476. 数字的补数](https://leetcode.cn/problems/number-complement/) · 简单 · `位运算` — 构造同位长全 1 掩码异或
- [ ] **#078** [LC 1009. 十进制整数的反码](https://leetcode.cn/problems/complement-of-base-10-integer/) · 简单 · `位运算` — 特判 n==0
- [ ] **#079** [LC 693. 交替位二进制数](https://leetcode.cn/problems/binary-number-with-alternating-bits/) · 简单 · `位运算` — t = n^(n>>1)，判 t&(t+1)
- [ ] **#080** [LC 868. 二进制间距](https://leetcode.cn/problems/binary-gap/) · 简单 · `位运算` — 记录相邻 1 的比特位置差
- [ ] **#081** [LC 1342. 将数字变成 0 的操作次数](https://leetcode.cn/problems/number-of-steps-to-reduce-a-number-to-zero/) · 简单 · `位运算模拟` — 奇减偶右移
- [ ] **#082** [LC 2220. 转换数字的最少位翻转次数](https://leetcode.cn/problems/minimum-bit-flips-to-convert-number/) · 简单 · `位运算` — popcount(start ^ goal)
- [ ] **#083** [LC 2595. 奇偶位数](https://leetcode.cn/problems/number-of-even-and-odd-bits/) · 简单 · `位运算` — 按位奇偶分别计数
- [ ] **#084** [LC 2917. 找出数组中的 K-or 值](https://leetcode.cn/problems/find-the-k-or-of-an-array/) · 简单 · `灵神拆位` — 逐位统计 >=k 置 1
- [ ] **#085** [LC 9. 回文数](https://leetcode.cn/problems/palindrome-number/) · 简单 · `数位` — 反转后半段防溢出
- [ ] **#086** [LC 258. 各位相加](https://leetcode.cn/problems/add-digits/) · 简单 · `数位/数学` — 循环拆位或数根公式
- [ ] **#087** [LC 263. 丑数](https://leetcode.cn/problems/ugly-number/) · 简单 · `数学` — 不断除以 2/3/5 判断是否为 1
- [ ] **#088** [LC 202. 快乐数](https://leetcode.cn/problems/happy-number/) · 简单 · `随想录` — 快慢指针判平方和循环
- [ ] **#089** [LC 1281. 整数的各位积和之差](https://leetcode.cn/problems/subtract-the-product-and-sum-of-digits-of-an-integer/) · 简单 · `数位` — 拆位累乘累加
- [ ] **#090** [LC 1837. K 进制表示下的各位数字总和](https://leetcode.cn/problems/sum-of-digits-in-base-k/) · 简单 · `进制转换` — 除 k 取余累加
- [ ] **#091** [LC 2180. 统计各位数字之和为偶数的整数个数](https://leetcode.cn/problems/count-integers-with-even-digit-sum/) · 简单 · `数位` — 封装 digitSum 枚举
- [ ] **#092** [LC 477. 汉明距离总和](https://leetcode.cn/problems/total-hamming-distance/) · 中等 · `灵神拆位` — 按位统计 0 和 1 乘积防溢出
- [ ] **#093** [LC 137. 只出现一次的数字 II](https://leetcode.cn/problems/single-number-ii/) · 中等 · `灵神拆位` — 32 位逐位累加对 3 取模
- [ ] **#094** [LC 260. 只出现一次的数字 III](https://leetcode.cn/problems/single-number-iii/) · 中等 · `灵神位运算` — lowbit 分两组分别异或
- [ ] **#095** [LC 7. 整数反转](https://leetcode.cn/problems/reverse-integer/) · 中等 · `数位/溢出` — 提前判断 INT_MAX/10 边界
- [ ] **#096** [LC 2217. 找到指定长度的回文数](https://leetcode.cn/problems/find-palindrome-with-fixed-length/) · 中等 · `数位构造` — 只构造前半段镜像拼出，long long
- [ ] **#097** [LC 1017. 负二进制转换](https://leetcode.cn/problems/convert-to-base-2/) · 中等 · `进制转换` — 余数为负时借位调整 +2
- [ ] **#098** [LC 397. 整数替换](https://leetcode.cn/problems/integer-replacement/) · 中等 · `记忆化/贪心` — 注意 n = INT_MAX 强转 long

#### P0.4 · 数组遍历、计数哈希与基础双指针（36 题）

纯 C 考场无 STL 哈希：值域小开 `int cnt[...]`，值域大优先 `qsort` + 双指针/去重扫描（如 `LC 128`）。

- [x] **#099** [LC 27. 移除元素](https://leetcode.cn/problems/remove-element/) · 简单 · `随想录` — 快慢指针原地覆盖
- [ ] **#100** [LC 26. 删除有序数组中的重复项](https://leetcode.cn/problems/remove-duplicates-from-sorted-array/) · 简单 · `随想录` — 原 01-test 留空，补齐！
- [ ] **#101** [LC 283. 移动零](https://leetcode.cn/problems/move-zeroes/) · 简单 · `随想录` — 非零元素前移，尾部填 0
- [x] **#102** [LC 977. 有序数组的平方](https://leetcode.cn/problems/squares-of-a-sorted-array/) · 简单 · `随想录` — 两端双指针倒填 malloc 数组
- [ ] **#103** [LC 88. 合并两个有序数组](https://leetcode.cn/problems/merge-sorted-array/) · 简单 · `双指针` — 从末尾倒序归并免额外空间
- [ ] **#104** [LC 169. 多数元素](https://leetcode.cn/problems/majority-element/) · 简单 · `摩尔投票` — 抵消计数法 O(1) 空间
- [ ] **#105** [LC 242. 有效的字母异位词](https://leetcode.cn/problems/valid-anagram/) · 简单 · `随想录` — int cnt[26] = {0} 标准写法
- [ ] **#106** [LC 383. 赎金信](https://leetcode.cn/problems/ransom-note/) · 简单 · `随想录` — 频次数组借还判定
- [ ] **#107** [LC 387. 字符串中的第一个唯一字符](https://leetcode.cn/problems/first-unique-character-in-a-string/) · 简单 · `计数数组` — 两遍扫描 26 桶
- [ ] **#108** [LC 409. 最长回文串](https://leetcode.cn/problems/longest-palindrome/) · 简单 · `计数数组` — 偶数全取 + 奇数取偶 + 至多一个中心
- [ ] **#109** [LC 448. 找到所有数组中消失的数字](https://leetcode.cn/problems/find-all-numbers-disappeared-in-an-array/) · 简单 · `原地哈希` — 下标位置取负号标记出现
- [ ] **#110** [LC 1. 两数之和](https://leetcode.cn/problems/two-sum/) · 简单 · `随想录` — 纯 C 可排序 + 双指针保留原下标
- [ ] **#111** [LC 349. 两个数组的交集](https://leetcode.cn/problems/intersection-of-two-arrays/) · 简单 · `随想录` — 值域 0~1000 直接开标记数组
- [ ] **#112** [LC 350. 两个数组的交集 II](https://leetcode.cn/problems/intersection-of-two-arrays-ii/) · 简单 · `计数/双指针` — 计数数组或排序双指针
- [ ] **#113** [LC 217. 存在重复元素](https://leetcode.cn/problems/contains-duplicate/) · 简单 · `qsort` — 排序后检查相邻相等
- [ ] **#114** [LC 219. 存在重复元素 II](https://leetcode.cn/problems/contains-duplicate-ii/) · 简单 · `排序/滑窗` — 记录 (val, idx) 结构体排序
- [ ] **#115** [LC 290. 单词规律](https://leetcode.cn/problems/word-pattern/) · 简单 · `双射映射` — 拆词 + 双向映射检查
- [ ] **#116** [LC 205. 同构字符串](https://leetcode.cn/problems/isomorphic-strings/) · 简单 · `双射映射` — 两个 char[256] 互相映射
- [ ] **#117** [LC 1002. 查找共用字符](https://leetcode.cn/problems/find-common-characters/) · 简单 · `计数数组` — 26 字母频次取逐串最小值
- [ ] **#118** [LC 1160. 拼写单词](https://leetcode.cn/problems/find-words-that-can-be-formed-by-characters/) · 简单 · `计数数组` — 复制 26 桶判定可拼性
- [ ] **#119** [LC 1189. “气球”的最大数量](https://leetcode.cn/problems/maximum-number-of-balloons/) · 简单 · `计数数组` — l 和 o 计数除 2 取最小值
- [ ] **#120** [LC 2404. 出现最频繁的偶数元素](https://leetcode.cn/problems/most-frequent-even-element/) · 简单 · `计数/排序` — 过滤偶数维护最大频次最小键
- [ ] **#121** [LC 1748. 唯一元素的和](https://leetcode.cn/problems/sum-of-unique-elements/) · 简单 · `计数数组` — 值域小直接开 cnt[101]
- [ ] **#122** [LC 1941. 检查是否所有字符出现次数相同](https://leetcode.cn/problems/check-if-all-characters-have-equal-number-of-occurrences/) · 简单 · `计数数组` — 26 桶非零值一致
- [ ] **#123** [LC 2351. 第一个出现两次的字母](https://leetcode.cn/problems/first-letter-to-appear-twice/) · 简单 · `位掩码` — 单 int mask 判重极简
- [ ] **#124** [LC 941. 有效的山脉数组](https://leetcode.cn/problems/valid-mountain-array/) · 简单 · `单调性模拟` — 先严格上升再严格下降
- [ ] **#125** [LC 80. 删除有序数组中的重复项 II](https://leetcode.cn/problems/remove-duplicates-from-sorted-array-ii/) · 中等 · `双指针` — 与 nums[slow-2] 比较通用模板
- [ ] **#126** [LC 229. 多数元素 II](https://leetcode.cn/problems/majority-element-ii/) · 中等 · `摩尔投票` — 双候选人 + 二次验证计数
- [ ] **#127** [LC 442. 数组中重复的数据](https://leetcode.cn/problems/find-all-duplicates-in-an-array/) · 中等 · `原地哈希` — 同 448，再次遇负即为重复
- [ ] **#128** [LC 167. 两数之和 II - 输入有序数组](https://leetcode.cn/problems/two-sum-ii-input-array-is-sorted/) · 中等 · `灵神双指针` — 对撞指针 O(1) 空间
- [ ] **#129** [LC 15. 三数之和](https://leetcode.cn/problems/3sum/) · 中等 · `随想录` — qsort + 固定 i + 双指针 + 三处去重
- [ ] **#130** [LC 16. 最接近的三数之和](https://leetcode.cn/problems/3sum-closest/) · 中等 · `灵神双指针` — 排序 + 双指针更新最小 abs 差
- [ ] **#131** [LC 18. 四数之和](https://leetcode.cn/problems/4sum/) · 中等 · `随想录` — 两层循环 + 双指针，强转 long long
- [ ] **#132** [LC 49. 字母异位词分组](https://leetcode.cn/problems/group-anagrams/) · 中等 · `随想录/核心` — 每串排序作 key + qsort 分组
- [ ] **#133** [LC 128. 最长连续序列](https://leetcode.cn/problems/longest-consecutive-sequence/) · 中等 · `经典高频` — 纯 C 用 qsort + 去重线性扫描
- [ ] **#134** [LC 287. 寻找重复数](https://leetcode.cn/problems/find-the-duplicate-number/) · 中等 · `经典高频` — Floyd 快慢指针找环入口

#### P0.5 · 基础数学、GCD 与排序 / qsort 结构体（22 题）

保留 `01-test` 已刷的 12 道洛谷排序题（`[x]`）做复盘锚点，补齐 GCD、质数筛与定制 `qsort`。

- [ ] **#135** [LC 1071. 字符串的最大公因子](https://leetcode.cn/problems/greatest-common-divisor-of-strings/) · 简单 · `灵神数学` — 判 s1+s2 == s2+s1 后取 gcd 长度
- [ ] **#136** [LC 2427. 公因子的数目](https://leetcode.cn/problems/number-of-common-factors/) · 简单 · `灵神数学` — 枚举到 sqrt(gcd(a,b))
- [ ] **#137** [LC 2614. 对角线上的质数](https://leetcode.cn/problems/prime-in-diagonal/) · 简单 · `灵神数学` — 封装 isPrime + 枚举主副对角线
- [ ] **#138** [LC 1122. 数组的相对排序](https://leetcode.cn/problems/relative-sort-array/) · 简单 · `计数排序` — 值域 0~1000 桶按 arr2 序输出
- [ ] **#139** [LC 1464. 数组中两元素的最大乘积](https://leetcode.cn/problems/maximum-product-of-two-elements-in-an-array/) · 简单 · `排序/最值` — 一次遍历维护最大与次大
- [x] **#140** [洛谷 P1271 选举学生会](https://www.luogu.com.cn/problem/P1271) · 入门 · `洛谷 #107` — 桶计数或 qsort 升序模板
- [x] **#141** [洛谷 P1177【模板】排序](https://www.luogu.com.cn/problem/P1177) · 普及 - · `洛谷 #107` — qsort / 快排 / 归并模板
- [x] **#142** [洛谷 P1923 求第 k 小的数](https://www.luogu.com.cn/problem/P1923) · 普及 - · `洛谷 #107` — 快速选择 O(n) 期望
- [x] **#143** [洛谷 P1059 明明的随机数](https://www.luogu.com.cn/problem/P1059) · 普及 - · `洛谷 #107` — 排序 + 去重
- [x] **#144** [洛谷 P1093 奖学金](https://www.luogu.com.cn/problem/P1093) · 普及 - · `洛谷 #107` — 结构体三关键字 qsort
- [x] **#145** [洛谷 P1781 宇宙总统](https://www.luogu.com.cn/problem/P1781) · 普及 - · `洛谷 #107` — 大整数字符串长度 + 字典序比较
- [x] **#146** [洛谷 P2676 Bookshelf B](https://www.luogu.com.cn/problem/P2676) · 普及 - · `洛谷 #107` — 降序排序 + 前缀累加贪心
- [x] **#147** [洛谷 P1116 车厢重组](https://www.luogu.com.cn/problem/P1116) · 普及 - · `洛谷 #107` — 冒泡计数逆序对
- [x] **#148** [洛谷 P1152 欢乐的跳](https://www.luogu.com.cn/problem/P1152) · 普及 - · `洛谷 #107` — 相邻绝对差标记数组
- [x] **#149** [洛谷 P1068 分数线划定](https://www.luogu.com.cn/problem/P1068) · 普及 - · `洛谷 #107` — 结构体排序 + 边界同分延展
- [x] **#150** [洛谷 P5143 攀爬者](https://www.luogu.com.cn/problem/P5143) · 普及 - · `洛谷 #107` — 按 z 排序累加欧氏距离
- [x] **#151** [洛谷 P1104 生日](https://www.luogu.com.cn/problem/P1104) · 普及 - · `洛谷 #107` — 四关键字结构体排序
- [ ] **#152** [LC 204. 计数质数](https://leetcode.cn/problems/count-primes/) · 中等 · `灵神数学` — 埃氏筛模板，j 从 i*i 开始防溢出
- [ ] **#153** [LC 2521. 数组乘积中的不同质因数数目](https://leetcode.cn/problems/distinct-prime-factors-of-product-of-array/) · 中等 · `灵神数学` — 试除法分解质因数并标记数组
- [ ] **#154** [LC 50. Pow(x, n)](https://leetcode.cn/problems/powx-n/) · 中等 · `灵神数学` — 快速幂 + long long 处理 INT_MIN
- [ ] **#155** [LC 179. 最大数](https://leetcode.cn/problems/largest-number/) · 中等 · `qsort 定制` — 比较函数拼 ab 与 ba 字典序
- [ ] **#156** [LC 973. 最接近原点的 K 个点](https://leetcode.cn/problems/k-closest-points-to-origin/) · 中等 · `qsort 结构体` — 距离平方比大小，long long

### P1 · 稳过线核心（#157–#326，170 题）

科软 60 分钟 4 题要稳拿 2.5~3 题，靠这一层的前缀和/差分、滑动窗口、二分答案、贪心区间和矩阵模拟。

#### P1.1 · 前缀和与差分（25 题）

区间查询与区间修改的降维利器，注意 26 年循环移位线索也用后缀和。

- [ ] **#157** [LC 303. 区域和检索 - 数组不可变](https://leetcode.cn/problems/range-sum-query-immutable/) · 简单 · `灵神前缀和` — s[r+1] - s[l] 一维模板
- [ ] **#158** [LC 724. 寻找数组的中心下标](https://leetcode.cn/problems/find-pivot-index/) · 简单 · `前缀和` — leftSum * 2 + nums[i] == total
- [ ] **#159** [LC 1732. 找到最高海拔](https://leetcode.cn/problems/find-the-highest-altitude/) · 简单 · `前缀和` — 差分的实时前缀最大值
- [ ] **#160** [LC 1413. 逐步求和得到正数的最小值](https://leetcode.cn/problems/minimum-value-to-get-positive-step-by-step-sum/) · 简单 · `前缀和` — 求前缀最小值取相反数 +1
- [ ] **#161** [LC 1588. 所有奇数长度子数组的和](https://leetcode.cn/problems/sum-of-all-odd-length-subarrays/) · 简单 · `前缀和/贡献` — 前缀和枚举或左右奇偶贡献
- [ ] **#162** [LC 2574. 左右元素和的差值](https://leetcode.cn/problems/left-and-right-sum-differences/) · 简单 · `前缀和` — 维护 leftSum 与 rightSum
- [ ] **#163** [LC 1854. 人口最多的年份](https://leetcode.cn/problems/maximum-population-year/) · 简单 · `差分` — 年份偏移 1950 差分求峰
- [ ] **#164** [LC 1893. 检查是否区域内所有整数都被覆盖](https://leetcode.cn/problems/check-if-all-the-integers-in-a-range-are-covered/) · 简单 · `差分` — 值域 1~50 差分扫一遍
- [ ] **#165** [LC 2848. 与车相交的点](https://leetcode.cn/problems/points-that-intersect-with-cars/) · 简单 · `差分` — 覆盖次数 > 0 的点数
- [ ] **#166** [LC 304. 二维区域和检索 - 矩阵不可变](https://leetcode.cn/problems/range-sum-query-2d-immutable/) · 中等 · `灵神前缀和` — 二维容斥前缀和模板
- [ ] **#167** [LC 238. 除自身以外数组的乘积](https://leetcode.cn/problems/product-of-array-except-self/) · 中等 · `前后缀分解` — 左右前缀积，禁止除法
- [ ] **#168** [LC 1314. 矩阵区域和](https://leetcode.cn/problems/matrix-block-sum/) · 中等 · `二维前缀和` — 坐标裁剪 [max, min] 后查矩阵和
- [ ] **#169** [LC 2559. 统计范围内的元音字符串数](https://leetcode.cn/problems/count-vowel-strings-in-ranges/) · 中等 · `灵神前缀和` — 0/1 标记数组 + 前缀和 O(1) 查询
- [ ] **#170** [LC 2055. 蜡烛之间的盘子](https://leetcode.cn/problems/plates-between-candles/) · 中等 · `前缀和+前后缀` — 预处理左侧/右侧最近蜡烛
- [ ] **#171** [LC 2270. 分割数组的方案数](https://leetcode.cn/problems/number-of-ways-to-split-array/) · 中等 · `前缀和` — 注意 total 用 long long
- [ ] **#172** [LC 2640. 一个数组所有前缀的分数](https://leetcode.cn/problems/find-the-score-of-all-prefixes-of-an-array/) · 中等 · `前缀和` — 维护前缀最大值 + long long
- [ ] **#173** [LC 1094. 拼车](https://leetcode.cn/problems/car-pooling/) · 中等 · `灵神差分` — 值域 0~1000 一维差分模板
- [ ] **#174** [LC 1109. 航班预订统计](https://leetcode.cn/problems/corporate-flight-bookings/) · 中等 · `灵神差分` — 闭区间 [l,r] 差分还原
- [ ] **#175** [LC 2381. 字母移位 II](https://leetcode.cn/problems/shifting-letters-ii/) · 中等 · `灵神差分` — 差分累加移位后对 26 取非负模
- [ ] **#176** [LC 560. 和为 K 的子数组](https://leetcode.cn/problems/subarray-sum-equals-k/) · 中等 · `灵神前缀和` — 前缀和 + 频次统计；纯 C 考场无 uthash，练手写开放寻址哈希或先理解思路
- [ ] **#177** [LC 974. 和可被 K 整除的子数组](https://leetcode.cn/problems/subarray-sums-divisible-by-k/) · 中等 · `灵神前缀和` — 同余余数数组 ((s%k)+k)%k
- [ ] **#178** [LC 523. 连续的子数组和](https://leetcode.cn/problems/continuous-subarray-sum/) · 中等 · `灵神前缀和` — 同余 + 间隔 >=2
- [ ] **#179** [LC 525. 连续数组](https://leetcode.cn/problems/contiguous-array/) · 中等 · `前缀和` — 0 当 -1 求和为 0 最长子数组
- [ ] **#180** [LC 1248. 统计「优美子数组」](https://leetcode.cn/problems/count-number-of-nice-subarrays/) · 中等 · `前缀和/滑窗` — 奇数计数前缀数组直接 O(n)
- [ ] **#181** [洛谷 P1719 最大加权矩形](https://www.luogu.com.cn/problem/P1719) · 普及/提高 - · `洛谷前缀和` — 二维前缀和枚举上下界

#### P1.2 · 滑动窗口（定长 + 不定长，灵神精选）（33 题）

按灵神「入窗 → 更新 → 出窗」三步法统一写，纯 C 极少越界。

- [ ] **#182** [LC 643. 子数组最大平均数 I](https://leetcode.cn/problems/maximum-average-subarray-i/) · 简单 · `灵神滑窗` — 先求最大整数和再除 k
- [ ] **#183** [LC 2379. 得到 K 个黑块的最少涂色次数](https://leetcode.cn/problems/minimum-recolors-to-get-k-consecutive-black-blocks/) · 简单 · `灵神滑窗` — 窗口内最小 W 个数
- [ ] **#184** [LC 1652. 拆炸弹](https://leetcode.cn/problems/defuse-the-bomb/) · 简单 · `灵神滑窗` — 环形取模定长窗口
- [ ] **#185** [LC 3090. 每个字符最多出现两次的最长子字符串](https://leetcode.cn/problems/maximum-length-substring-with-two-occurrences/) · 简单 · `灵神滑窗` — 26 桶限制 <=2
- [ ] **#186** [LC 1456. 定长子串中元音的最大数目](https://leetcode.cn/problems/maximum-number-of-vowels-in-a-substring-of-given-length/) · 中等 · `灵神滑窗` — 定长滑窗入门第一题
- [ ] **#187** [LC 1343. 大小为 K 且平均值大于等于阈值的子数组数目](https://leetcode.cn/problems/number-of-sub-arrays-of-size-k-and-average-greater-than-or-equal-to-threshold/) · 中等 · `灵神滑窗` — 转成窗口和 >= k*threshold
- [ ] **#188** [LC 2090. 半径为 k 的子数组平均值](https://leetcode.cn/problems/k-radius-subarray-averages/) · 中等 · `灵神滑窗` — 窗口长 2k+1，用 long long
- [ ] **#189** [LC 1052. 爱生气的书店老板](https://leetcode.cn/problems/grumpy-bookstore-owner/) · 中等 · `灵神滑窗` — 基础收益 + 滑窗最大挽回
- [ ] **#190** [LC 1423. 可获得的最大点数](https://leetcode.cn/problems/maximum-points-you-can-obtain-from-cards/) · 中等 · `灵神滑窗` — 正难则反：中间 n-k 最小和
- [ ] **#191** [LC 438. 找到字符串中所有字母异位词](https://leetcode.cn/problems/find-all-anagrams-in-a-string/) · 中等 · `随想录/灵神` — 26 桶定长滑窗比较
- [ ] **#192** [LC 567. 字符串的排列](https://leetcode.cn/problems/permutation-in-string/) · 中等 · `灵神滑窗` — 26 桶维护 diff==0
- [ ] **#193** [LC 2461. 长度为 K 子数组中的最大和](https://leetcode.cn/problems/maximum-sum-of-distinct-subarrays-with-length-k/) · 中等 · `灵神滑窗` — 值域 1e5 计数数组 + distinct
- [ ] **#194** [LC 2841. 几乎唯一子数组的最大和](https://leetcode.cn/problems/maximum-sum-of-almost-unique-subarray/) · 中等 · `灵神滑窗` — 定长窗口不同元素 >=m
- [ ] **#195** [LC 2134. 最少交换次数来组合所有的 1 II](https://leetcode.cn/problems/minimum-swaps-to-group-all-1s-together-ii/) · 中等 · `灵神滑窗` — 环形定长窗口最少 0
- [ ] **#196** [LC 3. 无重复字符的最长子串](https://leetcode.cn/problems/longest-substring-without-repeating-characters/) · 中等 · `灵神滑窗` — 不定长滑窗最经典模板
- [ ] **#197** [LC 1493. 删掉一个元素以后全为 1 的最长子数组](https://leetcode.cn/problems/longest-subarray-of-1s-after-deleting-one-element/) · 中等 · `灵神滑窗` — 至多 1 个 0 的窗口长度 -1
- [ ] **#198** [LC 1004. 最大连续 1 的个数 III](https://leetcode.cn/problems/max-consecutive-ones-iii/) · 中等 · `灵神滑窗` — 至多 k 个 0 最长窗口
- [ ] **#199** [LC 424. 替换后的最长重复字符](https://leetcode.cn/problems/longest-repeating-character-replacement/) · 中等 · `灵神滑窗` — 窗口长 - maxCnt <= k
- [ ] **#200** [LC 904. 水果成篮](https://leetcode.cn/problems/fruit-into-baskets/) · 中等 · `随想录/灵神` — 至多 2 种水果，计数数组
- [ ] **#201** [LC 1695. 删除子数组的最大得分](https://leetcode.cn/problems/maximum-erasure-value/) · 中等 · `灵神滑窗` — 无重复子数组最大和
- [ ] **#202** [LC 2958. 最多 K 个重复元素的最长子数组](https://leetcode.cn/problems/length-of-longest-subarray-with-at-most-k-frequency/) · 中等 · `灵神滑窗` — 任意频次 <=k
- [ ] **#203** [LC 2024. 考试的最大困扰度](https://leetcode.cn/problems/maximize-the-confusion-of-an-exam/) · 中等 · `灵神滑窗` — 两次调用 1004 思路
- [ ] **#204** [LC 1658. 将 x 减到 0 的最小操作数](https://leetcode.cn/problems/minimum-operations-to-reduce-x-to-zero/) · 中等 · `灵神滑窗` — 正难则反：中间和为 sum-x 最长
- [ ] **#205** [LC 209. 长度最小的子数组](https://leetcode.cn/problems/minimum-size-subarray-sum/) · 中等 · `随想录/灵神` — 原 01-test 留空，补齐！
- [ ] **#206** [LC 2904. 最短且字典序最小的美丽子字符串](https://leetcode.cn/problems/shortest-and-lexicographically-smallest-beautiful-string/) · 中等 · `灵神滑窗` — 先最短再 strcmp 字典序
- [ ] **#207** [LC 1234. 替换子串得到平衡字符串](https://leetcode.cn/problems/replace-the-substring-for-balanced-string/) · 中等 · `灵神滑窗` — 窗口外各字符 <= n/4
- [ ] **#208** [LC 713. 乘积小于 K 的子数组](https://leetcode.cn/problems/subarray-product-less-than-k/) · 中等 · `灵神滑窗` — 每次 ans += r - l + 1
- [ ] **#209** [LC 2962. 统计最大元素出现至少 K 次的子数组](https://leetcode.cn/problems/count-subarrays-where-max-element-appears-at-least-k-times/) · 中等 · `灵神滑窗` — 出窗后累加 l
- [ ] **#210** [LC 930. 和相同的二元子数组](https://leetcode.cn/problems/binary-subarrays-with-sum/) · 中等 · `灵神滑窗` — atMost(g) - atMost(g-1)
- [ ] **#211** [LC 1358. 包含所有三种字符的子字符串数目](https://leetcode.cn/problems/number-of-substrings-containing-all-three-characters/) · 中等 · `灵神滑窗` — 合法时 ans += l
- [ ] **#212** [LC 2799. 统计完全子数组的数目](https://leetcode.cn/problems/count-complete-subarrays-in-an-array/) · 中等 · `滑窗巩固` — 不同元素等于总种类数
- [ ] **#213** [LC 76. 最小覆盖子串](https://leetcode.cn/problems/minimum-window-substring/) · 困难 · `随想录/灵神` — cnt[128] 维护欠债字符数
- [ ] **#214** [LC 2302. 统计得分小于 K 的子数组数目](https://leetcode.cn/problems/count-subarrays-with-score-less-than-k/) · 困难 · `灵神滑窗` — sum * len < k 注意 long long

#### P1.3 · 双指针、分组循环与原地修改进阶（25 题）

强化对撞指针、同向快慢指针、原地标记与双序列归并手感。

- [ ] **#215** [LC 905. 按奇偶排序数组](https://leetcode.cn/problems/sort-array-by-parity/) · 简单 · `双指针` — 对撞交换奇偶
- [ ] **#216** [LC 922. 按奇偶排序数组 II](https://leetcode.cn/problems/sort-array-by-parity-ii/) · 简单 · `双指针` — 偶下标找奇与奇下标找偶交换
- [ ] **#217** [LC 2824. 统计和小于目标的下标对数目](https://leetcode.cn/problems/count-pairs-whose-sum-is-less-than-target/) · 简单 · `灵神双指针` — 排序 + r-l 批量计数
- [ ] **#218** [LC 392. 判断子序列](https://leetcode.cn/problems/is-subsequence/) · 简单 · `随想录/双指针` — 双序列贪心匹配
- [ ] **#219** [LC 821. 字符的最短距离](https://leetcode.cn/problems/shortest-distance-to-a-character/) · 简单 · `双向扫描` — 从左到右再从右到左取 min
- [ ] **#220** [LC 228. 汇总区间](https://leetcode.cn/problems/summary-ranges/) · 简单 · `分组循环` — sprintf 格式化输出 a->b
- [ ] **#221** [LC 1089. 复写零](https://leetcode.cn/problems/duplicate-zeros/) · 简单 · `倒序双指针` — 先数截断位置再从右回写
- [ ] **#222** [LC 11. 盛最多水的容器](https://leetcode.cn/problems/container-with-most-water/) · 中等 · `灵神双指针` — 谁短移谁
- [ ] **#223** [LC 75. 颜色分类](https://leetcode.cn/problems/sort-colors/) · 中等 · `三指针` — 荷兰国旗三路划分
- [ ] **#224** [LC 881. 救生艇](https://leetcode.cn/problems/boats-to-save-people/) · 中等 · `双指针/贪心` — 排序后最轻搭最重
- [ ] **#225** [LC 1577. 数的平方等于两数乘积的方法数](https://leetcode.cn/problems/number-of-triplets-where-square-of-number-is-equal-to-product-of-two-numbers/) · 中等 · `双指针` — 排序 + long long 防溢出
- [ ] **#226** [LC 611. 有效三角形的个数](https://leetcode.cn/problems/valid-triangle-number/) · 中等 · `灵神双指针` — 排序固定最大边 c，a+b>c
- [ ] **#227** [LC 2563. 统计公平数对的数目](https://leetcode.cn/problems/count-the-number-of-fair-pairs/) · 中等 · `灵神双指针` — count(<=upper) - count(<lower)
- [ ] **#228** [LC 633. 平方数之和](https://leetcode.cn/problems/sum-of-square-numbers/) · 中等 · `双指针` — long long 防 i*i+j*j 溢出
- [ ] **#229** [LC 524. 通过删除字母匹配到字典里最长单词](https://leetcode.cn/problems/longest-word-in-dictionary-through-deleting/) · 中等 · `双指针` — 子序列判定 + 长度/字典序更新
- [ ] **#230** [LC 845. 数组中的最长山脉](https://leetcode.cn/problems/longest-mountain-in-array/) · 中等 · `分组/双指针` — 枚举山峰向两侧扩展
- [ ] **#231** [LC 1750. 删除字符串两端相同字符后的最短长度](https://leetcode.cn/problems/minimum-length-of-string-after-deleting-similar-ends/) · 中等 · `双指针` — 循环剥离两端相同字符
- [ ] **#232** [LC 2105. 给植物浇水 II](https://leetcode.cn/problems/watering-plants-ii/) · 中等 · `双指针模拟` — 注意相遇奇偶位置特判
- [ ] **#233** [LC 189. 轮转数组](https://leetcode.cn/problems/rotate-array/) · 中等 · `三次翻转` — k%=n 后整体、前 k、后 n-k 翻转
- [ ] **#234** [LC 31. 下一个排列](https://leetcode.cn/problems/next-permutation/) · 中等 · `双指针/经典` — 找升序拐点交换并翻转后缀
- [ ] **#235** [LC 556. 下一个更大元素 III](https://leetcode.cn/problems/next-greater-element-iii/) · 中等 · `数字版31` — 转字符串跑 31 再判 INT_MAX
- [ ] **#236** [LC 809. 情感丰富的文字](https://leetcode.cn/problems/expressive-words/) · 中等 · `分组双指针` — 对比两串连续相同字符段长度
- [ ] **#237** [LC 795. 区间子数组个数](https://leetcode.cn/problems/number-of-subarrays-with-bounded-maximum/) · 中等 · `双指针/计数` — count(<=R) - count(<=L-1)
- [ ] **#238** [LC 42. 接雨水](https://leetcode.cn/problems/trapping-rain-water/) · 困难 · `随想录/灵神` — 双指针 O(1) 或前后缀最大值
- [ ] **#239** [LC 41. 缺失的第一个正数](https://leetcode.cn/problems/first-missing-positive/) · 困难 · `原地哈希` — 值 x 换到下标 x-1

#### P1.4 · 二分查找与二分答案（30 题）

固定一种区间写法（闭区间 `[l, r]` 或开区间 `(l, r)`），含 `01-test` 已刷 5 题 + 洛谷 #111。

- [x] **#240** [LC 704. 二分查找](https://leetcode.cn/problems/binary-search/) · 简单 · `随想录/灵神` — 闭区间模板第一题
- [x] **#241** [LC 35. 搜索插入位置](https://leetcode.cn/problems/search-insert-position/) · 简单 · `随想录/灵神` — lower_bound 标准写法
- [x] **#242** [LC 69. x 的平方根](https://leetcode.cn/problems/sqrtx/) · 简单 · `随想录` — 改为二分版 + long long 防溢出
- [x] **#243** [LC 367. 有效的完全平方数](https://leetcode.cn/problems/valid-perfect-square/) · 简单 · `随想录` — 二分判定 mid*mid == num
- [ ] **#244** [LC 278. 第一个错误的版本](https://leetcode.cn/problems/first-bad-version/) · 简单 · `灵神二分` — 防溢出 mid = l + (r-l)/2
- [ ] **#245** [LC 744. 寻找比目标字母大的最小字母](https://leetcode.cn/problems/find-smallest-letter-greater-than-target/) · 简单 · `灵神二分` — upper_bound 环形取模
- [ ] **#246** [洛谷 P2249 查找](https://www.luogu.com.cn/problem/P2249) · 普及 - · `洛谷 #111` — lower_bound 返回首次出现下标
- [ ] **#247** [洛谷 P1102 A-B 数对](https://www.luogu.com.cn/problem/P1102) · 普及 - · `洛谷 #111` — 排序 + 二分上下界差
- [ ] **#248** [洛谷 P1873 砍树](https://www.luogu.com.cn/problem/P1873) · 普及 - · `洛谷 #111` — 二分锯片高度，注意 long long
- [ ] **#249** [洛谷 P2440 木材加工](https://www.luogu.com.cn/problem/P2440) · 普及 - · `洛谷 #111` — 最大化最小值二分
- [x] **#250** [LC 34. 在排序数组中查找元素的第一个和最后一个位置](https://leetcode.cn/problems/find-first-and-last-position-of-element-in-sorted-array/) · 中等 · `随想录/灵神` — 复用 lower_bound(target) 与 target+1
- [ ] **#251** [LC 162. 寻找峰值](https://leetcode.cn/problems/find-peak-element/) · 中等 · `灵神二分` — 比 nums[mid+1] 决定斜率
- [ ] **#252** [LC 852. 山脉数组的峰顶索引](https://leetcode.cn/problems/peak-index-in-a-mountain-array/) · 中等 · `灵神二分` — 同 162 二分上坡
- [ ] **#253** [LC 33. 搜索旋转排序数组](https://leetcode.cn/problems/search-in-rotated-sorted-array/) · 中等 · `灵神二分` — 先判哪半边有序再收缩
- [ ] **#254** [LC 81. 搜索旋转排序数组 II](https://leetcode.cn/problems/search-in-rotated-sorted-array-ii/) · 中等 · `灵神二分` — 遇三值相等收缩边界
- [ ] **#255** [LC 153. 寻找旋转排序数组中的最小值](https://leetcode.cn/problems/find-minimum-in-rotated-sorted-array/) · 中等 · `灵神二分` — 与末尾元素对比染红蓝
- [ ] **#256** [LC 74. 搜索二维矩阵](https://leetcode.cn/problems/search-a-2d-matrix/) · 中等 · `二分` — 拉直成一维二分 mid/n, mid%n
- [ ] **#257** [LC 240. 搜索二维矩阵 II](https://leetcode.cn/problems/search-a-2d-matrix-ii/) · 中等 · `Z 字查找` — 从右上角出发每次排除一行或一列
- [ ] **#258** [LC 540. 有序数组中的单一元素](https://leetcode.cn/problems/single-element-in-a-sorted-array/) · 中等 · `二分` — 成对下标奇偶性变化
- [ ] **#259** [LC 2300. 咒语和药水的成功对数](https://leetcode.cn/problems/successful-pairs-of-spells-and-potions/) · 中等 · `灵神二分` — 排序药水 + upper/lower ceil 除法
- [ ] **#260** [LC 1283. 使结果不超过阈值的最小除数](https://leetcode.cn/problems/find-the-smallest-divisor-given-a-threshold/) · 中等 · `灵神二分答案` — 二分答案入门模板
- [ ] **#261** [LC 2187. 完成旅途的最少时间](https://leetcode.cn/problems/minimum-time-to-complete-trips/) · 中等 · `灵神二分答案` — right 上界开 long long
- [ ] **#262** [LC 875. 爱吃香蕉的珂珂](https://leetcode.cn/problems/koko-eating-bananas/) · 中等 · `灵神二分答案` — 向上取整 (p-1)/k + 1
- [ ] **#263** [LC 1011. 在 D 天内送达包裹的能力](https://leetcode.cn/problems/capacity-to-ship-packages-within-d-days/) · 中等 · `灵神二分答案` — 下界 max(w)，上界 sum(w)
- [ ] **#264** [LC 1482. 制作 m 束花所需的最少天数](https://leetcode.cn/problems/minimum-number-of-days-to-make-m-bouquets/) · 中等 · `灵神二分答案` — 先判 (long long)m*k > n
- [ ] **#265** [LC 1552. 两球之间的磁力](https://leetcode.cn/problems/magnetic-force-between-two-balls/) · 中等 · `灵神二分答案` — 最大化最小值模板
- [ ] **#266** [LC 2560. 打家劫舍 IV](https://leetcode.cn/problems/house-robber-iv/) · 中等 · `灵神二分答案` — 二分金额上限 + 贪心 check
- [ ] **#267** [洛谷 P2678 跳石头](https://www.luogu.com.cn/problem/P2678) · 普及/提高 - · `洛谷 #111` — 最大化最短跳跃距离
- [ ] **#268** [LC 154. 寻找旋转排序数组中的最小值 II](https://leetcode.cn/problems/find-minimum-in-rotated-sorted-array-ii/) · 困难 · `灵神二分` — 相等时 r--
- [ ] **#269** [LC 410. 分割数组的最大值](https://leetcode.cn/problems/split-array-largest-sum/) · 困难 · `灵神二分答案` — 最小化最大值经典模板

#### P1.5 · 贪心策略与区间调度（34 题）

对标 25 年科软原题 `LC 435`；`qsort` 比较函数一律用 `(x > y) - (x < y)` 防减法溢出。

- [ ] **#270** [LC 455. 分发饼干](https://leetcode.cn/problems/assign-cookies/) · 简单 · `随想录` — 排序后小饼干喂小胃口
- [ ] **#271** [LC 860. 柠檬水找零](https://leetcode.cn/problems/lemonade-change/) · 简单 · `随想录` — 收到 20 优先找 10+5
- [ ] **#272** [LC 1005. K 次取反后最大化的数组和](https://leetcode.cn/problems/maximize-sum-of-array-after-k-negations/) · 简单 · `随想录` — 按绝对值降序翻转负数
- [ ] **#273** [LC 605. 种花问题](https://leetcode.cn/problems/can-place-flowers/) · 简单 · `贪心` — 连续三个 0 种中间
- [ ] **#274** [LC 1710. 卡车上的最大单元数](https://leetcode.cn/problems/maximum-units-on-a-truck/) · 简单 · `贪心` — 按每箱单元降序取
- [ ] **#275** [LC 121. 买卖股票的最佳时机](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock/) · 简单 · `随想录/灵神` — 维护历史最低价
- [ ] **#276** [洛谷 P2240 部分背包问题](https://www.luogu.com.cn/problem/P2240) · 普及 - · `洛谷 #110` — 按单价降序结构体排序
- [ ] **#277** [洛谷 P1223 排队接水](https://www.luogu.com.cn/problem/P1223) · 普及 - · `洛谷 #110` — 短任务优先，防 long long
- [ ] **#278** [洛谷 P1803 线段覆盖](https://www.luogu.com.cn/problem/P1803) · 普及 - · `洛谷 #110` — 经典按右端排序贪心
- [ ] **#279** [洛谷 P3817 小 A 的糖果](https://www.luogu.com.cn/problem/P3817) · 普及 - · `洛谷 #110` — 相邻超额从右侧扣
- [ ] **#280** [洛谷 P1208 混合牛奶](https://www.luogu.com.cn/problem/P1208) · 普及 - · `洛谷 #110` — 按单价升序购入
- [ ] **#281** [LC 122. 买卖股票的最佳时机 II](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-ii/) · 中等 · `随想录` — 所有正差价累加
- [ ] **#282** [LC 55. 跳跃游戏](https://leetcode.cn/problems/jump-game/) · 中等 · `随想录` — 实时维护最远覆盖 cover
- [ ] **#283** [LC 45. 跳跃游戏 II](https://leetcode.cn/problems/jump-game-ii/) · 中等 · `随想录` — 到达当前步边界时步数 +1
- [ ] **#284** [LC 134. 加油站](https://leetcode.cn/problems/gas-station/) · 中等 · `随想录` — 局部亏空则从 i+1 重置起点
- [ ] **#285** [LC 406. 根据身高重建队列](https://leetcode.cn/problems/queue-reconstruction-by-height/) · 中等 · `随想录` — 身高降序 k 升序，memmove 插入
- [ ] **#286** [LC 452. 用最少数量的箭引爆气球](https://leetcode.cn/problems/minimum-number-of-arrows-to-burst-balloons/) · 中等 · `随想录/灵神` — 按右端排序，比较防溢出！
- [ ] **#287** [LC 56. 合并区间](https://leetcode.cn/problems/merge-intervals/) · 中等 · `随想录/灵神` — 按左端排序，malloc 返回二维
- [ ] **#288** [LC 57. 插入区间](https://leetcode.cn/problems/insert-interval/) · 中等 · `灵神区间` — 三段式处理左/重/右
- [ ] **#289** [LC 763. 划分字母区间](https://leetcode.cn/problems/partition-labels/) · 中等 · `随想录/灵神` — 记录字符最后下标，达标切分
- [ ] **#290** [LC 986. 区间列表的交集](https://leetcode.cn/problems/interval-list-intersections/) · 中等 · `灵神区间` — 双指针求交后移右端较小者
- [ ] **#291** [LC 1288. 删除被覆盖区间](https://leetcode.cn/problems/remove-covered-intervals/) · 中等 · `灵神区间` — 左升右降排序，维护 maxR
- [ ] **#292** [LC 646. 最长数对链](https://leetcode.cn/problems/maximum-length-of-pair-chain/) · 中等 · `灵神区间` — 同 435 按右端排序贪心
- [ ] **#293** [LC 1024. 视频拼接](https://leetcode.cn/problems/video-stitching/) · 中等 · `灵神区间` — 跳跃游戏式最少区间覆盖
- [ ] **#294** [LC 738. 单调递增的数字](https://leetcode.cn/problems/monotone-increasing-digits/) · 中等 · `随想录` — 从右向左遇递减借位后全填 9
- [ ] **#295** [LC 376. 摆动序列](https://leetcode.cn/problems/wiggle-subsequence/) · 中等 · `随想录` — 统计波峰波谷转折次数
- [ ] **#296** [LC 402. 移掉 K 位数字](https://leetcode.cn/problems/remove-k-digits/) · 中等 · `贪心/单调栈` — 维护非递减字符栈去前导 0
- [ ] **#297** [LC 1833. 雪糕的最大数量](https://leetcode.cn/problems/maximum-ice-cream-bars/) · 中等 · `贪心` — 排序或计数从小到大买
- [ ] **#298** [LC 945. 使数组唯一的最小增量](https://leetcode.cn/problems/minimum-increment-to-make-array-unique/) · 中等 · `贪心` — 排序后保证 a[i] >= a[i-1]+1
- [ ] **#299** [LC 1481. 不同整数的最少数目](https://leetcode.cn/problems/least-number-of-unique-integers-after-k-removals/) · 中等 · `贪心/排序` — 按频次升序优先删最小频
- [ ] **#300** [LC 2207. 字符串中最多数目的子序列](https://leetcode.cn/problems/maximize-number-of-subsequences-in-a-string/) · 中等 · `贪心` — 首加 p[0] 或尾加 p[1] 二选一
- [ ] **#301** [LC 621. 任务调度器](https://leetcode.cn/problems/task-scheduler/) · 中等 · `贪心经典` — 桶公式 (maxCnt-1)*(n+1)+cntMax
- [ ] **#302** [LC 135. 分发糖果](https://leetcode.cn/problems/candy/) · 困难 · `随想录` — 左到右 + 右到左两次贪心
- [ ] **#303** [LC 1326. 灌溉花园的最少水龙头数目](https://leetcode.cn/problems/minimum-number-of-taps-to-open-to-water-a-garden/) · 困难 · `灵神区间` — 转成 [i-r, i+r] 跑跳跃游戏

#### P1.6 · 矩阵操作、模拟与高精度（23 题）

强化二维数组边界、方向数组与高精度加乘模板（已精简掉过于依赖 ACM 文本读取的题）。

- [ ] **#304** [LC 867. 转置矩阵](https://leetcode.cn/problems/transpose-matrix/) · 简单 · `矩阵/malloc` — 练二维 returnColumnSizes
- [ ] **#305** [LC 566. 重塑矩阵](https://leetcode.cn/problems/reshape-the-matrix/) · 简单 · `矩阵/malloc` — 一维编号 k 映射 (k/c, k%c)
- [ ] **#306** [LC 1260. 二维网格迁移](https://leetcode.cn/problems/shift-2d-grid/) · 简单 · `矩阵模拟` — 拉直取模后再映射
- [ ] **#307** [LC 1572. 矩阵对角线元素的和](https://leetcode.cn/problems/matrix-diagonal-sum/) · 简单 · `矩阵` — 奇数阶扣除中心重复
- [ ] **#308** [LC 1380. 矩阵中的幸运数](https://leetcode.cn/problems/lucky-numbers-in-a-matrix/) · 简单 · `矩阵` — 预处理行最小与列最大
- [ ] **#309** [LC 832. 翻转图像](https://leetcode.cn/problems/flipping-an-image/) · 简单 · `矩阵` — 行逆序 + 异或 1
- [ ] **#310** [LC 1886. 判断矩阵经轮转后是否一致](https://leetcode.cn/problems/determine-whether-matrix-can-be-obtained-by-rotation/) · 简单 · `矩阵` — 最多旋转 4 次比对
- [ ] **#311** [LC 118. 杨辉三角](https://leetcode.cn/problems/pascals-triangle/) · 简单 · `malloc 二维` — 练不等长 returnColumnSizes
- [ ] **#312** [LC 119. 杨辉三角 II](https://leetcode.cn/problems/pascals-triangle-ii/) · 简单 · `滚动数组` — 从右向左一维原地更新
- [ ] **#313** [LC 13. 罗马数字转整数](https://leetcode.cn/problems/roman-to-integer/) · 简单 · `模拟` — 左小右大则减去当前值
- [ ] **#314** [LC 657. 机器人能否返回原点](https://leetcode.cn/problems/robot-return-to-origin/) · 简单 · `模拟` — 统计 x/y 归零
- [ ] **#315** [洛谷 P2670 扫雷游戏](https://www.luogu.com.cn/problem/P2670) · 普及 - · `洛谷 #106` — 八方向数组模板题
- [ ] **#316** [洛谷 P1601 A+B Problem（高精）](https://www.luogu.com.cn/problem/P1601) · 普及 - · `洛谷 #106` — 纯 C 高精加模板
- [ ] **#317** [洛谷 P1303 A*B Problem（高精）](https://www.luogu.com.cn/problem/P1303) · 普及 - · `洛谷 #106` — 纯 C 高精乘模板
- [ ] **#318** [LC 59. 螺旋矩阵 II](https://leetcode.cn/problems/spiral-matrix-ii/) · 中等 · `随想录` — 四边界收缩法最稳
- [ ] **#319** [LC 54. 螺旋矩阵](https://leetcode.cn/problems/spiral-matrix/) · 中等 · `随想录` — 每圈更新 top/bottom/left/right
- [ ] **#320** [LC 48. 旋转图像](https://leetcode.cn/problems/rotate-image/) · 中等 · `矩阵技巧` — 先转置再每行翻转，顺时针 90°
- [ ] **#321** [LC 73. 矩阵置零](https://leetcode.cn/problems/set-matrix-zeroes/) · 中等 · `矩阵模拟` — 首行首列复用做标记
- [ ] **#322** [LC 289. 生命游戏](https://leetcode.cn/problems/game-of-life/) · 中等 · `矩阵模拟` — 用 2/-1 临时状态原地更新
- [ ] **#323** [LC 498. 对角线遍历](https://leetcode.cn/problems/diagonal-traverse/) · 中等 · `矩阵模拟` — 按 i+j 奇偶控制方向
- [ ] **#324** [LC 12. 整数转罗马数字](https://leetcode.cn/problems/integer-to-roman/) · 中等 · `模拟` — 13 档数值表从大到小减
- [ ] **#325** [LC 1041. 困于环中的机器人](https://leetcode.cn/problems/robot-bounded-in-circle/) · 中等 · `模拟` — 一轮后回原点或朝向非北
- [ ] **#326** [LC 874. 模拟行走机器人](https://leetcode.cn/problems/walking-robot-simulation/) · 中等 · `模拟` — 方向数组 + 障碍查找

### P2 · 拉分中坚（#327–#498，172 题）

覆盖链表、栈队列、二叉树/BST/Trie、回溯、网格图 DFS/BFS 与入门线性 DP；决定 60 分钟内第 3、第 4 题的上限。

#### P2.1 · 链表核心操作（24 题）

纯 C 链表铁律：统一用 `dummyHead` 虚拟头结点，释放或覆盖前先保存 `next`。

- [x] **#327** [LC 203. 移除链表元素](https://leetcode.cn/problems/remove-linked-list-elements/) · 简单 · `随想录` — dummyHead 删除模板
- [x] **#328** [LC 206. 反转链表](https://leetcode.cn/problems/reverse-linked-list/) · 简单 · `随想录` — 迭代三指针或头插法
- [x] **#329** [面试题 02.07. 链表相交](https://leetcode.cn/problems/intersection-of-two-linked-lists-lcci/) · 简单 · `随想录` — 对齐长度或走完换链
- [ ] **#330** [LC 141. 环形链表](https://leetcode.cn/problems/linked-list-cycle/) · 简单 · `灵神链表` — 快慢指针相遇判环
- [ ] **#331** [LC 876. 链表的中间结点](https://leetcode.cn/problems/middle-of-the-linked-list/) · 简单 · `灵神链表` — 快走二慢走一
- [ ] **#332** [LC 234. 回文链表](https://leetcode.cn/problems/palindrome-linked-list/) · 简单 · `灵神链表` — 找中点 + 反转后半 + 比对
- [ ] **#333** [LC 21. 合并两个有序链表](https://leetcode.cn/problems/merge-two-sorted-lists/) · 简单 · `灵神链表` — dummyHead 尾插
- [ ] **#334** [LC 83. 删除排序链表中的重复元素](https://leetcode.cn/problems/remove-duplicates-from-sorted-list/) · 简单 · `灵神链表` — 相同跳过 cur->next
- [ ] **#335** [LC 707. 设计链表](https://leetcode.cn/problems/design-linked-list/) · 中等 · `随想录` — 原 01-test 跳过，补齐手写结构体
- [ ] **#336** [LC 92. 反转链表 II](https://leetcode.cn/problems/reverse-linked-list-ii/) · 中等 · `灵神链表` — 定位 left 前驱后局部反转
- [ ] **#337** [LC 24. 两两交换链表中的节点](https://leetcode.cn/problems/swap-nodes-in-pairs/) · 中等 · `随想录` — dummyHead 每次调整三条指针
- [x] **#338** [LC 19. 删除链表的倒数第 N 个结点](https://leetcode.cn/problems/remove-nth-node-from-end-of-list/) · 中等 · `随想录` — 快慢指针间隔 n
- [x] **#339** [LC 142. 环形链表 II](https://leetcode.cn/problems/linked-list-cycle-ii/) · 中等 · `随想录` — 相遇后一指针回 head 同速
- [ ] **#340** [LC 2. 两数相加](https://leetcode.cn/problems/add-two-numbers/) · 中等 · `模拟/链表` — 维护进位 carry 尾插新节点
- [ ] **#341** [LC 82. 删除排序链表中的重复元素 II](https://leetcode.cn/problems/remove-duplicates-from-sorted-list-ii/) · 中等 · `灵神链表` — dummyHead 整段跳过
- [ ] **#342** [LC 61. 旋转链表](https://leetcode.cn/problems/rotate-list/) · 中等 · `链表` — 连成环后在 n - k%n 处断开
- [ ] **#343** [LC 86. 分隔链表](https://leetcode.cn/problems/partition-list/) · 中等 · `链表` — 维护 small/large 两条链表拼接
- [ ] **#344** [LC 143. 重排链表](https://leetcode.cn/problems/reorder-list/) · 中等 · `灵神链表` — 中点 + 反转 + 交替合并
- [ ] **#345** [LC 148. 排序链表](https://leetcode.cn/problems/sort-list/) · 中等 · `链表/归并` — 自顶向下归并排序 O(n log n)
- [ ] **#346** [LC 328. 奇偶链表](https://leetcode.cn/problems/odd-even-linked-list/) · 中等 · `链表` — 原地拆分奇偶再首尾相连
- [ ] **#347** [LC 138. 随机链表的复制](https://leetcode.cn/problems/copy-list-with-random-pointer/) · 中等 · `链表进阶` — 原地交错复制 O(1) 空间再拆分
- [ ] **#348** [LC 445. 两数相加 II](https://leetcode.cn/problems/add-two-numbers-ii/) · 中等 · `链表/栈` — 双链表反转后跑 LC 2 再反转
- [ ] **#349** [LC 25. K 个一组翻转链表](https://leetcode.cn/problems/reverse-nodes-in-k-group/) · 困难 · `灵神链表` — 先数长度 >=k 再反转接回
- [ ] **#350** [LC 23. 合并 K 个升序链表](https://leetcode.cn/problems/merge-k-sorted-lists/) · 困难 · `分治/归并` — 纯 C 分治两两合并最干净

#### P2.2 · 栈、队列与表达式/括号匹配（24 题）

纯 C 数组栈：`int stk[MAXN], top = 0;`；队列：`int q[MAXN], head = 0, tail = 0;`。

- [ ] **#351** [LC 20. 有效的括号](https://leetcode.cn/problems/valid-parentheses/) · 简单 · `随想录` — 数组模拟字符栈模板
- [ ] **#352** [LC 232. 用栈实现队列](https://leetcode.cn/problems/implement-queue-using-stacks/) · 简单 · `随想录` — 输入栈 + 输出栈均摊 O(1)
- [ ] **#353** [LC 225. 用队列实现栈](https://leetcode.cn/problems/implement-stack-using-queues/) · 简单 · `随想录` — 单队列尾部元素倒回
- [ ] **#354** [LC 682. 棒球比赛](https://leetcode.cn/problems/baseball-game/) · 简单 · `栈模拟` — 按指令维护得分栈
- [ ] **#355** [LC 933. 最近的请求次数](https://leetcode.cn/problems/number-of-recent-calls/) · 简单 · `队列` — 队头弹出 < t-3000
- [ ] **#356** [LC 2073. 买票需要的时间](https://leetcode.cn/problems/time-needed-to-buy-tickets/) · 简单 · `队列/数学` — 一次遍历算每人买票贡献
- [ ] **#357** [LC 155. 最小栈](https://leetcode.cn/problems/min-stack/) · 中等 · `栈设计` — 同步维护 min 数组栈
- [ ] **#358** [LC 150. 逆波兰表达式求值](https://leetcode.cn/problems/evaluate-reverse-polish-notation/) · 中等 · `随想录` — atoi/strtol + 注意操作数顺序
- [ ] **#359** [LC 227. 基本计算器 II](https://leetcode.cn/problems/basic-calculator-ii/) · 中等 · `表达式模拟` — 乘除即算，加减入栈最后求和
- [ ] **#360** [LC 71. 简化路径](https://leetcode.cn/problems/simplify-path/) · 中等 · `栈/字符串` — 按 / 拆分处理 . 与 ..
- [ ] **#361** [LC 946. 验证栈序列](https://leetcode.cn/problems/validate-stack-sequences/) · 中等 · `栈模拟` — 边压栈边循环弹栈顶
- [ ] **#362** [LC 856. 括号的分数](https://leetcode.cn/problems/score-of-parentheses/) · 中等 · `栈/深度` — 遇到 () 累加 1 << depth
- [ ] **#363** [LC 921. 使括号有效的最少添加](https://leetcode.cn/problems/minimum-add-to-make-parentheses-valid/) · 中等 · `计数模拟` — 统计失配左括号与右括号
- [ ] **#364** [LC 1249. 移除无效的括号](https://leetcode.cn/problems/minimum-remove-to-make-valid-parentheses/) · 中等 · `栈` — 存下标标记非法括号后重建
- [ ] **#365** [LC 678. 有效的括号字符串](https://leetcode.cn/problems/valid-parenthesis-string/) · 中等 · `贪心/范围` — 维护未匹配左括号 [lo, hi]
- [ ] **#366** [LC 1209. 删除字符串中的所有相邻重复项 II](https://leetcode.cn/problems/remove-all-adjacent-duplicates-in-string-ii/) · 中等 · `栈` — 字符栈 + 连续频次栈
- [ ] **#367** [LC 735. 小行星碰撞](https://leetcode.cn/problems/asteroid-collision/) · 中等 · `栈模拟` — 仅左正右负发生碰撞
- [ ] **#368** [LC 2390. 从字符串中移除星号](https://leetcode.cn/problems/removing-stars-from-a-string/) · 中等 · `栈` — 遇 * 退栈
- [ ] **#369** [LC 641. 设计循环双端队列](https://leetcode.cn/problems/design-circular-deque/) · 中等 · `队列设计` — 环形取模 (idx + cap) % cap
- [ ] **#370** [LC 622. 设计循环队列](https://leetcode.cn/problems/design-circular-queue/) · 中等 · `队列设计` — head/tail/count 最防错
- [ ] **#371** [LC 649. Dota2 参议院](https://leetcode.cn/problems/dota2-senate/) · 中等 · `双队列` — 存下标轮流比较 +n 入队
- [ ] **#372** [LC 950. 按递增顺序显示卡牌](https://leetcode.cn/problems/reveal-cards-in-increasing-order/) · 中等 · `队列模拟` — 逆向模拟或队列分配下标
- [ ] **#373** [LC 224. 基本计算器](https://leetcode.cn/problems/basic-calculator/) · 困难 · `表达式模拟` — 符号栈处理括号嵌套
- [ ] **#374** [LC 32. 最长有效括号](https://leetcode.cn/problems/longest-valid-parentheses/) · 困难 · `栈/DP` — 栈底垫 -1 计算长度差

#### P2.3 · 二叉树、BST 与 Trie（40 题）

递归传参优先，避免全局变量多用例污染；层序用静态指针队列；补齐 `LC 501`/`538`/`669` 与 `Trie`。

- [x] **#375** [LC 144. 二叉树的前序遍历](https://leetcode.cn/problems/binary-tree-preorder-traversal/) · 简单 · `随想录` — 递归模板，注意返回值大小
- [x] **#376** [LC 145. 二叉树的后序遍历](https://leetcode.cn/problems/binary-tree-postorder-traversal/) · 简单 · `随想录` — 递归模板
- [x] **#377** [LC 94. 二叉树的中序遍历](https://leetcode.cn/problems/binary-tree-inorder-traversal/) · 简单 · `随想录` — BST 中序即有序
- [ ] **#378** [LC 637. 二叉树的层平均值](https://leetcode.cn/problems/average-of-levels-in-binary-tree/) · 简单 · `随想录` — 每层求和用 double/long long
- [x] **#379** [LC 226. 翻转二叉树](https://leetcode.cn/problems/invert-binary-tree/) · 简单 · `随想录` — 先序或后序交换左右
- [x] **#380** [LC 101. 对称二叉树](https://leetcode.cn/problems/symmetric-tree/) · 简单 · `随想录` — 推荐纯返回值无全局变量写法
- [ ] **#381** [LC 100. 相同的树](https://leetcode.cn/problems/same-tree/) · 简单 · `灵神二叉树` — 对称二叉树的简化版
- [ ] **#382** [LC 572. 另一棵树的子树](https://leetcode.cn/problems/subtree-of-another-tree/) · 简单 · `灵神二叉树` — 双重递归调用 isSameTree
- [x] **#383** [LC 104. 二叉树的最大深度](https://leetcode.cn/problems/maximum-depth-of-binary-tree/) · 简单 · `随想录` — max(l, r) + 1
- [x] **#384** [LC 111. 二叉树的最小深度](https://leetcode.cn/problems/minimum-depth-of-binary-tree/) · 简单 · `随想录` — 注意单侧为空不算叶子
- [x] **#385** [LC 222. 完全二叉树的节点个数](https://leetcode.cn/problems/count-complete-tree-nodes/) · 简单 · `随想录` — 判满二叉树直接 1<<h - 1
- [x] **#386** [LC 110. 平衡二叉树](https://leetcode.cn/problems/balanced-binary-tree/) · 简单 · `随想录` — 后序返回 -1 表示已失衡
- [ ] **#387** [LC 543. 二叉树的直径](https://leetcode.cn/problems/diameter-of-binary-tree/) · 简单 · `灵神二叉树` — 后序维护 max(l + r)
- [ ] **#388** [LC 257. 二叉树的所有路径](https://leetcode.cn/problems/binary-tree-paths/) · 简单 · `随想录` — 路径数组回溯 + sprintf
- [ ] **#389** [LC 404. 左叶子之和](https://leetcode.cn/problems/sum-of-left-leaves/) · 简单 · `随想录` — 由父节点判断左子是否为叶
- [ ] **#390** [LC 112. 路径总和](https://leetcode.cn/problems/path-sum/) · 简单 · `随想录` — 注意负数节点，叶子才判定
- [ ] **#391** [LC 617. 合并二叉树](https://leetcode.cn/problems/merge-two-binary-trees/) · 简单 · `随想录` — 同步先序递归合并
- [ ] **#392** [LC 700. 二叉搜索树中的搜索](https://leetcode.cn/problems/search-in-a-binary-search-tree/) · 简单 · `随想录` — 利用有序性单边迭代
- [ ] **#393** [LC 530. 二叉搜索树的最小绝对差](https://leetcode.cn/problems/minimum-absolute-difference-in-bst/) · 简单 · `随想录` — 中序记录 pre 指针
- [ ] **#394** [LC 108. 将有序数组转换为二叉搜索树](https://leetcode.cn/problems/convert-sorted-array-to-binary-search-tree/) · 简单 · `随想录` — 取 mid 保证高度平衡
- [ ] **#395** [LC 501. 二叉搜索树中的众数](https://leetcode.cn/problems/find-mode-in-binary-search-tree/) · 简单 · `随想录` — BST 中序记录 pre 与 curCnt
- [ ] **#396** [LC 102. 二叉树的层序遍历](https://leetcode.cn/problems/binary-tree-level-order-traversal/) · 中等 · `随想录` — 补齐！静态队列 + returnColumnSizes
- [ ] **#397** [LC 107. 二叉树的层序遍历 II](https://leetcode.cn/problems/binary-tree-level-order-traversal-ii/) · 中等 · `随想录` — 层序结果首尾翻转
- [ ] **#398** [LC 103. 二叉树的锯齿形层序遍历](https://leetcode.cn/problems/binary-tree-zigzag-level-order-traversal/) · 中等 · `随想录` — 偶数层逆序写入
- [ ] **#399** [LC 199. 二叉树的右视图](https://leetcode.cn/problems/binary-tree-right-side-view/) · 中等 · `随想录` — 层序每层末节点或右优先 DFS
- [ ] **#400** [LC 515. 在每个树行中找最大值](https://leetcode.cn/problems/find-largest-value-in-each-tree-row/) · 中等 · `随想录` — 层序维护每层 INT_MIN 起步
- [ ] **#401** [LC 513. 找树左下角的值](https://leetcode.cn/problems/find-bottom-left-tree-value/) · 中等 · `随想录` — 层序每层首节点或最深先序
- [ ] **#402** [LC 113. 路径总和 II](https://leetcode.cn/problems/path-sum-ii/) · 中等 · `随想录` — DFS 回溯记录路径 copy
- [ ] **#403** [LC 129. 求根节点到叶节点数字之和](https://leetcode.cn/problems/sum-root-to-leaf-numbers/) · 中等 · `灵神二叉树` — 先序携带 cur*10+val
- [ ] **#404** [LC 106. 从中序与后序遍历序列构造二叉树](https://leetcode.cn/problems/construct-binary-tree-from-inorder-and-postorder-traversal/) · 中等 · `随想录` — 考研 408 经典必会
- [ ] **#405** [LC 105. 从前序与中序遍历序列构造二叉树](https://leetcode.cn/problems/construct-binary-tree-from-preorder-and-inorder-traversal/) · 中等 · `随想录` — 传指针偏移免复制数组
- [ ] **#406** [LC 654. 最大二叉树](https://leetcode.cn/problems/maximum-binary-tree/) · 中等 · `随想录` — 区间找最大值做根
- [ ] **#407** [LC 98. 验证二叉搜索树](https://leetcode.cn/problems/validate-binary-search-tree/) · 中等 · `随想录` — 开区间 (lo, hi) 用 LONG_MIN/MAX
- [ ] **#408** [LC 236. 二叉树的最近公共祖先](https://leetcode.cn/problems/lowest-common-ancestor-of-a-binary-tree/) · 中等 · `随想录` — 后序返回 p/q/root
- [ ] **#409** [LC 235. 二叉搜索树的最近公共祖先](https://leetcode.cn/problems/lowest-common-ancestor-of-a-binary-search-tree/) · 中等 · `随想录` — 值同侧单边走
- [ ] **#410** [LC 701. 二叉搜索树中的插入操作](https://leetcode.cn/problems/insert-into-a-binary-search-tree/) · 中等 · `随想录` — 空节点 malloc 新节点返回
- [ ] **#411** [LC 450. 删除二叉搜索树中的节点](https://leetcode.cn/problems/delete-node-in-a-bst/) · 中等 · `随想录` — 双子情况找右子树最小节点
- [ ] **#412** [LC 538. 把二叉搜索树转换为累加树](https://leetcode.cn/problems/convert-bst-to-greater-tree/) · 中等 · `随想录` — 反中序（右 - 根-左）累加
- [ ] **#413** [LC 669. 修剪二叉搜索树](https://leetcode.cn/problems/trim-a-binary-search-tree/) · 中等 · `随想录` — 递归砍掉越界整棵子树
- [ ] **#414** [LC 208. 实现 Trie (前缀树)](https://leetcode.cn/problems/implement-trie-prefix-tree/) · 中等 · `数据结构` — struct Trie { Trie* ch[26]; bool end; }

#### P2.4 · 递归、回溯、组合与排列（29 题）

模板：做选择 → 递归 → 撤销选择；含归位到末尾的 25 科软改编困难题 `LC 980`。

- [ ] **#415** [洛谷 P2241 统计方形（数据加强版）](https://www.luogu.com.cn/problem/P2241) · 普及 - · `洛谷 #108` — 原 01-test 留空，公式 O(n)
- [ ] **#416** [洛谷 P1036 选数](https://www.luogu.com.cn/problem/P1036) · 普及 - · `洛谷 #108/#112` — 组合枚举 + 质数判定
- [ ] **#417** [洛谷 P1157 组合的输出](https://www.luogu.com.cn/problem/P1157) · 普及 - · `洛谷 #108` — DFS 按字典序输出
- [ ] **#418** [洛谷 P1706 全排列问题](https://www.luogu.com.cn/problem/P1706) · 普及 - · `洛谷 #108` — DFS 全排列模板
- [ ] **#419** [洛谷 P1464 Function](https://www.luogu.com.cn/problem/P1464) · 普及 - · `洛谷 #109` — 记忆化递归标准模板
- [ ] **#420** [洛谷 P1928 外星密码](https://www.luogu.com.cn/problem/P1928) · 普及 - · `洛谷 #109` — 嵌套字符串递归解压
- [ ] **#421** [LC 77. 组合](https://leetcode.cn/problems/combinations/) · 中等 · `随想录` — 回溯 + 剪枝 i <= n-(k-len)+1
- [ ] **#422** [LC 216. 组合总和 III](https://leetcode.cn/problems/combination-sum-iii/) · 中等 · `随想录` — 长度 k 与目标和 n 双剪枝
- [ ] **#423** [LC 17. 电话号码的字母组合](https://leetcode.cn/problems/letter-combinations-of-a-phone-number/) · 中等 · `随想录` — 字符映射表 + 深度回溯
- [ ] **#424** [LC 39. 组合总和](https://leetcode.cn/problems/combination-sum/) · 中等 · `随想录` — 可重复选，下次传 i 不传 i+1
- [ ] **#425** [LC 40. 组合总和 II](https://leetcode.cn/problems/combination-sum-ii/) · 中等 · `随想录` — 排序 + 同层 i>start 跳过重复
- [ ] **#426** [LC 78. 子集](https://leetcode.cn/problems/subsets/) · 中等 · `随想录` — 每个节点都收集结果
- [ ] **#427** [LC 90. 子集 II](https://leetcode.cn/problems/subsets-ii/) · 中等 · `随想录` — 排序 + 同层去重
- [ ] **#428** [LC 491. 非递减子序列](https://leetcode.cn/problems/non-decreasing-subsequences/) · 中等 · `随想录` — 不可排序，本层 used[201] 去重
- [ ] **#429** [LC 46. 全排列](https://leetcode.cn/problems/permutations/) · 中等 · `随想录` — used[] 标记模板
- [ ] **#430** [LC 47. 全排列 II](https://leetcode.cn/problems/permutations-ii/) · 中等 · `随想录` — 排序 + !used[i-1] 树层去重
- [ ] **#431** [LC 131. 分割回文串](https://leetcode.cn/problems/palindrome-partitioning/) · 中等 · `随想录` — 预处理回文 DP 表提速
- [ ] **#432** [LC 93. 复原 IP 地址](https://leetcode.cn/problems/restore-ip-addresses/) · 中等 · `随想录` — 4 段、前导零、0~255 检查
- [ ] **#433** [LC 22. 括号生成](https://leetcode.cn/problems/generate-parentheses/) · 中等 · `灵神回溯` — left<n 可放左，right<left 可放右
- [ ] **#434** [LC 79. 单词搜索](https://leetcode.cn/problems/word-search/) · 中等 · `灵神回溯` — 网格 DFS 现场改 # 省 visited
- [ ] **#435** [LC 784. 字母大小写全排列](https://leetcode.cn/problems/letter-case-permutation/) · 中等 · `回溯` — 字母 ^32 翻转分支
- [ ] **#436** [LC 494. 目标和](https://leetcode.cn/problems/target-sum/) · 中等 · `随想录` — 先写 DFS 理解，后续转 01 背包
- [ ] **#437** [LC 1079. 活字印刷](https://leetcode.cn/problems/letter-tile-possibilities/) · 中等 · `回溯` — 26 字母频次数组天然去重
- [ ] **#438** [LC 698. 划分为 k 个相等的子集](https://leetcode.cn/problems/partition-to-k-equal-sum-subsets/) · 中等 · `回溯剪枝` — 降序排序 + 跳过相同桶
- [ ] **#439** [LC 306. 累加数](https://leetcode.cn/problems/additive-number/) · 中等 · `回溯/大数` — 枚举前两数位置 + 字符串相加验证
- [ ] **#440** [LC 51. N 皇后](https://leetcode.cn/problems/n-queens/) · 困难 · `随想录` — 列与双对角线布尔数组 O(1) 冲突
- [ ] **#441** [LC 52. N 皇后 II](https://leetcode.cn/problems/n-queens-ii/) · 困难 · `回溯` — 只需统计方案数，纯 C 极清爽
- [ ] **#442** [LC 37. 解数独](https://leetcode.cn/problems/sudoku-solver/) · 困难 · `随想录` — 行/列/九宫格状态位图剪枝
- [ ] **#443** [LC 980. 不同路径 III](https://leetcode.cn/problems/unique-paths-iii/) · 困难 · `25科软改编` — 25 科软改编方向：网格回溯覆盖所有可走格

#### P2.5 · 网格图 DFS/BFS 与连通块（28 题）

对标 22 年真题 `LC 200`；牢记四方向数组 `static const int dirs[4][2]`。

- [ ] **#444** [LC 463. 岛屿的周长](https://leetcode.cn/problems/island-perimeter/) · 简单 · `灵神网格` — 越界或遇水贡献 +1
- [ ] **#445** [LC 733. 图像渲染](https://leetcode.cn/problems/flood-fill/) · 简单 · `灵神网格` — Flood-Fill 基础，特判同色
- [ ] **#446** [洛谷 P1443 马的遍历](https://www.luogu.com.cn/problem/P1443) · 普及 - · `洛谷 #112` — 八跳 BFS 求最短步
- [ ] **#447** [洛谷 P1162 填涂颜色](https://www.luogu.com.cn/problem/P1162) · 普及 - · `洛谷 #112` — 外圈 BFS 标出闭合圈
- [ ] **#448** [洛谷 P1596 Lake Counting S](https://www.luogu.com.cn/problem/P1596) · 普及 - · `洛谷 #112` — 八方向连通块计数
- [ ] **#449** [洛谷 P1605 迷宫](https://www.luogu.com.cn/problem/P1605) · 普及 - · `洛谷 #112` — DFS 回溯路径方案数
- [ ] **#450** [洛谷 P1135 奇怪的电梯](https://www.luogu.com.cn/problem/P1135) · 普及 - · `洛谷 #112` — 一维 BFS 最少按键
- [ ] **#451** [LC 695. 岛屿的最大面积](https://leetcode.cn/problems/max-area-of-island/) · 中等 · `灵神网格` — DFS 返回连通块大小
- [ ] **#452** [LC 1020. 飞地的数量](https://leetcode.cn/problems/number-of-enclaves/) · 中等 · `灵神网格` — 从四条边出发淹掉靠边陆地
- [ ] **#453** [LC 1254. 统计封闭岛屿的数目](https://leetcode.cn/problems/number-of-closed-islands/) · 中等 · `灵神网格` — 同 1020，先淹边界再数内部
- [ ] **#454** [LC 130. 被围绕的区域](https://leetcode.cn/problems/surrounded-regions/) · 中等 · `灵神网格` — 边界 O 标 #，剩余 O 改 X
- [ ] **#455** [LC 417. 太平洋大西洋水流问题](https://leetcode.cn/problems/pacific-atlantic-water-flow/) · 中等 · `灵神网格` — 从海洋逆向高处 DFS 两次
- [ ] **#456** [LC 1905. 统计子岛屿](https://leetcode.cn/problems/count-sub-islands/) · 中等 · `灵神网格` — 遍历 grid2 时同步判 grid1
- [ ] **#457** [LC 2658. 网格图中鱼的最大数目](https://leetcode.cn/problems/maximum-number-of-fish-in-a-grid/) · 中等 · `灵神网格` — 带权连通块最大和
- [ ] **#458** [LC 1034. 边界着色](https://leetcode.cn/problems/coloring-a-border/) · 中等 · `灵神网格` — 只染连通块边界格，防误判
- [ ] **#459** [LC 994. 腐烂的橘子](https://leetcode.cn/problems/rotting-oranges/) · 中等 · `灵神网格` — 多源 BFS 层序扩散模板
- [ ] **#460** [LC 542. 01 矩阵](https://leetcode.cn/problems/01-matrix/) · 中等 · `灵神网格` — 所有 0 入队跑多源 BFS
- [ ] **#461** [LC 1162. 地图分析](https://leetcode.cn/problems/as-far-from-land-as-possible/) · 中等 · `灵神网格` — 多源 BFS 最远距离
- [ ] **#462** [LC 1091. 二进制矩阵中的最短路径](https://leetcode.cn/problems/shortest-path-in-binary-matrix/) · 中等 · `灵神网格` — 八方向 BFS 最短路
- [ ] **#463** [LC 1926. 迷宫中离入口最近的出口](https://leetcode.cn/problems/nearest-exit-from-entrance-in-maze/) · 中等 · `灵神网格` — 四方向 BFS 注意排除入口
- [ ] **#464** [LC 1765. 地图中的最高点](https://leetcode.cn/problems/map-of-highest-peak/) · 中等 · `灵神网格` — 同 542 多源 BFS 填高度
- [ ] **#465** [LC 934. 最短的桥](https://leetcode.cn/problems/shortest-bridge/) · 中等 · `灵神网格` — 先 DFS 标一岛再多源 BFS 找二岛
- [ ] **#466** [LC 279. 完全平方数](https://leetcode.cn/problems/perfect-squares/) · 中等 · `随想录/BFS` — 可 BFS 最短步或完全背包
- [ ] **#467** [LC 752. 打开转盘锁](https://leetcode.cn/problems/open-the-lock/) · 中等 · `BFS` — 4 位数字 10000 状态空间 BFS
- [ ] **#468** [洛谷 P1219 八皇后](https://www.luogu.com.cn/problem/P1219) · 普及 + · `洛谷 #112` — 经典 DFS + 对角线标记
- [ ] **#469** [洛谷 P2895 Meteor Shower S](https://www.luogu.com.cn/problem/P2895) · 普及/提高 - · `洛谷 #112` — 预处理最早坠落时间 + BFS
- [ ] **#470** [LC 827. 最大人工岛](https://leetcode.cn/problems/making-a-large-island/) · 困难 · `灵神网格` — 给岛屿编号记面积，枚举 0 合并
- [ ] **#471** [LC 127. 单词接龙](https://leetcode.cn/problems/word-ladder/) · 困难 · `随想录/BFS` — 逐位改字母找邻居 BFS

#### P2.6 · 动态规划基础：线性、路径、子数组与 LIS（27 题）

按随想录五部曲或灵神「记忆化 DFS → 递推」走一遍，注意边界与 `long long`。

- [ ] **#472** [LC 70. 爬楼梯](https://leetcode.cn/problems/climbing-stairs/) · 简单 · `随想录/灵神` — f[i] = f[i-1] + f[i-2]
- [ ] **#473** [LC 746. 使用最小花费爬楼梯](https://leetcode.cn/problems/min-cost-climbing-stairs/) · 简单 · `随想录/灵神` — 注意终点是 n
- [ ] **#474** [LC 1137. 第 N 个泰波那契数](https://leetcode.cn/problems/n-th-tribonacci-number/) · 简单 · `灵神DP` — 三项递推滚动变量
- [ ] **#475** [洛谷 P1255 数楼梯](https://www.luogu.com.cn/problem/P1255) · 普及 - · `洛谷 #109` — 斐波那契 + 高精度加法
- [ ] **#476** [洛谷 P1002 过河卒](https://www.luogu.com.cn/problem/P1002) · 普及 - · `洛谷 #109` — 二维递推避马控点，long long
- [ ] **#477** [洛谷 P1216 数字三角形](https://www.luogu.com.cn/problem/P1216) · 普及 - · `洛谷DP` — 经典自底向上 DP
- [ ] **#478** [LC 62. 不同路径](https://leetcode.cn/problems/unique-paths/) · 中等 · `随想录/灵神` — 二维路径基础
- [ ] **#479** [LC 63. 不同路径 II](https://leetcode.cn/problems/unique-paths-ii/) · 中等 · `随想录/灵神` — 障碍格 dp 清零
- [ ] **#480** [LC 64. 最小路径和](https://leetcode.cn/problems/minimum-path-sum/) · 中等 · `灵神DP` — 第一行第一列前缀初始化
- [ ] **#481** [LC 120. 三角形最小路径和](https://leetcode.cn/problems/triangle/) · 中等 · `灵神DP` — 自底向上原地压缩 O(n)
- [ ] **#482** [LC 931. 下降路径最小和](https://leetcode.cn/problems/minimum-falling-path-sum/) · 中等 · `灵神DP` — 三方向转移 + 边界保护
- [ ] **#483** [LC 343. 整数拆分](https://leetcode.cn/problems/integer-break/) · 中等 · `随想录` — j*(i-j) 与 j*dp[i-j]
- [ ] **#484** [LC 96. 不同的二叉搜索树](https://leetcode.cn/problems/unique-binary-search-trees/) · 中等 · `随想录` — 卡特兰数 DP 递推
- [ ] **#485** [LC 53. 最大子数组和](https://leetcode.cn/problems/maximum-subarray/) · 中等 · `随想录/灵神` — Kadane 模板 f=max(f+x, x)
- [ ] **#486** [LC 152. 乘积最大子数组](https://leetcode.cn/problems/maximum-product-subarray/) · 中等 · `线性DP` — 同时维护 max 与 min
- [ ] **#487** [LC 918. 环形子数组的最大和](https://leetcode.cn/problems/maximum-sum-circular-subarray/) · 中等 · `线性DP` — max(最大子数组，total-最小)
- [ ] **#488** [LC 1191. K 次串联后最大子数组之和](https://leetcode.cn/problems/k-concatenation-maximum-sub-array/) · 中等 · `灵神DP` — 分 k=1 与 k>=2，long long
- [ ] **#489** [LC 300. 最长递增子序列](https://leetcode.cn/problems/longest-increasing-subsequence/) · 中等 · `随想录/灵神` — O(n^2) DP + 贪心二分 O(nlogn)
- [ ] **#490** [LC 673. 最长递增子序列的个数](https://leetcode.cn/problems/number-of-longest-increasing-subsequence/) · 中等 · `线性DP` — 同时维护 len[] 和 cnt[]
- [ ] **#491** [LC 1626. 无矛盾的最佳球队](https://leetcode.cn/problems/best-team-with-no-conflicts/) · 中等 · `LIS变体` — 按分数年龄排序求最大和 LIS
- [ ] **#492** [LC 198. 打家劫舍](https://leetcode.cn/problems/house-robber/) · 中等 · `随想录/灵神` — 选或不选模板
- [ ] **#493** [LC 213. 打家劫舍 II](https://leetcode.cn/problems/house-robber-ii/) · 中等 · `随想录/灵神` — 拆 [0,n-2] 与 [1,n-1]
- [ ] **#494** [LC 740. 删除并获得点数](https://leetcode.cn/problems/delete-and-earn/) · 中等 · `灵神DP` — 值域求和后转打家劫舍
- [ ] **#495** [LC 91. 解码方法](https://leetcode.cn/problems/decode-ways/) · 中等 · `线性DP` — 注意前导 0 不可解
- [ ] **#496** [LC 221. 最大正方形](https://leetcode.cn/problems/maximal-square/) · 中等 · `二维DP` — min(上，左，左上) + 1
- [ ] **#497** [LC 1277. 统计全为 1 的正方形子矩阵](https://leetcode.cn/problems/count-square-submatrices-with-all-ones/) · 中等 · `二维DP` — 累加 221 的 `dp[i][j]`
- [ ] **#498** [LC 354. 俄罗斯套娃信封问题](https://leetcode.cn/problems/russian-doll-envelopes/) · 困难 · `LIS进阶` — w 升序 h 降序转一维 LIS

### P3 · 冲高分与防冷门（#499–#600，102 题）

攻克压轴题与可能出现的冷门考点：背包/状态机 DP、回文/区间 DP、单调栈/堆、并查集/拓扑/最短路、数论进阶与 `LC 1977`。

#### P3.1 · 背包 DP 与状态机 DP（26 题）

口诀：**0-1 背包内层倒序，完全背包内层正序；组合外物内包，排列外包内物**。

- [ ] **#499** [洛谷 P1048 采药](https://www.luogu.com.cn/problem/P1048) · 普及 - · `洛谷背包` — 0-1 背包标准模板
- [ ] **#500** [洛谷 P1616 疯狂的采药](https://www.luogu.com.cn/problem/P1616) · 普及 - · `洛谷背包` — 完全背包，long long 防爆
- [ ] **#501** [洛谷 P1049 装箱问题](https://www.luogu.com.cn/problem/P1049) · 普及 - · `洛谷背包` — 0-1 背包最小剩余空间
- [ ] **#502** [洛谷 P1060 开心的金明](https://www.luogu.com.cn/problem/P1060) · 普及 - · `洛谷背包` — 带权值 0-1 背包
- [ ] **#503** [LC 416. 分割等和子集](https://leetcode.cn/problems/partition-equal-subset-sum/) · 中等 · `随想录/灵神` — 0-1 背包可行性
- [ ] **#504** [LC 1049. 最后一块石头的重量 II](https://leetcode.cn/problems/last-stone-weight-ii/) · 中等 · `随想录` — 分两堆最小差转 0-1 背包
- [ ] **#505** [LC 474. 一和零](https://leetcode.cn/problems/ones-and-zeroes/) · 中等 · `随想录` — 二维费用 0-1 背包
- [ ] **#506** [LC 322. 零钱兑换](https://leetcode.cn/problems/coin-change/) · 中等 · `随想录/灵神` — 完全背包最少硬币，防 INT_MAX+1
- [ ] **#507** [LC 518. 零钱兑换 II](https://leetcode.cn/problems/coin-change-ii/) · 中等 · `随想录/灵神` — 完全背包组合数，防无意义溢出
- [ ] **#508** [LC 377. 组合总和 Ⅳ](https://leetcode.cn/problems/combination-sum-iv/) · 中等 · `随想录` — 完全背包排列数，用 unsigned int
- [ ] **#509** [LC 139. 单词拆分](https://leetcode.cn/problems/word-break/) · 中等 · `随想录` — 完全背包判定串可切分
- [ ] **#510** [LC 2915. 和为目标值的最长子序列的长度](https://leetcode.cn/problems/length-of-the-longest-subsequence-that-sums-to-target/) · 中等 · `灵神背包` — 0-1 背包求最长
- [ ] **#511** [LC 2787. 将一个数字表示成幂的和的方案数](https://leetcode.cn/problems/ways-to-express-an-integer-as-sum-of-powers/) · 中等 · `灵神背包` — 0-1 背包取模 1e9+7
- [ ] **#512** [LC 1155. 掷骰子等于目标和的方法数](https://leetcode.cn/problems/number-of-dice-rolls-with-target-sum/) · 中等 · `分组背包` — 递推取模
- [ ] **#513** [LC 309. 买卖股票的最佳时机含冷冻期](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-with-cooldown/) · 中等 · `随想录/灵神` — `f[i][0]` 从 `f[i-2][1]` 转移
- [ ] **#514** [LC 714. 买卖股票的最佳时机含手续费](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-with-transaction-fee/) · 中等 · `随想录/灵神` — 卖出或买入时扣 fee
- [ ] **#515** [LC 337. 打家劫舍 III](https://leetcode.cn/problems/house-robber-iii/) · 中等 · `随想录/树形DP` — 返回结构体 {rob, skip}
- [ ] **#516** [LC 1186. 删除一次得到子数组最大和](https://leetcode.cn/problems/maximum-subarray-sum-with-one-deletion/) · 中等 · `状态机DP` — 未删/已删双状态
- [ ] **#517** [LC 1911. 最大子序列交替和](https://leetcode.cn/problems/maximum-alternating-subsequence-sum/) · 中等 · `灵神状态机` — 奇数位/偶数位双状态
- [ ] **#518** [LC 2826. 将三个组排序](https://leetcode.cn/problems/sorting-three-groups/) · 中等 · `状态机/LIS` — 非递减 LIS 补集
- [ ] **#519** [LC 2140. 解决智力问题](https://leetcode.cn/problems/solving-questions-with-brainpower/) · 中等 · `灵神DP` — 倒序选或不选，long long
- [ ] **#520** [LC 983. 最低票价](https://leetcode.cn/problems/minimum-cost-for-tickets/) · 中等 · `线性DP` — 按天数 1/7/30 转移
- [ ] **#521** [LC 1027. 最长等差数列](https://leetcode.cn/problems/longest-arithmetic-subsequence/) · 中等 · `线性DP` — `dp[i][diff+500]` 偏移存差值
- [ ] **#522** [LC 879. 盈利计划](https://leetcode.cn/problems/profitable-schemes/) · 困难 · `二维0-1背包` — 至少 profit 压到 max(0, j-p)
- [ ] **#523** [LC 123. 买卖股票的最佳时机 III](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-iii/) · 困难 · `随想录/灵神` — 至多 2 笔交易 4 状态
- [ ] **#524** [LC 188. 买卖股票的最佳时机 IV](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-iv/) · 困难 · `随想录/灵神` — k 笔通用状态机

#### P3.2 · 子序列、编辑距离与回文/区间 DP（24 题）

归位 22 科软压轴 `LC 1312`，跟 `LC 516`（最长回文子序列）无缝衔接。

- [ ] **#525** [洛谷 P1775 石子合并（弱化版）](https://www.luogu.com.cn/problem/P1775) · 普及 - · `洛谷区间DP` — 链式区间 DP + 前缀和
- [ ] **#526** [LC 718. 最长重复子数组](https://leetcode.cn/problems/maximum-length-of-repeated-subarray/) · 中等 · `随想录` — 连续公共子数组二维 DP
- [ ] **#527** [LC 1143. 最长公共子序列](https://leetcode.cn/problems/longest-common-subsequence/) · 中等 · `随想录/灵神` — 双序列 LCS 模板
- [ ] **#528** [LC 1035. 不相交的线](https://leetcode.cn/problems/uncrossed-lines/) · 中等 · `随想录` — 与 1143 完全同构
- [ ] **#529** [LC 583. 两个字符串的删除操作](https://leetcode.cn/problems/delete-operation-for-two-strings/) · 中等 · `随想录` — m + n - 2*LCS
- [ ] **#530** [LC 72. 编辑距离](https://leetcode.cn/problems/edit-distance/) · 中等 · `随想录/灵神` — 增删改三转移经典模板
- [ ] **#531** [LC 712. 两个字符串的最小 ASCII 删除和](https://leetcode.cn/problems/minimum-ascii-delete-sum-for-two-strings/) · 中等 · `LCS变体` — 权重换成 ASCII 码
- [ ] **#532** [LC 97. 交错字符串](https://leetcode.cn/problems/interleaving-string/) · 中等 · `双序列DP` — `dp[i][j]` 匹配 `s3[i+j-1]`
- [ ] **#533** [LC 647. 回文子串](https://leetcode.cn/problems/palindromic-substrings/) · 中等 · `随想录` — 中心扩展 O(1) 空间
- [ ] **#534** [LC 5. 最长回文子串](https://leetcode.cn/problems/longest-palindromic-substring/) · 中等 · `经典必刷` — 中心扩展或二维 DP
- [ ] **#535** [LC 516. 最长回文子序列](https://leetcode.cn/problems/longest-palindromic-subsequence/) · 中等 · `随想录/灵神` — 区间 DP，1312 的直接前身
- [ ] **#536** [LC 375. 猜数字大小 II](https://leetcode.cn/problems/guess-number-higher-or-lower-ii/) · 中等 · `区间DP` — 极小化极大区间枚举
- [ ] **#537** [LC 1039. 多边形三角剖分的最低得分](https://leetcode.cn/problems/minimum-score-triangulation-of-polygon/) · 中等 · `灵神区间DP` — 经典区间枚举 k
- [ ] **#538** [LC 486. 预测赢家](https://leetcode.cn/problems/predict-the-winner/) · 中等 · `区间博弈DP` — 先手相对得分差
- [ ] **#539** [LC 877. 石子游戏](https://leetcode.cn/problems/stone-game/) · 中等 · `区间博弈DP` — 数学必胜或同 486
- [ ] **#540** [洛谷 P1880 石子合并](https://www.luogu.com.cn/problem/P1880) · 普及/提高 - · `洛谷区间DP` — 破环成链经典模板
- [ ] **#541** [洛谷 P1020 导弹拦截](https://www.luogu.com.cn/problem/P1020) · 普及/提高 - · `洛谷LIS` — Dilworth 定理 + 二分 LIS
- [ ] **#542** [LC 115. 不同的子序列](https://leetcode.cn/problems/distinct-subsequences/) · 困难 · `随想录` — unsigned long long 防中间溢出
- [ ] **#543** [LC 312. 戳气球](https://leetcode.cn/problems/burst-balloons/) · 困难 · `区间DP` — 开区间 (i,j) 枚举最后戳的 k
- [ ] **#544** [LC 1547. 切棍子的最小成本](https://leetcode.cn/problems/minimum-cost-to-cut-a-stick/) · 困难 · `灵神区间DP` — 端点加 0 与 n 后跑区间 DP
- [ ] **#545** [LC 1000. 合并石头的最低成本](https://leetcode.cn/problems/minimum-cost-to-merge-stones/) · 困难 · `区间DP` — 判 (n-1)%(k-1)==0
- [ ] **#546** [LC 132. 分割回文串 II](https://leetcode.cn/problems/palindrome-partitioning-ii/) · 困难 · `划分DP` — 预处理回文表 + 一维最少切割
- [ ] **#547** [LC 1278. 分割回文串 III](https://leetcode.cn/problems/palindrome-partitioning-iii/) · 困难 · `划分DP` — 预计算区间变回文代价
- [ ] **#548** [LC 1312. 让字符串成为回文串的最少插入次数](https://leetcode.cn/problems/minimum-insertion-steps-to-make-a-string-palindrome/) · 困难 · `22科软 · 灵神区间DP` — 22 科软原题方向：区间 DP 或 n - LPS（LC 516）

#### P3.3 · 单调栈、单调队列与堆 / TopK（20 题）

纯 C 手写小根堆/大根堆（`siftUp`/`siftDown`）约 20 行，够应付 TopK 与合并果子。

- [ ] **#549** [LC 496. 下一个更大元素 I](https://leetcode.cn/problems/next-greater-element-i/) · 简单 · `随想录/灵神` — 单调栈 + 映射表
- [ ] **#550** [LC 1475. 商品折扣后的最终价格](https://leetcode.cn/problems/final-prices-with-a-special-discount-in-a-shop/) · 简单 · `灵神单调栈` — 右侧首个 <= 元素
- [ ] **#551** [LC 1046. 最后一块石头的重量](https://leetcode.cn/problems/last-stone-weight/) · 简单 · `大根堆` — 手写大根堆模板入门题
- [ ] **#552** [LC 703. 数据流中的第 K 大元素](https://leetcode.cn/problems/kth-largest-element-in-a-stream/) · 简单 · `小根堆` — 维持容量 k 的小根堆
- [ ] **#553** [洛谷 P1090 合并果子](https://www.luogu.com.cn/problem/P1090) · 普及 - · `洛谷 #110` — 哈夫曼小根堆模板，long long
- [ ] **#554** [LC 739. 每日温度](https://leetcode.cn/problems/daily-temperatures/) · 中等 · `随想录/灵神` — 单调栈下标存栈模板
- [ ] **#555** [LC 503. 下一个更大元素 II](https://leetcode.cn/problems/next-greater-element-ii/) · 中等 · `随想录/灵神` — 循环数组遍历 0..2n-1
- [ ] **#556** [LC 901. 股票价格跨度](https://leetcode.cn/problems/online-stock-span/) · 中等 · `灵神单调栈` — 维护 (price, span) 栈
- [ ] **#557** [LC 316. 去除重复字母](https://leetcode.cn/problems/remove-duplicate-letters/) · 中等 · `灵神单调栈` — 最小字典序 + 剩余次数判断
- [ ] **#558** [LC 1081. 不同字符的最小子序列](https://leetcode.cn/problems/smallest-subsequence-of-distinct-characters/) · 中等 · `灵神单调栈` — 与 316 完全同题
- [ ] **#559** [LC 962. 最大宽度坡](https://leetcode.cn/problems/maximum-width-ramp/) · 中等 · `单调栈` — 递减候选栈 + 倒序弹
- [ ] **#560** [LC 1124. 表现良好的最长时间段](https://leetcode.cn/problems/longest-well-performing-interval/) · 中等 · `前缀+单调栈` — 8 小时以上记 +1 否则 -1
- [ ] **#561** [LC 1438. 绝对差不超过限制的最长连续子数组](https://leetcode.cn/problems/longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit/) · 中等 · `双单调队列` — 同时维护窗内 max 与 min
- [ ] **#562** [LC 215. 数组中的第 K 个最大元素](https://leetcode.cn/problems/kth-largest-element-in-an-array/) · 中等 · `堆/快速选择` — 快速选择或手写小根堆
- [ ] **#563** [LC 347. 前 K 个高频元素](https://leetcode.cn/problems/top-k-frequent-elements/) · 中等 · `随想录` — 排序统计频次再按频次排
- [ ] **#564** [LC 692. 前 K 个高频单词](https://leetcode.cn/problems/top-k-frequent-words/) · 中等 · `排序/堆` — 频次降序 + strcmp 字典升序
- [ ] **#565** [LC 373. 查找和最小的 K 对数字](https://leetcode.cn/problems/find-k-pairs-with-smallest-sums/) · 中等 · `小根堆` — 多路归并堆
- [ ] **#566** [LC 84. 柱状图中最大的矩形](https://leetcode.cn/problems/largest-rectangle-in-histogram/) · 困难 · `随想录/灵神` — 单调递增栈求左右边界
- [ ] **#567** [LC 85. 最大矩形](https://leetcode.cn/problems/maximal-rectangle/) · 困难 · `单调栈` — 逐行累高转 84
- [ ] **#568** [LC 239. 滑动窗口最大值](https://leetcode.cn/problems/sliding-window-maximum/) · 困难 · `随想录/灵神` — 数组模拟双端单调队列

#### P3.4 · 图论基础：并查集、拓扑排序、最短路与 MST（20 题）

科软图论占比偏低，但并查集、Kahn 拓扑与朴素 `O(n^2)` Dijkstra 三套模板务必兜底。

- [ ] **#569** [LC 1971. 寻找图中是否存在路径](https://leetcode.cn/problems/find-if-path-exists-in-graph/) · 简单 · `灵神并查集` — 并查集模板最简题
- [ ] **#570** [LC 997. 找到小镇的法官](https://leetcode.cn/problems/find-the-town-judge/) · 简单 · `出入度` — 入度 n-1 且出度 0
- [ ] **#571** [LC 547. 省份数量](https://leetcode.cn/problems/number-of-provinces/) · 中等 · `灵神图论` — 并查集或邻接矩阵 DFS
- [ ] **#572** [LC 684. 冗余连接](https://leetcode.cn/problems/redundant-connection/) · 中等 · `灵神并查集` — 合并前同根即为环边
- [ ] **#573** [LC 990. 等式方程的可满足性](https://leetcode.cn/problems/satisfiability-of-equality-equations/) · 中等 · `并查集` — 先并 == 再验 !=
- [ ] **#574** [LC 721. 账户合并](https://leetcode.cn/problems/accounts-merge/) · 中等 · `并查集` — 连通分量合并
- [ ] **#575** [LC 1319. 连通网络的操作次数](https://leetcode.cn/problems/number-of-operations-to-make-network-connected/) · 中等 · `并查集` — 边数 >= n-1 时需 连通块 -1
- [ ] **#576** [LC 207. 课程表](https://leetcode.cn/problems/course-schedule/) · 中等 · `灵神拓扑` — Kahn 入度队列判 DAG
- [ ] **#577** [LC 210. 课程表 II](https://leetcode.cn/problems/course-schedule-ii/) · 中等 · `灵神拓扑` — 输出拓扑排序序列
- [ ] **#578** [LC 802. 找到最终的安全状态](https://leetcode.cn/problems/find-eventual-safe-states/) · 中等 · `反图拓扑` — 反向建图跑 Kahn
- [ ] **#579** [LC 797. 所有可能的路径](https://leetcode.cn/problems/all-paths-from-source-to-target/) · 中等 · `图DFS` — DAG 无需 visited
- [ ] **#580** [LC 841. 钥匙和房间](https://leetcode.cn/problems/keys-and-rooms/) · 中等 · `图DFS/BFS` — 可达节点总数 == n
- [ ] **#581** [LC 785. 判断二分图](https://leetcode.cn/problems/is-graph-bipartite/) · 中等 · `染色DFS/BFS` — 0/1/-1 黑白染色
- [ ] **#582** [LC 886. 可能的二分法](https://leetcode.cn/problems/possible-bipartition/) · 中等 · `染色DFS/BFS` — 建仇敌无向图判二分
- [ ] **#583** [LC 743. 网络延迟时间](https://leetcode.cn/problems/network-delay-time/) · 中等 · `灵神最短路` — 朴素 Dijkstra O(n^2) 纯 C 超好写
- [ ] **#584** [LC 1514. 概率最大的路径](https://leetcode.cn/problems/path-with-maximum-probability/) · 中等 · `最短路变体` — 邻接表/SPFA 最大积
- [ ] **#585** [LC 787. K 站中转内最便宜的航班](https://leetcode.cn/problems/cheapest-flights-within-k-stops/) · 中等 · `Bellman-Ford` — 备份数组松弛 k+1 轮
- [ ] **#586** [LC 1631. 最小体力消耗路径](https://leetcode.cn/problems/path-with-minimum-effort/) · 中等 · `二分+BFS/最短路` — 二分答案 + BFS 极稳
- [ ] **#587** [LC 1334. 阈值距离内邻居最少的城市](https://leetcode.cn/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/) · 中等 · `Floyd` — 三重循环 Floyd 模板题
- [ ] **#588** [LC 1584. 连接所有点的最小费用](https://leetcode.cn/problems/min-cost-to-connect-all-points/) · 中等 · `MST/Prim` — 稠密图 Prim O(n^2) 最省心

#### P3.5 · 数论进阶、博弈、思维与压轴综合（12 题）

收尾压轴层；`LC 1977` 难度极高，优先理解思路与暴力保分写法。

- [ ] **#589** [LC 292. Nim 游戏](https://leetcode.cn/problems/nim-game/) · 简单 · `博弈论` — n % 4 != 0 必胜
- [ ] **#590** [LC 1025. 除数博弈](https://leetcode.cn/problems/divisor-game/) · 简单 · `博弈论` — 偶数必胜
- [ ] **#591** [LC 628. 三个数的最大乘积](https://leetcode.cn/problems/maximum-product-of-three-numbers/) · 简单 · `思维` — max(三最大积，两最小*最大)
- [ ] **#592** [LC 372. 超级次方](https://leetcode.cn/problems/super-pow/) · 中等 · `灵神数学` — 逐位快速幂 + 模 1337
- [ ] **#593** [LC 319. 灯泡开关](https://leetcode.cn/problems/bulb-switcher/) · 中等 · `数学思维` — 只有完全平方数被按奇数次
- [ ] **#594** [LC 172. 阶乘后的零](https://leetcode.cn/problems/factorial-trailing-zeroes/) · 中等 · `数学` — 统计因子 5 的个数
- [ ] **#595** [LC 400. 第 N 位数字](https://leetcode.cn/problems/nth-digit/) · 中等 · `数位数学` — 先定位位数段再取字符，long long
- [ ] **#596** [LC 166. 分数到小数](https://leetcode.cn/problems/fraction-to-recurring-decimal/) · 中等 · `数学模拟` — 余数判循环节，强转 long long
- [ ] **#597** [LC 384. 打乱数组](https://leetcode.cn/problems/shuffle-an-array/) · 中等 · `随机算法` — Fisher-Yates 洗牌
- [ ] **#598** [LC 233. 数字 1 的个数](https://leetcode.cn/problems/number-of-digit-one/) · 困难 · `数位数学` — 按十进制位统计贡献
- [ ] **#599** [LC 273. 整数转换英文表示](https://leetcode.cn/problems/integer-to-english-words/) · 困难 · `大模拟` — 每 3 位分段递归转英文
- [ ] **#600** [LC 1977. 划分数字的方案数](https://leetcode.cn/problems/number-of-ways-to-separate-numbers/) · 困难 · `24科软(相关)` — 24 科软相关压轴：LCP + 前缀和优化 DP，考场优先写暴力拿部分分

## 六、参考来源

- 科软历年考情与踩坑复盘：N 诺（NoobDream）、PGCode、Wolai 科软空间、力扣社区《科软机试题单》讨论帖。
- 算法题单：[代码随想录](https://programmercarl.com/)、[灵茶山艾府科学刷题总路线](https://leetcode.cn/circle/discuss/RvFUtj/)、[洛谷官方基础算法题单 #106–#112](https://www.luogu.com.cn/training/list)。
