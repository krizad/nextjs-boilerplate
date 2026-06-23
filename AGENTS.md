<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

<!-- END:nextjs-agent-rules -->

## Agent Instructions

This repository follows a strict **Feature-Driven + Clean Architecture** structure. When generating or modifying code, you MUST adhere to the following rules:

## 1. Architectural Rules

- **No Business Logic in UI Components**: Presentational components (`.tsx`) must ONLY receive data via props and emit events via callbacks. All complex state, data fetching, or business rules must be delegated to custom hooks (`hooks/`) or state management layers.
- **Feature-Driven Organization**: All domain-specific logic must be placed inside `src/features/<feature_name>/`. Do not clutter `src/core/` or `src/app/` with domain-specific components or types.
- **API and Services Separation**: Components or hooks must not call `fetch` or `axios` directly. All network requests must be encapsulated within `services/` and utilize the `apiClient` defined in `src/core/api/`.

## 2. Directory Usage

- `src/app/`: ONLY for Next.js App Router routing logic (`page.tsx`, `layout.tsx`, `route.ts`). Keep these files as thin containers that compose features.
- `src/core/`: Application-wide shared utilities, UI components (buttons, modals), global hooks, and configurations.
- `src/features/`: Domain-specific boundaries. Each feature must be self-contained with its own `components/`, `hooks/`, `services/`, and `types/`.

## 3. Tech Stack & Styling

- **Framework**: Next.js App Router (React 19+)
- **Language**: TypeScript (Strict typing required, no `any`)
- **Styling**: Tailwind CSS (Prefer standard Tailwind utility classes over inline styles)

When asked to create a new feature, ALWAYS scaffold the full `types`, `services`, `hooks`, and `components` structure inside `src/features/<feature_name>/` before creating the page route in `src/app/`.
