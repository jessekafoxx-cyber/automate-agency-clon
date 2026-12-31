import { ClipboardCheck, LayoutTemplate, ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";
import { DocLink, PromptBlock, Step, Tip } from "@/components/free-guide/guide-blocks";
import { GuideGate, GUIDE_UNLOCK_KEY } from "@/components/free-guide/GuideGate";
import { checks, plan, prompts, steps } from "@/lib/guide-content";

const GIT_DOC =
  "https://help.gohighlevel.com/support/solutions/articles/155000009214-how-to-use-git-sync-in-ai-studio";
const PAY_DOC =
  "https://help.gohighlevel.com/support/solutions/articles/155000009049-accept-payments-in-ai-studio";
const PUBLISH_DOC =
  "https://help.gohighlevel.com/support/solutions/articles/155000007587-ai-studio-in-highlevel";

export function GuideBody() {
  const [active, setActive] = useState<string>(steps[0].id);
  const [completed, setCompleted] = useState<boolean[]>(() => checks.map(() => false));
  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(GUIDE_UNLOCK_KEY) === "1") setUnlocked(true);
    } catch {
      // Storage blocked — the gate simply shows again.
    }
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-15% 0px -65% 0px" },
    );
    steps.forEach((step) => {
      const el = document.getElementById(step.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [unlocked]);

  const count = completed.filter(Boolean).length;

  return (
    <div className="mx-auto mt-14 max-w-6xl px-5 md:px-8">
      {!unlocked && (
        <div className="mx-auto mb-10 max-w-lg">
          <GuideGate onUnlock={() => setUnlocked(true)} />
        </div>
      )}

      <div className="relative">
        <div
          aria-hidden={!unlocked}
          className={
            "grid gap-12 lg:grid-cols-[200px_minmax(0,1fr)] " +
            (unlocked
              ? ""
              : "pointer-events-none max-h-[58vh] select-none overflow-hidden opacity-60 blur-[6px]")
          }
        >
          <aside className="hidden lg:block">
            <nav aria-label="Guide sections" className="sticky top-28 space-y-2">
              <p className="mb-4 text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                On this page
              </p>
              {steps.map((step) => (
                <a
                  key={step.id}
                  href={"#" + step.id}
                  onClick={() => setActive(step.id)}
                  aria-current={active === step.id ? "location" : undefined}
                  className={
                    "block rounded-xl px-3 py-2 text-[13px] leading-tight " +
                    (active === step.id
                      ? "bg-white font-semibold text-foreground shadow-sm"
                      : "text-muted-foreground hover:bg-white/60 hover:text-foreground")
                  }
                >
                  {step.num} · {step.label}
                </a>
              ))}
              <div className="pt-4">
                <a className="text-xs font-semibold underline underline-offset-4" href="#checklist">
                  Launch checklist
                </a>
              </div>
            </nav>
          </aside>

          <article className="relative min-w-0 space-y-16 pb-8 before:absolute before:bottom-0 before:left-[17px] before:top-5 before:w-px before:bg-border md:before:left-[21px]">
            <Step index={0} title="Start with the design and the offer you already have.">
              <p>
                Don't start with a blank AI Studio prompt if you already have a funnel. I brought
                over the existing sales page and the rest of the offer pages so the AI could
                preserve what I was selling and concentrate on the new branding.
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-border bg-peach/30 p-5">
                  <LayoutTemplate className="size-5 text-foreground" />
                  <h3 className="mt-3 font-semibold text-foreground">Design reference</h3>
                  <p className="mt-1 text-sm">
                    A Framer template you have permission to use, a URL, desktop and mobile
                    screenshots, logo, font choices, and existing brand assets.
                  </p>
                </div>
                <div className="rounded-2xl border border-border bg-lilac/30 p-5">
                  <ShoppingBag className="size-5 text-foreground" />
                  <h3 className="mt-3 font-semibold text-foreground">Offer inventory</h3>
                  <p className="mt-1 text-sm">
                    Every sales and upsell page, actual pricing, product images, order bumps, legal
                    terms and customer access details.
                  </p>
                </div>
              </div>
              <p>
                Browse the reference and save examples of more than just its hero. Look at the
                benefit cards, product sections, comparisons, pricing and mobile layout. If you own
                an authorized template, share the relevant assets or files in addition to the link.
              </p>
              <Tip heading="If you have Framer MCP">
                Connect an approved Framer MCP tool in your compatible AI client and grant access
                only to the project you want to inspect. It can provide additional design context,
                depending on the tools available. A public URL and a few screenshots work as a
                fallback; MCP is not required for this method.
              </Tip>
            </Step>

            <Step index={1} title="Turn your reference into a design system, not a color swap.">
              <p>
                In the AI Influencer Publishing build, the reference informed the font choices,
                gradients, rounded cards, product mockups and different section layouts. That way,
                the checkout and upsells felt like part of the sales page rather than a collection
                of unrelated templates.
              </p>
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  [
                    "Typography",
                    "Large, tight headlines; softer body type; expressive serif accents.",
                  ],
                  ["Layout", "Bento cards, split panels, comparison rows and product showcases."],
                  ["Details", "Mint, peach and lilac accents; rounded corners; pill buttons."],
                ].map(([title, body], i) => (
                  <div
                    key={title}
                    className={
                      "rounded-2xl border border-border p-4 " +
                      ["bg-mint/40", "bg-peach/40", "bg-lilac/40"][i]
                    }
                  >
                    <p className="font-semibold text-foreground">{title}</p>
                    <p className="mt-2 text-sm">{body}</p>
                  </div>
                ))}
              </div>
              <PromptBlock title="Prompt 01 · Analyze the branding" text={prompts.brand} open />
              <Tip heading="Approve the system first">
                Ask to see the visual direction before generating seven pages. A licensed template
                can supply reusable assets; a reference from another brand should guide the design
                rather than become a pixel-for-pixel copy.
              </Tip>
            </Step>

            <Step index={2} title="Connect AI Studio and ChatGPT through GitHub.">
              <p>
                The main build lives in one AI Studio project. GitHub carries the project files and
                version history between AI Studio and the AI coding environment where you ask
                ChatGPT to build the pages.
              </p>
              <ol className="list-decimal space-y-2 pl-5 marker:font-semibold marker:text-foreground">
                <li>
                  Open the sub-account where you want to sell the offer and create or open an AI
                  Studio project.
                </li>
                <li>
                  From the project menu, open{" "}
                  <strong className="text-foreground">More → Git</strong>, choose GitHub, and
                  authorize the account or organization. Give access only to the repository you want
                  to work with.
                </li>
                <li>
                  Check the repository and connected branch (normally{" "}
                  <code className="text-xs text-foreground">main</code>) and enable automatic
                  push/pull, if desired.
                </li>
                <li>
                  Connect GitHub to ChatGPT or your coding-capable AI client and select that
                  repository. The connection needs permission to write code and commits; read-only
                  access will not push changes.
                </li>
                <li>
                  Copy the repository link into your chat and ask for a read-only project inspection
                  first.
                </li>
              </ol>
              <PromptBlock
                title="Prompt 02 · Inspect the repository before editing"
                text={prompts.repo}
              />
              <div className="grid gap-2 rounded-2xl border border-border bg-white p-4 sm:grid-cols-3">
                {[
                  ["AI Studio", "Create the project"],
                  ["GitHub", "Sync the source"],
                  ["ChatGPT", "Develop and commit"],
                ].map(([a, b], i) => (
                  <div key={a} className="flex items-center gap-2 rounded-xl bg-secondary/65 p-3">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-white font-mono text-xs text-foreground">
                      {i + 1}
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-foreground">{a}</p>
                      <p className="text-[11px] leading-tight">{b}</p>
                    </div>
                  </div>
                ))}
              </div>
              <DocLink href={GIT_DOC}>Official Git Sync instructions</DocLink>
            </Step>

            <Step index={3} title="Map every purchase, accept and decline path before building.">
              <p>
                A full funnel is a series of decisions, not just a collection of pages. In my
                project, the checkout had two optional bumps, the first upgrade had an exclusive
                downsell, and the membership had a free-trial alternative.
              </p>
              <div className="overflow-hidden rounded-2xl border border-border bg-white">
                <div className="border-b border-border bg-mint/35 px-4 py-3 text-sm font-semibold text-foreground">
                  Example route map · AI Influencer Publishing
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[570px] border-collapse text-left text-[12px] leading-relaxed">
                    <thead className="bg-secondary/70 text-foreground">
                      <tr>
                        {["Page", "Route", "Accept / success", "Decline / exit"].map((v) => (
                          <th key={v} scope="col" className="px-3 py-3 font-semibold">
                            {v}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {plan.map((row) => (
                        <tr key={row[1]} className="border-t border-border">
                          {row.map((v, i) => (
                            <td
                              key={i}
                              className={
                                "px-3 py-3 " +
                                (i === 0
                                  ? "font-semibold text-foreground"
                                  : i === 1
                                    ? "font-mono text-[10px]"
                                    : "")
                              }
                            >
                              {v}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <p>
                The sales page is the entry route; the seven new funnel routes begin with checkout.
                If you migrate an existing funnel, use your current URLs as inputs, but decide which
                URLs the AI Studio project should use before connecting the domain.
              </p>
              <PromptBlock
                title="Prompt 03 · Inventory and map the entire funnel"
                text={prompts.map}
              />
              <Tip heading="Keep the path tied to the payment">
                The route map describes the intended destination. Accepting a paid upgrade must wait
                for the real payment result, not just navigate to the next page. Declines must not
                create a charge.
              </Tip>
            </Step>

            <Step index={4} title="Have ChatGPT build the pages inside the existing project.">
              <p>
                Give the AI the design system, the approved route map and your full source copy. Ask
                it to build native pages and reusable sections in your AI Studio repository. You do
                not need to recreate the pages in the old Sites funnel editor or paste JavaScript
                over an old page.
              </p>
              <PromptBlock
                title="Prompt 04 · Build the complete funnel"
                text={prompts.build}
                open
              />
              <h3 className="pt-2 font-semibold text-foreground">Update the visuals too.</h3>
              <p>
                In my DFY pack, the old graphics didn't fit the new page. We replaced them with
                modern creator portraits, template-library visuals, product previews and a filmstrip
                for the video content. This is where a rebrand becomes more than changing fonts and
                buttons.
              </p>
              <PromptBlock
                title="Prompt 05 · Redesign the product visuals"
                text={prompts.visuals}
              />
              <PromptBlock
                title="Prompt 06 · Refine a page without losing its content"
                text={prompts.revision}
              />
              <Tip heading="Avoid the branding flash" warning>
                Build the new design as the actual page markup and CSS so the visitor doesn't see an
                old theme before an overlay loads. Ask for initial-render and mobile checks, and
                preserve a reduced-motion option.
              </Tip>
            </Step>

            <Step index={5} title="Push the pages to GitHub, then review in AI Studio.">
              <p>
                Once you're happy with the designs, have ChatGPT register the routes, commit the
                approved files and push to the branch connected to AI Studio. It should preserve
                current site changes, not replace the whole project.
              </p>
              <PromptBlock title="Prompt 07 · Commit, push and verify" text={prompts.push} />
              <ol className="list-decimal space-y-2 pl-5 marker:font-semibold marker:text-foreground">
                <li>
                  Check the commit and page files on GitHub. Verify that the intended branch
                  actually contains them.
                </li>
                <li>
                  Open AI Studio's project Git settings and pull the latest commit if automatic sync
                  hasn't happened.
                </li>
                <li>
                  Wait for the preview build. Refresh the preview and open each new route by its
                  path.
                </li>
                <li>
                  Review the desktop and mobile states, all page content, animation and internal
                  links. Fix defects before setting up or publishing payments.
                </li>
              </ol>
              <Tip heading="My biggest lesson: don't let the editor overwrite the commit" warning>
                If pages disappear after a later AI Studio edit, inspect the current branch and sync
                history before asking the AI to rebuild. A newer version may not include the
                external changes. Pull or reconcile the latest version, restore only missing files,
                and avoid force pushing over either version.
              </Tip>
            </Step>

            <Step index={6} title="Configure the actual payment flow inside AI Studio.">
              <p>
                Having a checkout design does not mean accepting payments. For this project I
                separated the page-building work from the payment setup. The payment integration
                needs real catalog products and a supported provider, not a form that simply links
                to the next page.
              </p>
              <div className="space-y-3">
                <div className="rounded-2xl border border-border bg-white p-5">
                  <h3 className="font-semibold text-foreground">1. Add your products and prices</h3>
                  <p className="mt-2 text-sm">
                    Create the main product, optional bumps, one-time upgrades, recurring membership
                    and trial terms in the sub-account's payment catalog. Review the amounts and
                    billing intervals.
                  </p>
                </div>
                <div className="rounded-2xl border border-border bg-white p-5">
                  <h3 className="font-semibold text-foreground">
                    2. Enable the project's payments
                  </h3>
                  <p className="mt-2 text-sm">
                    In AI Studio, open More → Payments and enable the feature. Review the connected
                    provider, start in Test mode, and add the catalog products. You can also use the
                    built-in payment integration skill from the Builder chat.
                  </p>
                </div>
                <div className="rounded-2xl border border-border bg-white p-5">
                  <h3 className="font-semibold text-foreground">
                    3. Bind checkout and post-purchase offers
                  </h3>
                  <p className="mt-2 text-sm">
                    Use AI Studio's supported checkout and upsell functions. Confirm that optional
                    extras, one-click purchases with a compatible provider, recurring offers, and
                    any free trial work in this specific project. Keep card entry on the
                    provider-managed checkout.
                  </p>
                </div>
              </div>
              <PromptBlock
                title="Prompt 08 · Configure the native payment integration"
                text={prompts.payments}
              />
              <p>
                Set up the post-payment workflows for the correct contact and product events. Tag
                and fulfill only the products actually purchased, send the order/access email and
                link to the customer portal. The confirmation page should load verified order
                details, not values inferred from the URL.
              </p>
              <DocLink href={PAY_DOC}>Official AI Studio payments instructions</DocLink>
              <Tip heading="Payment setup is a separate milestone">
                Not every provider supports saved-card upsells in the same way. Verify order-bump
                and trial behavior before you promise it to customers. Never store card numbers or
                expose payment keys in GitHub.
              </Tip>
            </Step>

            <Step index={7} title="Test the entire funnel before switching to live payments.">
              <p>
                Test more than just the main purchase. You need to know whether the right offers are
                displayed and charged, whether the correct contact and order records are created,
                and whether the buyer receives exactly what they paid for.
              </p>
              <PromptBlock title="Prompt 09 · Make a complete test matrix" text={prompts.test} />
              <div
                id="checklist"
                className="scroll-mt-28 overflow-hidden rounded-3xl border border-border bg-white"
              >
                <div className="border-b border-border bg-mint/35 p-5">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="flex items-center gap-2 font-semibold text-foreground">
                      <ClipboardCheck className="size-5" /> Launch checklist
                    </h3>
                    <span className="font-mono text-xs text-foreground">
                      {count}/{checks.length}
                    </span>
                  </div>
                  <div
                    role="progressbar"
                    aria-label="Launch checklist progress"
                    aria-valuemin={0}
                    aria-valuemax={checks.length}
                    aria-valuenow={count}
                    className="mt-4 h-1.5 overflow-hidden rounded-full bg-white"
                  >
                    <div
                      className="h-full rounded-full bg-foreground transition-all"
                      style={{ width: (count / checks.length) * 100 + "%" }}
                    />
                  </div>
                </div>
                <div className="divide-y divide-border px-5">
                  {checks.map((check, i) => (
                    <label key={check} className="flex cursor-pointer items-start gap-3 py-3.5">
                      <input
                        type="checkbox"
                        checked={completed[i]}
                        onChange={(e) => {
                          const checked = e.target.checked;
                          setCompleted((prev) => prev.map((v, j) => (j === i ? checked : v)));
                        }}
                        className="mt-1 size-4 shrink-0 accent-foreground"
                      />
                      <span
                        className={
                          "text-sm leading-relaxed " +
                          (completed[i] ? "text-muted-foreground line-through" : "text-foreground")
                        }
                      >
                        {check}
                      </span>
                    </label>
                  ))}
                </div>
                <div className="flex items-center justify-between gap-3 border-t border-border p-4">
                  <p className="text-xs text-muted-foreground">
                    {count === checks.length
                      ? "All items marked complete. Review before going live."
                      : "Mark these off as you verify your funnel."}
                  </p>
                  <button
                    type="button"
                    className="text-xs font-semibold text-foreground underline underline-offset-4"
                    onClick={() => setCompleted(checks.map(() => false))}
                  >
                    Reset
                  </button>
                </div>
              </div>
              <p>
                When all tests pass, switch to live payments when you're ready. Use the project's
                publishing and domain settings to publish the approved version. If you're moving a
                domain away from the traditional funnel, confirm the new routes and cutover plan
                before redirecting traffic. Check the live URLs again after publishing.
              </p>
              <DocLink href={PUBLISH_DOC}>Official publishing and domain instructions</DocLink>
              <Tip heading="Keep the old funnel until the new one is verified">
                The original pages can serve as a fallback while you test the new project. Don't
                remove the old funnel or route live traffic to an unfinished checkout.
              </Tip>
            </Step>
          </article>
        </div>

        {!unlocked && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background"
          />
        )}
      </div>
    </div>
  );
}
