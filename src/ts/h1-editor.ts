import { initializePage } from "./shared.js";

interface EditorState {
  text: string;
  textColor: string;
  backgroundColor: string;
  fontSize: number;
  fontWeight: string;
  textAlign: "left" | "center" | "right";
  letterSpacing: number;
  textTransform: "none" | "uppercase" | "lowercase" | "capitalize";
  padding: number;
  borderRadius: number;
}

initializePage();

const heading = requireElement<HTMLHeadingElement>("h1-preview");
const textInput = requireElement<HTMLInputElement>("heading-text");
const textColorInput = requireElement<HTMLInputElement>("text-color");
const backgroundColorInput = requireElement<HTMLInputElement>("background-color");
const fontSizeInput = requireElement<HTMLInputElement>("font-size");
const fontWeightInput = requireElement<HTMLSelectElement>("font-weight");
const textAlignInput = requireElement<HTMLSelectElement>("text-align");
const letterSpacingInput = requireElement<HTMLInputElement>("letter-spacing");
const textTransformInput = requireElement<HTMLSelectElement>("text-transform");
const paddingInput = requireElement<HTMLInputElement>("padding");
const borderRadiusInput = requireElement<HTMLInputElement>("border-radius");

const fontSizeValue = requireElement<HTMLOutputElement>("font-size-value");
const letterSpacingValue = requireElement<HTMLOutputElement>("letter-spacing-value");
const paddingValue = requireElement<HTMLOutputElement>("padding-value");
const borderRadiusValue = requireElement<HTMLOutputElement>("border-radius-value");
const htmlCode = requireElement<HTMLTextAreaElement>("html-code");
const typescriptCode = requireElement<HTMLTextAreaElement>("typescript-code");
const cssCode = requireElement<HTMLTextAreaElement>("css-code");

const state: EditorState = readState();

for (const control of document.querySelectorAll<HTMLInputElement | HTMLSelectElement>(
  "#h1-editor-form input, #h1-editor-form select",
)) {
  control.addEventListener("input", handleChange);
  control.addEventListener("change", handleChange);
}

render(state);

function handleChange(): void {
  const nextState = readState();
  Object.assign(state, nextState);
  render(state);
}

function readState(): EditorState {
  return {
    text: textInput.value,
    textColor: textColorInput.value,
    backgroundColor: backgroundColorInput.value,
    fontSize: Number(fontSizeInput.value),
    fontWeight: fontWeightInput.value,
    textAlign: parseTextAlign(textAlignInput.value),
    letterSpacing: Number(letterSpacingInput.value),
    textTransform: parseTextTransform(textTransformInput.value),
    padding: Number(paddingInput.value),
    borderRadius: Number(borderRadiusInput.value),
  };
}

function render(nextState: EditorState): void {
  const displayText = getDisplayText(nextState);

  heading.textContent = displayText;
  heading.style.color = nextState.textColor;
  heading.style.backgroundColor = nextState.backgroundColor;
  heading.style.fontSize = `${nextState.fontSize}px`;
  heading.style.fontWeight = nextState.fontWeight;
  heading.style.textAlign = nextState.textAlign;
  heading.style.letterSpacing = `${nextState.letterSpacing}px`;
  heading.style.textTransform = nextState.textTransform;
  heading.style.padding = `${nextState.padding}px`;
  heading.style.borderRadius = `${nextState.borderRadius}px`;

  fontSizeValue.value = `${nextState.fontSize}px`;
  letterSpacingValue.value = `${nextState.letterSpacing}px`;
  paddingValue.value = `${nextState.padding}px`;
  borderRadiusValue.value = `${nextState.borderRadius}px`;

  htmlCode.value = buildHtmlCode(displayText);
  typescriptCode.value = buildTypeScriptCode(nextState, displayText);
  cssCode.value = buildCssCode(nextState);
}

function getDisplayText(nextState: EditorState): string {
  return nextState.text || "HTML tag h1";
}

function buildHtmlCode(displayText: string): string {
  return `<h1 class="editable-heading">${escapeHtml(displayText)}</h1>`;
}

function buildTypeScriptCode(nextState: EditorState, displayText: string): string {
  return [
    "const headingState = {",
    `  text: ${JSON.stringify(displayText)},`,
    `  textColor: ${JSON.stringify(nextState.textColor)},`,
    `  backgroundColor: ${JSON.stringify(nextState.backgroundColor)},`,
    `  fontSize: ${nextState.fontSize},`,
    `  fontWeight: ${JSON.stringify(nextState.fontWeight)},`,
    `  textAlign: ${JSON.stringify(nextState.textAlign)},`,
    `  letterSpacing: ${nextState.letterSpacing},`,
    `  textTransform: ${JSON.stringify(nextState.textTransform)},`,
    `  padding: ${nextState.padding},`,
    `  borderRadius: ${nextState.borderRadius},`,
    "};",
    "",
    'const heading = document.querySelector<HTMLHeadingElement>(".editable-heading");',
    "",
    "if (heading) {",
    "  heading.textContent = headingState.text;",
    "}",
  ].join("\n");
}

function buildCssCode(nextState: EditorState): string {
  return [
    ".editable-heading {",
    "  margin: 0;",
    `  color: ${nextState.textColor};`,
    `  background-color: ${nextState.backgroundColor};`,
    `  font-size: ${nextState.fontSize}px;`,
    `  font-weight: ${nextState.fontWeight};`,
    `  text-align: ${nextState.textAlign};`,
    `  letter-spacing: ${nextState.letterSpacing}px;`,
    `  text-transform: ${nextState.textTransform};`,
    `  padding: ${nextState.padding}px;`,
    `  border-radius: ${nextState.borderRadius}px;`,
    "}",
  ].join("\n");
}

function parseTextAlign(value: string): EditorState["textAlign"] {
  if (value === "center" || value === "right") {
    return value;
  }

  return "left";
}

function parseTextTransform(value: string): EditorState["textTransform"] {
  if (
    value === "uppercase" ||
    value === "lowercase" ||
    value === "capitalize"
  ) {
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
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}
