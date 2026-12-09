import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { HeroSection } from "@/components/site/HeroSection";
import { ObjectionsSection } from "@/components/site/ObjectionsSection";
import { HowSection } from "@/components/site/HowSection";
import { OffersSection } from "@/components/site/OffersSection";
import { CapabilitiesSection } from "@/components/site/CapabilitiesSection";
import { ProofSection } from "@/components/site/ProofSection";
import { StorySection } from "@/components/site/StorySection";
import { FaqSection } from "@/components/site/FaqSection";
import { SiteFooter, StickyBar } from "@/components/site/SiteFooter";
import { IMG } from "@/lib/site-content";

const TITLE = "Subtasks.ai | AI Work Sprints & AI Operations Manager";
const DESCRIPTION =
  "Put AI to work on your next launch and the work that follows. Subtasks.ai sets up and manages AI agents, sales pages, and operations for growing businesses.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:image", content: IMG.founder },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: IMG.founder },
    ],
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Instrument+Serif:ital@0;1&display=swap",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="taffy min-h-screen text-foreground">
      <SiteHeader />
      <main>
        <HeroSection />
        <ObjectionsSection />
        <HowSection />
        <OffersSection />
        <CapabilitiesSection />
        <ProofSection />
        <StorySection />
        <FaqSection />
      </main>
      <SiteFooter />
      <StickyBar />
    </div>
  );
}
