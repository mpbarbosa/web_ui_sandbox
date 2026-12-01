import { initializePage } from "./shared.js";

type ActiveLink = "none" | "1" | "2" | "3";
type ThemeMode = "light" | "dark";
type ExpandMode = "collapsed" | "sm" | "md" | "lg" | "xl" | "xxl" | "expanded";
type ContainerMode = "centered" | "fluid";
type NavbarShadowDepth = "none" | "sm" | "md" | "lg";
type CardShadowDepth = "none" | "soft" | "medium" | "strong";

interface NavbarLinkState {
  label: string;
  href: string;
}

interface NavbarState {
  brandText: string;
  brandHref: string;
  link1: NavbarLinkState;
  link2: NavbarLinkState;
  link3: NavbarLinkState;
  activeLink: ActiveLink;
  theme: ThemeMode;
  expandMode: ExpandMode;
  containerMode: ContainerMode;
  shadowDepth: NavbarShadowDepth;
  backgroundColor: string;
  textColor: string;
  accentColor: string;
}

interface SliderState {
  label: string;
  min: number;
  max: number;
  value: number;
}

interface CardState {
  subtitle: string;
  price: string;
  title: string;
  description: string;
  buttonLabel: string;
  buttonHref: string;
  imageUrl: string;
  backgroundColor: string;
  textColor: string;
  accentColor: string;
  padding: number;
  borderRadius: number;
  shadowDepth: CardShadowDepth;
}

interface CombinedEditorState {
  navbar: NavbarState;
  slider: SliderState;
  card: CardState;
}

interface NavbarLinkDisplayState {
  label: string;
  href: string;
  active: boolean;
}

initializePage();

const previewSurface = requireElement<HTMLElement>("navbar-card-preview-surface");

const brandTextInput = requireElement<HTMLInputElement>("navbar-card-brand-text-input");
const brandHrefInput = requireElement<HTMLInputElement>("navbar-card-brand-href-input");
const link1LabelInput = requireElement<HTMLInputElement>("navbar-card-link-1-label-input");
const link1HrefInput = requireElement<HTMLInputElement>("navbar-card-link-1-href-input");
const link2LabelInput = requireElement<HTMLInputElement>("navbar-card-link-2-label-input");
const link2HrefInput = requireElement<HTMLInputElement>("navbar-card-link-2-href-input");
const link3LabelInput = requireElement<HTMLInputElement>("navbar-card-link-3-label-input");
const link3HrefInput = requireElement<HTMLInputElement>("navbar-card-link-3-href-input");
const activeLinkInput = requireElement<HTMLSelectElement>("navbar-card-active-link-input");
const themeInput = requireElement<HTMLSelectElement>("navbar-card-theme-input");
const expandModeInput = requireElement<HTMLSelectElement>("navbar-card-expand-mode-input");
const containerModeInput = requireElement<HTMLSelectElement>("navbar-card-container-mode-input");
const navbarShadowDepthInput = requireElement<HTMLSelectElement>(
  "navbar-card-shadow-depth-input",
);
const navbarBackgroundColorInput = requireElement<HTMLInputElement>(
  "navbar-card-background-color-input",
);
const navbarTextColorInput = requireElement<HTMLInputElement>("navbar-card-text-color-input");
const navbarAccentColorInput = requireElement<HTMLInputElement>(
  "navbar-card-accent-color-input",
);

const sliderLabelInput = requireElement<HTMLInputElement>("navbar-card-slider-label-input");
const sliderMinInput = requireElement<HTMLInputElement>("navbar-card-slider-min-input");
const sliderMaxInput = requireElement<HTMLInputElement>("navbar-card-slider-max-input");
const sliderValueInput = requireElement<HTMLInputElement>("navbar-card-slider-value-input");
const sliderValueOutput = requireElement<HTMLOutputElement>(
  "navbar-card-slider-value-output",
);

