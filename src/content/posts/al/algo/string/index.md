---
title: 字符串
published: 2025-07-23
description: 双指针反转、三次翻转、KMP，代码随想录字符串章的 Go 实现
category: 算法
series: 算法
seriesOrder: 1.04
track: 算法学习
subject: Go 代码随想录
tags:
  - Go
  - 代码随想录
  - 算法
unlisted: true
draft: false
---

## 344. 反转字符串

[344. 反转字符串](https://leetcode.cn/problems/reverse-string/)

输入字符数组 `s`，原地反转，额外空间必须为 `O(1)`。

```go
func reverseString(s []byte) {
	left, right := 0, len(s)-1
	for left < right {
		s[left], s[right] = s[right], s[left]
		left++
		right--
	}
}
```

首尾对撞指针，每次交换 `s[left]` 和 `s[right]`，然后 `left++`、`right--` 往中间靠。

循环条件写 `left < right` 比原来的 `left <= right` 更常见一点，奇数长度时可以少一次中间元素自己跟自己交换（虽然结果一样）。

时间复杂度 `O(n)`（只走一半），空间复杂度 `O(1)`。

## 541. 反转字符串 II

[541. 反转字符串 II](https://leetcode.cn/problems/reverse-string-ii/)

个人觉得这题就是「看图写话」，按规则翻译成代码就行，重点在边界。

规则：给字符串 `s` 和整数 `k`，从开头算起每计数至 `2k` 个字符，就反转这 `2k` 个字符中的前 `k` 个。

- 剩余字符少于 `k` 个：全部反转。
- 剩余字符小于 `2k` 但大于等于 `k` 个：反转前 `k` 个，其余不动。

```go
// 翻转 byte 切片指定区间 [left, right]
func reverseString(s []byte, left int, right int) {
	for left < right {
		s[left], s[right] = s[right], s[left]
		left++
		right--
	}
}

func reverseStr(s string, k int) string {
	t := []byte(s)
	n := len(s)

	// 步长 2k，按块处理
	for i := 0; i < n; i += 2 * k {
		// 理论右边界 i+k-1，实际右边界 n-1，取较小值统一处理剩余不足 k 的情况
		right := min(i+k-1, n-1)
		reverseString(t, i, right)
	}
	return string(t)
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}
```

用 `right := min(i+k-1, n-1)` 这一行就不用写一堆 `if-else` 判断末尾剩几个字符了：

- **例子 1**：`s = "abcdefg", k = 2`
  - `i = 0`：`right = min(1, 6) = 1`，翻 `"ab"` → `"bacdefg"`
  - `i = 4`：`right = min(5, 6) = 5`，翻 `"ef"` → `"bacdfeg"`
  - `i = 8`：循环结束
- **例子 2（剩余不足 `k`）**：`s = "abcdefg", k = 4`，处理到 `i = 4` 时只剩 `"efg"`，理论右边界 `4 + 4 - 1 = 7`，`min(7, 6) = 6`，直接翻转 `[4, 6]` 把剩余全翻掉。

（原笔记里写例子 2 时顺手拿 `k = 4` 的 `i = 0` 算了一半发现对不上题目示例，所以上面把 `k = 2` 和 `k = 4, i = 4` 两种情况分开写清楚了。）

## 卡码网 54. 替换数字

[卡码网 54. 替换数字](https://kamacoder.com/problempage.php?pid=1064)

给一个包含小写字母和数字字符的字符串 `s`，字母不变，每个数字字符替换成 `"number"`。

### 思路一：`strings.Builder`（推荐）

Go 里频繁拼字符串用 `strings.Builder`，避免循环里用 `+` 产生大量临时字符串。

```go
package main

import (
	"fmt"
	"strings"
)

func solve() {
	var s string
	fmt.Scanln(&s)

	var builder strings.Builder
	// 预估容量可稍微提速，不是必须
	// builder.Grow(len(s) * 2)

	for _, char := range s {
		if char >= '0' && char <= '9' {
			builder.WriteString("number")
		} else {
			builder.WriteRune(char)
		}
	}

	fmt.Println(builder.String())
}

func main() {
	solve()
}
```

### 思路二：预留空间，从后往前填

先扫一遍统计数字个数 `cnt`，算好最终长度 `len(str) - cnt + cnt * 6`，一次分配完 `[]byte`，再从末尾往前双指针填充。

```go
package main

import (
	"fmt"
)

func solve() {
	var str string
	fmt.Scanln(&str)

	cnt := 0
	for _, c := range str {
		if c <= '9' && c >= '0' {
			cnt++
		}
	}

	ans_length := len(str) - cnt + cnt*6
	ans := make([]byte, ans_length)
	ans_i := ans_length - 1

	for str_i := len(str) - 1; str_i >= 0; str_i-- {
		char := str[str_i]
		if char <= '9' && char >= '0' {
			// 从后往前逆序写入 "number"
			ans[ans_i] = 'r'
			ans_i--
			ans[ans_i] = 'e'
			ans_i--
			ans[ans_i] = 'b'
			ans_i--
			ans[ans_i] = 'm'
			ans_i--
			ans[ans_i] = 'u'
			ans_i--
			ans[ans_i] = 'n'
			ans_i--
		} else {
			ans[ans_i] = char
			ans_i--
		}
	}

	fmt.Println(string(ans))
}

func main() {
	solve()
}
```

只需要一次内存分配。

## 151. 翻转字符串里的单词

[151. 翻转字符串里的单词](https://leetcode.cn/problems/reverse-words-in-a-string/)

逐个翻转字符串中的单词。

- 示例 1：`"the sky is blue"` → `"blue is sky the"`
- 示例 2：`" hello world! "` → `"world! hello"`（去掉首尾多余空格）
- 示例 3：`"a good example"` → `"example good a"`（中间多余空格压缩成单个）

```go
import "strings"

func reverseBytes(b []byte, left, right int) {
	for left < right {
		b[left], b[right] = b[right], b[left]
		left++
		right--
	}
}

func reverseWords(s string) string {
	// 第一步：去首尾空格
	s = strings.TrimSpace(s)
	if s == "" {
		return ""
	}
	b := []byte(s)

	// 快慢指针压缩单词间多余空格
	slow, fast := 0, 0
	for fast < len(b) {
		// 因为前面 TrimSpace 过，b[0] 不会是空格，所以 b[fast] == ' ' 时 fast-1 不会越界
		if b[fast] == ' ' && b[fast-1] == ' ' {
			fast++
			continue
		}
		b[slow] = b[fast]
		slow++
		fast++
	}
	b = b[:slow]

	// 第二步：整体翻转
	reverseBytes(b, 0, len(b)-1)

	// 第三步：按空格局部翻转每个单词
	wordStart := 0
	for i := 0; i <= len(b); i++ {
		if i == len(b) || b[i] == ' ' {
			reverseBytes(b, wordStart, i-1)
			wordStart = i + 1
		}
	}

	return string(b)
}
```

拿 `" a good example "` 走一遍三步：

1. **净化空格**：`TrimSpace` 变 `"a good example"`，再快慢指针把连续空格压成一个。
2. **整体翻转**：`"a good example"` → `"elpmaxe doog a"`（单词顺序对了，但单词本身反了）。
3. **局部翻转**：逐个把 `"elpmaxe"`、`"doog"`、`"a"` 翻回来，得到 `"example good a"`。

时间复杂度 `O(n)`。

Go 字符串不可变，`[]byte(s)` 会拷贝一份所以空间复杂度是 `O(n)`，但之后的所有操作都在这份切片上原地完成。

## 卡码网 1065. 右旋字符串

[卡码网 1065. 右旋字符串](https://kamacoder.com/problempage.php?pid=1065)

把字符串尾部 `k` 个字符移到前面。例如 `"abcdefg"` 和 `2`，输出 `"fgabcde"`。

```go
package main

import (
	"fmt"
)

func reverseString(s []byte, left int, right int) {
	for left < right {
		s[left], s[right] = s[right], s[left]
		left++
		right--
	}
}

func solve() {
	var k int
	var str string
	fmt.Scan(&k)
	fmt.Scan(&str)

	b := []byte(str)
	n := len(b)

	// k >= n 时取模
	k %= n

	// 三次翻转
	reverseString(b, 0, n-1)
	reverseString(b, 0, k-1)
	reverseString(b, k, n-1)

	fmt.Println(string(b))
}

func main() {
	solve()
}
```

以 `"abcdefg", k = 2` 为例：

1. 整体翻转 `[0, n-1]`：`"abcdefg"` → `"gfedcba"`
2. 翻转前 `k` 个 `[0, k-1]`：`"gfe"` + `"dcba"` → `"fge"` + `"dcba"`（前两位已是 `fg`）
3. 翻转剩余 `[k, n-1]`：`"fge"` + `"dcba"` → `"fge"` + `"abcde"` → 合起来 `"fgabcde"`（这里原笔记第二步写成了 `fge` + `dcba`，实际前 2 位翻转后是 `fg` + `edcba`，第三步翻转 `[2, 6]` 得到 `fgabcde`）。

原理就是两次局部翻转抵消掉不需要的整体翻转，同时把尾部搬到了前面。

时间复杂度 `O(n)`；在 `[]byte` 上原地改，额外空间 `O(1)`。

## 28. 找出字符串中第一个匹配项的下标（strStr / KMP）

[28. 找出字符串中第一个匹配项的下标](https://leetcode.cn/problems/find-the-index-of-the-first-occurrence-in-a-string/)

在 `haystack` 中找 `needle` 第一次出现的下标（从 0 开始），不存在返回 `-1`。

### 做这题踩过的坑

- 最初写的是双层循环暴力匹配，这个作为起点没问题。
- **`getNext` 里的两个坑**：
  - 用了 `make([]int, 0, n)`，结果创建的是零长度切片，直接赋值会 panic，要写 `make([]int, len(s))`。
  - 回溯写成了 `j--`，应该是 `j = next[j-1]`。
- **`strStr` 里的两个坑**：
  - 把暴力和 KMP 的循环结构混在一起了。
  - 失配时错让 `haystack` 的 `i` 跳跃，实际应该让 `needle` 的 `j` 回溯。
- **容易想歪的地方**：
  - 一度把 `next` 数组和「轴对称」联想在一起，其实不是一回事（`next` 存的是最长相等前后缀长度，不是回文）。
  - 一度对 `getNext` 从 `i = 1, j = 0` 起步、而 `strStr` 从 `i = 0, j = 0` 起步感到困惑——原因很简单：`next[0]` 恒为 `0`，不用算；匹配时得从 `haystack[0]` 开始比。

### 解法一：朴素匹配

时间复杂度 `O(m * n)`。

```go
func strStr(haystack string, needle string) int {
	if len(haystack) < len(needle) {
		return -1
	}

	for i := 0; i <= len(haystack)-len(needle); i++ {
		flag := true
		for j := 0; j < len(needle); j++ {
			if haystack[i+j] != needle[j] {
				flag = false
				break
			}
		}
		if flag {
			return i
		}
	}
	return -1
}
```

### 解法二：KMP

时间复杂度 `O(m + n)`。

```go
func getNext(s string) []int {
	next := make([]int, len(s))
	j := 0
	for i := 1; i < len(s); i++ {
		for j > 0 && s[i] != s[j] {
			j = next[j-1]
		}
		if s[i] == s[j] {
			j++
		}
		next[i] = j
	}
	return next
}

func strStr(haystack string, needle string) int {
	if len(needle) == 0 {
		return 0
	}
	next := getNext(needle)
	m, n := len(haystack), len(needle)

	j := 0
	for i := 0; i < m; i++ {
		for j > 0 && haystack[i] != needle[j] {
			j = next[j-1]
		}
		if haystack[i] == needle[j] {
			j++
		}

		if j == n {
			return i - n + 1
		}
	}
	return -1
}
```

简单来讲就是先预处理 `needle` 算出 `next` 数组（每个子串的最长相等前后缀长度），匹配时主串指针 `i` 永不后退：

- **`getNext`**：自己跟自己比。`j` 从 `0` 开始表示前缀起点，`i` 从 `1` 开始，因为 `next[0]` 永远是 `0`。
- **`strStr`**：匹配就 `i`、`j` 一起走；失配时 `i` 不动，`j` 按 `next[j-1]` 回退到一个更短的、仍有可能匹配的前缀位置再继续比。当 `j == n` 时返回 `i - n + 1`。

## 459. 重复的子字符串

[459. 重复的子字符串](https://leetcode.cn/problems/repeated-substring-pattern/)

给定非空字符串 `s`，判断能否由它的一个子串重复多次构成。

```go
func repeatedSubstringPattern(s string) bool {
	t := s + s
	t = t[1 : len(t)-1]
	return strings.Contains(t, s)
}
```

## Go `strings` 子串常用库函数

大部分子串操作都在标准库 `strings` 包里。

### 查找与判断

- `strings.Contains(s, substr)`：是否包含子串

```go
fmt.Println(strings.Contains("hello world", "world")) // true
```

- `strings.Index(s, substr)`：第一次出现的下标，找不到返回 `-1`

```go
fmt.Println(strings.Index("cat dog cat", "cat")) // 0
```

- `strings.LastIndex(s, substr)`：最后一次出现的下标，找不到返回 `-1`

```go
fmt.Println(strings.LastIndex("cat dog cat", "cat")) // 8
```

- `strings.HasPrefix(s, prefix)`：是否以 `prefix` 开头

```go
fmt.Println(strings.HasPrefix("image.png", "image")) // true
```

- `strings.HasSuffix(s, suffix)`：是否以 `suffix` 结尾

```go
fmt.Println(strings.HasSuffix("image.png", ".png")) // true
```

### 分割

- `strings.Split(s, sep)`：按分隔符拆成切片

```go
fmt.Printf("%q\n", strings.Split("a-b-c", "-")) // ["a" "b" "c"]
```

- `strings.SplitN(s, sep, n)`：最多分成 `n` 段

```go
fmt.Printf("%q\n", strings.SplitN("a-b-c-d", "-", 2)) // ["a" "b-c-d"]
```

### 替换

- `strings.Replace(s, old, new, n)`：替换前 `n` 个（`n = -1` 全部替换）

```go
fmt.Println(strings.Replace("oink oink oink", "oink", "moo", 2)) // moo moo oink
```

- `strings.ReplaceAll(s, old, new)`：全部替换，等价于 `n = -1`

```go
fmt.Println(strings.ReplaceAll("oink oink oink", "oink", "moo")) // moo moo moo
```

### 修剪

- `strings.TrimSpace(s)`：去掉首尾所有空白字符

```go
fmt.Println(strings.TrimSpace("  hello world  ")) // "hello world"
```

- `strings.TrimPrefix(s, prefix)`：以 `prefix` 开头就去掉

```go
fmt.Println(strings.TrimPrefix("IMG_cat.jpg", "IMG_")) // "cat.jpg"
```

- `strings.TrimSuffix(s, suffix)`：以 `suffix` 结尾就去掉

```go
fmt.Println(strings.TrimSuffix("cat_photo.jpg", ".jpg")) // "cat_photo"
```

### 计数

- `strings.Count(s, substr)`：统计不重叠的 `substr` 出现次数

```go
fmt.Println(strings.Count("banana", "na")) // 2
```

### `bytes` 包

`bytes` 包里有几乎一模一样的一套函数（`bytes.Contains`、`bytes.Index`、`bytes.Split` 等），区别是它操作 `[]byte`，处理大量数据或二进制数据时性能更好。
