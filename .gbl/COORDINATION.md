# GBL Distributed Coordination Protocol

The GBL agent system is now distributed. Multiple developers can run implementation loops concurrently on their own laptops. The system uses a central Postgres-backed coordinator on the GCP VM to handle ticket claims and merges.

This document explains how to set up your local environment and how the system works.

---

## 1. Local Setup

Every team member needs to configure their global `~/.claude/settings.json`.

1. Get the team's shared coordinator token from your lead (generated during deployment).
2. Edit `~/.claude/settings.json` and add the `env` block:

```json
{
  "env": {
    "GBL_COORDINATOR_URL": "https://your-gcp-vm:8420",
    "GBL_COORDINATOR_TOKEN": "your-shared-token-here",
    "GBL_DEVELOPER_ID": "your_github_username"
  }
}
```

**CRITICAL**: Your `GBL_DEVELOPER_ID` must be unique to you (preferably your GitHub username so the bot can assign issues to you). Do NOT commit this to the project's `.claude/settings.json` — it must be in your global config.

---

## 2. How Implementation Loops Work Now

When you run `/gbl-impl-loop`:

1. **Claim**: The loop asks the coordinator for the next available, unblocked ticket and claims it for you.
2. **Lease**: You get a lease (default 45 minutes).
3. **Heartbeat**: Every time the loop transitions (e.g. from engineer to reviewer), it sends a heartbeat to renew your lease.
4. **Complete**: When the PR merges, the loop tells the coordinator, which unlocks downstream tickets for the rest of the team.

### What if my laptop crashes or I close Claude?
Your lease will eventually expire (default 45 mins after the last heartbeat). Once it expires, the ticket becomes `available` again and another teammate's loop can claim it.

### Local Fallback Mode
If your internet goes down or the GCP VM is offline, you can switch to local-only mode:
Open `.gbl/state.local.json` and change `"coordination_mode": "remote"` to `"local"`.
*Warning: Do not do this if teammates are also working, or you will double-claim tickets.*

---

## 3. Merge Serialization

Only one person can deploy to production at a time. The coordinator uses a global **merge token**.

When your ticket reaches the `devops` phase (ready to ship):
1. The loop tries to acquire the merge token.
2. If another teammate has it, your loop will pause and wait.
3. Once you acquire it, your agent **rebases on main**, runs the test suite, creates the PR, merges it, and runs the canary check.
4. After the canary check completes, the token is released.

---

## 4. Visibility

Run `/gbl-status` at any time. It now shows the global team state:

```
📍 Team Status: IMPLEMENTATION

   👤 alice — Ticket #7 (Notification Service)
      → gbl-reviewer (15 min remaining on lease)
   👤 bob — Ticket #10 (Login Page)
      → gbl-designer (38 min remaining on lease)

   🔒 Merge Token: held by alice (12 min remaining)
```

You can see exactly what everyone is working on and where the bottlenecks are.
