---
title: 早期代码随想录（C++）
published: 2025-06-01
description: "2025 年 6 月前的代码随想录 C++ 前期章节记录"
category: 算法
series: 算法
seriesOrder: 4.04
track: 算法学习
subject: 早期记录
tags:
  - C++
  - 代码随想录
  - 早期记录
unlisted: true
draft: false
---

## 1.数组

### 卡码网 44. 开发商购买土地（原文件：未命名）

```cpp
#include <bits/stdc++.h>

using namespace std;

// getsmall 函数：找到将原始序列（其前缀和在 P_sums 中）“一刀切”成两部分后的最小差值
// 参数 P_sums: 这是一个前缀和数组，P_sums[k] = 原始值 [0] + ... + 原始值 [k]
//             这里的“原始值”指的是 行和数组 sum_of_each_row 或者 列和数组 sum_of_each_col 中的元素
int getsmall(const vector<int>& P_sums) {
    int n_elements = P_sums.size(); // 这是原始序列的元素个数 (比如总行数或总列数)

    // 如果原始序列的元素少于 2 个，就无法进行“一刀切”分成两个【都非空】的部分
    if (n_elements < 2) {
        return INT_MAX; // 返回一个非常大的数，表示无法进行有效划分
    }

    int total_sum_of_elements = P_sums[n_elements - 1]; // 前缀和数组的最后一个元素就是总和
    int min_diff = INT_MAX;

    // 遍历所有可能的“切割点”
    // 假设我们切割在第 k 个原始元素之后 (0-indexed)
    // 那么第一部分包含原始元素 0 到 k (共 k+1 个元素)
    // 第二部分包含原始元素 k+1 到 n_elements-1
    // k 可以从 0 到 n_elements-2 (确保第二部分至少有一个元素)
    for (int k = 0; k < n_elements - 1; ++k) {
        int sum_part1 = P_sums[k]; // 因为 P_sums[k] 直接就是原始值 [0] 到原始值 [k] 的和
        int sum_part2 = total_sum_of_elements - sum_part1; // 剩下的就是第二部分的和
        min_diff = min(min_diff, abs(sum_part1 - sum_part2));
    }

    return min_diff;
}

void test() {
    int n_rows, m_cols;
    scanf("%d %d", &n_rows, &m_cols);

    // 声明二维 vector 并正确初始化大小
    vector<vector<int>> vec(n_rows, vector<int>(m_cols));

    vector<int> sum_of_each_row(n_rows);
    vector<int> prefix_sum_of_row_sums(n_rows);

    for (int i = 0; i < n_rows; i++) {
        int current_row_sum = 0;
        for (int j = 0; j < m_cols; j++) {
            // int num; // 不再需要临时的 num
            scanf("%d", &vec[i][j]); // 直接读取到 vec[i][j]
            current_row_sum += vec[i][j];
        }
        sum_of_each_row[i] = current_row_sum;
        if (i == 0) {
            prefix_sum_of_row_sums[i] = sum_of_each_row[i];
        } else {
            prefix_sum_of_row_sums[i] = sum_of_each_row[i] + prefix_sum_of_row_sums[i - 1];
        }
    }

    vector<int> sum_of_each_col(m_cols);
    vector<int> prefix_sum_of_col_sums(m_cols);
    for (int j = 0; j < m_cols; j++) {
        int current_col_sum = 0;
        for (int i = 0; i < n_rows; i++) {
            current_col_sum += vec[i][j];
        }
        sum_of_each_col[j] = current_col_sum;
        if (j == 0) {
            prefix_sum_of_col_sums[j] = sum_of_each_col[j];
        } else {
            prefix_sum_of_col_sums[j] = sum_of_each_col[j] + prefix_sum_of_col_sums[j - 1];
        }
    }

    int min_diff_if_horizontal_cut = INT_MAX;
    // 只有当行数大于等于 2 时，才能进行有效的横向切割
    if (n_rows >= 2) {
        min_diff_if_horizontal_cut = getsmall(prefix_sum_of_row_sums);
    }

    int min_diff_if_vertical_cut = INT_MAX;
    // 只有当列数大于等于 2 时，才能进行有效的纵向切割
    if (m_cols >= 2) {
        min_diff_if_vertical_cut = getsmall(prefix_sum_of_col_sums);
    }

    // 最终的最小差值是这两种切割方式中较小的一个
    // 如果某种切割方式不可能（比如只有一行时无法横向切），其差值会是 INT_MAX，不会影响 min 的结果
    int realsmall = min(min_diff_if_horizontal_cut, min_diff_if_vertical_cut);

    // 如果两种切割都不可行（比如 1x1 矩阵），realsmall 会是 INT_MAX。
    // 题目应该会保证至少有一种切割是可行的，或者对这种情况有特殊说明。
    // 通常，如果 N*M 的矩阵，只要 N>=2 或 M>=2，就至少有一种切割可行。
    // 如果 realsmall 还是 INT_MAX，说明无法按题目要求划分，但题目通常会避免这种情况。
    // 对于 1x2 的例子：
    // n_rows=1, m_cols=2
    // min_diff_if_horizontal_cut = INT_MAX (因为 n_rows < 2)
    // min_diff_if_vertical_cut = getsmall(prefix_sum_of_col_sums) -> getsmall([20, 29]) -> 11
    // realsmall = min(INT_MAX, 11) = 11.

    printf("%d", realsmall);
}

int main() {
    // 如果使用 cin/cout，可以取消下面两行的注释来加速
    // std::ios_base::sync_with_stdio(false);
    // std::cin.tie(NULL);
    test();
    return 0;
}
```

### 1.二分查找/1.二分查找

