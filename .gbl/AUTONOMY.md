# GBL Autonomy Policy

Every agent reads this file at session start. It governs how agents handle gstack skills' interactive prompts when running inside an autonomous loop, where no human is watching.

---

## The Two Types of Interactivity

**Type A — chat questions (AskUserQuestion).** Inside a sub-agent session, the agent itself sees and answers these. They do not deadlock — but unprincipled self-answers are dangerous. Type A questions are answered using the Decision Policy below.

**Type B — out-of-band human actions.** A browser comparison board waiting for a click. A cookie picker waiting for "done". A CAPTCHA handoff. A deploy dry-run walkthrough. These DEADLOCK in an autonomous loop. Type B interactions must never be triggered inside a loop — they are handled in PM setup or at declared checkpoints (see Checkpoint Registry below).

---

## Decision Policy (Type A questions)

When a gstack skill asks a question mid-run, answer using these rules in order:

1. **Security or data-loss ambiguity → ESCALATE.** Never self-approve anything touching auth, crypto, payments, data deletion, or access control when the skill flags it as ambiguous. Write the escalation and exit (see Escalation Protocol).
2. **One-way door → ESCALATE.** If the decision is irreversible (schema migration shape, public API contract, deleting user data, choosing a third-party service), escalate. Two-way doors you may decide.
3. **Plan says so → follow the plan.** If `.gbl/plan/approved.md` answers the question, that IS the answer. Quote the section in your log.
4. **Codebase pattern exists → match it.** Existing conventions beat your preferences.
5. **Reversible options → pick the most reversible one** and log it.
6. **Completeness is cheap → prefer complete.** If the 100% solution costs <30 min over the 80% solution, do the 100%.
7. **Pure taste with no signal → pick the conservative option, log it as a TASTE DECISION** in your handoff. The PM reviews taste decisions in batch.

Every self-answered question MUST be logged in the agent's handoff JSON under `auto_resolved_decisions` with: the question, the answer, and which rule (1–7) justified it.

---

## Escalation Protocol

When rule 1 or 2 fires, or when you are blocked for any reason:

1. Write `.gbl/escalations/ticket-<N>-<agent>.json`:
```json
{
  "ticket": 7,
  "agent": "gbl-reviewer",
  "timestamp": "2026-06-10T15:30:00Z",
  "type": "security_ambiguity",
  "question": "Token comparison may be vulnerable to timing attack — /review flagged it, fix changes the auth interface",
  "options_considered": ["constant-time compare (changes interface)", "leave as-is (risk)"],
  "recommendation": "constant-time compare",
  "blocking": true
}
```
2. Set your handoff status to `"escalated"`.
3. Exit cleanly. Do NOT guess. Do NOT continue past the escalation.

The loop skill surfaces all escalations to the PM in main chat. The PM answers by editing the escalation file (adding a `"pm_decision"` field) and re-running the loop — the agent reads the decision and continues.

---

## Per-Skill Autonomy Rules

