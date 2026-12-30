> [!WARNING]
> **This repository is archived.** It has been merged into [krizad/krizad-templates](https://github.com/krizad/krizad-templates) (`templates/nextjs`). Please use the new repository for updates and issues.

# Feature-Driven Next.js Boilerplate

A production-ready Next.js boilerplate enforcing a strict Feature-Driven and Clean Architecture. This boilerplate is designed to build scalable, maintainable, and highly decoupled web applications.

## Key Features

- **Next.js App Router (React 19+)**: Built on the latest Next.js paradigms.
- **Feature-Driven Architecture**: Domain logic is completely separated into `features/`.
- **Clean Architecture Principles**: Strict separation of concerns between UI, Business Logic, and Data.
- **TypeScript**: Strict typing across the codebase.
- **Tailwind CSS**: Utility-first styling.
- **Agent-Ready**: Includes AI assistant rules (`AGENTS.md`) for seamless AI-assisted development.

## Getting Started

1. **Install dependencies**:
   ```bash
   pnpm install
   ```
2. **Run development server**:
   ```bash
   pnpm dev
   ```
   Open [http://localhost:3000](http://localhost:3000) with your browser.

## Documentation

- [Architecture Guide](ARCHITECTURE.md): Detailed explanation of the project structure and layers.
- [Agent Rules](AGENTS.md): Instructions for AI code generators.
