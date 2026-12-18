/* ==========================================================================
   Bilingual Structured Academic Content for Yuzhe Wang (Mintwyz.github.io)
   Edit this file to add new papers, news items, or update bio/links.
   ========================================================================== */

window.SITE_DATA = {
  profile: {
    name: { en: "Yuzhe Wang", zh: "王宇哲" },
    altName: { en: "王宇哲", zh: "Yuzhe Wang" },
    email: "yu221774@mail.ustc.edu.cn",
    scholar: "https://scholar.google.com/citations?user=9bkjL1MAAAAJ&hl=en",
    github: "https://github.com/Mintwyz",
    openrse: "https://github.com/openrse",
    cvUrl: "assets/files/Yuzhe_Wang_CV.pdf",
    affiliation: {
      en: 'M.S. Student in Artificial Intelligence, <a href="https://en.ustc.edu.cn/" target="_blank" rel="noopener">USTC</a> · Advised by <a href="https://fulifeng.github.io/" target="_blank" rel="noopener">Prof. Fuli Feng</a>',
      zh: '<a href="https://www.ustc.edu.cn/" target="_blank" rel="noopener">中国科学技术大学</a> 人工智能与数据科学学院 硕士生 · 导师：<a href="https://fulifeng.github.io/" target="_blank" rel="noopener">冯福利教授</a>'
    },
    bio: {
      en: [
        "I am a Master's student at the School of Artificial Intelligence and Data Science, University of Science and Technology of China (USTC), where I also received my B.S. in Computer Science and Technology (Outstanding Graduate, 2026).",
        "My research focuses on <strong>LLM algorithms &amp; post-training (SFT / RL / Verifier)</strong>, <strong>efficient multimodal representation learning</strong>, and <strong>self-evolving LLM agents</strong>. I am also a core developer of <a href=\"https://github.com/openrse\" target=\"_blank\" rel=\"noopener\">OpenRSE</a>, an open-source framework for Recommender Systems Engineer Agents."
      ],
      zh: [
        "我目前是中国科学技术大学（USTC）人工智能与数据科学学院硕士生（2026 级），本科毕业于中国科大计算机科学与技术学院并获优秀毕业生荣誉。",
        "我的研究聚焦于<strong>大模型算法与后训练（SFT / RL / Verifier）</strong>、<strong>高效多模态表征学习</strong>与<strong>自进化智能体系统</strong>。同时，我是开源推荐算法工程师智能体框架 <a href=\"https://github.com/openrse\" target=\"_blank\" rel=\"noopener\">OpenRSE</a> 的核心开发者。"
      ]
    },
    interests: {
      en: [
        "LLM Algorithms & Post-Training (SFT / RL)",
        "Multimodal Representation Learning",
        "Self-Evolving Agents",
        "Evaluation & Robustness"
      ],
      zh: [
        "大模型算法与后训练（SFT / RL）",
        "多模态表征学习",
        "Agent 自进化系统",
        "模型评测与鲁棒性"
      ]
    }
  },

  ui: {
    en: {
      nav: {
        news: "News",
        publications: "Publications",
        opensource: "Open Source",
        experience: "Experience",
        honors: "Honors"
      },
      sections: {
        news: "News",
        publications: "Publications",
        opensource: "Open Source",
        experience: "Education & Experience",
        honors: "Honors & Teaching"
      },
      pubLegend: "* Equal contribution &nbsp;·&nbsp; † Corresponding author &nbsp;·&nbsp; Click any figure to zoom",
      filters: {
        all: "All",
        posttrain: "Post-Training & Agents",
        multimodal: "Multimodal"
      },
      badges: {
        coFirst: "Co-First Author"
      },
      buttons: {
        cv: "CV (PDF)",
        email: "Email",
        scholar: "Google Scholar",
        github: "GitHub",
        openrse: "OpenRSE",
        arxiv: "arXiv",
        doi: "ACM DOI",
        code: "Code",
        project: "Project Page",
        bibtex: "BibTeX",
        copy: "Copy",
        copied: "Copied!",
        zoom: "Click to zoom",
        archView: "Framework Overview",
        uiView: "Interactive Workbench"
      },
      honorsCols: {
        awards: "Honors & Scholarships",
        teaching: "Competition & Teaching"
      },
      footer: {
        copy: "© 2026 Yuzhe Wang · Last updated Dec 2026 · Static GitHub Pages",
        backTop: "Back to top ↑"
      }
    },
    zh: {
      nav: {
        news: "最新动态",
        publications: "代表论文",
        opensource: "开源项目",
        experience: "教育与实习",
        honors: "荣誉与教学"
      },
      sections: {
        news: "最新动态",
        publications: "代表论文",
        opensource: "开源项目",
        experience: "教育与实习经历",
        honors: "荣誉奖项与教学"
      },
      pubLegend: "* 共同第一作者 &nbsp;·&nbsp; † 通讯作者 &nbsp;·&nbsp; 点击架构图可放大查看",
      filters: {
        all: "全部",
        posttrain: "后训练与智能体",
        multimodal: "多模态表征"
      },
      badges: {
        coFirst: "共同第一作者"
      },
      buttons: {
        cv: "公开简历 (PDF)",
        email: "邮箱",
        scholar: "Google Scholar",
        github: "GitHub",
        openrse: "OpenRSE",
        arxiv: "arXiv",
        doi: "ACM DOI",
        code: "代码",
        project: "项目主页",
        bibtex: "BibTeX",
        copy: "复制",
        copied: "已复制",
        zoom: "点击放大",
        archView: "框架总览图",
        uiView: "可视化工作台"
      },
      honorsCols: {
        awards: "荣誉与奖学金",
        teaching: "竞赛与教学服务"
      },
      footer: {
        copy: "© 2026 王宇哲 · 更新于 2026 年 12 月 · 基于 GitHub Pages 构建",
        backTop: "返回顶部 ↑"
      }
    }
  },

  news: [
    {
      date: "2026.12",
      en: 'Our paper <strong>ResComEmb</strong> on trainable residual compression for universal multimodal embeddings is accepted to <strong>ICLR 2027</strong>!',
      zh: '通用多模态可训练压缩表征论文 <strong>ResComEmb</strong> 被 <strong>ICLR 2027</strong> 录用（共同第一作者）！'
    },
    {
      date: "2026.11",
      en: 'Released <a href="https://github.com/openrse" target="_blank" rel="noopener"><strong>OpenRSE</strong></a>, a modular open-source framework for building and comparing Recommender Systems Engineer Agents.',
      zh: '开源推荐算法工程师智能体模块化研究框架 <a href="https://github.com/openrse" target="_blank" rel="noopener"><strong>OpenRSE</strong></a>。'
    },
    {
      date: "2026.10",
      en: 'Co-authored <strong>AutoRSE</strong> (<a href="https://arxiv.org/abs/2610.37228" target="_blank" rel="noopener">arXiv:2610.37228</a>), a standardized benchmark evaluating LLM agents as recommendation engineers.',
      zh: '合作发布推荐算法工程师智能体评测基准论文 <strong>AutoRSE</strong>（<a href="https://arxiv.org/abs/2610.37228" target="_blank" rel="noopener">arXiv:2610.37228</a>）。'
    },
    {
      date: "2026.09",
      en: 'Our paper <strong>SAGE</strong> on SFT + GRPO automated robustness augmentation for LLM evaluation is accepted to <strong>NeurIPS 2026</strong>! Started my M.S. in AI at USTC.',
      zh: '基于 SFT + GRPO 的大模型鲁棒性评测论文 <strong>SAGE</strong> 被 <strong>NeurIPS 2026</strong> 录用（共同第一作者）；正式进入中国科大攻读人工智能硕士。'
    },
    {
      date: "2026.06",
      en: 'Graduated from USTC with the <strong>Outstanding Graduate</strong> honor. Earlier this year, <strong>MURE</strong> was accepted to <strong>ICMR 2026</strong>.',
      zh: '获评<strong>中国科学技术大学优秀毕业生</strong>并完成本科毕业；同期合作论文 <strong>MURE</strong> 被 <strong>ICMR 2026</strong> 录用。'
    }
  ],

  publications: [
    {
      id: "sage",
      featured: true,
      coFirst: true,
      categories: ["posttrain"],
      venue: "NeurIPS 2026",
      title: "SAGE: Scalable Automated Robustness Augmentation for LLM Knowledge Evaluation",
      authors: [
        { name: "Xiaoyuan Li", suffix: "*" },
        { name: "Yuzhe Wang", suffix: "*", me: true },
        { name: "Moxin Li", suffix: "†" },
        { name: "Keqin Bao", suffix: "†" },
        { name: "Rui Men" },
        { name: "Yichang Zhang" },
        { name: "Dayiheng Liu" },
        { name: "Wenjie Wang" },
        { name: "Fuli Feng", suffix: "†" }
      ],
      image: "assets/img/sage-overview.png",
      caption: {
        en: "SAGE: Co-trained VariantQual (Rubric Reward Model) and VariantGen (SFT + GRPO) pipeline.",
        zh: "SAGE 框架总览：VariantQual 隐式 Rubric 奖励模型与 VariantGen（SFT + GRPO）协同优化流程。"
      },
      summary: {
        en: "A co-trained generator–verifier framework for scalable LLM robustness evaluation. Trains an implicit rubric verifier <strong>VariantQual</strong> (Qwen3-0.6B SFT, <strong>90.21% ACC / 94.50% Recall</strong>) as a binary reward model for <strong>GRPO</strong> optimization of <strong>VariantGen</strong> (<strong>91.80%</strong> pass rate, surpassing Qwen2.5-Max across all 7 Bloom variant types). Generates <strong>16,800</strong> samples evaluating 16 LLMs with strong human ranking consistency (CRA ρ = 0.964, RLA ρ = 1.000) and zero-shot transfer to MMLU.",
        zh: "面向大模型知识评测表达脆弱性的生成—验证协同框架。基于 Qwen3-0.6B SFT 构建隐式 Rubric 验证器 <strong>VariantQual</strong>（<strong>90.21% 准确率 / 94.50% 召回</strong>，AUC 较显式准则 +14.5%），作为二值奖励模型结合 <strong>SFT + GRPO</strong> 优化生成器 <strong>VariantGen</strong>（通过率由 90.53% 升至 <strong>91.80%</strong>，在全部 7 类变体上超越 Qwen2.5-Max），并系统分析验证器 RL 中的 reward hacking；低成本构建 <strong>1.68 万</strong>样本评测 16 个大模型，与人工标注排序高度一致（CRA ρ = 0.964、RLA ρ = 1.000）且零样本迁移至 MMLU。"
      },
      links: [
        { type: "arxiv", url: "https://arxiv.org/abs/2605.12022" },
        { type: "code", url: "https://github.com/Mintwyz/SAGE" }
      ],
      bibtex: `@inproceedings{li2026sage,
  title     = {SAGE: Scalable Automated Robustness Augmentation for LLM Knowledge Evaluation},
  author    = {Li, Xiaoyuan and Wang, Yuzhe and Li, Moxin and Bao, Keqin and Men, Rui and Zhang, Yichang and Liu, Dayiheng and Wang, Wenjie and Feng, Fuli},
  booktitle = {Advances in Neural Information Processing Systems (NeurIPS)},
  year      = {2026},
  url       = {https://arxiv.org/abs/2605.12022}
}`
    },
    {
      id: "rescomemb",
      featured: true,
      coFirst: true,
      categories: ["multimodal"],
      venue: "ICLR 2027",
      title: "ResComEmb: Effective and Efficient Multimodal Embedding via Residual Homogeneity Compression",
      authors: [
        { name: "Zijing Cai", suffix: "*" },
        { name: "Yuzhe Wang", suffix: "*", me: true },
        { name: "Jingxian Zhu" },
        { name: "Fengbin Zhu", suffix: "†" },
        { name: "Richang Hong" }
      ],
      image: "assets/img/rescomemb-overview.png",
      caption: {
        en: "ResComEmb: Multi-Granularity Visual Encoding, Residual Homogeneity Compression (RHC), and Bidirectional Late-Interaction Matching.",
        zh: "ResComEmb 框架总览：多粒度视觉编码、可训练残差同质性压缩（RHC）与长度自适应双向后期交互匹配。"
      },
      summary: {
        en: "An end-to-end trainable multi-vector framework built on Qwen2.5-VL for universal multimodal embedding. Combines native dynamic-resolution multi-granularity views, trainable <strong>Residual Homogeneity Compression (RHC)</strong>, <strong>Matryoshka (MRL)</strong> nested prefix supervision (128/256/384 elastic budgets), and bidirectional late-interaction matching. Reaches <strong>67.4 Precision@1</strong> on MMEB (+2.5 over VLM2Vec-V2) and <strong>90.4 / 61.6 NDCG@5</strong> on ViDoRe V1/V2 using only <strong>37.5%</strong> of ColQwen2.5's full visual token budget.",
        zh: "基于 Qwen2.5-VL 的端到端可训练多向量通用多模态表征框架。在原生动态分辨率下构建全局—中尺度—细粒度三层有序视图，通过可训练<strong>残差同质性压缩模块（RHC）</strong>削减粒度内冗余与跨粒度重复，并结合 <strong>MRL 嵌套前缀对比学习</strong>（单一模型支持 128/256/384 弹性推理）与双向后期交互匹配。在 MMEB（<strong>67.4 Precision@1</strong>，超越 VLM2Vec-V2 2.5 分及 7B 模型）和 ViDoRe V1/V2（<strong>90.4 / 61.6 NDCG@5</strong>）均达最优，仅用 <strong>37.5%</strong> 视觉 token 预算即超越全量 ColQwen2.5。"
      },
      links: [
        { type: "arxiv", url: "https://arxiv.org/abs/2609.37225" }
      ],
      bibtex: `@inproceedings{cai2027rescomemb,
  title     = {ResComEmb: Effective and Efficient Multimodal Embedding via Residual Homogeneity Compression},
  author    = {Cai, Zijing and Wang, Yuzhe and Zhu, Jingxian and Zhu, Fengbin and Hong, Richang},
  booktitle = {International Conference on Learning Representations (ICLR)},
  year      = {2027},
  url       = {https://arxiv.org/abs/2609.37225}
}`
    },
    {
      id: "autorse",
      featured: false,
      coFirst: false,
      categories: ["posttrain"],
      venue: "arXiv 2026",
      title: "AutoRSE: Evaluating LLM Agents as Recommendation Engineers for Self-Evolving Recommender Systems",
      authors: [
        { name: "Rui Tian", suffix: "*" },
        { name: "Yi Fang", suffix: "*" },
        { name: "Yejin Hua" },
        { name: "Du Wang" },
        { name: "Yuzhe Wang", me: true },
        { name: "Minxuan Shan" },
        { name: "Zirui Ren" },
        { name: "Xinyu Lin" },
        { name: "Chongming Gao" },
        { name: "Wenjie Wang", suffix: "†" },
        { name: "Fuli Feng" }
      ],
      image: "assets/img/autorse-overview.png",
      caption: {
        en: "Overview of AutoRSE: task inputs, autonomous optimization loop, and held-out evaluation & trajectory analysis.",
        zh: "AutoRSE 论文总览图：任务输入、自主优化闭环及隐藏测试评测与轨迹分析。"
      },
      summary: {
        en: "A standardized benchmark evaluating LLM agents as autonomous recommendation engineers across <strong>6 industrial-grade tasks</strong> (TIGER, HSTU, IntSR, WuKong, RankMixer, OneTrans). Empirical trajectory analysis shows agents improve 5/6 baselines (+16.1% avg.) but act largely as <strong>engineering optimizers</strong> rather than algorithmic innovators, identifying automated idea generation as the primary bottleneck.",
        zh: "面向自进化推荐系统的 LLM 智能体标准化评测基准，覆盖 TIGER、HSTU、IntSR、WuKong、RankMixer、OneTrans 等 <strong>6 项工业级推荐任务</strong>。轨迹级实证分析表明当前智能体虽可在 5/6 任务上显著提升基线（平均相对提升 16.1%），但主要表现为<strong>工程调优者</strong>而非算法创新者，揭示了自主创新想法生成是当前核心瓶颈。"
      },
      links: [
        { type: "arxiv", url: "https://arxiv.org/abs/2610.37228" },
        { type: "code", url: "https://github.com/Ray-Tiann/AutoRSE" }
      ],
      bibtex: `@article{tian2026autorse,
  title   = {AutoRSE: Evaluating LLM Agents as Recommendation Engineers for Self-Evolving Recommender Systems},
  author  = {Tian, Rui and Fang, Yi and Hua, Yejin and Wang, Du and Wang, Yuzhe and Shan, Minxuan and Ren, Zirui and Lin, Xinyu and Gao, Chongming and Wang, Wenjie and Feng, Fuli},
  journal = {arXiv preprint arXiv:2610.37228},
  year    = {2026},
  url     = {https://arxiv.org/abs/2610.37228}
}`
    },
    {
      id: "mure",
      featured: false,
      coFirst: false,
      categories: ["multimodal"],
      venue: "ICMR 2026",
      title: "MURE: Hierarchical Multi-Resolution Encoding via Vision-Language Models for Visual Document Retrieval",
      authors: [
        { name: "Fengbin Zhu", suffix: "*†" },
        { name: "Zijing Cai", suffix: "*" },
        { name: "Yuzhe Wang", me: true },
        { name: "Pengyang Shao" },
        { name: "Wenjie Wang" },
        { name: "Fuli Feng" },
        { name: "Richang Hong" },
        { name: "Tat-Seng Chua" }
      ],
      image: "assets/img/mure-overview.png",
      caption: {
        en: "Overall architecture of MURE: multi-resolution encoding, RMRL nested training, and semantic-aware hierarchical clustering.",
        zh: "MURE 论文总览图：多分辨率采样编码、RMRL 嵌套训练与语义感知层次聚类压缩。"
      },
      summary: {
        en: "Predecessor to ResComEmb. Proposes the X-VisEmb multi-resolution encoding paradigm, RMRL cross-granularity feature fusion, and semantic-aware hierarchical clustering compression for high-resolution visual document retrieval, surpassing ColPali on ViDoRe V1/V2 (<strong>87.0 / 59.5 NDCG@5</strong>) with only <strong>50%</strong> visual token budget.",
        zh: "ResComEmb 的前序工作。针对高分辨率视觉文档检索中的细粒度丢失与视觉 token 冗余矛盾，提出 X-VisEmb 多分辨率采样、RMRL 跨粒度融合与语义感知层次聚类压缩，在 ViDoRe V1/V2 上取得 <strong>87.0 / 59.5 NDCG@5</strong>，以 <strong>50%</strong> 视觉 token 预算超越 ColPali。"
      },
      links: [
        { type: "arxiv", url: "https://arxiv.org/abs/2603.13349" },
        { type: "doi", url: "https://doi.org/10.1145/3805622.3810864" },
        { type: "code", url: "https://github.com/Aaronzijingcai/MURE" }
      ],
      bibtex: `@inproceedings{zhu2026mure,
  title     = {MURE: Hierarchical Multi-Resolution Encoding via Vision-Language Models for Visual Document Retrieval},
  author    = {Zhu, Fengbin and Cai, Zijing and Wang, Yuzhe and Shao, Pengyang and Wang, Wenjie and Feng, Fuli and Hong, Richang and Chua, Tat-Seng},
  booktitle = {Proceedings of the 2026 International Conference on Multimedia Retrieval (ICMR)},
  pages     = {69--78},
  year      = {2026},
  publisher = {ACM},
  doi       = {10.1145/3805622.3810864}
}`
    }
  ],

  openSource: {
    name: "OpenRSE",
    role: { en: "Core Developer · 2026.11 – Present", zh: "核心开发者 · 2026.11 – 至今" },
    subtitle: {
      en: "An Open, Modular Framework for Building and Comparing Recommender Systems Engineer Agents",
      zh: "面向推荐算法工程师智能体（RSE-Agent）的开源模块化研究框架"
    },
    description: {
      en: "OpenRSE decouples autonomous recommendation research into a typed <strong>13-step workflow</strong> spanning proposal, execution, and self-evolution with <strong>28 built-in research methods</strong>, cleanly separating target recommender updates from persistent agent strategy/memory evolution. Built on 6 AutoRSE benchmarks with standalone intent and mechanism checks, full-trace empirical audits reveal multi-turn coding context inflation (4.1×) and show code interaction consumes <strong>92.1% of tokens</strong>, informing short-probe screening and budget scaling.",
      zh: "OpenRSE 将推荐算法工程师智能体的“提议—执行—自进化”流程解耦为 <strong>13 步强类型工作流</strong>与 <strong>28 项内置研究方法</strong>，显式分离推荐模型代码迭代与 Agent 记忆/规则/提案评分策略的双层进化。框架基于 AutoRSE 接入 6 项现代推荐基准与独立意图/机制检查，端到端验证 <strong>6/6 任务超越基线</strong>并统一协议适配 8 篇代表性 RSE-Agent 方法；经全链路轨迹审计定量揭示多轮编码上下文膨胀（4.1×）与 <strong>92.1% token 瓶颈</strong>，并开展短训筛选与预算 scaling 分析。"
    },
    metrics: {
      en: [
        "<strong>13</strong> Typed Steps",
        "<strong>28</strong> Built-in Methods",
        "<strong>6 / 6</strong> Tasks > Baseline",
        "<strong>8</strong> Adapted RSE-Agents",
        "<strong>92.1%</strong> Token Bottleneck Audit"
      ],
      zh: [
        "<strong>13</strong> 步强类型工作流",
        "<strong>28</strong> 项内置方法",
        "<strong>6 / 6</strong> 基准超越基线",
        "<strong>8</strong> 篇 RSE-Agent 统一适配",
        "<strong>92.1%</strong> Token 瓶颈审计"
      ]
    },
    links: [
      { type: "github", url: "https://github.com/openrse" },
      { type: "project", url: "https://openrse.github.io/" }
    ],
    images: {
      arch: "assets/img/openrse-overview.png",
      workbench: {
        en: {
          light: "assets/img/openrse-workbench-en-light.png",
          dark: "assets/img/openrse-workbench-en-dark.png"
        },
        zh: {
          light: "assets/img/openrse-workbench-zh-light.png",
          dark: "assets/img/openrse-workbench-zh-dark.png"
        }
      }
    }
  },

  experience: [
    {
      period: { en: "2026.09 – Present", zh: "2026.09 – 至今" },
      title: { en: "M.S. in Artificial Intelligence", zh: "人工智能 · 硕士研究生" },
      org: {
        en: "School of Artificial Intelligence and Data Science, USTC · Advised by Prof. Fuli Feng",
        zh: "中国科学技术大学 · 人工智能与数据科学学院 · 导师：冯福利教授"
      },
      detail: {
        en: "Researching LLM post-training (SFT / GRPO / Verifiers), multimodal representation compression, and self-evolving agents.",
        zh: "研究方向为大模型算法与后训练（SFT / GRPO / Verifier）、多模态表征压缩与 Agent 自进化系统。"
      }
    },
    {
      period: { en: "2024.07 – 2024.09", zh: "2024.07 – 2024.09" },
      title: { en: "Software Engineering Intern", zh: "通用软件开发实习生" },
      org: {
        en: "Huawei (Shanghai) · Consumer BG Software Dept., OpenHarmony Memory Team",
        zh: "华为（上海）· 终端 BG 软件部 · OpenHarmony 内存组"
      },
      detail: {
        en: "Optimized OpenHarmony memory reclamation priority management and process kill candidate selection by fusing multi-dimensional runtime and priority signals; completed verification, code review, and mainline integration.",
        zh: "优化 OpenHarmony 内存回收优先级管理与进程查杀候选筛选逻辑，融合优先级、运行状态等多维信号生成回收候选集，完成功能验证、代码评审与主干合入。"
      }
    },
    {
      period: { en: "2022.09 – 2026.06", zh: "2022.09 – 2026.06" },
      title: { en: "B.S. in Computer Science and Technology", zh: "计算机科学与技术 · 本科" },
      org: {
        en: "School of Computer Science and Technology, USTC",
        zh: "中国科学技术大学 · 计算机科学与技术学院"
      },
      detail: {
        en: "Awarded USTC Outstanding Graduate. Participated in the MOST recommendation algorithm transparency project (Qwen3-7B + LoRA user behavior simulation across 22k multi-platform samples).",
        zh: "获中国科学技术大学优秀毕业生；本科期间参与科技部推荐平台算法透明度监测项目（整合 7 类多源数据构建 2.2 万样本，基于 Qwen3-7B + LoRA 搭建 CTR/行为反馈模拟框架）。"
      }
    }
  ],

  honors: {
    awards: {
      en: [
        "<strong>Outstanding Graduate</strong>, University of Science and Technology of China (2026)",
        "USTC Outstanding Student Scholarship — <strong>Gold &amp; Silver Prizes</strong>",
        "JAC-NIO Scholarship (江淮蔚来奖学金)",
        "Soong Ching Ling Future Fellowship (宋庆龄未来助学金)"
      ],
      zh: [
        "<strong>中国科学技术大学优秀毕业生</strong>（2026）",
        "中国科学技术大学优秀学生奖学金 <strong>金奖、银奖</strong>",
        "江淮蔚来奖学金",
        "宋庆龄未来助学金"
      ]
    },
    teaching: {
      en: [
        "<strong>Second Prize</strong>, Chinese Mathematics Competitions (Anhui Province)",
        "Teaching Assistant, <em>Analog and Digital Circuits</em>, School of CS, USTC",
        "Teaching Assistant, <em>Equations of Mathematical Physics B</em>, School of Mathematical Sciences, USTC"
      ],
      zh: [
        "全国大学生数学竞赛安徽省<strong>二等奖</strong>",
        "课程助教：《模拟与数字电路》，中国科大计算机学院",
        "课程助教：《数理方程 B》，中国科大数学科学学院"
      ]
    }
  }
};
