import { initializePage, renderLayerCardList, type LayerCardData } from "./shared.js";

type ShadowDepth = "none" | "soft" | "medium" | "strong";

interface LayerEditorState {
  selectedLayerIndex: number;
  backgroundColor: string;
  accentColor: string;
  gridTemplateColumns: string;
  showDescription: boolean;
  showId: boolean;
  cardHeight: number;
  paddingTop: number;
  paddingBottom: number;
  borderRadius: number;
  shadowDepth: ShadowDepth;
}

const mapaspLayers: LayerCardData[] = [
  {
    id: "streets",
    title: "Logradouros",
    description:
      "Segmentos de logradouro servidos pelo WMS publicado no registro de metadados consultado.",
    defaultEnabled: false,
  },
  {
    id: "municipal-markets",
    title: "Mercados Municipais",
    description:
      "Pontos de mercados municipais servidos pelo WMS publicado no registro de metadados consultado.",
    defaultEnabled: false,
  },
  {
    id: "street-market",
    title: "Feira Livre",
    description: "Pontos de feira livre servidos pelo WMS publicado no registro de metadados consultado.",
    defaultEnabled: false,
  },
  {
    id: "civil-police",
    title: "Policia Civil",
    description:
      "Unidades da Policia Civil servidas pelo WMS publicado no registro de metadados consultado.",
    defaultEnabled: false,
  },
  {
    id: "demographic-density",
    title: "Densidade Demografica",
    description:
      "Mapa tematico de densidade demografica de 2022 servido pelo WMS publicado no registro de metadados consultado.",
    defaultEnabled: false,
  },
  {
    id: "demographic-census",
    title: "Censo demografico",
    description:
      "Setores censitarios de 2022 servidos pelo WMS publicado no registro de metadados consultado.",
    defaultEnabled: false,
  },
  {
    id: "city-limits",
    title: "Limites de Sao Paulo",
    description:
      "Municipal boundary served from the scraped WMS capabilities metadata for LM_3550308_Poly.",
    defaultEnabled: false,
  },
  {
    id: "distritos",
    title: "Distritos",
    description: "Municipal district boundaries served from the imported WMS capabilities XML.",
    defaultEnabled: false,
  },
  {
    id: "subprefectures",
    title: "Subprefeituras",
    description: "Subprefecture boundaries served from the imported WMS capabilities XML.",
    defaultEnabled: true,
  },
  {
    id: "mobility",
    title: "Mobility corridor",
    description: "Illustrative transit route overlay across key neighborhoods.",
    defaultEnabled: false,
  },
  {
    id: "green-areas",
    title: "Green areas",
    description: "Example environmental overlay showing park influence zones.",
    defaultEnabled: false,
  },
];

initializePage();

const layerList = requireElement<HTMLElement>("mapasp-layer-list");
const editorForm = requireElement<HTMLFormElement>("mapasp-layer-editor-form");
const layerIdInput = requireElement<HTMLInputElement>("mapasp-layer-id-input");
const layerTitleInput = requireElement<HTMLInputElement>("mapasp-layer-title-input");
const layerDescriptionInput = requireElement<HTMLTextAreaElement>("mapasp-layer-description-input");
const layerVisibilityInput = requireElement<HTMLSelectElement>("mapasp-layer-visibility-input");
const backgroundColorInput = requireElement<HTMLInputElement>("mapasp-layer-background-color-input");
const accentColorInput = requireElement<HTMLInputElement>("mapasp-layer-accent-color-input");
const gridTemplateColumnsInput = requireElement<HTMLInputElement>(
  "mapasp-layer-grid-template-columns-input",
);
const showDescriptionInput = requireElement<HTMLInputElement>("mapasp-layer-show-description-input");
const showIdInput = requireElement<HTMLInputElement>("mapasp-layer-show-id-input");
const cardHeightInput = requireElement<HTMLInputElement>("mapasp-layer-card-height-input");
const cardHeightValue = requireElement<HTMLOutputElement>("mapasp-layer-card-height-value");
const paddingTopInput = requireElement<HTMLInputElement>("mapasp-layer-padding-top-input");
const paddingTopValue = requireElement<HTMLOutputElement>("mapasp-layer-padding-top-value");
const paddingBottomInput = requireElement<HTMLInputElement>("mapasp-layer-padding-bottom-input");
const paddingBottomValue = requireElement<HTMLOutputElement>("mapasp-layer-padding-bottom-value");
const borderRadiusInput = requireElement<HTMLInputElement>("mapasp-layer-border-radius-input");
const borderRadiusValue = requireElement<HTMLOutputElement>("mapasp-layer-border-radius-value");
const shadowDepthInput = requireElement<HTMLSelectElement>("mapasp-layer-shadow-depth-input");

