---
title: 链表
published: 2025-10-03
description: "虚拟头节点、反转、快慢指针与环入口，代码随想录链表章的 C++ 复盘"
category: 算法
series: 算法
seriesOrder: 2.02
track: 算法学习
subject: C++ 代码随想录
tags:
  - C++
  - 代码随想录
  - 算法
unlisted: true
draft: false
---

## 203. 移除链表元素

[题目链接](https://leetcode.cn/problems/remove-linked-list-elements/)

```cpp
/**
 * Definition for singly-linked list.
 * struct ListNode {
 *     int val;
 *     ListNode *next;
 *     ListNode() : val(0), next(nullptr) {}
 *     ListNode(int x) : val(x), next(nullptr) {}
 *     ListNode(int x, ListNode *next) : val(x), next(next) {}
 * };
 */
class Solution {
public:
    ListNode* removeElements(ListNode* head, int val) {
        ListNode* dummyHead = new ListNode(0, head);
        ListNode* curr = dummyHead;

        for (; curr->next != nullptr;) {
            if (curr->next->val == val) {
                curr->next = curr->next->next;
            }else{
                curr = curr->next;
            }
        }

        return dummyHead->next;
    }
};
```

需要注意几个地方

第一，c++ 的语法问题，是->

第二，转移条件的判断错误

## 206. 反转链表

[题目链接](https://leetcode.cn/problems/reverse-linked-list/)

```cpp
/**
 * Definition for singly-linked list.
 * struct ListNode {
 *     int val;
 *     ListNode *next;
 *     ListNode() : val(0), next(nullptr) {}
 *     ListNode(int x) : val(x), next(nullptr) {}
 *     ListNode(int x, ListNode *next) : val(x), next(next) {}
 * };
 */
class Solution {
public:
    ListNode* reverseList(ListNode* head) {
        if (head == nullptr || head->next == nullptr) {
            return head;
        }
        ListNode* pred = head;
        ListNode* curr = pred->next;
        ListNode* future=curr->next;

        for (; curr != nullptr;) {
            future=curr->next;
            curr->next = pred;

            if (pred==head){
                pred->next=nullptr;
            }

            pred = curr;
            curr = future;
        }
        return pred;
    }
};
```

主要是两点，第一点就是搞清楚方向，第二点就是 pred 已经换了方向，所以用 pred 永远都停不下来

## 24. 两两交换链表中的节点

[题目链接](https://leetcode.cn/problems/swap-nodes-in-pairs/)

```cpp
/**
 * Definition for singly-linked list.
 * struct ListNode {
 *     int val;
 *     ListNode *next;
 *     ListNode() : val(0), next(nullptr) {}
 *     ListNode(int x) : val(x), next(nullptr) {}
 *     ListNode(int x, ListNode *next) : val(x), next(next) {}
 * };
 */
class Solution {
public:
    ListNode* swapPairs(ListNode* head) {
        if (head == nullptr || head->next == nullptr) {
            return head;
        }

        ListNode* dummyHead = new ListNode(0, head);
        ListNode* temp = dummyHead;

        ListNode* pred = temp;
        ListNode* curr = pred->next;
        ListNode* future = curr->next;

        for (; pred->next != nullptr && pred->next->next != nullptr;) {
            curr = pred->next;
            future = curr->next;

            curr->next = future->next;
            future->next = curr;
            pred->next = future;

            pred = curr;
        }

        return dummyHead->next;
    }
};
```

这题需要注意的就是我忘了 new ListNode(0,head)，这个我写成了 new dummyHead(0,head)

## 19. 删除链表的倒数第 N 个结点

[题目链接](https://leetcode.cn/problems/remove-nth-node-from-end-of-list/)

```cpp
/**
 * Definition for singly-linked list.
 * struct ListNode {
 *     int val;
 *     ListNode *next;
 *     ListNode() : val(0), next(nullptr) {}
 *     ListNode(int x) : val(x), next(nullptr) {}
 *     ListNode(int x, ListNode *next) : val(x), next(next) {}
 * };
 */
class Solution {
public:
    ListNode* removeNthFromEnd(ListNode* head, int n) {
        ListNode *dummyHead=new ListNode(0,head);
        ListNode *temp1=dummyHead;
        ListNode *temp2=dummyHead;

        for(int i=0;i<n;i++){
            temp1=temp1->next;
        }

        for(;temp1->next!=nullptr;){
            temp1=temp1->next;
            temp2=temp2->next;
        }

        temp2->next=temp2->next->next;

        return dummyHead->next;
    }
};
```

一遍过，没什么好说的

## 面试题 02.07. 链表相交

[题目链接](https://leetcode.cn/problems/intersection-of-two-linked-lists-lcci/)

```cpp
/**
 * Definition for singly-linked list.
 * struct ListNode {
 *     int val;
 *     ListNode *next;
 *     ListNode(int x) : val(x), next(NULL) {}
 * };
 */
class Solution {
public:
    ListNode* getIntersectionNode(ListNode* headA, ListNode* headB) {
        int la = getLength(headA);
        int lb = getLength(headB);

        ListNode* dummyHeadA = new ListNode(-1, headA);
        ListNode* tempA = dummyHeadA;

        ListNode* dummyHeadB = new ListNode(-1, headB);
        ListNode* tempB = dummyHeadB;

        if (la > lb) {
            for (int i = 0; i < la - lb; i++) {
                tempA = tempA->next;
            }
        } else {
            for (int i = 0; i < lb - la; i++) {
                tempB = tempB->next;
            }
        }

        for (; tempA && tempB;) {
            if (tempA == tempB) {
                return tempA;
            }
            tempA=tempA->next;
            tempB=tempB->next;
        }

        return nullptr;
    }

    int getLength(ListNode* head) {
        ListNode* dummyHead = new ListNode(0, head);
        ListNode* temp = dummyHead;

        int length = 0;

        for (; temp->next != nullptr;) {
            length += 1;
            temp = temp->next;
        }

        return length;
    }
};
```

这题主要是两个问题，第一个是终止条件，第二个是我忘记遍历链表的时候让链表前进了。

## 142. 环形链表 II

[题目链接](https://leetcode.cn/problems/linked-list-cycle-ii/)

```cpp
/**
 * Definition for singly-linked list.
 * struct ListNode {
 *     int val;
 *     ListNode *next;
 *     ListNode(int x) : val(x), next(NULL) {}
 * };
 */
class Solution {
public:
    ListNode *detectCycle(ListNode *head) {
        if (head==nullptr&&head->next==nullptr){
            return nullptr;
        }

        ListNode *pred=head;
        ListNode *curr=head;

        for (;curr!=nullptr&&curr->next!=nullptr;){
            pred=pred->next;
            curr=curr->next->next;

            if (pred==curr){
                curr=head;
                for (;curr!=pred;){
                    pred=pred->next;
                    curr=curr->next;
                }
                return curr;
            }
        }
        return nullptr;
    }
};
```

这题就是单纯 for 的语法，还有就是——

```cpp
        if (head==nullptr||head->next==nullptr){
            return nullptr;
        }
```

这个写成&&了
