import { initializePage, renderCardGrid, renderStackList } from "./shared.js";
initializePage();
renderCardGrid("services-grid", [
    {
        eyebrow: "Discovery",
        title: "Site architecture",
        description: "Map content into clear page-level entry points with simple navigation and scalable layout sections.",
    },
    {
        eyebrow: "Design system",
        title: "Reusable UI patterns",
        description: "Standardize hero areas, cards, stacks, and buttons so new pages stay visually coherent.",
    },
    {
        eyebrow: "Delivery",
        title: "Static deployment ready",
        description: "Compile TypeScript once and host the generated HTML, CSS, and JavaScript on any static platform.",
    },
]);
renderStackList("services-process", [
    {
        title: "Define page purposes",
        description: "Decide what belongs on each HTML page and keep the structure human-readable before adding dynamic behavior.",
    },
    {
        title: "Add typed enhancements",
        description: "Create page-specific modules for rendering repeated content, handling events, or progressively enhancing forms.",
    },
    {
        title: "Scale with confidence",
        description: "As the site grows, extend shared utilities and CSS tokens instead of introducing fragmented patterns.",
    },
]);
