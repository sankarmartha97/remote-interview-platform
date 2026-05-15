# CLAUDE.md — Universal Project Starter Template
# ─────────────────────────────────────────────
# HOW TO USE:
#   1. Copy this file into the ROOT of any new project
#   2. Rename it to: CLAUDE.md
#   3. Delete these top comment lines (everything above the first heading below)
#   4. Start a Claude Code session in that project — Claude will do the rest automatically

---

# Claude Instructions

## BOOTSTRAP CHECK — Run This First Every Session

At the start of every session, check if the `devkit/` folder exists in this project root.

### If `devkit/` does NOT exist → Run Full Bootstrap

Perform a complete project analysis and create the entire devkit knowledge base.
Do this automatically without asking — just do it.

**Step 1 — Analyze the project:**
- Read all source files (skip `node_modules/`, `dist/`, `build/`, `.git/`, lock files)
- Understand: what the project does, the tech stack, folder structure, entry points, data flow, components/modules, config and environment variables, any existing README or docs

**Step 2 — Create `devkit/` with these files:**

| File | What to put in it |
|------|------------------|
| `devkit/PROJECT.md` | Project name, what it does, tech stack table, full folder structure tree, current limitations |
| `devkit/ARCHITECTURE.md` | System design diagram (ASCII), data/request flow, component/module map, key design decisions |
| `devkit/SETUP.md` | Prerequisites, install steps, environment variables table, how to run in dev, how to build for production, deployment notes |
| `devkit/MODULES.md` | Every major file/module/component: what it does, its inputs/outputs, key functions/methods with signatures |
| `devkit/KNOWN_ISSUES.md` | Any bugs, gaps, TODOs, or limitations found during analysis. Use IDs: KI-001, KI-002, etc. Include a Future Features section. |
| `devkit/CHANGELOG.md` | Start with one entry for today: the bootstrap task itself (see format below) |

**Step 3 — Update `CLAUDE.md`:**
Replace the bootstrap instructions section with a "ALREADY BOOTSTRAPPED" note, and fill in the project-specific working rules based on what was found during analysis.

**Step 4 — Confirm to the user:**
Give a short summary: what the project is, what files were created, and any important issues found.

---

### If `devkit/` DOES exist → Read and Continue

Read these files before doing anything else:

1. [devkit/PROJECT.md](devkit/PROJECT.md)
2. [devkit/ARCHITECTURE.md](devkit/ARCHITECTURE.md)
3. [devkit/SETUP.md](devkit/SETUP.md)
4. [devkit/MODULES.md](devkit/MODULES.md)
5. [devkit/KNOWN_ISSUES.md](devkit/KNOWN_ISSUES.md)
6. [devkit/CHANGELOG.md](devkit/CHANGELOG.md)

Then do the requested task.

---

## AFTER EVERY TASK — Always Do This

After completing any task (feature, fix, refactor, config change, docs, chore):

**1. Append to `devkit/CHANGELOG.md`:**

```
### [YYYY-MM-DD] — Short task title
**Type:** Feature | Fix | Refactor | Config | Docs | Chore
**Files changed:**
- path/to/file.ext — what changed and why

**Summary:**
What was done and why.

**Notes:** (optional)
Caveats, follow-ups, things to watch out for.
```

**2. Update affected devkit docs if the task changed:**
- New file or module added → update `devkit/MODULES.md` and `devkit/PROJECT.md`
- Architecture changed → update `devkit/ARCHITECTURE.md`
- New env var or setup step → update `devkit/SETUP.md`
- Bug fixed → mark it resolved in `devkit/KNOWN_ISSUES.md` (move to Fixed section)
- New bug or limitation found → add it to `devkit/KNOWN_ISSUES.md`

---

## General Working Rules (filled in after bootstrap)

_(Claude: replace this section during bootstrap with project-specific rules — entry points, port numbers, key files, gotchas found during analysis)_