const state: LayerEditorState = {
  selectedLayerIndex: getInitialSelectedLayerIndex(mapaspLayers),
  backgroundColor: "#111827",
  accentColor: "#7dd3fc",
  gridTemplateColumns: "1fr",
  showDescription: true,
  showId: true,
  cardHeight: 180,
  paddingTop: 20,
  paddingBottom: 20,
  borderRadius: 20,
  shadowDepth: "soft",
};

for (const control of editorForm.querySelectorAll<
  HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
>("input, select, textarea")) {
  control.addEventListener("input", handleFormChange);
  control.addEventListener("change", handleFormChange);
}

layerList.addEventListener("click", handleLayerListClick);
layerList.addEventListener("keydown", handleLayerListKeydown);

render();

function handleFormChange(): void {
  const selectedLayer = mapaspLayers[state.selectedLayerIndex];

  selectedLayer.id = layerIdInput.value.trim();
  selectedLayer.title = layerTitleInput.value.trim();
  selectedLayer.description = layerDescriptionInput.value.trim();
  selectedLayer.defaultEnabled = layerVisibilityInput.value === "true";

  state.backgroundColor = backgroundColorInput.value;
  state.accentColor = accentColorInput.value;
  state.gridTemplateColumns = readGridTemplateColumns(gridTemplateColumnsInput.value);
  state.showDescription = showDescriptionInput.checked;
  state.showId = showIdInput.checked;
  state.cardHeight = Number(cardHeightInput.value);
  state.paddingTop = Number(paddingTopInput.value);
  state.paddingBottom = Number(paddingBottomInput.value);
  state.borderRadius = Number(borderRadiusInput.value);
  state.shadowDepth = parseShadowDepth(shadowDepthInput.value);

  render();
}

function handleLayerListClick(event: MouseEvent): void {
  const layerIndex = getLayerIndexFromEvent(event.target);

  if (layerIndex === null) {
    return;
  }

  state.selectedLayerIndex = layerIndex;
  render();
}

function handleLayerListKeydown(event: KeyboardEvent): void {
  if (event.key !== "Enter" && event.key !== " ") {
    return;
  }

  const layerIndex = getLayerIndexFromEvent(event.target);

  if (layerIndex === null) {
    return;
  }

  event.preventDefault();
  state.selectedLayerIndex = layerIndex;
  render();
}

function render(): void {
  renderLayerCardList("mapasp-layer-list", mapaspLayers, state.selectedLayerIndex);
  syncForm();
  syncCardStyles();
}