const cardSubtitleInput = requireElement<HTMLInputElement>("navbar-card-subtitle-input");
const cardPriceInput = requireElement<HTMLInputElement>("navbar-card-price-input");
const cardTitleInput = requireElement<HTMLInputElement>("navbar-card-title-input");
const cardDescriptionInput = requireElement<HTMLTextAreaElement>(
  "navbar-card-description-input",
);
const cardButtonLabelInput = requireElement<HTMLInputElement>(
  "navbar-card-button-label-input",
);
const cardButtonHrefInput = requireElement<HTMLInputElement>("navbar-card-button-href-input");
const cardImageInput = requireElement<HTMLInputElement>("navbar-card-image-input");
const cardBackgroundColorInput = requireElement<HTMLInputElement>(
  "navbar-card-card-background-color-input",
);
const cardTextColorInput = requireElement<HTMLInputElement>(
  "navbar-card-card-text-color-input",
);
const cardAccentColorInput = requireElement<HTMLInputElement>(
  "navbar-card-card-accent-color-input",
);
const cardPaddingInput = requireElement<HTMLInputElement>("navbar-card-padding-input");
const cardBorderRadiusInput = requireElement<HTMLInputElement>(
  "navbar-card-border-radius-input",
);
const cardShadowDepthInput = requireElement<HTMLSelectElement>(
  "navbar-card-card-shadow-depth-input",
);

const cardPaddingValue = requireElement<HTMLOutputElement>("navbar-card-padding-value");
const cardBorderRadiusValue = requireElement<HTMLOutputElement>(
  "navbar-card-border-radius-value",
);
const htmlCode = requireElement<HTMLTextAreaElement>("navbar-card-html-code");
const typescriptCode = requireElement<HTMLTextAreaElement>("navbar-card-typescript-code");
const cssCode = requireElement<HTMLTextAreaElement>("navbar-card-css-code");

const state: CombinedEditorState = readState();

for (const control of document.querySelectorAll<
  HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
>(
  "#bootstrap-navbar-card-editor-form input, #bootstrap-navbar-card-editor-form select, #bootstrap-navbar-card-editor-form textarea",
)) {
  control.addEventListener("input", handleChange);
  control.addEventListener("change", handleChange);
}

previewSurface.addEventListener("input", handlePreviewSliderInput);

render(state);

function handleChange(event: Event): void {
  const nextState = readState();
  Object.assign(state, nextState);
  render(state);

  if (isCollapseContentControlEvent(event)) {
    revealCollapsePreview();
  }
}

function handlePreviewSliderInput(event: Event): void {
  const target = event.target;
  if (!(target instanceof HTMLInputElement)) {
    return;
  }

  if (!target.classList.contains("generated-navbar-slider__input")) {
    return;
  }

  sliderValueInput.value = target.value;

  const nextState = readState();
  Object.assign(state, nextState);
  render(state);
  revealCollapsePreview();
}

function readState(): CombinedEditorState {
  return {
    navbar: {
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
      shadowDepth: parseNavbarShadowDepth(navbarShadowDepthInput.value),
      backgroundColor: navbarBackgroundColorInput.value,
      textColor: navbarTextColorInput.value,
      accentColor: navbarAccentColorInput.value,
    },
    slider: {
      label: sliderLabelInput.value,
      min: parseInteger(sliderMinInput.value, 0),
      max: parseInteger(sliderMaxInput.value, 100),
      value: parseInteger(sliderValueInput.value, 64),
    },
    card: {
      subtitle: cardSubtitleInput.value,
      price: cardPriceInput.value,
      title: cardTitleInput.value,
      description: cardDescriptionInput.value,
      buttonLabel: cardButtonLabelInput.value,
      buttonHref: cardButtonHrefInput.value,
      imageUrl: cardImageInput.value,
      backgroundColor: cardBackgroundColorInput.value,
      textColor: cardTextColorInput.value,
      accentColor: cardAccentColorInput.value,
      padding: Number(cardPaddingInput.value),
      borderRadius: Number(cardBorderRadiusInput.value),
      shadowDepth: parseCardShadowDepth(cardShadowDepthInput.value),
    },
  };
}

