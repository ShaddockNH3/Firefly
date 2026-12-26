---
title: 数组
published: 2025-10-03
description: "二分、双指针、滑动窗口与前缀和，代码随想录数组章的 C++ 复盘"
category: 算法
series: 算法
seriesOrder: 2.01
track: 算法学习
subject: C++ 代码随想录
tags:
  - C++
  - 代码随想录
  - 算法
unlisted: true
draft: false
---

## 二分查找

### 704. 二分查找

[题目链接](https://leetcode.cn/problems/binary-search/)

```cpp
class Solution {
public:
    int search(vector<int>& nums, int target) {
        int left=0;
        int right=nums.size()-1;

        for(;left<=right;){
            int mid=(right-left)/2+left;
            if (nums[mid]<target){
                left=mid+1;
            }else if (nums[mid]>target){
                right=mid-1;
            }else{
                return mid;
            }
        }
        return -1;
    }
};
```

基础，一遍过

### 35. 搜索插入位置

[题目链接](https://leetcode.cn/problems/search-insert-position/)

```cpp
class Solution {
public:
    int searchInsert(vector<int>& nums, int target) {
        int left,right;
        left=0;
        right=nums.size()-1;

        for(;left<=right;){
            int mid=(right-left)/2+left;
            if (nums[mid]<target){
                left=mid+1;
            }else if (nums[mid]>target){
                right=mid-1;
            }else{
                return mid;
            }
        }

        return left;
    }
};
```

也没什么好说的

### 34. 在排序数组中查找元素的第一个和最后一个位置

[题目链接](https://leetcode.cn/problems/find-first-and-last-position-of-element-in-sorted-array/)

```cpp
class Solution {
public:
    vector<int> searchRange(vector<int>& nums, int target) {
        if (nums.size() == 0) {
            return vector<int>{-1, -1};
        }
        int left_bound = BinSearchLeft(nums, target);
        if (left_bound < 0 || left_bound >= nums.size() ||
            nums[left_bound] != target) {
            return vector<int>{-1, -1};
        }
        int right_bound = BinSearchLeft(nums, target + 1);
        return vector<int>{left_bound, right_bound-1};
    }

    int BinSearchLeft(vector<int>& nums, int target) {
        int left = 0, right = nums.size() - 1;
        for (; left <= right;) {
            int mid = (right - left) / 2 + left;
            if (nums[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
        return right+1;
    }
};
```

主要是几个问题

第一，对边界判断错误，导致对 +1 还是不 +1 很犹豫

### 69. x 的平方根

[题目链接](https://leetcode.cn/problems/sqrtx/)

```cpp
class Solution {
public:
    int mySqrt(int x) {
        if (x==0||x==1){
            return x;
        }
        int left=1,right=x;
        for (;left<=right;){
            long long mid=(right-left)/2+left;
            if(mid*mid>x){
                right=mid-1;
            }else if (mid*mid<x){
                left=mid+1;
            }else{
                return mid;
            }
        }
        return right;
    }
};
```

主要是注意一下范围，然后这题应该还有略简单一点的解法

### 367. 有效的完全平方数

[题目链接](https://leetcode.cn/problems/valid-perfect-square/)

```cpp
class Solution {
public:
    bool isPerfectSquare(int num) {
        int x=mySqrt(num);
        return x*x==num?true:false;
    }

    int mySqrt(int x) {
        if (x==0||x==1){
            return x;
        }
        int left=1,right=x;
        for (;left<=right;){
            long long mid=(right-left)/2+left;
            if(mid*mid>x){
                right=mid-1;
            }else if (mid*mid<x){
                left=mid+1;
            }else{
                return mid;
            }
        }
        return right;
    }
};
```

复用一下之前的代码

## 移除元素与双指针

### 27. 移除元素

[题目链接](https://leetcode.cn/problems/remove-element/)

```cpp
class Solution {
public:
    int removeElement(vector<int>& nums, int val) {
        if (nums.size()==0){
            return 0;
        }
        int slow=0,fast=0;
        for(;fast<nums.size();fast++){
            nums[slow]=nums[fast];
            if (nums[fast]!=val){
                slow+=1;
            }
        }
        return nums.size()-(fast-slow);
    }
};
```

返回值搞错

### 283. 移动零

[题目链接](https://leetcode.cn/problems/move-zeroes/)

```cpp
class Solution {
public:
    void moveZeroes(vector<int>& nums) {
        int slow=0,fast=0;
        for(;fast<nums.size();fast++){
            swap(nums[slow],nums[fast]);
            if(nums[slow]!=0){
                slow++;
            }
        }
    }
};
```

就是上一题的变种，其实还有更简单的方法，掠过。

### 844. 比较含退格的字符串

[题目链接](https://leetcode.cn/problems/backspace-string-compare/)

> [!WARNING] 待复盘（原归入 `0_no_ak/`）

```cpp
class Solution {
public:
    bool backspaceCompare(string S, string T) {
        int i = S.length() - 1, j = T.length() - 1;
        int skipS = 0, skipT = 0;

        while (i >= 0 || j >= 0) {
            while (i >= 0) {
                if (S[i] == '#') {
                    skipS++, i--;
                } else if (skipS > 0) {
                    skipS--, i--;
                } else {
                    break;
                }
            }
            while (j >= 0) {
                if (T[j] == '#') {
                    skipT++, j--;
                } else if (skipT > 0) {
                    skipT--, j--;
                } else {
                    break;
                }
            }
            if (i >= 0 && j >= 0) {
                if (S[i] != T[j]) {
                    return false;
                }
            } else {
                if (i >= 0 || j >= 0) {
                    return false;
                }
            }
            i--, j--;
        }
        return true;
    }
};
```

没做出来。

这题思路是差不多的，但是代码没敲出来。就是在没结束的时候就一直判断两种状态，直到两种状态都没了就是当前值。

我自己构出来的代码逻辑很乱，第一次是对的，多重 while，但是有个逻辑引入错了，应该是循环的时候在那里 break，一直想着 break 和一步到位，第二次想要一次到位的一个逻辑，那个逻辑是对的，但是没有全局 while 去判断。

做双指针还是要想着一步步来，再复盘一下

### 977. 有序数组的平方

[题目链接](https://leetcode.cn/problems/squares-of-a-sorted-array/)

```cpp
class Solution {
public:
    vector<int> sortedSquares(vector<int>& nums) {
        vector<int> ans(nums.size(),0);
        int left=0,right=nums.size()-1;
        for(int k=nums.size()-1;left<=right&&k>=0;k--){
            int curr=0;
            if(abs(nums[left])>abs(nums[right])){
                curr=nums[left]*nums[left];
                left++;
            }else{
                curr=nums[right]*nums[right];
                right--;
            }
            ans[k]=curr;
        }
        return ans;
    }
};
```

没什么好说的

## 滑动窗口

### 209. 长度最小的子数组

[题目链接](https://leetcode.cn/problems/minimum-size-subarray-sum/)

```cpp
class Solution {
public:
    int minSubArrayLen(int target, vector<int>& nums) {
        int left = 0, right = 0;
        int current_sum = 0;
        int min_length = 100005;

        for (; right < nums.size(); right++) {
            current_sum += nums[right];
            while (left <= right && current_sum >= target) {
                min_length = min(min_length, right - left + 1);
                current_sum -= nums[left];
                left++;
            }
        }
        return min_length == 100005 ? 0 : min_length;
    }
};
```

一遍过。

### 904. 水果成篮

[题目链接](https://leetcode.cn/problems/fruit-into-baskets/)

```cpp
class Solution {
public:
    int totalFruit(vector<int>& fruits) {
        if (fruits.size() <= 2) {
            return fruits.size();
        }

        int left = 0, right = 0;
        int maxlength = 0;

        int fruit1 = fruits[0], fruit2 = fruits[0];

        for (; right < fruits.size(); right++) {
            if (fruits[right] == fruit1 || fruits[right] == fruit2) {
                if (fruits[right] != fruit1) {
                    fruit2 = fruits[right];
                }else{
                    swap(fruit1,fruit2);
                }
            } else {
                for (left = right - 1; left >= 0 && fruits[left] == fruit2;
                     left--) {
                    ;
                }
                left++;
                fruit1 = fruits[left];
                fruit2 = fruits[right];
            }
            maxlength = max(right - left + 1, maxlength);
        }

        return maxlength;
    }
};
```

debug 了一下过的，我的框架大概正确，主要 debug 了两点。
第一，left++ 忘记了
第二，尤其注意我的思路是保持 fruit2 是距离最近的，所以如果出现交替 12121 这种的，要持续替换 fruit 的位置保证最末尾的是 fruit2.

### 76. 最小覆盖子串

[题目链接](https://leetcode.cn/problems/minimum-window-substring/)

> [!NOTE] 未完成
> 原文件为空（0 B），未完成。

## 前缀和（卡码网）

### 卡码网 58. 区间和

[题目链接](https://kamacoder.com/problempage.php?pid=1070)

```cpp
#include<cstdio>

void solve(){
    int arr[100005];
    int sum[100005];

    int n;scanf("%d",&n);
    for(int i=0;i<n;i++){
        scanf("%d",&arr[i]);
        if (i==0){
            sum[i]=arr[i];
        }else{
            sum[i]=arr[i]+sum[i-1];
        }
    }

    int a,b;
    while(scanf("%d %d",&a,&b)!= EOF){
        if (a==0){
            printf("%d\n",sum[b]);
        }else{
            printf("%d\n",sum[b]-sum[a-1]);
        }
    }
}

int main(){
    solve();
}
```

没什么好说的，主要是 c++ 语法问题

### 卡码网 44. 开发商购买土地

[题目链接](https://kamacoder.com/problempage.php?pid=1044)

```cpp
#include <cstdio>
#include<cmath>
#include<algorithm>

using namespace std;

int getSum(int sum[], int a, int b) {
  if (a == 0) {
    return sum[b];
  }
  return sum[b] - sum[a - 1];
}

void solve() {
  int arr[105][105];
  int n, m;
  scanf("%d %d", &n, &m);
  for (int i = 0; i < n; i++) {
    for (int j = 0; j < m; j++) {
      scanf("%d", &arr[i][j]);
    }
  }
  int row[105];
  for (int i = 0; i < n; i++) {
    int sum = 0;
    for (int j = 0; j < m; j++) {
      sum += arr[i][j];
    }
    row[i] = sum;
  }
  int col[105];
  for (int j = 0; j < m; j++) {
    int sum = 0;
    for (int i = 0; i < n; i++) {
      sum += arr[i][j];
    }
    col[j] = sum;
  }

  int sumrow[105];
  for (int i = 0; i < n; i++) {
    if (i == 0) {
      sumrow[i] = row[i];
    } else {
      sumrow[i] = sumrow[i - 1] + row[i];
    }
  }

  int sumcol[105];
  for (int j = 0; j < m; j++) {
    if (j == 0) {
      sumcol[j] = col[j];
    } else {
      sumcol[j] = sumcol[j - 1] + col[j];
    }
  }

  int minrol = 0xfffffff, mincol = 0xfffffff;
  for (int i = 0; i < n - 1; i++) {
    minrol =
        min(minrol, abs(getSum(sumrow, 0, i) - getSum(sumrow, i + 1, n - 1)));
  }
  for (int j = 0; j < m - 1; j++) {
    mincol =
        min(mincol, abs(getSum(sumcol, 0, j) - getSum(sumcol, j + 1, m - 1)));
  }

  int minnum = min(mincol, minrol);

  printf("%d", minnum);
}

int main() {
  solve();
  return 0;
}
```

思路是对的，但是大量的代码复用，然后还有一点就是笔误，以及忘记倒库还有忘记 using namespace std;
