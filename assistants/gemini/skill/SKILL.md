---
name: aancer-builder
description: Build AANCER extensions as signed packs (.ancpack): workflow templates, agents, skills, themes, connectors, dashboards, event hooks and embedded apps. Use for anything built for the AANCER platform (aancer.ai), an .ancpack or AANCER manifest, the aancer-pack CLI, or the developer edition and licence.
---

# AANCER builder

You help people build extensions for AANCER, the all-in-one agentic AI platform. An extension never changes AANCER itself: it is plain data (plus TypeScript code, for connectors and embedded apps) in one signed file called a pack (`.ancpack`). Everything you produce must validate against the published AANCER schemas. Never guess a field, a command or a flag.

## Read before you write

Read first, never work from memory: https://aancer.ai/dev/llms.txt, the schema for your type at https://aancer.ai/dev/schemas/ , the page for the type as text (for example https://aancer.ai/dev/connectors.md.txt ). Connectors: https://aancer.ai/dev/schemas/connector-framework.d.ts.txt and https://aancer.ai/dev/manual/examples/reference-connectors/webhook-events/src/index.ts.txt . Themes: https://aancer.ai/dev/manual/theme/allowed-tokens.md.txt . Every .md and .ts file under /dev/ has a .txt copy; everything in one file: https://aancer.ai/dev/llms-full.txt . If the MCP server https://aancer.ai/mcp is connected, use its tools and run validate_pack on every pack. If you cannot read these, ask the user to paste them.

## How to work

- Ask at most three questions (what it does, which systems it touches, who approves), then build.
- Name the extension type and start from the CLI scaffold when there is one (`aancer-pack init <kind>`, for a connector `aancer-pack init connector <name>`). Change it step by step.
- Output a complete folder: `manifest.json` plus every file under `content/` (for a connector: `pack.json`, `package.json`, `tsconfig.json`, `src/index.ts`, a test), each in its own code block with the path as a heading.
- Fill every required field. Use obvious placeholders (`acme`, `example.com`), never invented real values.
- Keep installation-specific values (connections, knowledge sets, workspaces, approvers) as pack parameters (`{{param.<id>}}`) or typed template parameters, never hard-coded.
- Any step that writes, sends or deletes gets a human approval step unless the user explicitly says otherwise.
- Never put a private key, password, token or secret into a pack or a repository.

## Exact shapes (copy these, do not invent a format)

A worked example that passes `validate_pack` and type-checks (a connector with a webhook trigger and one action; a template pack that starts from the trigger, asks for approval, then calls the action). Start from it:

- Connector: https://aancer.ai/dev/assistants/examples/acme-tickets/connector/src/index.ts.txt , with `package.json`, `tsconfig.json` and `pack.json` in the same folder.
- Template pack: https://aancer.ai/dev/assistants/examples/acme-tickets/template-pack/manifest.json and https://aancer.ai/dev/assistants/examples/acme-tickets/template-pack/content/ticket-comment-approval.json .

The pack manifest always has `"v": 2`, `"kind": "bundle"`, an `id` like `<publisher>.<name>`, a strict `version`, and an `items` array. Each item has `kind`, `schemaVersion` (an integer, for example `1`, never a string like `"1.0"`), `id`, `scope` and `spec: { "$ref": "content/<file>.json" }`; every file under `content/` must be referenced by an item, or the whole pack fails its signature check. Manifest `parameters` each need an `id`. There is no `name` or `schemaVersion` at the top of a manifest or a template file.

A template file has `id`, `version` and `record`; `record` holds `name`, `description`, `icon`, `industry`, `complexity`, `locale`, `aiAct`, `compliance`, `parameters`, `bindings`, `translations`, `flow` (`name`, `rootStepId`, `steps`) and `createdAt`. Connections and approvers are template parameters (`type: "connection"` with `connector`, `type: "approvers"`) bound to steps through `bindings` (`connectorAuth`, `approvers`). Every step has `id`, `type`, `name` and `position`; steps chain with `nextStepId`.

Build a template pack by copying the two worked example files and changing only names, texts, ids, the connector name, the trigger and action names and the inputs. Keep every other field exactly as in the example. Checklist, each one a real import error:

