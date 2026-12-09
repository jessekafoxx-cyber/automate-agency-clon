import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { IMG } from "@/lib/site-content";
import { WORKSHOP_DESCRIPTION, WORKSHOP_TITLE } from "@/lib/workshop-content";
import { Hero, Steps } from "@/components/workshop/WorkshopIntro";
import { PainPoints } from "@/components/workshop/WorkshopProblem";
import { Areas, HireClaude, WalkAway } from "@/components/workshop/WorkshopBuild";
import {
  Closing,
  Faq,
  FinalCta,
  Fit,
  Pricing,
  Tools,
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
      { property: "og:image", content: IMG.workshopMeeting },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: IMG.workshopMeeting },
    ],
  }),
  component: WorkshopPage,
});

function WorkshopPage() {
  return (
    <div className="taffy min-h-screen text-foreground">
      <SiteHeader />
      <main>
        <Hero />
        <PainPoints />
        <Steps />
        <Areas />
        <HireClaude />
        <WalkAway />
        <Fit />
        <Closing />
        <Tools />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
      <WorkshopStickyBar />
    </div>
  );
}
