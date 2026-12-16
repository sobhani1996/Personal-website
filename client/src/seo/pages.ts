import {
  CALCULATOR_FAQ,
  COMMISSION_RANGE,
  CONSULTANCY,
  CONSULTANCY_FAQ,
  GOOGLE_ADS_FAQ,
  META_ADS_FAQ,
  PRICING_FAQ,
} from "@/content/offer";
import { SHOW_CLIENT_BRIEF, SHOW_FREELANCE_OFFER } from "@/content/visibility";
import type { HeadData } from "./head";
import {
  breadcrumbs,
  BUSINESS_ID,
  faqPage,
  graph,
  PERSON_ID,
  service,
  webPage,
} from "./schema";
import { canonicalUrl, normalizePath, SITE_URL } from "./site";

export type PageSeo = {
  path: string;
  title: string;
  description: string;
  /** Short name used in breadcrumbs. */
  crumb: string;
  pageType?: string;
  ogType?: HeadData["ogType"];
  noindex?: boolean;
  sitemap?: { priority: string; changefreq: string };
  extraNodes?: (url: string) => Record<string, unknown>[];
  extraHead?: string;
  /** Share image for this page; defaults to the site-wide one. */
  image?: string;
  imageAlt?: string;
};

const R = COMMISSION_RANGE;

