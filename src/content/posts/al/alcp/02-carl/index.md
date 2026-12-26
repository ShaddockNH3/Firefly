---
title: 代码随想录
published: 2026-12-21
description: "C/Python 算法 · 代码随想录"
category: 算法
series: 算法
seriesOrder: 3.02
tags:
  - 算法
track: 算法学习
subject: C/Python 算法
unlisted: true
draft: false
---

## 数组

### [704. 二分查找](https://leetcode.cn/problems/binary-search/)

有点神秘，二分查找卡了半天，其复述题就不做了吧。

```c
int search(int* nums, int numsSize, int target) {
    int left=0,right=numsSize-1;
    while(left<=right){
        int mid=(left+right)/2;
        if(nums[mid]==target){
            return mid;
        }else if (nums[mid]>target){
            right=mid-1;
        }else{
            left=mid+1;
        }
    }
    return -1;
}
```

### [35. 搜索插入位置](https://leetcode.cn/problems/search-insert-position/description/)

其实，二分板子记错了，应该是小于等于，而不是小于。上面的板子也是错的，改好了。

```c
int searchInsert(int* nums, int numsSize, int target) {
    int left=0,right=numsSize-1;
    while(left<=right){
        int mid=(left+right)/2;
        if(nums[mid]==target){
            return mid;
        }else if(nums[mid]>target){
            right=mid-1;
        }else{
            left=mid+1;
        }
    }
    return left;
}
```

### [34. 在排序数组中查找元素的第一个和最后一个位置](https://leetcode.cn/problems/find-first-and-last-position-of-element-in-sorted-array/description/)

这道题更值得欣慰的是一遍写对了 malloc。

```c
/**
 * Note: The returned array must be malloced, assume caller calls free().
 */

int searchleft(int* nums, int numsSize, int target) {
    int left = 0, right = numsSize - 1;
    while (left <= right) {
        int mid = (left + right) / 2;
        if (nums[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    if (left < 0 || left >= numsSize || nums[left] != target) {
        return -1;
    }
    return left;
}

int searchright(int* nums, int numsSize, int target) {
    int left = 0, right = numsSize - 1;
    while (left <= right) {
        int mid = (left + right) / 2;
        if (nums[mid] <= target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    if (right < 0 || right >= numsSize || nums[right] != target) {
        return -1;
    }
    return right;
}

int* searchRange(int* nums, int numsSize, int target, int* returnSize) {
    *returnSize = 2;
    int* res = (int*)malloc(sizeof(int) * 2);
    int left = searchleft(nums, numsSize, target);
    if (left == -1) {
        res[0] = -1;
        res[1] = -1;
        return res;
    }
    int right = searchright(nums, numsSize, target);
    res[0] = left;
    res[1] = right;
    return res;
}

```

### [69. x 的平方根 ](https://leetcode.cn/problems/sqrtx/description/)

肯定有更好的解法，但是能过就无所谓了。

注意数据范围。

```c
int mySqrt(int x) {
    if (x == 0) {
        return 0;
    } else if (x == 1) {
        return 1;
    }
    for (double i = 1; i <= x / 2; i++) {
        if (i * i <= x && (i + 1) * (i + 1) > x) {
            return i;
        }
    }
    return 0;
}
```

### [367. 有效的完全平方数](https://leetcode.cn/problems/valid-perfect-square/description/)

```c
bool isPerfectSquare(int num) {
    if(num==1){
        return 1;
    }else if(num==2){
        return 0;
    }

    for(double i=1;i<=num/2;i++){
        if(i*i==num){
            return 1;
        }else if(i*i<num&&(i+1)*(i+1)>num){
            return 0;
        }
    }
    return 0;
}
```

### [27. 移除元素](https://leetcode.cn/problems/remove-element/description/)

```c
int removeElement(int* nums, int numsSize, int val) {
    int left=0,right=0;
    int cnt=0;
    while(right<numsSize){
        nums[left]=nums[right];
        if(nums[left]!=val){
            left+=1;
        }
        right+=1;
    }
    return numsSize-(right-left);
}
```

### [26.删除排序数组中的重复项](https://leetcode.cn/problems/remove-duplicates-from-sorted-array/)

```c

```

### [844. 比较含退格的字符串](https://leetcode.cn/problems/backspace-string-compare/description/)

```c

```

### [977.有序数组的平方](https://programmercarl.com/algo/array/0977-squares-of-a-sorted-array.html)

主要是 malloc 相关的东西，如何 malloc 一个数组？学一下。

`int *res=(int *)malloc(numsSize*sizeof(int))`

