---
title: 栈与队列
published: 2025-07-28
description: 两个栈模拟队列、单调队列、逆波兰表达式，代码随想录栈与队列章的 Go 实现
category: 算法
series: 算法
seriesOrder: 1.05
track: 算法学习
subject: Go 代码随想录
tags:
  - Go
  - 代码随想录
  - 算法
unlisted: true
draft: false
---

## 232. 用栈实现队列

[232. 用栈实现队列](https://leetcode.cn/problems/implement-queue-using-stacks/)

用栈实现队列的四个操作：`push(x)`、`pop()`、`peek()`、`empty()`。

```go
type MyQueue struct {
	stackIn  []int
	stackOut []int
}

func Constructor() MyQueue {
	return MyQueue{
		stackIn:  make([]int, 0),
		stackOut: make([]int, 0),
	}
}

func (this *MyQueue) Push(x int) {
	this.stackIn = append(this.stackIn, x)
}

// 仅在 stackOut 为空时，把 stackIn 全部倒入 stackOut
func (this *MyQueue) pour() {
	if len(this.stackOut) == 0 {
		for len(this.stackIn) > 0 {
			val := this.stackIn[len(this.stackIn)-1]
			this.stackIn = this.stackIn[:len(this.stackIn)-1]
			this.stackOut = append(this.stackOut, val)
		}
	}
}

func (this *MyQueue) Pop() int {
	this.pour()
	if len(this.stackOut) == 0 {
		return -1
	}
	val := this.stackOut[len(this.stackOut)-1]
	this.stackOut = this.stackOut[:len(this.stackOut)-1]
	return val
}

func (this *MyQueue) Peek() int {
	this.pour()
	if len(this.stackOut) == 0 {
		return -1
	}
	return this.stackOut[len(this.stackOut)-1]
}

func (this *MyQueue) Empty() bool {
	return len(this.stackIn) == 0 && len(this.stackOut) == 0
}
```

### 思路与复杂度

两个栈分工明确：`stackIn` 管进（LIFO），`stackOut` 管出（FIFO）。

- `Push` 直接进 `stackIn`。
- `Pop` / `Peek` 先看 `stackOut`：不空就直接取栈顶；**只有 `stackOut` 为空时**才一次性把 `stackIn` 全部倒过去，顺序翻转后最早进来的元素正好在 `stackOut` 栈顶。
- 倒进 `stackOut` 的元素永远不用倒回去，因为它们的出队顺序已经对了，新元素继续排在 `stackIn` 就行。

性能：

- `Push`：`O(1)`。
- `Pop` / `Peek`：`stackOut` 不空时 `O(1)`，空时一次 `O(n)` 倾倒。每个元素一生最多被倒一次，均摊时间复杂度 `O(1)`。

## 225. 用队列实现栈

[225. 用队列实现栈](https://leetcode.cn/problems/implement-stack-using-queues/)

题目要求用两个队列实现后进先出的栈（`push`、`pop`、`top`、`empty`）。其实单个队列就能做，写法也更省事。

```go
type MyStack struct {
	queue []int
}

func Constructor() MyStack {
	return MyStack{
		queue: make([]int, 0),
	}
}

func (this *MyStack) Push(x int) {
	this.queue = append(this.queue, x)
}

func (this *MyStack) Pop() int {
	n := len(this.queue)
	// 把前 n-1 个元素挪到队尾
	for i := 0; i < n-1; i++ {
		val := this.queue[0]
		this.queue = this.queue[1:]
		this.queue = append(this.queue, val)
	}

	val := this.queue[0]
	this.queue = this.queue[1:]
	return val
}

func (this *MyStack) Top() int {
	return this.queue[len(this.queue)-1]
}

func (this *MyStack) Empty() bool {
	return len(this.queue) == 0
}
```

### 思路与对比

队列先进先出，栈想拿的元素被压在队尾。

`Pop` 时把前 `n - 1` 个元素逐个出队再入队尾，例如 `[1, 2, 3, 4]`：

1. `[2, 3, 4, 1]`
2. `[3, 4, 1, 2]`
3. `[4, 1, 2, 3]`

这时队头就是原来的队尾 `4`，直接出队即可。

`Top` 只是偷看一眼不移除，直接返回切片最后一个元素就行，`O(1)`。

| 方法 | 当前实现 | 另一种实现（在 Push 时旋转） |
| --- | --- | --- |
| `Push` | `O(1)` | `O(n)` |
| `Pop` | `O(n)` | `O(1)` |
| `Top` | `O(1)` | `O(1)` |

当前写法把成本放在 `Pop`，适合入栈和查看远多于出栈的场景。

## 20. 有效的括号

[20. 有效的括号](https://leetcode.cn/problems/valid-parentheses/)

只包含 `'('`、`')'`、`'{'`、`'}'`、`'['`、`']'` 的字符串 `s`，判断是否有效：

1. 左括号必须用相同类型的右括号闭合。
2. 左括号必须按正确顺序闭合。
3. 每个右括号都有对应类型的左括号。

```go
func isValid(s string) bool {
	// 奇数长度一定无效
	if len(s)%2 == 1 {
		return false
	}

	// key 是右括号，value 是对应的左括号
	pairs := map[byte]byte{
		')': '(',
		']': '[',
		'}': '{',
	}

	stack := []byte{}

	for i := 0; i < len(s); i++ {
		char := s[i]

		if _, ok := pairs[char]; ok {
			// 右括号：栈空或栈顶不匹配直接返回 false
			if len(stack) == 0 || stack[len(stack)-1] != pairs[char] {
				return false
			}
			stack = stack[:len(stack)-1]
		} else {
			// 左括号直接入栈
			stack = append(stack, char)
		}
	}

	// 遍历结束栈必须为空
	return len(stack) == 0
}
```

括号匹配天生就是 LIFO：离得最近的左括号（如 `({[]})` 里的 `[`）必须最先被对应的右括号消掉。

遇左括号入栈；遇右括号看栈是否为空、栈顶是否配对，配对就出栈，否则直接 `false`；最后栈必须空（防止有左括号没闭合）。

## 1047. 删除字符串中的所有相邻重复项

[1047. 删除字符串中的所有相邻重复项](https://leetcode.cn/problems/remove-all-adjacent-duplicates-in-string/)

小写字母字符串 `s`，反复删除两个相邻且相同的字母，直到不能再删。例如 `"abbaca"` → `"ca"`。

```go
func removeDuplicates(s string) string {
	stack := []byte{}

	for i := 0; i < len(s); i++ {
		char := s[i]

		if len(stack) > 0 && stack[len(stack)-1] == char {
			stack = stack[:len(stack)-1]
		} else {
			stack = append(stack, char)
		}
	}

	return string(stack)
}
```

因为每次只关心新字符是不是和最后一个还没消除的字符相同，用栈最直接。

拿 `"abbaca"` 走一遍：

1. `'a'`：栈空，入栈 → `[a]`
2. `'b'`：与 `'a'` 不同，入栈 → `[a, b]`
3. `'b'`：与栈顶 `'b'` 相同，出栈 → `[a]`
4. `'a'`：与栈顶 `'a'` 相同，出栈 → `[]`
5. `'c'`：栈空，入栈 → `[c]`
6. `'a'`：与 `'c'` 不同，入栈 → `[c, a]`

最后返回 `"ca"`，只扫一遍，`O(n)`。

## 150. 逆波兰表达式求值

[150. 逆波兰表达式求值](https://leetcode.cn/problems/evaluate-reverse-polish-notation/)

给字符串数组 `tokens` 表示的逆波兰表达式（后缀表达式），计算整数结果。

例如 `["2", "1", "+", "3", "*"]` 对应 `((2 + 1) * 3) = 9`。

```go
import "strconv"

func evalRPN(tokens []string) int {
	stack := []int{}

	for _, token := range tokens {
		num, err := strconv.Atoi(token)

		if err == nil {
			// 数字直接入栈
			stack = append(stack, num)
		} else {
			// 运算符：取栈顶两个操作数
			n := len(stack)
			num1, num2 := stack[n-2], stack[n-1]
			stack = stack[:n-2]

			switch token {
			case "+":
				stack = append(stack, num1+num2)
			case "-":
				stack = append(stack, num1-num2) // 注意顺序
			case "*":
				stack = append(stack, num1*num2)
			case "/":
				stack = append(stack, num1/num2) // 注意顺序
			}
		}
	}
	return stack[0]
}
```

后缀表达式的运算符永远跟在两个操作数后面（例如 `3 + 4` 写成 `3 4 +`，`(2 + 1) * 3` 写成 `2 1 + 3 *`）。

规则是遇到数字入栈，遇到运算符弹出最近的两个数计算完再压回去。这里要注意 `-` 和 `/` 的顺序是 `stack[n-2] op stack[n-1]`。

用 `["2", "1", "+", "3", "*"]` 走一遍：

1. `"2"` → `[2]`
2. `"1"` → `[2, 1]`
3. `"+"` → 弹出 `2, 1`，算 `2 + 1 = 3` → `[3]`
4. `"3"` → `[3, 3]`
5. `"*"` → 弹出 `3, 3`，算 `3 * 3 = 9` → `[9]`

返回 `stack[0]`。

## 239. 滑动窗口最大值

[239. 滑动窗口最大值](https://leetcode.cn/problems/sliding-window-maximum/)

整数数组 `nums` 上有一个大小为 `k` 的滑动窗口，每次右移一位，返回每个窗口里的最大值。

### 为什么普通方法不够快

- **暴力法**：每次滑完重扫窗口内 `k` 个数，时间复杂度 `O(n * k)`。
- **大顶堆**：能 `O(1)` 取最大值，但没法高效删除滑出窗口的任意元素。

### 单调递减队列

```go
type MyQueue struct {
	deque []int
}

func NewMyQueue() *MyQueue {
	return &MyQueue{
		deque: make([]int, 0),
	}
}

func (m *MyQueue) Front() int {
	return m.deque[0]
}

func (m *MyQueue) Back() int {
	return m.deque[len(m.deque)-1]
}

func (m *MyQueue) Empty() bool {
	return len(m.deque) == 0
}

func (m *MyQueue) Push(x int) {
	// 维持单调递减，踢掉队尾所有比 x 小的数
	for !m.Empty() && x > m.Back() {
		m.deque = m.deque[:len(m.deque)-1]
	}
	m.deque = append(m.deque, x)
}

func (m *MyQueue) Pop(x int) {
	// 只有滑出的元素正好等于队头时才弹队头
	if !m.Empty() && x == m.Front() {
		m.deque = m.deque[1:]
	}
}

func maxSlidingWindow(nums []int, k int) []int {
	ans := []int{}
	deque := NewMyQueue()

	// 初始化第一个窗口
	for i := 0; i < k; i++ {
		deque.Push(nums[i])
	}
	ans = append(ans, deque.Front())

	// 滑动窗口
	for i := k; i < len(nums); i++ {
		deque.Pop(nums[i-k])
		deque.Push(nums[i])
		ans = append(ans, deque.Front())
	}

	return ans
}
```

队列里只存有可能成为窗口最大值的候选值，保持从队头到队尾单调递减，队头永远是当前窗口最大值。

两条规则：

- **`Push(x)`**：从队尾把所有比 `x` 小的数踢掉（它们都在 `x` 前面，迟早先离开窗口，只要 `x` 还在它们就永远当不了最大值）。注意这里用 `>` 而不是 `>=`，这样窗口里有多个相等最大值时不会把后面那个提前误删。
- **`Pop(x)`**：左边界元素离开窗口时，只有 `x == m.Front()` 才从队头弹出；不是队头说明它早就被更靠后的大数踢掉了，队列不用动。

以 `nums = [1, 3, -1, -3, 5, 3, 6, 7], k = 3` 为例：

1. 初始窗口 `[1, 3, -1]`：`Push(1)` → `[1]`；`Push(3)` 踢掉 `1` → `[3]`；`Push(-1)` → `[3, -1]`；最大值 `Front() = 3`。
2. 滑动到 `[3, -1, -3]`：`Pop(1)` 不是队头不动；`Push(-3)` → `[3, -1, -3]`；最大值 `3`。
3. 滑动到 `[-1, -3, 5]`：`Pop(3)` 等于队头弹出 → `[-1, -3]`；`Push(5)` 踢掉 `-3` 和 `-1` → `[5]`；最大值 `5`。

时间复杂度 `O(n)`。

## Go 优先队列

> [!NOTE] 未完成
> 原文件 `6_stack/7_go优先队列.md` 为空文件（0 字节），待补充。
