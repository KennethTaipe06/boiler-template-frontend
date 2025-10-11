# Git Guidelines & Commit Conventions

This file documents recommended Git workflows, branching rules, and commit message conventions for this Turborepo frontend starter. It is intended to help contributors make consistent, reviewable changes.

## Versioning / Releases

- This repository does not currently use a formal release automation workflow. For library or template releases, create a release tag using semantic versioning (for example `v1.2.0`).

## Branching rules

Use a simple branching strategy that keeps `main` stable and deployable.

- `main` — protected. Only merge fully reviewed and approved PRs.
- Feature branches — create from `main` and name them using this pattern:
  - `feat/<short-description>` for new features
  - `fix/<short-description>` for bug fixes
  - `chore/<short-description>` for maintenance, dependency bumps, or tooling changes
  - `docs/<short-description>` for documentation-only changes
  - `refactor/<short-description>` for code refactors without behavior changes

Examples:
- `feat/add-turbo-cache-config`
- `fix/web-login-button-style`

Keep feature branches small and focused. Open a Pull Request as soon as the change is reviewable.

## Pull Request process

- Open a PR from your feature branch into `main`.
- Include a short description of what the change does and why.
- Link any relevant issues.
- Ensure automated checks pass (lint, type checks). If the repo is configured with CI, wait for status checks to succeed.
- Request at least one reviewer and address review comments before merging.

When ready, prefer merging with a Squash-and-Merge strategy to keep `main` history tidy.

## Commit message convention (Conventional Commits)

This repository follows the Conventional Commits specification (https://www.conventionalcommits.org/). Using this format makes changelogs and release automation easier.

Format:

```
<type>(<scope>): <short summary>

<optional body>

<optional footer(s)>
```

- type — one of: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `chore`, `build`, `ci`, `revert`
- scope — optional, usually the package or area affected (for example `web`, `mobile`, `ui`, `eslint-config`)
- short summary — imperative, max ~72 characters

Examples:

```
feat(web): add hero component and responsive styles

add new Hero component used on the landing page; includes tests and docs

BREAKING CHANGE: hero props changed (title -> heading)
```

```
fix(mobile): correct font loading order on Android

Fonts were loading after the first render causing layout shift.
```

```
chore(ui): bump Gravity font package to v1.2.0
```

## Useful git commands

Clone and setup:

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

Rebasing a feature branch to keep it up to date:

```powershell
git checkout feat/your-feature
git fetch origin
git rebase origin/main
# resolve conflicts if any, then
git push --force-with-lease
```

Squash merge locally before pushing if you prefer:

```powershell
# squash the last N commits into one
git rebase -i HEAD~N
```

Undo local changes (careful):

```powershell
git restore <file>
git restore --staged <file>
git reset --hard HEAD
```

## Commit linting and hooks (recommended)

It is recommended to enable commit message linting and pre-commit hooks (Husky + commitlint + lint-staged) in the future to enforce Conventional Commits and run linters/tests before commits. If you'd like, I can add a basic setup.

## Notes

- The repository includes a PDF with branch rules (if present in the project root). Use it as the source of truth for organization-specific rules if those differ.
- If your organization enforces different branch names or protected branch settings, adapt the rules here accordingly.

---

If you want, I can also:

- add `commitlint` + `husky` + `lint-staged` configuration to the repo and wire a basic pre-commit and commit-msg hook, or
- add a `version` field to the root `package.json` and keep the English `README.md` and `GIT_README.md` in sync.

Tell me which of these you prefer and I will continue.
