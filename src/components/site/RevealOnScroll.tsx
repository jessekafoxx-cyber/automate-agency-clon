import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";

/**
 * Global scroll-reveal for the Taffy theme.
 *
 * Watches the document for any <section> inside a `.taffy` container and
 * fades + lifts it in with the `taffy-rise` animation the first time it
 * enters the viewport. Uses a MutationObserver so it also catches sections
 * that mount asynchronously (code-split route components loaded after a
 * client-side navigation). Sections already managed by a per-element
 * <Reveal/> wrapper (detected by an `opacity-0` descendant) are skipped.
 * Falls back to visible when IntersectionObserver is unavailable.
 */
export function RevealOnScroll() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (typeof IntersectionObserver === "undefined") return;

    const observed = new WeakSet<Element>();

    const reveal = (el: HTMLElement) => {
      el.style.opacity = "0";
      const io = new IntersectionObserver(
        (entries, observer) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              const target = e.target as HTMLElement;
              target.style.opacity = "";
              target.classList.add("taffy-rise");
              observer.disconnect();
            }
          }
        },
        { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
      );
      io.observe(el);
    };

    const scan = (root: ParentNode = document) => {
      const sections = Array.from(root.querySelectorAll<HTMLElement>(".taffy section"));
      // Also handle the case where the root itself is a .taffy section.
      if (
        root instanceof HTMLElement &&
        root.classList?.contains("taffy") &&
        root.tagName === "SECTION"
      ) {
        sections.unshift(root);
      }
      for (const el of sections) {
        if (observed.has(el)) continue;
        // Skip sections already handled by <Reveal/> (opacity-0 child).
        if (el.querySelector('[class*="opacity-0"]')) {
          observed.add(el);
          continue;
        }
        observed.add(el);
        reveal(el);
      }
    };

    // Initial pass for the current DOM.
    scan();

    // Watch for sections added later (async route chunks, etc.).
    const mo = new MutationObserver((mutations) => {
      for (const m of mutations) {
        m.addedNodes.forEach((node) => {
          if (node.nodeType === Node.ELEMENT_NODE) {
            scan(node as ParentNode);
          }
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => mo.disconnect();
  }, [pathname]);

  return null;
}
