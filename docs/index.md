---
title: Build on AANCER | AANCER Developers
description: Build templates, agents, skills, themes, connectors, dashboards, hooks and embedded apps for AANCER. Formats, schemas, examples and a prompt for your AI.
---

## Build on AANCER

AANCER is an all-in-one platform for agentic AI that customers run in the cloud or on their own infrastructure. You can extend it without touching its code. Every extension is plain data in a signed file, called a pack. This section shows every format, with JSON Schemas, full examples, the install steps and the errors you may see. It is written so that a developer, or an AI assistant such as ChatGPT, Claude or Gemini, can produce a valid extension from it.

## What you can build

| Build | What it is | Page |
|---|---|---|
| Workflow templates | reusable workflows with typed parameters, deployed from the template gallery | [Templates](/developers/templates) |
| Agents | AI assistants with instructions, tools and limits, shipped as agent blueprints | [Agents](/developers/agents) |
| Skills | reusable instructions that shape how chat and agents work | [Skills](/developers/skills) |
| Themes | colours, fonts, logos, login page and UI wording | [Themes](/developers/themes) |
| Connectors | integrations with external systems, certified and signed by AANCER | [Connectors](/developers/connectors) |
| Dashboards | datasets, semantic models, charts, KPIs, tables and forms | [Dashboards](/developers/dashboards) |
| Hooks | start a workflow or agent when a platform event happens | [Hooks](/developers/hooks) |
| Embedded apps | your own web application inside AANCER, with single sign-on and data access | [Embedded apps](/developers/apps) |
| API and MCP | REST endpoints, and the MCP server for external AI clients | [REST API and MCP](/developers/api) |

## The pack model in one minute

- A **pack** is a ZIP file with the extension `.ancpack`. It holds `MANIFEST.json`, a signature `MANIFEST.sig`, and content files under `content/`.
- The manifest lists **items**. Each item has a `kind` (such as `template`, `skill` or `app`), a `schemaVersion`, an `id` and a `spec`.
- **Parameters** make a pack portable. Write `{{param.target_workspace}}` in a spec, and the administrator picks the workspace when activating the pack.
- You **sign** the pack with your own key using the `aancer-pack` CLI. An administrator adds your public key as a trust key once.
- Installing has three steps: **import** (checks everything, changes nothing), **activate** (installs the items), **retire** (removes them).
- A pack id plus version never changes. To ship a fix, bump the version.

```json
{
  "v": 2,
  "kind": "bundle",
  "id": "acme.business-skills",
  "version": "1.0.0",
  "title": "Acme business skills",
  "publisher": { "name": "Acme Example Ltd", "keyId": "pub-0123456789ab" },
  "items": [
    { "kind": "skill", "schemaVersion": 1, "id": "vendor-review", "scope": "install", "spec": { "$ref": "content/vendor-review.json" } }
  ]
}
```

Read [Packs](/developers/packs) for the full format.

## Build with your AI assistant

