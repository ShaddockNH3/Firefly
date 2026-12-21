---
title: 哈希表
published: 2025-07-15
description: 计数数组、集合去重、双指针降重，代码随想录哈希表章的 Go 实现
category: 算法
series: 算法
seriesOrder: 1.03
track: 算法学习
subject: Go 代码随想录
tags:
  - Go
  - 代码随想录
  - 算法
unlisted: true
draft: false
---

## 字母异位词专题

这四道题放在一起看挺顺的，套路都是计数。

两段字符串互为字母异位词（Anagram），意思就是每种字母出现的次数完全相同，只是顺序不同。例如 `"anagram"` 和 `"nagaram"`，都是 `a:3`、`g:1`、`m:1`、`n:1`、`r:1`。

所以比的就是两份「字母成分表」。

题目限定小写字母时，开一个长度为 26 的数组 `[26]int`（或切片），用 `字符 - 'a'` 直接映射到下标 `0..25`。

### 242. 有效的字母异位词

[242. 有效的字母异位词](https://leetcode.cn/problems/valid-anagram/)

判断 `t` 是否是 `s` 的字母异位词。进阶：如果包含 Unicode 字符怎么办？

```go
func isAnagram(s string, t string) bool {
	if len(s) != len(t) {
		return false
	}

	ans := make([]int, 26)

	for i := 0; i < len(s); i++ {
		ans[s[i]-'a']++
	}

	for i := 0; i < len(t); i++ {
		ans[t[i]-'a']--
	}

	for _, dig := range ans {
		if dig != 0 {
			return false
		}
	}

	return true
}
```

长度不等直接返回 `false`。

遍历 `s` 时对应位置 `+1`，遍历 `t` 时 `-1`，最后每一格都应该是 `0`。

进阶如果包含 Unicode（中文、emoji 等），`[26]int` 就不够用了，换成 `map[rune]int` 即可，逻辑不变。

### 383. 赎金信

[383. 赎金信](https://leetcode.cn/problems/ransom-note/)

判断 `ransomNote` 能不能由 `magazine` 里的字符构成。

```go
func canConstruct(ransomNote string, magazine string) bool {
	if len(ransomNote) > len(magazine) {
		return false
	}

	ans := make([]int, 26)
	// 先把需要的字符记成负数
	for i := 0; i < len(ransomNote); i++ {
		index := ransomNote[i] - 'a'
		ans[index]--
	}

	// 再用 magazine 里的字符抵扣回来
	for j := 0; j < len(magazine); j++ {
		index := magazine[j] - 'a'
		ans[index]++
	}

	// 还有小于 0 的说明材料不够
	for _, cnt := range ans {
		if cnt < 0 {
			return false
		}
	}
	return true
}
```

和 242 的区别是不要求成分完全相等，只要 `magazine` 能覆盖 `ransomNote` 就行。

先 `ransomNote` 长度大于 `magazine` 直接判 `false`，然后先扣需求再加库存，最后检查有没有负数。

### 49. 字母异位词分组

[49. 字母异位词分组](https://leetcode.cn/problems/group-anagrams/)

把字符串数组里的字母异位词分组返回，顺序任意。

```go
func groupAnagrams(strs []string) [][]string {
	hasmap := make(map[[26]int][]string)
	for _, str := range strs {
		key := [26]int{}
		for _, c := range str {
			key[c-'a'] += 1
		}
		hasmap[key] = append(hasmap[key], str)
	}

	ans := make([][]string, 0, len(hasmap))
	for _, value := range hasmap {
		ans = append(ans, value)
	}
	return ans
}
```

Go 里固定长度数组 `[26]int` 是可比较类型，可以直接拿来做 `map` 的 key。

每个字符串算出自己的成分表，互为异位词的 key 完全一样，自动落进同一个分组里，最后把所有 value 收集出来。

### 438. 找到字符串中所有字母异位词

[438. 找到字符串中所有字母异位词](https://leetcode.cn/problems/find-all-anagrams-in-a-string/)

给定 `s` 和 `p`，找出 `s` 中所有 `p` 的异位词子串的起始索引。

```go
func findAnagrams(s string, p string) []int {
	if len(s) < len(p) {
		return []int{}
	}

	ans := []int{}
	var array_p, array_s [26]int

	// 初始化第一个窗口
	for i := 0; i < len(p); i++ {
		array_p[p[i]-'a']++
		array_s[s[i]-'a']++
	}

	if array_s == array_p {
		ans = append(ans, 0)
	}

	// 固定长度滑动窗口，进加出减
	for i := len(p); i < len(s); i++ {
		array_s[s[i]-'a']++
		array_s[s[i-len(p)]-'a']--

		if array_s == array_p {
			ans = append(ans, i-len(p)+1)
		}
	}

	return ans
}
```

计数加定长滑动窗口。

每向右滑一格，只把新进来的字符 `+1`、滑出去的字符 `-1`，不用每次重扫整个窗口。

Go 里两个 `[26]int` 可以直接用 `==` 比较。

## 数组交集专题

349 和 350 长得很像，区别在于：

- **349**：只问「有没有」，结果去重，用集合（`Set`）。
- **350**：要算「有几个」，数量取两个数组中较小的那个，用频率计数。

### 349. 两个数组的交集

[349. 两个数组的交集](https://leetcode.cn/problems/intersection-of-two-arrays/)

返回两个数组的交集，结果中的元素必须唯一，不考虑顺序。

```go
func intersection(nums1 []int, nums2 []int) []int {
	set := make(map[int]struct{})
	for _, num := range nums1 {
		set[num] = struct{}{}
	}

	result_set := make(map[int]struct{})
	for _, num := range nums2 {
		if _, ok := set[num]; ok {
			result_set[num] = struct{}{}
		}
	}

	ans := make([]int, 0, len(result_set))
	for num := range result_set {
		ans = append(ans, num)
	}

	return ans
}
```

Go 里习惯用 `map[int]struct{}` 充当集合，`struct{}` 不占额外内存。

这里放第二个 `result_set` 是为了防止 `nums2` 自身有重复元素（例如 `nums1 = [2], nums2 = [2, 2]`），最后把 key 拿出来返回。

### 350. 两个数组的交集 II

[350. 两个数组的交集 II](https://leetcode.cn/problems/intersection-of-two-arrays-ii/)

返回交集，每个元素出现次数与在两个数组中都出现的次数一致（不一致时取较小值）。

```go
func intersect(nums1 []int, nums2 []int) []int {
	hasmap1 := make(map[int]int)

	for _, num := range nums1 {
		hasmap1[num] += 1
	}

	ans := []int{}

	for _, num := range nums2 {
		// 存在且数量 > 0 才算匹配一次
		if _, ok := hasmap1[num]; ok && hasmap1[num] > 0 {
			hasmap1[num] -= 1
			ans = append(ans, num)
		}
	}
	return ans
}
```

先统计 `nums1` 里的出现次数，遍历 `nums2` 时发现库存 `> 0` 就记进结果并把计数减 1。

### 进阶问题

- **数组已排序**：直接双指针同步往后扫，省掉哈希表。
- **`nums1` 比 `nums2` 小很多**：用较小的 `nums1` 建哈希表，更省内存。
- **`nums2` 存在磁盘上**：如果 `nums1` 放得下内存，就用 `nums1` 建表，分块读取 `nums2` 对比；如果 `nums1` 也放不下，先对两个文件做外部排序，再用双指针分块归并比较。

### 两题对比

| 题目 | 要求 | 数据结构 | 判断依据 |
| --- | --- | --- | --- |
| 349. 交集 | 结果唯一不重复 | `map[int]struct{}`（集合） | key 是否存在 |
| 350. 交集 II | 结果可重复，次数匹配 | `map[int]int`（频率图） | key 对应计数值是否 `> 0` |

## 202. 快乐数

[202. 快乐数](https://leetcode.cn/problems/happy-number/)

正整数反复替换为各位数字的平方和，能变成 `1` 就是快乐数；无限循环变不到 `1` 就不是。

```go
// 计算一个数的各位数字平方和
func getNext(n int) int {
	sum := 0
	for n > 0 {
		digit := n % 10
		sum += digit * digit
		n = n / 10
	}
	return sum
}

func isHappy(n int) bool {
	set := make(map[int]struct{})

	for n != 1 {
		// 重复出现说明陷入环了
		if _, ok := set[n]; ok {
			return false
		}

		set[n] = struct{}{}
		n = getNext(n)
	}

	return true
}
```

只要变换过程里某个数重复出现，后面的序列一定跟着重复，不可能到达 `1`。

用集合记历史出现过的数，时间复杂度 `O(k)`，空间复杂度 `O(k)`（`k` 是进入循环或到达 `1` 前经历的数字个数）。

另一种写法是快慢指针（思路和链表判环一样），空间复杂度 `O(1)`：

- `slow = getNext(slow)`
- `fast = getNext(getNext(fast))`
- 相遇时（`slow == fast`）判断是不是 `1` 就行。

## 1. 两数之和

[1. 两数之和](https://leetcode.cn/problems/two-sum/)

给整数数组 `nums` 和目标值 `target`，找出和为 `target` 的两个整数，返回下标。进阶要求时间复杂度小于 `O(n^2)`。

```go
func twoSum(nums []int, target int) []int {
	// key 存数值，value 存下标
	hasmap := make(map[int]int)

	for i, currentNum := range nums {
		complement := target - currentNum

		if complementIndex, ok := hasmap[complement]; ok {
			return []int{complementIndex, i}
		}

		// 没找到就把当前元素记进去，供后面的元素查找
		hasmap[currentNum] = i
	}

	return nil
}
```

暴力是双层循环 `O(n^2)`。

用哈希表边查边存，每次算 `complement = target - currentNum`，查表平均 `O(1)`，查到了直接返回 `{complementIndex, i}`，没查到再把自己存进去。

只遍历一遍，时间复杂度降到 `O(n)`，拿空间换时间。

## 454. 四数相加 II

[454. 四数相加 II](https://leetcode.cn/problems/4sum-ii/)

给四个长度都是 `n` 的整数数组 `nums1`、`nums2`、`nums3`、`nums4`，计算有多少个元组 `(i, j, k, l)` 满足 `nums1[i] + nums2[j] + nums3[k] + nums4[l] == 0`。

```go
func fourSumCount(nums1 []int, nums2 []int, nums3 []int, nums4 []int) int {
	// 记录 nums1 + nums2 的各种和及其出现次数
	mp := make(map[int]int)
	for _, num1 := range nums1 {
		for _, num2 := range nums2 {
			sum := num1 + num2
			mp[sum]++
		}
	}

	ans := 0

	// 遍历后两个数组，找相反数
	for _, num3 := range nums3 {
		for _, num4 := range nums4 {
			target := -(num3 + num4)
			if count, ok := mp[target]; ok {
				ans += count
			}
		}
	}

	return ans
}
```

（整理时调了下变量名，让 `mp` 直接存 `num1 + num2`、后面查相反数，对应 `(a + b) + (c + d) = 0`，和原写法等价。）

四层循环暴力是 `O(n^4)`，`n = 200` 就超时了。

拆成两组 `(nums1, nums2)` 和 `(nums3, nums4)`，变成两个双层循环，时间复杂度降到 `O(n^2)`。

这里要注意 `ans` 累加的是 `count`（前面那个和出现了多少次），不是 `+1`。

## 15. 三数之和

> [!NOTE] 仅保留片段
> 原文件 `3_has/6_三数之和.md` 里只有下面这段内层双指针和去重的核心循环，没有完整函数签名和说明文字。

```go
		left, right := i+1, len(nums)-1
		for left < right {
			if nums[left]+nums[right] == target {
				ans = append(ans, []int{nums[left], nums[right], nums[i]})
				for left < right && nums[left] == nums[left+1] {
					left++
				}
				for left < right && nums[right-1] == nums[right] {
					right--
				}
				left++
				right--
			} else if nums[left]+nums[right] < target {
				left++
			} else {
				right--
			}
		}
```

## 18. 四数之和

[18. 四数之和](https://leetcode.cn/problems/4sum/)

给定整数数组 `nums` 和目标值 `target`，找出所有不重复的四元组 `[nums[a], nums[b], nums[c], nums[d]]`，满足四个数之和等于 `target`。

```go
import "sort"

func fourSum(nums []int, target int) [][]int {
	ans := [][]int{}
	sort.Ints(nums)

	// 固定第一个数 nums[i]
	for i := 0; i < len(nums); i++ {
		if i > 0 && nums[i] == nums[i-1] {
			continue
		}
		// 固定第二个数 nums[j]
		for j := i + 1; j < len(nums); j++ {
			if j > i+1 && nums[j] == nums[j-1] {
				continue
			}

			left, right := j+1, len(nums)-1
			for left < right {
				// 转成 int64 防溢出
				sum := int64(nums[i]) + int64(nums[j]) + int64(nums[left]) + int64(nums[right])

				if sum == int64(target) {
					ans = append(ans, []int{nums[i], nums[j], nums[left], nums[right]})
					// 对 left 和 right 去重
					for left < right && nums[left] == nums[left+1] {
						left++
					}
					for left < right && nums[right] == nums[right-1] {
						right--
					}
					left++
					right--
				} else if sum < int64(target) {
					left++
				} else {
					right--
				}
			}
		}
	}
	return ans
}
```

### 思路与三层去重

先排序，这是双指针和去重的前提。

然后两层循环固定 `nums[i]` 和 `nums[j]`，剩下就是在 `j` 右边用双指针找和为 `target - nums[i] - nums[j]` 的两个数，整体时间复杂度 `O(n^3)`。

去重有三处，容易写错的是第二处：

- **对 `i` 去重**：`if i > 0 && nums[i] == nums[i-1]`，避免相同起点算出重复结果。
- **对 `j` 去重**：`if j > i+1 && nums[j] == nums[j-1]`。这里必须写 `j > i+1`，不能写 `j > 0`，否则 `i` 切换后如果第一个 `j` 刚好等于 `nums[i]`（例如 `[0, 0, ...]`）就会被误跳过。
- **对 `left` / `right` 去重**：找到一组答案后，先把相同的 `left` 和 `right` 跳过，最后再同时 `left++`、`right--`。

另外四个 `int` 直接相加可能溢出，所以先转成 `int64`。
