---
title: 哈希表
published: 2025-10-03
description: "异位词、交集、快乐数与多维之和，代码随想录哈希表章的 C++ 复盘"
category: 算法
series: 算法
seriesOrder: 2.03
track: 算法学习
subject: C++ 代码随想录
tags:
  - C++
  - 代码随想录
  - 算法
unlisted: true
draft: false
---

## 异位词

### 242. 有效的字母异位词

[题目链接](https://leetcode.cn/problems/valid-anagram/)

```cpp
class Solution {
public:
    bool isAnagram(string s, string t) {
        sort(s.begin(),s.end());
        sort(t.begin(),t.end());
        return s==t;
    }
};
```

```cpp
class Solution {
public:
    bool isAnagram(string s, string t) {
        int arr[26];

        for (int i = 0; i < s.length(); i++) {
            arr[s[i] - 'a'] += 1;
        }
        for (int i = 0; i < t.length(); i++) {
            arr[t[i] - 'a'] -= 1;
        }

        for (int i = 0; i < 26; i++) {
            if (arr[i] != 0) {
                return false;
            }
        }
        return true;
    }
};
```

几个注意点。

第一，c++ 的 sort 忘了

第二，笔误。

### 383. 赎金信

[题目链接](https://leetcode.cn/problems/ransom-note/)

```cpp
class Solution {
public:
    bool canConstruct(string ransomNote, string magazine) {
        int arr[26]={0};

        for(int i=0;i<magazine.size();i++){
            arr[magazine[i]-'a']+=1;
        }

        for (int i=0;i<ransomNote.size();i++){
            arr[ransomNote[i]-'a']-=1;
            if (arr[ransomNote[i]-'a']<0){
                return false;
            }
        }
        return true;
    }
};
```

没什么好说的

## 数组交集与基础

### 349. 两个数组的交集

[题目链接](https://leetcode.cn/problems/intersection-of-two-arrays/)

```cpp
class Solution {
public:
    vector<int> intersection(vector<int>& nums1, vector<int>& nums2) {
        unordered_map<int, int> hasmap1;
        for (int i = 0; i < nums1.size(); i++) {
            hasmap1[nums1[i]] = 1;
        }

        vector<int> ans;

        for(int i=0;i<nums2.size();i++){
            if (hasmap1[nums2[i]]==1){
                ans.push_back(nums2[i]);
                hasmap1[nums2[i]]-=1;
            }
        }
        return ans;
    }
};
```

主要还是 c++ 语法忘记了

### 202. 快乐数

[题目链接](https://leetcode.cn/problems/happy-number/)

```cpp
class Solution {
public:
    bool isHappy(int n) {
        unordered_map<int,int> hasmap;
        for(;;){
            if (n==1){
                return true;
            }
            hasmap[n]+=1;
            if (hasmap[n]!=1){
                break;
            }
            n=caculate(n);
        }
        return false;
    }

    long long caculate(long long n){
        long long ans=0;
        for (;n!=0;){
            ans+=pow(n%10,2);
            n/=10;
        }
        return ans;
    }
};
```

主要是没有加分号。

### 1. 两数之和

[题目链接](https://leetcode.cn/problems/two-sum/)

```cpp
class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        unordered_map<int,int> hasmap;

        for(int i=0;i<nums.size();i++){
            int other=target-nums[i];
            if (hasmap.count(other)){
                return vector<int> {i,hasmap[other]};
            }else{
                hasmap[nums[i]]=i;
            }
        }
        return vector<int>{-1,-1};
    }
};
```

经典题，没什么好说的，注意一下语法即可。

### 454. 四数相加 II

[题目链接](https://leetcode.cn/problems/4sum-ii/)

```cpp
class Solution {
public:
    int fourSumCount(vector<int>& nums1, vector<int>& nums2, vector<int>& nums3, vector<int>& nums4) {
        unordered_map<int,int> hasmap;

        for(int i=0;i<nums1.size();i++){
            for (int j=0;j<nums2.size();j++){
                hasmap[nums1[i]+nums2[j]]+=1;
            }
        }

        int ans=0;

        for (int i=0;i<nums3.size();i++){
            for (int j=0;j<nums4.size();j++){
                int target=-(nums3[i]+nums4[j]);
                ans+=hasmap[target];
            }
        }

        return ans;
    }
};
```

主要也是语法错误。

### 15. 三数之和

[题目链接](https://leetcode.cn/problems/3sum/)

```cpp
class Solution {
public:
    vector<vector<int>> threeSum(vector<int>& nums) {
        vector<vector<int>> ans;
        sort(nums.begin(),nums.end());

        for(int i=0;i<nums.size();i++){
            if (i>0&&nums[i]==nums[i-1]){
                continue;
            }
            int target=-nums[i];

            int slow=i+1;
            int fast=nums.size()-1;

            while (slow<fast){
                int curr=nums[slow]+nums[fast];
                if (curr<target){
                    slow++;
                }else if(curr>target){
                    fast--;
                }else{
                    ans.push_back(vector<int>{nums[i],nums[slow],nums[fast]});
                    while (slow<fast&&nums[slow]==nums[slow+1]){
                        slow++;
                    }
                    while(slow<fast&&nums[fast]==nums[fast-1]){
                        fast--;
                    }
                    slow++;
                    fast--;
                }
            }
        }

        return ans;
    }
};
```

排序 + 双指针。

主要的问题就是，去重逻辑和忘记 left++ 和 right--以及忘记不重复的三元组，也就是 left 和 right 不能相等