| Skill | Mode in loops | Rule |
|-------|--------------|------|
| `/autoplan` | autonomous | Encoded principles auto-resolve; taste decisions logged to handoff, NOT presented as a gate. One-way doors escalate. |
| `/plan-eng-review` | autonomous w/ policy | Answer questions per Decision Policy. Run `/plan-tune` during setup so routine questions are marked never-ask. |
| `/review` | autonomous w/ policy | Auto-fixes proceed. Ambiguous security/race findings → Rule 1 → escalate (verdict: REVISE). Never wave through. |
| `/cso` | autonomous | Pure audit. P1/P2 findings → automatic REVISE verdict, no question needed. |
| `/codex` | autonomous + preflight | Run `which codex && codex --version` first. If unavailable: log `codex_skipped: true` in handoff and continue — do NOT stall. |
| `/qa` | autonomous | Fix-and-verify loop is self-contained. Out-of-scope bugs → log, don't ask. |
| `/setup-browser-cookies` | NON-INTERACTIVE FORM ONLY | Always pass the domain: `/setup-browser-cookies staging.myapp.com`. NEVER call without args (opens picker UI = deadlock). Run once per session, not per ticket — cookies persist in the browse daemon. |
| `/browse` handoff | FORBIDDEN in loops | If browse hits CAPTCHA/MFA 3 times: escalate to PM, do not call `handoff`. |
| `/design-shotgun` | FORBIDDEN in loops | Checkpoint tickets only (see Checkpoint Registry). Autonomous design path: plan spec + DESIGN.md → `/design-html` directly. |
| `/design-consultation` | FORBIDDEN in loops | One-time PM setup task. If DESIGN.md missing when designer spawns: escalate, don't improvise a design system. |
| `/design-html` | autonomous, capped | Skip the "what needs to change?" loop. Instead: screenshot 3 viewports, self-assess against DESIGN.md + plan spec, fix, max 3 iterations, then hand to `/design-review` which audits objectively. |
| `/design-review` | autonomous w/ cap | CSS-only fixes free. If risk score >20% (the skill's own threshold): stop fixing, log remaining findings, continue pipeline. |
| `/ship` | autonomous, pre-answered | The review-gate question is pre-answered: our pipeline guarantees /review ran. Decisions persist per-branch. Optionally `gstack-config set skip_eng_review true` since gbl-reviewer is a harder gate. |
| `/land-and-deploy` | autonomous AFTER first run | First production deploy is a PM-supervised checkpoint (dry-run walkthrough). All subsequent runs autonomous. |
| `/document-release` | autonomous w/ defer | Mechanical updates: apply. Risky/subjective questions: DEFER — log to handoff under `doc_questions_deferred`, PM reviews in batch. Never block a ship on a docs question. |
| `/careful` | autonomous w/ policy | Override warnings ONLY for whitelisted build cleanups. NEVER override warnings on: force-push, DROP/TRUNCATE, git reset --hard, kubectl delete, prod-pointing commands. Those escalate. |
| `/investigate` | autonomous | Iron Law applies. 3 failed fixes → stop, escalate with findings. |
| `/spec` | autonomous | Its Codex quality gate self-iterates (blocks below 7/10 then redrafts) — let it run. |
| `/office-hours` | FORBIDDEN in loops | PM-only, main chat. The dialogue IS the value. |
| `/health`, `/freeze`, `/context-save/restore`, `/benchmark`, `/canary` | autonomous | No interaction surface. |
| `gbrain search/get_page/code-def/code-refs` (MCP) | autonomous | Reads are always safe. If remote unreachable: log `gbrain_unavailable: true`, continue WITHOUT memory — never stall on the brain. |
| `gbrain put_page` (MCP) | autonomous w/ hygiene | Read-write repos only. Never write secrets/customer data (no scanner on the MCP path). Follow MEMORY.md slug+tag conventions. |
| `/setup-gbrain` | FORBIDDEN in loops | PM-only at C0 — it asks where the brain lives and handles tokens. Agents must never re-run it or re-point the brain. |
| `/sync-gbrain` | PM at C0; re-runs ok | Idempotent code re-indexing. PM runs at C0 and optionally after large merges. |

---

## Checkpoint Registry

Some moments genuinely need a human. They are declared, scheduled, and batched — never ad-hoc:

| Checkpoint | When | What the PM does |
|-----------|------|------------------|
| **C0 — Project setup** | Before `/gbl-plan-loop` | Run `/office-hours` (product reframe), `/design-consultation` (writes DESIGN.md), `/plan-tune` (mark routine questions never-ask), `/setup-deploy`, first `/setup-browser-cookies <staging-domain>`, **gbrain wiring**: `/setup-gbrain` → Remote MCP path (paste company MCP URL + bearer token; optional split-engine local PGLite for code search), set repo policy read-write, `/sync-gbrain`, verify `gbrain doctor --json` → ok |
| **C1 — Plan approval** | End of planning loop | Review the evaluator's verdict + batched taste decisions. Approve or redirect. |
| **C2 — First deploy** | Ticket #1's devops step | Sit through `/land-and-deploy`'s one-time dry-run walkthrough. |
| **C3 — Visual exploration tickets** | Tickets labeled `needs:visual-exploration` | The loop pauses BEFORE the designer step, notifies PM. PM runs `/design-shotgun`, clicks approve on the board, resumes loop. Only major new pages/features get this label — routine UI goes autonomous via DESIGN.md + `/design-html`. |
| **C4 — Escalation queue** | Whenever `.gbl/escalations/` is non-empty | PM answers escalations in batch, re-runs loop. |
| **C5 — PR merge approval** | Before each `/land-and-deploy` (optional) | If `project.json` sets `"require_human_merge": true`, devops stops after `/ship` and waits. Default: false (autonomous merge after all gates pass). |

---

## Setup Commands (run once at C0)

```bash
# Tune question sensitivity so plan reviews don't drown autonomous runs
/plan-tune

# Our pipeline has a dedicated reviewer agent — relax ship's redundant gate
gstack-config set skip_eng_review true

# Crash recovery for long autonomous runs: auto WIP commits with structured context
gstack-config set checkpoint_mode continuous
# Keep WIP commits local (don't trigger CI on every checkpoint)
gstack-config set checkpoint_push false
```

If running under Conductor (parallel mode): set `GSTACK_ANTHROPIC_API_KEY` and `GSTACK_OPENAI_API_KEY` in Conductor's workspace env config — Conductor strips the canonical env var names from workspaces.
