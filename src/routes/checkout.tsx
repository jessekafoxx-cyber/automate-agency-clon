import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, Loader2 } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import {
  PaymentCheckoutBlock,
  isCheckoutReturn,
  listCatalogProducts,
  type CatalogProduct,
} from "@/integrations/payments";

const SELECTION_KEY = "vibe.checkout.selection.v1";

type Status = "loading" | "ready" | "missing";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout · AI Operations Workshop · Subtasks" },
      {
        name: "description",
        content: "Reserve your seat in the AI Operations Workshop.",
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

        <div className="mt-8">
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-muted-foreground">
            Checkout
          </p>
          <h1 className="mt-3 text-[clamp(2rem,4vw,3rem)] font-extrabold leading-tight tracking-[-0.03em]">
            Reserve your <span className="font-serif font-normal italic">seat</span>
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">
            {product
              ? `${product.name} · $97 USD · 7-day no-questions refund.`
              : "AI Operations Workshop · $97 USD · 7-day no-questions refund."}
          </p>
        </div>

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
          <div className="mt-10 w-full max-w-5xl">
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
