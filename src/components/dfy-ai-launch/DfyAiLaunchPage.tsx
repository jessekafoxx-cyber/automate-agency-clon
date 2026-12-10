import "@/components/dfy-ai-launch/mindly.css";
import { DfyHeader, DfyHero } from "@/components/dfy-ai-launch/DfyHero";
import { DfyProblem } from "@/components/dfy-ai-launch/DfyProblem";
import { DfyCurriculum } from "@/components/dfy-ai-launch/DfyCurriculum";
import { DfyResults, DfyTestimonials } from "@/components/dfy-ai-launch/DfyProof";
import { DfyPricing } from "@/components/dfy-ai-launch/DfyPricing";
import { DfyCommunity, DfyFaq, DfyInstructor } from "@/components/dfy-ai-launch/DfyClose";
import { DfyFinalCta, DfyFooter } from "@/components/dfy-ai-launch/DfyFooter";

export function DfyAiLaunchPage() {
  return (
    <div className="mindly">
      <DfyHeader />
      <main className="overflow-hidden">
        <DfyHero />
        <DfyProblem />
        <DfyCurriculum />
        <DfyResults />
        <DfyTestimonials />
        <DfyPricing />
        <DfyInstructor />
        <DfyCommunity />
        <DfyFaq />
        <DfyFinalCta />
      </main>
      <DfyFooter />
    </div>
  );
}
