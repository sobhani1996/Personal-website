import { gridTexture } from "@/components/Highlight";
import type { ReactNode } from "react";

type Props = {
  /** Small label above the heading. */
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  /** Buttons or other content under the intro. */
  children?: ReactNode;
  /** Lets MobileCtaBar know when the hero has scrolled away. */
  id?: string;
};

/** Top-of-page hero in the homepage style: soft glow, grid texture, big heading. */
export default function PageHero({
  eyebrow,
  title,
  intro,
  children,
  id,
}: Props) {
  return (
    <section
      id={id}
      className="relative overflow-hidden pt-32 pb-16 md:pt-40 md:pb-20"
    >
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute -right-[10%] -top-[30%] h-[45vw] w-[45vw] rounded-full bg-primary/25 blur-[120px]" />
        <div className="absolute -bottom-[40%] -left-[15%] h-[45vw] w-[45vw] rounded-full bg-blue-200/40 blur-[110px]" />
        <div
          className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_50%_30%,black_20%,transparent_70%)]"
          style={gridTexture}
        />
      </div>
      <div className="container relative z-10 max-w-4xl space-y-7 text-center">
        {eyebrow && (
          <div className="inline-flex items-center gap-2 rounded-full border border-secondary/10 bg-white/80 px-4 py-2 text-sm font-bold text-secondary shadow-sm backdrop-blur-sm">
            <span
              className="h-2 w-2 rounded-full bg-primary"
              aria-hidden="true"
            />
            {eyebrow}
          </div>
        )}
        <h1 className="text-[2.3rem] font-extrabold leading-[1.05] tracking-[-0.03em] text-secondary sm:text-5xl md:text-6xl">
          {title}
        </h1>
        {intro && (
          <p className="mx-auto max-w-2xl text-xl leading-relaxed text-muted-foreground">
            {intro}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
