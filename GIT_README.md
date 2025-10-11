# Git Guidelines & Commit Conventions

![conventional-commits](https://img.shields.io/badge/commit-convention-conventional--commits-yellow) ![branching](https://img.shields.io/badge/branching-main--protected-blue)

This document describes a compact, practical Git workflow for this Turborepo frontend starter. It focuses on branch naming, PR expectations, and the Conventional Commits format.

## Table of contents

- [Branching rules](#branching-rules)
- [Pull request process](#pull-request-process)
- [Conventional Commits (quick)](#conventional-commits-quick)
- [Examples](#examples)
- [Useful git commands](#useful-git-commands)
- [Commit hooks (recommended)](#commit-hooks-recommended)
- [Notes](#notes)

## Branching rules

Keep `main` stable and deployable.

- `main` — protected; merge only reviewed PRs.
- Feature branches: create from `main` using the pattern `type/scope-short-description` or `type/short-description`.

Common types:

- `feat` — new features
- `fix` — bug fixes
- `chore` — tooling, deps, small maintenance
- `docs` — documentation changes
- `refactor` — code rework without behaviour changes

Examples:

- `feat/web-add-hero`
- `fix/mobile-font-order`

Keep branches small and focused. Open a PR early when your change is reviewable.

## Pull request process

1. Open a PR from your feature branch into `main`.
2. Provide a short description and link related issues.
3. Ensure type checks and lint pass locally or in CI.
4. Request reviewers and address feedback.
5. Merge using **Squash and merge** to keep `main` tidy.

## Conventional Commits (quick)

Use the Conventional Commits format to make history readable and to enable automated changelogs:

```
<type>(<scope>): <short summary>

<optional body>

<optional footer(s)>
```

Allowed `type` values: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `chore`, `build`, `ci`, `revert`.

`scope` is optional and typically the package or app name (for example `web`, `mobile`, `ui`). Keep the summary imperative and under ~72 characters.

### When to add FOOTERS

- Use `BREAKING CHANGE:` in the footer if the change is incompatible with previous versions.

## Examples

```
feat(web): add hero component and responsive styles

add new Hero component used on the landing page; includes tests and docs

BREAKING CHANGE: hero props changed (title -> heading)
```

```
fix(mobile): correct font loading order on Android

Fixes layout shift caused by late font loading on first render.
```

```
chore(ui): bump Gravity font package to v1.2.0
```

## Useful git commands

Clone and start a feature branch:

```powershell
git clone <repo-url>
git checkout -b feat/short-description
```

Typical flow:

```powershell
git checkout main
git pull origin main
git checkout -b feat/your-feature
# work, add files
git add .
git commit -m "feat(web): add login form"
git push -u origin feat/your-feature
# open PR
```

Rebase a feature branch on top of `main`:

```powershell
git fetch origin
git checkout feat/your-feature
git rebase origin/main
# resolve conflicts if any
git push --force-with-lease
```

Undo local changes (careful):

```powershell
git restore <file>
git restore --staged <file>
git reset --hard HEAD
```

## Commit hooks (recommended)

Consider adding `husky` + `commitlint` + `lint-staged` to automatically:

- validate commit messages against Conventional Commits
- run linters and tests before commits

I can add a basic configuration for these tools if you want.

## Notes

- If your organization provides its own branch naming rules (see the attached PDF or internal docs), follow those rules.
- Prefer simple, reviewable changes. Break large work into smaller PRs.

---

If you'd like, I can implement the hooks (`husky` + `commitlint` + `lint-staged`) and add a small contributor checklist to the PR template. Tell me which and I'll add it.

---

If you want, I can also:

- add `commitlint` + `husky` + `lint-staged` configuration to the repo and wire a basic pre-commit and commit-msg hook, or
- add a `version` field to the root `package.json` and keep the English `README.md` and `GIT_README.md` in sync.

Tell me which of these you prefer and I will continue.
