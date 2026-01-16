# AGENTS Instructions

## Scope
- Applies to the entire repository unless overridden
- Use these notes when editing or running commands

## Repo Overview
- Next.js App Router project
- TypeScript with `strict: true`
- Tailwind CSS v4 for styling
- Path alias `@/*` maps to `src/*`

## Commands
### Install
- `npm install`

### Dev server
- `npm run dev`
- Open `http://localhost:3000`

### Build
- `npm run build`

### Start production server
- `npm run start`

### Lint
- `npm run lint`
- ESLint config in `eslint.config.mjs`

### Tests
- No test runner configured (no `test` script in `package.json`)
- No single-test command available yet
- Add a test script and document it here if tests are introduced

### Formatting
- No formatter script configured
- Keep existing formatting in each file

## Cursor/Copilot rules
- No `.cursor/rules/`, `.cursorrules`, or `.github/copilot-instructions.md` found

## Project Structure
- `src/app` for App Router routes
- `src/components` for reusable UI components
- `src/lib` for shared helpers
- `public` for static assets

## TypeScript
- `strict: true` in `tsconfig.json`
- Prefer explicit types when inference is unclear
- Use `type` for aliases and `interface` for object shapes when extending
- Avoid `any`; use `unknown` plus narrowing
- Use `Readonly<>` for immutable props where appropriate

## React / Next.js
- App Router with server components by default
- Add `"use client"` at the top for client components
- Use `Metadata` export for page metadata
- Prefer named exports for components; default exports for route pages
- Keep components pure and functional

## Imports
- Use alias imports via `@/` for `src` modules
- Group imports: external, then internal, then styles
- Keep CSS imports near the top (e.g., `./globals.css`)
- Use `import type` for type-only imports

## Styling
- Tailwind CSS for styling
- Use `cn` helper (`clsx` + `tailwind-merge`) for classnames
- Prefer utility classes over custom CSS
- Global styles live in `src/app/globals.css`
- Keep long class lists readable; wrap lines when long

## Naming
- PascalCase for components and types
- camelCase for variables, functions, hooks
- Use descriptive names; avoid single-letter names
- File names match component names (`Header.tsx`)

## Component patterns
- Use function components (`export function Foo()`)
- Keep JSX indentation consistent within a file
- Keep hooks at the top of the component
- Prefer `const` for arrays/objects
- Use `.map` with stable keys

## State and Effects
- Use `useState` for local state
- Use `useEffect` for side effects (event listeners, timers)
- Clean up effects on unmount
- Keep dependency arrays accurate

## Error handling
- Handle async errors with try/catch in client components
- For server components, throw errors to trigger error boundaries
- Avoid silent failures; log or surface errors
- Validate inputs before use

## Accessibility
- Use semantic HTML elements
- Ensure interactive elements have accessible labels
- Buttons for actions, links for navigation
- Maintain color contrast when updating styles

## Performance
- Avoid unnecessary rerenders; keep props stable
- Lazy-load heavy content where appropriate
- Use Next.js `Image` component when adding images

## File conventions
- Use `.tsx` for React components
- Use `.ts` for utilities
- Keep `"use client"` as the first statement
- Do not add inline comments unless requested

## Formatting conventions (observed)
- Semicolons appear in most files
- Quote style varies; match the file you edit
- Indentation varies (2 vs 4 spaces); follow existing file style
- Keep trailing commas consistent with the file

## Linting expectations
- ESLint config uses Next.js core-web-vitals + TypeScript
- Fix lint errors before committing
- Avoid disabling lint rules unless necessary

## When adding new files
- Place route files under `src/app`
- Add reusable components under `src/components`
- Add utilities to `src/lib`
- Use the `@/` alias in new imports
- Update this file if commands change

## Notes for agents
- Do not run destructive git commands
- Do not commit unless asked
- Ask before running long builds or tests
- Keep changes minimal and scoped to the request

## Examples
- Start dev server: `npm run dev`
- Lint project: `npm run lint`
- Build for production: `npm run build`
- Run tests: not available (add `npm run test` when configured)
- Single test: not available yet

## End
