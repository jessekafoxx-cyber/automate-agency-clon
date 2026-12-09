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

const TITLE = "AI Work Sprints and AI Operations Manager | Automation Agency";
const DESCRIPTION =
  "Put AI to work on your next launch and the work that follows. Hire us for an AI Work Sprint, or an AI Operations Manager to run it every week.";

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
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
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