function render(nextState: CombinedEditorState): void {
  const displayState = getDisplayState(nextState);
  previewSurface.innerHTML = buildPreviewMarkup(
    displayState,
    "bootstrap-navbar-slider-card-preview-collapse",
  );

  const navbar = previewSurface.querySelector<HTMLElement>(".generated-bootstrap-navbar");
  const slider = previewSurface.querySelector<HTMLElement>(".generated-navbar-slider");
  const sliderValue = previewSurface.querySelector<HTMLElement>(
    ".generated-navbar-slider__value",
  );
  const sliderInput = previewSurface.querySelector<HTMLInputElement>(
    ".generated-navbar-slider__input",
  );
  const card = previewSurface.querySelector<HTMLElement>(".generated-content-card");
  const cardButton = previewSurface.querySelector<HTMLAnchorElement>(
    ".generated-content-card__button",
  );
  const cardImage = previewSurface.querySelector<HTMLImageElement>(
    ".generated-content-card__media",
  );

  if (!navbar || !slider || !sliderValue || !sliderInput || !card || !cardButton) {
    throw new Error("Expected combined navbar, slider, and card preview elements to exist.");
  }

  applyNavbarStyles(navbar, displayState.navbar);
  applySliderStyles(slider, sliderValue, sliderInput, displayState.navbar, displayState.slider);
  applyCardStyles(card, cardButton, cardImage, displayState.card);

  sliderValueInput.min = String(displayState.slider.min);
  sliderValueInput.max = String(displayState.slider.max);
  sliderValueInput.value = String(displayState.slider.value);
  sliderValueOutput.value = String(displayState.slider.value);

  cardPaddingValue.value = `${displayState.card.padding}px`;
  cardBorderRadiusValue.value = `${displayState.card.borderRadius}px`;

  htmlCode.value = buildHtmlCode(displayState);
  typescriptCode.value = buildTypeScriptCode(displayState);
  cssCode.value = buildCssCode(displayState);
}

function isCollapseContentControlEvent(event: Event): boolean {
  const target = event.target;
  return (
    target instanceof HTMLElement &&
    (target.closest('[data-editor-section="slider"]') !== null ||
      target.closest('[data-editor-section="card"]') !== null)
  );
}

function revealCollapsePreview(): void {
  const collapse = previewSurface.querySelector<HTMLElement>(".navbar-collapse");
  const toggler = previewSurface.querySelector<HTMLButtonElement>(".navbar-toggler");

  if (!collapse) {
    return;
  }

  collapse.classList.add("show");

  if (toggler) {
    toggler.setAttribute("aria-expanded", "true");
  }
}

function getDisplayState(nextState: CombinedEditorState): CombinedEditorState {
  return {
    navbar: {
      ...nextState.navbar,
      brandText: nextState.navbar.brandText.trim() || "Product Deck",
      brandHref: nextState.navbar.brandHref.trim() || "#",
      link1: {
        label: nextState.navbar.link1.label.trim(),
        href: nextState.navbar.link1.href.trim() || "#",
      },
      link2: {
        label: nextState.navbar.link2.label.trim(),
        href: nextState.navbar.link2.href.trim() || "#",
      },
      link3: {
        label: nextState.navbar.link3.label.trim(),
        href: nextState.navbar.link3.href.trim() || "#",
      },
    },
    slider: getDisplaySliderState(nextState.slider),
    card: {
      ...nextState.card,
      subtitle: nextState.card.subtitle.trim(),
      price: nextState.card.price.trim(),
      title: nextState.card.title.trim() || "Launch-ready promo card",
      description:
        nextState.card.description.trim() ||
        "Reveal a supporting content card directly inside the Bootstrap navbar collapse area.",
      buttonLabel: nextState.card.buttonLabel.trim() || "Open details",
      buttonHref: nextState.card.buttonHref.trim() || "#",
      imageUrl: nextState.card.imageUrl.trim(),
    },
  };
}

