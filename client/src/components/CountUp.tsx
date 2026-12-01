import { useReveal } from "@/hooks/useReveal";
import { useEffect, useRef, useState } from "react";

/**
 * Shows a stat such as "2x", "+500%" or "3+", counting the number up from 0
 * the first time it scrolls into view. The final value is what the server
 * renders, so search engines and visitors without JavaScript see it as is.
 */
export default function CountUp({
  value,
  className,
}: {
  value: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const state = useReveal(ref);
  const match = value.match(/^(\D*)(\d+)(.*)$/);
  const target = match ? Number(match[2]) : 0;
  const [current, setCurrent] = useState(target);

  useEffect(() => {
    if (!match) return;
    if (state === "hidden") return setCurrent(0);
    if (state !== "shown") return;
    const start = performance.now();
    const duration = 1200;
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      setCurrent(Math.round(target * (1 - Math.pow(1 - t, 3))));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [state]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <span ref={ref} className={className}>
      {match ? `${match[1]}${current}${match[3]}` : value}
    </span>
  );
}
