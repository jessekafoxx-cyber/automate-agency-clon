export const steps = [
  { id: "references", num: "01", label: "Gather your references", tool: "Framer + your funnel" },
  { id: "design-system", num: "02", label: "Extract the design system", tool: "ChatGPT" },
  { id: "connect", num: "03", label: "Connect the project", tool: "AI Studio + GitHub" },
  { id: "map", num: "04", label: "Map the customer journey", tool: "ChatGPT" },
  { id: "build", num: "05", label: "Build the pages", tool: "ChatGPT + code" },
  { id: "sync", num: "06", label: "Push and review", tool: "GitHub + AI Studio" },
  { id: "payments", num: "07", label: "Connect the payments", tool: "HighLevel" },
  { id: "launch", num: "08", label: "Test and publish", tool: "HighLevel" },
] as const;

export const prompts = {
  brand: `Study the design reference I've shared: [URL, screenshots, or authorized template files].

Extract a reusable design system for [brand name]. Document:
- Typography: font families, sizes, weights, hierarchy and line heights.
- Palette: backgrounds, text, accents, gradients and contrast.
- Layouts: hero, comparison cards, benefits, product showcase, pricing, FAQ and checkout.
- Components: buttons, icons, borders, shadows, card radii and responsive spacing.
- Motion: scrolling entrances, hover states and reduced-motion behavior.

If you can access my Framer project through an approved MCP connection, inspect its actual components and styles. Otherwise use the supplied references. Don't invent unavailable fonts, assets or implementation details. Use the reference as inspiration or apply the licensed template I supplied. Keep my own brand and offer distinct. Give me the design system before building.`,
  repo: `Inspect my connected GitHub repository: [owner/repository URL].

Identify the framework, router, project instructions, existing pages, design tokens and reusable components. Confirm the branch AI Studio is connected to.

Do not edit anything yet. List the files and routes you would add, the existing files you would need to touch, and how you will preserve the published homepage and existing functionality. Reuse existing dependencies where possible. Do not access or expose secrets.`,
  map: `Here is my existing sales funnel and its page URLs: [paste links or upload page copy].
My main product, bumps, upsells, downsells, prices and subscription terms are: [paste offer inventory].

Create a page inventory and a complete route map. For each page list its purpose, all original sections, associated product or price, accept destination, decline destination and any payment or fulfillment dependency. Preserve every section and all offer terms. Do not shorten the copy or invent claims. Flag any missing copy, pricing or routing information for my review before you build.`,
  build: `Build the approved funnel as separate routes inside my existing HighLevel AI Studio project, using its current framework and the approved design system.

Keep the original sales copy, full section structure, FAQs, testimonials, offer detail, pricing, order bumps and legal disclosures intact. Restyle the sections, not just their colors. Reuse the site's typography, responsive layouts, gradients and button styles. Create original or authorized product visuals where needed, and add subtle accessible animations.

Keep the existing site intact. Make reusable native components, scope new styles to the funnel, make each page mobile responsive, and wire the offer accept/decline destinations to the approved map. For payment actions, prepare labeled integration points only; never collect card data directly, simulate a successful purchase, or bypass payment verification. Do not publish yet.`,
  visuals: `Review the product visuals on each funnel page against the new design system. For each image, tell me what it needs to communicate and propose a visual format that matches the page.

Create original product mockups, dashboards, template galleries, comparison panels or creator grids using the assets and details I provided. Keep the product descriptions accurate. Do not add fake customer results, logos, testimonials, or figures. Use optimized image formats, useful alt text, and a consistent visual style. Replace only the approved assets.`,
  revision: `Review [page route] against [reference and original page]. Keep all copy and sections. Improve the layouts, typography, visual assets, spacing and mobile behavior. Fix any flashing of old styles or invisible content before hydration. Check reduced-motion preferences. Show me what changed and test the page before committing.`,
  push: `Review the latest commit on my connected GitHub branch. Compare your changes with the current project so that none of my recent edits are lost.

Run the available build and routing checks. Commit only the approved funnel additions and necessary route registration. Push a normal commit to the branch connected to AI Studio; never force-push or rewrite history. Verify that each new route, its components and assets are present in the remote tree. Report the commit link, new page URLs, test results, and anything I still need to configure. Do not publish for me.`,
  payments: `Use AI Studio's native payment integration for this project. Connect the existing HighLevel catalog items to the approved funnel map. Start in Test mode.

Main offer: [product and price].
Order bumps: [optional products and prices].
Upsells and downsells: [products, recurring terms, trial terms, and accepted/declined destinations].

Use the supported hosted checkout and saved-payment-method flow where available. Only advance on a verified payment result; retain the correct original order context for upsells. Do not insert card inputs or hardcode credentials. Make each charge and recurring term clear, prevent duplicate purchases, and show the correct order summary. Configure the confirmation and customer-access flow after a verified order. Stop for review if any offer type or routing behavior is not supported in this project's payment setup.`,
  test: `Create a test matrix for every purchase path using my approved route map. Include the main offer alone, each optional bump and both bumps, every upsell accept and decline route, the downsell, recurring offers and trial terms, failed payment, double-click, refresh, expired session and mobile checkout.

For each, list the expected charges, next page, HighLevel order/contact records, access and confirmation email. Identify which tests require the configured provider's test credentials. Never charge a real card, send live customer emails or publish. Mark a test passed only after you actually observe the expected result.`,
};

export const plan = [
  ["Sales page", "/offer", "Go to checkout", "Leave page"],
  ["Checkout", "/checkout", "DFY pack", "Stay on checkout"],
  ["Upsell 1", "/dfypack", "Portfolio expansion", "Exclusive offer"],
  ["Downsell", "/dfypack-exclusiveoffer", "Portfolio expansion", "Portfolio expansion"],
  ["Upsell 2", "/portfolioexpansion", "Membership", "Membership"],
  ["Membership", "/platinumcluboffer", "Confirmation", "Free trial"],
  ["Trial downsell", "/platinumclub-freetrial", "Confirmation", "Confirmation"],
  ["Confirmation", "/aiinfluencer-confirmed", "Customer portal", "—"],
] as const;

export const checks = [
  "Every original section, offer detail, and product price matches the approved source.",
  "All pages open directly and look correct on mobile, tablet, and desktop.",
  "CTA destinations, accepting and declining offers, and the downsell paths are correct.",
  "Main purchase, every bump, accepted upsells, and recurring offers use the verified test order.",
  "Failed or expired payments cannot reach a fake success page; repeated clicks do not duplicate charges.",
  "Trial length, renewal price, and cancellation terms are visible and match the product catalog.",
  "The correct contact, order and purchased-product records appear in HighLevel.",
  "The confirmation email and portal access work for the test buyer.",
  "The published domain and all route URLs work; the previous funnel will not receive unintended traffic.",
];
