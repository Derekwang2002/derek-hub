import type { ProjectDefinition } from "../lib/projects";

export const projectDefinitions: ProjectDefinition[] = [
  {
    slug: "call-e",
    name: { en: "CALL-E", zh: "CALL-E" },
    summary: { en: "A voice agent for long-term goals.", zh: "面向长期目标的语音 Agent 运行时。" },
    status: "active",
    overview: {
      updated: "2026-08-21",
      reviewedRevision: "b36ac02f"
    },
    sections: [
      { slug: "product", label: { en: "Product", zh: "产品" } },
      { slug: "architecture", label: { en: "Architecture", zh: "架构" } },
      { slug: "runtime-traces", label: { en: "Runtime Traces", zh: "运行时追踪" } },
      { slug: "engineering", label: { en: "Engineering", zh: "工程实践" } },
      { slug: "explore", label: { en: "Explore", zh: "交互探索" } }
    ],
    items: [
      {
        slug: "goal-first-product-design",
        sectionSlug: "product",
        kind: "document",
        status: "published",
        updated: "2026-08-21",
        reviewedRevision: "calle-agentic-knowledge-transfer@2026-08-12"
      },
      {
        slug: "product-journeys",
        sectionSlug: "product",
        kind: "document",
        status: "published",
        updated: "2026-08-21",
        reviewedRevision: "calle-agentic-knowledge-transfer@2026-08-12"
      },
      {
        slug: "goal-lifecycle",
        sectionSlug: "product",
        kind: "document",
        status: "published",
        updated: "2026-08-21",
        reviewedRevision: "goal-lifecycle-prd@2026-08-13"
      },
      {
        slug: "iteration-playbook",
        sectionSlug: "product",
        kind: "document",
        status: "published",
        updated: "2026-08-21",
        reviewedRevision: "calle-agentic-knowledge-transfer@2026-08-12"
      },
      {
        slug: "technical-architecture",
        sectionSlug: "architecture",
        kind: "document",
        status: "published",
        updated: "2026-07-28",
        reviewedRevision: "b36ac02f"
      },
      {
        slug: "agentic-goal-architecture",
        sectionSlug: "architecture",
        kind: "document",
        status: "published",
        updated: "2026-08-21",
        reviewedRevision: "b36ac02f"
      },
      {
        slug: "commit-goal",
        sectionSlug: "runtime-traces",
        kind: "document",
        status: "published",
        updated: "2026-07-28",
        reviewedRevision: "b36ac02f"
      },
      {
        slug: "goal-iteration-runner",
        sectionSlug: "runtime-traces",
        kind: "document",
        status: "published",
        updated: "2026-07-28",
        reviewedRevision: "b36ac02f"
      },
      {
        slug: "voice-run-execution",
        sectionSlug: "runtime-traces",
        kind: "document",
        status: "published",
        updated: "2026-07-28",
        reviewedRevision: "b36ac02f"
      },
      {
        slug: "latency-optimization",
        sectionSlug: "engineering",
        kind: "document",
        status: "published",
        updated: "2026-07-28",
        reviewedRevision: "b36ac02f"
      },
      {
        slug: "development-plan",
        sectionSlug: "engineering",
        kind: "document",
        status: "published",
        updated: "2026-08-21",
        reviewedRevision: "b36ac02f"
      },
      {
        slug: "source-atlas",
        sectionSlug: "explore",
        kind: "interactive",
        status: "published",
        updated: "2026-07-28",
        reviewedRevision: "b36ac02f",
        assetPath: {
          en: "/projects/call-e/source-atlas/en/index.html",
          zh: "/projects/call-e/source-atlas/zh/index.html"
        }
      }
    ]
  },
  {
    slug: "personal-ai-workspace",
    name: { en: "Personal AI Workspace", zh: "个人 AI 工作台" },
    summary: {
      en: "A record of my experiences that my AI agents can share across products.",
      zh: "记录有价值的经历，为不同产品里的个人 Agent 提供长期记忆。"
    },
    status: "active",
    overview: {
      updated: "2026-12-18",
      reviewedRevision: "workspace-local@2026-12-17"
    },
    sections: [
      { slug: "product", label: { en: "Product", zh: "产品" } },
      { slug: "explore", label: { en: "Interactive", zh: "交互演示" } },
      { slug: "engineering", label: { en: "Engineering", zh: "工程实践" } }
    ],
    items: [
      {
        slug: "learning-and-memory",
        sectionSlug: "product",
        kind: "document",
        status: "published",
        updated: "2026-12-18",
        reviewedRevision: "workspace-local@2026-12-17"
      },
      {
        slug: "retry-lab",
        sectionSlug: "explore",
        kind: "interactive",
        status: "published",
        updated: "2026-12-18",
        reviewedRevision: "workspace-local@2026-12-17",
        assetPath: {
          en: "/projects/personal-ai-workspace/retry-lab/en/index.html",
          zh: "/projects/personal-ai-workspace/retry-lab/zh/index.html"
        }
      },
      {
        slug: "agent-handoff",
        sectionSlug: "engineering",
        kind: "document",
        status: "published",
        updated: "2026-12-18",
        reviewedRevision: "workspace-local@2026-12-17"
      }
    ]
  },
  {
    slug: "csci678",
    name: { en: "Theoretical Machine Learning", zh: "Theoretical Machine Learning" },
    summary: { en: "Theoretical ML notes and translations.", zh: "理论机器学习笔记与讲义翻译。" },
    status: "active",
    overview: {
      updated: "2026-10-15",
      reviewedRevision: "lecture5-7-notes@2026-10-15"
    },
    sections: [
      { slug: "lecture-notes", label: { en: "Lecture Notes", zh: "课程笔记" } }
    ],
    items: [
      {
        slug: "lecture-1-explanation",
        sectionSlug: "lecture-notes",
        kind: "document",
        status: "published",
        updated: "2026-09-14",
        reviewedRevision: "lecture1-explanation-report@2026-09-14"
      },
      {
        slug: "lecture-1-full-translation",
        sectionSlug: "lecture-notes",
        kind: "document",
        status: "published",
        updated: "2026-09-14",
        reviewedRevision: "lecture1-full-translation@2026-09-14"
      },
      {
        slug: "lecture-2-explanation",
        sectionSlug: "lecture-notes",
        kind: "document",
        status: "published",
        updated: "2026-09-14",
        reviewedRevision: "lecture2-explanation-report@2026-09-14"
      },
      {
        slug: "lecture-2-full-translation",
        sectionSlug: "lecture-notes",
        kind: "document",
        status: "published",
        updated: "2026-09-14",
        reviewedRevision: "lecture2-full-translation@2026-09-14"
      },
      {
        slug: "lecture-3-preview",
        sectionSlug: "lecture-notes",
        kind: "document",
        status: "published",
        updated: "2026-09-11",
        reviewedRevision: "lecture3-preview-report@2026-09-11"
      },
      {
        slug: "lecture-3-full-translation",
        sectionSlug: "lecture-notes",
        kind: "document",
        status: "published",
        updated: "2026-09-11",
        reviewedRevision: "lecture3-full-translation@2026-09-11"
      },
      {
        slug: "lecture-4-explanation",
        sectionSlug: "lecture-notes",
        kind: "document",
        status: "published",
        updated: "2026-09-17",
        reviewedRevision: "lecture4-explanation-report@2026-09-17"
      },
      {
        slug: "lecture-4-full-translation",
        sectionSlug: "lecture-notes",
        kind: "document",
        status: "published",
        updated: "2026-09-17",
        reviewedRevision: "lecture4-full-translation@2026-09-17"
      },
      {
        slug: "lecture-5-explanation",
        sectionSlug: "lecture-notes",
        kind: "document",
        status: "published",
        updated: "2026-10-15",
        reviewedRevision: "lecture5-explanation@2026-10-15-c03aa2dfa0"
      },
      {
        slug: "lecture-5-full-translation",
        sectionSlug: "lecture-notes",
        kind: "document",
        status: "published",
        updated: "2026-10-15",
        reviewedRevision: "lecture5-full-translation@2026-10-15-91657120d5"
      },
      {
        slug: "lecture-6-explanation",
        sectionSlug: "lecture-notes",
        kind: "document",
        status: "published",
        updated: "2026-10-15",
        reviewedRevision: "lecture6-explanation@2026-10-15-7cd6ebe5c4"
      },
      {
        slug: "lecture-6-full-translation",
        sectionSlug: "lecture-notes",
        kind: "document",
        status: "published",
        updated: "2026-10-15",
        reviewedRevision: "lecture6-full-translation@2026-10-15-118f8ae805"
      },
      {
        slug: "lecture-7-explanation",
        sectionSlug: "lecture-notes",
        kind: "document",
        status: "published",
        updated: "2026-10-15",
        reviewedRevision: "lecture7-explanation@2026-10-15-fc8ad5d63f"
      },
      {
        slug: "lecture-7-full-translation",
        sectionSlug: "lecture-notes",
        kind: "document",
        status: "published",
        updated: "2026-10-15",
        reviewedRevision: "lecture7-full-translation@2026-10-15-4f83240de9"
      }
    ]
  },
  {
    slug: "derek-hub",
    name: { en: "Derek Hub", zh: "Derek Hub" },
    summary: { en: "Bilingual writing, projects, and demos.", zh: "双语博客、项目文档与交互演示。" },
    status: "active",
    overview: {
      updated: "2026-09-01",
      reviewedRevision: "2fdf7d7c"
    },
    sections: [
      { slug: "architecture", label: { en: "Architecture", zh: "架构" } }
    ],
    items: [
      {
        slug: "content-pipeline",
        sectionSlug: "architecture",
        kind: "document",
        status: "published",
        updated: "2026-09-01",
        reviewedRevision: "2fdf7d7c"
      }
    ]
  }
];
