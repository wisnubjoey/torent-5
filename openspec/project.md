# Project Context

## Purpose
Modern Laravel + Inertia React starter kit. Provides a production‑ready foundation with authentication (Fortify), profile/settings, two‑factor authentication, Inertia pages/layouts, Tailwind UI, and SSR support. Optimized DX with Vite, TypeScript, ESLint/Prettier, and Pest tests.

## Tech Stack
- Backend
  - PHP 8.2+
  - Laravel 12 (`laravel/framework`)
  - Inertia Laravel (`inertiajs/inertia-laravel`)
  - Authentication: Laravel Fortify (`laravel/fortify`)
  - Navigation helpers: `laravel/wayfinder`
  - Testing: Pest + PHPUnit

- Frontend
  - React 19 + TypeScript 5.7
  - Vite 7 + `@vitejs/plugin-react`
  - Tailwind CSS 4 + `@tailwindcss/vite`
  - UI/Primitives: shadcn styles, Radix UI, Headless UI, Lucide icons
  - Inertia React (`@inertiajs/react`), SSR entry present

- Tooling
  - ESLint 9 (flat config) + React/React Hooks plugins
  - Prettier 3 with Tailwind + organize‑imports plugins
  - Laravel Vite Plugin + `@laravel/vite-plugin-wayfinder`
  - Laravel Pint (PHP code style)

- Defaults
  - DB: SQLite (dev/testing). Session + queue: database drivers by default
  - Mail: `log` driver in dev

## Project Conventions

### Code Style
- PHP
  - Formatting via Laravel Pint; PSR‑12 conventions
  - 4‑space indent; LF line endings; final newline (`.editorconfig`)

- TypeScript/React
  - ESLint 9 flat config with React + Hooks rules; PropTypes rule disabled
  - Prettier 3: semicolons, single quotes, 80 char width, tabWidth 4
  - Tailwind class ordering via prettier‑plugin‑tailwindcss; imports auto‑organized
  - Aliases (via `components.json`): `@/components`, `@/lib`, `@/hooks`, `@/layouts`, etc.

- Naming/Structure
  - Components and pages use PascalCase filenames
  - Pages live under `resources/js/pages`; layouts under `resources/js/layouts`
  - Shared UI in `resources/js/components`; utilities in `resources/js/lib`
  - Typed route helpers live under `resources/js/routes` (Wayfinder)

### Architecture Patterns
- Inertia SPA with server‑rendered shell (`resources/views/app.blade.php`) and React pages
- SSR‑ready: client `resources/js/app.tsx`; SSR entry `resources/js/ssr.tsx`
- Pages resolve by name through Inertia + Vite glob import
- Backend controllers in `app/Http/Controllers`; routes in `routes/*.php`
- Auth flows via Fortify (registration, login, password reset/confirm, email verification, 2FA)
- Settings area (profile, password, appearance, two‑factor) gated by `auth` middleware
- Typed routes for TS via Wayfinder plugin and `resources/js/routes/*`

### Testing Strategy
- PHP tests with Pest
  - Feature tests under `tests/Feature` cover auth, verification, settings, 2FA
  - Unit tests under `tests/Unit`
  - `phpunit.xml` config uses in‑memory SQLite for tests
  - Run with `composer test`
- Frontend: no JS test runner configured out‑of‑the‑box; type checks with `npm run types`

### Git Workflow
- Mainline development on `main` with short‑lived feature branches (`feature/*`, `fix/*`)
- Use PRs for changes; run tests locally before opening
- For larger changes, create an OpenSpec proposal under `openspec/changes/` and validate with `openspec validate --strict`
- Commit messages: descriptive imperative style; Conventional Commits optional but recommended for automation

## Domain Context
- Core capabilities
  - Authentication: register, login, logout, password reset, password confirmation
  - Email verification flow
  - Two‑factor authentication (challenge flow + settings)
  - User settings: profile (name/email), password update, appearance (theme), 2FA management
- UI shell provides header/sidebar layouts and breadcrumb support
- Inertia page names map to `resources/js/pages/**.tsx` (e.g., `dashboard`, `auth/login`, `settings/profile`)

## Important Constraints
- Runtime: PHP 8.2+, Node 18+ recommended (for Vite 7)
- Migrations required before serving (sessions/queues use database by default)
- Email verification and password reset require a working mailer outside testing
- Fortify features drive auth/2FA behavior; ensure proper configuration for deploy targets
- Optional SSR requires running the SSR server (`composer run dev:ssr` during development)

## External Dependencies
- Packages
  - Backend: `laravel/framework`, `inertiajs/inertia-laravel`, `laravel/fortify`, `laravel/wayfinder`
  - Frontend: `@inertiajs/react`, `react`, `@vitejs/plugin-react`, `tailwindcss`, Radix UI, Headless UI, Lucide
- Services (optional by environment)
  - Mail (SMTP or provider); Redis (cache/queues); object storage (AWS S3) via env
- Tooling
  - ESLint, Prettier, Laravel Pint, Vite, Pest/PHPUnit
