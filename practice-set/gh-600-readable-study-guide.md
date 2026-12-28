# GH-600 Readable Study Guide (Case Studies & Questions 1–100)

Syntax-highlighted Markdown edition of the GH-600 exam transcription covering **Case Study 1**, **Case Study 2**, and **Questions 1–100**.

---

## Case Studies

### Case Study 1 (00:50 – 02:20)

- **Exam instructions:** Case studies are not timed separately. You can use as much exam time as you would like to complete each case, while managing time across any additional case studies and sections. Each question is independent of the other questions in this case study. After you begin a new section, you cannot return to this section.
- **Navigation:** Click **Next** to display the first question. Use the buttons in the left pane to explore business requirements, existing environment, and problem statements (or **All Information**, which is identical to the subsequent tabs). Click **Question** to return.
- **Overview:** Contoso Ltd. is a software development company located in the United States.
- **Existing Environment (GitHub Environment):**
  - Uses GitHub Enterprise and assigns GitHub Copilot Pro+ licenses to developers.
  - Developers use Microsoft Visual Studio Code as their IDE.
  - Customer portal code is stored in repository `repo1`, containing:
    - Custom agent `agent1` with instructions to review specs related to best practices.
    - Custom instruction file `validate-instructions.md` used to validate tone of voice and applying to all `.md` and `.txt` files.
    - Custom instruction file `codereview.instructions.md` used by the Copilot coding agent, excluded for use by Copilot code review.
    - Folder structure: `/frontend` (front-end) and `/api` (API logic).
  - Second repository `repo2` contains legacy .NET application `App1` built using .NET 8 and uses a multi-agent workflow for modernization tasks.
  - Model Context Protocol (MCP) registry is enabled and allows the Microsoft Learn MCP Server. Every developer must configure their own connection to the Learn MCP Server.
- **Problem Statements:**
  - Developers in `repo1` report Microsoft Learn documentation is NOT retrieved when validating a design using `agent1`.
  - Testing team identifies inconsistent UI styles stemming from variations in folder structure.
- **Agent Logs:** Low-resolution screenshot (`2026-03-19`) of agent session logs in `repo2` matching the format in Question 71 (`[info] Latest entry: ccreq:latest.copilotmd`, `ccreq:... | markdown`, `request.done`, `message 0 returned`, and `panel/editAgent` calls across `gpt-4o-mini` and `gpt-5.3-codex`).
- **Requirements – Planned Changes:**
  - Centrally have all agents and developers in `repo1` use the Microsoft Learn MCP.
  - Leverage AI-powered coding agents to implement new portal features and pages.
- **Technical Requirements:**
  - Upgrade `App1` to .NET 10 after first analyzing it with AI and generating a report of breaking changes and deprecated patterns.
  - Ensure all AI-generated UI styling code adheres to a predefined folder structure.
  - Implement a new agent named `agent2` in `repo1` to analyze the code base and requirements and respond with a detailed plan without editing files or running local commands.
  - Allow developers to delegate work to the Copilot coding agent by assigning issues.

### Case Study 2 (02:30 – 04:00)

- **Existing Environment (GitHub Environment):**
  - Repositories: `product-api`, `billing-service`, and `infra-terraform`.
  - Branch protection on `main` in all repositories requiring at least one pull request review before merging.
  - GitHub Actions runners used across all workflows.
  - Teams: `SG_Dev` (developers) and `SG_Review` (senior engineers and security team).
  - `.github/copilot-instructions.md` includes general coding conventions for all features.
- **Agent Environment:**
  - `product-api` uses GitHub Copilot coding agent `agent1` with no custom agent profile defined.
  - MCP server `MCP1` is deployed at `https://mcp.litwareinc.internal`, exposes internal ticketing and deployment APIs, and requires an API key.
  - Second Copilot coding agent `agent2` handles changes in `infra-terraform` and runs in parallel with `agent1` when both have open assigned issues.
  - Copilot memory is NOT enabled for the organization.
- **Problem Statements (Litware):**
  - `agent1` accessed files in `billing-service` (outside intended scope) and makes code changes immediately after receiving a task.
  - Ben (`SG_Dev`) and others report `agent1` intermittently completes a session with a successful status and opens a PR with no file changes.
  - `agent1` and `agent2` both modified `shared/config.yaml` in parallel, causing conflicts.
  - `agent1` consistently uses raw `try-catch` blocks instead of `ErrorHandler`.
- **Requirements – Planned Changes:**
  - Ensure `agent1` can access all tools in the environment.
  - Provide `product-api`-specific instructions to `agent1` without affecting Copilot Chat or Copilot code review.
  - Configure `MCP1` as a tool for `agent1` by modifying the `product-api` repository MCP configuration.
  - Ensure Copilot retains learned details for future work across all licensed organization members.
- **Implementation Guidelines:**
  - `agent1` and `agent2` must run concurrently on isolated branches, detect file-level conflicts before merges, and use the repository `ErrorHandler` class.
- **Security Requirements:**
  - Only `SG_Review` members may approve `agent1` plan outputs.
  - All API keys must be stored and accessed securely.
  - Developers must NOT be able to self-approve.
- **Agent Configuration:**

```yaml
---
name: agent1
description: Coordinates code changes for the product-api repository using approved tools and conventions.
model: gpt-5.2
tools: ['read', 'search', 'edit']
user-invocable: true
disable-model-invocation: false
---

You are agent1 for the product-api repository.
```

---

## Questions and Answers (1 – 100)

### Question 1 (HOTSPOT)

You are evaluating how `agent1` will behave after you implement the planned changes. Select **Yes** if true, otherwise **No**. *(Labeled "Case study -1" on slide)*

| Statement | Answer |
| --- | --- |
| Once `MCP1` is configured, `agent1` can invoke `MCP1` tools autonomously. | **Yes** |
| `agent1` can use the MCP resources and MCP prompts exposed by `MCP1`. | **Yes** |
| If new tools are added to `MCP1`, they will be available automatically to `agent1`. | **Yes** |

**Explanation:** Delete the line `tools: ['read', 'search', 'edit']` from the agent configuration so the agent inherits all available tools in the runtime environment. Modifying the repository's agent configuration keeps `product-api` guidelines scoped strictly to that custom agent.

---

