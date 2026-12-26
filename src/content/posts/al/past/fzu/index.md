---
title: FZU 课程与校内练习
published: 2025-05-06
description: "大一/大二课程、校内 DS、自学、洛谷与课内纯 C 早期记录"
category: 算法
series: 算法
seriesOrder: 4.02
track: 算法学习
subject: 早期记录
tags:
  - C
  - C++
  - 课程
  - 早期记录
unlisted: true
draft: false
---

## 大一

### 2.快速幂

```cpp
#include <stdio.h>

// 快速幂算法：计算 base^exp % mod
long long mod_pow(long long base, long long exp, long long mod) {
    long long result = 1;
    base = base % mod;  // 防止 base 超过 mod
    while (exp > 0) {
        if (exp % 2 == 1)  // 如果当前指数是奇数
            result = (result * base) % mod;  // 将当前的 base 加到结果中
        base = (base * base) % mod;  // base 每次平方
        exp /= 2;  // 将指数右移一位，相当于除以 2
    }
    return result;
}

int main() {
    long long n, k;
    const long long MOD = 114514;  // 模数 114514

    // 输入 n 和 k
    scanf("%lld %lld", &n, &k);

    long long sum = 0;  // 初始化总和为 0

    // 计算从 1 到 n 的求和
    for (long long i = 1; i <= n; ++i) {
        // 计算 i^k % MOD
        long long power = mod_pow(i, k, MOD);
        // 累加到 sum 中，并取模
        sum = (sum + power) % MOD;
    }

    // 输出最终的结果
    printf("%lld\n", sum);

    return 0;
}

```

### 分治法

核心思路其实就是将问题规模缩小，将规模为 n 的问题分解为更小的问题，如 n-1 个问题以及另外一个之类的。

<https://zh.wikipedia.org/wiki/%E5%88%86%E6%B2%BB%E6%B3%95>

### 巴什博弈

7-3 选择 - 糖果

分数 10

全屏浏览

切换布局

作者 Fzu_C

单位 福州大学

桌子上有 1 堆糖果，一共有 n 颗，两人轮流取糖果。规定每次最少拿 1 颗，最多拿 m 颗，最后拿完的人获胜。(两个人都很聪明，都懂得使用最优策略)

#### 输入格式

输入两个整数 n，m（0<m,n<10000000)。

##### 输出格式

先拿的人获胜输出"First win"，否则输出"Second win"。

###### 输入样例 1

```txt title="in"
7 5
```

###### 输出样例 1

```txt title="out"
First win
```

###### 输入样例 2

```txt title="in"
6 5
```

###### 输出样例 2

```txt title="out"
Second win
```

代码长度限制

16 KB

时间限制

400 ms

内存限制

64 MB

栈限制

8192 KB

```cpp
#include <stdio.h>
int main()
{
    int n,m;
    scanf("%d%d",&n,&m);
    if(n%(m+1)==0){
        printf("Second win");
    }
    else{
        printf("First win");
    }
    return 0;
}
```

回头再看看。

### 汉诺塔

汉诺塔的核心其实就是

`void hanoi(int n,char from ,char to,char by)`

实现如下：

```cpp
void hanoi(int n,char from,char to,char by){
    if(n==0){
        return ;
    }
    hanoi(n-1,from,by,to);

    printf("%c->%c\n",from,to);

    hanoi(n-1,by,to,from);
}
```

## 大二

### ADT 并查集

首先得先搞清楚，并查集是用来干什么的。简单来说，并查集就是用来解决集合问题的，在实现过程中的重要操作有：

find 操作。

find 操作主要是路径压缩，如 b 指向 a，c 指向 b，那么在进行 find(c) 操作的时候，find(c)，c 会被分配为指向 a。

unite 操作。

unite 操作大致分为以下四种策略：

1. 按大小合并
2. 按秩合并
3. 按大小合并 + 路径压缩
4. 按秩合并 + 路径压缩

#### 1. **按大小合并 (Union by Size)**

```cpp
void unite(int x, int y) {
    int rootX = find(x);
    int rootY = find(y);

    if (rootX != rootY) {
        if (size[rootX] < size[rootY]) {
            swap(rootX, rootY);
        }
        parent[rootY] = rootX;  // Union
        size[rootX] += size[rootY];  // Update the size of the root component
    }
}
```

##### 特点

- **定义**: `size[rootX]` 表示以 `rootX` 为根的集合的元素个数。
- **逻辑**: 把较小的树的根 (`rootY`) 挂到较大的树的根 (`rootX`) 上，并更新 `size`。
- **优点**: 尽量使树的高度更小，从而加速查询操作。
- **额外存储**: 需要一个 `size[]` 数组存储每个集合的大小。

###### 优化效果

树的高度被有效限制在 log⁡(n)\log(n)（nn 是集合的总元素数），因为每次合并较小的树到较大的树，较小树的高度不会增加。

---

##### 2. **按秩合并 (Union by Rank)**

```cpp
void unite(int x, int y) {
    int rootX = find(x);
    int rootY = find(y);

    if (rank[rootX] > rank[rootY]) {
        parent[rootY] = rootX;
    }
    else if (rank[rootX] < rank[rootY]) {
        parent[rootX] = rootY;
    }
    else {
        parent[rootY] = rootX;
        rank[rootX]++;
    }
}
```

###### 特点

- **定义**: `rank[rootX]` 表示以 `rootX` 为根的树的高度（或近似高度）。
- **逻辑**: 把高度较小的树的根挂到高度较大的树的根上，只有当两棵树的高度相同时，根的高度才会增加。
- **优点**: 保证合并操作尽量不增加树的高度。
- **额外存储**: 需要一个 `rank[]` 数组存储每个集合的树的近似高度。

###### 优化效果

按秩合并也是有效的优化策略，树的高度被限制在 log⁡(n)\log(n)。虽然 `rank` 是近似高度，但它仍然有效地避免了性能退化。

---

###### 区别分析

|**特性**|**按大小合并 (Union by Size)**|**按秩合并 (Union by Rank)**|
|---|---|---|
|**合并依据**|按集合的大小合并 | 按树的高度（秩）合并|
|**更新逻辑**|更新大小 (`size[]`)|更新秩 (`rank[]`)|
|**需要存储的数据**|每个集合的大小 | 每棵树的秩|
|**性能优化**|减小树的高度 | 减小树的高度|
|**适用场景**|如果容易获取集合的大小或需要用到集合大小 | 如果高度信息更有意义或需要更少的存储空间|
|**实现难度**|简单，易于理解 | 相对复杂，尤其是更新秩|

---

###### 选择建议

- **按大小合并**: 如果你在其他地方需要用到集合的大小信息（如动态计算集合的元素数），按大小合并更直观且实用。
- **按秩合并**: 如果你只关心树的形态，并希望尽可能减少存储空间，按秩合并是更好的选择。

两种策略在大多数情况下都能达到近似的性能，时间复杂度均为 O(α(n))O(\alpha(n))，其中 α\alpha 是阿克曼函数的反函数，增长极其缓慢，几乎可看作常数。

以上是 chatgpt 的实现，实际上，按秩合并类似于相对高度，二按大小就是实际高度。

#### pta 作业

1

> [!WARNING] 原图缺失：`Pasted image 20241126144748.png`

这个问题是基于并查集中的按集合大小合并策略，也叫做**按大小合并（Union by Size）**。问题中给定了一个父节点数组，其中负数表示树的根，并且负数的绝对值表示树的大小。要求将集合中的两个元素（6 和 8）合并时，把小的集合合并到大的集合中。

##### 给定的父节点数组

```cpp
父结点编号值：{ 1, -4, 1, 1, -3, 4, 4, 8, -2 }
```

其中：

- **负数值表示树的根**，绝对值表示该树的大小。
- 正数值表示该元素的父节点。

###### 解析这个父节点数组

- `parent[0] = 1`: 0 的父节点是 1。
- `parent[1] = -4`: 1 是树的根，树的大小是 4。
- `parent[2] = 1`: 2 的父节点是 1。
- `parent[3] = 1`: 3 的父节点是 1。
- `parent[4] = -3`: 4 是树的根，树的大小是 3。
- `parent[5] = 4`: 5 的父节点是 4。
- `parent[6] = 4`: 6 的父节点是 4。
- `parent[7] = 8`: 7 的父节点是 8。
- `parent[8] = -2`: 8 是树的根，树的大小是 2。

###### 合并操作

要求将元素 6 和 8 所在的集合合并，并且要遵循“将小集合合并到大集合”的规则。

- **元素 6 的集合**：元素 6 的父节点是 4，且 4 的父节点是根 4，表示集合 {4, 5, 6}，树的大小为 3。
- **元素 8 的集合**：元素 8 的父节点是根 8，表示集合 {8, 7}，树的大小为 2。

根据“按大小合并”的规则，我们应该将较小的集合合并到较大的集合中。因此，集合 {8, 7}（大小 2）将合并到集合 {4, 5, 6}（大小 3）。

###### 步骤

1. 找到集合 6 和集合 8 的根节点，分别是根 4 和根 8。
2. 将集合 {8, 7} 合并到集合 {4, 5, 6}，所以 8 的父节点变为 4。
3. 更新根节点的大小。集合 {4, 5, 6, 8, 7} 的新根是 4，树的大小为 5（原来的 3 + 2）。

###### 更新后的父节点数组

- `parent[0] = 1`: 0 的父节点是 1。
- `parent[1] = -4`: 1 是树的根，树的大小为 4。
- `parent[2] = 1`: 2 的父节点是 1。
- `parent[3] = 1`: 3 的父节点是 1。
- `parent[4] = -5`: 4 是树的根，树的大小为 5。
- `parent[5] = 4`: 5 的父节点是 4。
- `parent[6] = 4`: 6 的父节点是 4。
- `parent[7] = 4`: 7 的父节点是 4（因为 8 的父节点变成了 4）。
- `parent[8] = 4`: 8 的父节点是 4。

因此，更新后的树根是 4，新的父节点数组是：

```cpp
{ 1, -4, 1, 1, -5, 4, 4, 4, 4 }
```

###### 答案

- 经过合并后，集合 6 和 8 的根节点是 4，树的大小为 5。
- 所以，根节点是 4，且新的父节点数组中的 4 的大小是 -5。

因此，正确答案是 **B. 4 和 -5**。

2

> [!WARNING] 原图缺失：`Pasted image 20241126151808.png`

1.

本题要求给出下列并查集操作执行后，集合数组内存储的结果。

```cpp
union( find(2), find(7) )
union( find(3), find(5) )
union( find(0), find(2) )
union( find(5), find(7) )
union( find(5), find(6) )
```

注意：这里假设按规模求并（若两集合规模相等，则把第 1 个集合的根结点作为结果的根结点），并且用带路径压缩的查找。对所有的 0≤i≤7，`S[i]`被初始化为−1。

|`i`|0|1|2|3|4|5|6|7|
|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
|`S[i]`|2|−1|5 分|5 分|−1|5 分|5 分|2|

1.

本题要求给出下列并查集操作执行后，集合数组内存储的结果。

```cpp
union( find(1), find(5) )
union( find(3), find(6) )
union( find(0), find(1) )
union( find(6), find(5) )
union( find(6), find(4) )
```

注意：这里假设按规模求并（若两集合规模相等，则把第 1 个集合的根结点作为结果的根结点），并且用带路径压缩的查找。对所有的 0≤i≤7，`S[i]`被初始化为−1。

|`i`|0|1|2|3|4|5|6|7|
|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
|`S[i]`|1|5 分|−1|5 分|5 分|—|—|—|

1.

7-1 朋友圈

分数 30

全屏浏览

切换布局

作者 DS 课程组

单位 浙江大学

某学校有 N 个学生，形成 M 个俱乐部。每个俱乐部里的学生有着一定相似的兴趣爱好，形成一个朋友圈。一个学生可以同时属于若干个不同的俱乐部。根据“我的朋友的朋友也是我的朋友”这个推论可以得出，如果 A 和 B 是朋友，且 B 和 C 是朋友，则 A 和 C 也是朋友。请编写程序计算最大朋友圈中有多少人。

###### 输入格式

输入的第一行包含两个正整数 N（≤30000）和 M（≤1000），分别代表学校的学生总数和俱乐部的个数。后面的 M 行每行按以下格式给出 1 个俱乐部的信息，其中学生从 1~N 编号：

`第i个俱乐部的人数Mi（空格）学生1（空格）学生2 … 学生Mi`

###### 输出格式

输出给出一个整数，表示在最大朋友圈中有多少人。

###### 输入样例

```txt title="in"
7 4
3 1 2 3
2 1 4
3 5 6 7
1 6
```

###### 输出样例

```txt title="out"
4
```

代码长度限制

