---
title: 600 题刷题记录
published: 2026-12-27
description: "C/Python 算法 · 科软 600 题纯 C 刷题记录（按 P0 → P3 顺序）"
category: 算法
series: 算法
seriesOrder: 3.02
tags:
  - 算法
  - C 语言
  - 科软机试
track: 算法学习
subject: C/Python 算法
unlisted: true
draft: false
---

按 [前言与 600 题路线](../00-intro/) 顺序整理，格式同原 `01-c-basics`，直接把 C 代码与复盘写进对应题目的代码块即可。前期已完成题目的旧代码统一存档在 [01-test](../01-test/)。

## P0.1 · 2022–2026 科软真题锚点（简单 / 中等）（21 题）

### #001 [LC 509. 斐波那契数](https://leetcode.cn/problems/fibonacci-number/)

- **难度**：简单 ｜ **来源**：`22科软 · 随想录` ｜ **要点**：递推/DP 入门模板

```c
int fib(int n){
    if(n==0){
        return 0;
    }else if(n==1){
        return 1;
    }else{
        return fib(n-1)+fib(n-2);
    }
}
```

### #002 [LC 674. 最长连续递增序列](https://leetcode.cn/problems/longest-continuous-increasing-subsequence/)

- **难度**：简单 ｜ **来源**：`22科软 · 随想录` ｜ **要点**：一次遍历维护连续长度

```c
int max(int a, int b) { return a > b ? a : b; }

int findLengthOfLCIS(int* nums, int numsSize) {
    int max_length = 0;
    int curr_length = 1;

    for (int i = 0; i < numsSize - 1; i++) {
        if (nums[i] < nums[i + 1]) {
            curr_length += 1;
        } else {
            max_length = max(curr_length, max_length);
            curr_length = 1;
        }
    }

    max_length = max(curr_length, max_length);

    return max_length;
}
```

### #003 [LC 405. 数字转换为十六进制数](https://leetcode.cn/problems/convert-a-number-to-hexadecimal/)

- **难度**：简单 ｜ **来源**：`22/25科软 · 灵神` ｜ **要点**：unsigned int 转补码，每 4 位与 0xf

做了 17 分钟。基本有标注的题感觉才会很神秘哎，反正能做出来就好了。

有说写了几分钟的题才写的多，没的话就是几分钟干掉了。

```c
char* toHex(int num) {
    if (num == 0) {
        return "0";
    }

    unsigned int n = num;
    int arr[8];

    int k = 7;

    while (n != 0) {
        arr[k] = n % 16;
        n /= 16;
        k -= 1;
    }

    int cnt = 0;

    for (int i = 0; i < 8; i++) {
        if (arr[i] != 0) {
            cnt = 8 - i;
            break;
        }
    }

    // 复盘之下，发现可以用 hex 数组来映射，其余一致。
    char* ch = (char*)malloc(sizeof(char) * (cnt + 1));
    k = 0;
    for (int i = 8 - cnt; i < 8; i++, k++) {
        if (arr[i] == 10) {
            ch[k] = 'a';
        } else if (arr[i] == 11) {
            ch[k] = 'b';
        } else if (arr[i] == 12) {
            ch[k] = 'c';
        } else if (arr[i] == 13) {
            ch[k] = 'd';
        } else if (arr[i] == 14) {
            ch[k] = 'e';
        } else if (arr[i] == 15) {
            ch[k] = 'f';
        } else if (arr[i] == 0) {
            ch[k] = '0';
        } else if (arr[i] == 1) {
            ch[k] = '1';
        } else if (arr[i] == 2) {
            ch[k] = '2';
        } else if (arr[i] == 3) {
            ch[k] = '3';
        } else if (arr[i] == 4) {
            ch[k] = '4';
        } else if (arr[i] == 5) {
            ch[k] = '5';
        } else if (arr[i] == 6) {
            ch[k] = '6';
        } else if (arr[i] == 7) {
            ch[k] = '7';
        } else if (arr[i] == 8) {
            ch[k] = '8';
        } else if (arr[i] == 9) {
            ch[k] = '9';
        }
    }

    // 主要是这里卡住了。
    ch[k] = '\0';

    return ch;
}
```

### #004 [LC 191. 位 1 的个数](https://leetcode.cn/problems/number-of-1-bits/)

- **难度**：简单 ｜ **来源**：`23科软 · 灵神位运算` ｜ **要点**：n & (n - 1) 消去最低位 1

```c
int hammingWeight(int n) {
    int arr[32];
    int cnt=0;
    while(n!=0){
        if(n%2==1){
            cnt+=1;
        }
        n/=2;
    }
    return cnt;
}
```

### #005 [LC 896. 单调数列](https://leetcode.cn/problems/monotonic-array/)

- **难度**：简单 ｜ **来源**：`23科软` ｜ **要点**：双标志位一次遍历判增减

```c
bool isMonotonic(int* nums, int numsSize) {
    int flag1=1,flag2=1;
    for(int i=0;i<numsSize-1;i++){
        if(nums[i]>nums[i+1]){
            flag1=0;
            break;
        }
    }
    for(int i=0;i<numsSize-1;i++){
        if(nums[i]<nums[i+1]){
            flag2=0;
            break;
        }
    }
    return flag1||flag2;
}
```

### #006 [LC 345. 反转字符串中的元音字母](https://leetcode.cn/problems/reverse-vowels-of-a-string/)

- **难度**：简单 ｜ **来源**：`24科软` ｜ **要点**：双指针跳过非元音原地交换

```c
char* reverseVowels(char* s) {
    int n = 0;
    while (s[n] != '\0') {
        n += 1;
    }

    int left = 0;
    int right = n - 1;

    while (left < right) {
        while (left < right &&
               !(s[right] == 'a' || s[right] == 'e' || s[right] == 'i' ||
                 s[right] == 'o' || s[right] == 'u' || s[right] == 'A' ||
                 s[right] == 'E' || s[right] == 'I' || s[right] == 'O' ||
                 s[right] == 'U')) {
            right--;
        }

        while (left < right &&
               !(s[left] == 'a' || s[left] == 'e' || s[left] == 'i' ||
                 s[left] == 'o' || s[left] == 'u' || s[left] == 'A' ||
                 s[left] == 'E' || s[left] == 'I' || s[left] == 'O' ||
                 s[left] == 'U')) {
            left++;
        }

        char tmp = s[left];
        s[left] = s[right];
        s[right] = tmp;

        left++;
        right--;
    }
    return s;
}
```

### #007 [LC 1796. 字符串中第二大的数字](https://leetcode.cn/problems/second-largest-digit-in-a-string/)

- **难度**：简单 ｜ **来源**：`24科软` ｜ **要点**：维护 first/second 变量防重复

```c

```

### #008 [LC 1979. 找出数组的最大公约数](https://leetcode.cn/problems/find-greatest-common-divisor-of-array/)

- **难度**：简单 ｜ **来源**：`24科软 · 灵神数学` ｜ **要点**：求最值后欧几里得 gcd

```c

```

### #009 [LC 557. 反转字符串中的单词 III](https://leetcode.cn/problems/reverse-words-in-a-string-iii/)

- **难度**：简单 ｜ **来源**：`25科软改编` ｜ **要点**：按空格切分逐单词双指针翻转

```c

```

### #010 [LC 541. 反转字符串 II](https://leetcode.cn/problems/reverse-string-ii/)

- **难度**：简单 ｜ **来源**：`25科软改编 · 随想录` ｜ **要点**：步长 2k 分段翻转前 k 位

```c

```

### #011 [LC 504. 七进制数](https://leetcode.cn/problems/base-7/)

- **难度**：简单 ｜ **来源**：`25科软改编` ｜ **要点**：负数与 0 特判 + 除基取余逆序

```c

```

### #012 [LC 171. Excel 表列序号](https://leetcode.cn/problems/excel-sheet-column-number/)

- **难度**：简单 ｜ **来源**：`25科软改编` ｜ **要点**：26 进制转十进制，注意 long long

```c

```

### #013 [LC 168. Excel 表列名称](https://leetcode.cn/problems/excel-sheet-column-title/)

- **难度**：简单 ｜ **来源**：`25科软改编` ｜ **要点**：无 0 的 26 进制，每次先减 1

```c

```

### #014 [LC 200. 岛屿数量](https://leetcode.cn/problems/number-of-islands/)

- **难度**：中等 ｜ **来源**：`22科软 · 灵神网格` ｜ **要点**：网格 DFS/BFS 连通块模板

```c

```

### #015 [LC 581. 最短无序连续子数组](https://leetcode.cn/problems/shortest-unsorted-continuous-subarray/)

- **难度**：中等 ｜ **来源**：`23科软` ｜ **要点**：一次遍历维护左右前缀极值找边界

```c

```

### #016 [LC 670. 最大交换](https://leetcode.cn/problems/maximum-swap/)

- **难度**：中等 ｜ **来源**：`23科软` ｜ **要点**：贪心：记录每位最后位置，找右侧最大

```c

```

### #017 [LC 435. 无重叠区间](https://leetcode.cn/problems/non-overlapping-intervals/)

- **难度**：中等 ｜ **来源**：`25科软原题 · 随想录` ｜ **要点**：按右端点排序贪心，qsort 必熟

```c

```

### #018 [LC 151. 反转字符串中的单词](https://leetcode.cn/problems/reverse-words-in-a-string/)

- **难度**：中等 ｜ **来源**：`25科软改编 · 随想录` ｜ **要点**：去多余空格 + 整体翻转 + 单词翻转

```c

```

### #019 [LC 186. 反转字符串中的单词 II（会员）](https://leetcode.cn/problems/reverse-words-in-a-string-ii/)

- **难度**：中等 ｜ **来源**：`25科软改编` ｜ **要点**：Plus 锁题：无会员可本地练原地两次翻转

```c

```

### #020 [LC 1219. 黄金矿工](https://leetcode.cn/problems/path-with-maximum-gold/)

- **难度**：中等 ｜ **来源**：`25科软改编` ｜ **要点**：网格回溯 + 现场标记还原

```c

```

### #021 [LC 848. 字母移位](https://leetcode.cn/problems/shifting-letters/)

- **难度**：中等 ｜ **来源**：`26科软线索 · 灵神` ｜ **要点**：字母表循环位移 + 后缀和防溢出

```c

```

## P0.2 · 字符串操作、翻转、解析与排序（45 题）

### #022 [LC 344. 反转字符串](https://leetcode.cn/problems/reverse-string/)

- **难度**：简单 ｜ **来源**：`随想录` ｜ **要点**：双指针原地交换模板

```c

```

### #023 [LC 125. 验证回文串](https://leetcode.cn/problems/valid-palindrome/)

- **难度**：简单 ｜ **来源**：`灵神双指针` ｜ **要点**：isalnum + tolower 双指针

```c

```

### #024 [LC 680. 验证回文串 II](https://leetcode.cn/problems/valid-palindrome-ii/)

- **难度**：简单 ｜ **来源**：`灵神双指针` ｜ **要点**：至多删一字符，遇不同分两路

```c

```

### #025 [LC 28. 找出字符串中第一个匹配项的下标](https://leetcode.cn/problems/find-the-index-of-the-first-occurrence-in-a-string/)

- **难度**：简单 ｜ **来源**：`随想录` ｜ **要点**：暴力与 KMP 前缀表对比

```c

```

### #026 [LC 459. 重复的子字符串](https://leetcode.cn/problems/repeated-substring-pattern/)

- **难度**：简单 ｜ **来源**：`随想录` ｜ **要点**：枚举周期长度或 s+s 去头尾

```c

```

### #027 [LC 58. 最后一个单词的长度](https://leetcode.cn/problems/length-of-last-word/)

- **难度**：简单 ｜ **来源**：`基础高频` ｜ **要点**：倒序跳过末尾空格再计数

```c

```

### #028 [LC 14. 最长公共前缀](https://leetcode.cn/problems/longest-common-prefix/)

- **难度**：简单 ｜ **来源**：`基础高频` ｜ **要点**：纵向扫描逐列比对

```c

```

### #029 [LC 415. 字符串相加](https://leetcode.cn/problems/add-strings/)

- **难度**：简单 ｜ **来源**：`模拟/高精度` ｜ **要点**：纯 C 大数相加模板，malloc 反转

```c

```

### #030 [LC 67. 二进制求和](https://leetcode.cn/problems/add-binary/)

- **难度**：简单 ｜ **来源**：`模拟` ｜ **要点**：倒序逐位加与进位

```c

```

### #031 [LC 989. 数组形式的整数加法](https://leetcode.cn/problems/add-to-array-form-of-integer/)

- **难度**：简单 ｜ **来源**：`模拟` ｜ **要点**：低位对齐相加，处理剩余进位

```c

```

### #032 [LC 66. 加一](https://leetcode.cn/problems/plus-one/)

- **难度**：简单 ｜ **来源**：`模拟` ｜ **要点**：全 9 时多申请 1 格 returnSize

```c

```

### #033 [LC 917. 仅仅反转字母](https://leetcode.cn/problems/reverse-only-letters/)

- **难度**：简单 ｜ **来源**：`双指针` ｜ **要点**：isalpha 判断跳过非字母

```c

```

### #034 [LC 925. 长按键入](https://leetcode.cn/problems/long-pressed-name/)

- **难度**：简单 ｜ **来源**：`双指针` ｜ **要点**：同构连续段比对

```c

```

### #035 [LC 844. 比较含退格的字符串](https://leetcode.cn/problems/backspace-string-compare/)

- **难度**：简单 ｜ **来源**：`随想录` ｜ **要点**：倒序双指针 O(1) 空间跳过 #

```c

```

### #036 [LC 2129. 将标题首字母大写](https://leetcode.cn/problems/capitalize-the-title/)

- **难度**：简单 ｜ **来源**：`字符串模拟` ｜ **要点**：单词长度 <=2 全小写

```c

```

### #037 [LC 1544. 整理字符串](https://leetcode.cn/problems/make-the-string-great/)

- **难度**：简单 ｜ **来源**：`栈/字符串` ｜ **要点**：abs(a-b)==32 原地栈消除

```c

```

### #038 [LC 1047. 删除字符串中的所有相邻重复项](https://leetcode.cn/problems/remove-all-adjacent-duplicates-in-string/)

- **难度**：简单 ｜ **来源**：`随想录` ｜ **要点**：原地 char 数组当栈

```c

```

### #039 [LC 1021. 删除最外层的括号](https://leetcode.cn/problems/remove-outermost-parentheses/)

- **难度**：简单 ｜ **来源**：`计数模拟` ｜ **要点**：depth>0 保留，省去显式栈

```c

```

### #040 [LC 1614. 括号的最大嵌套深度](https://leetcode.cn/problems/maximum-nesting-depth-of-the-parentheses/)

- **难度**：简单 ｜ **来源**：`计数模拟` ｜ **要点**：维护当前左括号深度最大值

```c

```

### #041 [LC 1903. 字符串中的最大奇数](https://leetcode.cn/problems/largest-odd-number-in-string/)

- **难度**：简单 ｜ **来源**：`字符串贪心` ｜ **要点**：从右找首个奇数位截断

```c

```

### #042 [LC 1758. 生成交替二进制字符串的最少操作数](https://leetcode.cn/problems/minimum-changes-to-make-alternating-binary-string/)

- **难度**：简单 ｜ **来源**：`字符串模拟` ｜ **要点**：比较 0101 与 1010 两种目标

```c

```

### #043 [LC 1869. 哪种连续子字符串更长](https://leetcode.cn/problems/longer-contiguous-segments-of-ones-than-zeros/)

- **难度**：简单 ｜ **来源**：`分组循环` ｜ **要点**：分别求最长连续 1 与 0

```c

```

### #044 [LC 1446. 连续字符](https://leetcode.cn/problems/consecutive-characters/)

- **难度**：简单 ｜ **来源**：`分组循环` ｜ **要点**：最长相同字符连续段

```c

```

### #045 [LC 1957. 删除字符使字符串变好](https://leetcode.cn/problems/delete-characters-to-make-fancy-string/)

- **难度**：简单 ｜ **来源**：`模拟` ｜ **要点**：控制连续相同计数 < 3

```c

```

### #046 [LC 2264. 字符串中最大的 3 位相同数字](https://leetcode.cn/problems/largest-3-same-digit-number-in-string/)

- **难度**：简单 ｜ **来源**：`字符串` ｜ **要点**：枚举相邻三字符相等

```c

```

### #047 [LC 2000. 反转单词前缀](https://leetcode.cn/problems/reverse-prefix-of-word/)

- **难度**：简单 ｜ **来源**：`双指针` ｜ **要点**：找到目标字符位置后逆序前缀

```c

```

### #048 [LC 2108. 找出数组中的第一个回文字符串](https://leetcode.cn/problems/find-first-palindromic-string-in-the-array/)

- **难度**：简单 ｜ **来源**：`字符串` ｜ **要点**：封装 isPal 辅助函数

```c

```

### #049 [LC 1592. 重新排列单词间的空格](https://leetcode.cn/problems/rearrange-spaces-between-words/)

- **难度**：简单 ｜ **来源**：`格式模拟` ｜ **要点**：统计空格数与单词数再均匀分配

```c

```

### #050 [LC 482. 密钥格式化](https://leetcode.cn/problems/license-key-formatting/)

- **难度**：简单 ｜ **来源**：`格式模拟` ｜ **要点**：倒序去掉 - 每 k 位插一次再翻转

```c

```

### #051 [LC 819. 最常见的单词](https://leetcode.cn/problems/most-common-word/)

- **难度**：简单 ｜ **来源**：`字符串解析` ｜ **要点**：切词 + 转小写 + 禁用词过滤

```c

```

### #052 [LC 38. 外观数列](https://leetcode.cn/problems/count-and-say/)

- **难度**：中等 ｜ **来源**：`模拟` ｜ **要点**：分组循环统计连续字符

```c

```

### #053 [LC 43. 字符串相乘](https://leetcode.cn/problems/multiply-strings/)

- **难度**：中等 ｜ **来源**：`模拟/高精度` ｜ **要点**：竖式乘法 pos[i+j+1] 进位

```c

```

### #054 [LC 8. 字符串转换整数 (atoi)](https://leetcode.cn/problems/string-to-integer-atoi/)

- **难度**：中等 ｜ **来源**：`模拟/细节` ｜ **要点**：空格/符号/INT_MAX/INT_MIN 溢出

```c

```

### #055 [LC 6. Z 字形变换](https://leetcode.cn/problems/zigzag-conversion/)

- **难度**：中等 ｜ **来源**：`模拟` ｜ **要点**：行索引往返或按周期 2r-2 取值

```c

```

### #056 [LC 443. 压缩字符串](https://leetcode.cn/problems/string-compression/)

- **难度**：中等 ｜ **来源**：`双指针/模拟` ｜ **要点**：原地读/写指针 + 数字转字符

```c

```

### #057 [LC 394. 字符串解码](https://leetcode.cn/problems/decode-string/)

