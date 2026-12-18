export const RESUME = {
  zh: {
    educationTitle: "教育背景",
    experienceTitle: "实习经历",
    projectsTitle: "项目经历",
    education: [
      { school: "南加利福尼亚大学", logo: "/schools/usc-seal.svg", degree: "计算机科学硕士", period: "2025 — 2027", coursework: "算法分析、操作系统、数据库系统、信息检索、Web 技术" },
      { school: "西南财经大学", logo: "/schools/swufe-logo.svg", degree: "信息管理与信息系统学士（信息系统与数据管理方向）", period: "2020 — 2024", coursework: "数据结构、计算机网络、数据库原理、面向对象程序设计" }
    ],
    experience: [
      {
        company: "AI Rudder",
        companyHref: "https://airudder.com/",
        role: "Agent 开发实习生",
        period: "2026.06 — 2026.09",
        intro: "在 [CALL-E](https://www.heycall-e.com/) 做电话 Agent 的外呼规划评测和通话追踪。",
        achievements: [
          "复核团队的 **249 条历史用例**时，我发现新版平均少问了 **30.9%** 的问题，但重复警告从 1 例增至 9 例。5 条没通过业务断言的商业外呼用例里，有 3 条拿到了模型满分。",
          "我在工具返回结果中补上通话 ID，让一次外呼能从后台任务追到实际通话。遇到供应商响应超时，系统先核对已有任务，避免重复拨号。"
        ]
      },
      {
        company: "Takin.ai",
        role: "后端开发实习生",
        period: "2025.05 — 2025.08",
        intro: "开发多租户 RAG 知识库服务，负责文档索引、混合检索和带原文引用的研究问答。",
        achievements: [
          "用 Celery 异步处理文档，按章节和表格切分内容。命中片段缺少上下文时，再沿父章节、相邻段落和引用关系补全证据。",
          "并行执行向量检索和 BM25，融合排名后按需精排。在后续 20 题的单库复测中，并行召回和 HTTP 连接复用将检索 P95 从 **2.54 秒降至 1.64 秒**，上下文召回率保持在 95%。"
        ]
      }
    ],
    projects: [
      {
        title: "CALL-E 开发者支持 Agent 与生态插件",
        period: "2026.07 — 2026.08",
        description: "我在 AI Rudder 实习时开发了 Discord 分诊服务。同一条反馈里的故障和功能建议会分开处理，已有工单只追加来源，维护者在飞书审核回复草稿。我还为 [Dify](https://github.com/CALLE-AI/awesome-phone-call-agents/pull/23) 和 [HubSpot](https://github.com/CALLE-AI/awesome-phone-call-agents/pull/25) 开发外呼集成，维护 [n8n 工作流](https://github.com/CALLE-AI/awesome-phone-call-agents/pull/26)，并完善了 [API 契约校验](https://github.com/CALLE-AI/awesome-phone-call-agents/pull/51)。"
      },
      {
        title: "群体智慧预测平台",
        period: "2024.07 — 2024.10",
        description: "为国家自然科学基金面上项目开发讨论社区。用 Spring Boot 实现题目发布、评论和关注，用 Caffeine 和 Redis 缓存热门题目，Quartz 批量刷新评论热度，Kafka 异步同步 Elasticsearch 索引。"
      }
    ]
  },
  en: {
    educationTitle: "Education",
    experienceTitle: "Experience",
    projectsTitle: "Selected projects",
    education: [
      { school: "University of Southern California", logo: "/schools/usc-seal.svg", degree: "M.S. in Computer Science", period: "2025 — 2027", coursework: "Analysis of Algorithms, Operating Systems, Database Systems, Information Retrieval, Web Technologies" },
      { school: "Southwestern University of Finance and Economics", logo: "/schools/swufe-logo.svg", degree: "B.S. in Information Management and Information Systems", period: "2020 — 2024", coursework: "Data Structures, Computer Networks, Database Principles, Object-Oriented Programming" }
    ],
    experience: [
      {
        company: "AI Rudder",
        companyHref: "https://airudder.com/",
        role: "Agent Engineering Intern",
        period: "Jun 2026 — Sep 2026",
        intro: "I worked on outbound call planning, evaluation and call tracing for [CALL-E](https://www.heycall-e.com/).",
        achievements: [
          "In the team’s **249 archived cases**, the new planner asked **30.9% fewer follow-up questions**, but repeated warnings rose from 1 case to 9. The model judge gave perfect scores to 3 of the 5 outreach cases that failed business rules.",
          "I added call IDs to tool results so we could trace a background job to an actual call. When a provider timed out, the service checked for an existing task before risking a second call."
        ]
      },
      {
        company: "Takin.ai",
        role: "Backend Engineering Intern",
        period: "May 2025 — Aug 2025",
        intro: "I built a multi-tenant RAG backend for indexing documents, searching across collections and answering questions with citations.",
        achievements: [
          "I used Celery to index documents by section and table. When a match lacked context, the retriever pulled in parent sections, neighboring passages and references.",
          "I ran vector and BM25 searches in parallel and fused their rankings before optional reranking. In a later 20-query benchmark on one collection, parallel retrieval and HTTP connection reuse cut P95 from **2.54 s to 1.64 s** at 95% context recall."
        ]
      }
    ],
    projects: [
      {
        title: "CALL-E developer support agent and integrations",
        period: "Jul 2026 — Aug 2026",
        description: "At AI Rudder, I built a Discord agent that splits bug reports from feature requests, links duplicate reports to existing issues and sends draft replies to Feishu for review. I also built calling integrations for [Dify](https://github.com/CALLE-AI/awesome-phone-call-agents/pull/23) and [HubSpot](https://github.com/CALLE-AI/awesome-phone-call-agents/pull/25), maintained the [n8n workflow](https://github.com/CALLE-AI/awesome-phone-call-agents/pull/26) and improved [API contract checks](https://github.com/CALLE-AI/awesome-phone-call-agents/pull/51)."
      },
      {
        title: "Crowd Wisdom Forecasting Platform",
        period: "Jul 2024 — Oct 2024",
        description: "I built a Spring Boot discussion platform for an NSFC research project. I cached popular questions with Caffeine and Redis, refreshed comment rankings in batches with Quartz and used Kafka to update the Elasticsearch index asynchronously."
      }
    ]
  }
} as const;
