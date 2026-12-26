---
title: 回溯
published: 2025-08-02
description: 组合、子集、排列、N 皇后，代码随想录回溯章的 Go 实现
category: 算法
series: 算法
seriesOrder: 1.06
track: 算法学习
subject: Go 代码随想录
tags:
  - Go
  - 代码随想录
  - 算法
unlisted: true
draft: false
---

## 模板

```c++
void backtracking(参数) {
    if (终止条件) {
        存放结果;
        return;
    }

    for (选择：本层集合中元素（树中节点孩子的数量就是集合的大小）) {
        处理节点;
        backtracking(路径，选择列表); // 递归
        回溯，撤销处理结果
    }
}
```

回溯抽象成树形结构之后，遍历过程就是：`for` 循环横向遍历，递归纵向遍历，回溯不断调整结果集。

`for` 循环的长度就是这一层的选择数，递归的深度就是树的高度（放到 N 皇后里就是棋盘的高度）。

在 Go 里写的时候有个容易写错的地方：往 `res` 里存 `path` 必须先 `make` 一份新切片再 `copy`（直接 `append(*res, *path)` 存进去的是切片引用，后面回溯修改 `path` 会把结果集里已经存好的内容一起改掉）。

## 组合模型

顺序不重要，`[1, 2]` 和 `[2, 1]` 算同一种组合。

用 `start` / `startIndex` 控制下一层只能往后选。

### 77. 组合