```c
/**
 * Note: The returned array must be malloced, assume caller calls free().
 */

int abs(int a) { return a > 0 ? a : -a; }

int* sortedSquares(int* nums, int numsSize, int* returnSize) {
    int left = 0, right = numsSize - 1;
    *returnSize = numsSize;
    int* res = (int*)malloc(numsSize * sizeof(int));

    int k = numsSize - 1;
    while (left <= right) {
        if (abs(nums[left]) > abs(nums[right])) {
            res[k--] = nums[left] * nums[left];
            left++;
        } else {
            res[k--] = nums[right] * nums[right];
            right--;
        }
    }
    
    return res;
}
```

### [209. 长度最小的子数组](https://leetcode.cn/problems/minimum-size-subarray-sum/description/)

```c

```

## 链表

### [203.移除链表元素](https://leetcode.cn/problems/remove-linked-list-elements/description/)

不难，但是我 debug D 了好一会儿啊，尤其是边界条件，主要是下面加的这两行。

所以，最重要的问题就是边界。

还有一个问题就是 dummyHead 的写法，其实就是 malloc 不会写，不然我也不会用下面这个写法。

得学一下 malloc 怎么用。

```c
/**
 * Definition for singly-linked list.
 * struct ListNode {
 *     int val;
 *     struct ListNode *next;
 * };
 */
struct ListNode* removeElements(struct ListNode* head, int val) {
    // Debug
    if(head==NULL){
        return head;
    }

    struct ListNode* curr=head;
    while(curr!=NULL&&curr->val==val){
        curr=curr->next;
    }
    head=curr;
    // Debug
    if(curr==NULL){
        return head;
    }

    struct ListNode* pre=curr;
    curr=pre->next;

    while(curr!=NULL){
        if(curr->val==val){
            pre->next=curr->next;
        }else{
            pre=pre->next;
        }
        curr=pre->next;
    }

    return head;
}
```

malloc 版本，主要是注意一下 malloc 的写法，以及连续的 ListNode 那里都要加 *。

```c
/**
 * Definition for singly-linked list.
 * struct ListNode {
 *     int val;
 *     struct ListNode *next;
 * };
 */
struct ListNode* removeElements(struct ListNode* head, int val) {
    struct ListNode* dummyHead = malloc(sizeof(struct ListNode));
    dummyHead->next = head;
    struct ListNode *pre = dummyHead, *curr = dummyHead->next;
    while (pre->next != NULL) {
        if (curr->val == val) {
            pre->next = curr->next;
        } else {
            pre = pre->next;
        }
        curr = pre->next;
    }
    return dummyHead->next;
}
```

### 设计链表

没做

### [206.反转链表](https://leetcode.cn/problems/reverse-linked-list/description/)

宝刀未老。

```c
/**
 * Definition for singly-linked list.
 * struct ListNode {
 *     int val;
 *     struct ListNode *next;
 * };
 */
struct ListNode* reverseList(struct ListNode* head) {
    if (head == NULL) {
        return head;
    }

    struct ListNode* dummyHead = malloc(sizeof(struct ListNode));
    dummyHead->next = head;
    // 头插法逆序
    struct ListNode *pre = head, *curr = head->next;
    while (curr != NULL) {
        pre->next = curr->next;
        curr->next = dummyHead->next;
        dummyHead->next = curr;
        curr = pre->next;
    }
    return dummyHead->next;
}
```

### [19.删除链表的倒数第 N 个结点](https://leetcode.cn/problems/remove-nth-node-from-end-of-list/description/)

唉，2009 真题

宝刀已老，有点何意味，这道题比较轻视，所以在那里随便写，交给 Debug 兜底。

```c
/**
 * Definition for singly-linked list.
 * struct ListNode {
 *     int val;
 *     struct ListNode *next;
 * };
 */
struct ListNode* removeNthFromEnd(struct ListNode* head, int n) {
    struct ListNode* dummyHead = malloc(sizeof(struct ListNode));
    dummyHead->next = head;

    struct ListNode *pre = dummyHead, *curr = dummyHead;

    for (int i = 0; i < n && pre->next != NULL; i++) {
        pre = pre->next;
    }

    for (; pre->next != NULL;) {
        pre = pre->next;
        curr = curr->next;
    }

    if (curr->next != NULL) {
        curr->next = curr->next->next;
    }

    return dummyHead->next;
}
```

### [面试题 02.07. 链表相交](https://leetcode.cn/problems/intersection-of-two-linked-lists-lcci/description/)

12 年还是几几年真题来着。