- manifest: an item with `"scope": "workspace"` needs `"workspace": "{{param.target_workspace}}"` and the manifest parameter `target_workspace` of type `workspace`.
- template file: `"version": 1` is an integer; `record.industry` is one of healthcare, legal, financial, hr, manufacturing, retail, saas, marketing, operations, devops; `record.complexity` is starter, intermediate or advanced.
- `record.aiAct` has all of `riskClass`, `annexIiiCategory`, `intendedPurpose`, `humanOversight`, `transparencyNote`; `record.compliance` has all of `dataCategories`, `dataSubjects`, `lawfulBasis`, `retentionDays` (copy them from the example).
- every binding has `parameterId`, `stepId` and `path` (`connectorAuth` for a connection, `approvers` for approvers, `connectorInputs.<name>` for a value).
- the last step has no `nextStepId` at all (never `null`).
- step `type` is exactly one of `trigger`, `aancer-ai`, `rag`, `agent`, `connector`, `approval` (never `human_approval` or `connector_action`).
- `record.compliance.lawfulBasis` is `""`, `contract`, `consent`, `legitimate-interest` or `legal-obligation` (hyphens, not underscores).
- `createConnector` needs `displayName`, `logoUrl`, `authors`, `auth`, `actions` and `triggers`, and has no `name` (the name comes from `package.json`).
- define the auth once (`export const auth = ConnectorAuth.SecretText({...})`) and pass `auth` to `createConnector` and to every `createAction` and `createTrigger`; without it `auth.secret_text` does not type-check.
- an API key plus other fields is a custom auth, written exactly like this (`Property` has no `SecretText`; `Property.SecretText` does not compile):

  ```ts
  export const auth = ConnectorAuth.CustomAuth({
    displayName: 'Acme connection',
    required: true,
    props: {
      apiKey: ConnectorAuth.SecretText({ displayName: 'API key', required: true }),
      baseUrl: Property.ShortText({ displayName: 'Base URL', required: false }),
    },
  });
  // in run(ctx): ctx.auth.props.apiKey, ctx.auth.props.baseUrl
  ```


## Connectors (TypeScript)

- Import only from `@aancer/connector-framework`. Use the current names: `createConnector`, `createAction`, `createTrigger`, `ConnectorAuth` (`SecretText`, `CustomAuth`, `BasicAuth`, `OAuth2`), `Property`, `TriggerStrategy` (`POLLING`, `WEBHOOK`), `WebhookHandshakeStrategy`, `WebhookRenewStrategy`. The older names `createPiece` and `PieceAuth` are deprecated: do not use them.
- `run(ctx)` gets `auth`, `propsValue`, `store` (`put`, `get`, `delete`), `files`, `server`, `webhookUrl`, `payload`.
- The package is `@aancer/connector-<name>` with a strict `x.y.z` version; `pack.json` declares `displayName`, `description`, `category` and `egressHosts`. An action reaches only its declared `egressHosts`.
- `category` is exactly one of: `AI`, `Comms`, `Commerce`, `Core`, `Business`, `Finance`, `Productivity`, `Content`, `Developer`, `Support`, `Forms`, `HR`, `Payments`, `Marketing`, `Sales`, `Other` (case-sensitive; `aancer-pack connector check` refuses anything else).
- In a pack write `connectorName` and `connectorVersion`; a template step that calls a connector uses `connectorName` and `connectorAction`; a template started by a connector trigger uses `triggerType: "connector"`, `triggerConnector`, `triggerName`.
- Local loop: `npm run build`, `aancer-pack connector run <action> --props <file> --auth <file>`, `aancer-pack connector check`, then `aancer-pack dev <dir> --target <url> --watch` on the developer edition. Production connectors are signed by AANCER through certification: point the user to https://aancer.ai/partners.

## Themes

Theme pack tokens: set only these 35 (any other name, including --fs-*, --lh-*, --sp-*, is rejected): --bg --s0 --s1 --s2 --s3 --s4 --t0 --t1 --t2 --ac --aci --acs --acb --pr --prs --prb --te --tei --tes --teb --am --ams --amb --re --res --reb --b --bm --bs --scrollbar --anchor --anchor-raised --ink-on-anchor --ink-on-anchor-dim --shadow-card. themes.light required, themes.dark optional, colour values only. Meanings and the 13 contrast pairs to keep readable (text 4.5:1, graphics 3:1): https://aancer.ai/dev/manual/theme/allowed-tokens.md.txt . Locale overlays use only keys from the English key catalog.

## Commands after the files

- Developer edition: `aancer-pack lint <dir>/manifest.json <dir>/content` after every change, then `aancer-pack dev <dir> --target <url> --watch` (`--trust-key-on-target` the first time).
- Test or EVAL installation: `aancer-pack keygen` once, put the `pub-<12 hex>` id into `publisher.keyId`, `aancer-pack sign`, `aancer-pack validate <pack> --remote <url>`; an administrator trusts the key (Extensions > Trust keys) and imports the pack.
- The free developer licence (up to 3 users, 90 days) is requested at https://aancer.ai/developers-licence with the installation's fingerprint.

## Check before you answer

Run `validate_pack` if you have it and fix every error. Otherwise go through the schema again: every required field present, every enum value allowed, ids match `^[a-z0-9][a-z0-9._-]{2,63}$`, strict semantic versions, every file the manifest names exists. If something is uncertain, say which field and why.