- **难度**：中等 ｜ **来源**：`栈/递归` ｜ **要点**：嵌套 k[str]，纯 C 手写栈练习

```c

```

### #058 [LC 468. 验证 IP 地址](https://leetcode.cn/problems/validate-ip-address/)

- **难度**：中等 ｜ **来源**：`字符串解析` ｜ **要点**：IPv4/IPv6 严格分隔符与前导零

```c

```

### #059 [LC 165. 比较版本号](https://leetcode.cn/problems/compare-version-numbers/)

- **难度**：中等 ｜ **来源**：`双指针解析` ｜ **要点**：逐段解析整数忽略前导零

```c

```

### #060 [LC 2825. 循环增长使字符串子序列等于另一个字符串](https://leetcode.cn/problems/make-string-a-subsequence-using-cyclic-increments/)

- **难度**：中等 ｜ **来源**：`双指针/循环` ｜ **要点**：循环 +1 判定 (a+1)%26

```c

```

### #061 [LC 686. 重复叠加字符串匹配](https://leetcode.cn/problems/repeated-string-match/)

- **难度**：中等 ｜ **来源**：`字符串匹配` ｜ **要点**：最多重复 ceil(b/a)+1 次

```c

```

### #062 [LC 791. 自定义字符串排序](https://leetcode.cn/problems/custom-sort-string/)

- **难度**：中等 ｜ **来源**：`计数排序` ｜ **要点**：cnt[26] 按 order 顺序输出再补余

```c

```

### #063 [LC 539. 最小时间差](https://leetcode.cn/problems/minimum-time-difference/)

- **难度**：中等 ｜ **来源**：`纯C排序` ｜ **要点**：转分钟数排序 + 首位跨午夜 1440

```c

```

### #064 [LC 833. 字符串中的查找与替换](https://leetcode.cn/problems/find-and-replace-in-string/)

- **难度**：中等 ｜ **来源**：`纯C模拟` ｜ **要点**：按索引排序或记录匹配映射重建

```c

```

### #065 [LC 937. 重新排列日志文件](https://leetcode.cn/problems/reorder-data-in-log-files/)

- **难度**：中等 ｜ **来源**：`纯C神题` ｜ **要点**：qsort 多规则 + 数字日志保序

```c

```

### #066 [LC 648. 单词替换](https://leetcode.cn/problems/replace-words/)

- **难度**：中等 ｜ **来源**：`Trie/字符串` ｜ **要点**：前缀匹配最短词根替换

```c

```

## P0.3 · 进制转换、数位处理与位运算（32 题）

### #067 [LC 231. 2 的幂](https://leetcode.cn/problems/power-of-two/)

- **难度**：简单 ｜ **来源**：`灵神位运算` ｜ **要点**：n > 0 && (n & (n - 1)) == 0

```c

```

### #068 [LC 342. 4 的幂](https://leetcode.cn/problems/power-of-four/)

- **难度**：简单 ｜ **来源**：`灵神位运算` ｜ **要点**：2 的幂且 n % 3 == 1 或掩码

```c

```

### #069 [LC 326. 3 的幂](https://leetcode.cn/problems/power-of-three/)

- **难度**：简单 ｜ **来源**：`数学` ｜ **要点**：循环除 3 或整除最大 3 次幂

```c

```

### #070 [LC 338. 比特位计数](https://leetcode.cn/problems/counting-bits/)

- **难度**：简单 ｜ **来源**：`灵神位运算` ｜ **要点**：dp[i] = dp[i & (i-1)] + 1

```c

```

### #071 [LC 1356. 根据数字二进制下 1 的数目排序](https://leetcode.cn/problems/sort-integers-by-the-number-of-1-bits/)

- **难度**：简单 ｜ **来源**：`灵神位运算` ｜ **要点**：qsort 多关键字排序模板

```c

```

### #072 [LC 190. 颠倒二进制位](https://leetcode.cn/problems/reverse-bits/)

- **难度**：简单 ｜ **来源**：`位运算` ｜ **要点**：uint32_t 循环 32 次移位拼接

```c

```

### #073 [LC 461. 汉明距离](https://leetcode.cn/problems/hamming-distance/)

- **难度**：简单 ｜ **来源**：`位运算` ｜ **要点**：异或后数 1 的个数

```c

```

### #074 [LC 136. 只出现一次的数字](https://leetcode.cn/problems/single-number/)

- **难度**：简单 ｜ **来源**：`灵神位运算` ｜ **要点**：全体异或消除成对元素

```c

```

### #075 [LC 268. 丢失的数字](https://leetcode.cn/problems/missing-number/)

- **难度**：简单 ｜ **来源**：`位运算/数学` ｜ **要点**：异或或求和防 int 溢出

```c

```

### #076 [LC 389. 找不同](https://leetcode.cn/problems/find-the-difference/)

- **难度**：简单 ｜ **来源**：`位运算/计数` ｜ **要点**：异或或 26 字母频次差

```c

```

### #077 [LC 476. 数字的补数](https://leetcode.cn/problems/number-complement/)

- **难度**：简单 ｜ **来源**：`位运算` ｜ **要点**：构造同位长全 1 掩码异或

```c

```

### #078 [LC 1009. 十进制整数的反码](https://leetcode.cn/problems/complement-of-base-10-integer/)

- **难度**：简单 ｜ **来源**：`位运算` ｜ **要点**：特判 n==0

```c

```

### #079 [LC 693. 交替位二进制数](https://leetcode.cn/problems/binary-number-with-alternating-bits/)

- **难度**：简单 ｜ **来源**：`位运算` ｜ **要点**：t = n^(n>>1)，判 t&(t+1)

```c

```

### #080 [LC 868. 二进制间距](https://leetcode.cn/problems/binary-gap/)

- **难度**：简单 ｜ **来源**：`位运算` ｜ **要点**：记录相邻 1 的比特位置差

```c

```

### #081 [LC 1342. 将数字变成 0 的操作次数](https://leetcode.cn/problems/number-of-steps-to-reduce-a-number-to-zero/)

- **难度**：简单 ｜ **来源**：`位运算模拟` ｜ **要点**：奇减偶右移

```c

```

### #082 [LC 2220. 转换数字的最少位翻转次数](https://leetcode.cn/problems/minimum-bit-flips-to-convert-number/)

- **难度**：简单 ｜ **来源**：`位运算` ｜ **要点**：popcount(start ^ goal)

```c

```

### #083 [LC 2595. 奇偶位数](https://leetcode.cn/problems/number-of-even-and-odd-bits/)

- **难度**：简单 ｜ **来源**：`位运算` ｜ **要点**：按位奇偶分别计数

```c

```

### #084 [LC 2917. 找出数组中的 K-or 值](https://leetcode.cn/problems/find-the-k-or-of-an-array/)

- **难度**：简单 ｜ **来源**：`灵神拆位` ｜ **要点**：逐位统计 >=k 置 1

```c

```

### #085 [LC 9. 回文数](https://leetcode.cn/problems/palindrome-number/)

- **难度**：简单 ｜ **来源**：`数位` ｜ **要点**：反转后半段防溢出

```c

```

### #086 [LC 258. 各位相加](https://leetcode.cn/problems/add-digits/)

- **难度**：简单 ｜ **来源**：`数位/数学` ｜ **要点**：循环拆位或数根公式

```c

```

### #087 [LC 263. 丑数](https://leetcode.cn/problems/ugly-number/)

- **难度**：简单 ｜ **来源**：`数学` ｜ **要点**：不断除以 2/3/5 判断是否为 1

```c

```

### #088 [LC 202. 快乐数](https://leetcode.cn/problems/happy-number/)

- **难度**：简单 ｜ **来源**：`随想录` ｜ **要点**：快慢指针判平方和循环

```c

```

### #089 [LC 1281. 整数的各位积和之差](https://leetcode.cn/problems/subtract-the-product-and-sum-of-digits-of-an-integer/)

- **难度**：简单 ｜ **来源**：`数位` ｜ **要点**：拆位累乘累加

```c

```

### #090 [LC 1837. K 进制表示下的各位数字总和](https://leetcode.cn/problems/sum-of-digits-in-base-k/)

- **难度**：简单 ｜ **来源**：`进制转换` ｜ **要点**：除 k 取余累加

```c

```

### #091 [LC 2180. 统计各位数字之和为偶数的整数个数](https://leetcode.cn/problems/count-integers-with-even-digit-sum/)

- **难度**：简单 ｜ **来源**：`数位` ｜ **要点**：封装 digitSum 枚举

```c

```

### #092 [LC 477. 汉明距离总和](https://leetcode.cn/problems/total-hamming-distance/)

- **难度**：中等 ｜ **来源**：`灵神拆位` ｜ **要点**：按位统计 0 和 1 乘积防溢出

```c

```

### #093 [LC 137. 只出现一次的数字 II](https://leetcode.cn/problems/single-number-ii/)

- **难度**：中等 ｜ **来源**：`灵神拆位` ｜ **要点**：32 位逐位累加对 3 取模

```c

```

### #094 [LC 260. 只出现一次的数字 III](https://leetcode.cn/problems/single-number-iii/)

- **难度**：中等 ｜ **来源**：`灵神位运算` ｜ **要点**：lowbit 分两组分别异或

```c

```

### #095 [LC 7. 整数反转](https://leetcode.cn/problems/reverse-integer/)

- **难度**：中等 ｜ **来源**：`数位/溢出` ｜ **要点**：提前判断 INT_MAX/10 边界

```c

```

### #096 [LC 2217. 找到指定长度的回文数](https://leetcode.cn/problems/find-palindrome-with-fixed-length/)

- **难度**：中等 ｜ **来源**：`数位构造` ｜ **要点**：只构造前半段镜像拼出，long long

```c

```

### #097 [LC 1017. 负二进制转换](https://leetcode.cn/problems/convert-to-base-2/)

- **难度**：中等 ｜ **来源**：`进制转换` ｜ **要点**：余数为负时借位调整 +2

```c

```

### #098 [LC 397. 整数替换](https://leetcode.cn/problems/integer-replacement/)

- **难度**：中等 ｜ **来源**：`记忆化/贪心` ｜ **要点**：注意 n = INT_MAX 强转 long

```c

```

## P0.4 · 数组遍历、计数哈希与基础双指针（36 题）

### #099 [LC 27. 移除元素](https://leetcode.cn/problems/remove-element/)

- **难度**：简单 ｜ **来源**：`随想录` ｜ **要点**：快慢指针原地覆盖
- **状态**：已在 [01-test](../01-test/) 中完成（可按需复刷）

```c

```

### #100 [LC 26. 删除有序数组中的重复项](https://leetcode.cn/problems/remove-duplicates-from-sorted-array/)

- **难度**：简单 ｜ **来源**：`随想录` ｜ **要点**：原 01-test 留空，补齐！

```c

```

### #101 [LC 283. 移动零](https://leetcode.cn/problems/move-zeroes/)

- **难度**：简单 ｜ **来源**：`随想录` ｜ **要点**：非零元素前移，尾部填 0

```c

```

### #102 [LC 977. 有序数组的平方](https://leetcode.cn/problems/squares-of-a-sorted-array/)

- **难度**：简单 ｜ **来源**：`随想录` ｜ **要点**：两端双指针倒填 malloc 数组
- **状态**：已在 [01-test](../01-test/) 中完成（可按需复刷）

```c

```

### #103 [LC 88. 合并两个有序数组](https://leetcode.cn/problems/merge-sorted-array/)

- **难度**：简单 ｜ **来源**：`双指针` ｜ **要点**：从末尾倒序归并免额外空间

```c

```

### #104 [LC 169. 多数元素](https://leetcode.cn/problems/majority-element/)

- **难度**：简单 ｜ **来源**：`摩尔投票` ｜ **要点**：抵消计数法 O(1) 空间

```c

```

### #105 [LC 242. 有效的字母异位词](https://leetcode.cn/problems/valid-anagram/)

- **难度**：简单 ｜ **来源**：`随想录` ｜ **要点**：int cnt[26] = {0} 标准写法

```c

```

### #106 [LC 383. 赎金信](https://leetcode.cn/problems/ransom-note/)

- **难度**：简单 ｜ **来源**：`随想录` ｜ **要点**：频次数组借还判定

```c

```

### #107 [LC 387. 字符串中的第一个唯一字符](https://leetcode.cn/problems/first-unique-character-in-a-string/)

- **难度**：简单 ｜ **来源**：`计数数组` ｜ **要点**：两遍扫描 26 桶

```c

```

### #108 [LC 409. 最长回文串](https://leetcode.cn/problems/longest-palindrome/)

- **难度**：简单 ｜ **来源**：`计数数组` ｜ **要点**：偶数全取 + 奇数取偶 + 至多一个中心

```c

```

### #109 [LC 448. 找到所有数组中消失的数字](https://leetcode.cn/problems/find-all-numbers-disappeared-in-an-array/)

- **难度**：简单 ｜ **来源**：`原地哈希` ｜ **要点**：下标位置取负号标记出现

```c

```

### #110 [LC 1. 两数之和](https://leetcode.cn/problems/two-sum/)

- **难度**：简单 ｜ **来源**：`随想录` ｜ **要点**：纯 C 可排序 + 双指针保留原下标

```c

```

### #111 [LC 349. 两个数组的交集](https://leetcode.cn/problems/intersection-of-two-arrays/)

- **难度**：简单 ｜ **来源**：`随想录` ｜ **要点**：值域 0~1000 直接开标记数组

```c

```

### #112 [LC 350. 两个数组的交集 II](https://leetcode.cn/problems/intersection-of-two-arrays-ii/)

- **难度**：简单 ｜ **来源**：`计数/双指针` ｜ **要点**：计数数组或排序双指针

```c

```

### #113 [LC 217. 存在重复元素](https://leetcode.cn/problems/contains-duplicate/)

- **难度**：简单 ｜ **来源**：`qsort` ｜ **要点**：排序后检查相邻相等

```c

```

### #114 [LC 219. 存在重复元素 II](https://leetcode.cn/problems/contains-duplicate-ii/)

- **难度**：简单 ｜ **来源**：`排序/滑窗` ｜ **要点**：记录 (val, idx) 结构体排序

```c

```

### #115 [LC 290. 单词规律](https://leetcode.cn/problems/word-pattern/)

- **难度**：简单 ｜ **来源**：`双射映射` ｜ **要点**：拆词 + 双向映射检查

```c

```

### #116 [LC 205. 同构字符串](https://leetcode.cn/problems/isomorphic-strings/)

- **难度**：简单 ｜ **来源**：`双射映射` ｜ **要点**：两个 char[256] 互相映射

```c

```

### #117 [LC 1002. 查找共用字符](https://leetcode.cn/problems/find-common-characters/)

- **难度**：简单 ｜ **来源**：`计数数组` ｜ **要点**：26 字母频次取逐串最小值

```c

```

### #118 [LC 1160. 拼写单词](https://leetcode.cn/problems/find-words-that-can-be-formed-by-characters/)

- **难度**：简单 ｜ **来源**：`计数数组` ｜ **要点**：复制 26 桶判定可拼性

```c

```

### #119 [LC 1189. “气球”的最大数量](https://leetcode.cn/problems/maximum-number-of-balloons/)

- **难度**：简单 ｜ **来源**：`计数数组` ｜ **要点**：l 和 o 计数除 2 取最小值

```c

```

### #120 [LC 2404. 出现最频繁的偶数元素](https://leetcode.cn/problems/most-frequent-even-element/)

- **难度**：简单 ｜ **来源**：`计数/排序` ｜ **要点**：过滤偶数维护最大频次最小键

```c

```

### #121 [LC 1748. 唯一元素的和](https://leetcode.cn/problems/sum-of-unique-elements/)

- **难度**：简单 ｜ **来源**：`计数数组` ｜ **要点**：值域小直接开 cnt[101]

```c

```

### #122 [LC 1941. 检查是否所有字符出现次数相同](https://leetcode.cn/problems/check-if-all-characters-have-equal-number-of-occurrences/)

- **难度**：简单 ｜ **来源**：`计数数组` ｜ **要点**：26 桶非零值一致

```c

```

### #123 [LC 2351. 第一个出现两次的字母](https://leetcode.cn/problems/first-letter-to-appear-twice/)

- **难度**：简单 ｜ **来源**：`位掩码` ｜ **要点**：单 int mask 判重极简

```c

```

### #124 [LC 941. 有效的山脉数组](https://leetcode.cn/problems/valid-mountain-array/)

- **难度**：简单 ｜ **来源**：`单调性模拟` ｜ **要点**：先严格上升再严格下降

```c

```

### #125 [LC 80. 删除有序数组中的重复项 II](https://leetcode.cn/problems/remove-duplicates-from-sorted-array-ii/)

- **难度**：中等 ｜ **来源**：`双指针` ｜ **要点**：与 nums[slow-2] 比较通用模板

```c

```

### #126 [LC 229. 多数元素 II](https://leetcode.cn/problems/majority-element-ii/)

- **难度**：中等 ｜ **来源**：`摩尔投票` ｜ **要点**：双候选人 + 二次验证计数

```c

```

### #127 [LC 442. 数组中重复的数据](https://leetcode.cn/problems/find-all-duplicates-in-an-array/)

- **难度**：中等 ｜ **来源**：`原地哈希` ｜ **要点**：同 448，再次遇负即为重复

```c

```

### #128 [LC 167. 两数之和 II - 输入有序数组](https://leetcode.cn/problems/two-sum-ii-input-array-is-sorted/)

- **难度**：中等 ｜ **来源**：`灵神双指针` ｜ **要点**：对撞指针 O(1) 空间

```c

```

### #129 [LC 15. 三数之和](https://leetcode.cn/problems/3sum/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：qsort + 固定 i + 双指针 + 三处去重

```c

```

### #130 [LC 16. 最接近的三数之和](https://leetcode.cn/problems/3sum-closest/)

- **难度**：中等 ｜ **来源**：`灵神双指针` ｜ **要点**：排序 + 双指针更新最小 abs 差

```c

```

### #131 [LC 18. 四数之和](https://leetcode.cn/problems/4sum/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：两层循环 + 双指针，强转 long long

```c

```

### #132 [LC 49. 字母异位词分组](https://leetcode.cn/problems/group-anagrams/)

- **难度**：中等 ｜ **来源**：`随想录/核心` ｜ **要点**：每串排序作 key + qsort 分组

```c

```

### #133 [LC 128. 最长连续序列](https://leetcode.cn/problems/longest-consecutive-sequence/)

- **难度**：中等 ｜ **来源**：`经典高频` ｜ **要点**：纯 C 用 qsort + 去重线性扫描

```c

```

### #134 [LC 287. 寻找重复数](https://leetcode.cn/problems/find-the-duplicate-number/)

- **难度**：中等 ｜ **来源**：`经典高频` ｜ **要点**：Floyd 快慢指针找环入口

```c

```

## P0.5 · 基础数学、GCD 与排序 / qsort 结构体（22 题）