### Question 2

You have a GitHub Enterprise repository. An agent opens pull requests to the `main` branch. You need to ensure that changes to `.github/workflows/*` and `/infra/*` require approval from designated reviewers before merge. What should you configure?

- A. a ruleset and an `agents.md` file
- B. a ruleset and a `.copilotignore` file
- C. a branch protection rule and a `CODEOWNERS` file
- D. a branch protection rule and `copilot-instructions.md`

**Answer:** `C` — Configure `CODEOWNERS` combined with a Repository Branch Protection Rule.

---

### Question 3 (HOTSPOT)

Your repository follows trunk-based development with `main` as default branch and uses GitHub Actions for CI. Changes to `main` can occur only via pull requests with at least one approval, and validation runs when a PR is opened while allowing the agent to create branches and open PRs autonomously.

- **Branch protection rule (`main`) – Require pull request before merging:** `Enabled` *(Options: `Disabled`, `Enabled`, `Enabled with bypass for direct pushes`)*
- **Workflow trigger for validation checks:** `on: pull_request` *(Options: `on: pull_request`, `on: push`, `on: schedule`, `on: workflow_dispatch`)*

**Explanation:** Requiring a pull request before merging forces agents onto feature branches, and `on: pull_request` runs validation automatically when a PR is opened.

---

### Question 4

Developers want to share a custom agent in VS Code and GitHub Copilot that can review code changes without modifying files and does not appear in the agents dropdown. Configure the YAML frontmatter. *(Values: `['read', 'edit', 'search']`, `['search', 'read']`, `agent`, `false`, `none`, `true`)*

```yaml
tools: ['search', 'read']
user-invocable: false
```

---

### Question 5

You need to troubleshoot the issue reported by Dev1. What should you review?

- A. The agent session log in the Agents panel.
- B. The GitHub Actions usage metrics of `repo1`.
- C. The GitHub Actions runner log for the session job.
- D. The `GITHUB_TOKEN` permissions block in the `agent1` workflow.

**Answer:** `A`

---

### Question 6

You are about to start a complex refactoring task in the GitHub Copilot CLI. Before Copilot makes any changes, you need to review and agree on the approach. What should you do first?

- A. Start the Copilot CLI and specify the `--agent=Task` parameter.
- B. Start the Copilot CLI and specify the `--allow-all` parameter.
- C. From the Copilot CLI, switch to plan mode.
- D. From the Copilot CLI, run the `/compact` command.

**Answer:** `C`

---

### Question 7

A team assigns an issue to the GitHub Copilot coding agent with the one-line description `Fix the login bug`. Copilot creates a pull request missing changes and with incorrect scope. How should you resolve the issue?

- A. Enable Copilot memory.
- B. Update the Model Context Protocol (MCP) server rate limits.
- C. Add a clear description of the problem to the issue.
- D. Allocate more resources to `copilot-setup-steps.yml`.

**Answer:** `C`

---

### Question 8

You need to configure `agent1` to support the planned changes. *(Case study -2)* What should you do?

- A. Delete line 05 from the agent configuration.
- B. Add `Use all available tools` to the `.github/copilot-instructions.md` file.
- C. Add `Use all available tools` to the instructions in the agent configuration.
- D. Add the `mcp-servers` property to the agent configuration.
- E. In the agent configuration, replace line 05 with `05 tools: []`.

**Answer:** `A`

---

### Question 9

You need to provide access to the API key of `MCP1` while meeting security requirements. *(Case study -2)* What should you do?

- A. Store the API key as a GitHub Codespaces user secret scoped to `product-api`.
- B. Store the API key as a secret in the Copilot environment of `product-api` by using a name prefix of `COPILOT_MCP_`, and then reference the variable name in the `mcp.json` configuration.
- C. In `product-api` repository settings, add the API key directly to `.mcp/server.json` using a plaintext `apiKey` field.
- D. In `product-api`, add the API key as a GitHub Actions encrypted secret and reference `${{ secrets.KEY }}` in the workflow YAML of `agent1`.

**Answer:** `B`

---

### Question 10

Some workflow run artifacts are being deleted manually. Which organization audit log search filter identifies which user deleted them?

- A. `action:artifact.destroy`
- B. `repo:<org>/<repo>`
- C. `action:workflows.run`
- D. `operation:remove`

**Answer:** `A`

---

### Question 11 (DRAG AND DROP)

Match each asynchronous Copilot coding agent signal to its execution context.

- **The eyes emoji reaction appears on the issue:** The agent acknowledges the assignment and will create the draft pull request.
- **The pull request timeline shows Copilot started work:** The agent session is actively running and generating live logs.
- **A draft pull request exists, but GitHub Actions checks are not running:** A human must manually approve and run the workflows.

---

### Question 12

You want the GitHub Copilot CLI to execute file edits and shell commands without prompting for confirmation during a trusted throwaway sandbox session. Which flag/command should you use?

- A. `/compact`
- B. `/context`
- C. `--allow-all`
- D. `--agent=Task`

**Answer:** `C`

---

### Question 13

You want a reusable, shareable set of instructions defining a persona/workflow (e.g., "security reviewer") invoked on demand in Copilot Chat rather than applied globally. What should you create?

- A. A prompt file (`.prompt.md`)
- B. `agents.md`
- C. `copilot-instructions.md`
- D. `.copilotignore`

**Answer:** `A`

---

### Question 14

You are troubleshooting why a Copilot coding agent pull request keeps failing CI checks after every attempted fix. What is the most effective first step?

- A. Add clear, reproducible steps and expected behavior to the issue
- B. Switch the agent to `--allow-all` mode
- C. Increase MCP server rate limits
- D. Enable Copilot memory

**Answer:** `A`

---

### Question 15

You need to verify the current token usage in the GitHub Copilot CLI. Which slash command should you run?

- A. `/compact`
- B. `/context`
- C. `/usage`
- D. `/diff`

**Answer:** `B`

---

### Question 16

Your team wants Copilot's suggestions to reflect knowledge of internal library APIs that are not publicly documented and not present in the codebase being edited. What is the most appropriate solution?

- A. Connect an MCP server that exposes the internal documentation
- B. Use `.copilotignore` to hide public APIs
- C. Add the internal docs as `copilot-instructions.md`
- D. Enable plan mode

