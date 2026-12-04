import Highlight, { gridTexture } from "@/components/Highlight";
import { Button } from "@/components/ui/button";
import { COMMISSION_RANGE } from "@/content/offer";
import { CURRENT_ROLE } from "@/content/career";
import { SHOW_FREELANCE_OFFER } from "@/content/visibility";
import {
  ArrowRight,
  CalendarCheck,
  Check,
  FileText,
  LayoutGrid,
  ShoppingBag,
} from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "wouter";

type HeroCopy = {
  pill: string;
  title: ReactNode;
  intro: ReactNode;
  primary: { label: string; href: string; icon: typeof ArrowRight };
  secondary: { label: string; href: string; icon: typeof ArrowRight };
  trust: string[];
  badge: [string, string];
};

const copy: HeroCopy = SHOW_FREELANCE_OFFER
  ? {
      pill: "E-commerce paid media · Portsmouth, UK",
      title: (
        <>
          E-commerce Google Ads & Meta Ads specialist for{" "}
          <Highlight>Shopify stores</Highlight>
        </>
      ),
      intro: (
        <>
          Hi, I'm Mori Sobhani. I set up Google Ads or Meta Ads for your Shopify
          store <strong className="text-secondary">for free</strong>, then earn{" "}
          <strong className="text-secondary">
            {COMMISSION_RANGE} of the conversion value
          </strong>{" "}
          they bring you. No setup fee, no retainer: I only get paid when your
          ads pay.
        </>
      ),
      primary: {
        label: "Book a free strategy call",
        href: "/contact/",
        icon: CalendarCheck,
      },
      secondary: {
        label: "How pricing works",
        href: "/pricing/",
        icon: ArrowRight,
      },
      trust: [
        "Free campaign setup",
        "No monthly retainer",
        "MSc Digital Marketing",
      ],
      badge: ["Free setup", "Paid only on results"],
    }
  : {
      pill: `${CURRENT_ROLE.title} · Portsmouth, UK`,
      title: (
        <>
          Growing <Highlight>e-commerce</Highlight> sales with Google Ads & Meta
          Ads
        </>
      ),
      intro: (
        <>
          Hi, I'm Mori Sobhani,{" "}
          <strong className="text-secondary">
            {CURRENT_ROLE.title} at {CURRENT_ROLE.company}
          </strong>
          , a UK online shop, where sales from paid channels have doubled. I
          plan and run Google Ads, Meta Ads and Microsoft Ads campaigns, backed
          by an MSc in Digital Marketing.
        </>
      ),
      primary: { label: "See my work", href: "/portfolio/", icon: ArrowRight },
      secondary: { label: "View my CV", href: "/cv/", icon: FileText },
      trust: [
        "MSc Digital Marketing",
        "DMI certified",
        "Google, Meta & Microsoft Ads",
      ],
      badge: ["Currently", CURRENT_ROLE.title],
    };

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden pt-28 pb-20 lg:flex lg:min-h-[88vh] lg:items-center lg:pt-32">
      {/* Background */}
      <div className="absolute inset-0 -z-0" aria-hidden="true">
        <div className="absolute -right-[10%] -top-[15%] h-[55vw] w-[55vw] rounded-full bg-primary/25 blur-[120px]" />
        <div className="absolute -bottom-[20%] -left-[15%] h-[55vw] w-[55vw] rounded-full bg-blue-200/40 blur-[110px]" />
        <div
          className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_30%_20%,black_25%,transparent_75%)]"
          style={gridTexture}
        />
      </div>

      <div className="container relative z-10 grid items-center gap-16 lg:grid-cols-[1.2fr_1fr] lg:gap-10">
        {/* Text */}
        <div className="space-y-7 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-secondary/10 bg-white/80 px-4 py-2 text-sm font-bold text-secondary shadow-sm backdrop-blur-sm">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
            </span>
            {copy.pill}
          </div>

          <h1 className="text-[2.3rem] font-extrabold leading-[1.02] tracking-[-0.035em] text-secondary sm:text-6xl lg:text-[4.1rem]">
            {copy.title}
          </h1>

          <p className="mx-auto max-w-2xl text-xl leading-relaxed text-muted-foreground lg:mx-0">
            {copy.intro}
          </p>

          <div className="flex flex-col justify-center gap-4 pt-2 sm:flex-row lg:justify-start">
            <Button
              asChild
              size="lg"
              className="h-14 w-full rounded-full bg-primary px-8 text-lg font-bold text-primary-foreground shadow-lg shadow-primary/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/40 sm:w-auto"
            >
              <Link href={copy.primary.href}>
                {copy.primary.label}{" "}
                <copy.primary.icon
                  className="ml-2 h-5 w-5"
                  aria-hidden="true"
                />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="group h-14 w-full rounded-full border-secondary/15 bg-white/70 px-8 text-lg text-secondary backdrop-blur-sm hover:bg-white sm:w-auto"
            >
              <Link href={copy.secondary.href}>
                {copy.secondary.label}{" "}
                <copy.secondary.icon
                  className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </Button>
          </div>

          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 pt-2 text-sm font-semibold text-secondary lg:justify-start">
            {copy.trust.map(point => (
              <li key={point} className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-green-100">
                  <Check
                    className="h-3.5 w-3.5 text-green-700"
                    strokeWidth={3}
                    aria-hidden="true"
                  />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>

        {/* Photo with e-commerce context around it */}
        <div className="relative mx-auto w-full max-w-[330px] sm:max-w-[420px] lg:max-w-[470px]">
          <div
            className="absolute inset-0 translate-x-4 translate-y-4 rotate-3 rounded-[2.5rem] bg-secondary"
            aria-hidden="true"
          />
          <div className="relative overflow-hidden rounded-[2.5rem] border-[6px] border-white shadow-2xl">
            <picture>
              <source srcSet="/images/mori-logo.webp" type="image/webp" />
              <img
                src="/images/mori-logo.jpg"
                alt="Mori Sobhani, Google Ads and Meta Ads specialist based in Portsmouth"
                width="500"
                height="500"
                fetchPriority="high"
                className="aspect-square w-full object-cover"
              />
            </picture>
          </div>

          {/* Real result: paid-channel sales doubled at Mud Pies */}
          <div className="absolute -left-5 top-8 w-[10.5rem] rounded-2xl bg-white p-4 shadow-xl sm:-left-12 sm:w-48">
            <p className="text-[11px] font-bold uppercase leading-tight tracking-wider text-muted-foreground">
              Mud Pies · paid-channel sales
            </p>
            <div className="mt-3 flex items-end justify-between">
              <div aria-hidden="true">
                <div className="flex h-16 items-end gap-2 border-b-2 border-secondary/15">
                  <div className="h-8 w-8 rounded-t-[5px] bg-secondary/20" />
                  <div className="animate-bar-grow h-16 w-8 rounded-t-[5px] bg-primary" />
                </div>
                <div className="mt-1 flex gap-2 text-[10px] text-muted-foreground">
                  <span className="w-8 text-center">Before</span>
                  <span className="w-8 text-center">Now</span>
                </div>
              </div>
              <p className="font-heading text-4xl font-extrabold leading-none text-secondary">
                2x
              </p>
            </div>
          </div>

          {/* Channels */}
          <ul
            className="absolute -right-3 top-[52%] space-y-3 sm:-right-10"
            aria-label="Channels I manage"
          >
            <li className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-secondary shadow-lg">
              <ShoppingBag
                className="h-4 w-4 text-secondary"
                aria-hidden="true"
              />
              Google Shopping
            </li>
            <li className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-secondary shadow-lg">
              <LayoutGrid
                className="h-4 w-4 text-secondary"
                aria-hidden="true"
              />
              Meta catalogue ads
            </li>
          </ul>

          {/* Offer badge */}
          <div className="absolute -bottom-6 right-6 rounded-2xl bg-secondary px-5 py-3 text-white shadow-xl">
            <p className="text-xs font-bold uppercase tracking-wider text-primary">
              {copy.badge[0]}
            </p>
            <p className="text-sm font-extrabold">{copy.badge[1]}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
