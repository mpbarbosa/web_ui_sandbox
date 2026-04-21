import { initializePage } from "./shared.js";
initializePage();
const previewSurface = requireElement("navbar-preview-surface");
const brandTextInput = requireElement("navbar-brand-text-input");
const brandHrefInput = requireElement("navbar-brand-href-input");
const link1LabelInput = requireElement("navbar-link-1-label-input");
const link1HrefInput = requireElement("navbar-link-1-href-input");
const link2LabelInput = requireElement("navbar-link-2-label-input");
const link2HrefInput = requireElement("navbar-link-2-href-input");
const link3LabelInput = requireElement("navbar-link-3-label-input");
const link3HrefInput = requireElement("navbar-link-3-href-input");
const activeLinkInput = requireElement("navbar-active-link-input");
const themeInput = requireElement("navbar-theme-input");
const expandModeInput = requireElement("navbar-expand-mode-input");
const containerModeInput = requireElement("navbar-container-mode-input");
const shadowDepthInput = requireElement("navbar-shadow-depth-input");
const backgroundColorInput = requireElement("navbar-background-color-input");
const textColorInput = requireElement("navbar-text-color-input");
const accentColorInput = requireElement("navbar-accent-color-input");
const htmlCode = requireElement("navbar-html-code");
const typescriptCode = requireElement("navbar-typescript-code");
const cssCode = requireElement("navbar-css-code");
const state = readState();
for (const control of document.querySelectorAll("#bootstrap-navbar-editor-form input, #bootstrap-navbar-editor-form select")) {
    control.addEventListener("input", handleChange);
    control.addEventListener("change", handleChange);
}
render(state);
function handleChange() {
    const nextState = readState();
    Object.assign(state, nextState);
    render(state);
}
function readState() {
    return {
        brandText: brandTextInput.value,
        brandHref: brandHrefInput.value,
        link1: {
            label: link1LabelInput.value,
            href: link1HrefInput.value,
        },
        link2: {
            label: link2LabelInput.value,
            href: link2HrefInput.value,
        },
        link3: {
            label: link3LabelInput.value,
            href: link3HrefInput.value,
        },
        activeLink: parseActiveLink(activeLinkInput.value),
        theme: parseTheme(themeInput.value),
        expandMode: parseExpandMode(expandModeInput.value),
        containerMode: parseContainerMode(containerModeInput.value),
        shadowDepth: parseShadowDepth(shadowDepthInput.value),
        backgroundColor: backgroundColorInput.value,
        textColor: textColorInput.value,
        accentColor: accentColorInput.value,
    };
}
function render(nextState) {
    const displayState = getDisplayState(nextState);
    previewSurface.innerHTML = buildNavbarMarkup(displayState, "bootstrap-navbar-preview-collapse");
    const navbar = previewSurface.querySelector(".generated-bootstrap-navbar");
    if (!navbar) {
        throw new Error('Expected ".generated-bootstrap-navbar" to exist.');
    }
    applyNavbarStyles(navbar, displayState);
    htmlCode.value = buildHtmlCode(displayState);
    typescriptCode.value = buildTypeScriptCode(displayState);
    cssCode.value = buildCssCode(displayState);
}
function getDisplayState(nextState) {
    return {
        ...nextState,
        brandText: nextState.brandText.trim() || "Navbar Lab",
        brandHref: nextState.brandHref.trim() || "#",
        link1: {
            label: nextState.link1.label.trim(),
            href: nextState.link1.href.trim() || "#",
        },
        link2: {
            label: nextState.link2.label.trim(),
            href: nextState.link2.href.trim() || "#",
        },
        link3: {
            label: nextState.link3.label.trim(),
            href: nextState.link3.href.trim() || "#",
        },
    };
}
function buildHtmlCode(nextState) {
    return [
        "<!-- Requires Bootstrap 5 CSS + bundle JS -->",
        buildNavbarMarkup(nextState, "app-navbar"),
    ].join("\n");
}
function buildTypeScriptCode(nextState) {
    const linkState = buildDisplayLinks(nextState).map((link) => ({
        label: link.label,
        href: link.href,
        active: link.active,
    }));
    return [
        "const navbarState = {",
        `  brandText: ${JSON.stringify(nextState.brandText)},`,
        `  brandHref: ${JSON.stringify(nextState.brandHref)},`,
        `  links: ${JSON.stringify(linkState, null, 2).replace(/\n/g, "\n  ")},`,
        `  theme: ${JSON.stringify(nextState.theme)},`,
        `  backgroundColor: ${JSON.stringify(nextState.backgroundColor)},`,
        `  textColor: ${JSON.stringify(nextState.textColor)},`,
        `  accentColor: ${JSON.stringify(nextState.accentColor)},`,
        "};",
        "",
        'const navbar = document.querySelector<HTMLElement>(".generated-bootstrap-navbar");',
        'const brand = navbar?.querySelector<HTMLAnchorElement>(".navbar-brand");',
        'const links = navbar?.querySelectorAll<HTMLAnchorElement>(".nav-link");',
        "",
        "if (navbar && brand && links) {",
        '  navbar.dataset.bsTheme = navbarState.theme;',
        "  navbar.style.backgroundColor = navbarState.backgroundColor;",
        "  brand.textContent = navbarState.brandText;",
        "  brand.href = navbarState.brandHref;",
        "",
        "  links.forEach((link, index) => {",
        "    const nextLink = navbarState.links[index];",
        "    if (!nextLink) {",
        "      return;",
        "    }",
        "",
        "    link.textContent = nextLink.label;",
        "    link.href = nextLink.href;",
        '    link.classList.toggle("active", nextLink.active);',
        '    link.toggleAttribute("aria-current", nextLink.active);',
        "  });",
        "}",
    ].join("\n");
}
function buildCssCode(nextState) {
    return [
        "/* Requires Bootstrap 5 CSS */",
        ".generated-bootstrap-navbar {",
        `  background-color: ${nextState.backgroundColor};`,
        `  --bs-navbar-color: ${hexToRgba(nextState.textColor, 0.78)};`,
        `  --bs-navbar-hover-color: ${nextState.accentColor};`,
        `  --bs-navbar-active-color: ${nextState.accentColor};`,
        `  --bs-navbar-brand-color: ${nextState.textColor};`,
        `  --bs-navbar-brand-hover-color: ${nextState.accentColor};`,
        `  --bs-navbar-toggler-border-color: ${hexToRgba(nextState.textColor, 0.28)};`,
        `  --bs-navbar-toggler-icon-bg: ${buildTogglerIconDataUri(nextState.textColor)};`,
        "}",
        "",
        ".generated-bootstrap-navbar .navbar-brand {",
        "  font-weight: 700;",
        "}",
        "",
        ".generated-bootstrap-navbar .nav-link.active {",
        "  font-weight: 600;",
        "}",
    ].join("\n");
}
function buildNavbarMarkup(nextState, collapseId) {
    const links = buildDisplayLinks(nextState);
    const linkMarkup = links
        .map((link) => `        <li class="nav-item">\n          <a class="${getNavLinkClassName(link.active)}" href="${escapeAttribute(link.href)}"${link.active ? ' aria-current="page"' : ""}>${escapeHtml(link.label)}</a>\n        </li>`)
        .join("\n");
    const listMarkup = links.length > 0
        ? [
            '      <ul class="navbar-nav ms-auto">',
            linkMarkup,
            "      </ul>",
        ].join("\n")
        : "";
    return [
        `<nav class="${getNavbarClassName(nextState)}" data-bs-theme="${nextState.theme}">`,
        `  <div class="${getContainerClassName(nextState.containerMode)}">`,
        `    <a class="navbar-brand" href="${escapeAttribute(nextState.brandHref)}">${escapeHtml(nextState.brandText)}</a>`,
        `    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#${escapeAttribute(collapseId)}" aria-controls="${escapeAttribute(collapseId)}" aria-expanded="false" aria-label="Toggle navigation">`,
        '      <span class="navbar-toggler-icon"></span>',
        "    </button>",
        `    <div class="collapse navbar-collapse" id="${escapeAttribute(collapseId)}">`,
        listMarkup,
        "    </div>",
        "  </div>",
        "</nav>",
    ]
        .filter((line) => line.length > 0)
        .join("\n");
}
function buildDisplayLinks(nextState) {
    const links = [
        buildDisplayLink("1", nextState.link1, nextState.activeLink),
        buildDisplayLink("2", nextState.link2, nextState.activeLink),
        buildDisplayLink("3", nextState.link3, nextState.activeLink),
    ];
    return links.filter((link) => link !== null);
}
function buildDisplayLink(index, link, activeLink) {
    if (link.label.length === 0) {
        return null;
    }
    return {
        index,
        label: link.label,
        href: link.href,
        active: activeLink === index,
    };
}
function applyNavbarStyles(navbar, nextState) {
    navbar.style.backgroundColor = nextState.backgroundColor;
    navbar.style.setProperty("--bs-navbar-color", hexToRgba(nextState.textColor, 0.78));
    navbar.style.setProperty("--bs-navbar-hover-color", nextState.accentColor);
    navbar.style.setProperty("--bs-navbar-active-color", nextState.accentColor);
    navbar.style.setProperty("--bs-navbar-brand-color", nextState.textColor);
    navbar.style.setProperty("--bs-navbar-brand-hover-color", nextState.accentColor);
    navbar.style.setProperty("--bs-navbar-toggler-border-color", hexToRgba(nextState.textColor, 0.28));
    navbar.style.setProperty("--bs-navbar-toggler-icon-bg", buildTogglerIconDataUri(nextState.textColor));
}
function getNavbarClassName(nextState) {
    return [
        "navbar",
        "generated-bootstrap-navbar",
        getExpandClassName(nextState.expandMode),
        getShadowClassName(nextState.shadowDepth),
    ]
        .filter((className) => className.length > 0)
        .join(" ");
}
function getNavLinkClassName(active) {
    return active ? "nav-link active" : "nav-link";
}
function getExpandClassName(expandMode) {
    switch (expandMode) {
        case "sm":
        case "md":
        case "lg":
        case "xl":
        case "xxl":
            return `navbar-expand-${expandMode}`;
        case "expanded":
            return "navbar-expand";
        case "collapsed":
        default:
            return "";
    }
}
function getContainerClassName(containerMode) {
    return containerMode === "fluid" ? "container-fluid" : "container-xxl";
}
function getShadowClassName(shadowDepth) {
    switch (shadowDepth) {
        case "sm":
            return "shadow-sm";
        case "lg":
            return "shadow-lg";
        case "md":
            return "shadow";
        case "none":
        default:
            return "";
    }
}
function parseActiveLink(value) {
    if (value === "1" || value === "2" || value === "3") {
        return value;
    }
    return "none";
}
function parseTheme(value) {
    return value === "light" ? "light" : "dark";
}
function parseExpandMode(value) {
    if (value === "sm" ||
        value === "md" ||
        value === "lg" ||
        value === "xl" ||
        value === "xxl" ||
        value === "expanded") {
        return value;
    }
    return "collapsed";
}
function parseContainerMode(value) {
    return value === "fluid" ? "fluid" : "centered";
}
function parseShadowDepth(value) {
    if (value === "sm" || value === "md" || value === "lg") {
        return value;
    }
    return "none";
}
function requireElement(id) {
    const element = document.getElementById(id);
    if (!element) {
        throw new Error(`Expected element with id "${id}" to exist.`);
    }
    return element;
}
function escapeHtml(value) {
    return value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
}
function escapeAttribute(value) {
    return escapeHtml(value).replace(/"/g, "&quot;");
}
function hexToRgba(hexColor, alpha) {
    const normalized = hexColor.replace("#", "");
    const red = Number.parseInt(normalized.slice(0, 2), 16);
    const green = Number.parseInt(normalized.slice(2, 4), 16);
    const blue = Number.parseInt(normalized.slice(4, 6), 16);
    return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
}
function buildTogglerIconDataUri(color) {
    const svg = [
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 30">',
        `<path stroke="${color}" stroke-linecap="round" stroke-miterlimit="10" stroke-width="2" d="M4 7h22M4 15h22M4 23h22"/>`,
        "</svg>",
    ].join("");
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}
