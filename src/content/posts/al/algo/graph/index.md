---
title: 图论
published: 2025-08-31
description: 深搜、广搜与岛屿类问题，代码随想录图论章的 Go 实现
category: 算法
series: 算法
seriesOrder: 1.10
track: 算法学习
subject: Go 代码随想录
tags:
  - Go
  - 代码随想录
  - 算法
unlisted: true
draft: false
---

## 深搜理论模板

```cpp
void dfs(参数) {
	if (终止条件) {
		存放结果;
		return;
	}

	for (选择：本节点所连接的其他节点) {
		处理节点;
		dfs(图，选择的节点); // 递归
		回溯，撤销处理结果
	}
}
```

## 797. 所有可能的路径

[题目链接：797. 所有可能的路径](https://leetcode.cn/problems/all-paths-from-source-to-target/)

### 思路

输入 `graph` 是有向无环图（DAG）：

- 有向：只能顺着边走。
- 无环：不会兜圈子，所以不用开 `visited` 数组。

目标是找出从 `0` 到 `n-1` 的所有路径，直接上回溯（DFS）：

1. 从节点 `x` 选一个邻居 `node` 走过去。
2. 把 `node` 加进 `path`。
3. 递归 `dfs(node)`。
4. 如果 `x == n-1`，复制一份 `path` 塞进 `result` 后返回。
5. 递归返回后撤销最后一个元素（`path = path[:len(path)-1]`），继续试下一个邻居。

```go
package main

func allPathsSourceTarget(graph [][]int) [][]int {
	result := [][]int{}
	path := []int{0}
	n := len(graph)

	var dfs func(x int)
	dfs = func(x int) {
		if x == n-1 {
			tmp := make([]int, len(path))
			copy(tmp, path)
			result = append(result, tmp)
			return
		}

		for _, node := range graph[x] {
			path = append(path, node)
			dfs(node)
			path = path[:len(path)-1] // 回溯
		}
	}

	dfs(0)
	return result
}
```

### 容易写错的地方

- **直接 `result = append(result, path)`**：Go 切片是共享底层数组的，后续修改 `path` 会把之前存进 `result` 的路径一起改掉，必须 `make` 新切片再 `copy` 一份快照。
- **漏掉 `path = path[:len(path)-1]`**：不回溯的话所有分支的节点都会混进同一条路径里。
- 邻接表直接 `for _, node := range graph[x]` 遍历当前节点的邻居就行。

## 卡码网 99. 岛屿数量（DFS）

[题目链接：卡码网 99. 岛屿数量](https://kamacoder.com/problempage.php?pid=1171)

本质是数图的连通分量：外层双循环负责巡视地图，每遇到一个没访问过的陆地 `1`，`result++`，标记自己，然后派 `dfs` 把连在一起的整块陆地全标上 `visit = true`。

### 调试时踩过的 4 个坑

1. **`dir` 数组下标用反**：一开始写成 `dir[0][i]` 和 `dir[1][i]`，实际 `dir[i]` 才是一个完整方向，`dir[i][0]` 和 `dir[i][1]` 分别是 `x`、`y` 的偏移量。
2. **`dfs` 作用域**：最初写在 `solve` 外面拿不到 `n`、`m`、`visit`、`graph`，改成 `solve` 内部的闭包函数直接引用方便很多。
3. **`n` 和 `m` 边界搞反**：`x` 对应行数 `n`，`y` 对应列数 `m`，别写反成 `nextx >= m` 和 `nexty >= n`。
4. **把判断放到了 `for` 循环外面**：必须每算出一个方向立刻检查越界、是否陆地、是否未访问，放在循环外就只处理最后一个方向了。

### Go 实现

```go
package main

import (
	"fmt"
)

var dir = [][]int{
	{0, 1}, {1, 0}, {-1, 0}, {0, -1},
}

func solve() {
	var n, m int
	fmt.Scanln(&n, &m)

	graph := make([][]int, n)
	visit := make([][]bool, n)

	for i := 0; i < n; i++ {
		graph[i] = make([]int, m)
		visit[i] = make([]bool, m)
	}

	for i := 0; i < n; i++ {
		for j := 0; j < m; j++ {
			fmt.Scan(&graph[i][j])
		}
	}

	result := 0

	var dfs func(x, y int)
	dfs = func(x, y int) {
		for i := 0; i < 4; i++ {
			nextx := x + dir[i][0]
			nexty := y + dir[i][1]

			if (nextx < 0 || nextx >= n) || (nexty < 0 || nexty >= m) {
				continue
			}

			if !visit[nextx][nexty] && graph[nextx][nexty] == 1 {
				visit[nextx][nexty] = true
				dfs(nextx, nexty)
			}
		}
	}

	for i := 0; i < n; i++ {
		for j := 0; j < m; j++ {
			if !visit[i][j] && graph[i][j] == 1 {
				result++
				visit[i][j] = true
				dfs(i, j)
			}
		}
	}

	fmt.Println(result)
}

func main() {
	solve()
}
```

## 卡码网 99. 岛屿数量（BFS）

同样的岛屿数量问题，换成广度优先搜索（队列）实现。

容易写错的地方是：**入队时就必须立刻标 `visit = true`**（包括起点在调用 `bfs` 之前先标），否则同一个格子会被相邻节点反复塞进队列。

```go
package main

import (
	"fmt"
)

var dir = [][]int{
	{0, 1}, {1, 0}, {-1, 0}, {0, -1},
}

func solve() {
	var n, m int
	fmt.Scanln(&n, &m)

	graph := make([][]int, n)
	visit := make([][]bool, n)

	for i := 0; i < n; i++ {
		graph[i] = make([]int, m)
		visit[i] = make([]bool, m)
	}

	for i := 0; i < n; i++ {
		for j := 0; j < m; j++ {
			fmt.Scan(&graph[i][j])
		}
	}

	result := 0

	var bfs func(x, y int)
	bfs = func(x, y int) {
		queue := [][]int{}
		queue = append(queue, []int{x, y})

		for len(queue) > 0 {
			cur := queue[0]
			queue = queue[1:]

			currx := cur[0]
			curry := cur[1]

			for i := 0; i < 4; i++ {
				nextx := currx + dir[i][0]
				nexty := curry + dir[i][1]

				if nextx < 0 || nextx >= n || nexty < 0 || nexty >= m {
					continue
				}
				if !visit[nextx][nexty] && graph[nextx][nexty] == 1 {
					queue = append(queue, []int{nextx, nexty})
					visit[nextx][nexty] = true
				}
			}
		}
	}

	for i := 0; i < n; i++ {
		for j := 0; j < m; j++ {
			if !visit[i][j] && graph[i][j] == 1 {
				// 必须先标记再调用 bfs，防止起点重复入队
				visit[i][j] = true
				result++
				bfs(i, j)
			}
		}
	}

	fmt.Println(result)
}

func main() {
	solve()
}
```

### 深搜 / 回溯 与 广搜 / 层次遍历 对比

- **DFS 与回溯**：回溯是解题框架，DFS 是具体往里搜的动作（回溯 = DFS 前进 + 状态重置后退），靠递归（隐式调用栈），代码短。
- **BFS 与层次遍历**：层次遍历就是 BFS 用在树上的特例，思路和代码完全一样，靠手动维护队列。

代码差别一眼看出来：

```go
// DFS：直接递归调用自己，一路扎到底
var dfs func(x, y int)
dfs = func(x, y int) {
	// ...边界和条件判断...
	if !visit[nextx][nexty] && graph[nextx][nexty] == 1 {
		visit[nextx][nexty] = true
		dfs(nextx, nexty)
	}
}
```

```go
// BFS：自己维护队列，循环出队入队
var bfs func(x, y int)
bfs = func(x, y int) {
	queue := [][]int{}
	queue = append(queue, []int{x, y})

	for len(queue) > 0 {
		cur := queue[0]
		queue = queue[1:]

		// ...
		if !visit[nextx][nexty] && graph[nextx][nexty] == 1 {
			queue = append(queue, []int{nextx, nexty})
			visit[nextx][nexty] = true
		}
	}
}
```

| 特性 | DFS / 回溯 | BFS / 层次遍历 |
| :--- | :--- | :--- |
| 策略 | 一条路走到黑再退回来 | 一层一层往外扩 |
| 数据结构 | 栈（递归隐式实现） | 队列（手动维护） |
| 代码特点 | 简短，递归栈有时不好调试 | 步骤明确，代码稍长 |
| 适用场景 | 找所有解、排列组合、路径 | 无权图最短路径、层序问题 |

## 卡码网 100. 岛屿的最大面积

（对应源文件 `4_岛屿all.md`，原文件只有 Go 代码。）

在岛屿数量 DFS 模板上加一个 `cnt`：每发现一个新岛屿就把 `cnt` 重置为 `1`，`dfs` 每扩展一格 `cnt += 1`，搜完更新 `result = max(cnt, result)`。

```go
package main

import (
	"fmt"
)

var dir = [][]int{
	{0, 1}, {1, 0}, {-1, 0}, {0, -1},
}

func max(a, b int) int {
	if a >= b {
		return a
	}
	return b
}

func solve() {
	var n, m int
	fmt.Scanln(&n, &m)

	graph := make([][]int, n)
	visit := make([][]bool, n)

	for i := 0; i < n; i++ {
		graph[i] = make([]int, m)
		visit[i] = make([]bool, m)
	}

	for i := 0; i < n; i++ {
		for j := 0; j < m; j++ {
			fmt.Scan(&graph[i][j])
		}
	}

	result := 0
	cnt := 1

	var dfs func(x, y int)
	dfs = func(x, y int) {
		for i := 0; i < 4; i++ {
			nextx := x + dir[i][0]
			nexty := y + dir[i][1]

			if (nextx < 0 || nextx >= n) || (nexty < 0 || nexty >= m) {
				continue
			}

			if !visit[nextx][nexty] && graph[nextx][nexty] == 1 {
				cnt += 1
				visit[nextx][nexty] = true
				dfs(nextx, nexty)
			}
		}
	}

	for i := 0; i < n; i++ {
		for j := 0; j < m; j++ {
			if !visit[i][j] && graph[i][j] == 1 {
				cnt = 1

				visit[i][j] = true
				dfs(i, j)
				result = max(cnt, result)
			}
		}
	}

	fmt.Println(result)
}

func main() {
	solve()
}
```

## 卡码网 102. 沉没孤岛

[题目链接：卡码网 102. 沉没孤岛](https://kamacoder.com/problempage.php?pid=1174)

### 思路

直接找不靠边的孤岛不好找，反过来想：先找肯定不会沉没的陆地（和四条边界相连的）。

1. 从上下左右四条边界上所有值为 `1` 的格子出发做 DFS，把能走到的陆地统一改成 `2`。
2. 再扫一遍整张图：
   - 还是 `1` 的就是孤岛，沉没成 `0`。
   - 标成 `2` 的是安全陆地，恢复成 `1`。
   - 水域 `0` 不动。

### Go 实现

顺手记两个修掉的问题：按读入的 `n` 和 `m` 动态分配切片（固定大小容易越界 RE）；打印时是 `fmt.Printf("%d ", graph[i][j])` 别手滑写成 `&graph[i][j]`。

```go
package main

import (
	"fmt"
)

var dir = [][]int{
	{0, 1}, {1, 0}, {-1, 0}, {0, -1},
}

func solve() {
	var n, m int
	fmt.Scanln(&n, &m)

	graph := make([][]int, n)
	for i := range graph {
		graph[i] = make([]int, m)
	}

	for i := 0; i < n; i++ {
		for j := 0; j < m; j++ {
			fmt.Scan(&graph[i][j])
		}
	}

	var dfs func(x, y int)
	dfs = func(x, y int) {
		graph[x][y] = 2

		for i := 0; i < 4; i++ {
			nextx := x + dir[i][0]
			nexty := y + dir[i][1]

			if nextx < 0 || nextx >= n || nexty < 0 || nexty >= m {
				continue
			}

			if graph[nextx][nexty] == 0 || graph[nextx][nexty] == 2 {
				continue
			}

			dfs(nextx, nexty)
		}
	}

	// 左右边界
	for i := 0; i < n; i++ {
		if graph[i][0] == 1 {
			dfs(i, 0)
		}
		if graph[i][m-1] == 1 {
			dfs(i, m-1)
		}
	}

	// 上下边界
	for j := 0; j < m; j++ {
		if graph[0][j] == 1 {
			dfs(0, j)
		}
		if graph[n-1][j] == 1 {
			dfs(n-1, j)
		}
	}

	// 沉没孤岛并恢复安全陆地
	for i := 0; i < n; i++ {
		for j := 0; j < m; j++ {
			if graph[i][j] == 1 {
				graph[i][j] = 0
			} else if graph[i][j] == 2 {
				graph[i][j] = 1
			}
		}

		for j := 0; j < m; j++ {
			fmt.Printf("%d ", graph[i][j])
		}
		fmt.Println()
	}
}

func main() {
	solve()
}
```

## 卡码网 103. 水流问题

[题目链接：卡码网 103. 水流问题](https://kamacoder.com/problempage.php?pid=1175)

### 思路

同样用逆向思维：不从每个点往低处流着找，而是从边界往高处或等高处逆推。

1. 开两个访问数组 `visit1`（第一组边界：左、上）和 `visit2`（第二组边界：右、下）。
2. 分别从两组边界做 DFS，相邻格子满足 `grid[nextx][nexty] >= grid[x][y]` 就继续走并标记。
3. 最后遍历整张图，同时满足 `visit1[i][j] && visit2[i][j]` 的坐标就是答案。

### Go 实现

```go
package main

import (
	"fmt"
)

var dir = [][]int{
	{0, 1}, {1, 0}, {-1, 0}, {0, -1},
}

func solve() {
	var n, m int
	fmt.Scanln(&n, &m)

	grid := make([][]int, n)
	visit1 := make([][]bool, n)
	visit2 := make([][]bool, n)

	for i := range grid {
		grid[i] = make([]int, m)
		visit1[i] = make([]bool, m)
		visit2[i] = make([]bool, m)
	}

	for i := 0; i < n; i++ {
		for j := 0; j < m; j++ {
			fmt.Scan(&grid[i][j])
		}
	}

	var dfs func(x, y, a int)
	dfs = func(x, y, a int) {
		if a == 1 {
			visit1[x][y] = true
		} else {
			visit2[x][y] = true
		}

		for i := 0; i < 4; i++ {
			nextx := x + dir[i][0]
			nexty := y + dir[i][1]

			if nextx < 0 || nextx >= n || nexty < 0 || nexty >= m {
				continue
			}

			// 不判重的话等高相邻格子会来回横跳栈溢出
			if a == 1 && visit1[nextx][nexty] {
				continue
			}
			if a == 2 && visit2[nextx][nexty] {
				continue
			}

			if grid[nextx][nexty] >= grid[x][y] {
				dfs(nextx, nexty, a)
			}
		}
	}

	for i := 0; i < n; i++ {
		dfs(i, 0, 1)
	}
	for j := 0; j < m; j++ {
		dfs(0, j, 1)
	}

	for i := 0; i < n; i++ {
		dfs(i, m-1, 2)
	}
	for j := 0; j < m; j++ {
		dfs(n-1, j, 2)
	}

	for i := 0; i < n; i++ {
		for j := 0; j < m; j++ {
			if visit1[i][j] && visit2[i][j] {
				fmt.Println(i, j)
			}
		}
	}
}

func main() {
	solve()
}
```

### 踩过的坑与优化

最初漏了判断 `visit1[nextx][nexty]` / `visit2[nextx][nexty]`，相邻等高格子 A 和 B 会互跳导致死循环（栈溢出或超时）。

另外，`dfs` 里用 `int` 参数 `a` 区分两个数组略啰嗦，可以直接把 `visit` 当参数传进来，并在函数入口统一判重：

```go
var dfs func(x, y int, visit [][]bool)
dfs = func(x, y int, visit [][]bool) {
	if visit[x][y] {
		return
	}
	visit[x][y] = true

	for i := 0; i < 4; i++ {
		nextx := x + dir[i][0]
		nexty := y + dir[i][1]

		if nextx < 0 || nextx >= n || nexty < 0 || nexty >= m {
			continue
		}
		if grid[nextx][nexty] >= grid[x][y] {
			dfs(nextx, nexty, visit)
		}
	}
}
```

调用也干净很多：

```go
for i := 0; i < n; i++ {
	dfs(i, 0, visit1)
}
for j := 0; j < m; j++ {
	dfs(0, j, visit1)
}
for i := 0; i < n; i++ {
	dfs(i, m-1, visit2)
}
for j := 0; j < m; j++ {
	dfs(n-1, j, visit2)
}
```

## 卡码网 104. 建造最大岛屿

[题目链接：卡码网 104. 建造最大岛屿](https://kamacoder.com/problempage.php?pid=1176)

### 思路

两步走，避免对每个 `0` 都重新跑一遍整图 DFS：

1. **给岛屿编号并统计面积**：遍历地图，每遇到未访问的陆地 `1`，从 `2` 开始分配唯一编号 `a`，DFS 把整个连通块改写成 `a`，并把 `编号 -> 面积` 存进 `mp`（顺手设 `mp[0] = 0`）。
2. **枚举水域 `0` 试填**：看上下左右四个邻居所属的编号，用 `guestList`（`map[int]bool`）去重，累加相邻不同岛屿的面积再加 `1`（自己这格），取最大值。

还要注意两个边界情况：

- 全是陆地：答案是 `n * m`。
- 全是水：填一格，答案是 `1`。

### 踩过的两个坑

1. **DFS 里直接 `return dfs(...) + 1`**：这样只走完一个方向就返回了，漏掉了其他方向的面积。应该先初始化 `area := 1`，循环里用 `area += dfs(nextx, nexty, a)` 把四个方向累加完再返回。
2. **同一座岛屿被重复加**：凹字形岛屿可能在一个水域格子的上方和左方同时出现，不加 `guestList` 去重就会算两次。

### Go 实现

（源笔记 `7_建造最大岛屿.md` 里部分方括号下标 `[0]`/`[1]` 在排版时丢失了，下面代码里已补齐恢复。）

```go
package main

import (
	"fmt"
)

var dir = [][]int{
	{0, 1}, {1, 0}, {-1, 0}, {0, -1},
}

func solve() {
	var n, m int
	fmt.Scanln(&n, &m)

	graph := make([][]int, n)
	visit := make([][]bool, n)

	for i := 0; i < n; i++ {
		graph[i] = make([]int, m)
		visit[i] = make([]bool, m)
	}

	for i := 0; i < n; i++ {
		for j := 0; j < m; j++ {
			fmt.Scan(&graph[i][j])
		}
	}

	var dfs func(x, y, a int) int
	dfs = func(x, y, a int) int {
		visit[x][y] = true
		graph[x][y] = a

		area := 1

		for i := 0; i < 4; i++ {
			nextx := x + dir[i][0]
			nexty := y + dir[i][1]

			if (nextx < 0 || nextx >= n) || (nexty < 0 || nexty >= m) {
				continue
			}

			if !visit[nextx][nexty] && graph[nextx][nexty] == 1 {
				area += dfs(nextx, nexty, a)
			}
		}
		return area
	}

	// 第一步：编号并记录面积
	a := 2
	mp := make(map[int]int)
	mp[0] = 0

	for i := 0; i < n; i++ {
		for j := 0; j < m; j++ {
			if !visit[i][j] && graph[i][j] == 1 {
				mp[a] = dfs(i, j, a)
				a += 1
			}
		}
	}

	// 第二步：枚举水域并去重求和
	maxnum := 0
	isAllGrid := true
	for _, area := range mp {
		maxnum = max(maxnum, area)
		if area > 0 {
			isAllGrid = false
		}
	}
	if len(mp) <= 1 && isAllGrid {
		fmt.Println(n * m)
		return
	}
	if maxnum == 0 && n*m > 0 {
		maxnum = 1
	}

	for i := 0; i < n; i++ {
		for j := 0; j < m; j++ {
			if graph[i][j] == 0 {
				current := 1
				guestList := make(map[int]bool)

				for k := 0; k < 4; k++ {
					nexti := i + dir[k][0]
					nextj := j + dir[k][1]

					if nexti < 0 || nexti >= n || nextj < 0 || nextj >= m {
						continue
					}

					islandID := graph[nexti][nextj]

					if islandID > 0 && !guestList[islandID] {
						current += mp[islandID]
						guestList[islandID] = true
					}
				}
				maxnum = max(maxnum, current)
			}
		}
	}

	fmt.Println(maxnum)
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}

func main() {
	solve()
}
```

（上面 `isAllGrid` 那段是照原笔记保留的：如果整张图全是水，`mp` 里只有 `mp[0] = 0`，`len(mp) <= 1 && isAllGrid` 也会命中并误输出 `n * m`，实际判全陆地应该看 `maxnum == n*m` 或扫图看有没有 `0`。）

## 卡码网 106. 岛屿的周长

[题目链接：卡码网 106. 岛屿的周长](https://kamacoder.com/problempage.php?pid=1178)

### 思路

这题不用 DFS 也不用 BFS。

周长就是「陆地和边界 / 水域交界的边数」，双层循环逐个看每一块陆地 `1` 的四个邻居：只要邻居越界或者等于 `0`，`result++` 就行。

```go
package main

import (
	"fmt"
)

var dir = [][]int{
	{0, 1}, {1, 0}, {-1, 0}, {0, -1},
}

func solve() {
	var n, m int
	fmt.Scanln(&n, &m)

	graph := make([][]int, n)
	for i := 0; i < n; i++ {
		graph[i] = make([]int, m)
	}

	for i := 0; i < n; i++ {
		for j := 0; j < m; j++ {
			fmt.Scan(&graph[i][j])
		}
	}

	result := 0

	for i := 0; i < n; i++ {
		for j := 0; j < m; j++ {
			if graph[i][j] == 1 {
				for k := 0; k < 4; k++ {
					x := i + dir[k][0]
					y := j + dir[k][1]

					if x < 0 || x >= n || y < 0 || y >= m || graph[x][y] == 0 {
						result++
					}
				}
			}
		}
	}

	fmt.Println(result)
}

func main() {
	solve()
}
```

之前手滑写错过一个笔误：把 `y := j + dir[k][1]` 写成了 `y := i + dir[k][1]`，列坐标参考错成了行下标。

## 卡码网 110. 字符串接龙

[题目链接：卡码网 110. 字符串接龙](https://kamacoder.com/problempage.php?pid=1183)

> [!NOTE]
> 这个需要再做一次。

### 思路

把每个单词看成图里的一个节点，相差一个字母的两个单词之间连一条无向边，问题就是求无权图从 `beginStr` 到 `endStr` 的最短路径长度。

- **为什么用 BFS 不用 DFS**：DFS 一头扎到底容易找到绕远路的路径；BFS 一层一层往外扩，第一次碰到 `endStr` 的层数一定是最短的。
- **找邻居的优化**：字典很大时，拿当前单词逐个和字典里所有词比较很慢。反过来改每一位字母（`'a'` 到 `'z'`，共 `len(word) * 25` 个候选），再去哈希集合 `strSet` 里 O(1) 查合不合法。
- **`visitMap` 一表两用**：`map[string]int` 既判重防回头路，又记录从起点到当前单词的步数（起点记为 `1`）。

### Go 实现

```go
package main

import (
	"fmt"
)

func solve() {
	var n int
	fmt.Scanln(&n)

	var beginStr, endStr string
	fmt.Scanln(&beginStr, &endStr)

	strSet := make(map[string]struct{})
	for i := 0; i < n; i++ {
		var s string
		fmt.Scanln(&s)
		strSet[s] = struct{}{}
	}

	// 同时负责判重和记录步数
	visitMap := make(map[string]int)
	queue := []string{}

	queue = append(queue, beginStr)
	visitMap[beginStr] = 1

	for len(queue) > 0 {
		word := queue[0]
		queue = queue[1:]

		path := visitMap[word]

		newWordRunes := []rune(word)
		for i := 0; i < len(word); i++ {
			originalChar := newWordRunes[i]

			for j := 'a'; j <= 'z'; j++ {
				if j == originalChar {
					continue
				}
				newWordRunes[i] = j
				newWord := string(newWordRunes)

				if newWord == endStr {
					fmt.Println(path + 1)
					return
				}

				if _, inSet := strSet[newWord]; inSet {
					if _, visited := visitMap[newWord]; !visited {
						visitMap[newWord] = path + 1
						queue = append(queue, newWord)
					}
				}
			}
			newWordRunes[i] = originalChar // 恢复原字母
		}
	}

	fmt.Println(0)
}

func main() {
	solve()
}
```

如果队列空了还没碰到 `endStr`，说明无解，输出 `0`。
