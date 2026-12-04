# AANCER builder: knowledge files for a custom GPT or a project

Download these files and upload them as Knowledge (ChatGPT custom GPT or project, Claude project, Gemini Gem or skill). They are the same text the AANCER Builder MCP server serves.

| File | Download |
|---|---|
| Builder rules, complete | https://aancer.ai/dev/assistants/rules.md.txt |
| Developer documentation, complete | https://aancer.ai/dev/llms-full.txt |
| Developer index for AI assistants | https://aancer.ai/dev/llms.txt |
| Connector framework declarations | https://aancer.ai/dev/schemas/connector-framework.d.ts.txt |
| Pack manifest schema | https://aancer.ai/dev/schemas/pack-manifest.schema.json |
| Template schema | https://aancer.ai/dev/schemas/template.schema.json |
| Agent schema | https://aancer.ai/dev/schemas/agent.schema.json |
| Skill schema | https://aancer.ai/dev/schemas/skill.schema.json |
| Theme schema | https://aancer.ai/dev/schemas/theme.schema.json |
| Connector schema | https://aancer.ai/dev/schemas/connector.schema.json |
| Dashboard schema | https://aancer.ai/dev/schemas/dashboard.schema.json |
| Hook schema | https://aancer.ai/dev/schemas/hook.schema.json |
| App schema | https://aancer.ai/dev/schemas/app.schema.json |
| Theme tokens a pack may set (the only 35 allowed) and the 13 contrast pairs | https://aancer.ai/dev/manual/theme/allowed-tokens.md.txt |
| Theme token to UI map | https://aancer.ai/dev/manual/theme/token-map.md.txt |
| Theme contrast pairs | https://aancer.ai/dev/manual/theme/contrast-pairs.md.txt |
| English UI key catalog | https://aancer.ai/dev/manual/theme/locale-keys-en.json |
| Worked example: connector | https://aancer.ai/dev/assistants/examples/acme-tickets/connector/src/index.ts.txt |
| Worked example: template pack manifest | https://aancer.ai/dev/assistants/examples/acme-tickets/template-pack/manifest.json |
| Worked example: template | https://aancer.ai/dev/assistants/examples/acme-tickets/template-pack/content/ticket-comment-approval.json |

Better than uploads: connect the AANCER Builder MCP server `https://aancer.ai/mcp` (Streamable HTTP, no authentication). It always serves the current docs and checks packs with `validate_pack`. In ChatGPT: Settings, Apps and connectors, Advanced, Developer mode, then create a connector with that URL and no authentication.