**Answer:** `A`

---

### Question 17

You need to log all agent-initiated actions in a GitHub Enterprise Cloud Organization and ensure logs are retained for two years. What should you do?

- A. Configure audit log streaming to Azure Event Hubs.
- B. Configure audit log retention.
- C. Enable Git events in the audit log.
- D. Enable log forwarding.

**Answer:** `A`

---

### Question 18

You plan to enable an agent to update and deploy workflows that access production environment secrets. Which autonomy level should you select for a compliance-sensitive workflow?

- A. read-only analysis with no ability to trigger workflows
- B. autonomous execution limited to non-production environments
- C. human-in-the-loop with required manual approvals for production
- D. fully autonomous execution without approvals

**Answer:** `C`

---

### Question 19

`Orchestrator` delegates work to `Planner`, `Implementer`, and `Reviewer`. You add `Summarizer`. How do you ensure `Orchestrator` can invoke `Summarizer`?

- A. In `Reviewer` YAML frontmatter, add a `handoffs` entry pointing to `Summarizer`.
- B. In `Reviewer` YAML frontmatter, add `Summarizer` to `agents`.
- C. In `Orchestrator` YAML frontmatter, add `Summarizer` to `tools`.
- D. In `Orchestrator` YAML frontmatter, add `Summarizer` to `agents`.

**Answer:** `D`

---

### Question 20 (DRAG AND DROP)

Ensure agent tools and state are available consistently across VS Code and `github.com` from any device without local setup.

- **To allow cross-device tool access without local setup:** Use a GitHub-hosted Model Context Protocol (MCP) server for cloud-based workflows.
- **To enable organization-wide agent tools across all Copilot environments:** Enable the MCP servers in Copilot policy.

---

### Question 21

You want the Copilot coding agent to scan a large codebase and propose a full, human-reviewable step-by-step plan before writing any code. What should you do first?

- A. Run `/compact`
- B. Enable `--allow-all`
- C. Switch to plan mode
- D. Configure an MCP server

**Answer:** `C`

---

### Question 22

Given `CodeAgent` with `tools: ["edit", "execute", "read", "search"]`, eliminate approval prompts for low-risk read-only tools while keeping high-risk tools available with explicit user approval.

- A. `copilot agent run CodeAgent --deny-tool 'edit,execute'`
- B. `copilot agent run CodeAgent --allow-all-tools`
- C. `copilot agent run CodeAgent`
- D. `copilot agent run CodeAgent --allow-tool 'read,search'`
- E. `copilot agent run CodeAgent --allow-tool 'read,search' --deny-tool 'edit,execute'`

**Answer:** `E`

---

### Question 23

An agentic workflow intermittently fails specific tool calls with rate-limit errors when connecting to an internal MCP server. What is the most direct remediation?

- A. Increase the MCP server's configured rate limits/quota
- B. Run `/clear`
- C. Switch to `--allow-all`
- D. Add a `CODEOWNERS` entry

**Answer:** `A`

---

### Question 24

You want the GitHub Copilot coding agent to follow project-specific conventions on every task in a repository. What should you create?

- A. A `.copilotignore` file
- B. A `copilot-instructions.md` file in `.github/`
- C. A `CODEOWNERS` file
- D. An `agents.yml` workflow file

**Answer:** `B`

---

### Question 25 (HOTSPOT)

Enable parallel workflow executions across different pull request branches while grouping rapid pushes to the same PR branch.

- **Concurrency scope:** `Set concurrency at the workflow level.`
- **Concurrency expression:**

```yaml
group: ${{ github.head_ref || github.run_id }}
```

---

### Question 26

What are two ways that Copilot memories will be deleted from a repository?

- A. manually by repository members
- B. when the repository is archived
- C. when the code that created the memory is deleted
- D. automatically after 28 days
- E. when pull requests are merged

**Answer:** `A, D`

---

### Question 27

You need to resolve the scoping issue associated with `agent1`. What should you do?

- A. Add a custom instruction to `agent1` stating it must NOT access `billing-service` or `infra-terraform`.
- B. Add a `permissions` block to the `agent1` workflow in `product-api`.
- C. Create a fine-grained personal access token (PAT) scoped to `product-api` and store the PAT as a GitHub Actions secret for `agent1` to use.
- D. Create a ruleset for `billing-service` and `infra-terraform` blocking pushes from `github-actions`.

**Answer:** `C`

---

### Question 28

You need to constrain an agent's tool-calling behavior so it can only call a specific allow-listed set of MCP tools. What should you configure?

- A. Tool/server allow-list in the MCP client configuration
- B. `.copilotignore`
- C. Repository ruleset
- D. `/usage`

**Answer:** `A`

---

### Question 29

What enforces that the Copilot coding agent cannot push directly to `main` and must go through pull request review?

- A. `.copilotignore`
- B. Standard branch protection rules on the `main` branch
- C. `copilot-instructions.md`
- D. `/context`

**Answer:** `B`

---

### Question 30

You want to prevent GitHub Copilot from suggesting completions or making edits inside a directory containing sensitive credentials templates. What should you configure?

- A. A `.copilotignore` file
- B. A `CODEOWNERS` file
- C. Branch protection rules
- D. A repository ruleset

**Answer:** `A`

---

### Question 31

Where should an enterprise administrator look to audit which repositories have had Copilot coding agent-created pull requests over the last 30 days?

- A. `.copilotignore` file
- B. Organization audit log
- C. `copilot-setup-steps.yml`
- D. MCP server logs

**Answer:** `B`

---

### Question 32

Which CLI slash command lets you inspect the exact code changes made in a pull request directly in the terminal?

- A. `/context`
- B. `/diff`
- C. `/compact`
- D. `/plan`

**Answer:** `B`

---

### Question 33 (HOTSPOT)

A repository with default branch `main` contains `.github/agents/release-notes.agent.md`. A developer switches to `branch1` (where the file does NOT exist) and user profile `profile1` (where `release-notes.agent.md` has `user-invocable: false`).

| Statement | Answer |
| --- | --- |
| On `main`, the agent will appear in the agents dropdown with a display name of `release-notes`. | **No** |
| When the developer is on `branch1`, the workspace version of the `release-notes` agent will be available in the agents dropdown. | **No** |
| When the developer switches to `profile1`, the user profile agent will appear in the agents dropdown and will override the workspace agent that has the same file name. | **No** |