### #135 [LC 1071. 字符串的最大公因子](https://leetcode.cn/problems/greatest-common-divisor-of-strings/)

- **难度**：简单 ｜ **来源**：`灵神数学` ｜ **要点**：判 s1+s2 == s2+s1 后取 gcd 长度

```c

```

### #136 [LC 2427. 公因子的数目](https://leetcode.cn/problems/number-of-common-factors/)

- **难度**：简单 ｜ **来源**：`灵神数学` ｜ **要点**：枚举到 sqrt(gcd(a,b))

```c

```

### #137 [LC 2614. 对角线上的质数](https://leetcode.cn/problems/prime-in-diagonal/)

- **难度**：简单 ｜ **来源**：`灵神数学` ｜ **要点**：封装 isPrime + 枚举主副对角线

```c

```

### #138 [LC 1122. 数组的相对排序](https://leetcode.cn/problems/relative-sort-array/)

- **难度**：简单 ｜ **来源**：`计数排序` ｜ **要点**：值域 0~1000 桶按 arr2 序输出

```c

```

### #139 [LC 1464. 数组中两元素的最大乘积](https://leetcode.cn/problems/maximum-product-of-two-elements-in-an-array/)

- **难度**：简单 ｜ **来源**：`排序/最值` ｜ **要点**：一次遍历维护最大与次大

```c

```

### #140 [洛谷 P1271 选举学生会](https://www.luogu.com.cn/problem/P1271)

- **难度**：入门 ｜ **来源**：`洛谷 #107` ｜ **要点**：桶计数或 qsort 升序模板
- **状态**：已在 [01-test](../01-test/) 中完成（可按需复刷）

```c

```

### #141 [洛谷 P1177【模板】排序](https://www.luogu.com.cn/problem/P1177)

- **难度**：普及 - ｜ **来源**：`洛谷 #107` ｜ **要点**：qsort / 快排 / 归并模板
- **状态**：已在 [01-test](../01-test/) 中完成（可按需复刷）

```c

```

### #142 [洛谷 P1923 求第 k 小的数](https://www.luogu.com.cn/problem/P1923)

- **难度**：普及 - ｜ **来源**：`洛谷 #107` ｜ **要点**：快速选择 O(n) 期望
- **状态**：已在 [01-test](../01-test/) 中完成（可按需复刷）

```c

```

### #143 [洛谷 P1059 明明的随机数](https://www.luogu.com.cn/problem/P1059)

- **难度**：普及 - ｜ **来源**：`洛谷 #107` ｜ **要点**：排序 + 去重
- **状态**：已在 [01-test](../01-test/) 中完成（可按需复刷）

```c

```

### #144 [洛谷 P1093 奖学金](https://www.luogu.com.cn/problem/P1093)

- **难度**：普及 - ｜ **来源**：`洛谷 #107` ｜ **要点**：结构体三关键字 qsort
- **状态**：已在 [01-test](../01-test/) 中完成（可按需复刷）

```c

```

### #145 [洛谷 P1781 宇宙总统](https://www.luogu.com.cn/problem/P1781)

- **难度**：普及 - ｜ **来源**：`洛谷 #107` ｜ **要点**：大整数字符串长度 + 字典序比较
- **状态**：已在 [01-test](../01-test/) 中完成（可按需复刷）

```c

```

### #146 [洛谷 P2676 Bookshelf B](https://www.luogu.com.cn/problem/P2676)

- **难度**：普及 - ｜ **来源**：`洛谷 #107` ｜ **要点**：降序排序 + 前缀累加贪心
- **状态**：已在 [01-test](../01-test/) 中完成（可按需复刷）

```c

```

### #147 [洛谷 P1116 车厢重组](https://www.luogu.com.cn/problem/P1116)

- **难度**：普及 - ｜ **来源**：`洛谷 #107` ｜ **要点**：冒泡计数逆序对
- **状态**：已在 [01-test](../01-test/) 中完成（可按需复刷）

```c

```

### #148 [洛谷 P1152 欢乐的跳](https://www.luogu.com.cn/problem/P1152)

- **难度**：普及 - ｜ **来源**：`洛谷 #107` ｜ **要点**：相邻绝对差标记数组
- **状态**：已在 [01-test](../01-test/) 中完成（可按需复刷）

```c

```

### #149 [洛谷 P1068 分数线划定](https://www.luogu.com.cn/problem/P1068)

- **难度**：普及 - ｜ **来源**：`洛谷 #107` ｜ **要点**：结构体排序 + 边界同分延展
- **状态**：已在 [01-test](../01-test/) 中完成（可按需复刷）

```c

```

### #150 [洛谷 P5143 攀爬者](https://www.luogu.com.cn/problem/P5143)

- **难度**：普及 - ｜ **来源**：`洛谷 #107` ｜ **要点**：按 z 排序累加欧氏距离
- **状态**：已在 [01-test](../01-test/) 中完成（可按需复刷）

```c

```

### #151 [洛谷 P1104 生日](https://www.luogu.com.cn/problem/P1104)

- **难度**：普及 - ｜ **来源**：`洛谷 #107` ｜ **要点**：四关键字结构体排序
- **状态**：已在 [01-test](../01-test/) 中完成（可按需复刷）

```c

```

### #152 [LC 204. 计数质数](https://leetcode.cn/problems/count-primes/)

- **难度**：中等 ｜ **来源**：`灵神数学` ｜ **要点**：埃氏筛模板，j 从 i*i 开始防溢出

```c

```

### #153 [LC 2521. 数组乘积中的不同质因数数目](https://leetcode.cn/problems/distinct-prime-factors-of-product-of-array/)

- **难度**：中等 ｜ **来源**：`灵神数学` ｜ **要点**：试除法分解质因数并标记数组

```c

```

### #154 [LC 50. Pow(x, n)](https://leetcode.cn/problems/powx-n/)

- **难度**：中等 ｜ **来源**：`灵神数学` ｜ **要点**：快速幂 + long long 处理 INT_MIN

```c

```

### #155 [LC 179. 最大数](https://leetcode.cn/problems/largest-number/)

- **难度**：中等 ｜ **来源**：`qsort 定制` ｜ **要点**：比较函数拼 ab 与 ba 字典序

```c

```

### #156 [LC 973. 最接近原点的 K 个点](https://leetcode.cn/problems/k-closest-points-to-origin/)

- **难度**：中等 ｜ **来源**：`qsort 结构体` ｜ **要点**：距离平方比大小，long long

```c

```

## P1.1 · 前缀和与差分（25 题）

### #157 [LC 303. 区域和检索 - 数组不可变](https://leetcode.cn/problems/range-sum-query-immutable/)

- **难度**：简单 ｜ **来源**：`灵神前缀和` ｜ **要点**：s[r+1] - s[l] 一维模板

```c

```

### #158 [LC 724. 寻找数组的中心下标](https://leetcode.cn/problems/find-pivot-index/)

- **难度**：简单 ｜ **来源**：`前缀和` ｜ **要点**：leftSum * 2 + nums[i] == total

```c

```

### #159 [LC 1732. 找到最高海拔](https://leetcode.cn/problems/find-the-highest-altitude/)

- **难度**：简单 ｜ **来源**：`前缀和` ｜ **要点**：差分的实时前缀最大值

```c

```

### #160 [LC 1413. 逐步求和得到正数的最小值](https://leetcode.cn/problems/minimum-value-to-get-positive-step-by-step-sum/)

- **难度**：简单 ｜ **来源**：`前缀和` ｜ **要点**：求前缀最小值取相反数 +1

```c

```

### #161 [LC 1588. 所有奇数长度子数组的和](https://leetcode.cn/problems/sum-of-all-odd-length-subarrays/)

- **难度**：简单 ｜ **来源**：`前缀和/贡献` ｜ **要点**：前缀和枚举或左右奇偶贡献

```c

```

### #162 [LC 2574. 左右元素和的差值](https://leetcode.cn/problems/left-and-right-sum-differences/)

- **难度**：简单 ｜ **来源**：`前缀和` ｜ **要点**：维护 leftSum 与 rightSum

```c

```

### #163 [LC 1854. 人口最多的年份](https://leetcode.cn/problems/maximum-population-year/)

- **难度**：简单 ｜ **来源**：`差分` ｜ **要点**：年份偏移 1950 差分求峰

```c

```

### #164 [LC 1893. 检查是否区域内所有整数都被覆盖](https://leetcode.cn/problems/check-if-all-the-integers-in-a-range-are-covered/)

- **难度**：简单 ｜ **来源**：`差分` ｜ **要点**：值域 1~50 差分扫一遍

```c

```

### #165 [LC 2848. 与车相交的点](https://leetcode.cn/problems/points-that-intersect-with-cars/)

- **难度**：简单 ｜ **来源**：`差分` ｜ **要点**：覆盖次数 > 0 的点数

```c

```

### #166 [LC 304. 二维区域和检索 - 矩阵不可变](https://leetcode.cn/problems/range-sum-query-2d-immutable/)

- **难度**：中等 ｜ **来源**：`灵神前缀和` ｜ **要点**：二维容斥前缀和模板

```c

```

### #167 [LC 238. 除自身以外数组的乘积](https://leetcode.cn/problems/product-of-array-except-self/)

- **难度**：中等 ｜ **来源**：`前后缀分解` ｜ **要点**：左右前缀积，禁止除法

```c

```

### #168 [LC 1314. 矩阵区域和](https://leetcode.cn/problems/matrix-block-sum/)

- **难度**：中等 ｜ **来源**：`二维前缀和` ｜ **要点**：坐标裁剪 [max, min] 后查矩阵和

```c

```

### #169 [LC 2559. 统计范围内的元音字符串数](https://leetcode.cn/problems/count-vowel-strings-in-ranges/)

- **难度**：中等 ｜ **来源**：`灵神前缀和` ｜ **要点**：0/1 标记数组 + 前缀和 O(1) 查询

```c

```

### #170 [LC 2055. 蜡烛之间的盘子](https://leetcode.cn/problems/plates-between-candles/)

- **难度**：中等 ｜ **来源**：`前缀和+前后缀` ｜ **要点**：预处理左侧/右侧最近蜡烛

```c

```

### #171 [LC 2270. 分割数组的方案数](https://leetcode.cn/problems/number-of-ways-to-split-array/)

- **难度**：中等 ｜ **来源**：`前缀和` ｜ **要点**：注意 total 用 long long

```c

```

### #172 [LC 2640. 一个数组所有前缀的分数](https://leetcode.cn/problems/find-the-score-of-all-prefixes-of-an-array/)

- **难度**：中等 ｜ **来源**：`前缀和` ｜ **要点**：维护前缀最大值 + long long

```c

```

### #173 [LC 1094. 拼车](https://leetcode.cn/problems/car-pooling/)

- **难度**：中等 ｜ **来源**：`灵神差分` ｜ **要点**：值域 0~1000 一维差分模板

```c

```

### #174 [LC 1109. 航班预订统计](https://leetcode.cn/problems/corporate-flight-bookings/)

- **难度**：中等 ｜ **来源**：`灵神差分` ｜ **要点**：闭区间 [l,r] 差分还原

```c

```

### #175 [LC 2381. 字母移位 II](https://leetcode.cn/problems/shifting-letters-ii/)

- **难度**：中等 ｜ **来源**：`灵神差分` ｜ **要点**：差分累加移位后对 26 取非负模

```c

```

### #176 [LC 560. 和为 K 的子数组](https://leetcode.cn/problems/subarray-sum-equals-k/)

- **难度**：中等 ｜ **来源**：`灵神前缀和` ｜ **要点**：前缀和 + 频次统计；纯 C 考场无 uthash，练手写开放寻址哈希或先理解思路

```c

```

### #177 [LC 974. 和可被 K 整除的子数组](https://leetcode.cn/problems/subarray-sums-divisible-by-k/)

- **难度**：中等 ｜ **来源**：`灵神前缀和` ｜ **要点**：同余余数数组 ((s%k)+k)%k

```c

```

### #178 [LC 523. 连续的子数组和](https://leetcode.cn/problems/continuous-subarray-sum/)

- **难度**：中等 ｜ **来源**：`灵神前缀和` ｜ **要点**：同余 + 间隔 >=2

```c

```

### #179 [LC 525. 连续数组](https://leetcode.cn/problems/contiguous-array/)

- **难度**：中等 ｜ **来源**：`前缀和` ｜ **要点**：0 当 -1 求和为 0 最长子数组

```c

```

### #180 [LC 1248. 统计「优美子数组」](https://leetcode.cn/problems/count-number-of-nice-subarrays/)

- **难度**：中等 ｜ **来源**：`前缀和/滑窗` ｜ **要点**：奇数计数前缀数组直接 O(n)

```c

```

### #181 [洛谷 P1719 最大加权矩形](https://www.luogu.com.cn/problem/P1719)

- **难度**：普及/提高 - ｜ **来源**：`洛谷前缀和` ｜ **要点**：二维前缀和枚举上下界

```c

```

## P1.2 · 滑动窗口（定长 + 不定长，灵神精选）（33 题）

### #182 [LC 643. 子数组最大平均数 I](https://leetcode.cn/problems/maximum-average-subarray-i/)

- **难度**：简单 ｜ **来源**：`灵神滑窗` ｜ **要点**：先求最大整数和再除 k

```c

```

### #183 [LC 2379. 得到 K 个黑块的最少涂色次数](https://leetcode.cn/problems/minimum-recolors-to-get-k-consecutive-black-blocks/)

- **难度**：简单 ｜ **来源**：`灵神滑窗` ｜ **要点**：窗口内最小 W 个数

```c

```

### #184 [LC 1652. 拆炸弹](https://leetcode.cn/problems/defuse-the-bomb/)

- **难度**：简单 ｜ **来源**：`灵神滑窗` ｜ **要点**：环形取模定长窗口

```c

```

### #185 [LC 3090. 每个字符最多出现两次的最长子字符串](https://leetcode.cn/problems/maximum-length-substring-with-two-occurrences/)

- **难度**：简单 ｜ **来源**：`灵神滑窗` ｜ **要点**：26 桶限制 <=2

```c

```

### #186 [LC 1456. 定长子串中元音的最大数目](https://leetcode.cn/problems/maximum-number-of-vowels-in-a-substring-of-given-length/)

- **难度**：中等 ｜ **来源**：`灵神滑窗` ｜ **要点**：定长滑窗入门第一题

```c

```

### #187 [LC 1343. 大小为 K 且平均值大于等于阈值的子数组数目](https://leetcode.cn/problems/number-of-sub-arrays-of-size-k-and-average-greater-than-or-equal-to-threshold/)

- **难度**：中等 ｜ **来源**：`灵神滑窗` ｜ **要点**：转成窗口和 >= k*threshold

```c

```

### #188 [LC 2090. 半径为 k 的子数组平均值](https://leetcode.cn/problems/k-radius-subarray-averages/)

- **难度**：中等 ｜ **来源**：`灵神滑窗` ｜ **要点**：窗口长 2k+1，用 long long

```c

```

### #189 [LC 1052. 爱生气的书店老板](https://leetcode.cn/problems/grumpy-bookstore-owner/)

- **难度**：中等 ｜ **来源**：`灵神滑窗` ｜ **要点**：基础收益 + 滑窗最大挽回

```c

```

### #190 [LC 1423. 可获得的最大点数](https://leetcode.cn/problems/maximum-points-you-can-obtain-from-cards/)

- **难度**：中等 ｜ **来源**：`灵神滑窗` ｜ **要点**：正难则反：中间 n-k 最小和

```c

```

### #191 [LC 438. 找到字符串中所有字母异位词](https://leetcode.cn/problems/find-all-anagrams-in-a-string/)

- **难度**：中等 ｜ **来源**：`随想录/灵神` ｜ **要点**：26 桶定长滑窗比较

```c

```

### #192 [LC 567. 字符串的排列](https://leetcode.cn/problems/permutation-in-string/)

- **难度**：中等 ｜ **来源**：`灵神滑窗` ｜ **要点**：26 桶维护 diff==0

```c

```

### #193 [LC 2461. 长度为 K 子数组中的最大和](https://leetcode.cn/problems/maximum-sum-of-distinct-subarrays-with-length-k/)

- **难度**：中等 ｜ **来源**：`灵神滑窗` ｜ **要点**：值域 1e5 计数数组 + distinct

```c

```

### #194 [LC 2841. 几乎唯一子数组的最大和](https://leetcode.cn/problems/maximum-sum-of-almost-unique-subarray/)

- **难度**：中等 ｜ **来源**：`灵神滑窗` ｜ **要点**：定长窗口不同元素 >=m

```c

```

### #195 [LC 2134. 最少交换次数来组合所有的 1 II](https://leetcode.cn/problems/minimum-swaps-to-group-all-1s-together-ii/)

- **难度**：中等 ｜ **来源**：`灵神滑窗` ｜ **要点**：环形定长窗口最少 0

```c

```

### #196 [LC 3. 无重复字符的最长子串](https://leetcode.cn/problems/longest-substring-without-repeating-characters/)

- **难度**：中等 ｜ **来源**：`灵神滑窗` ｜ **要点**：不定长滑窗最经典模板

```c

```

### #197 [LC 1493. 删掉一个元素以后全为 1 的最长子数组](https://leetcode.cn/problems/longest-subarray-of-1s-after-deleting-one-element/)

- **难度**：中等 ｜ **来源**：`灵神滑窗` ｜ **要点**：至多 1 个 0 的窗口长度 -1

```c

```

### #198 [LC 1004. 最大连续 1 的个数 III](https://leetcode.cn/problems/max-consecutive-ones-iii/)

- **难度**：中等 ｜ **来源**：`灵神滑窗` ｜ **要点**：至多 k 个 0 最长窗口

```c

```

### #199 [LC 424. 替换后的最长重复字符](https://leetcode.cn/problems/longest-repeating-character-replacement/)

- **难度**：中等 ｜ **来源**：`灵神滑窗` ｜ **要点**：窗口长 - maxCnt <= k

```c

```

### #200 [LC 904. 水果成篮](https://leetcode.cn/problems/fruit-into-baskets/)

- **难度**：中等 ｜ **来源**：`随想录/灵神` ｜ **要点**：至多 2 种水果，计数数组

```c

```

### #201 [LC 1695. 删除子数组的最大得分](https://leetcode.cn/problems/maximum-erasure-value/)

- **难度**：中等 ｜ **来源**：`灵神滑窗` ｜ **要点**：无重复子数组最大和

```c

```

### #202 [LC 2958. 最多 K 个重复元素的最长子数组](https://leetcode.cn/problems/length-of-longest-subarray-with-at-most-k-frequency/)

- **难度**：中等 ｜ **来源**：`灵神滑窗` ｜ **要点**：任意频次 <=k

```c

```

### #203 [LC 2024. 考试的最大困扰度](https://leetcode.cn/problems/maximize-the-confusion-of-an-exam/)

- **难度**：中等 ｜ **来源**：`灵神滑窗` ｜ **要点**：两次调用 1004 思路

```c

```