```c
/**
 * Definition for singly-linked list.
 * struct ListNode {
 *     int val;
 *     struct ListNode *next;
 * };
 */
struct ListNode* getIntersectionNode(struct ListNode* headA,
                                     struct ListNode* headB) {
    struct ListNode *currA = headA, *currB = headB;
    int lenA = 0, lenB = 0;

    while (currA != NULL) {
        currA=currA->next;
        lenA += 1;
    }
    while (currB != NULL) {
        currB=currB->next;
        lenB += 1;
    }

    if (lenA > lenB) {
        for (int i = 0; i < lenA - lenB; i++) {
            headA = headA->next;
        }
    } else {
        for (int i = 0; i < lenB - lenA; i++) {
            headB = headB->next;
        }
    }

    for (; headA != NULL;) {
        if (headA == headB) {
            return headA;
        }
        headA = headA->next;
        headB = headB->next;
    }

    return NULL;
}
```

### [142. 环形链表 II](https://leetcode.cn/problems/linked-list-cycle-ii/description/)

注意边界情况。

```c
/**
 * Definition for singly-linked list.
 * struct ListNode {
 *     int val;
 *     struct ListNode *next;
 * };
 */
struct ListNode* detectCycle(struct ListNode* head) {
    if(head==NULL){
        return head;
    }

    struct ListNode *fast = head, *slow = head;
    while(slow->next!=NULL){
        slow=slow->next;
        if(fast!=NULL&&fast->next!=NULL){
            fast=fast->next->next;
        }else{
            return NULL;
        }
        if(slow==fast){
            slow=head;
            while(slow!=fast){
                slow=slow->next;
                fast=fast->next;
            }
            return slow;
        }
    }
    return NULL;
}
```

## 二叉树

### [144. 二叉树的前序遍历](https://leetcode.cn/problems/binary-tree-preorder-traversal/description/)

用纯 C 写太神秘了啊，我觉得板子还是得好好背背。

```c
/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     struct TreeNode *left;
 *     struct TreeNode *right;
 * };
 */
/**
 * Note: The returned array must be malloced, assume caller calls free().
 */

void preorder(struct TreeNode* root, int* res, int* cnt) {
    if (root == NULL) {
        return;
    }
    res[(*cnt)++] = root->val;
    preorder(root->left, res, cnt);
    preorder(root->right, res, cnt);
}

int* preorderTraversal(struct TreeNode* root, int* returnSize) {
    int* res = (int*)malloc(sizeof(int) * 100);
    int cnt = 0;
    preorder(root, res, &cnt);
    *returnSize = cnt;
    return res;
}
```

### [145. 二叉树的后序遍历](https://leetcode.cn/problems/binary-tree-postorder-traversal/description/)

依旧板子要打熟，创建数组依旧不会写，以及指针到处变来变去。

```c
/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     struct TreeNode *left;
 *     struct TreeNode *right;
 * };
 */
/**
 * Note: The returned array must be malloced, assume caller calls free().
 */

void postorder(struct TreeNode* root, int* res, int* cnt) {
    if (root == NULL) {
        return;
    }
    postorder(root->left, res, cnt);
    postorder(root->right, res, cnt);
    res[(*cnt)++] = root->val;
}

int* postorderTraversal(struct TreeNode* root, int* returnSize) {
    int* res = (int*)malloc(sizeof(int) * 100);
    int cnt = 0;
    postorder(root, res, &cnt);
    *returnSize = cnt;
    return res;
}
```

### [94. 二叉树的中序遍历](https://leetcode.cn/problems/binary-tree-inorder-traversal/description/)

```c
/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     struct TreeNode *left;
 *     struct TreeNode *right;
 * };
 */
/**
 * Note: The returned array must be malloced, assume caller calls free().
 */
void inorder(struct TreeNode* root, int* res, int* cnt) {
    if (root == NULL) {
        return;
    }
    inorder(root->left, res, cnt);
    res[(*cnt)++] = root->val;
    inorder(root->right, res, cnt);
}

int* inorderTraversal(struct TreeNode* root, int* returnSize) {
    int* res = (int*)malloc(sizeof(int) * 100);
    int cnt = 0;
    inorder(root, res, &cnt);
    *returnSize = cnt;
    return res;
}
```

迭代没必要写。

### 层次遍历先跳了（因为 malloc 板子不好打）

### [226. 翻转二叉树](https://leetcode.cn/problems/invert-binary-tree/description/)

采用先序遍历的思想，左右交换。

```c
/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     struct TreeNode *left;
 *     struct TreeNode *right;
 * };
 */

void preorder(struct TreeNode* root) {
    if (root == NULL) {
        return;
    }

    struct TreeNode* tmp = root->left;
    root->left = root->right;
    root->right = tmp;

    preorder(root->left);
    preorder(root->right);
}

struct TreeNode* invertTree(struct TreeNode* root) {
    if (root == NULL) {
        return root;
    }
    preorder(root);
    return root;
}
```

### [101. 对称二叉树](https://leetcode.cn/problems/symmetric-tree/description/)

走捷径是要付出代价的。

在 LeetCode 判题的时候，系统会把很多个测试用例放在同一个程序进程里连续运行，而全局变量 flag 只会在程序最开始的时候初始化一次（设为 1），之后就一直保留着上次运行完的值，不会自动重置。

