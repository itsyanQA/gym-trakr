# Gym Trakr

## Project Structure

- `client/` — React SPA (Vite + TypeScript)
- `server/` — Express API (Node.js + TypeScript)

## Tech Stack

### Client
- **Framework:** React 19 with React Compiler enabled
- **Build:** Vite 8
- **Language:** TypeScript (strict mode)
- **Routing:** TanStack Router
- **State Management:** Zustand
- **Styling:** SCSS (global reset in `src/index.scss`)
- **SVGs:** vite-plugin-svgr (import as `?react`)

### Server
- **Runtime:** Node.js + TypeScript
- **HTTP:** Express 5
- **Logging:** Pino

## Development

```sh
# Client
cd client
npm run dev      # Start dev server
npm run build    # Type-check + production build
npm run lint     # ESLint

# Server
cd server
npm run dev      # Start dev server (ts-node-dev)
npm run build    # Compile TypeScript
```

## Conventions

- Path alias: `~/` maps to `src/` (e.g. `import Foo from '~/features/Foo'`)
- Always use SCSS for styling — never use inline styles unless absolutely necessary
- The root element's `className` must match the component name (e.g. `<div className="MyComponent">`)
- No helper functions inside components — extract them to `utils/`
- All file names must be kebab-case — no exceptions
- Source organized into: `components/`, `features/`, `hooks/`, `types/`, `utils/`
- SVGs and images must be re-exported from a barrel `index.ts`, then imported via the barrel (e.g. `import { SomeSvg } from "~/assets"`)
- Keep components small — break large components into smaller, focused ones
- Use React Context providers for complex features to avoid prop drilling
- Always use named exports — `export default` is only allowed for lazy-loaded components
- Use `PropsWithChildren` when `children` is the only prop — avoid creating a custom type for it
- Use the global `Nullable<T>` type instead of `T | null` (defined in `types/globals.d.ts`)