[704. 二分查找 - 力扣（LeetCode）](https://leetcode.cn/problems/binary-search/)

第一个版本的代码：

```c++
class Solution {
public:
    int search(vector<int>& nums, int target) {
        int left=0,right=nums.size()-1;
        int mid=(left+right)/2;

        while(left<=right){
            if(nums[mid]==target){
                return mid;
            }
            else if(nums[mid]<target){
                left=mid;
            }
            else{
                right=mid;
            }

            mid=(left+right)/2;
        }

        return -1;
    }
};
```

测试样例超出时间限制

显然是未考虑到如果 target 不存在的情况

于是第二版如下，但仍有错误：

```cpp
class Solution {
public:
    int search(vector<int>& nums, int target) {
        int left=0,right=nums.size()-1;
        int mid=(left+right)/2;

        while(left<=right){
            if(nums[mid]<target){
                left=mid;
            }
            else{
                right=mid;
            }

            if(nums[mid]==target){
                return mid;
            }

            mid=(left+right)/2;

            if(mid==left ||mid==right){
                return -1;
            }

        }

        return -1;
    }
};
```

解答错误，nums=[2,5]，targt=5

我的输出是 -1，但是实际上应该是 1

改了好几版（不是一次 ak）

```cpp
class Solution {
public:
    int search(vector<int>& nums, int target) {
        int left = 0, right = nums.size() - 1;
        int mid = (left + right) / 2;

        while (right-left>1) {
            if (nums[mid] == target) {
                return mid;
            }

            else if (nums[mid] < target) {
                left = mid;
            }

            else {
                right = mid;
            }

            mid = (left + right) / 2;
        }

        if(target==nums[left]){return left;}
        if(target==nums[right]){return right;}

        return -1;
    }
};
```

写出来一个及其丑陋的版本，现在想办法解决

问题的矛盾点就在于边界条件，当 right-left>1 的时候无所谓，而如果 left 和 right 相邻的时候，就意味着要结束了。

我的代码有两个问题

第一个，使用 left+right 再除以 2 可能会导致溢出

第二，如果只是使用 mid 的话会导致死循环。

注意到事实上如果触发第二个选项，那么 nums[mid]必然不是 target，也意味着 left=mid 的时候，新的 nums[left]必然不是答案，而 nums[left+1]则解决了。

```cpp
class Solution {
public:
    int search(vector<int>& nums, int target) {
        int left = 0, right = nums.size() - 1;
        int mid = left +(right-left) / 2;

        while (left<=right) {
            if (nums[mid] == target) {
                return mid;
            }

            else if (nums[mid] < target) {
                left = mid+1;
            }

            else {
                right = mid-1;
            }

            mid = (left + right) / 2;
        }

        return -1;
    }
};
```

本题我的问题就是

首先，并没有完全 ak，并没有从原理入手

#### 总结

二分法的前提：有序无重复数组

> 对区间的定义没有想清楚，区间的定义就是不变量

[left,right]

=> [mid+1,mid-1]

[left,right)

=> [mid+1,mid)

注意这里的区别

### 1.二分查找/2.搜索插入位置

[35. 搜索插入位置 - 力扣（LeetCode）](https://leetcode.cn/problems/search-insert-position/description/)

```cpp
class Solution {
public:
    int searchInsert(vector<int>& nums, int target) {
        int left=0,right=nums.size()-1;
        while(left<=right){
            int mid=left+(right-left)/2;
            if(nums[mid]==target){
                return mid;
            }
            else if(nums[mid]<target){
                left=mid+1;
            }
            else{
                right=mid-1;
            }
        }
        return left;
    }
};
```

三个版本，第一次使用 mid，第二次使用 left+1，第三次才使用的 left，属于是试出来的，而不是正确想出来的。

那么理由呢？

题目要求的是返回它将会被按顺序插入的位置

比如说第二个例子：

[1,3,5,6], target=2

来进行一次算法

left=0, right=3, mid=1
left=0, right=0, mid=0
left=1, right=0

- 在二分查找结束时：
  - `left` 指向第一个比 `target` 大的数（即 `nums[left] > target`）。
  - `right` 指向最后一个比 `target` 小的数（即 `nums[right] < target`）。

### 1.二分查找/3.第一个，最后一个

[34. 在排序数组中查找元素的第一个和最后一个位置 - 力扣（LeetCode）](https://leetcode.cn/problems/find-first-and-last-position-of-element-in-sorted-array/)

```cpp
class Solution {
public:
    int search(vector<int>& nums, int target, int left, int right) {
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] == target) {
                return mid;
            } else if (nums[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
        return -1;
    }

    vector<int> searchRange(vector<int>& nums, int target) {
        int first_target = search(nums, target, 0, nums.size() - 1);
        if (first_target == -1) {
            return {-1, -1};
        }
        int left = first_target;
        int right = first_target;
        while (1) {
            int current_left = search(nums, target, 0, left - 1);
            if (current_left != -1) {
                left = current_left;
            } else {
                break;
            }
        }

        while (1) {
            int current_right =
                search(nums, target, right + 1, nums.size() - 1);
            if (current_right != -1) {
                right = current_right;
            } else {
                break;
            }
        }

        return {left, right};
    }
};
```

一遍过

但是我感觉我的代码效率有点低，因为重复调用了 search。

事实上就是二分的变种，就是说并非三个分支，而是合并为两个分支，这样可以找到最边界的地方

想了一下，写出了第二个版本，但是这次是使用了三次

```cpp
class Solution {
public:

    bool searchNormal(vector<int>&nums,int target){
        int left=0,right=nums.size()-1;
        while(left<=right){
            int mid=left+(right-left)/2;
            if(nums[mid]==target){
                return true;
            }
            else if(nums[mid]<target){
                left=mid+1;
            }
            else{
                right=mid-1;
            }
        }
        return false;
    }

    int searchLeft(vector<int> &nums,int target){
        int left=0,right=nums.size()-1;
        while(left<=right){
            int mid=left+(right-left)/2;
            int current_num=nums[mid];
            if(current_num<target){
                left=mid+1;
            }
            else{
                right=mid-1;
            }
        }
        return left;
    }

    int searchRight(vector<int> &nums,int target){
        int left=0,right=nums.size()-1;
        while(left<=right){
            int mid=left+(right-left)/2;
            int current_num=nums[mid];
            if(current_num<=target){
                left=mid+1;
            }
            else{
                right=mid-1;
            }
        }
        return right;
    }

    vector<int> searchRange(vector<int>& nums, int target) {
        if(!searchNormal(nums,target)){
            return {-1,-1};
        }
        int left=searchLeft(nums,target);
        int right=searchRight(nums,target);
        return {left,right};
    }
};
```

后来发现其实两次查找就够了。先调用 `searchLeft` 拿到 `left_boundary`，然后检查两点：

- 如果 `left_boundary == nums.size()`，说明所有元素都比 `target` 小，`target` 不存在。
- 或者 `nums[left_boundary] != target`，说明 `left_boundary` 指向的是第一个大于 `target` 的元素，`target` 也不存在。

满足任意一条就直接返回 `{-1, -1}`，相当于顺便把 `searchNormal` 的存在性检查给省掉了。如果确实存在，`left_boundary` 就是起始位置，再调 `searchRight`（或者找右边界下一个位置再减 1）就行。

写出了第三个版本：

```cpp
class Solution {
public:

    int searchLeft(vector<int> &nums,int target){
        int left=0,right=nums.size()-1;
        while(left<=right){
            int mid=left+(right-left)/2;
            int current_num=nums[mid];
            if(current_num<target){
                left=mid+1;
            }
            else{
                right=mid-1;
            }
        }
        return left;
    }

    int searchRight(vector<int> &nums,int target){
        int left=0,right=nums.size()-1;
        while(left<=right){
            int mid=left+(right-left)/2;
            int current_num=nums[mid];
            if(current_num<=target){
                left=mid+1;
            }
            else{
                right=mid-1;
            }
        }
        return right;
    }

    vector<int> searchRange(vector<int>& nums, int target) {
        int left=searchLeft(nums,target);
        if(left==nums.size() || nums[left]!=target){
            return {-1,-1};
        }
        int right=searchRight(nums,target);
        return {left,right};
    }
};
```

不要上来就想如果一起寻找左右区间，搞着搞着就会顾此失彼，绕进去拔不出来了。

### 1.二分查找/4.x 的平方根

[69. x 的平方根 - 力扣（LeetCode）](https://leetcode.cn/problems/sqrtx/)

（本体刚开始忽略了 long）

最简单的想法：

```cpp
class Solution {
public:
    int mySqrt(int x) {
        for(long i=0;i<=x;i++){
            if(i*i<=x&&x<(i+1)*(i+1)){
                return i;
            }
        }
        return -1;
    }
};
```

此前错误的原因：

第一，边界 0

第二，i 的范围

那么如果使用二分查找呢？

使用二分如下

```cpp
class Solution {
public:
    int mySqrt(int x) {
        if (x == 0) {
            return 0;
        }
        if (x == 1) {
            return 1;
        }
        int left = 0, right = x / 2;
        while (left <= right) {
            long mid = left + (right - left) / 2;
            if (mid * mid <= x && x < (mid + 1) * (mid + 1)) {
                return mid;
            } else if (mid * mid < x) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
        return -1;
    }
};
```

稍微优化一下：

```cpp
class Solution {
public:
    int mySqrt(int x) {
        if (x == 0) {
            return 0;
        }
        if (x == 1) {
            return 1;
        }
        int left = 0, right = x / 2;
        int ans=0;
        while (left <= right) {
            long mid = left + (right - left) / 2;
            if (mid * mid <= x) {
                ans=mid;
                left = mid + 1;
            }
            else {
                right = mid - 1;
            }
        }
        return ans;
    }
};
```

### 1.二分查找/5.有效的完全平方数

```cpp
class Solution {
public:

    bool isPerfectSquare(int num) {
        int x=num;
        if (x == 0 || x==1) {
            return true;
        }

        int left = 0, right = x / 2;
        while (left <= right) {
            long mid = left + (right - left) / 2;
            if (mid * mid <= x && x < (mid + 1) * (mid + 1)) {
                if(mid*mid==x){
                    return true;
                }
                else{
                    return false;
                }
            }
             else if (mid * mid < x) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
        return false;
    }

};

```

没啥好说的，一遍过

但是其实是有好说的东西的，我这里其实有个地方和答案并不一样的地方，已经在第四个那里更新了，实际上就是合并一些判断条件。

### 2.移除元素/1.移除元素

[27. 移除元素 - 力扣（LeetCode）](https://leetcode.cn/problems/remove-element/description/)

```cpp
class Solution {
public:
    int removeElement(vector<int>& nums, int val) {
        int left=0,right=nums.size()-1;
        int num=0;
        while(left<=right){
            while(left<=right && nums[right]==val){
                num+=1;
                right-=1;
            }
            if(left>right){
                break;
            }
            if(nums[left]==val){
                swap(nums[left],nums[right]);
            }
            left+=1;
        }
        return nums.size()-num;
    }
};
```

本来昨天写的时候一头乱麻，但是今天在纸上捋清楚思路之后就写的很清楚了，但是我的第一个版本忽略了边界条件，也就是[1]的情况

加之补足如上，顺便附上原本失败的代码：

```cpp
class Solution {
public:
    int removeElement(vector<int>& nums, int val) {
        int left=0,right=nums.size()-1;
        int num=0;
        while(left<right){
            while(nums[right]==val){
                num+=1;
                right-=1;
            }
            if(nums[left]==val){
                swap(nums[left],nums[right]);
            }
            left+=1;
        }
        return nums.size()-num;
    }
};
```

事实上答案采取覆盖法，因为多余的数根本不重要

```cpp
class Solution {
public:
    int removeElement(vector<int>& nums, int val) {
        int slow=0;
        for(int i=0;i<nums.size();i++){
            if(nums[i]!=val){
                nums[slow++]=nums[i];
            }
        }
        return slow;
    }
};
```

**注意，这个直接覆盖的算法是不改变顺序的。**

### 2.移除元素/2 删除有序数组中的重复项

[26. 删除有序数组中的重复项 - 力扣（LeetCode）](https://leetcode.cn/problems/remove-duplicates-from-sorted-array/description/)

```cpp
class Solution {
public:
    int removeDuplicates(vector<int>& nums) {
        int val=nums[0]-1;
        for(int i=0;i<nums.size()-2;i++){
            if(nums[i]==nums[i+1]){
                nums[i+1]=val;
            }
        }
        return removeElement(nums,val);
    }

    int removeElement(vector<int>& nums, int val) {
        int left=0,right=nums.size()-1;
        int num=0;
        while(left<right){
            while(nums[right]==val){
                num+=1;
                right-=1;
            }
            if(nums[left]==val){
                swap(nums[left],nums[right]);
            }
            left+=1;
        }
        return nums.size()-num;
    }
};





```

借助于 ai 改了很多个版本：

```cpp
class Solution {
public:
    int removeDuplicates(vector<int>& nums) {
        if(nums.empty()){
            return 0;
        }
        int val=nums[0]-1;
        for(int slow=0;slow<nums.size();){
            int fast=slow;
            while(fast<nums.size()&&nums[slow]==nums[fast]){
                fast++;
            }
            for(int i=slow+1;i<fast;i++){
                nums[i]=val;
            }
            slow=fast;
        }
        return removeElement(nums,val);
    }

    int removeElement(vector<int>& nums, int val) {
        int slow=0;
        for(int i=0;i<nums.size();i++){
            if(nums[i]!=val){
                nums[slow++]=nums[i];
            }
        }
        return slow;
    }
};

```

我的想法是对的，因为前面的那个算法是不改变顺序的，所以我们只需要保留唯一并且将不唯一的东西赋值为同一个值即可。

我这里就是卡在了如何做到这点上，我这边其实没有很明确的更新 slow 和 fast，也就是对快慢指针并没有很准确地了解。

我操了，我做的是对的，我原本的代码如下：

```cpp
class Solution {
public:
    int removeDuplicates(vector<int>& nums) {
        int val=nums[0]-1;
        int fast=0;
        for(int slow=0;slow<nums.size();slow++){
            int current_num=nums[slow];
            if(fast<nums.size()&&nums[slow]==nums[fast]){
                fast++;
            }
            //只需要将 if 改成 while 即可，尼玛的，属于是自己眼瞎
            for(int i=slow+1;i<fast;i++){
                nums[i]=val;
            }
            slow=fast-1;
        }
        return removeElement(nums,val);
    }

    int removeElement(vector<int>& nums, int val) {
        int slow=0;
        for(int i=0;i<nums.size();i++){
            if(nums[i]!=val){
                nums[slow++]=nums[i];
            }
        }
        return slow;
    }
};
```

然后的话，答案是直接采用这样的方式，对双指针理解深刻

```cpp
class Solution {
public:
    int removeDuplicates(vector<int>& nums) {
        int n=nums.size();
        if(n==0){
            return 0;
        }
        int slow=1;
        for(int fast=1;fast<n;fast++){
            if(nums[fast-1]!=nums[fast]){
                nums[slow++]=nums[fast];
            }
        }
        return slow;
    }
};
```

两种解法的对比整理（原 AI 整理，重写版）：

#### 思路 1：经典的快慢指针法

```cpp
class Solution {
public:
    int removeDuplicates(vector<int>& nums) {
        int n = nums.size();
        if (n == 0) {
            return 0;
        }
        // slow 指向下一个不重复元素该放的位置，fast 往前找新元素
        // nums[0] 默认是不重复的，从 1 开始
        int fast = 1, slow = 1;
        while (fast < n) {
            // 有序数组里和前一个不同，说明遇到了新的不重复值
            if (nums[fast] != nums[fast - 1]) {
                nums[slow] = nums[fast];
                ++slow;
            }
            ++fast;
        }
        return slow;
    }
};
```

#### 思路 2：先标记再移除

```cpp
class Solution {
public:
    int removeDuplicates(vector<int>& nums) {
        if (nums.empty()) {
            return 0;
        }
        // 用特殊值标记要删掉的重复元素
        int placeholder_val = nums[0] - 1;

        for (int slow_idx = 0; slow_idx < nums.size();) {
            int current_num = nums[slow_idx];

            // fast_scanner 扫到当前值连续出现的末尾
            int fast_scanner = slow_idx;
            while (fast_scanner < nums.size() && nums[fast_scanner] == current_num) {
                fast_scanner++;
            }
            // [slow_idx, fast_scanner - 1] 都是 current_num，把后面重复的标成 placeholder_val
            for (int i = slow_idx + 1; i < fast_scanner; i++) {
                nums[i] = placeholder_val;
            }

            slow_idx = fast_scanner;
        }

        // 复用 removeElement，把标记值清掉
        return removeElement(nums, placeholder_val);
    }

    int removeElement(vector<int>& nums, int val) {
        int k = 0;
        for (int i = 0; i < nums.size(); i++) {
            if (nums[i] != val) {
                nums[k++] = nums[i];
            }
        }
        return k;
    }
};
```

#### 两版对比

1. **策略**：思路 1 一次遍历直接构建，`slow` 管有效区末尾，`fast` 往前扫，找到新值就追加，重复的直接跳过。思路 2 分两阶段，先标记重复值为 `placeholder_val`，再调 `removeElement` 压缩数组。
2. **移除方式**：思路 1 是隐式的，只把不重复的往前覆盖，后面的会被新长度截掉；思路 2 是显式的，先替换成特殊值再搬移。
3. **遍历次数**：思路 1 扫一遍；思路 2 扫两遍（标记一遍 + `removeElement` 一遍）。
4. **依赖**：思路 1 不用辅助函数也不挑特殊值；思路 2 依赖 `removeElement`，且 `placeholder_val` 得保证不会跟数组正常元素冲突。
5. **可读性**：思路 1 是这道题的标准写法，更简洁；思路 2 代码多一点、步骤分散，但拆成了“找重复”和“移除指定值”两个子问题，复用了 `removeElement`。
6. **效率**：时间复杂度都是 $O(n)$，空间复杂度都是 $O(1)$（原地改）。常数因子上思路 1 单遍遍历且赋值少，一般会稍微快一点。

### 2.移除元素/3 移动 0

[283. 移动零 - 力扣（LeetCode）](https://leetcode.cn/problems/move-zeroes/description/)

```cpp
class Solution {
public:
    void moveZeroes(vector<int>& nums) {
        int slow=0;
        for(int i=0;i<nums.size();i++){
            if(nums[i]!=0){
                nums[slow++]=nums[i];
            }
        }
        for(int i=slow;i<nums.size();i++){
            nums[i]=0;
        }
    }
};
```

以上是根据移除元素覆盖的那个想法

我之前写过这题，想法为：

```cpp
class Solution {
public:
    void moveZeroes(vector<int>& nums) {
        int zero_nums=0;
        for(int i=0;i<nums.size();i++){
            if(nums[i]==0){
                zero_nums+=1;
            }
            else{
                swap(nums[i],nums[i-zero_nums]);
            }
        }
    }
};
```

其实就是我原本移除元素的想法（不保证顺序版本，也就是说我这个版本的 0 的顺序是不保证的，也就是说不稳定吧）

### 2.移除元素/4 比较含退格的字符串

[844. 比较含退格的字符串 - 力扣（LeetCode）](https://leetcode.cn/problems/backspace-string-compare/description/)

先用了一个比较愚蠢的栈方法用来模拟，现在想想移除元素的方法

```cpp
class Solution {
public:
    string get_id(string s){
        stack<char> st;
        string new_s="";
        for(char ch:s){
            if(st.empty()&&ch=='#'){
                ;
            }
            else if(ch=='#'){
                st.pop();
            }
            else{
                st.push(ch);
            }
        }
        while(!st.empty()){
            new_s+=st.top();
            st.pop();
        }
        return new_s;
    }
    bool backspaceCompare(string s, string t) {
        return get_id(s)==get_id(t);
    }
};
```

如何用常数空间？应该会归于双指针法

```cpp
class Solution {
public:
    string get_id(string s){
        for(int fast=0;fast<s.size();fast++){
            if(s[fast]=='#'){
                int slow=fast-1;
                while(slow>=0){
                    if(s[slow]!='#'){
                        s[slow]='#';
                        break;
                    }
                    slow--;
                }
            }
        }
        string ans="";
        for(int i=0;i<s.size();i++){
            if(s[i]=='#'){
                ;
            }
            else{
                ans+=s[i];
            }
        }
        return ans;
    }

    bool backspaceCompare(string s, string t) {
        return get_id(s)==get_id(t);
    }
};
```

自己稍微改了一下，只能说一次 ak 的能力还是很差

这道题其实是引用了之前写过的构造唯一标识符的想法，然而这种做法和使用栈模拟的思路其实是一样的，空间复杂度相对较高

看看答案是怎么搞得：

```cpp
class Solution {
public:
    bool backspaceCompare(string s, string t) {
        int skips=0,skipt=0;
        int slength=s.size()-1,tlength=t.size()-1;

        while(slength>=0||tlength>=0){
            while(slength>=0){
                if(s[slength]=='#'){
                    skips++;
                    slength--;
                }
                else if(skips>0){
                    skips--;
                    slength--;
                }
                else{
                    break;
                }
            }
            while(tlength>=0){
                if(t[tlength]=='#'){
                    skipt++;
                    tlength--;
                }
                else if(skipt>0){
                    skipt--;
                    tlength--;
                }
                else{
                    break;
                }
            }
            if(slength>=0&&tlength>=0){
                if(s[slength]!=t[tlength]){
                    return false;
                }
            }
            else{
                if(slength>=0||tlength>=0){
                    return false;
                }
                //因为已经排除了标签共同大于零的情况
                //所以如果这两个只有一个大于等于 0 的话
                //那么这两个肯定不等长
                //所以直接返回 false
            }
            slength--;
            tlength--;
        }
        return true;
    }
};
```

其实就是倒着利用双指针，不断向前覆盖！

思路很巧妙啊

### 3.有序数组的平方/1.有序数组的平方

早上写的时候一团乱麻，现在整理了一下思路，写的还可以

```cpp
class Solution {
public:
    vector<int> sortedSquares(vector<int>& nums) {
        int toleft=0;
        while(toleft<nums.size()-1&&abs(nums[toleft])>=abs(nums[toleft+1])){
            toleft++;
        }
        int toright=toleft+1;
        vector<int> ans;
        while(toleft>=0&&toright<nums.size()){
            if(abs(nums[toleft])<nums[toright]){
                ans.push_back(pow(nums[toleft],2));
                toleft--;
            }
            else{
                ans.push_back(pow(nums[toright],2));
                toright++;
            }
        }
        while(toleft>=0){
            ans.push_back(pow(nums[toleft--],2));
        }
        while(toright<nums.size()){
            ans.push_back(pow(nums[toright++],2));
        }
        return ans;
    }
};
```

其实这样会更好点

```cpp
class Solution {
public:
    vector<int> sortedSquares(vector<int>& nums) {
        int toleft=0;
        while(toleft<nums.size()-1&&abs(nums[toleft])>=abs(nums[toleft+1])){
            toleft++;
        }
        int toright=toleft+1;
        vector<int> ans(nums.size(), 0);
        int i=0;
        while(toleft>=0&&toright<nums.size()){
            if(abs(nums[toleft])<nums[toright]){
                ans[i++]=pow(nums[toleft],2);
                toleft--;
            }
            else{
                ans[i++]=pow(nums[toright],2);
                toright++;
            }
        }
        while(toleft>=0){
            ans[i++]=pow(nums[toleft--],2);
        }
        while(toright<nums.size()){
            ans[i++]=pow(nums[toright++],2);
        }
        return ans;
    }
};
```

然后看一眼答案

答案是**双指针，从两端向中间，结果从大到小填入**，也就是倒着往前填

所以答案是不需要找到那个“最小点”，而是直接从两侧往里收。

也就是这样：

```cpp
class Solution {
public:
    vector<int> sortedSquares(vector<int>& nums) {
        int left=0,right=nums.size()-1;
        vector<int> ans(nums.size(),0);
        int k=nums.size()-1;
        while(left<=right){
            if(abs(nums[left])<abs(nums[right])){
                ans[k--]=pow(nums[right--],2);
            }
            else{
                ans[k--]=pow(nums[left++],2);
            }
        }
        return ans;
    }
};
```

### 4.长度最小的子数组/1.长度最小的子数组

[209. 长度最小的子数组 - 力扣（LeetCode）](https://leetcode.cn/problems/minimum-size-subarray-sum/description/)

```cpp
class Solution {
public:
    int getsum(int i, int j, vector<int>& sums) {
        if (i == 0) {
            return sums[j];
        }
        return sums[j] - sums[i - 1];
    }

    int minSubArrayLen(int target, vector<int>& nums) {
        if(nums.empty()){
            return 0;
        }
        vector<int> sums(nums.size(), 0);
        for (int i = 0; i < nums.size(); i++) {
            if (i == 0) {
                sums[i] = nums[i];
            } else {
                sums[i] = nums[i] + sums[i - 1];
            }
        }

        int minlength = 100005, currnetlength = 0;
        int currnetsum = 0;

        for (int slow = 0, fast = 0; slow < nums.size();) {
            if (fast < slow) {
                fast = slow;
            }
            if(fast>=nums.size()){
                break;
            }
            currnetsum = getsum(slow, fast, sums);
            currnetlength = fast - slow + 1;

            if (currnetsum >= target) {
                minlength = min(minlength, currnetlength);
                slow += 1;
            }
            else {
                fast += 1;
            }
        }
        if (minlength == 100005) {
            minlength = 0;
        }
        return minlength;
    }
};
```

题记错了，难绷。我原本的逻辑是必须要找到这个长度为 target 的数组

核心代码段如下：

```cpp
// 原先指针移动逻辑，按“和必须等于 target”的误读思路写出来的
if (currnetsum == target) {
    minlength = min(minlength, currnetlength); // 正好等于 target，记录长度
    slow += 1; // 左边界右移，看后面还有没有等于 target 或更短的
} else if (fast < nums.size() && currnetsum < target) {
    // 和不够 target，右边还能扩，fast 右移
    fast += 1;
} else {
    // 和大于 target，或者小于 target 但右边没法扩了，slow 右移
    slow += 1;
}
```

### 4.长度最小的子数组/2.水果成篮

[904. 水果成篮 - 力扣（LeetCode）](https://leetcode.cn/problems/fruit-into-baskets/description/)

本题使用 40 分钟

整体的思路没问题，但是细节还是差了点。

```cpp
class Solution {
public:
    int totalFruit(vector<int>& fruits) {
        if(fruits.empty()){
            return 0;
        }
        vector<int> nums(2,-1);
        nums[0]=fruits[0];
        int maxlength=0;

        for(int slow=0,fast=0;fast<fruits.size();){
            if(fruits[fast]!=nums[0] && fruits[fast]!=nums[1]){
                if(nums[1]==-1){
                    nums[1]=fruits[fast];
                }
                else{
                    slow=fast-1;
                    while(slow>=1&&fruits[slow]==fruits[slow-1]){
                        slow--;
                    }
                    nums[0]=fruits[slow];
                    nums[1]=fruits[fast];
                }

            }

            maxlength = max(maxlength, fast-slow+1);
            fast++;

        }
        return maxlength;
    }
};
```

这里主要是注意四个地方。

第一，我使用了 slow 回溯，这里本来是想优化掉的，但是还是先用了

第二，currentlength 的问题，事实上 currentlength 如果放在循环的太前面，那么并不会实时更新，这也是卡住我这次问题的一个主要的点

错误代码：

```cpp
class Solution {
public:
    int totalFruit(vector<int>& fruits) {
        if(fruits.empty()){
            return 0;
        }
        vector<int> nums(2,-1);
        nums[0]=fruits[0];
        int maxlength=0;

        for(int slow=0,fast=0;fast<fruits.size();){
            int currentlength=fast-slow+1;
            if(fruits[fast]!=fruits[slow]){
                if(nums[1]==-1){
                    nums[1]=fruits[fast];
                }
                else if(fruits[fast]==nums[1]){
                    ;
                }
                else{
                    slow=fast-1;
                    while(slow>=1&&fruits[slow]==fruits[slow-1]){
                        slow--;
                    }
                    nums[0]=fruits[slow];
                    nums[1]=fruits[fast];
                }

            }

            maxlength = max(maxlength, currentlength);
            fast++;

        }
        return maxlength;
    }
};
```

第三，if 的进入条件。刚开始的时候我把进入条件设置为了一个很复杂的东西，虽然是对的但是读起来很复杂，大概意思就是判断 nums[slow]是否等于 nums[fast]，并且在 if 里面再判断是否属于 nums[1]，事实上我们更关注的应该是 fast 的变化。

代码是对的

```cpp
class Solution {
public:
    int totalFruit(vector<int>& fruits) {
        if(fruits.empty()){
            return 0;
        }
        vector<int> nums(2,-1);
        nums[0]=fruits[0];
        int maxlength=0;

        for(int slow=0,fast=0;fast<fruits.size();){
            if(fruits[fast]!=fruits[slow]){
                if(nums[1]==-1){
                    nums[1]=fruits[fast];
                }
                else if(fruits[fast]==nums[1]){
                    ;
                }
                else{
                    slow=fast-1;
                    while(slow>=1&&fruits[slow]==fruits[slow-1]){
                        slow--;
                    }
                    nums[0]=fruits[slow];
                    nums[1]=fruits[fast];
                }

            }

            maxlength = max(maxlength, fast-slow+1);
            fast++;

        }
        return maxlength;
    }
};
```

第四，多余的 flag。本来在 slow 回溯那里我增加了 flag，但是实际上不需要，我也不知道为啥，问一下 gemini

- 带 `flag` 的版本是在调整后的 **下一轮** 循环中计算并比较这个窗口长度的。
- 不带 `flag` 的版本是在调整 `slow` 的 **同一轮** 循环末尾计算并比较这个窗口长度的。

就相当于脱了裤子放屁，大概懂这个意思了

```cpp
class Solution {
public:
    int totalFruit(vector<int>& fruits) {
        if(fruits.empty()){
            return 0;
        }
        vector<int> nums(2,-1);
        nums[0]=fruits[0];
        int maxlength=0;

        for(int slow=0,fast=0;fast<fruits.size();){
            int flag=1;

            if(fruits[fast]!=nums[0] && fruits[fast]!=nums[1]){
                if(nums[1]==-1){
                    nums[1]=fruits[fast];
                }
                else{
                    slow=fast-1;
                    while(slow>=1&&fruits[slow]==fruits[slow-1]){
                        slow--;
                    }
                    nums[0]=fruits[slow];
                    nums[1]=fruits[fast];
                    flag=0;
                }

            }

            maxlength = max(maxlength, fast-slow+1);
            fast++;

        }
        return maxlength;
    }
};
```

### 4.长度最小的子数组/3.最小覆盖子串，注意，2 和 3 均还没看答案

本题在 ai 的辅助下，花了 100 分钟

[76. 最小覆盖子串 - 力扣（LeetCode）](https://leetcode.cn/problems/minimum-window-substring/)

```cpp
class Solution {
public:

    bool isSubMultiset(const string& collectionA, const string& collectionB) {
        unordered_map<char, int> freqA;
        for (const char& item : collectionA) {
            freqA[item]++;
        }

        unordered_map<char, int> freqB;
        for (const char& item : collectionB) {
            freqB[item]++;
        }

        for (const auto& pairB : freqB) {
            const char& itemInB = pairB.first;
            int countInB = pairB.second;

            if (freqA.count(itemInB) == 0) {
                return false;
            }

            if (freqA.at(itemInB) < countInB) {
                return false;
            }
        }

        return true;
    }
    string minWindow(string s, string t) {

        int left=0,right=0;
        string minstring="";
        string currentstring="";

        // substr(num,count);
        unordered_set<char> tset;
        for(char ch:t){
            tset.insert(ch);
        }

        int flag=1;

        while(right<s.size()){
            if(flag==1){
                currentstring+=s[right];
            }
            else if(flag==0){
                flag=1;
            }
            if(isSubMultiset(currentstring,t)){
                if(minstring==""){minstring=currentstring;}
                else if(minstring.size()>currentstring.size()){
                    minstring=currentstring;
                }
                left+=1;
                while(left<=right&&tset.find(s[left])==tset.end()){
                    left++;
                }
                currentstring=s.substr(left,right-left+1);
                flag=0;
            }
            if(flag==1){
                right++;
            }

        }
        return minstring;
    }
};
```

这个是采用的是最暴力的想法，下面那个采用的就是另一个方法。这个方法利用了字符串本身的性质

```cpp
class Solution {
public:
    string minWindow(string s, string t) {
        if (s == t) {
            return t;
        } else if (s.size() < t.size()) {
            return "";
        }

        int left = 0, right = 0;
        string minstring = "";
        string currentstring = "";

        // substr(num,count);
        unordered_map<char, int> thasmap;
        for (char ch : t) {
            thasmap[ch] += 1;
        }

        int flag = 1;
        int matches = 0;
        unordered_map<char, int> haswindow;

        while (right < s.size()) {
            if (flag == 1) {
                currentstring += s[right];
                haswindow[s[right]] += 1;
                if (haswindow[s[right]] == thasmap[s[right]]) {
                    matches += 1;
                }
            } else if (flag == 0) {
                flag = 1;
            }

            if (matches == thasmap.size()) {
                if (minstring == "") {
                    minstring = currentstring;
                } else if (minstring.size() > currentstring.size()) {
                    minstring = currentstring;
                }

                haswindow[s[left]] -= 1;

                if (haswindow[s[left]] < thasmap[s[left]]) {
                    matches -= 1;
                }

                left += 1;
                currentstring = s.substr(left, right - left + 1);
                flag = 0;
            }

            if (flag == 1) {
                right++;
            }
        }
        return minstring;
    }
};
```

但是由于始终复制有很大的开销

统计词频法，也是最终答案：

```cpp
class Solution {
public:
    string minWindow(string s, string t) {
        if(t.empty()){
            return "";
        }
        else if (s == t) {
            return t;
        } else if (s.size() < t.size()) {
            return "";
        }

        int left = 0, right = 0;

        unordered_map<char, int> thasmap;
        for (char ch : t) {
            thasmap[ch] += 1;
        }

        int flag = 1;
        int matches = 0;
        int minleft = -1, minright = -1;

        unordered_map<char, int> haswindow;

        while (right < s.size()) {
            if (flag == 1) {
                haswindow[s[right]] += 1;
                if (thasmap.count(s[right]) > 0 &&
                    haswindow[s[right]] == thasmap[s[right]]) {
                    matches += 1;
                }
            } else if (flag == 0) {
                flag = 1;
            }

            if (matches == thasmap.size()) {
                if (minleft == -1 && minright == -1) {
                    minleft = left;
                    minright = right;
                } else if (minright - minleft > right - left) {
                    minleft = left;
                    minright = right;
                }

                haswindow[s[left]] -= 1;

                if (thasmap.count(s[left]) > 0 &&
                    haswindow[s[left]] < thasmap[s[left]]) {
                    matches -= 1;
                }

                left += 1;
                flag = 0;
            }

            if (flag == 1) {
                right++;
            }
        }
        if(minleft==-1&&minright==-1){
            return "";
        }
        return s.substr(minleft, minright - minleft + 1);
    }
};
```

### 5.螺旋矩阵Ⅱ/1.螺旋矩阵Ⅱ

```cpp
class Solution {
public:
    vector<vector<int>> generateMatrix(int n) {
        vector<vector<int>> ans(n, vector<int>(n, 0));
        int num=1;
        int i=0,j=0;

        for(int m=0;m<2*n;m++){
            for(;j<=n-1-m;j++){
                ans[i][j]=num++;
            }
            i+=1;   //
            j-=1;   // 恢复到 n-1

            for(;i<=n-1-m;i++){
                ans[i][j]=num++;
            }
            i-=1;   // 恢复到 n-1
            j-=1;   //

            for(;j>=m;j--){
                ans[i][j]=num++;
            }
            i-=1;
            j+=1;   // 恢复一位

            for(;i>=m+1;i--){
                ans[i][j]=num++;
            }
            i+=1;
            j+=1;

        }
        return ans;
    }
};
```

一遍过！

## 2.链表

### 0.summary

链表写完总结一下，我感觉主要是理解以及应用，因为之前并不理解，也并不熟悉链表，所以写的很抽象。但是熟悉了之后就很好了。

### 1.移除链表元素

[203. 移除链表元素 - 力扣（LeetCode）](https://leetcode.cn/problems/remove-linked-list-elements/)

```cpp
/**
 * Definition for singly-linked list.
 * struct ListNode {
 *     int val;
 *     ListNode *next;
 *     ListNode() : val(0), next(nullptr) {}
 *     ListNode(int x) : val(x), next(nullptr) {}
 *     ListNode(int x, ListNode *next) : val(x), next(next) {}
 * };
 */
class Solution {
public:
    ListNode* removeElements(ListNode* head, int val) {
        if(!head){
            return head;
        }

        ListNode* newhead=head;
        ListNode* current=head;

        while(current->next!=nullptr){
            if(current->val==val&&current==newhead){
                current=current->next;
                newhead=current;
            }
            else if(current->next->val==val){
                current->next=current->next->next;
                //未清理内存
            }
            else if(current->next->val!=val){
                current=current->next;
            }
        }
        if(current->val==val){
            return nullptr;
        }
        return newhead;
    }
};
```

---

看了答案之后首次知道 dummyHead 的版本

```cpp
/**
 * Definition for singly-linked list.
 * struct ListNode {
 *     int val;
 *     ListNode *next;
 *     ListNode() : val(0), next(nullptr) {}
 *     ListNode(int x) : val(x), next(nullptr) {}
 *     ListNode(int x, ListNode *next) : val(x), next(next) {}
 * };
 */
class Solution {
public:
    ListNode* removeElements(ListNode* head, int val) {
        ListNode* dummyHead=new ListNode(0,head);
        ListNode* temp=dummyHead;
        while(temp->next!=nullptr){
            if(temp->next->val==val){
                ListNode* nodedelete=temp->next;
                temp->next=temp->next->next;
                delete nodedelete;
            }
            else{
                temp=temp->next;
            }
        }
        return dummyHead->next;
    }
};
```

### 2.设计链表

<https://leetcode.cn/problems/design-linked-list/>

```cpp
class MyLinkedList {
public:
    MyLinkedList() {
        this->size = 0;
        this->dummyHead = new ListNode(0);
    }

    int get(int index) {
        if (index >= size || index < 0) {
            return -1;
        }
        ListNode* curr = this->dummyHead->next;
        for (int i = 0; i < index; i++) {
            curr = curr->next;
        }

        return curr->val;
    }

    void addAtHead(int val) {
        addAtIndex(0,val);
    }

    void addAtTail(int val) {
        addAtIndex(size,val);
    }

    void addAtIndex(int index, int val) {
        if (index > size) {
            return;
        }
        index = max(0, index);
        ListNode* curr = this->dummyHead;
        ListNode* newNode = new ListNode(val);

        for (int i = 0; i < index; i++) {
            curr = curr->next;
        }
        newNode->next = curr->next;
        curr->next = newNode;
        size += 1;

    }

    void deleteAtIndex(int index) {
        if (index >= size || index < 0) {
            return;
        }

        ListNode* curr = this->dummyHead;
        for (int i = 0; i < index; i++) {
            curr = curr->next;
        }

        ListNode* deleteNode = curr->next;
        curr->next = curr->next->next;
        delete deleteNode;
        size -= 1;
    }

private:
    struct ListNode {
        int val;
        ListNode* next;
        ListNode() : val(0), next(nullptr) {}
        ListNode(int x) : val(x), next(nullptr) {};
        ListNode(int x, ListNode* nextptr) : val(x), next(nextptr) {};
    };
    int size;
    ListNode* dummyHead;
};

/**
 * Your MyLinkedList object will be instantiated and called as such:
 * MyLinkedList* obj = new MyLinkedList();
 * int param_1 = obj->get(index);
 * obj->addAtHead(val);
 * obj->addAtTail(val);
 * obj->addAtIndex(index,val);
 * obj->deleteAtIndex(index);
 */
```

这道题感觉最抽象的地方在题目意思很怪，答案设置了 head，但是实际上那个 head 是 dummyHead，所以我看答案看的很诡异。

这道题后面还得重写一下。

### 3.反转链表

[206. 反转链表 - 力扣（LeetCode）](https://leetcode.cn/problems/reverse-linked-list/)

O(n) 空间版本：

```cpp
/**
 * Definition for singly-linked list.
 * struct ListNode {
 *     int val;
 *     ListNode *next;
 *     ListNode() : val(0), next(nullptr) {}
 *     ListNode(int x) : val(x), next(nullptr) {}
 *     ListNode(int x, ListNode *next) : val(x), next(next) {}
 * };
 */
class Solution {
public:
    ListNode* reverseList(ListNode* head) {
        if(head==nullptr||head->next==nullptr){
            return head;
        }
        ListNode* curr=head;

        ListNode* reverseNode=new ListNode(head->val,nullptr);

        while(curr->next!=nullptr){
            curr=curr->next;
            ListNode* reversenextNode=new ListNode(curr->val,reverseNode);
            reverseNode=reversenextNode;
        }

        return reverseNode;
    }
};
```

```cpp
/**
 * Definition for singly-linked list.
 * struct ListNode {
 *     int val;
 *     ListNode *next;
 *     ListNode() : val(0), next(nullptr) {}
 *     ListNode(int x) : val(x), next(nullptr) {}
 *     ListNode(int x, ListNode *next) : val(x), next(next) {}
 * };
 */
class Solution {
public:
    ListNode* reverseList(ListNode* head) {
        ListNode* temp;
        ListNode* pred=nullptr;
        ListNode* curr=head;

        while(curr!=nullptr){
            temp=curr->next;
            curr->next=pred;
            pred=curr;
            curr=temp;
        }

        return pred;

    }
};
```

这道题我刚开始是使用了 O(n) 的空间，后面发现实际上可以使用三个指针的方式。

### 4.两两交换链表中的节点

[24. 两两交换链表中的节点 - 力扣（LeetCode）](https://leetcode.cn/problems/swap-nodes-in-pairs/description/)

这道题主要是捋清楚逻辑，这道题我刚开始做的很混乱，但是后面在 ai 的提示下还是做了出来：

```cpp
/**
 * Definition for singly-linked list.
 * struct ListNode {
 *     int val;
 *     ListNode *next;
 *     ListNode() : val(0), next(nullptr) {}
 *     ListNode(int x) : val(x), next(nullptr) {}
 *     ListNode(int x, ListNode *next) : val(x), next(next) {}
 * };
 */
class Solution {
public:
    ListNode* swapPairs(ListNode* head) {
        if(head==nullptr||head->next==nullptr){
            return head;
        }

        ListNode *dummyNode=new ListNode(0,head);
        ListNode *pred=dummyNode;
        ListNode *node1;
        ListNode *node2;
        int flag=1;

        while(pred->next!=nullptr){
            if(flag==1){
                head=dummyNode->next->next;
                flag=0;
            }
            node1=pred->next;
            node2=node1->next;
            if(node2==nullptr){
                break;
            }
            ListNode *temp=node2->next;
            node2->next=node1;
            pred->next=node2;
            node1->next=temp;

            pred=node1;
        }
        return head;
    }
};
```

这道题的重点就是捋清楚三个东西，而我的第一个版本只搞清楚了两个，所以有问题。

### 5.删除链表的倒数第 N 个结点

[19. 删除链表的倒数第 N 个结点 - 力扣（LeetCode）](https://leetcode.cn/problems/remove-nth-node-from-end-of-list/description/)

```cpp
/**
 * Definition for singly-linked list.
 * struct ListNode {
 *     int val;
 *     ListNode *next;
 *     ListNode() : val(0), next(nullptr) {}
 *     ListNode(int x) : val(x), next(nullptr) {}
 *     ListNode(int x, ListNode *next) : val(x), next(next) {}
 * };
 */
class Solution {
public:
    ListNode* removeNthFromEnd(ListNode* head, int n) {
        if(head==nullptr){
            return head;
        }

        ListNode* dummyHead=new ListNode(0,head);
        ListNode* curr=dummyHead;
        ListNode* pred=dummyHead;

        for(int i=0;i<n;i++){
            curr=curr->next;
        }

        while(curr->next!=nullptr){
            pred=pred->next;
            curr=curr->next;
        }
        pred->next=pred->next->next;

        return dummyHead->next;
    }
};
```

这题反而我写的很快，刚开始是扫描两趟，后面采用了双指针，没什么好说的。

### 6.面试题 02.07. 链表相交

[面试题 02.07. 链表相交 - 力扣（LeetCode）](https://leetcode.cn/problems/intersection-of-two-linked-lists-lcci/description/)

最简单的想法是使用 unordered_set 判断是否有重复，然后是以下的版本，也就是先对其，然后再判断，其实感觉仍然有点复杂就是了。

```cpp
/**
 * Definition for singly-linked list.
 * struct ListNode {
 *     int val;
 *     ListNode *next;
 *     ListNode(int x) : val(x), next(NULL) {}
 * };
 */
class Solution {
public:

    int getsize(ListNode* head){
        ListNode* curr=head;
        int size=0;
        while(curr!=nullptr){
            curr=curr->next;
            size+=1;
        }
        return size;
    }

    ListNode *getIntersectionNode(ListNode *headA, ListNode *headB) {

        ListNode* dummyHeadA=new ListNode(0,headA);
        ListNode* dummyHeadB=new ListNode(0,headB);

        int sizeA=getsize(headA);
        int sizeB=getsize(headB);

        ListNode* currA=dummyHeadA;
        ListNode* currB=dummyHeadB;

        if(sizeA>sizeB){
            for(int i=0;i<sizeA-sizeB;i++){
                currA=currA->next;
            }
        }
        else if(sizeA<sizeB){
            for(int i=0;i<sizeB-sizeA;i++){
                currB=currB->next;
            }
        }

        while(currA!=nullptr&&currB!=nullptr){
            if(currA==currB){
                return currA;
            }
            currA=currA->next;
            currB=currB->next;
        }

        return nullptr;
    }
};
```

### 7. 环形链表 II

[142. 环形链表 II - 力扣（LeetCode）](https://leetcode.cn/problems/linked-list-cycle-ii/description/)

快慢指针，这道题主要是数学原理，确实是没做出来，但是仍然正确判断了是否有环这个想法。

当判断到有环的时候，fast 改为 +1，slow 改为从最开始重新走，然后每次只 +1，最后就能找到入环点。

这个是数学证明，我后面还得看一下（很重要！）

```cpp
/**
 * Definition for singly-linked list.
 * struct ListNode {
 *     int val;
 *     ListNode *next;
 *     ListNode(int x) : val(x), next(NULL) {}
 * };
 */
class Solution {
public:
    ListNode *detectCycle(ListNode *head) {
        ListNode* slow=head;
        ListNode* fast=head;

        while(1){
            if(slow==nullptr||slow->next==nullptr||fast==nullptr||fast->next==nullptr||fast->next->next==nullptr){
                return nullptr;
            }

            slow=slow->next;
            fast=fast->next->next;
            if(slow==fast){
                slow=head;
                while(slow!=fast){
                    slow=slow->next;
                    fast=fast->next;
                }
                return slow;
            }
        }
        return nullptr;
    }
};

```

## 3.哈希表

### 3.快乐数

[202. 快乐数 - 力扣（LeetCode）](https://leetcode.cn/problems/happy-number/)

使用哈希表的解法

```cpp
class Solution {
public:
    int getsquare(int num){
        int squarenum=0;
        while(num!=0){
            squarenum+=(num%10)*(num%10);
            num/=10;
        }
        return squarenum;
    }

    bool isHappy(int n) {
        int num=n;
        unordered_map<int,int> hasmap;
        hasmap[num]+=1;

        while(num!=1){
            num=getsquare(num);
            hasmap[num]+=1;
            if(hasmap[num]>1){
                return false;
            }
        }
        return true;
    }
};

```

### 4.两数之和

[1. 两数之和 - 力扣（LeetCode）](https://leetcode.cn/problems/two-sum/)

```cpp
class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        unordered_map<int,int> hasmap;
        for(int i=0;i<nums.size();i++){
            if(hasmap.count(target-nums[i])>0){
                return {i,hasmap[target-nums[i]]};
            }
            else{
                hasmap[nums[i]]=i;
            }
        }
        return {};
    }
};
```

### 5.四数相加Ⅱ

[454. 四数相加 II - 力扣（LeetCode）](https://leetcode.cn/problems/4sum-ii/description/)

暴力：

```cpp
class Solution {
public:
    int fourSumCount(vector<int>& nums1, vector<int>& nums2, vector<int>& nums3, vector<int>& nums4) {
        int cnt=0;
        for(const auto&num1:nums1){
            for(const auto&num2:nums2){
                for(const auto&num3:nums3){
                    for(const auto&num4:nums4){
                        if(num1+num2+num3+num4==0){
                            cnt+=1;
                        }
                    }
                }
            }
        }
        return cnt;
    }
};
```

半暴力（

```cpp
class Solution {
public:
    int fourSumCount(vector<int>& nums1, vector<int>& nums2, vector<int>& nums3, vector<int>& nums4) {
        unordered_map<int,int> hasmap;
        int cnt=0;

        for(const auto& num1:nums1){
            for(const auto& num2:nums2){
                hasmap[num1+num2]+=1;
            }
        }

        for(const auto& num3:nums3){
            for(const auto& num4:nums4){
                if(hasmap.count(-num3-num4)>0){
                    cnt+=hasmap[-num3-num4];
                }
            }
        }
        return cnt;
    }
};
```

### 6.三数之和

[15. 三数之和 - 力扣（LeetCode）](https://leetcode.cn/problems/3sum/)

```cpp
class Solution {
public:
    vector<vector<int>> threeSum(vector<int>& nums) {
        sort(nums.begin(), nums.end());
        vector<vector<int>> ans;
        for (int i = 0; i < nums.size(); i++) {
            if (i > 0 && nums[i] == nums[i - 1]) {
                continue;
            }
            int target = -nums[i];
            int left = i + 1, right = nums.size() - 1;
            while (left < right) {
                int currentnum = nums[left] + nums[right];
                if (currentnum == target) {
                    ans.push_back({nums[left], nums[right], nums[i]});
                    while (left < right && nums[left] == nums[left + 1]) {
                        left++;
                    }
                    while (left < right && nums[right] == nums[right - 1]) {
                        right--;
                    }
                    left++;
                    right--;
                } else if (currentnum < target) {
                    left++;
                } else {
                    right--;
                }
            }
        }
        return ans;
    }
};
```

### 7.四数之和

[18. 四数之和 - 力扣（LeetCode）](https://leetcode.cn/problems/4sum/)

```cpp
class Solution {
public:
    vector<vector<int>> fourSum(vector<int>& nums, int target) {
        sort(nums.begin(), nums.end());
        vector<vector<int>> ans;
        for (int j = 0; j < nums.size(); j++) {
            if (j > 0 && nums[j] == nums[j - 1]) {
                continue;
            }
            for (int i = j + 1; i < nums.size(); i++) {
                if (i > j + 1 && nums[i] == nums[i - 1]) {
                    continue;
                }
                long long currenttarget = (long long)target - (long long)nums[i] - (long long)nums[j];
                int left = i + 1, right = nums.size() - 1;
                while (left < right) {
                    int currentnum = nums[left] + nums[right];
                    if (currentnum == currenttarget) {
                        ans.push_back(
                            {nums[left], nums[right], nums[i], nums[j]});
                        while (left < right && nums[left] == nums[left + 1]) {
                            left++;
                        }
                        while (left < right && nums[right] == nums[right - 1]) {
                            right--;
                        }
                        left++;
                        right--;
                    } else if (currentnum < currenttarget) {
                        left++;
                    } else {
                        right--;
                    }
                }
            }
        }
        return ans;
    }
};
```

### 1.有效的字母异位词/1.有效的字母异位词

[242. 有效的字母异位词 - 力扣（LeetCode）](https://leetcode.cn/problems/valid-anagram/description/)

直接排序即可

然后第二个方法就是词频

```cpp
class Solution {
public:
    bool isAnagram(string s, string t) {
        if(s.size()!=t.size()){
            return false;
        }
        int arr[26]={0};
        for(int i=0;i<s.size();i++){
            arr[s[i]-'a']+=1;
            arr[t[i]-'a']-=1;
        }
        for(int i=0;i<26;i++){
            if(arr[i]!=0){
                return false;
            }
        }
        return true;
    }
};
```

### 1.有效的字母异位词/2.赎金信

[383. 赎金信 - 力扣（LeetCode）](https://leetcode.cn/problems/ransom-note/description/)

```cpp
class Solution {
public:
    bool canConstruct(string ransomNote, string magazine) {

        if(ransomNote.size()>magazine.size()){
            return false;
        }
        int arr[26]={0};
        for(int i=0;i<ransomNote.size();i++){
            arr[ransomNote[i]-'a']-=1;
        }
        for(int i=0;i<magazine.size();i++){
            arr[magazine[i]-'a']+=1;
        }
        for(int i=0;i<26;i++){
            if(arr[i]<0){
                return false;
            }
        }
        return true;
    }
};
```

### 1.有效的字母异位词/3.字母异位词分组

[49. 字母异位词分组 - 力扣（LeetCode）](https://leetcode.cn/problems/group-anagrams/description/)

```cpp
class Solution {
public:
    vector<vector<string>> groupAnagrams(vector<string>& strs) {
        unordered_map<string,vector<string>> hasmap;
        for(const auto& s:strs){
            string sorted_s=s;
            sort(sorted_s.begin(),sorted_s.end());
            hasmap[sorted_s].push_back(s);
        }
        vector<vector<string>> ans;

        for(const auto& map_entry : hasmap){
            ans.push_back(map_entry.second);
        }

        return ans;
    }
};
```

这道题之前有做过，排序那里还可以用之前的那个词频统计

### 438. 找到字符串中所有字母异位词（原文件：4.）

```cpp
class Solution {
public:
    vector<int> findAnagrams(string s, string p) {
        if(s.size()<p.size()){
            return {};
        }
        sort(p.begin(),p.end());
        vector<int> ans;
        for(int i=0;i<s.size()-p.size()+1;i++){
            string s_piece=s.substr(i,p.size());
            sort(s_piece.begin(),s_piece.end());
            if(s_piece==p){
                ans.push_back(i);
            }
        }
        return ans;
    }
};
```

```cpp
class Solution {
public:
    vector<int> findAnagrams(string s, string p) {
        if (s.size() < p.size()) {
            return {};
        }
        unordered_map<char, int> phasmap;
        for (const auto& word : p) {
            phasmap[word] += 1;
        }

        vector<int> ans;
        unordered_map<char, int> shasmap;
        int match = 0;
        int left = 0, right = 0;

        while (right < s.size()) {
            shasmap[s[right]] += 1;
            if (phasmap.count(s[right]) > 0 &&
                phasmap[s[right]] == shasmap[s[right]]) {
                match += 1;
            }

            if (right - left == p.size() - 1) {
                if (match == phasmap.size()) {
                    ans.push_back(left);
                }
                if (phasmap.count(s[left]) > 0 &&
                    phasmap[s[left]] == shasmap[s[left]]) {
                    match -= 1;
                }
                shasmap[s[left]] -= 1;
                left += 1;
            }
            right += 1;
        }

        return ans;
    }
};
```

### 2.数组交集/1.两个数组的交集Ⅰ

[349. 两个数组的交集 - 力扣（LeetCode）](https://leetcode.cn/problems/intersection-of-two-arrays/submissions/633638839/)

```cpp
class Solution {
public:
    vector<int> intersection(vector<int>& nums1, vector<int>& nums2) {
        unordered_map<int,int> hasmap1;
        unordered_map<int,int> hasmap2;
        vector<int> ans;

        for(const auto& num:nums1){
            hasmap1[num]+=1;
        }
        for(const auto&num:nums2){
            if(hasmap1.count(num)>0){
                hasmap2[num]+=1;
            }
        }
        for(const auto& pair:hasmap2){
            ans.push_back(pair.first);
        }
        return ans;
    }
};
```

### 2.数组交集/2.两个数组的交集Ⅱ

[350. 两个数组的交集 II - 力扣（LeetCode）](https://leetcode.cn/problems/intersection-of-two-arrays-ii/)

其实并不难，只要在第一问的基础上判断一下就行了！

```cpp
class Solution {
public:
    vector<int> intersect(vector<int>& nums1, vector<int>& nums2) {
        unordered_map<int, int> hasmap1;
        unordered_map<int, int> hasmap2;
        vector<int> ans;

        for (const auto& num : nums1) {
            hasmap1[num] += 1;
        }
        for (const auto& num : nums2) {
            if (hasmap1.count(num) > 0) {
                hasmap2[num] += 1;
            }
        }
        for (const auto& pair : hasmap2) {
            int times = pair.second < hasmap1[pair.first]
                            ? pair.second
                            : hasmap1[pair.first];
            for(int i=0;i<times;i++){
                ans.push_back(pair.first);
            }
        }
        return ans;
    }
};

```

本体还有双指针的解法，还没看。

## 4.字符串

### 1.反转字符串

[344. 反转字符串 - 力扣（LeetCode）](https://leetcode.cn/problems/reverse-string/)

```cpp
class Solution {
public:
    void reverseString(vector<char>& s) {
        int left=0,right=s.size()-1;
        while(left<right){
            swap(s[left++],s[right--]);
        }
    }
};
```

### 3.替换数字

[54. 替换数字（第八期模拟笔试）](https://kamacoder.com/problempage.php?pid=1064)

```cpp
#include<bits/stdc++.h>
using namespace std;

void solve(){
    string s;cin>>s;
    string word="number";

    for(int i=0;i<s.size();i++){
        if(s[i]<='9'&&s[i]>='0'){
            cout<<word;
        }
        else{
            cout<<s[i];
        }
    }
    cout<<endl;
}

int main(){
    solve();
    return 0;
}
```

其实这不算替换数字，而只是输出的时候换了（

然后看了答案：

```cpp
#include<bits/stdc++.h>
using namespace std;

void solve1(){
    string s;cin>>s;
    string word="number";

    for(int i=0;i<s.size();i++){
        if(s[i]<='9'&&s[i]>='0'){
            cout<<word;
        }
        else{
            cout<<s[i];
        }
    }
    cout<<endl;
}

void solve2(){
    string s;cin>>s;
    int oldindex=s.size()-1;

    int cnt=0;
    for(const auto&c:s){
        if(c<='9'&&c>='0'){
            cnt+=1;
        }
    }

    s.resize(s.size()+cnt*5);
    int newindex=s.size()-1;

    while(oldindex>=0){
        if(s[oldindex]>='0'&&s[oldindex]<='9'){
            s[newindex--]='r';
            s[newindex--]='e';
            s[newindex--]='b';
            s[newindex--]='m';
            s[newindex--]='u';
            s[newindex--]='n';
        }
        else{
            s[newindex--]=s[oldindex];
        }
        oldindex--;
    }

    cout<<s<<endl;
}

int main(){
    solve2();
    return 0;
}
```

从后向前使用双指针，这道题还得再理解一下。
