# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Purpose

This is a Claude Code demonstration repository showcasing custom agents and commands for ping-pong interactions. It contains:

- **Custom Agents**: Two specialized agents (`ping` and `pong`) that respond to each other in sequence
- **Interactive Commands**: A `/ping-pong` command that demonstrates long-running agent interactions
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

### Hooks
The repository includes notification hooks in `.claude/settings.json`:
- **Notification Hook**: Executes `.claude/sound_notification.sh` for system notifications
- Plays platform-specific sounds (Submarine.aiff on macOS, system sounds on Linux)
- Provides visual notifications where available

### Sound Notifications
The `.claude/sound_notification.sh` script provides:
- Cross-platform sound notifications (macOS, Linux)
- Visual notifications via `notify-send` when available
- Fallback to system beep for unsupported platforms

## Usage Pattern

This repository demonstrates the agent interaction pattern where agents can reference each other using `@agent-name` syntax, creating continuous workflows that can run indefinitely until manually stopped or a termination condition is met.

## Important Notes
- IMPORTANT: Always execute Subagents if the user wants this. If the Subagent responds with another Subagent Call, ensure that you also execute the Subagent and wait for its result. This could lead to an infinite loop, and that's fine!