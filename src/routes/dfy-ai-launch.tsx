import { createFileRoute } from "@tanstack/react-router";
import { DfyAiLaunchPage } from "@/components/dfy-ai-launch/DfyAiLaunchPage";

const TITLE = "Mindly | Master Generative AI & ChatGPT";
const DESCRIPTION =
  "Stop getting generic AI results. Our advanced prompt engineering course teaches you to command AI, save 10+ hours a week, and build a portfolio of high-value work. Join today!";

export const Route = createFileRoute("/dfy-ai-launch")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DfyAiLaunchPage,
});
