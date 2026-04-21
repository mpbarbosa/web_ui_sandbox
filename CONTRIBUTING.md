# Contributing

## Development flow

1. Install dependencies with `npm install`
2. Make source edits in `src/ts/`, `styles/`, or root HTML entry files
3. Run `npm test`
4. Run `npm run build`

## Project conventions

- Treat `assets/js/` as generated output
- Keep page structure in HTML and interactive logic in page-specific TypeScript modules
- Reuse shared helpers in `src/ts/shared.ts` before adding page-local duplication
- Keep local imports in TypeScript using explicit `.js` extensions
