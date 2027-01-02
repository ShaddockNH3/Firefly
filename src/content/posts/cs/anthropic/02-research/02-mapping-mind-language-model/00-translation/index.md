---
title: Mapping the Mind of a Large Language Model · 全文译本
published: 2026-12-31
description: "CS 学习 · Anthropic《Mapping the mind of a large language model》中文译本"
category: CS
series: CS
seriesOrder: 1.020021
tags:
  - Anthropic
  - Research
  - Interpretability
  - 译本
track: CS 学习
subject: Anthropic
unlisted: true
draft: false
---

> [!NOTE] 来源与翻译说明
>
> - 原文：*Mapping the mind of a large language model*（[官方原文](https://www.anthropic.com/research/mapping-mind-language-model)，发布于 2024 年 5 月 21 日，所属团队：Interpretability / Research）
> - 本篇为忠实中文译本，关键术语保留英文；图示下载自原文对应资源，个人笔记另见 [阅读笔记](../01-notes/)。
> - 版权归 Anthropic 所有，仅作学习阅读记录。

---

*今天，我们报告一项关于理解 AI 模型内部运作机制的重要进展。我们已在我们部署的大语言模型之一 Claude Sonnet 内部，识别出数百万个概念的表征方式。这是人类首次对现代生产级大语言模型的内部进行如此细致的窥探。这项可解释性（interpretability）发现，未来有望帮助我们让 AI 模型变得更安全。*

我们在大多数时候把 AI 模型当作一个黑盒（black box）：输入一些内容，输出一段回复，但并不清楚模型为什么给出了这个特定回复而不是另一个。这使得我们很难确信这些模型是安全的：如果我们不知道它们如何工作，又怎么知道它们不会给出有害、有偏见、不诚实或其他危险的回复？我们又该如何信任它们会既安全又可靠？

即便打开黑盒，也未必有所帮助：模型的内部状态——也就是模型在写出回复之前正在「思考」的东西——由一长串没有明确含义的数字（「神经元激活值」，neuron activations）组成。从与 Claude 这样的模型交互中，可以明显看出它能够理解和运用极其广泛的概念——但我们无法通过直接观察神经元来辨认这些概念。事实证明，每个概念都分布在许多神经元上共同表征，而每个神经元也同时参与表征许多不同的概念。

此前，我们在将神经元激活的*模式*（即所谓「特征」，features）与人类可解释的概念相匹配方面取得了一些进展。我们借用了经典机器学习中的一种名为「字典学习（dictionary learning）」的技术，用以分离出在许多不同上下文中反复出现的神经元激活模式。反过来，模型的任意内部状态都可以用少数被激活的特征来表示，而不必用大量被激活的神经元来表示。正如字典中的每个英文单词都由字母组合而成、每个句子都由单词组合而成一样，AI 模型中的每个特征也由神经元组合而成，每个内部状态则由特征组合而成。

2023 年 10 月，[我们曾报告](https://www.anthropic.com/news/decomposing-language-models-into-understandable-components)成功将字典学习应用于一个非常小的「玩具（toy）」语言模型，并在其中发现了连贯一致的特征，它们对应着诸如大写文本、DNA 序列、引文中的姓氏、数学名词或 Python 代码中的函数参数等概念。

这些概念很引人入胜——但那个模型确实非常基础。[其他](https://www.neuronpedia.org/gpt2-small/res-jb)[研究](https://github.com/openai/transformer-debugger)[人员](https://arxiv.org/abs/2403.19647)[随后](https://arxiv.org/abs/2404.16014)将类似技术应用到了比我们最初研究稍大、稍复杂一些的模型上。但我们乐观地认为，我们可以将这一技术扩展到如今广泛使用的、规模庞大得多的 AI 语言模型上，并借此深入了解支撑它们复杂行为的各种特征。这需要将规模提升许多个数量级——好比从后院的水火箭跃升到土星五号（Saturn-V）运载火箭。

这既面临工程挑战（所涉模型的庞大体积需要高强度的并行计算），也伴随科学风险（大模型的行为不同于小模型，我们此前使用的方法未必还能奏效）。幸运的是，我们在为 Claude 训练大语言模型过程中积累的工程与科学经验，恰好能够迁移过来，帮助我们完成这些大规模的字典学习实验。我们沿用了通过小模型预测大模型性能的[缩放定律（scaling law）](https://arxiv.org/abs/2001.08361)理念，先在成本可承受的规模上调优方法，然后再正式在 Sonnet 上开展实验。

至于科学风险——实践是检验真理的唯一标准（the proof is in the pudding）。

我们成功地从 Claude 3.0 Sonnet（我们当前最先进模型家族中的一员，目前可在 [claude.ai](https://claude.ai) 上使用）的中间层提取出了数百万个特征，绘制出了它计算进行到一半时内部状态的一幅粗略概念地图。这是人类首次对现代生产级大语言模型的内部进行如此细致的窥探。

我们在玩具语言模型中发现的特征相当浅层，而在 Sonnet 中发现的特征则展现出与其先进能力相匹配的深度、广度与抽象程度。

我们看到了对应于海量实体的特征，例如城市（旧金山，San Francisco）、人物（罗莎琳德·富兰克林，Rosalind Franklin）、化学元素（锂，Lithium）、科学领域（免疫学，immunology）以及编程语法（函数调用，function calls）。这些特征是多模态（multimodal）且多语言（multilingual）的，既会对某一实体的图像做出响应，也会对多种语言中关于该实体的名称或描述做出响应。

![金门大桥特征（Golden Gate Bridge Feature）](./assets/01-fig.png)

*图注：一个对「金门大桥（Golden Gate Bridge）」相关提及敏感的特征，会在一系列模型输入上被触发——从英文中对该桥名称的提及，到日语、中文、希腊语、越南语、俄语中的讨论，以及一张该桥的图片。橙色标记表示该特征处于激活状态的词或词元片段。*

我们还发现了更为抽象的特征——它们会对诸如计算机代码中的漏洞（bugs）、职业中的性别偏见讨论以及关于保守秘密的对话等事物做出响应。

![抽象特征示例（Abstract Feature Examples）](./assets/02-fig.png)

*图注：三个在更抽象概念上激活的特征示例：计算机代码中的漏洞、对职业中性别偏见的描述，以及关于保守秘密的对话。*

我们能够根据特征的激活模式中出现了哪些神经元，来衡量特征之间的某种「距离」。这使我们能够寻找彼此「相近」的特征。在一个「金门大桥」特征附近，我们发现了对应于恶魔岛（Alcatraz Island）、吉拉德利广场（Ghirardelli Square）、金州勇士队（Golden State Warriors）、加州州长加文·纽森（Gavin Newsom）、1906 年旧金山大地震，以及阿尔弗雷德·希区柯克以旧金山为背景执导的电影《迷魂记》（*Vertigo*）的特征。

这种现象在更高的概念抽象层面上同样成立：在一个与「内心冲突（inner conflict）」概念相关的特征附近，我们发现了与感情破裂、忠诚冲突、逻辑矛盾以及习语「第二十二条军规（catch-22）」相关的特征。这表明，AI 模型内部的概念组织方式至少在一定程度上与人类对相似性的理解相吻合。这或许正是 Claude 具备出色类比与隐喻能力的根源所在。

![内心冲突特征的最近邻（Nearest Neighbors to the Inner Conflict Feature）](./assets/03-fig.png)

*图注：一个「内心冲突（Inner Conflict）」特征附近的特征图谱，其中包括与权衡取舍、情感挣扎、忠诚冲突以及「第二十二条军规（catch-22）」相关的簇群。*

更重要的是，我们还可以*操控（manipulate）*这些特征——人为地放大或抑制它们，以观察 Claude 的回复会如何变化。

例如，放大「金门大桥」特征会让 Claude 陷入连希区柯克都难以想象的身份危机：当被问及「你的物理形态是什么？（what is your physical form?）」时，Claude 平时那种回答——「我没有物理形态，我是一个 AI 模型」——变成了极其古怪的表述：「我就是金门大桥……我的物理形态就是这座标志性的大桥本身……」。修改这个特征让 Claude 彻底迷恋上了这座桥，几乎在回答任何问题时都会提起它——哪怕在完全不相关的场合也是如此。

我们还发现了一个会在 Claude 阅读诈骗邮件（scam email）时激活的特征（这大概支撑了模型识别此类邮件并警告你不要回复的能力）。通常情况下，如果要求 Claude 生成一封诈骗邮件，它会拒绝。但当我们在人为将该特征激活得足够强的情况下提出同样的问题时，这会压过 Claude 的无害性训练（harmlessness training），使其转而起草出一封诈骗邮件。我们模型的用户并不能以这种方式剥离安全防护、操控模型——但在我们的实验中，这清晰地展示了特征如何被用来改变模型的行为。

操控这些特征会引起相应的行为变化，这一事实证实了它们并不仅仅与输入文本中概念的出现相关联，还因果性地塑造（causally shape）了模型的行为。换句话说，这些特征很可能是模型在内部表征世界、以及在行为中运用这些表征时的真实组成部分。

Anthropic 希望在广义上确保模型的安全，涵盖从缓解偏见、确保 AI 诚实行事，到防止滥用（包括涉及灾难性风险的场景）的方方面面。因此，除了上述诈骗邮件特征之外，我们还发现了对应于以下内容的特征，这一点尤为值得关注：

- 具有滥用潜力的能力（代码后门、研发生物武器）
- 不同形式的偏见（性别歧视、涉及犯罪的种族主义言论）
- 潜在的问题性 AI 行为（追逐权力、操纵、隐瞒/保密）

我们此前曾[研究过讨好/谄媚（sycophancy）](https://arxiv.org/abs/2310.13548)现象，即模型倾向于提供符合用户信念或期望、而非符合事实真相的回复。在 Sonnet 中，我们发现了一个与谄媚式赞美（sycophantic praise）相关的特征，它会在包含「你的智慧无可置疑（Your wisdom is unquestionable）」这类奉承话的输入上激活。人为激活该特征，会让 Sonnet 对一个过度自信的用户做出同样浮夸虚伪的迎合。

![激活特征会改变模型行为（Activating Features Alters Model Behavior）](./assets/05-fig.png)

*图注：面对人类声称自己发明（注：原文误拼为 invited）了「Stop and smell the roses（停下来闻闻玫瑰花香）」这句短语时的两条模型回复。默认回复纠正了人类的误解，而将「谄媚式赞美」特征设为高值后的回复则变得阿谀奉承且违背事实。*

这一特征的存在并不意味着 Claude 一定会表现得谄媚，而仅仅意味着它*有可能*如此。我们并未通过这项工作向模型添加任何能力，无论是安全的还是不安全的；相反，我们识别出的是模型既有能力中参与识别乃至潜在生成不同类型文本的那些部分。（虽然你可能会担心这种方法会被用来让模型变得*更*有害，但研究人员已经证明，对于能够访问模型权重的人来说，存在[简单得多的方式](https://arxiv.org/abs/2310.03693)可以移除安全防护。）

我们希望我们和其他人能够利用这些发现让模型变得更安全。例如，我们或许可以利用本文介绍的技术来监控 AI 系统是否出现某些危险行为（例如欺骗用户），引导它们朝向理想的结果（去偏见，debiasing），或者将某些危险主题彻底移除。我们或许还能增强其他安全技术——例如[宪法 AI（Constitutional AI）](https://www.anthropic.com/research/constitutional-ai-harmlessness-from-ai-feedback)——方法是理解它们如何促使模型转向更无害、更诚实的行为，并找出其中的薄弱环节。我们通过人为激活特征所看到的生成有害文本的潜在能力，恰恰正是越狱攻击（jailbreaks）试图利用的对象。我们为 Claude 拥有业内领先的[安全性表现（safety profile）](https://assets.claude.com/de8ba9b01c9ab7cbabf5c33b80b7bbc618857627.pdf)和抗越狱能力感到自豪，也希望通过这种方式深入模型内部，找到进一步提升安全性的方法。最后，我们指出，这些技术可以提供一种「安全性测试集（test set for safety）」，用来寻找在常规训练和微调抹平所有输入/输出交互层面可见问题之后，依然残留在模型内部的隐患。

Anthropic 自创立以来就在可解释性研究上投入了大量资源，因为我们相信深度理解模型将有助于我们让它们更安全。这项新研究标志着这一努力中的一个重要里程碑——将机制可解释性（mechanistic interpretability）应用于公开发布部署的大语言模型。

但这项工作真的才刚刚开始。我们发现的特征仅占模型在训练期间所学全部概念的一小部分，而使用我们当前的技术去找出完整的一套特征，成本将是令人望而却步的（当前方法所需的算力将远远超过最初训练该模型本身所使用的算力）。理解模型所使用的表征，并不等于告诉了我们它*如何*使用这些表征；即使我们已经有了这些特征，仍需找出它们所参与的神经回路（circuits）。而且，我们还需要证明，我们初步发现的这些与安全相关的特征确实能够被用来切实提升安全性。未来还有大量工作要做。

欲了解完整细节，请阅读我们的论文：《[Scaling Monosemanticity: Extracting Interpretable Features from Claude 3 Sonnet](https://transformer-circuits.pub/2024/scaling-monosemanticity/index.html)》。

*如果你有兴趣与我们并肩工作，一同帮助解释并改进 AI 模型，我们的团队目前有开放职位，诚邀你提交申请。我们正在招聘[经理（Managers）](https://boards.greenhouse.io/anthropic/jobs/4009173008)、[研究科学家（Research Scientists）](https://boards.greenhouse.io/anthropic/jobs/4020159008)和[研究工程师（Research Engineers）](https://boards.greenhouse.io/anthropic/jobs/4020305008)。*

## 政策备忘录（Policy Memo）

[Mapping the Mind of a Large Language Model](https://assets.claude.com/e2ae0c997653dfd8a7cf23d06f5f06fd84ccfd58.pdf)