16 KB

时间限制

400 ms

内存限制

64 MB

栈限制

8192 KB

###### 丑陋的代码实现

```cpp
#include<iostream>
#include<unordered_map>
#include<stack>
#include<vector>
#include<algorithm>
#include<queue>
#include<cstdio>
#include<cmath>

using namespace std;

//使用数组实现并查集
class UnionFind {
private:

	vector<int> parent;
	vector<int> rank;

public:
	UnionFind(int n) {
		parent.resize(n+1);
		rank.resize(n+1, 1);
		for (int i = 1; i <= n; i++) {
			parent[i] = i;
		}
	}

	int find(int x) {
		if (parent[x] != x) {
			parent[x] = find(parent[x]);
		}
		return parent[x];
	}

	bool is_same(int x, int y) {
		return find(x) == find(y);
	}

	void unite(int x, int y) {
		int rootX = find(x);
		int rootY = find(y);

		if (rank[rootX] > rank[rootY]) {
			parent[rootY] = rootX;
		}
		else if (rank[rootX]<rank[rootY]) {
			parent[rootX] = rootY;
		}
		else {
			parent[rootY] = rootX;
			rank[rootX]++;
		}
	}

};

int main() {
	int n, m; cin >> n >> m;

	UnionFind uf(n);

	int index, student1,student2;

	for (int i = 0; i < m; i++) {

		cin >> index;

		for (int j = 0; j < index; j++) {
			if (j % 2 == 0) {
				cin >> student1;
			}
			else {
				cin >> student2;
			}
			if (j != 0) {
				uf.unite(student1, student2);
			}
		}
	}

	unordered_map<int, int> umap;

	for (int i = 0; i < n; i++) {
		umap[uf.find(i)]++;
	}

	int max = -1;

	unordered_map<int ,int>::iterator t;

	for (t = umap.begin(); t != umap.end(); t++) {
		if (max < t->second) {
			max = t->second;
		}
	}

	cout << max << endl;

	return 0;
}
```

### n.tree_binary_tree

7-1-2 小字辈

分数 25

全屏浏览

切换布局

作者 陈越

单位 浙江大学

本题给定一个庞大家族的家谱，要请你给出最小一辈的名单。

#### 输入格式

输入在第一行给出家族人口总数 N（不超过 100 000 的正整数） —— 简单起见，我们把家族成员从 1 到 N 编号。随后第二行给出 N 个编号，其中第 i 个编号对应第 i 位成员的父/母。家谱中辈分最高的老祖宗对应的父/母编号为 -1。一行中的数字间以空格分隔。

##### 输出格式

首先输出最小的辈分（老祖宗的辈分为 1，以下逐级递增）。然后在第二行按递增顺序输出辈分最小的成员的编号。编号间以一个空格分隔，行首尾不得有多余空格。

###### 输入样例

```txt title="in"
9
2 6 5 5 -1 5 6 4 7
```

###### 输出样例

```txt title="out"
4
1 9
```

代码长度限制

16 KB

时间限制

400 ms

内存限制

64 MB

栈限制

8192 KB

###### 解答

### pta_1_Complexity

上课：

主要是介绍一下时间复杂度之类的概念，没什么特别的东西

无限循环程序实例 (程序而非算法) (操作系统的轮询)

编程题：

---

7-1-1 最大子列和问题

分数 30

全屏浏览

切换布局

作者 DS 课程组

单位 浙江大学

给定 K 个整数组成的序列{ N1​, N2​, ..., NK​ }，“连续子列”被定义为{ Ni​, Ni+1​, ..., Nj​ }，其中 1≤i≤j≤K。“最大子列和”则被定义为所有连续子列元素的和中最大者。例如给定序列{ -2, 11, -4, 13, -5, -2 }，其连续子列{ 11, -4, 13 }有最大的和 20。现要求你编写程序，计算给定整数序列的最大子列和。

本题旨在测试各种不同的算法在各种数据情况下的表现。各组测试数据特点如下：

- 数据 1：与样例等价，测试基本正确性；
- 数据 2:102 个随机整数；
- 数据 3:103 个随机整数；
- 数据 4:104 个随机整数；
- 数据 5:105 个随机整数；

#### 输入格式

输入第 1 行给出正整数 K (≤100000)；第 2 行给出 K 个整数，其间以空格分隔。

##### 输出格式

在一行中输出最大子列和。如果序列中所有整数皆为负数，则输出 0。

###### 输入样例

```txt title="in"
6
-2 11 -4 13 -5 -2
```

###### 输出样例

```txt title="out"
20
```

代码长度限制

16 KB

时间限制

10000 ms

内存限制

64 MB

栈限制

8192 KB

---

思路是采用 current_max 和 global_max 来记录跟踪，线性扫描一遍既可以得出答案。使用 global_max 记录此前的子列和的最大值，而使用 current_max 记录当前的子列和。curretn_max 其实就是自己和下个数的和，和下个数的大值。

上面其实解释地不是很清楚，gpt 了一下，这里的思想在于：局部最优解。

Kadane 算法利用动态规划的核心原则：**一个问题的最优解可以通过子问题的最优解得到**。

只需关心：

- **要不要继续扩展当前子列**，即将当前元素加到之前的子列中。
- **或者重新从当前元素开始**一个新的子列，因为之前的子列和为负数，继续扩展只会让和变小。

代码：

```cpp
#include<iostream>

using namespace std;



int arr[100005];



int max(int a,int b){

    return a>b?a:b;

}



int solve(int k){

    int current_max=arr[0];

    int global_max=arr[0];

    for(int i=0;i<k;i++){

        current_max=max(current_max+arr[i],arr[i]);

        if (global_max<current_max){

            global_max=current_max;

        }

    }

    return global_max;

}



int main(){

    int k;cin>>k;

    int cnt=0;

    for(int i=0;i<k;i++){

        cin>>arr[i];

        if(arr[i]<0){

            cnt+=1;

        }

    }

    if (cnt==k){

        cout<<0<<endl;

    }

    else{

        cout<<solve(k)<<endl;

    }

    return 0;

}
```

### pta_2_SquenceList

这道编程题没什么好说的，其实就是直接一个非常简单的思路，记录一下就行了。

### pta_n_Stack

先看看课件

### pta_ok

#### pta_tree&binary_tree

某二叉树的后序和中序遍历序列正好一样，则该二叉树中的任何结点一定都无右孩子。

√

一棵度为 4 的树 T 中，若有 20 个度为 4 的结点，10 个度为 3 的结点，1 个度为 2 的结点，10 个度为 1 的结点，则树 T 的叶子结点个数是 ( )。

82？

bfs

### sort

#### 排序问题

##### 简单的排序算法——冒泡、插入、选择

冒泡就不必多说

插入排序：

插入排序，思想就是比较元素，然后插入。

```cpp
#include<iostream>
using namespace std;

void issert(int arr[],int left,int i){
    int v=arr[i];
    while(v<arr[i-1] && i>left){
        arr[i]=arr[i-1];
        i--;
    }
    arr[i]=v;
}

void issert_sort(int arr[],int left,int right){
    for(int i=left+1;i<=right;i++){
        issert(arr,left,i);
    }
}


int main(){
    int arr[10]={10,9,8,7,6,5,4,3,2,1};
    issert_sort(arr,0,10);
    for(int i=0;i<10;i++){
        cout<<arr[i]<<" ";
    }
    return 0;
}
```

插入函数，和插入排序。
首先是插入函数，插入函数是比较当前元素是否是更小，如果是的话，那就接着向前比较。

尤其注意`while(i>left && v<arr[i-1])`

然后可以用二分查找优化。

选择排序也没什么好说的。

###### 希尔排序

分量，
然后每个中间具体的排序就是使用上述三个排序之一。

###### 快速排序

快速排序采用的是分而治之的策略，首先先指定一个标杆，然后把比标杆小的元素都放在左边比标杆大的元素都放在右边，递归下去。

而这个标杆元素在什么时候？

```cpp
#include<iostream>
using namespace std;

int partition(int arr[],int p,int r){
    int i=p-1,j=r;
    int v=arr[r];
    for(;;){
        while(arr[++i]<v);//这里因为最坏情况下会到本身，所以并不需要向下面那样 break 掉。
        while(v<arr[--j]){
            if(j==p){
                break;
            }
        }
        if(i>=j){
            break;
        }
        swap(arr[i],arr[j]);
    }
    swap(arr[i],arr[r]);
    return i;
}

void quickSort(int arr[],int p,int r){
    int q;
    if(r<=p){
        return ;
    }
    q=partition(arr,p,r);
    quickSort(arr,p,q-1);
    quickSort(arr,q+1,r);
}

int main(){
    int arr[10]={10,9,8,7,6,5,4,3,2,1};
    quickSort(arr,0,9);
    for(int i=0;i<10;i++){
        cout<<arr[i]<<" ";
    }
    return 0;
}
```

### test_w2

q1

```cpp
#include<iostream>

using namespace std;



int arr1[100005];

int arr2[100005];

int arr3[100005];



int solve(int n){

    for(int i=0,j=0,k=0;k<n;k++){

        if(arr1[i]<=arr2[j]){

            arr3[k]=arr1[i];

            i++;

        }

        else{

            arr3[k]=arr2[j];

            j++;

        }

    }

    return arr3[n-1];

}



int main(){

    int n;cin>>n;

    for(int i=0;i<n;i++){

        cin>>arr1[i];

    }



    for(int i=0;i<n;i++){

        cin>>arr2[i];

    }

    cout<<solve(n);

    return 0;

}
```

思路有点类似于归并排序那样子，有点像接龙那样子接上去

q2

感觉用动态数组解有点欺负这道题了

```cpp
#include<iostream>

#include<vector>

using namespace std;



vector<int> v;



int main(){

    int k;cin>>k;

    int num;

    int cnt=0;



    while(cin>>num && num>=0){

        v.push_back(num);

        cnt+=1;

    }

    if (cnt-k<0){

        cout<<"NULL"<<endl;

    }

    else{

        cout<<v[cnt-k]<<endl;

    }



    return 0;

}
```

q3

```cpp
#include<iostream>

using namespace std;



int arr[100005];



void solve(int n){

    int small_i=0;

    int small_len=1;

    int current_len=1;



    for (int i=0;i<n-1;i++){

        if (arr[i]<arr[i+1]){

            current_len+=1;

        }

        else{

            if (current_len>small_len){

                small_len=current_len;

                small_i=i-small_len+1;

            }

            current_len=1;

        }

    }




    if (current_len > small_len) {

        small_len = current_len;

        small_i = n - small_len;

    }




    for(int i=small_i;i<small_i+small_len;i++){

        cout<<arr[i]<<" ";

    }

}



int main(){

    int n;cin>>n;

    for(int i=0;i<n;i++){

        cin>>arr[i];

    }

    solve(n);

    return 0;

}
```

思路没什么大问题就是了，一样的采用动态更新，只需要遍历一遍数组。

q4

这道题当时不会，现在还是不会，看一眼，估计是要用哈希表之类的东西，先掠过？

### tree

#### 二叉树的诸多实现

```cpp
#include<iostream>
#include<stack>
#include<queue>
using namespace std;

struct TreeNode{
    int value;
    TreeNode *left;
    TreeNode *right;

    TreeNode(int val):value(val),left(nullptr),right(nullptr){}
};

bool is_empty_tree(TreeNode *root){
    return root==nullptr;
}

int return_value(TreeNode *root){
    if (is_empty_tree(root)){
        cout<<"Tree is empty";
        return EOF;
    }
    else{
        return root->value;
    }
}

void make_tree(int x, TreeNode *root,TreeNode *L,TreeNode *R){
    root->value=x;
    root->left=L;
    root->right=R;
}

int tree_height(TreeNode *root){
    if (!root){
        return 0;
    }
    int lh=tree_height(root->left);
    int lr=tree_height(root->right);
    return max(lh,lr)+1;
}

void preorder(TreeNode *root){
    if (!root){
        return ;
    }
    cout<<root->value<<" ";
    preorder(root->left);
    preorder(root->right);
}

void inorder(TreeNode *root){
    if (!root){
        return ;
    }
    inorder(root->left);
    cout<<root->value<<" ";
    inorder(root->right);
}

void postorder(TreeNode *root){
    if (!root){
        return ;
    }
    postorder(root->left);
    postorder(root->right);
    cout<<root->value<<" ";
}

void high_preorder(TreeNode *root){
    stack<TreeNode*>s;
    s.push(root);
    while(!s.empty()){
        cout<<s.top()->value<<" ";
        s.pop();
        if(root->right){
            s.push(root->right);
        }
        if(root->left){
            s.push(root->left);
        }
    }
}

void level_order(TreeNode *root){
    queue<TreeNode*> q;
    q.push(root);
    while(!q.empty()){
        cout<<q.front()<<" ";
        q.pop();
        if (root->left){
            q.push(root->left);
        }
        if(root->right){
            q.push(root->right);
        }
    }
}

int main(){
    TreeNode *root=nullptr;
    cout<<is_empty_tree(root)<<endl;
    cout<<(tree_height(root));
    return 0;
}
```

