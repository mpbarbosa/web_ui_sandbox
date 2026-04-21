# Architecture

## Overview

`web_ui_sandbox` is a static multi-page site that uses root-level HTML files as entry points and page-specific TypeScript modules for interactivity.

## Main structure

- Root HTML files (`index.html`, `services.html`, `contact.html`, and editor pages) define the document structure and page content
- `src/ts/` contains the source TypeScript modules for each page
- `src/ts/shared.ts` centralizes shared runtime behavior such as active navigation highlighting and footer year updates
- `styles/main.css` provides the shared design system, layout primitives, and editor component styling
- `assets/js/` contains generated browser-ready JavaScript compiled from `src/ts/`

## Editor pattern

Interactive editor pages follow a shared structure:

1. Intro content in HTML
2. A live preview surface
3. Generated code panels for HTML, TypeScript, and CSS
4. A property panel whose controls are bound by a page-specific TypeScript module

## Build and verification

- `npm run build` removes `assets/js/` and recompiles TypeScript
- `npm test` runs `npm run typecheck`
- There is no separate lint runner or unit test framework at the moment
