import { createFileRoute } from "@tanstack/react-router";
import { HomeNav } from "@/components/home/HomeNav";
import { HomeHero } from "@/components/home/HomeHero";
import {
  HomeProblem,
  HomeTimeline,
  HomeOffers,
  HomeCapabilities,
} from "@/components/home/HomeSections";
import { HomeProof, HomeFounder, HomeDecisions } from "@/components/home/HomeProof";
import { HomeFaq, HomeCta, HomeFooter } from "@/components/home/HomeClose";
import { IMG } from "@/lib/site-content";

const TITLE = "AI Work Sprints & AI Operations Manager | Automation Agency";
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
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Instrument+Serif:ital@0;1&display=swap",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <HomeNav />
      <main>
        <HomeHero />
        <HomeProblem />
        <HomeTimeline />
        <HomeOffers />
        <HomeCapabilities />
        <HomeProof />
        <HomeFounder />
        <HomeDecisions />
        <HomeFaq />
        <HomeCta />
      </main>
      <HomeFooter />
    </div>
  );
}
