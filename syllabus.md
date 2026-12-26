# Exam GH-600: Developing in Agentic AI Systems — Complete Study Guide

- **Source:** Microsoft Learn Official Study Guide (GH-600) *(Last updated: May 13, 2026)*
- **Passing Score:** 700 or greater
- **Certification Renewal:** Annual free online assessment on Microsoft Learn

---

## Audience Profile

Candidates should have subject matter expertise in operating, integrating, supervising, and governing AI agents inside production-grade SDLC workflows and development environments, ensuring reliability, safety, and velocity using GitHub as the system of record and control plane.

### Core Responsibilities

- Operating agent workflows inside the SDLC
- Supervising autonomous behavior with GitHub controls
- Evaluating and tuning agent outputs using scans and artifacts
- Configuring custom agents
- Coordinating multi-agent execution safely

---

## Skills at a Glance

| Domain | Weight |
| --- | --- |
| Prepare agent architecture and SDLC processes | 15–20% |
| Implement tool use and environment interaction | 20–25% |
| Manage memory, state, and execution | 10–15% |
| Perform evaluation, error analysis, and tuning | 15–20% |
| Orchestrate multi-agent coordination | 15–20% |
| Implement guardrails and accountability | 10–15% |

---

## Official Syllabus Breakdown

### 1. Prepare agent architecture and SDLC processes (15–20%)

- **Integrate agents into the software development lifecycle (SDLC)**
  - Identify steps for agents to perform
  - Identify and mitigate common anti-patterns in agents
  - Define inputs, outputs, and success criteria for agents
- **Define boundaries between planning, reasoning, and action**
  - Configure agent planning to be distinct from agent execution
  - Configure an agent to output a structured plan
  - Validate agent plans
  - Prevent agent action until the agent is checked and approved
- **Configure observability and control for autonomous agents**
  - Plan and implement the degree of agent autonomy, including guardrails
  - Configure agent to produce inspectable artifacts within standard development tooling
  - Configure human intervention for autonomous agents without slowing delivery

### 2. Implement tool use and environment interaction (20–25%)

- **Select and configure agent tools**
  - Identify required tools
  - Configure agent tools
  - Configure agent tool permissions
- **Configure MCP servers**
  - Add an MCP server as a tool to an agent
  - Configure a GitHub remote MCP server
  - Configure the MCP registries
  - Configure MCP allow lists
- **Integrate agents within development environments**
  - Evaluate the execution context for an agent
  - Configure an agent's scope to a specific repository
  - Configure an agent to be invoked in a CI workflow
  - Configure an agent to use branch-based scope
  - Enable an agent to perform autonomous actions, including creating branches and pull requests
  - Configure an agent to handle environment-specific constraints
- **Operate agents with safe execution paths and robust error handling**
  - Implement error handling
  - Implement retries
  - Implement rollbacks
  - Implement escalation paths
  - Implement traceability and accountability for agent actions

### 3. Manage memory, state, and execution (10–15%)

- **Implement agent memory strategies**
  - Choose between short-term, long-term, and external memory
  - Scope agent memory to task-relevant information
  - Define memory expiration, pruning, and reset rules
- **Persist agent state and manage context drift**
  - Capture task progress and decisions as durable artifacts
  - Resume agent work without repeating steps or diverging from prior decisions
  - Detect and correct drift during extended agent execution
- **Ensure continuity of agent memory and state across tools and environments**
  - Share agent state
  - Prevent conflicting context
  - Prevent stale context

### 4. Perform evaluation, error analysis, and tuning (15–20%)

- **Define success criteria and evaluation signals for agent tasks**
  - Specify expected outcomes and operational constraints for agent tasks
  - Identify qualitative and quantitative evaluation signals to evaluate agents
  - Align evaluation criteria with development intent
  - Generate evaluation signals by using automated scanning tools
