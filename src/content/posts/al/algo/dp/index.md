---
title: 动态规划
published: 2025-08-24
description: 五步法、背包、打家劫舍与股票系列，代码随想录动态规划章的 Go 实现
category: 算法
series: 算法
seriesOrder: 1.09
track: 算法学习
subject: Go 代码随想录
tags:
  - Go
  - 代码随想录
  - 算法
unlisted: true
draft: false
---

动规是由前一个状态推导出来的，而贪心是局部直接选最优的。

## 五步法

1. 确定 `dp` 数组（dp table）以及下标的含义
2. 确定递推公式
3. `dp` 数组如何初始化
4. 确定遍历顺序（从左往右 / 从右往左）
5. 举例推导 `dp` 数组

调试的时候按这三条自查：

- 这道题目我举例推导状态转移公式了吗？
- 我打印 `dp` 数组的日志了吗？
- 打印出来的 `dp` 数组和我想的一样吗？

## 509. 斐波那契数

[题目链接：509. 斐波那契数](https://leetcode.cn/problems/fibonacci-number/)

题目定义：`F(0) = 0`，`F(1) = 1`，当 `n > 1` 时 `F(n) = F(n - 1) + F(n - 2)`，给定 `n` 求 `F(n)`。

### 解法一：递归

直接照着公式翻译成代码，思路最直观。

```go
// 仅展示思路，效率低
func fib_recursive(n int) int {
	if n <= 1 {
		return n
	}
	return fib_recursive(n-1) + fib_recursive(n-2)
}
```

问题是重复计算严重。

例如算 `fib(5)` 需要 `fib(4)` 和 `fib(3)`，算 `fib(4)` 又要算一遍 `fib(3)` 和 `fib(2)`，`n` 大一点就会超时。

### 解法二：DP 表（自底向上）

开一个 `dp` 数组存 `F(i)`，算过的值直接查表，避免重复劳动。

```go
func fib_dp_table(n int) int {
	if n <= 1 {
		return n
	}
	dp := make([]int, n+1)
	dp[0] = 0
	dp[1] = 1
	for i := 2; i <= n; i++ {
		dp[i] = dp[i-1] + dp[i-2]
	}
	return dp[n]
}
```

从 `F(2)` 一路算到 `F(n)`，算 `F(i)` 时 `F(i-1)` 和 `F(i-2)` 已经躺表里了，这就是标准的自底向上 DP。

### 解法三：状态压缩（滚动变量）

计算 `dp[i]` 时其实只用到前面两个数 `dp[i-1]` 和 `dp[i-2]`，没必要开整张数组。

用两个变量滚着更新就行（也叫滚动数组 / 状态压缩）。

```go
func fib(n int) int {
	if n == 0 || n == 1 {
		return n
	}

	pre, next := 0, 1 // pre 代表 F(i-2)，next 代表 F(i-1)

	for i := 2; i <= n; i++ {
		pre, next = next, pre+next
	}

	return next
}
```

`pre, next = next, pre+next` 一行同时完成了两步赋值：新的 `pre` 接过旧的 `next`，新的 `next` 等于旧的 `pre + next`。

- 时间复杂度：`O(n)`
- 空间复杂度：`O(1)`

从这道题顺手记四个概念：识别最优子结构（大问题拆成同类型小问题）、定义状态转移方程、自底向上计算、以及只依赖有限个前驱状态时做空间压缩。

## 70. 爬楼梯

[题目链接：70. 爬楼梯](https://leetcode.cn/problems/climbing-stairs/)

题目描述：需要 `n` 阶到达楼顶，每次可以爬 `1` 或 `2` 个台阶，问有多少种不同的方法。

### 找规律

到达第 `n` 阶只有两种来源：从第 `n-1` 阶迈 1 步，或者从第 `n-2` 阶跨 2 步。

用 `dp[i]` 表示到达第 `i` 阶的方法数，递推式就是 `dp[i] = dp[i-1] + dp[i-2]`，和斐波那契同一个公式。

### 解法一：DP 表与 `dp[0]` 的讨论

```go
func climbStairs(n int) int {
	if n <= 2 {
		return n
	}
	dp := make([]int, n+1)
	// 按定义「到达第 i 阶的方法数」初始化
	dp[1], dp[2] = 1, 2
	for i := 3; i <= n; i++ {
		dp[i] = dp[i-1] + dp[i-2]
	}
	return dp[n]
}
```

这里容易纠结的地方是 `dp[0]` 要不要初始化。

按「到达第 `i` 阶的方法数」的定义，`dp[1] = 1`、`dp[2] = 2` 很清楚，`dp[0]` 本身没有实际意义，直接跳过从 `i = 3` 开始递推逻辑更干净。

有些题解把 `dp[0]` 设成 `1`（补一句「在地面不动也算 1 种方法」），然后从 `i = 2` 开始循环，数学上也对，但面试被追问定义时不如前者好圆。

### 解法二：空间压缩

同样只依赖前两个状态，压成两个变量，`O(1)` 空间。

```go
func climbStairs(n int) int {
	if n == 1 {
		return 1
	}
	pre, next := 1, 2 // 对应 dp[1] 和 dp[2]
	for i := 3; i <= n; i++ {
		pre, next = next, pre+next
	}
	return next
}
```

### 扩展：如果每次可以爬 `1, 2, ..., m` 个台阶

这其实就是后面要讲的完全背包问题（后面卡码网 57 会再细说）：

- 背包容量：楼梯总数 `n`
- 物品：每次可以走的步数 `1, 2, ..., m`
- 目标：恰好装满背包（到达第 `n` 阶）的方法数

先贴个 C++ 思路版本：

```cpp
int climbStairsWithM(int n, int m) {
	vector<int> dp(n + 1, 0);
	dp[0] = 1; // 这里 dp[0] 必须是 1，作为递推起点

	// 先遍历背包，再遍历物品
	for (int i = 1; i <= n; i++) {     // 背包容量（楼梯）
		for (int j = 1; j <= m; j++) { // 物品（步数），把 m 换成 2 就能过 LC 70
			if (i - j >= 0) {
				dp[i] += dp[i - j];
			}
		}
	}
	return dp[n];
}
```

递推式变成 `dp[i] = dp[i-1] + dp[i-2] + ... + dp[i-m]`。

问题模型换成背包之后，`dp[0] = 1` 就变成必需的起点了——同样叫 `dp[0]`，定义不同，取值必要性也跟着变。

## 746. 使用最小花费爬楼梯

[题目链接：746. 使用最小花费爬楼梯](https://leetcode.cn/problems/min-cost-climbing-stairs/)

题目描述：`cost[i]` 是从第 `i` 阶向上爬要支付的费用，付完可以爬 1 或 2 阶；可以从下标 `0` 或 `1` 开始爬，求到达楼顶的最低花费。

简单来讲，这里求的不再是方法数，而是最小代价：

- `cost[i]` 是站在第 `i` 阶决定往上跳时才付的钱。
- 下标 `0` 到 `len(cost) - 1` 是楼梯，下标 `len(cost)` 是楼顶。
- 直接从 `0` 或 `1` 起步不花钱。

### 五步梳理

- `dp[i]` 定义：到达第 `i` 阶楼梯时的累计最小费用，所以数组长度开到 `len(cost) + 1`，答案是 `dp[len(cost)]`。
- 递推公式：从 `i-1` 阶跳 1 步过来总花费是 `dp[i-1] + cost[i-1]`，从 `i-2` 阶跳 2 步过来是 `dp[i-2] + cost[i-2]`，取小的：`dp[i] = min(dp[i-1] + cost[i-1], dp[i-2] + cost[i-2])`。
- 初始化：`dp[0] = 0`，`dp[1] = 0`（起点不收费）。

```go
func minCostClimbingStairs(cost []int) int {
	dp := make([]int, len(cost)+1)
	dp[0], dp[1] = 0, 0

	for i := 2; i <= len(cost); i++ {
		dp[i] = min(dp[i-2]+cost[i-2], dp[i-1]+cost[i-1])
	}

	return dp[len(cost)]
}
```

### 手算举例

以 `cost = [10, 15, 20]` 为例：

1. 初始 `dp = [0, 0, ?, ?]`。
2. `i = 2`：`dp[2] = min(0+10, 0+15) = 10`。
3. `i = 3`：`dp[3] = min(0+15, 10+20) = 15`。
4. 返回 `dp[3] = 15`（从第 1 阶开始不花钱，付 `cost[1] = 15` 直接跨两步到顶）。

## 62. 不同路径

[题目链接：62. 不同路径](https://leetcode.cn/problems/unique-paths/)

题目描述：机器人位于 `m x n` 网格左上角，每次只能向下或向右走一步，求走到右下角的不同路径数。

### 思路

- `dp[i][j]` 定义：从 `(0, 0)` 走到 `(i, j)` 的不同路径总数，目标求 `dp[m-1][n-1]`。
- 递推公式：只能从上面 `(i-1, j)` 向下走，或从左边 `(i, j-1)` 向右走，所以 `dp[i][j] = dp[i-1][j] + dp[i][j-1]`。
- 初始化：
  - 起点 `dp[0][0] = 1`。
  - 第一行 `dp[0][j]` 只能一路向右走，全是 `1`。
  - 第一列 `dp[i][0]` 只能一路向下走，全是 `1`。

```go
func uniquePaths(m int, n int) int {
	dp := make([][]int, m)
	for i := range dp {
		dp[i] = make([]int, n)
	}

	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			if i == 0 && j == 0 {
				dp[i][j] = 1
			} else if i == 0 && j != 0 {
				dp[i][j] = dp[i][j-1] // 实际就是 1
			} else if i != 0 && j == 0 {
				dp[i][j] = dp[i-1][j] // 实际就是 1
			} else {
				dp[i][j] = dp[i][j-1] + dp[i-1][j]
			}
		}
	}

	return dp[m-1][n-1]
}
```

也可以先用循环把第一行和第一列单独初始化成 `1`，再从 `(1, 1)` 开始填内部格子，循环里少一堆 `if/else`，效果一样。

## 63. 不同路径 II

[题目链接：63. 不同路径 II](https://leetcode.cn/problems/unique-paths-ii/)

题目描述：和上题一样，但网格里有障碍物（`1` 表示障碍物，`0` 表示空地），路径不能经过障碍物，求到达右下角的路径数。

### 思路

- `dp[i][j]` 定义：不碰障碍物从 `(0, 0)` 走到 `(i, j)` 的路径数。
- 递推公式：
  - 如果 `obstacleGrid[i][j] == 1`，`dp[i][j] = 0`。
  - 如果 `obstacleGrid[i][j] == 0`，`dp[i][j] = dp[i-1][j] + dp[i][j-1]`。（原笔记正文里笔误写成两个 `dp[i-1][j]`，这里修正）
- 初始化要注意的点：
  - 起点就是障碍物（`obstacleGrid[0][0] == 1`）时直接返回 `0`，一步都走不动。
  - 第一行和第一列一旦某格出现障碍物变成 `0`，它右边（或下边）的格子因为只靠前一个格子传递，也会跟着全变成 `0`。

```go
func uniquePathsWithObstacles(obstacleGrid [][]int) int {
	// 起点就是障碍物，直接剪枝返回 0
	if obstacleGrid[0][0] == 1 {
		return 0
	}

	m, n := len(obstacleGrid), len(obstacleGrid[0])
	dp := make([][]int, m)
	for i := range dp {
		dp[i] = make([]int, n)
	}

	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			// 只在空地时计算路径数；障碍物保持 Go 切片默认值 0
			if obstacleGrid[i][j] == 0 {
				if i == 0 && j == 0 {
					dp[i][j] = 1
				} else if i == 0 {
					dp[i][j] = dp[i][j-1]
				} else if j == 0 {
					dp[i][j] = dp[i-1][j]
				} else {
					dp[i][j] = dp[i][j-1] + dp[i-1][j]
				}
			}
		}
	}

	return dp[m-1][n-1]
}
```

这里直接利用了 Go 里 `int` 切片默认值是 `0` 的特性，遇到障碍物什么都不用做，天然就是 `0`。

## 343. 整数拆分

[题目链接：343. 整数拆分](https://leetcode.cn/problems/integer-break/)

题目描述：给定正整数 `n`（`2 <= n <= 58`），拆成 `k >= 2` 个正整数的和，求这些整数的最大乘积。

- 示例 1：`n = 2` 输出 `1`（`2 = 1 + 1`）。
- 示例 2：`n = 10` 输出 `36`（`10 = 3 + 3 + 4`）。

### 思路

- `dp[i]` 定义：将正整数 `i` 拆成至少两个正整数之和后能得到的最大乘积。
- 递推公式：对 `i` 枚举第一刀切出来的 `j`（`1 <= j < i`），把 `i` 分成 `j` 和 `i - j`。对于剩下的 `i - j`，有两种选择：
  1. 不再拆了，乘积为 `j * (i - j)`。
  2. 继续拆，直接复用算好的 `dp[i - j]`，乘积为 `j * dp[i - j]`。
- 对所有 `j` 取最大值：`dp[i] = max(dp[i], max(j*(i-j), j*dp[i-j]))`。

```go
package main

import "fmt"

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}

func integerBreak(n int) int {
	dp := make([]int, n+1)

	for i := 2; i <= n; i++ {
		for j := 1; j < i; j++ {
			dp[i] = max(dp[i], max(j*(i-j), j*dp[i-j]))
		}
	}
	return dp[n]
}

func main() {
	fmt.Println(integerBreak(10)) // 输出: 36
}
```

外层 `for i` 保证算 `dp[i]` 时所有更小的 `dp[i-j]` 都已经算完；内层 `for j` 枚举所有第一刀切法不漏解。

这题的关键就是想清楚：状态转移时，子问题是「继续拆」还是「当成整体不拆」。

## 96. 不同的二叉搜索树

[题目链接：96. 不同的二叉搜索树](https://leetcode.cn/problems/unique-binary-search-trees/)

题目描述：给定整数 `n`，求由 `n` 个节点（值从 `1` 到 `n` 互不相同）能构成多少种不同的二叉搜索树（BST）。

### 思路

从 `1..n` 里挑一个数 `j` 当根节点：

- 比 `j` 小的 `1..j-1`（共 `j-1` 个）必须去左子树。
- 比 `j` 大的 `j+1..n`（共 `n-j` 个）必须去右子树。

问题被分成两个独立的子问题，左右子树形态数相乘再对所有根节点累加即可（卡特兰数）。

- `dp[i]` 定义：用 `i` 个连续不同的节点能构成的不同 BST 数量。
- Base case：
  - `dp[0] = 1`（0 个节点构成一棵空树，算 1 种形态，不然乘法全是 0）。
  - `dp[1] = 1`。
- 递推公式：`dp[i] = Σ(dp[j-1] * dp[i-j])`（`j` 从 `1` 到 `i`）。
  - 换个写法把 `j` 定义为左子树节点数（从 `0` 到 `i-1`），右子树就有 `i - 1 - j` 个节点，公式等价写成 `dp[i] += dp[j] * dp[i-1-j]`。

```go
/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func numTrees(n int) int {
	dp := make([]int, n+1)
	dp[0] = 1 // 空树是一种情况

	for i := 1; i <= n; i++ {
		// j 代表左子树节点数 (0..i-1)，右子树节点数为 i-1-j
		for j := 0; j < i; j++ {
			dp[i] += dp[j] * dp[i-1-j]
		}
	}

	return dp[n]
}
```

## 0-1 背包理论

问题：一堆物品各有重量和价值，背包容量有限，每种物品要么不选要么只选一件（0 或 1），求最大总价值。

### 二维 DP

- `dp[i][j]` 定义：从下标 `0..i` 的物品里任选，放进容量为 `j` 的背包能拿到的最大总价值。
- 递推公式：对第 `i` 件物品有两种选择：
  1. 不放：`dp[i-1][j]`。
  2. 放（前提 `j >= weights[i]`）：`dp[i-1][j-weights[i]] + values[i]`。
  - 取较大值：`dp[i][j] = max(dp[i-1][j], dp[i-1][j-weights[i]] + values[i])`。

二维 DP 里计算第 `i` 行时参考的都是上一行 `i-1`，所以内层 `j` 正序、倒序遍历结果都一样。

### 一维 DP（滚动数组优化）

计算第 `i` 行只依赖第 `i-1` 行，压成一维数组 `dp[j]` 滚动更新。

这里容易写错的地方是：**内层遍历容量 `j` 必须倒序**。

- 如果正序遍历，算 `dp[j]` 时用到的 `dp[j - weights[i]]` 可能已经被当前这一轮 `i` 更新过了，相当于物品 `i` 被重复放了多次，变成了完全背包。
- 倒序遍历 `for j := N; j >= weights[i]; j--`，算 `dp[j]` 时 `dp[j - weights[i]]` 还是上一轮 `i-1` 留下的旧值，严格保证每件物品最多只用一次。

### 为什么最后一轮不能剪枝只算 `dp[N]`

之前想过：既然只要 `dp[N]`，前面每一轮是不是也要全算、最后一层能不能剪掉中间的 `dp[N-1]`、`dp[N-2]`……

答案是不能乱剪。

动规依赖最优子结构，`dp[N]` 要靠 `dp[N-k]`，后者又靠更小的状态，这是一条连着的链。

内层循环的任务不是只填出一个格子，而是把整个 `dp` 数组从 `i-1` 完整推进到 `i`；随意漏算某个中间状态，依赖它的更大容量解就会出错。

### Go 实现

```go
package main

import "fmt"

func solve() int {
	var M, N int
	fmt.Scan(&M, &N)

	weights := make([]int, M)
	values := make([]int, M)
	dp := make([]int, N+1)

	for i := 0; i < M; i++ {
		fmt.Scan(&weights[i])
	}
	for i := 0; i < M; i++ {
		fmt.Scan(&values[i])
	}

	for i := 0; i < M; i++ {
		// 倒序遍历背包容量，保证 0-1 背包性质
		for j := N; j >= weights[i]; j-- {
			dp[j] = max(dp[j], dp[j-weights[i]]+values[i])
		}
	}

	return dp[N]
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}

func main() {
	maxValue := solve()
	fmt.Println(maxValue)
}
```

### 416. 分割等和子集

[题目链接：416. 分割等和子集](https://leetcode.cn/problems/partition-equal-subset-sum/)

题目描述：只包含正整数的非空数组 `nums`，判断是否能分成元素和相等的两个子集。

#### 转化成 0-1 背包

1. 总和 `sum` 如果是奇数，直接返回 `false`。
2. 否则目标就是 `target = sum / 2`。
3. 问能不能从 `nums` 里挑出一些数，和恰好等于 `target`。

套背包模型：

- 背包容量 `N = sum / 2`。
- 物品：`nums` 中的每个数。
- 重量和价值都等于 `nums[i]`。
- `dp[j]`：容量为 `j` 的背包能装下的最大和。
- 递推公式：`dp[j] = max(dp[j], dp[j-nums[i]] + nums[i])`。
- 最后看 `dp[N] == N`：凑出的最大和刚好等于 `N` 就说明装满了。

```go
func canPartition(nums []int) bool {
	sum := 0
	for _, num := range nums {
		sum += num
	}
	if sum%2 == 1 {
		return false
	}
	N := sum / 2
	dp := make([]int, N+1)

	for i := 0; i < len(nums); i++ {
		for j := N; j >= nums[i]; j-- {
			dp[j] = max(dp[j], dp[j-nums[i]]+nums[i])
		}
	}

	return dp[N] == N
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}
```

这题演示了 0-1 背包除了求最大价值，也能用来判断「能否恰好凑出某个目标值」。

### 1049. 最后一块石头的重量 II

[题目链接：1049. 最后一块石头的重量 II](https://leetcode.cn/problems/last-stone-weight-ii/)

题目描述：每次任选两块石头 `x`、`y`（`x <= y`）碰撞，相等全碎，不等剩 `y - x`，求最后最多剩一块石头时的最小可能重量（全碎返回 `0`）。

#### 转化思路

碰撞剩 `y - x`，本质就是给每块石头前面加 `+` 或 `-` 号后求总和再取绝对值。

例如 `[2, 7, 4, 1, 8]`：

- `(8 - 7) - (4 - 2) - 1 = -2` -> 结果 2
- `8 - (7 - 4) - (2 - 1) = 4` -> 结果 4

也就是把石头尽量分成重量接近的两堆，让差值最小。

- 算出总重量 `stoneSum`。
- 背包容量 `N = stoneSum / 2`。
- 物品重量和价值都是 `stones[i]`。
- `dp[j]`：容量 `j` 能装下的最大石头重量。
- 递推式：`dp[j] = max(dp[j], dp[j-stones[i]] + stones[i])`。
- 最后一堆重量是 `dp[N]`，另一堆是 `stoneSum - dp[N]`，差值就是 `stoneSum - 2*dp[N]`。

```go
func lastStoneWeightII(stones []int) int {
	stoneSum := 0
	for _, stone := range stones {
		stoneSum += stone
	}

	N := stoneSum / 2
	dp := make([]int, N+1)

	for i := 0; i < len(stones); i++ {
		for j := N; j >= stones[i]; j-- {
			dp[j] = max(dp[j], dp[j-stones[i]]+stones[i])
		}
	}

	return stoneSum - 2*dp[N]
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}
```

### 494. 目标和

[题目链接：494. 目标和](https://leetcode.cn/problems/target-sum/)

题目描述：给数组 `nums` 每个数前面加 `+` 或 `-`，求结果等于 `target` 的表达式个数。

#### 数学转化

设加 `+` 号的那堆和为 `P`，加 `-` 号的那堆和为 `N`（这里指绝对值之和）：

- `sum(P) - sum(N) = target`
- `sum(P) + sum(N) = totalSum`

两式相加得 `2 * sum(P) = target + totalSum`，所以 `sum(P) = (target + totalSum) / 2`。

问题变成：从 `nums` 里挑子集，让元素和恰好等于 `W = (target + totalSum) / 2`，求有多少种选法（恰好装满 0-1 背包的方法数）。

两个剪枝：`abs(target) > sum` 或者 `(sum + target) % 2 == 1` 时无解，直接返回 `0`。

#### 解法一：回溯法

每个数选 `+` 或 `-`，构成深度为 `n` 的二叉树。因为 Go 的 `int` 是值传递，每层递归返回后 `currentSum` 自动恢复，不用显式撤销。

```go
func findTargetSumWays_DFS(nums []int, target int) int {
	count := 0
	backtrackHelper(nums, target, 0, 0, &count)
	return count
}

func backtrackHelper(nums []int, target int, index int, currentSum int, count *int) {
	if index == len(nums) {
		if currentSum == target {
			*count++
		}
		return
	}
	backtrackHelper(nums, target, index+1, currentSum+nums[index], count)
	backtrackHelper(nums, target, index+1, currentSum-nums[index], count)
}
```

时间复杂度 `O(2^n)`，数据大一点就超时。

#### 解法二：二维 DP

- `dp[i][j]` 定义：前 `i` 个物品凑成和为 `j` 的方法数。
- 递推式：`dp[i][j] = dp[i-1][j] + dp[i-1][j-nums[i-1]]`（不选 + 选）。
- 容易写错的地方是 `nums` 里含 `0` 时的初始化：如果 `nums[0] == 0`，从 0 开始计下标时 `dp[0][0]` 应该是 `2`（`+0` 和 `-0`），而不是 `1`；把下标整体错开一位、`dp[0][0] = 1` 表示前 0 个物品凑出 0 有 1 种，再从 `j = 0` 开始循环就不会漏。

```go
func findTargetSumWays_2D_DP(nums []int, target int) int {
	// 省略 sum 和 N 的计算与剪枝
	N := (sum + target) / 2
	dp := make([][]int, len(nums)+1)
	for i := range dp {
		dp[i] = make([]int, N+1)
	}
	dp[0][0] = 1

	for i := 1; i <= len(nums); i++ {
		num := nums[i-1]
		for j := 0; j <= N; j++ {
			dp[i][j] = dp[i-1][j] // 不选 num
			if j >= num {
				dp[i][j] += dp[i-1][j-num] // 选 num
			}
		}
	}
	return dp[len(nums)][N]
}
```

#### 解法三：一维 DP（最终版）

- `dp[j]`：凑成和为 `j` 的方法数。
- 初始化：`dp[0] = 1`（什么都不选）。
- 递推式：`dp[j] += dp[j-num]`。
- 内层倒序遍历 `for j := N; j >= num; j--`：保证用到的是上一轮状态。
- 当 `num == 0` 时，`dp[j] += dp[j-0]` 会直接让当前方法数翻倍，不用额外特判。

```go
func findTargetSumWays(nums []int, target int) int {
	sum := 0
	for _, num := range nums {
		sum += num
	}

	if abs(target) > sum || (sum+target)%2 == 1 {
		return 0
	}

	N := (sum + target) / 2
	dp := make([]int, N+1)
	dp[0] = 1

	for _, num := range nums {
		for j := N; j >= num; j-- {
			dp[j] += dp[j-num]
		}
	}
	return dp[N]
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

#### 三种解法对比

| 解法 | 时间复杂度 | 空间复杂度 | 特点 |
| :--- | :--- | :--- | :--- |
| 回溯法 | `O(2^n)` | `O(n)` | 直观，但容易超时 |
| 二维 DP | `O(n * N)` | `O(n * N)` | 推导清晰，但空间大、初始化容易写错 |
| 一维 DP | `O(n * N)` | `O(N)` | 空间省，天然兼容 `num == 0` |

### 474. 一和零

[题目链接：474. 一和零](https://leetcode.cn/problems/ones-and-zeroes/)

题目描述：字符串数组 `strs` 只含 `0` 和 `1`，找最大子集长度，要求子集里最多有 `m` 个 `0` 和 `n` 个 `1`。

#### 思路

字符串本身长啥样不重要，只看它消耗多少个 `0` 和 `1`：

- `"10"` -> `(1 个 0, 1 个 1)`
- `"0001"` -> `(3 个 0, 1 个 1)`
- `"1"` -> `(0 个 0, 1 个 1)`

这就是**多维费用 0-1 背包**（二维背包）：

- 背包有两个容量限制：`m`（`0` 的上限）和 `n`（`1` 的上限），所以 `dp` 开二维。
- 每个物品价值都是 `1`（装一个字符串长度加 1）。
- `dp[i][j]` 定义：最多用 `i` 个 `0` 和 `j` 个 `1` 时能装下的最大子集长度。
- 递推式：`dp[i][j] = max(dp[i][j], dp[i-num0][j-num1] + 1)`。

未优化前是三维 `dp[k][i][j]`；省掉物品那一维后，**两个容量维度都要倒序遍历**，避免同一个字符串在当前轮被重复计算。

```go
func findMaxForm(strs []string, m int, n int) int {
	dp := make([][]int, m+1)
	for i := range dp {
		dp[i] = make([]int, n+1)
	}

	for _, str := range strs {
		num0, num1 := getNum(str)

		// 两个容量维度都必须倒序遍历
		for i := m; i >= num0; i-- {
			for j := n; j >= num1; j-- {
				dp[i][j] = max(dp[i][j], dp[i-num0][j-num1]+1)
			}
		}
	}

	return dp[m][n]
}

func getNum(str string) (int, int) {
	num0, num1 := 0, 0
	for _, s := range str {
		if s == '0' {
			num0++
		} else if s == '1' {
			num1++
		}
	}
	return num0, num1
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}
```

## 完全背包理论

`N` 种物品，容量 `V` 的背包，每件物品重量 `weight[i]`、价值 `value[i]`。

和 0-1 背包的唯一区别：

- **0-1 背包**：每种物品只有 1 件，选或不选。
- **完全背包**：每种物品有无限件，可以选 0、1、2……任意多件，只要不超过容量。

### 二维 DP

- `dp[i][j]` 定义：从前 `i` 种物品中任选，放入容量为 `j` 的背包能拿到的最大价值。
- 转移分两种情况：
  1. 不放第 `i` 件：`dp[i-1][j]`。
  2. 放第 `i` 件（`j >= weight[i]`）：因为放完还能继续选第 `i` 件，所以依赖的是**本行 `dp[i]`** 而不是 `dp[i-1]`，即 `dp[i][j-weight[i]] + value[i]`。

$$
dp[i][j] = \max(dp[i-1][j],\ dp[i][j - \text{weight}[i]] + \text{value}[i])
$$

```go
package main

import "fmt"

func completeKnapsack2D(weights []int, values []int, capacity int) int {
	numItems := len(weights)
	dp := make([][]int, numItems+1)
	for i := range dp {
		dp[i] = make([]int, capacity+1)
	}

	for i := 1; i <= numItems; i++ {
		weight := weights[i-1]
		value := values[i-1]

		for j := 1; j <= capacity; j++ {
			dp[i][j] = dp[i-1][j]
			if j >= weight {
				dp[i][j] = max(dp[i][j], dp[i][j-weight]+value)
			}
		}
	}

	return dp[numItems][capacity]
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}

func main() {
	weights := []int{1, 3, 4}
	values := []int{15, 20, 30}
	capacity := 4

	maxValue := completeKnapsack2D(weights, values, capacity)
	fmt.Printf("使用二维数组解决完全背包问题，最大价值是：%d\n", maxValue) // 输出: 60 (4 个物品 1)
}
```

### 一维 DP（空间优化）

二维版本算 `dp[i]` 只用到 `dp[i-1]` 和 `dp[i]` 自己，所以能压成一维 `dp[j]`。

关键区别在内层循环方向：

- **0-1 背包**：内层**倒序**，保证用到的 `dp[j-weight]` 还是上一轮旧值。
- **完全背包**：内层**正序**，用到的 `dp[j-weight]` 已经是本轮更新过的值，相当于物品 `i` 可以继续放。

```go
package main

import "fmt"

func completeKnapsack1D(weights []int, values []int, capacity int) int {
	numItems := len(weights)
	dp := make([]int, capacity+1)

	for i := 0; i < numItems; i++ {
		weight := weights[i]
		value := values[i]

		// 内层正序遍历
		for j := weight; j <= capacity; j++ {
			dp[j] = max(dp[j], dp[j-weight]+value)
		}
	}

	return dp[capacity]
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}

func main() {
	weights := []int{1, 3, 4}
	values := []int{15, 20, 30}
	capacity := 4

	maxValue := completeKnapsack1D(weights, values, capacity)
	fmt.Printf("使用一维数组解决完全背包问题，最大价值是：%d\n", maxValue) // 输出: 60 (4 个物品 1)
}
```

### 遍历顺序小结

- 一维 0-1 背包：必须外层物品、内层背包倒序（如果外层背包、内层物品，容易算错）。
- 一维完全背包（外层物品、内层背包）：内层必须正序。（如果是纯粹求最大价值，完全背包两层顺序互换也能算对；一旦变成组合数/排列数，两层顺序就决定了结果，下面几题会展开说。）

| 特性 | 二维 DP | 一维 DP（空间优化） |
| :--- | :--- | :--- |
| 状态定义 | `dp[i][j]`：前 `i` 种物品、容量 `j` 的最大价值 | `dp[j]`：容量 `j` 的最大价值 |
| 状态转移 | `dp[i][j] = max(dp[i-1][j], dp[i][j-w[i]]+v[i])` | `dp[j] = max(dp[j], dp[j-w[i]]+v[i])` |
| 遍历顺序 | 外层物品，内层背包（正序） | 外层物品，内层背包（正序） |
| 空间复杂度 | `O(N*V)` | `O(V)` |
| 时间复杂度 | `O(N*V)` | `O(N*V)` |

### 518. 零钱兑换 II

[题目链接：518. 零钱兑换 II](https://leetcode.cn/problems/coin-change-ii/)

题目描述：给定不同面额的硬币 `coins`（每种无限）和总金额 `amount`，求凑成总金额的**组合数**。

套完全背包：物品是 `coins`，容量是 `amount`，目标是装满背包的方法总数。

#### 写的时候踩过的坑

一开始尝试套二维框架：

```go
func change(amount int, coins []int) int {
	dp := make([][]int, len(coins)+1)
	for i := range dp {
		dp[i] = make([]int, amount+1)
	}

	for i := 1; i <= len(coins); i++ {
		weight := coins[i-1]
		for j := 1; j <= amount; j++ {
			dp[i][j] = dp[i-1][j]
			if j >= weight {
				// 错在这里：直接覆盖了 dp[i-1][j]，还错误地 +1
				dp[i][j] = dp[i][j-weight] + value // value 被设为 1
			}
		}
	}
	return dp[len(coins)][amount]
}
```

两个错：

1. 直接用 `=` 覆盖掉了不用第 `i` 种硬币的 `dp[i-1][j]`，正确应该是累加：`不用` + `用`。
2. `dp[i][j-weight]` 本身已经是组合数了，不能再 `+1`（`+1` 是求最少硬币数那种场景）。

还有个容易混淆的点：二维式子 `dp[i][j] = dp[i-1][j] + dp[i][j-weight]` 里虽然有 `dp[i-1][j]`（不选当前硬币），但选当前硬币那一项是 `dp[i][j-weight]`（本层），这就是完全背包和 0-1 背包的区别，压成一维后刚好变成 `dp[j] += dp[j-coin]`。

#### 解法一：二维 DP

- 初始化：`dp[i][0] = 1`（凑成金额 0 有 1 种方法：什么都不选）。
- 递推式：`dp[i][j] = dp[i-1][j] + dp[i][j-coins[i-1]]`。

```go
func change2D(amount int, coins []int) int {
	n := len(coins)
	dp := make([][]int, n+1)
	for i := range dp {
		dp[i] = make([]int, amount+1)
	}

	for i := 0; i <= n; i++ {
		dp[i][0] = 1
	}

	for i := 1; i <= n; i++ {
		coin := coins[i-1]
		for j := 1; j <= amount; j++ {
			dp[i][j] = dp[i-1][j]
			if j >= coin {
				dp[i][j] += dp[i][j-coin]
			}
		}
	}
	return dp[n][amount]
}
```

#### 解法二：一维 DP（优化版）

- 空间从 `O(N*M)` 压到 `O(M)`。
- 外层遍历硬币（物品），内层金额（背包）**正序**遍历。

```go
func change(amount int, coins []int) int {
	dp := make([]int, amount+1)
	dp[0] = 1

	for _, coin := range coins {
		for j := coin; j <= amount; j++ {
			dp[j] += dp[j-coin]
		}
	}

	return dp[amount]
}
```

### 377. 组合总和 Ⅳ

[题目链接：377. 组合总和 Ⅳ](https://leetcode.cn/problems/combination-sum-iv/)

这题名字叫「组合」，实际求的是**排列**：

- 组合：顺序不重要，`{1, 2}` 和 `{2, 1}` 算同一种。
- 排列：顺序重要，`{1, 2}` 和 `{2, 1}` 算两种。

#### 递推模型

- `dp[j]` 定义：凑成总和 `j` 的排列数。
- 初始化：`dp[0] = 1`（什么都不选，所有递推的起点）。
- 递推式：

$$
dp[j] = \sum_{i=0}^{\text{len(nums)}-1} dp[j - \text{nums}[i]]
$$

#### 为什么循环顺序决定「组合」还是「排列」

1. **求组合 -> 先物品，后背包**（`for num in nums: for j in 1..target:`）：
   - 物品轮流登场，顺序固定。假设硬币 `[1, 2, 5]`：
   - 硬币 `1` 先跑完所有 `dp[1..5]`，然后离场。
   - 硬币 `2` 只能在 `1` 的结果上继续加（例如 `dp[3]` 里从 `dp[1]` 得到 `{1, 2}`），它永远不可能出现在 `1` 前面，所以算不出 `{2, 1}`。
2. **求排列 -> 先背包，后物品**（`for j in 1..target: for num in nums:`）：
   - 按容量从小到大算，每个容量 `j` 都能平等看所有硬币：
   - `j = 1`：只能从 `dp[0]` 加 `1` 得到 `{1}`。
   - `j = 2`：问 `1` 得 `{1, 1}`；问 `2` 得 `{2}`。
   - `j = 3`：问 `1` 在 `j=2` 的结果后加 `1` 得 `{1, 1, 1}`、`{2, 1}`；问 `2` 在 `j=1` 后加 `2` 得 `{1, 2}`；问 `5` 放不下跳过。
   - `{2, 1}` 和 `{1, 2}` 都在 `j = 3` 这一轮被自然算进去了。

```go
func combinationSum4(nums []int, target int) int {
	dp := make([]int, target+1)
	dp[0] = 1

	// 外层背包容量，内层物品
	for j := 1; j <= target; j++ {
		for _, num := range nums {
			if j >= num {
				dp[j] += dp[j-num]
			}
		}
	}

	return dp[target]
}
```

### 卡码网 57. 爬楼梯（进阶版）

[题目链接：卡码网 57. 爬楼梯](https://kamacoder.com/problempage.php?pid=1067)

对比两版：

- LC 70（经典版）：每次爬 `1` 或 `2` 阶，是 `m = 2` 的特例，`dp[i] = dp[i-1] + dp[i-2]`。
- 卡码网 57（进阶版）：每次最多爬 `m` 阶（`1, 2, ..., m`），`dp[i] = dp[i-1] + dp[i-2] + ... + dp[i-m]`。

模型就是完全背包：背包容量是楼梯总阶数 `n`，物品是步数 `{1, 2, ..., m}`，求装满的方法数。

而且是**排列**问题（先走 1 再走 2 和先走 2 再走 1 是两条不同的路径），所以必须**先背包，后物品**。

```go
package main

import "fmt"

func solve() {
	var n, m int
	fmt.Scanln(&n, &m)

	dp := make([]int, n+1)
	dp[0] = 1

	// 外层背包（阶数），内层物品（步数 1..m）
	for j := 1; j <= n; j++ {
		for i := 1; i <= m; i++ {
			if j >= i {
				dp[j] += dp[j-i]
			}
		}
	}

	fmt.Println(dp[n])
}

func main() {
	solve()
}
```

### 322. 零钱兑换

[题目链接：322. 零钱兑换](https://leetcode.cn/problems/coin-change/)

题目描述：硬币无限，总金额 `amount`，求凑满所需的**最少硬币数量**，凑不出返回 `-1`。

#### 最初写错的版本与复盘

```go
// 错误版本
func coinChange(coins []int, amount int) int {
	dp := make([]int, amount+1)
	for _, coin := range coins {
		for j := coin; j <= amount; j++ {
			if j == coin {
				dp[coin] = 1
			}
			dp[j] = dp[j-coin] + 1
		}
	}
	return dp[amount]
}
```

三个问题：

1. `if j == coin { dp[coin] = 1 }` 多余了：在 `dp[0] = 0` 下，通用式子 `dp[coin] = dp[0] + 1 = 1` 本来就包含它。
2. 直接赋值覆盖 `dp[j] = dp[j-coin] + 1`：后遍历到的硬币会覆盖前面更好的解，结果依赖输入顺序。例如 `amount = 6, coins = [1, 3, 4]`，先用 `{3, 3}` 凑出的 2 枚会被后来的方案覆盖错。
3. 初始化全 `0` 无法区分「需要 0 枚」和「凑不出来」（如 `coins = [2], amount = 3` 没法返回 `-1`）。

#### 正确做法

两处改动：

1. 用哨兵值 `infinity = amount + 1` 初始化 `dp[1..amount]`，标记「暂不可达」；`dp[0] = 0`。
2. 转移时比较取最小值：`if dp[j-coin] != infinity { dp[j] = min(dp[j], dp[j-coin]+1) }`。

求最值时，先遍历物品还是先遍历背包都可以。

```go
func coinChange(coins []int, amount int) int {
	infinity := amount + 1
	dp := make([]int, amount+1)

	for i := 1; i <= amount; i++ {
		dp[i] = infinity
	}
	dp[0] = 0

	for _, coin := range coins {
		for j := coin; j <= amount; j++ {
			if dp[j-coin] != infinity {
				dp[j] = min(dp[j], dp[j-coin]+1)
			}
		}
	}

	if dp[amount] == infinity {
		return -1
	}
	return dp[amount]
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}
```

### 279. 完全平方数

[题目链接：279. 完全平方数](https://leetcode.cn/problems/perfect-squares/)

换了壳的「零钱兑换」：

| 零钱兑换 | 完全平方数 |
| :--- | :--- |
| 总金额 `amount` | 目标整数 `n` |
| 硬币列表 `coins` | 完全平方数列表 `{1, 4, 9, ...}` |
| 硬币无限 | 每个平方数无限 |
| 最少硬币数 | 最少完全平方数个数 |

- `dp[j]`：和为 `j` 的完全平方数最少数量。
- 哨兵值：`dp[1..n]` 初始化为 `n + 1`，`dp[0] = 0`。
- 递推式：`dp[j] = min(dp[j], dp[j-num] + 1)`。

```go
func getNums(n int) []int {
	nums := []int{}
	for num := 1; num*num <= n; num++ {
		nums = append(nums, num*num)
	}
	return nums
}

func numSquares(n int) int {
	nums := getNums(n)
	dp := make([]int, n+1)

	for i := 1; i <= n; i++ {
		dp[i] = n + 1
	}

	for _, num := range nums {
		for j := num; j <= n; j++ {
			dp[j] = min(dp[j], dp[j-num]+1)
		}
	}

	return dp[n]
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}
```

### 139. 单词拆分

[题目链接：139. 单词拆分](https://leetcode.cn/problems/word-break/)

题目描述：给定字符串 `s` 和字典 `wordDict`（单词可重复使用），问 `s` 能不能被字典里的单词拼出来。

这是求「存在性」（布尔值）的完全背包。

#### 为什么必须「先背包，后物品」

- **先背包，后物品（正确）**：按长度 `i` 从小到大算 `dp[i]`，算 `dp[i]` 时所有更短的 `dp[j]`（`j < i`）都已经确定好了，不会漏掉依赖。
- **先物品，后背包（错误）**：举个反例 `s = "applepenapple"`，`wordDict = ["apple", "pen"]`：

```cpp
// 错误示例：先物品，后背包
for (string& word : wordDict) {
	for (int i = word.size(); i <= s.size(); i++) {
		// ...
	}
}
```

1. `"apple"` 先登场：把 `dp[5]` 标成 `true`；查到 `i = 13` 时需要 `dp[8]`，但 `"pen"` 还没出场，`dp[8]` 还是 `false`，所以 `dp[13]` 没法更新，`"apple"` 下班了。
2. `"pen"` 再登场：看到 `dp[5] == true`，把 `dp[8]` 标成 `true`，然后下班。
3. 结束时 `dp[13]` 还是 `false`，错判。

原因：当状态转移需要**不同物品协作凑出中间状态**时（`dp[13]` 靠 `dp[8]`，`dp[8]` 靠 `dp[5]`），「先物品，后背包」会截断信息传递。

不能笼统记成「布尔题遍历顺序无所谓」，碰到这种链式依赖还是老老实实「先背包，后物品」。

```go
func wordBreak(s string, wordDict []string) bool {
	wordSet := make(map[string]bool)
	for _, word := range wordDict {
		wordSet[word] = true
	}

	dp := make([]bool, len(s)+1)
	dp[0] = true

	for i := 1; i <= len(s); i++ {
		for j := 0; j < i; j++ {
			if dp[j] {
				word := s[j:i]
				if wordSet[word] {
					dp[i] = true
					break
				}
			}
		}
	}

	return dp[len(s)]
}
```

### 多重背包（先跳）

> [!NOTE] 未完成
> 原文件 `20_多重背包(先跳).md` 为空（标注「先跳」），后续补齐。

## 打家劫舍系列

### 198. 打家劫舍

[题目链接：198. 打家劫舍](https://leetcode.cn/problems/house-robber/)

每间房子二选一（偷 / 不偷），不能偷相邻的两间。

- `dp[i]` 定义：前 `i` 间房子（`nums[0..i-1]`）能偷到的最高金额，答案是 `dp[len(nums)]`。
- 递推公式：
  - 不偷第 `i` 间：`dp[i-1]`。
  - 偷第 `i` 间：`nums[i-1] + dp[i-2]`。
  - `dp[i] = max(dp[i-1], nums[i-1] + dp[i-2])`。

#### 标准 DP 版

```go
func rob(nums []int) int {
	if len(nums) == 0 {
		return 0
	}
	dp := make([]int, len(nums)+1)
	dp[0] = 0
	dp[1] = nums[0]

	// dp[i+1] 对应公式里的 dp[i]
	for i := 1; i < len(nums); i++ {
		dp[i+1] = max(dp[i], nums[i]+dp[i-1])
	}

	return dp[len(nums)]
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}
```

注意判一下 `len(nums) == 0`，否则 `nums[0]` 会 panic。

#### 空间优化版（`O(1)`）

只依赖前两个状态 `dp[i-1]` 和 `dp[i-2]`，用两个变量滚动。

```go
func rob_optimized(nums []int) int {
	if len(nums) == 0 {
		return 0
	}
	if len(nums) == 1 {
		return nums[0]
	}

	pre, curr := 0, 0 // pre 代表 dp[i-2]，curr 代表 dp[i-1]
	for _, num := range nums {
		temp := max(curr, num+pre)
		pre = curr
		curr = temp
	}

	return curr
}
```

### 213. 打家劫舍 II

[题目链接：213. 打家劫舍 II](https://leetcode.cn/problems/house-robber-ii/)

房子围成一圈，第一间 `nums[0]` 和最后一间 `nums[len(nums)-1]` 相邻，不能同时偷。

官方提示直接点明了拆法：既然首尾不能同偷，那就分成两种情况分别按线性打家劫舍 I 算，再取较大值：

1. 不偷最后一间：范围 `nums[:len(nums)-1]`。
2. 不偷第一间：范围 `nums[1:]`。

#### 标准版

```go
func rob(nums []int) int {
	if len(nums) == 1 {
		return nums[0]
	}
	return max(rob1(nums[:len(nums)-1]), rob1(nums[1:]))
}

func rob1(nums []int) int {
	if len(nums) == 0 {
		return 0
	}
	if len(nums) == 1 {
		return nums[0]
	}

	dp := make([]int, len(nums)+1)
	dp[0] = 0
	dp[1] = nums[0]

	for i := 1; i < len(nums); i++ {
		dp[i+1] = max(dp[i], nums[i]+dp[i-1])
	}

	return dp[len(nums)]
}
```

#### `O(1)` 空间优化版

把 `rob1` 换成滚动变量版本 `robLinear` 就行。

```go
func rob(nums []int) int {
	if len(nums) == 0 {
		return 0
	}
	if len(nums) == 1 {
		return nums[0]
	}

	result1 := robLinear(nums[:len(nums)-1])
	result2 := robLinear(nums[1:])

	return max(result1, result2)
}

func robLinear(nums []int) int {
	pre, curr := 0, 0
	for _, num := range nums {
		temp := max(curr, num+pre)
		pre = curr
		curr = temp
	}
	return curr
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}
```

### 337. 打家劫舍 III

[题目链接：337. 打家劫舍 III](https://leetcode.cn/problems/house-robber-iii/)

房子变成二叉树，父子节点不能同时偷。

#### 走过的两条弯路

1. **层序遍历求和再套线性版**：错。它把「父子不能同时偷」错误地强化成了「相邻两层不能同时偷」，实际偷了根也可以去偷其他分支和子节点同层的节点。
2. **后序遍历序列化再套线性版**：错。线性序列里的「相邻」和树里的父子关系对不上。

结论：不能硬拍扁成一维，必须顺着树结构做树形 DP。

#### 树形 DP + 后序遍历

每个节点向上返回长度为 2 的切片 `result`：

- `result[0]`：不偷当前节点的最大金额（左右孩子各自自由选偷或不偷，取最大值相加）。
- `result[1]`：偷当前节点的最大金额（左右孩子都不能偷，即 `root.Val + left[0] + right[0]`）。

原代码带了 `memo` 做记忆化（其实树上后序遍历每个节点只会访问一次，没有重叠子问题，保留也无妨）。

```go
/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */

var memo map[*TreeNode][]int

func rob(root *TreeNode) int {
	memo = make(map[*TreeNode][]int)
	result := dfs(root)
	return max(result[0], result[1])
}

// result[0]：不偷 root；result[1]：偷 root
func dfs(root *TreeNode) []int {
	if root == nil {
		return []int{0, 0}
	}
	if result, ok := memo[root]; ok {
		return result
	}

	resultLeft := dfs(root.Left)
	resultRight := dfs(root.Right)

	valNotRob := max(resultLeft[0], resultLeft[1]) + max(resultRight[0], resultRight[1])
	valRob := root.Val + resultLeft[0] + resultRight[0]

	result := []int{valNotRob, valRob}
	memo[root] = result
	return result
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}
```

打家劫舍三题正好递进：I 是线性 DP + 滚动优化，II 是破圈拆成两个线性子问题，III 是树形 DP + 后序遍历传状态。

## 股票系列

核心都是记录每天结束时「持有股票」和「不持有股票」两种状态的最大现金，后面加交易次数、冷冻期、手续费都是在这个框架上扩展状态或改转移。

### 121. 买卖股票的最佳时机

[题目链接：121. 买卖股票的最佳时机](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock/)

规则：只能买卖一次，先买后卖。

#### 解法一：贪心

记录到今天为止见过的最低价 `low`，每天算今天卖能赚 `price - low`，更新最大利润。

```go
func maxProfit(prices []int) int {
	low := 10001
	result := 0

	for _, price := range prices {
		low = min(low, price)
		result = max(result, price-low)
	}

	return result
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}
```

时间 `O(N)`，空间 `O(1)`，这题最直接，但只适用于交易一次。

#### 解法二：标准二维 DP

- `dp[i][0]`：第 `i` 天结束时持有股票的最大现金。
  - `dp[i][0] = max(dp[i-1][0], -prices[i])`（只能买一次，所以买入就是 `-prices[i]`）。
- `dp[i][1]`：第 `i` 天结束时不持有股票的最大现金。
  - `dp[i][1] = max(dp[i-1][1], prices[i] + dp[i-1][0])`。

容易写错的地方是：算今天卖出时必须用昨天的 `dp[i-1][0]`，不能用 `dp[i][0]`（不能在同一天买又卖）。

```go
func maxProfit_DP(prices []int) int {
	if len(prices) == 0 {
		return 0
	}
	dp := make([][]int, len(prices))
	for i := range dp {
		dp[i] = make([]int, 2)
	}

	dp[0][0] = -prices[0]
	dp[0][1] = 0

	for i := 1; i < len(prices); i++ {
		dp[i][0] = max(dp[i-1][0], -prices[i])
		dp[i][1] = max(dp[i-1][1], prices[i]+dp[i-1][0])
	}

	return dp[len(prices)-1][1]
}
```

空间 `O(N)`，好处是框架通用，改改就能解后面全部股票题。

#### 解法三：空间优化 DP

用 `hav` 代表 `dp[i-1][0]`，`no` 代表 `dp[i-1][1]`，压到 `O(1)` 空间。

这里要注意更新顺序：必须**先算 `no`，再更新 `hav`**，不然算 `no` 时用的就是今天的 `hav` 了。

```go
func maxProfit_OptimizedDP(prices []int) int {
	if len(prices) == 0 {
		return 0
	}
	hav := -prices[0]
	no := 0

	for i := 1; i < len(prices); i++ {
		no = max(no, prices[i]+hav) // 先用旧的 hav 计算卖出
		hav = max(hav, -prices[i])  // 再更新持有
	}

	return no
}
```

### 122. 买卖股票的最佳时机 II

[题目链接：122. 买卖股票的最佳时机 II](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-ii/)

规则：可以无限次买卖。

#### 解法一：贪心

只要今天价格比昨天高，就把这段差价加上。

连续上涨的利润可以拆开：例如从 1 涨到 5，一次赚 `5 - 1 = 4`，和每天一买一卖累加完全相等。

```go
func maxProfit_Greedy(prices []int) int {
	result := 0
	for i := 1; i < len(prices); i++ {
		if prices[i] > prices[i-1] {
			result += prices[i] - prices[i-1]
		}
	}
	return result
}
```

#### 解法二：标准二维 DP

和 121 的唯一区别在 `dp[i][0]` 的买入项：

- 121 只能买一次：`-prices[i]`。
- 122 可以买多次，本金是昨天不持有股票的累计现金：`dp[i-1][1] - prices[i]`。

```go
func maxProfit(prices []int) int {
	if len(prices) == 0 {
		return 0
	}
	dp := make([][]int, len(prices))
	for i := range dp {
		dp[i] = make([]int, 2)
	}

	dp[0][0] = -prices[0]
	dp[0][1] = 0

	for i := 1; i < len(prices); i++ {
		dp[i][1] = max(dp[i-1][1], prices[i]+dp[i-1][0])
		dp[i][0] = max(dp[i-1][0], dp[i-1][1]-prices[i])
	}

	return dp[len(prices)-1][1]
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}
```

#### 解法三：空间优化 DP

需要先把旧的 `no` 存到 `noOld`，因为更新 `hav` 时还要用到它。

```go
func maxProfit_OptimizedDP(prices []int) int {
	if len(prices) == 0 {
		return 0
	}
	hav := -prices[0]
	no := 0

	for i := 1; i < len(prices); i++ {
		noOld := no
		no = max(no, prices[i]+hav)
		hav = max(hav, noOld-prices[i])
	}

	return no
}
```

### 123 & 188. 买卖股票的最佳时机 III & IV

- [题目链接：123. 买卖股票的最佳时机 III](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-iii/)（最多 2 次）
- [题目链接：188. 买卖股票的最佳时机 IV](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-iv/)（最多 `k` 次）

有了交易次数上限，光靠「持有 / 不持有」两个状态不够了，需要把「第几次买入 / 卖出」编进状态里。

#### 123 题（`k = 2`，共 `2*2 + 1 = 5` 个状态）

- `dp[i][0]`：无操作（始终 0）
- `dp[i][1]`：第一次买入后（持有）
- `dp[i][2]`：第一次卖出后（不持有）
- `dp[i][3]`：第二次买入后（持有）
- `dp[i][4]`：第二次卖出后（不持有）

转移链是严格单向的 `0 -> 1 -> 2 -> 3 -> 4`，第二次买入必须从第一次卖出转过来。

```go
func maxProfit(prices []int) int {
	if len(prices) == 0 {
		return 0
	}

	dp := make([][]int, len(prices))
	for i := range dp {
		dp[i] = make([]int, 5)
	}

	dp[0][1] = -prices[0]
	dp[0][3] = -prices[0]

	for i := 1; i < len(prices); i++ {
		dp[i][1] = max(dp[i-1][1], dp[i-1][0]-prices[i])
		dp[i][2] = max(dp[i-1][2], dp[i-1][1]+prices[i])
		dp[i][3] = max(dp[i-1][3], dp[i-1][2]-prices[i])
		dp[i][4] = max(dp[i-1][4], dp[i-1][3]+prices[i])
	}

	return dp[len(prices)-1][4]
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}
```

#### 188 题（通用 `k` 次，共 `2*k + 1` 个状态）

用下标 `j` 表示：

- `j == 0`：无操作。
- `j` 为奇数：第 `(j+1)/2` 次买入后持有，只能从 `dp[i-1][j-1]` 减去 `prices[i]` 转来。
- `j` 为偶数且 `> 0`：第 `j/2` 次卖出后不持有，只能从 `dp[i-1][j-1]` 加上 `prices[i]` 转来。

```go
func maxProfit(k int, prices []int) int {
	if len(prices) == 0 {
		return 0
	}
	dp := make([][]int, len(prices))
	for i := range dp {
		dp[i] = make([]int, 2*k+1)
	}

	for j := 1; j < 2*k; j += 2 {
		dp[0][j] = -prices[0]
	}

	for i := 1; i < len(prices); i++ {
		for j := 0; j <= 2*k; j++ {
			if j == 0 {
				dp[i][j] = dp[i-1][j]
			} else if j%2 == 1 {
				dp[i][j] = max(dp[i-1][j], dp[i-1][j-1]-prices[i])
			} else {
				dp[i][j] = max(dp[i-1][j], dp[i-1][j-1]+prices[i])
			}
		}
	}
	return dp[len(prices)-1][2*k]
}
```

### 309. 最佳买卖股票时机含冷冻期（先跳）

> [!NOTE] 未完成
> 单篇原文件 `27_股票冷静（先跳）.md` 为空（标注「先跳」），下面股票总结篇里已整理了 309 的状态转移和 Go 代码。

### 714. 买卖股票的最佳时机含手续费

[题目链接：714. 买卖股票的最佳时机含手续费](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-with-transaction-fee/)

规则：无限次交易，每次卖出扣 `fee`。

- `dp[i][0]`：第 `i` 天结束时持有股票的最大利润。
  - `dp[i][0] = max(dp[i-1][0], dp[i-1][1] - prices[i])`
- `dp[i][1]`：第 `i` 天结束时不持有股票的最大利润。
  - `dp[i][1] = max(dp[i-1][1], prices[i] + dp[i-1][0] - fee)`
- 初始化：`dp[0][0] = -prices[0]`，`dp[0][1] = 0`。
- 答案取最后一天不持有股票的状态 `dp[len(prices)-1][1]`（还拿着股票说明成本没变现）。

```go
func maxProfit(prices []int, fee int) int {
	dp := make([][]int, len(prices))
	for i := range dp {
		dp[i] = make([]int, 2)
	}

	dp[0][0] = -prices[0]
	// dp[0][1] 默认为 0

	for i := 1; i < len(prices); i++ {
		dp[i][0] = max(dp[i-1][0], dp[i-1][1]-prices[i])
		dp[i][1] = max(dp[i-1][1], prices[i]+dp[i-1][0]-fee)
	}

	return dp[len(prices)-1][1]
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}
```

同样因为只依赖第 `i-1` 天，空间可以压成两个变量 `O(1)`（和 122 一样记得先存旧的 `no`）。

### 股票系列总结

汇总 6 道题的对比和写法。

#### 1. [121. 买卖股票的最佳时机](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock/)（只能买卖 1 次）

```go
func maxProfit_121_greedy(prices []int) int {
	if len(prices) == 0 {
		return 0
	}
	minPrice := prices[0]
	maxProfit := 0
	for i := 1; i < len(prices); i++ {
		if prices[i] < minPrice {
			minPrice = prices[i]
		} else if prices[i]-minPrice > maxProfit {
			maxProfit = prices[i] - minPrice
		}
	}
	return maxProfit
}

func maxProfit_121_dp(prices []int) int {
	n := len(prices)
	if n == 0 {
		return 0
	}
	dp := make([][2]int, n)
	dp[0][0] = -prices[0]
	dp[0][1] = 0
	for i := 1; i < n; i++ {
		dp[i][0] = max(dp[i-1][0], -prices[i])
		dp[i][1] = max(dp[i-1][1], dp[i-1][0]+prices[i])
	}
	return dp[n-1][1]
}
```

#### 2. [122. 买卖股票的最佳时机 II](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-ii/)（无限次）

```go
func maxProfit_122_greedy(prices []int) int {
	profit := 0
	for i := 1; i < len(prices); i++ {
		if prices[i] > prices[i-1] {
			profit += prices[i] - prices[i-1]
		}
	}
	return profit
}

func maxProfit_122_dp(prices []int) int {
	n := len(prices)
	if n == 0 {
		return 0
	}
	dp := make([][2]int, n)
	dp[0][0] = -prices[0]
	dp[0][1] = 0
	for i := 1; i < n; i++ {
		// 和 121 唯一的区别是这里的 dp[i-1][1] - prices[i]
		dp[i][0] = max(dp[i-1][0], dp[i-1][1]-prices[i])
		dp[i][1] = max(dp[i-1][1], dp[i-1][0]+prices[i])
	}
	return dp[n-1][1]
}
```

#### 3. [123. 买卖股票的最佳时机 III](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-iii/)（最多 2 次）

```go
func maxProfit_123_dp(prices []int) int {
	n := len(prices)
	if n == 0 {
		return 0
	}
	// 0: 无操作, 1: 第一次买入, 2: 第一次卖出, 3: 第二次买入, 4: 第二次卖出
	dp := make([][5]int, n)
	dp[0][1] = -prices[0]
	dp[0][3] = -prices[0]

	for i := 1; i < n; i++ {
		dp[i][0] = dp[i-1][0]
		dp[i][1] = max(dp[i-1][1], dp[i-1][0]-prices[i])
		dp[i][2] = max(dp[i-1][2], dp[i-1][1]+prices[i])
		dp[i][3] = max(dp[i-1][3], dp[i-1][2]-prices[i])
		dp[i][4] = max(dp[i-1][4], dp[i-1][3]+prices[i])
	}
	return dp[n-1][4]
}
```

#### 4. [188. 买卖股票的最佳时机 IV](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-iv/)（最多 `k` 次）

另一种成对步长 `j += 2` 的写法：

```go
func maxProfit_188_dp(k int, prices []int) int {
	n := len(prices)
	if n == 0 {
		return 0
	}
	dp := make([][]int, n)
	for i := range dp {
		dp[i] = make([]int, 2*k+1)
	}

	for j := 1; j < 2*k; j += 2 {
		dp[0][j] = -prices[0]
	}

	for i := 1; i < n; i++ {
		for j := 0; j < 2*k-1; j += 2 {
			dp[i][j+1] = max(dp[i-1][j+1], dp[i-1][j]-prices[i])   // 奇数：买入
			dp[i][j+2] = max(dp[i-1][j+2], dp[i-1][j+1]+prices[i]) // 偶数：卖出
		}
	}
	return dp[n-1][2*k]
}
```

#### 5. [309. 最佳买卖股票时机含冷冻期](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-with-cooldown/)（无限次，卖出后一天冷冻期）

把「不持有」拆成非冷冻期和冷冻期两个状态：

- `dp[i][0]`：持有股票。
  - `dp[i][0] = max(dp[i-1][0], dp[i-1][1] - prices[i])`（今天买入必须是昨天非冷冻期）。
- `dp[i][1]`：不持有且不在冷冻期（昨天就不在，或昨天在冷冻期今天解冻）。
  - `dp[i][1] = max(dp[i-1][1], dp[i-1][2])`。
- `dp[i][2]`：不持有且处于冷冻期（今天刚卖出）。
  - `dp[i][2] = dp[i-1][0] + prices[i]`。

```go
func maxProfit_309_dp(prices []int) int {
	n := len(prices)
	if n == 0 {
		return 0
	}
	dp := make([][3]int, n)
	// dp[i][0]: 持有
	// dp[i][1]: 不持有，非冷冻期
	// dp[i][2]: 不持有，冷冻期
	dp[0][0] = -prices[0]

	for i := 1; i < n; i++ {
		dp[i][0] = max(dp[i-1][0], dp[i-1][1]-prices[i])
		dp[i][1] = max(dp[i-1][1], dp[i-1][2])
		dp[i][2] = dp[i-1][0] + prices[i]
	}
	return max(dp[n-1][1], dp[n-1][2])
}
```

#### 6. [714. 买卖股票的最佳时机含手续费](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-with-transaction-fee/)（无限次，卖出扣 `fee`）

```go
func maxProfit_714_dp(prices []int, fee int) int {
	n := len(prices)
	if n == 0 {
		return 0
	}
	dp := make([][2]int, n)
	dp[0][0] = -prices[0]

	for i := 1; i < n; i++ {
		dp[i][0] = max(dp[i-1][0], dp[i-1][1]-prices[i])
		dp[i][1] = max(dp[i-1][1], dp[i-1][0]+prices[i]-fee)
	}
	return dp[n-1][1]
}
```

## 子序列系列

### 300. 最长递增子序列

> [!NOTE] 未完成
> 原文件 `30_最长递增子序列.md` 为空，后续补齐。