function getDisplaySliderState(nextState: SliderState): SliderState {
  const min = Math.min(nextState.min, nextState.max);
  const max = Math.max(nextState.min, nextState.max);

  return {
    label: nextState.label.trim() || "Launch readiness",
    min,
    max,
    value: clamp(nextState.value, min, max),
  };
}

function buildPreviewMarkup(nextState: CombinedEditorState, collapseId: string): string {
  const links = buildDisplayLinks(nextState.navbar);
  const linkMarkup = links
    .map(
      (link) =>
        `          <li class="nav-item">\n            <a class="${getNavLinkClassName(link.active)}" href="${escapeAttribute(link.href)}"${link.active ? ' aria-current="page"' : ""}>${escapeHtml(link.label)}</a>\n          </li>`,
    )
    .join("\n");

  const sliderId = `${collapseId}-range-slider`;
  const lines = [
    `<nav class="${getNavbarClassName(nextState.navbar)}" data-bs-theme="${nextState.navbar.theme}">`,
    `  <div class="${getContainerClassName(nextState.navbar.containerMode)}">`,
    `    <a class="navbar-brand" href="${escapeAttribute(nextState.navbar.brandHref)}">${escapeHtml(nextState.navbar.brandText)}</a>`,
    `    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#${escapeAttribute(collapseId)}" aria-controls="${escapeAttribute(collapseId)}" aria-expanded="false" aria-label="Toggle navigation">`,
    '      <span class="navbar-toggler-icon"></span>',
    "    </button>",
    `    <div class="collapse navbar-collapse" id="${escapeAttribute(collapseId)}">`,
    '      <div class="generated-bootstrap-navbar__collapse-panel w-100">',
  ];

  if (links.length > 0) {
    lines.push('        <ul class="navbar-nav">', linkMarkup, "        </ul>");
  }

  lines.push(
    '        <div class="generated-bootstrap-navbar__collapse-slider">',
    indentBlock(buildSliderMarkup(nextState.slider, sliderId), 10),
    "        </div>",
    '        <div class="generated-bootstrap-navbar__collapse-card">',
    indentBlock(buildCardMarkup(nextState.card), 10),
    "        </div>",
    "      </div>",
    "    </div>",
    "  </div>",
    "</nav>",
  );

  return lines.join("\n");
}

function buildSliderMarkup(nextState: SliderState, sliderId: string): string {
  return [
    '<div class="generated-navbar-slider">',
    '  <div class="generated-navbar-slider__header">',
    `    <label class="generated-navbar-slider__label" for="${escapeAttribute(sliderId)}">${escapeHtml(nextState.label)}</label>`,
    `    <span class="generated-navbar-slider__value">${nextState.value}</span>`,
    "  </div>",
    `  <input class="generated-navbar-slider__input form-range" id="${escapeAttribute(sliderId)}" type="range" min="${nextState.min}" max="${nextState.max}" step="1" value="${nextState.value}" />`,
    "</div>",
  ].join("\n");
}

function buildCardMarkup(nextState: CardState): string {
  const lines = ['<article class="generated-content-card">'];

  if (nextState.imageUrl.length > 0) {
    lines.push(
      `  <img class="generated-content-card__media" src="${escapeAttribute(nextState.imageUrl)}" alt="" />`,
    );
  }

  lines.push('  <div class="generated-content-card__body">');

  if (nextState.subtitle.length > 0 || nextState.price.length > 0) {
    lines.push('    <div class="generated-content-card__meta">');

    if (nextState.subtitle.length > 0) {
      lines.push(
        `      <p class="generated-content-card__subtitle">${escapeHtml(nextState.subtitle)}</p>`,
      );
    }

    if (nextState.price.length > 0) {
      lines.push(
        `      <p class="generated-content-card__price">${escapeHtml(nextState.price)}</p>`,
      );
    }

    lines.push("    </div>");
  }

  lines.push(
    `    <h3 class="generated-content-card__title">${escapeHtml(nextState.title)}</h3>`,
    `    <p class="generated-content-card__description">${escapeHtml(nextState.description)}</p>`,
    '    <div class="generated-content-card__actions">',
    `      <a class="generated-content-card__button" href="${escapeAttribute(nextState.buttonHref)}">${escapeHtml(nextState.buttonLabel)}</a>`,
    "    </div>",
    "  </div>",
    "</article>",
  );

  return lines.join("\n");
}