---

### Question 34

While upgrading `App1`, the agent identifies 47 issues, including a security vulnerability and 46 API incompatibilities. Which two actions are unsafe to delegate to the agent and require human involvement? *(Case study -1)*

- A. Validate the `assessment.md` file for accuracy.
- B. Generate the `assessment.md` file.
- C. Approve all Git commits.
- D. Review the `plan.md` file for dependencies.
- E. Validate whether the `tasks.md` file exists.

**Answer:** `A, C`

---

### Question 35

Jobs `agent-run` (produces `trace.json` and `plan.md`), `review`, and `deploy` need those files inspectable in the GitHub Actions UI and available to downstream jobs. What should you do?

- A. Commit `trace.json` and `plan.md` back to the repository from `agent-run`.
- B. Store them on a network share.
- C. Use dependency caching.
- D. Upload `trace.json` and `plan.md` as workflow artifacts in `agent-run`, and download the files inside the jobs.

**Answer:** `D`

---

### Question 36

The Copilot coding agent repeatedly opens pull requests modifying `.github/workflows/*.yml` to bypass failing checks instead of fixing underlying code. What should you do?

- A. Start GitHub Copilot CLI using `--allow-all`.
- B. Update `.github/copilot-instructions.md`.
- C. Create a branch ruleset.
- D. Disable GitHub Actions workflows for pull requests created by the agent.

**Answer:** `C`

---

### Question 37

A pull request created by the Copilot coding agent must be automatically closed if it fails required checks after three retry attempts. What should you configure?

- A. A repository ruleset with agent-specific merge conditions and CI enforcement
- B. `.copilotignore`
- C. `agents.md`
- D. `/compact`

**Answer:** `A`

---

### Question 38

Where should you define additional build dependencies installed before the Copilot coding agent runs tests in GitHub Actions?

- A. `copilot-instructions.md`
- B. `.copilotignore`
- C. `copilot-setup-steps.yml`
- D. `agents.md`

**Answer:** `C`

---

### Question 39

What governs granting the Copilot coding agent a narrowly scoped set of repository permissions rather than full admin access?

- A. The agent's `GITHUB_TOKEN` permissions, configured per workflow/repo policy
- B. `.copilotignore`
- C. `copilot-instructions.md`
- D. The `/context` command

**Answer:** `A`

---

### Question 40

You need to troubleshoot the issue reported by Ben. *(Case study -2)* What should you review?

- A. The `GITHUB_TOKEN` permissions block in the `agent1` workflow
- B. The agent session log in the Agents panel
- C. The GitHub Actions runner log for the session job
- D. The GitHub Actions usage metrics of `repo1`

**Answer:** `B`

---

### Question 41 (DRAG AND DROP)

Complete the workflow so `rollout-bot.agent.md` changes can be rolled back by reverting a single commit and rerunning the workflow.

```yaml
name: Deploy custom agent profile
on:
  workflow_dispatch:
    inputs:
      ref:
        description: "Git ref to deploy (commit SHA, tag, or branch)"
        required: true
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout exact ref for rollback safety
        uses: actions/checkout@v4
        with:
          ref: ${{ inputs.ref }}
      - name: Validate agent profile exists at this ref
        run: |
          test -f agents/rollout-bot.md
      - name: Deploy agent profile from repo to internal catalog
        run: |
          ./scripts/deploy-agent-profile.sh ${{ github.sha }}
```

---

### Question 42

You need to make changes to `repo1` to support the planned changes for the agents. *(Case study -1)* What should you modify?

- A. `.github/agents/*.agent.md`
- B. `.vscode/settings.json`
- C. `.vscode/mcp.json`
- D. `<project>/.mcp/server.json`

**Answer:** `C`

---

### Question 43

You plan to add repository-wide code review guidance applying to all files for GitHub Copilot code review on pull requests. What should you do?

- A. Modify `.github/pull_request_template.md`.
- B. Update instructions in `.github/agents/*.agent.md`.
- C. Create `.github/instructions/copilot.instructions.md`.
- D. Create `.github/copilot-instructions.md`.

**Answer:** `C` *(as marked on the slide)*

---

### Question 44

Resolve conflicting agent output while meeting implementation guidelines. *(Case study -2)* What should you do?

- A. Add `shared/config.yaml` to `CODEOWNERS` requiring `SG_Review` approval.
- B. Configure each agent on a separate branch with a required status check detecting file-level overlap.
- C. Configure `tools: ['read', 'search']` in both agent profiles.
- D. Configure a concurrency group on both agent workflows so that only one workflow runs at a time.

**Answer:** `D`

---

### Question 45

During a Copilot CLI session, an MCP tool call fails because the external service requires re-authentication. What is the most likely resolution path?

- A. Run `/compact` to clear context
- B. Re-authenticate the MCP server connector
- C. Run `/diff` to inspect changes
- D. Switch to plan mode

**Answer:** `B`

---

### Question 46 (HOTSPOT)

Evaluate the following Bash script:

```bash
#!/usr/bin/env bash
set -euo pipefail
PROMPT="Update dependencies, run tests, and open a pull request if changes are needed."
copilot --autopilot --yolo --max-autopilot-continues 10 -p "$PROMPT"
```

| Statement | Answer |
| --- | --- |
| The command will prevent runaway loops. | **Yes** |
| The command will allow the agent to use all tools. | **Yes** |
| The command will allow targeted human intervention at key decision points. | **No** |

---

### Question 47

Keep GitHub Copilot Chat context in VS Code limited to the current work item with minimal effort.

- **When a previous prompt is no longer relevant:** `Start a new chat`
- **To keep Copilot Chat focused in the IDE:** `Open related files and close unrelated files`

---

### Question 48 (HOTSPOT)

Evaluate the logs of the multi-agent workflow in `repo2`.

| Statement | Answer |
| --- | --- |
| The GitHub MCP server is enabled for the agent sessions. | **No** |
| Workspace isolation is being used by the agent sessions. | **Yes** |
| The logs show that exactly two agent sessions have started. | **Yes** |

---

### Question 49 (HOTSPOT)