function syncForm(): void {
  const selectedLayer = mapaspLayers[state.selectedLayerIndex];

  setValue(layerIdInput, selectedLayer.id);
  setValue(layerTitleInput, selectedLayer.title);
  setValue(layerDescriptionInput, selectedLayer.description);
  setValue(layerVisibilityInput, String(selectedLayer.defaultEnabled));
  setValue(backgroundColorInput, state.backgroundColor);
  setValue(accentColorInput, state.accentColor);
  setValue(gridTemplateColumnsInput, state.gridTemplateColumns);
  showDescriptionInput.checked = state.showDescription;
  showIdInput.checked = state.showId;
  setValue(cardHeightInput, String(state.cardHeight));
  setValue(paddingTopInput, String(state.paddingTop));
  setValue(paddingBottomInput, String(state.paddingBottom));
  setValue(borderRadiusInput, String(state.borderRadius));
  setValue(shadowDepthInput, state.shadowDepth);
  cardHeightValue.value = `${state.cardHeight}px`;
  paddingTopValue.value = `${state.paddingTop}px`;
  paddingBottomValue.value = `${state.paddingBottom}px`;
  borderRadiusValue.value = `${state.borderRadius}px`;
  updateToggleOutput("mapasp-layer-show-description-input", state.showDescription);
  updateToggleOutput("mapasp-layer-show-id-input", state.showId);
}

function syncCardStyles(): void {
  layerList.style.setProperty("--layer-card-background", state.backgroundColor);
  layerList.style.setProperty("--layer-card-accent", state.accentColor);
  layerList.style.setProperty("--layer-card-grid-template-columns", state.gridTemplateColumns);
  layerList.style.setProperty("--layer-card-min-height", `${state.cardHeight}px`);
  layerList.style.setProperty("--layer-card-padding-top", `${state.paddingTop}px`);
  layerList.style.setProperty("--layer-card-padding-bottom", `${state.paddingBottom}px`);
  layerList.style.setProperty("--layer-card-radius", `${state.borderRadius}px`);
  layerList.style.setProperty("--layer-card-shadow", getShadowValue(state.shadowDepth));
  layerList.dataset.showDescription = String(state.showDescription);
  layerList.dataset.showId = String(state.showId);
}

function getInitialSelectedLayerIndex(layers: LayerCardData[]): number {
  const defaultLayerIndex = layers.findIndex((layer) => layer.defaultEnabled);

  if (defaultLayerIndex >= 0) {
    return defaultLayerIndex;
  }

  return 0;
}

function getLayerIndexFromEvent(target: EventTarget | null): number | null {
  if (!(target instanceof HTMLElement)) {
    return null;
  }

  const layerCard = target.closest<HTMLElement>(".layer-card");
  const layerIndex = layerCard?.dataset.layerIndex;

  if (layerIndex === undefined) {
    return null;
  }

  const parsedIndex = Number(layerIndex);
  return Number.isInteger(parsedIndex) ? parsedIndex : null;
}

function parseShadowDepth(value: string): ShadowDepth {
  if (value === "none" || value === "medium" || value === "strong") {
    return value;
  }

  return "soft";
}

function getShadowValue(shadowDepth: ShadowDepth): string {
  switch (shadowDepth) {
    case "none":
      return "none";
    case "medium":
      return "0 20px 40px rgba(15, 23, 42, 0.4)";
    case "strong":
      return "0 24px 56px rgba(15, 23, 42, 0.5)";
    case "soft":
    default:
      return "0 24px 50px rgba(15, 23, 42, 0.35)";
  }
}

function readGridTemplateColumns(value: string): string {
  const trimmedValue = value.trim();

  if (trimmedValue.length === 0) {
    return "1fr";
  }

  return trimmedValue;
}

function updateToggleOutput(inputId: string, enabled: boolean): void {
  const toggleOutput = document.querySelector<HTMLOutputElement>(`output[for="${inputId}"]`);

  if (!toggleOutput) {
    throw new Error(`Expected output for "${inputId}" to exist.`);
  }

  toggleOutput.value = enabled ? "On" : "Off";
  toggleOutput.textContent = enabled ? "On" : "Off";
}

function setValue(
  element: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement,
  value: string,
): void {
  if (element.value !== value) {
    element.value = value;
  }
}

function requireElement<T extends HTMLElement>(id: string): T {
  const element = document.getElementById(id);

  if (!element) {
    throw new Error(`Expected element with id "${id}" to exist.`);
  }

  return element as T;
}
