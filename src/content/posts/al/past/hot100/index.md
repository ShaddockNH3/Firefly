---
title: LeetCode Hot 100（C++）
published: 2025-05-06
description: "早期 Hot 100 C++ 刷题笔记（25 题）"
category: 算法
series: 算法
seriesOrder: 4.03
track: 算法学习
subject: 早期记录
tags:
  - C++
  - Hot100
  - 早期记录
unlisted: true
draft: false
---

## (1.哈希表 1)1.两数之和

<https://leetcode.cn/problems/two-sum/description/?envType=study-plan-v2&envId=top-100-liked>

### 朴素的想法

最朴素的想法就是利用两层的循环进行遍历求解，这里需要注意的是，由于是第一次刷 leetcode，所以并不知道要所有情况都要有返回（即使题目的数据保证了必然有返回，但是为了防止用户输入非法的数据）

时间复杂度$O(n^2)$

```cpp
class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        vector<int> answer(2,-1);

        int length=std::size(nums);
        for(int i=0;i<length;i++){
            for(int j=i+1;j<length;j++){
                if(nums[i]+nums[j]==target){
                    answer[0]=i;
                    answer[1]=j;
                }
            }
        }
        return answer;
    }
};
```

#### 快排 + 二分

本来另一种想法是想先进行快排，然后再二分查找，代码实现如下，但是这种的思路甚至不如上面最朴素的想法。

```cpp
class Solution {
public:

    struct Num {
        int id;
        int val;
    };

    int partition(Num a[], int p, int r) {
        int i = p - 1, j = r;
        Num v = a[r];
        for (;;) {
            while (a[++i].val < v.val);
            while (v.val < a[--j].val) {
                if (j == p) break;
            }
            if (i >= j) break;
            swap(a[i], a[j]);
        }
        swap(a[i], a[r]);
        return i;
    }

    void quicksort(Num a[], int p, int r) {
        if (r <= p) return;
        int q = partition(a, p, r);
        quicksort(a, p, q - 1);
        quicksort(a, q + 1, r);
    }

    int binary_search(Num a[], int p, int r, int num, int excludeIndex) {
        while (p <= r) {
            int mid = (p + r) >> 1;
            if (num == a[mid].val && mid != excludeIndex) {
                return mid;
            } else if (num < a[mid].val || (num == a[mid].val && mid == excludeIndex)) {
                r = mid - 1;
            } else {
                p = mid + 1;
            }
        }
        return -1;
    }

    vector<int> twoSum(vector<int>& nums, int target) {
        vector<int> answer(2, -1);

        int length = nums.size();
        Num tt[length];
        for (int i = 0; i < length; i++) {
            tt[i].id = i;
            tt[i].val = nums[i];
        }

        quicksort(tt, 0, length - 1);

        for (int i = 0; i < length; i++) {
            int current_num = tt[i].val;
            int want_num = target - current_num;

            int j = binary_search(tt, 0, length - 1, want_num, i);

            if (j != -1) {
                answer[0] = tt[i].id;
                answer[1] = tt[j].id;
                return answer;
            }
        }
        return answer;
    }
};
```

##### 利用哈希表的存储方式

stl 库里`unordered_map`的底层实现原理是红黑树，访问以及**查询**都可以在$O(1)$的时间内实现。

这里需要注意的由于散列函数的存在，哈希表的查询的平均时间复杂度是$O(1)$，但是对于数组而言，沙逊的平均时间复杂度是$O(n)$。所以可以在这里进行优化。

首先遍历数组，并且在哈希表里**查询**这个数有没有所对应的可以是的构成 target 的数。如果查询到了，那么直接返回即可，如果没查询到，将这个数压入哈希表里。

```cpp
class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        unordered_map<int,int> hasmap;

        for(int i=0;i<nums.size();i++){
            int comp=target-nums[i];

            if(hasmap.count(comp)){
                return {hasmap[comp],i};
            }
            hasmap[nums[i]]=i;
            //注意是把原来的数给压入哈希表
        }
        return {};
    }
};
```

##### 三种做法的整理对比（原 AI 梳理，重写版）

#### 1. 暴力双循环

优点是直观、好懂，适合数据量很小的时候，空间复杂度 $O(1)$。

缺点是存在冗余计算，时间复杂度 $O(n^2)$，而且上面那版没在找到解之后立刻中断循环，可以在条件成立时直接 `return`：

```cpp
if (nums[i] + nums[j] == target) {
    return {i, j};
}
```

#### 2. 快排 + 二分

时间复杂度 $O(n \log n)$，比暴力好。但有几个隐藏问题：结构体排序额外占 $O(n)$ 空间；处理重复元素时要排除自身（上面代码已处理）；实际运行里排序破坏了原始索引要额外存，加上二分分支多，时间常数可能比哈希法还大。

#### 3. 哈希表法

平均时间复杂度 $O(n)$，一次遍历就能做完。

这里纠正一个前面写错的地方：`unordered_map` 底层是哈希桶（哈希表），不是红黑树；`map` 才是红黑树实现。

关键在于先查再插：

```cpp
hasmap[nums[i]] = i; // 先检查后插入，避免重复用同一个元素
```

拿 `[3, 3]` 举例，第一个 `3` 插入前哈希表是空的，第二个 `3` 检查的时候就能找到表里已经存着的第一个 `3` 的下标。

时间复杂度细分一下，平均是 $n$ 次哈希操作 × $O(1) = O(n)$，最坏情况（全部碰撞）会退化到 $O(n^2)$。

#### 对比

| 方法 | 时间复杂度 | 空间复杂度 | 适用场景 |
| :--- | :--- | :--- | :--- |
| 暴力双循环 | $O(n^2)$ | $O(1)$ | 数据量极小 |
| 排序 + 二分 | $O(n \log n)$ | $O(n)$ | 不允许修改原数组 |
| 哈希表法 | $O(n)$ | $O(n)$ | 通用最优解 |

#### 几个容易考到的点