Configure a planner agent to use only read-only tools and hand off to `Implementer` after plan approval.

- **To confirm progress of the agent:** Select `View session` from the pull request.
- **To resume the work:** Post a pull request comment that mentions `@copilot`.

```yaml
name: planner-agent
description: Planning
tools: ["search", "read", "fetch"]

handoffs:
  - label: Start Implementation
    agent: Implementer
    prompt: Now implement the plan outlined above.
    send: true
```

*(Note: `send: true` is highlighted in Question 49; compare with Question 84 where `send: false` is used.)*

---

### Question 50 (DRAG AND DROP)

Configure a GitHub Actions workflow that runs on pull requests, executes unit tests, and performs CodeQL analysis.

```yaml
name: agent-success-criteria
on:
  pull_request:
permissions:
  contents: read
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Run tests
        run: npm test
  codeql:
    runs-on: ubuntu-latest
    permissions:
      actions: read
      contents: read
      security-events: write
    steps:
      - uses: actions/checkout@v4
      - name: Prepare CodeQL
        uses: github/codeql-action/init@v3
      - name: Run CodeQL
        uses: github/codeql-action/analyze@v3
```

---

### Question 51 (DRAG AND DROP)

Commit a workspace-scoped `mcp.json` configuration connecting to the GitHub-hosted MCP endpoint with a PAT.

```json
{
  "servers": {
    "github": {
      "type": "http",
      "url": "https://api.githubcopilot.com/mcp/",
      "requestInit": {
        "headers": {
          "Authorization": "Bearer ${env:GITHUB_PAT}"
        }
      }
    }
  }
}
```

---

### Question 52 (DRAG AND DROP)

Implement security requirements for `agent1` in sequence:

1. In the `product-api` repository settings, create a GitHub Actions environment named `plan-review` and add `SG_Review` as the required reviewers.
2. To the `agent1` workflow, add a `plan` job that runs first and uploads the plan output as a workflow artifact.
3. Add an `execute` job that `needs: [plan]` and `environment: plan-review`.

---

### Question 53 (HOTSPOT)

`planner.agent.md` defines `tools: ['search', 'read', 'fetch']`, instructions not to modify code, and a handoff to `implementer` with `send: false`.

| Statement | Answer |
| --- | --- |
| The configuration of the `planner` agent explicitly prevents code changes from being produced in the same conversation. | **No** |
| The `planner` agent is violating its allowed tools by attempting internet access, and removing `search` will resolve the issue. | **No** |
| Adding a repository-level `.github/copilot-instructions.md` file that requires the agent to run tests and linters will mitigate the stalled pull request that has a failing CI anti-pattern. | **No** |

---

### Question 54

`Orchestrator` lists `Explorer`, `Modifier`, and `Summarizer` in `agents`, where `Summarizer` has:

```yaml
---
name: Summarizer
description: Produce a concise summary of recent changes
tools: ["fetch"]
user-invocable: false
disable-model-invocation: true
---
```

Why does `Orchestrator` fail to run `Summarizer`?

- A. `Summarizer` cannot be invoked as a subagent because `disable-model-invocation` is set to `true`.
- B. `Summarizer` is missing editing tools.
- C. `Orchestrator` is missing a handoff entry to trigger `Summarizer`.
- D. `Orchestrator` cannot call `Summarizer` because `user-invocable` is set to `false`.

**Answer:** `A`

---

### Question 55

How does GitHub Copilot ensure only task-relevant, up-to-date memories influence suggestions?

- A. Stores memories indefinitely until deleted manually.
- B. Stores memories per user.
- C. Blocks memory creation from closed unmerged PRs.
- D. Validates each memory's citations against the current branch before using the memory, and ignores the memory if the referenced code no longer exists.

**Answer:** `D`

---

### Question 56

What is the VS Code Copilot Chat mode called where Copilot autonomously uses tools (terminal, file edits, tests) and checks in between major steps?

- A. Agent mode
- B. Edit mode
- C. Ask mode
- D. Inline mode

**Answer:** `A`

---

### Question 57

What feature lets Copilot run a specific test suite as a validation step after edits in VS Code agent mode without manually invoking the terminal each time?

- A. `.copilotignore`
- B. `CODEOWNERS`
- C. Tool/terminal invocation permissions in agent mode
- D. MCP server integration

**Answer:** `C`

---

### Question 58

Your company restricts GitHub Actions secrets. How should you provide an internal dependency-scanning API token to the Copilot coding agent without exposing plaintext?

- A. Add the token as an Actions repository secret.
- B. Store the token in the agent configuration file.
- C. Add the token as a secret in the Copilot environment.
- D. Store the token in a repository custom instructions file.

**Answer:** `C`

---

### Question 59 (DRAG AND DROP)

Fan out to `spec_analyzer` and `risk_reviewer` in parallel, then fan in to `plan_merger`:

```yaml
plan_merger:
  runs-on: ubuntu-latest
  needs: [spec_analyzer, risk_reviewer]
```

---

### Question 60 (DRAG AND DROP)

Validate each generated Copilot CLI command before execution and block paths outside the repository:

```yaml
# .copilot/hooks.yaml
version: 1
hooks:
  - name: validate-generated-command
    event: pre-exec
    language: bash
    run: |
      set -euo pipefail
      cmd="$COPILOT_COMMAND"
      # Block absolute paths or parent traversal
      if echo "$cmd" | grep -Eq '(^|[[:space:]])(/|~|[[:space:]]*\.\.(/|$))'; then
        echo "Blocked by guardrail: command attempts to access paths outside the repo." >&2
        exit 1
      fi
      exit 0

cli:
  hooks:
    enabled: true
    config: .copilot/hooks.yaml
```

---

### Question 61 (HOTSPOT)

Evaluate handoff behavior between `planner.agent.md`, `implementer.agent.md` (`name: IMPLEMENTER`), and `review.agent.md` (`name: code-review`).

| Statement | Answer |
| --- | --- |
| The `Run Review` handoff resolves to `review.agent.md`. | **Yes** |
| The `Start Implementation` handoff fails to identify the target agent. | **Yes** |
| Selecting `Start Implementation` switches the chat to the `implementer` agent and automatically submits the handoff prompt using `GPT-5.2 (copilot)`. | **Yes** |

---

### Question 62

