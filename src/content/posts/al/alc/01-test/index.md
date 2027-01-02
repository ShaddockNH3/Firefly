---
title: 前期刷题（存档）
published: 2026-12-21
description: "C/Python 算法 · 原 01-c-basics 与 02-carl 合并存档"
category: 算法
series: 算法
seriesOrder: 3.01
tags:
  - 算法
  - C 语言
  - 存档
track: 算法学习
subject: C/Python 算法
unlisted: true
draft: false
---

由原 `01-c-basics`（洛谷入门 / 排序 / 枚举）与 `02-carl`（代码随想录数组 / 链表 / 二叉树）合并存档；完整 600 题路线见 [前言与路线](../00-intro/)，后续刷题记录直接写在 [600 题记录](../02-600/)。

## 一、C 基础（原 01-c-basics）

### 洛谷题单 - 顺序结构

#### [B2002 Hello,World!](https://www.luogu.com.cn/problem/B2002)

```c
#include<stdio.h>

int main(){
    printf("Hello,World!");
    return 0;
}
```

#### [B2025 输出字符菱形](https://www.luogu.com.cn/problem/B2025)

```c
#include<stdio.h>

int main(){
    printf("  *\n");
    printf(" ***\n");
    printf("*****\n");
    printf(" ***\n");
    printf("  *\n");
    return 0;
}
```

#### [P1000 超级玛丽游戏](https://www.luogu.com.cn/problem/P1000)

```c
#include <stdio.h>

int main(void) {
    printf("                ********\n");
    printf("               ************\n");
    printf("               ####....#.\n");
    printf("             #..###.....##....\n");
    printf("             ###.......######              ###            ###\n");
    printf("                ...........               #...#          #...#\n");
    printf("               ##*#######                 #.#.#          #.#.#\n");
    printf("            ####*******######             #.#.#          #.#.#\n");
    printf("           ...#***.****.*###....          #...#          #...#\n");
    printf("           ....**********##.....           ###            ###\n");
    printf("           ....****    *****....\n");
    printf("             ####        ####\n");
    printf("           ######        ######\n");
    printf("##############################################################\n");
    printf("#...#......#.##...#......#.##...#......#.##------------------#\n");
    printf("###########################################------------------#\n");
    printf("#..#....#....##..#....#....##..#....#....#####################\n");
    printf("##########################################    #----------#\n");
    printf("#.....#......##.....#......##.....#......#    #----------#\n");
    printf("##########################################    #----------#\n");
    printf("#.#..#....#..##.#..#....#..##.#..#....#..#    #----------#\n");
    printf("##########################################    ############\n");
    return 0;
}
```

#### [P1001 A+B Problem](https://www.luogu.com.cn/problem/P1001)

其实就是这类题提醒我要看范围。

```c
#include<stdio.h>

int main(){
    long long a,b;scanf("%lld %lld",&a,&b);
    printf("%lld",a+b);
    return 0;
}
```

#### [B2005 字符三角形](https://www.luogu.com.cn/problem/B2005)

```c
#include<stdio.h>

int main(){
    char ch;
    scanf("%c",&ch);
    printf("  %c\n",ch);
    printf(" %c%c%c\n",ch,ch,ch);
    printf("%c%c%c%c%c\n",ch,ch,ch,ch,ch);
    return 0;
}
```

#### [P5703 苹果采购](https://www.luogu.com.cn/problem/P5703)

```c
#include<stdio.h>

void solve(){
    long long a,b;
    scanf("%lld %lld",&a,&b);
    printf("%lld",a*b);
}

int main(){
    solve();
    return 0;
}
```

#### [P5704 字母转换](https://www.luogu.com.cn/problem/P5704)

```c
#include<stdio.h>

int main(){
    char ch;
    scanf("%c",&ch);
    printf("%c",ch-32)
    return 0;
}
```

#### [P5705 数字反转](https://www.luogu.com.cn/problem/P5705)

```c
#include<stdio.h>

void solve(){
    char ch[6];
    scanf("%s",ch);

    for(int i=4;i>=0;i--){
        printf("%c",ch[i]);
    }
}

int main(){
    solve();
    return 0;
}
```

#### [P5706 再分肥宅水](https://www.luogu.com.cn/problem/P5706)

