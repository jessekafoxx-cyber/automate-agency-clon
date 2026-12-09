import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, Check, Loader2, ShieldCheck } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import {
  PaymentCheckoutBlock,
  isCheckoutReturn,
  listCatalogProducts,
  type CatalogProduct,
} from "@/integrations/payments";
import { AFTER_BOOKING, BONUSES, INCLUDED } from "@/lib/workshop-content";

const SELECTION_KEY = "vibe.checkout.selection.v1";
const PRICE_LABEL = "$97 USD";

type Status = "loading" | "ready" | "missing";

// Bonuses already listed under "What's included" are not repeated here.
const EXTRA_BONUSES = BONUSES.filter((b) => !INCLUDED.includes(b.title));

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout · AI Operations Workshop · Subtasks" },
      {
        name: "description",
        content: "Reserve your seat in the AI Operations Workshop. $97 USD with a 7-day refund.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: CheckoutPage,
});

function CheckoutPage() {
  const [status, setStatus] = useState<Status>("loading");
  const [product, setProduct] = useState<CatalogProduct | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const page = await listCatalogProducts({ search: "workshop" });
        const found = page.products.find((p) => p.name.toLowerCase().includes("workshop"));
        if (cancelled) return;
        if (!found) {
          setStatus("missing");
          return;
        }
        const price = found.prices.find((p) => p.type !== "recurring") ?? found.prices[0];
        if (!price) {
          setStatus("missing");
          return;
        }
        setProduct(found);
        try {
          window.localStorage.setItem(
            SELECTION_KEY,
            JSON.stringify({ items: [{ priceId: price.id, quantity: 1 }] }),
          );
        } catch {
          /* ignore */
        }
        setStatus("ready");
      } catch {
        if (!cancelled) setStatus("missing");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const isReturn = isCheckoutReturn();

  return (
    <div className="taffy min-h-screen text-foreground">
      <SiteHeader />
      <main className="mx-auto max-w-5xl px-6 py-16">
        <a
          href="/workshop"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to the workshop
        </a>

        <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="pill-label taffy-rise mb-6 flex w-fit">Checkout</span>
            <h1 className="taffy-rise text-[clamp(2rem,4vw,3rem)] font-extrabold leading-tight tracking-[-0.03em]">
              Reserve your <span className="font-serif font-normal italic text-sky">seat</span>
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">
              {product?.name ?? "AI Operations Workshop"} · {PRICE_LABEL} · 7-day no-questions
              refund.
            </p>
          </div>
          <div className="taffy-rise rounded-[20px] border border-border bg-card px-6 py-4 text-right">
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              Total today
            </p>
            <p className="mt-1 text-3xl font-extrabold tracking-[-0.02em] text-foreground">
              {PRICE_LABEL}
            </p>
          </div>
        </div>

        <section className="mt-10 grid gap-4 md:grid-cols-3">
          <div className="taffy-lift rounded-[20px] border border-border bg-mint/40 p-6">
            <h2 className="text-lg font-bold text-foreground">What's included</h2>
            <ul className="mt-4 space-y-3">
              {INCLUDED.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-foreground text-background">
                    <Check className="h-3 w-3" />
                  </span>
                  <span className="text-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="taffy-lift rounded-[20px] border border-border bg-peach/40 p-6">
            <h2 className="text-lg font-bold text-foreground">Bonuses</h2>
            <ul className="mt-4 space-y-4">
              {EXTRA_BONUSES.map((b) => (
                <li key={b.title} className="text-sm leading-relaxed">
                  <p className="text-foreground">{b.title}</p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                    Value {b.value}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="taffy-lift rounded-[20px] border border-border bg-lilac/40 p-6">
            <h2 className="text-lg font-bold text-foreground">What happens next</h2>
            <ul className="mt-4 space-y-3">
              {AFTER_BOOKING.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground" />
                  <span className="text-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
          <ShieldCheck className="h-4 w-4 text-foreground" />
          Covered by a 7-day, no-questions refund.
        </p>

        {status === "loading" && (
          <div className="mt-12 flex items-center gap-3 text-muted-foreground">
            <Loader2 className="h-5 w-5 animate-spin" />
            Preparing checkout…
          </div>
        )}

        {status === "missing" && (
          <div className="mt-12 rounded-[28px] border border-border bg-card p-9">
            <h2 className="text-2xl font-bold text-foreground">Checkout isn't available yet</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              The workshop product hasn't been added to Payments. Add a one-time product named “AI
              Operations Workshop” at $97 in{" "}
              <span className="font-semibold text-foreground">More → Payments</span>, then reload
              this page.
            </p>
            <a href="/workshop" className="taffy-cta mt-8 inline-flex px-6 py-3 text-sm">
              Back to the workshop
            </a>
          </div>
        )}

        {status === "ready" && (
          <div className="mt-12 w-full max-w-5xl">
            <PaymentCheckoutBlock
              layout="two-step"
              fields={{ phone: "required", address: "hidden" }}
            />
          </div>
        )}

        {isReturn && status === "ready" && (
          <p className="mt-6 text-center text-sm text-muted-foreground">Finishing your payment…</p>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
