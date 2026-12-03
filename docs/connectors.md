---
title: Connectors | AANCER Developers
description: Build an AANCER connector in TypeScript: the connector framework names, the scaffold, local runs and checks, three reference connectors, pack.json, network egress, signing on the developer edition and certification by AANCER.
---

## Connectors

A connector is an integration with one external system: actions (a workflow step calls them) and triggers (they start a workflow). Workflows, agents, chat tools and knowledge sources use them. AANCER offers 750+ connectors. Most of them come from the connector library that ships with each release, and an administrator installs them from the catalog with one click and no restart.

You can build your own connector for a system that is not covered, such as an in-house ERP or a regional service. You write it in TypeScript against the AANCER connector framework (`@aancer/connector-framework`), run each step on your machine, check it against the certification build's rules, package it as a **connector pack**, sign it with your developer key and install it on your developer edition. A connector pack is a signed pack with exactly one `connector` item, which `aancer-pack` builds from your code.

Connector code runs inside AANCER, so the rules are stricter than for other packs:

- **Customer editions (every edition except the developer edition)** load only connector packs signed with the platform key, that is, certified by AANCER. Any other signer is refused with `PACK_SIGNER_NOT_ALLOWED`.
- **The developer edition** also loads a connector pack signed with **your developer key**, and only while all of these hold, checked again on every import, activation and runner load:
  1. the installation is a developer edition;
  2. the active licence is a verified developer licence, not withdrawn;
  3. that licence was issued for this installation's fingerprint;
  4. your key is under Trust keys **ticked as a developer key**, unchanged since the import.

Removing your key under Trust keys, or unticking it, stops the connectors it signed at the next load. To ship a connector to customers, submit it for certification.

Outbound network access is denied by default. A connector reaches only the hosts it declares, and only through a saved connection whose outbound access is switched on.

## The framework

The framework package comes with the developer kit. Install it from the kit file:

```bash
npm install /absolute/path/to/aancer-connector-framework-<version>.tgz
```

