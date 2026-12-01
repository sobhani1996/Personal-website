import { useEffect, useState, type RefObject } from "react";

/**
 * Scroll-reveal state for an element.
 *
 * - "static": render normally. Used on the server, without JavaScript, for
 *   visitors who prefer reduced motion, and for anything already on screen
 *   when the page loads (so nothing visible ever blinks out).
 * - "hidden": below the fold and waiting to scroll into view.
 * - "shown": has scrolled into view; animate in.
 */
export type RevealState = "static" | "hidden" | "shown";

export function useReveal(ref: RefObject<HTMLElement | null>): RevealState {
  const [state, setState] = useState<RevealState>("static");

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    setState("hidden");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setState("shown");
        observer.disconnect();
      },
      { rootMargin: "0px 0px -10% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);

  return state;
}
