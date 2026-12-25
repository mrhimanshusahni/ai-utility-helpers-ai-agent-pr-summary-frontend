# pr-summary

A read-only [Claude Code subagent](https://code.claude.com/docs/en/sub-agents) for frontend developers. It reads your git changes and writes:

- A plain-language summary of the change
- Changes grouped by area: UI, state/hooks, styles, tests, config
- Risks and edge cases: loading, empty and error states, responsive layout, accessibility, API and type changes
- A manual QA checklist
- A ready-to-paste PR description, or release notes

## Files

```text
.claude/
├── agents/
│   └── pr-summary.md     # the agent: description, tools, instructions
└── hooks/
    └── readonly-git.js   # limits the agent's Bash commands
```

## Requirements

- Claude Code
- Git, and a project that is a Git repository
- Node.js on your `PATH` (runs the hook)
- On Windows, Git Bash (included with Git for Windows)

## Install

1. Copy both files into your project, keeping the same paths under `.claude/`. The `.claude` folder goes where you start Claude Code, usually the repository root.
2. Start a new Claude Code session in that folder.
3. Accept the workspace trust prompt. The hook does not run in an untrusted folder.

## Usage

Ask in plain words:

```text
Use pr-summary to summarize my changes against main.
Use pr-summary to write a PR description for this branch.
Use pr-summary to give me a QA checklist for my uncommitted changes.
Use pr-summary to write release notes from the last 10 commits.
```

If your base branch is not `main`, name it in your request.

## Safety

The agent has four tools: `Read`, `Grep`, `Glob` and `Bash`. It has no `Write` or `Edit`.

The hook allows Bash to run only a single `git status`, `git diff` or `git log` command. It blocks chaining, redirects, command substitution and options such as `--output` and `--ext-diff`.

## Limitations

- The hook is a guardrail, not a sandbox. Git settings and environment variables on your machine can still affect what `git` runs.
- The hook only runs in a trusted folder. Without it, `Bash` is limited only by the agent's instructions and your permission settings.
- `permissionMode: plan` is ignored when the main session is in auto, accept-edits or bypass-permissions mode.
- If Node.js is missing, the hook blocks all Bash commands.
- The agent does not run your app or tests. Work through the QA checklist yourself and check the summary before you paste it.
