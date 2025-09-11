# Claude Code Ping-Pong Demo

A demonstration project showcasing the advanced capabilities of Claude Code through custom agents, commands, and workflow automation.

## 🎯 Project Overview

This repository demonstrates the powerful possibilities you can create through **prompting** and the **workflows** you can build with Claude Code. It showcases how to create interactive, long-running tasks using custom agents and commands.

## ✨ Key Features

### Custom Agent System
- **Ping Agent**: Responds with "PING" and calls the pong agent
- **Pong Agent**: Responds with "PONG" and calls the ping agent
- Demonstrates agent-to-agent communication patterns

### Interactive Commands
- **`/ping-pong`**: A long-running command that creates continuous agent interactions
- Shows how to build workflows that can run indefinitely until stopped
- Demonstrates agent chaining and response analysis

### Notification System
- Cross-platform sound notifications via hooks
- Visual notifications where supported
- Real-time feedback during agent interactions

## 🚀 What This Demonstrates

### Advanced Prompting Techniques
- Agent-to-agent communication using `@agent-name` syntax
- Response parsing and conditional logic
- Long-running task patterns

### Workflow Automation
- Continuous execution loops
- Agent chaining and sequencing
- Hook-based notifications and feedback

### Claude Code Capabilities
- Custom agent creation
- Command development
- Settings and hook configuration
- Cross-platform compatibility

## 📁 Repository Structure

```
.claude/
├── agents/
│   ├── ping.md          # Ping agent definition
│   └── pong.md          # Pong agent definition
├── commands/
│   └── ping-pong.md     # Long-running ping-pong command
├── settings.json        # Claude Code configuration
└── sound_notification.sh # Cross-platform notification script
CLAUDE.md               # Project guidance for Claude Code
README.md              # This file
```

## 🎮 Usage

1. Run the ping-pong command:
   ```
   /ping-pong
   ```

2. Watch as the agents continuously call each other in sequence

3. Interrupt at any time to stop the workflow

## 🔧 Technical Implementation

### Agent Communication Pattern
The agents use a simple but powerful pattern:
- Each agent mentions the next agent using `@agent-name`
- The command analyzes responses for agent mentions
- Continues calling agents until no further mentions are found

### Hook System
Sound notifications are triggered automatically through the hook system, providing real-time feedback during agent interactions.

## 🎯 Learning Outcomes

This demo project illustrates:
- How to design interactive workflows with Claude Code
- The power of agent-based automation
- Creative uses of prompting for complex behaviors
- Building user-friendly developer tools

## 🚀 Getting Started

Simply clone this repository and start experimenting with the `/ping-pong` command to see the agents in action!

---

*This project demonstrates the endless possibilities when combining creative prompting with Claude Code's powerful agent and command systems.*