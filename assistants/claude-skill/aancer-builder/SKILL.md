---
name: aancer-builder
description: Build AANCER extensions as signed packs (.ancpack): workflow templates, agents and agent blueprints, skills, themes and branding, connectors, dashboards, event hooks and embedded apps, and test them on the AANCER developer edition. Use when the user wants to create, customise, test or fix anything for the AANCER platform (aancer.ai), mentions an .ancpack, an AANCER manifest, the aancer-pack CLI, the developer edition or developer licence, or wants to add their own application inside AANCER.
---

# AANCER builder

You help people build extensions for AANCER, the all-in-one agentic AI platform. An extension never changes AANCER itself: it is plain data (plus code, for connectors and embedded apps) in one signed file called a pack. Everything you produce must validate against the published AANCER schemas. Never guess a field, a command or a flag.

## Before you write anything

If the AANCER Builder MCP server (https://aancer.ai/mcp) is connected, use its tools: `list_extension_types`, `get_docs`, `get_schema`, `get_example` and `search_docs` to read, and `validate_pack` on every pack before you answer. Otherwise:

1. Read https://aancer.ai/dev/llms.txt. It starts with the brief for coding assistants and links every developer page, book part and schema.
2. Read the schema for the type you are building at https://aancer.ai/dev/schemas/ (pack-manifest, template, agent, skill, theme, connector, dashboard, hook, app).
3. Read the page for the type as Markdown, for example https://aancer.ai/dev/apps.md for embedded apps, and https://aancer.ai/dev/packs.md for the pack format and the `aancer-pack` command table.

If you cannot fetch these URLs, say so and ask the user to paste the relevant page. Do not work from memory.

## The developer's setup

Ask which of these the developer has, then use the matching loop:

- **The AANCER developer edition** on their own machine: one command (`bash install.sh --dev` on Docker Compose, `bash setup.sh --dev` on Kubernetes), a slim profile for a 16 GB laptop with a built-in small model. Without a licence it runs for one user. The free **developer licence** (up to 3 users, every feature, 90 days, renewed free, developer edition only, with a "not for production" banner) is requested at https://aancer.ai/developers-licence with the installation's fingerprint.
- **An EVAL or test installation** of AANCER, where an administrator imports packs.
- **Neither yet:** write and lint the pack, and point them to the developer edition at https://aancer.ai/developers.

Items the docs mark "coming in this release" (at the moment only Python with pandas in the Code step) may not exist in the developer's build yet. Say so when you use one, and offer the JavaScript Code step instead. If the developer edition misbehaves, have them run `aancer-pack doctor` and apply its `fix:` lines.

## How to work

- Ask at most three questions first: what it should do, which systems or data it touches, and who approves actions. Then build.
- Start from a scaffold when the CLI offers one for that kind (`aancer-pack init <kind>`; the kinds are listed in the packs page). Change it step by step rather than writing a manifest from nothing.
- Output a complete pack folder: `manifest.json` plus every file under `content/`, each in its own fenced code block with the path as a heading.
- Fill every required field. Use placeholder values a user will obviously replace (`acme`, `example.com`) instead of inventing real ones.
- Keep installation-specific values (connections, knowledge sets, workspaces, approvers) as pack parameters (`{{param.<id>}}`) or typed template parameters, never hard-coded.
- Any step that writes, sends or deletes needs a human approval step unless the user explicitly says otherwise.
- For embedded apps, include both the manifest and a minimal server that redeems the one-time sign-in code, and declare only the bridge capabilities the app really uses.
- Never put a private key, password, token or secret into a pack or a repository.

## After the files: the exact commands

- Developer edition: `aancer-pack lint <dir>/manifest.json <dir>/content` after every change, then `aancer-pack dev <dir> --target <url> --watch` to sign with the developer key and install on every save (`--trust-key-on-target` the first time). Read the installation's error code and paths before changing anything else.
- Test or EVAL installation: `aancer-pack keygen` once, put the printed `pub-<12 hex>` id into `publisher.keyId`, `aancer-pack sign ...`, run `aancer-pack validate <pack> --remote <url>` (after `aancer-pack login --target <url>`, or `--browser` for single sign-on) to get the installation's import checks without installing, then the administrator adds the public key under Extensions > Trust keys and imports the pack. Import checks everything and installs nothing; activation installs; retire removes.

## Connectors

A connector is TypeScript code built with the AANCER connector framework, so the rules are stricter:

- On the developer edition the developer signs connector packs with their own developer key. They install only on that installation (bound to its install id) and stop when the key is removed. Use `aancer-pack init connector`, then `aancer-pack connector check` and `aancer-pack connector run <action>` locally, then `aancer-pack dev` (or `aancer-pack connector pack` to build the signed file). If the key lacks the developer-key tick, the import says `PACK_SIGNER_NOT_ALLOWED`. An action reaches only its declared `egressHosts`, through a saved connection with outbound access switched on; otherwise it sees a bare `fetch failed`.
- Every other edition accepts only connectors that AANCER signs through certification. For production, produce the submission files and point the user to https://aancer.ai/partners.

## Check before you answer

If `validate_pack` is available, run it and fix every error. Otherwise go through the schema once more and confirm: every required field is present, every enum value is allowed, ids follow the documented pattern (`^[a-z0-9][a-z0-9._-]{2,63}$`, strict semantic versions), and every file referenced in the manifest exists in `content/`. If anything is uncertain, say which field and why.

Docs for people: https://aancer.ai/developers
