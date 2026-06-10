# GBL Shared Memory Protocol (gbrain via remote MCP)

The team brain is a remote gbrain instance (MCP server on a company VM). Every agent reads from it before working and writes durable learnings back after working. Memory compounds across tickets, projects, sessions, and teammates — your colleague's pitfall from last month is your agent's warning today.

Every agent reads this file at session start, right after `AUTONOMY.md`.

---

## Architecture: Remote-first, split-engine

```
┌─ Company GCP VM ────────────────────────┐
│  gbrain (postgres) — THE team brain     │
│  exposed as MCP server (bearer token)   │
└──────────────△──────────────────────────┘
               │ MCP (HTTP)
   ┌───────────┴────────────┬───────────────────┐
   │ Your Claude Code        │ Teammate machines │
   │  ├─ PM (main chat)      │  (same MCP URL)   │
   │  └─ all 8 GBL agents    │                   │
   │                         │                   │
   │ Optional local PGLite   │                   │
   │  → code symbol search   │                   │
   │    only (split-engine)  │                   │
   └─────────────────────────┴───────────────────┘
```

- **Shared memory (decisions, patterns, pitfalls, incidents)** → ALWAYS the remote MCP brain. Never the local PGLite.
- **Code symbol search** (`code-def`, `code-refs` from `/sync-gbrain` indexing) → may use a local PGLite in split-engine mode for speed. Code index is derived data — safe to keep local, cheap to rebuild.

---

## Setup (one-time, checkpoint C0 — PM runs this)

Your remote MCP server is already registered in Claude Code. Three more steps wire gstack itself to it:

```bash
# 1. Point gstack's gbrain integration at the REMOTE brain (not local default).
#    Choose the "Remote gbrain MCP" path when asked "Where should your brain live?"
#    Paste your MCP URL + bearer token. Optionally accept the local-PGLite pairing
#    for split-engine code search.
/setup-gbrain

# 2. Set the repo trust policy to read-write for this company repo
#    (the skill asks once per repo; sticky across worktrees/branches)
#    Or directly:
~/.claude/skills/gstack/bin/gstack-gbrain-repo-policy set "github.com/<org>/<repo>" read-write

# 3. Index this repo's code + write the search-guidance block into CLAUDE.md
#    so every agent prefers gbrain search / code-def / code-refs over Grep
/sync-gbrain
```

`/sync-gbrain` writes a `## GBrain Search Guidance` block into `CLAUDE.md`. Do not remove it — it is what teaches every sub-agent to reach for the brain instead of grepping blind.

Optional team artifact sync (separate feature from the brain): `gstack-brain-init` pushes gstack state (plans, design docs, retros, learnings) to a private git repo with a defense-in-depth secret scanner. Recommended so the team shares plan artifacts, not just memory pages.

**Verification:** `gbrain doctor --json` must return `status: ok` against the remote before any loop starts. The plan-loop preflight checks this.

---

## MCP tool surface

After registration these are first-class typed tools (names follow `mcp__gbrain__*` in Claude Code):

| Tool | Use |
|------|-----|
| `gbrain search "<query>"` | Semantic search over the whole team brain |
| `gbrain get_page "<slug>"` | Fetch a specific page |
| `gbrain put_page --title --tags` | Write a page (only from read-write repos) |
| `gbrain code-def` / `code-refs` | Symbol definition / references (from /sync-gbrain index) |

Sub-agents access these because `settings.json` explicitly allowlists `mcp__gbrain__*` in every agent's tools — an agent with a `tools` field and no MCP entries CANNOT call the brain.

---

## Naming + tagging conventions (mandatory)

Slug format (prevents collisions when parallel agents write concurrently):
```
gbl/<project-slug>/<ticket-N|plan|retro>/<agent>/<kebab-short-title>
```

Tags on every page (comma-separated):
```
project:<slug>, ticket:<N>, agent:<name>, kind:<one of below>
```

