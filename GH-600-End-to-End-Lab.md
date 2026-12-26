# GH-600-End-to-End-Lab.md

# GH-600 End-to-End Hands-On Lab: Developing in Agentic AI Systems
This Markdown lab walks you step by step through every topic on the **GH-600: Developing in Agentic AI Systems** exam using one practice repository (`gh-600-capstone`). Every step clearly shows **which GH-600 exam topic** you are practicing and **what to do in plain language**.
---## Overview & End-to-End Coverage Map### Before You Start (Quick Setup)1. Create a new private GitHub repository named `gh-600-capstone` on a paid GitHub Copilot plan (Pro, Pro+, Business, or Enterprise).2. Turn on **GitHub Copilot cloud agent**, **GitHub Copilot code review**, and **GitHub Copilot Memory** in your repository or organization settings.3. Install and sign in to **GitHub Copilot CLI** (`copilot login`) if you also want to practice the local terminal steps.4. Clone the repo to your computer and add a simple Node.js or Python app with a working test suite on your **default branch** (`main`).
### How This Lab Maps to the 6 Exam Domains
| Lab Module | Official GH-600 Domain & Weight | Topics Practiced in Plain Terms |
| :--- | :--- | :--- |
| **Module 1** | **Prepare agent architecture and SDLC processes** (15–20%) | Writing clear task rules, layering repo/folder instructions, separating planning from coding, and targeting a non-default branch |
| **Module 2** | **Implement tool use and environment interaction** (20–25%) | Setting up the agent runner environment, connecting MCP tools, testing registry allowlists, managing the firewall, and reviewing agent PRs |
| **Module 3** | **Manage memory, state, and execution** (10–15%) | Saving repo facts vs. personal preferences, importing memories, handling expired/stale citations, and saving progress files so work does not repeat |
| **Module 4** | **Perform evaluation, error analysis, and tuning** (15–20%) | Reading session logs, spotting CI/security signals, sorting failures into the 3 root-cause types, and creating an Agent Skill |
| **Module 5** | **Orchestrate multi-agent coordination** (15–20%) | Running parallel agents without file clashes, using subagents and `/fleet`, fixing merge conflicts, rolling back bad runs, and retiring old agents |
| **Module 6** | **Implement guardrails and accountability** (10–15%) | Blocking risky commands with deterministic hooks, limiting `GITHUB_TOKEN` permissions, and keeping human approval on PRs and workflows |
---## Module 1: Prepare Agent Architecture & SDLC Processes (15–20%)### Step 1.1 — Layer Repository, Folder, and Path Instructions* **GH-600 Topic Covered:** Defining inputs, outputs, and acceptance criteria; scoping instructions across the repo (`.github/copilot-instructions.md`, `.github/instructions/*.instructions.md`, and nested `AGENTS.md`).* **What to do:** Create three small instruction files so Copilot knows which rules apply everywhere and which rules apply only to specific folders:
1. **Repo-wide rules (`.github/copilot-instructions.md`):**
   ```markdown
   # Repository Standards
   - Always run the test suite before finishing any task.
   - List inputs, outputs, and acceptance criteria in every PR description.
   - Never change database schema files without an approved plan file first.
   ```
2. **Folder/file-pattern rules (`.github/instructions/api.instructions.md`):**
   ```markdown
   ---
   applyTo: "src/api/**"
   ---
   # API Layer Rules
   - Validate all incoming payloads with strict schema checks.
   - Return structured errors with an `errorCode` and `requestId`.
   ```
3. **Nested team/module rules (`AGENTS.md` at repo root and `src/billing/AGENTS.md`):**
   * In root `AGENTS.md`, list your normal build and test commands.
   * In `src/billing/AGENTS.md`, write that money math must use integer cents—when Copilot edits `src/billing/`, the closest `AGENTS.md` overrides higher-level `AGENTS.md` files.
