import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { IMG } from "@/lib/site-content";
import { W2_DESCRIPTION, W2_TITLE } from "@/lib/workshop2-content";
import {
  W2Audiences,
  W2EndCta,
  W2Faq,
  W2Hero,
  W2How,
  W2Monday,
  W2Next,
  W2Proof,
  W2Services,
  W2Sound,
  W2Stories,
  W2Ways,
} from "@/components/workshop2/Workshop2Sections";

export const Route = createFileRoute("/workshop-2")({
  head: () => ({
    meta: [
      { title: W2_TITLE },
      { name: "description", content: W2_DESCRIPTION },
      { property: "og:title", content: W2_TITLE },
      { property: "og:description", content: W2_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:image", content: IMG.founder },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: IMG.founder },
    ],
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap",
      },
    ],
  }),
  component: Workshop2Page,
});

function Workshop2Page() {
  return (
    <div className="taffy min-h-screen text-foreground">
      <SiteHeader />
      <main>
        <W2Hero />
        <W2Audiences />
        <W2Sound />
        <W2Monday />
        <W2How />
        <W2Ways />
        <W2Services />
        <W2Stories />
        <W2Proof />
        <W2Next />
        <W2Faq />
        <W2EndCta />
      </main>
      <SiteFooter />
    </div>
  );
}