| `kind:` | Meaning | Typical writer |
|---------|---------|----------------|
| `decision` | Architectural / product decision + rationale | specwriter (via PM), evaluator |
| `pattern` | Reusable code/design pattern that worked | engineer, designer |
| `pitfall` | Something that bit us; how to avoid it | engineer, reviewer, qa |
| `bug-pattern` | Confirmed bug class + detection heuristic | reviewer |
| `review-fp` | False-positive pattern (don't re-flag) | reviewer |
| `qa-flake` | Flaky test/page area + workaround | qa |
| `incident` | Deploy/canary incident + resolution | devops |
| `design` | Design decision (state copy, component choice) | designer |
| `spec` | Component spec (auto-archived by /spec) | ticketer |

---

## Per-agent memory contract

Every agent does SEARCH-BEFORE and WRITE-AFTER. Searches are cheap; do 2–4 per session. Writes are curated; do 0–3 per session.

| Agent | SEARCH before working | WRITE after working |
|-------|----------------------|---------------------|
| **gbl-specwriter** | `kind:decision` + `kind:pattern` for similar components across ALL team projects ("payment service architecture", "auth session decision"). Past plans for this project. | Nothing directly — decisions are written at plan approval (see plan-loop). |
| **gbl-evaluator** | `kind:decision` to verify the draft doesn't contradict standing team decisions. Past revision patterns ("common gaps notification specs"). | Recurring gap patterns it keeps catching (`kind:pitfall`). |
| **gbl-ticketer** | The spec corpus — `/spec` archives every spec for team-corpus recall and dedupes against existing issues automatically. | Nothing extra — /spec auto-archives. |
| **gbl-engineer** | Per CLAUDE.md guidance: `gbrain search` / `code-def` / `code-refs` INSTEAD of Grep for codebase questions. `kind:pitfall` + `kind:pattern` for the component area before writing code. | 1–2 durable learnings: a pattern that worked (`kind:pattern`) or a trap hit (`kind:pitfall`). NOT a diary of the ticket. |
| **gbl-designer** | `kind:design` for this project — past state-copy decisions, component conventions. | Notable design decisions made under Rule 7 (`kind:design`), so the next designer run is consistent. |
| **gbl-reviewer** | `kind:bug-pattern` + `kind:review-fp` for the files/areas under review — don't re-flag known FPs, do check known bug classes. | Confirmed new bug patterns (`kind:bug-pattern`); confirmed false positives (`kind:review-fp`). |
| **gbl-qa** | `kind:qa-flake` for affected pages; regression history for this area. | Bug→fix→regression-test triples worth remembering (`kind:qa-flake` or `kind:pitfall`). |
| **gbl-devops** | `kind:incident` for this deploy platform before first deploy of the day. | Any deploy failure or canary alert + resolution (`kind:incident`). |
| **PM (loops)** | — | Plan approval → write each major architecture decision as `kind:decision`. `/retro` output → `/learn` export → brain. |

---

## Write hygiene (what keeps the team brain useful)

1. **Search before write.** If a page already covers it: `get_page`, extend it, don't duplicate.
2. **Durable knowledge only.** "The notification queue needs idempotency keys because SES retries" is a page. "I implemented ticket 7 today" is not.
3. **Never write secrets.** No tokens, keys, connection strings, customer data, or `.env` contents — the MCP write path has NO secret scanner (only the git-sync path does). This is each agent's responsibility.
4. **Confidence gate.** Write only what you verified. Speculation poisons the shared brain for the whole team.
5. **Read-only repos:** if the repo trust policy is read-only, skip all writes silently and list intended writes in your handoff under `memory_writes_skipped` — the PM can promote them.
6. **Remote unreachable:** memory is an enhancer, not a dependency. If `gbrain doctor` fails mid-session: log `gbrain_unavailable: true` in the handoff, continue WITHOUT memory, never stall the pipeline. The PM gets it surfaced in /gbl-status.

---

## Concurrency (parallel mode)

- The slug convention (`.../<ticket-N>/<agent>/...`) makes concurrent writes collision-free by construction.
- Pages are last-write-wins — never have two agents edit the SAME page in one parallel batch; extend via new pages linked by tags instead.
- Searches are always safe concurrently.