- **Analyze agent failures and identify root causes**
  - Identify failures by using logs, plans, traces, outputs, and workflow artifacts
  - Classify root causes, including reasoning errors, tool misuse, and context or environment issues
- **Tune agent behavior based on evaluation results**
  - Revise instructions, workflows, or constraints
  - Refine memory usage
  - Refine tool usage and tool access

### 5. Orchestrate multi-agent coordination (15–20%)

- **Operate and manage multi-agent workflows**
  - Apply an orchestration pattern to coordinate multiple agents
  - Configure agent isolation for parallel execution
  - Detect and resolve agent conflicts, including overlapping code changes, duplicated effort, and contradictory outputs
- **Configure observability for multi-agent behavior by using logs, artifacts, and operational signals**
  - Configure multi-agent workflows to produce artifacts suitable for review and audit
  - Document key decisions, handoffs, and outcomes across agents
  - Perform post-hoc analysis of multi-agent behavior
- **Detect and respond to multi-agent failures and degraded behavior**
  - Identify failed, partial, or stalled agent executions
  - Respond to degraded behavior or coordination across agents
  - Implement multi-agent recovery patterns, including rollback and human-in-the-loop
- **Manage the lifecycle of agents within multi-agent workflows**
  - Add agents to existing multi-agent workflows
  - Update, reconfigure, or replace agents without disrupting active workflows
  - Retire agents while preserving auditability and workflow continuity

### 6. Implement guardrails and accountability (10–15%)

- **Define autonomy levels**
  - Classify agent actions by operational, security, and compliance risk to right-size human interventions
  - Assign autonomy levels to maximize delivery speed while remaining compliant with organizational security and Responsible AI standards
- **Implement guardrails and human-in-the-loop workflows**
  - Identify the subset of actions that require human judgment
  - Block actions that violate defined security, compliance, or Responsible AI policies
  - Scope permissions and execution contexts to enforce least-privilege access
  - Require explicit authorization or controlled paths for irreversible or compliance-sensitive changes
  - Preserve execution velocity by minimizing approvals that do not materially reduce risk

---

## Practical Artifact-Focused Cheat Sheet

Beyond the high-level Microsoft Learn modules, expect questions that ask you to read YAML, JSON, CLI/session logs, agent files, MCP config, hooks, and GitHub Actions snippets and choose the right field, value, or interpretation.

### GitHub Actions Syntax & Contexts

- `actions/checkout` & `ref:` — specify target branch/PR ref when not using the default branch.
- `github.head_ref` — populated only on pull request events (empty on `push`).
- `github.run_id` vs. `github.run_number` — unique run ID vs. sequential workflow run number.
- `needs` & `outputs` — enforce job order and pass values via `${{ needs.<job_id>.outputs.<key> }}`.
- `$GITHUB_OUTPUT` — append `key=value` to expose step outputs.
- `permissions` — set read-only defaults at the workflow level (e.g., `contents: read`); elevate only on the job that writes (`contents: write`, `pull-requests: write`).
- `concurrency` + `cancel-in-progress: true` — serialize runs by `group:` and cancel superseded runs.

### Agent Workflow Patterns

- Multiple agents collaborating on the same PR/branch (e.g., reviewer, auditor, consolidator jobs).
- Producer/consumer handoffs using `upload-artifact` and `download-artifact`.
- Branch protections, `CODEOWNERS`, and required reviewers to prevent unreviewed writes to `main` or `.github/workflows/*`.

### Copilot CLI Basics & Logs

- `copilot -p` — non-interactive prompt execution.
- `/delegate` & `/fleet` — task delegation and parallel agent coordination.
- `--agent`, `--autopilot`, `--resume`, `--continue`, `--no-ask-user`.
- `/compact` (summarize context history) and `/context` (inspect token usage).
- Reading logs for MCP enable/disable flags, session IDs, resumed vs. new sessions, and VS Code/editor attachment.

### Copilot Cloud Agent Lifecycle