##### 线索二叉树

直接找到某一结点在某种遍历下的前驱和后继节点

- 增加两个指针，分别指向前驱和后继（浪费空间）
- n 个结点的二叉树本身就含有 n+1 个空指针，那么如何利用现有的结点，存放某种遍历次序下的前驱和后记呢？（即线索）

```cpp
#include<iostream>
#include<stack>
#include<queue>
using namespace std;

struct TreeNode{
    int value;
    TreeNode *left;
    TreeNode *right;
    int leftThread,rightThread;
    //当上述两个变量为 0 时，代表 left，right 指针分别指向当前节点的左右儿子节点。
    //当为 1 时，表示 left 和 right 指针为当指向当前节点的前驱或后继的线索
    //使用 双指针，指针 pre 指向刚刚访问过的结点，指针 p 指向当前访问的结点。
    //事实上，指针 pre 是指针 p 的前驱结点，指针 p 是指针 pre 的后继结点。

    TreeNode(int val):value(val),left(nullptr),right(nullptr){}
};

bool is_empty_tree(TreeNode *root){
    return root==nullptr;
}

int return_value(TreeNode *root){
    if (is_empty_tree(root)){
        cout<<"Tree is empty";
        return EOF;
    }
    else{
        return root->value;
    }
}

void make_tree(int x, TreeNode *root,TreeNode *L,TreeNode *R){
    root->value=x;
    root->left=L;
    root->right=R;
}

int tree_height(TreeNode *root){
    if (!root){
        return 0;
    }
    int lh=tree_height(root->left);
    int lr=tree_height(root->right);
    return max(lh,lr)+1;
}

void preorder(TreeNode *root){
    if (!root){
        return ;
    }
    cout<<root->value<<" ";
    preorder(root->left);
    preorder(root->right);
}

void inorder(TreeNode *root){
    if (!root){
        return ;
    }
    inorder(root->left);
    cout<<root->value<<" ";
    inorder(root->right);
}

void postorder(TreeNode *root){
    if (!root){
        return ;
    }
    postorder(root->left);
    postorder(root->right);
    cout<<root->value<<" ";
}

void high_preorder(TreeNode *root){
    stack<TreeNode*>s;
    s.push(root);
    while(!s.empty()){
        cout<<s.top()->value<<" ";
        s.pop();
        if(root->right){
            s.push(root->right);
        }
        if(root->left){
            s.push(root->left);
        }
    }
}

void level_order(TreeNode *root){
    queue<TreeNode*> q;
    q.push(root);
    while(!q.empty()){
        cout<<q.front()<<" ";
        q.pop();
        if (root->left){
            q.push(root->left);
        }
        if(root->right){
            q.push(root->right);
        }
    }
}

int main(){
    TreeNode *root=nullptr;
    cout<<is_empty_tree(root)<<endl;
    cout<<(tree_height(root));
    return 0;
}
```

上述其实没有实现还，到时候看看

###### 普通树转换为二叉树

### pta/1

![d011076bed8e294488ffe49e5766d808.jpg](./assets/d011076bed8e294488ffe49e5766d808.jpg)

```cpp
#include<iostream>
#include<vector>
using namespace std;

int middle_num(int n, vector<int> v1,vector<int> v2);

int main() {
	vector<int> nums1;
	vector<int> nums2;
	int n; cin >> n;
	int num;
	for (int i = 0; i < n; i++) {
		cin >> num;
		nums1.push_back(num);
	}
	for (int i = 0; i < n; i++) {
		cin >> num;
		nums2.push_back(num);
	}
	cout << middle_num(n, nums1, nums2) << endl;
	return 0;
}

int middle_num(int n, vector<int> v1,vector<int> v2) {
	int i = 0, j = 0;
	while (n--) {
		if (v1[i] >= v2[j]) {
			if(n!=0)
				j++;
		}
		else {
			if(n!=0)
				i++;
		}
	}
	return v1[i] < v2[j] ? v1[i] : v2[j];
}
```

我感觉这样应该是可以的！
如果不行的话就把 vector 换掉，该用 vector 的时候用 vector，不该用的时候还是算了。

![75f74d1aedb8880fabab016996d6c07a.jpg](./assets/75f74d1aedb8880fabab016996d6c07a.jpg)
比较简单，略

![28e007b17c84d0abfe1baea3bfbcb313.jpg](./assets/28e007b17c84d0abfe1baea3bfbcb313.jpg)

```cpp
#include<iostream>
using namespace std;

int arr[100005];
int length[100005] = { 0 };

void find_max_list(int n) {
	for (int i = 0; i < n - 1; i++) {
		if (arr[i] < arr[i + 1]) {
			length[i + 1] = length[i] + 1;
		}
	}
	int max = length[0];
	int tax = 0;
	for (int i = 0; i < n; i++) {
		if (max < length[i]) {
			max = length[i];
			tax = i;
		}
	}
	for (int i = tax - max; i <= tax; i++) {
		cout << arr[i];
		if (i != tax) {
			cout << " ";
		}
	}
	cout << endl;
}

int main() {
	int n; cin >> n;
	for (int i = 0; i < n; i++) {
		cin >> arr[i];
	}
	find_max_list(n);
}
```

![67520f03d607a467da9ce18eef6c00b4.jpg](./assets/67520f03d607a467da9ce18eef6c00b4.jpg)
我现在的未完成代码是 O(n2)

休息一下，明天看看 O(nlogn) 的

```cpp
#include<iostream>
#include<algorithm>
using namespace std;

struct cp{
	int a;
	int b;
};

cp couple[50005];
int single[80005] = { 0 };
int list[80005];

int search(int id,int t,int n) {
	int a = -1;
	for (int i = 0; i < t; i++) {
		if (id == couple[i].a) {
			a = 1;
			break;
		}
		else if (id == couple[i].b) {
			a = 2;
			break;
		}
	}
	int b = -1;
	if (a == 1) {
		for (int i = 0; i < n; i++) {
			if(couple[i].b==id)
		}
	}
}

void single_dog(int t,int n) {

}

int main() {
	int t;
	for (int i = 0; i < t; i++) {
		cin >> couple[i].a;
		cin >> couple[i].b;
	}
	int n;
	for (int i = 0; i < n; i++) {
		cin >> list[i];
	}
	single_dog(t,n);
	return 0;
}
```

## 校内 ds

### 1.取对数以及斯特林公式