1. 重复元素处理：哈希表法天然避开了同一元素被用两次；排序法需要在二分里排除当前下标。
2. 哈希函数：C++ 对 `int` 的哈希一般不会碰撞，自定义类型需要特化 `std::hash`。
3. 边界用例：
   - 存在负数：`nums = [-3, 4, 9], target = 6` → `[-3, 9]`
   - 答案两个数相同：`nums = [3, 3], target = 6` → `[0, 1]`
   - 答案不相邻：`nums = [2, 5, 5, 11], target = 10` → `[1, 2]`

#### 工程上可以顺手做的优化

1. 预分配空间：`hasmap.reserve(nums.size());`，减少扩容开销。
2. 一次遍历，边扫边查，不用扫两遍。
3. 题目保证了有解，但实际写业务代码要处理无解的情况（例如抛 `std::runtime_error("No solution")`）。

##### 二刷（2025.5.2）

```cpp
class Solution {
public:
    vector<vector<string>> groupAnagrams(vector<string>& strs) {
        unordered_map<string, vector<string>> hashmap;

        for (auto& s : strs) {
            string key = s;
            sort(key.begin(), key.end());
            hashmap[key].emplace_back(s);
        }

        vector<vector<string>> result;
        result.reserve(hashmap.size());
        for (auto& pair : hashmap) {
            result.emplace_back(std::move(pair.second));
        }

        return result;
    }
};
```

我只能说，思路是对的，但是代码写不出来（）

再记一下接口

## (1.哈希表 3)128.最长连续序列

<https://leetcode.cn/problems/longest-consecutive-sequence/description/?envType=study-plan-v2&envId=top-100-liked>

尚未完全搞懂

---

### 暴力解法

```cpp
class Solution {
public:

    int longestConsecutive(vector<int>& nums) {
        sort(nums.begin(),nums.end());
        auto newend=unique(nums.begin(),nums.end());
        nums.erase(newend,nums.end());

        int maxsize=0;

        for(int i=0;i<nums.size();i++){
            int current_sum=1;
            for(int j=i+1;j<nums.size();j++){
                if(nums[j]-nums[j-1]==1){
                    current_sum++;
                }
                else{
                    break;
                }
            }
            maxsize=maxsize>current_sum?maxsize:current_sum;
        }
        return maxsize;
    }
};
```

#### 哈希表

貌似被标签误导了，我只需要进行查询就行了好像。

并查集那里是可以直接找出序列的，而题目要求并不需要找出序列，只需要找到最大的长度。其实和第一题一样，只需要将查找的遍历改为检查是否存在的遍历就可以了。

然而还是超出了时间限制，最后还得用并查集去解决

```cpp
class Solution {
public:
    int longestConsecutive(vector<int>& nums) {
        unordered_set<int> numset(nums.begin(),nums.end());
        int maxsize=0;

        for(int num:nums){
            if(numset.find(num-1)==numset.end()){
                int current_num=num;
                int current_max=1;

                while(numset.find(current_num+1)!=numset.end()){
                    current_num+=1;
                    current_max+=1;
                }
                maxsize=maxsize>current_max?maxsize:current_max;
            }
        }
        return maxsize;
    }
};
```

##### 并查集？

标签里有说并查集，那我先手打一个并查集出来先。

从暴力的思路出发优化，暴力的想法是先排序，然后剔除重复元素，最后进行计算。所以，这里的想法应该是将排序转换为其他东西？

这里实际上不要求序列元素再原数组中连续，所以可以将一组数放在一起的一个办法就是集合。

但是要怎么构造这个集合呢？

我的想法是检查有没有和原来的集合里有距离等于 1 的元素

```cpp
class UnionFind{
public:
    unordered_map<int,int> parent;
    unordered_map<int,int> rank;
    unordered_map<int,int> size;

    int find(int x){
        if(parent[x]!=x){
            parent[x]=find(parent[x]);
        }
        return parent[x];
    }

    void unite(int x,int y){
        int rootx=find(x);
        int rooty=find(y);
        if(rootx!=rooty){
            if(rank[rootx]>rank[rooty]){
                parent[rooty]=parent[rootx];
                size[rootx]+=size[rooty];
            }
            else if(rank[rootx]<rank[rooty]){
                parent[rootx]=parent[rooty];
                size[rooty]+=size[rootx];
            }
            else{
                parent[rooty]=rootx;
                size[rootx]+=size[rooty];
                rank[rootx]++;
            }
        }
    }

    void add(int x){
        if(parent.find(x)==parent.end()){
            parent[x]=x;
            rank[x]=1;
            size[x]=1;
        }
    }

    bool connected(int x,int y){
        if(parent.find(x)==parent.end()||parent.find(y)==parent.end()){
            return false;
        }
        return find(x)==find(y);
    }

    int getsize(int x){
        return size[find(x)];
    }
};

class Solution {
public:
    int longestConsecutive(vector<int>& nums) {
        UnionFind uf;
        for(int num:nums){
            uf.add(num);
            if(uf.parent.find(num-1)!=uf.parent.end()){
                uf.unite(num,num-1);
            }
            if(uf.parent.find(num+1)!=uf.parent.end()){
                uf.unite(num,num+1);
            }
        }
        int maxsize=0;
        for(int num:nums){
            maxsize=max(maxsize,uf.getsize(num));
        }
        return maxsize;
    }
};
```

但是只打败了 24.72% 的人，看看问题。

##### 二刷（2025.5.2）

正确但超时，虽然是 O(n)，但是有很多重复步骤

```cpp
class Solution {
public:
    int longestConsecutive(vector<int>& nums) {
        unordered_map<int,int> hasmap;
        int max_num=0;

        for(int i=0;i<nums.size();i++){
            hasmap[nums[i]]=1;
            int current_num=nums[i];

            while(hasmap.count(current_num-1)){
                hasmap[nums[i]]++;
                current_num--;
            }

            current_num=nums[i];

            while(hasmap.count(current_num+1)){
                hasmap[nums[i]]++;
                current_num++;
            }

            max_num=max(hasmap[nums[i]],max_num);
        }
        return max_num;
    }
};
```

