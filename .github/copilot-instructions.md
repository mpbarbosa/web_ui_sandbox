# Copilot instructions for `web_ui_sandbox`

## Project shape

- This is a static multi-page site with root-level HTML entry files
- TypeScript source lives in `src/ts/`
- Compiled browser JavaScript is emitted into `assets/js/`
- Shared styles live in `styles/main.css`

## Working rules

- Edit source files, not generated `assets/js/` output
- Call `initializePage()` in each page entry module
- Keep page structure in HTML and interactive behavior in TypeScript
- Use explicit `.js` extensions in local TypeScript imports
- Reuse shared helpers and existing editor patterns before introducing new abstractions

## Verification

- `npm test` runs the project's TypeScript verification
- `npm run build` recompiles `src/ts/` into `assets/js/`
