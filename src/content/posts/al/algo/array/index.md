---
title: 数组
published: 2025-07-01
description: 二分、双指针、滑动窗口、前缀和，代码随想录数组章的 Go 实现
category: 算法
series: 算法
seriesOrder: 1.01
track: 算法学习
subject: Go 代码随想录
tags:
  - Go
  - 代码随想录
  - 算法
unlisted: true
draft: false
---

## 二分查找

二分查找是一种算法思想，简单来讲就是在有序集合里每次把搜索范围缩一半，快速定位目标。

集合必须有序，否则二分不成立。

拿 1024 页的字典举例子，一页一页翻是 `O(n)`；先翻到第 512 页判断目标在前半还是后半，一下排掉一半，每次折半，所以是 `O(log n)`，数据量再大查找次数也涨得很慢。

### 基础模板：找确切的值（704）

[704. 二分查找](https://leetcode.cn/problems/binary-search/)

无重复元素的有序数组，找到 `target` 返回下标，找不到返回 `-1`。

```go
func search(nums []int, target int) int {
	left, right := 0, len(nums)-1
	// 搜索区间 [left, right] 还存在就继续
	for left <= right {
		mid := left + (right-left)/2 // 防溢出写法

		if nums[mid] == target {
			return mid
		} else if nums[mid] > target {
			// 中间值偏大，目标在左边
			right = mid - 1
		} else {
			// 中间值偏小，目标在右边
			left = mid + 1
		}
	}
	return -1
}
```

这个模板适合没有重复元素、只要找到一个就行的场景。

### 变种一：找左边界（35、34）

这两题要找的不是「随便一个等于 `target` 的位置」，而是第一个大于或等于 `target` 的位置（左边界）。

- [35. 搜索插入位置](https://leetcode.cn/problems/search-insert-position/)：找 `target` 的插入位置。
- [34. 在排序数组中查找元素的第一个和最后一个位置](https://leetcode.cn/problems/find-first-and-last-position-of-element-in-sorted-array/)：找 `target` 的起始和结束下标。

和基础模板最大的区别在于 `nums[mid] == target` 的处理：基础模板直接 `return mid`；找左边界时 `mid` 只是潜在答案，还要继续向左收缩（`right = mid - 1`），看看前面还有没有更靠左的。

```go
// 寻找第一个 >= target 的位置
func findLeftBoundary(nums []int, target int) int {
	left, right := 0, len(nums)-1
	for left <= right {
		mid := left + (right-left)/2

		if nums[mid] >= target {
			// 可能是答案，或者答案在左边，向左收缩
			right = mid - 1
		} else {
			// 小于 target，答案一定在右边
			left = mid + 1
		}
	}
	// 循环结束后，left 就是第一个 >= target 的位置
	return left
}
```

套用方式：

- **35 `searchInsert`**：函数返回的 `left` 直接就是插入位置。
- **34 `searchRange`**：起始位置是 `leftBound := findLeftBoundary(nums, target)`；结束位置可以找 `target + 1` 的左边界再减 1，即 `rightBound := findLeftBoundary(nums, target+1) - 1`。

这里容易忘掉一件事：算完 `leftBound` 要检查它是不是越界，以及 `nums[leftBound]` 是否真的等于 `target`，不然 `target` 可能根本不在数组里。

### 变种二：在概念空间上二分（69、367）

二分不一定非得跑在数组上，逻辑上有序的整数范围 `[0, x]` 也能用。

- [69. x 的平方根](https://leetcode.cn/problems/sqrtx/)：求整数平方根，等价于找最大的整数 `k`，满足 `k * k <= x`。
- [367. 有效的完全平方数](https://leetcode.cn/problems/valid-perfect-square/)：判断 `num` 是不是完全平方数。

```go
func mySqrt(x int) int {
	if x == 0 || x == 1 {
		return x
	}
	left, right := 1, x
	var ans int
	for left <= right {
		mid := left + (right-left)/2
		// 用 mid <= x/mid 避免 mid*mid 溢出
		if mid <= x/mid {
			// 记录可能的答案，再去右边找有没有更大的
			ans = mid
			left = mid + 1
		} else {
			// mid 太大，答案在左边
			right = mid - 1
		}
	}
	return ans
}
```

69 直接用上面的函数就行，`ans` 存的就是一路记录下来满足 `k * k <= x` 的最大值。

367 先调用 `k := mySqrt(num)`，再判断 `k * k == num`。

### 二分小结

- 记住两个模板就够用：基础查找模板，以及找左边界模板。
- 上面统一用 `[left, right]` 闭区间，循环条件配 `left <= right`，个人觉得这是最不容易写错边界的一种写法。
- 写迷糊的时候先问自己一句：目标是要找一个确切的值，还是要找满足条件的边界？

## 双指针：原地修改数组

在数组（或字符串）上放两个索引指针，按不同策略移动，通常能做到 `O(n)` 时间和 `O(1)` 额外空间。

这章几道题差不多分四类。

### 快慢指针

`left` 是慢指针，左边是已经处理好、符合要求的元素，只有要接纳新元素时才动。

`right` 是快指针，负责遍历整个数组，找需要保留的元素。

#### 27. 移除元素

[27. 移除元素](https://leetcode.cn/problems/remove-element/)

给你一个数组 `nums` 和一个值 `val`，原地移除所有数值等于 `val` 的元素（顺序可以变），返回剩余元素数量。

```go
func removeElement(nums []int, val int) int {
	// left 是慢指针，right 是快指针
	left, right := 0, 0
	nums_length := len(nums)

	for right < nums_length {
		if nums[right] != val {
			nums[left] = nums[right]
			left++
		}
		right++
	}
	return left
}
```

`right` 碰到不等于 `val` 的值就放到 `left` 上，然后 `left` 往前挪；碰到等于 `val` 的就直接跳过，`left` 原地等下一个。

（原笔记里的写法也能过，这里整理成了更标准的快慢指针形式。）

#### 26. 删除有序数组中的重复项

[26. 删除有序数组中的重复项](https://leetcode.cn/problems/remove-duplicates-from-sorted-array/)

给一个非严格递增排列的数组 `nums`，原地删掉重复元素，每个只留一次，保持相对顺序，返回新长度。

```go
func removeDuplicates(nums []int) int {
	nums_length := len(nums)
	if nums_length <= 1 {
		return nums_length
	}

	// left 指向新数组最后一个位置，right 负责往后找
	left, right := 0, 1

	for ; right < nums_length; right++ {
		if nums[left] != nums[right] {
			left++
			nums[left] = nums[right]
		}
	}
	// left 是下标，长度要 +1
	return left + 1
}
```

因为数组有序，重复元素一定挨在一起。

`nums[right]` 和 `nums[left]` 不同时，说明遇到新值了，`left` 先往前一步再写入。

### 快慢指针变种：交换

#### 283. 移动零

[283. 移动零](https://leetcode.cn/problems/move-zeroes/)

把所有 `0` 移到末尾，同时保持非零元素的相对顺序，必须原地操作、不复制数组。

```go
func moveZeroes(nums []int) {
	// left 指向下一个非零元素该放的位置，right 负责找非零元素
	left, right := 0, 0
	for right < len(nums) {
		if nums[right] != 0 {
			nums[left], nums[right] = nums[right], nums[left]
			left++
		}
		right++
	}
}
```

这里要注意它和 27、26 的区别：前面两题被覆盖掉的是要删掉的值，无所谓；但这题要保留 `0` 并把它挪到末尾，不能直接覆盖。

所以改成交换：

1. `left` 左边是处理好的非零元素，`left` 本身指向第一个 `0`（或非零区域后的第一个空位）。
2. `right` 找到非零元素后，直接和 `nums[left]` 交换。
3. 这一步同时把非零值放到正确位置，又把 `0` 往后推了一步，然后 `left++`。

遍历完后，非零元素顺序不变全在前面，`0` 全在后面。

### 对撞指针

两个指针一个从头出发，一个从尾出发，相向移动直到相遇。

#### 977. 有序数组的平方

[977. 有序数组的平方](https://leetcode.cn/problems/squares-of-a-sorted-array/)

非递减整数数组 `nums`，返回每个数字平方组成的新数组，同样按非递减排序。进阶要求 `O(n)`。

```go
func absInt(x int) int {
	if x >= 0 {
		return x
	} else {
		return -x
	}
}

func sortedSquares(nums []int) []int {
	nums_length := len(nums)
	ans := make([]int, nums_length)
	left, right := 0, nums_length-1

	// k 从后往前填新数组
	for k := nums_length - 1; k >= 0; k-- {
		if absInt(nums[right]) > absInt(nums[left]) {
			ans[k] = nums[right] * nums[right]
			right--
		} else {
			ans[k] = nums[left] * nums[left]
			left++
		}
	}
	return ans
}
```

数组可能有负数，平方后的最大值一定出现在最左端或最右端（例如 `[-10, -1, 5]` 平方后是 `[100, 1, 25]`，最大值来自 `-10`）。

所以两端比较绝对值，大的平方放到 `ans[k]`，`k` 从尾往前填就行。

### 独立移动的双指针

两个指针各自在自己的序列上按规则移动。

#### 844. 比较含退格的字符串

[844. 比较含退格的字符串](https://leetcode.cn/problems/backspace-string-compare/)

给两个字符串 `s` 和 `t`，`#` 表示退格，判断输入到空白编辑器后结果是否相等。进阶要求 `O(n)` 时间、`O(1)` 空间。

```go
func backspaceCompare(s string, t string) bool {
	i := len(s) - 1
	j := len(t) - 1
	skipS := 0
	skipT := 0

	for i >= 0 || j >= 0 {
		// 在 s 中找下一个有效字符
		for i >= 0 {
			if s[i] == '#' {
				skipS++
				i--
			} else if skipS > 0 {
				skipS--
				i--
			} else {
				break
			}
		}
		// 在 t 中找下一个有效字符
		for j >= 0 {
			if t[j] == '#' {
				skipT++
				j--
			} else if skipT > 0 {
				skipT--
				j--
			} else {
				break
			}
		}
		// 比较有效字符
		if i >= 0 && j >= 0 {
			if s[i] != t[j] {
				return false
			}
		} else if i >= 0 || j >= 0 {
			// 一个还有字符，另一个已经耗尽
			return false
		}
		i--
		j--
	}
	return true
}
```

要做到 `O(1)` 空间，不能新建字符串。

从后往前扫，遇到 `#` 就攒一个 `skip` 计数，遇到普通字符但 `skip > 0` 就抵消掉继续往前，直到两边都停在有效字符上再比较。

### 双指针小结

- 快慢指针：原地移除、去重，一个探路一个写入。
- 交换指针：移动零这类需要保留被移走元素和相对顺序的问题。
- 对撞指针：有序数组平方这类两端信息有用的问题，从两头往中间靠。
- 独立双指针：比较含退格字符串这类需要各自跳过逻辑的双串比较。

## 滑动窗口

> [!NOTE] 从这里开始好多都没看
> 源文件名就是 `3_长度最小的子数组（从这里开始好多都没看）.md`。里面 209 有 Go 代码，904 目前只贴了题面。

### 209. 长度最小的子数组

[209. 长度最小的子数组](https://leetcode.cn/problems/minimum-size-subarray-sum/)

给定一个含有 `n` 个正整数的数组和一个正整数 `target`。

找出该数组中满足其总和大于等于 `target` 的长度最小的子数组 `[numsl, numsl+1, ..., numsr-1, numsr]`，并返回其长度。如果不存在符合条件的子数组，返回 `0`。

- 示例 1：`target = 7, nums = [2,3,1,2,4,3]` → `2`（子数组 `[4,3]`）
- 示例 2：`target = 4, nums = [1,4,4]` → `1`
- 示例 3：`target = 11, nums = [1,1,1,1,1,1,1,1]` → `0`

提示：

- `1 <= target <= 10^9`
- `1 <= nums.length <= 10^5`
- `1 <= nums[i] <= 10^4`

进阶：如果已经实现 `O(n)` 时间复杂度的解法，可以尝试设计一个 `O(n log(n))` 时间复杂度的解法。

```go
func minSubArrayLen(target int, nums []int) int {
	n := len(nums)
	left, right := 0, 0
	min_length := n + 1
	current_sum := 0

	for ; right < n; right++ {
		current_sum += nums[right]
		for current_sum >= target && left <= right {
			min_length = min(min_length, right-left+1)
			current_sum -= nums[left]
			left++
		}
	}

	if min_length == n+1 {
		return 0
	}
	return min_length
}
```

### 904. 水果成篮

[904. 水果成篮](https://leetcode.cn/problems/fruit-into-baskets/)

你正在探访一家农场，农场从左到右种植了一排果树。这些树用一个整数数组 `fruits` 表示，其中 `fruits[i]` 是第 `i` 棵树上的水果种类。

要求如下：

- 只有两个篮子，每个篮子只能装单一类型的水果，总量没有限制。
- 可以选任意一棵树开始采摘，从每棵树（包括起始树）恰好摘一个水果，水果种类必须符合篮子里的类型，每摘一次向右移动到下一棵树。
- 一旦走到某棵树前，水果不符合两个篮子的类型，就必须停止采摘。

返回可以收集的水果的最大数目。

- 示例 1：`fruits = [1,2,1]` → `3`
- 示例 2：`fruits = [0,1,2,2]` → `3`（`[1,2,2]`）
- 示例 3：`fruits = [1,2,3,2,2]` → `4`（`[2,3,2,2]`）
- 示例 4：`fruits = [3,3,3,1,2,1,1,2,3,3,4]` → `5`（`[1,2,1,1,2]`）

提示：

- `1 <= fruits.length <= 10^5`
- `0 <= fruits[i] < fruits.length`

（源文件里这道题只有题面，暂无 Go 实现。）

## 前缀和

### 卡码网 58. 区间和

[卡码网 58. 区间和](https://kamacoder.com/problempage.php?pid=1070)

给定一个整数数组 `Array`，计算该数组在每个指定区间内元素的总和。

- 输入：第一行是数组长度 `n`，接下来 `n` 行每行一个整数；随后是若干行区间查询 `start end`，直到文件结束。
- 输出：每个指定区间内元素的总和。

#### 暴力做法

来一个区间就从 `start` 加到 `end`。

```go
package main

import "fmt"

func calculateSumNaively(arr []int, start int, end int) int {
	sum := 0
	for i := start; i <= end; i++ {
		sum += arr[i]
	}
	return sum
}

/*
func main() {
	var n int
	fmt.Scan(&n)
	arr := make([]int, n)
	for i := 0; i < n; i++ {
		fmt.Scan(&arr[i])
	}

	var start, end int
	for {
		_, err := fmt.Scan(&start, &end)
		if err != nil {
			break
		}
		result := calculateSumNaively(arr, start, end)
		fmt.Println(result)
	}
}
*/
```

逻辑简单不容易错，问题是重复计算。

数组 10 万个元素、查询 10 万次、区间都很大时，同一个元素会被反复加很多次，直接超时。

#### 前缀和做法

用一次 `O(n)` 预处理，换后续每次 `O(1)` 查询。

建一个长度为 `n + 1` 的 `prefixSums` 数组，`prefixSums[i]` 存原数组 `[0, i-1]` 的元素和，`prefixSums[0] = 0`。

区间 `[start, end]` 的和直接相减：

```text
Sum(start, end)
  = arr[start] + ... + arr[end]
  = (arr[0] + ... + arr[end]) - (arr[0] + ... + arr[start-1])
  = prefixSums[end+1] - prefixSums[start]
```

多留一格的好处是 `start == 0` 不用单独写 `if` 判断。例如求 `[0, 2]` 是 `prefixSums[3] - prefixSums[0]`，求 `[1, 3]` 是 `prefixSums[4] - prefixSums[1]`。

```go
package main

import (
	"fmt"
	"io"
)

func main() {
	var n int
	fmt.Scan(&n)
	arr := make([]int, n)
	for i := 0; i < n; i++ {
		fmt.Scan(&arr[i])
	}

	// 多开一格，prefixSums[i] 存 arr[0]...arr[i-1] 的和
	prefixSums := make([]int, n+1)
	prefixSums[0] = 0
	for i := 0; i < n; i++ {
		prefixSums[i+1] = prefixSums[i] + arr[i]
	}

	var start, end int
	for {
		_, err := fmt.Scan(&start, &end)
		if err == io.EOF {
			break
		}

		result := prefixSums[end+1] - prefixSums[start]
		fmt.Println(result)
	}
}
```

总时间复杂度 `O(n + q)`（`n` 是数组长度，`q` 是查询次数）。

静态数组（元素不会改）加频繁区间查询，基本就是前缀和的固定场景。

### 卡码网 44. 开发商购买土地

[卡码网 44. 开发商购买土地](https://kamacoder.com/problempage.php?pid=1044)

一个城市区域划分为 `n * m` 个连续区块，每个区块有土地价值权值。

要把所有区块分给 A、B 两家公司，只允许按横向或纵向切一刀分成两个子区域，每个子区域至少包含一个区块，区块不可再分。

求两家公司子区域土地总价值之差的最小值。

#### 初版尝试（有三个细节 bug）

方向是对的：先算行和与列和，各自做前缀和，再枚举横切和纵切求最小差值。

```go
// 初版代码，核心思路对了但有几处下标/边界问题
func solve(arr [][]int) int {
	n_arr := make([]int, len(arr))
	m_arr := make([]int, len(arr[0]))
	for i := 0; i < len(arr[0]); i++ {
		for j := 0; j < len(arr); j++ {
			n_arr[i] += arr[j][i]
		}
	}
	for i := 0; i < len(arr); i++ {
		for j := 0; j < len(arr[0]); j++ {
			m_arr[i] += arr[i][j]
		}
	}

	n_sums := get_sums(n_arr)
	m_sums := get_sums(m_arr)

	n_ans, m_ans := math.MaxInt, math.MaxInt

	// 横向切割
	for i := 0; i < len(arr); i++ {
		left := get_sum(n_sums, 0, i)
		right := get_sum(n_sums, i+1, len(arr)-1)
		n_ans = min(n_ans, abs(left-right))
	}

	// 纵向切割
	for i := 0; i < len(arr[0]); i++ {
		left := get_sum(m_sums, 0, i)
		right := get_sum(m_sums, i+1, len(arr[0])-1)
		m_ans = min(m_ans, abs(left-right))
	}

	return min(n_ans, m_ans)
}
```

这里踩了三个容易写错的地方：

1. **数组大小写反了**：存列和的切片长度应该是 `m`，存行和的切片长度应该是 `n`。
2. **行列前缀和用混了**：横向切割要查**行**的前缀和，纵向切割要查**列**的前缀和。
3. **循环边界越界**：必须保证两边都有区块，循环到 `n-1` 或 `m-1` 会导致另一边为空，只应该枚举到 `n-2` 和 `m-2`。

#### 修正版

改掉上面三处，再用「总和减去一部分 = 另一部分」简化计算，另外加 `n > 1`、`m > 1` 的判断防止单行或单列无法切割。

```go
package main

import (
	"fmt"
	"math"
)

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}

// 计算一维数组的前缀和
func get_prefix_sums(arr []int) []int {
	if len(arr) == 0 {
		return []int{}
	}
	sums := make([]int, len(arr))
	sums[0] = arr[0]
	for i := 1; i < len(arr); i++ {
		sums[i] = sums[i-1] + arr[i]
	}
	return sums
}

func solve(arr [][]int) int {
	n := len(arr)
	m := len(arr[0])

	// col_sums 长度为 m，row_sums 长度为 n
	col_sums := make([]int, m)
	row_sums := make([]int, n)
	for i := 0; i < n; i++ {
		for j := 0; j < m; j++ {
			row_sums[i] += arr[i][j]
			col_sums[j] += arr[i][j]
		}
	}

	col_prefix_sums := get_prefix_sums(col_sums)
	row_prefix_sums := get_prefix_sums(row_sums)

	min_diff := math.MaxInt

	// 横向切割用 row_prefix_sums，边界到 n-2
	if n > 1 {
		total_row_sum := row_prefix_sums[n-1]
		for i := 0; i < n-1; i++ {
			top_sum := row_prefix_sums[i]
			bottom_sum := total_row_sum - top_sum
			diff := abs(top_sum - bottom_sum)
			min_diff = min(min_diff, diff)
		}
	}

	// 纵向切割用 col_prefix_sums，边界到 m-2
	if m > 1 {
		total_col_sum := col_prefix_sums[m-1]
		for j := 0; j < m-1; j++ {
			left_sum := col_prefix_sums[j]
			right_sum := total_col_sum - left_sum
			diff := abs(left_sum - right_sum)
			min_diff = min(min_diff, diff)
		}
	}

	return min_diff
}
```

预处理后每次求子区域和是 `O(1)`，总体时间复杂度 `O(n * m)`。

碰到区间和、子矩阵和这类问题，先把前缀和想起来，但行和列的大小和边界得盯紧。