### #204 [LC 1658. 将 x 减到 0 的最小操作数](https://leetcode.cn/problems/minimum-operations-to-reduce-x-to-zero/)

- **难度**：中等 ｜ **来源**：`灵神滑窗` ｜ **要点**：正难则反：中间和为 sum-x 最长

```c

```

### #205 [LC 209. 长度最小的子数组](https://leetcode.cn/problems/minimum-size-subarray-sum/)

- **难度**：中等 ｜ **来源**：`随想录/灵神` ｜ **要点**：原 01-test 留空，补齐！

```c

```

### #206 [LC 2904. 最短且字典序最小的美丽子字符串](https://leetcode.cn/problems/shortest-and-lexicographically-smallest-beautiful-string/)

- **难度**：中等 ｜ **来源**：`灵神滑窗` ｜ **要点**：先最短再 strcmp 字典序

```c

```

### #207 [LC 1234. 替换子串得到平衡字符串](https://leetcode.cn/problems/replace-the-substring-for-balanced-string/)

- **难度**：中等 ｜ **来源**：`灵神滑窗` ｜ **要点**：窗口外各字符 <= n/4

```c

```

### #208 [LC 713. 乘积小于 K 的子数组](https://leetcode.cn/problems/subarray-product-less-than-k/)

- **难度**：中等 ｜ **来源**：`灵神滑窗` ｜ **要点**：每次 ans += r - l + 1

```c

```

### #209 [LC 2962. 统计最大元素出现至少 K 次的子数组](https://leetcode.cn/problems/count-subarrays-where-max-element-appears-at-least-k-times/)

- **难度**：中等 ｜ **来源**：`灵神滑窗` ｜ **要点**：出窗后累加 l

```c

```

### #210 [LC 930. 和相同的二元子数组](https://leetcode.cn/problems/binary-subarrays-with-sum/)

- **难度**：中等 ｜ **来源**：`灵神滑窗` ｜ **要点**：atMost(g) - atMost(g-1)

```c

```

### #211 [LC 1358. 包含所有三种字符的子字符串数目](https://leetcode.cn/problems/number-of-substrings-containing-all-three-characters/)

- **难度**：中等 ｜ **来源**：`灵神滑窗` ｜ **要点**：合法时 ans += l

```c

```

### #212 [LC 2799. 统计完全子数组的数目](https://leetcode.cn/problems/count-complete-subarrays-in-an-array/)

- **难度**：中等 ｜ **来源**：`滑窗巩固` ｜ **要点**：不同元素等于总种类数

```c

```

### #213 [LC 76. 最小覆盖子串](https://leetcode.cn/problems/minimum-window-substring/)

- **难度**：困难 ｜ **来源**：`随想录/灵神` ｜ **要点**：cnt[128] 维护欠债字符数

```c

```

### #214 [LC 2302. 统计得分小于 K 的子数组数目](https://leetcode.cn/problems/count-subarrays-with-score-less-than-k/)

- **难度**：困难 ｜ **来源**：`灵神滑窗` ｜ **要点**：sum * len < k 注意 long long

```c

```

## P1.3 · 双指针、分组循环与原地修改进阶（25 题）

### #215 [LC 905. 按奇偶排序数组](https://leetcode.cn/problems/sort-array-by-parity/)

- **难度**：简单 ｜ **来源**：`双指针` ｜ **要点**：对撞交换奇偶

```c

```

### #216 [LC 922. 按奇偶排序数组 II](https://leetcode.cn/problems/sort-array-by-parity-ii/)

- **难度**：简单 ｜ **来源**：`双指针` ｜ **要点**：偶下标找奇与奇下标找偶交换

```c

```

### #217 [LC 2824. 统计和小于目标的下标对数目](https://leetcode.cn/problems/count-pairs-whose-sum-is-less-than-target/)

- **难度**：简单 ｜ **来源**：`灵神双指针` ｜ **要点**：排序 + r-l 批量计数

```c

```

### #218 [LC 392. 判断子序列](https://leetcode.cn/problems/is-subsequence/)

- **难度**：简单 ｜ **来源**：`随想录/双指针` ｜ **要点**：双序列贪心匹配

```c

```

### #219 [LC 821. 字符的最短距离](https://leetcode.cn/problems/shortest-distance-to-a-character/)

- **难度**：简单 ｜ **来源**：`双向扫描` ｜ **要点**：从左到右再从右到左取 min

```c

```

### #220 [LC 228. 汇总区间](https://leetcode.cn/problems/summary-ranges/)

- **难度**：简单 ｜ **来源**：`分组循环` ｜ **要点**：sprintf 格式化输出 a->b

```c

```

### #221 [LC 1089. 复写零](https://leetcode.cn/problems/duplicate-zeros/)

- **难度**：简单 ｜ **来源**：`倒序双指针` ｜ **要点**：先数截断位置再从右回写

```c

```

### #222 [LC 11. 盛最多水的容器](https://leetcode.cn/problems/container-with-most-water/)

- **难度**：中等 ｜ **来源**：`灵神双指针` ｜ **要点**：谁短移谁

```c

```

### #223 [LC 75. 颜色分类](https://leetcode.cn/problems/sort-colors/)

- **难度**：中等 ｜ **来源**：`三指针` ｜ **要点**：荷兰国旗三路划分

```c

```

### #224 [LC 881. 救生艇](https://leetcode.cn/problems/boats-to-save-people/)

- **难度**：中等 ｜ **来源**：`双指针/贪心` ｜ **要点**：排序后最轻搭最重

```c

```

### #225 [LC 1577. 数的平方等于两数乘积的方法数](https://leetcode.cn/problems/number-of-triplets-where-square-of-number-is-equal-to-product-of-two-numbers/)

- **难度**：中等 ｜ **来源**：`双指针` ｜ **要点**：排序 + long long 防溢出

```c

```

### #226 [LC 611. 有效三角形的个数](https://leetcode.cn/problems/valid-triangle-number/)

- **难度**：中等 ｜ **来源**：`灵神双指针` ｜ **要点**：排序固定最大边 c，a+b>c

```c

```

### #227 [LC 2563. 统计公平数对的数目](https://leetcode.cn/problems/count-the-number-of-fair-pairs/)

- **难度**：中等 ｜ **来源**：`灵神双指针` ｜ **要点**：count(<=upper) - count(<lower)

```c

```

### #228 [LC 633. 平方数之和](https://leetcode.cn/problems/sum-of-square-numbers/)

- **难度**：中等 ｜ **来源**：`双指针` ｜ **要点**：long long 防 i*i+j*j 溢出

```c

```

### #229 [LC 524. 通过删除字母匹配到字典里最长单词](https://leetcode.cn/problems/longest-word-in-dictionary-through-deleting/)

- **难度**：中等 ｜ **来源**：`双指针` ｜ **要点**：子序列判定 + 长度/字典序更新

```c

```

### #230 [LC 845. 数组中的最长山脉](https://leetcode.cn/problems/longest-mountain-in-array/)

- **难度**：中等 ｜ **来源**：`分组/双指针` ｜ **要点**：枚举山峰向两侧扩展

```c

```

### #231 [LC 1750. 删除字符串两端相同字符后的最短长度](https://leetcode.cn/problems/minimum-length-of-string-after-deleting-similar-ends/)

- **难度**：中等 ｜ **来源**：`双指针` ｜ **要点**：循环剥离两端相同字符

```c

```

### #232 [LC 2105. 给植物浇水 II](https://leetcode.cn/problems/watering-plants-ii/)

- **难度**：中等 ｜ **来源**：`双指针模拟` ｜ **要点**：注意相遇奇偶位置特判

```c

```

### #233 [LC 189. 轮转数组](https://leetcode.cn/problems/rotate-array/)

- **难度**：中等 ｜ **来源**：`三次翻转` ｜ **要点**：k%=n 后整体、前 k、后 n-k 翻转

```c

```

### #234 [LC 31. 下一个排列](https://leetcode.cn/problems/next-permutation/)

- **难度**：中等 ｜ **来源**：`双指针/经典` ｜ **要点**：找升序拐点交换并翻转后缀

```c

```

### #235 [LC 556. 下一个更大元素 III](https://leetcode.cn/problems/next-greater-element-iii/)

- **难度**：中等 ｜ **来源**：`数字版31` ｜ **要点**：转字符串跑 31 再判 INT_MAX

```c

```

### #236 [LC 809. 情感丰富的文字](https://leetcode.cn/problems/expressive-words/)

- **难度**：中等 ｜ **来源**：`分组双指针` ｜ **要点**：对比两串连续相同字符段长度

```c

```

### #237 [LC 795. 区间子数组个数](https://leetcode.cn/problems/number-of-subarrays-with-bounded-maximum/)

- **难度**：中等 ｜ **来源**：`双指针/计数` ｜ **要点**：count(<=R) - count(<=L-1)

```c

```

### #238 [LC 42. 接雨水](https://leetcode.cn/problems/trapping-rain-water/)

- **难度**：困难 ｜ **来源**：`随想录/灵神` ｜ **要点**：双指针 O(1) 或前后缀最大值

```c

```

### #239 [LC 41. 缺失的第一个正数](https://leetcode.cn/problems/first-missing-positive/)

- **难度**：困难 ｜ **来源**：`原地哈希` ｜ **要点**：值 x 换到下标 x-1

```c

```

## P1.4 · 二分查找与二分答案（30 题）

### #240 [LC 704. 二分查找](https://leetcode.cn/problems/binary-search/)

- **难度**：简单 ｜ **来源**：`随想录/灵神` ｜ **要点**：闭区间模板第一题
- **状态**：已在 [01-test](../01-test/) 中完成（可按需复刷）

```c

```

### #241 [LC 35. 搜索插入位置](https://leetcode.cn/problems/search-insert-position/)

- **难度**：简单 ｜ **来源**：`随想录/灵神` ｜ **要点**：lower_bound 标准写法
- **状态**：已在 [01-test](../01-test/) 中完成（可按需复刷）

```c

```

### #242 [LC 69. x 的平方根](https://leetcode.cn/problems/sqrtx/)

- **难度**：简单 ｜ **来源**：`随想录` ｜ **要点**：改为二分版 + long long 防溢出
- **状态**：已在 [01-test](../01-test/) 中完成（可按需复刷）

```c

```

### #243 [LC 367. 有效的完全平方数](https://leetcode.cn/problems/valid-perfect-square/)

- **难度**：简单 ｜ **来源**：`随想录` ｜ **要点**：二分判定 mid*mid == num
- **状态**：已在 [01-test](../01-test/) 中完成（可按需复刷）

```c

```

### #244 [LC 278. 第一个错误的版本](https://leetcode.cn/problems/first-bad-version/)

- **难度**：简单 ｜ **来源**：`灵神二分` ｜ **要点**：防溢出 mid = l + (r-l)/2

```c

```

### #245 [LC 744. 寻找比目标字母大的最小字母](https://leetcode.cn/problems/find-smallest-letter-greater-than-target/)

- **难度**：简单 ｜ **来源**：`灵神二分` ｜ **要点**：upper_bound 环形取模

```c

```

### #246 [洛谷 P2249 查找](https://www.luogu.com.cn/problem/P2249)

- **难度**：普及 - ｜ **来源**：`洛谷 #111` ｜ **要点**：lower_bound 返回首次出现下标

```c

```

### #247 [洛谷 P1102 A-B 数对](https://www.luogu.com.cn/problem/P1102)

- **难度**：普及 - ｜ **来源**：`洛谷 #111` ｜ **要点**：排序 + 二分上下界差

```c

```

### #248 [洛谷 P1873 砍树](https://www.luogu.com.cn/problem/P1873)

- **难度**：普及 - ｜ **来源**：`洛谷 #111` ｜ **要点**：二分锯片高度，注意 long long

```c

```

### #249 [洛谷 P2440 木材加工](https://www.luogu.com.cn/problem/P2440)

- **难度**：普及 - ｜ **来源**：`洛谷 #111` ｜ **要点**：最大化最小值二分

```c

```

### #250 [LC 34. 在排序数组中查找元素的第一个和最后一个位置](https://leetcode.cn/problems/find-first-and-last-position-of-element-in-sorted-array/)

- **难度**：中等 ｜ **来源**：`随想录/灵神` ｜ **要点**：复用 lower_bound(target) 与 target+1
- **状态**：已在 [01-test](../01-test/) 中完成（可按需复刷）

```c

```

### #251 [LC 162. 寻找峰值](https://leetcode.cn/problems/find-peak-element/)

- **难度**：中等 ｜ **来源**：`灵神二分` ｜ **要点**：比 nums[mid+1] 决定斜率

```c

```

### #252 [LC 852. 山脉数组的峰顶索引](https://leetcode.cn/problems/peak-index-in-a-mountain-array/)

- **难度**：中等 ｜ **来源**：`灵神二分` ｜ **要点**：同 162 二分上坡

```c

```

### #253 [LC 33. 搜索旋转排序数组](https://leetcode.cn/problems/search-in-rotated-sorted-array/)

- **难度**：中等 ｜ **来源**：`灵神二分` ｜ **要点**：先判哪半边有序再收缩

```c

```

### #254 [LC 81. 搜索旋转排序数组 II](https://leetcode.cn/problems/search-in-rotated-sorted-array-ii/)

- **难度**：中等 ｜ **来源**：`灵神二分` ｜ **要点**：遇三值相等收缩边界

```c

```

### #255 [LC 153. 寻找旋转排序数组中的最小值](https://leetcode.cn/problems/find-minimum-in-rotated-sorted-array/)

- **难度**：中等 ｜ **来源**：`灵神二分` ｜ **要点**：与末尾元素对比染红蓝

```c

```

### #256 [LC 74. 搜索二维矩阵](https://leetcode.cn/problems/search-a-2d-matrix/)

- **难度**：中等 ｜ **来源**：`二分` ｜ **要点**：拉直成一维二分 mid/n, mid%n

```c

```

### #257 [LC 240. 搜索二维矩阵 II](https://leetcode.cn/problems/search-a-2d-matrix-ii/)

- **难度**：中等 ｜ **来源**：`Z 字查找` ｜ **要点**：从右上角出发每次排除一行或一列

```c

```

### #258 [LC 540. 有序数组中的单一元素](https://leetcode.cn/problems/single-element-in-a-sorted-array/)

- **难度**：中等 ｜ **来源**：`二分` ｜ **要点**：成对下标奇偶性变化

```c

```

### #259 [LC 2300. 咒语和药水的成功对数](https://leetcode.cn/problems/successful-pairs-of-spells-and-potions/)

- **难度**：中等 ｜ **来源**：`灵神二分` ｜ **要点**：排序药水 + upper/lower ceil 除法

```c

```

### #260 [LC 1283. 使结果不超过阈值的最小除数](https://leetcode.cn/problems/find-the-smallest-divisor-given-a-threshold/)

- **难度**：中等 ｜ **来源**：`灵神二分答案` ｜ **要点**：二分答案入门模板

```c

```

### #261 [LC 2187. 完成旅途的最少时间](https://leetcode.cn/problems/minimum-time-to-complete-trips/)

- **难度**：中等 ｜ **来源**：`灵神二分答案` ｜ **要点**：right 上界开 long long

```c

```

### #262 [LC 875. 爱吃香蕉的珂珂](https://leetcode.cn/problems/koko-eating-bananas/)

- **难度**：中等 ｜ **来源**：`灵神二分答案` ｜ **要点**：向上取整 (p-1)/k + 1

```c

```

### #263 [LC 1011. 在 D 天内送达包裹的能力](https://leetcode.cn/problems/capacity-to-ship-packages-within-d-days/)

- **难度**：中等 ｜ **来源**：`灵神二分答案` ｜ **要点**：下界 max(w)，上界 sum(w)

```c

```

### #264 [LC 1482. 制作 m 束花所需的最少天数](https://leetcode.cn/problems/minimum-number-of-days-to-make-m-bouquets/)

- **难度**：中等 ｜ **来源**：`灵神二分答案` ｜ **要点**：先判 (long long)m*k > n

```c

```

### #265 [LC 1552. 两球之间的磁力](https://leetcode.cn/problems/magnetic-force-between-two-balls/)

- **难度**：中等 ｜ **来源**：`灵神二分答案` ｜ **要点**：最大化最小值模板

```c

```

### #266 [LC 2560. 打家劫舍 IV](https://leetcode.cn/problems/house-robber-iv/)

- **难度**：中等 ｜ **来源**：`灵神二分答案` ｜ **要点**：二分金额上限 + 贪心 check

```c

```

### #267 [洛谷 P2678 跳石头](https://www.luogu.com.cn/problem/P2678)

- **难度**：普及/提高 - ｜ **来源**：`洛谷 #111` ｜ **要点**：最大化最短跳跃距离

```c

```

### #268 [LC 154. 寻找旋转排序数组中的最小值 II](https://leetcode.cn/problems/find-minimum-in-rotated-sorted-array-ii/)

- **难度**：困难 ｜ **来源**：`灵神二分` ｜ **要点**：相等时 r--

```c

```

### #269 [LC 410. 分割数组的最大值](https://leetcode.cn/problems/split-array-largest-sum/)

- **难度**：困难 ｜ **来源**：`灵神二分答案` ｜ **要点**：最小化最大值经典模板

```c

```

## P1.5 · 贪心策略与区间调度（34 题）

### #270 [LC 455. 分发饼干](https://leetcode.cn/problems/assign-cookies/)

- **难度**：简单 ｜ **来源**：`随想录` ｜ **要点**：排序后小饼干喂小胃口

```c

```

### #271 [LC 860. 柠檬水找零](https://leetcode.cn/problems/lemonade-change/)

- **难度**：简单 ｜ **来源**：`随想录` ｜ **要点**：收到 20 优先找 10+5

```c

```

### #272 [LC 1005. K 次取反后最大化的数组和](https://leetcode.cn/problems/maximize-sum-of-array-after-k-negations/)

- **难度**：简单 ｜ **来源**：`随想录` ｜ **要点**：按绝对值降序翻转负数

```c

```

### #273 [LC 605. 种花问题](https://leetcode.cn/problems/can-place-flowers/)

- **难度**：简单 ｜ **来源**：`贪心` ｜ **要点**：连续三个 0 种中间

```c

```

### #274 [LC 1710. 卡车上的最大单元数](https://leetcode.cn/problems/maximum-units-on-a-truck/)

- **难度**：简单 ｜ **来源**：`贪心` ｜ **要点**：按每箱单元降序取

```c

```

### #275 [LC 121. 买卖股票的最佳时机](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock/)

- **难度**：简单 ｜ **来源**：`随想录/灵神` ｜ **要点**：维护历史最低价

```c

```

### #276 [洛谷 P2240 部分背包问题](https://www.luogu.com.cn/problem/P2240)

- **难度**：普及 - ｜ **来源**：`洛谷 #110` ｜ **要点**：按单价降序结构体排序

```c

```

### #277 [洛谷 P1223 排队接水](https://www.luogu.com.cn/problem/P1223)