```c
#include<stdio.h>

void solve(){
    double t;int n;scanf("%lf %d",&t,&n);
    printf("%.3lf\n%d",t/n,n*2);
}

int main(){
    solve();
    return 0;
}
```

#### [P5708 三角形面积](https://www.luogu.com.cn/problem/P5708)

```c
#include<stdio.h>
#include<math.h>

void solve(){
    double x,y,z;
    scanf("%lf %lf %lf",&x,&y,&z);
    double p=(x+y+z)/2;
    printf("%.1lf",sqrt(p*(p-x)*(p-y)*(p-z)));
}

int main(){
    solve();
    return 0;
}
```

#### [P5707 上学迟到](https://www.luogu.com.cn/problem/P5707)

这个注意一下，有些东西。比如说加 0。

```c
#include<stdio.h>

void solve(){
    double s,v;scanf("%lf %lf",&s,&v);
    double m=s/v;
    if (m!=(int)m){
        m=(int)m+1; // 这一行
    }
    m+=10;

    int all=8*60-m;
    if(all<0){
        all+=24*60;
    }

    printf("%02d:%02d",all/60,all%60);
}

int main(){
    solve();
    return 0;
}
```

#### [B2029 大象喝水](https://www.luogu.com.cn/problem/B2029)

```c
#include<stdio.h>

void solve(){
    double h,r;
    scanf("%lf %lf",&h,&r);

    double all=3.14*r*r*h;

    double num=20000/all;

    if(num==(int)num){
        printf("%d",(int)num);
    }else{
        printf("%d",(int)num+1);
    }
}

int main(){
    solve();
    return 0;
}
```

#### [P1425 小鱼的游泳时间](https://www.luogu.com.cn/problem/P1425)

```c
#include<stdio.h>

void solve(){
    int a,b,c,d;
    scanf("%d %d %d %d",&a,&b,&c,&d);

    if(a>c){
        c+=24;
    }
    if(b>d){
        c-=1;
        d+=60;
    }

    printf("%d %d",c-a,d-b);
}

int main(){
    solve();
    return 0;
}
```

#### [P1421 小玉买文具](https://www.luogu.com.cn/problem/P1421)

```c
#include<stdio.h>

void solve(){
    int a,b;
    scanf("%d %d",&a,&b);

    int mon=a*10+b;
    printf("%d",mon/19);
}

int main(){
    solve();
    return 0;
}
```

#### [P3954 成绩](https://www.luogu.com.cn/problem/P3954)

```c
#include<stdio.h>

void solve(){
    int a,b,c;
    scanf("%d %d %d",&a,&b,&c);

    int sum=a*0.2+b*0.3+c*0.5;

    printf("%d",sum);
}

int main(){
    solve();
    return 0;
}
```

### 洛谷题单 - 分支结构

#### [P2433 小学数学 N 合一](https://www.luogu.com.cn/problem/P2433)

```c
#include <stdio.h>
#include <math.h>

void solve() {
    int t;
    scanf("%d", &t);
    if (t == 1) {
        printf("I love Luogu!");
    } else if (t == 2) {
        printf("%d %d", 2 + 4, 10 - 2 - 4);
    } else if (t == 3) {
        printf("%d\n%d\n%d", 14 / 4, 14 / 4 * 4, 14 % 4);
    } else if (t == 4) {
        printf("%.6g", 500.0 / 3);
    } else if (t == 5) {
        printf("%d", (260 + 220) / (12 + 20));
    } else if (t == 6) {
        printf("%.6g", sqrt(6 * 6 + 9 * 9));
    } else if (t == 7) {
        int money = 100;
        money += 10;
        printf("%d\n", money);
        money -= 20;
        printf("%d\n", money);
        money = 0;
        printf("%d", money);
    } else if (t == 8) {
        double pi = 3.141593;
        double r = 5;
        printf("%.6g\n%.6g\n%.6g", 2 * pi * r, pi * r * r, 4.0 / 3 * pi * r * r * r);
    } else if (t == 9) {
        // 倒推：(1+1)*2 -> 4，再推两次得到 22
        printf("%d", (((1 + 1) * 2 + 1) * 2 + 1) * 2);
    } else if (t == 10) {
        // 牛吃草问题：每分钟增加 7.5 份任务，原队列 15 份，10 分钟需 (15 + 75) / 10 = 9 台
        printf("%d", 9);
    } else if (t == 11) {
        printf("%.6g", 100.0 / (8 - 5));
    } else if (t == 12) {
        printf("%d\n%c", 'M' - 'A' + 1, 'A' + 18 - 1);
    } else if (t == 13) {
        double pi = 3.141593;
        double v = 4.0 / 3 * pi * (4 * 4 * 4 + 10 * 10 * 10);
        printf("%d", (int)pow(v, 1.0 / 3));
    } else if (t == 14) {
        // x * (120 - x) = 3500，解得 x = 50 或 70，取较小值
        printf("%d", 50);
    }
}

int main() {
    solve();
    return 0;
}
```

