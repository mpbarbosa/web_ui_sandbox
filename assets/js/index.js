import { initializePage, renderCardGrid, renderStackList } from "./shared.js";
initializePage();
renderCardGrid("home-highlights", [
    {
        eyebrow: "Semantic structure",
        title: "Multi-page by default",
        description: "Each page has its own HTML file, so information architecture stays explicit and easy to navigate.",
    },
    {
        eyebrow: "Typed behavior",
        title: "Small TypeScript modules",
        description: "Use isolated page scripts for interactivity or dynamic rendering without adding a heavy client framework.",
    },
    {
        eyebrow: "Shared styling",
        title: "One CSS system",
        description: "A single stylesheet keeps tokens, layout primitives, and reusable visual patterns aligned across pages.",
    },
]);
renderStackList("home-workflow", [
    {
        title: "Edit content directly in HTML",
        description: "Keep headers, landmarks, and core page structure obvious to anyone reading the source.",
    },
    {
        title: "Move repeated UI data into TypeScript",
        description: "Generate cards, timelines, FAQs, or navigation enhancements from typed arrays instead of copy-pasting markup.",
    },
    {
        title: "Compile before shipping",
        description: "Run the npm build command to emit browser-ready JavaScript into assets/js for static hosting.",
    },
]);
