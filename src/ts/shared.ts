export interface ContentCard {
  eyebrow: string;
  title: string;
  description: string;
}

export interface StackItemData {
  title: string;
  description: string;
}

export interface LayerCardData {
  id: string;
  title: string;
  description: string;
  defaultEnabled: boolean;
}

export function initializePage(): void {
  markActiveNavigation();
  updateFooterYear();
}

export function renderCardGrid(containerId: string, cards: ContentCard[]): void {
  const container = requireElement(containerId);
  container.replaceChildren(
    ...cards.map((card) => {
      const article = document.createElement("article");
      article.className = "card";

      const eyebrow = document.createElement("p");
      eyebrow.className = "eyebrow";
      eyebrow.textContent = card.eyebrow;

      const title = document.createElement("h3");
      title.textContent = card.title;

      const description = document.createElement("p");
      description.textContent = card.description;

      article.append(eyebrow, title, description);
      return article;
    }),
  );
}

export function renderStackList(containerId: string, items: StackItemData[]): void {
  const container = requireElement(containerId);
  container.replaceChildren(
    ...items.map((item, index) => {
      const article = document.createElement("article");
      article.className = "stack-item";

      const badge = document.createElement("span");
      badge.className = "stack-item__index";
      badge.textContent = String(index + 1).padStart(2, "0");

      const title = document.createElement("h3");
      title.textContent = item.title;

      const description = document.createElement("p");
      description.textContent = item.description;

      article.append(badge, title, description);
      return article;
    }),
  );
}

export function renderLayerCardList(
  containerId: string,
  layers: readonly LayerCardData[],
  selectedLayerIndex = 0,
): void {
  const container = requireElement(containerId);
  container.replaceChildren(
    ...layers.map((layer, index) => {
      const article = document.createElement("article");
      article.className = "layer-card";
      article.dataset.layerIndex = String(index);
      article.dataset.selected = String(index === selectedLayerIndex);
      article.tabIndex = 0;
      article.setAttribute("role", "button");
      article.setAttribute("aria-pressed", String(index === selectedLayerIndex));

      const header = document.createElement("div");
      header.className = "layer-card__header";

      const titleGroup = document.createElement("div");

      const eyebrow = document.createElement("p");
      eyebrow.className = "eyebrow";
      eyebrow.textContent = layer.id;

      const title = document.createElement("h3");
      title.textContent = layer.title;

      titleGroup.append(eyebrow, title);

      const status = document.createElement("span");
      status.className = "layer-card__status";
      status.dataset.enabled = String(layer.defaultEnabled);
      status.textContent = layer.defaultEnabled ? "Default on" : "Optional";

      header.append(titleGroup, status);

      const description = document.createElement("p");
      description.className = "layer-card__description";
      description.textContent = layer.description;

      article.append(header, description);
      return article;
    }),
  );
}

function markActiveNavigation(): void {
  const currentPage =
    document.body.dataset.page ?? window.location.pathname.split("/").pop() ?? "index.html";

  for (const link of document.querySelectorAll<HTMLAnchorElement>("[data-nav-link]")) {
    if (link.getAttribute("href") === currentPage) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  }
}

function updateFooterYear(): void {
  for (const target of document.querySelectorAll<HTMLElement>("[data-current-year]")) {
    target.textContent = String(new Date().getFullYear());
  }
}

function requireElement(containerId: string): HTMLElement {
  const element = document.getElementById(containerId);

  if (!element) {
    throw new Error(`Expected element with id "${containerId}" to exist.`);
  }

  return element;
}
