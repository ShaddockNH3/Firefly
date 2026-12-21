---
title: 贪心
published: 2025-08-08
description: 排序、区间、跳跃与分配，代码随想录贪心章的 Go 实现
category: 算法
series: 算法
seriesOrder: 1.07
track: 算法学习
subject: Go 代码随想录
tags:
  - Go
  - 代码随想录
  - 算法
unlisted: true
draft: false
---

贪心简单来讲就是每一步都选当下看起来最好的那个。

这一章 16 道题，大多数要么先排序再扫描，要么维护一个可推进的边界。

## 455. 分发饼干

[题目链接](https://leetcode.cn/problems/assign-cookies/)

每个孩子有胃口值 `g[i]`，每块饼干有尺寸 `s[j]`，`s[j] >= g[i]` 时才能满足。每个孩子最多分一块，求最多能满足几个孩子。

### 解法一：暴力搜索

对每个孩子遍历所有饼干，挑一块能满足他的最小尺寸饼干；用过的饼干改成 `math.MaxInt32` 防止重复发。

```go
func findContentChildren(g []int, s []int) int {
	cnt := 0
	for _, child := range g {
		minNum := getMin(s, child)
		if minNum != math.MaxInt32 {
			cnt += 1
		}
	}
	return cnt
}

func getMin(s []int, child int) int {
	minNum := math.MaxInt32
	index := -1
	for i := 0; i < len(s); i++ {
		if s[i] >= child {
			if minNum >= s[i] {
				minNum = s[i]
				index = i
			}
		}
	}
	if index != -1 {
		// 用过的饼干标成极大值，避免重复使用
		s[index] = math.MaxInt32
	}
	return minNum
}
```

思路直观，但时间复杂度是 `O(g * s)`，数据量大的时候比较慢。

### 解法二：排序 + 双指针

贪心策略：

1. 优先满足胃口最小的孩子（连他都满足不了的小饼干更满足不了后面胃口大的）。
2. 满足他时尽量选尺寸最小但够用的饼干，把大饼干留给后面。

```go
func findContentChildren(g []int, s []int) int {
	sort.Ints(g)
	sort.Ints(s)

	pG, pS := 0, 0
	cnt := 0

	for pG < len(g) && pS < len(s) {
		if g[pG] <= s[pS] {
			pG++
			pS++
			cnt++
		} else {
			// 当前饼干太小，换下一块更大的
			pS++
		}
	}

	return cnt
}
```

时间复杂度主要由排序决定，`O(g log g + s log s)`，双指针遍历只需 `O(g + s)`。

## 376. 摆动序列

[题目链接](https://leetcode.cn/problems/wiggle-subsequence/)

连续数字的差严格在正数和负数之间交替的序列称为摆动序列（只有一个元素或两个不等元素也算）。

例如 `[1, 7, 4, 9, 2, 5]` 差值为 `(6, -3, 5, -7, 3)`，是摆动序列；`[1, 4, 7, 2, 5]` 和 `[1, 7, 4, 5, 5]` 不是。

求 `nums` 作为摆动序列的最长**子序列**长度。

### 思路演进

一开始容易盯着原序列的方向去模拟：先定第一个方向，再维护一个 `flag` 表示期待的下一个方向。

那样为了处理长度为 1、长度为 2、开头相等、以及 `[3, 3, 3, 2, 5]` 这种平地，得打很多补丁，代码越来越乱。

停下来重新看题，求的是**子序列**，可以跳过元素：

- 例如 `[1, 2, 10, 4]`，跳过 `2` 取 `[1, 10, 4]` 就是一段上坡接一段下坡。
- 连续上升段 `[1, 2, 10]` 只取最高点 `10`，连续下降段 `[10, 8, 4]` 只取最低点 `4`，这样最容易接到下一个拐点。
- 进一步抽象成差值：只统计相邻差值符号正负交替的次数。

把状态简化成一个变量 `prevDiff`（上一个有效拐点的差值方向）：

- 初始 `count := 1`（至少包含第一个元素）。
- 初始 `prevDiff := 0`（起点视为平地，第一步无论往上还是往下都算拐点）。
- 平地（差值为 `0`）不算新拐点，通过 `prevDiff <= 0` 和 `prevDiff >= 0` 处理。
- 只有找到有效拐点时才更新 `prevDiff`。

```go
func wiggleMaxLength(nums []int) int {
	if len(nums) <= 1 {
		return len(nums)
	}

	count := 1
	prevDiff := 0

	for i := 1; i < len(nums); i++ {
		currDiff := nums[i] - nums[i-1]

		// 上坡/平地转下坡，或下坡/平地转上坡
		if (currDiff > 0 && prevDiff <= 0) || (currDiff < 0 && prevDiff >= 0) {
			count++
			// 只在拐点处更新，跳过连续单调的中间节点
			prevDiff = currDiff
		}
	}

	return count
}
```

## 53. 最大子数组和

[题目链接](https://leetcode.cn/problems/maximum-subarray/)

找出具有最大和的连续子数组（最少包含一个元素），返回其最大和。

### 解法一：前缀和 + 滑动窗口

先算前缀和数组 `sums`，用 `sums[j] - sums[i-1]` 在 `O(1)` 算出子数组和。

用 `left`、`right` 维护窗口：一旦当前窗口和为负数，说明这段只会拖累后面，把 `left` 直接移到 `right + 1`。

```go
import "math"

func maxSubArray_prefixSum(nums []int) int {
	if len(nums) == 0 {
		return 0
	}

	sums := getSums(nums)

	maxsize := math.MinInt
	left, right := 0, 0

	for right < len(nums) {
		if left > right {
			right = left
			if right >= len(nums) {
				break
			}
		}

		currentSum := getSub(sums, left, right)

		if currentSum > maxsize {
			maxsize = currentSum
		}

		// 当前窗口和为负，丢弃前面这段
		if currentSum < 0 {
			left = right + 1
		}

		right++
	}
	return maxsize
}

func getSums(nums []int) []int {
	sums := make([]int, len(nums))
	sums[0] = nums[0]
	for i := 1; i < len(nums); i++ {
		sums[i] = sums[i-1] + nums[i]
	}
	return sums
}

func getSub(sums []int, i int, j int) int {
	if i == 0 {
		return sums[j]
	}
	return sums[j] - sums[i-1]
}
```

时间复杂度 `O(n)`，需要额外前缀和数组，空间复杂度 `O(n)`。

### 解法二：贪心 / Kadane 算法

去掉前缀和数组，只留 `maxSoFar` 和 `currentSum` 两个变量。

每次累加当前值并先更新最大值，再检查 `currentSum < 0` 就清零重来。

```go
import "math"

func maxSubArray(nums []int) int {
	if len(nums) == 0 {
		return 0
	}

	maxSoFar := math.MinInt
	currentSum := 0

	for _, num := range nums {
		currentSum += num

		if currentSum > maxSoFar {
			maxSoFar = currentSum
		}

		// 累计和为负只会拖累后续，直接置 0
		if currentSum < 0 {
			currentSum = 0
		}
	}

	return maxSoFar
}
```

时间复杂度 `O(n)`，空间复杂度 `O(1)`。

## 122. 买卖股票的最佳时机 II

[题目链接](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-ii/)

给定 `prices`，同一天可以先卖再买，任何时候最多持有一股，求最大利润。

### 解法一：寻找波峰波谷

按直觉找每一段谷底买入、波峰卖出。

```go
func maxProfit_peakValley(prices []int) int {
	if len(prices) <= 1 {
		return 0
	}

	maxProfit := 0
	i := 0
	for i < len(prices)-1 {
		// 找谷底
		for i < len(prices)-1 && prices[i] >= prices[i+1] {
			i++
		}
		valley := prices[i]

		// 找波峰
		for i < len(prices)-1 && prices[i] <= prices[i+1] {
			i++
		}
		peak := prices[i]

		maxProfit += peak - valley
	}

	return maxProfit
}
```

逻辑贴近现实交易，但双层 `while`（`for`）要小心处理边界。

### 解法二：累加所有正利润

从第二天开始，只要今天价格比昨天高，就把差值加进总利润。

连续上涨的总利润和低买高卖等价。

例如价格 `1 -> 3 -> 5`：逐日累加是 `(3 - 1) + (5 - 3) = 4`，波峰波谷也是 `5 - 1 = 4`。

```go
func maxProfit(prices []int) int {
	maxProfit := 0
	for i := 1; i < len(prices); i++ {
		if prices[i] > prices[i-1] {
			maxProfit += prices[i] - prices[i-1]
		}
	}
	return maxProfit
}
```

| 对比维度 | 解法一（波峰波谷） | 解法二（累加正收益） |
| --- | --- | --- |
| 思路 | 找完整上涨区间，低买高卖 | 累加所有上涨日的正差值 |
| 代码复杂度 | 较高，需要注意指针和边界 | 低，一次遍历一个判断 |
| 直观程度 | 直观，贴近波段交易 | 需要转一下弯理解等价性 |

## 55. 跳跃游戏

[题目链接](https://leetcode.cn/problems/jump-game/)

非负整数数组 `nums`，初始在下标 `0`，每个元素表示最大跳跃长度，判断能否到达最后一个下标。

### 解法一：模拟剩余步数（油量）

每走一步消耗 1，每到新位置 `i` 就在「剩余油量」和 `nums[i]` 里挑更大的。

```go
func canJump_fuelMethod(nums []int) bool {
	if len(nums) == 1 {
		return true
	}

	currentFuel := 0
	for i := 0; i < len(nums)-1; i++ {
		if nums[i] > currentFuel {
			currentFuel = nums[i]
		}

		if currentFuel == 0 {
			return false
		}

		currentFuel--
	}

	return true
}
```

`currentFuel--` 和更新最大值的顺序交织在一起，要仔细确认边界。

### 解法二：维护最远可达下标

换个视角，直接记能到达的最远下标 `maxReach`：

- 遍历到 `i` 时如果 `i > maxReach`，说明走不到这里，返回 `false`。
- 不断用 `i + nums[i]` 更新 `maxReach`。
- 一旦 `maxReach >= len(nums) - 1` 提前返回 `true`。

```go
func canJump(nums []int) bool {
	maxReach := 0
	for i, jumpPower := range nums {
		if i > maxReach {
			return false
		}

		newReach := i + jumpPower
		if newReach > maxReach {
			maxReach = newReach
		}

		if maxReach >= len(nums)-1 {
			return true
		}
	}

	return true
}
```

| 对比维度 | 解法一（剩余步数） | 解法二（最远可达下标） |
| --- | --- | --- |
| 视角 | 微观：每一步还剩多少步 | 宏观：最远能覆盖到哪 |
| 核心变量 | `currentFuel` | `maxReach` |
| 代码清晰度 | 需要同时管更新和自减 | 逻辑更直白 |

## 45. 跳跃游戏 II

[题目链接](https://leetcode.cn/problems/jump-game-ii/)

给定非负整数数组 `nums`，题目保证一定能到达最后一个下标，求最少跳跃次数。

### 思路演进

最初的想法是站在位置 `i`，扫描所有能跳到的点 `i+1` 到 `i+nums[i]`，挑下一步能跳最远的落脚点。写出来是嵌套循环，下标更新很麻烦。

换个角度，不需要关心具体跳到哪一个点，只关心**这一跳的覆盖边界**能推到哪里。

简单来讲：`for` 循环不是在模拟跳跃，而是在考察当前这一跳覆盖范围内的所有位置，记下它们下一跳最远能到哪（`farthest`）；碰到不更远的位置就略过。

只有当 `i` 真正走到当前边界 `currentEnd` 时，这一跳的所有潜力才考察完毕，此时才执行一次跳跃（`jumps++`），并把边界推到 `farthest`。

（这个过程其实和 BFS 一层一层往外扩一样，每次 `jumps++` 相当于进入下一层。）

```go
func jump(nums []int) int {
	if len(nums) <= 1 {
		return 0
	}

	jumps := 0
	currentEnd := 0 // 当前这一跳的最远边界
	farthest := 0   // 当前边界内能找到的下一跳最远位置

	// 只需遍历到倒数第二个元素，题目保证可达终点
	for i := 0; i < len(nums)-1; i++ {
		if i+nums[i] > farthest {
			farthest = i + nums[i]
		}

		// 走到当前跳的边界，结算一次跳跃并更新边界
		if i == currentEnd {
			jumps++
			currentEnd = farthest
		}
	}

	return jumps
}
```

## 1005. K 次取反后最大化的数组和

[题目链接](https://leetcode.cn/problems/maximize-sum-of-array-after-k-negations/)

选下标将 `nums[i]` 替换为 `-nums[i]`，重复 `k` 次（同一下标可重复选），求最大数组和。

贪心策略分两步：

1. 有负数时：优先翻绝对值最大的负数（例如 `-5` 变 `5`，总和加 `10`）。
2. 全是正数且还有剩余次数时：只翻绝对值最小的正数（损失最小），而且只需要看剩余 `k` 是奇是偶。

### 解法一：两次排序

先按数值升序排，把负数尽量翻正；再排一次找当前最小值处理剩余的奇数次翻转。

```go
import "sort"

func largestSumAfterKNegations_twoSorts(nums []int, k int) int {
	sort.Ints(nums)

	for i := 0; i < len(nums) && k > 0; i++ {
		if nums[i] < 0 {
			nums[i] = -nums[i]
			k--
		} else {
			break
		}
	}

	sort.Ints(nums)

	if k%2 == 1 {
		nums[0] = -nums[0]
	}

	sum := 0
	for _, num := range nums {
		sum += num
	}
	return sum
}
```

### 解法二：一次排序 + 一次遍历

第二次排序只是为了找最小值，改成遍历一次找 `minVal` 就行。求和的时候顺手算出 `minVal`，如果剩余 `k` 是奇数直接 `sum -= 2 * minVal`（正数变负数的差值是两倍）。

```go
import (
	"math"
	"sort"
)

func largestSumAfterKNegations_oneSort(nums []int, k int) int {
	sort.Ints(nums)

	for i := 0; i < len(nums) && k > 0; i++ {
		if nums[i] < 0 {
			nums[i] = -nums[i]
			k--
		} else {
			break
		}
	}

	sum := 0
	minVal := math.MaxInt
	for _, num := range nums {
		if num < minVal {
			minVal = num
		}
		sum += num
	}

	if k%2 == 1 {
		sum -= 2 * minVal
	}
	return sum
}
```

### 解法三：按绝对值降序排序一次

两步贪心都和绝对值有关，直接按绝对值从大到小排序一次就行：

- 从左往右翻负数，天然先翻绝对值最大的。
- 翻完如果 `k` 还剩奇数次，直接翻最后一个元素（绝对值最小）。

```go
import (
	"math"
	"sort"
)

func largestSumAfterKNegations_absSort(nums []int, k int) int {
	sort.Slice(nums, func(i, j int) bool {
		return math.Abs(float64(nums[i])) > math.Abs(float64(nums[j]))
	})

	for i := 0; i < len(nums); i++ {
		if nums[i] < 0 && k > 0 {
			nums[i] = -nums[i]
			k--
		}
	}

	if k%2 == 1 {
		nums[len(nums)-1] = -nums[len(nums)-1]
	}

	sum := 0
	for _, num := range nums {
		sum += num
	}
	return sum
}
```

（原笔记解法三代码块里漏写了 `import "math"`，这里补上了。）

## 134. 加油站

[题目链接](https://leetcode.cn/problems/gas-station/)

环形 `n` 个加油站，第 `i` 站油量 `gas[i]`，开往 `i + 1` 耗油 `cost[i]`。返回能绕一圈的起点编号，无解返回 `-1`（若有解保证唯一）。

暴力做法是每个站当起点各跑一圈，`O(n²)`。优化靠两个结论：

1. 全局判断：如果 `sum(gas) < sum(cost)`，总油量不够总消耗，从哪出发都无解。
2. 失败的传递性：从 `A` 出发在到达 `B` 之前断油了，那么 `[A, B)` 中间任何一站出发都到达不了 `B`。因为从 `A` 出发时到中间站至少还剩 `>= 0` 的油，直接跳过 `A` 从后面出发条件只会更差。

所以遇到 `currentTank < 0` 时，直接把新起点设成 `i + 1`，重置 `currentTank = 0` 即可，不用回头试中间站。

```go
func canCompleteCircuit(gas []int, cost []int) int {
	totalTank := 0   // 全局总盈亏
	currentTank := 0 // 当前尝试起点的累计油量
	startStation := 0

	for i := 0; i < len(gas); i++ {
		diff := gas[i] - cost[i]
		totalTank += diff
		currentTank += diff

		// 从 startStation 出发走不到 i+1，起点至少要挪到 i+1
		if currentTank < 0 {
			startStation = i + 1
			currentTank = 0
		}
	}

	if totalTank < 0 {
		return -1
	}

	return startStation
}
```

时间复杂度 `O(n)`，空间复杂度 `O(1)`。

## 135. 分发糖果

[题目链接](https://leetcode.cn/problems/candy/)

`n` 个孩子站成一排，评分 `ratings[i]`。每个孩子至少 1 颗糖，相邻两个孩子评分更高的必须分到更多糖果，求最少糖果总数。

### 思路

一开始容易卡在每个孩子同时受左右两边影响。试过统计大小号或者先去重，都不好处理连续上坡/下坡的传递性。

解决办法是拆成两次遍历，每次只管一边：

1. 从左到右：如果 `ratings[i] > ratings[i-1]`，则 `candies[i] = candies[i-1] + 1`。
2. 从右到左：如果 `ratings[i] > ratings[i+1]`，不能直接覆盖，而是取 `max(candies[i], candies[i+1] + 1)`，保证不破坏第一次遍历的结果。

### 解法一：两次遍历原地修改 `candies`

```go
func candy(ratings []int) int {
	n := len(ratings)
	if n == 0 {
		return 0
	}

	candies := make([]int, n)
	for i := 0; i < n; i++ {
		candies[i] = 1
	}

	// 左 -> 右：处理右比左高
	for i := 1; i < n; i++ {
		if ratings[i] > ratings[i-1] {
			candies[i] = candies[i-1] + 1
		}
	}

	// 右 -> 左：处理左比右高，取较大值保留左规则结果
	for i := n - 2; i >= 0; i-- {
		if ratings[i] > ratings[i+1] {
			if candies[i] < candies[i+1]+1 {
				candies[i] = candies[i+1] + 1
			}
		}
	}

	totalCandies := 0
	for _, c := range candies {
		totalCandies += c
	}

	return totalCandies
}
```

（原代码顶部有个没用到的 `import "math"` 和 `max` 辅助函数，这里精简掉了。）

### 解法二：官方题解（`left` 数组 + `right` 变量）

```go
func candy(ratings []int) (ans int) {
	n := len(ratings)
	left := make([]int, n)
	for i, r := range ratings {
		if i > 0 && r > ratings[i-1] {
			left[i] = left[i-1] + 1
		} else {
			left[i] = 1
		}
	}
	right := 0
	for i := n - 1; i >= 0; i-- {
		if i < n-1 && ratings[i] > ratings[i+1] {
			right++
		} else {
			right = 1
		}
		ans += max(left[i], right)
	}
	return
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}
```

来源：[力扣官方题解](https://leetcode.cn/problems/candy/solutions/533150/fen-fa-tang-guo-by-leetcode-solution-f01p/)。

## 860. 柠檬水找零

[题目链接](https://leetcode.cn/problems/lemonade-change/)

每杯柠檬水 5 美元，顾客依次付 `5`、`10` 或 `20` 美元，初始没有零钱，判断能否全部正确找零。

### 思路

- 收到 `5`：直接收下。
- 收到 `10`：只能找一张 `5`。
- 收到 `20`：找零 `15` 有两种方案——「`10 + 5`」或「`5 + 5 + 5`」。优先用「`10 + 5`」，因为 `10` 只能拿来给 `20` 找零，而 `5` 既能找 `10` 也能找 `20`，更通用，应该省着用。

最初可能想到用一个数组 `cache` 存各种面额。但 `20` 美元永远不可能拿出去找零，所以只用 `five` 和 `ten` 两个变量就够了。

```go
func lemonadeChange(bills []int) bool {
	five := 0
	ten := 0

	for _, bill := range bills {
		if bill == 5 {
			five++
		} else if bill == 10 {
			if five > 0 {
				five--
				ten++
			} else {
				return false
			}
		} else {
			// bill == 20，优先找 10 + 5，不行再找三张 5
			if ten > 0 && five > 0 {
				ten--
				five--
			} else if five >= 3 {
				five -= 3
			} else {
				return false
			}
		}
	}

	return true
}
```

## 406. 根据身高重建队列

[题目链接](https://leetcode.cn/problems/queue-reconstruction-by-height/)

每个人用 `[h, k]` 表示身高为 `h`，且他前面正好有 `k` 个身高大于等于他的人。打乱顺序后请重建队列。

### 解法一：从矮到高排序，预留空位

按身高升序、身高相同时按 `k` 升序排。

先建一个全用 `[-1, -1]` 标记为空位的 `queue`。依次放人时，后面还没站进去的人一定比当前这个人高，所以只要数够 `k` 个空位，放进去就行。

```go
import "sort"

func reconstructQueue_fromShortest(people [][]int) [][]int {
	sort.Slice(people, func(i, j int) bool {
		if people[i][0] != people[j][0] {
			return people[i][0] < people[j][0]
		}
		return people[i][1] < people[j][1]
	})

	queue := make([][]int, len(people))
	for i := range queue {
		queue[i] = []int{-1, -1}
	}

	for _, person := range people {
		k := person[1]
		emptySpaces := 0
		for i := 0; i < len(queue); i++ {
			if queue[i][0] == -1 {
				if emptySpaces == k {
					queue[i] = person
					break
				}
				emptySpaces++
			}
		}
	}
	return queue
}
```

### 解法二：从高到矮排序，按 `k` 插入

按身高降序、身高相同时按 `k` 升序排。

依次把人插进 `queue` 的下标 `k` 处。因为先放高个子，已经站在队伍里的人都比当前这个人高或一样高，所以 `k` 就是他的位置；后面再插进来的矮个子，不会影响高个子前面的计数值。

```go
import "sort"

func reconstructQueue(people [][]int) [][]int {
	sort.Slice(people, func(i, j int) bool {
		if people[i][0] != people[j][0] {
			return people[i][0] > people[j][0]
		}
		return people[i][1] < people[j][1]
	})

	queue := make([][]int, 0, len(people))

	for _, person := range people {
		k := person[1]
		// Go 里没有内置切片 insert，用 append + copy 模拟
		queue = append(queue, []int{})
		copy(queue[k+1:], queue[k:])
		queue[k] = person
	}

	return queue
}
```

（原笔记里的力扣链接误带了 Google 搜索跳转前缀，这里已清理。）

## 452. 用最少数量的箭引爆气球

[题目链接](https://leetcode.cn/problems/minimum-number-of-arrows-to-burst-balloons/)

气球是区间 `[xstart, xend]`，在 `x` 处射一箭能引爆所有满足 `xstart <= x <= xend` 的气球，求最少需要几支箭。

先按左边界 `xstart` 从小到大排序：

```go
sort.Slice(points, func(i, j int) bool {
	return points[i][0] < points[j][0]
})
```

### 思路一：调整箭靶位置

第一支箭先射在第一个气球的右边界 `arrowPosition = points[0][1]`。

往后遍历：

- 若 `points[i][0] > arrowPosition`，这支箭射不到，需要新箭 `arrows++`，箭靶移到 `points[i][1]`。
- 否则有重叠，箭靶向左收紧到 `min(arrowPosition, points[i][1])`，保证能同时穿过已经合并的这组气球。

```go
import "sort"

func findMinArrowShots_shooter(points [][]int) int {
	if len(points) == 0 {
		return 0
	}
	sort.Slice(points, func(i, j int) bool {
		return points[i][0] < points[j][0]
	})

	arrows := 1
	arrowPosition := points[0][1]

	for i := 1; i < len(points); i++ {
		if points[i][0] > arrowPosition {
			arrows++
			arrowPosition = points[i][1]
		} else {
			if points[i][1] < arrowPosition {
				arrowPosition = points[i][1]
			}
		}
	}
	return arrows
}
```

### 思路二：收缩重叠区间的右边界

把问题看成找最少的不相交重叠区间组，用 `rightBoundary` 维护当前组的最小右边界：

```go
import "sort"

func findMinArrowShots_interval(points [][]int) int {
	if len(points) == 0 {
		return 0
	}
	sort.Slice(points, func(i, j int) bool {
		return points[i][0] < points[j][0]
	})

	arrows := 1
	rightBoundary := points[0][1]

	for i := 1; i < len(points); i++ {
		if points[i][0] > rightBoundary {
			arrows++
			rightBoundary = points[i][1]
		} else {
			if points[i][1] < rightBoundary {
				rightBoundary = points[i][1]
			}
		}
	}
	return arrows
}
```

两种说法其实是一回事，`arrowPosition` 和 `rightBoundary` 作用完全相同。

## 435. 无重叠区间

[题目链接](https://leetcode.cn/problems/non-overlapping-intervals/)

返回需要移除的最小区间数，使剩余区间互不重叠（只在端点接触如 `[1, 2]` 和 `[2, 3]` 不算重叠）。

先按左边界从小到大排序。

遇到重叠（`intervals[i][0] < 前一个右边界`）时必须移除一个。贪心选择是**保留结束得更早（右边界更小）的区间**，给后面的区间留出更多空间。

### 解法一：原地修改数组传递状态

不加额外变量，保留 `intervals[i-1]` 时就用它覆盖 `intervals[i]`，方便下一轮拿 `intervals[i+1]` 去比；保留 `intervals[i]` 时什么都不用做。

```go
import "sort"

func eraseOverlapIntervals_modifyArray(intervals [][]int) int {
	if len(intervals) < 2 {
		return 0
	}
	sort.Slice(intervals, func(i, j int) bool {
		return intervals[i][0] < intervals[j][0]
	})

	count := 0
	for i := 1; i < len(intervals); i++ {
		if intervals[i][0] < intervals[i-1][1] {
			count++
			if intervals[i][1] > intervals[i-1][1] {
				// 保留右边界更小的 intervals[i-1]
				intervals[i] = intervals[i-1]
			}
		}
	}
	return count
}
```

额外空间是 `O(1)`，但在循环里改原数组比较容易看晕，也容易写错。

### 解法二：用变量记录右边界（推荐）

维护 `endBoundary` 表示当前保留的最后一个区间的右边界：

- 重叠：`count++`，同时 `endBoundary = min(endBoundary, intervals[i][1])`。
- 不重叠：`endBoundary = intervals[i][1]`。

```go
import "sort"

func eraseOverlapIntervals(intervals [][]int) int {
	if len(intervals) < 2 {
		return 0
	}
	sort.Slice(intervals, func(i, j int) bool {
		return intervals[i][0] < intervals[j][0]
	})

	count := 0
	endBoundary := intervals[0][1]

	for i := 1; i < len(intervals); i++ {
		if intervals[i][0] < endBoundary {
			count++
			if intervals[i][1] < endBoundary {
				endBoundary = intervals[i][1]
			}
		} else {
			endBoundary = intervals[i][1]
		}
	}
	return count
}
```

## 763. 划分字母区间

[题目链接](https://leetcode.cn/problems/partition-labels/)

把字符串 `s`（小写字母）划分成尽可能多的片段，同一字母最多出现在一个片段中，返回各片段长度。

### 思路

要片段尽量多，每个片段就要尽量短。

两次遍历：

1. 第一遍记录每个字母最后一次出现的下标 `lastPos [26]int`。
2. 第二遍从左往右扫，维护当前片段的起点 `start` 和必须到达的最远边界 `end`；每遇到一个字母就更新 `end = max(end, lastPos[c-'a'])`。
3. 当 `i == end` 时，说明 `[start, end]` 里所有字母都不会再出现在后面了，可以安全切开，记录长度 `end - start + 1`，然后把 `start` 更新为 `end + 1`。

```go
func partitionLabels(s string) (partition []int) {
	// 第一遍：记录每个字母最后出现的位置
	lastPos := [26]int{}
	for i, c := range s {
		lastPos[c-'a'] = i
	}

	// 第二遍：扩张边界并在 i == end 处切割
	start, end := 0, 0
	for i, c := range s {
		if lastPos[c-'a'] > end {
			end = lastPos[c-'a']
		}

		if i == end {
			partition = append(partition, end-start+1)
			start = end + 1
		}
	}
	return
}
```

## 56. 合并区间

[题目链接](https://leetcode.cn/problems/merge-intervals/)

合并所有重叠的区间，返回覆盖输入所有区间的不重叠数组。

先按左边界从小到大排序，这样处理第 `i` 个区间时只需要和前面已经维护的区间比较：

```go
sort.Slice(intervals, func(i, j int) bool {
	return intervals[i][0] < intervals[j][0]
})
```

### 解法一：独立变量追踪 `start` 和 `end`

用 `start` 和 `end` 记录当前合并中的大区间，遇到不重叠就落盘并开启新区间，有重叠就扩 `end`。

容易写错的地方是循环结束后别忘了把最后一个 `[start, end]` 追加进结果集。

```go
import "sort"

func merge_vars(intervals [][]int) [][]int {
	if len(intervals) <= 1 {
		return intervals
	}
	sort.Slice(intervals, func(i, j int) bool {
		return intervals[i][0] < intervals[j][0]
	})

	merged := make([][]int, 0)
	start := intervals[0][0]
	end := intervals[0][1]

	for i := 1; i < len(intervals); i++ {
		if intervals[i][0] > end {
			merged = append(merged, []int{start, end})
			start = intervals[i][0]
			end = intervals[i][1]
		} else {
			if intervals[i][1] > end {
				end = intervals[i][1]
			}
		}
	}

	// 补上最后一个合并好的区间
	merged = append(merged, []int{start, end})

	return merged
}
```

### 解法二：直接操作结果集末尾（推荐）

先把第一个区间放进 `merged`，每次拿 `intervals[i]` 和 `merged` 的最后一个区间比：

- 有重叠（`intervals[i][0] <= lastInterval[1]`）：直接更新末尾区间的右边界。
- 无重叠：直接 `append` 进 `merged`。

不会有忘记补最后一个区间的问题。

```go
import "sort"

func merge(intervals [][]int) [][]int {
	if len(intervals) <= 1 {
		return intervals
	}
	sort.Slice(intervals, func(i, j int) bool {
		return intervals[i][0] < intervals[j][0]
	})

	merged := [][]int{intervals[0]}

	for i := 1; i < len(intervals); i++ {
		lastInterval := merged[len(merged)-1]

		if intervals[i][0] <= lastInterval[1] {
			if intervals[i][1] > lastInterval[1] {
				merged[len(merged)-1][1] = intervals[i][1]
			}
		} else {
			merged = append(merged, intervals[i])
		}
	}

	return merged
}
```

## 738. 单调递增的数字

[题目链接](https://leetcode.cn/problems/monotone-increasing-digits/)

每个相邻位满足 `x <= y` 称为单调递增。给定整数 `n`，返回小于等于 `n` 的最大单调递增数字。

核心策略是找到破坏单调规则的位置，把前面的数字减 `1`，后面的所有位都改成 `9`。

### 解法一：从左往右找，遇到问题再向左回溯

从左到右找第一个 `digits[i-1] > digits[i]` 的地方，然后向左回溯找到相等数字的起点（例如 `1332` 要定位到第一个 `3`，而不是第二个 `3`），把它减 `1`，后面全填 `9`。

```go
func monotoneIncreasingDigits_original(n int) int {
	digitsArray := IntToSlice(n)

	for i := 1; i < len(digitsArray); i++ {
		if digitsArray[i-1] > digitsArray[i] {
			// 向左回溯到相等数字段的起点
			for i >= 2 && digitsArray[i-1] == digitsArray[i-2] {
				i--
			}
			digitsArray[i-1]--
			for j := i; j < len(digitsArray); j++ {
				digitsArray[j] = 9
			}
			return SliceToInt(digitsArray)
		}
	}
	return n
}
```

（原笔记未附 `IntToSlice` 和 `SliceToInt` 两个辅助函数的实现；逻辑上是正确的，但内层循环修改了外层循环变量 `i`，控制流偏绕。）

### 解法二：从右往左遍历（推荐）

转成 `[]byte` 后倒序遍历，遇到 `s[i] > s[i+1]` 就把 `s[i]` 减 `1` 并记下 `nineStartIndex = i + 1`。

遍历结束后，最后一次记下的 `nineStartIndex` 就是最靠左需要开始刷 `'9'` 的位置，单独跑一次循环把后面全部置成 `'9'`。

```go
import "strconv"

func monotoneIncreasingDigits(n int) int {
	s := []byte(strconv.Itoa(n))

	// 初始设为不会触发的位置
	nineStartIndex := len(s)

	for i := len(s) - 2; i >= 0; i-- {
		if s[i] > s[i+1] {
			s[i]--
			nineStartIndex = i + 1
		}
	}

	for i := nineStartIndex; i < len(s); i++ {
		s[i] = '9'
	}

	res, _ := strconv.Atoi(string(s))
	return res
}
```

| 对比维度 | 解法一（左到右 + 回溯） | 解法二（右到左定位） |
| --- | --- | --- |
| 遍历方向 | 从左往右找，再往左回溯 | 从右往左一次定位 |
| 代码结构 | 嵌套循环，改动外层下标 `i` | 两个独立的简单循环 |
| 思路 | 发现问题后追溯起点 | 倒序扫描，最后遇到的问题就是起点 |
