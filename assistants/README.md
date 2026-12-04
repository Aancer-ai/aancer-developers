# Teach your AI assistant to build for AANCER

Every kit below gives the assistant the same AANCER builder rules (`rules.md`) and connects it to the AANCER Builder MCP server, `https://aancer.ai/mcp` (Streamable HTTP, no authentication, read-only). The server serves the developer docs, the JSON schemas, the examples, the connector framework declarations and the theme reference, and it checks a pack with `validate_pack`.

All files are also online at `https://aancer.ai/dev/assistants/<path>`, and every file has a plain text copy at the same address with `.txt` appended.

| Assistant | Rules file (where it goes) | MCP connection (where it goes) |
|---|---|---|
| Claude (claude.ai, desktop) | Skill: zip `claude-skill/aancer-builder/` and upload it under Settings, Capabilities, Skills | Settings, Connectors, add a custom connector with the URL `https://aancer.ai/mcp` |
| Claude Code | `claude-code/CLAUDE.md` into your project as `CLAUDE.md`, or the skill folder into `~/.claude/skills/aancer-builder/` | `claude-code/.mcp.json` into the project root, or `claude mcp add --transport http aancer-builder https://aancer.ai/mcp` |
| ChatGPT | `chatgpt/instructions.md` into a custom GPT's Instructions; the files in `chatgpt/knowledge.md` as Knowledge | Settings, Apps and connectors, Advanced, Developer mode, create a connector with the URL `https://aancer.ai/mcp` and no authentication |
| Gemini (app) | Skill: upload `gemini/skill/SKILL.md` (a shorter version: Gemini fails every chat when a skill's instructions pass about 10,000 characters) plus the knowledge files, or a Gem with `rules.md` as instructions | (the app has no MCP; the skill files carry the docs) |
| Gemini CLI | `gemini/GEMINI.md` into your project as `GEMINI.md` | merge `gemini/settings.json` into `~/.gemini/settings.json` |
| Cursor | `cursor/.cursor/rules/aancer.mdc` into your project | `cursor/.cursor/mcp.json` into your project (or `~/.cursor/mcp.json`) |
| Windsurf | `windsurf/.windsurf/rules/aancer.md` into your project | merge `windsurf/mcp_config.json` into `~/.codeium/windsurf/mcp_config.json` |
| VS Code with GitHub Copilot | `vscode/.github/copilot-instructions.md` into your project | `vscode/.vscode/mcp.json` into your project |
| Codex CLI | `codex/AGENTS.md` into your project as `AGENTS.md` | merge `codex/config.toml` into `~/.codex/config.toml` |
| Zed | `zed/.rules` into your project | merge `zed/settings.json` into Zed's settings |
| Continue | `continue/.continue/rules/aancer.md` into your project | `continue/.continue/mcpServers/aancer.yaml` into your project |
| Any other assistant | paste `rules.md` as instructions | add an HTTP MCP server named `aancer-builder` with the URL `https://aancer.ai/mcp` |

Then ask, for example: "Build an AANCER connector with a webhook trigger and one action, using a secret-text API key, then a workflow template that uses it. Validate the pack."

## Keep them current

The rules and the docs come from `content/developers/` and are published with the site. When a format changes, the MCP server and the `.txt` files change with it; a skill or GPT with uploaded files needs the files uploaded again.
