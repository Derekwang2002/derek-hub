---
title: "How two AI clients share one action"
summary: "One client prepares a plan from an earlier experience. Another records the result. An action ID, a source revision and a write receipt keep them in sync."
---

Imagine asking an assistant on your laptop to prepare a duplicate submission test, then using another client to log the outcome. The second client needs the plan, the reasoning behind it and the latest progress. Even a full copy of the chat could miss a step someone just edited on the web.

The workspace gives each action a stable ID. Two clients with separate permissions can use it to read the same record.

## One record across the web and AI clients

The workspace uses TypeScript and Next.js. The web interface and AI clients call the same service for experiences and actions. SQLite stores the core records. When someone saves a result, one transaction creates an experience, links it to the action and updates the action’s status. If any step fails, the earlier writes roll back.

Job applications, workouts and coffee logs have their own services. For example, a set logged offline on a phone syncs to the fitness service when the app reconnects. The desktop workspace reads the same training history from that service.

## Create an action from a source

The first client calls `workspace_search` to find “duplicate submission” and `workspace_get_experience` to check the conditions. Suppose it chooses revision 2, which says to disable the button while the request is in flight to prevent rapid clicks.

The client passes the experience ID and `sourceRevision` to `workspace_create_action`. The action now points to revision 2. If someone adds “only works for repeated clicks” tomorrow and saves revision 3, the test still points back to the text we used when planning it.

## Check the current plan before writing

The second client calls `workspace_get_action` to read the steps, status, source and current `version`. If someone just changed the test from a normal connection to a simulated timeout, a write based on the old version will conflict. The client needs to read the plan again and check which conditions the test actually used.

| Field | Question it answers |
| --- | --- |
| sourceRevision | Which revision of the experience informed this action? |
| version | Has anyone changed the action since I read it? |
| commandId | Is this a new write or a retry of the previous request? |

Calling `workspace_record_result` creates an experience, links it to the action and marks the action complete. A client can also mark the action complete first and leave it in the queue for missing results. Finishing a test tells us nothing yet about whether the fix worked.

## When the response gets lost

Suppose the server saved the result but the response never arrived. The same client can retry with the same `commandId` and arguments to retrieve the original receipt. Sending different content under that ID fails. To correct a saved outcome, edit the resulting experience.

This is how the workspace handles the very problem in the demo. A button can prevent another click. The server also needs a way to recognize repeated requests for the same operation.

## What each client can access

Clients use REST or MCP. The owner can grant read-only or read-write access per module and narrow it to individual tools. An assistant that only needs to search previous experiences can have read access. Creating an action requires a separate write grant. The owner can follow recent AI writes back to their records to check the changes.
