import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import {
  Hero,
  Metrics,
  ResultsShowcase,
  ServicesBento,
  Process,
  Report,
  Compare,
  Testimonials,
  Faq,
  FinalCta,
} from "@/components/ai-content-team/AiContentTeamSections";
import { TEAM_TITLE, TEAM_DESCRIPTION } from "@/lib/ai-content-team-content";

const HERO_PHONE =
  "https://vibe.filesafe.space/1796739051909256960/assets/51fcc3f4-1036-47cc-bf59-0504108e3d25.png";

export const Route = createFileRoute("/ai-content-team")({
  head: () => ({
    meta: [
      { title: TEAM_TITLE },
      { name: "description", content: TEAM_DESCRIPTION },
      { property: "og:title", content: TEAM_TITLE },
      { property: "og:description", content: TEAM_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:image", content: HERO_PHONE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TEAM_TITLE },
      { name: "twitter:description", content: TEAM_DESCRIPTION },
      { name: "twitter:image", content: HERO_PHONE },
    ],
  }),
  component: AiContentTeamPage,
});

function AiContentTeamPage() {
  return (
    <div className="taffy min-h-screen text-foreground">
      <SiteHeader />
      <main>
        <Hero />
        <Metrics />
        <ResultsShowcase />
        <ServicesBento />
        <Process />
        <Report />
        <Compare />
        <Testimonials />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
    </div>
  );
}
