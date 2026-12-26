---
title: 字符串
published: 2025-10-03
description: "反转字符串与重复子串，代码随想录字符串章的 C++ 复盘"
category: 算法
series: 算法
seriesOrder: 2.04
track: 算法学习
subject: C++ 代码随想录
tags:
  - C++
  - 代码随想录
  - 算法
unlisted: true
draft: false
---

## 344. 反转字符串

[题目链接](https://leetcode.cn/problems/reverse-string/)

```cpp
class Solution {
public:
    void reverseString(vector<char>& s) {
        int left=0;
        int right=s.size()-1;

        for(;left<right;){
            swap(s[left++],s[right--]);
        }
    }
};
```

一定要记住要推进

> [!NOTE]
> 原文件名为 `1_334.md`，实际对应 LeetCode 344。

## 541. 反转字符串 II

[题目链接](https://leetcode.cn/problems/reverse-string-ii/)

```cpp
class Solution {
public:
    string reverseStr(string s, int k) {
        int n=s.length();
        for (int i = 0; i < s.size(); i += 2 * k) {
            reverse(s.begin() + i, s.begin() + min(i + k, n));
        }
        return s;
    }
};
```

模拟，没什么好说的，但是需要注意的是答案比我的更简洁。

## 459. 重复的子字符串

[题目链接](https://leetcode.cn/problems/repeated-substring-pattern/)

```cpp
class Solution {
public:
    bool repeatedSubstringPattern(string s) {
        return (s+s).find(s,1)!=s.size();
    }
};
```

需要注意，从下标 1 开始找等同于去掉首尾
