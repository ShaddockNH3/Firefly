---
title: 二叉树
published: 2025-08-16
description: 递归三要素、层序遍历与二叉搜索树，代码随想录二叉树章的 Go 实现
category: 算法
series: 算法
seriesOrder: 1.08
track: 算法学习
subject: Go 代码随想录
tags:
  - Go
  - 代码随想录
  - 算法
unlisted: true
draft: false
---

二叉树这一章题最多，但真正的新东西就三个：递归三要素、层序遍历的队列模板、BST 中序遍历等于有序数组。

下面按代码随想录的刷题顺序逐题记下来，代码默认沿用 LeetCode 的节点定义：

```go
type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}
```

## 递归遍历

写递归容易凭感觉画符，先定住三件事再下笔，通常不会乱：

1. 确定递归函数的参数和返回值
2. 确定终止条件（Base Case）
3. 确定单层递归的逻辑

前、中、后序三道题共用同一套函数签名和终止条件，区别只在单层三行代码的排列顺序。

### 144. 二叉树的前序遍历

[144. 二叉树的前序遍历](https://leetcode.cn/problems/binary-tree-preorder-traversal/)

顺序是「中 -> 左 -> 右」。

- 参数和返回值：传入当前节点 `node *TreeNode` 和收集结果的切片指针 `result *[]int`（直接改外部切片，函数不需要返回值，相当于其他语言里的 `void`）。
- 终止条件：`node == nil` 时直接返回。
- 单层逻辑：先记录 `node.Val`，再递归左子树，最后递归右子树。

```go
func preorderTraversal(root *TreeNode) []int {
	result := []int{}
	traversal(root, &result)
	return result
}

func traversal(node *TreeNode, result *[]int) {
	if node == nil {
		return
	}

	*result = append(*result, node.Val) // 中
	traversal(node.Left, result)        // 左
	traversal(node.Right, result)       // 右
}
```

### 94. 二叉树的中序遍历

[94. 二叉树的中序遍历](https://leetcode.cn/problems/binary-tree-inorder-traversal/)

参数、返回值和终止条件跟前序遍历完全一样。

顺序改成「左 -> 中 -> 右」，只调整三行代码的顺序即可。

```go
func inorderTraversal(root *TreeNode) []int {
	result := []int{}
	traversal(root, &result)
	return result
}

func traversal(node *TreeNode, result *[]int) {
	if node == nil {
		return
	}

	traversal(node.Left, result)        // 左
	*result = append(*result, node.Val) // 中
	traversal(node.Right, result)       // 右
}
```

### 145. 二叉树的后序遍历

[145. 二叉树的后序遍历](https://leetcode.cn/problems/binary-tree-postorder-traversal/)

参数、返回值和终止条件依然不变。

顺序改成「左 -> 右 -> 中」。

```go
func postorderTraversal(root *TreeNode) []int {
	result := []int{}
	traversal(root, &result)
	return result
}

func traversal(node *TreeNode, result *[]int) {
	if node == nil {
		return
	}

	traversal(node.Left, result)        // 左
	traversal(node.Right, result)       // 右
	*result = append(*result, node.Val) // 中
}
```

## 迭代遍历

迭代法的思路很直白——自己维护一个栈，模拟递归时的调用栈，手动控制节点访问顺序。

### 144. 前序遍历（迭代）

[144. 二叉树的前序遍历](https://leetcode.cn/problems/binary-tree-preorder-traversal/)

顺序是「中 -> 左 -> 右」，这是三种迭代里最直接的一个。

根节点先入栈，每次弹出一个节点直接处理。

栈是后进先出，想让左孩子先被访问，必须**先压右孩子、再压左孩子**。

```go
func preorderTraversal(root *TreeNode) []int {
	if root == nil {
		return []int{}
	}
	stack := []*TreeNode{root}
	ans := []int{}
	for len(stack) > 0 {
		// 弹出“中”节点并处理
		node := stack[len(stack)-1]
		stack = stack[:len(stack)-1]
		ans = append(ans, node.Val)

		// 先压右，再压左
		if node.Right != nil {
			stack = append(stack, node.Right)
		}
		if node.Left != nil {
			stack = append(stack, node.Left)
		}
	}
	return ans
}
```

### 94. 中序遍历（迭代）

[94. 二叉树的中序遍历](https://leetcode.cn/problems/binary-tree-inorder-traversal/)

顺序是「左 -> 中 -> 右」。

中序不能一弹出就处理，必须先把左子树一路压到底，所以要多一个 `curr` 指针辅助。

1. `curr` 从根出发一路向左，沿途节点全部入栈。
2. 左边走到头（`curr == nil`），弹出栈顶，这就是要处理的「中」节点。
3. 处理完后让 `curr = node.Right`，继续下一轮。

```go
func inorderTraversal(root *TreeNode) []int {
	ans := []int{}
	stack := []*TreeNode{}
	curr := root
	for curr != nil || len(stack) > 0 {
		// 一路向左，把沿途节点压栈
		for curr != nil {
			stack = append(stack, curr)
			curr = curr.Left
		}
		// 左边到头，弹出并处理
		node := stack[len(stack)-1]
		stack = stack[:len(stack)-1]
		ans = append(ans, node.Val)
		// 转向右子树
		curr = node.Right
	}
	return ans
}
```

### 145. 后序遍历（迭代）

[145. 二叉树的后序遍历](https://leetcode.cn/problems/binary-tree-postorder-traversal/)

顺序是「左 -> 右 -> 中」。

硬模拟比较绕，反过来想就简单了——先拿到「中 -> 右 -> 左」，再把整个切片翻转。

而「中 -> 右 -> 左」只需要把前序迭代里的「先压右再压左」改成「先压左再压右」。

```go
// Go 1.21+
import "slices"

func postorderTraversal(root *TreeNode) []int {
	if root == nil {
		return []int{}
	}
	ans := []int{}
	stack := []*TreeNode{root}
	for len(stack) > 0 {
		node := stack[len(stack)-1]
		stack = stack[:len(stack)-1]
		ans = append(ans, node.Val)

		// 和前序相反：先压左，再压右
		if node.Left != nil {
			stack = append(stack, node.Left)
		}
		if node.Right != nil {
			stack = append(stack, node.Right)
		}
	}

	// slices.Reverse 是原地操作，没有返回值
	slices.Reverse(ans)
	return ans
}
```

容易写错的地方是把 `slices.Reverse(ans)` 直接放在 `return` 后面。

Go 里 `slices.Reverse(ans)`、`sort.Ints(ans)` 这类函数都是原地操作（in-place），直接改传入的切片，没有返回值，必须拆成两行写：先调用，再 `return ans`。

## 层序遍历专题

层序遍历靠队列（先进先出），Go 里直接用切片模拟。

这一组题基本都能套同一个模板，差别只是「先拿到全部层再二次加工」还是「在遍历每一层时顺手算完」。

### 通用队列模板

```go
func levelOrder(root *TreeNode) [][]int {
	if root == nil {
		return [][]int{}
	}
	ans := [][]int{}
	queue := []*TreeNode{root}
	for len(queue) > 0 {
		levelSize := len(queue)
		levelAns := []int{}
		// 只处理当前层的节点数，避免把下一层混进来
		for i := 0; i < levelSize; i++ {
			node := queue[0]
			queue = queue[1:]
			levelAns = append(levelAns, node.Val)
			if node.Left != nil {
				queue = append(queue, node.Left)
			}
			if node.Right != nil {
				queue = append(queue, node.Right)
			}
		}
		ans = append(ans, levelAns)
	}
	return ans
}
```

### 102. 二叉树的层序遍历

[102. 二叉树的层序遍历](https://leetcode.cn/problems/binary-tree-level-order-traversal/)

就是模板本身，按层输出。

```go
func levelOrder(root *TreeNode) [][]int {
	if root == nil {
		return [][]int{}
	}
	ans := [][]int{}
	queue := []*TreeNode{root}
	for len(queue) != 0 {
		levelSize := len(queue)
		levelAns := []int{}
		for i := 0; i < levelSize; i++ {
			node := queue[0]
			levelAns = append(levelAns, node.Val)
			queue = queue[1:]

			if node.Left != nil {
				queue = append(queue, node.Left)
			}
			if node.Right != nil {
				queue = append(queue, node.Right)
			}
		}
		ans = append(ans, levelAns)
	}
	return ans
}
```

### 107. 二叉树的层序遍历 II

[107. 二叉树的层序遍历 II](https://leetcode.cn/problems/binary-tree-level-order-traversal-ii/)

要求从底向上返回每一层。

直接复用 `levelOrder`，拿到结果后原地翻转就行。

Go 里向切片头部插入元素（`ans = append([][]int{levelAns}, ans...)`）开销比较大，先正序收集再 `slices.Reverse` 反而是更地道的写法。

```go
import "slices" // Go 1.21+

func levelOrderBottom(root *TreeNode) [][]int {
	ans := levelOrder(root)
	slices.Reverse(ans)
	return ans
}
```

### 199. 二叉树的右视图

[199. 二叉树的右视图](https://leetcode.cn/problems/binary-tree-right-side-view/)

两步走写法：先调用 `levelOrder`，再取每一层切片的最后一个元素。

```go
func rightSideView(root *TreeNode) []int {
	ans := levelOrder(root)
	rightAns := []int{}
	for _, levelAns := range ans {
		rightAns = append(rightAns, levelAns[len(levelAns)-1])
	}
	return rightAns
}
```

省空间写法：在层序遍历里顺手记录，只有 `i == levelSize-1` 时才把 `node.Val` 加进答案，省掉存整棵树的二维切片。

```go
func rightSideView(root *TreeNode) []int {
	if root == nil {
		return []int{}
	}
	ans := []int{}
	queue := []*TreeNode{root}
	for len(queue) > 0 {
		levelSize := len(queue)
		for i := 0; i < levelSize; i++ {
			node := queue[0]
			queue = queue[1:]
			if i == levelSize-1 {
				ans = append(ans, node.Val)
			}
			if node.Left != nil {
				queue = append(queue, node.Left)
			}
			if node.Right != nil {
				queue = append(queue, node.Right)
			}
		}
	}
	return ans
}
```

### 637. 二叉树的层平均值

[637. 二叉树的层平均值](https://leetcode.cn/problems/average-of-levels-in-binary-tree/)

两步走写法：复用 `levelOrder`，再对每一层调辅助函数 `averageInts` 求平均。

```go
func averageOfLevels(root *TreeNode) []float64 {
	ans := levelOrder(root)
	averageAns := []float64{}
	for _, levelAns := range ans {
		averageAns = append(averageAns, averageInts(levelAns))
	}
	return averageAns
}
```

省空间写法：遍历当前层时用 `levelSum` 累加 `float64(node.Val)`，层末尾直接除以 `float64(levelSize)`。

```go
func averageOfLevels(root *TreeNode) []float64 {
	if root == nil {
		return []float64{}
	}
	ans := []float64{}
	queue := []*TreeNode{root}
	for len(queue) > 0 {
		levelSize := len(queue)
		levelSum := 0.0
		for i := 0; i < levelSize; i++ {
			node := queue[0]
			queue = queue[1:]
			levelSum += float64(node.Val)
			if node.Left != nil {
				queue = append(queue, node.Left)
			}
			if node.Right != nil {
				queue = append(queue, node.Right)
			}
		}
		ans = append(ans, levelSum/float64(levelSize))
	}
	return ans
}
```

### 429. N 叉树的层序遍历

[429. N 叉树的层序遍历](https://leetcode.cn/problems/n-ary-tree-level-order-traversal/)

把处理 `Left`、`Right` 两个孩子换成处理 `Children` 切片，用 `...` 展开一次入队就行。

```go
type Node struct {
	Val      int
	Children []*Node
}

func levelOrder(root *Node) [][]int {
	if root == nil {
		return [][]int{}
	}
	ans := [][]int{}
	queue := []*Node{root}
	for len(queue) != 0 {
		levelSize := len(queue)
		levelAns := []int{}
		for i := 0; i < levelSize; i++ {
			nowNode := queue[0]
			queue = queue[1:]
			levelAns = append(levelAns, nowNode.Val)
			queue = append(queue, nowNode.Children...)
		}
		ans = append(ans, levelAns)
	}
	return ans
}
```

### 515. 在每个树行中找最大值

[515. 在每个树行中找最大值](https://leetcode.cn/problems/find-largest-value-in-each-tree-row/)

两步走写法：复用 `levelOrder`，逐层调 `IntsMax`。

```go
func largestValues(root *TreeNode) []int {
	ans := levelOrder(root)
	largeAns := []int{}
	for _, levelAns := range ans {
		largeAns = append(largeAns, IntsMax(levelAns))
	}
	return largeAns
}
```

省空间写法：每层维护一个 `levelMax := math.MinInt64`，边出队边更新。

```go
import "math"

func largestValues(root *TreeNode) []int {
	if root == nil {
		return []int{}
	}
	ans := []int{}
	queue := []*TreeNode{root}
	for len(queue) > 0 {
		levelSize := len(queue)
		levelMax := math.MinInt64
		for i := 0; i < levelSize; i++ {
			node := queue[0]
			queue = queue[1:]
			if node.Val > levelMax {
				levelMax = node.Val
			}
			if node.Left != nil {
				queue = append(queue, node.Left)
			}
			if node.Right != nil {
				queue = append(queue, node.Right)
			}
		}
		ans = append(ans, levelMax)
	}
	return ans
}
```

小结一下：先写通用 `levelOrder` 再做二次加工胜在模块化复用，把加工塞进遍历循环里则是省掉中间二维切片的空间，数据大时更划算。

### 116. 填充每个节点的下一个右侧节点指针

[116. 填充每个节点的下一个右侧节点指针](https://leetcode.cn/problems/populating-next-right-pointers-in-each-node/)

给定完美二叉树，每个节点的 `Next` 指针指向同层右侧下一个节点，没有就保持 `nil`（初始全部为 `nil`）。

因为前面已经做了 `queue = queue[1:]`，子节点又是追加到队尾，所以只要 `i != levelSize-1`，当前队头 `queue[0]` 正好就是它的右侧邻居。

```go
type Node struct {
	Val   int
	Left  *Node
	Right *Node
	Next  *Node
}

func connect(root *Node) *Node {
	if root == nil {
		return root
	}
	queue := []*Node{root}

	for len(queue) > 0 {
		levelSize := len(queue)

		for i := 0; i < levelSize; i++ {
			node := queue[0]
			queue = queue[1:]

			if node.Left != nil {
				queue = append(queue, node.Left)
			}
			if node.Right != nil {
				queue = append(queue, node.Right)
			}

			if i != levelSize-1 {
				node.Next = queue[0]
			}
		}
	}
	return root
}
```

### 104. 二叉树的最大深度

[104. 二叉树的最大深度](https://leetcode.cn/problems/maximum-depth-of-binary-tree/)

最大深度是从根节点到最远叶子节点的最长路径上的节点数。

层序遍历是一圈一圈往外扩的，完整扫完一层就 `length++`，全部节点出队后 `length` 就是总层数。

```go
func maxDepth(root *TreeNode) int {
	if root == nil {
		return 0
	}
	length := 0
	queue := []*TreeNode{root}
	for len(queue) > 0 {
		levelSize := len(queue)
		for i := 0; i < levelSize; i++ {
			node := queue[0]
			queue = queue[1:]
			if node.Left != nil {
				queue = append(queue, node.Left)
			}
			if node.Right != nil {
				queue = append(queue, node.Right)
			}
		}
		length++
	}
	return length
}
```

### 111. 二叉树的最小深度

[111. 二叉树的最小深度](https://leetcode.cn/problems/minimum-depth-of-binary-tree/)

最小深度是从根节点到最近叶子节点的最短路径上的节点数（叶子节点是指没有子节点的节点）。

BFS 逐层扩散，第一个遇到的叶子节点一定在离根最近的那一层，直接返回当前层数。

这里把计数器改名叫 `depth`，并且放在进入每层的开头自增（比放在层尾更顺手，否则提前返回时会少 1）。

```go
func minDepth(root *TreeNode) int {
	if root == nil {
		return 0
	}
	depth := 0
	queue := []*TreeNode{root}
	for len(queue) > 0 {
		levelSize := len(queue)
		depth++
		for i := 0; i < levelSize; i++ {
			node := queue[0]
			queue = queue[1:]

			if node.Left == nil && node.Right == nil {
				return depth
			}

			if node.Left != nil {
				queue = append(queue, node.Left)
			}
			if node.Right != nil {
				queue = append(queue, node.Right)
			}
		}
	}
	return depth
}
```

| 问题 | 目标 | 层序遍历（BFS）策略 |
| :--- | :--- | :--- |
| 最大深度 | 最远叶子节点（总层数） | 必须遍历完整棵树，统计总层数 |
| 最小深度 | 最近叶子节点 | 一旦遇到第一个叶子节点就提前返回当前层数 |

## 翻转、对称与树比较

### 226. 翻转二叉树

[226. 翻转二叉树](https://leetcode.cn/problems/invert-binary-tree/)

输入 `[4, 2, 7, 1, 3, 6, 9]`，输出 `[4, 7, 2, 9, 6, 3, 1]`：

```text
      4               4
     / \             / \
    2   7    --->   7   2
   / \ / \         / \ / \
  1  3 6  9       9  6 3  1
```

方法一：递归法（DFS）。先交换当前节点的左右孩子，再递归翻转左右子树。

```go
func invertTree(root *TreeNode) *TreeNode {
	if root == nil {
		return nil
	}

	root.Left, root.Right = root.Right, root.Left
	invertTree(root.Left)
	invertTree(root.Right)

	return root
}
```

方法二：迭代法（BFS 层序遍历）。每出队一个节点就交换它的左右孩子，再把（交换后的）非空孩子入队。

```go
func invertTree(root *TreeNode) *TreeNode {
	if root == nil {
		return nil
	}

	queue := []*TreeNode{root}
	for len(queue) > 0 {
		node := queue[0]
		queue = queue[1:]

		node.Left, node.Right = node.Right, node.Left

		if node.Left != nil {
			queue = append(queue, node.Left)
		}
		if node.Right != nil {
			queue = append(queue, node.Right)
		}
	}

	return root
}
```

两种方法时间复杂度都是 `O(n)`：

| 方法 | 优点 | 缺点 |
| :--- | :--- | :--- |
| 递归法（DFS） | 代码简洁，直接贴合定义 | 树极深时理论上可能栈溢出 |
| 迭代法（BFS） | 没有栈溢出风险 | 代码比递归略长 |

### 101. 对称二叉树

[101. 对称二叉树](https://leetcode.cn/problems/symmetric-tree/)

判断一棵树是否轴对称，例如 `[1, 2, 2, 3, 4, 4, 3]` 返回 `true`：

```text
      1
     / \
    2   2
   / \ / \
  3  4 4  3
```

判断根是否对称，等价于判断 `root.Left` 和 `root.Right` 是否互为镜像。

方法一：迭代法（双队列）。同时对左右子树做层序遍历，比较同层节点是否镜像分布。

```go
func isSymmetric(root *TreeNode) bool {
	if root == nil {
		return true
	}

	queueLeft, queueRight := []*TreeNode{root.Left}, []*TreeNode{root.Right}

	for len(queueLeft) > 0 && len(queueRight) > 0 {
		if len(queueLeft) != len(queueRight) {
			return false
		}

		levelLen := len(queueLeft)
		for i := 0; i < levelLen; i++ {
			nodeLeft := queueLeft[0]
			queueLeft = queueLeft[1:]

			nodeRight := queueRight[0]
			queueRight = queueRight[1:]

			if nodeLeft == nil && nodeRight == nil {
				continue
			}
			if nodeLeft == nil || nodeRight == nil || nodeLeft.Val != nodeRight.Val {
				return false
			}

			// 按镜像顺序入队
			queueLeft = append(queueLeft, nodeLeft.Left)
			queueLeft = append(queueLeft, nodeLeft.Right)
			queueRight = append(queueRight, nodeRight.Right)
			queueRight = append(queueRight, nodeRight.Left)
		}
	}

	return len(queueLeft) == len(queueRight)
}
```

这个方法能跑通，但要同时维护两个队列，略微繁琐。

方法二：递归法（DFS）。两棵树 `p`、`q` 互为镜像，当且仅当根节点值相等，且 `p.Left` 与 `q.Right` 互为镜像、`p.Right` 与 `q.Left` 互为镜像。

```go
func isSymmetric(root *TreeNode) bool {
	if root == nil {
		return true
	}
	return isMirror(root.Left, root.Right)
}

func isMirror(p, q *TreeNode) bool {
	if p == nil && q == nil {
		return true
	}
	if p == nil || q == nil || p.Val != q.Val {
		return false
	}
	return isMirror(p.Left, q.Right) && isMirror(p.Right, q.Left)
}
```

方法三：迭代法（单队列）。只用一个队列，按待比较的节点成对入队、成对出队，子节点交叉配对。

```go
func isSymmetric(root *TreeNode) bool {
	if root == nil {
		return true
	}

	queue := []*TreeNode{root.Left, root.Right}

	for len(queue) > 0 {
		p := queue[0]
		q := queue[1]
		queue = queue[2:]

		if p == nil && q == nil {
			continue
		}
		if p == nil || q == nil || p.Val != q.Val {
			return false
		}

		// 交叉配对入队
		queue = append(queue, p.Left)
		queue = append(queue, q.Right)
		queue = append(queue, p.Right)
		queue = append(queue, q.Left)
	}

	return true
}
```

### 100. 相同的树

[100. 相同的树](https://leetcode.cn/problems/same-tree/)

判断两棵树结构和节点值是否完全相同。

和对称二叉树一样，也是成对比较；对称是交叉入队 `(p.Left, q.Right)`，相同树则是直接配对入队 `(p.Left, q.Left)` 和 `(p.Right, q.Right)`。

迭代法（单队列）：

```go
func isSameTree(p *TreeNode, q *TreeNode) bool {
	if p == nil && q == nil {
		return true
	}
	if p == nil || q == nil {
		return false
	}

	queue := []*TreeNode{p, q}

	for len(queue) > 0 {
		node1 := queue[0]
		node2 := queue[1]
		queue = queue[2:]

		if node1 == nil && node2 == nil {
			continue
		}
		if node1 == nil || node2 == nil || node1.Val != node2.Val {
			return false
		}

		queue = append(queue, node1.Left)
		queue = append(queue, node2.Left)
		queue = append(queue, node1.Right)
		queue = append(queue, node2.Right)
	}

	return true
}
```

递归法：

```go
func isSameTreeRecursive(p *TreeNode, q *TreeNode) bool {
	if p == nil && q == nil {
		return true
	}
	if p == nil || q == nil || p.Val != q.Val {
		return false
	}
	return isSameTreeRecursive(p.Left, q.Left) && isSameTreeRecursive(p.Right, q.Right)
}
```

### 572. 另一棵树的子树

[572. 另一棵树的子树](https://leetcode.cn/problems/subtree-of-another-tree/)

检验 `root` 中是否包含和 `subRoot` 具有相同结构和节点值的子树。

思路一：BFS 遍历大树 `root` 的每个节点，逐个调用上面的 `isSameTree` 比对。时间复杂度大约 `O(m·n)`。

```go
func isSubtree(root *TreeNode, subRoot *TreeNode) bool {
	if root == nil {
		return subRoot == nil
	}

	queue := []*TreeNode{root}
	for len(queue) > 0 {
		node := queue[0]
		queue = queue[1:]

		if isSameTree(node, subRoot) {
			return true
		}

		if node.Left != nil {
			queue = append(queue, node.Left)
		}
		if node.Right != nil {
			queue = append(queue, node.Right)
		}
	}
	return false
}
```

思路二：序列化 + 字符串匹配。用带空节点标记 `#` 和分隔符 `,` 的前序遍历把两棵树拍扁成唯一字符串（加分隔符是为了防止节点值如 `12` 和 `2` 产生子串误判），然后查子串。

Go 里直接用 `strings.Contains()` 大部分场景够用；如果要求严格 `O(m+n)`，可以把匹配那一步换成 KMP 算法（对 `subRoot` 序列化串预处理 `next` 数组跳过回溯）。

```go
import (
	"strconv"
	"strings"
)

func getString(root *TreeNode) string {
	if root == nil {
		return ",#,"
	}
	var builder strings.Builder
	stack := []*TreeNode{root}
	for len(stack) > 0 {
		node := stack[len(stack)-1]
		stack = stack[:len(stack)-1]
		if node == nil {
			builder.WriteString(",#,")
			continue
		}
		builder.WriteString("," + strconv.Itoa(node.Val) + ",")
		stack = append(stack, node.Right)
		stack = append(stack, node.Left)
	}
	return builder.String()
}

func isSubtree(root *TreeNode, subRoot *TreeNode) bool {
	if subRoot == nil {
		return true
	}
	if root == nil {
		return false
	}

	rootStr := getString(root)
	subRootStr := getString(subRoot)

	return strings.Contains(rootStr, subRootStr)
}
```

思路三：直接递归。`subRoot` 是 `root` 的子树，当且仅当两者本身相同，或者 `subRoot` 是左/右子树的子树。

```go
func isSubtreeRecursive(root *TreeNode, subRoot *TreeNode) bool {
	if root == nil {
		return subRoot == nil
	}
	if isSameTree(root, subRoot) {
		return true
	}
	return isSubtreeRecursive(root.Left, subRoot) || isSubtreeRecursive(root.Right, subRoot)
}
```

## 树的结构属性与路径

### 222. 完全二叉树的节点个数

[222. 完全二叉树的节点个数](https://leetcode.cn/problems/count-complete-tree-nodes/)

这题的思路是逐步优化出来的。

第一版：当普通树用迭代前序 DFS 一个个数。结果是对的，时间复杂度 `O(n)`，没用上完全二叉树的性质。

```go
func countNodes(root *TreeNode) int {
	if root == nil {
		return 0
	}
	stack := []*TreeNode{root}
	sum := 0
	for len(stack) != 0 {
		node := stack[len(stack)-1]
		stack = stack[:len(stack)-1]

		if node.Right != nil {
			stack = append(stack, node.Right)
		}
		if node.Left != nil {
			stack = append(stack, node.Left)
		}
		sum += 1
	}
	return sum
}
```

第二版：想到满二叉树能直接套公式，不等就回退全量遍历。但当时套的公式写错了（写成了 `math.Pow(sum_left, 2) - 1`，把指数和底数写反了），深度计算和回退方式也不够好。

```go
// 探索过程版本（公式和深度统计有误）
func countNodes(root *TreeNode) int {
	if root == nil {
		return 0
	}
	// ... 计算 sum_left 和 sum_right ...
	if sum_right == sum_left {
		return math.Pow(sum_left, 2) - 1
	} else {
		return full_countNodes(root)
	}
}
```

第三版：公式改成位运算 `(1 << h) - 1`，回退也改成递归 `1 + countNodes(root.Left) + countNodes(root.Right)`。思路框架已经对了，只差 `sum_left` / `sum_right` 的统计方式不标准。

```go
// 接近最终版的版本（深度计算仍不够标准）
func countNodes(root *TreeNode) int {
	if root == nil {
		return 0
	}
	// ... 计算 sum_left 和 sum_right ...
	if sum_right == sum_left {
		h := sum_left
		return (1 << h) - 1
	}
	return 1 + countNodes(root.Left) + countNodes(root.Right)
}
```

最终版：从当前 `root` 出发，分别一路向左和一路向右数出 `leftHeight`、`rightHeight`。

两者相等，说明以 `root` 为根的子树是满二叉树，直接返回 `2^h - 1`（即 `(1 << leftHeight) - 1`），不再往下递归；不等就递归数左右子树再加 1。

每次测深度 `O(log n)`，直接剪掉满子树，总时间复杂度降到 `O((log n)^2)`。

```go
func countNodes(root *TreeNode) int {
	if root == nil {
		return 0
	}

	leftNode, rightNode := root, root
	leftHeight, rightHeight := 0, 0
	for leftNode != nil {
		leftHeight++
		leftNode = leftNode.Left
	}
	for rightNode != nil {
		rightHeight++
		rightNode = rightNode.Right
	}

	if leftHeight == rightHeight {
		return (1 << leftHeight) - 1
	}

	return 1 + countNodes(root.Left) + countNodes(root.Right)
}
```

### 110. 平衡二叉树

[110. 平衡二叉树](https://leetcode.cn/problems/balanced-binary-tree/)

定义：**每个节点**的左右两个子树高度差的绝对值不超过 1。

最直观的写法是自顶向下：在 `isBalanced(node)` 里分别调 `maxDepth` 算左右高度差，再递归检查 `isBalanced(node.Left)` 和 `isBalanced(node.Right)`。问题是高度会被重复算很多遍。

改成自底向上（后序遍历），把「求深度」和「判平衡」合并到一次遍历里：

- 子树平衡，返回它的真实深度（非负）。
- 子树不平衡，返回约定好的标记 `-1`，上层接到 `-1` 直接透传，不再算另一边。

```go
func isBalanced(root *TreeNode) bool {
	return getDepth(root) != -1
}

func getDepth(node *TreeNode) int {
	if node == nil {
		return 0
	}

	leftDepth := getDepth(node.Left)
	if leftDepth == -1 {
		return -1
	}

	rightDepth := getDepth(node.Right)
	if rightDepth == -1 {
		return -1
	}

	if abs(leftDepth-rightDepth) > 1 {
		return -1
	}

	return 1 + max(leftDepth, rightDepth)
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}
```

时间复杂度 `O(n)`（每个节点只访问一次）。

空间复杂度 `O(H)`（`H` 是树高，链状最坏 `O(n)`，平衡最好 `O(log n)`）。

### 257. 二叉树的所有路径

[257. 二叉树的所有路径](https://leetcode.cn/problems/binary-tree-paths/)

找出所有从根到叶子节点的路径，用 `"->"` 连接，例如 `"1->2->5"`。

方法一：迭代法（栈模拟 DFS）。

迭代没法靠调用栈自动记住路径，定义一个 `PathState` 结构体，把当前节点和走到这里积累的路径绑在一起压栈。

先压右孩子再压左孩子，利用后进先出让实际访问顺序保持「根 -> 左 -> 右」。

```go
import "strconv"

type PathState struct {
	Node *TreeNode
	Path string
}

func binaryTreePaths(root *TreeNode) []string {
	if root == nil {
		return []string{}
	}

	ans := []string{}
	stack := []PathState{
		{
			Node: root,
			Path: strconv.Itoa(root.Val),
		},
	}

	for len(stack) > 0 {
		state := stack[len(stack)-1]
		stack = stack[:len(stack)-1]

		node := state.Node
		path := state.Path

		if node.Left == nil && node.Right == nil {
			ans = append(ans, path)
		}

		if node.Right != nil {
			stack = append(stack, PathState{
				Node: node.Right,
				Path: path + "->" + strconv.Itoa(node.Right.Val),
			})
		}
		if node.Left != nil {
			stack = append(stack, PathState{
				Node: node.Left,
				Path: path + "->" + strconv.Itoa(node.Left.Val),
			})
		}
	}

	return ans
}
```

方法二：递归回溯法。

用 `path []int` 维护当前路径，遇到叶子节点转成字符串拼 `->` 收集结果，递归返回前 `path = path[:len(path)-1]` 回溯。

```go
import (
	"strconv"
	"strings"
)

func binaryTreePaths(root *TreeNode) []string {
	var res []string
	var path []int

	var backtracking func(*TreeNode)
	backtracking = func(node *TreeNode) {
		if node == nil {
			return
		}

		path = append(path, node.Val)

		if node.Left == nil && node.Right == nil {
			var pathStr []string
			for _, v := range path {
				pathStr = append(pathStr, strconv.Itoa(v))
			}
			res = append(res, strings.Join(pathStr, "->"))
		}

		backtracking(node.Left)
		backtracking(node.Right)

		path = path[:len(path)-1]
	}

	backtracking(root)
	return res
}
```

### 404. 左叶子之和

[404. 左叶子之和](https://leetcode.cn/problems/sum-of-left-leaves/)

一个节点是「左叶子」，要同时满足两个条件：本身是叶子节点、并且是父节点的左孩子。

节点自己没办法知道自己是爸爸的左孩子还是右孩子，所以判断必须**站在父节点视角**去做：问 `root.Left` 是不是叶子节点。

判断条件：`root.Left != nil && root.Left.Left == nil && root.Left.Right == nil`（先判非空防空指针解引用）。

- 成立：记下 `root.Left.Val`，左边已经到头不用再递归左子树，只需加上 `sumOfLeftLeaves(root.Right)`。
- 不成立：把左、右子树各自找到的结果相加。

```go
func sumOfLeftLeaves(root *TreeNode) int {
	if root == nil {
		return 0
	}

	if root.Left != nil && root.Left.Left == nil && root.Left.Right == nil {
		return root.Left.Val + sumOfLeftLeaves(root.Right)
	}
	return sumOfLeftLeaves(root.Left) + sumOfLeftLeaves(root.Right)
}
```

### 513. 找树左下角的值

[513. 找树左下角的值](https://leetcode.cn/problems/find-bottom-left-tree-value/)

找出二叉树最底层最左边节点的值（题目保证至少有一个节点）。

思路一：DFS。

维护外部变量 `maxDepth := -1` 和 `resValue := 0`，带着 `currentDepth` 从根（深度 `0`）出发，永远先递归左子树、再递归右子树。

只有 `currentDepth > maxDepth`（严格大于）才更新。这样每一层第一个到达的节点一定是最左边的，同一层后面的节点无法覆盖它。

```go
func findBottomLeftValue(root *TreeNode) int {
	maxDepth := -1
	resValue := 0

	var dfs func(node *TreeNode, currentDepth int)
	dfs = func(node *TreeNode, currentDepth int) {
		if node == nil {
			return
		}

		if currentDepth > maxDepth {
			maxDepth = currentDepth
			resValue = node.Val
		}

		dfs(node.Left, currentDepth+1)
		dfs(node.Right, currentDepth+1)
	}

	dfs(root, 0)
	return resValue
}
```

思路二：BFS 层序遍历。

每一层从左到右遍历，在 `i == 0` 时用当前层第一个节点的值覆盖 `resValue`。循环结束时留下的自然是最底层最左边的值。

```go
func findBottomLeftValue_BFS(root *TreeNode) int {
	if root == nil {
		return 0
	}

	resValue := 0
	queue := []*TreeNode{root}

	for len(queue) > 0 {
		levelSize := len(queue)

		for i := 0; i < levelSize; i++ {
			node := queue[0]
			queue = queue[1:]

			if i == 0 {
				resValue = node.Val
			}

			if node.Left != nil {
				queue = append(queue, node.Left)
			}
			if node.Right != nil {
				queue = append(queue, node.Right)
			}
		}
	}

	return resValue
}
```

DFS 代码更短，靠遍历顺序保证「最左」；BFS 思路更直观，跟层级直接对应。

### 112. 路径总和

[112. 路径总和](https://leetcode.cn/problems/path-sum/)

判断是否存在从根到叶子节点的路径，节点值之和等于 `targetSum`。

Go 里写闭包递归有一个语法坑——必须**先 `var` 声明，再 `=` 赋值定义**，直接用 `:=` 会报 `undefined: backtracking`：

```go
var backtracking func(*TreeNode, int)
backtracking = func(node *TreeNode, targetSum int) { ... }
```

思路按回溯走：

- 剪枝出口：`node == nil || res` 直接返回。
- 前进：把当前节点值累加进 `currentSum`。
- 检查：只在叶子节点判断 `currentSum == targetSum`，命中置 `res = true`。
- 探索：继续递归左右孩子。
- 回溯：末尾无条件执行 `currentSum -= node.Val`（设置 `res = true` 后不要立刻 `return`，留着末尾回溯正常收尾）。

因为只需要返回 `bool`，最终代码省掉了调试时用的 `path` 切片，`targetSum` 直接捕获外部变量，不用作为参数传。

```go
func hasPathSum(root *TreeNode, targetSum int) bool {
	res := false
	currentSum := 0

	var backtracking func(*TreeNode)
	backtracking = func(node *TreeNode) {
		if node == nil || res {
			return
		}

		currentSum += node.Val

		if node.Left == nil && node.Right == nil && currentSum == targetSum {
			res = true
		}

		backtracking(node.Left)
		backtracking(node.Right)

		currentSum -= node.Val
	}

	backtracking(root)
	return res
}
```

### 113. 路径总和 II

[113. 路径总和 II](https://leetcode.cn/problems/path-sum-ii/)

找出所有从根到叶子节点、节点值之和等于 `targetSum` 的路径。

这题顺便理清了一个回溯模板里的常见疑问——收集结果后到底能不能 `return`？

简单来讲，看**有没有 `for` 循环**。

1. 组合 / 排列 / 子集那种经典 `for` 循环模板（横着遍历选择列表）：

```cpp
// 适用于“N 选 K”等问题
void backtracking(参数) {
	if (路径长度满足要求) {
		存放结果;
		return; // 这里的 return 是安全的
	}
	for (int i = start; ...; i++) {
		path.add(i);       // 做选择
		backtracking(i+1); // 向下递归
		path.removeLast(); // 回溯撤销
	}
}
```

做选择和撤销成对包在 `for` 循环内部。顶部的 `return` 只是阻止已完成的路径继续进循环，并不会跳过撤销（撤销由父级调用者的 `for` 循环完成）。

1. 二叉树的回溯模板（纵着递归左右两个固定分支）：

```go
func backtracking(node *TreeNode) {
	path = append(path, node.Val) // 做选择

	if 是叶子节点 && 满足条件 {
		存放结果
		// 这里不能 return
	}

	backtracking(node.Left)
	backtracking(node.Right)

	path = path[:len(path)-1] // 回溯撤销
}
```

做选择在函数开头，撤销在函数结尾，必须在**同一个函数内**成对执行。如果在收集完结果后立刻 `return`，就会跳过末尾的 `path = path[:len(path)-1]`，回到父节点再走兄弟分支时路径状态就全乱了。

还有一个 Go 切片的常见坑：往 `res` 里存 `path` 时**必须拷贝副本**（`make` + `copy`），否则所有结果元素都指向同一个底层数组，后面回溯一改全跟着变。

另外把 `currentSum` 改成参数值传递，返回上一层时会自动恢复，不需要手动减。

```go
func pathSum(root *TreeNode, targetSum int) [][]int {
	res := [][]int{}
	path := []int{}

	var backtracking func(*TreeNode, int)
	backtracking = func(node *TreeNode, currentSum int) {
		if node == nil {
			return
		}

		path = append(path, node.Val)
		currentSum += node.Val

		if node.Left == nil && node.Right == nil && currentSum == targetSum {
			temp := make([]int, len(path))
			copy(temp, path)
			res = append(res, temp)
			// 不能 return，要继续走到末尾执行回溯
		}

		backtracking(node.Left, currentSum)
		backtracking(node.Right, currentSum)

		path = path[:len(path)-1]
	}

	backtracking(root, 0)
	return res
}
```

## 构造与合并二叉树

### 106. 从中序与后序遍历序列构造二叉树

[106. 从中序与后序遍历序列构造二叉树](https://leetcode.cn/problems/construct-binary-tree-from-inorder-and-postorder-traversal/)

两种遍历互补：前/后序用来找当前子树的根节点，中序用来切分左右子树区间。

- 前序 `[根, ...左..., ...右...]`：每段第一个是根。
- 后序 `[...左..., ...右..., 根]`：每段最后一个是根。
- 中序 `[...左..., 根, ...右...]`：找到根的下标 `index`，左边全归左子树，右边全归右子树。

后序倒着看就是「根 -> 右 -> 左」，所以指针 `k` 从 `len(inorder)-1` 开始往左递减 `k--`，建造顺序也必须**先建右子树、再建左子树**。

用 `map` 提前缓存 `inorder` 的「值 -> 下标」映射，避免每次线性查找。

`inorderLeft` 和 `inorderRight` 每次递归都会缩小：主函数给 `[0, len-1]`，右子树拿到 `[index+1, inorderRight]`，左子树拿到 `[inorderLeft, index-1]`，最终触发 `inorderLeft > inorderRight` 终止。

```go
func buildTree(inorder []int, postorder []int) *TreeNode {
	mp := make(map[int]int)
	for index, num := range inorder {
		mp[num] = index
	}
	k := len(inorder) - 1

	var getTree func(int, int) *TreeNode
	getTree = func(inorderLeft int, inorderRight int) *TreeNode {
		if inorderLeft > inorderRight {
			return nil
		}

		val := postorder[k]
		k--

		root := &TreeNode{Val: val}
		index := mp[val]

		// 后序倒着读是“根 -> 右 -> 左”，必须先建右子树
		root.Right = getTree(index+1, inorderRight)
		root.Left = getTree(inorderLeft, index-1)

		return root
	}

	return getTree(0, len(inorder)-1)
}
```

### 105. 从前序与中序遍历序列构造二叉树

[105. 从前序与中序遍历序列构造二叉树](https://leetcode.cn/problems/construct-binary-tree-from-preorder-and-inorder-traversal/)

和 LC 106 对称。`preorder` 正着读就是「根 -> 左 -> 右」，`k` 从 `0` 开始递增 `k++`，先建左子树再建右子树。

```go
func buildTree(preorder []int, inorder []int) *TreeNode {
	mp := make(map[int]int)
	for index, num := range inorder {
		mp[num] = index
	}
	k := 0

	var build func(int, int) *TreeNode
	build = func(inLeft, inRight int) *TreeNode {
		if inLeft > inRight {
			return nil
		}

		val := preorder[k]
		k++

		root := &TreeNode{Val: val}
		index := mp[val]

		root.Left = build(inLeft, index-1)
		root.Right = build(index+1, inRight)

		return root
	}

	return build(0, len(inorder)-1)
}
```

| 特征 | 中序 + 后序（LC 106） | 中序 + 前序（LC 105） |
| :--- | :--- | :--- |
| 根的位置 | `postorder` 末尾 | `preorder` 开头 |
| 读取方向 | 从右向左（`k--`） | 从左向右（`k++`） |
| 建造顺序 | 根 -> 右 -> 左 | 根 -> 左 -> 右 |
| 共通逻辑 | 找根 -> 用 `inorder` 划分左右区间 -> 递归建造 | 找根 -> 用 `inorder` 划分左右区间 -> 递归建造 |

### 654. 最大二叉树

[654. 最大二叉树](https://leetcode.cn/problems/maximum-binary-tree/)

给定无重复整数数组 `nums`，按三条规则递归构造：

1. 根的值是当前子数组的最大值。
2. 最大值左边的前缀递归构建左子树。
3. 最大值右边的后缀递归构建右子树。

建造类递归除了向下传区间，关键还要**把建好的子树根节点 return 上来**，由父节点接住挂到 `root.Left` / `root.Right`。

```go
func constructMaximumBinaryTree(nums []int) *TreeNode {
	return buildTree(nums, 0, len(nums)-1)
}

func buildTree(nums []int, left int, right int) *TreeNode {
	if left > right {
		return nil
	}

	maxi := left
	for i := left + 1; i <= right; i++ {
		if nums[i] > nums[maxi] {
			maxi = i
		}
	}

	root := &TreeNode{Val: nums[maxi]}
	root.Left = buildTree(nums, left, maxi-1)
	root.Right = buildTree(nums, maxi+1, right)

	return root
}
```

### 617. 合并二叉树

[617. 合并二叉树](https://leetcode.cn/problems/merge-two-binary-trees/)

两棵树重叠的节点值相加，否则取非空节点。四类情况：都存在、只有 `root1`、只有 `root2`、都为空。

第一版把四种情况全列了出来，结果右子树不小心把 `root1.Right` 笔误写成了 `root2.Right`：

```go
func mergeTrees(root1 *TreeNode, root2 *TreeNode) *TreeNode {
	return buildTree(root1, root2)
}

func buildTree(root1 *TreeNode, root2 *TreeNode) *TreeNode {
	if root1 == nil && root2 == nil {
		return nil
	} else if root1 != nil && root2 == nil {
		root := root1
		return root
	} else if root1 == nil && root2 != nil {
		root := root2
		return root
	} else {
		root := &TreeNode{Val: root1.Val + root2.Val}
		root.Left = buildTree(root1.Left, root2.Left)
		// 笔误：这里应该是 buildTree(root1.Right, root2.Right)
		root.Right = buildTree(root2.Right, root2.Right)
		return root
	}
}
```

修正笔误后，前面三个 `if/else if` 其实可以合成两句（`root1 == nil` 时无论 `root2` 是否为空都直接返回 `root2`），并且可以直接在 `root1` 上原地改值以省去新建节点的开销（新建 `&TreeNode{}` 也同样正确）。

```go
func mergeTrees(root1 *TreeNode, root2 *TreeNode) *TreeNode {
	if root1 == nil {
		return root2
	}
	if root2 == nil {
		return root1
	}

	root1.Val += root2.Val
	root1.Left = mergeTrees(root1.Left, root2.Left)
	root1.Right = mergeTrees(root1.Right, root2.Right)

	return root1
}
```

## 二叉搜索树基础与中序有序性

二叉搜索树（BST）有两个最好用的性质：

1. 有序性：左子树所有值小于当前节点，右子树所有值大于当前节点，查找时每一步可以排除一半。
2. 中序遍历（左 -> 中 -> 右）的结果是一个严格递增（含重复值时为非递减）的序列。

### 700. 二叉搜索树中的搜索

[700. 二叉搜索树中的搜索](https://leetcode.cn/problems/search-in-a-binary-search-tree/)

在 BST 中找值等于 `val` 的节点，返回以它为根的子树，找不到返回 `nil`。

因为 BST 有序，每一步只需要走一边，时间复杂度 `O(log n)` 到 `O(n)`（取决于树是否平衡）。

递归法：

```go
func searchBST(root *TreeNode, val int) *TreeNode {
	return searchval(root, val)
}

func searchval(root *TreeNode, val int) *TreeNode {
	if root == nil {
		return nil
	}
	if root.Val == val {
		return root
	}
	if val < root.Val {
		return searchval(root.Left, val)
	}
	return searchval(root.Right, val)
}
```

迭代法（省掉递归栈空间，也避免树太深时的栈开销）：

```go
func searchBST_Iterative(root *TreeNode, val int) *TreeNode {
	for root != nil {
		if root.Val == val {
			return root
		} else if val < root.Val {
			root = root.Left
		} else {
			root = root.Right
		}
	}
	return nil
}
```

### 98. 验证二叉搜索树

[98. 验证二叉搜索树](https://leetcode.cn/problems/validate-binary-search-tree/)

有效 BST 要求左子树所有节点**严格小于**当前节点、右子树所有节点**严格大于**当前节点，且左右子树本身也是 BST。

常见陷阱是只比较父节点和直接子节点（例如 `if root.Val <= root.Left.Val { return false }`）。

局部有序不代表全局有序。反例是 `[5, 4, 6, null, null, 3, 7]`——节点 `6` 和它的孩子 `3`、`7` 局部看合法，但 `3` 在 `5` 的右子树里却小于 `5`。（原笔记里误举了 `[5, 1, 7, null, null, 6, 8]`，其实那个例子里 `6 > 5` 且 `6 < 7` 是合法 BST。）

每个节点都要落在一个由所有祖先共同约束的开区间 `(lower, upper)` 内。

之前写过一版接近正确的区间代码，但把子树的上下界传错了：

```go
// 错误版本：上下界应该用父节点 root.Val，而不是子节点的值（且子节点可能为 nil）
func isValidBST(root *TreeNode) bool {
	if root == nil {
		return true
	}
	return isValidBST_A(root, math.MinInt, math.MaxInt)
}

func isValidBST_A(root *TreeNode, minVal int, maxVal int) bool {
	if root == nil {
		return true
	}
	if root.Val >= maxVal || root.Val <= minVal {
		return false
	}
	return root.Val < maxVal && root.Val > minVal &&
		isValidBST_A(root.Left, minVal, root.Left.Val) &&  // 错误点 1
		isValidBST_A(root.Right, root.Right.Val, maxVal)   // 错误点 2
}
```

容易写错的地方是把子树的界限交给了子节点自己。正确做法是由父节点 `root` 决定：

- 去左子树：新的**上限**是 `node.Val`，区间变成 `(lower, node.Val)`。
- 去右子树：新的**下限**是 `node.Val`，区间变成 `(node.Val, upper)`。

方法一：开区间递归法。

```go
import "math"

func isValidBST(root *TreeNode) bool {
	return isValid(root, math.MinInt64, math.MaxInt64)
}

func isValid(node *TreeNode, lower, upper int) bool {
	if node == nil {
		return true
	}
	if node.Val <= lower || node.Val >= upper {
		return false
	}
	return isValid(node.Left, lower, node.Val) &&
		isValid(node.Right, node.Val, upper)
}
```

这里要注意 `int` 边界：LC 98 节点值是 32 位有符号整数，在 64 位 Go 下用 `math.MinInt64` 和 `math.MaxInt64` 作为初始哨兵不会撞上节点值；如果遇到 32 位平台或值域真能取到 64 位极值，就得改用 `*TreeNode` 指针记录边界或 `prev`。

方法二：中序遍历法。利用「BST 中序遍历严格递增」，用 `prev` 记前一个值。

```go
import "math"

func isValidBST_Inorder(root *TreeNode) bool {
	prev := int64(math.MinInt64)
	var inorder func(*TreeNode) bool

	inorder = func(node *TreeNode) bool {
		if node == nil {
			return true
		}

		if !inorder(node.Left) {
			return false
		}

		if int64(node.Val) <= prev {
			return false
		}
		prev = int64(node.Val)

		return inorder(node.Right)
	}

	return inorder(root)
}
```

### 530. 二叉搜索树的最小绝对差

[530. 二叉搜索树的最小绝对差](https://leetcode.cn/problems/minimum-absolute-difference-in-bst/)

返回树中任意两不同节点值的最小绝对差。

有序数组里最小差值一定出现在相邻元素之间（例如 `[1, 5, 8, 11]` 只可能出现在 `5-1`、`8-5`、`11-8` 之间），所以问题直接转化成：在中序遍历序列里找相邻元素的最小差值。

两步法：先中序遍历存进 `res`，再遍历相邻元素取最小差（额外空间 `O(n)`）。下面同时留了迭代和递归两个中序版本：

```go
func getMinimumDifference(root *TreeNode) int {
	res := []int{}
	inorderIter(root, &res)

	minnum := abs(res[1] - res[0])
	for i := 2; i < len(res); i++ {
		minnum = min(minnum, abs(res[i]-res[i-1]))
	}
	return minnum
}

// 迭代版中序遍历
func inorderIter(root *TreeNode, result *[]int) {
	stack := []*TreeNode{}
	curr := root
	for curr != nil || len(stack) > 0 {
		for curr != nil {
			stack = append(stack, curr)
			curr = curr.Left
		}
		node := stack[len(stack)-1]
		stack = stack[:len(stack)-1]

		*result = append(*result, node.Val)
		curr = node.Right
	}
}

// 递归版中序遍历
func inorderRec(node *TreeNode, result *[]int) {
	if node == nil {
		return
	}
	inorderRec(node.Left, result)
	*result = append(*result, node.Val)
	inorderRec(node.Right, result)
}
```

优化版：不用存整个数组，中序遍历时用 `prev` 记上一个访问的值，边走边更新 `minDiff`（除递归栈外空间 `O(1)`）。

```go
import "math"

func getMinimumDifference_Optimized(root *TreeNode) int {
	// LC 530 节点值非负，所以 -1 可作未初始化标记；若可能含负数建议改用 *TreeNode 指针
	prev := -1
	minDiff := math.MaxInt32

	var inorder func(*TreeNode)
	inorder = func(node *TreeNode) {
		if node == nil {
			return
		}

		inorder(node.Left)

		if prev != -1 {
			minDiff = min(minDiff, node.Val-prev)
		}
		prev = node.Val

		inorder(node.Right)
	}

	inorder(root)
	return minDiff
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}
```

### 501. 二叉搜索树中的众数

[501. 二叉搜索树中的众数](https://leetcode.cn/problems/find-mode-in-binary-search-tree/)

含重复值的 BST，找出所有出现频率最高的元素。

同样靠中序遍历有序——相同的值一定连续出现，边遍历边计数就行，不需要额外的 `map`。

变量设计：

- `prev *TreeNode`：上一个访问的节点，用指针初始化为 `nil`，处理第一个节点最干净。
- `currentCount`：当前值已经连续出现的次数。
- `maxCount`：历史最大次数。
- `result []int`：当前的众数集合。

这里要注意收尾：代码是在「遇到新值」时才结算上一个值 `prev`，所以遍历结束后**必须再手动调用一次 `updateResult()` 结算最后一组**（如果是空树，`updateResult()` 里最好加个 `if prev == nil { return }` 防护）。

```go
func findMode(root *TreeNode) []int {
	var prev *TreeNode
	currentCount := 0
	maxCount := 0
	result := []int{}

	updateResult := func() {
		if prev == nil {
			return
		}
		if currentCount > maxCount {
			maxCount = currentCount
			result = []int{prev.Val}
		} else if currentCount == maxCount {
			result = append(result, prev.Val)
		}
	}

	var inorder func(*TreeNode)
	inorder = func(node *TreeNode) {
		if node == nil {
			return
		}

		inorder(node.Left)

		if prev != nil && node.Val == prev.Val {
			currentCount++
		} else {
			if prev != nil {
				updateResult()
			}
			currentCount = 1
		}
		prev = node

		inorder(node.Right)
	}

	inorder(root)
	// 别忘了对最后一个值做最终结算
	updateResult()

	return result
}
```

用树 `[2, 1, 2]`（中序序列 `1, 2, 2`）走一遍状态变化：

| 当前节点 | `prev` | `currentCount` | `maxCount` | `result` | 动作 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 开始 | `nil` | `0` | `0` | `[]` | 初始化 |
| `node = 1` | `nil` | `0` | `0` | `[]` | 遇新值，`prev` 为 `nil` 跳过结算，`currentCount = 1`，`prev = 1` |
| `node = 2` | `1` | `1` | `0` | `[]` | 遇新值，先结算 `1`（`maxCount = 1`, `result = [1]`），再 `currentCount = 1`，`prev = 2` |
| `node = 2` | `2` | `1` | `1` | `[1]` | 遇相同值，`currentCount = 2`，`prev` 更新为新的 `2` |
| 遍历结束 | `2` | `2` | `1` | `[1]` | 跳出递归 |
| 最终结算 | `2` | `2` | `1` | `[1]` | 结算 `2`（`2 > 1`），`maxCount = 2`，`result = [2]` |
| 返回 | — | — | — | `[2]` | 输出结果 |

### 小总结：BST 的两类套路

刷到这里其实已经能看出来了，很多 BST 题本质就是把树拍成有序数组：

> BST 的中序遍历 = 遍历一个有序数组

| 题目 | 树上的问题 | 对应的有序数组问题 |
| :--- | :--- | :--- |
| 98. 验证二叉搜索树 | 判断 BST 是否有效 | 判断数组是否严格递增 |
| 530. 二叉搜索树的最小绝对差 | 找任意两节点最小差值 | 找相邻两元素最小差值 |
| 501. 二叉搜索树中的众数 | 找频率最高的元素 | 相同元素扎堆，遍历时边计数边结算 |

跟节点值大小关系、顺序相关的题，优先想中序有序性；跟查找、插入、删除、定位相关的题，优先想 BST 每一层排掉一半的二分导航特性。差不多就是这样。

## 最近公共祖先与 BST 修改操作

### 236. 二叉树的最近公共祖先

[236. 二叉树的最近公共祖先](https://leetcode.cn/problems/lowest-common-ancestor-of-a-binary-tree/)

最近公共祖先（LCA）：对于有根树 `T` 的两个节点 `p`、`q`，深度最大的那个共同祖先（节点可以是自己的祖先）。

写这题容易卡在函数语义上——直觉以为它直接返回「LCA」，其实把返回值定义成「在以 `root` 为根的子树里，能不能找到 `p` 或 `q`」就顺了：

1. 左右都找到 → 当前 `root` 就是分岔点，返回 `root`。
2. 只找到一个（`p` 或 `q`）→ 返回找到的那个节点。
3. 都找不到 → 返回 `nil`。

后序遍历自底向上汇总两份结果：

- 终止条件：`root == nil` 返回 `nil`；`root == p || root == q` 直接返回 `root`。
- 左右返回值都不为 `nil` → `p`、`q` 分居两侧，当前 `root` 就是 LCA，返回 `root`。
- 只有右边非空 → `p`、`q` 都在右子树，向上透传 `rightResult`。
- 只有左边非空 → 向上透传 `leftResult`。
- 都为 `nil` → 返回 `nil`。

```go
func lowestCommonAncestor(root, p, q *TreeNode) *TreeNode {
	if root == nil {
		return nil
	}
	if root == q || root == p {
		return root
	}

	leftResult := lowestCommonAncestor(root.Left, p, q)
	rightResult := lowestCommonAncestor(root.Right, p, q)

	if leftResult != nil && rightResult != nil {
		return root
	}
	if leftResult == nil && rightResult != nil {
		return rightResult
	}
	if leftResult != nil && rightResult == nil {
		return leftResult
	}
	return nil
}
```

最后几个判断其实也能再简写两行：`if leftResult == nil { return rightResult }`（无论 `rightResult` 是不是 `nil` 都对），`if rightResult == nil { return leftResult }`，否则 `return root`。

### 235. 二叉搜索树的最近公共祖先

[235. 二叉搜索树的最近公共祖先](https://leetcode.cn/problems/lowest-common-ancestor-of-a-binary-search-tree/)

普通二叉树无序，只能后序遍历把两边都搜完再自底向上汇总；BST 有序，站在当前节点直接能判断方向，自顶向下走就行：

- `p.Val < root.Val && q.Val < root.Val`：都在左边，往左走。
- `p.Val > root.Val && q.Val > root.Val`：都在右边，往右走。
- 其余情况（一左一右，或其中一个等于 `root`）：当前 `root` 就是分岔点，直接返回。

迭代法：

```go
func lowestCommonAncestor(root, p, q *TreeNode) *TreeNode {
	for root != nil {
		if p.Val < root.Val && q.Val < root.Val {
			root = root.Left
		} else if p.Val > root.Val && q.Val > root.Val {
			root = root.Right
		} else {
			return root
		}
	}
	return nil
}
```

递归版逻辑完全一样：

```go
func lowestCommonAncestor_Recursive(root, p, q *TreeNode) *TreeNode {
	if p.Val < root.Val && q.Val < root.Val {
		return lowestCommonAncestor_Recursive(root.Left, p, q)
	}
	if p.Val > root.Val && q.Val > root.Val {
		return lowestCommonAncestor_Recursive(root.Right, p, q)
	}
	return root
}
```

### 701. 二叉搜索树中的插入操作

[701. 二叉搜索树中的插入操作](https://leetcode.cn/problems/insert-into-a-binary-search-tree/)

题目保证新值和原树任意节点不重复，返回任意有效的 BST 即可。

方法一：迭代法。

空树直接返回新节点；否则用 `tmp` 一路往下找空位，`pre` 记着父节点；循环停在 `tmp == nil` 时，比较 `pre.Val` 和 `val` 挂左边或右边。

```go
func insertIntoBST(root *TreeNode, val int) *TreeNode {
	if root == nil {
		return &TreeNode{Val: val}
	}

	var pre *TreeNode
	tmp := root

	for tmp != nil {
		pre = tmp
		if tmp.Val < val {
			tmp = tmp.Right
		} else {
			tmp = tmp.Left
		}
	}

	newNode := &TreeNode{Val: val}
	if pre.Val < val {
		pre.Right = newNode
	} else {
		pre.Left = newNode
	}

	return root
}
```

方法二：递归法。

约定返回值是「插入 `val` 之后，这棵子树的新根节点」。走到 `nil` 时直接返回 `&TreeNode{Val: val}`，上层用 `root.Right = ...` 或 `root.Left = ...` 接住返回值就行。

```go
func insertIntoBST_Recursive(root *TreeNode, val int) *TreeNode {
	if root == nil {
		return &TreeNode{Val: val}
	}

	if val > root.Val {
		root.Right = insertIntoBST_Recursive(root.Right, val)
	} else {
		root.Left = insertIntoBST_Recursive(root.Left, val)
	}

	return root
}
```

### 450. 删除二叉搜索树中的节点

[450. 删除二叉搜索树中的节点](https://leetcode.cn/problems/delete-node-in-a-bst/)

删除节点并维持 BST 性质，返回（可能更新后的）根节点。

同样定住返回值约定：`deleteNode(root, key)` 返回删除 `key` 后该子树**新的根节点**，这样上层才能用 `root.Left = deleteNode(...)` 接回改动。

找到 `key == root.Val` 后分情况处理：

1. 只有一个孩子或没有孩子：右空返回左，左空返回右（叶子节点两边都空，命中第一个 `if root.Right == nil` 直接返回 `nil`）。
2. 左右孩子都在：
   - 找右子树最左节点（中序后继 `successor`，即比 `root.Val` 大的最小值）。
   - 用 `successor.Val` 覆盖 `root.Val`。
   - 递归去右子树删掉那个值为 `successor.Val` 的节点（它肯定没有左孩子，会落入简单情况）。

```go
func deleteNode(root *TreeNode, key int) *TreeNode {
	if root == nil {
		return nil
	}

	if key < root.Val {
		root.Left = deleteNode(root.Left, key)
	} else if key > root.Val {
		root.Right = deleteNode(root.Right, key)
	} else {
		// 情况 1：右子树为空（同时覆盖叶子节点）
		if root.Right == nil {
			return root.Left
		}
		// 情况 2：左子树为空
		if root.Left == nil {
			return root.Right
		}
		// 情况 3：左右子树都在，找右子树最左节点作为后继
		successor := root.Right
		for successor.Left != nil {
			successor = successor.Left
		}
		root.Val = successor.Val
		root.Right = deleteNode(root.Right, successor.Val)
	}

	return root
}
```

函数末尾的 `return root` 同时覆盖了「寻找阶段当前节点没变」和「双孩子情况下原地改了 `root.Val`」两种分支。

### 669. 修剪二叉搜索树

[669. 修剪二叉搜索树](https://leetcode.cn/problems/trim-a-binary-search-tree/)

把所有不在 `[low, high]` 范围内的节点剪掉，返回修剪后的新根节点。

依然守着「返回修剪后该子树的新根」这个约定：

- `root == nil` → 返回 `nil`。
- `root.Val < low` → 当前节点和整个左子树都太小，全部丢弃，直接返回 `trimBST(root.Right, low, high)`。
- `root.Val > high` → 当前节点和整个右子树都太大，全部丢弃，直接返回 `trimBST(root.Left, low, high)`。
- 在 `[low, high]` 内 → 当前节点保留，递归修剪左右子树并接回 `root.Left`、`root.Right`，返回 `root`。

```go
func trimBST(root *TreeNode, low int, high int) *TreeNode {
	if root == nil {
		return nil
	}

	if root.Val < low {
		return trimBST(root.Right, low, high)
	}
	if root.Val > high {
		return trimBST(root.Left, low, high)
	}

	root.Left = trimBST(root.Left, low, high)
	root.Right = trimBST(root.Right, low, high)

	return root
}
```

### 108. 将有序数组转换为二叉搜索树

[108. 将有序数组转换为二叉搜索树](https://leetcode.cn/problems/convert-sorted-array-to-binary-search-tree/)

升序数组转高度平衡 BST。

分治思路：每次取当前区间的中点 `mid := left + (right-left)/2`（这样写防止 `left + right` 溢出）作为根节点，左右两半尽量等长，递归构造左右子树。

容易写错的地方是递归传参没收窄范围：

```go
// 错误调用：每次都传整张数组，会死循环
root.Left = getTree(nums, 0, mid-1)
root.Right = getTree(nums, mid+1, len(nums)-1)
```

正确写法只传当前区间内的 `[left, mid-1]` 和 `[mid+1, right]`，`left > right` 时返回 `nil`。

```go
func sortedArrayToBST(nums []int) *TreeNode {
	return getTree(nums, 0, len(nums)-1)
}

func getTree(nums []int, left, right int) *TreeNode {
	if left > right {
		return nil
	}

	mid := left + (right-left)/2
	root := &TreeNode{Val: nums[mid]}

	root.Left = getTree(nums, left, mid-1)
	root.Right = getTree(nums, mid+1, right)

	return root
}
```

### 538. 把二叉搜索树转换为累加树

[538. 把二叉搜索树转换为累加树](https://leetcode.cn/problems/convert-bst-to-greater-tree/)

让每个节点的新值等于原树中**大于或等于** `node.Val` 的所有节点值之和。

正序中序遍历（左 -> 根 -> 右）是升序，反过来做**反向中序遍历（右 -> 根 -> 左）**就是降序，一路累加 `sum` 并覆写 `node.Val` 就行。

这里有一个 Go 的值传递坑——如果把 `sum` 当普通参数传进去，改动不会带回上一层：

```go
// 错误示例：Go 的 int 是值传递，修改的只是副本
func NInorder(root *TreeNode, sum int) {
	if root == nil {
		return
	}
	NInorder(root.Right, sum)
	sum += root.Val
	root.Val = sum
	NInorder(root.Left, sum)
}
```

把 `sum` 和 `NInorder` 都放进 `convertBST` 函数里做成闭包，所有递归层共享的就是同一个 `sum`（也可以传 `*int` 指针，不过这里闭包更顺手）。

```go
func convertBST(root *TreeNode) *TreeNode {
	sum := 0

	var NInorder func(*TreeNode)
	NInorder = func(node *TreeNode) {
		if node == nil {
			return
		}

		NInorder(node.Right)

		sum += node.Val
		node.Val = sum

		NInorder(node.Left)
	}

	NInorder(root)
	return root
}
```