- **难度**：普及 - ｜ **来源**：`洛谷 #110` ｜ **要点**：短任务优先，防 long long

```c

```

### #278 [洛谷 P1803 线段覆盖](https://www.luogu.com.cn/problem/P1803)

- **难度**：普及 - ｜ **来源**：`洛谷 #110` ｜ **要点**：经典按右端排序贪心

```c

```

### #279 [洛谷 P3817 小 A 的糖果](https://www.luogu.com.cn/problem/P3817)

- **难度**：普及 - ｜ **来源**：`洛谷 #110` ｜ **要点**：相邻超额从右侧扣

```c

```

### #280 [洛谷 P1208 混合牛奶](https://www.luogu.com.cn/problem/P1208)

- **难度**：普及 - ｜ **来源**：`洛谷 #110` ｜ **要点**：按单价升序购入

```c

```

### #281 [LC 122. 买卖股票的最佳时机 II](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-ii/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：所有正差价累加

```c

```

### #282 [LC 55. 跳跃游戏](https://leetcode.cn/problems/jump-game/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：实时维护最远覆盖 cover

```c

```

### #283 [LC 45. 跳跃游戏 II](https://leetcode.cn/problems/jump-game-ii/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：到达当前步边界时步数 +1

```c

```

### #284 [LC 134. 加油站](https://leetcode.cn/problems/gas-station/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：局部亏空则从 i+1 重置起点

```c

```

### #285 [LC 406. 根据身高重建队列](https://leetcode.cn/problems/queue-reconstruction-by-height/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：身高降序 k 升序，memmove 插入

```c

```

### #286 [LC 452. 用最少数量的箭引爆气球](https://leetcode.cn/problems/minimum-number-of-arrows-to-burst-balloons/)

- **难度**：中等 ｜ **来源**：`随想录/灵神` ｜ **要点**：按右端排序，比较防溢出！

```c

```

### #287 [LC 56. 合并区间](https://leetcode.cn/problems/merge-intervals/)

- **难度**：中等 ｜ **来源**：`随想录/灵神` ｜ **要点**：按左端排序，malloc 返回二维

```c

```

### #288 [LC 57. 插入区间](https://leetcode.cn/problems/insert-interval/)

- **难度**：中等 ｜ **来源**：`灵神区间` ｜ **要点**：三段式处理左/重/右

```c

```

### #289 [LC 763. 划分字母区间](https://leetcode.cn/problems/partition-labels/)

- **难度**：中等 ｜ **来源**：`随想录/灵神` ｜ **要点**：记录字符最后下标，达标切分

```c

```

### #290 [LC 986. 区间列表的交集](https://leetcode.cn/problems/interval-list-intersections/)

- **难度**：中等 ｜ **来源**：`灵神区间` ｜ **要点**：双指针求交后移右端较小者

```c

```

### #291 [LC 1288. 删除被覆盖区间](https://leetcode.cn/problems/remove-covered-intervals/)

- **难度**：中等 ｜ **来源**：`灵神区间` ｜ **要点**：左升右降排序，维护 maxR

```c

```

### #292 [LC 646. 最长数对链](https://leetcode.cn/problems/maximum-length-of-pair-chain/)

- **难度**：中等 ｜ **来源**：`灵神区间` ｜ **要点**：同 435 按右端排序贪心

```c

```

### #293 [LC 1024. 视频拼接](https://leetcode.cn/problems/video-stitching/)

- **难度**：中等 ｜ **来源**：`灵神区间` ｜ **要点**：跳跃游戏式最少区间覆盖

```c

```

### #294 [LC 738. 单调递增的数字](https://leetcode.cn/problems/monotone-increasing-digits/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：从右向左遇递减借位后全填 9

```c

```

### #295 [LC 376. 摆动序列](https://leetcode.cn/problems/wiggle-subsequence/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：统计波峰波谷转折次数

```c

```

### #296 [LC 402. 移掉 K 位数字](https://leetcode.cn/problems/remove-k-digits/)

- **难度**：中等 ｜ **来源**：`贪心/单调栈` ｜ **要点**：维护非递减字符栈去前导 0

```c

```

### #297 [LC 1833. 雪糕的最大数量](https://leetcode.cn/problems/maximum-ice-cream-bars/)

- **难度**：中等 ｜ **来源**：`贪心` ｜ **要点**：排序或计数从小到大买

```c

```

### #298 [LC 945. 使数组唯一的最小增量](https://leetcode.cn/problems/minimum-increment-to-make-array-unique/)

- **难度**：中等 ｜ **来源**：`贪心` ｜ **要点**：排序后保证 a[i] >= a[i-1]+1

```c

```

### #299 [LC 1481. 不同整数的最少数目](https://leetcode.cn/problems/least-number-of-unique-integers-after-k-removals/)

- **难度**：中等 ｜ **来源**：`贪心/排序` ｜ **要点**：按频次升序优先删最小频

```c

```

### #300 [LC 2207. 字符串中最多数目的子序列](https://leetcode.cn/problems/maximize-number-of-subsequences-in-a-string/)

- **难度**：中等 ｜ **来源**：`贪心` ｜ **要点**：首加 p[0] 或尾加 p[1] 二选一

```c

```

### #301 [LC 621. 任务调度器](https://leetcode.cn/problems/task-scheduler/)

- **难度**：中等 ｜ **来源**：`贪心经典` ｜ **要点**：桶公式 (maxCnt-1)*(n+1)+cntMax

```c

```

### #302 [LC 135. 分发糖果](https://leetcode.cn/problems/candy/)

- **难度**：困难 ｜ **来源**：`随想录` ｜ **要点**：左到右 + 右到左两次贪心

```c

```

### #303 [LC 1326. 灌溉花园的最少水龙头数目](https://leetcode.cn/problems/minimum-number-of-taps-to-open-to-water-a-garden/)

- **难度**：困难 ｜ **来源**：`灵神区间` ｜ **要点**：转成 [i-r, i+r] 跑跳跃游戏

```c

```

## P1.6 · 矩阵操作、模拟与高精度（23 题）

### #304 [LC 867. 转置矩阵](https://leetcode.cn/problems/transpose-matrix/)

- **难度**：简单 ｜ **来源**：`矩阵/malloc` ｜ **要点**：练二维 returnColumnSizes

```c

```

### #305 [LC 566. 重塑矩阵](https://leetcode.cn/problems/reshape-the-matrix/)

- **难度**：简单 ｜ **来源**：`矩阵/malloc` ｜ **要点**：一维编号 k 映射 (k/c, k%c)

```c

```

### #306 [LC 1260. 二维网格迁移](https://leetcode.cn/problems/shift-2d-grid/)

- **难度**：简单 ｜ **来源**：`矩阵模拟` ｜ **要点**：拉直取模后再映射

```c

```

### #307 [LC 1572. 矩阵对角线元素的和](https://leetcode.cn/problems/matrix-diagonal-sum/)

- **难度**：简单 ｜ **来源**：`矩阵` ｜ **要点**：奇数阶扣除中心重复

```c

```

### #308 [LC 1380. 矩阵中的幸运数](https://leetcode.cn/problems/lucky-numbers-in-a-matrix/)

- **难度**：简单 ｜ **来源**：`矩阵` ｜ **要点**：预处理行最小与列最大

```c

```

### #309 [LC 832. 翻转图像](https://leetcode.cn/problems/flipping-an-image/)

- **难度**：简单 ｜ **来源**：`矩阵` ｜ **要点**：行逆序 + 异或 1

```c

```

### #310 [LC 1886. 判断矩阵经轮转后是否一致](https://leetcode.cn/problems/determine-whether-matrix-can-be-obtained-by-rotation/)

- **难度**：简单 ｜ **来源**：`矩阵` ｜ **要点**：最多旋转 4 次比对

```c

```

### #311 [LC 118. 杨辉三角](https://leetcode.cn/problems/pascals-triangle/)

- **难度**：简单 ｜ **来源**：`malloc 二维` ｜ **要点**：练不等长 returnColumnSizes

```c

```

### #312 [LC 119. 杨辉三角 II](https://leetcode.cn/problems/pascals-triangle-ii/)

- **难度**：简单 ｜ **来源**：`滚动数组` ｜ **要点**：从右向左一维原地更新

```c

```

### #313 [LC 13. 罗马数字转整数](https://leetcode.cn/problems/roman-to-integer/)

- **难度**：简单 ｜ **来源**：`模拟` ｜ **要点**：左小右大则减去当前值

```c

```

### #314 [LC 657. 机器人能否返回原点](https://leetcode.cn/problems/robot-return-to-origin/)

- **难度**：简单 ｜ **来源**：`模拟` ｜ **要点**：统计 x/y 归零

```c

```

### #315 [洛谷 P2670 扫雷游戏](https://www.luogu.com.cn/problem/P2670)

- **难度**：普及 - ｜ **来源**：`洛谷 #106` ｜ **要点**：八方向数组模板题

```c

```

### #316 [洛谷 P1601 A+B Problem（高精）](https://www.luogu.com.cn/problem/P1601)

- **难度**：普及 - ｜ **来源**：`洛谷 #106` ｜ **要点**：纯 C 高精加模板

```c

```

### #317 [洛谷 P1303 A*B Problem（高精）](https://www.luogu.com.cn/problem/P1303)

- **难度**：普及 - ｜ **来源**：`洛谷 #106` ｜ **要点**：纯 C 高精乘模板

```c

```

### #318 [LC 59. 螺旋矩阵 II](https://leetcode.cn/problems/spiral-matrix-ii/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：四边界收缩法最稳

```c

```

### #319 [LC 54. 螺旋矩阵](https://leetcode.cn/problems/spiral-matrix/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：每圈更新 top/bottom/left/right

```c

```

### #320 [LC 48. 旋转图像](https://leetcode.cn/problems/rotate-image/)

- **难度**：中等 ｜ **来源**：`矩阵技巧` ｜ **要点**：先转置再每行翻转，顺时针 90°

```c

```

### #321 [LC 73. 矩阵置零](https://leetcode.cn/problems/set-matrix-zeroes/)

- **难度**：中等 ｜ **来源**：`矩阵模拟` ｜ **要点**：首行首列复用做标记

```c

```

### #322 [LC 289. 生命游戏](https://leetcode.cn/problems/game-of-life/)

- **难度**：中等 ｜ **来源**：`矩阵模拟` ｜ **要点**：用 2/-1 临时状态原地更新

```c

```

### #323 [LC 498. 对角线遍历](https://leetcode.cn/problems/diagonal-traverse/)

- **难度**：中等 ｜ **来源**：`矩阵模拟` ｜ **要点**：按 i+j 奇偶控制方向

```c

```

### #324 [LC 12. 整数转罗马数字](https://leetcode.cn/problems/integer-to-roman/)

- **难度**：中等 ｜ **来源**：`模拟` ｜ **要点**：13 档数值表从大到小减

```c

```

### #325 [LC 1041. 困于环中的机器人](https://leetcode.cn/problems/robot-bounded-in-circle/)

- **难度**：中等 ｜ **来源**：`模拟` ｜ **要点**：一轮后回原点或朝向非北

```c

```

### #326 [LC 874. 模拟行走机器人](https://leetcode.cn/problems/walking-robot-simulation/)

- **难度**：中等 ｜ **来源**：`模拟` ｜ **要点**：方向数组 + 障碍查找

```c

```

## P2.1 · 链表核心操作（24 题）

### #327 [LC 203. 移除链表元素](https://leetcode.cn/problems/remove-linked-list-elements/)

- **难度**：简单 ｜ **来源**：`随想录` ｜ **要点**：dummyHead 删除模板
- **状态**：已在 [01-test](../01-test/) 中完成（可按需复刷）

```c

```

### #328 [LC 206. 反转链表](https://leetcode.cn/problems/reverse-linked-list/)

- **难度**：简单 ｜ **来源**：`随想录` ｜ **要点**：迭代三指针或头插法
- **状态**：已在 [01-test](../01-test/) 中完成（可按需复刷）

```c

```

### #329 [面试题 02.07. 链表相交](https://leetcode.cn/problems/intersection-of-two-linked-lists-lcci/)

- **难度**：简单 ｜ **来源**：`随想录` ｜ **要点**：对齐长度或走完换链
- **状态**：已在 [01-test](../01-test/) 中完成（可按需复刷）

```c

```

### #330 [LC 141. 环形链表](https://leetcode.cn/problems/linked-list-cycle/)

- **难度**：简单 ｜ **来源**：`灵神链表` ｜ **要点**：快慢指针相遇判环

```c

```

### #331 [LC 876. 链表的中间结点](https://leetcode.cn/problems/middle-of-the-linked-list/)

- **难度**：简单 ｜ **来源**：`灵神链表` ｜ **要点**：快走二慢走一

```c

```

### #332 [LC 234. 回文链表](https://leetcode.cn/problems/palindrome-linked-list/)

- **难度**：简单 ｜ **来源**：`灵神链表` ｜ **要点**：找中点 + 反转后半 + 比对

```c

```

### #333 [LC 21. 合并两个有序链表](https://leetcode.cn/problems/merge-two-sorted-lists/)

- **难度**：简单 ｜ **来源**：`灵神链表` ｜ **要点**：dummyHead 尾插

```c

```

### #334 [LC 83. 删除排序链表中的重复元素](https://leetcode.cn/problems/remove-duplicates-from-sorted-list/)

- **难度**：简单 ｜ **来源**：`灵神链表` ｜ **要点**：相同跳过 cur->next

```c

```

### #335 [LC 707. 设计链表](https://leetcode.cn/problems/design-linked-list/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：原 01-test 跳过，补齐手写结构体

```c

```

### #336 [LC 92. 反转链表 II](https://leetcode.cn/problems/reverse-linked-list-ii/)

- **难度**：中等 ｜ **来源**：`灵神链表` ｜ **要点**：定位 left 前驱后局部反转

```c

```

### #337 [LC 24. 两两交换链表中的节点](https://leetcode.cn/problems/swap-nodes-in-pairs/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：dummyHead 每次调整三条指针

```c

```

### #338 [LC 19. 删除链表的倒数第 N 个结点](https://leetcode.cn/problems/remove-nth-node-from-end-of-list/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：快慢指针间隔 n
- **状态**：已在 [01-test](../01-test/) 中完成（可按需复刷）

```c

```

### #339 [LC 142. 环形链表 II](https://leetcode.cn/problems/linked-list-cycle-ii/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：相遇后一指针回 head 同速
- **状态**：已在 [01-test](../01-test/) 中完成（可按需复刷）

```c

```

### #340 [LC 2. 两数相加](https://leetcode.cn/problems/add-two-numbers/)

- **难度**：中等 ｜ **来源**：`模拟/链表` ｜ **要点**：维护进位 carry 尾插新节点

```c

```

### #341 [LC 82. 删除排序链表中的重复元素 II](https://leetcode.cn/problems/remove-duplicates-from-sorted-list-ii/)

- **难度**：中等 ｜ **来源**：`灵神链表` ｜ **要点**：dummyHead 整段跳过

```c

```

### #342 [LC 61. 旋转链表](https://leetcode.cn/problems/rotate-list/)

- **难度**：中等 ｜ **来源**：`链表` ｜ **要点**：连成环后在 n - k%n 处断开

```c

```

### #343 [LC 86. 分隔链表](https://leetcode.cn/problems/partition-list/)

- **难度**：中等 ｜ **来源**：`链表` ｜ **要点**：维护 small/large 两条链表拼接

```c

```

### #344 [LC 143. 重排链表](https://leetcode.cn/problems/reorder-list/)

- **难度**：中等 ｜ **来源**：`灵神链表` ｜ **要点**：中点 + 反转 + 交替合并

```c

```

### #345 [LC 148. 排序链表](https://leetcode.cn/problems/sort-list/)

- **难度**：中等 ｜ **来源**：`链表/归并` ｜ **要点**：自顶向下归并排序 O(n log n)

```c

```

### #346 [LC 328. 奇偶链表](https://leetcode.cn/problems/odd-even-linked-list/)

- **难度**：中等 ｜ **来源**：`链表` ｜ **要点**：原地拆分奇偶再首尾相连

```c

```

### #347 [LC 138. 随机链表的复制](https://leetcode.cn/problems/copy-list-with-random-pointer/)

- **难度**：中等 ｜ **来源**：`链表进阶` ｜ **要点**：原地交错复制 O(1) 空间再拆分

```c

```

### #348 [LC 445. 两数相加 II](https://leetcode.cn/problems/add-two-numbers-ii/)

- **难度**：中等 ｜ **来源**：`链表/栈` ｜ **要点**：双链表反转后跑 LC 2 再反转

```c

```

### #349 [LC 25. K 个一组翻转链表](https://leetcode.cn/problems/reverse-nodes-in-k-group/)

- **难度**：困难 ｜ **来源**：`灵神链表` ｜ **要点**：先数长度 >=k 再反转接回

```c

```

### #350 [LC 23. 合并 K 个升序链表](https://leetcode.cn/problems/merge-k-sorted-lists/)

- **难度**：困难 ｜ **来源**：`分治/归并` ｜ **要点**：纯 C 分治两两合并最干净

```c

```

## P2.2 · 栈、队列与表达式/括号匹配（24 题）

### #351 [LC 20. 有效的括号](https://leetcode.cn/problems/valid-parentheses/)

- **难度**：简单 ｜ **来源**：`随想录` ｜ **要点**：数组模拟字符栈模板

```c

```

### #352 [LC 232. 用栈实现队列](https://leetcode.cn/problems/implement-queue-using-stacks/)

- **难度**：简单 ｜ **来源**：`随想录` ｜ **要点**：输入栈 + 输出栈均摊 O(1)

```c

```

### #353 [LC 225. 用队列实现栈](https://leetcode.cn/problems/implement-stack-using-queues/)

- **难度**：简单 ｜ **来源**：`随想录` ｜ **要点**：单队列尾部元素倒回

```c

```

### #354 [LC 682. 棒球比赛](https://leetcode.cn/problems/baseball-game/)

- **难度**：简单 ｜ **来源**：`栈模拟` ｜ **要点**：按指令维护得分栈

```c

```

### #355 [LC 933. 最近的请求次数](https://leetcode.cn/problems/number-of-recent-calls/)

- **难度**：简单 ｜ **来源**：`队列` ｜ **要点**：队头弹出 < t-3000

```c

```

### #356 [LC 2073. 买票需要的时间](https://leetcode.cn/problems/time-needed-to-buy-tickets/)

- **难度**：简单 ｜ **来源**：`队列/数学` ｜ **要点**：一次遍历算每人买票贡献

```c

```

### #357 [LC 155. 最小栈](https://leetcode.cn/problems/min-stack/)

- **难度**：中等 ｜ **来源**：`栈设计` ｜ **要点**：同步维护 min 数组栈

```c

```

### #358 [LC 150. 逆波兰表达式求值](https://leetcode.cn/problems/evaluate-reverse-polish-notation/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：atoi/strtol + 注意操作数顺序