### Step 1.2 — Separate Planning from Execution with a Read-Only Planner Agent* **GH-600 Topic Covered:** Separating planning from execution; designing custom agent profiles with least-privilege tool access.* **What to do:** Create `.github/agents/implementation-planner.agent.md` and give it only `read` and `search` tools so it can write a plan without editing code:
```markdown
---
name: implementation-planner
description: Writes a clear implementation plan with risks and test steps without editing any files.
tools: ["read", "search"]
---
You are a software planner. When given a task:
1. Read the relevant files and dependencies.
2. Write a Markdown plan listing target files, inputs/outputs, edge cases, and test checks.
3. Do not edit code or suggest unverified libraries.
```
### Step 1.3 — Target a Non-Default Branch & Gate Execution Behind Human Approval* **GH-600 Topic Covered:** Branch-scoped agent execution; human validation gates before risky changes run.* **What to do:**
  1. Push and merge the files from Steps 1.1 and 1.2 into your **default branch** (`main`) so Copilot cloud agent can find them.
  2. Create a release branch named `release/1.4` from `main`.
  3. Open `https://github.com/copilot/agents`, pick `gh-600-capstone`, select **`release/1.4`** in the branch dropdown, and choose **`implementation-planner`**.
  4. Ask it to plan a `/health` endpoint for `release/1.4`.
  5. **Check your result:** Confirm the agent outputs a plan you can review without changing files, and confirm it targets `release/1.4` instead of `main`.
---## Module 2: Implement Tool Use & Environment Interaction (20–25%)### Step 2.1 — Pre-Install Tools in `.github/workflows/copilot-setup-steps.yml`* **GH-600 Topic Covered:** Preparing the agent execution environment; default-branch requirement for setup workflows; least-privilege setup permissions.* **What to do:** Create `.github/workflows/copilot-setup-steps.yml` and **merge it into `main` (your default branch)**—Copilot cloud agent ignores this file until it lives on the default branch and uses the exact job name `copilot-setup-steps`:
```yaml
name: "Copilot Setup Steps"

on:
  workflow_dispatch:
  push:
    paths:
      - .github/workflows/copilot-setup-steps.yml

jobs:
  copilot-setup-steps:
    runs-on: ubuntu-latest
    timeout-minutes: 15
    permissions:
      contents: read
    steps:
      - name: Checkout repository
        uses: actions/checkout@v4
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: "20"
      - name: Install dependencies
        run: npm ci
```
### Step 2.2 — Connect MCP Servers & Check Registry Allowlist Policies* **GH-600 Topic Covered:** Integrating MCP servers and secrets; enforcing organization MCP registry policies (`Allow all` vs. `Registry only`).* **What to do:**
  1. Open **Settings > Copilot > Cloud agent** (or shared repo MCP settings) and inspect the built-in MCP servers (`github` and `playwright`).
  2. Add an approved MCP server (or define `mcp-servers` inside a custom `.agent.md` file) and save any API keys as repository secrets starting with `COPILOT_MCP_`.
  3. Understand the two admin policy choices:
     * **Allow all (default):** Registry servers show up as recommended, and developers can still use other MCP servers and Copilot connectors.
     * **Registry only:** Only servers listed in your organization's MCP registry can run; unlisted servers and Copilot connectors are blocked.
### Step 2.3 — Run an Issue-to-PR Workflow & Test the Agent Firewall* **GH-600 Topic Covered:** Autonomous issue-to-PR execution; outbound internet firewall rules and custom domain allowlists.* **What to do:**
  1. Check **Settings > Copilot > Cloud agent > Internet access** and make sure the firewall is enabled.
  2. Open a new GitHub issue titled *"Implement `/health` endpoint per approved plan"* with clear acceptance criteria and assign it to **Copilot**.
  3. Confirm Copilot creates a `copilot/` branch and opens a draft PR.
  4. **Firewall test:** Comment `@copilot` on the PR asking it to fetch schema JSON from an unlisted domain (such as `https://api.example.internal/schema`). Check the firewall warning added to the PR showing the blocked URL, then add that host to the firewall allowlist.