function buildHtmlCode(nextState: CombinedEditorState): string {
  return [
    "<!-- Requires Bootstrap 5 CSS + bundle JS -->",
    buildPreviewMarkup(nextState, "app-navbar-slider-card"),
  ].join("\n");
}

function buildTypeScriptCode(nextState: CombinedEditorState): string {
  const linkState = buildDisplayLinks(nextState.navbar);

  return [
    "const layoutState = {",
    "  navbar: {",
    `    brandText: ${JSON.stringify(nextState.navbar.brandText)},`,
    `    brandHref: ${JSON.stringify(nextState.navbar.brandHref)},`,
    `    links: ${JSON.stringify(linkState, null, 2).replace(/\n/g, "\n    ")},`,
    `    theme: ${JSON.stringify(nextState.navbar.theme)},`,
    `    backgroundColor: ${JSON.stringify(nextState.navbar.backgroundColor)},`,
    `    textColor: ${JSON.stringify(nextState.navbar.textColor)},`,
    `    accentColor: ${JSON.stringify(nextState.navbar.accentColor)},`,
    "  },",
    "  slider: {",
    `    label: ${JSON.stringify(nextState.slider.label)},`,
    `    min: ${nextState.slider.min},`,
    `    max: ${nextState.slider.max},`,
    `    value: ${nextState.slider.value},`,
    "  },",
    "  card: {",
    `    title: ${JSON.stringify(nextState.card.title)},`,
    `    description: ${JSON.stringify(nextState.card.description)},`,
    `    buttonLabel: ${JSON.stringify(nextState.card.buttonLabel)},`,
    `    buttonHref: ${JSON.stringify(nextState.card.buttonHref)},`,
    `    backgroundColor: ${JSON.stringify(nextState.card.backgroundColor)},`,
    `    textColor: ${JSON.stringify(nextState.card.textColor)},`,
    `    accentColor: ${JSON.stringify(nextState.card.accentColor)},`,
    "  },",
    "};",
    "",
    'const navbar = document.querySelector<HTMLElement>(".generated-bootstrap-navbar");',
    'const brand = navbar?.querySelector<HTMLAnchorElement>(".navbar-brand");',
    'const navLinks = navbar?.querySelectorAll<HTMLAnchorElement>(".nav-link");',
    'const sliderLabel = navbar?.querySelector<HTMLElement>(".generated-navbar-slider__label");',
    'const sliderValue = navbar?.querySelector<HTMLElement>(".generated-navbar-slider__value");',
    'const sliderInput = navbar?.querySelector<HTMLInputElement>(".generated-navbar-slider__input");',
    'const card = navbar?.querySelector<HTMLElement>(".generated-content-card");',
    'const cardTitle = card?.querySelector<HTMLElement>(".generated-content-card__title");',
    'const cardDescription = card?.querySelector<HTMLElement>(".generated-content-card__description");',
    'const cardButton = card?.querySelector<HTMLAnchorElement>(".generated-content-card__button");',
    "",
    "if (",
    "  navbar &&",
    "  brand &&",
    "  navLinks &&",
    "  sliderLabel &&",
    "  sliderValue &&",
    "  sliderInput &&",
    "  card &&",
    "  cardTitle &&",
    "  cardDescription &&",
    "  cardButton",
    ") {",
    '  navbar.dataset.bsTheme = layoutState.navbar.theme;',
    "  navbar.style.backgroundColor = layoutState.navbar.backgroundColor;",
    "  brand.textContent = layoutState.navbar.brandText;",
    "  brand.href = layoutState.navbar.brandHref;",
    "",
    "  navLinks.forEach((link, index) => {",
    "    const nextLink = layoutState.navbar.links[index];",
    "    if (!nextLink) {",
    "      return;",
    "    }",
    "",
    "    link.textContent = nextLink.label;",
    "    link.href = nextLink.href;",
    '    link.classList.toggle("active", nextLink.active);',
    '    link.toggleAttribute("aria-current", nextLink.active);',
    "  });",
    "",
    "  sliderLabel.textContent = layoutState.slider.label;",
    "  sliderInput.min = String(layoutState.slider.min);",
    "  sliderInput.max = String(layoutState.slider.max);",
    "  sliderInput.value = String(layoutState.slider.value);",
    "  sliderValue.textContent = String(layoutState.slider.value);",
    "",
    "  cardTitle.textContent = layoutState.card.title;",
    "  cardDescription.textContent = layoutState.card.description;",
    "  cardButton.textContent = layoutState.card.buttonLabel;",
    "  cardButton.href = layoutState.card.buttonHref;",
    "}",
  ].join("\n");
}