The package version is the framework version of the automation runner it was taken from, so a connector compiles against the code that will run it. It ships one declaration file, `connector-framework.d.ts`, that resolves with `moduleResolution` `node10` and `node16`, and `STABILITY.md` (see Stability below). Read the declaration file without the kit: [connector-framework.d.ts](https://aancer.ai/dev/schemas/connector-framework.d.ts).

The documented names:

| Name | What it is |
|---|---|
| `createConnector({ displayName, description, logoUrl, authors, auth, actions, triggers, minimumSupportedRelease? })` | the connector; export its result from `src/index.ts` |
| `createAction({ auth, name, displayName, description, props, run })` | one action. `run(ctx)` returns the step's output |
| `createTrigger({ auth, name, displayName, description, type, props, sampleData, onEnable, onDisable, run, test, … })` | one trigger |
| `TriggerStrategy.POLLING`, `TriggerStrategy.WEBHOOK` | how a trigger is started |
| `ConnectorAuth.SecretText`, `.CustomAuth`, `.BasicAuth`, `.OAuth2` | what an administrator enters once per connection |
| `Property.ShortText`, `.LongText`, `.Number`, `.Dropdown`, … | the inputs of a step |
| `StoreScope`, `WebhookHandshakeStrategy`, `WebhookRenewStrategy`, `OAuth2AuthorizationMethod`, `OAuth2GrantType` | options |

What a step's `run(ctx)` gets: `auth` (the connection), `propsValue` (the inputs), `store` (`put`, `get`, `delete`, kept between runs), `files`, `server`, `webhookUrl`, `payload`.

Older names (`createPiece`, `PieceAuth`) are the same functions and still work; they are marked deprecated in the declarations. Use the names above.

Names you write in a pack (the installation maps them to its internal names; the old spellings are still accepted, and both spellings with different values are refused):

| Where | Write |
|---|---|
| connector package name | `@aancer/connector-<name>` |
| connector item of a pack | `connectorName`, `connectorVersion` |
| a workflow template step that calls a connector | `connectorName`, `connectorAction` |
| a template that starts from a connector trigger | `triggerType: "connector"`, `triggerConnector`, `triggerName` |

## Quick start

```bash
aancer-pack init connector my-items
```

```text
wrote /…/my-items — next: cd /…/my-items && npm install && npm run build, then aancer-pack connector run create_item --props test/props.create_item.json --auth test/auth.json
```

The name must match `^[a-z0-9][a-z0-9-]{1,62}$`; it becomes the package `@aancer/connector-my-items`. You get:

```text
my-items/
  package.json          @aancer/connector-my-items 0.1.0, depends on @aancer/connector-framework, TypeScript
  tsconfig.json         node16 modules, strict, output in dist/
  pack.json             displayName, description, category, egressHosts
  .gitignore            node_modules/, dist/, .aancer-run/, test/auth.json
  src/index.ts          createConnector(...)
  src/auth.ts           ConnectorAuth.CustomAuth: API key + optional base URL, a validate() call, a call() helper with timeout and retries
  src/lib/list-items.ts    action list_items (follows the API's pages)
  src/lib/create-item.ts   action create_item
  src/lib/new-item.ts      polling trigger new_item (keeps the last seen time in the store)
  test/props.create_item.json
  test/auth.example.json
  README.md
```

Then:

```bash
cd my-items
npm install /absolute/path/to/aancer-connector-framework-<version>.tgz
npm install
npm run build          # → dist/src/index.js
```

## Run and check it on your machine

### `connector run`: one step, locally

```bash
cp test/auth.example.json test/auth.json         # a key for a test account; auth.json stays out of git
aancer-pack connector run create_item --props test/props.create_item.json --auth test/auth.json
aancer-pack connector run list_items --auth test/auth.json
aancer-pack connector run new_item --hook test --auth test/auth.json
aancer-pack connector run new_item --hook enable --auth test/auth.json
```

For a webhook trigger, `--payload <file>` gives the request the trigger receives (`{ "body", "headers", "queryParams" }`).

It loads the **built** connector (`dist/src/index.js`; otherwise exit 2 "build the connector first"), fills `propsValue` as the runner does (defaults for missing values; a missing required value or an unknown property is exit 2 and names the properties), and runs one action, or one hook of a trigger (`--hook run|test|enable|disable`, default `run`). The result is printed as JSON, exit 0. If the step throws, it prints `<name> failed: <message>` with the stack frames of your project and exits 1.

The local stand-in: the store and written files live under `.aancer-run/` in the project; `server`, `flows` and `project` are local placeholders; agent tools and waitpoints are not available (they throw). Your step reaches the real network: point `baseUrl` at a sandbox.

`--auth` takes a JSON string for a secret-text key, or the fields (`{ "apiKey": …, "baseUrl": … }`) for custom auth, `{ "username", "password" }` for basic auth, or a complete connection value with a `type`.

### `connector check`: the certification build's rules

```bash
aancer-pack connector check
aancer-pack connector check --json
```

```text
OK: @aancer/connector-my-items 0.1.0 meets the certification build rules (<n> runtime packages, <n> files, <n> bytes)
```

It needs `npm` and access to the npm registry (it runs `npm ci` and `npm audit` in a temporary copy). It refuses, one line per problem, exit 2:

- inputs: the package name is not `@aancer/connector-<name>`, the version is not strict `x.y.z`, a `pack.json` field breaks the pack.json rules below, no dependency on `@aancer/connector-framework`, `package-lock.json` missing (commit it);
- the runtime dependencies: an `install`, `preinstall`, `postinstall` or `prepare` script (`prepare` is accepted for a package from a registry tarball), a native add-on (`*.node`, `binding.gyp`, `prebuilds/`), a symlink, a copy of the framework inside, a licence outside MIT, ISC, BSD-2-Clause, BSD-3-Clause, Apache-2.0, 0BSD, any known vulnerability, more than 2,000 packages, more than 20,000 files, a file over 32 MiB, more than 128 MiB in total;
- the build: `dist/src/index.js` missing, or compiled code that names the framework other than as a plain `require("@aancer/connector-framework")` (no subpath, no ESM `import`, no `.mjs`).

The framework comes from a local `.tgz`. A relative `file:` path to it (for example `npm i ../../fw.tgz`) works from any folder depth: `connector check` rebuilds the same relative layout in its temporary folder before `npm ci`.

## Reference connectors

Three complete connectors show the patterns. Their full source is public: [reference-connectors](https://aancer.ai/dev/manual/examples/reference-connectors/apikey-contacts/src/index.ts). Each imports only `@aancer/connector-framework`, and each comes with tests that run the **built** connector with `fetch` replaced and an in-memory store, so nothing leaves the machine.

| Folder | What it shows | Example host |
|---|---|---|
| [`apikey-contacts`](https://aancer.ai/dev/manual/examples/reference-connectors/apikey-contacts/src/index.ts) | an API key checked when the connection is saved, numbered pages, a list picker filled from the API, a polling trigger that never starts a flow twice for the same contact | `api.example.org` |
| [`oauth2-tasks`](https://aancer.ai/dev/manual/examples/reference-connectors/oauth2-tasks/src/index.ts) | `ConnectorAuth.OAuth2` with PKCE, cursor pages, retries on 429 and 5xx | `api.example.com` |
| [`webhook-events`](https://aancer.ai/dev/manual/examples/reference-connectors/webhook-events/src/index.ts) | a `TriggerStrategy.WEBHOOK` trigger that registers itself with the service, checks HMAC signatures, answers the URL check (`WebhookHandshakeStrategy.QUERY_PRESENT`) and renews daily (`WebhookRenewStrategy.CRON`) | `events.example.net` |

Each folder holds `pack.json`, `package.json`, `tsconfig.json`, `src/index.ts` and a test under `test/`.

### The API key connector, step by step

The key, checked when the connection is saved:

```ts
export const auth = ConnectorAuth.SecretText({
  displayName: 'API key',
  description: 'Settings → API keys in your Example Contacts account. Read access is enough for the trigger.',
  required: true,
  validate: async ({ auth }) => {
    try { await call(auth, '/me'); return { valid: true }; } catch (e) { return { valid: false, error: (e as Error).message }; }
  },
});
```

`call()` sends the key in a header, times out after 30 s and retries up to 3 times on 429 and 5xx (honouring `Retry-After`); a 401 or 403 becomes a sentence the user understands. `allPages()` follows `page=1..total_pages`.

A list picker filled with the connection the step uses:

```ts
const listProp = Property.Dropdown<string, true, typeof auth>({
  displayName: 'List', required: true, auth, refreshers: [],
  options: async ({ auth: conn }) => {
    if (!conn) return { disabled: true, placeholder: 'Choose a connection first', options: [] };
    const lists = await allPages<{ id: string; name: string }>(conn.secret_text, '/lists', 1000);
    return { options: lists.map((l) => ({ label: l.name, value: l.id })) };
  },
});
```

The action:

```ts
export const listContacts = createAction({
  auth, name: 'list_contacts', displayName: 'List contacts',
  description: 'Returns the contacts of a list, page by page up to the limit.',
  props: { listId: listProp, maxItems: Property.Number({ displayName: 'At most', required: false, defaultValue: 500 }) },
  async run({ auth, propsValue }) {
    const max = Math.min(Math.max(Math.trunc(propsValue.maxItems ?? 500), 1), 10_000);
    return { contacts: await allPages<Contact>(auth.secret_text, `/lists/${encodeURIComponent(propsValue.listId)}/contacts`, max) };
  },
});
```

The polling trigger keeps a high-water mark in the store: the newest `createdAt` seen, plus the ids seen at exactly that instant, so two contacts with the same time stamp across two polls are neither lost nor doubled. `onEnable` starts from "now" (contacts that already exist do not start the flow), `onDisable` deletes the mark, `run` returns the new contacts, `test` returns three samples.

```ts
export const newContact = createTrigger({
  auth, name: 'new_contact', displayName: 'New contact',
  description: 'Starts once for every contact added to the list.',
  type: TriggerStrategy.POLLING,
  props: { listId: listProp },
  sampleData: { id: 'c_1', email: 'person@example.org', name: 'A Person', listId: 'l_1', createdAt: '2026-01-01T00:00:00.000Z' },
  async onEnable({ auth, propsValue, store }) { /* store.put(MARK, { at: <newest createdAt>, ids: [<its id>] }) */ },
  async onDisable({ store }) { await store.delete(MARK); },
  async run({ auth, propsValue, store }) { /* fetch created_since=mark.at, keep the fresh ones, move the mark */ },
  async test({ auth, propsValue }) { /* three contacts */ },
});

export const exampleContacts = createConnector({
  displayName: 'Reference: API key contacts',
  description: 'Lists contacts page by page and starts a flow for each new contact.',
  logoUrl: 'https://api.example.org/logo.svg', minimumSupportedRelease: '0.0.0', authors: ['aancer'],
  auth, actions: [listContacts], triggers: [newContact],
});
```

Its `pack.json`: `{ "displayName": "Reference: API key contacts", …, "category": "Sales", "egressHosts": ["api.example.org"] }`.

Run its tests:

```bash
cd reference-connectors/apikey-contacts
npm install /absolute/path/to/aancer-connector-framework-<version>.tgz typescript
npm run build && npm test
aancer-pack connector check
```

The reference connectors are named `@aancer/connector-ref-<name>`; for your own connector use `@aancer/connector-<name>`.

## File layout

What you write:

```text
my-items/
  package.json         # name @aancer/connector-<name>, version x.y.z, main ./dist/src/index.js
  package-lock.json    # locked runtime dependencies
  pack.json            # pack metadata, see below
  tsconfig.json
  src/
    index.ts           # createConnector(...) export
    auth.ts
    lib/*.ts           # actions and triggers
  test/
```

What the signed pack contains:

```text
dev.my-items-0.1.0.ancpack
  MANIFEST.json        # pack manifest with one connector item
  MANIFEST.sig         # the signature (your developer key, or the AANCER platform key after certification)
  content/piece.tar    # the built connector: dist/, a cleaned package.json and the runtime dependencies
```

## Field reference

JSON Schema: [connector.schema.json](https://aancer.ai/dev/schemas/connector.schema.json) (the connector item spec)

### pack.json

| Field | Type | Required | Rules |
|---|---|---|---|
| `displayName` | string | yes | 1 to 80 characters. The name in the catalog |
| `title` | string | no | pack title. Default `<displayName> connector` |
| `description` | string | no | at most 300 characters. Default: the `package.json` description |
| `category` | string | no | `AI`, `Comms`, `Commerce`, `Core`, `Business`, `Finance`, `Productivity`, `Content`, `Developer`, `Support`, `Forms`, `HR`, `Payments`, `Marketing`, `Sales`, `Other`. Default `Other` |
| `licence` | string | no | `"required"` for a paid connector bound to one customer licence. Leave it out for a free connector. A paid connector's pack version gets the suffix `-l<first 8 hex of the licence id>` |
| `framework` | string | no | `major.minor` of the connector framework the connector is built against |
| `egressHosts` | string[] | no | at most 64 host names the connector calls (`host`, `*.domain`, optional `:port`). A bare `*` is refused. Every other host is blocked at run time. Default `[]` |
| `egressFromConnection` | object | no | `{ hostProp, portProp, defaultPort }`: take the host from the connection settings. For systems each customer hosts themselves |

### Connector item spec

This is what the build writes into the pack. You do not write it by hand, but it shows exactly what the installation checks.

| Field | Type | Required | Rules |
|---|---|---|---|
| `connectorName` | string | yes | `@aancer/connector-<name>`, name `^[a-z0-9][a-z0-9-]{1,62}$`. Must be unique on the installation |
| `connectorVersion` | string | yes | strict `x.y.z`, no pre-release |
| `displayName` | string | yes | 1 to 80 characters |
| `description` | string | no | at most 300 characters |
| `category` | string | yes | see the category list above |
| `archive` | string | yes | set by the build; do not edit |
| `framework` | string | yes | `major.minor` of the connector framework, written by the build |
| `egressHosts` | string[] | yes | at most 64. Hostname with optional `*.` prefix and `:port`. A bare `*` is refused |
| `egressFromConnection` | object | no | `{ hostProp (1 to 64), portProp (1 to 64), defaultPort (1 to 65535) }` |
| `licenceId` | string | no | lower-case UUID of the customer licence for a paid connector. Absent means free |
| `deps` | array | yes | the bill of materials: up to 2000 of `{ name, version, license }` |
| `build` | object | no | build facts recorded by the build |
| `knowledgeSource` | object | no | for a connector that feeds knowledge sets: `{ contract: 1, label (1 to 40), actions: { list, item, download, estimate? }, siteProps? (up to 5), sharedConnectionView? }`. Action names match `^[a-z][a-z0-9_]{0,63}$` |
| `metadata` | boolean | no | `true` when the archive root holds `aancer-metadata.json` |

No other fields are allowed.

### Network egress

There are two ways to let a connector reach the network:

1. **Fixed hosts** (`egressHosts`): for a cloud API such as `api.example.com` or `*.example.org`. When an administrator enables the connector, these hosts are added to the installation's allow-list.
2. **Host from the connection** (`egressFromConnection`): for a system each customer runs, such as an on-premises database. The administrator types host and port into the connection and switches its egress on. Only that `host:port` is allowed. Loopback, link-local and cloud metadata addresses are always blocked, and an address inside your own network is refused unless an administrator allows it.

At run time a connector reaches only the hosts of a **saved connection whose outbound access is switched on** (Admin → Connections). A call without one is refused by the installation's egress gate (`connector.egress … default-deny` in the audit log) and fails inside the connector with a plain `fetch failed`: check the hosts and the connection first.

Disable or uninstall removes the grant. Connections and credentials are kept.

### Authentication

The connector carries its own authentication: `ConnectorAuth.SecretText(...)`, `ConnectorAuth.CustomAuth({ props: {...} })`, `ConnectorAuth.BasicAuth(...)` or `ConnectorAuth.OAuth2(...)`. Secrets are stored encrypted in the connection.

## Sign and install on your developer edition

`aancer-pack connector pack` makes the connector pack on your machine: Node.js 20+ and `npm`, no repository, no container.

**Step 1: trust your developer key as a developer key (once per installation).**

```bash
aancer-pack trust-key --print
```

In the product: **Admin → Extensions** → **Add trust key**. Key id: the `pub-…` id printed. Label: anything. Public key: the PEM block. Tick **Developer key: may sign my own connectors on this development install** (the box shows on a developer edition only). Save. The list tags it "developer key". (`aancer-pack dev` against your developer edition does this for you the first time.)

**Step 2: build, pack and sign.**

```bash
npm run build
aancer-pack connector pack
```

```text
wrote …/dist-pack/dev.my-items-0.1.0.ancpack (dev.my-items 0.1.0, signed by pub-<12 hex>, <n> bytes archive, <n> runtime packages)
next: on a developer edition, trust this key as a developer key (aancer-pack trust-key --print), then import …
```

It applies the rules of `connector check` to a fresh `npm ci` of your lock, points the compiled `require("@aancer/connector-framework")` at the runner's framework, drops source files and maps, makes the archive, and writes `dist-pack/manifest.json`, `dist-pack/content/piece.tar` and the signed `dist-pack/<id>-<version>.ancpack`. `publisher.keyId` is always the id of the key it signs with. Options: `--key <private.pem>` (default `~/.aancer/dev-signing.key`, made on first use), `--out <dir>`, `--id <pack id>` (default `dev.<name>`), `--publisher <name>`. Exit `0` written, `2` a rule refused or the input is wrong (nothing written). It makes free packs only: a `pack.json` with `"licence": "required"` is refused (licence binding is done by certification).

Unlike certification, it does not load the built connector in a locked-down container; the installation loads it when you activate it.

**Step 3: verify (and optionally validate).**

```bash
aancer-pack verify dist-pack/dev.my-items-0.1.0.ancpack --pubkey ~/.aancer/dev-signing.pub
aancer-pack validate dist-pack/dev.my-items-0.1.0.ancpack --remote http://localhost   # the installation's checks, nothing stored
```

**Step 4: import and activate.**

**Admin → Extensions → Import pack** → choose the file → Import. The summary and the pack card say "Developer key: this development install only" (never "Certified" or "Platform"). Activate. The connector row turns Ready once the automation runner has loaded it (it needs the developer licence).

At import the installation runs the build rules again over the archive: the build must record 0 known vulnerabilities and 0 install scripts, no install script in any package of the archive, no `prepare` in the connector's own `package.json`, no native add-on files, permissive licences only.

**Before step 5: point it at a real API.** The scaffold's example host `api.example.com` does not exist on the internet. Put your API's host into `pack.json` `egressHosts` (and its address into the connection's Base URL), raise the version and pack again.

**Step 5: use it.** **Admin → Connectors → Catalog**: the connector is listed. Enable it (this opens its egress hosts), add a connection with a test account, and call an action from a workflow step, or start a workflow with its trigger.

To ship a fix, raise the version in `package.json` and repeat steps 2 to 4: a pack id plus version never changes (`PACK_VERSION_CONFLICT` for different content under a known version).

For a faster loop, `aancer-pack dev [dir] --target http://localhost --trust-key-on-target --watch` signs with your developer key, imports and activates on your developer edition, and does it again on every save.

### The same file on any other edition

Imported on an installation that is not a developer edition (or a developer edition without the developer licence, or with the key not ticked), the pack is refused with `PACK_SIGNER_NOT_ALLOWED` ("must be signed by the platform publisher"). Nothing is listed. To reach customers, a connector goes through certification.

## Submit for certification

Build and test the connector on your own machine. Then submit the source folder through the [AANCER partner programme](https://aancer.ai/partners). AANCER runs the build rules, a security review and the archive checks, builds the archive and signs the pack with the platform key. You get back a `conn.<name>-<version>.ancpack` file that any AANCER installation accepts.

### Install a certified connector pack

| Action | UI | API |
|---|---|---|
| Upload the pack | Admin > Connectivity > Connectors > **Add from files**, or Platform Settings > Extensions > **Import pack** | `POST /api/extensions/packs/import?activate=1` with the raw `.ancpack` bytes (`extensions.manage`) |
| Install from the release library | Catalog > **Install** | `POST /api/admin/connectors/install {"ids": ["<catalog id>"]}` (`connectors.install`) |
| Enable network access | Catalog > **Enable** | `POST /api/admin/connectors/{id}/enable` |
| Disable | Catalog > **Disable** | `POST /api/admin/connectors/{id}/disable` |
| Uninstall | Catalog > **Uninstall** | `POST /api/admin/connectors/uninstall {"ids": [...]}` |
| Browse | Admin > Connectivity > Connectors | `GET /api/admin/connectors/browse` (`connectors.view`) |

An installed connector is usable about 90 seconds later. No restart is needed. Then create a connection, and use the connector in a workflow, an agent or chat.

## Stability

`STABILITY.md` in the framework package says what you can rely on:

- A connector pack records the framework `major.minor` it was built against, and an installation loads it only when that equals its runner's; otherwise `PACK_FRAMEWORK_MISMATCH`. A different patch version always loads.
- Deprecated exports keep working until a new framework line removes them; removals are named in the release notes.

## Common errors

| Code | Message | Fix |
|---|---|---|
| `PACK_SIGNER_NOT_ALLOWED` | Connector packs must be signed by the platform key. This pack was signed by another key. | Outside the developer edition: submit the connector for certification. On the developer edition: add your key under Extensions > Trust keys with **developer key** ticked, and check the developer licence |
| `PACK_FRAMEWORK_MISMATCH` | |  Rebuild against the framework of the installation's runner |
| `PACK_SCHEMA_INVALID` | `/egressHosts/0: a bare '*' is not allowed; name the hosts` | List the real hosts |
| `PACK_SCHEMA_INVALID` | `/egressHosts/0: must be a hostname (optionally *.domain and :port)` | No scheme or path, just the host |
| `PACK_SCHEMA_INVALID` | `/items: a connector pack carries no other kinds` | Put other items in a separate pack |
| `PACK_CONTENT_FORBIDDEN` | The connector archive contains forbidden content: ... native addon (*.node) | Remove native dependencies |
| `PACK_PIECE_NAME_TAKEN` | A connector named ... is already installed on this platform. | Choose a unique connector name |
| `PACK_VERSION_CONFLICT` | Pack ... is already imported with different content. Bump the version. | Raise `version` in `package.json` |
| `PACK_LICENCE_REQUIRED` | This connector pack needs an active licence. | Activate the licence first |
| `PACK_LICENCE_MISMATCH` | This connector pack was issued for a different licence. | Request a pack issued for this installation |
| `CONNECTOR_NOT_INSTALLED` | Install this connector first, then enable it. | |
| `CONNECTOR_LICENCE_REQUIRED` | This connector is not part of your licence. | |
| `CREDENTIAL_REQUIRED` | Add the provider API key first. | Configure the connector |
| `EXTENSION_REFERENCED` | Enabled flows use this connector: ... | Disable those workflows first |
| Validation | A connector must declare at least one allowed egress host before it can be enabled. | Add `egressHosts` or `egressFromConnection` |

## Limits and editions

- One connector per pack. Archive at most 96 MiB, unzipped at most 128 MiB.
- Connectors are installation-wide. There is no per-workspace install.
- Connector packs for customers are signed by AANCER through certification. Partners submit them. On the developer edition you sign your own.
- Some catalog connectors are licensed and can be installed but not enabled without the matching licence feature. Paid partner connectors are bound to one customer licence.
- Check your edition on [aancer.ai/pricing](https://aancer.ai/pricing).