```c

```

### #359 [LC 227. 基本计算器 II](https://leetcode.cn/problems/basic-calculator-ii/)

- **难度**：中等 ｜ **来源**：`表达式模拟` ｜ **要点**：乘除即算，加减入栈最后求和

```c

```

### #360 [LC 71. 简化路径](https://leetcode.cn/problems/simplify-path/)

- **难度**：中等 ｜ **来源**：`栈/字符串` ｜ **要点**：按 / 拆分处理 . 与 ..

```c

```

### #361 [LC 946. 验证栈序列](https://leetcode.cn/problems/validate-stack-sequences/)

- **难度**：中等 ｜ **来源**：`栈模拟` ｜ **要点**：边压栈边循环弹栈顶

```c

```

### #362 [LC 856. 括号的分数](https://leetcode.cn/problems/score-of-parentheses/)

- **难度**：中等 ｜ **来源**：`栈/深度` ｜ **要点**：遇到 () 累加 1 << depth

```c

```

### #363 [LC 921. 使括号有效的最少添加](https://leetcode.cn/problems/minimum-add-to-make-parentheses-valid/)

- **难度**：中等 ｜ **来源**：`计数模拟` ｜ **要点**：统计失配左括号与右括号

```c

```

### #364 [LC 1249. 移除无效的括号](https://leetcode.cn/problems/minimum-remove-to-make-valid-parentheses/)

- **难度**：中等 ｜ **来源**：`栈` ｜ **要点**：存下标标记非法括号后重建

```c

```

### #365 [LC 678. 有效的括号字符串](https://leetcode.cn/problems/valid-parenthesis-string/)

- **难度**：中等 ｜ **来源**：`贪心/范围` ｜ **要点**：维护未匹配左括号 [lo, hi]

```c

```

### #366 [LC 1209. 删除字符串中的所有相邻重复项 II](https://leetcode.cn/problems/remove-all-adjacent-duplicates-in-string-ii/)

- **难度**：中等 ｜ **来源**：`栈` ｜ **要点**：字符栈 + 连续频次栈

```c

```

### #367 [LC 735. 小行星碰撞](https://leetcode.cn/problems/asteroid-collision/)

- **难度**：中等 ｜ **来源**：`栈模拟` ｜ **要点**：仅左正右负发生碰撞

```c

```

### #368 [LC 2390. 从字符串中移除星号](https://leetcode.cn/problems/removing-stars-from-a-string/)

- **难度**：中等 ｜ **来源**：`栈` ｜ **要点**：遇 * 退栈

```c

```

### #369 [LC 641. 设计循环双端队列](https://leetcode.cn/problems/design-circular-deque/)

- **难度**：中等 ｜ **来源**：`队列设计` ｜ **要点**：环形取模 (idx + cap) % cap

```c

```

### #370 [LC 622. 设计循环队列](https://leetcode.cn/problems/design-circular-queue/)

- **难度**：中等 ｜ **来源**：`队列设计` ｜ **要点**：head/tail/count 最防错

```c

```

### #371 [LC 649. Dota2 参议院](https://leetcode.cn/problems/dota2-senate/)

- **难度**：中等 ｜ **来源**：`双队列` ｜ **要点**：存下标轮流比较 +n 入队

```c

```

### #372 [LC 950. 按递增顺序显示卡牌](https://leetcode.cn/problems/reveal-cards-in-increasing-order/)

- **难度**：中等 ｜ **来源**：`队列模拟` ｜ **要点**：逆向模拟或队列分配下标

```c

```

### #373 [LC 224. 基本计算器](https://leetcode.cn/problems/basic-calculator/)

- **难度**：困难 ｜ **来源**：`表达式模拟` ｜ **要点**：符号栈处理括号嵌套

```c

```

### #374 [LC 32. 最长有效括号](https://leetcode.cn/problems/longest-valid-parentheses/)

- **难度**：困难 ｜ **来源**：`栈/DP` ｜ **要点**：栈底垫 -1 计算长度差

```c

```

## P2.3 · 二叉树、BST 与 Trie（40 题）

### #375 [LC 144. 二叉树的前序遍历](https://leetcode.cn/problems/binary-tree-preorder-traversal/)

- **难度**：简单 ｜ **来源**：`随想录` ｜ **要点**：递归模板，注意返回值大小
- **状态**：已在 [01-test](../01-test/) 中完成（可按需复刷）

```c

```

### #376 [LC 145. 二叉树的后序遍历](https://leetcode.cn/problems/binary-tree-postorder-traversal/)

- **难度**：简单 ｜ **来源**：`随想录` ｜ **要点**：递归模板
- **状态**：已在 [01-test](../01-test/) 中完成（可按需复刷）

```c

```

### #377 [LC 94. 二叉树的中序遍历](https://leetcode.cn/problems/binary-tree-inorder-traversal/)

- **难度**：简单 ｜ **来源**：`随想录` ｜ **要点**：BST 中序即有序
- **状态**：已在 [01-test](../01-test/) 中完成（可按需复刷）

```c

```

### #378 [LC 637. 二叉树的层平均值](https://leetcode.cn/problems/average-of-levels-in-binary-tree/)

- **难度**：简单 ｜ **来源**：`随想录` ｜ **要点**：每层求和用 double/long long

```c

```

### #379 [LC 226. 翻转二叉树](https://leetcode.cn/problems/invert-binary-tree/)

- **难度**：简单 ｜ **来源**：`随想录` ｜ **要点**：先序或后序交换左右
- **状态**：已在 [01-test](../01-test/) 中完成（可按需复刷）

```c

```

### #380 [LC 101. 对称二叉树](https://leetcode.cn/problems/symmetric-tree/)

- **难度**：简单 ｜ **来源**：`随想录` ｜ **要点**：推荐纯返回值无全局变量写法
- **状态**：已在 [01-test](../01-test/) 中完成（可按需复刷）

```c

```

### #381 [LC 100. 相同的树](https://leetcode.cn/problems/same-tree/)

- **难度**：简单 ｜ **来源**：`灵神二叉树` ｜ **要点**：对称二叉树的简化版

```c

```

### #382 [LC 572. 另一棵树的子树](https://leetcode.cn/problems/subtree-of-another-tree/)

- **难度**：简单 ｜ **来源**：`灵神二叉树` ｜ **要点**：双重递归调用 isSameTree

```c

```

### #383 [LC 104. 二叉树的最大深度](https://leetcode.cn/problems/maximum-depth-of-binary-tree/)

- **难度**：简单 ｜ **来源**：`随想录` ｜ **要点**：max(l, r) + 1
- **状态**：已在 [01-test](../01-test/) 中完成（可按需复刷）

```c

```

### #384 [LC 111. 二叉树的最小深度](https://leetcode.cn/problems/minimum-depth-of-binary-tree/)

- **难度**：简单 ｜ **来源**：`随想录` ｜ **要点**：注意单侧为空不算叶子
- **状态**：已在 [01-test](../01-test/) 中完成（可按需复刷）

```c

```

### #385 [LC 222. 完全二叉树的节点个数](https://leetcode.cn/problems/count-complete-tree-nodes/)

- **难度**：简单 ｜ **来源**：`随想录` ｜ **要点**：判满二叉树直接 1<<h - 1
- **状态**：已在 [01-test](../01-test/) 中完成（可按需复刷）

```c

```

### #386 [LC 110. 平衡二叉树](https://leetcode.cn/problems/balanced-binary-tree/)

- **难度**：简单 ｜ **来源**：`随想录` ｜ **要点**：后序返回 -1 表示已失衡
- **状态**：已在 [01-test](../01-test/) 中完成（可按需复刷）

```c

```

### #387 [LC 543. 二叉树的直径](https://leetcode.cn/problems/diameter-of-binary-tree/)

- **难度**：简单 ｜ **来源**：`灵神二叉树` ｜ **要点**：后序维护 max(l + r)

```c

```

### #388 [LC 257. 二叉树的所有路径](https://leetcode.cn/problems/binary-tree-paths/)

- **难度**：简单 ｜ **来源**：`随想录` ｜ **要点**：路径数组回溯 + sprintf

```c

```

### #389 [LC 404. 左叶子之和](https://leetcode.cn/problems/sum-of-left-leaves/)

- **难度**：简单 ｜ **来源**：`随想录` ｜ **要点**：由父节点判断左子是否为叶

```c

```

### #390 [LC 112. 路径总和](https://leetcode.cn/problems/path-sum/)

- **难度**：简单 ｜ **来源**：`随想录` ｜ **要点**：注意负数节点，叶子才判定

```c

```

### #391 [LC 617. 合并二叉树](https://leetcode.cn/problems/merge-two-binary-trees/)

- **难度**：简单 ｜ **来源**：`随想录` ｜ **要点**：同步先序递归合并

```c

```

### #392 [LC 700. 二叉搜索树中的搜索](https://leetcode.cn/problems/search-in-a-binary-search-tree/)

- **难度**：简单 ｜ **来源**：`随想录` ｜ **要点**：利用有序性单边迭代

```c

```

### #393 [LC 530. 二叉搜索树的最小绝对差](https://leetcode.cn/problems/minimum-absolute-difference-in-bst/)

- **难度**：简单 ｜ **来源**：`随想录` ｜ **要点**：中序记录 pre 指针

```c

```

### #394 [LC 108. 将有序数组转换为二叉搜索树](https://leetcode.cn/problems/convert-sorted-array-to-binary-search-tree/)

- **难度**：简单 ｜ **来源**：`随想录` ｜ **要点**：取 mid 保证高度平衡

```c

```

### #395 [LC 501. 二叉搜索树中的众数](https://leetcode.cn/problems/find-mode-in-binary-search-tree/)

- **难度**：简单 ｜ **来源**：`随想录` ｜ **要点**：BST 中序记录 pre 与 curCnt

```c

```

### #396 [LC 102. 二叉树的层序遍历](https://leetcode.cn/problems/binary-tree-level-order-traversal/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：补齐！静态队列 + returnColumnSizes

```c

```

### #397 [LC 107. 二叉树的层序遍历 II](https://leetcode.cn/problems/binary-tree-level-order-traversal-ii/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：层序结果首尾翻转

```c

```

### #398 [LC 103. 二叉树的锯齿形层序遍历](https://leetcode.cn/problems/binary-tree-zigzag-level-order-traversal/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：偶数层逆序写入

```c

```

### #399 [LC 199. 二叉树的右视图](https://leetcode.cn/problems/binary-tree-right-side-view/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：层序每层末节点或右优先 DFS

```c

```

### #400 [LC 515. 在每个树行中找最大值](https://leetcode.cn/problems/find-largest-value-in-each-tree-row/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：层序维护每层 INT_MIN 起步

```c

```

### #401 [LC 513. 找树左下角的值](https://leetcode.cn/problems/find-bottom-left-tree-value/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：层序每层首节点或最深先序

```c

```

### #402 [LC 113. 路径总和 II](https://leetcode.cn/problems/path-sum-ii/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：DFS 回溯记录路径 copy

```c

```

### #403 [LC 129. 求根节点到叶节点数字之和](https://leetcode.cn/problems/sum-root-to-leaf-numbers/)

- **难度**：中等 ｜ **来源**：`灵神二叉树` ｜ **要点**：先序携带 cur*10+val

```c

```

### #404 [LC 106. 从中序与后序遍历序列构造二叉树](https://leetcode.cn/problems/construct-binary-tree-from-inorder-and-postorder-traversal/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：考研 408 经典必会

```c

```

### #405 [LC 105. 从前序与中序遍历序列构造二叉树](https://leetcode.cn/problems/construct-binary-tree-from-preorder-and-inorder-traversal/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：传指针偏移免复制数组

```c

```

### #406 [LC 654. 最大二叉树](https://leetcode.cn/problems/maximum-binary-tree/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：区间找最大值做根

```c

```

### #407 [LC 98. 验证二叉搜索树](https://leetcode.cn/problems/validate-binary-search-tree/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：开区间 (lo, hi) 用 LONG_MIN/MAX

```c

```

### #408 [LC 236. 二叉树的最近公共祖先](https://leetcode.cn/problems/lowest-common-ancestor-of-a-binary-tree/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：后序返回 p/q/root

```c

```

### #409 [LC 235. 二叉搜索树的最近公共祖先](https://leetcode.cn/problems/lowest-common-ancestor-of-a-binary-search-tree/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：值同侧单边走

```c

```

### #410 [LC 701. 二叉搜索树中的插入操作](https://leetcode.cn/problems/insert-into-a-binary-search-tree/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：空节点 malloc 新节点返回

```c

```

### #411 [LC 450. 删除二叉搜索树中的节点](https://leetcode.cn/problems/delete-node-in-a-bst/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：双子情况找右子树最小节点

```c

```

### #412 [LC 538. 把二叉搜索树转换为累加树](https://leetcode.cn/problems/convert-bst-to-greater-tree/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：反中序（右 - 根-左）累加

```c

```

### #413 [LC 669. 修剪二叉搜索树](https://leetcode.cn/problems/trim-a-binary-search-tree/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：递归砍掉越界整棵子树

```c

```

### #414 [LC 208. 实现 Trie (前缀树)](https://leetcode.cn/problems/implement-trie-prefix-tree/)

- **难度**：中等 ｜ **来源**：`数据结构` ｜ **要点**：struct Trie { Trie* ch[26]; bool end; }

```c

```

## P2.4 · 递归、回溯、组合与排列（29 题）

### #415 [洛谷 P2241 统计方形（数据加强版）](https://www.luogu.com.cn/problem/P2241)

- **难度**：普及 - ｜ **来源**：`洛谷 #108` ｜ **要点**：原 01-test 留空，公式 O(n)

```c

```

### #416 [洛谷 P1036 选数](https://www.luogu.com.cn/problem/P1036)

- **难度**：普及 - ｜ **来源**：`洛谷 #108/#112` ｜ **要点**：组合枚举 + 质数判定

```c

```

### #417 [洛谷 P1157 组合的输出](https://www.luogu.com.cn/problem/P1157)

- **难度**：普及 - ｜ **来源**：`洛谷 #108` ｜ **要点**：DFS 按字典序输出

```c

```

### #418 [洛谷 P1706 全排列问题](https://www.luogu.com.cn/problem/P1706)

- **难度**：普及 - ｜ **来源**：`洛谷 #108` ｜ **要点**：DFS 全排列模板

```c

```

### #419 [洛谷 P1464 Function](https://www.luogu.com.cn/problem/P1464)

- **难度**：普及 - ｜ **来源**：`洛谷 #109` ｜ **要点**：记忆化递归标准模板

```c

```

### #420 [洛谷 P1928 外星密码](https://www.luogu.com.cn/problem/P1928)

- **难度**：普及 - ｜ **来源**：`洛谷 #109` ｜ **要点**：嵌套字符串递归解压

```c

```

### #421 [LC 77. 组合](https://leetcode.cn/problems/combinations/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：回溯 + 剪枝 i <= n-(k-len)+1

```c

```

### #422 [LC 216. 组合总和 III](https://leetcode.cn/problems/combination-sum-iii/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：长度 k 与目标和 n 双剪枝

```c

```

### #423 [LC 17. 电话号码的字母组合](https://leetcode.cn/problems/letter-combinations-of-a-phone-number/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：字符映射表 + 深度回溯

```c

```

### #424 [LC 39. 组合总和](https://leetcode.cn/problems/combination-sum/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：可重复选，下次传 i 不传 i+1

```c

```

### #425 [LC 40. 组合总和 II](https://leetcode.cn/problems/combination-sum-ii/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：排序 + 同层 i>start 跳过重复

```c

```

### #426 [LC 78. 子集](https://leetcode.cn/problems/subsets/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：每个节点都收集结果

```c

```

### #427 [LC 90. 子集 II](https://leetcode.cn/problems/subsets-ii/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：排序 + 同层去重

```c

```

### #428 [LC 491. 非递减子序列](https://leetcode.cn/problems/non-decreasing-subsequences/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：不可排序，本层 used[201] 去重

```c

```

### #429 [LC 46. 全排列](https://leetcode.cn/problems/permutations/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：used[] 标记模板

```c

```

### #430 [LC 47. 全排列 II](https://leetcode.cn/problems/permutations-ii/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：排序 + !used[i-1] 树层去重

```c

```

### #431 [LC 131. 分割回文串](https://leetcode.cn/problems/palindrome-partitioning/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：预处理回文 DP 表提速

```c

```

### #432 [LC 93. 复原 IP 地址](https://leetcode.cn/problems/restore-ip-addresses/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：4 段、前导零、0~255 检查

```c

```

### #433 [LC 22. 括号生成](https://leetcode.cn/problems/generate-parentheses/)

- **难度**：中等 ｜ **来源**：`灵神回溯` ｜ **要点**：left<n 可放左，right<left 可放右

```c

```

### #434 [LC 79. 单词搜索](https://leetcode.cn/problems/word-search/)

- **难度**：中等 ｜ **来源**：`灵神回溯` ｜ **要点**：网格 DFS 现场改 # 省 visited

```c

```

### #435 [LC 784. 字母大小写全排列](https://leetcode.cn/problems/letter-case-permutation/)

- **难度**：中等 ｜ **来源**：`回溯` ｜ **要点**：字母 ^32 翻转分支

```c

```

### #436 [LC 494. 目标和](https://leetcode.cn/problems/target-sum/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：先写 DFS 理解，后续转 01 背包

```c

```

### #437 [LC 1079. 活字印刷](https://leetcode.cn/problems/letter-tile-possibilities/)

- **难度**：中等 ｜ **来源**：`回溯` ｜ **要点**：26 字母频次数组天然去重

```c

```

### #438 [LC 698. 划分为 k 个相等的子集](https://leetcode.cn/problems/partition-to-k-equal-sum-subsets/)

- **难度**：中等 ｜ **来源**：`回溯剪枝` ｜ **要点**：降序排序 + 跳过相同桶

```c

```

### #439 [LC 306. 累加数](https://leetcode.cn/problems/additive-number/)

- **难度**：中等 ｜ **来源**：`回溯/大数` ｜ **要点**：枚举前两数位置 + 字符串相加验证

```c

```

### #440 [LC 51. N 皇后](https://leetcode.cn/problems/n-queens/)

- **难度**：困难 ｜ **来源**：`随想录` ｜ **要点**：列与双对角线布尔数组 O(1) 冲突

```c

```

### #441 [LC 52. N 皇后 II](https://leetcode.cn/problems/n-queens-ii/)

- **难度**：困难 ｜ **来源**：`回溯` ｜ **要点**：只需统计方案数，纯 C 极清爽

```c

```

### #442 [LC 37. 解数独](https://leetcode.cn/problems/sudoku-solver/)

- **难度**：困难 ｜ **来源**：`随想录` ｜ **要点**：行/列/九宫格状态位图剪枝

```c

```

### #443 [LC 980. 不同路径 III](https://leetcode.cn/problems/unique-paths-iii/)