错误，就差一点点

```cpp
class Solution {
public:
    int longestConsecutive(vector<int>& nums) {
        unordered_map<int,int> hasmap;
        int max_num=0;

        for(int i=0;i<nums.size();i++){
            hasmap[nums[i]]=1;

            if(hasmap.count(nums[i]-1)){
                hasmap[nums[i]]+=hasmap[nums[i]-1];
            }

            if(hasmap.count(nums[i]+1)){
                hasmap[nums[i]]+=hasmap[nums[i]+1];
            }

            max_num=max(hasmap[nums[i]],max_num);
        }
        return max_num;
    }
};


```

想了一下，去重即可

```cpp
class Solution {
public:
    int longestConsecutive(vector<int>& nums) {
        unordered_map<int,int> hasmap;
        int max_num=0;

        set<int> num_set(nums.begin(), nums.end());
        vector<int> new_nums(num_set.begin(), num_set.end());

        for(int i=0;i<new_nums.size();i++){
            hasmap[new_nums[i]]=1;

            if(hasmap.count(new_nums[i]-1)){
                hasmap[new_nums[i]]+=hasmap[new_nums[i]-1];
            }

            if(hasmap.count(new_nums[i]+1)){
                hasmap[new_nums[i]]+=hasmap[new_nums[i]+1];
            }

            max_num=max(hasmap[new_nums[i]],max_num);
        }
        return max_num;
    }
};

```

## (17 技巧 1)136. 只出现一次的数字

