import { initializePage } from "./shared.js";
initializePage();
const heading = requireElement("h1-preview");
const textInput = requireElement("heading-text");
const textColorInput = requireElement("text-color");
const backgroundColorInput = requireElement("background-color");
const fontSizeInput = requireElement("font-size");
const fontWeightInput = requireElement("font-weight");
const textAlignInput = requireElement("text-align");
const letterSpacingInput = requireElement("letter-spacing");
const textTransformInput = requireElement("text-transform");
const paddingInput = requireElement("padding");
const borderRadiusInput = requireElement("border-radius");
const fontSizeValue = requireElement("font-size-value");
const letterSpacingValue = requireElement("letter-spacing-value");
const paddingValue = requireElement("padding-value");
const borderRadiusValue = requireElement("border-radius-value");
const htmlCode = requireElement("html-code");
const typescriptCode = requireElement("typescript-code");
const cssCode = requireElement("css-code");
const state = readState();
for (const control of document.querySelectorAll("#h1-editor-form input, #h1-editor-form select")) {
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
function render(nextState) {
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
function getDisplayText(nextState) {
    return nextState.text || "HTML tag h1";
}
function buildHtmlCode(displayText) {
    return `<h1 class="editable-heading">${escapeHtml(displayText)}</h1>`;
}
function buildTypeScriptCode(nextState, displayText) {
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
function buildCssCode(nextState) {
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
function parseTextAlign(value) {
    if (value === "center" || value === "right") {
        return value;
    }
    return "left";
}
function parseTextTransform(value) {
    if (value === "uppercase" ||
        value === "lowercase" ||
        value === "capitalize") {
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