---## Module 3: Manage Memory, State & Execution (10–15%)### Step 3.1 — Save Repository Facts vs. Personal Preferences* **GH-600 Topic Covered:** Differentiating short-term session memory, long-term repository memory, and personal user memory; memory scoping controls.* **What to do:** Test both memory scopes:
  1. In Copilot Chat or a PR comment (`@copilot`), save a **repository-level fact**:
     > *"Remember as a repository fact that integration tests require `TEST_DB_MODE=sqlite` and live in `tests/integration/`."*
  2. Save a **user-level preference**:
     > *"Remember as my personal preference that I like short unified diffs when reviewing plans."*
  3. Open your personal Copilot Memory settings and review the four scope options: **User memories allowed**, **Repository memories allowed**, **User and repository memories allowed**, and **Don't use memories**.
### Step 3.2 — Bulk-Import Memories with Copilot CLI* **GH-600 Topic Covered:** Seeding and auditing structured memories via CLI; enabling memory in non-interactive runs.* **What to do:** Create a `seed-memories.jsonl` file and run a safe dry-run import:
```bash
copilot memories import ./seed-memories.jsonl --dry-run --on-conflict skip --output json
```

*Remember:* When running non-interactive CLI prompts (`copilot -p "..."`), memory is off by default unless you pass `--enable-memory`.
### Step 3.3 — Handle Stale Citations, Expiration & Durable Progress Files* **GH-600 Topic Covered:** Detecting stale or conflicting context; memory expiration/pruning rules; preventing context drift with durable repository artifacts.* **What to do:**
  1. **Stale citation check:** Rename `tests/integration/` to `tests/e2e/` on `main`. Before using a stored memory, Copilot checks its file citations against the current branch so outdated paths are caught instead of blindly trusted.
  2. **Deletion vs. downvoting:** Ask Copilot in chat to *"forget"* the old memory—Copilot can **downvote** a memory via chat, but **cannot delete it** immediately; you must delete it in Settings.
  3. **Expiration rules:** Memories expire after **90 days** by default (reading a memory does not reset the clock; upvoting/reinforcing it does). Admins can set repo-fact retention between **7 and 180 days**, while personal preferences always stay at 90 days.
  4. **Durable progress file:** Write multi-step task status to a tracked file (like `.github/plans/feature-status.md`) instead of relying only on chat history so a new session can pick up where the last one stopped without repeating work.
---## Module 4: Perform Evaluation, Error Analysis & Tuning (15–20%)### Step 4.1 — Read Session Logs & Check Automated Scanning Signals* **GH-600 Topic Covered:** Inspecting execution traces, plans, and session logs; combining test results with automated code/secret scanning signals.* **What to do:**
  1. Open your draft PR from Module 2 and click **View session** in the PR timeline to open the session log.
  2. Read the log from top to bottom:
     * **Setting up environment:** Confirm `copilot-setup-steps` ran and verify which MCP servers started.
     * **Tool calls & plan:** Check each tool call, its inputs, and its outputs.
     * **Quality & security signals:** Review CI unit test results alongside automated code scanning and secret scanning checks on the PR.
### Step 4.2 — Classify Failures into the 3 GH-600 Root-Cause Buckets* **GH-600 Topic Covered:** Root-cause error analysis (reasoning error vs. tool misuse vs. context/environment issue) and targeted tuning.* **What to do:** Test three broken scenarios and practice matching each symptom to its exact GH-600 root-cause category and fix:

| Test Scenario | What You See in the Log | GH-600 Root-Cause Bucket | How to Tune It |
| :--- | :--- | :--- | :--- |
| **Case A:** Agent uses floating-point math in `src/billing/` even though `src/billing/AGENTS.md` forbids it | Code runs, but breaks your billing rule | **Reasoning error** | Make acceptance criteria clearer, add a concrete example to `src/billing/AGENTS.md`, or split the task into smaller steps |
| **Case B:** Agent calls a write MCP tool during a read-only audit or passes invalid tool parameters | Tool call fails or edits the wrong resource | **Tool misuse** | Limit `tools` in `.agent.md` (`["read", "search"]`) or block bad arguments with a `preToolUse` hook |
| **Case C:** Tests fail with `ECONNREFUSED 127.0.0.1:5432` because Postgres is not running | Agent's code is fine, but the runner lacks the database | **Context / environment issue** | Add a `services:` container or install step in `.github/workflows/copilot-setup-steps.yml` |
### Step 4.3 — Package a Repeatable Workflow as an Agent Skill* **GH-600 Topic Covered:** Tuning agent behavior with on-demand Agent Skills (`.github/skills/<name>/SKILL.md`) instead of bloating always-on instructions.* **What to do:** Create `.github/skills/debug-ci/SKILL.md` so Copilot loads this checklist automatically whenever you ask it to debug failing CI checks:
```markdown
---
name: debug-ci
description: Step-by-step workflow for diagnosing failing GitHub Actions checks on a pull request. Use when asked to investigate CI failures.
---
# CI Failure Triage Workflow
1. List recent workflow runs for the current pull request branch.
2. Read the log for the failed job only and find the first non-zero exit code.
3. Classify the failure as a test regression, environment/dependency issue, or permission error before writing a fix.
```
---## Module 5: Orchestrate Multi-Agent Coordination (15–20%)### Step 5.1 — Isolate Parallel Agents by Folder and Branch* **GH-600 Topic Covered:** Orchestration patterns and isolating parallel agents so they do not overwrite each other's files.* **What to do:**
  1. Add two focused custom agents to `main`:
     * `.github/agents/auth-specialist.agent.md` (owns `src/auth/**` and `tests/auth/**`)
     * `.github/agents/docs-specialist.agent.md` (owns `docs/**` and `README.md`)
  2. Open two separate GitHub issues that touch different folders and assign each issue to Copilot with its matching custom agent.
  3. **Why this works:** Each cloud agent works on its own `copilot/` branch and opens its own PR, keeping parallel changes cleanly isolated.
### Step 5.2 — Delegate Isolated Subtasks with Subagents & `/fleet`* **GH-600 Topic Covered:** Parent-to-subagent delegation in isolated context windows; parallel CLI execution with `/fleet`.* **What to do:**
  1. In your IDE (VS Code / JetBrains) or custom agent file, include `runSubagent` in the `tools` list so the main agent can spin up isolated subagents for independent research or test generation. Keep in mind that subagents cannot spawn nested subagents.
  2. In **Copilot CLI**, start an interactive session and run `/fleet` (or `/worktree`) to split independent tasks across isolated contexts, then inspect changes with `/diff`.
### Step 5.3 — Resolve Conflicts, Recover Failed Runs & Retire Old Agents* **GH-600 Topic Covered:** Resolving merge conflicts and contradictory outputs; recovering stalled/failed runs via rollback; adding, updating, and retiring agents while keeping audit history.* **What to do:**
  1. **Conflict resolution:** Edit `package.json` in two parallel PRs. Merge PR #1 into `main`, then comment `@copilot resolve merge conflicts` on PR #2 (requires write access) so Copilot updates PR #2 against `main` before final review.
  2. **Rollback & recovery:** If an agent gets stuck or makes a bad chain of commits on a PR, cancel the active session, reset the `copilot/` branch back to the last green commit SHA, tighten the task prompt or `tools` list, and re-run.
  3. **Agent lifecycle (add, update, retire):** Because custom agents live in `.github/agents/`, Git tracks every change by commit SHA. To retire an agent safely, delete its `.agent.md` file through a normal PR—this preserves full Git and session log history while updating any templates that referenced it.
---## Module 6: Implement Guardrails & Accountability (10–15%)### Step 6.1 — Block Policy Violations Deterministically with Copilot Hooks* **GH-600 Topic Covered:** Enforcing deterministic policy guardrails (`preToolUse`, `postToolUse`, `sessionStart`) vs. non-deterministic instructions; handling `"deny"` vs. `"ask"` decisions.* **What to do:** Unlike Markdown instructions (which guide the model but are not guaranteed), **Copilot hooks** run shell scripts synchronously at key lifecycle events (`sessionStart`, `userPromptSubmitted`, `preToolUse`, `postToolUse`, `postToolUseFailure`, `agentStop`, `subagentStop`, `errorOccurred`, `sessionEnd`):
1. Create `.github/hooks/guardrails.json` (`"version": 1`):
   ```json
   {
     "version": 1,
     "hooks": {
       "sessionStart": [
         {
           "type": "command",
           "bash": ".github/hooks/scripts/log-session-start.sh",
           "timeoutSec": 10
         }
       ],
       "preToolUse": [
         {
           "type": "command",
           "bash": ".github/hooks/scripts/enforce-policy.sh",
           "timeoutSec": 15
         }
       ],
       "postToolUse": [
         {
           "type": "command",
           "bash": ".github/hooks/scripts/audit-tool-call.sh",
           "timeoutSec": 15
         }
       ]
     }
   }
   ```