function buildCssCode(nextState: CombinedEditorState): string {
  const sliderSurface = hexToRgba(
    nextState.navbar.textColor,
    nextState.navbar.theme === "light" ? 0.14 : 0.08,
  );
  const lines = [
    "/* Requires Bootstrap 5 CSS */",
    ".generated-bootstrap-navbar {",
    `  background-color: ${nextState.navbar.backgroundColor};`,
    `  --bs-navbar-color: ${hexToRgba(nextState.navbar.textColor, 0.78)};`,
    `  --bs-navbar-hover-color: ${nextState.navbar.accentColor};`,
    `  --bs-navbar-active-color: ${nextState.navbar.accentColor};`,
    `  --bs-navbar-brand-color: ${nextState.navbar.textColor};`,
    `  --bs-navbar-brand-hover-color: ${nextState.navbar.accentColor};`,
    `  --bs-navbar-toggler-border-color: ${hexToRgba(nextState.navbar.textColor, 0.28)};`,
    `  --bs-navbar-toggler-icon-bg: ${buildTogglerIconDataUri(nextState.navbar.textColor)};`,
    "}",
    "",
    ".generated-bootstrap-navbar__collapse-panel {",
    "  display: grid;",
    "  gap: 1rem;",
    "  width: 100%;",
    "  padding-top: 1rem;",
    "}",
    "",
    ".generated-bootstrap-navbar__collapse-slider,",
    ".generated-bootstrap-navbar__collapse-card {",
    "  width: min(100%, 22rem);",
    "}",
    "",
    ".generated-navbar-slider {",
    "  display: grid;",
    "  gap: 0.75rem;",
    "  width: 100%;",
    "  padding: 1rem 1.1rem;",
    `  border: 1px solid ${hexToRgba(nextState.navbar.textColor, 0.24)};`,
    "  border-radius: 1rem;",
    `  background-color: ${sliderSurface};`,
    `  color: ${nextState.navbar.textColor};`,
    "}",
    "",
    ".generated-navbar-slider__header {",
    "  display: flex;",
    "  align-items: center;",
    "  justify-content: space-between;",
    "  gap: 0.75rem;",
    "}",
    "",
    ".generated-navbar-slider__label {",
    "  font-size: 0.875rem;",
    "  font-weight: 600;",
    "}",
    "",
    ".generated-navbar-slider__value {",
    `  color: ${nextState.navbar.accentColor};`,
    "  font-weight: 700;",
    "}",
    "",
    ".generated-navbar-slider__input {",
    "  width: 100%;",
    `  accent-color: ${nextState.navbar.accentColor};`,
    "  margin: 0;",
    "}",
    "",
    ".generated-content-card {",
    "  display: grid;",
    "  gap: 1.25rem;",
    "  width: 100%;",
    `  padding: ${nextState.card.padding}px;`,
    `  border-radius: ${nextState.card.borderRadius}px;`,
    `  background-color: ${nextState.card.backgroundColor};`,
    `  color: ${nextState.card.textColor};`,
    `  box-shadow: ${getCardShadowValue(nextState.card.shadowDepth)};`,
    "}",
    "",
    ".generated-content-card__button {",
    "  display: inline-flex;",
    "  align-items: center;",
    "  justify-content: center;",
    "  min-height: 2.75rem;",
    "  padding: 0.7rem 1rem;",
    "  border-radius: 999px;",
    "  text-decoration: none;",
    `  background-color: ${nextState.card.accentColor};`,
    `  color: ${getButtonTextColor(nextState.card.accentColor)};`,
    "}",
    "",
    "@media (min-width: 992px) {",
    "  .generated-bootstrap-navbar__collapse-slider,",
    "  .generated-bootstrap-navbar__collapse-card {",
    "    margin-left: auto;",
    "  }",
    "}",
  ];

  if (nextState.card.imageUrl.length > 0) {
    lines.push(
      "",
      ".generated-content-card__media {",
      "  width: 100%;",
      "  aspect-ratio: 16 / 9;",
      "  object-fit: cover;",
      `  border-radius: ${Math.max(nextState.card.borderRadius - 6, 8)}px;`,
      "}",
    );
  }

  return lines.join("\n");
}

