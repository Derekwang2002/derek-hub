---
title: "How agents share memories and actions"
summary: "The workspace offers the same operations over REST and MCP. Each agent has its own permissions to retrieve memories, read experiences and update actions."
---

I keep long-term memory and task progress in the workspace. When another agent takes over, it can read the relevant records directly. I can skip the work of summarizing and forwarding chat histories.

## Where the records live

I built the workspace with TypeScript and Next.js. A local SQLite database holds the core records. The web interface and external agents use the same services, so a revision I make on the web is available to other clients with read access.

I set permissions for each client. An agent that retrieves memories only needs read access. If I want it to record experiences for me, I can grant access to that specific write operation. I can follow recent AI writes back to the records and review what changed.

## How an experience informs a memory

An authorized agent can use `workspace_create_experience` to record the circumstances, method, outcome and supporting materials. To suggest a lesson from that experience, it can call `memory_propose_record` and cite the specific revision it used.

Another agent can call `memory_recall_records` to retrieve active memories for a task, along with the conditions where they apply and excerpts from their sources. With permission to read experiences, it can use `workspace_get_experience` to look up the full account.

## How an action changes hands

When a client calls `workspace_create_action`, the workspace records the source experience ID and revision. Another client can pass the action ID to `workspace_get_action` to read the plan, current progress and original source. Later edits to the experience leave that reference intact.

| Field | Purpose |
| --- | --- |
| sourceRevision | Identify the revision used to make the plan |
| version | Check whether the action has changed since the last read |
| commandId | Recognize a retry of the same write |

When the next client submits an outcome, `workspace_record_result` creates a new experience, links it to the action and marks the action complete in one transaction. If a step fails, earlier writes roll back. A client can also mark an action complete first and record the outcome later.

## Avoiding duplicates and overwrites

If the server saves a result but the response gets lost, the same client can retry with the original `commandId` and arguments to retrieve the receipt. Reusing that ID for different content fails.

If two clients edit the same action, the second client may submit a stale `version`. The workspace rejects the write so the client can read the latest record, check the differences and preserve the other client’s changes before resubmitting.
