---
allowed-tools: Bash(git:*), WebSearch, LS, mcp__playwright__browser_navigate
description: Execute the following sections to understand the codebase then summarize your understanding.
argument-hint: [session_id]
---

## Run
git ls-files

## Read
@README.md

## Read and Execute
@ai_docs/README.md

## Append Context
If you get an Argument for `session_id`, you can use it to filter or modify the behavior of your commands based on the specific session context. You can find the previous Session in `.claude/logs/session_{session_id}.jsonl`, read it and Summarize it.