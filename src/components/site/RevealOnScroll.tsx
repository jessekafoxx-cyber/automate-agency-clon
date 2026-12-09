import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";

/**
 * Global scroll-reveal for the Taffy theme.
 *
 * On every route, finds <section> blocks inside `.taffy` that are not already
 * managed by the per-element <Reveal/> wrapper (detected by an `opacity-0`
 * descendant), hides them, then fades + lifts them in with the `taffy-rise`
 * animation the first time they enter the viewport. Falls back to visible when
 * IntersectionObserver is unavailable (SSR / older browsers).
 */
export function RevealOnScroll() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (typeof IntersectionObserver === "undefined") return;

    const all = Array.from(document.querySelectorAll<HTMLElement>(".taffy section"));
    // Skip sections already handled by <Reveal/> (they contain opacity-0 children).
    const targets = all.filter(
      (el) => !el.querySelector('[class*="opacity-0"]') && !el.dataset["reveal"],
    );

    targets.forEach((el) => {
      el.style.opacity = "0";
      el.dataset["reveal"] = "1";
    });

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const el = e.target as HTMLElement;
            el.style.opacity = "";
            el.classList.add("taffy-rise");
            io.unobserve(el);
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -8% 0px" },
    );

    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
