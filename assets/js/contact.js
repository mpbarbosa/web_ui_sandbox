import { initializePage, renderCardGrid, renderStackList } from "./shared.js";
initializePage();
renderCardGrid("contact-channels", [
    {
        eyebrow: "Email",
        title: "hello@example.com",
        description: "Use this block for your primary contact address, inbox workflow, or project intake alias.",
    },
    {
        eyebrow: "Availability",
        title: "Monday to Thursday",
        description: "Replace this placeholder with office hours, timezone details, or support response expectations.",
    },
    {
        eyebrow: "Location",
        title: "Remote-first collaboration",
        description: "Add your city, region, or meeting preferences if location matters to the project engagement.",
    },
]);
renderStackList("contact-faq", [
    {
        title: "What are we building?",
        description: "Clarify the product, landing page, documentation area, or campaign flow this site should support.",
    },
    {
        title: "What content is already available?",
        description: "List copy, imagery, brand tokens, and any technical constraints so the structure matches the real inputs.",
    },
    {
        title: "What happens after launch?",
        description: "Decide whether the site remains static or later grows into API integrations, forms, or a CMS-backed workflow.",
    },
]);