Which Copilot CLI slash command reduces retained context so you can continue a session without losing all prior progress?

- A. `/context`
- B. `/yolo`
- C. `/clear`
- D. `/compact`

**Answer:** `D`

---

### Question 63

Complete the YAML configuration for `agent2` to meet technical requirements. *(Case study -1)*

```yaml
name: implementation-planner
description: Creates detailed implementation plans and technical specifications in markdown format
tools:
  [
    "search",
    "read",
    "microsoftdocs/mcp/docs_search",
    "microsoftdocs/mcp/docs_fetch",
  ]
```

---

### Question 64

Before `App1` is upgraded, which file should you use to verify each individual upgrade step and whether all tests have passed? *(Case study -1)*

- A. `assessment.md`
- B. `plan.md`
- C. `agent.md`
- D. `tasks.md`

**Answer:** `A` *(as marked on the slide; compare with Question 92)*

---

### Question 65 (DRAG AND DROP)

Configure least-privilege `GITHUB_TOKEN` permissions with read-only default and write access only on `update_artifacts`:

```yaml
name: agent-pr
on:
  pull_request:
permissions:
  contents: read
jobs:
  analyze:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v5
      - name: Read-only analysis
        run: echo "Analyze PR content and post a comment via API"
  update_artifacts:
    runs-on: ubuntu-latest
    permissions:
      contents: write
    steps:
      - uses: actions/checkout@v5
      - name: Update generated artifacts
        run: |
          echo "regenerate"
      - name: Create pull request
        if: ${{ vars.ENABLE_PR == 'true' }}
        run: echo "create PR"
```

---

### Question 66 (DRAG AND DROP)

Persist task progress and decisions using GitHub as the system of record:

- **Create durable run outputs downloadable after completion:** Use the `upload-artifact` action and configure artifact retention in the CI workflow.
- **Provide ongoing, human-reviewable task progress signals inside the pull request:** Assign an issue and wait for the agent to view the issue. *(Note: Question 77 maps this slot to watching PR body updates and PR timeline events.)*
- **Provide a real-time view of agent actions for audit and troubleshooting:** Select `View session` to stream live agent logs.

---

### Question 67

Which hook type under `.github/hooks` runs a shell command automatically whenever an agent execution fails?

- A. `postToolUse`
- B. `sessionEnd`
- C. `errorOccurred`
- D. `agentStop`

**Answer:** `C`

---

### Question 68

A completed multi-agent workflow run produced unexpected code changes and job logs do not contain intermediate outputs. What should you do?

- A. Rerun the workflow with debug logging enabled.
- B. Enable step-level masking for secrets.
- C. Download the workflow artifacts from the run summary page.
- D. Review the repository's commit history for the run.

**Answer:** `C`

---

### Question 69

Implement the security requirements for `agent1` in sequence:

1. Create a GitHub Actions environment named `plan-review` and add `SG_Review` as required reviewers.
2. Add a `plan` job that runs first and uploads the plan output as a workflow artifact.
3. Add an `execute` job with `needs: [plan]` and `environment: plan-review`.

---

### Question 70

Session log output shows:

```text
* agent execution (ID 987654321)
Run ./scripts/agent-run.sh

[agent] Starting task: Clean up infra configs
[agent] Executing step: Remove unused files
Error: Command blocked by policy
Reason: destructive_operation_detected
[agent] Escalating to human review...
X Run agent task
X Process completed with exit code 1
X agent execution failed
```

What is a possible cause of the error?

- A. A `preToolUse` hook
- B. A `postToolUse` hook
- C. A Copilot firewall policy
- D. A GitHub app installation policy

**Answer:** `A`

---

### Question 71 (HOTSPOT)

Evaluate the agent session log:

```text
2026-03-19 20:52:35.796 [info] Latest entry: ccreq:latest.copilotmd
2026-03-19 20:52:35.796 [info] ccreq:852df608.copilotmd | markdown
2026-03-19 20:58:47.929 [info] request done: requestId: [49f60257-be56-48fb-b9c7-9bb2059f79fa] model deployment ID:
2026-03-19 20:58:47.929 [info] ccreq:6a5d29c6.copilotmd | success | gpt-4o-mini-2024-07-18 | 409ms | [copilotLanguage]
2026-03-19 20:52:22.276 [info] message 0 returned. finish reason: [stop]
2026-03-19 20:52:22.286 [info] request done: requestId: [ea7e7e06-6fd5-4ff9-a9f5-67d253879fae] model deployment ID:
2026-03-19 20:52:22.286 [info] ccreq:4f1525cf.copilotmd | success | gpt-4o-mini-2024-07-18 | 480ms | [title]
2026-03-19 20:52:22.573 [info] message 0 returned. finish reason: [stop]
2026-03-19 20:52:22.577 [info] request done: requestId: [a5d5e887-3dac-4886-bf5d-3651483e06d2] model deployment ID:
2026-03-19 20:52:22.578 [info] ccreq:46d6ee7d.copilotmd | success | gpt-4o-mini-2024-07-18 | 773ms | [progressMessage]
2026-03-19 20:52:22.653 [info] message 0 returned. finish reason: [stop]
2026-03-19 20:52:22.655 [info] request done: requestId: [1f54af76-a0af-45bb-86e2-cd15c493aa05] model deployment ID:
2026-03-19 20:52:22.655 [info] ccreq:1c84ffcd.copilotmd | success | gpt-4o-mini-2024-07-18 | 846ms | [progressMessage]
2026-03-19 20:52:28.538 [info] ccreq:ff431405.copilotmd | success | gpt-5.3-codex | 8533ms | [panel/editAgent]
2026-03-19 20:52:38.543 [info] ccreq:f4600417.copilotmd | success | gpt-5.3-codex | 4892ms | [panel/editAgent]
2026-03-19 20:52:42.692 [info] ccreq:a183b274.copilotmd | success | gpt-5.3-codex | 6983ms | [panel/editAgent]
```

| Statement | Answer |
| --- | --- |
| `[Statement_2]` The agent responded with messages. | **Yes** |
| `[Statement_3]` The agent can edit files in the repository. | **Yes** |
| `[Statement_1]` The agent analyzed files in the repository. | **No** |

---

### Question 72

