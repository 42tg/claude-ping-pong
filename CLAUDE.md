# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Essential Context

**IMPORTANT**: Before working on any task, read all markdown files in the `ai_docs/` directory to gather essential context about Claude Code capabilities, hooks, sub-agents, and related technologies. These files contain comprehensive documentation that will help you understand the full scope of available features and best practices.

## Repository Purpose

This is a Claude Code demonstration repository showcasing custom agents and commands for ping-pong interactions. It contains:

- **Custom Agents**: Two specialized agents (`ping` and `pong`) that respond to each other in sequence
- **Interactive Commands**: A `/ping-pong` command that demonstrates long-running agent interactions
- **Activity Logging System**: Python-based logging system that captures all Claude Code activities
- **Notification System**: Sound notifications configured via hooks

## Agent System

### Ping Agent (`.claude/agents/ping.md`)
- Responds with "PING - @agent-pong"
- Takes no arguments and calls no tools
- Triggers the pong agent when executed

### Pong Agent (`.claude/agents/pong.md`)
- Responds with "PONG - @agent-ping"
- Takes no arguments and calls no tools
- Triggers the ping agent when executed

## Commands

### `/ping-pong` Command
Located in `.claude/commands/ping-pong.md`, this implements a continuous ping-pong interaction:
- Calls `@agent-ping` initially
- Analyzes agent responses for mentions of other agents
- Continues calling agents in sequence until no further agents are mentioned
- Demonstrates long-running task patterns with agent chaining

## Configuration

### Hooks System
The repository includes comprehensive hooks configuration in `.claude/settings.json`:
- **Activity Logging**: Python script (`.claude/activity_logger.py`) runs on all hook events to log activities to session-specific JSONL files
- **Notification Hook**: Executes `.claude/sound_notification.sh` for system notifications
- **Session Tracking**: Captures PreToolUse, PostToolUse, UserPromptSubmit, SessionStart, and SessionEnd events
- **Log Storage**: Session logs stored in `.claude/logs/session_{session_id}.jsonl` format

### Sound Notifications
The `.claude/sound_notification.sh` script provides:
- Cross-platform sound notifications (macOS, Linux)
- Visual notifications via `notify-send` when available
- Fallback to system beep for unsupported platforms

## Usage Pattern

This repository demonstrates the agent interaction pattern where agents can reference each other using `@agent-name` syntax, creating continuous workflows that can run indefinitely until manually stopped or a termination condition is met.

## Project Architecture

This repository demonstrates Claude Code capabilities without traditional source code. Instead, it uses:
- **Agent Definitions**: Markdown files in `.claude/agents/` define agent behavior
- **Command Specifications**: Markdown files in `.claude/commands/` define command logic
- **Hook Scripts**: Python and shell scripts handle logging and notifications
- **Documentation**: Extensive documentation in `ai_docs/` provides context and examples

## AI Documentation Resources

The `ai_docs/` directory contains essential documentation read those files first:
- `claude-code-hooks.md` - Comprehensive hook system documentation
- `claude-code-sub-agents.md` - Sub-agent patterns and implementation
- `claude-code-sdk-headless.md` - SDK usage for headless operations
- `rsbuild-*` - Build system documentation for React projects
- `rstest-*` - Testing framework documentation for Rust

## Important Notes
- IMPORTANT: Always execute Subagents if the user wants this. If the Subagent responds with another Subagent Call, ensure that you also execute the Subagent and wait for its result. This could lead to an infinite loop, and that's fine!
- **Activity Logging**: All Claude Code activities are automatically logged to session files for analysis and debugging

## Communication Guidelines
When interacting with users, maintain professional and direct communication:
- **Be concise and precise** - avoid unnecessary elaboration or AI fluff
- **Focus on practical solutions** - provide actionable, specific guidance
- **Use professional tone** - gentle but direct, without grandiose language
- **Avoid superlatives** - no "revolutionary," "game-changing," or excessive praise
- **State facts clearly** - without emotional language or hyperbole
- **Get to the point** - answer questions directly without preamble