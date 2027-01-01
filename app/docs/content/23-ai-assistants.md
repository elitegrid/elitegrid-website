# AI Assistants (MCP)

AI coding assistants guess at libraries they have not seen much of. EliteGrid runs a small **MCP server** that lets yours look things up in this manual instead. MCP (Model Context Protocol) is the standard way to give an assistant extra tools, and most coding assistants support it.

The address is:

```text
https://elitegrid.dev/mcp
```

It is free, needs no sign-in or API key, and can only read these docs. It cannot see or change your code.

---

## Connect your assistant

### Claude Code

Run this in a terminal, inside your project:

```bash
claude mcp add --transport http elitegrid https://elitegrid.dev/mcp
```

That adds it for you, in this project only. Add `--scope user` to have it in all your projects, or `--scope project` to share it with your team through a `.mcp.json` file you commit.

To check it, run `claude mcp list`. The `elitegrid` line should say **Connected**.

### Claude on the web and desktop

1. Open [claude.ai/customize/connectors](https://claude.ai/customize/connectors).
2. Click **+ Add**, then **Add custom connector**.
3. Enter `https://elitegrid.dev/mcp` and click **Continue**.
4. Under **Sign-in method**, pick **No sign-in**.
5. Click **Add**.

In a chat, turn it on from the **+** button, under **Connectors**.

On the Free plan you can have one custom connector. On Team and Enterprise plans an owner adds it first, in the organization settings.

### Cursor

Create `.cursor/mcp.json` in your project, or `~/.cursor/mcp.json` for all your projects:

```json
{
  "mcpServers": {
    "elitegrid": {
      "url": "https://elitegrid.dev/mcp"
    }
  }
}
```

### VS Code

1. Open the Command Palette and run **MCP: Add Server**.
2. Choose **HTTP (HTTP or Server-Sent Events)**.
3. Enter `https://elitegrid.dev/mcp`, and `elitegrid` as the server ID.

### Codex

Add this to `~/.codex/config.toml`:

```toml
[mcp_servers.elitegrid]
url = "https://elitegrid.dev/mcp"
```

To check it, type `/mcp` inside Codex.

### Any other assistant

If it supports remote MCP servers, give it the address above. The transport is **Streamable HTTP**, sometimes just called "HTTP", and there is no authentication to set up.

---

## Try it

Ask for something in your own words, and name EliteGrid so the assistant knows where to look:

- "Using the EliteGrid docs, add a sortable, filterable table of these orders to this page."
- "Check the EliteGrid docs: how do I freeze the first column?"
- "My EliteGrid header does nothing when I click it. Look up why."

The assistant should show that it called an `elitegrid` tool. If it answers without one, it answered from memory: ask it again to use the EliteGrid docs.

---

## What it can do

| Tool | What it returns |
| --- | --- |
| `search_docs` | The pages and sections that best match a question |
| `get_doc_page` | One section of a page, with the code for your framework |
| `get_example` | A code example for one feature, with the modules it needs |

Each tool takes your framework, so a Vue project gets Vue code. Each also takes the EliteGrid version you have installed. If that version is not the one the docs describe, the answer starts with a warning.

---

## Gotchas

- **Opening the address in a browser shows an error.** That is expected: it answers assistants, not browsers.
- **It knows released features only.** An option added after the latest release is not in the answers yet.
- **It reads the docs, not your project.** Your assistant still has to read your code itself.

What the server receives, and what happens to it, is on the [privacy page](/privacy).