function buildDisplayLinks(nextState: NavbarState): NavbarLinkDisplayState[] {
  const links = [
    buildDisplayLink(nextState.link1, nextState.activeLink === "1"),
    buildDisplayLink(nextState.link2, nextState.activeLink === "2"),
    buildDisplayLink(nextState.link3, nextState.activeLink === "3"),
  ];

  return links.filter((link): link is NavbarLinkDisplayState => link !== null);
}

function buildDisplayLink(
  nextState: NavbarLinkState,
  active: boolean,
): NavbarLinkDisplayState | null {
  if (nextState.label.length === 0) {
    return null;
  }

  return {
    label: nextState.label,
    href: nextState.href,
    active,
  };
}

function applyNavbarStyles(navbar: HTMLElement, nextState: NavbarState): void {
  navbar.style.backgroundColor = nextState.backgroundColor;
  navbar.style.setProperty("--bs-navbar-color", hexToRgba(nextState.textColor, 0.78));
  navbar.style.setProperty("--bs-navbar-hover-color", nextState.accentColor);
  navbar.style.setProperty("--bs-navbar-active-color", nextState.accentColor);
  navbar.style.setProperty("--bs-navbar-brand-color", nextState.textColor);
  navbar.style.setProperty("--bs-navbar-brand-hover-color", nextState.accentColor);
  navbar.style.setProperty(
    "--bs-navbar-toggler-border-color",
    hexToRgba(nextState.textColor, 0.28),
  );
  navbar.style.setProperty(
    "--bs-navbar-toggler-icon-bg",
    buildTogglerIconDataUri(nextState.textColor),
  );
}

function applySliderStyles(
  slider: HTMLElement,
  sliderValue: HTMLElement,
  sliderInput: HTMLInputElement,
  navbarState: NavbarState,
  nextState: SliderState,
): void {
  slider.style.backgroundColor = hexToRgba(
    navbarState.textColor,
    navbarState.theme === "light" ? 0.14 : 0.08,
  );
  slider.style.borderColor = hexToRgba(navbarState.textColor, 0.24);
  slider.style.color = navbarState.textColor;
  sliderValue.textContent = String(nextState.value);
  sliderValue.style.color = navbarState.accentColor;
  sliderInput.min = String(nextState.min);
  sliderInput.max = String(nextState.max);
  sliderInput.value = String(nextState.value);
  sliderInput.style.accentColor = navbarState.accentColor;
}

function applyCardStyles(
  card: HTMLElement,
  button: HTMLAnchorElement,
  image: HTMLImageElement | null,
  nextState: CardState,
): void {
  card.style.backgroundColor = nextState.backgroundColor;
  card.style.color = nextState.textColor;
  card.style.padding = `${nextState.padding}px`;
  card.style.borderRadius = `${nextState.borderRadius}px`;
  card.style.boxShadow = getCardShadowValue(nextState.shadowDepth);
  button.style.backgroundColor = nextState.accentColor;
  button.style.color = getButtonTextColor(nextState.accentColor);

  if (image) {
    image.style.borderRadius = `${Math.max(nextState.borderRadius - 6, 8)}px`;
  }
}

