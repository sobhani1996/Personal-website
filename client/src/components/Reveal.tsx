import { useReveal } from "@/hooks/useReveal";
import { cn } from "@/lib/utils";
import { useRef, type ReactNode } from "react";

/** Fades and lifts its content in the first time it scrolls into view. */
export default function Reveal({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const state = useReveal(ref);
  return (
    <div
      ref={ref}
      className={cn(
        "transition-[opacity,transform] duration-700 ease-out",
        state === "hidden" && "translate-y-8 opacity-0",
        className
      )}
    >
      {children}
    </div>
  );
}
