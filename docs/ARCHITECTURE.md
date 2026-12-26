# Application & Agentic Workflow Architecture

This document covers the full architecture of the `gh-600-ex-1` repository: the modular React + TypeScript portfolio application, its GitHub Actions CI/CD pipelines, and the `.github/` agentic workflow configuration.

---

## 1. Repository Layout

```text
.
├── .github/
│   ├── agents/                  # Custom agent definitions (orchestrator, planner, designer, code)
│   ├── hooks/                   # Lifecycle hooks (hooks.json, guard/audit scripts, error logs)
│   ├── instructions/            # Path-scoped instructions (frontend, workflows)
│   ├── prompts/                 # Reusable task prompts (add-feature, review-pr, debug-workflow)
│   ├── skills/                  # Modular skills (agentic-workflows, portfolio-feature-scaffold)
│   ├── workflows/               # GitHub Actions CI/CD & issue-triggered agentic workflows
│   ├── copilot-instructions.md  # Repository-wide Copilot instructions
│   └── mcp.json                 # Local MCP server configuration (github-agentic-workflows)
├── docs/
│   └── ARCHITECTURE.md          # Complete repository documentation (this file)
├── src/
│   ├── components/
│   │   ├── layout/              # Navbar, Footer, PageContainer
│   │   └── ui/                  # Button, Badge, Card, SectionHeader
│   ├── data/                    # Centralized portfolio data (portfolioData.ts)
│   ├── features/                # Modular feature directories (home, projects, about, contact)
│   ├── pages/                   # Top-level route pages + NotFoundPage
│   ├── router/                  # History API client-side router (RouterProvider, useRouter, Link)
│   ├── types/                   # Shared TypeScript interfaces (portfolio.ts)
│   ├── App.tsx                  # Root shell, theme state, and route switch
│   ├── index.css                # Global reset and dark/light CSS custom properties
│   └── main.tsx                 # React entry point
├── index.html
├── package.json
├── README.md
├── syllabus.md                  # GH-600 exam study guide (Markdown)
└── vite.config.ts
```

---

## 2. Portfolio Application (`src/`)

### Client-Side Routing (`src/router/`)
- **`RouterContext.tsx`** & **`useRouter.ts`**: Manages `currentPath` via `window.history.pushState` and listens to `popstate` events, scrolling smoothly to the top on navigation.
- **`Link.tsx`**: Accessible anchor wrapper that intercepts left-clicks for client-side navigation while preserving modifier-key behavior (open in new tab).

### Design System & Layout (`src/index.css`, `src/components/`)
- **Theming**: `src/index.css` defines CSS custom properties for `:root` (dark theme default) and `[data-theme='light']`, toggled from `Navbar.tsx` and persisted on `document.documentElement`.
- **Layout**: `Navbar` (desktop + responsive mobile menu), `PageContainer` (main wrapper with fade-in animation), and `Footer`.
- **UI Primitives**: `Button` (`primary`, `secondary`, `ghost`), `Badge` (`accent`, `neutral`), `Card` (optional `interactive` hover state), and `SectionHeader`.

### Modular Features (`src/features/`) & Pages (`src/pages/`)
- **Home (`HomePage.tsx`)**: Renders `HeroSection`, `CapabilitiesSection`, and `FeaturedProjects`.
- **Projects (`ProjectsPage.tsx`)**: Renders `ProjectFilter` (category tabs), `ProjectCard` grid, and `ProjectModal` (accessible dialog with `Escape` key handling).
- **About (`AboutPage.tsx`)**: Renders `BioSection`, `ExperienceTimeline`, and `SkillsMatrix`.
- **Contact (`ContactPage.tsx`)**: Renders `ContactForm` (with client-side validation and status feedback) alongside `ContactInfo`.
- **Fallback (`NotFoundPage.tsx`)**: Handles unknown routes with a direct link back to `/`.

---

## 3. GitHub Actions Automation (`.github/workflows/`)

| Workflow | File | Trigger | Permissions & Concurrency | Actions Performed |
| --- | --- | --- | --- | --- |
| `testing_workflow` | `test-validation-workflow.yml` | `push` / `pull_request` on `main` | `contents: read`; per-ref `cancel-in-progress: true` | `npm ci`, `npm run lint`, `npm run build` |
| `Deploy Portfolio Application` | `main-workflow.yml` | `workflow_run` (`testing_workflow` completed) | `contents: read`; gated by `conclusion == 'success'` | `npm ci`, `npm run build`, uploads `dist/` as `portfolio-dist` |
| `Complete Agentic Workflow` | `ci-agent-flow.yml` | `issues` (`opened`, `reopened`, `labeled`) | `contents: read`, `issues: write`; per-issue concurrency | `npm ci`, `npm run lint`, `npm run build`, writes `$GITHUB_STEP_SUMMARY` |

---

## 4. Agentic Ecosystem (`.github/`)

### Agents (`.github/agents/`)
- **`orchestrator.agent.md`**: Coordinates `planner`, `designer`, and `code`; enforces plan-first execution and `github-agentic-workflows` MCP monitoring.
- **`planner.agent.md`**: Read-only planner producing ordered plans and acceptance criteria.
- **`designer.agent.md`**: Owns CSS tokens, responsive layouts, and WCAG accessibility.
- **`code.agent.md`**: Implements TypeScript/React features and `.github/workflows/`, and verifies via `npm run lint` and `npm run build`.

### Instructions (`.github/copilot-instructions.md`, `.github/instructions/`)
- `copilot-instructions.md`: Global repo rules (modularity, routing, verification, workflow safety).
- `frontend.instructions.md` (`applyTo: "src/**/*.{ts,tsx,css}"`): Component, CSS token, and Fast Refresh rules.
- `workflows.instructions.md` (`applyTo: ".github/workflows/*.yml"`): Least-privilege permissions, concurrency, and pinned action versions.

### Hooks (`.github/hooks/`)
- `hooks.json`: Configures `preToolUse`, `postToolUse`, and `errorOccurred` lifecycle hooks.
- `scripts/pre-tool-guard.sh`: Blocks destructive shell commands (`rm -rf /`, `git push --force`, `mkfs.*`, `dd if=`) with `permissionDecision: "deny"`.
- `scripts/post-tool-audit.sh`: Appends JSONL execution records to `.github/hooks/error/audit.log`.
- `error/`: Stores `audit.log` and `errors.log`.

### Prompts (`.github/prompts/`) & Skills (`.github/skills/`)
- **Prompts**: `add-feature.prompt.md`, `review-pr.prompt.md`, and `debug-workflow.prompt.md`.
- **Skills**: `agentic-workflows/SKILL.md` (gh-aw router) and `portfolio-feature-scaffold/SKILL.md` (modular feature scaffolding).
- **MCP**: `.github/mcp.json` exposes `github-agentic-workflows` (`gh aw mcp-server --allow-write-tools`) with `compile`, `audit`, `logs`, `inspect`, `status`, `audit-diff`, `work-queue`, and `health`.
