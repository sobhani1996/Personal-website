import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Check,
  Infinity as MetaIcon,
  Search,
  ShoppingBag,
} from "lucide-react";
import { Link } from "wouter";
import SectionHeading from "./SectionHeading";

const services = [
  {
    href: "/google-ads-management/",
    icon: ShoppingBag,
    dark: false,
    title: "Google Ads for Shopify",
    text: "E-commerce Google Ads that put your products in front of shoppers searching on Google, with every sale tracked back from your Shopify checkout.",
    points: [
      "Shopping and Performance Max campaigns",
      "Google Merchant Center product feed",
      "Purchase tracking through Shopify's Google & YouTube app",
    ],
    cta: "Google Ads for Shopify stores",
  },
  {
    href: "/meta-ads-management/",
    icon: MetaIcon,
    dark: true,
    title: "Meta Ads for Shopify",
    text: "E-commerce Meta Ads that find new customers on Facebook and Instagram, and bring back shoppers who viewed products or left items in their cart.",
    points: [
      "Catalogue (dynamic product) ads from your Shopify products",
      "Advantage+ and retargeting campaigns",
      "Meta Pixel and Conversions API through Shopify",
    ],
    cta: "Meta Ads for Shopify stores",
  },
];

type Props = {
  eyebrow?: string;
  title?: string;
  intro?: string;
};

export default function ServicesOverview({
  eyebrow = "What I do",
  title = "Two channels. One goal: profitable sales.",
  intro = "I focus on the two ad platforms that matter most for e-commerce, so every hour goes into making your budget earn more.",
}: Props) {
  return (
    <section className="py-20 md:py-24" aria-label="Paid media services">
      <div className="container max-w-6xl">
        <SectionHeading eyebrow={eyebrow} title={title} intro={intro} />
        <div className="grid gap-8 md:grid-cols-2">
          {services.map(({ icon: Icon, dark, ...s }) => (
            <article
              key={s.href}
              className={`group flex flex-col overflow-hidden rounded-[2rem] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${dark ? "bg-secondary text-white" : "border border-gray-100 bg-white"}`}
            >
              {dark ? <FeedSketch /> : <ShoppingSketch />}
              <div className="flex flex-1 flex-col p-8 md:p-10">
                <div
                  className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl ${dark ? "bg-primary text-primary-foreground" : "bg-secondary text-primary"}`}
                >
                  <Icon className="h-7 w-7" aria-hidden="true" />
                </div>
                <h3
                  className={`mb-3 text-2xl font-extrabold ${dark ? "text-white" : "text-secondary"}`}
                >
                  <Link
                    href={s.href}
                    className="underline-offset-4 hover:underline"
                  >
                    {s.title}
                  </Link>
                </h3>
                <p
                  className={`mb-6 leading-relaxed ${dark ? "text-blue-100" : "text-muted-foreground"}`}
                >
                  {s.text}
                </p>
                <ul className="mb-8 space-y-3">
                  {s.points.map(p => (
                    <li
                      key={p}
                      className={`flex items-start gap-3 ${dark ? "text-white" : "text-secondary"}`}
                    >
                      <Check
                        className={`mt-0.5 h-5 w-5 shrink-0 ${dark ? "text-primary" : "text-green-600"}`}
                        aria-hidden="true"
                      />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  asChild
                  variant="outline"
                  className={`mt-auto rounded-full px-6 font-bold ${dark ? "border-transparent bg-primary text-primary-foreground hover:bg-primary/90" : "border-secondary/20 text-secondary hover:bg-secondary hover:text-white"}`}
                >
                  <Link href={s.href}>
                    {s.cta}{" "}
                    <ArrowRight
                      className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Decorative sketch of Google Shopping results. */
function ShoppingSketch() {
  return (
    <div
      className="relative border-b border-gray-100 bg-background/70 px-8 pt-8 md:px-10"
      aria-hidden="true"
    >
      <div className="mb-4 flex items-center gap-2 rounded-full bg-white px-4 py-2.5 shadow-sm">
        <Search className="h-4 w-4 text-muted-foreground" />
        <div className="h-2.5 w-40 rounded-full bg-gray-200" />
      </div>
      <div className="grid grid-cols-3 gap-3">
        {[0, 1, 2].map(i => (
          <div
            key={i}
            className="rounded-t-2xl bg-white p-3 pb-4 shadow-sm transition-transform duration-500 group-hover:-translate-y-1"
            style={{ transitionDelay: `${i * 60}ms` }}
          >
            <div
              className={`mb-3 aspect-square rounded-xl ${i === 1 ? "bg-primary/40" : "bg-secondary/10"}`}
            />
            <div className="mb-2 h-2 w-4/5 rounded-full bg-gray-200" />
            <div className="h-2.5 w-1/2 rounded-full bg-secondary/70" />
          </div>
        ))}
      </div>
    </div>
  );
}

/** Decorative sketch of a Facebook/Instagram feed ad. */
function FeedSketch() {
  return (
    <div
      className="relative border-b border-white/10 bg-white/5 px-8 pt-8 md:px-10"
      aria-hidden="true"
    >
      <div className="mx-auto max-w-xs rounded-t-2xl bg-white p-4 shadow-lg transition-transform duration-500 group-hover:-translate-y-1">
        <div className="mb-3 flex items-center gap-2">
          <div className="h-7 w-7 rounded-full bg-primary" />
          <div className="space-y-1.5">
            <div className="h-2 w-20 rounded-full bg-gray-300" />
            <div className="h-1.5 w-12 rounded-full bg-gray-200" />
          </div>
        </div>
        <div className="mb-3 grid grid-cols-3 gap-1.5">
          <div className="aspect-square rounded-lg bg-secondary/15" />
          <div className="aspect-square rounded-lg bg-primary/40" />
          <div className="aspect-square rounded-lg bg-secondary/15" />
        </div>
        <div className="flex items-center justify-between rounded-lg bg-gray-100 px-3 py-2">
          <div className="h-2 w-16 rounded-full bg-gray-300" />
          <div className="rounded-md bg-secondary px-2.5 py-1 text-[10px] font-bold text-white">
            Shop now
          </div>
        </div>
      </div>
    </div>
  );
}
