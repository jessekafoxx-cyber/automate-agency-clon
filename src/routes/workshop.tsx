import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { IMG } from "@/lib/site-content";
import { WORKSHOP_DESCRIPTION, WORKSHOP_TITLE } from "@/lib/workshop-content";
import { BonusStrip, Glance, Hero } from "@/components/workshop/WorkshopIntro";
import { Familiar, NotYou, SameJob, WhyNow } from "@/components/workshop/WorkshopProblem";
import { Brain, FirstJob, HowItWorks, Levels, WalkAway } from "@/components/workshop/WorkshopBuild";
import {
  Faq,
  Fit,
  FinalCta,
  Owner,
  Pricing,
  WorkshopStickyBar,
} from "@/components/workshop/WorkshopOffer";

export const Route = createFileRoute("/workshop")({
  head: () => ({
    meta: [
      { title: WORKSHOP_TITLE },
      { name: "description", content: WORKSHOP_DESCRIPTION },
      { property: "og:title", content: WORKSHOP_TITLE },
      { property: "og:description", content: WORKSHOP_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:image", content: IMG.carl },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: IMG.carl },
    ],
  }),
  component: WorkshopPage,
});

function WorkshopPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <Hero />
        <BonusStrip />
        <Glance />
        <Familiar />
        <NotYou />
        <WhyNow />
        <SameJob />
        <Brain />
        <FirstJob />
        <Levels />
        <HowItWorks />
        <WalkAway />
        <Owner />
        <Fit />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
      <WorkshopStickyBar />
    </div>
  );
}