2. Create `.github/hooks/scripts/enforce-policy.sh` (`chmod +x`) to block dangerous commands and `.env` access before they execute:
   ```bash
   #!/usr/bin/env bash
   set -euo pipefail
   INPUT="$(cat)"

   if echo "$INPUT" | grep -Eq 'git[[:space:]]+push[[:space:]]+--force|rm[[:space:]]+-rf|\.env'; then
     echo '{"permissionDecision":"deny","permissionDecisionReason":"Blocked by repository preToolUse guardrail policy."}'
     exit 2
   fi

   echo '{"permissionDecision":"allow"}'
   exit 0
   ```
   *Exam Tip:* In interactive CLI mode, `"permissionDecision": "ask"` prompts the human user; in non-interactive **Copilot cloud agent** or CLI autopilot runs, `"ask"` automatically becomes **`"deny"`** because nobody is there to click approve.
### Step 6.2 — Enforce Least-Privilege Tokens & Human Approval Boundaries* **GH-600 Topic Covered:** Least-privilege `GITHUB_TOKEN` permissions; classifying high-risk actions and keeping human accountability on PR merges and workflow runs.* **What to do:**
  1. In any GitHub Actions workflow that runs an agent, set top-level `permissions: contents: read` so the default `GITHUB_TOKEN` is read-only, and grant write access (`contents: write`, `pull-requests: write`) **only** to the specific job that opens a branch or PR.
  2. Confirm GitHub's built-in accountability controls on Copilot cloud agent PRs:
     * Copilot can push only to `copilot/` branches—never directly to protected default branches (`main`).
     * The person who assigned the issue or prompted Copilot to open the PR **cannot approve** that PR; another reviewer with write access must approve it.
     * By default, GitHub Actions workflows on Copilot's PR pause until a user with write access clicks **Approve and run workflows** (unless an admin explicitly turns off that requirement in repository settings).
---## Final Verification & Exam-Readiness Checklist
Use this checklist to confirm you have practiced every topic in your `gh-600-capstone` repository before exam day:
- [ ] **Architecture & Scoping (Domain 1):** Built `.github/copilot-instructions.md`, path-scoped `.github/instructions/*.instructions.md`, nested `AGENTS.md`, and a read-only `.github/agents/implementation-planner.agent.md`.- [ ] **Non-Default Branch Targeting (Domain 1):** Selected `release/1.4` in the Copilot agents UI before starting a task so work stayed off `main`.- [ ] **Runner & Tool Controls (Domain 2):** Merged `.github/workflows/copilot-setup-steps.yml` onto the **default branch** with a single `copilot-setup-steps` job, compared MCP registry modes (`Allow all` vs. `Registry only`), and added a blocked host to the agent firewall allowlist.- [ ] **Memory & Context Hygiene (Domain 3):** Saved repository facts vs. personal preferences, checked citation validation after moving folders, verified 90-day default expiration (7–180 days configurable for repo facts), and used `--enable-memory` in non-interactive CLI runs.- [ ] **Evaluation & Tuning (Domain 4):** Read session logs (`View session`), sorted failures into **reasoning errors**, **tool misuse**, and **context/environment issues**, and built `.github/skills/debug-ci/SKILL.md`.- [ ] **Multi-Agent Coordination (Domain 5):** Ran isolated parallel agents on separate folders/branches, delegated subtasks via `runSubagent` / `/fleet`, resolved merge conflicts with `@copilot`, and practiced rollback and agent retirement.- [ ] **Guardrails & Accountability (Domain 6):** Deployed `.github/hooks/guardrails.json` (`version: 1`) with `preToolUse` and `postToolUse` scripts, applied least-privilege `GITHUB_TOKEN` scopes, and verified PR and workflow human approval gates.


