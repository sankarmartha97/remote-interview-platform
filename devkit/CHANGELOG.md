# Changelog

All tasks, features, fixes, and changes to this project are logged here.
Claude must append an entry here after every task.

## Format

```markdown
### [YYYY-MM-DD] — Short task title

**Type:** Feature | Fix | Refactor | Config | Docs | Chore

**Files changed:**

- path/to/file.ext — what changed

**Summary:**
What was done and why.

**Notes:** (optional)
Any caveats, follow-ups, or things to watch out for.
```

---

## Log

### [2026-05-15] — Project analysis and devkit documentation setup

**Type:** Docs

**Files changed:**

- `CLAUDE.md` (created) — Claude session instructions: read devkit first, write changelog after every task
- `devkit/PROJECT.md` (created) — Project overview, tech stack, folder structure, current limitations
- `devkit/ARCHITECTURE.md` (created) — System design diagram, signaling flow sequence, component tree, state/refs map, ICE config, socket singleton pattern
- `devkit/SETUP.md` (created) — Installation steps, environment variables, dev run commands, deployment notes
- `devkit/SERVER_DOCS.md` (created) — Full Socket.IO event reference (incoming + outgoing), room state, HTTP endpoints, env vars
- `devkit/CLIENT_DOCS.md` (created) — All React components, VideoCall state/refs, every function documented, UI rendering logic, CSS notes
- `devkit/KNOWN_ISSUES.md` (created) — 7 active issues (Tailwind not installed, no TURN server, empty Video.jsx, no auth, alert() errors, in-memory state, multi-tab) + future feature ideas
- `devkit/CHANGELOG.md` (created) — This file

**Summary:**
Performed a full read-through of all source files. Created the `devkit/` knowledge base so future Claude sessions can understand the project without re-analysis. Created `CLAUDE.md` at the project root so Claude automatically reads devkit context at the start of every session.

**Notes:**

- The project is a demo/learning WebRTC app — do not over-engineer changes
- Biggest active issue is KI-001 (Tailwind not installed) — UI layout is currently broken

---

### [2026-05-15] — Universal CLAUDE.md starter template created

**Type:** Docs / Chore

**Files changed:**

- `devkit/CLAUDE_STARTER_TEMPLATE.md` (created) — Reusable template to drop into any project; triggers full auto-bootstrap on first Claude session

**Summary:**
Created a universal starter template so the devkit system can be replicated in any future project. Copy the file to any project root, rename it to `CLAUDE.md`, and Claude will automatically analyze the project, create the full `devkit/` folder, and begin tracking changes — no manual setup needed.

**Notes:**

- Instructions for use are at the top of the template file
- Template covers bootstrap logic (if devkit missing → create it), reading logic (if devkit exists → read it), and the after-every-task changelog rule

---

### [2026-05-15] — Project plans created for CodeCall and WatchTogether

**Type:** Docs

**Files changed:**

- `devkit/plans/PLAN_CODECALL.md` (created) — Full plan for Remote Interview Platform: layout, tech stack, 6 phases, socket events, effort estimate, risks
- `devkit/plans/PLAN_WATCHTOGETHER.md` (created) — Full plan for Watch Party App: layout, tech stack, 6 phases, all new socket events, host management design, effort estimate, risks

**Summary:**
Created detailed implementation plans for both candidate projects. Each plan documents exactly what carries over from the existing WebRTC base, what new packages are needed, the screen layout, every new Socket.IO event with payloads, phased implementation steps, effort estimates (~3–4 days each), and V2 feature ideas.

**Notes:**

- Both projects reuse the existing signaling server and WebRTC logic with minimal changes
- Both need Tailwind CSS installed first (fixes KI-001)
- Waiting on user decision before starting implementation