// Pages that sell the freelance offer. Left out entirely (no HTML, no sitemap
// entry, no text in the bundle) while SHOW_FREELANCE_OFFER is false.
const OFFER_PAGES: PageSeo[] = SHOW_FREELANCE_OFFER
  ? [
      {
        path: "/services",
        title:
          "E-commerce Ads for Shopify Stores: Google & Meta | Mori Sobhani",
        description: `E-commerce Google Ads and Meta Ads management for Shopify stores. Tracking, product feed and campaign build for free, then ${R} of conversion value.`,
        crumb: "Services",
        pageType: "CollectionPage",
        sitemap: { priority: "0.9", changefreq: "monthly" },
      },
      {
        path: "/google-ads-management",
        title: "E-commerce Google Ads & Shopping for Shopify | Mori Sobhani",
        description: `E-commerce Google Ads for UK Shopify stores: Shopping, Performance Max and Search. Free setup with Merchant Center, then ${R} of conversion value.`,
        crumb: "Google Ads management",
        sitemap: { priority: "0.9", changefreq: "monthly" },
        extraNodes: url => [
          service(
            url,
            "E-commerce Google Ads Management for Shopify Stores",
            "Google Ads management",
            "Shopping, Performance Max and Search campaigns for Shopify stores, with Google Merchant Center, purchase tracking and ongoing optimisation."
          ),
          faqPage(url, GOOGLE_ADS_FAQ),
        ],
      },
      {
        path: "/meta-ads-management",
        title: "E-commerce Facebook & Instagram Ads for Shopify | Mori Sobhani",
        description: `E-commerce Meta Ads for Shopify stores: Facebook and Instagram ads that sell. Free setup with Pixel and Conversions API, then ${R} of conversion value.`,
        crumb: "Meta Ads management",
        sitemap: { priority: "0.9", changefreq: "monthly" },
        extraNodes: url => [
          service(
            url,
            "E-commerce Meta Ads Management for Shopify Stores",
            "Facebook and Instagram advertising management",
            "Catalogue, Advantage+ and retargeting campaigns on Facebook and Instagram for Shopify stores, with Meta Pixel and Conversions API tracking."
          ),
          faqPage(url, META_ADS_FAQ),
        ],
      },
      {
        path: "/digital-marketing-consultancy",
        title: "E-commerce Marketing Consultancy for Shopify | Mori Sobhani",
        description: `E-commerce marketing consultancy for Shopify stores, without a full-time hire: ${CONSULTANCY.weeklyHours} hours a week for £${CONSULTANCY.weeklyPrice}, or £${CONSULTANCY.hourlyRate} per hour. Email, store pages, offers and tracking.`,
        crumb: "E-commerce marketing consultancy",
        sitemap: { priority: "0.8", changefreq: "monthly" },
        image: `${SITE_URL}/images/consultancy-hero.jpg`,
        imageAlt: "Mori Sobhani at his desk, working on e-commerce marketing",
        extraHead:
          '<link rel="preload" as="image" href="/images/consultancy-hero.webp" imagesrcset="/images/consultancy-hero-800.webp 800w, /images/consultancy-hero.webp 1200w" imagesizes="(min-width: 1024px) 560px, 100vw" type="image/webp" fetchpriority="high" />',
        extraNodes: url => [
          {
            "@type": "Service",
            "@id": `${url}#service`,
            name: "E-commerce Marketing Consultancy for Shopify Stores",
            serviceType: "E-commerce marketing consultancy",
            description:
              "E-commerce marketing for Shopify stores: customer journey analysis, product page reviews, email marketing, seasonal campaigns, offers, organic social, tracking, a management dashboard and competitor research.",
            url,
            provider: { "@id": BUSINESS_ID },
            areaServed: { "@type": "Country", name: "United Kingdom" },
            audience: {
              "@type": "BusinessAudience",
              name: "Shopify store owners",
            },
            offers: [
              {
                "@type": "Offer",
                name: "Weekly package",
                description: `${CONSULTANCY.weeklyHours} hours of e-commerce marketing support every week`,
                price: String(CONSULTANCY.weeklyPrice),
                priceCurrency: "GBP",
                priceSpecification: {
                  "@type": "UnitPriceSpecification",
                  price: CONSULTANCY.weeklyPrice,
                  priceCurrency: "GBP",
                  unitText: "week",
                },
              },
              {
                "@type": "Offer",
                name: "Hourly",
                description:
                  "E-commerce marketing support as and when you need it",
                price: String(CONSULTANCY.hourlyRate),
                priceCurrency: "GBP",
                priceSpecification: {
                  "@type": "UnitPriceSpecification",
                  price: CONSULTANCY.hourlyRate,
                  priceCurrency: "GBP",
                  unitText: "hour",
                },
              },
            ],
          },
          faqPage(url, CONSULTANCY_FAQ),
        ],
      },
      {
        path: "/pricing",
        title: "Pay-on-Results E-commerce Ads for Shopify | Mori Sobhani",
        description: `No setup fee, no retainer. I set up e-commerce Google Ads or Meta Ads for your Shopify store for free, then charge ${R} of the conversion value.`,
        crumb: "Pricing",
        sitemap: { priority: "0.9", changefreq: "monthly" },
        extraNodes: url => [faqPage(url, PRICING_FAQ)],
      },
      {
        path: "/roas-calculator",
        title: "Shopify Ads Profit & Break-even ROAS Calculator | Mori Sobhani",
        description:
          "Free calculator for Shopify stores: find your break-even ROAS, profitability floor, ad revenue, new customers and cost per customer from Google or Meta Ads.",
        crumb: "Profit calculator",
        sitemap: { priority: "0.8", changefreq: "monthly" },
        extraNodes: url => [
          {
            "@type": "WebApplication",
            "@id": `${url}#calculator`,
            name: "E-commerce Ads Profit Calculator",
            url,
            applicationCategory: "BusinessApplication",
            operatingSystem: "Any",
            isAccessibleForFree: true,
            offers: { "@type": "Offer", price: "0", priceCurrency: "GBP" },
            creator: { "@id": PERSON_ID },
          },
          faqPage(url, CALCULATOR_FAQ),
        ],
      },
    ]
  : [];

