---
title: 二叉树
published: 2025-10-05
description: "遍历、对称、深度、节点数与路径，代码随想录二叉树章的 C++ 复盘（暂停于 106）"
category: 算法
series: 算法
seriesOrder: 2.05
track: 算法学习
subject: C++ 代码随想录
tags:
  - C++
  - 代码随想录
  - 算法
unlisted: true
draft: false
---

## 递归遍历

### 144. 二叉树的前序遍历

[题目链接](https://leetcode.cn/problems/binary-tree-preorder-traversal/)

```cpp
/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     TreeNode *left;
 *     TreeNode *right;
 *     TreeNode() : val(0), left(nullptr), right(nullptr) {}
 *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
 *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}
 * };
 */
class Solution {
public:
    vector<int> preorderTraversal(TreeNode* root) {
        vector<int> ans;
        preorder(root,&ans);
        return ans;
    }
    void preorder(TreeNode *root, vector<int>* ans){
        if(root==nullptr){
            return ;
        }
        ans->push_back(root->val);
        preorder(root->left,ans);
        preorder(root->right,ans);
    }
};
```

主要是 c++ 的语法

### 145. 二叉树的后序遍历

[题目链接](https://leetcode.cn/problems/binary-tree-postorder-traversal/)

```cpp
/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     TreeNode *left;
 *     TreeNode *right;
 *     TreeNode() : val(0), left(nullptr), right(nullptr) {}
 *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
 *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}
 * };
 */
class Solution {
public:
    vector<int> postorderTraversal(TreeNode* root) {
        vector<int> ans;
        postorder(root,&ans);
        return ans;
    }
    void postorder(TreeNode* root,vector<int> * ans){
        if(root==nullptr){
            return ;
        }
        postorder(root->left,ans);
        postorder(root->right,ans);
        ans->push_back(root->val);
    }
};
```

### 94. 二叉树的中序遍历

[题目链接](https://leetcode.cn/problems/binary-tree-inorder-traversal/)

```cpp
/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     TreeNode *left;
 *     TreeNode *right;
 *     TreeNode() : val(0), left(nullptr), right(nullptr) {}
 *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
 *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}
 * };
 */
class Solution {
public:
    vector<int> inorderTraversal(TreeNode* root) {
        vector<int> ans;
        inorder(root,&ans);
        return ans;
    }
    void inorder(TreeNode* root,vector<int>* ans){
        if (root==nullptr){
            return ;
        }
        inorder(root->left,ans);
        ans->push_back(root->val);
        inorder(root->right,ans);
    }
};
```

## 迭代遍历

### 144. 二叉树的前序遍历（迭代）

[题目链接](https://leetcode.cn/problems/binary-tree-preorder-traversal/)

```cpp
/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     TreeNode *left;
 *     TreeNode *right;
 *     TreeNode() : val(0), left(nullptr), right(nullptr) {}
 *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
 *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}
 * };
 */
class Solution {
public:
    vector<int> preorderTraversal(TreeNode* root) {
        if(root==nullptr){
            return vector<int>{};
        }

        vector<int> ans;
        stack<TreeNode*> s;
        s.push(root);

        for(;!s.empty();){
            TreeNode* curr=s.top();
            ans.push_back(curr->val);

            s.pop();

            if(curr->right!=nullptr){
                s.push(curr->right);
            }
            if(curr->left!=nullptr){
                s.push(curr->left);
            }
        }

        return ans;
    }
};
```

些许风霜（）

### 145. 二叉树的后序遍历（迭代）

[题目链接](https://leetcode.cn/problems/binary-tree-postorder-traversal/)

```cpp
/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     TreeNode *left;
 *     TreeNode *right;
 *     TreeNode() : val(0), left(nullptr), right(nullptr) {}
 *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
 *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}
 * };
 */
class Solution {
public:
    vector<int> postorderTraversal(TreeNode* root) {
        if(root==nullptr){
            return vector<int>{};
        }

        stack<TreeNode*> s;
        vector<int> ans;
        s.push(root);

        for(;!s.empty();){
            TreeNode *curr=s.top();
            ans.push_back(curr->val);
            s.pop();

            if(curr->left!=nullptr){
                s.push(curr->left);
            }
            if(curr->right!=nullptr){
                s.push(curr->right);
            }
        }

        reverse(ans.begin(),ans.end());
        return ans;
    }
};
```

## 层序遍历

### 102. 二叉树的层序遍历

[题目链接](https://leetcode.cn/problems/binary-tree-level-order-traversal/)

```cpp
/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     TreeNode *left;
 *     TreeNode *right;
 *     TreeNode() : val(0), left(nullptr), right(nullptr) {}
 *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
 *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}
 * };
 */
class Solution {
public:
    vector<vector<int>> levelOrder(TreeNode* root) {
        if(root==nullptr){
            return {};
        }
        vector<vector<int>> ans;
        queue<TreeNode*> q;
        q.push(root);

        for(;!q.empty();){
            int curr_length=q.size();
            vector<int> curr_ans;

            for(;curr_length-->0;){
                TreeNode *curr=q.front();
                curr_ans.push_back(curr->val);
                q.pop();

                if(curr->left!=nullptr){
                    q.push(curr->left);
                }
                if(curr->right!=nullptr){
                    q.push(curr->right);
                }
            }
            ans.push_back(curr_ans);
        }
        return ans;
    }
};
```

模板，主要问题就是一直忘记判断当 root==nullptr 的时候。

### 107. 二叉树的层序遍历 II

[题目链接](https://leetcode.cn/problems/binary-tree-level-order-traversal-ii/)

```cpp
/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     TreeNode *left;
 *     TreeNode *right;
 *     TreeNode() : val(0), left(nullptr), right(nullptr) {}
 *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
 *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}
 * };
 */
class Solution {
public:
    vector<vector<int>> levelOrderBottom(TreeNode* root) {
        auto ans=levelOrder(root);
        reverse(ans.begin(),ans.end());
        return ans;
    }
    vector<vector<int>> levelOrder(TreeNode* root) {
        if(root==nullptr){
            return {};
        }
        vector<vector<int>> ans;
        queue<TreeNode*> q;
        q.push(root);

        for(;!q.empty();){
            int curr_length=q.size();
            vector<int> curr_ans;

            for(;curr_length-->0;){
                TreeNode *curr=q.front();
                curr_ans.push_back(curr->val);
                q.pop();

                if(curr->left!=nullptr){
                    q.push(curr->left);
                }
                if(curr->right!=nullptr){
                    q.push(curr->right);
                }
            }
            ans.push_back(curr_ans);
        }
        return ans;
    }
};
```

### 199. 二叉树的右视图

[题目链接](https://leetcode.cn/problems/binary-tree-right-side-view/)

```cpp
/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     TreeNode *left;
 *     TreeNode *right;
 *     TreeNode() : val(0), left(nullptr), right(nullptr) {}
 *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
 *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}
 * };
 */
class Solution {
public:
    vector<int> rightSideView(TreeNode* root) {
        auto ansall=levelOrder(root);
        vector<int> ans;
        for(int i=0;i<ansall.size();i++){
            ans.push_back(ansall[i][ansall[i].size()-1]);
        }
        return ans;
    }
    vector<vector<int>> levelOrder(TreeNode* root) {
        if(root==nullptr){
            return {};
        }
        vector<vector<int>> ans;
        queue<TreeNode*> q;
        q.push(root);

        for(;!q.empty();){
            int curr_length=q.size();
            vector<int> curr_ans;

            for(;curr_length-->0;){
                TreeNode *curr=q.front();
                curr_ans.push_back(curr->val);
                q.pop();

                if(curr->left!=nullptr){
                    q.push(curr->left);
                }
                if(curr->right!=nullptr){
                    q.push(curr->right);
                }
            }
            ans.push_back(curr_ans);
        }
        return ans;
    }
};
```

### 637. 二叉树的层平均值

[题目链接](https://leetcode.cn/problems/average-of-levels-in-binary-tree/)

```cpp
/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     TreeNode *left;
 *     TreeNode *right;
 *     TreeNode() : val(0), left(nullptr), right(nullptr) {}
 *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
 *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}
 * };
 */
class Solution {
public:
    vector<double> averageOfLevels(TreeNode* root) {
        auto ansall=levelOrder(root);
        vector<double> ans;
        for(int i=0;i<ansall.size();i++){
            double sum=0;
            for(int j=0;j<ansall[i].size();j++){
                sum+=ansall[i][j];
            }
            sum/=ansall[i].size();
            ans.push_back(sum);
        }
        return ans;
    }
    vector<vector<double>> levelOrder(TreeNode* root) {
        if(root==nullptr){
            return {};
        }
        vector<vector<double>> ans;
        queue<TreeNode*> q;
        q.push(root);

        for(;!q.empty();){
            int curr_length=q.size();
            vector<double> curr_ans;

            for(;curr_length-->0;){
                TreeNode *curr=q.front();
                curr_ans.push_back(double(curr->val));
                q.pop();

                if(curr->left!=nullptr){
                    q.push(curr->left);
                }
                if(curr->right!=nullptr){
                    q.push(curr->right);
                }
            }
            ans.push_back(curr_ans);
        }
        return ans;
    }
};
```

### 429. N 叉树的层序遍历

[题目链接](https://leetcode.cn/problems/n-ary-tree-level-order-traversal/)

```cpp
/*
// Definition for a Node.
class Node {
public:
    int val;
    vector<Node*> children;

    Node() {}

    Node(int _val) {
        val = _val;
    }

    Node(int _val, vector<Node*> _children) {
        val = _val;
        children = _children;
    }
};
*/

class Solution {
public:
    vector<vector<int>> levelOrder(Node* root) {
        if(root==nullptr){
            return {};
        }
        vector<vector<int>> ans;
        queue<Node*> q;
        q.push(root);

        for(;!q.empty();){
            int curr_length=q.size();
            vector<int> curr_ans;

            for(;curr_length-->0;){
                Node *curr=q.front();
                curr_ans.push_back(curr->val);
                q.pop();

                for(int i=0;i<curr->children.size();i++){
                    q.push(curr->children[i]);
                }
            }
            ans.push_back(curr_ans);
        }
        return ans;
    }
};
```

### 515. 在每个树行中找最大值

[题目链接](https://leetcode.cn/problems/find-largest-value-in-each-tree-row/)

```cpp
/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     TreeNode *left;
 *     TreeNode *right;
 *     TreeNode() : val(0), left(nullptr), right(nullptr) {}
 *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
 *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}
 * };
 */
class Solution {
public:
    vector<int> largestValues(TreeNode* root) {
        auto allans=levelOrder(root);
        vector<int> ans;

        for(int i=0;i<allans.size();i++){
            int maxnum=allans[i][0];
            for(int j=1;j<allans[i].size();j++){
                maxnum=max(maxnum,allans[i][j]);
            }
            ans.push_back(maxnum);
        }

        return ans;
    }

    vector<vector<int>> levelOrder(TreeNode* root) {
        if(root==nullptr){
            return {};
        }
        vector<vector<int>> ans;
        queue<TreeNode*> q;
        q.push(root);

        for(;!q.empty();){
            int curr_length=q.size();
            vector<int> curr_ans;

            for(;curr_length-->0;){
                TreeNode *curr=q.front();
                curr_ans.push_back(curr->val);
                q.pop();

                if(curr->left!=nullptr){
                    q.push(curr->left);
                }
                if(curr->right!=nullptr){
                    q.push(curr->right);
                }
            }
            ans.push_back(curr_ans);
        }
        return ans;
    }
};
```

### 116. 填充每个节点的下一个右侧节点指针

[题目链接](https://leetcode.cn/problems/populating-next-right-pointers-in-each-node/)

```cpp
/*
// Definition for a Node.
class Node {
public:
    int val;
    Node* left;
    Node* right;
    Node* next;

    Node() : val(0), left(NULL), right(NULL), next(NULL) {}

    Node(int _val) : val(_val), left(NULL), right(NULL), next(NULL) {}

    Node(int _val, Node* _left, Node* _right, Node* _next)
        : val(_val), left(_left), right(_right), next(_next) {}
};
*/

class Solution {
public:
    Node* connect(Node* root) {
        if (root == nullptr) {
            return {};
        }
        queue<Node*> q;
        q.push(root);

        for (; !q.empty();) {
            int curr_length = q.size();
            Node *pre_node, *curr_node;
            for (int i = 0; i < curr_length; i++) {
                if (i == 0) {
                    pre_node = q.front();
                } else {
                    curr_node = q.front();
                    pre_node->next = curr_node;
                    pre_node = curr_node;
                }
                if (pre_node->left != nullptr) {
                    q.push(pre_node->left);
                }
                if (pre_node->right != nullptr) {
                    q.push(pre_node->right);
                }
                q.pop();
            }
        }
        return root;
    }
};
```

### 117. 填充每个节点的下一个右侧节点指针 II

[题目链接](https://leetcode.cn/problems/populating-next-right-pointers-in-each-node-ii/)

```cpp

/*
// Definition for a Node.
class Node {
public:
    int val;
    Node* left;
    Node* right;
    Node* next;

    Node() : val(0), left(NULL), right(NULL), next(NULL) {}

    Node(int _val) : val(_val), left(NULL), right(NULL), next(NULL) {}

    Node(int _val, Node* _left, Node* _right, Node* _next)
        : val(_val), left(_left), right(_right), next(_next) {}
};
*/

class Solution {
public:
    Node* connect(Node* root) {
        if (root == nullptr) {
            return {};
        }
        queue<Node*> q;
        q.push(root);

        for (; !q.empty();) {
            int curr_length = q.size();
            Node *pre_node, *curr_node;
            for (int i = 0; i < curr_length; i++) {
                if (i == 0) {
                    pre_node = q.front();
                } else {
                    curr_node = q.front();
                    pre_node->next = curr_node;
                    pre_node = curr_node;
                }
                if (pre_node->left != nullptr) {
                    q.push(pre_node->left);
                }
                if (pre_node->right != nullptr) {
                    q.push(pre_node->right);
                }
                q.pop();
            }
        }
        return root;
    }
};
```

复制粘贴的 116 的代码，很神秘

### 104. 二叉树的最大深度（层序）

[题目链接](https://leetcode.cn/problems/maximum-depth-of-binary-tree/)

```cpp
/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     TreeNode *left;
 *     TreeNode *right;
 *     TreeNode() : val(0), left(nullptr), right(nullptr) {}
 *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
 *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}
 * };
 */
class Solution {
public:
    int maxDepth(TreeNode* root) {
        auto ansall=levelOrder(root);
        return ansall.size();
    }

    vector<vector<int>> levelOrder(TreeNode* root) {
        if(root==nullptr){
            return {};
        }
        vector<vector<int>> ans;
        queue<TreeNode*> q;
        q.push(root);

        for(;!q.empty();){
            int curr_length=q.size();
            vector<int> curr_ans;

            for(;curr_length-->0;){
                TreeNode *curr=q.front();
                curr_ans.push_back(curr->val);
                q.pop();

                if(curr->left!=nullptr){
                    q.push(curr->left);
                }
                if(curr->right!=nullptr){
                    q.push(curr->right);
                }
            }
            ans.push_back(curr_ans);
        }
        return ans;
    }
};
```

### 111. 二叉树的最小深度（层序）

[题目链接](https://leetcode.cn/problems/minimum-depth-of-binary-tree/)

```cpp
/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     TreeNode *left;
 *     TreeNode *right;
 *     TreeNode() : val(0), left(nullptr), right(nullptr) {}
 *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
 *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}
 * };
 */
class Solution {
public:
    int minDepth(TreeNode* root) {
        if(root==nullptr){
            return 0;
        }

        queue<TreeNode*>q;
        q.push(root);
        int depth=0;

        for(;!q.empty();){
            int curr_length=q.size();
            depth+=1;

            for(int i=0;i<curr_length;i++){
                auto curr=q.front();
                q.pop();

                if(curr->left!=nullptr){
                    q.push(curr->left);
                }
                if(curr->right!=nullptr){
                    q.push(curr->right);
                }
                if(curr->left==nullptr&&curr->right==nullptr){
                    return depth;
                }
            }
        }
        return depth;
    }
};
```

主要是为空的时候

## 翻转、对称与深度

### 226. 翻转二叉树

[题目链接](https://leetcode.cn/problems/invert-binary-tree/)

```cpp
/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     TreeNode *left;
 *     TreeNode *right;
 *     TreeNode() : val(0), left(nullptr), right(nullptr) {}
 *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
 *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}
 * };
 */
class Solution {
public:
    TreeNode* invertTree(TreeNode* root) {
        reverseTree(root);
        return root;
    }
    void reverseTree(TreeNode *root){
        if(root==nullptr){
            return ;
        }
        swap(root->left,root->right);
        if(root->left!=nullptr){
            reverseTree(root->left);
        }
        if(root->right!=nullptr){
            reverseTree(root->right);
        }
    }
};
```

### 101. 对称二叉树

[题目链接](https://leetcode.cn/problems/symmetric-tree/)

> [!WARNING] 待复盘（原归入 `0_no_ak/`）

```cpp
/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     TreeNode *left;
 *     TreeNode *right;
 *     TreeNode() : val(0), left(nullptr), right(nullptr) {}
 *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
 *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left),
 * right(right) {}
 * };
 */
class Solution {
public:
    bool isSymmetric(TreeNode* root) {
        if (root == nullptr){
            return true;
        }
        return isMirror(root->left,root->right);
    }

    bool isMirror(TreeNode *left,TreeNode*right){
        if(left==nullptr&&right==nullptr){
            return true;
        }
        if(left==nullptr||right==nullptr||left->val!=right->val){
            return false;
        }
        return isMirror(left->left,right->right)&&isMirror(left->right,right->left);
    }
};
```

这题主要是注意，思路出来了，但是硬想着要在一个函数里实现。

但是这题背后的原理不是很懂，没想到是后序遍历，还一直想着其他的遍历，简单来说就是这题属于那种即便会做了，但是第二次做也做不出来的那种，再好好看看。

### 100. 相同的树

[题目链接](https://leetcode.cn/problems/same-tree/)

```cpp
/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     TreeNode *left;
 *     TreeNode *right;
 *     TreeNode() : val(0), left(nullptr), right(nullptr) {}
 *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
 *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}
 * };
 */
class Solution {
public:
    bool isSameTree(TreeNode* p, TreeNode* q) {
        if(p==nullptr&&q==nullptr){
            return true;
        }
        if(p==nullptr||q==nullptr||p->val!=q->val){
            return false;
        }
        return isSameTree(p->left,q->left)&&isSameTree(p->right,q->right);
    }
};
```

### 572. 另一棵树的子树

[题目链接](https://leetcode.cn/problems/subtree-of-another-tree/)

```cpp
/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     TreeNode *left;
 *     TreeNode *right;
 *     TreeNode() : val(0), left(nullptr), right(nullptr) {}
 *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
 *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}
 * };
 */
class Solution {
public:
    bool isSubtree(TreeNode* root, TreeNode* subRoot) {
        if(root==nullptr&&subRoot==nullptr){
            return true;
        }else if(root==nullptr&&subRoot!=nullptr){
            return false;
        }
        queue<TreeNode*> q;
        q.push(root);
        for(;!q.empty();){
            int curr_length=q.size();
            for(int i=0;i<curr_length;i++){
                auto curr=q.front();
                q.pop();
                if(isSameTree(curr,subRoot)){
                    return true;
                }
                if(curr->left!=nullptr){
                    q.push(curr->left);
                }
                if(curr->right!=nullptr){
                    q.push(curr->right);
                }
            }
        }
        return false;
    }
    bool isSameTree(TreeNode* p, TreeNode* q) {
        if(p==nullptr&&q==nullptr){
            return true;
        }
        if(p==nullptr||q==nullptr||p->val!=q->val){
            return false;
        }
        return isSameTree(p->left,q->left)&&isSameTree(p->right,q->right);
    }
};
```

下面是用 ai 的

```cpp
/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     TreeNode *left;
 *     TreeNode *right;
 *     TreeNode() : val(0), left(nullptr), right(nullptr) {}
 *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
 *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}
 * };
 */
class Solution {
public:
    bool isSubtree(TreeNode* root, TreeNode* subRoot) {
        // 如果 root 已经走到头了，那肯定找不到了
        if (root == nullptr) {
            return false;
        }
        // subRoot 是空树的话，定义上是任何树的子树
        if (subRoot == nullptr) {
            return true;
        }

        // --- 这就是前序遍历思想的体现 ---

        // 1. "中"：判断以当前 root 为根的树，是否和 subRoot 相同
        bool isHere = isSameTree(root, subRoot);

        // 2. "左"：如果当前不是，就去左子树里找
        bool inLeft = isSubtree(root->left, subRoot);

        // 3. "右"：如果还不是，就去右子树里找
        bool inRight = isSubtree(root->right, subRoot);

        // 只要有一个地方找到了，结果就是 true
        return isHere || inLeft || inRight;
    }

    // 您写的 isSameTree 函数非常完美，可以直接用！
    bool isSameTree(TreeNode* p, TreeNode* q) {
        if (p == nullptr && q == nullptr) {
            return true;
        }
        if (p == nullptr || q == nullptr || p->val != q->val) {
            return false;
        }
        return isSameTree(p->left, q->left) && isSameTree(p->right, q->right);
    }
};

```

### 559. N 叉树的最大深度

[题目链接](https://leetcode.cn/problems/maximum-depth-of-n-ary-tree/)

```cpp
/*
// Definition for a Node.
class Node {
public:
    int val;
    vector<Node*> children;

    Node() {}

    Node(int _val) {
        val = _val;
    }

    Node(int _val, vector<Node*> _children) {
        val = _val;
        children = _children;
    }
};
*/

class Solution {
public:
    int maxDepth(Node* root) {
        if (root==nullptr){
            return 0;
        }
        auto ansall=levelOrder(root);
        return ansall.size();
    }

    vector<vector<int>> levelOrder(Node* root) {
        if(root==nullptr){
            return {};
        }
        vector<vector<int>> ans;
        queue<Node*> q;
        q.push(root);

        for(;!q.empty();){
            int curr_length=q.size();
            vector<int> curr_ans;

            for(;curr_length-->0;){
                Node *curr=q.front();
                curr_ans.push_back(curr->val);
                q.pop();

                for(int i=0;i<curr->children.size();i++){
                    q.push(curr->children[i]);
                }
            }
            ans.push_back(curr_ans);
        }
        return ans;
    }
};
```

## 节点数、平衡与路径

### 222. 完全二叉树的节点个数

[题目链接](https://leetcode.cn/problems/count-complete-tree-nodes/)

> [!WARNING] 待复盘（原归入 `0_no_ak/`）

```cpp
/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     TreeNode *left;
 *     TreeNode *right;
 *     TreeNode() : val(0), left(nullptr), right(nullptr) {}
 *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
 *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}
 * };
 */
class Solution {
public:
    int countNodes(TreeNode* root) {
        if(root==nullptr){
            return 0;
        }
        auto depth=getNum(root);
        if(depth[0]==depth[1]){
            return pow(2,depth[0])-1;
        }else{
            return 1+countNodes(root->left)+countNodes(root->right);
        }
    }

    vector<int> getNum(TreeNode *root){
        auto curr1=root;
        auto curr2=root;

        int depthLeft=0,depthRight=0;

        for(;curr1!=nullptr;){
            curr1=curr1->left;
            depthLeft+=1;
        }

        for(;curr2!=nullptr;){
            curr2=curr2->right;
            depthRight+=1;
        }

        return vector<int>{depthLeft,depthRight};
    }
};
```

让 ai 提示加自己 debug 做出来的。

这道题一开始把逻辑混淆在一起了，没有专门分开处理深度的问题，还得再仔细研究一下。

### 110. 平衡二叉树

[题目链接](https://leetcode.cn/problems/balanced-binary-tree/)

> [!WARNING] 待复盘（原归入 `0_no_ak/`）

```cpp
/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     TreeNode *left;
 *     TreeNode *right;
 *     TreeNode() : val(0), left(nullptr), right(nullptr) {}
 *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
 *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}
 * };
 */
class Solution {
public:
    bool isBalanced(TreeNode* root) {
        return getHeight(root) == -1 ? false : true;
    }
    int getHeight(TreeNode *root){
        if(root==nullptr){
            return 0;
        }
        int leftHeight=getHeight(root->left);
        if (leftHeight==-1){
            return -1;
        }
        int rightHeight=getHeight(root->right);
        if(rightHeight==-1){
            return -1;
        }

        int result;
        if(abs(leftHeight-rightHeight)>1){
            result=-1;
        }else{
            result=1+max(leftHeight,rightHeight);
        }
        return result;
    }
};
```

思考了一下，以下比较适合我：

```cpp
/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     TreeNode *left;
 *     TreeNode *right;
 *     TreeNode() : val(0), left(nullptr), right(nullptr) {}
 *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
 *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left),
 * right(right) {}
 * };
 */
class Solution {
public:
    bool isBalanced(TreeNode* root) {
        return getHeight(root) == -1 ? false : true;
    }
    int getHeight(TreeNode* root) {
        if (root == nullptr) {
            return 0;
        }
        int leftHeight = getHeight(root->left);
        int rightHeight = getHeight(root->right);

        if (abs(leftHeight - rightHeight) > 1) {
            return -1;
        }

        return 1 + max(leftHeight, rightHeight);
    }
};
```

再敲一遍，然后发现这种解法是有问题的。

因为 0 的问题，0 代表的是空树，有一种可能会把 leftHeight 和 rightHeight 都返回警报 -1，-1-(-1)=0，从而得到一个 0 的情况。

所以应当一发现是 -1 就向上传递，所以就是原本的解法。

```cpp
/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     TreeNode *left;
 *     TreeNode *right;
 *     TreeNode() : val(0), left(nullptr), right(nullptr) {}
 *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
 *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left),
 * right(right) {}
 * };
 */
class Solution {
public:
    bool isBalanced(TreeNode* root) {
        return getNum(root) == -1 ? false : true;
    }
    int getNum(TreeNode* root) {
        if (root == nullptr) {
            return 0;
        }
        int leftHeight = getNum(root->left);
        int rightHeight = getNum(root->right);

        if (leftHeight == -1 || rightHeight == -1) {
            return -1;
        }

        if (abs(leftHeight - rightHeight) > 1) {
            return -1;
        }
        return 1 + max(leftHeight, rightHeight);
    }
};
```

### 257. 二叉树的所有路径

[题目链接](https://leetcode.cn/problems/binary-tree-paths/)

```cpp
class Solution {
public:
    vector<string> binaryTreePaths(TreeNode* root) {
        vector<string> ans;
        if (root == nullptr) return ans;
        getPath(root, ans, "");
        return ans;
    }

    void getPath(TreeNode *root, vector<string>& path, string curr){
        if (!curr.empty()) {
            curr += "->";
        }
        curr += to_string(root->val);

        if(root->left == nullptr && root->right == nullptr){
            path.push_back(curr);
            return;
        }

        if(root->left) getPath(root->left, path, curr);
        if(root->right) getPath(root->right, path, curr);

    }
};
```

其实主要这里就是回溯，然后因为语法的问题，第一次不知道怎么用 cpp 去写

### 404. 左叶子之和

[题目链接](https://leetcode.cn/problems/sum-of-left-leaves/)

```cpp
/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     TreeNode *left;
 *     TreeNode *right;
 *     TreeNode() : val(0), left(nullptr), right(nullptr) {}
 *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
 *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left),
 * right(right) {}
 * };
 */
class Solution {
public:
    int sumOfLeftLeaves(TreeNode* root) {
        if (root == nullptr ||
            root->left == nullptr && root->right == nullptr) {
            return 0;
        }
        int sum = 0;
        getSum(root, &sum);
        return sum;
    }
    void getSum(TreeNode* root, int* sum) {
        if (root == nullptr) {
            return ;
        }
        if (root->left != nullptr) {
            if (root->left->left == nullptr && root->left->right == nullptr) {
                *sum += root->left->val;
            }
        }
        getSum(root->left,sum);
        getSum(root->right,sum);
    }
};
```

主要就是搞清楚判断条件

还是这种好用，其实我有点搞不明白怎么不引用传参去写，让 ai 写一下看看——

```cpp
/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     TreeNode *left;
 *     TreeNode *right;
 *     TreeNode() : val(0), left(nullptr), right(nullptr) {}
 *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
 *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}
 * };
 */
class Solution {
public:
    int sumOfLeftLeaves(TreeNode* root) {
        // 1. 递归的终止条件
        // 如果是空节点，那它下面肯定没有左叶子，报告 0
        if (root == nullptr) {
            return 0;
        }

        int midValue = 0; // 用来记录当前节点“亲自”发现的左叶子的值

        // 2. 判断当前节点的左孩子是不是一个叶子节点
        //    这是整个算法的核心！
        if (root->left != nullptr && root->left->left == nullptr && root->t->left->right == nullptr) {
            midValue = root->left->val;
        }

        // 3. 收集左右下属的报告，并汇总
        //    递归地去计算左子树中的左叶子之和
        int leftSum = sumOfLeftLeaves(root->left);
        //    递归地去计算右子树中的左叶子之和
        int rightSum = sumOfLeftLeaves(root->right);

        // 4. 向上级报告总结果
        //    总和 = 我亲自发现的 + 左边下属报告的 + 右边下属报告的
        return midValue + leftSum + rightSum;
    }
};

```

### 513. 找树左下角的值

[题目链接](https://leetcode.cn/problems/find-bottom-left-tree-value/)

```cpp
/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     TreeNode *left;
 *     TreeNode *right;
 *     TreeNode() : val(0), left(nullptr), right(nullptr) {}
 *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
 *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left),
 * right(right) {}
 * };
 */
class Solution {
public:
    int findBottomLeftValue(TreeNode* root) {
        queue<TreeNode*> q;
        q.push(root);
        vector<vector<int>> ans;

        for (; !q.empty();) {
            int curr_length = q.size();
            vector<int> curr_ans;

            for (int i = 0; i < curr_length; i++) {
                auto curr = q.front();
                q.pop();

                curr_ans.push_back(curr->val);

                if(curr->left!=nullptr){
                    q.push(curr->left);
                }
                if(curr->right!=nullptr){
                    q.push(curr->right);
                }
            }
            ans.push_back(curr_ans);
        }

        return ans[ans.size()-1][0];
    }
};
```

层次遍历不难。

### 112. 路径总和

[题目链接](https://leetcode.cn/problems/path-sum/)

```cpp
/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     TreeNode *left;
 *     TreeNode *right;
 *     TreeNode() : val(0), left(nullptr), right(nullptr) {}
 *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
 *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left),
 * right(right) {}
 * };
 */
class Solution {
public:
    bool hasPathSum(TreeNode* root, int targetSum) {
        if (root == nullptr) {
            return false;
        }

        int flag = 0, currsum = 0;
        getPath(root, targetSum, &flag, &currsum);
        return flag == 1 ? true : false;
    }
    void getPath(TreeNode* root, int targetSum, int* flag, int* currsum) {
        if (root == nullptr) {
            return;
        }

        *currsum += root->val;

        if (*currsum == targetSum && root->left == nullptr &&
            root->right == nullptr) {
            *flag = 1;
            return;
        }

        getPath(root->left, targetSum, flag, currsum);
        getPath(root->right, targetSum, flag, currsum);
        *currsum -= root->val;
    }
};
```

debug 了一下过的，主要是在以下问题

第一，结算时间点错误，应该是叶子节点就结算，而不是越过叶子节点之后才结算。

## 构造二叉树

### 106. 从中序与后序遍历序列构造二叉树

[题目链接](https://leetcode.cn/problems/construct-binary-tree-from-inorder-and-postorder-traversal/)

> [!NOTE] 未完成
> 原文件仅有空代码块占位，未完成。
