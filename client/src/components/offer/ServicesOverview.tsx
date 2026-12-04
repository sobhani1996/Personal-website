import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Check,
  Infinity as MetaIcon,
  ShoppingBag,
} from "lucide-react";
import { SHOW_FREELANCE_OFFER } from "@/content/visibility";
import { Link } from "wouter";
import SectionHeading from "./SectionHeading";

const googleImage = {
  webp: "/images/services/google-ads-shopify.webp",
  srcSet: undefined,
  jpg: "/images/services/google-ads-shopify.jpg",
  width: 678,
  height: 452,
  alt: "Shopify and Google Ads: a Shopify store on a laptop with rising sales charts",
};

const metaImage = {
  webp: "/images/services/meta-ads-shopify.webp",
  srcSet:
    "/images/services/meta-ads-shopify-680.webp 680w, /images/services/meta-ads-shopify.webp 1200w",
  jpg: "/images/services/meta-ads-shopify.jpg",
  width: 1200,
  height: 800,
  alt: "Shopify and Meta Ads: a Shopify store on a laptop and a Facebook and Instagram shop ad on a phone",
};

// The freelance services, or (while the offer is switched off) the same two
// channels shown as expertise, linking to my guides instead of service pages.
const cards = SHOW_FREELANCE_OFFER
  ? [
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
        image: googleImage,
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
        image: metaImage,
      },
    ]
  : [
      {
        href: "/blog/google-ads-for-shopify-stores-guide/",
        icon: ShoppingBag,
        dark: false,
        title: "Google Ads",
        text: "Shopping, Performance Max and Search campaigns that put products in front of people searching on Google, with every sale tracked back from the checkout.",
        points: [
          "Shopping and Performance Max campaigns",
          "Google Merchant Center product feeds",
          "Purchase tracking with Shopify's Google & YouTube app",
        ],
        cta: "Read my Google Ads guide",
        image: googleImage,
      },
      {
        href: "/blog/meta-ads-for-shopify-stores-guide/",
        icon: MetaIcon,
        dark: true,
        title: "Meta Ads",
        text: "Facebook and Instagram campaigns that find new customers and bring back shoppers who viewed products or left items in their cart.",
        points: [
          "Catalogue (dynamic product) ads",
          "Advantage+ and retargeting campaigns",
          "Meta Pixel and Conversions API",
        ],
        cta: "Read my Meta Ads guide",
        image: metaImage,
      },
    ];

type Props = {
  eyebrow?: string;
  title?: string;
  intro?: string;
};

export default function ServicesOverview({
  eyebrow = SHOW_FREELANCE_OFFER ? "What I do" : "Expertise",
  title = SHOW_FREELANCE_OFFER
    ? "Two channels. One goal: profitable sales."
    : "Google Ads and Meta Ads for e-commerce",
  intro = SHOW_FREELANCE_OFFER
    ? "I focus on the two ad platforms that matter most for e-commerce, so every hour goes into making your budget earn more."
    : "The two ad platforms I work in every day, from product feeds and purchase tracking to campaigns that turn clicks into online sales.",
}: Props) {
  return (
    <section
      className="py-20 md:py-24"
      aria-label={SHOW_FREELANCE_OFFER ? "Paid media services" : "Expertise"}
    >
      <div className="container max-w-6xl">
        <SectionHeading eyebrow={eyebrow} title={title} intro={intro} />
        <div className="grid gap-8 md:grid-cols-2">
          {cards.map(({ icon: Icon, dark, image, ...s }) => (
            <article
              key={s.href}
              className={`group flex flex-col overflow-hidden rounded-[2rem] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${dark ? "bg-secondary text-white" : "border border-gray-100 bg-white"}`}
            >
              <div
                className={`aspect-[3/2] overflow-hidden border-b ${dark ? "border-white/10" : "border-gray-100"}`}
              >
                <picture>
                  <source
                    type="image/webp"
                    srcSet={image.srcSet ?? image.webp}
                    sizes="(min-width: 1152px) 560px, (min-width: 768px) 50vw, 100vw"
                  />
                  <img
                    src={image.jpg}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </picture>
              </div>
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