const SITE_PAGES: PageSeo[] = [
  {
    path: "/",
    title: SHOW_FREELANCE_OFFER
      ? "E-commerce Google & Meta Ads for Shopify Stores | Mori Sobhani"
      : "Mori Sobhani: E-commerce Digital Marketing, Google & Meta Ads",
    description: SHOW_FREELANCE_OFFER
      ? `E-commerce Google Ads and Meta Ads specialist for UK Shopify stores. Free campaign setup, then just ${R} of the conversion value your ads bring in.`
      : "Mori Sobhani is a Digital Marketing Manager in Portsmouth, UK, specialising in e-commerce Google Ads and Meta Ads, with an MSc in Digital Marketing.",
    crumb: "Home",
    sitemap: { priority: "1.0", changefreq: "weekly" },
    extraHead:
      '<link rel="preload" as="image" href="/images/mori-logo.webp" type="image/webp" fetchpriority="high" />',
  },
  {
    path: "/portfolio",
    title: "E-commerce Paid Media Case Studies | Mori Sobhani",
    description:
      "E-commerce paid media case studies: 2x paid-channel sales at Mud Pies with Google, Meta and Microsoft Ads, and +500% conversions for an online fashion shop.",
    crumb: "Portfolio",
    pageType: "CollectionPage",
    sitemap: { priority: "0.8", changefreq: "monthly" },
  },
  {
    path: "/about",
    title: SHOW_FREELANCE_OFFER
      ? "About Mori Sobhani, E-commerce Google & Meta Ads Specialist"
      : "About Mori Sobhani, E-commerce Digital Marketing Manager",
    description: SHOW_FREELANCE_OFFER
      ? "Mori Sobhani is a Portsmouth-based paid media specialist with an MSc in Digital Marketing, running e-commerce Google and Meta Ads for Shopify stores on results."
      : "Mori Sobhani is a Portsmouth-based Digital Marketing Manager with an MSc in Digital Marketing, running e-commerce Google Ads, Meta Ads and Microsoft Ads.",
    crumb: "About",
    pageType: "AboutPage",
    ogType: "profile",
    sitemap: { priority: "0.7", changefreq: "monthly" },
  },
  {
    path: "/cv",
    title: "CV: E-commerce Paid Media Experience | Mori Sobhani",
    description:
      "Mori Sobhani's CV: Digital Marketing Manager at Mud Pies, with e-commerce paid media on Google, Meta and Microsoft Ads and an MSc in Digital Marketing.",
    crumb: "CV",
    pageType: "ProfilePage",
    ogType: "profile",
    sitemap: { priority: "0.5", changefreq: "monthly" },
  },
  {
    path: "/contact",
    title: SHOW_FREELANCE_OFFER
      ? "Free E-commerce Ads Strategy Call for Shopify | Mori Sobhani"
      : "Contact Mori Sobhani | Digital Marketing Manager",
    description: SHOW_FREELANCE_OFFER
      ? `Book a free 30-minute call to see if e-commerce Google Ads or Meta Ads can bring your Shopify store profitable sales. Free setup, then ${R} of conversion value.`
      : "Get in touch with Mori Sobhani, an e-commerce Digital Marketing Manager in Portsmouth, UK, by message, email, phone or LinkedIn.",
    crumb: "Contact",
    pageType: "ContactPage",
    sitemap: { priority: "0.8", changefreq: "yearly" },
  },
  {
    path: "/blog",
    title: "E-commerce Google & Meta Ads Blog for Shopify | Mori Sobhani",
    description:
      "Practical e-commerce guides for Shopify store owners on Google Ads, Meta Ads, purchase tracking and the basics that turn ad clicks into sales.",
    crumb: "Blog",
    pageType: "CollectionPage",
    sitemap: { priority: "0.7", changefreq: "weekly" },
  },
  {
    path: "/newsletter",
    title: "Claude This Week: Free AI Newsletter for Marketers | Mori Sobhani",
    description:
      "A free weekly PDF on the past week's new Claude features and what they mean for Google Ads, Meta Ads, SEO, GA4, content and social media.",
    crumb: "Newsletter",
    pageType: "CollectionPage",
    sitemap: { priority: "0.6", changefreq: "weekly" },
  },
  {
    path: "/story",
    title: "My Story: From Engineering to Paid Media | Mori Sobhani",
    description:
      "How Mori Sobhani went from chemical engineering to an MSc in Digital Marketing and a role as Digital Marketing Manager for a UK online shop.",
    crumb: "My story",
    pageType: "AboutPage",
    sitemap: { priority: "0.4", changefreq: "yearly" },
  },
  {
    path: "/book",
    title: "The Digital Marketer's Illustrated Guide to AI Image Generation",
    description:
      "A practical, illustrated playbook for marketers who want AI-generated visuals that work in real campaigns. Read 5 pages free or buy it on Amazon.",
    crumb: "Book",
    ogType: "book",
    sitemap: { priority: "0.5", changefreq: "yearly" },
    extraNodes: url => [
      {
        "@type": "Book",
        "@id": `${url}#book`,
        name: "The Digital Marketer's Illustrated Guide to AI Image Generation",
        author: { "@id": PERSON_ID },
        bookFormat: "https://schema.org/EBook",
        inLanguage: "en",
        url,
        sameAs:
          "https://www.amazon.co.uk/Digital-Marketers-Illustrated-Guide-Generation-ebook/dp/B0GX449BBM/",
      },
    ],
  },
  {
    path: "/privacy-policy",
    title: "Privacy Policy | Mori Sobhani",
    description:
      "How Mori Sobhani collects, uses and protects personal data under UK GDPR when you use mrsobhani.uk or send a message through it.",
    crumb: "Privacy policy",
    sitemap: { priority: "0.2", changefreq: "yearly" },
  },
  {
    path: "/terms-of-service",
    title: "Terms of Service | Mori Sobhani",
    description:
      "The terms that apply when you use mrsobhani.uk, the website of Mori Sobhani, e-commerce Digital Marketing Manager in Portsmouth, UK.",
    crumb: "Terms of service",
    sitemap: { priority: "0.2", changefreq: "yearly" },
  },
];