具体的“翻车现场”是这样的：

1. 假设前一个测试用例是一棵不对称的树，程序运行完之后，全局变量 flag 就被改成了 0。
2. 紧接着，系统跑到了下一个测试用例 [1]（只有一个根节点，左右子树都是 NULL，按理说应该返回 1）。
3. isSymmetric 函数调用 preorder(root->left, root->right)，也就是 preorder(NULL, NULL)，满足第一个 if 条件直接 return 了，压根没动 flag。
4. 最后 return flag; 返回的，其实还是上一个测试用例留下的 0，于是就报错啦！(>_<)

所以，直接在 main 开始的时候重置即可。

```c
/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     struct TreeNode *left;
 *     struct TreeNode *right;
 * };
 */

int flag = 1;

void preorder(struct TreeNode* root1, struct TreeNode* root2) {
    if (root1 == NULL && root2 == NULL) {
        return;
    }
    if (root1 == NULL || root2 == NULL) {
        flag = 0;
        return;
    }

    if (root1->val != root2->val) {
        flag = 0;
        return;
    }

    preorder(root1->left, root2->right);
    preorder(root1->right, root2->left);
}

bool isSymmetric(struct TreeNode* root) {
    flag = 1;
    if (root == NULL) {
        return 1;
    }
    preorder(root->left, root->right);
    return flag;
}
```

### [104. 二叉树的最大深度](https://leetcode.cn/problems/maximum-depth-of-binary-tree/description/)

这道题傻逼了，终止条件写成 root->left==NULL 了。

```c
/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     struct TreeNode *left;
 *     struct TreeNode *right;
 * };
 */

int max(int a, int b) { return a > b ? a : b; }

int max_depth = 1;

void preorder(struct TreeNode* root, int depth) {
    if (root == NULL) {
        return;
    }
    max_depth = max(max_depth, depth);
    preorder(root->left, depth + 1);
    preorder(root->right, depth + 1);
}

int maxDepth(struct TreeNode* root) {
    if (root == NULL) {
        return 0;
    }
    max_depth = 1;
    preorder(root, 1);
    return max_depth;
}
```

### [111. 二叉树的最小深度](https://leetcode.cn/problems/minimum-depth-of-binary-tree/description/)

这道题思路进死胡同了，原本我的想法是改改上道题的代码，加一个限制，但是怎么做都做不出来。

得是叶节点，有些结点只有左孩子或者只有右孩子。

思路对了一遍就过了。

```c
/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     struct TreeNode *left;
 *     struct TreeNode *right;
 * };
 */

int min(int a,int b){
    return a<b?a:b;
}

int min_depth=10001;

void preorder(struct TreeNode* root,int depth){
    if(root==NULL){
        return;
    }
    if(root->left==NULL&&root->right==NULL){
        min_depth=min(min_depth,depth);
    }
    preorder(root->left,depth+1);
    preorder(root->right,depth+1);
}

int minDepth(struct TreeNode* root) {
    if(root==NULL){
        return 0;
    }
    min_depth=10001;
    preorder(root,1);
    return min_depth;
}
```

### [222. 完全二叉树的节点个数](https://leetcode.cn/problems/count-complete-tree-nodes/description/)

朴素解法，但是有更好的做法（这个做法力扣也不给我过就是了）。

```c
/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     struct TreeNode *left;
 *     struct TreeNode *right;
 * };
 */

int cnt = 0;

void preorder(struct TreeNode* root) {
    if (root == NULL) {
        return;
    }
    cnt += 1;
    preorder(root->left);
    preorder(root->right);
}

int countNodes(struct TreeNode* root) {
    cnt = 0;
    preorder(root);
    return cnt;
}
```

### [110. 平衡二叉树](https://leetcode.cn/problems/balanced-binary-tree/description/)

这道题一开始没做出来，主要是因为我在 left 和 right 那里做文章了，殊不知 left 和 right 只是新生儿，根本没必要判断。

而是要注意我返回给父亲什么，也就是 return 那里。

```c
/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     struct TreeNode *left;
 *     struct TreeNode *right;
 * };
 */

int abs(int x) {
    if (x < 0) {
        return -x;
    }
    return x;
}

int max(int a, int b) { return a > b ? a : b; }

int flag = 1;

int postorder(struct TreeNode* root) {
    if (root == NULL) {
        return 0;
    }
    int left = postorder(root->left);
    int right = postorder(root->right);

    int dis = abs(left - right);

    if (dis > 1) {
        flag = 0;
    }
    return max(left, right) + 1;
}

bool isBalanced(struct TreeNode* root) {
    if (root == NULL) {
        return 1;
    }
    flag = 1;
    postorder(root);
    return flag;
}
```
