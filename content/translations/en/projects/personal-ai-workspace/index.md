---
title: "Personal AI Workspace"
summary: "A self-hosted workspace for study, work and daily records. An AI assistant can find sources and draft a plan. Each action preserves the reasoning behind it."
---

Last time a form produced two records, disabling the submit button fixed it. This time the user clicked once and the database still has two rows. Searching for “duplicate submission” brings up the old note. Will the same fix work again?

I built this workspace to keep track of two details I often miss in notes. **Under what conditions did I try this? What happened when those conditions changed?**

## Start with a past experience

Write down what happened first. Add the circumstances, steps, outcome and sources when you have them. When a similar problem comes up, start a new action from that experience and adapt the plan. The action keeps a reference to the exact revision you chose.

For the form, the new plan is to let the client retry after a timeout and count how many times the server writes the data. If a second request arrives while the button is still disabled, we have learned something about the limits of the original fix. Saving the result as a new experience keeps both attempts available for review.

[Try the example](/projects/personal-ai-workspace/retry-lab). It runs in this page with fictional records.

## Study, work and daily life

- **Study.** Collect bilingual excerpts or follow an AI update back to its original source. Organize the material by topic, write practice questions, request hints and revisit earlier answers.
- **Work.** Save a company before it has a suitable opening. Add deadlines later and track applications and interviews separately for each role.
- **Daily life.** Compare a set with the weight and reps from your last workout. Log a pour-over to update the amount of coffee left in the bag. Link a shared dinner receipt to an existing entry in your personal ledger.

Each kind of record follows its own rules. Linking a shared receipt explains a payment without adding a second expense.

## What the assistant can do

The built-in assistant can search past experiences within a topic, cite relevant memories and draft an action. You can check the sources and edit the steps before adopting the plan. With permission, external AI clients can use REST or MCP to pick up the same action and update its progress.

The workspace and its core records live on a device I control. Model-assisted tasks send relevant content to the configured model service. Visitors to this site have access only to the project guide and a self-contained demo.