[DS X 班级实验作业](http://ds.fzu.edu.cn/std/exp/bf5279a1-1205-4fac-86cd-dc2b5a821f48/7b259d05-8f24-4161-a527-0a3b41643fc0/cc3add37-77bf-407a-a46c-e8c27939518c/)

算法与数据结构实验题 1.10 单身狗进化

★实验任务

这一天晚上，弯通又做梦了，并且梦到了一个帅气的男孩纸！这个男孩给了弯通一个数字 n。男孩离开前告诉弯通，n!（n 的阶乘）的位数就是距离弯通脱单的天数。矜（ji）持（ke）的弯通想知道自己还有多久能脱单，快写个程序帮助他！

★数据输入

输入第一行为一个正整数 n（1<=n<=25000）。

★数据输出

输出 n！的位数。

|输入示例 1|
|---|
|10|

|输出示例 1|
|---|
|7|

|输入示例 2|
|---|
|20|

|输出示例 2|
|---|
|19|

#### 法一，以最基本的取对数

```cpp
#include<iostream>
#include<cmath>
using namespace std;

int main(){
    int n;cin>>n;
    double sum=0;
    for(int i=1;i<=n;i++){
        sum+=log10(i);
    }
    cout<<(int)sum+1<<endl;
    return 0;
}
```

##### 法 2，斯特林公式

需要注意的是，斯特林公式在取对数之后，也可以化简！

gpt 如下：

$n! \approx \sqrt{2 \pi n} \left(\frac{n}{e}\right)^n$

$\log_{10}(n!) \approx \log_{10}(\sqrt{2 \pi n}) + \log_{10}\left(\left(\frac{n}{e}\right)^n\right)$

$\log_{10}(n!) \approx \frac{1}{2} \log_{10}(2 \pi n) + n \log_{10}\left(\frac{n}{e}\right)$

$\text{位数} = \lfloor \log_{10}(n!) \rfloor + 1$

```cpp
#include<iostream>
#include<cmath>
#define E     2.71828182845904523536
#define Pi    3.14159265358979323846
using namespace std;

int main(){
    double n;cin>>n;
    double a=0.5*log10(2*Pi*n)+n*log10(n/E);
    cout<<(int)a+1<<endl;
    return 0;
}
```

如果直接使用斯特林公式的话，精度不够。

### 10.最小切分数组

#### 算法与数据结构实验题 5.21 数学家皮卡丘

##### ★问题描述

现有数组元素个数为 N 的有序数组 a 和一个正整数 k，保证对于任意 N-1>=i>=1,ai>=ai-1。
爱动脑的数学家皮卡丘想把这个数组分成 k 个非空的连续子数组，使得数组中的每个元素都包含且仅包含在一个子数组中。设 max(i) 为第 i 个子数组中的最大元素，min(i) 为第 i 个子数组中的最小元素。皮卡丘希望对于这 k 个非空的连续子数组 $$\sum_{i=0}^{k}(max(i)-min(i))$$能取得最小值。
例如对于数组[2,4,5,5,8,11,19]，当给定 k=3 时应将其划分成 3 个子数组[2,4,5,5],[8,11],[19]，此时皮卡丘可以得到最小值为 (5-2)+(11-8)+(19-19)=6。

###### ★数据输入

输入第一行包括两个正整数 n 和 k，分别表示 a 数组的元素个数和应划分出的子数组个数 k(1≤k≤n≤3e5)。

第二行输入 N 个正整数，分别表示数组元素 ai。 (0<= i<= N，0< ai<= 109)

###### ★数据输出

输出一个整数，为所求公式的最小值。

###### ★输入示例

```cpp
6 3
4 8 15 16 23 42
```

###### ★输出示例

```cpp
12
```

###### 代码如下

```cpp
#include<iostream>
#include<algorithm>
using namespace std;

int arr[300005];
int arr_k[300005];

void solve(){
    int n,k;cin>>n>>k;
    for(int i=0;i<n;i++){
        cin>>arr[i];
        if(i!=0){
            arr_k[i-1]=arr[i]-arr[i-1];
        }
    }

    sort(arr_k,arr_k+n-1);

    int sum=0;
    for(int i=0;i<n-k;i++){
        sum+=arr_k[i];
    }

    cout<<sum<<endl;
}

int main(){
    solve();
    return 0;
}
```

需要注意的是，这里实际上就是利用了之前的那个思想。

比如一个数组为 arr，我现在想快速求 i 到 j 的和，只需要维护另一个数组，arr_sum，arr_sum[i]是从 0 到 i 的和，然后 sum_sum[j]是从 0 到 j 的和，要用的时候减一减就行了。

这里是维护一个差值数组，为了获取最小的拆分，我们知道一个长度为 n 的数组最多会被分成 n-1 刀，也就是自己和自己。

我们可以利用和上面那个类似的思想，把所有可能的 n-1 个的切分全都算出来，然后取最小的前 n-k-1 个即可。

### 11.树 order

算法与数据结构实验题 6.4 order

★ 实验任务

给出一棵二叉树的中序遍历和每个节点的父节点，求这棵二叉树的先序和后序遍历。

★数据输入

输入第一行为一个正整数 n 表示二叉树的节点数目，节点编号从 1 到 n，其中 1 为根节点。
第 2 行有 n 个数字，第 i 个数字表示 i 的父亲节点。（1 的父亲节点为 0，表示无）
第 3 行为中序遍历。
30% 的数据：n<=20；
60% 的数据：n<=1000；
100% 的数据：n<=10000；

★数据输出

输出 2 行，第一行为先序遍历，第二行为后序遍历。

| 输入示例                 |
| -------------------- |
| 10                   |
| 0 7 2 2 9 1 8 1 6 8  |
| 9 5 6 1 10 8 7 3 2 4 |
|                      |

|输出示例|
|---|
|1 6 9 5 8 10 7 2 3 4|
|5 9 6 10 3 4 2 7 8 1|

采用 umap 进行优化，更好一些。

其实不难，就是自己吓自己。

```cpp
#define _CRT_SECURE_NO_WARNINGS

#define LL long long
#define EPS 1e-8
#define INF 0x7fffffff
#define lyh(i,a,b) for(int i=a;i<=b;i++)
#define hyl(i,a,b) for(int i=a;i>=b;i--)
#define debug(a) cout<<#a<<"="<<a<<endl;

#include<bits/stdc++.h>
#include<unordered_map>

using namespace std;

struct TreeNode {
	int val;
	TreeNode * left, * right;

	TreeNode(int x) :val(x), left(nullptr), right(nullptr) {};
};


void preorder(TreeNode* root) {
	if (!root)return;
	cout << root->val<<" ";
	preorder(root->left);
	preorder(root->right);
}

void postorder(TreeNode* root) {
	if (!root)return;
	postorder(root->left);
	postorder(root->right);
	cout << root->val << " ";
}


void solve() {
	int n; cin >> n;
	int parent[10005];
	unordered_map<int, int> umap;

	lyh(i, 1, n) {
		cin >> parent[i];
	}
	lyh(i, 1, n) {
		int val; cin >> val;
		umap[val] = i;
	}

	vector<TreeNode*> nodes(n + 1, nullptr);

	lyh(i, 1, n) {
		nodes[i] = new TreeNode(i);
	}

	TreeNode* root = nullptr;

	lyh(i, 1, n) {
		if (parent[i] == 0) {
			root = nodes[i];
		}
		else {
			int p = parent[i];
			if (umap[nodes[i]->val]<umap[nodes[p]->val]) {
				nodes[p]->left = nodes[i];
			}
			else {
				nodes[p]->right = nodes[i];
			}
		}
	}

	preorder(root);
	cout << endl;

	postorder(root);
	cout << endl;

}

int main() {
	solve();
	return 0;
}

/*

10
0 7 2 2 9 1 8 1 6 8
9 5 6 1 10 8 7 3 2 4

*/
```

### 12.文件管理器

#### 文件管理器

##### 背景

操作系统具有对计算机硬件资源管理和调度的功能。文件是对占用了硬盘一定空间的对象的描述和抽象。考虑一般的文件具有文件名、大小和创建时间。文件管理在任何操作系统中都是必不可少的。文件管理器是用户用来观察和操作文件的一个软件。考虑一个简易的文件管理器，用户可以通过这个简易的文件管理器对某个目录下文件最大/小、文件名 (字符串) 字典序最大/最小的一些文件，即按 XX 排序功能，此外文件管理器具有删除和添加文件的功能。输入保证目录只有一级，操作随机。

##### 输入及输出格式

第 1 行输入一个 Q(1<=Q<=100000)，表示操作的次数。

第 2-Q+1 行输入一行操作序列

操作序列的格式为 op args

当 op=1，即第一种操作时，args 的格式为 folder name size 表示将要在某个 folder 目录 (1<=folder<=5 的整数) 下添加文件名为 name(1<=name<=100000 的整数) 的文件，文件大小为 size(1<=size<=100000 的整数)，如果文件名重复，就先删除原来的文件再进行 1 操作；

当 op=2，即第二种操作时，args 的格式为 folder name 表示将要在某个 folder 目录 (1<=folder<=5 的整数) 下删除文件名为 name(1<=name<=100000 的整数) 的文件，如果文件名不存在，操作不执行；

当 op=3，即第三种操作时，args 的格式为 folder k 表示输出某个目录下文件大小最大至第 k 大的文件名，如果大小相同按文件名数字从小到大输出，如果不满 k 个文件只需要输出已有的文件名，如果文件夹为空或不存在则输出一个空行；

当 op=4，即第四种操作时，args 的格式为 folder k 表示输出某个目录下文件名数字大小最小至第 k 小的文件名，如果不满 k 个文件只需要输出已有的文件名，如果文件夹为空或不存在则输出一个空行；

保证 1<= k <=10

##### 备注

输出文件名以空格隔开，不输出多余的换行和空格

|**输入示例**|
|---|
|10|
|2 3 74071|
|3 1 2|
|3 2 8|
|2 3 71337|
|3 3 7|
|3 2 7|
|4 2 10|
|4 3 6|
|4 3 4|
|3 1 4|

| **输出示例** |
| -------- |
|          |
|          |
|          |
|          |
|          |
|          |
|          |
|          |

上方输出为 8 个空行

```cpp
#define _CRT_SECURE_NO_WARNINGS

#define LL long long
#define EPS 1e-8
#define INF 0x7fffffff
#define lyh(i,a,b) for(int i=a;i<=b;i++)
#define hyl(i,a,b) for(int i=a;i>=b;i--)
#define debug(a) cout<<#a<<"="<<a<<endl;

#include<bits/stdc++.h>
#include<unordered_map>

using namespace std;

struct file_size {
	int name, size;
	bool operator<(const file_size& other) const{
		if (size == other.size) {
			return name < other.name;
		}
		return size > other.size;
	}
};

struct file_name {
	int name, size;
	bool operator<(const file_name& other) const {
		return name < other.name;
	}
};

map<int, set<file_size>> filesize;
map<int, set<file_name>> filename;
map<int, map<int, int>> filefolder;

void op1(int folder,int name,int size) {
	if (filefolder[folder].count(name)) {
		int oldSize = filefolder[folder][name];
		filesize[folder].erase({ name, oldSize });
		filename[folder].erase({ name, oldSize });
	}
	filefolder[folder][name] = size;
	filesize[folder].insert({name,size});
	filename[folder].insert({name,size});
}

void op2(int folder, int name) {
	if (filefolder[folder].count(name)) {
		int oldSize = filefolder[folder][name];
		filesize[folder].erase({ name, oldSize });
		filename[folder].erase({ name, oldSize });

		filefolder[folder].erase(name);
	}
}

void op3(int folder, int k) {
	if (filesize[folder].empty()) {
		cout << endl;
		return;
	}

	int cnt = 0;

	auto it = filesize[folder].begin();

	while(it!=filesize[folder].end()) {
		if (cnt++ > 0) cout <<" ";
		cout << it->name;
		if (cnt == k)break;
		it++;
	}

	cout << endl;
}

void op4(int folder,int k) {
	if (filename[folder].empty()) {
		cout << endl;
		return;
	}

	int cnt = 0;

	auto it = filename[folder].begin();

	while (it != filename[folder].end()) {
		if (cnt++ > 0)cout << " ";
		cout << it->name;
		if (cnt == k)break;
		it++;
	}

	cout << endl;
}

void solve() {
	int Q; cin >> Q;
	int op, folders, name, size, k;
	lyh(i, 1, Q) {
		cin >> op;

		switch (op){
		case 1: cin >> folders >> name >> size; op1(folders,name,size); break;
		case 2: cin >> folders >> name; op2(folders,name); break;
		case 3: cin >> folders >> k; op3(folders,k); break;
		case 4: cin >> folders >> k; op4(folders,k); break;
		}

	}
}

int main() {
	solve();
	return 0;
}

```

纯模拟，感觉还得再看看。

### 13.索隆的难题

**数据结构与算法实验题** 索隆的难题

#### ★实验任务

索隆是有名的路痴，为了不让索隆走丢，娜美给了索隆一本地图。该地图有 N 个城市，编号从 1 到 N。每个城市有个代号，索隆每到一个城市只能知道该城市的代号而不知道该城市的编号，现有一份编号与代号对应的清单，你能帮索隆尽快地找到所在城市的编号吗？

#### ★数据输入

输入第一行为两个正整数 N (1< =N < =1000000)，M（1<=M<=10000）表示有 N 个城市，M 个询问

接下来 N 行，每行一个整数 ai（0<=ai<=100000000），第 i 行表示编号 i 的城市的代号为 ai。这 N 个整数各不相同。

接下来 M 行，每行一个整数 b（0<=b<=100000000），表示当前所在城市的代号。

#### ★数据输出

对于每个询问，输出一行一个整数，当前所在城市的编号，数据保证有解。

|**输入示例**|
|---|
|6 3|
|4|
|5|
|7|
|10|
|8|
|2|
|4|
|5|
|8|

|**输出示例**|
|---|
|1|
|2|
|5|

```cpp
#define _CRT_SECURE_NO_WARNINGS

#define LL long long
#define EPS 1e-8
#define INF 0x7fffffff
#define lyh(i,a,b) for(int i=a;i<=b;i++)
#define hyl(i,a,b) for(int i=a;i>=b;i--)
#define debug(a) cout<<#a<<"="<<a<<endl;

#include<bits/stdc++.h>
#include<unordered_map>

using namespace std;

struct citys {
	int code;
	int id;
};

bool Compare(const citys& a, const citys& b) {
	return a.code < b.code;
}

void solve() {
	citys map[1000005];
	int n, m; scanf("%d %d", &n, &m);
	lyh(i, 1, n) {
		scanf("%d", &map[i].code);
		map[i].id = i;
	}

	sort(map + 1, map + n + 1, Compare);
	int name;

	lyh(i, 1, m) {
		scanf("%d", &name);
		auto it = lower_bound(map + 1, map + 1 + n, citys{ name, 0 }, Compare);
		if (it != map + 1 + n && it->code == name) {
			cout << it->id << endl;
		}
	}
}

int main() {
	solve();
	return 0;
}

```

### 14.量子统计

[DS X 班级实验作业](http://ds.fzu.edu.cn/std/exp/bf5279a1-1205-4fac-86cd-dc2b5a821f48/a4e9a81c-a3c0-4a24-8873-475d9220bab5/3a4d72a3-54c3-4d4d-8335-8d6c4035aee3)

#### 算法与数据结构实验题 量子统计

#### ★ 实验任务

JustinRochester 有一个 位的量子计算机。在进行计算后，会返回一个长度为 的 串。

但由于相干性问题，计算后的结果可能会产生小概率的偏差。

为了避免结果的偏差，JustinRochester 重复计算了 次，并统计了每次的输出结果。

现在，JustinRochester 有 次询问，每次询问，他会问你某个 串出现的次数。

#### ★ 数据输入

第一行三个整数，分别为，分别表示量子计算机的位数、重复计算次数和询问次数。

保证 是 的倍数。

接下来 行，每行一个长度为 的字符串，表示该次计算结果的十六进制表示。

接下来 行，每行一个长度为 的字符串，表示该次询问的串的十六进制表示。

本处的十六进制串保证只由 与 构成。

#### ★ 数据输出

共 行。对于每个询问，输出该串在上述计算结果中的出现次数。

|**输入示例**|**输出示例**|
|---|---|
|**输入示例 1**|**输出示例 1**|
|4 5 5|0|
|3|2|
|4|1|
|8|1|
|D|0|
|D||
|0||
|D||
|4||
|8||
|0||

#### ★ Hint

由于读入数据较大，推荐使用 `scanf` 或者关闭流同步

次计算结果如下：0011 0100 1000 1101 1101

次询问内容如下：0000 1101 0100 1000 0000

对于第一个询问，不存在

对于第二个询问，最后两次计算结果与之相同

对于第三个询问，第二次计算结果与之相同

对于第四个询问，第三次计算结果与之相同

对于第五个询问，和第一个询问一样，不存在

代码如下：

```cpp
#include<cstdio>
#include<unordered_map>
#include<string>
using namespace std;

int main(){
    int n,k,q;scanf("%d %d %d\n",&n,&k,&q);
    unordered_map<string,int> map;
    char str[10];
    for(int i=0;i<k;i++){
        scanf("%s",str);
        map[str]+=1;
    }
    for(int i=0;i<q;i++){
        scanf("%s",str);
        printf("%d\n",map[str]);
    }
    return 0;
}
```

这一题总体来说不会太难，主要是看破题面就 ok 了。

### 15.优先队列，拉面好长

#### 算法与数据结构实验题 8.10 这条拉面好长

##### ★实验任务

最近老大领了好多奖学金要请客吃拉面，然而切这条拉面是个棘手的问题。这需要将一块非常长的拉面切成 N 段分给每个小弟。每段的长度分别为 L1 ,L2 ,…,LN（1≤L1 ,L2 ,…,LN ≤1000，且均为整数）个长度单位。∑Li (i=1,2,…,N) 恰好就是原拉面的长度。我们认为切割时仅在整数点处切且没有拉面损失。

老大发现，每一次切割花费的时间与这条的长度成正比，不妨设切割长度为 1 的拉面花费 1 单位时间。例如，若 N=3，L1 =3,L2 =4,L3 =5，则拉面原长为 12，老大可以有多种切法，如：先将 12 切成 3+9，花费 12 单位时间，再将 9 切成 4+5，花费 9 单位时间，一共花费 21 单位时间；还可以先将 12 切成 4+8，花费 12 单位时间，再将 8 切成 3+5，花费 8 单位时间，一共花费 20 单位时间。显然，后者比前者更省时间。那么，老大至少要花费多少时间才能切完这条拉面呢？

###### ★数据输入

输入数据的第一行为一个整数 N(2≤N≤150,000)

在接下来的 N 行中，每行为一个整数 Li (1≤Li≤1000) 。

###### ★数据输出

输出数据仅有一行，为一个整数，表示老大最少要花费的时间。数据保证这个整数不大于 2^31-1。

###### 输入示例

```cpp
4
3
5
7
11
```

###### 输出示例

```cpp
49
```

答案：

```cpp
#define _CRT_SECURE_NO_WARNINGS

#define LL long long
#define EPS 1e-8
#define INF 0x7fffffff
#define lyh(i,a,b) for(int i=a;i<=b;i++)
#define hyl(i,a,b) for(int i=a;i>=b;i--)
#define debug(a) cout<<#a<<"="<<a<<endl;

#include<bits/stdc++.h>
#include<unordered_map>

using namespace std;

void solve() {
	int n; cin >> n;
	int current_num;

	priority_queue<int, vector<int>, greater<int>> pq;

	lyh(i, 1, n) {
		cin >> current_num;
		pq.push(current_num);
	}

	LL sum = 0;

	while (pq.size() > 1) {
		int a = pq.top(); pq.pop();
		int b = pq.top(); pq.pop();

		int merge = a + b;
		pq.push(merge);
		sum += merge;
	}

	cout << sum << endl;
}

int main() {
	solve();
	return 0;
}


```

核心代码：`priority_queue<int, vector<int>, greater<int>> pq;`

### 16.学生

这里需要再看一下怎么重写，以及 pair 等等。

```cpp
#define _CRT_SECURE_NO_WARNINGS

#define LL long long
#define EPS 1e-8
#define INF 0x7fffffff
#define lyh(i,a,b) for(int i=a;i<=b;i++)
#define hyl(i,a,b) for(int i=a;i>=b;i--)
#define debug(a) cout<<#a<<"="<<a<<endl;

#include<bits/stdc++.h>
#include<unordered_map>

using namespace std;

struct Compare {
	bool operator()(const pair<int, int>& a, const pair<int, int>& b) {
		if (a.first == b.first)
			return a.second > b.second;
		return a.first > b.first;
	}
};

void solve() {
	int n, k; cin >> n >> k;

	priority_queue<pair<int,int>, vector<pair<int, int>>, Compare> pq;

	int num;

	lyh(i, 1, n) {
		cin >> num;
		pq.push({ num,i });
	}

	int ability;

	lyh(i, 1, k) {
		int index = pq.top().second;
		cin >> ability;
		ability += pq.top().first;
		pq.push({ ability,index });
		pq.pop();
	}

	cout << pq.top().second;

}

int main() {
	solve();
	return 0;
}


```

### 2.主元素问题

[DS X 班级实验作业](http://ds.fzu.edu.cn/std/exp/bf5279a1-1205-4fac-86cd-dc2b5a821f48/7b259d05-8f24-4161-a527-0a3b41643fc0/022aaaa6-e733-494e-9784-6338327b8a8d/)

数据结构与算法实验题 1.4 主元素问题

★实验任务

给定含有 n 个元素的多重集合 S ={A1,A2,…,An},1<=Ai<=n,1<=i<=n，每个元素在 S 中出现的次数称为该元素的重数。多重集 S 中重数大于 n/2 的元素称为主元素。
例如，S = {2,2,4,2,1,2,5,2,2,8}。
多重集 S 的主元素是 2，其重数为 6。
现在给定一个 n 个元素的多重集合 S ={A1,A2,…,An},1<=Ai<=n,1<=i<=n，计算 S 的主元
素。

★数据输入

输入数据两行。
第一行一个正整数 n（1<=n<=400000）,表示多重集合 S 中元素的个数。
第二行有 n 个正整数（每两个数字含一个空格）。

★数据输出

若多重集合存在主元素，输出主元素，否则输出 0。

|输入示例|
|---|
|10|
|2 2 4 2 1 2 5 2 2 8|

|输出示例|
|---|
|2|

#### Boyer–Moore 投票算法

```cpp
#include<iostream>
using namespace std;

int arr[400005];

int main(){
    int n;cin>>n;
    for (int i=0;i<n;i++){
        cin>>arr[i];
    }

    int can=0;
    int cnt=0;

    for(int i=0;i<n;i++){
        if (cnt==0){
            can=arr[i];
            cnt=1;
        }
        else if (can==arr[i]){
            cnt+=1;
        }
        else{
            cnt-=1;
        }
    }

    cnt=0;

    for(int i=0;i<n;i++){
        if (can==arr[i]){
            cnt+=1;
        }
    }

    int now=0;

    if(cnt>n/2){
        now=can;
    }

    cout<<now<<endl;

    return 0;
}
```

主体思路如下，首先什么是主元素，主元素就是在整个数组内，数量大于一半的元素。

BM 投票法的意思大概如下：

进行两次遍历，第一次遍历我们不需要直接求解出原问题，我们只需要关心哪个元素在一个局部范围内最多。

如果是主元素的话，那么其数量必定超过 n/2，所以引入一个计数器 cnt，当前假定的主元素 element=arr[i]，第一次遍历数组，只要下一个元素也是 element，那么 cnt+=1，如果不是，那么 cnt-=1，当 cnt 变成 0 的时候，说明这个元素必然不是主元素，或者说在当前局部内并非主元素。

当一整遍遍历完之后，我们求解了所有的局部最多的元素，在遍历的过程中，我们通过局部最多的元素找出了可能的全局最多解。

而第二遍遍历则是为了确认其是否确实为主元素，因为局部最优解可能并非全局最优解。

### 234

```cpp
#include<vector>
#include<iostream>
#include<unordered_map>

using namespace std;

class UnionFind {
private:
	vector<int> parent;
	vector<int> rank;

public:
	UnionFind(int n) {
		parent.resize(n + 1);
		rank.resize(n + 1, 1);
		for (int i = 1; i <= n; i++) {
			parent[i] = i;
		}
	}

	int find(int x) {
		if (parent[x] != x) {
			parent[x] = find(parent[x]);
		}
		return parent[x];
	}

	void unite(int x, int y) {
		int rootX = find(x);
		int rootY = find(y);

		if (rank[rootX] > rank[rootY]) {
			parent[rootY] = rootX;
		}
		else if (rank[rootX] < rank[rootY]) {
			parent[rootX] = rootY;
		}
		else {
			parent[rootY] = rootX;
			rank[rootX]++;
		}
	}

	bool is_connected(int x, int y) {
		return find(x) == find(y);
	}
};

void solve() {
	int n, m; cin >> n >> m;
	UnionFind uf(n);
	int a, b;
	for (int i = 0; i < m; i++) {
		cin >> a >> b;
		uf.unite(a, b);
	}

	unordered_map<int, int> umap;
	unordered_map<int ,int>::iterator t;

	for (int i = 1; i <= n; i++) {
		umap[uf.find(i)]++;
	}

	int max = 0;

	for (t = umap.begin(); t != umap.end(); t++) {
		if (max < t->second) {
			max = t->second;
		}
	}

	cout << max << endl;
}

int main() {
	solve();
	return 0;
}
```

两种实现方式的区别：

```cpp
#define _CRT_SECURE_NO_WARNINGS

#define LL long long
#define EPS 1e-8
#define INF 0x7fffffff
#define lyh(i,a,b) for(int i=a;i<=b;i++)
#define hyl(i,a,b) for(int i=a;i>=b;i--)
#define debug(a) cout<<#a<<"="<<a<<endl;

#include<bits/stdc++.h>
#include<unordered_map>

using namespace std;

class UnionFind {
private:
	vector<int> parent;
	vector<int> rank;
public:
	UnionFind(int n) {
		parent.resize(n + 1);
		rank.resize(n + 1,1);
		lyh(i, 1, n) {
			parent[i] = i;
		}
	}

	int find(int x) {
		if (parent[x] != x) {
			parent[x] = find(parent[x]);
		}
		return parent[x];
	}

	void unite(int x, int y) {
		int rootx = find(x);
		int rooty = find(y);

		if (rank[rootx]>rank[rooty]) {
			parent[rooty] = rootx;
		}
		else if (rank[rootx] < rank[rootx]) {
			parent[rootx] = rooty;
		}
		else {
			parent[rooty] = rootx;
			rank[rootx]++;
		}
	}

	bool is_connected(int x, int y) {
		return find(x) == find(y);
	}
};

void solve() {
	int n, m; cin >> n >> m;
	UnionFind uf(n);
	int a, b;
	lyh(i,1,m){
		cin >> a>> b;
		uf.unite(a, b);
	}

	unordered_map<int, int> umap;
	unordered_map<int, int>::iterator it;

	lyh(i, 1, n) {
		umap[uf.find(i)] += 1;
	}

	int max = 0;

	for (it = umap.begin(); it != umap.end(); it++) {
		if (max < it->second) {
			max = it->second;
		}
	}

	cout << max << endl;
}

int main() {
	solve();
	return 0;
}

```

### 3.滑动窗口问题

[DS X 班级实验作业](http://ds.fzu.edu.cn/std/exp/bf5279a1-1205-4fac-86cd-dc2b5a821f48/9a49e3f2-33a4-40b4-97af-1a945008c746/7ecc294f-0c2e-40d1-9882-82c406a507a4/)

#### 2.4 guard

##### ★实验任务

部队中共有 N 个士兵，每个士兵有各自的能力指数 Xi，在一次演练中，指挥部确定了 M 个需要防守的地点，按重要程度从低到高排序，依次以数字 1 到 M 标注每个地点的重要程度，指挥部将选择 M 个士兵依次进入指定地点进行防守任务，能力指数为 X 的士兵防守重要程度为 Y 的地点将得到 X*Y 的参考指数。现在士兵们排成一排，请你选择出连续的 M 个士兵依次参加防守，使得总的参考指数值最大。

##### ★数据输入

输入第一行有两个整数 N,M(1<=N<=1000000，1<=M<=1000)

第二行 N 个整数表示每个士兵对应的能力指数 Xi（1<=Xi<=1000）

##### ★数据输出

输出一个整数，为最大的参考指数总和。

|输入示例|
|---|
|5 3|
|2 1 3 1 4|

|输出示例|
|---|
|17|

###### 滑动窗口解法

利用后者 - 前者得出一个差，利用那个差的规律来降低算法复杂度

```cpp
#include<iostream>
using namespace std;

int arr[1000005];

int max(int a,int b){
    return a>b?a:b;
}

int main(){
    int n,m;cin>>n>>m;
    for(int i=0;i<n;i++){
        cin>>arr[i];
    }

    int current_max=0;
    int sum_max=0;

    for(int i=0;i<m;i++){
        current_max=current_max+arr[i]*(i+1);
        sum_max+=arr[i];
    }

    int maxSum=current_max;

    for(int i=1;i<=n-m+1;i++){
        current_max=m*arr[i+m-1]-sum_max+current_max;
        sum_max=sum_max-arr[i-1]+arr[i+m-1];

        if (current_max>maxSum){
            maxSum=current_max;
        }
    }

    cout<<maxSum<<endl;
    return 0;
}
```

### 4.埃氏筛及其变种

[DS X 班级实验作业](http://ds.fzu.edu.cn/std/exp/bf5279a1-1205-4fac-86cd-dc2b5a821f48/9a49e3f2-33a4-40b4-97af-1a945008c746/cd63dcc4-2c1b-469b-978f-701d8bd5a8fa/)

算法与数据结构实验题 2.11 排队

★实验任务

某天，nk 正在和基友 5 排，马上就要晋级了，突然，卡住了，他才发现断网了，他很难过，于是他决定去营业厅问问为什么这几天锐捷一直断网，他到了营业厅才发现，营业厅门口已经排起了长队，由于人数实在太多，营业厅无法解决所有人的问题，他们决定先给所有人编号，第一个人是 2 号，第二个人是 3 号，以此类推；然后帮第一个人（2 号）解决问题，而他后面每隔两个人（4 号，6 号，8 号…）都不能接受服务了，再然后帮 3 号服务，其后每隔三个人（9 号，15 号，21 号…）就都无法接受服务，然后帮 5 号服务，其后的每隔 5 个人都无法接受服务，然后帮 7 号服务，其后每隔 7 个人都无法接受服务，营业厅最多只愿意服务 n 个人，求第 n 个人的编号 (ps.无法接受服务的人将伤心地离开队伍，不再进行排队)。

★数据输入

每个测试数据是一个正整数 n。(1<=n<=1000，答案最大编号不超过 10000)

★数据输出

输出第 n 个接受服务的人的编号。

详见样例。

|输入示例|
|---|
|20|

|输出示例|
|---|
|83|

#### 埃氏筛变种

byx 思路。

其实和上一道题目很像，我的意思是说，那种分而治之的思想。

就是说，我们不必一次性的就把这个问题完整地给解决，而是分成两步解决。

第一步，我们只关心谁离队了，谁被服务了。

第二步，我们才关心谁是第几个被服务的。

其实思路很简单，开一个 10000 的数组，从 2（i）开始，被服务的仍然是 0，没被服务的更改为 1，而步长就是当前 i 本身。

经过了上述筛选，已经获得了一个被服务为 0，没被服务为 1 的数组，判断然后 push 即可

```cpp
#include<iostream>
#include<vector>
using namespace std;

int arr[10001];
vector<int> v;

void solve() {
	int n; cin >> n;
	for (int i = 2; i <= 10000; i++) {
		if (arr[i] == 0) {
			int p = i + 1;
			int cnt = 0;
			while (p <= 10000) {
				if (arr[p] == 0) {
					cnt++;
				}
				if (cnt == i) {
					arr[p] = 1;
					cnt = 0;
				}
				p++;
			}
		}
	}
	for (int i = 2; i <= 10000; i++) {
		if (arr[i] == 0) {
			v.push_back(i);
		}
		if (v.size() == n) {
			break;
		}
	}

	cout << v[n - 1] << endl;
}


int main() {
	solve();
	return 0;

}
```

### 5.单调栈

[DS X 班级实验作业](http://ds.fzu.edu.cn/std/exp/bf5279a1-1205-4fac-86cd-dc2b5a821f48/cd083306-92aa-4473-ba00-e117d49d4b40/78328dd0-d6c3-41e9-a68b-be9834109393/)

算法与数据结构实验题 3.11 happiness

★实验任务

这一天是小 V 的生日，他收到了朋友们送给他的礼物。

现在，小 V 有 n 件礼物，他将这 n 件礼物排成一排，依次编号为 1 到 n，每件礼物都有一个满意值 w[i]。

现在小 V 要从中选取连续编号的礼物（即选取[l, r]内的礼物），使得获得的 happiness 最大。

[l, r]内的 happiness 定义为：

```cpp
（[l, r]内所有礼物满意值的最小值）*（[l, r]内所有礼物满意值的和）
```

小 V 想知道他能获得的 happiness 最大是多少，你能帮帮他吗？

★数据输入

第一行为一个正整数 n。

第二行为 n 个整数 w[1], w[2], …, w[n]

其中：

对于 50% 的数据：1<=n<=100, 0<=w[i]<=100

对于 80% 的数据：1<=n<=1,000, 0<=w[i]<=1,000

对于 100% 的数据：1<=n<=100,000, 0<=w[i]<=10,000

★数据输出

小 V 能获得的最大 happiness 值。

|输入示例 1|
|---|
|3|
|1 2 3|

|输出示例 1|
|---|
|10|

|输入示例 2|
|---|
|3|
|2 1 3|

|输出示例 2|
|---|
|9|

#### 单调栈

维护单调栈的逻辑如下：

- 维护一个最小左边界

1. 当栈不为空且栈顶元素大于等于当前数组内的元素时，弹出
2. 直到栈为空，将 left 数组标识符定位 -1
3. 或者当栈顶元素终于小于数组内的元素时，left 数组标识符等于栈顶
4. 当前元素 i 入栈

- 维护一个最小右边界

1. 只需要将上述最小左边界改为从右往左，并且当栈为空时，只需要将标识符定为数组长度 n

除了单调栈之外这里还有一个很重要的地方，如何快速计算任意长度的数组和？

只需要算一个数组，这个数组是 a0 到 ai 的和，在使用比如说从下标 m 到 n 的长度时，相减即可。

下面那个代码实际上还是有点小麻烦的，可以去掉一个栈。

```cpp
#include<iostream>
#include<stack>
using namespace std;

int arr[100005];
int sum_arr[100005] = {0};
int left_arr[100005];
int right_arr[100005];
stack<int> sl, sr;

int main() {
    int n;
    cin >> n;
    for (int i = 0; i < n; i++) {
        cin >> arr[i];
        if (i == 0) {
            sum_arr[i] = arr[i];
        } else {
            sum_arr[i] = arr[i] + sum_arr[i - 1];
        }
    }

    // 计算左边界
    for (int i = 0; i < n; i++) {
        while (!sl.empty() && arr[sl.top()] >= arr[i]) {
            sl.pop();
        }
        if (sl.empty()) {
            left_arr[i] = -1;
        } else {
            left_arr[i] = sl.top();
        }
        sl.push(i);
    }

    // 计算右边界
    for (int i = n - 1; i >= 0; i--) {
        while (!sr.empty() && arr[sr.top()] >= arr[i]) {
            sr.pop();
        }
        if (sr.empty()) {
            right_arr[i] = n;
        } else {
            right_arr[i] = sr.top();
        }
        sr.push(i);
    }

    // 计算最大 happiness
    long long max_happiness = 0;
    for (int i = 0; i < n; i++) {
        long long sum = sum_arr[right_arr[i] - 1] - (left_arr[i] == -1 ? 0 : sum_arr[left_arr[i]]);
        max_happiness = max(max_happiness, sum * arr[i]);
    }

    cout << max_happiness << endl;

    return 0;
}
```

### 6.栈的模拟

[DS X 班级实验作业](https://ds-fzu-edu-cn.fzu.edu.cn/std/exp/bf5279a1-1205-4fac-86cd-dc2b5a821f48/cd083306-92aa-4473-ba00-e117d49d4b40/063726f1-820a-4735-b181-4be06ab783f9)

算法与数据结构实验题 3.9 文档

★实验任务

TonyY 是一个 word 小白，今天他对 word 中撤销和恢复功能特别感兴趣，玩耍了一个上午（mdzz~），现在他知道了它们的功能和快捷键：

撤销：ctrl+z，可以撤销最近 1 次之前的恢复和 input 操作。

恢复：ctrl+y，可以恢复最近 1 次之前的撤销操作，但是 input 操作之前的撤销操作不能被恢复。

当然，TonyY 还要往里写东西，操作格式为 input str（str 中不含空格，str 长度为 m，1=<m<=30）。

现在他对 word 玩耍了起来，想知道玩耍完的结果，你可以帮助他吗？

★数据输入

输入第一行为一个正整数 n（0<=n<=10000），表示 TonyY 的操作次数。

接下来 n 行，为上述的操作之一。

其中可能有不合法操作，直接跳过即可。

★数据输出

输出 word 中的内容，字符串间用空格隔开，如果 word 为空，输出”No output”

|输入示例 1|
|---|
|4|
|input a|
|ctrl+z|
|ctrl+y|
|input b|

|输出示例 1|
|---|
|a b|

|输入示例 2|
|---|
|5|
|input a|
|input b|
|ctrl+z|
|input d|
|ctrl+y|

|输出示例 2|
|---|
|a d|

#### 解答

其实不会难就是了，主要是进行以下三个操作：

1. 当输入时，输入 str 栈，并且将 temp 栈清空
2. 当撤回时，只需要将 str 栈的东西放回 temp
3. 当恢复时，只需要将 temp 栈里的东西放回 str 栈

最后输出即可，可以使用双端队列进行优化最后一段输出的代码

```cpp
#define LL long long
#define EPS 1e-8
#define INF 0x7fffffff
#define lyh(i,a,b) for(int i=a;i<=b;i++)
#define hyl(i,a,b) for(int i=a;i>=b;i--)
#define debug(a) cout<<#a<<"="<<a<<endl;

#include<bits/stdc++.h>

using namespace std;

void solve() {
	int n; cin >> n;
	deque<string> str;
	stack<string> temp;
	string input_sth, words;

	lyh(i, 1, n) {
		cin >> input_sth;
		if (input_sth == "input") {
			cin >> words;
			str.push_back(words);

			while (!temp.empty()) {
				temp.pop();
			}
		}

		else if (input_sth == "ctrl+z") {
			if (!str.empty()) {
				temp.push(str.back());
				str.pop_back();
			}
		}

		else if (input_sth=="ctrl+y") {
			if (!temp.empty()) {
				str.push_back(temp.top());
				temp.pop();
			}
		}
	}

	if (str.empty()) {
		cout << "No output" << endl;
	}
	else {
		int length = str.size();
		lyh(i, 1, length) {
			cout << str.front();
			str.pop_front();
			if (i != length) {
				cout << " ";
			}
		}
		cout << endl;
	}
}

int main() {
	solve();
	return 0;
}
```

### 7.带容量限制的队列

[DS X 班级实验作业](http://ds.fzu.edu.cn/std/exp/bf5279a1-1205-4fac-86cd-dc2b5a821f48/d8859b3a-9a80-4954-80c8-ec462539c493/4b855142-8714-4346-a7e1-4ba661d82d07)

#### 优质的随从慕名而来

##### 题目描述

> YH 学长想在酒馆战旗中赢得第一名，因此他要找 Bob 用漏斗蛋糕招揽一些优质的随从！
>
> 有 n 个随从慕名而来，第 i 个随从的种类是 ai。YH 学长十分贪心，他每个随从都想要，因此他准备了充足的黄金铸币并**依次**买下每一个随从。但即使如此，他也只能携带 m 个随从，当新买的随从无法加入队伍时，YH 学长只好卖掉队伍里之前最早买下的随从。
>
> “啊哈，三连！”，机智的 YH 学长发现利用酒馆中的三连机制能够让随从们变得更加强大。当 YH 学长买下一个种类为 x 的随从时，若队伍里有另外两个随从种类也为 x，他就凑成了一个“三连”。此时“三连”会将队伍中两个种类为 x 的随从移除，然后使买下的那个随从变为“金色”并加入队伍。
>
> 但为了防止 YH 学长的队伍变得太强，每当 YH 学长获得“金色”随从时，JC 学长就会偷偷卖掉这个”金色“随从。JC 学长想知道最后他需要卖掉多少 YH 学长的”金色“随从。

##### 数据输入

第一行包含两个正整数 n，m（1<=m<=n<=1e6），表示随从的个数和队伍的容量。

第二行包含 n 个整数 ai（1<=ai<=1e6），表示第 i 次买下的随从的种类。

##### 数据输出

输出一个整数，表示 JC 学长卖出的“金色”随从的个数

|输入示例|
|---|
|10 3|

2 1 1 1 2 3 3 1 3 1|

|输出示例|
|---|
|2|

```cpp
#define LL long long
#define EPS 1e-8
#define INF 0x7fffffff
#define lyh(i,a,b) for(int i=a;i<=b;i++)
#define hyl(i,a,b) for(int i=a;i>=b;i--)
#define debug(a) cout<<#a<<"="<<a<<endl;

#include<bits/stdc++.h>
#include<unordered_map>

using namespace std;

void sale(queue<int> &q, int num) {
	queue<int> temp;
	while (!q.empty()) {
		if (q.front() != num) {
			temp.push(q.front());
		}
		q.pop();
	}
	swap(q, temp);
}

void solve() {
	int n, m; cin >> n >> m;
	queue<int> q;
	unordered_map<int, int> umap;

	int current_num;

	int sum = 0;

	lyh(i, 1, n) {
		cin >> current_num;

		umap[current_num] += 1;

		if (umap[current_num] == 3) {
			sale(q, current_num);
			umap[current_num] = 0;
			sum += 1;
		}

		else {
			if (q.size() == m) {
				umap[q.front()] -= 1;
				q.pop();
			}
			q.push(current_num);
		}
	}

	cout << sum << endl;
}

int main() {
	solve();
	return 0;
}
```

这题我用了一个比较复杂的解法，并且这里需要注意的是，两点，我有两点修 bug 修了很久

其一是我的逻辑错了，当为 3 的时候，我完全忽略了应该在非特殊情况插入，以及我也忽略了应该在等于 3，移除队列的时候进行 umap--的操作。

还有一点就是在进行队列操作时，如果不引用的话，那么相当于没有操作。

###### 更优化的解法

再引入一个散列表，来记录谁是无用的元素，无用的元素划掉即可。

### 8.不知道起什么好

算法与数据结构实验题 4.7 不知道取什么好

★实验任务

有一个长度为 n 的序列，第 i 个数的大小为 a[i]。现在从第 1 个数开始从左往右进行以下操作：

1. 如果当前数是剩下的数中最大的，则输出并删去这个数。

2. 若不是，将它放到序列的末尾。

现在，bg 想知道一开始的第 m(从 1 开始计数) 个数第几次被输出。

★数据输入

第一行输入两个正整数 n(0<n<=1000)、m(1=<m<=n)。

接下去一行有 n 个正整数，第 i 个数表示 a[i]的值。

★数据输出

输出一个数，表示第 m 个数第几次被输出。

|输入示例 1|
|---|
|5 2|

一样有两种解法，第一种是暴力解法，第二种则是维护一个堆，可以找出一个一组数中的最大值，以此向下：

```cpp
#define LL long long
#define EPS 1e-8
#define INF 0x7fffffff
#define lyh(i,a,b) for(int i=a;i<=b;i++)
#define hyl(i,a,b) for(int i=a;i>=b;i--)
#define debug(a) cout<<#a<<"="<<a<<endl;

#include<bits/stdc++.h>

using namespace std;

void solve() {
	int n, m;
	deque<pair<int, int>> dq;
	priority_queue<int> max_heap;

	int current_num;

	cin >> n >> m;

	lyh(i, 1, n) {
		cin >> current_num;
		dq.push_back({ current_num, i });
		max_heap.push(current_num);
	}

	int time = 0;

	while (!dq.empty()) {
		if (max_heap.top() == dq.front().first) {
			time += 1;
			max_heap.pop();
			if (m == dq.front().second) {
				cout << time << endl;
				return;
			}
		}
		else {
			dq.push_back(dq.front());
		}
		dq.pop_front();
	}
}

int main() {
	solve();
	return 0;
}
```

### 9.简单排序问题

[DS X 班级实验作业](http://ds.fzu.edu.cn/std/exp/bf5279a1-1205-4fac-86cd-dc2b5a821f48/c6953e9f-2da4-4257-bf41-efa1564380a4/fe83ad12-2481-454a-ad05-032874bcaa27/)

#### 算法与数据结构实验题 5.20 老校长皮卡丘

##### ★问题描述

精灵学校里共有 N 个精灵并且每个精灵都有自己的初始技能值，努力的精灵们可以通过训练来提高自己的技能值，每训练一次技能值加一。出于安全的目的精灵学校的校长皮卡丘要求精灵们组队去打怪时必须两个精灵一队，并且队内两个精灵的技能值必须相等，这样才可以互相照应同时又不会拖累对方。现在皮卡丘校长想知道要将这 N 个精灵全部组队然后一起去打怪，它们一共所需最少的训练次数是多少？

###### ★数据输入

输入第一行包括一个正整数 N（2<=N<=100，并且保证 N 是偶数）。

第二行输入 N 个正整数，表示每个精灵的初始技能值。（1<=技能值<=100）

###### ★数据输出

输出一个整数，为所需最少的训练次数

输入示例：

```txt
6
5 10 2 3 14 5
```

输出示例：

```txt
5
```

###### 代码如下

sort 一下两两相减即可

```cpp
#include<iostream>
#include<algorithm>
using namespace std;

int arr[105];

void solve(){
    int n;cin>>n;
    int sum=0;

    for(int i=0;i<n;i++){
        cin>>arr[i];
    }

    sort(arr,arr+n);

    for(int i=0;i<n;i+=2){
        sum+=arr[i+1]-arr[i];
    }

    cout<<sum<<endl;

}

int main(){
    solve();
    return 0;
}
```

### sumarry

福州大学内学的东西，总结如下：

1. 比较基本的东西，如基本的数据结构处理等
2. 基本的算法啊，如主元素问题，滑动窗口，埃氏筛
3. 栈与队列
4. 排序
5. 树
6. 堆
7. 并查集
8. 图

主要是上面这些东西，现在按照 ds 的进度逐步击破。

#### 第一题

首先是第一题，单身狗的进化，这题最简单的思想就是暴力解法，具体思路就是真的把 n 给求出来，然后一步步算他的位数。

但是这样的时间复杂度可以达到 O(n!)，肯定不可以

所以使用到一个很简单的优化，那就是取对数，使之在 O(n) 的时间内就可以解答。

```cpp
#define LL long long
#define EPS 1e-8
#define INF 0x7fffffff
#define lyh(i,a,b) for(int i=a;i<=b;i++)
#define hyl(i,a,b) for(int i=a;i>=b;i--)

#include<bits/stdc++.h>

using namespace std;

void solve() {
	int n; cin >> n;
	double sum = 0;
	lyh(i, 1, n) {
		sum += log10(i);
	}
	cout << (int)sum + 1 << endl;
}

int main() {
	solve();
}
```

至于斯特林公式部分，就先掠过，先看看第二题是啥

##### 第二题

使用投票法

```cpp
#define LL long long
#define EPS 1e-8
#define INF 0x7fffffff
#define lyh(i,a,b) for(int i=a;i<=b;i++)
#define hyl(i,a,b) for(int i=a;i>=b;i--)

#include<bits/stdc++.h>

using namespace std;

int arr[400005];

bool answer(int n, int s) {
	int sum = 0;
	lyh(i, 1, n) {
		if (s == arr[i]) {
			sum += 1;
		}
	}
	return sum > n / 2;
}

int select(int n) {
	int current_more_num = arr[1];
	int current_cnt = 1;

	lyh(i, 2, n) {
		if (current_more_num == arr[i]) {
			current_cnt += 1;
		}
		else {
			current_cnt -= 1;
		}
		if (current_cnt == 0) {
			current_more_num = arr[i];
			current_cnt = 1;
		}
	}
	return current_more_num;
}

void solve() {
	int n; cin >> n;

	lyh(i, 1, n) {
		cin >> arr[i];
	}

	int s = select(n);

	if (answer(n, s)) {
		cout << s;
	}
	else {
		cout << 0;
	}

}

int main() {
	solve();
}
```

###### 第三题

```cpp
#define LL long long
#define EPS 1e-8
#define INF 0x7fffffff
#define lyh(i,a,b) for(int i=a;i<=b;i++)
#define hyl(i,a,b) for(int i=a;i>=b;i--)
#define debug(a) cout<<#a<<"="<<a<<endl;

#include<bits/stdc++.h>

using namespace std;

int arr[1000005];
int sum[1000005];

int m_sum(int a, int b) {
	if (a == 1) {
		return sum[b];
	}
	return sum[b] - sum[a - 1];
}

int caculate(int n, int m) {
	int sum_max = 0;

	lyh(i, 1, m) {
		sum_max += arr[i] * i;
	}

	int current_max = sum_max;

	lyh(i, m+1, n) {

		current_max = current_max + arr[i] * m - m_sum(i - m, i - 1);

		sum_max = max(sum_max, current_max);
	}

	return sum_max;
}

void solve() {
	int n, m; cin >> n >> m;
	lyh(i, 1, n) {
		cin >> arr[i];
		if (i == 1) {
			sum[i] = arr[i];
		}
		else {
			sum[i] = arr[i] + sum[i - 1];
		}
	}

	int ability = caculate(n, m);

	cout << ability << endl;
}

int main() {
	solve();
}

/*
5 3
2 1 3 1 4
*/
```

这题有个傻逼 bug 卡了好久，是逻辑上的问题，自己的问题属于是了。

这题也不一定额外用 sum 数组来定义，可以直接用相似的思路，就是滑动来定义当前的 sum

###### 第四题

```cpp
#define LL long long
#define EPS 1e-8
#define INF 0x7fffffff
#define lyh(i,a,b) for(int i=a;i<=b;i++)
#define hyl(i,a,b) for(int i=a;i>=b;i--)
#define debug(a) cout<<#a<<"="<<a<<endl;

#include<bits/stdc++.h>

using namespace std;

int arr[10100] = {0};

void solve() {
	int n; cin >> n;

	int step = 2;

	lyh (accpet,1,n) {

		int current_step = 0;

		lyh (i,step+1,10000) {
			if (current_step == step-1 && arr[i]==0) {
				arr[i] = 1;
				current_step = 0;
			}

			if (arr[i] == 0) {
				current_step += 1;
			}

		}

		step += 1;

		while (arr[step] != 0) {
			step++;
		}

	}

	int cnt = 0;

	lyh(i, 2, 10000) {
		if (arr[i] == 0) {
			cnt += 1;
		}
		if (cnt == n) {
			cout << i << endl;
			break;
		}
	}

}

int main() {
	solve();
	return 0;
}

/*
20
*/
```

这题也是一个 bug 卡了好久，那就是判断条件

###### 第五题

单调栈？

单调栈的作用是快速找到一组元素中其中一个数字的相邻的，比他大或小的值，不必多次扫描数据，扫描一次数据，维护栈，即可做到找出所有元素相邻的，比他大或小的值。

具体思路就是：

## 校内自学

### 1.BFS

> [!NOTE] 未完成
> 原文件为空（0 B）。

### 1.Tree

> [!NOTE] 未完成
> 原文件为空（0 B）。

### 1.并查集

好的，让我从头开始，逐步解释并查集（Disjoint Set Union, DSU）数据结构的概念，为什么它有用，以及如何实现它，特别是针对初学者。

#### 1. 什么是并查集？

**并查集**（Disjoint Set Union, DSU）是一种用于处理**集合合并**和**查询**操作的数据结构。简单来说，它用来解决“集合之间的关系问题”，比如判断两个元素是否在同一个集合中，或者将两个集合合并成一个。

##### 例子：好友关系

假设你有一个社交网络，里面有很多用户。你想知道某两个用户是否是朋友，或者两个朋友的关系如何。

例如：

- `a` 是 `b` 的朋友
- `b` 是 `c` 的朋友
- 那么 `a` 和 `c` 也是朋友

这时并查集就可以帮助我们快速处理这种问题。

###### 2. 并查集解决什么问题？

1. **查询问题**：给定两个元素，查询它们是否属于同一个集合。
2. **合并问题**：将两个集合合并成一个集合。

###### 3. 为什么使用并查集？

- 如果我们没有并查集，直接处理这些问题会非常慢。例如，假设我们有成千上万的元素，想要每次都进行集合查询或合并操作，逐个检查每个元素可能会非常耗时。
- **并查集**通过一种巧妙的方式来提高效率，使得这些操作可以在接近常数时间内完成，即非常快。

###### 4. 并查集的基本操作

并查集有两个主要的操作：

###### (1) 查找操作（`find`）

我们用 `find(x)` 操作来查找一个元素 `x` 所在的集合。简而言之，查找操作告诉我们某个元素属于哪个集合。

- 比如，`find(a)` 会告诉我们 `a` 所属的集合是什么。

###### (2) 合并操作（`union`）

我们用 `union(x, y)` 操作来将元素 `x` 和元素 `y` 所在的两个集合合并成一个集合。

- 比如，`union(a, b)` 就是把 `a` 和 `b` 所在的两个集合合并成一个集合。

###### 5. 如何实现并查集？

并查集的核心思想是用一个数组来表示集合，其中每个元素都有一个**父节点**，代表该元素属于哪个集合。通常每个元素最开始是一个单独的集合，父节点指向自己。

为了优化性能，我们使用了两个技巧：**路径压缩**和**按秩合并**。

###### (1) 路径压缩（Path Compression）

路径压缩的意思是：当我们查找某个元素的根节点时，将路径上的所有元素直接连接到根节点上，从而加速以后的查询操作。

###### (2) 按秩合并（Union by Rank）

按秩合并的意思是：每次合并两个集合时，我们总是将小的树（秩小的树）挂到大的树（秩大的树）下面，从而避免出现深度过大的树，保证查询操作的效率。

###### 6. 代码实现

下面是一个简单的并查集实现代码，并解释每个部分。

```cpp
#include <iostream>
#include <vector>
using namespace std;

class DisjointSet {
private:
    vector<int> parent, rank;

public:
    // 构造函数：初始化每个元素的父节点为自己，秩为 1
    DisjointSet(int n) {
        parent.resize(n);
        rank.resize(n, 1);  // 初始化所有元素的秩为 1
        for (int i = 0; i < n; ++i) {
            parent[i] = i; // 每个元素的父节点是它自己，表示每个元素是独立的
        }
    }

    // 查找操作（带路径压缩）
    int find(int x) {
        if (parent[x] != x) {  // 如果 x 不是自己的父节点
            parent[x] = find(parent[x]); // 路径压缩：把 x 直接指向它的根节点
        }
        return parent[x];  // 返回根节点（即代表元素）
    }

    // 合并操作（按秩合并）
    void unionSets(int x, int y) {
        int rootX = find(x);  // 查找 x 的根节点
        int rootY = find(y);  // 查找 y 的根节点

        if (rootX != rootY) {  // 如果 x 和 y 不在同一个集合
            // 按秩合并：将小的树合并到大的树下
            if (rank[rootX] > rank[rootY]) {
                parent[rootY] = rootX;  // 把 rootY 的根节点指向 rootX
            } else if (rank[rootX] < rank[rootY]) {
                parent[rootX] = rootY;  // 把 rootX 的根节点指向 rootY
            } else {
                parent[rootY] = rootX;  // 如果它们的秩相等，就任意合并
                rank[rootX]++;  // 合并后，增加 rootX 的秩
            }
        }
    }
};

int main() {
    DisjointSet ds(5);  // 初始化并查集，包含 5 个元素（0, 1, 2, 3, 4）

    ds.unionSets(0, 1);  // 合并 0 和 1
    ds.unionSets(1, 2);  // 合并 1 和 2
    ds.unionSets(3, 4);  // 合并 3 和 4

    cout << "Find(0): " << ds.find(0) << endl;  // 查询 0 所在的集合的根节点
    cout << "Find(2): " << ds.find(2) << endl;  // 查询 2 所在的集合的根节点
    cout << "Find(4): " << ds.find(4) << endl;  // 查询 4 所在的集合的根节点

    return 0;
}
```

###### 7. 代码逐行解释

###### (1) 构造函数

```cpp
DisjointSet(int n) {
    parent.resize(n);  // 创建一个大小为 n 的数组，用于存储每个元素的父节点
    rank.resize(n, 1);  // 创建一个大小为 n 的数组，用于存储每个元素的秩，初始化为 1
    for (int i = 0; i < n; ++i) {
        parent[i] = i;  // 初始化每个元素的父节点为自己，表示它们都是独立的集合
    }
}
```

- `parent[i] = i` 表示每个元素初始时的父节点是自己，也就是说，每个元素自成一个集合。
- `rank[i] = 1` 表示每个元素的树的秩为 1。

###### (2) 查找操作（`find`）

```cpp
int find(int x) {
    if (parent[x] != x) {
        parent[x] = find(parent[x]);  // 路径压缩：将 x 直接指向根节点
    }
    return parent[x];  // 返回根节点
}
```

- 如果 `parent[x] != x`，说明 `x` 不是根节点，我们递归查找它的父节点，直到找到根节点。
- 过程中，我们进行路径压缩，把路径上的每个节点直接连接到根节点，从而加速后续的查询。

###### (3) 合并操作（`unionSets`）

```cpp
void unionSets(int x, int y) {
    int rootX = find(x);  // 查找 x 的根节点
    int rootY = find(y);  // 查找 y 的根节点

    if (rootX != rootY) {  // 如果 x 和 y 不在同一个集合
        if (rank[rootX] > rank[rootY]) {
            parent[rootY] = rootX;  // 将 rootY 合并到 rootX 下
        } else if (rank[rootX] < rank[rootY]) {
            parent[rootX] = rootY;  // 将 rootX 合并到 rootY 下
        } else {
            parent[rootY] = rootX;  // 如果秩相同，任意选择一个作为根节点
            rank[rootX]++;  // 增加 rootX 的秩
        }
    }
}
```

- 查找两个元素的根节点，然后将其中一个根节点指向另一个根节点。
- 使用 **按秩合并**，将较小的树合并到较大的树下面，保持树的平衡。

###### 8. 总结

- **并查集**是一种非常高效的数据结构，专门用来处理“集合合并”和“查询集合”问题。
- 通过路径压缩和按秩合并优化，并查集可以在几乎常数的时间内完成操作，尤其适用于大量

### 2.Graph

图的基本组成为顶点和边，可以是有向图，也可以是无向图

加权图，非加权图

稀疏图，边的数量相对节点数较少

稠密图，变得数量接近结点数量的平方

图可以使用以下两种方式实现，邻接矩阵和邻接表。

邻接矩阵：使用二维矩阵表示图的连接关系，适合稠密图

邻接表：每个节点存储一个链表，记录其所有邻居结点，适合稀疏图。

以下是邻接表实现无权图：

```cpp
#include<iostream>
#include<vector>
#include<list>

using namespace std;

//邻接表实现无向图

class Graph{
public:
    int V;
    vector<list<int>> adj;

    Graph(int V){
        this->V=V;
        adj.resize(V);
    }

    //添加无向边 u-v
    void addEdge(int u,int v){
        adj[u].push_back(v);
        adj[v].push_back(u);
    }

    void removeEdge(int u,int v){
        adj[u].remove(v);
        adj[v].remove(u);
    }

    //显示图
    void displayGraph(){
        for(int i=0;i<V;i++){
            cout<<"V "<<i<<":";
            for(int neighbour:adj[i]){
                cout<<"->"<<neighbour;
            }
            cout<<endl;
        }
    }
};

int main(){
    Graph g(5);

    g.addEdge(0,1);
    g.addEdge(0,4);
    g.addEdge(1,2);
    g.addEdge(3,2);

    g.displayGraph();

    return 0;
}
```

### README

> [!NOTE] 占位文件
> 原文：`# algorithm_for_beast`

### huffman

霍夫曼树，是一种用于数据压缩的工具，它的核心思想是通过利用字符出现的频率来选择最优编码，使数据能够在尽可能少的空间内存储和运输。

比如说在英文中，e 的使用频率大于 z，传统编码（如阿斯克码），为每个字符分配相同长度的二进制编码，这会导致高频字符也占用较多的空间，而这些字符可以使用更短的编码

通过 huffman 树，我们可以根据字符出现的频率，为频率高的字符分配短编码，而频率低的字符分配长编码。

树的构架过程

1. 统计频率：计算每个字符的出现频率
2. 构建 huffman 树，将每个字符和其频率加入优先队列中，每次取出频率最低的两个结点，合成一个新节点，直到只剩下一个根节点，构成 huffman 树。
3. 从根节点触发，向左走编码为 0，向右走编码为 1，为每个字符生成唯一的编码

```cpp
#include<iostream>
#include<queue>
#include<unordered_map>
#include<vector>
using namespace std;

//huffman 树结点定义
struct Node{
    char ch;
    int freq;

    Node *left,*right;

    Node(char c,int f):ch(c),freq(f),left(nullptr),right(nullptr){}
};

//比较函数，用于优先队列排序，频率越小优先级越高
struct Compare{
    bool operator()(Node* l,Node *r){
        return l->freq>r->freq;
    }
};

void generateCodes(Node *root,string str,unordered_map<char,string>& huffmanCodes){
    if(!root){
        return ;
    }
    if(!root->left && !root->right){
        huffmanCodes[root->ch]=str;
    }
    generateCodes(root->left,str+"0",huffmanCodes);
    generateCodes(root->right,str+"1",huffmanCodes);
}

//构建 huffman 树
Node *buildingHuffmanTree(const unordered_map<char,int>&freq){
    priority_queue<Node*,vector<Node*>,Compare> minHeap;

    for(auto pair:freq){
        minHeap.push(new Node(pair.first,pair.second));
    }
}

int main(){

}
```

### 哈希表

7-1-2 QQ 帐户的申请与登陆

分数 25

全屏浏览

作者 DS 课程组

单位 浙江大学

实现 QQ 新帐户申请和老帐户登陆的简化版功能。最大挑战是：据说现在的 QQ 号码已经有 10 位数了。

#### 输入格式

输入首先给出一个正整数 N（≤105），随后给出 N 行指令。每行指令的格式为：“命令符（空格）QQ 号码（空格）密码”。其中命令符为“N”（代表 New）时表示要新申请一个 QQ 号，后面是新帐户的号码和密码；命令符为“L”（代表 Login）时表示是老帐户登陆，后面是登陆信息。QQ 号码为一个不超过 10 位、但大于 1000（据说 QQ 老总的号码是 1001）的整数。密码为不小于 6 位、不超过 16 位、且不包含空格的字符串。

##### 输出格式

针对每条指令，给出相应的信息：

1）若新申请帐户成功，则输出“New: OK”；

2）若新申请的号码已经存在，则输出“ERROR: Exist”；

3）若老帐户登陆成功，则输出“Login: OK”；

4）若老帐户 QQ 号码不存在，则输出“ERROR: Not Exist”；

5）若老帐户密码错误，则输出“ERROR: Wrong PW”。

###### 输入样例

```txt title="in"
5
L 1234567890 myQQ@qq.com
N 1234567890 myQQ@qq.com
N 1234567890 myQQ@qq.com
L 1234567890 myQQ@qq
L 1234567890 myQQ@qq.com
```

###### 输出样例

```txt title="out"
ERROR: Not Exist
New: OK
ERROR: Exist
ERROR: Wrong PW
Login: OK
```

代码长度限制

16 KB

时间限制

1200 ms

内存限制

64 MB

栈限制

8192 KB

```cpp
#include<iostream>
#include<unordered_map>
using namespace std;

void solve(){
    int n;cin>>n;
    char s;
    unordered_map<string,string> qq_map;

    while(n--){
        cin>>s;
        string qq,password;cin>>qq>>password;
        switch (s){
        case 'N':{
            if(qq_map.find(qq)==qq_map.end()){
                cout<<"New: OK"<<endl;
                qq_map[qq]=password;
            }
            else{
                cout<<"ERROR: Exist"<<endl;
            }
            break;
        }
        case 'L':
            if(qq_map.find(qq)!=qq_map.end()){
                if(qq_map[qq]==password){
                    cout<<"Login: OK"<<endl;
                }
                else{
                    cout<<"ERROR: Wrong PW"<<endl;
                }
            }
            else{
                cout<<"ERROR: Not Exist"<<endl;
            }
            break;
        }
    }
}

int main(){
    solve();
    return 0;
}
```

## 洛谷

### 二叉树/1

[P4715【深基 16.例 1】淘汰赛 - 洛谷 | 计算机科学教育新生态 (luogu.com.cn)](https://www.luogu.com.cn/problem/P4715)

```cpp
#include<iostream>
#include<cmath>
#define ll long long
using namespace std;

ll arr[200];

int find_max(int i,int n) {
	ll max = arr[i];
	int t = i;
	for (; i < n; i++) {
		if (max < arr[i]) {
			max = arr[i];
			t = i;
		}
	}
	return t;
}

int lose_goal(int num) {
	int d = num >> 1;
	int a = find_max(0,d);
	int b = find_max(d,num);
	return a > b ? b : a;
}

int main() {
	int n; cin >> n;
	int num = pow(2, n);
	for (int i = 0; i < num; i++) {
		cin >> arr[i] ;
	}
	cout << lose_goal(num) + 1;
	return 0;
}
```

这是用队列做的，只过了后三个测试点，拿了 60 分，不知道剩下的错在哪了，我的评价是还是先看书再说（

## 课内，纯 c

### 1.绪论

1. 绪论
2. 基本数据结构：表，下推式对战，队列
3. 排序与选择
4. 树，二叉搜索树，线段树，序列书
5. 集合，散列表，优先队列
6. 并查集
7. 图

重点：

- 理解算法的概念
- 掌握算法在最坏情况、最好情况和平均情况下的计算复杂性概念
- 掌握算法复杂性的渐近性态的数学表述
- 熟悉数据类型、抽象数据类型和数据结构的概念、三者的区别和 联系

算法 + 数据结构=程序

基本的逻辑结构：

线性结构，集合结构，树形结构，图形结构

常见的物理结构：

数组结构，记录结构，指针结构

#### 算法复杂性

时间复杂度和空间复杂度

算法复杂度依赖于问题规模和问题输入

最好，最坏和平均计算复杂度

Ω：渐近下界符号

O：渐近上界符号

##### 顺序搜索算法实例

### 2.表

1. 表的纯 c 实现（连续

```c
#define _CRT_SECURE_NO_WARNINGS

#include<stdio.h>
#include<math.h>
#include<stdlib.h>
#include<string.h>

#define ListItem int

typedef struct alist* List;
typedef struct alist {
	int n;
	int curr;
	int maxsize;
	ListItem *table
}Alist;

List ListInit(int size) {
	List L;
	L = (List)malloc(sizeof(List));
	L->table = (ListItem*)malloc(sizeof(ListItem) * size);
	L->maxsize = size;
	L->n = 0;
	return L;
}

int ListEmpty(List L) {
	return L->n == 0;
}

int ListLength(List L) {
	return L->n;
}

int ListLocate(int x, List L) {
	for (int i = 0; i < L->n; i++) {
		if (x == L->table[i]) {
			return ++i;
		}
	}
	return 0;
}

ListItem ListRetrieve(int k, List L) {
	return L->table[k - 1];
}

void PrintList(List L) {
	for (int i = 0; i < L->n; i++) {
		ItemShow(L->table[i]);
		if (i != L->n-1) {
			printf(" ");
		}
	}
}

void ListFree(List L) {
	free(L->table);
	free(L);
}

void ListInsert(int k,ListItem x,List L){
	for (int i = L->n - 1; i >= k; i--) {
		L->table[i + 1] = L->table[i];
	}
	L->table[k] = x;
	L->n++;
}

void ListDelete(int k, List L) {
	for (int i = k; i < L->n; i++) {
		L->table[i - 1] = L->table[i];
	}
	L->n--;
}

int main() {

}
```