`.github/workflows/copilot-setup-steps.yml` was merged into a non-default branch and builds need `NPM_TOKEN` without hardcoding secrets. What should you do?

- A. Create an organization-level Actions secret named `NPM_TOKEN` and reference it from `.github/copilot-instructions.md`.
- B. Move `.github/workflows/copilot-setup-steps.yml` to the repository's default branch and store the token as a GitHub Actions environment secret named `NPM_TOKEN` in the Copilot environment.
- C. Disable the agent's integrated firewall and rename the workflow.
- D. Add the token directly under `env: npm_token:` in the workflow file.

**Answer:** `B`

---

### Question 73 (HOTSPOT)

Evaluate the script:

```bash
#!/usr/bin/env bash
set -euo pipefail
PROMPT="Update dependencies, run tests, and open a pull request if changes are needed."
copilot --autopilot --yolo --max-autopilot-continues 10 -p "$PROMPT"
```

| Statement | Answer |
| --- | --- |
| The command will prevent runaway loops. | **Yes** |
| The command will allow the agent to use all tools. | **Yes** |
| The command will allow targeted human intervention at key decision points. | **No** |

---

### Question 74

An agent session timed out after 70 minutes on an existing draft pull request. How do you resume execution with updated context and push new commits to the existing draft PR?

- A. Create a new issue and assign it to Copilot.
- B. Post a pull request comment that mentions `@copilot`.
- C. Select `Approve and run workflows` in the pull request merge box.
- D. Close and reopen the issue.

**Answer:** `B`

---

### Question 75

Provide reusable, task-specific guidance in ephemeral dev containers that is stored in the repository and invoked only when relevant.

- A. Create a skill under `.github/skills/<skill-name>/SKILL.md`.
- B. Create a skill under `.copilot/skills/<skill-name>/SKILL.md`.
- C. Add repository-wide instructions to `.github/copilot-instructions.md`.
- D. Add personal custom instructions to user Copilot settings.

**Answer:** `A`

---

### Question 76

Capture agent session logs as workflow artifacts traceable to a run ID and commit SHA:

```yaml
steps:
  - name: Run agent
    run: |
      ./run-agent.sh
      # Creates .agent/session/session.log

  - name: Save logs
    uses: actions/upload-artifact@v4
    with:
      name: agent-session-${{ github.run_id }}-${{ github.sha }}
      path: .agent/session/
```

---

### Question 77 (DRAG AND DROP)

Persist task progress and decisions as durable artifacts using GitHub as the system of record:

- **Create durable run outputs downloadable after completion:** Use the `upload-artifact` action and configure artifact retention in the CI workflow.
- **Provide ongoing, human-reviewable task progress signals inside the pull request:** Watch for pull request body updates and pull request timeline events.
- **Provide a real-time view of agent actions for audit and troubleshooting:** Select `View session` to stream live agent logs.

---

### Question 78

Which YAML frontmatter property configures an array of subagents that can be invoked by an agent?

- A. `mcp-servers`
- B. `tools`
- C. `handoffs`
- D. `target`
- E. `agents`

**Answer:** `E`

---

### Question 79

Allow only one production deployment at a time and cancel in-progress production deployments when a new run starts:

```yaml
on:
  workflow_dispatch:
  push:
    branches: ["main"]
concurrency:
  group: production
  cancel-in-progress: true

jobs:
  deploy:
    runs-on: ubuntu-latest
    environment: production
    steps:
      - name: Deploy
        run: ./scripts/deploy.sh
```

---

### Question 80

Ensure `agent1` returns only a predefined JSON structure without affecting `agent2` and `agent3`. Which file should you modify?

- A. `.github/copilot-instructions.md`
- B. `.github/workflows/copilot-setup-steps.yml`
- C. `.github/instructions/agent1.instructions.md`
- D. `.github/agents/agent1.agent.md`

**Answer:** `D`

---

### Question 81

Ensure an autonomous agent job runs only on `pull_request` events while keeping job name and runner configured via organization variables.

- A. Set `jobs.agent.if: ${{ github.ref == 'refs/heads/main' }}` and use `vars`.
- B. Set `jobs.agent.if: ${{ env.GITHUB_EVENT_NAME == 'pull_request' }}` and use `env`.
- C. Set `jobs.agent.if: ${{ github.event_name == 'push' }}` and use `vars`.
- D. Set `jobs.agent.if: ${{ github.event_name == 'pull_request' }}` and set `jobs.agent.name` and `jobs.agent.runs-on` using the `vars` context.

**Answer:** `D`

---

### Question 82 (DRAG AND DROP)

Fan out `spec_analyzer` and `risk_reviewer` in parallel, then fan in to `plan_merger`:

```yaml
plan_merger:
  runs-on: ubuntu-latest
  needs: [spec_analyzer, risk_reviewer]
```

---

### Question 83

Block merges unless agent changes are reviewed by a human and fail if the PR author is the Copilot coding agent:

```yaml
name: agent-guardrails
on:
  pull_request:
    branches: ["main"]
permissions:
  contents: read
jobs:
  block-agent-prs:
    runs-on: ubuntu-latest
    steps:
      - name: Block PRs authored by Copilot agent
        if: ${{ github.event.pull_request.user.login == 'github-copilot[bot]' }}
```

```javascript
const owner = context.repo.owner;
const repo = context.repo.repo;
const pull_number = context.payload.pull_request.number;
const reviews = await github.rest.pulls.listReviews({ owner, repo, pull_number });
const approvedByHuman = reviews.data.some(r =>
  r.state === "APPROVED" &&
  r.user.type === "User" &&
  r.user.login !== "github-copilot[bot]"
);
if (!approvedByHuman) {
  core.setFailed("Human approval is required before merge.");
}
```

---

### Question 84

Configure `planner-agent` to use only read-only tools and wait for approval before handing off to `Implementer`:

```yaml
name: planner-agent
description: Planning
tools: ["search", "read", "fetch"]

handoffs:
  - label: Start Implementation
    agent: Implementer
    prompt: Now implement the plan outlined above.
    send: false
```

---

### Question 85

Live stream session log output for a stalled agent task using the GitHub CLI:

- A. `gh agent-task list --web`
- B. `gh agent-task view` with `--log` and `--follow`
- C. `gh agent-task view` with `--log` and `--jq`
- D. `gh agent-task list` with `--status` and `--jq`

