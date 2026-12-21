---
title: 链表
published: 2025-07-08
description: 虚拟头节点、双指针、快慢指针，代码随想录链表章的 Go 实现
category: 算法
series: 算法
seriesOrder: 1.02
track: 算法学习
subject: Go 代码随想录
tags:
  - Go
  - 代码随想录
  - 算法
unlisted: true
draft: false
---

这章七道题，五道用虚拟头节点统一边界，剩下两道靠双指针 / 快慢指针。

## 203. 移除链表元素

[203. 移除链表元素](https://leetcode.cn/problems/remove-linked-list-elements/)

给你一个链表的头节点 `head` 和一个整数 `val`，删除链表中所有满足 `Node.val == val` 的节点，返回新的头节点。

例如 `head = [1,2,6,3,4,5,6], val = 6`，输出 `[1,2,3,4,5]`。

![移除链表元素示例](https://assets.leetcode.com/uploads/2021/03/06/removelinked-list.jpg)

```go
/**
 * Definition for singly-linked list.
 * type ListNode struct {
 *     Val int
 *     Next *ListNode
 * }
 */
func removeElements(head *ListNode, val int) *ListNode {
	// 虚拟头节点，Next 指向真正的 head
	dummyHead := &ListNode{Val: -1, Next: head}
	tmp := dummyHead

	for tmp.Next != nil {
		if tmp.Next.Val == val {
			// 跳过待删除节点；tmp 不动，继续检查新的 tmp.Next
			tmp.Next = tmp.Next.Next
		} else {
			tmp = tmp.Next
		}
	}
	return dummyHead.Next
}
```

### 为什么要用虚拟头节点

如果直接在原链表上删，要删除的节点刚好是头节点时（比如 `[7,7,7], val = 7`），就得单独写 `if-else` 更新 `head`。

在前面挂一个不存有效值的 `dummyHead`，原来的头节点就变成了 `dummyHead.Next`，所有节点的删除逻辑就统一了。

容易写错的地方是删除分支：执行 `tmp.Next = tmp.Next.Next` 之后，`tmp` 不能往前移，因为新接上来的节点可能也等于 `val`（连续多个要删的元素）。

最后返回 `dummyHead.Next`，不是 `head`。

## 707. 设计链表

[707. 设计链表](https://leetcode.cn/problems/design-linked-list/)

选择单链表或双链表实现 `MyLinkedList`：

- `MyLinkedList()`：初始化对象。
- `int get(int index)`：获取下标为 `index` 的节点值，无效返回 `-1`。
- `void addAtHead(int val)`：在第一个元素前插入。
- `void addAtTail(int val)`：追加到链表末尾。
- `void addAtIndex(int index, int val)`：在下标为 `index` 的节点前插入。
- `void deleteAtIndex(int index)`：下标有效时删除对应节点。

```go
package main

import "fmt"

type ListNode struct {
	Val  int
	Next *ListNode
}

type MyLinkedList struct {
	size      int
	dummyHead *ListNode
}

func Constructor() MyLinkedList {
	return MyLinkedList{
		size:      0,
		dummyHead: &ListNode{},
	}
}

func (this *MyLinkedList) Get(index int) int {
	if index < 0 || index >= this.size {
		return -1
	}
	tmp := this.dummyHead.Next
	for i := 0; i < index; i++ {
		tmp = tmp.Next
	}
	return tmp.Val
}

func (this *MyLinkedList) AddAtHead(val int) {
	this.AddAtIndex(0, val)
}

func (this *MyLinkedList) AddAtTail(val int) {
	this.AddAtIndex(this.size, val)
}

func (this *MyLinkedList) AddAtIndex(index int, val int) {
	if index < 0 || index > this.size {
		return
	}
	// tmp 找到插入位置的前驱节点
	tmp := this.dummyHead
	for i := 0; i < index; i++ {
		tmp = tmp.Next
	}
	newNode := &ListNode{Val: val, Next: tmp.Next}
	tmp.Next = newNode
	this.size++
}

func (this *MyLinkedList) DeleteAtIndex(index int) {
	if index < 0 || index >= this.size {
		return
	}
	// tmp 找到删除位置的前驱节点
	tmp := this.dummyHead
	for i := 0; i < index; i++ {
		tmp = tmp.Next
	}
	tmp.Next = tmp.Next.Next
	this.size--
}
```

### 设计要点

- **节点和管理结构分离**：`ListNode` 只存 `Val` 和 `Next`；`MyLinkedList` 维护 `size`（`O(1)` 取长度）和 `dummyHead`（固定入口，不计入 `size`）。
- **操作复用**：`AddAtHead` 和 `AddAtTail` 直接调 `AddAtIndex(0, val)` 和 `AddAtIndex(this.size, val)`；删除头节点就是 `DeleteAtIndex(0)`。
- **避免到处判空**：`dummyHead` 永不为 `nil`，即使 `index == 0` 也一定存在前驱节点，不用写一堆 `if head == nil`。
- **边界差异**：`AddAtIndex` 允许 `index == this.size`（尾插），所以条件是 `index > this.size`；`Get` 和 `DeleteAtIndex` 不允许，条件是 `index >= this.size`。

## 206. 反转链表

[206. 反转链表](https://leetcode.cn/problems/reverse-linked-list/)

反转一个单链表。

例如 `1->2->3->4->5->NULL` 输出 `5->4->3->2->1->NULL`。

```go
/**
 * Definition for singly-linked list.
 * type ListNode struct {
 *     Val int
 *     Next *ListNode
 * }
 */
func reverseList(head *ListNode) *ListNode {
	if head == nil || head.Next == nil {
		return head
	}

	pre := head
	tmp := head.Next
	// 断开原头节点的 Next，让它成为新链表的尾
	pre.Next = nil

	for tmp != nil {
		// 先存下后面的节点，防止改完指向后丢链表
		nex := tmp.Next
		tmp.Next = pre
		pre = tmp
		tmp = nex
	}

	return pre
}
```

### 指针变化过程（`1 -> 2 -> 3 -> nil`）

三个指针分工：`pre` 指向已翻转部分的新头，`tmp` 指向当前待翻转的节点，`nex` 暂存 `tmp.Next`。

- **初始**：`pre = 1`，`tmp = 2`，执行 `pre.Next = nil` 后得到 `pre = 1 -> nil`，`tmp = 2 -> 3`。
- **第 1 轮（`tmp = 2`）**：`nex = 3`，`tmp.Next = pre`，`pre = 2`，`tmp = 3`。状态：`pre = 2 -> 1 -> nil`，`tmp = 3 -> nil`。
- **第 2 轮（`tmp = 3`）**：`nex = nil`，`tmp.Next = pre`，`pre = 3`，`tmp = nil`。状态：`pre = 3 -> 2 -> 1 -> nil`，`tmp = nil`。
- **结束**：`tmp == nil` 退出循环，返回 `pre`（即 `3`）。

这里要注意别漏了 `pre.Next = nil`，否则节点 `1` 和 `2` 会互相指向成环。

## 24. 两两交换链表中的节点

[24. 两两交换链表中的节点](https://leetcode.cn/problems/swap-nodes-in-pairs/)

两两交换链表中相邻的节点，并返回交换后的链表。要求实际交换节点本身，不能只改节点里的值。

```go
/**
 * Definition for singly-linked list.
 * type ListNode struct {
 *     Val int
 *     Next *ListNode
 * }
 */
func swapPairs(head *ListNode) *ListNode {
	dummyHead := &ListNode{Next: head}
	// temp 始终指向待交换这一对节点的前驱
	temp := dummyHead

	// 后面至少还有两个节点才能交换
	for temp.Next != nil && temp.Next.Next != nil {
		node1 := temp.Next
		node2 := temp.Next.Next

		temp.Next = node2       // 1. 前驱指向 node2
		node1.Next = node2.Next // 2. node1 接上后面的链表
		node2.Next = node1      // 3. node2 指回 node1

		temp = node1 // 4. temp 移到下一对的前驱
	}

	return dummyHead.Next
}
```

因为交换的是节点本身，头节点会变成原来的第二个节点，加 `dummyHead` 可以避免第一对单独处理。

### 四步拆解（`dummy -> 1 -> 2 -> 3 -> 4`）

初始：`temp` 指向 `dummy`，`node1` 指向 `1`，`node2` 指向 `2`。

```text
temp -> 1 -> 2 -> 3
```

1. `temp.Next = node2`（`dummy` 指向 `2`）

```text
        ┌──────────┐
temp    1 -> 2 -> 3
   └────────>┘
```

1. `node1.Next = node2.Next`（`1` 指向 `3`，接住后半段防止断链）

```text
        ┌──────────┐
temp    1    2 -> 3
   └────────>┘  ↑
           └────┘
```

1. `node2.Next = node1`（`2` 指向 `1`，完成 `dummy -> 2 -> 1 -> 3`）

```text
        ┌──────────┐
temp    1 <- 2    3
   └────────>┘  ↑
           └────┘
```

1. `temp = node1`（`node1` 成了下一对 `3`、`4` 的前驱）

```text
dummy -> 2 -> 1 -> 3 -> 4
              |
             temp
```

## 19. 删除链表的倒数第 N 个结点

[19. 删除链表的倒数第 N 个结点](https://leetcode.cn/problems/remove-nth-node-from-end-of-list/)

删除链表的倒数第 `n` 个结点，返回头结点。进阶要求一趟扫描。

例如 `head = [1,2,3,4,5], n = 2`，输出 `[1,2,3,5]`。

（原文件开头笔记：先偷跑 `n` 个即可。）

```go
/**
 * Definition for singly-linked list.
 * type ListNode struct {
 *     Val int
 *     Next *ListNode
 * }
 */
func removeNthFromEnd(head *ListNode, n int) *ListNode {
	dummyHead := &ListNode{Val: -1, Next: head}
	fir, sec := dummyHead, dummyHead

	// 快指针先走 n+1 步（也可以先走 n 步再判 sec.Next != nil，效果一样）
	for i := 0; i <= n; i++ {
		sec = sec.Next
	}

	// 同步前进，直到 sec 走到 nil
	for sec != nil {
		fir = fir.Next
		sec = sec.Next
	}

	// 此时 fir 停在待删除节点的前驱
	fir.Next = fir.Next.Next

	return dummyHead.Next
}
```

### 思路与边界

先求总长度 `L` 再走 `L - n` 步需要两趟。

用快慢指针只要一趟：快指针 `sec` 先领先 `n` 个节点，然后同步往后走，快指针到末尾时慢指针正好落在目标位置。为了让慢指针停在**前驱**节点方便删除，代码里让 `sec` 多走一步（总共 `n + 1` 步），配合 `for sec != nil`（和先走 `n` 步、判 `sec.Next != nil` 等价）。

为什么还要 `dummyHead`？例如 `head = [1,2,3], n = 3`，删的是头节点 `1`，不加虚拟头节点它没有前驱。

时间复杂度 `O(L)`，空间复杂度 `O(1)`。

## 面试题 02.07. 链表相交

[面试题 02.07. 链表相交](https://leetcode.cn/problems/intersection-of-two-linked-lists/)

给两个单链表的头节点 `headA` 和 `headB`，返回相交的起始节点；不相交返回 `null`。

### 方法一：双指针法

```go
/**
 * Definition for singly-linked list.
 * type ListNode struct {
 *     Val int
 *     Next *ListNode
 * }
 */
func getIntersectionNode(headA, headB *ListNode) *ListNode {
	if headA == nil || headB == nil {
		return nil
	}
	pa, pb := headA, headB

	for pa != pb {
		// 走到 A 尽头就切到 B 开头，反之亦然
		if pa == nil {
			pa = headB
		} else {
			pa = pa.Next
		}
		if pb == nil {
			pb = headA
		} else {
			pb = pb.Next
		}
	}
	// 要么停在交点，要么同时为 nil
	return pa
}
```

简单来讲，让两个指针走过的总路程相等。

设 A 独有长度为 `a`，B 独有长度为 `b`，公共长度为 `c`：

- `pa` 走的路程：`a + c + b`
- `pb` 走的路程：`b + c + a`

速度相同、路程相等，一定会在某个时刻相等。有交点就在首个交点相遇；无交点（`c = 0`）就在走完 `a + b` 后同时到达 `nil`。

### 方法二：哈希集合法

先遍历 `headA`，把节点内存地址塞进集合；再遍历 `headB`，第一个在集合里命中的节点就是交点。

```go
func getIntersectionNode(headA, headB *ListNode) *ListNode {
	set := make(map[*ListNode]struct{})

	for tmp := headA; tmp != nil; tmp = tmp.Next {
		set[tmp] = struct{}{}
	}

	for tmp := headB; tmp != nil; tmp = tmp.Next {
		if _, ok := set[tmp]; ok {
			return tmp
		}
	}

	return nil
}
```

时间复杂度 `O(m + n)`，空间复杂度 `O(m)` 或 `O(n)`。

### 方法三：长度差法

先分别算两条链表的长度 `lenA` 和 `lenB`，算差值 `diff = abs(lenA - lenB)`，让较长链表的指针先走 `diff` 步，之后距离终点一样长，同步走第一次相遇就是交点。

```go
func getIntersectionNode(headA, headB *ListNode) *ListNode {
	lenA, lenB := 0, 0
	for tmp := headA; tmp != nil; tmp = tmp.Next {
		lenA++
	}
	for tmp := headB; tmp != nil; tmp = tmp.Next {
		lenB++
	}

	// pa 指向长链表，pb 指向短链表
	pa, pb := headA, headB
	if lenB > lenA {
		pa, pb = headB, headA
	}

	diff := lenA - lenB
	if lenB > lenA {
		diff = lenB - lenA
	}
	for i := 0; i < diff; i++ {
		pa = pa.Next
	}

	for pa != pb {
		pa = pa.Next
		pb = pb.Next
	}

	return pa
}
```

时间复杂度 `O(m + n)`，空间复杂度 `O(1)`。

### 三种方法对比

| 方法 | 时间复杂度 | 空间复杂度 | 特点 |
| --- | --- | --- | --- |
| 双指针法 | `O(m+n)` | `O(1)` | 代码最简洁 |
| 哈希集合法 | `O(m+n)` | `O(m)` 或 `O(n)` | 最直观，容易想到 |
| 长度差法 | `O(m+n)` | `O(1)` | 思路清晰，容易理解 |

## 142. 环形链表 II

[142. 环形链表 II](https://leetcode.cn/problems/linked-list-cycle-ii/description/)

给一个链表头节点 `head`，返回入环的第一个节点；无环返回 `null`。不允许修改链表，进阶要求 `O(1)` 空间。

### 方法一：快慢指针（弗洛伊德龟兔赛跑）

```go
/**
 * Definition for singly-linked list.
 * type ListNode struct {
 *     Val int
 *     Next *ListNode
 * }
 */
func detectCycle(head *ListNode) *ListNode {
	slow, fast := head, head

	// 第一阶段：判断有环并找相遇点
	for {
		if fast == nil || fast.Next == nil {
			return nil
		}
		slow = slow.Next
		fast = fast.Next.Next
		if slow == fast {
			break
		}
	}

	// 第二阶段：新指针从 head 出发，与 slow 同步走找入口
	ptr := head
	for ptr != slow {
		ptr = ptr.Next
		slow = slow.Next
	}

	return ptr
}
```

分两步：

1. `slow` 每次走 1 步，`fast` 每次走 2 步。无环时 `fast` 会走到 `nil`；有环时 `fast` 迟早在环内追上 `slow`。
2. 相遇后，放一个 `ptr` 从 `head` 出发，`slow` 留在相遇点，两个指针都每次走 1 步，再次相遇就是环入口。

**数学推导：**

设头节点到环入口距离为 `x`，环周长为 `C`，入口到相遇点距离为 `k`。

第一次相遇时，假设 `slow` 走了 `s` 步，那么 `fast` 走了 `2s` 步。

`fast` 比 `slow` 多走的路程 `2s - s = s`，一定是环周长的整数倍（在环里套了 `n` 圈），所以 `s = nC`。

又因为 `s = x + k`，所以 `x + k = nC`，变形得到 `x = nC - k`。

从相遇点走 `nC - k` 步，绕圈不影响位置，等价于从相遇点走 `C - k` 步，而 `C - k` 正好是从相遇点走回环入口的距离。

因此一个从 `head` 走 `x` 步，另一个从相遇点走 `C - k` 步，正好在环入口相遇。

### 方法二：哈希集合法

遍历链表，每过一个节点查是否已在集合里。第一个重复出现的节点就是环入口；走到 `nil` 就无环。

```go
func detectCycle(head *ListNode) *ListNode {
	set := make(map[*ListNode]struct{})

	for tmp := head; tmp != nil; tmp = tmp.Next {
		if _, ok := set[tmp]; ok {
			return tmp
		}
		set[tmp] = struct{}{}
	}

	return nil
}
```

### 两种方法对比

| 方法 | 时间复杂度 | 空间复杂度 | 特点 |
| --- | --- | --- | --- |
| 快慢指针法 | `O(n)` | `O(1)` | 空间最优，面试常考 |
| 哈希集合法 | `O(n)` | `O(n)` | 直观，无需推导 |
