---
title: Contextual Retrieval · 全文译本
published: 2026-12-31
description: "CS 学习 · Anthropic《Contextual retrieval in AI systems》中文译本"
category: CS
series: CS
seriesOrder: 1.010011
tags:
  - Anthropic
  - Engineering
  - RAG
  - 译本
track: CS 学习
subject: Anthropic
unlisted: true
draft: false
---

> [!NOTE] 来源与翻译说明
>
> - 原文：Daniel Ford, *Contextual retrieval in AI systems*（[官方原文](https://www.anthropic.com/research/contextual-retrieval)，发布于 2024 年 9 月 19 日，所属团队：Engineering）
> - 本篇为忠实中文译本，关键术语保留英文，代码块与提示词模板保持原文；图示下载自原文对应资源，个人笔记另见 [阅读笔记](../01-notes/)。
> - 版权归 Anthropic 所有，仅作学习阅读记录。

## 目录

- [引言](#引言)
  - [关于直接使用更长提示词的一点说明（A note on simply using a longer prompt）](#关于直接使用更长提示词的一点说明a-note-on-simply-using-a-longer-prompt)
- [RAG 入门：扩展至更大规模的知识库（A primer on RAG: scaling to larger knowledge bases）](#rag-入门扩展至更大规模的知识库a-primer-on-rag-scaling-to-larger-knowledge-bases)
  - [传统 RAG 中的上下文难题（The context conundrum in traditional RAG）](#传统-rag-中的上下文难题the-context-conundrum-in-traditional-rag)
- [引入上下文检索（Introducing Contextual Retrieval）](#引入上下文检索introducing-contextual-retrieval)
  - [实现上下文检索（Implementing Contextual Retrieval）](#实现上下文检索implementing-contextual-retrieval)
  - [使用提示词缓存降低上下文检索的成本（Using Prompt Caching to reduce the costs of Contextual Retrieval）](#使用提示词缓存降低上下文检索的成本using-prompt-caching-to-reduce-the-costs-of-contextual-retrieval)
- [通过重排进一步提升性能（Further boosting performance with Reranking）](#通过重排进一步提升性能further-boosting-performance-with-reranking)
  - [性能提升（Performance improvements）](#性能提升performance-improvements-1)
- [结语（Conclusion）](#结语conclusion)
- [附录 I（Appendix I）](#附录-iappendix-i)
- [致谢（Acknowledgments）](#致谢acknowledgments)

---

## 引言

AI 模型要在特定语境下发挥作用，往往需要访问背景知识。例如，客服聊天机器人需要了解其所服务具体业务的相关知识，法律分析机器人则需要了解大量过往判例。

开发者通常会使用检索增强生成（Retrieval-Augmented Generation，RAG）来增强 AI 模型的知识。RAG 是一种从知识库中检索相关信息并将其附加到用户提示词中的方法，能够显著提升模型的回答质量。问题在于，传统的 RAG 方案在编码信息时会丢弃上下文，这往往导致系统无法从知识库中检索出真正相关的信息。

在本文中，我们介绍一种能大幅改进 RAG 检索步骤的方法。该方法称为「上下文检索（Contextual Retrieval）」，包含两项子技术：上下文嵌入（Contextual Embeddings）和上下文 BM25（Contextual BM25）。该方法可将检索失败的次数减少 49%；如果再结合重排（reranking），则可减少 67%。这代表着检索准确率的大幅提升，并能直接转化为下游任务上更优异的性能。

借助 [我们的 cookbook](https://platform.claude.com/cookbook/capabilities-contextual-embeddings-guide)，你可以轻松地用 Claude 部署自己的上下文检索方案。

### 关于直接使用更长提示词的一点说明（A note on simply using a longer prompt）

有时，最简单的方案反而是最好的。如果你的知识库小于 200,000 个 token（约 500 页材料），你可以直接把整个知识库放进提供给模型的提示词中，根本不需要使用 RAG 或类似方法。

几周前，我们为 Claude 发布了[提示词缓存（prompt caching）](https://docs.anthropic.com/en/docs/build-with-claude/prompt-caching)，这使得上述做法明显更快、也更具成本效益。开发者现在可以在多次 API 调用之间缓存频繁使用的提示词，将延迟降低 2 倍以上，并将成本降低多达 90%（你可以阅读我们的[提示词缓存 cookbook](https://platform.claude.com/cookbook/misc-prompt-caching) 来了解其工作原理）。

不过，随着知识库不断增长，你会需要一个更具可扩展性的方案。这正是上下文检索派上用场的地方。

---

## RAG 入门：扩展至更大规模的知识库（A primer on RAG: scaling to larger knowledge bases）

对于无法装入上下文窗口的更大规模知识库，RAG 是典型解决方案。RAG 通过以下步骤对知识库进行预处理：

1. 将知识库（文档「语料库」）切分为更小的文本块（chunk），通常不超过几百个 token；
2. 使用嵌入模型（embedding model）将这些文本块转换为能够编码语义的向量嵌入（vector embedding）；
3. 将这些嵌入存入支持按语义相似度搜索的向量数据库（vector database）。

在运行时，当用户向模型输入查询时，系统会利用向量数据库，根据与查询的语义相似度找出最相关的文本块。随后，这些最相关的文本块会被添加到发送给生成式模型的提示词中。

尽管嵌入模型擅长捕捉语义关系，但它们可能会漏掉关键的精确匹配。幸运的是，有一项更早的技术可以在这些场景下提供协助。BM25（Best Matching 25）是一种利用词法匹配来查找精确词语或短语匹配的排序函数。对于包含唯一标识符或专业术语的查询，它尤为有效。

BM25 建立在 TF-IDF（Term Frequency-Inverse Document Frequency，词频-逆文档频率）概念之上。TF-IDF 衡量一个词在文档集合中对某篇文档的重要程度。BM25 在此基础上进行了改进，考虑了文档长度，并对词频应用了饱和函数，有助于防止高频常见词主导检索结果。

下面举例说明 BM25 如何在语义嵌入失效的情况下取得成功：假设用户在技术支持数据库中查询「Error code TS-999」。嵌入模型可能会找到关于错误代码的泛化内容，却漏掉精确的「TS-999」匹配。而 BM25 会专门查找这一具体文本字符串，从而定位到相关文档。

通过结合嵌入模型与 BM25 技术，RAG 方案可以按照以下步骤更准确地检索最适用的文本块：

1. 将知识库（文档「语料库」）切分为更小的文本块，通常不超过几百个 token；
2. 为这些文本块创建 TF-IDF 编码和语义嵌入；
3. 使用 BM25 基于精确匹配找出排名靠前的文本块；
4. 使用嵌入基于语义相似度找出排名靠前的文本块；
5. 使用排名融合（rank fusion）技术合并并去重步骤 (3) 和步骤 (4) 的结果；
6. 将前 K 个（top-K）文本块添加到提示词中以生成回答。

通过同时利用 BM25 和嵌入模型，传统的 RAG 系统能够兼顾精确的词项匹配与更广泛的语义理解，从而提供更全面、更准确的结果。

![同时使用嵌入与 BM25 的标准检索增强生成（RAG）系统示意图](./assets/01-fig.png)

*图注：一个同时使用嵌入（embeddings）和 Best Match 25（BM25）来检索信息的标准检索增强生成（RAG）系统。TF-IDF（词频-逆文档频率）衡量词语的重要性，并构成 BM25 的基础。*

这种方法使你能够以低成本扩展到极为庞大的知识库，其规模远超单个提示词所能容纳的范围。然而，这些传统的 RAG 系统存在一个重大局限：它们往往会破坏上下文。

### 传统 RAG 中的上下文难题（The context conundrum in traditional RAG）

在传统 RAG 中，为了实现高效检索，文档通常会被切分为更小的文本块。尽管这种方式在许多应用中表现良好，但当单个文本块缺乏足够的上下文时，就会引发问题。

例如，假设你的知识库中嵌入了一批财务信息（比如美国 SEC 文件），而你收到了如下提问：*「ACME Corp 在 2023 年第二季度的营收增长率是多少？（What was the revenue growth for ACME Corp in Q2 2023?）」*

一个相关的文本块可能包含这样的文字：*「公司营收较上一季度增长了 3%。（The company's revenue grew by 3% over the previous quarter.）」* 然而，这个文本块本身并没有指明它讨论的是哪家公司，也没有说明具体的时间段，这使得系统难以检索到正确的信息，也难以有效利用这些信息。

---

## 引入上下文检索（Introducing Contextual Retrieval）

上下文检索通过在执行嵌入（即「上下文嵌入 / Contextual Embeddings」）以及创建 BM25 索引（即「上下文 BM25 / Contextual BM25」）之前，为每个文本块前置一段针对该文本块的解释性上下文，从而解决这一问题。

让我们回到 SEC 文件集合的例子。下面展示了一个文本块可能会被如何转换：

```python
original_chunk = "The company's revenue grew by 3% over the previous quarter."

contextualized_chunk = "This chunk is from an SEC filing on ACME corp's performance in Q2 2023; the previous quarter's revenue was $314 million. The company's revenue grew by 3% over the previous quarter."
```

值得注意的是，过去也曾有人提出其他利用上下文改进检索的方法，包括：[向文本块添加通用文档摘要](https://aclanthology.org/W02-0405.pdf)（我们做过实验，收益非常有限）、[假设文档嵌入（hypothetical document embedding）](https://arxiv.org/abs/2212.10496)，以及[基于摘要的索引](https://www.llamaindex.ai/blog/a-new-document-summary-index-for-llm-powered-qa-systems-9a32ece2f9ec)（我们进行了评估，效果不佳）。这些方法与本文所提出的方法并不相同。

### 实现上下文检索（Implementing Contextual Retrieval）

当然，要人工标注知识库中成千上万甚至数百万个文本块，工作量实在过于庞大。为了实现上下文检索，我们借助了 Claude。我们编写了一段提示词，指示模型结合整篇文档的语境，为当前文本块提供简明、针对该文本块的上下文解释。我们使用以下 Claude 3 Haiku 提示词来为每个文本块生成上下文：

```text
<document> 
{{WHOLE_DOCUMENT}} 
</document> 
Here is the chunk we want to situate within the whole document 
<chunk> 
{{CHUNK_CONTENT}} 
</chunk> 
Please give a short succinct context to situate this chunk within the overall document for the purposes of improving search retrieval of the chunk. Answer only with the succinct context and nothing else. 
```

生成的上下文文本通常为 50–100 个 token，在对该文本块进行嵌入以及创建 BM25 索引之前，将其前置到文本块开头。

实践中的预处理流程如下图所示：

![上下文检索预处理流程示意图](./assets/02-fig.png)

*图注：上下文检索是一种能够提高检索准确率的预处理技术。*

如果你有兴趣使用上下文检索，可以从[我们的 cookbook](https://platform.claude.com/cookbook/capabilities-contextual-embeddings-guide) 开始上手。

### 使用提示词缓存降低上下文检索的成本（Using Prompt Caching to reduce the costs of Contextual Retrieval）

得益于上文提到的独特提示词缓存（prompt caching）功能，上下文检索在 Claude 上得以以极低成本实现。使用提示词缓存后，你不需要为每个文本块都重新传入参考文档，只需将文档加载到缓存中一次，然后引用此前已缓存的内容即可。假设文本块大小为 800 个 token、文档长度为 8k 个 token、上下文指令为 50 个 token、每个文本块生成 100 个 token 的上下文，**生成上下文化文本块的一次性成本仅为每百万文档 token \$1.02**。

#### 方法论（Methodology）

我们在多个知识领域（代码库、小说、ArXiv 论文、科学论文）、不同嵌入模型、检索策略和评估指标上进行了实验。我们在[附录 II](https://assets.anthropic.com/m/1632cded0a125333/original/Contextual-Retrieval-Appendix-2.pdf) 中列出了每个领域所使用的一些问答示例。

下方图表展示了在表现最好的嵌入配置（Gemini Text 004）下、检索前 20 个文本块（top-20-chunks）时，各知识领域的平均表现。我们采用 `1 minus recall@20`（1 减去 recall@20）作为评估指标，用来衡量相关文档未能在前 20 个文本块中被检索到的比例。你可以在附录中查看完整结果——在我们评估的每一种嵌入模型与数据源组合中，上下文化都带来了性能提升。

#### 性能提升（Performance improvements）

我们的实验表明：

- **上下文嵌入（Contextual Embeddings）将 top-20 文本块的检索失败率降低了 35%**（5.7% → 3.7%）。
- **结合上下文嵌入与上下文 BM25 将 top-20 文本块的检索失败率降低了 49%**（5.7% → 2.9%）。

![结合上下文嵌入与上下文 BM25 将 top-20 检索失败率降低 49% 的对比图](./assets/03-fig.png)

*图注：结合上下文嵌入（Contextual Embedding）与上下文 BM25 可将 top-20 文本块的检索失败率降低 49%。*

#### 实现考量（Implementation considerations）

在实现上下文检索时，有几点需要铭记在心：

1. **分块边界（Chunk boundaries）：** 请慎重考虑如何将文档切分为文本块。分块大小、分块边界以及分块重叠（chunk overlap）的选择都会影响检索性能¹。
2. **嵌入模型（Embedding model）：** 尽管上下文检索在我们测试的所有嵌入模型上都能带来提升，但部分模型受益更为明显。我们发现 [Gemini](https://ai.google.dev/gemini-api/docs/embeddings) 和 [Voyage](https://www.voyageai.com/) 的嵌入模型表现尤为出色。
3. **自定义上下文化提示词（Custom contextualizer prompts）：** 虽然我们提供的通用提示词效果已经不错，但针对你的特定领域或用例量身定制提示词，可能会取得更好的效果（例如，纳入一份关键术语表，其中的术语可能仅在知识库的其他文档中才有定义）。
4. **文本块数量（Number of chunks）：** 向上下文窗口中添加更多文本块会增加包含相关信息的概率。不过，信息过多可能会分散模型的注意力，因此这存在上限。我们尝试了提供 5 个、10 个和 20 个文本块，发现在这三个选项中使用 20 个文本块的表现最好（对比结果见附录），但仍值得结合你自己的用例进行实验。

**始终运行评测（Always run evals）：** 在生成回答时，将上下文化后的文本块传入模型，并明确区分哪部分是上下文、哪部分是原文本块，可能会进一步改善响应生成效果。

---

## 通过重排进一步提升性能（Further boosting performance with Reranking）

在最后一步，我们可以将上下文检索与另一项技术结合，以实现更大幅度的性能提升。在传统 RAG 中，AI 系统会搜索其知识库，找出可能相关的信息文本块。面对大型知识库时，这种初始检索往往会返回大量文本块——有时多达数百个——它们的相关性和重要性参差不齐。

重排（Reranking）是一种常用的过滤技术，用于确保只有最相关的文本块才会被传递给模型。由于模型需要处理的信息变少，重排不仅能提供更优质的回答，还能降低成本和延迟。其关键步骤如下：

1. 执行初始检索，获取排名靠前、可能相关的文本块（我们使用了前 150 个，即 top 150）；
2. 将这 top-N 个文本块连同用户的查询一起输入重排模型（reranking model）；
3. 利用重排模型，根据每个文本块与提示词的相关性和重要性为其打分，然后选出前 K 个（top-K）文本块（我们使用了前 20 个，即 top 20）；
4. 将这 top-K 个文本块作为上下文传递给模型，以生成最终结果。

![将上下文检索与重排结合以最大化检索准确率的流程图](./assets/04-fig.png)

*图注：将上下文检索（Contextual Retrieval）与重排（Reranking）结合，以最大化检索准确率。*

### 性能提升（Performance improvements）

市场上有多种重排模型。我们使用 [Cohere reranker](https://cohere.com/rerank) 进行了测试。Voyage [也提供了一款重排模型](https://docs.voyageai.com/docs/reranker)，不过我们当时没有时间测试它。我们的实验表明，在各个领域中，增加重排步骤都能进一步优化检索效果。

具体而言，我们发现，经过重排的上下文嵌入与上下文 BM25 将 top-20 文本块的检索失败率降低了 67%（5.7% → 1.9%）。

![重排后的上下文嵌入与上下文 BM25 将 top-20 检索失败率降低 67% 的对比图](./assets/05-fig.png)

*图注：经过重排的上下文嵌入（Contextual Embedding）与上下文 BM25 可将 top-20 文本块的检索失败率降低 67%。*

#### 成本与延迟考量（Cost and latency considerations）

重排的一个重要考量是它对延迟和成本的影响，尤其是在需要重排大量文本块时。由于重排在运行时增加了一个额外步骤，尽管重排模型会对所有文本块并行打分，它仍不可避免地会带来少量额外延迟。在「重排更多文本块以换取更好性能」与「重排更少文本块以换取更低延迟和成本」之间存在固有的权衡。我们建议你针对具体用例尝试不同的配置，以找到合适的平衡点。

---

## 结语（Conclusion）

我们开展了大量测试，在多种不同类型的数据集上，对比了上文所述各项技术的不同组合（包括嵌入模型、是否使用 BM25、是否使用上下文检索、是否使用重排模型，以及检索返回的 top-K 结果总数）。以下是我们核心发现的总结：

1. 嵌入 + BM25 优于单独使用嵌入；
2. 在我们测试的模型中，Voyage 和 Gemini 拥有最好的嵌入效果；
3. 向模型传递前 20 个（top-20）文本块比只传递前 10 个或前 5 个更有效；
4. 为文本块添加上下文能大幅提高检索准确率；
5. 进行重排优于不进行重排；
6. **所有这些收益都是可以叠加的**：为了最大化性能提升，我们可以将（来自 Voyage 或 Gemini 的）上下文嵌入与上下文 BM25 相结合，再加上一个重排步骤，并将前 20 个文本块添加到提示词中。

我们鼓励所有与知识库打交道的开发者使用[我们的 cookbook](https://platform.claude.com/cookbook/capabilities-contextual-embeddings-guide) 来实验这些方法，从而解锁全新的性能水平。

---

## 附录 I（Appendix I）

下方展示了在 Retrievals @ 20 设置下，不同数据集、嵌入模型提供商、是否在嵌入之外配合 BM25、是否使用上下文检索以及是否使用重排的详细结果拆解。

关于 Retrievals @ 10 和 Retrievals @ 5 的结果拆解，以及各数据集的问答示例，请参阅[附录 II](https://assets.anthropic.com/m/1632cded0a125333/original/Contextual-Retrieval-Appendix-2.pdf)。

![不同数据集与嵌入模型提供商下的 1 minus recall @ 20 结果拆解图](./assets/06-fig.png)

*图注：不同数据集与嵌入模型提供商下的 `1 minus recall @ 20` 结果。*

---

## 致谢（Acknowledgments）

本研究与文章撰写由 Daniel Ford 完成。感谢 Orowa Sikder、Gautam Mittal 和 Kenneth 提供宝贵的批评与反馈，感谢 Samuel Flamini 实现相关 cookbook，感谢 Lauren Polansky 协调项目，并感谢 Alex Albert、Susan Payne、Stuart Ritchie 和 Brad Abrams 共同打磨本篇博文。