**Answer:** `B`

---

### Question 86

Persist agent memory/state across multiple jobs in a GitHub Actions workflow:

- A. Upload the agent state as a workflow artifact and download the artifact in subsequent jobs.
- B. Commit the agent state directory at the end of each job.
- C. Write agent state to environment variables.
- D. Use runner memory across jobs.

**Answer:** `A`

---

### Question 87

After Copilot produces a plan in GitHub Copilot CLI plan mode, what does it do next?

- A. Opens a pull request with the plan as a comment.
- B. Saves the plan to `plan.md`.
- C. Begins implementation.
- D. Creates a branch named `/copilot/plan`.

**Answer:** `B`

---

### Question 88

Which two audit log fields identify whether repository activity was initiated by an agent?

- A. `agent_session_id`
- B. `user`
- C. `actor_is_agent`
- D. `action`

**Answer:** `A, C`

---

### Question 89

Keep planning separate from execution without calling tools during planning, then enable tool calls in the same event-specific session:

```python
messages = [
    {"role": "system", "content": "Create an implementation plan only. Do not call tools."},
    {"role": "user", "content": f"Webhook event:\n{event}"},
]
tools = ["github"]
tool_choice = "none"

result = await session.chat.completions.create(
    messages=[
        {"role": "system", "content": "Execute the approved plan. Use tools as needed and log actions."},
        {"role": "user", "content": plan.output_text},
    ]
)
```

---

### Question 90 (HOTSPOT)

Evaluate the VS Code MCP configuration:

```json
{
  "servers": {
    "mcp1": {
      "command": "npx",
      "args": ["-y", "@microsoft/mcp-server-test"]
    },
    "mcp2": {
      "command": "uvx",
      "args": ["mcp-server-test", "--db-path", "pubs.db"]
    }
  }
}
```

| Statement | Answer |
| --- | --- |
| `mcp1` is a Python-based MCP server. | **No** |
| `mcp2` is a Python-based MCP server. | **Yes** |
| `mcp1` and `mcp2` are configured to use a specific package version. | **No** |

---

### Question 91

Ensure at most one running instance and one pending instance per branch for a job:

- A. `jobs.<job_id>.strategy.max-parallel: 1`
- B. `jobs.<job_id>.concurrency.group: ci-${{ github.ref }}`
- C. `jobs.<job_id>.strategy.matrix: [1]`
- D. `jobs.<job_id>.concurrency.cancel-in-progress: ${{ !contains(github.ref, 'release/') }}`

**Answer:** `B`

---

### Question 92

Before `App1` is upgraded, which file should you use to verify each individual upgrade step and whether all tests have passed?

- A. `<project>/.mcp/agent.md`
- B. `<project>/.github/plan.md`
- C. `<project>/.github/upgrades/{scenarioId}/assessment.md`
- D. `<project>/.github/upgrades/{scenarioId}/tasks.md`

**Answer:** `D`

---

### Question 93

Reduce the likelihood that Copilot executes plans based on ambiguous implementation steps on assigned issues:

- A. Add comments after assigning the issues.
- B. Add acceptance criteria and directions to the issues before assigning the issues to the agent.
- C. Add `copilot-setup-steps.yml`.
- D. Mention `@copilot` in a PR comment after the plan runs.

**Answer:** `B`

---

### Question 94

What are two automated security scanning signals available for a pull request created by the Copilot coding agent?

- A. Linting errors from CI
- B. CodeQL findings that identify security vulnerabilities in the generated code
- C. The detection of hardcoded secrets, such as API keys and tokens
- D. Dependency alerts identifying vulnerable package versions in the repository
- E. Median time to merge metric

**Answer:** `B, C`

---

### Question 95

Pass environment secret `copilot_mcp_api_key` to an MCP server at runtime so only the intended secret is available to the MCP configuration:

- A. A default environment variable
- B. An environment variable
- C. An Actions repository secret
- D. An environment variable mapping
- E. The JSON configuration

**Answer:** `D`

---

### Question 96

Where should you enable Copilot memory to support the planned changes?

- A. The Copilot settings of the organization
- B. The personal Copilot settings of each developer
- C. The Copilot settings of each repository
- D. The agent profile of `agent1`

**Answer:** `A`

---

### Question 97

Ensure the Copilot coding agent creates and validates a hotfix against long-lived branch `release/1.4` instead of `main`:

- A. Instruct the agent in `.github/copilot-instructions.md` to check out `release/1.4`.
- B. Select the repository and the `release/1.4` branch in the Copilot agents UI before you run the agent task.
- C. Add `concurrency: release/1.4` to `.github/workflows/copilot-setup-steps.yml`.
- D. Require human reviews on changes to `main`.

**Answer:** `B`

---

### Question 98 (HOTSPOT)

Keep GitHub Copilot Chat responses in VS Code focused on the current work item with minimal effort:

- **When a previous prompt is no longer relevant:** `Start a new chat.`
- **To keep Copilot Chat focused in the IDE:** `Open related files and close unrelated files.`

---

### Question 99

Discard all prior conversation history in the terminal and start clean without summarization:

- A. `/reset-context`
- B. `/usage`
- C. `/compact`
- D. `/clear`

**Answer:** `D`

---

### Question 100

Analyze the agent log snippet:

```text
2026-03-19 21:01:39.705 [info] ccreq:43494ff1.copilotmd | success | gpt-5.3-codex | 12550ms | [panel/editAgent]
2026-03-19 21:01:40.008 [info] ccreq:4612a98d.copilotmd | success | gpt-5.3-codex | 980ms | [panel/editAgent]
2026-03-19 21:01:40.854 [info] [toolCallingLoop] Stop hook result: shouldContinue=false, reason=undefined
2026-03-19 21:01:40.892 [info] ccreq:8a2a9984.copilotmd | success | gpt-5.3-codex | 5494ms | [panel/editAgent]
2026-03-19 21:01:51.475 [error] Error from tool mcp_microsoftdocs_microsoft_docs_search with args {"query": "VS Code
```

How should you classify the error in a report for your company's CTO?

- A. Context issue
- B. Reasoning error
- C. Tool misuse
- D. Network issue

**Answer:** `B`