[136. 只出现一次的数字 - 力扣（LeetCode）](https://leetcode.cn/problems/single-number/description/?envType=study-plan-v2&envId=top-100-liked)

很简单，全部 xor 一遍

```cpp
class Solution {
public:
    int singleNumber(vector<int>& nums) {
        int now=nums[0];
        for(int i=1;i<nums.size();i++){
            now^=nums[i];
        }
        return now;
    }
};
```

然后，欧萌昨天还是前天提到了一个东西，就是如果更改为所有的数字都只出现一次，其他数字出现两次，那么如何解决？

由两种思路，第一种是按位加，最后对比即可

第二种就是将数组视为链表，找入环点

## (17 技巧 2)169. 多数元素（还有问题）

[169. 多数元素 - 力扣（LeetCode）](https://leetcode.cn/problems/majority-element/?envType=study-plan-v2&envId=top-100-liked)

众数，这道题其实去年的时候做过，余春艳上课的时候有说可以用摩尔投票法最简单

我的实现就是直接摩尔投票：

```cpp
class Solution {
public:
    int majorityElement(vector<int>& nums) {
        int current_max=nums[0];
        int times=1;
        for(int i=1;i<nums.size();i++){
            if(current_max!=nums[i]){
                times-=1;
            }
            else{
                times+=1;
            }
            if(times==0){
                times=1;
                current_max=nums[i];
            }
        }
        return current_max;
    }
};
```

不过实际上，可以拓展一下思路，不只是摩尔投票，还有非常非常多的想法：

### 1. 排序

将 nums 排序后会发现，无论如何，那个最大的数肯定会在 nums.size()/2 那里。

所以：

```cpp
class Solution {
public:
    int majorityElement(vector<int>& nums) {
        sort(nums.begin(), nums.end());
        return nums[nums.size() / 2];
    }
};
```

#### 2. 哈希表

压入哈希表后，然后检索最大的那个即可

```cpp
class Solution {
public:
    int majorityElement(vector<int>& nums) {
        unordered_map<int,int> hasmap;
        for(int i=0;i<nums.size();i++){
            hasmap[nums[i]]+=1;
            if(hasmap[nums[i]]>nums.size()/2){
                return nums[i];
            }
        }
        return EOF;
    }
};
```

##### 3

## (17 技巧 3)75.颜色分类（尚未完全解决）

[75. 颜色分类 - 力扣（LeetCode）](https://leetcode.cn/problems/sort-colors/?envType=study-plan-v2&envId=top-100-liked)

直接一个 sort，但是它不让我用 sort

```cpp
class Solution {
public:
    void sortColors(vector<int>& nums) {
        sort(nums.begin(),nums.end());
    }
};
```

看了提示，很快写了一个统计 0，1 个数的题解

```cpp
class Solution {
public:
    void sortColors(vector<int>& nums) {
        int nums_zero=0;
        int nums_one=0;
        int nums_two=0;
        for(int i=0;i<nums.size();i++){
            if(nums[i]==0){
                nums_zero+=1;
            }
            else if(nums[i]==1){
                nums_one+=1;
            }
            else{
                nums_two+=1;
            }
        }
        int i=0;
        while(nums_zero!=0){
            nums[i++]=0;
            nums_zero-=1;
        }
        while(nums_one!=0){
            nums[i++]=1;
            nums_one-=1;
        }
        while(nums_two!=0){
            nums[i++]=2;
            nums_two-=1;
        }
    }
};
```

可读性很差，不过无所谓了。

然后其实有单指针，双指针解法，在看提示之前自己有尝试过，不过没有深入下去。既然已经知道了有这些解法，所以自己再想想。

因此第一个想法就是遍历两次，第一次使用一个指针把所有的 0 都放到正确位置，第二个就是把 1 都放在正确位置

双指针法先不看了

## (17 技巧 4)31.下一个排列

[31. 下一个排列 - 力扣（LeetCode）](https://leetcode.cn/problems/next-permutation/?envType=study-plan-v2&envId=top-100-liked)

这道题可以自己调用自己，stl 里有实现：

```cpp
class Solution {
public:
    void nextPermutation(vector<int>& nums) {
        next_permutation(nums.begin(), nums.end());
    }
};
```

答案如下：

```cpp
using namespace std;

class Solution {
public:
    void nextPermutation(vector<int>& nums) {
        int n = nums.size();
        if (n <= 1) return;

        int left = n - 2;
        while (left >= 0 && nums[left] >= nums[left + 1]) {
            left--;
        }

        if (left >= 0) {
            int right = n - 1;
            while (right > left && nums[right] <= nums[left]) {
                right--;
            }
            swap(nums[left], nums[right]);
        }

        reverse(nums.begin() + left + 1, nums.end());
    }
};
```

这道题的思路就是使用两次从后向前的指针，找出从后往前第一个非>的数并标记。

然后再次从后先前遍历，找出第一个比 left 指针指向大的数字，交换后，然后 reverse 即可

## (17 技巧 5)287.寻找重复数

[287. 寻找重复数 - 力扣（LeetCode）](https://leetcode.cn/problems/find-the-duplicate-number/description/?envType=study-plan-v2&envId=top-100-liked)

这道题也就是欧萌之前跟我讲过的，有两种比较高效的解法。

其一为二进制

如果 target 第 i 位为 1，那么每次替换后只会使 x 不变或增大，如果为 0，只会使 x 不变或减小，始终满足 x>y 时 target 第 i 位为 1，否则为 0，因此我们只要按位还原这个重复的数即可。

答案给的是这个，没看懂代码

```cpp
class Solution {
public:
    int findDuplicate(vector<int>& nums) {
        int n = nums.size(), ans = 0;
        // 确定二进制下最高位是多少
        int bit_max = 31;
        while (!((n - 1) >> bit_max)) {
            bit_max -= 1;
        }
        for (int bit = 0; bit <= bit_max; ++bit) {
            int x = 0, y = 0;
            for (int i = 0; i < n; ++i) {
                if (nums[i] & (1 << bit)) {
                    x += 1;
                }
                if (i >= 1 && (i & (1 << bit))) {
                    y += 1;
                }
            }
            if (x > y) {
                ans |= 1 << bit;
            }
        }
        return ans;
    }
};

```

## (2 双指针 1)283.移动零

[283. 移动零 - 力扣（LeetCode）](https://leetcode.cn/problems/move-zeroes/description/?envType=study-plan-v2&envId=top-100-liked)

### 暴力

这题的暴力很简单，直接遍历插入即可，我这里也没有写。

#### 双指针优化

这里的双指针优化有两种思路，但是这两种思路殊途同归，其移动的方式都是一样的。一种是采用累计零的方式，一种是采用定位零的方式。

代码实现分别如下：

```cpp
class Solution {
public:
    void moveZeroes(vector<int>& nums) {
        int snowBall = 0; // 记录遇到的 0 的数量

        for(int i=0; i<nums.size(); i++){
            if(nums[i] == 0){
                snowBall++; // 滚雪球式积累 0 的数量
            }
            else if(snowBall > 0){
                // 将非零元素交换到前面的位置
                nums[i-snowBall] = nums[i];
                nums[i] = 0;
            }
        }
    }
};
```

上面的代码需要注意不能直接 else，否则如果出现了[0，0，0，0]的情况，会永远前进不了。

实际上只需要更改成交换就能解决这个问题：

```cpp
class Solution {
public:
    void moveZeroes(vector<int>& nums) {
        int zeronum=0;
        for(int i=0;i<nums.size();i++){
            if(nums[i]==0){
                zeronum+=1;
            }
            else{
                swap(nums[i],nums[i-zeronum]);
            }
        }
    }
};
```

##### 二刷（2025.5.2）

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

二刷还卡了一小会儿，有点难绷。

不过最后还是跟上面的那个几乎一模一样就是了。

## (2 双指针 2)11.盛最多水的容器

[11. 盛最多水的容器 - 力扣（LeetCode）](https://leetcode.cn/problems/container-with-most-water/description/?envType=study-plan-v2&envId=top-100-liked)

### 暴力

暴力按下不表，代码贴在这里，因为很简单

```cpp
class Solution {
public:
    int maxArea(vector<int>& height) {
        int maxsize=-1;
        for(int i=0;i<height.size();i++){
            for(int j=i+1;j<height.size();j++){
                maxsize=max(maxsize,min(height[i],height[j])*(j-i));
            }
        }
        return maxsize;
    }
};
```

#### 双指针

双指针的核心就是只通过一次遍历就找出最值，我犯的错误就写在下面代码的注释里面

```cpp
class Solution {
public:
    int maxArea(vector<int>& height) {
        int ans=-1;
        int left=0,right=height.size()-1;

        while(left<=right){
            ans=max(ans,(right-left)*min(height[left],height[right]));
            if(height[left]<=height[right]){
                left++;
            }
            else{
                right--;
            }
        }
        return ans;
    }
};


// 这里我其实最开始陷入了一个误区，一直想着到最大的时候立刻返回，但是实际上不是。
```

##### 二刷（2025.5.2）

```cpp
class Solution {
public:
    int maxArea(vector<int>& height) {
        int current_max=0;
        int real_max=0;
        int left=0,right=height.size()-1;

        while(left<right){
            current_max=(right-left)*min(height[left],height[right]);
            real_max=max(current_max,real_max);
            if(height[left]<height[right]){
                left++;
            }
            else{
                right--;
            }
        }

        return real_max;
    }
};
```

## (2 双指针 3)15.三数之和

[15. 三数之和 - 力扣（LeetCode）](https://leetcode.cn/problems/3sum/?envType=study-plan-v2&envId=top-100-liked)

### 暴力

最朴素的想法就是三重遍历，显然时间复杂度很高，最后只是简单写了一下，也没有解决一些列问题。

```cpp
class Solution {
public:
    vector<vector<int>> threeSum(vector<int>& nums) {
        vector<vector<int>> answer;

        for(int i=0;i<nums.size();i++){
            for(int j=i+1;j<nums.size();j++){
                for(int k=j+1;k<nums.size();k++){
                    if(nums[i]+nums[j]+nums[k]==0){
                        answer.push_back({nums[i],nums[j],nums[k]});
                    }
                }
            }
        }

        return answer;

        //尚未解决重复问题
        //尚未优化
    }
};
```

#### 结合两数之和，哈希表

这种方法也可以做，但是被误导了，结果最后因为调用函数的开支太大，被 gank 了

提交如下（时间复杂度不合理，应该也有逻辑错误）

```cpp
class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        unordered_map<int, int> hasmap;
        vector<int> answer;

        for (int i = 0; i < nums.size(); i++) {
            if (hasmap.count(target - nums[i])) {
                answer.push_back(i);
                answer.push_back(hasmap[target - nums[i]]);
            } else {
                hasmap[nums[i]] = i;
            }
        }
        return answer;
    }

    vector<vector<int>> threeSum(vector<int>& nums) {
        vector<vector<int>> answer;
        sort(nums.begin(), nums.end());

        for (int i = 0; i < nums.size(); i++) {
            if (i > 0 && nums[i] == nums[i - 1]) {
                continue;
            }
            int target = -nums[i];
            vector<int> subarray(nums.begin() + i + 1, nums.end());
            vector<int> two_sum_result = twoSum(subarray, target);

            if (!two_sum_result.empty()) {
                for (int j = 0; j < two_sum_result.size(); j += 2) {
                    vector<int> triplet = {nums[i], subarray[two_sum_result[j]], subarray[two_sum_result[j + 1]]};

                    sort(triplet.begin(), triplet.end());

                    if (find(answer.begin(), answer.end(), triplet) == answer.end()) {
                        answer.push_back(triplet);
                    }
                }
            }
        }

        return answer;
    }
};
```

##### 双指针

双指针的做法理解起来其实不难，因为这里并不能保证一次遍历的解唯一，所以需要先排序，跳过重复的数字。

然后先固定一个 i，令 left=i+1，right=nums.size()-1，在这个范围内进行检索即可。

```cpp
class Solution {
public:
    vector<vector<int>> threeSum(vector<int>& nums) {
        vector<vector<int>> answer;
        sort(nums.begin(),nums.end());

        for(int i=0;i<nums.size();i++){
            if(i>0&&nums[i]==nums[i-1]){
                continue;
            }
            int target=-nums[i];
            int left=i+1,right=nums.size()-1;

            while(left<right){
                int sum=nums[left]+nums[right];
                if(sum==target){
                    answer.push_back({nums[i],nums[left],nums[right]});
                    while(left<right && nums[left]==nums[left+1]){
                        left++;
                    }
                    while(left<right && nums[right]==nums[right-1]){
                        right--;
                    }
                    left++;
                    right--;
                }
                else if(sum<target){
                    left++;
                }
                else{
                    right--;
                }
            }
        }

        return answer;
    }
};
```

## (2 双指针 4)42.接雨水 (q

[42. 接雨水 - 力扣（LeetCode）](https://leetcode.cn/problems/trapping-rain-water/?envType=study-plan-v2&envId=top-100-liked)

标签：

[[5.单调栈]]

双指针

### 解题

这道题有四种解法，第一种暴力按下不表，第二种实际上就是利用动态规划，维护一个 leftmax 和 rightmax 数组（最大数组）。然后再遍历一次，取两个数组对应标签的最小值与本身标签对应的值相减即可

第二种解法则是利用单调栈。单调栈维护的是当前位置向左的最近最大值，只从左往右算，依赖的是单调栈最近最大值的特性，可以知道什么时候结算

第三种解法则是利用双指针，本质上也是为了确定什么时候开始计算 ans，从左往右算的时候，依赖的是左侧最低，而从右往左算的时候，依赖的是右侧最低

双指针的代码如下：

```cpp
class Solution {
public:
    int trap(vector<int>& height) {
        int left=0,right=height.size()-1;
        int leftmax=height[left],rightmax=height[right];

        int ans=0;

        while(left<right){
            if(height[left]<height[right]){
                if(leftmax<height[left]){
                    leftmax=height[left];
                }
                else{
                    ans+=(leftmax-height[left]);
                }
                left++;
            }
            else{
                if(rightmax<height[right]){
                    rightmax=height[right];
                }
                else{
                    ans+=(rightmax-height[right]);
                }
                right--;
            }
        }

        return ans;
    }
};
```

## (3 滑动窗口 1)3.无重复字符的最长子串

[3. 无重复字符的最长子串 - 力扣（LeetCode）](https://leetcode.cn/problems/longest-substring-without-repeating-characters/description/?envType=study-plan-v2&envId=top-100-liked)

有点激动，第一次自己解出来，虽然不是最好的解法，但是复杂度是一样的。

然后就是，其实我现在压力很大，但是压力很大又有什么用呢？我之前看的一个视频很对，人最渴望的是什么，想不做什么就不做什么。不过我目前还有个想法，就是掌控力，能力越大掌控力越大。我渴望掌控力，因此我需要更强大的力量。

### 我的解答

我的解答是采用了双指针的想法，因为正好刚学的双指针，所以用上了。

代码如下：

```cpp
class Solution {
public:
    int lengthOfLongestSubstring(string s) {
        unordered_map<char,int> hasmap;
        int left=0,right=0;
        int maxlength=0;
        while(right<s.length()){
            hasmap[s[right]]+=1;
            if(hasmap[s[right]]==2){
                while(hasmap[s[left]]!=2){
                    hasmap[s[left]]=0;
                    left++;
                }
                hasmap[s[left]]=1;
                left++;
            }
            maxlength=max(right-left+1,maxlength);
            right++;
        }
        return maxlength;
    }
};
```

思路有点类似于滚雪球，但是检索前面的，滚一下检测一下要不要抖掉一部分。

#### 标准答案

```cpp
class Solution {
public:
    int lengthOfLongestSubstring(string s) {
        // 哈希集合，记录每个字符是否出现过
        unordered_set<char> occ;
        int n = s.size();
        // 右指针，初始值为 -1，相当于我们在字符串的左边界的左侧，还没有开始移动
        int rk = -1, ans = 0;
        // 枚举左指针的位置，初始值隐性地表示为 -1
        for (int i = 0; i < n; ++i) {
            if (i != 0) {
                // 左指针向右移动一格，移除一个字符
                occ.erase(s[i - 1]);
            }
            while (rk + 1 < n && !occ.count(s[rk + 1])) {
                // 不断地移动右指针
                occ.insert(s[rk + 1]);
                ++rk;
            }
            // 第 i 到 rk 个字符是一个极长的无重复字符子串
            ans = max(ans, rk - i + 1);
        }
        return ans;
    }
};
```

答案其实跟我的想法差不多，但是区别是其利用的是 set，也就是集合。其采用的是连续向右移动，然后在插入的时候判断是否原本的那个和现在的这个一样，如果一样，那么左侧向右移动一次，此时继续判断。

跟我的想法一样，不过我的是利用哈希表，他的是利用集合，本质思路都是一样的

## (3 滑动窗口 2)438.找到字符串中所有字母异位词

[438. 找到字符串中所有字母异位词 - 力扣（LeetCode）](https://leetcode.cn/problems/find-all-anagrams-in-a-string/description/?envType=study-plan-v2&envId=top-100-liked)

思路并不难，用到了之前解题的很多方法

```cpp
class Solution {
public:
    string get_key(string str) {
        int v[26] = {0};
        string key;

        for (const char& c : str) {
            v[c - 'a'] += 1;
        }

        for (int i = 0; i < 26; i++) {
            key += ('a' + i);
            key += to_string(v[i]);
            key += '#';
        }

        return key;
    }

    vector<int> findAnagrams(string s, string p) {
        vector<int> ans;
        if (s.length() < p.length()) return ans;

        string p_key = get_key(p);
        int left = 0, right = p.length();

        while (right <= s.length()) {
            string window_key = get_key(s.substr(left, right - left));
            if (window_key == p_key) {
                ans.push_back(left);
            }
            left++;
            right++;
        }

        return ans;
    }
};
```

能过，本来加了 set 优化，后来因为写不明白逻辑给删掉了

全部并入同一个也可以，前者反复调用函数，对字符串操作太多了，以下是 deepseek 帮我优化的。

```cpp
class Solution {
public:
    vector<int> findAnagrams(string s, string p) {
        vector<int> ans;
        if (s.length() < p.length()) return ans;

        // 初始化频率数组
        vector<int> p_count(26, 0);
        vector<int> window_count(26, 0);

        // 统计 p 的频率
        for (char c : p) {
            p_count[c - 'a']++;
        }

        // 滑动窗口
        int left = 0, right = 0;
        while (right < s.length()) {
            // 扩展窗口
            window_count[s[right] - 'a']++;
            right++;

            // 当窗口大小等于 p 的长度时，检查是否匹配
            if (right - left == p.length()) {
                if (window_count == p_count) {
                    ans.push_back(left);
                }

                // 收缩窗口
                window_count[s[left] - 'a']--;
                left++;
            }
        }

        return ans;
    }
};
```

## (4 子串 1)560.和为 K 的子数组

我尝试的解法只能解决单调非负的情况

```cpp
class Solution {
public:
    int sub_sum(int right, int left, int sums[]) {
        if (left == 0) {
            return sums[right];
        }
        return sums[right] - sums[left-1];
    }

    int subarraySum(vector<int>& nums, int k) {
        int sums[nums.size()+1];
        for (int i = 0; i < nums.size(); i++) {
            if (i == 0) {
                sums[i] = nums[i];
            } else {
                sums[i] = nums[i] + sums[i - 1];
            }
        }

        int left = 0, right = 0;
        int ans = 0;

        while (left < nums.size()&& right < nums.size()) {
            while (left < nums.size() && right < nums.size() &&
                   sub_sum(right, left, sums) < k) {
                right++;
            }
            while (left < nums.size() && right < nums.size() &&
                   sub_sum(right, left, sums) == k) {
                ans++;
                right++;
            }
            while (left < nums.size() && right < nums.size() &&
                   sub_sum(right, left, sums) > k) {
                left++;
            }
        }

        return ans;
    }
};
```

前缀和 + 哈希优化

```cpp
class Solution {
public:
    int subarraySum(vector<int>& nums, int k) {
        unordered_map<int,int> hasmap;
        hasmap[0]=1;

        int ans=0;
        int sum=0;

        for(int i=0;i<nums.size();i++){
            sum+=nums[i];
            if(hasmap.find(sum-k)!=hasmap.end()){
                ans+=hasmap[sum-k];
            }
            hasmap[sum]++;
        }

        return ans;
    }
};
```

## (4 子串 2)239. 滑动窗口最大值

[239. 滑动窗口最大值 - 力扣（LeetCode）](https://leetcode.cn/problems/sliding-window-maximum/description/?envType=study-plan-v2&envId=top-100-liked)

下面是随便写的框架，其实大体正确，但是我忽略了一个很重要的东西，那就是得有记录，是的，其实我的代码加一个 pair，所有问题就都迎刃而解了。

```cpp
class Solution {
public:
    vector<int> maxSlidingWindow(vector<int>& nums, int k) {
        vector<int> ans;

        priority_queue<int> pq;
        for(int i=0;i<k;i++){
            pq.push(nums[i]);
        }

        ans.push_back(pq.top());

        for(int i=k;i<nums.size()-k;i++){
            if(nums[i]<pq.top()){
                ans.push_back(pq.top());
            }
            else{

            }
        }

    }
};
```

另外，emplace 比 push_back 更快一点，以后就用 emplace 了，其不需要复制，所以更快，差不多是这个意思。

思路其实就是用尽退废

```cpp
class Solution {
public:
    vector<int> maxSlidingWindow(vector<int>& nums, int k) {
        priority_queue<pair<int,int>> pq;
        vector<int> ans;

        for(int i=0;i<k;i++){
            pq.emplace(nums[i],i);
        }

        ans.push_back(pq.top().first);

        for(int i=k;i<nums.size();i++){
            pq.emplace(nums[i],i);
            while(!pq.empty() && pq.top().second<=i-k){
                pq.pop();
            }
            ans.push_back(pq.top().first);
        }
        return ans;
    }
};
```

### 优化

使用单调队列进行模拟，队首始终为最大的

```cpp
class Solution {
public:
    vector<int> maxSlidingWindow(vector<int>& nums, int k) {
        deque<int> q;

        int n=nums.size();

        for(int i=0;i<k;i++){
            while(!q.empty() && nums[i]>=nums[q.back()]){
                q.pop_back();
            }
            q.push_back(i);
        }

        vector<int> ans= {nums[q.front()]};

        for(int i=k;i<n;i++){
            while(!q.empty()&&nums[i]>=nums[q.back()]){
                q.pop_back();
            }
            q.push_back(i);
            while(q.front()<=i-k){
                q.pop_front();
            }
            ans.push_back(nums[q.front()]);
        }
        return ans;
    }
};
```

## (4 子串 3)76. 最小覆盖子串

[76. 最小覆盖子串 - 力扣（LeetCode）](https://leetcode.cn/problems/minimum-window-substring/description/?envType=study-plan-v2&envId=top-100-liked)

## (5 普通数组 1)53.最大子数组和 (q

[53. 最大子数组和 - 力扣（LeetCode）](https://leetcode.cn/problems/maximum-subarray/description/?envType=study-plan-v2&envId=top-100-liked)

### 基本

这道题本来是做过的，但是后面忘记了。其实思路很简单，就是通过一次遍历一直更新 sum 和 ans。用自然语言解释就是说，sum 向后移动，并且当 sum 自己小于 nums[i]的时候，就肯定说明前面的 sum 已经失效，应该抛弃，否则该 sum 就还是有用的，应该保留继续向后算。

这里有个坑，和之前双指针的东西，以及没注意到 pair 差不多，只需要再来一个变量记录就行了。

```cpp
class Solution {
public:
    int maxSubArray(vector<int>& nums) {
        int ans=nums[0];
        int sum=0;

        for(int i=0;i<nums.size();i++){
            sum+=nums[i];
            sum=max(sum,nums[i]);
            ans=max(sum,ans);
        }
        return ans;
    }
};
```

#### 分治法

暂时省略

## (5 普通数组 2)56. 合并区间

[56. 合并区间 - 力扣（LeetCode）](https://leetcode.cn/problems/merge-intervals/description/?envType=study-plan-v2&envId=top-100-liked)

### 答案

有大概想到，但是不知道怎么解。

总之来说，首先就是先按照区间的左端点排序，那么排完序之后，可以合并的区间肯定是连续的。

```cpp
class Solution {
public:
    vector<vector<int>> merge(vector<vector<int>>& intervals) {
        if(intervals.size()==0){
            return {};
        }

        sort(intervals.begin(),intervals.end());

        vector<vector<int>> ans;
        int ans_a=intervals[0][0];
        int ans_b=intervals[0][1];

        for(int i=1;i<intervals.size();i++){
            if(intervals[i][0]<=ans_b){
                ans_b=max(ans_b, intervals[i][1]);
            }
            else{
                ans.push_back({ans_a,ans_b});
                ans_a=intervals[i][0];
                ans_b=intervals[i][1];
            }
        }

        ans.push_back({ans_a, ans_b});

        return ans;
    }
};
```

#### 解释

1. ​**排序**：首先对区间按起始位置进行排序，这样我们可以按顺序处理区间。
2. ​**合并区间**：在遍历时，如果当前区间的起始位置小于或等于 `ans_b`，说明这两个区间可以合并。我们取 `ans_b` 和当前区间的结束位置的最大值来更新 `ans_b`。
3. ​**无法合并**：如果当前区间的起始位置大于 `ans_b`，说明这两个区间不能合并，将 `{ans_a, ans_b}` 加入 `ans`，并更新 `ans_a` 和 `ans_b` 为当前区间的起始和结束位置。
4. ​**最后一个区间**：在循环结束后，最后一个合并的区间 `{ans_a, ans_b}` 需要加入 `ans`。

这样，代码就能正确合并所有重叠的区间了。

## (5 普通数组 3)189.轮转数组 (q

[189. 轮转数组 - 力扣（LeetCode）](https://leetcode.cn/problems/rotate-array/description/?envType=study-plan-v2&envId=top-100-liked)

### 最简单的方法

```cpp
class Solution {
public:
    void rotate(vector<int>& nums, int k) {
        int n = nums.size();
        k = k % n;

        vector<int> ans(n);

        for (int i = 0; i < k; i++) {
            ans[i] = nums[n - k + i];
        }

        for (int i = k; i < n; i++) {
            ans[i] = nums[i - k];
        }

        nums = ans;
    }
};
```

使用 O(n) 的空间，没什么好说的其实

#### 原地方法，翻转数组

只需要翻转三次数组即可！

```cpp
class Solution {
public:
    void reverse(vector<int>& nums, int start, int end) {
        while (start < end) {
            swap(nums[start], nums[end]);
            start += 1;
            end -= 1;
        }
    }

    void rotate(vector<int>& nums, int k) {
        k %= nums.size();
        reverse(nums, 0, nums.size() - 1);
        reverse(nums, 0, k - 1);
        reverse(nums, k, nums.size() - 1);
    }
};

```

## (5 普通数组 4)238. 除自身以外数组的乘积 (q

[238. 除自身以外数组的乘积 - 力扣（LeetCode）](https://leetcode.cn/problems/product-of-array-except-self/submissions/607526965/?envType=study-plan-v2&envId=top-100-liked)

原地做法还没看

看了答案的第一秒就知道怎么做了，之前把提示看成了前缀和，后缀积，但是实际上应当是前缀积，后缀积，这样的话，就迎刃而解了。

```cpp
class Solution {
public:
    vector<int> productExceptSelf(vector<int>& nums) {
        int n=nums.size();
        vector<int> left(n),right(n);

        left[0]=1,right[n-1]=1;
        for(int i=1;i<n;i++){
            left[i]=left[i-1]*nums[i-1];
        }
        for(int j=n-2;j>=0;j--){
            right[j]=right[j+1]*nums[j+1];
        }

        vector<int> ans(n);
        for(int i=0;i<n;i++){
            ans[i]=left[i]*right[i];
        }

        return ans;
    }
};
```

前缀积，后缀积

把提示看成了前缀和，后缀积，太难绷了。

然后的话还有一点就是，这题还有原地的做法，还没看。

## (5 普通数组 5)41. 缺失的第一个正数（q）

[41. 缺失的第一个正数 - 力扣（LeetCode）](https://leetcode.cn/problems/first-missing-positive/description/?envType=study-plan-v2&envId=top-100-liked)

根据题目，很容易想到如下解法

```cpp
class Solution {
public:
    int firstMissingPositive(vector<int>& nums) {
        unordered_set<int> uset;
        for(int i=0;i<nums.size();i++){
            uset.insert(nums[i]);
        }
        int n=1;
        while(1){
            if(uset.find(n)==uset.end()){
                return n;
            }
            n++;
        }
    }
};
```

但是要使用常数级别的额外空间，先简单优化一下上面的代码（并不是常熟级别空间）：

```cpp
class Solution {
public:
    int firstMissingPositive(vector<int>& nums) {
        unordered_set<int> uset;
        for(int i=0;i<nums.size();i++){
            if(nums[i]>0 && uset.find(nums[i])==uset.end()){
                uset.insert(nums[i]);
            }
        }
        int n=1;
        while(1){
            if(uset.find(n)==uset.end()){
                return n;
            }
            n++;
        }
    }
};
```

### 题解

如果给定数组不可修改，那么不存在 O(1)

## (6 矩阵 2)54.螺旋矩阵

[54. 螺旋矩阵 - 力扣（LeetCode）](https://leetcode.cn/problems/spiral-matrix/description/?envType=study-plan-v2&envId=top-100-liked)

这道题初看上来像是刚学 c 时候的模拟题，实际上它就是一道模拟题

写起来感觉很奇怪

```cpp
#include <vector>
using namespace std;

class Solution {
public:
    vector<int> spiralOrder(vector<vector<int>>& matrix) {
        vector<int> ans;
        if (matrix.empty()) return ans;
        int m = matrix.size();    // 行
        int n = matrix[0].size(); // 列

        int i = 0, j = 0;

        while (m > 0 && n > 0) {
            // 向右移动
            for (int k = 0; k < n; k++) {
                ans.push_back(matrix[i][j]);
                j++;
            }
            j--;
            i++;
            m--;

            if (m == 0) break;

            // 向下移动
            for (int k = 0; k < m; k++) {
                ans.push_back(matrix[i][j]);
                i++;
            }
            i--;
            j--;
            n--;

            if (n == 0) break;

            // 向左移动
            for (int k = 0; k < n; k++) {
                ans.push_back(matrix[i][j]);
                j--;
            }
            j++;
            i--;
            m--;

            if (m == 0) break;

            // 向上移动
            for (int k = 0; k < m; ++k) {
                ans.push_back(matrix[i][j]);
                --i;
            }
            i++;
            j++;
            n--;
        }

        return ans;
    }
};
```

这种解法我的思路是对的，但是看起来很麻烦的样子，答案是有更好的解法，在这里先略去不表

## (栈 1)20.有效的括号

[20. 有效的括号 - 力扣（LeetCode）](https://leetcode.cn/problems/valid-parentheses/description/?envType=study-plan-v2&envId=top-100-liked)

不难，但是代码写的很史

```cpp
class Solution {
public:
    bool isValid(string s) {
        stack<char> cs;

        for(char c:s){
            if(c=='(' || c=='{' || c=='['){
                cs.push(c);
            }
            else{
                if(cs.empty()){
                    return false;
                }
                else{
                    if(c==')'){
                        if(cs.top()!='('){
                            return false;
                        }
                        else{
                            cs.pop();
                        }
                    }
                    else if(c==']'){
                        if(cs.top()!='['){
                            return false;
                        }
                        else{
                            cs.pop();
                        }
                    }
                    else if(c=='}'){
                        if(cs.top()!='{'){
                            return false;
                        }
                        else{
                            cs.pop();
                        }
                    }
                }
            }
        }

        if(cs.empty()){
            return true;
        }
        return false;
    }
};
```

其实应当构建数组来简化代码的

```cpp
class Solution {
public:
    bool isValid(string s) {
        stack<char> st;
        unordered_map<char, char> pairs = {
            {')', '('},
            {']', '['},
            {'}', '{'}
        };

        for (char c : s) {
            if (c == '(' || c == '[' || c == '{') {
                st.push(c);
            } else {
                if (st.empty() || st.top() != pairs[c]) {
                    return false;
                }
                st.pop();
            }
        }

        return st.empty();
    }
};
```

## (贪心算法 1)121.买卖股票的最佳时机

[121. 买卖股票的最佳时机 - 力扣（LeetCode）](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock/solutions/136684/121-mai-mai-gu-piao-de-zui-jia-shi-ji-by-leetcode-/?envType=study-plan-v2&envId=top-100-liked)

本质上是求解以下这个问题：

$max(prices[j]−prices[i])$

那么就需要找到局部最大和局部最小，也就是要让后面的数尽可能大而前面的数尽可能小。所以其实不难，代码如下：

```cpp
class Solution {
public:
    int maxProfit(vector<int>& prices) {
        int len=prices.size();
        int min_price=prices[0];
        int max_profit=0;

        for(int i=1;i<len;i++){
            if(min_price>prices[i]){
                min_price=prices[i];
            }
            else{
                max_profit=max(max_profit,prices[i]-min_price);
            }
        }

        return max_profit;
    }
};
```