- **难度**：困难 ｜ **来源**：`25科软改编` ｜ **要点**：25 科软改编方向：网格回溯覆盖所有可走格

```c

```

## P2.5 · 网格图 DFS/BFS 与连通块（28 题）

### #444 [LC 463. 岛屿的周长](https://leetcode.cn/problems/island-perimeter/)

- **难度**：简单 ｜ **来源**：`灵神网格` ｜ **要点**：越界或遇水贡献 +1

```c

```

### #445 [LC 733. 图像渲染](https://leetcode.cn/problems/flood-fill/)

- **难度**：简单 ｜ **来源**：`灵神网格` ｜ **要点**：Flood-Fill 基础，特判同色

```c

```

### #446 [洛谷 P1443 马的遍历](https://www.luogu.com.cn/problem/P1443)

- **难度**：普及 - ｜ **来源**：`洛谷 #112` ｜ **要点**：八跳 BFS 求最短步

```c

```

### #447 [洛谷 P1162 填涂颜色](https://www.luogu.com.cn/problem/P1162)

- **难度**：普及 - ｜ **来源**：`洛谷 #112` ｜ **要点**：外圈 BFS 标出闭合圈

```c

```

### #448 [洛谷 P1596 Lake Counting S](https://www.luogu.com.cn/problem/P1596)

- **难度**：普及 - ｜ **来源**：`洛谷 #112` ｜ **要点**：八方向连通块计数

```c

```

### #449 [洛谷 P1605 迷宫](https://www.luogu.com.cn/problem/P1605)

- **难度**：普及 - ｜ **来源**：`洛谷 #112` ｜ **要点**：DFS 回溯路径方案数

```c

```

### #450 [洛谷 P1135 奇怪的电梯](https://www.luogu.com.cn/problem/P1135)

- **难度**：普及 - ｜ **来源**：`洛谷 #112` ｜ **要点**：一维 BFS 最少按键

```c

```

### #451 [LC 695. 岛屿的最大面积](https://leetcode.cn/problems/max-area-of-island/)

- **难度**：中等 ｜ **来源**：`灵神网格` ｜ **要点**：DFS 返回连通块大小

```c

```

### #452 [LC 1020. 飞地的数量](https://leetcode.cn/problems/number-of-enclaves/)

- **难度**：中等 ｜ **来源**：`灵神网格` ｜ **要点**：从四条边出发淹掉靠边陆地

```c

```

### #453 [LC 1254. 统计封闭岛屿的数目](https://leetcode.cn/problems/number-of-closed-islands/)

- **难度**：中等 ｜ **来源**：`灵神网格` ｜ **要点**：同 1020，先淹边界再数内部

```c

```

### #454 [LC 130. 被围绕的区域](https://leetcode.cn/problems/surrounded-regions/)

- **难度**：中等 ｜ **来源**：`灵神网格` ｜ **要点**：边界 O 标 #，剩余 O 改 X

```c

```

### #455 [LC 417. 太平洋大西洋水流问题](https://leetcode.cn/problems/pacific-atlantic-water-flow/)

- **难度**：中等 ｜ **来源**：`灵神网格` ｜ **要点**：从海洋逆向高处 DFS 两次

```c

```

### #456 [LC 1905. 统计子岛屿](https://leetcode.cn/problems/count-sub-islands/)

- **难度**：中等 ｜ **来源**：`灵神网格` ｜ **要点**：遍历 grid2 时同步判 grid1

```c

```

### #457 [LC 2658. 网格图中鱼的最大数目](https://leetcode.cn/problems/maximum-number-of-fish-in-a-grid/)

- **难度**：中等 ｜ **来源**：`灵神网格` ｜ **要点**：带权连通块最大和

```c

```

### #458 [LC 1034. 边界着色](https://leetcode.cn/problems/coloring-a-border/)

- **难度**：中等 ｜ **来源**：`灵神网格` ｜ **要点**：只染连通块边界格，防误判

```c

```

### #459 [LC 994. 腐烂的橘子](https://leetcode.cn/problems/rotting-oranges/)

- **难度**：中等 ｜ **来源**：`灵神网格` ｜ **要点**：多源 BFS 层序扩散模板

```c

```

### #460 [LC 542. 01 矩阵](https://leetcode.cn/problems/01-matrix/)

- **难度**：中等 ｜ **来源**：`灵神网格` ｜ **要点**：所有 0 入队跑多源 BFS

```c

```

### #461 [LC 1162. 地图分析](https://leetcode.cn/problems/as-far-from-land-as-possible/)

- **难度**：中等 ｜ **来源**：`灵神网格` ｜ **要点**：多源 BFS 最远距离

```c

```

### #462 [LC 1091. 二进制矩阵中的最短路径](https://leetcode.cn/problems/shortest-path-in-binary-matrix/)

- **难度**：中等 ｜ **来源**：`灵神网格` ｜ **要点**：八方向 BFS 最短路

```c

```

### #463 [LC 1926. 迷宫中离入口最近的出口](https://leetcode.cn/problems/nearest-exit-from-entrance-in-maze/)

- **难度**：中等 ｜ **来源**：`灵神网格` ｜ **要点**：四方向 BFS 注意排除入口

```c

```

### #464 [LC 1765. 地图中的最高点](https://leetcode.cn/problems/map-of-highest-peak/)

- **难度**：中等 ｜ **来源**：`灵神网格` ｜ **要点**：同 542 多源 BFS 填高度

```c

```

### #465 [LC 934. 最短的桥](https://leetcode.cn/problems/shortest-bridge/)

- **难度**：中等 ｜ **来源**：`灵神网格` ｜ **要点**：先 DFS 标一岛再多源 BFS 找二岛

```c

```

### #466 [LC 279. 完全平方数](https://leetcode.cn/problems/perfect-squares/)

- **难度**：中等 ｜ **来源**：`随想录/BFS` ｜ **要点**：可 BFS 最短步或完全背包

```c

```

### #467 [LC 752. 打开转盘锁](https://leetcode.cn/problems/open-the-lock/)

- **难度**：中等 ｜ **来源**：`BFS` ｜ **要点**：4 位数字 10000 状态空间 BFS

```c

```

### #468 [洛谷 P1219 八皇后](https://www.luogu.com.cn/problem/P1219)

- **难度**：普及 + ｜ **来源**：`洛谷 #112` ｜ **要点**：经典 DFS + 对角线标记

```c

```

### #469 [洛谷 P2895 Meteor Shower S](https://www.luogu.com.cn/problem/P2895)

- **难度**：普及/提高 - ｜ **来源**：`洛谷 #112` ｜ **要点**：预处理最早坠落时间 + BFS

```c

```

### #470 [LC 827. 最大人工岛](https://leetcode.cn/problems/making-a-large-island/)

- **难度**：困难 ｜ **来源**：`灵神网格` ｜ **要点**：给岛屿编号记面积，枚举 0 合并

```c

```

### #471 [LC 127. 单词接龙](https://leetcode.cn/problems/word-ladder/)

- **难度**：困难 ｜ **来源**：`随想录/BFS` ｜ **要点**：逐位改字母找邻居 BFS

```c

```

## P2.6 · 动态规划基础：线性、路径、子数组与 LIS（27 题）

### #472 [LC 70. 爬楼梯](https://leetcode.cn/problems/climbing-stairs/)

- **难度**：简单 ｜ **来源**：`随想录/灵神` ｜ **要点**：f[i] = f[i-1] + f[i-2]

```c

```

### #473 [LC 746. 使用最小花费爬楼梯](https://leetcode.cn/problems/min-cost-climbing-stairs/)

- **难度**：简单 ｜ **来源**：`随想录/灵神` ｜ **要点**：注意终点是 n

```c

```

### #474 [LC 1137. 第 N 个泰波那契数](https://leetcode.cn/problems/n-th-tribonacci-number/)

- **难度**：简单 ｜ **来源**：`灵神DP` ｜ **要点**：三项递推滚动变量

```c

```

### #475 [洛谷 P1255 数楼梯](https://www.luogu.com.cn/problem/P1255)

- **难度**：普及 - ｜ **来源**：`洛谷 #109` ｜ **要点**：斐波那契 + 高精度加法

```c

```

### #476 [洛谷 P1002 过河卒](https://www.luogu.com.cn/problem/P1002)

- **难度**：普及 - ｜ **来源**：`洛谷 #109` ｜ **要点**：二维递推避马控点，long long

```c

```

### #477 [洛谷 P1216 数字三角形](https://www.luogu.com.cn/problem/P1216)

- **难度**：普及 - ｜ **来源**：`洛谷DP` ｜ **要点**：经典自底向上 DP

```c

```

### #478 [LC 62. 不同路径](https://leetcode.cn/problems/unique-paths/)

- **难度**：中等 ｜ **来源**：`随想录/灵神` ｜ **要点**：二维路径基础

```c

```

### #479 [LC 63. 不同路径 II](https://leetcode.cn/problems/unique-paths-ii/)

- **难度**：中等 ｜ **来源**：`随想录/灵神` ｜ **要点**：障碍格 dp 清零

```c

```

### #480 [LC 64. 最小路径和](https://leetcode.cn/problems/minimum-path-sum/)

- **难度**：中等 ｜ **来源**：`灵神DP` ｜ **要点**：第一行第一列前缀初始化

```c

```

### #481 [LC 120. 三角形最小路径和](https://leetcode.cn/problems/triangle/)

- **难度**：中等 ｜ **来源**：`灵神DP` ｜ **要点**：自底向上原地压缩 O(n)

```c

```

### #482 [LC 931. 下降路径最小和](https://leetcode.cn/problems/minimum-falling-path-sum/)

- **难度**：中等 ｜ **来源**：`灵神DP` ｜ **要点**：三方向转移 + 边界保护

```c

```

### #483 [LC 343. 整数拆分](https://leetcode.cn/problems/integer-break/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：j*(i-j) 与 j*dp[i-j]

```c

```

### #484 [LC 96. 不同的二叉搜索树](https://leetcode.cn/problems/unique-binary-search-trees/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：卡特兰数 DP 递推

```c

```

### #485 [LC 53. 最大子数组和](https://leetcode.cn/problems/maximum-subarray/)

- **难度**：中等 ｜ **来源**：`随想录/灵神` ｜ **要点**：Kadane 模板 f=max(f+x, x)

```c

```

### #486 [LC 152. 乘积最大子数组](https://leetcode.cn/problems/maximum-product-subarray/)

- **难度**：中等 ｜ **来源**：`线性DP` ｜ **要点**：同时维护 max 与 min

```c

```

### #487 [LC 918. 环形子数组的最大和](https://leetcode.cn/problems/maximum-sum-circular-subarray/)

- **难度**：中等 ｜ **来源**：`线性DP` ｜ **要点**：max(最大子数组，total-最小)

```c

```

### #488 [LC 1191. K 次串联后最大子数组之和](https://leetcode.cn/problems/k-concatenation-maximum-sub-array/)

- **难度**：中等 ｜ **来源**：`灵神DP` ｜ **要点**：分 k=1 与 k>=2，long long

```c

```

### #489 [LC 300. 最长递增子序列](https://leetcode.cn/problems/longest-increasing-subsequence/)

- **难度**：中等 ｜ **来源**：`随想录/灵神` ｜ **要点**：O(n^2) DP + 贪心二分 O(nlogn)

```c

```

### #490 [LC 673. 最长递增子序列的个数](https://leetcode.cn/problems/number-of-longest-increasing-subsequence/)

- **难度**：中等 ｜ **来源**：`线性DP` ｜ **要点**：同时维护 len[] 和 cnt[]

```c

```

### #491 [LC 1626. 无矛盾的最佳球队](https://leetcode.cn/problems/best-team-with-no-conflicts/)

- **难度**：中等 ｜ **来源**：`LIS变体` ｜ **要点**：按分数年龄排序求最大和 LIS

```c

```

### #492 [LC 198. 打家劫舍](https://leetcode.cn/problems/house-robber/)

- **难度**：中等 ｜ **来源**：`随想录/灵神` ｜ **要点**：选或不选模板

```c

```

### #493 [LC 213. 打家劫舍 II](https://leetcode.cn/problems/house-robber-ii/)

- **难度**：中等 ｜ **来源**：`随想录/灵神` ｜ **要点**：拆 [0,n-2] 与 [1,n-1]

```c

```

### #494 [LC 740. 删除并获得点数](https://leetcode.cn/problems/delete-and-earn/)

- **难度**：中等 ｜ **来源**：`灵神DP` ｜ **要点**：值域求和后转打家劫舍

```c

```

### #495 [LC 91. 解码方法](https://leetcode.cn/problems/decode-ways/)

- **难度**：中等 ｜ **来源**：`线性DP` ｜ **要点**：注意前导 0 不可解

```c

```

### #496 [LC 221. 最大正方形](https://leetcode.cn/problems/maximal-square/)

- **难度**：中等 ｜ **来源**：`二维DP` ｜ **要点**：min(上，左，左上) + 1

```c

```

### #497 [LC 1277. 统计全为 1 的正方形子矩阵](https://leetcode.cn/problems/count-square-submatrices-with-all-ones/)

- **难度**：中等 ｜ **来源**：`二维DP` ｜ **要点**：累加 221 的 `dp[i][j]`

```c

```

### #498 [LC 354. 俄罗斯套娃信封问题](https://leetcode.cn/problems/russian-doll-envelopes/)

- **难度**：困难 ｜ **来源**：`LIS进阶` ｜ **要点**：w 升序 h 降序转一维 LIS

```c

```

## P3.1 · 背包 DP 与状态机 DP（26 题）

### #499 [洛谷 P1048 采药](https://www.luogu.com.cn/problem/P1048)

- **难度**：普及 - ｜ **来源**：`洛谷背包` ｜ **要点**：0-1 背包标准模板

```c

```

### #500 [洛谷 P1616 疯狂的采药](https://www.luogu.com.cn/problem/P1616)

- **难度**：普及 - ｜ **来源**：`洛谷背包` ｜ **要点**：完全背包，long long 防爆

```c

```

### #501 [洛谷 P1049 装箱问题](https://www.luogu.com.cn/problem/P1049)

- **难度**：普及 - ｜ **来源**：`洛谷背包` ｜ **要点**：0-1 背包最小剩余空间

```c

```

### #502 [洛谷 P1060 开心的金明](https://www.luogu.com.cn/problem/P1060)

- **难度**：普及 - ｜ **来源**：`洛谷背包` ｜ **要点**：带权值 0-1 背包

```c

```

### #503 [LC 416. 分割等和子集](https://leetcode.cn/problems/partition-equal-subset-sum/)

- **难度**：中等 ｜ **来源**：`随想录/灵神` ｜ **要点**：0-1 背包可行性

```c

```

### #504 [LC 1049. 最后一块石头的重量 II](https://leetcode.cn/problems/last-stone-weight-ii/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：分两堆最小差转 0-1 背包

```c

```

### #505 [LC 474. 一和零](https://leetcode.cn/problems/ones-and-zeroes/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：二维费用 0-1 背包

```c

```

### #506 [LC 322. 零钱兑换](https://leetcode.cn/problems/coin-change/)

- **难度**：中等 ｜ **来源**：`随想录/灵神` ｜ **要点**：完全背包最少硬币，防 INT_MAX+1

```c

```

### #507 [LC 518. 零钱兑换 II](https://leetcode.cn/problems/coin-change-ii/)

- **难度**：中等 ｜ **来源**：`随想录/灵神` ｜ **要点**：完全背包组合数，防无意义溢出

```c

```

### #508 [LC 377. 组合总和 Ⅳ](https://leetcode.cn/problems/combination-sum-iv/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：完全背包排列数，用 unsigned int

```c

```

### #509 [LC 139. 单词拆分](https://leetcode.cn/problems/word-break/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：完全背包判定串可切分

```c

```

### #510 [LC 2915. 和为目标值的最长子序列的长度](https://leetcode.cn/problems/length-of-the-longest-subsequence-that-sums-to-target/)

- **难度**：中等 ｜ **来源**：`灵神背包` ｜ **要点**：0-1 背包求最长

```c

```

### #511 [LC 2787. 将一个数字表示成幂的和的方案数](https://leetcode.cn/problems/ways-to-express-an-integer-as-sum-of-powers/)

- **难度**：中等 ｜ **来源**：`灵神背包` ｜ **要点**：0-1 背包取模 1e9+7

```c

```

### #512 [LC 1155. 掷骰子等于目标和的方法数](https://leetcode.cn/problems/number-of-dice-rolls-with-target-sum/)

- **难度**：中等 ｜ **来源**：`分组背包` ｜ **要点**：递推取模

```c

```

### #513 [LC 309. 买卖股票的最佳时机含冷冻期](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-with-cooldown/)

- **难度**：中等 ｜ **来源**：`随想录/灵神` ｜ **要点**：`f[i][0]` 从 `f[i-2][1]` 转移

```c

```

### #514 [LC 714. 买卖股票的最佳时机含手续费](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-with-transaction-fee/)

- **难度**：中等 ｜ **来源**：`随想录/灵神` ｜ **要点**：卖出或买入时扣 fee

```c

```

### #515 [LC 337. 打家劫舍 III](https://leetcode.cn/problems/house-robber-iii/)

- **难度**：中等 ｜ **来源**：`随想录/树形DP` ｜ **要点**：返回结构体 {rob, skip}

```c

```

### #516 [LC 1186. 删除一次得到子数组最大和](https://leetcode.cn/problems/maximum-subarray-sum-with-one-deletion/)

- **难度**：中等 ｜ **来源**：`状态机DP` ｜ **要点**：未删/已删双状态

```c

```

### #517 [LC 1911. 最大子序列交替和](https://leetcode.cn/problems/maximum-alternating-subsequence-sum/)

- **难度**：中等 ｜ **来源**：`灵神状态机` ｜ **要点**：奇数位/偶数位双状态

```c

```

### #518 [LC 2826. 将三个组排序](https://leetcode.cn/problems/sorting-three-groups/)

- **难度**：中等 ｜ **来源**：`状态机/LIS` ｜ **要点**：非递减 LIS 补集

```c

```

### #519 [LC 2140. 解决智力问题](https://leetcode.cn/problems/solving-questions-with-brainpower/)

- **难度**：中等 ｜ **来源**：`灵神DP` ｜ **要点**：倒序选或不选，long long

```c

```

### #520 [LC 983. 最低票价](https://leetcode.cn/problems/minimum-cost-for-tickets/)

- **难度**：中等 ｜ **来源**：`线性DP` ｜ **要点**：按天数 1/7/30 转移

```c

```

### #521 [LC 1027. 最长等差数列](https://leetcode.cn/problems/longest-arithmetic-subsequence/)

- **难度**：中等 ｜ **来源**：`线性DP` ｜ **要点**：`dp[i][diff+500]` 偏移存差值

```c

```

### #522 [LC 879. 盈利计划](https://leetcode.cn/problems/profitable-schemes/)

- **难度**：困难 ｜ **来源**：`二维0-1背包` ｜ **要点**：至少 profit 压到 max(0, j-p)