- **Eyes emoji (👀):** agent acknowledged the assigned issue and will open a draft PR.
- **View session:** stream live agent actions and logs.
- **`@copilot` mentions:** issue iteration feedback inside the active PR thread (requires write access).
- **Unassign / reassign:** restart or recover stalled work.
- **Approval gate:** humans with write access must approve and run workflows on agent draft PRs / workflow file edits.

### Custom Agent Files & Repository Structure

- `.github/agents/*.agent.md` — custom agent definitions (YAML frontmatter + instructions).
- `.github/prompts` — reusable prompt files.
- `.github/instructions` — scoped instruction files (`applyTo` glob patterns).
- `.github/skills` — modular skill definitions.
- `.github/hooks` — lifecycle hook JSON configurations.
- Common frontmatter fields: `tools`, `agents` (subagent allowlist), `mcp-servers`, `target`, `model`, `user-invocable`.

### Agent Tool Boundaries

| Tool | What It Allows |
| --- | --- |
| `read` | Read local workspace files |
| `search` | Search code/files inside the repository (not the open internet) |
| `edit` | Create or modify repository files |
| `execute` | Run shell/terminal commands |
| `agent` | Invoke/delegate to subagents |
| `web` | Fetch external web content |
| `todo` | Manage structured task checklists |

### MCP Configuration

- **YAML vs. JSON:** `mcp-servers` in agent YAML frontmatter vs. `mcpServers` in JSON config.
- **Tool scoping:** `server/tool` (single tool) vs. `server/*` (all tools on that server).
- **Allowlists:** MCP allowlists control allowed servers/tools; firewall allowlists control outbound network access.
- **Transports:** Local process = `stdio` (`command` + `args`). Remote endpoint = top-level `url` (`http` or `sse`).

```json
{
  "mcpServers": {
    "local-tool": {
      "command": "npx",
      "args": ["-y", "@example/mcp-server"]
    },
    "remote-github": {
      "type": "http",
      "url": "https://api.githubcopilot.com/mcp/"
    }
  }
}
```

### Hooks Reference

- `preToolUse` (CLI/cloud JSON) — runs before a tool executes; can inspect, allow, or deny (`permissionDecision: "deny"`).
- `postToolUse` (CLI/cloud JSON) — runs after a tool completes; used for logging/auditing.
- `errorOccurred` — runs automatically on execution failure.
- `onPreToolUse` — SDK hook callback name (distinct from JSON hook key `preToolUse`).
- `permissionRequest` — CLI-only hook for permission prompts.

### Auditability & Event Tracking

- **PR timelines** — chronological summary of agent start, status updates, commits, and reviews.
- **Session logs** — live/recorded reasoning, tool calls, and session IDs.
- **Workflow logs & artifacts** — CI step logs and downloadable durable outputs.
- **Audit logs** — org/enterprise security events including artifact deletions (e.g., `artifact.destroy`).

---

## Practicing on GitHub Copilot Free ($0 Plan)

### What you can build locally for free

- Create custom instructions (`.github/copilot-instructions.md`, `.github/instructions/*.instructions.md`) and custom agents (`.github/agents/*.agent.md`) with subagents in VS Code.
- Test MCP configs (`.vscode/mcp.json`) with `stdio` vs. `http` transports and tool allowlists.
- Practice Copilot CLI flags (`-p`, `--agent`, `--autopilot`, `/compact`, `/context`) and inspect session logs.
- Use a public GitHub repository to test real GitHub Actions workflows (`permissions`, `concurrency`, `cancel-in-progress`, `$GITHUB_OUTPUT`, `needs`, `upload-artifact`, CodeQL, and environment approvals).

### What to study via docs/logs/YAML (not included in Copilot Free)

- Cloud coding agent issue-to-PR lifecycle (View session, `@copilot`, unassign/reassign, workflow approval gates)
- Copilot Code Review on pull requests
- Enterprise/org governance (audit logs, content exclusions, MCP registry policies)
