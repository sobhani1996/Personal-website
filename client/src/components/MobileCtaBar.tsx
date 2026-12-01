import { CalendarCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "wouter";

/**
 * Phone-only "Book a free call" bar. It appears once the hero is off screen
 * and hides again when the footer comes into view.
 */
export default function MobileCtaBar({ heroId }: { heroId: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.getElementById(heroId);
    const footer = document.querySelector("footer");
    if (!hero || !footer || !("IntersectionObserver" in window)) return;
    const seen = { hero: true, footer: false };
    const observer = new IntersectionObserver(entries => {
      for (const e of entries)
        seen[e.target === hero ? "hero" : "footer"] = e.isIntersecting;
      setShow(!seen.hero && !seen.footer);
    });
    observer.observe(hero);
    observer.observe(footer);
    return () => observer.disconnect();
  }, [heroId]);

  return (
    <div
      className={`fixed bottom-4 left-4 right-24 z-40 transition-all duration-300 md:hidden ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}
      aria-hidden={!show}
    >
      <Link
        href="/contact/"
        tabIndex={show ? undefined : -1}
        className="flex h-14 items-center justify-center gap-2 rounded-full bg-primary px-5 font-bold text-primary-foreground shadow-xl shadow-secondary/20"
      >
        <CalendarCheck className="h-5 w-5" aria-hidden="true" />
        Book a free strategy call
      </Link>
    </div>
  );
}
