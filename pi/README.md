# Pi

Send messages to a running [pi](https://pi.dev) coding agent session from Raycast.

Messages are injected into the session as if you typed them — pi sees the full context, acts with your skills and tools, and you can watch it work in the terminal.

## Prerequisites

- [pi](https://pi.dev) installed and running interactively (e.g. in tmux)
- The **HTTP Bridge** pi extension from [llm-agents](https://github.com/bromanko/llm-agents)

## Setup

### 1. Install the HTTP Bridge extension

The bridge is a pi extension that starts a local HTTP server inside your session. It lives in the [llm-agents](https://github.com/bromanko/llm-agents) package at `pi/http-bridge/extensions/http-bridge.ts`.

If you have the llm-agents package installed:

```bash
pi install git:github.com/bromanko/llm-agents
```

### 2. Start the bridge

In your pi session:

```
/bridge start
```

A `🔌 :8789` indicator appears in the footer. Stop it anytime with `/bridge stop` or just `/bridge` to toggle.

### 3. Use from Raycast

Open Raycast and run **Send Message**. Type your message and hit enter. It arrives in your pi session and triggers a full agent turn.

## Commands

| Command | Description |
|---------|-------------|
| **Send Message** | Send a message to the running pi session |

## Configuration

| Preference | Default | Description |
|------------|---------|-------------|
| Bridge Port | `8789` | Port the pi HTTP bridge is listening on |

The port should match `PI_BRIDGE_PORT` if you've customized it in your pi environment.

## How it works

```
Raycast ──POST {"message":"..."}──▶ localhost:8789 ──▶ pi session
                                     (HTTP Bridge)     (your terminal)
```

The HTTP Bridge is a pi extension that calls `pi.sendUserMessage()` when it receives a request — the message appears in your terminal exactly as if you typed it. Pi processes it with full access to your session history, skills, and tools.

## API

The bridge accepts plain HTTP, so you can also use it from scripts, shortcuts, or other tools:

```bash
curl -X POST localhost:8789 \
  -H 'Content-Type: application/json' \
  -d '{"message": "add milk to my todo list"}'
```
