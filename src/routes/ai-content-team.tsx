import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { IMG } from "@/lib/taffy-content";
import { Hero } from "@/components/taffy/hero";
import { MetricsSection } from "@/components/taffy/metrics";
import { ResultsShowcase } from "@/components/taffy/results-showcase";
import { ServicesBento } from "@/components/taffy/services-bento";
import { ProcessSection } from "@/components/taffy/process";
import { ReportSection } from "@/components/taffy/report";
import { CompareSection } from "@/components/taffy/compare";
import { Testimonials } from "@/components/taffy/testimonials";
import { PricingPlans } from "@/components/taffy/pricing";
import { AuditForm } from "@/components/taffy/audit-form";
import { FaqSection } from "@/components/taffy/faq";
import { FinalCta } from "@/components/taffy/final-cta";
import { Newsletter } from "@/components/taffy/newsletter";

const title = "Taffy — Social media growth that gets you seen";
const description =
  "Taffy plans, films and posts short-form content and creator ads for brands, then reports on every view, follower and sale.";

export const Route = createFileRoute("/ai-content-team")({
  head: () => ({
    meta: [
      { title },
      // Remove this line once the page has its final text, so search engines can list it.
      { name: "robots", content: "noindex" },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:image", content: IMG.reelHalcyon },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: IMG.reelHalcyon },
    ],
  }),
  component: AiContentTeamPage,
});

function AiContentTeamPage() {
  return (
    <div className="taffy-page min-h-screen overflow-x-clip">
      <SiteHeader />
      <main className="overflow-hidden">
        <Hero />
        <MetricsSection />
        <ResultsShowcase />
        <ServicesBento />
        <ProcessSection />
        <ReportSection />
        <CompareSection />
        <Testimonials />
        <PricingPlans />
        <AuditForm />
        <FaqSection />
        <FinalCta />
        <Newsletter />
      </main>
      <SiteFooter />
    </div>
  );
}