#### [P5709 苹果和虫子](https://www.luogu.com.cn/problem/P5709)

忘了负数的情况。

```c
#include<stdio.h>

void solve(){
    int m,t,s;
    scanf("%d %d %d",&m,&t,&s);
    if(t==0){
        printf("0");
        return ;
    }

    double cnt=(double)s/(double)t;
    int shenmi=0;
    if(cnt!=(int)cnt){
        shenmi=(int)cnt+1;
    }else{
        shenmi=(int)cnt;
    }

    if(m-shenmi<=0){
        printf("0");
        return;
    }
    printf("%d",m-shenmi);
}

int main(){
    solve();
    return 0;
}
```

#### [P5710 数的性质](https://www.luogu.com.cn/problem/P5710)

```c
#include<stdio.h>

void solve(){
    int x;scanf("%d",&x);

    int case1=x%2==0?1:0;
    int case2=x>4&&x<=12?1:0;

    int a=case1&&case2;
    int b=case1||case2;
    int c=(case1!=case2);
    int d=!b;
    printf("%d %d %d %d",a,b,c,d);
}

int main(){
    solve();
    return 0;
}
```

#### [P5711 闰年判断](https://www.luogu.com.cn/problem/P5711)

```c
#include<stdio.h>

void solve(){
    int x;scanf("%d",&x);
    if(x%400==0||((x%100!=0)&&x%4==0)){
        printf("1");
    }else{
        printf("0");
    }
}

int main(){
    solve();
    return 0;
}
```

#### [P5712 Apples](https://www.luogu.com.cn/problem/P5712)

```c
#include<stdio.h>

void solve(){
    int x;scanf("%d",&x);
    if(x==0){
        printf("Today, I ate 0 apple.");
    }else if(x==1){
        printf("Today, I ate 1 apple.");
    }else{
        printf("Today, I ate %d apples.",x);
    }
}

int main(){
    solve();
    return 0;
}
```

#### [P5713 洛谷团队系统](https://www.luogu.com.cn/problem/P5713)

```c
#include<stdio.h>

void solve(){
    int x;scanf("%d",&x);
    if(5*x<3*x+11){
        printf("Local");
    }else{
        printf("Luogu");
    }
}

int main(){
    solve();
    return 0;
}
```

#### [P5714 肥胖问题](https://www.luogu.com.cn/problem/P5714)

```c
#include<stdio.h>

void solve(){
    double m,h;
    scanf("%lf %lf",&m,&h);
    double bmi=m/(h*h);

    if(bmi<18.5){
        printf("Underweight");
    }else if(bmi>=18.5&&bmi<24){
        printf("Normal");
    }else{
        printf("%.6g\nOverweight",bmi); // 注意一下写法
    }
}

int main(){
    solve();
    return 0;
}
```

#### [P5715 三位数排序](https://www.luogu.com.cn/problem/P5715)

直接丢给 AI 做的，不管他了。

```c
#include <stdio.h>

void solve() {
    int a, b, c, t;
    scanf("%d %d %d", &a, &b, &c);

    if (a > b) { t = a; a = b; b = t; }
    if (a > c) { t = a; a = c; c = t; }
    if (b > c) { t = b; b = c; c = t; }

    printf("%d %d %d\n", a, b, c);
}

int main() {
    solve();
    return 0;
}

```

### 洛谷题单 - 数组