**Ready to use:** open the [AANCER Builder Gem in Gemini](https://gemini.google.com/gem/1-QrMUAZtHW0-ooIxLo6OXNqbvnTuxO0C?usp=sharing). It already knows the developer docs and every schema. Tell it what you want to build.

**Set up any assistant in two minutes:** the [assistant kits](https://aancer.ai/dev/assistants/README.md.txt) hold a ready rules file and the MCP connection for Claude, Claude Code, ChatGPT, Gemini, Gemini CLI, Cursor, Windsurf, VS Code with GitHub Copilot, Codex CLI, Zed and Continue. The rules alone, for any other assistant: [rules.md](https://aancer.ai/dev/assistants/rules.md.txt).

In Claude, ChatGPT, Cursor or VS Code, connect the [AANCER Builder MCP server](#connect-the-aancer-builder-mcp-server). Or copy this prompt into ChatGPT, Claude or Gemini. Replace the last paragraph with what you want to build.

```text
You are helping me build an extension for the AANCER platform.

Before you write anything:
1. Read https://aancer.ai/dev/llms.txt. It lists every AANCER developer page and schema.
2. Read https://aancer.ai/developers-packs and https://aancer.ai/dev/schemas/pack-manifest.schema.json.
3. Read the page and the JSON Schema for the extension type I need, for example
   https://aancer.ai/developers-templates and https://aancer.ai/dev/schemas/template.schema.json.

Rules:
- Use only fields that appear in the schema. Do not invent fields. Unknown fields are refused.
- Output a folder: manifest.json plus content/<file>.json for each item spec.
- Use "v": 2, "kind": "bundle", a pack id like "<publisher>.<name>", and a strict semver version.
- Never put real ids of an installation (connections, knowledge sets, workspaces, approvers) into a spec.
  Use pack parameters ({{param.<id>}}) or template parameters with bindings instead.
- Never put keys, tokens or passwords into any file.
- Check every limit in the field tables (lengths, counts, allowed values).
- After the files, list the commands to sign the pack with the aancer-pack CLI and the steps to
  import and activate it in a test installation.

What I want to build:
<describe it here, for example: "A workflow template that takes a support e-mail, classifies it
with a local model, asks a team lead to approve the reply, then sends it.">
```

Tips for good results:

- Name the extension type. "A workflow template", "an agent blueprint" and "an embedded app" lead to different formats.
- Paste back the exact import error if there is one. Every page has a "Common errors" table the assistant can use.
- Ask the assistant to validate each file against the JSON Schema before it answers.

## Connect the AANCER Builder MCP server

Your assistant can also use AANCER's public builder server directly. It reads the docs, the schemas and the examples, and it checks a pack before you sign it. It is read-only and needs no account.

- Endpoint: `https://aancer.ai/mcp` (Streamable HTTP, no authentication)
- Tools: `list_extension_types`, `get_docs`, `get_schema`, `get_example`, `validate_pack`, `search_docs`
- Prompt: `build_extension` walks the assistant through docs, schema, example, files and validation

| Client | How to connect |
|---|---|
| Claude (web and desktop) | Settings, Connectors, add a custom connector with the URL `https://aancer.ai/mcp` |
| Claude Code | `claude mcp add --transport http aancer-builder https://aancer.ai/mcp` |
| ChatGPT | Turn on developer mode for connectors, then create a connector with the URL `https://aancer.ai/mcp` and no authentication |
| Gemini CLI | Add `"aancer-builder": {"httpUrl": "https://aancer.ai/mcp"}` under `mcpServers` in `~/.gemini/settings.json` |
| Cursor, VS Code and other MCP clients | Add an HTTP server named `aancer-builder` with the URL `https://aancer.ai/mcp` |

Then ask, for example: "Use the AANCER builder tools to make a workflow template that triages supplier invoices with a human approval, and validate it."

`validate_pack` checks the published schemas and the pack structure. Your installation runs further checks on import: the signature, licence features and references to items that exist there.

## JSON Schemas

| Schema | Covers |
|---|---|
| [pack-manifest.schema.json](https://aancer.ai/dev/schemas/pack-manifest.schema.json) | the pack manifest |
| [template.schema.json](https://aancer.ai/dev/schemas/template.schema.json) | `template` item spec |
| [agent.schema.json](https://aancer.ai/dev/schemas/agent.schema.json) | `agent-blueprint` item spec, plus the REST agent configuration |
| [skill.schema.json](https://aancer.ai/dev/schemas/skill.schema.json) | `skill` item spec |
| [theme.schema.json](https://aancer.ai/dev/schemas/theme.schema.json) | `theme` item spec, plus `locale` |
| [connector.schema.json](https://aancer.ai/dev/schemas/connector.schema.json) | `connector` item spec |
| [dashboard.schema.json](https://aancer.ai/dev/schemas/dashboard.schema.json) | `dataset`, `model`, `widget` and `dashboard` item specs |
| [hook.schema.json](https://aancer.ai/dev/schemas/hook.schema.json) | `hook` item spec |
| [app.schema.json](https://aancer.ai/dev/schemas/app.schema.json) | `app` item spec, plus `link` and `card` |

All schemas use JSON Schema draft 2020-12.

## Examples

The [AANCER developers repository on GitHub](https://github.com/Aancer-ai/aancer-developers) holds a complete, valid pack for every type: two workflow templates, two agent blueprints, a skill, a theme, a connector source folder, a sales dashboard, a hook and two embedded apps with working app code. The examples and schemas are MIT licensed. The AANCER platform itself is proprietary.

## Developer edition

The developer edition is AANCER for building and testing on your own machine. It installs with one command, runs in a slim profile on a laptop with 16 GB of memory, and is ready on first run: the APIs answer without any click-through first.

```bash
bash install.sh --dev     # Docker Compose; add --dev-model 1.5b, 3b or 7b to pick the built-in model
bash setup.sh --dev       # Kubernetes
```

Options:

- `bash install.sh --dev --full` (Kubernetes: `bash setup.sh --dev --full`) also turns on the safety scanner and context compression. It needs the standard package, because the developer package leaves those images out, and about 8.4 GB of memory, so plan for 16 GB.
- `bash install.sh --dev --llm-url <address> [--llm-model <id>]` chats on your own OpenAI-compatible model server instead of the built-in model, which is then not downloaded. The address must be http or https, without credentials, on your own machine or private network, and the server must answer `<address>/models`. A cloud model or a server that needs an API key goes under **Admin > Models** instead. On Kubernetes, use an address the cluster can reach, not localhost.

The developer installer checks the machine first: at least 8 GB of memory (12 GB with `--full`), 2 CPU cores, and free disk of at least 10 GB or 2.8 times the image archive, whichever is larger. It stops with exit code `10` below these floors, `11` if the package signature does not verify, and `12` if `--full` is asked for on a package without the built-in model runtime. `aancer-pack doctor` runs the same checks on an existing installation. To save memory, the developer edition unloads the model after 2 minutes without use and loads it again on the next question.

### Developer licence

Without a licence the developer edition runs for one user. A free developer licence: up to 3 users, 90 days.

1. Copy your installation's fingerprint from the licence page and [ask for a developer licence](/developers-licence) for it.
2. Activate it on the licence page. The mail with your licence tells you the rest.

### Your own signed connectors

On the developer edition you sign connector packs with your own developer key. Add its public key under **Extensions > Trust keys** and tick **developer key**, or let `aancer-pack dev --trust-key-on-target` do it. They install only on your installation: the pack is bound to its install id, and both the gateway and the connector runner check it. Remove the key and those connectors stop. Every other edition installs only connector packs signed by AANCER. See [Connectors](/developers/connectors).

## Tools

- **aancer-pack CLI**: a compiled binary for Linux, macOS and Windows that scaffolds, lints, signs and test-runs packs, and gives every pack a unique build id. Available to partners and builders on request: [contact us](https://aancer.ai/contact). It includes `aancer-pack login --browser` for signing in through your installation's sign-in page, including single sign-on, `aancer-pack validate --remote` for your installation's import checks without installing, and `aancer-pack doctor`, which checks a developer installation and prints one `fix:` line per problem. See [Packs](/developers/packs#the-aancer-pack-cli).
- **AANCER Builder MCP server** at `https://aancer.ai/mcp`: `validate_pack` checks a pack against the schemas before you sign it. See [Connect the AANCER Builder MCP server](#connect-the-aancer-builder-mcp-server).
- **A developer installation**: run the developer edition on your laptop (see [Developer edition](#developer-edition)), or import your pack into an EVAL or test installation. Import checks everything and installs nothing until you activate. [Start a free EVAL](https://aancer.ai/contact?intent=eval).

## Start here

1. Read [Packs](/developers/packs).
2. Pick your type from the table above and copy its Quick start.
3. Sign with `aancer-pack`, import into a test installation, read the summary, activate.
4. Partners who want to publish in the certified catalog add `listing` and `declarations` and run `aancer-pack lint`. See the [partner programme](https://aancer.ai/partners).

## Limits and editions

Each page lists the limits for its type and any licence feature it needs, such as Embedded apps, Certified Agents or the MCP server. Check your edition on [aancer.ai/pricing](https://aancer.ai/pricing).
