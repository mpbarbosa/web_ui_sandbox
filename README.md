# web_ui_sandbox

Web UI Sandbox (HTML, TypeScript, and CSS) scaffolded as a small multi-page static site.

## Pages

- `index.html` - home page
- `services.html` - secondary content page
- `contact.html` - contact / FAQ page
- `h1-editor.html` - live editor for `h1` tag properties
- `card-editor.html` - live editor for a reusable content card
- `bootstrap-navbar-editor.html` - live editor for a Bootstrap navbar
- `bootstrap-navbar-card-editor.html` - live editor for a Bootstrap navbar with a nested card

## Structure

- `styles/main.css` - shared site styling
- `src/ts/*.ts` - TypeScript source modules
- `assets/js/*.js` - compiled browser JavaScript

## Commands

```bash
npm install
npm run build
```

For a quick verification pass without emitting files:

```bash
npm test
```
