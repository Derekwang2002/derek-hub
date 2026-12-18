---
title: "Personal Memory System"
summary: "A self-hosted memory layer for personal AI agents. Applications can record experiences and retrieve long-term memories through MCP and a REST API."
---

I separated memory storage and retrieval from the agent client so that what I learn can outlast the product I used to record it.

## System architecture

```text
Personal Memory System
├── Interfaces
│   ├── Web      # Next.js
│   └── Agents   # MCP / REST
├── Services
│   ├── Records  # Revisions
│   ├── Memory   # Adopt, recall
│   └── Actions  # Plan, result
├── Worker       # Extraction
└── SQLite
    ├── Core     # Source links
    └── Audit    # Write history
```

The web interface and external agents use the same services. With automatic extraction enabled, saving an experience also queues a background job. A worker calls the model asynchronously, so the record is available immediately.

## Capture experiences during a task

Conversations and task results often contain the details worth keeping. At the end of a task, an authorized agent can record the circumstances, the approach and the outcome. This saves me from transcribing the conversation into a separate form.

An entry can also start with a single passage. As the work progresses, I can add sources, decisions and results. The system preserves each revision of the content.

## Extract long-term memories

The system stores **experiences** and **memories** separately. An experience describes what happened. A memory captures a reusable method and the conditions under which it applies.

With automatic extraction enabled, a background process proposes memories based on my own words, recorded experiences and outcomes. Each proposal includes source excerpts and references to the relevant revisions. Once a proposal is reviewed and accepted, authorized agents can retrieve it by task or topic and follow the citations back to the evidence.

Even if I later revise a conclusion, an existing action still points to the version I used when planning it. I can reconstruct what I knew at the time.

## Data ownership and independent views

A local SQLite database holds the core records. Each client has its own read and write permissions, which I can narrow to individual tools. Tasks that use an external model send relevant content to the configured model service.

Keeping storage separate from presentation lets me design multiple views of the same data. A training log groups sets by date to show an entire session. An exercise view compares weight and reps for the same movement across sessions. Both views use the same entries.

[Try the experience reuse demo](/projects/personal-memory/retry-lab). It runs in the browser with fictional data.
