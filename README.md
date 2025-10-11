# Boiler Template Frontend (Turborepo)

![monorepo](https://img.shields.io/badge/monorepo-turborepo-blue) ![node](https://img.shields.io/badge/node-%3E%3D18-brightgreen) ![pnpm](https://img.shields.io/badge/pnpm-10.18.0-orange)

Version: **v0.1.0**

A lightweight frontend monorepo starter focused on TypeScript, React (web + mobile), and fast developer workflows using Turborepo.

---

## Table of contents

- [Technologies](#technologies)
- [Included packages & apps](#included-packages--apps)
- [Quick start](#quick-start)
- [Scripts (root)](#scripts-root)
- [Repo layout](#repo-layout)
- [Contributing](#contributing)
- [Notes](#notes)
- [Links](#links)

---

## Technologies

| Tool | Version / Note |
|---|---:|
| Turborepo | root devDependencies: 2.5.8 |
| pnpm | repo configured for pnpm (pnpm@10.18.0) |
| Node.js | >= 18 |
| TypeScript | root devDependency: 5.9.2 |
| Prettier | root devDependency: 3.6.2 |
| ESLint | shared config in `packages/eslint-config` |
| React | web & mobile |
| Vite | `apps/web` |
| Expo / React Native | `apps/mobile` (Metro config present) |

> App-specific dependency versions (React, Vite, Expo, etc.) live in each app or package `package.json`.

## Included packages & apps

- **apps/web** — Vite-powered React web application
- **apps/mobile** — Expo / React Native mobile application
- **packages/ui** — shared UI primitives (fonts, images, small components)
- **packages/eslint-config** — ESLint rules used across the monorepo
- **packages/typescript-config** — shared TypeScript `tsconfig` presets

## Quick start

Prerequisites:

- Node.js >= 18
- pnpm (recommended)

Run locally from repo root:

```powershell
pnpm install
pnpm dev
```

Run a single app with Turbo filters:

```powershell
pnpm exec turbo dev --filter=web
pnpm exec turbo dev --filter=mobile
```

## Scripts (root)

| Command | Description |
|---|---|
| `pnpm dev` | `turbo run dev` — start development servers (persistent) |
| `pnpm build` | `turbo run build` — build apps/packages |
| `pnpm lint` | `turbo run lint` — lint workspace |
| `pnpm format` | Prettier formatting across workspace |
| `pnpm run check-types` | `turbo run check-types` — type checks |

## Repo layout

```
.
├─ apps/
│  ├─ web/        # Vite web app
│  └─ mobile/     # Expo / React Native app
├─ packages/
│  ├─ ui/         # shared UI primitives and assets
│  ├─ eslint-config/
│  └─ typescript-config/
├─ turbo.json
└─ package.json
```

## Contributing

This repository is a starter template. Keep changes focused, add tests for new logic, and follow the shared ESLint and Prettier rules.

If you contribute:

- Create a branch from `main` using a descriptive name (for example `feat/xxx`, `fix/yyy`).
- Open a Pull Request and target `main`.
- Ensure lint and type checks pass before merging.

## Notes

- The README uses **v0.1.0** as a default project version. Add a `version` field to `package.json` if you want it managed there.
- For stricter commit guidance and enforcement, consider adding `commitlint` and `husky` (I can add them for you).

## Links

- [Turborepo](https://turborepo.com)
- [pnpm](https://pnpm.io)
- [TypeScript](https://www.typescriptlang.org)

---

If you'd like, I can:

- add badges for CI, coverage, or code scanning if you use them, or
- wire `commitlint` + `husky` + `lint-staged` to enforce Conventional Commits and pre-commit checks.

Tell me which option you prefer and I'll implement it.
# Boiler Template Frontend (Turborepo)

Version: v0.1.0

This repository is a frontend monorepo starter built with Turborepo. It contains a web app and a mobile app plus shared packages and configuration used across the workspace. The goal is to provide a simple, well-structured starting point for modern TypeScript React projects (web + mobile).

## Technologies

- Turborepo (monorepo tooling) — version specified in root devDependencies: 2.5.8
- pnpm workspace (package manager) — package manager pinned in root: pnpm@10.18.0
- Node.js — engine requirement: >=18
- TypeScript — root devDependency: 5.9.2
- Prettier — root devDependency: 3.6.2
- ESLint — shared configuration in `packages/eslint-config`
- React (web & mobile)
- Vite (used by the `web` app)
- Expo / React Native (mobile app; Metro config present)

Where exact package versions are not listed above they are defined inside each package/app `package.json` in the workspace.

## What is included

- apps/web — a Vite-powered React web application
- apps/mobile — a React Native / Expo mobile application
- packages/ui — a small shared UI library (fonts, images, basic components)
- packages/eslint-config — ESLint configuration used across the monorepo
- packages/typescript-config — shareable TypeScript `tsconfig` presets

Each package and app is TypeScript-first and intended to be used together in this monorepo layout.

## Quick start

Prerequisites:
- Node.js >= 18
- pnpm (the repo is configured to use pnpm; tested with pnpm@10.18.0)

From the repository root:

```powershell
pnpm install
pnpm dev
```

Notes:
- `pnpm dev` runs `turbo run dev` as defined in the root `package.json`. This will start all dev servers configured by the apps that expose a `dev` task.
- To run a single app locally, use Turbo filters. Examples:

```powershell
pnpm exec turbo dev --filter=web
pnpm exec turbo dev --filter=mobile
```

## Useful scripts (root)

- `pnpm dev` -> runs `turbo run dev` (development, persistent)
- `pnpm build` -> runs `turbo run build` (build all apps/packages)
- `pnpm lint` -> runs `turbo run lint` (lint across workspace)
- `pnpm format` -> runs Prettier across the workspace
- `pnpm run check-types` -> runs `turbo run check-types`

## Repository structure (high level)

```
.
├─ apps/
│  ├─ web/        # Vite web app
│  └─ mobile/     # Expo / React Native app
├─ packages/
│  ├─ ui/         # shared UI primitives and assets
│  ├─ eslint-config/
│  └─ typescript-config/
├─ turbo.json
└─ package.json
```

## Contributing

This repository is intended as a starter template. If you make improvements or discover issues, please open a PR with a focused change. Keep components small, add tests where appropriate, and follow the shared ESLint/Prettier rules.

## Notes and assumptions

- I set the project version field above to `v0.1.0` as a sensible default. If you prefer a different semantic version, update the `Version:` line or add a `version` field to `package.json`.
- The README lists main technologies and the versions that are explicitly present in the root `package.json` and workspace config. App-specific versions (for example Vite, React, Expo) are defined inside the corresponding `package.json` files in each app and package.

## Links

- Turborepo: https://turborepo.com
- pnpm: https://pnpm.io
- TypeScript: https://www.typescriptlang.org

---

If you want, I can also:

- add a `version` field to the root `package.json` and keep the README in sync, or
- insert per-app quick start commands and port information for `web` and `mobile`.

Tell me which of those you prefer and I will update the repo accordingly.