```c

```

### #523 [LC 123. 买卖股票的最佳时机 III](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-iii/)

- **难度**：困难 ｜ **来源**：`随想录/灵神` ｜ **要点**：至多 2 笔交易 4 状态

```c

```

### #524 [LC 188. 买卖股票的最佳时机 IV](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-iv/)

- **难度**：困难 ｜ **来源**：`随想录/灵神` ｜ **要点**：k 笔通用状态机

```c

```

## P3.2 · 子序列、编辑距离与回文/区间 DP（24 题）

### #525 [洛谷 P1775 石子合并（弱化版）](https://www.luogu.com.cn/problem/P1775)

- **难度**：普及 - ｜ **来源**：`洛谷区间DP` ｜ **要点**：链式区间 DP + 前缀和

```c

```

### #526 [LC 718. 最长重复子数组](https://leetcode.cn/problems/maximum-length-of-repeated-subarray/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：连续公共子数组二维 DP

```c

```

### #527 [LC 1143. 最长公共子序列](https://leetcode.cn/problems/longest-common-subsequence/)

- **难度**：中等 ｜ **来源**：`随想录/灵神` ｜ **要点**：双序列 LCS 模板

```c

```

### #528 [LC 1035. 不相交的线](https://leetcode.cn/problems/uncrossed-lines/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：与 1143 完全同构

```c

```

### #529 [LC 583. 两个字符串的删除操作](https://leetcode.cn/problems/delete-operation-for-two-strings/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：m + n - 2*LCS

```c

```

### #530 [LC 72. 编辑距离](https://leetcode.cn/problems/edit-distance/)

- **难度**：中等 ｜ **来源**：`随想录/灵神` ｜ **要点**：增删改三转移经典模板

```c

```

### #531 [LC 712. 两个字符串的最小 ASCII 删除和](https://leetcode.cn/problems/minimum-ascii-delete-sum-for-two-strings/)

- **难度**：中等 ｜ **来源**：`LCS变体` ｜ **要点**：权重换成 ASCII 码

```c

```

### #532 [LC 97. 交错字符串](https://leetcode.cn/problems/interleaving-string/)

- **难度**：中等 ｜ **来源**：`双序列DP` ｜ **要点**：`dp[i][j]` 匹配 `s3[i+j-1]`

```c

```

### #533 [LC 647. 回文子串](https://leetcode.cn/problems/palindromic-substrings/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：中心扩展 O(1) 空间

```c

```

### #534 [LC 5. 最长回文子串](https://leetcode.cn/problems/longest-palindromic-substring/)

- **难度**：中等 ｜ **来源**：`经典必刷` ｜ **要点**：中心扩展或二维 DP

```c

```

### #535 [LC 516. 最长回文子序列](https://leetcode.cn/problems/longest-palindromic-subsequence/)

- **难度**：中等 ｜ **来源**：`随想录/灵神` ｜ **要点**：区间 DP，1312 的直接前身

```c

```

### #536 [LC 375. 猜数字大小 II](https://leetcode.cn/problems/guess-number-higher-or-lower-ii/)

- **难度**：中等 ｜ **来源**：`区间DP` ｜ **要点**：极小化极大区间枚举

```c

```

### #537 [LC 1039. 多边形三角剖分的最低得分](https://leetcode.cn/problems/minimum-score-triangulation-of-polygon/)

- **难度**：中等 ｜ **来源**：`灵神区间DP` ｜ **要点**：经典区间枚举 k

```c

```

### #538 [LC 486. 预测赢家](https://leetcode.cn/problems/predict-the-winner/)

- **难度**：中等 ｜ **来源**：`区间博弈DP` ｜ **要点**：先手相对得分差

```c

```

### #539 [LC 877. 石子游戏](https://leetcode.cn/problems/stone-game/)

- **难度**：中等 ｜ **来源**：`区间博弈DP` ｜ **要点**：数学必胜或同 486

```c

```

### #540 [洛谷 P1880 石子合并](https://www.luogu.com.cn/problem/P1880)

- **难度**：普及/提高 - ｜ **来源**：`洛谷区间DP` ｜ **要点**：破环成链经典模板

```c

```

### #541 [洛谷 P1020 导弹拦截](https://www.luogu.com.cn/problem/P1020)

- **难度**：普及/提高 - ｜ **来源**：`洛谷LIS` ｜ **要点**：Dilworth 定理 + 二分 LIS

```c

```

### #542 [LC 115. 不同的子序列](https://leetcode.cn/problems/distinct-subsequences/)

- **难度**：困难 ｜ **来源**：`随想录` ｜ **要点**：unsigned long long 防中间溢出

```c

```

### #543 [LC 312. 戳气球](https://leetcode.cn/problems/burst-balloons/)

- **难度**：困难 ｜ **来源**：`区间DP` ｜ **要点**：开区间 (i,j) 枚举最后戳的 k

```c

```

### #544 [LC 1547. 切棍子的最小成本](https://leetcode.cn/problems/minimum-cost-to-cut-a-stick/)

- **难度**：困难 ｜ **来源**：`灵神区间DP` ｜ **要点**：端点加 0 与 n 后跑区间 DP

```c

```

### #545 [LC 1000. 合并石头的最低成本](https://leetcode.cn/problems/minimum-cost-to-merge-stones/)

- **难度**：困难 ｜ **来源**：`区间DP` ｜ **要点**：判 (n-1)%(k-1)==0

```c

```

### #546 [LC 132. 分割回文串 II](https://leetcode.cn/problems/palindrome-partitioning-ii/)

- **难度**：困难 ｜ **来源**：`划分DP` ｜ **要点**：预处理回文表 + 一维最少切割

```c

```

### #547 [LC 1278. 分割回文串 III](https://leetcode.cn/problems/palindrome-partitioning-iii/)

- **难度**：困难 ｜ **来源**：`划分DP` ｜ **要点**：预计算区间变回文代价

```c

```

### #548 [LC 1312. 让字符串成为回文串的最少插入次数](https://leetcode.cn/problems/minimum-insertion-steps-to-make-a-string-palindrome/)

- **难度**：困难 ｜ **来源**：`22科软 · 灵神区间DP` ｜ **要点**：22 科软原题方向：区间 DP 或 n - LPS（LC 516）

```c

```

## P3.3 · 单调栈、单调队列与堆 / TopK（20 题）

### #549 [LC 496. 下一个更大元素 I](https://leetcode.cn/problems/next-greater-element-i/)

- **难度**：简单 ｜ **来源**：`随想录/灵神` ｜ **要点**：单调栈 + 映射表

```c

```

### #550 [LC 1475. 商品折扣后的最终价格](https://leetcode.cn/problems/final-prices-with-a-special-discount-in-a-shop/)

- **难度**：简单 ｜ **来源**：`灵神单调栈` ｜ **要点**：右侧首个 <= 元素

```c

```

### #551 [LC 1046. 最后一块石头的重量](https://leetcode.cn/problems/last-stone-weight/)

- **难度**：简单 ｜ **来源**：`大根堆` ｜ **要点**：手写大根堆模板入门题

```c

```

### #552 [LC 703. 数据流中的第 K 大元素](https://leetcode.cn/problems/kth-largest-element-in-a-stream/)

- **难度**：简单 ｜ **来源**：`小根堆` ｜ **要点**：维持容量 k 的小根堆

```c

```

### #553 [洛谷 P1090 合并果子](https://www.luogu.com.cn/problem/P1090)

- **难度**：普及 - ｜ **来源**：`洛谷 #110` ｜ **要点**：哈夫曼小根堆模板，long long

```c

```

### #554 [LC 739. 每日温度](https://leetcode.cn/problems/daily-temperatures/)

- **难度**：中等 ｜ **来源**：`随想录/灵神` ｜ **要点**：单调栈下标存栈模板

```c

```

### #555 [LC 503. 下一个更大元素 II](https://leetcode.cn/problems/next-greater-element-ii/)

- **难度**：中等 ｜ **来源**：`随想录/灵神` ｜ **要点**：循环数组遍历 0..2n-1

```c

```

### #556 [LC 901. 股票价格跨度](https://leetcode.cn/problems/online-stock-span/)

- **难度**：中等 ｜ **来源**：`灵神单调栈` ｜ **要点**：维护 (price, span) 栈

```c

```

### #557 [LC 316. 去除重复字母](https://leetcode.cn/problems/remove-duplicate-letters/)

- **难度**：中等 ｜ **来源**：`灵神单调栈` ｜ **要点**：最小字典序 + 剩余次数判断

```c

```

### #558 [LC 1081. 不同字符的最小子序列](https://leetcode.cn/problems/smallest-subsequence-of-distinct-characters/)

- **难度**：中等 ｜ **来源**：`灵神单调栈` ｜ **要点**：与 316 完全同题

```c

```

### #559 [LC 962. 最大宽度坡](https://leetcode.cn/problems/maximum-width-ramp/)

- **难度**：中等 ｜ **来源**：`单调栈` ｜ **要点**：递减候选栈 + 倒序弹

```c

```

### #560 [LC 1124. 表现良好的最长时间段](https://leetcode.cn/problems/longest-well-performing-interval/)

- **难度**：中等 ｜ **来源**：`前缀+单调栈` ｜ **要点**：8 小时以上记 +1 否则 -1

```c

```

### #561 [LC 1438. 绝对差不超过限制的最长连续子数组](https://leetcode.cn/problems/longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit/)

- **难度**：中等 ｜ **来源**：`双单调队列` ｜ **要点**：同时维护窗内 max 与 min

```c

```

### #562 [LC 215. 数组中的第 K 个最大元素](https://leetcode.cn/problems/kth-largest-element-in-an-array/)

- **难度**：中等 ｜ **来源**：`堆/快速选择` ｜ **要点**：快速选择或手写小根堆

```c

```

### #563 [LC 347. 前 K 个高频元素](https://leetcode.cn/problems/top-k-frequent-elements/)

- **难度**：中等 ｜ **来源**：`随想录` ｜ **要点**：排序统计频次再按频次排

```c

```

### #564 [LC 692. 前 K 个高频单词](https://leetcode.cn/problems/top-k-frequent-words/)

- **难度**：中等 ｜ **来源**：`排序/堆` ｜ **要点**：频次降序 + strcmp 字典升序

```c

```

### #565 [LC 373. 查找和最小的 K 对数字](https://leetcode.cn/problems/find-k-pairs-with-smallest-sums/)

- **难度**：中等 ｜ **来源**：`小根堆` ｜ **要点**：多路归并堆

```c

```

### #566 [LC 84. 柱状图中最大的矩形](https://leetcode.cn/problems/largest-rectangle-in-histogram/)

- **难度**：困难 ｜ **来源**：`随想录/灵神` ｜ **要点**：单调递增栈求左右边界

```c

```

### #567 [LC 85. 最大矩形](https://leetcode.cn/problems/maximal-rectangle/)

- **难度**：困难 ｜ **来源**：`单调栈` ｜ **要点**：逐行累高转 84

```c

```

### #568 [LC 239. 滑动窗口最大值](https://leetcode.cn/problems/sliding-window-maximum/)

- **难度**：困难 ｜ **来源**：`随想录/灵神` ｜ **要点**：数组模拟双端单调队列

```c

```

## P3.4 · 图论基础：并查集、拓扑排序、最短路与 MST（20 题）

### #569 [LC 1971. 寻找图中是否存在路径](https://leetcode.cn/problems/find-if-path-exists-in-graph/)

- **难度**：简单 ｜ **来源**：`灵神并查集` ｜ **要点**：并查集模板最简题

```c

```

### #570 [LC 997. 找到小镇的法官](https://leetcode.cn/problems/find-the-town-judge/)

- **难度**：简单 ｜ **来源**：`出入度` ｜ **要点**：入度 n-1 且出度 0

```c

```

### #571 [LC 547. 省份数量](https://leetcode.cn/problems/number-of-provinces/)

- **难度**：中等 ｜ **来源**：`灵神图论` ｜ **要点**：并查集或邻接矩阵 DFS

```c

```

### #572 [LC 684. 冗余连接](https://leetcode.cn/problems/redundant-connection/)

- **难度**：中等 ｜ **来源**：`灵神并查集` ｜ **要点**：合并前同根即为环边

```c

```

### #573 [LC 990. 等式方程的可满足性](https://leetcode.cn/problems/satisfiability-of-equality-equations/)

- **难度**：中等 ｜ **来源**：`并查集` ｜ **要点**：先并 == 再验 !=

```c

```

### #574 [LC 721. 账户合并](https://leetcode.cn/problems/accounts-merge/)

- **难度**：中等 ｜ **来源**：`并查集` ｜ **要点**：连通分量合并

```c

```

### #575 [LC 1319. 连通网络的操作次数](https://leetcode.cn/problems/number-of-operations-to-make-network-connected/)

- **难度**：中等 ｜ **来源**：`并查集` ｜ **要点**：边数 >= n-1 时需 连通块 -1

```c

```

### #576 [LC 207. 课程表](https://leetcode.cn/problems/course-schedule/)

- **难度**：中等 ｜ **来源**：`灵神拓扑` ｜ **要点**：Kahn 入度队列判 DAG

```c

```

### #577 [LC 210. 课程表 II](https://leetcode.cn/problems/course-schedule-ii/)

- **难度**：中等 ｜ **来源**：`灵神拓扑` ｜ **要点**：输出拓扑排序序列

```c

```

### #578 [LC 802. 找到最终的安全状态](https://leetcode.cn/problems/find-eventual-safe-states/)

- **难度**：中等 ｜ **来源**：`反图拓扑` ｜ **要点**：反向建图跑 Kahn

```c

```

### #579 [LC 797. 所有可能的路径](https://leetcode.cn/problems/all-paths-from-source-to-target/)

- **难度**：中等 ｜ **来源**：`图DFS` ｜ **要点**：DAG 无需 visited

```c

```

### #580 [LC 841. 钥匙和房间](https://leetcode.cn/problems/keys-and-rooms/)

- **难度**：中等 ｜ **来源**：`图DFS/BFS` ｜ **要点**：可达节点总数 == n

```c

```

### #581 [LC 785. 判断二分图](https://leetcode.cn/problems/is-graph-bipartite/)

- **难度**：中等 ｜ **来源**：`染色DFS/BFS` ｜ **要点**：0/1/-1 黑白染色

```c

```

### #582 [LC 886. 可能的二分法](https://leetcode.cn/problems/possible-bipartition/)

- **难度**：中等 ｜ **来源**：`染色DFS/BFS` ｜ **要点**：建仇敌无向图判二分

```c

```

### #583 [LC 743. 网络延迟时间](https://leetcode.cn/problems/network-delay-time/)

- **难度**：中等 ｜ **来源**：`灵神最短路` ｜ **要点**：朴素 Dijkstra O(n^2) 纯 C 超好写

```c

```

### #584 [LC 1514. 概率最大的路径](https://leetcode.cn/problems/path-with-maximum-probability/)

- **难度**：中等 ｜ **来源**：`最短路变体` ｜ **要点**：邻接表/SPFA 最大积

```c

```

### #585 [LC 787. K 站中转内最便宜的航班](https://leetcode.cn/problems/cheapest-flights-within-k-stops/)

- **难度**：中等 ｜ **来源**：`Bellman-Ford` ｜ **要点**：备份数组松弛 k+1 轮

```c

```

### #586 [LC 1631. 最小体力消耗路径](https://leetcode.cn/problems/path-with-minimum-effort/)

- **难度**：中等 ｜ **来源**：`二分+BFS/最短路` ｜ **要点**：二分答案 + BFS 极稳

```c

```

### #587 [LC 1334. 阈值距离内邻居最少的城市](https://leetcode.cn/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/)

- **难度**：中等 ｜ **来源**：`Floyd` ｜ **要点**：三重循环 Floyd 模板题

```c

```

### #588 [LC 1584. 连接所有点的最小费用](https://leetcode.cn/problems/min-cost-to-connect-all-points/)

- **难度**：中等 ｜ **来源**：`MST/Prim` ｜ **要点**：稠密图 Prim O(n^2) 最省心

```c

```

## P3.5 · 数论进阶、博弈、思维与压轴综合（12 题）

### #589 [LC 292. Nim 游戏](https://leetcode.cn/problems/nim-game/)

- **难度**：简单 ｜ **来源**：`博弈论` ｜ **要点**：n % 4 != 0 必胜

```c

```

### #590 [LC 1025. 除数博弈](https://leetcode.cn/problems/divisor-game/)

- **难度**：简单 ｜ **来源**：`博弈论` ｜ **要点**：偶数必胜

```c

```

### #591 [LC 628. 三个数的最大乘积](https://leetcode.cn/problems/maximum-product-of-three-numbers/)

- **难度**：简单 ｜ **来源**：`思维` ｜ **要点**：max(三最大积，两最小*最大)

```c

```

### #592 [LC 372. 超级次方](https://leetcode.cn/problems/super-pow/)

- **难度**：中等 ｜ **来源**：`灵神数学` ｜ **要点**：逐位快速幂 + 模 1337

```c

```

### #593 [LC 319. 灯泡开关](https://leetcode.cn/problems/bulb-switcher/)

- **难度**：中等 ｜ **来源**：`数学思维` ｜ **要点**：只有完全平方数被按奇数次

```c

```

### #594 [LC 172. 阶乘后的零](https://leetcode.cn/problems/factorial-trailing-zeroes/)

- **难度**：中等 ｜ **来源**：`数学` ｜ **要点**：统计因子 5 的个数

```c

```

### #595 [LC 400. 第 N 位数字](https://leetcode.cn/problems/nth-digit/)

- **难度**：中等 ｜ **来源**：`数位数学` ｜ **要点**：先定位位数段再取字符，long long

```c

```

### #596 [LC 166. 分数到小数](https://leetcode.cn/problems/fraction-to-recurring-decimal/)

- **难度**：中等 ｜ **来源**：`数学模拟` ｜ **要点**：余数判循环节，强转 long long

```c

```

### #597 [LC 384. 打乱数组](https://leetcode.cn/problems/shuffle-an-array/)

- **难度**：中等 ｜ **来源**：`随机算法` ｜ **要点**：Fisher-Yates 洗牌

```c

```

### #598 [LC 233. 数字 1 的个数](https://leetcode.cn/problems/number-of-digit-one/)

- **难度**：困难 ｜ **来源**：`数位数学` ｜ **要点**：按十进制位统计贡献

```c

```

### #599 [LC 273. 整数转换英文表示](https://leetcode.cn/problems/integer-to-english-words/)

- **难度**：困难 ｜ **来源**：`大模拟` ｜ **要点**：每 3 位分段递归转英文

```c

```

### #600 [LC 1977. 划分数字的方案数](https://leetcode.cn/problems/number-of-ways-to-separate-numbers/)

- **难度**：困难 ｜ **来源**：`24科软(相关)` ｜ **要点**：24 科软相关压轴：LCP + 前缀和优化 DP，考场优先写暴力拿部分分

```c

```