[题目链接](https://leetcode.cn/problems/combinations/)

给定两个整数 `n` 和 `k`，返回范围 `[1, n]` 中所有可能的 `k` 个数的组合，顺序随意。

#### 思路一：未剪枝的回溯

最直接的想法就是按 `for` 循环套模板遍历决策树。

```go
func combine(n int, k int) [][]int {
	res := [][]int{}
	path := []int{}
	// 题目保证 n、k 合法，省略检查
	backtracking(n, k, 1, &res, &path)
	return res
}

func backtracking(n int, k int, start int, res *[][]int, path *[]int) {
	// 路径长度等于 k，找到一个组合
	if len(*path) == k {
		temp := make([]int, k)
		copy(temp, *path)
		*res = append(*res, temp)
		return
	}

	// 横向遍历本层可选数字
	for i := start; i <= n; i++ {
		*path = append(*path, i)
		backtracking(n, k, i+1, res, path)
		*path = (*path)[:len(*path)-1]
	}
}
```

1. `backtracking` 带着当前路径 `path` 和下一轮起始位置 `start` 往下递归。
2. `len(*path) == k` 时复制一份 `path` 存入 `res` 并返回。
3. `for i := start; i <= n; i++` 逐个尝试选择，递归后弹出末尾元素恢复现场。

这种写法好懂，但会做不少无用功。

例如 `n = 10, k = 5`，当走到 `i = 8` 时后面只剩 `9` 和 `10`，再怎么选也凑不够 5 个数，还是会继续递归下去。

#### 思路二：回溯 + 剪枝

进入分支之前先算一下剩下的数够不够凑满 `k` 个：

1. 还需要几个数：`k - len(*path)`。
2. 从 `i` 开始还剩几个数可用：`n - i + 1`。
3. 剩下的数不够就不用进循环了，即必须满足 `n - i + 1 >= k - len(*path)`。
4. 整理不等式得到循环上界：`i <= n - (k - len(*path)) + 1`。

```go
func combine(n int, k int) [][]int {
	res := [][]int{}
	path := []int{}
	backtracking(n, k, 1, &res, &path)
	return res
}

func backtracking(n int, k int, start int, res *[][]int, path *[]int) {
	if len(*path) == k {
		temp := make([]int, k)
		copy(temp, *path)
		*res = append(*res, temp)
		return
	}

	// 动态缩小 for 循环上界
	for i := start; i <= n-(k-len(*path))+1; i++ {
		*path = append(*path, i)
		backtracking(n, k, i+1, res, path)
		*path = (*path)[:len(*path)-1]
	}
}
```

唯一的变化是 `for` 循环的终止条件。

随着 `path` 变长，`k - len(*path)` 变小，上界也会跟着放宽。

`n` 比较大的时候，这样剪掉不可能有解的分支，耗时能降很多。

### 216. 组合总和 III

[题目链接](https://leetcode.cn/problems/combination-sum-iii/)

找出所有相加之和为 `n` 的 `k` 个数的组合，只使用数字 `1` 到 `9`，每个数字最多用一次。

这题是在 77 题的基础上加了一个「总和等于 `n`」的约束。

#### 思路一：未剪枝的回溯

加一个 `sum` 参数实时记录当前路径的和。

```go
func combinationSum3(k int, n int) [][]int {
	res := [][]int{}
	path := []int{}
	backtracking(k, n, 1, &res, &path, 0)
	return res
}

func backtracking(k int, n int, start int, res *[][]int, path *[]int, sum int) {
	// 数量等于 k 且总和等于 n
	if sum == n && len(*path) == k {
		temp := make([]int, k)
		copy(temp, *path)
		*res = append(*res, temp)
		return
	}

	for i := start; i <= 9; i++ {
		sum += i
		*path = append(*path, i)
		backtracking(k, n, i+1, res, path, sum)
		sum -= i
		*path = (*path)[:len(*path)-1]
	}
}
```

1. 引入 `sum` 追踪当前 `path` 之和，回溯时要和 `path` 同步撤销（`sum -= i`）。
2. 终止条件同时检查 `sum == n && len(*path) == k`。
3. 数字固定在 `1` 到 `9`，所以上界是 `9`。

缺点和 77 题一样，`sum` 已经超过 `n` 了还会继续往深处试。

#### 思路二：双重剪枝（数量 + 和）

题目有两个约束条件（`k` 和 `n`），刚好对应两个剪枝点：

1. 按「和」剪枝：进入下一层前如果 `sum > n` 直接 `return`；在 `for` 循环里如果 `sum + i > n`，后面的 `i` 只会更大，直接 `break`。
2. 按「数量」剪枝：和 77 题完全一样，循环上界改成 `9 - (k - len(*path)) + 1`。

```go
func combinationSum3(k int, n int) [][]int {
	res := [][]int{}
	path := []int{}
	backtracking(k, n, 1, &res, &path, 0)
	return res
}

func backtracking(k int, n int, start int, res *[][]int, path *[]int, sum int) {
	// 剪枝 1：当前和已经超过目标值
	if sum > n {
		return
	}

	if sum == n && len(*path) == k {
		temp := make([]int, k)
		copy(temp, *path)
		*res = append(*res, temp)
		return
	}

	// 剪枝 2：限制 for 循环上界（数量剪枝）
	for i := start; i <= 9-(k-len(*path))+1; i++ {
		// 剪枝 3：加上 i 就超过 n，后续更大的 i 同样无解
		if sum+i > n {
			break
		}

		sum += i
		*path = append(*path, i)
		backtracking(k, n, i+1, res, path, sum)
		sum -= i
		*path = (*path)[:len(*path)-1]
	}
}
```

写回溯的时候，题目每多一个约束条件，就可以顺手看一眼它能不能拿来剪枝。

### 17. 电话号码的字母组合

[题目链接](https://leetcode.cn/problems/letter-combinations-of-a-phone-number/)

给定一个仅包含数字 `2-9` 的字符串，返回所有它能表示的字母组合，顺序随意（注意 `1` 不对应任何字母）。

#### 决策树与变量设计

输入 `"23"` 时：

- 根节点是空路径 `""`。
- 第一层处理数字 `'2'`，有 `'a'`、`'b'`、`'c'` 三个分支。
- 第二层处理数字 `'3'`，例如第一步选了 `'a'`，这一层再展开 `'d'`、`'e'`、`'f'`。
- 路径长度等于 `len(digits)` 时到达叶子节点，得到 `"ad"`、`"ae"`、`"af"` 等结果。

需要维护的变量：

1. `digits`：输入的数字字符串，决定树有多少层。
2. `start`（或叫 `index`）：当前处理到第几个数字。这里要注意，它和组合题里的 `start` 含义不同——组合题是「从数组哪个下标开始往后选」，这里是「正在处理第几个数字」。
3. `path`：用 `[]byte` 记录当前拼出的字符序列，方便 `append` 和截断（比频繁拼 `string` 省内存）。
4. `res`：`[]string` 存放所有完整结果。
5. `mp`：`map[byte]string` 存按键到字母的映射（`map` 在 Go 里是引用类型，直接值传递即可）。

#### 边界与剪枝

- 如果 `len(digits) == 0`，直接返回空切片 `[]string{}`。
- 这题的目标是输出全部组合，不存在无效分支，所以不需要剪枝。

```go
func letterCombinations(digits string) []string {
	if len(digits) == 0 {
		return []string{}
	}

	res := []string{}
	path := []byte{}
	mp := map[byte]string{
		'2': "abc",
		'3': "def",
		'4': "ghi",
		'5': "jkl",
		'6': "mno",
		'7': "pqrs",
		'8': "tuv",
		'9': "wxyz",
	}

	backtracking(digits, &res, &path, mp, 0)
	return res
}

func backtracking(digits string, res *[]string, path *[]byte, mp map[byte]string, start int) {
	// 终止条件：所有数字都处理完
	if len(*path) == len(digits) {
		tmp := make([]byte, len(*path))
		copy(tmp, *path)
		*res = append(*res, string(tmp))
		return
	}

	// 取当前数字对应的字母集合
	letters := mp[digits[start]]

	for i := 0; i < len(letters); i++ {
		*path = append(*path, letters[i])
		backtracking(digits, res, path, mp, start+1)
		*path = (*path)[:len(*path)-1]
	}
}
```

### 39. 组合总和

[题目链接](https://leetcode.cn/problems/combination-sum/)

给一个无重复元素的整数数组 `candidates` 和目标值 `target`，找出所有和为 `target` 的不同组合。同一个数字可以无限次重复选取。

#### 容易写错的地方

1. 运算符优先级：写 `*candidates[i]` 会编译报错，因为 Go 里 `[i]` 的优先级高于 `*`，必须写成 `(*candidates)[i]`。
2. 循环边界：写成 `i <= len(*candidates)` 会越界 panic，必须是 `i < len(...)`。
3. 排序与剪枝：如果写成 `if sum > target { break }` 有两个问题。一是检查的是上一轮累加完的 `sum`，不够及时；二是如果数组没排序（例如 `[7, 2, 3]`），遇到 `7` 直接 `break` 会把后面的 `2` 和 `3` 漏掉。

先排序，再在循环里预判 `candidates[i] > target`（或 `sum + candidates[i] > target`），确认后面的数只会更大之后才 `break`。

#### 核心改动

和前面的组合题比，这题允许同一个数字反复取。

代码上的区别就一处：递归调用时下一层传 `i`，不是 `i + 1`。

另外可以把 `sum` 参数省掉，直接传 `target - candidates[i]`，终止条件简化为 `target == 0`。

```go
import "sort"

func combinationSum(candidates []int, target int) [][]int {
	res := [][]int{}
	path := []int{}

	// 排序是循环内 break 剪枝的前提
	sort.Ints(candidates)

	backtracking(candidates, target, &res, path, 0)
	return res
}

func backtracking(candidates []int, target int, res *[][]int, path []int, start int) {
	if target == 0 {
		tmp := make([]int, len(path))
		copy(tmp, path)
		*res = append(*res, tmp)
		return
	}

	for i := start; i < len(candidates); i++ {
		// 数组已排序，当前值大于剩余 target 时后续数字更大，直接 break
		if candidates[i] > target {
			break
		}

		path = append(path, candidates[i])
		// 允许重复选取，下一层仍从 i 开始
		backtracking(candidates, target-candidates[i], res, path, i)
		path = path[:len(path)-1]
	}
}
```

（`candidates` 和 `path` 这里不用传指针也行，写起来更简洁；只要往 `res` 里存之前做好 `copy` 就不会互相影响。）

### 40. 组合总和 II

[题目链接](https://leetcode.cn/problems/combination-sum-ii/)

给定可能有重复数字的数组 `candidates` 和目标数 `target`，找出所有和为 `target` 的组合。每个数字在每个组合中只能使用一次，且解集不能包含重复组合。

#### 去重逻辑

这题把组合系列三个约束叠在了一起：和等于 `target`、每个数只能用一次、输入有重复但结果不能重复。

做法分两步，缺一不可：

1. 先 `sort.Ints(candidates)` 排序，让相同数字挨在一起。
2. 在 `for` 循环里加树层去重判断：

```go
if i > start && candidates[i] == candidates[i-1] {
	continue
}
```

拆开看两种情况：

- `i == start`：这是进入当前层递归后的第一个选择。就算 `candidates[i]` 和上一层选的数相同（例如组合 `[2(第1个), 2(第2个)]`），也必须选，否则会漏解。
- `i > start`：说明是在同一层的 `for` 循环里横向往后移。如果 `candidates[i] == candidates[i-1]`，说明同层前面已经试过一样的值了，继续选会产生完全相同的分支，直接 `continue`。

举个例子：`[1, 2, 2, 2]`，选了 `[1, 2(第1个)]` 之后，回溯到 `[1]` 的那一层时不会再选 `[1, 2(第2个)]` 和 `[1, 2(第3个)]`；同时也不会错过同一枝上的 `[2(第1个), 2(第2个)]`。

```go
import "sort"

func combinationSum2(candidates []int, target int) [][]int {
	res := [][]int{}
	path := []int{}

	sort.Ints(candidates)
	backtracking(candidates, target, &res, path, 0)
	return res
}

func backtracking(candidates []int, target int, res *[][]int, path []int, start int) {
	if target == 0 {
		tmp := make([]int, len(path))
		copy(tmp, path)
		*res = append(*res, tmp)
		return
	}

	for i := start; i < len(candidates); i++ {
		if candidates[i] > target {
			break
		}

		// 树层去重
		if i > start && candidates[i] == candidates[i-1] {
			continue
		}

		path = append(path, candidates[i])
		// 每个元素只能用一次，下一层从 i+1 开始
		backtracking(candidates, target-candidates[i], res, path, i+1)
		path = path[:len(path)-1]
	}
}
```

## 分割模型

把字符串切成若干合法的小段，`for` 循环的下标 `i` 表示当前这一刀的切割终点，子串为 `s[startIndex : i+1]`。

### 131. 分割回文串

[题目链接](https://leetcode.cn/problems/palindrome-partitioning/)

给你一个字符串 `s`，将 `s` 分割成一些子串，使每个子串都是回文串，返回所有可能的分割方案。

#### 思路拆解

1. `backtracking(startIndex)` 表示从 `startIndex` 到字符串末尾找出所有回文分割方案。
2. 终止条件：`startIndex == len(s)`，说明整条字符串切完了，复制 `path` 存入 `res` 并返回。
3. `for i := startIndex; i < len(s); i++` 枚举第一刀切在哪里，对应子串 `s[startIndex : i+1]`。
4. 用 `isPalindrome(s, startIndex, i)` 检查这段子串是不是回文；不是就直接 `continue` 继续往后扩切割点。
5. 是回文就加入 `path`，递归处理剩下的部分 `backtracking(s, res, path, i+1)`，回来后撤销选择。

`isPalindrome` 直接按字节对比，对纯英文/ASCII 最省事；如果要支持中文等多字节字符，需要先把 `s` 一次性转成 `[]rune`。

```go
func partition(s string) [][]string {
	res := [][]string{}
	path := []string{}
	backtracking(s, &res, &path, 0)
	return res
}

func backtracking(s string, res *[][]string, path *[]string, startIndex int) {
	if startIndex == len(s) {
		tmp := make([]string, len(*path))
		copy(tmp, *path)
		*res = append(*res, tmp)
		return
	}

	for i := startIndex; i < len(s); i++ {
		if isPalindrome(s, startIndex, i) {
			str := s[startIndex : i+1]
			*path = append(*path, str)
			backtracking(s, res, path, i+1)
			*path = (*path)[:len(*path)-1]
		} else {
			continue
		}
	}
}

// 双指针判断 s[left..right] 是否为回文串（仅适用于单字节字符）
func isPalindrome(s string, left int, right int) bool {
	for left < right {
		if s[left] != s[right] {
			return false
		}
		left++
		right--
	}
	return true
}
```

（原笔记代码块顶部多了一行未使用的 `import "strings"`，这里去掉了。）

### 93. 复原 IP 地址

[题目链接](https://leetcode.cn/problems/restore-ip-addresses/description/)

有效 IP 地址由 4 个 `0` 到 `255` 之间的整数组成，用 `'.'` 分隔，不能有前导 `0`。给定只含数字的字符串 `s`，返回所有可能的有效 IP 地址。

#### 思路与剪枝

1. 本质还是切割问题，只不过固定要切成 4 段。
2. 入口先卡总长度：`len(s) < 4 || len(s) > 12` 直接返回空结果。
3. 终止条件要同时满足 `len(*path) == 4 && start == len(s)`；如果只满足其中一个（`len(*path) == 4 || start == len(s)`），说明段数够了但字符没用完，或者字符用完了但不足 4 段，提前 `return`。
4. 每段长度只能是 1 到 3 位，所以循环条件限制为 `i < len(s) && i < start+3`（等价于 `i <= start+2`）。
5. 合法性校验有两个条件：数值在 `0` 到 `255` 之间；长度大于 1 时不能以 `'0'` 开头。

关于合法性校验，最初写的正向判断是：

```go
if (len(cur_left) == 1 && cur_num == 0) ||
	(cur_num != 0 && !strings.HasPrefix(cur_left, "0") && cur_num <= 255 && cur_num > 0)
```

意思就是：要么是单独一个 `'0'`，要么不是 `0`、不以 `'0'` 开头、且在 `1` 到 `255` 之间。

反过来写反向排除会更短，而且遇到前导零或超过 255 时可以直接 `break`（因为往后拼更多字符只会继续不合法）：

1. `if len(segment) > 1 && segment[0] == '0'` -> `break`。
2. `if num > 255` -> `break`。

#### 写法一：原始版本（无提前剪枝）

```go
import (
	"strconv"
	"strings"
)

func restoreIpAddresses(s string) []string {
	res := []string{}
	path := []string{}
	backtracking(s, &res, &path, 0)
	return res
}

func backtracking(s string, res *[]string, path *[]string, start int) {
	if len(*path) == 4 && start == len(s) {
		cmp := make([]string, 4)
		copy(cmp, *path)
		curRes := strings.Join(cmp, ".")
		*res = append(*res, curRes)
	}

	for i := start; i < len(s) && i <= start+2; i++ {
		curLeft := s[start : i+1]
		curNum, _ := strconv.Atoi(curLeft)
		if (len(curLeft) == 1 && curNum == 0) || (curNum != 0 && !strings.HasPrefix(curLeft, "0") && curNum <= 255 && curNum > 0) {
			*path = append(*path, curLeft)
		} else {
			continue
		}
		backtracking(s, res, path, i+1)
		*path = (*path)[:len(*path)-1]
	}
}
```

#### 写法二：加长度剪枝和提前返回（保留正向判断）

（原笔记里这一版的函数名误写成了 `combinationSum2`，这里改回 `restoreIpAddresses`。）

```go
import (
	"strconv"
	"strings"
)

func restoreIpAddresses(s string) []string {
	res := []string{}
	path := []string{}

	if len(s) < 4 || len(s) > 12 {
		return res
	}

	backtracking(s, &res, &path, 0)
	return res
}

func backtracking(s string, res *[]string, path *[]string, start int) {
	if len(*path) == 4 && start == len(s) {
		*res = append(*res, strings.Join(*path, "."))
		return
	}

	if len(*path) == 4 || start == len(s) {
		return
	}

	for i := start; i < len(s) && i < start+3; i++ {
		curLeft := s[start : i+1]
		curNum, _ := strconv.Atoi(curLeft)

		if (len(curLeft) == 1 && curNum == 0) || (curNum != 0 && !strings.HasPrefix(curLeft, "0") && curNum <= 255 && curNum > 0) {
			*path = append(*path, curLeft)
		} else {
			continue
		}

		backtracking(s, res, path, i+1)
		*path = (*path)[:len(*path)-1]
	}
}
```

#### 写法三：校验拆分版（推荐）

```go
import (
	"strconv"
	"strings"
)

func restoreIpAddresses(s string) []string {
	res := []string{}
	path := []string{}

	if len(s) < 4 || len(s) > 12 {
		return res
	}

	backtracking(s, &res, &path, 0)
	return res
}

func backtracking(s string, res *[]string, path *[]string, start int) {
	if len(*path) == 4 && start == len(s) {
		*res = append(*res, strings.Join(*path, "."))
		return
	}

	if len(*path) == 4 || start == len(s) {
		return
	}

	for i := start; i < len(s) && i < start+3; i++ {
		segment := s[start : i+1]

		// 1. 长度大于 1 且以 '0' 开头，后续 "0xx" 同样不合法，直接 break
		if len(segment) > 1 && segment[0] == '0' {
			break
		}

		// 2. 转成整数
		num, _ := strconv.Atoi(segment)

		// 3. 数值大于 255，后续更长的段同样超界，直接 break
		if num > 255 {
			break
		}

		*path = append(*path, segment)
		backtracking(s, res, path, i+1)
		*path = (*path)[:len(*path)-1]
	}
}
```

## 子集模型

子集和组合的区别在收集结果的位置：组合只在叶子节点收集，子集是决策树上每个节点都收集。

### 78. 子集

[题目链接](https://leetcode.cn/problems/subsets/)

给定整数数组 `nums`，元素互不相同，返回所有可能的子集（幂集），不能有重复子集。

#### 容易写错的地方

一开始想套组合题模板，写成了：

```go
// 错误写法
if len(*path) != 0 {
	// 收集结果...
	return // 提前返回了
}
```

这样一找到 `[1]` 就立刻 `return`，后面 `[1, 2]`、`[1, 2, 3]` 全被漏掉了。

#### 思路

以 `[1, 2, 3]` 为例：

- 根节点 `[]` 是空集，算答案。
- 第一层 `[1]` 算答案。
- 第二层 `[1, 2]` 也算答案。

所以收集和终止要分开：

- 进入 `backtracking` 函数第一件事就是复制 `path` 存入 `res`（沿途收集）。
- 不用写显式 `return`，当 `start >= len(nums)` 时 `for` 循环不会执行，递归自然返回（隐式终止）。
- 元素不可复用，递归传 `i + 1`。

```go
func subsets(nums []int) [][]int {
	res := [][]int{}
	path := []int{}
	backtracking(nums, &res, &path, 0)
	return res
}

func backtracking(nums []int, res *[][]int, path *[]int, start int) {
	// 每个节点都是合法子集，进入即收集
	tmp := make([]int, len(*path))
	copy(tmp, *path)
	*res = append(*res, tmp)

	// start >= len(nums) 时循环不执行，自动返回
	for i := start; i < len(nums); i++ {
		*path = append(*path, nums[i])
		backtracking(nums, res, path, i+1)
		*path = (*path)[:len(*path)-1]
	}
}
```

### 90. 子集 II

[题目链接](https://leetcode.cn/problems/subsets-ii/)

给定可能包含重复元素的整数数组 `nums`，返回所有不重复的子集。

#### 思路

把 78 题的「沿途收集」和 40 题的「排序 + 树层去重」拼起来就行：

1. 直接用 78 题代码跑 `[1, 2, 2]` 会得到两个 `[1, 2]`。
2. 必须先 `sort.Ints(nums)`。不排序的话，像 `[4, 1, 4]` 这种相同的元素不挨着，和前一个元素比较就会失效。
3. 在 `for` 循环里加 `if i > start && nums[i] == nums[i-1] { continue }`。

拿 `[2, 2]` 走一遍：

- 选第一个 `2` 之后进入下一层，此时 `start = 1, i = 1`，`i > start` 不成立，第二个 `2` 正常被选，得到 `[2, 2]`。
- 回溯到第一层后，`start = 0, i = 1`，`i > start` 成立且 `nums[1] == nums[0]`，第二个 `2` 作为同层分支被跳过。

```go
import "sort"

func subsetsWithDup(nums []int) [][]int {
	res := [][]int{}
	path := []int{}

	sort.Ints(nums)
	backtracking(nums, &res, &path, 0)
	return res
}

func backtracking(nums []int, res *[][]int, path *[]int, start int) {
	tmp := make([]int, len(*path))
	copy(tmp, *path)
	*res = append(*res, tmp)

	for i := start; i < len(nums); i++ {
		// 树层去重
		if i > start && nums[i] == nums[i-1] {
			continue
		}

		*path = append(*path, nums[i])
		backtracking(nums, res, path, i+1)
		*path = (*path)[:len(*path)-1]
	}
}
```

### 491. 递增子序列

[题目链接](https://leetcode.cn/problems/non-decreasing-subsequences/)

给定整型数组 `nums`，返回所有不同的非递减子序列（相等也算非递减），长度至少为 `2`。

#### 为什么结果里可以有 `[7, 7]`

写完之后很容易疑惑：结果里有 `[7, 7]`，是不是去重没生效？

其实要分清两种重复：

1. 解集中的重复（要去掉）：例如 `nums = [4, 7, 4]`，不能同时出现第一个 `4` 组成的 `[4, 7]` 和第二个 `4` 组成的 `[4, 7]`。
2. 子序列内部的重复元素（允许）：例如 `nums = [4, 7, 7]`，`7 >= 7` 符合非递减定义，`[4, 7, 7]` 是合法结果。

这题**不能排序**（排序会改变原数组顺序，破坏子序列的定义），所以没法用 `nums[i] == nums[i-1]` 去重。

解决办法是在每一层递归里开一个局部的 `usedMap := make(map[int]bool)`：

- 在当前层选第一个 `7` 后标记 `usedMap[7] = true`，防止同一层再选第二个 `7` 开启重复分支。
- 进入下一层递归后会创建一个全新的空 `usedMap`，遇到第二个 `7` 时它是没见过的，所以能正常拼出 `[4, 7, 7]`。

#### 框架要点

- 沿途收集：`len(*path) >= 2` 就收集，不 `return`。
- 非递减校验：`len(*path) > 0 && nums[i] < (*path)[len(*path)-1]` 就 `continue`。
- 树层去重：`usedMap` 声明在 `for` 循环外面、`backtracking` 里面，每层独立一份，不需要回溯时 `delete`。

```go
func findSubsequences(nums []int) [][]int {
	res := [][]int{}
	path := []int{}
	backtracking(nums, &res, &path, 0)
	return res
}

func backtracking(nums []int, res *[][]int, path *[]int, startIndex int) {
	if len(*path) >= 2 {
		tmp := make([]int, len(*path))
		copy(tmp, *path)
		*res = append(*res, tmp)
	}

	if startIndex == len(nums) {
		return
	}

	// 局部 map，只负责当前这一层的去重
	usedMap := make(map[int]bool)

	for i := startIndex; i < len(nums); i++ {
		// 非递减校验
		if len(*path) > 0 && nums[i] < (*path)[len(*path)-1] {
			continue
		}

		// 本层去重校验
		if _, ok := usedMap[nums[i]]; ok {
			continue
		}

		usedMap[nums[i]] = true

		*path = append(*path, nums[i])
		backtracking(nums, res, path, i+1)
		*path = (*path)[:len(*path)-1]
	}
}
```

（原代码注释里写了一句「这里会收集到重复的解，更优做法是用 map 对 res 去重」，其实有了本层 `usedMap` 之后就已经不会产生重复解了。）

## 排列模型

顺序很重要，`[1, 2]` 和 `[2, 1]` 是两种不同的答案。

### 46. 全排列

[题目链接](https://leetcode.cn/problems/permutations/)

给定不含重复数字的数组 `nums`，返回所有可能的全排列。

#### 和组合、子集的三点差异

1. 去掉 `startIndex`：每一层都能从整个数组里选，所以 `for` 循环每次都从 `0` 开始。
2. 需要记录「已用清单」：防止同一个排列里出现重复数字（如 `[1, 1, 2]`）。无重复数字时可以用 `map[int]bool`。
3. 回溯时必须同步撤销标记：弹出 `path` 末尾元素的同时，要 `delete(usedMap, nums[i])`（或设为 `false`），把数字还回可用池，后续分支才能拼出 `[2, 1, 3]`。

`path` 的变化肉眼可见，很容易记得回滚；`usedMap` 更容易漏，两个要成对写。

```go
func permute(nums []int) [][]int {
	res := [][]int{}
	path := []int{}
	usedMap := make(map[int]bool)
	backtracking(nums, &res, &path, usedMap)
	return res
}

func backtracking(nums []int, res *[][]int, path *[]int, usedMap map[int]bool) {
	if len(*path) == len(nums) {
		tmp := make([]int, len(nums))
		copy(tmp, *path)
		*res = append(*res, tmp)
		return
	}

	// 每一层都从 0 开始遍历
	for i := 0; i < len(nums); i++ {
		if usedMap[nums[i]] {
			continue
		}

		*path = append(*path, nums[i])
		usedMap[nums[i]] = true

		backtracking(nums, res, path, usedMap)

		*path = (*path)[:len(*path)-1]
		delete(usedMap, nums[i])
	}
}
```

### 47. 全排列 II

[题目链接](https://leetcode.cn/problems/permutations-ii/)

给定可能包含重复数字的序列 `nums`，返回所有不重复的全排列。

#### 容易写错的地方

1. 一开始想用 `map[int][]int` 存每个重复数字的所有下标，再配 `Contains` 和 `removeElement` 维护，代码会变得很乱。
2. 混淆值清单和位置清单：写出 `mp[nums[i]]` 和 `mp[i]` 混用的判断。有重复数字时，只追踪**位置**是否被使用（`used []bool`）最清晰。
3. 把两个判断错用 `||` 合并（如 `if i > 0 && nums[i-1] == nums[i] || used[i-1]`）。这两个检查有先后关系，应该拆成两个串联的 `if`。

#### 思路

1. 先 `sort.Ints(nums)`，让相同元素挨在一起。
2. 用 `used []bool` 按位置记录当前路径已选的元素。
3. `for` 循环里过两道检查：
   - `if used[i]`：当前位置已经用过了，跳过。
   - `if i > 0 && nums[i] == nums[i-1] && !used[i-1]`：当前数和前一个数一样，且前一个数刚回溯回来是空闲状态（`!used[i-1]`），说明以它为开头的分支已经走完，跳过。

举个例子：`nums = [1, 2, 2']`。

走完 `[1, 2, 2']` 回溯到 `path = [1]` 时，`used` 为 `[true, false, false]`。

此时 `i = 2`（准备选 `2'`），`nums[2] == nums[1]` 且 `used[1] == false`，说明第一个 `2` 的分支已经全部遍历完了，跳过 `2'` 就不会生成重复排列。

```go
import "sort"

func permuteUnique(nums []int) [][]int {
	sort.Ints(nums)
	res := [][]int{}
	path := []int{}
	used := make([]bool, len(nums))
	backtracking(nums, &res, &path, used)
	return res
}

func backtracking(nums []int, res *[][]int, path *[]int, used []bool) {
	if len(*path) == len(nums) {
		tmp := make([]int, len(nums))
		copy(tmp, *path)
		*res = append(*res, tmp)
		return
	}

	for i := 0; i < len(nums); i++ {
		// 1. 当前位置已被使用
		if used[i] {
			continue
		}

		// 2. 树层去重：前一个相同元素已回溯释放
		if i > 0 && nums[i] == nums[i-1] && !used[i-1] {
			continue
		}

		*path = append(*path, nums[i])
		used[i] = true

		backtracking(nums, res, path, used)

		*path = (*path)[:len(*path)-1]
		used[i] = false
	}
}
```

## 棋盘问题

### 51. N 皇后

[题目链接](https://leetcode.cn/problems/n-queens/)

将 `n` 个皇后放在 `n×n` 的棋盘上，彼此不能在同一行、同一列或同一斜线。返回所有不同的解法。

#### 容易写错的地方

1. 一开始按二维数组用嵌套 `for` 循环枚举每个格子，状态传递和终止条件都会变得非常复杂。其实一行只能放一个皇后，把问题简化成「第 `row` 行放在哪一列 `col`」就清晰了。
2. 斜线冲突判断：
   - 左上到右下（`\`）同一斜线上的格子，满足 `row - col` 相等。
   - 右上到左下（`/`）同一斜线上的格子，满足 `row + col` 相等。
3. 写实现时容易犯的小笔误：`false` 拼成 `flase`、`notes` 写成 `note`、`getQ` 漏传 `n`、混淆 rune `'Q'` 和 string `"."`、循环边界 `k <= i` 和 `k < i` 差一位。

#### 思路

1. `backtracking(row)` 负责确定第 `row` 行的皇后位置；`notes` 数组存备忘录，`notes[row] = col`。
2. `for col := 0; col < n; col++` 遍历当前行的每一列。
3. `check` 只需要检查已放置的 `0` 到 `row - 1` 行，看是否同列、同主对角线或同副对角线。
4. 通过检查就记录 `notes[row] = col`、把该行字符串放进 `path`、递归 `row + 1`，回来后弹出 `path`（`notes[row]` 下次循环会直接覆盖，显式重置也行）。
5. `row == n` 时复制 `path` 存入 `res`。

```go
func solveNQueens(n int) [][]string {
	res := [][]string{}
	path := []string{}
	// notes[row] = col 表示第 row 行的皇后放在第 col 列
	notes := make([]int, n)

	backtracking(n, &notes, &res, &path, 0)
	return res
}

func backtracking(n int, notes *[]int, res *[][]string, path *[]string, row int) {
	if row == n {
		tmp := make([]string, n)
		copy(tmp, *path)
		*res = append(*res, tmp)
		return
	}

	for col := 0; col < n; col++ {
		if !check(notes, row, col) {
			continue
		}

		(*notes)[row] = col
		*path = append(*path, getQ(col, n))

		backtracking(n, notes, res, path, row+1)

		*path = (*path)[:len(*path)-1]
		// (*notes)[row] = 0 // 下次循环会覆盖，写上更直观
	}
}

// 构造 "...Q.." 形式的一行
func getQ(col int, n int) string {
	tmp := make([]rune, n)
	for k := 0; k < n; k++ {
		tmp[k] = '.'
	}
	tmp[col] = 'Q'
	return string(tmp)
}

// 检查 (row, col) 是否与 0..row-1 行的皇后冲突
func check(notes *[]int, row int, col int) bool {
	for prevRow := 0; prevRow < row; prevRow++ {
		prevCol := (*notes)[prevRow]
		// 同列 / 左上 - 右下斜线 / 右上 - 左下斜线
		if prevCol == col || prevRow-prevCol == row-col || prevRow+prevCol == row+col {
			return false
		}
	}
	return true
}
```

## 总结

回溯本质上是有组织的暴力枚举，离不开三步：做出选择（`append`）、递归前进（`backtracking`）、撤销选择（弹出并还原状态）。

几类题型归拢一下：

1. **组合 / 子集模型**（顺序不重要）：
   - 基础版：用 `startIndex` 控制只往后选，下一层传 `i + 1`。
   - 元素可重复使用（组合总和）：下一层传 `i`。
   - 子集：每个节点都是答案，在函数入口收集 `path`。
   - 去重版（组合总和 II / 子集 II）：先 `sort.Ints(nums)`，再加 `if i > start && nums[i] == nums[i-1] { continue }`。
2. **排列模型**（顺序重要）：
   - 基础版（全排列）：去掉 `startIndex`，每层 `for` 从 `0` 开始，加 `used`（`[]bool` 或 `map`）记录当前路径已用元素，回溯同步撤销。
   - 去重版（全排列 II）：先排序，用 `used []bool` 按位置记录，依次检查 `if used[i]` 和 `if i > 0 && nums[i] == nums[i-1] && !used[i-1]`。
3. **分割模型**：
   - `for` 的 `i` 是切割终点，切 `s[startIndex : i+1]`，递归传 `i + 1`。
   - 难点在合法性校验（回文判断、IP 段前导零和 `0~255` 范围）。

快速对照表：

| 遇到什么题 | 特征 | 常用写法 |
| --- | --- | --- |
| 组合 / 子集 | 顺序不重要，`[1,2]` 和 `[2,1]` 一样 | 用 `startIndex`，递归传 `i+1` |
| 排列 | 顺序重要，`[1,2]` 和 `[2,1]` 不同 | `for` 从 `0` 开始，加 `used` 清单 |
| 分割 | 把整体切成几块 | `for` 的 `i` 是切割点，递归传 `i+1` |
| 元素可重复使用 | 例如组合总和 I | 递归传 `i` 而不是 `i+1` |
| 输入有重复，解集不能重复 | 例如子集 II、排列 II | 先排序，再加 `if i > start ...` 或 `if i > 0 ...` 树层去重 |
| 不能排序去重 | 例如递增子序列 | 在每层内部建局部 `map` 记录本层用过的数字 |

差不多就是这样。