[P1428 小鱼比可爱](https://www.luogu.com.cn/problem/P1428)

不会很难，但是我在做的时候，忽略了两件事情，第一，题看错了，大于小于号反了；第二，写成 j=i-2 了，这个应该是打错了。

```c
#include <stdio.h>

void solve() {
  int n;
  int fish[100];
  int ans[100];
  scanf("%d", &n);
  for (int i = 0; i < n; i++) {
    scanf("%d", &fish[i]);
    ans[i] = 0;
  }
  for (int i = n - 1; i >= 0; i--) {
    int cnt = 0;
    for (int j = i - 1; j >= 0; j--) {
      if (fish[j] < fish[i]) {
        cnt += 1;
      }
    }
    ans[i] = cnt;
  }
  for (int i = 0; i < n; i++) {
    printf("%d", ans[i]);
    if (i != n - 1) {
      printf(" ");
    }
  }
}

int main() { solve(); }
```

[P1427 小鱼的数字游戏](https://www.luogu.com.cn/problem/P1427)

一次过，做这类题可以注意一下范围。

```c
#include<stdio.h>

void solve(){
    int ans[100];
    int nums=0;
    for(int i=0;i<100;i++){
        int curr=0;
        scanf("%d",&curr);
        if(curr==0){
            break;
        }
        ans[i]=curr;
        nums+=1;
    }
    for(int i=nums-1;i>=0;i--){
        printf("%d",ans[i]);
        if(i!=0){
            printf(" ");
        }
    }
}

int main(){
    solve();
    return 0;
}
```

[P5727 冰雹猜想](https://www.luogu.com.cn/problem/P5727)

一遍过，不会难，依旧注意范围。

```c
#include<stdio.h>

void solve(){
    int ans[100000];
    int n;
    scanf("%d",&n);

    int cnt=0;
    while(n!=1){
        ans[cnt++]=n;
        if(n%2==1){
            n=n*3+1;
        }else{
            n/=2;
        }
    }
    ans[cnt]=1;
    for(int i=cnt;i>=0;i--){
        printf("%d",ans[i]);
        if(i!=0){
            printf(" ");
        }
    }
}

int main(){
    solve();
    return 0;
}
```

[P1047 校门外的树](https://www.luogu.com.cn/problem/P1047)

猎奇方法。

```c
#include<stdio.h>

void solve(){
    int tree_num,n;
    scanf("%d %d",&tree_num,&n);
    int ans[10002];
    for(int i=0;i<=tree_num;i++){
        ans[i]=0;
    }
    for(int i=0;i<n;i++){
        int left,right;
        scanf("%d %d",&left,&right);
        for(int i=left;i<=right;i++){
            ans[i]=1;
        }
    }
    int cnt=0;
    for(int i=0;i<=tree_num;i++){
        if(ans[i]!=1){
            cnt+=1;
        }
    }
    printf("%d",cnt);
}

int main(){
    solve();
    return 0;
}
```

[P5728 旗鼓相当的对手](https://www.luogu.com.cn/problem/P5728)

也是纯神秘东西。

雷霆大判断里错了点东西。

```c
#include<stdio.h>

int abs(int x){
    return x>0?x:-x;
}

int solve(){
    int n=0;
    int a[1000],b[1000],c[1000],sum[1000];
    scanf("%d",&n);

    for(int i=0;i<n;i++){
        scanf("%d %d %d",&a[i],&b[i],&c[i]);
        sum[i]=a[i]+b[i]+c[i];
    }
    int cnt=0;
    for(int i=0;i<n;i++){
        for(int j=i+1;j<n;j++){
            if(abs(a[i]-a[j])<=5&&abs(c[i]-c[j])<=5&&abs(b[i]-b[j])<=5&&abs(sum[i]-sum[j])<=10){
                cnt+=1;
            }
        }
    }
    printf("%d",cnt);
}

int main(){
    solve();
    return 0;
}
```

### 洛谷题单 - 排序

#### [P1271 选举学生会](https://www.luogu.com.cn/problem/P1271)

手写了一遍快排，但是我觉得真正机考的时候，没那个时间给我手写快排，所以还是得看一下 c 的 qsort 怎么用。

```c
#include<stdio.h>

int patition(int l,int r,int A[]){
    int p=A[l];
    while(l<r){
        while(l<r&&A[r]>=p){r--;}
        A[l]=A[r];
        while(l<r&&A[l]<=p){l++;}
        A[r]=A[l];
    }
    A[l]=p;
    return l;
}

void Qsort(int l,int r,int A[]){
    if (l>=r){
        return;
    }
    int p=patition(l,r,A);
    Qsort(l,p-1,A);
    Qsort(p+1,r,A);
}

int arr[2000001];

void solve(){
    int n,m;
    scanf("%d %d",&n,&m);
    for(int i=0;i<m;i++){
        scanf("%d",&arr[i]);
    }
    Qsort(0,m-1,arr);
    for(int i=0;i<m;i++){
        printf("%d ",arr[i]);
    }
}

int main(){
    solve();
    return 0;
}
```

qsort 模板如下，generate from gemini。

```c
#include <stdlib.h>

// 1. 调用永远只背这一句：
qsort(arr, n, sizeof(arr[0]), cmp);

// 2. 比较函数永远只背这个架子（把 T 换成你的类型）：
int cmp(const void *a, const void *b) {
    const T *x = (const T *)a;
    const T *y = (const T *)b;
    // 升序：谁小谁在前；降序就把 x 和 y 互换
    return (*x > *y) - (*x < *y);
}
```

主要是把板子背下来。

```c
#include<stdio.h>
#include<stdlib.h>

int arr[2000001];

int cmp(const void* a,const void* b){
    const int *x=(const int *)a;
    const int *y=(const int *)b;
    return (*x>*y)-(*x<*y);
}

void solve(){
    int n,m;
    scanf("%d %d",&n,&m);
    for(int i=0;i<m;i++){
        scanf("%d",&arr[i]);
    }
    qsort(arr,m,sizeof(arr[0]),cmp);
    for(int i=0;i<m;i++){
        printf("%d ",arr[i]);
    }
}

int main(){
    solve();
    return 0;
}
```

#### [P1177 排序](https://www.luogu.com.cn/problem/P1177)

纯板子，把这个板子背下来就好了。

```c
#include<stdio.h>
#include<stdlib.h>

int cmp(const void* a,const void* b){
    const int *x=(const int *)a;
    const int *y=(const int *)b;
    return (*x>*y)-(*x<*y);
}

int arr[100001];

void solve(){
    int n;
    scanf("%d",&n);
    for(int i=0;i<n;i++){
        scanf("%d",&arr[i]);
    }

    qsort(arr,n,sizeof(arr[0]),cmp);

    for(int i=0;i<n;i++){
        printf("%d ",arr[i]);
    }
}

int main(){
    solve();
    return 0;
}
```

#### [P1923 求第 k 小的数](https://www.luogu.com.cn/problem/P1923#ide)

就不用分治法了，依旧练熟模板，模板刚刚还敲错了。

```c
#include<stdio.h>
#include<stdlib.h>

int arr[5000001];

int cmp(const void* a,const void* b){
    const int *x=(const int *)a;
    const int *y=(const int *)b;
    return (*x>*y)-(*x<*y);
}

void solve(){
    int n,k;scanf("%d %d",&n,&k);
    for(int i=0;i<n;i++){
        scanf("%d",&arr[i]);
    }
    qsort(arr,n,sizeof(arr[0]),cmp);
    printf("%d",arr[k]);
}

int main(){
    solve();
    return 0;
}
```

#### [P1059 明明的随机数](https://www.luogu.com.cn/problem/P1059)

利用计数排序的思想去做。

```c
#include<stdio.h>

int hasmap[1001];
int arr[101];

void solve(){
    for(int i=0;i<1001;i++){
        hasmap[i]=0;
    }
    int n;scanf("%d",&n);
    for(int i=0;i<n;i++){
        scanf("%d",&arr[i]);
        hasmap[arr[i]]+=1;
    }

    int cnt=0;
    for(int i=0;i<1001;i++){
        if(hasmap[i]!=0){
            cnt+=1;
        }
    }

    printf("%d\n",cnt);

    for(int i=0;i<1001;i++){
        if(hasmap[i]!=0){
            printf("%d ",i);
        }
    }
}

int main(){
    solve();
    return 0;
}
```

#### [P1093 奖学金](https://www.luogu.com.cn/problem/P1093)

这道题就是照着本节最后一题抄的。

```c
#include<stdio.h>
#include<stdlib.h>

typedef struct stu{
    int id;
    int a;
    int b;
    int c;
    int sum;
} Stu;

int cmp(const void*stu1,const void*stu2){
    const Stu* x=(const Stu*)stu1;
    const Stu* y=(const Stu*)stu2;

    // 1. 先比较总成绩，降序
    if(x->sum!=y->sum){
        return (y->sum>x->sum)-(y->sum<x->sum);
    }

    // 2. 再比较语文，降序
    if(x->a!=y->a){
        return (y->a>x->a)-(y->a<x->a);
    }

    // 最后比 id，升序
    return(x->id>y->id)-(x->id<y->id);
}

void solve(){
    int n;scanf("%d",&n);

    Stu stu[301];
    
    for(int i=0;i<n;i++){
        scanf("%d %d %d",&stu[i].a,&stu[i].b,&stu[i].c);
        stu[i].id=i+1;
        stu[i].sum=stu[i].a+stu[i].b+stu[i].c;
    }

    qsort(stu,n,sizeof(stu[0]),cmp);

    for(int i=0;i<5;i++){
        printf("%d %d\n",stu[i].id,stu[i].sum);
    }
}

int main(){
    solve();
    return 0;
}
```

#### [P1781 宇宙总统](https://www.luogu.com.cn/problem/P1781)

得注意一下字符串相关的函数。

```c
#include<stdio.h>
#include<stdlib.h>
#include <string.h>

typedef struct candidate{
    int id;
    char m[105];
} Candidate;

int cmp(const void*candidate1,const void*candidate2){
    const Candidate* x=(const Candidate*)candidate1;
    const Candidate* y=(const Candidate*)candidate2;

    /*
    if(sizeof(x->id)!=sizeof(y->id)){
        // 降序
        return (sizeof(y)>sizeof(x)-sizeof(y)<sizeof(x));
    }

    上面这个求的是数组长度，始终为 105。
    */

    size_t lenX = strlen(x->m);
    size_t lenY = strlen(y->m);

    if (lenX != lenY) {
        // 降序：位数长的排前面
        return (lenY > lenX) - (lenY < lenX);
    }
    return strcmp(y->m, x->m);
}

void solve(){
    int n;scanf("%d",&n);

    Candidate candidate[20];
    
    for(int i=0;i<n;i++){
        scanf("%s",candidate[i].m);
        candidate[i].id=i+1;
    }

    qsort(candidate,n,sizeof(candidate[0]),cmp);

    printf("%d\n%s\n",candidate[0].id,candidate[0].m);
    
}

int main(){
    solve();
    return 0;
}
```

#### [P2676 Bookshelf B](https://www.luogu.com.cn/problem/P2676)

这道题倒不会难，主要是注意一下数据范围即可，反正我直接用的 long long。

```c
#include<stdio.h>
#include<stdlib.h>

long long cow[20005];

int cmp(const void*a,const void*b){
    const int *x=(const int *)a;
    const int *y=(const int *)b;
    // 降序
    return (*y>*x)-(*y<*x); 
}

void solve(){
    int n;
    long long B;
    scanf("%d %lld",&n,&B);

    for(int i=0;i<n;i++){
        scanf("%lld",&cow[i]);
    }

    qsort(cow,n,sizeof(cow[0]),cmp);

    long long sum=0;

    for(int i=0;i<n;i++){
        if(sum<B){
            sum+=cow[i];
        }else{
            printf("%d",i);
            return;
        }
    }
    return;
}

int main(){
    solve();
    return 0;
}
```

#### [P1116 车厢重组](https://www.luogu.com.cn/problem/P1116)

本质冒泡排序。

```c
#include<stdio.h>

void swap(int *a,int *b){
    int tmp=*a;
    *a=*b;
    *b=tmp;
}

void solve(){
    int n;
    int arr[1001];
    scanf("%d",&n);
    for(int i=0;i<n;i++){
        scanf("%d",&arr[i]);
    }

    int cnt=0;

    for(int i=0;i<n;i++){
        for(int j=0;j<n-i-1;j++){
            if(arr[j]>arr[j+1]){
                cnt+=1;
                swap(&arr[j],&arr[j+1]);
            }
        }
    }
    printf("%d",cnt);
}

int main(){
    solve();
    return 0;
}

```

#### [P1152 欢乐的跳](https://www.luogu.com.cn/problem/P1152)

总的来讲不难，主要在小细节上犯了一些问题。

```c
#include<stdio.h>
#include<stdlib.h>
#include<math.h>

int arr[1001],ans[1001];

int cmp(const void*a,const void*b){
    const int *x=(const int *)a;
    const int *y=(const int *)b;
    return (*x>*y)-(*x<*y);
}

void solve(){
    int n;scanf("%d",&n);
    for(int i=0;i<n;i++){
        scanf("%d",&arr[i]);
    }

    for(int i=0;i<n-1;i++){
        ans[i]=abs(arr[i]-arr[i+1]);
    }
    qsort(ans,n-1,sizeof(ans[0]),cmp);

    if (ans[n-2]!=n-1){
        printf("Not jolly");
    }else{
        printf("Jolly");
    }
}

int main(){
    solve();
    return 0;
}
```

#### [P1068 分数线划定](https://www.luogu.com.cn/problem/P1068)

主要是读题读明白，小细节很多。

```c
#include<stdio.h>
#include<stdlib.h>

typedef struct Vol{
    int id;
    int grade;
} Vol;

int cmp(const void* vol1,const void* vol2){
    const Vol* x=(const Vol *)vol1;
    const Vol* y=(const Vol *)vol2;

    // 降序
    if(x->grade!=y->grade){
        return (y->grade>x->grade)-(y->grade<x->grade);
    }
    // 升序
    return (x->id>y->id)-(x->id<y->id);
}

void solve(){
    int n,m;scanf("%d %d",&n,&m);
    Vol vol[5005];
    for(int i=0;i<n;i++){
        scanf("%d %d",&vol[i].id,&vol[i].grade);
    }

    qsort(vol,n,sizeof(vol[0]),cmp);

    int need=1.5*m;
    int cnt=0;

    for(int i=need;i<n;i++){
        if(vol[i].grade>=vol[need-1].grade){
            cnt+=1;
        }else{
            break;
        }
    }

    printf("%d %d\n",vol[need-1].grade,need+cnt);
    for(int i=0;i<need+cnt;i++){
        printf("%d %d\n",vol[i].id,vol[i].grade);
    }
}

int main(){
    solve();
    return 0;
}
```

#### [P5143 攀爬者](https://www.luogu.com.cn/problem/P5143)

乱七八糟的，主要是语法都忘了。

```c
#include<stdio.h>
#include<math.h>
#include<stdlib.h>

typedef struct Pot{
    double x;
    double y;
    double z;
} Pot;

Pot pot[50001];

int cmp(const void *a,const void *b){
    const Pot *x=(const Pot *)a;
    const Pot *y=(const Pot *)b;
    return(x->z>y->z)-(x->z<y->z);
}

double dis(double x1,double y1,double z1,double x2,double y2,double z2){
    return sqrt(pow(x1-x2,2)+pow(y1-y2,2)+pow(z1-z2,2));
}

void solve(){
    int n;scanf("%d",&n);
    for(int i=0;i<n;i++){
        scanf("%lf %lf %lf",&pot[i].x,&pot[i].y,&pot[i].z);
    }
    qsort(pot,n,sizeof(pot[0]),cmp);

    double sum=0;
    for(int i=0;i<n-1;i++){
        sum+=dis(pot[i].x,pot[i].y,pot[i].z,pot[i+1].x,pot[i+1].y,pot[i+1].z);
    }
    printf("%.3lf",sum);
}

int main(){
    solve();
    return 0;
}

```

#### [P1104 生日](https://www.luogu.com.cn/problem/P1104)

借助 AI 做的，我觉得还是得多注意吧，因为确确实实会很神秘。

主要是比较得搞明白，以及注意这个 id 的技巧。

```c
#include<stdio.h>
#include<stdlib.h>

typedef struct stu{
    char name[25];
    int id;
    int year;
    int month;
    int day;
} Stu;

int cmp(const void*stu1,const void*stu2){
    const Stu* x=(const Stu*)stu1;
    const Stu* y=(const Stu*)stu2;

    // 1. 先比年份：出生年份小的年龄大（升序）
    if (x->year != y->year) {
        return (x->year > y->year) - (x->year < y->year);
    }
    // 2. 年份相同比月份：月份小的年龄大（升序）
    if (x->month != y->month) {
        return (x->month > y->month) - (x->month < y->month);
    }
    // 3. 月份相同比日期：日期小的年龄大（升序）
    if (x->day != y->day) {
        return (x->day > y->day) - (x->day < y->day);
    }
    // 4. 年月日全相同：输入靠后的先输出，即 id 大的在前（降序）
    return (y->id > x->id) - (y->id < x->id);
}

void solve(){
    int n;scanf("%d",&n);

    Stu stu[101];
    
    for(int i=0;i<n;i++){
        scanf("%s %d %d %d",stu[i].name,&stu[i].year,&stu[i].month,&stu[i].day);
        stu[i].id=i;
    }

    qsort(stu,n,sizeof(stu[0]),cmp);

    for(int i=0;i<n;i++){
        printf("%s\n",stu[i].name);
    }
}

int main(){
    solve();
    return 0;
}
```

#### 洛谷题单 - 排序 - 总结

总的来讲，这一章都不会难，但是因为是纯 C，所以比较复杂，尤其是得搞明白 qsort 的使用和 cmp 的书写。

得经常复习。

### 洛谷题单 - 枚举

#### [P2241 统计方形](https://www.luogu.com.cn/problem/P2241)

任取横着两条，竖着两条即构成一个矩形。

$$C_{n+1}^2 \times C_{m+1}^2 = \frac{n(n+1)}{2} \times \frac{m(m+1)}{2}$$

## 二、代码随想录（原 02-carl）

### 数组

#### [704. 二分查找](https://leetcode.cn/problems/binary-search/)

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

#### [35. 搜索插入位置](https://leetcode.cn/problems/search-insert-position/description/)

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

#### [34. 在排序数组中查找元素的第一个和最后一个位置](https://leetcode.cn/problems/find-first-and-last-position-of-element-in-sorted-array/description/)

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

#### [69. x 的平方根](https://leetcode.cn/problems/sqrtx/description/)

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

#### [367. 有效的完全平方数](https://leetcode.cn/problems/valid-perfect-square/description/)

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

#### [27. 移除元素](https://leetcode.cn/problems/remove-element/description/)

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

#### [26.删除排序数组中的重复项](https://leetcode.cn/problems/remove-duplicates-from-sorted-array/)

```c

```

#### [844. 比较含退格的字符串](https://leetcode.cn/problems/backspace-string-compare/description/)

```c

```

#### [977.有序数组的平方](https://programmercarl.com/algo/array/0977-squares-of-a-sorted-array.html)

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

#### [209. 长度最小的子数组](https://leetcode.cn/problems/minimum-size-subarray-sum/description/)

```c

```

### 链表

#### [203.移除链表元素](https://leetcode.cn/problems/remove-linked-list-elements/description/)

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

#### 设计链表

没做

#### [206.反转链表](https://leetcode.cn/problems/reverse-linked-list/description/)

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

#### [19.删除链表的倒数第 N 个结点](https://leetcode.cn/problems/remove-nth-node-from-end-of-list/description/)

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

#### [面试题 02.07. 链表相交](https://leetcode.cn/problems/intersection-of-two-linked-lists-lcci/description/)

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

#### [142. 环形链表 II](https://leetcode.cn/problems/linked-list-cycle-ii/description/)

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

### 二叉树

#### [144. 二叉树的前序遍历](https://leetcode.cn/problems/binary-tree-preorder-traversal/description/)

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

#### [145. 二叉树的后序遍历](https://leetcode.cn/problems/binary-tree-postorder-traversal/description/)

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

#### [94. 二叉树的中序遍历](https://leetcode.cn/problems/binary-tree-inorder-traversal/description/)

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

#### 层次遍历先跳了（因为 malloc 板子不好打）

#### [226. 翻转二叉树](https://leetcode.cn/problems/invert-binary-tree/description/)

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

#### [101. 对称二叉树](https://leetcode.cn/problems/symmetric-tree/description/)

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

#### [104. 二叉树的最大深度](https://leetcode.cn/problems/maximum-depth-of-binary-tree/description/)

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

#### [111. 二叉树的最小深度](https://leetcode.cn/problems/minimum-depth-of-binary-tree/description/)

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

#### [222. 完全二叉树的节点个数](https://leetcode.cn/problems/count-complete-tree-nodes/description/)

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

#### [110. 平衡二叉树](https://leetcode.cn/problems/balanced-binary-tree/description/)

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