// Shared directly with prospects, so it stays out of search results.
const BRIEF_PAGES: PageSeo[] =
  SHOW_FREELANCE_OFFER || SHOW_CLIENT_BRIEF
    ? [
        {
          path: "/brief",
          title: "Client Project Brief | Mori Sobhani",
          description: SHOW_FREELANCE_OFFER
            ? "A short questionnaire for Shopify store owners to prepare for a free Google Ads or Meta Ads strategy call with Mori Sobhani."
            : "A short questionnaire for online store owners to share their store, goals and numbers with Mori Sobhani.",
          crumb: "Client brief",
          noindex: true,
        },
      ]
    : [];

export const PAGES: PageSeo[] = [...SITE_PAGES, ...OFFER_PAGES, ...BRIEF_PAGES];

export const NOT_FOUND_SEO: PageSeo = {
  path: "/404",
  title: "Page Not Found | Mori Sobhani",
  description:
    "This page doesn't exist. Visit the home page, read the blog or see Mori Sobhani's work.",
  crumb: "Not found",
  noindex: true,
};

export function headForPage(p: PageSeo): HeadData {
  const url = p.path === "/404" ? `${SITE_URL}/404` : canonicalUrl(p.path);
  const nodes: Record<string, unknown>[] = [
    webPage(p.pageType ?? "WebPage", url, p.title, p.description),
  ];
  if (p.path !== "/" && !p.noindex) {
    nodes.push(
      breadcrumbs([
        { name: "Home", url: `${SITE_URL}/` },
        { name: p.crumb, url },
      ])
    );
  }
  if (p.extraNodes) nodes.push(...p.extraNodes(url));
  return {
    title: p.title,
    description: p.description,
    canonical: url,
    ogType: p.ogType,
    noindex: p.noindex,
    jsonLd: graph(...nodes),
    extraHead: p.extraHead,
    image: p.image,
    imageAlt: p.imageAlt,
  };
}

/** Head data for a static page, or undefined for blog posts and unknown paths. */
export function headForPath(path: string): HeadData | undefined {
  const clean = normalizePath(path);
  const page = PAGES.find(p => p.path === clean);
  return page ? headForPage(page) : undefined;
}
