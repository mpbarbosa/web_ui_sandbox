# API

## Shared runtime helpers

### `initializePage()`

Defined in `src/ts/shared.ts`.

- Marks the active navigation link based on `body[data-page]`
- Updates footer placeholders marked with `[data-current-year]`

### `renderCardGrid(containerId, cards)`

Defined in `src/ts/shared.ts`.

- Renders repeated card content into a target container

### `renderStackList(containerId, items)`

Defined in `src/ts/shared.ts`.

- Renders numbered stacked items into a target container

## Page modules

Each page in the site has a dedicated TypeScript module in `src/ts/` that initializes shared page behavior and, when needed, binds page-specific interactive controls.
