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

To run the site locally with a simple static web server:

```bash
chmod +x ./scripts/serve-local.sh
./scripts/serve-local.sh
```

The script serves the repository root at `http://127.0.0.1:8000` by default. You can override the port and host:

```bash
./scripts/serve-local.sh 8080 0.0.0.0
```
