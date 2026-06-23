# Architecture & Project Structure

This project enforces a **Feature-Driven + Clean Architecture** to ensure scalable, maintainable, and highly decoupled code. By separating domains by feature, we avoid monolithic folders and make scaling teams and codebases significantly easier.

## High-Level Directory Overview

```text
src/
├── app/                  # Next.js App Router (Pages, Layouts, API Routes)
├── core/                 # Shared Application-Wide Modules
│   ├── api/              # Global API clients and interceptors
│   ├── components/       # Shared generic UI components (Buttons, Modals, Sidebar)
│   ├── hooks/            # Global custom hooks (useAuth, useWindowSize)
│   └── utils/            # Global helper functions
└── features/             # Domain-Driven Feature Modules
    └── user/             # Example Domain: "User"
        ├── components/   # Presentational UI components specific to the User domain
        ├── hooks/        # Stateful logic and data-fetching hooks for Users
        ├── services/     # API calls and external integrations for Users
        └── types/        # TypeScript interfaces and types for the User domain
```

## Layers & Responsibilities

### 1. Presentation Layer (`src/app/` & `components/`)

- **App Router (`src/app/`)**: Acts as the dependency injection point and router. Pages here are usually Server Components or thin Client Components (`'use client'`) that compose features. They orchestrate layout and routing but contain zero domain logic.
- **Presentational Components (`features/*/components/`)**: "Dumb" components. They receive `data` and loading/error states as props and return JSX. They should not contain data-fetching logic, side effects, or complex state orchestration.

### 2. Business Logic Layer (`features/*/hooks/`)

- Contains custom React Hooks (e.g., `useUserList`).
- Manages local state, orchestrates data fetching by calling the Service Layer, and prepares derived state (like filtering or sorting).
- Keeps the business rules completely decoupled from JSX.

### 3. Service Layer (`features/*/services/` & `core/api/`)

- Responsible for all external communications (HTTP requests, WebSocket connections, localStorage).
- Feature-specific services (`userApi.ts`) define the exact endpoints, request payloads, and response mappings.
- The `core/api/client.ts` abstracts the underlying HTTP client (e.g. native fetch) to handle global concerns like authentication headers, retries, or error interceptors.

### 4. Data & Type Layer (`features/*/types/`)

- Contains strict TypeScript definitions (`interfaces`, `types`) ensuring a robust contract across the UI, Business Logic, and Service layers.
- Defining entities here ensures that our components and hooks are deeply typed and refactoring is safe.
