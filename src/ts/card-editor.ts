import { initializePage } from "./shared.js";

interface CardEditorState {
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
  textAlign: "left" | "center" | "right";
  padding: number;
  borderRadius: number;
  shadowDepth: "none" | "soft" | "medium" | "strong";
}

initializePage();

const card = requireElement<HTMLElement>("card-preview");
const image = requireElement<HTMLImageElement>("card-image");
const subtitle = requireElement<HTMLElement>("card-subtitle");
const price = requireElement<HTMLElement>("card-price");
const title = requireElement<HTMLElement>("card-title");
const description = requireElement<HTMLElement>("card-description");
const button = requireElement<HTMLAnchorElement>("card-button");

const subtitleInput = requireElement<HTMLInputElement>("card-subtitle-input");
const priceInput = requireElement<HTMLInputElement>("card-price-input");
const titleInput = requireElement<HTMLInputElement>("card-title-input");
const descriptionInput = requireElement<HTMLTextAreaElement>("card-description-input");
const buttonLabelInput = requireElement<HTMLInputElement>("card-button-label-input");
const buttonHrefInput = requireElement<HTMLInputElement>("card-button-href-input");
const imageInput = requireElement<HTMLInputElement>("card-image-input");
const backgroundColorInput = requireElement<HTMLInputElement>("card-background-color-input");
const textColorInput = requireElement<HTMLInputElement>("card-text-color-input");
const accentColorInput = requireElement<HTMLInputElement>("card-accent-color-input");
const textAlignInput = requireElement<HTMLSelectElement>("card-text-align-input");
const paddingInput = requireElement<HTMLInputElement>("card-padding-input");
const borderRadiusInput = requireElement<HTMLInputElement>("card-border-radius-input");
const shadowDepthInput = requireElement<HTMLSelectElement>("card-shadow-depth-input");

const paddingValue = requireElement<HTMLOutputElement>("card-padding-value");
const borderRadiusValue = requireElement<HTMLOutputElement>("card-border-radius-value");
const htmlCode = requireElement<HTMLTextAreaElement>("card-html-code");
const typescriptCode = requireElement<HTMLTextAreaElement>("card-typescript-code");
const cssCode = requireElement<HTMLTextAreaElement>("card-css-code");

const state: CardEditorState = readState();

for (const control of document.querySelectorAll<
  HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
>("#card-editor-form input, #card-editor-form select, #card-editor-form textarea")) {
  control.addEventListener("input", handleChange);
  control.addEventListener("change", handleChange);
}

render(state);

function handleChange(): void {
  const nextState = readState();
  Object.assign(state, nextState);
  render(state);
}

function readState(): CardEditorState {
  return {
    subtitle: subtitleInput.value,
    price: priceInput.value,
    title: titleInput.value,
    description: descriptionInput.value,
    buttonLabel: buttonLabelInput.value,
    buttonHref: buttonHrefInput.value || "#",
    imageUrl: imageInput.value,
    backgroundColor: backgroundColorInput.value,
    textColor: textColorInput.value,
    accentColor: accentColorInput.value,
    textAlign: parseTextAlign(textAlignInput.value),
    padding: Number(paddingInput.value),
    borderRadius: Number(borderRadiusInput.value),
    shadowDepth: parseShadowDepth(shadowDepthInput.value),
  };
}

function render(nextState: CardEditorState): void {
  const displayState = getDisplayState(nextState);

  subtitle.textContent = displayState.subtitle;
  subtitle.hidden = displayState.subtitle.length === 0;

  price.textContent = displayState.price;
  price.hidden = displayState.price.length === 0;

  title.textContent = displayState.title;
  description.textContent = displayState.description;
  button.textContent = displayState.buttonLabel;
  button.href = displayState.buttonHref;

  image.hidden = displayState.imageUrl.length === 0;
  if (displayState.imageUrl.length > 0) {
    image.src = displayState.imageUrl;
  } else {
    image.removeAttribute("src");
  }

  card.style.backgroundColor = displayState.backgroundColor;
  card.style.color = displayState.textColor;
  card.style.textAlign = displayState.textAlign;
  card.style.padding = `${displayState.padding}px`;
  card.style.borderRadius = `${displayState.borderRadius}px`;
  card.style.boxShadow = getShadowValue(displayState.shadowDepth);
  button.style.backgroundColor = displayState.accentColor;
  button.style.color = getButtonTextColor(displayState.accentColor);

  paddingValue.value = `${displayState.padding}px`;
  borderRadiusValue.value = `${displayState.borderRadius}px`;

  htmlCode.value = buildHtmlCode(displayState);
  typescriptCode.value = buildTypeScriptCode(displayState);
  cssCode.value = buildCssCode(displayState);
}

