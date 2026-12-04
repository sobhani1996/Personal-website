import { COMMISSION_RANGE, CONTACT, type FaqItem } from "@/content/offer";
import { CURRENT_ROLE } from "@/content/career";
import { SHOW_FREELANCE_OFFER } from "@/content/visibility";
import { DEFAULT_OG_IMAGE, SITE_URL } from "./site";

export const PERSON_ID = `${SITE_URL}/#person`;
export const BUSINESS_ID = `${SITE_URL}/#business`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

const sameAs = [CONTACT.linkedin, CONTACT.instagram];
const knowsAbout = [
  "Shopify",
  "E-commerce advertising",
  "E-commerce PPC",
  "Google Shopping",
  "Google Merchant Center",
  "Google Ads",
  "Meta Ads",
  "Facebook Ads",
  "Instagram Ads",
  "Microsoft Advertising",
  "Pay-per-click advertising",
  "Paid social advertising",
  "Conversion tracking",
  "Google Analytics 4",
];

const person = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Mori Sobhani",
  jobTitle: SHOW_FREELANCE_OFFER
    ? "E-commerce Paid Media Specialist (Google Ads & Meta Ads for Shopify)"
    : CURRENT_ROLE.title,
  url: `${SITE_URL}/about/`,
  image: `${SITE_URL}/images/hero-portrait.jpg`,
  email: `mailto:${CONTACT.email}`,
  sameAs,
  knowsAbout,
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "University of Northampton",
  },
  worksFor: SHOW_FREELANCE_OFFER
    ? { "@id": BUSINESS_ID }
    : {
        "@type": "Organization",
        name: CURRENT_ROLE.company,
        url: CURRENT_ROLE.companyUrl,
      },
  address: {
    "@type": "PostalAddress",
    addressLocality: CONTACT.locality,
    addressRegion: CONTACT.region,
    addressCountry: CONTACT.country,
  },
};

const business = {
  "@type": "ProfessionalService",
  "@id": BUSINESS_ID,
  name: "Mori Sobhani – E-commerce Google Ads & Meta Ads for Shopify Stores",
  url: `${SITE_URL}/`,
  image: DEFAULT_OG_IMAGE,
  logo: `${SITE_URL}/logo.png`,
  description: `E-commerce Google Ads and Meta Ads management for Shopify stores. Free campaign setup, then ${COMMISSION_RANGE} of the conversion value the ads generate.`,
  telephone: CONTACT.phoneE164,
  email: CONTACT.email,
  priceRange: `Free setup; ${COMMISSION_RANGE} of conversion value`,
  address: {
    "@type": "PostalAddress",
    addressLocality: CONTACT.locality,
    addressRegion: CONTACT.region,
    postalCode: CONTACT.postalCode,
    addressCountry: CONTACT.country,
  },
  areaServed: { "@type": "Country", name: "United Kingdom" },
  founder: { "@id": PERSON_ID },
  sameAs,
  knowsAbout,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Paid media services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: { "@id": `${SITE_URL}/google-ads-management/#service` },
      },
      {
        "@type": "Offer",
        itemOffered: { "@id": `${SITE_URL}/meta-ads-management/#service` },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@id": `${SITE_URL}/digital-marketing-consultancy/#service`,
        },
      },
    ],
  },
};

const website = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: "Mori Sobhani",
  description: SHOW_FREELANCE_OFFER
    ? "E-commerce Google Ads and Meta Ads specialist for Shopify stores"
    : "Mori Sobhani, e-commerce Digital Marketing Manager: Google Ads, Meta Ads and paid media",
  publisher: { "@id": PERSON_ID },
  inLanguage: "en-GB",
};

export function webPage(
  type: string,
  url: string,
  name: string,
  description: string,
  extra: Record<string, unknown> = {}
) {
  return {
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": SHOW_FREELANCE_OFFER ? BUSINESS_ID : PERSON_ID },
    inLanguage: "en-GB",
    ...extra,
  };
}

export function breadcrumbs(items: { name: string; url: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function faqPage(url: string, items: FaqItem[]) {
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: items.map(f => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function service(
  url: string,
  name: string,
  serviceType: string,
  description: string
) {
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name,
    serviceType,
    description,
    url,
    provider: { "@id": BUSINESS_ID },
    areaServed: { "@type": "Country", name: "United Kingdom" },
    audience: { "@type": "BusinessAudience", name: "Shopify store owners" },
    offers: {
      "@type": "Offer",
      description: `Free campaign setup, then ${COMMISSION_RANGE} of the conversion value the campaigns generate. No monthly retainer.`,
    },
  };
}

/**
 * Wraps page-specific nodes with the site-wide Person and website nodes, plus
 * the business node while the freelance offer is switched on.
 */
export function graph(...nodes: Record<string, unknown>[]) {
  return {
    "@context": "https://schema.org",
    "@graph": SHOW_FREELANCE_OFFER
      ? [website, person, business, ...nodes]
      : [website, person, ...nodes],
  };
}