function getNavbarClassName(nextState: NavbarState): string {
  return [
    "navbar",
    "generated-bootstrap-navbar",
    getExpandClassName(nextState.expandMode),
    getNavbarShadowClassName(nextState.shadowDepth),
  ]
    .filter((className) => className.length > 0)
    .join(" ");
}

function getNavLinkClassName(active: boolean): string {
  return active ? "nav-link active" : "nav-link";
}

function getExpandClassName(expandMode: ExpandMode): string {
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

function getContainerClassName(containerMode: ContainerMode): string {
  return containerMode === "fluid" ? "container-fluid" : "container-xxl";
}

function getNavbarShadowClassName(shadowDepth: NavbarShadowDepth): string {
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

function getCardShadowValue(shadowDepth: CardShadowDepth): string {
  switch (shadowDepth) {
    case "medium":
      return "0 18px 42px rgba(15, 23, 42, 0.32)";
    case "strong":
      return "0 24px 56px rgba(15, 23, 42, 0.4)";
    case "soft":
      return "0 14px 30px rgba(15, 23, 42, 0.24)";
    case "none":
    default:
      return "none";
  }
}

function getButtonTextColor(accentColor: string): string {
  return getBrightness(accentColor) > 150 ? "#082f49" : "#f8fafc";
}

function getBrightness(hexColor: string): number {
  const normalized = hexColor.replace("#", "");
  const red = Number.parseInt(normalized.slice(0, 2), 16);
  const green = Number.parseInt(normalized.slice(2, 4), 16);
  const blue = Number.parseInt(normalized.slice(4, 6), 16);
  return (red * 299 + green * 587 + blue * 114) / 1000;
}

function parseInteger(value: string, fallback: number): number {
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function parseActiveLink(value: string): ActiveLink {
  if (value === "1" || value === "2" || value === "3") {
    return value;
  }

  return "none";
}

function parseTheme(value: string): ThemeMode {
  return value === "light" ? "light" : "dark";
}

function parseExpandMode(value: string): ExpandMode {
  if (
    value === "sm" ||
    value === "md" ||
    value === "lg" ||
    value === "xl" ||
    value === "xxl" ||
    value === "expanded"
  ) {
    return value;
  }

  return "collapsed";
}

function parseContainerMode(value: string): ContainerMode {
  return value === "fluid" ? "fluid" : "centered";
}

function parseNavbarShadowDepth(value: string): NavbarShadowDepth {
  if (value === "sm" || value === "md" || value === "lg") {
    return value;
  }

  return "none";
}

function parseCardShadowDepth(value: string): CardShadowDepth {
  if (value === "medium" || value === "strong" || value === "soft") {
    return value;
  }

  return "none";
}

function requireElement<T extends HTMLElement>(id: string): T {
  const element = document.getElementById(id);

  if (!element) {
    throw new Error(`Expected element with id "${id}" to exist.`);
  }

  return element as T;
}

function escapeHtml(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function escapeAttribute(value: string): string {
  return escapeHtml(value).replace(/"/g, "&quot;");
}

function hexToRgba(hexColor: string, alpha: number): string {
  const normalized = hexColor.replace("#", "");
  const red = Number.parseInt(normalized.slice(0, 2), 16);
  const green = Number.parseInt(normalized.slice(2, 4), 16);
  const blue = Number.parseInt(normalized.slice(4, 6), 16);

  return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
}

function buildTogglerIconDataUri(color: string): string {
  const svg = [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 30">',
    `<path stroke="${color}" stroke-linecap="round" stroke-miterlimit="10" stroke-width="2" d="M4 7h22M4 15h22M4 23h22"/>`,
    "</svg>",
  ].join("");

  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

function indentBlock(value: string, size: number): string {
  const prefix = " ".repeat(size);
  return value
    .split("\n")
    .map((line) => `${prefix}${line}`)
    .join("\n");
}