function getDisplayState(nextState: CardEditorState): CardEditorState {
  return {
    ...nextState,
    subtitle: nextState.subtitle.trim(),
    price: nextState.price.trim(),
    title: nextState.title.trim() || "Reusable content card",
    description:
      nextState.description.trim() ||
      "Generate a flexible card component with live preview and code output.",
    buttonLabel: nextState.buttonLabel.trim() || "Learn more",
    buttonHref: nextState.buttonHref.trim() || "#",
    imageUrl: nextState.imageUrl.trim(),
  };
}

function buildHtmlCode(nextState: CardEditorState): string {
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

function buildTypeScriptCode(nextState: CardEditorState): string {
  return [
    "const cardState = {",
    `  subtitle: ${JSON.stringify(nextState.subtitle)},`,
    `  price: ${JSON.stringify(nextState.price)},`,
    `  title: ${JSON.stringify(nextState.title)},`,
    `  description: ${JSON.stringify(nextState.description)},`,
    `  buttonLabel: ${JSON.stringify(nextState.buttonLabel)},`,
    `  buttonHref: ${JSON.stringify(nextState.buttonHref)},`,
    `  imageUrl: ${JSON.stringify(nextState.imageUrl)},`,
    `  backgroundColor: ${JSON.stringify(nextState.backgroundColor)},`,
    `  textColor: ${JSON.stringify(nextState.textColor)},`,
    `  accentColor: ${JSON.stringify(nextState.accentColor)},`,
    `  textAlign: ${JSON.stringify(nextState.textAlign)},`,
    `  padding: ${nextState.padding},`,
    `  borderRadius: ${nextState.borderRadius},`,
    `  shadowDepth: ${JSON.stringify(nextState.shadowDepth)},`,
    "};",
    "",
    'const card = document.querySelector<HTMLElement>(".generated-content-card");',
    'const title = document.querySelector<HTMLElement>(".generated-content-card__title");',
    'const description = document.querySelector<HTMLElement>(".generated-content-card__description");',
    'const button = document.querySelector<HTMLAnchorElement>(".generated-content-card__button");',
    "",
    "if (card && title && description && button) {",
    "  title.textContent = cardState.title;",
    "  description.textContent = cardState.description;",
    "  button.textContent = cardState.buttonLabel;",
    "  button.href = cardState.buttonHref;",
    "}",
  ].join("\n");
}

function buildCssCode(nextState: CardEditorState): string {
  const lines = [
    ".generated-content-card {",
    "  display: grid;",
    "  gap: 1.25rem;",
    `  padding: ${nextState.padding}px;`,
    `  border-radius: ${nextState.borderRadius}px;`,
    `  background-color: ${nextState.backgroundColor};`,
    `  color: ${nextState.textColor};`,
    `  text-align: ${nextState.textAlign};`,
    `  box-shadow: ${getShadowValue(nextState.shadowDepth)};`,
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
    `  background-color: ${nextState.accentColor};`,
    `  color: ${getButtonTextColor(nextState.accentColor)};`,
    "}",
  ];

  if (nextState.imageUrl.length > 0) {
    lines.push(
      "",
      ".generated-content-card__media {",
      "  width: 100%;",
      "  aspect-ratio: 16 / 9;",
      "  object-fit: cover;",
      `  border-radius: ${Math.max(nextState.borderRadius - 6, 8)}px;`,
      "}",
    );
  }

  return lines.join("\n");
}

function parseTextAlign(value: string): CardEditorState["textAlign"] {
  if (value === "center" || value === "right") {
    return value;
  }

  return "left";
}

function parseShadowDepth(value: string): CardEditorState["shadowDepth"] {
  if (value === "none" || value === "medium" || value === "strong") {
    return value;
  }

  return "soft";
}

function getShadowValue(shadowDepth: CardEditorState["shadowDepth"]): string {
  switch (shadowDepth) {
    case "none":
      return "none";
    case "medium":
      return "0 18px 42px rgba(15, 23, 42, 0.32)";
    case "strong":
      return "0 24px 56px rgba(15, 23, 42, 0.4)";
    case "soft":
    default:
      return "0 14px 30px rgba(15, 23, 42, 0.24)";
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

function requireElement<T extends HTMLElement>(id: string): T {
  const element = document.getElementById(id);

  if (!element) {
    throw new Error(`Expected element with id "${id}" to exist.`);
  }

  return element as T;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeAttribute(value: string): string {
  return escapeHtml(value).replace(/"/g, "&quot;");
}
