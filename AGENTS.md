# GelAI-v2 AI Agent Instructions

## Purpose
This file helps AI coding agents understand the GelAI-v2 project and apply the repository conventions consistently.

## Project overview
- Production-quality AI assistant built with React 18, Vite, and TypeScript.
- Uses Supabase for backend/data integration.
- Integrates Google Gemini (`@google/genai`) for generative AI.
- Uses React Router for routing and React Markdown for rich text rendering.

## Key conventions
- Never expose secrets or hardcode API keys in source code.
- Use TypeScript everywhere.
- Prefer functional components.
- Keep React components under 250 lines.
- Use async/await for asynchronous code.
- Handle errors gracefully and avoid crashing the app.
- Avoid inline CSS except for temporary debugging.
- Build reusable UI components and keep pages thin.
- Use descriptive variable names and clean, maintainable code.
- Comments only where necessary.

## Expected repository structure
- `src/`
- `src/components/`
- `src/pages/`
- `src/hooks/`
- `src/lib/`
- `src/types/`
- `src/services/`
- `src/styles/`

## Notes for agents
- The current workspace contains only `README.md` and no detected `package.json` or project scripts.
- If adding build or test commands, prefer standard Vite/NPM conventions.
- Keep instructions minimal and link to existing docs when they appear.

## When making changes
- Preserve existing conventions.
- If implementing new features, keep code modular and testable.
- Do not introduce secrets, and use environment variables for service keys.

## Suggested next enhancement
- Add `.github/copilot-instructions.md` or custom skills once the repo has source files and build/test scripts.
