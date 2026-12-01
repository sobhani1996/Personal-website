import {
  ArrowRight,
  BarChart3,
  CalendarCheck,
  Check,
  CheckCircle2,
  LayoutGrid,
  ShoppingBag,
  ShoppingCart,
  X,
} from "lucide-react";
import { Link } from "wouter";
import Footer from "@/components/Footer";
import Highlight from "@/components/Highlight";
import MobileCtaBar from "@/components/MobileCtaBar";
import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import ConsultancyTeaser from "@/components/offer/ConsultancyTeaser";
import CtaBanner from "@/components/offer/CtaBanner";
import HowItWorks from "@/components/offer/HowItWorks";
import PricingModel from "@/components/offer/PricingModel";
import SectionHeading from "@/components/offer/SectionHeading";
import ServicesOverview from "@/components/offer/ServicesOverview";
import WhoItsFor from "@/components/offer/WhoItsFor";
import { COMMISSION_RANGE } from "@/content/offer";

const problems = [
  "Agencies charge a monthly retainer whether your ads work or not.",
  "Boosted posts and DIY campaigns burn budget without bringing sales.",
  "You can't tell which ads actually lead to Shopify orders.",
];

const included = [
  "Purchase tracking through Shopify's Google & YouTube and Facebook & Instagram apps",
  "Google Merchant Center feed and Meta product catalogue",
  "Keyword, audience and competitor research",
  "Campaign structure, budgets and bidding strategy",
  "Ad copy, plus product images and short videos for Meta",
  "Product page recommendations to lift conversion rate",
];

// What the ads do for a store, shown in place of photos.
const tiles = [
  {
    icon: ShoppingBag,
    label: "Google Shopping",
    tone: "bg-secondary text-white",
  },
  {
    icon: LayoutGrid,
    label: "Catalogue ads",
    tone: "bg-primary text-primary-foreground",
  },
  {
    icon: ShoppingCart,
    label: "Cart retargeting",
    tone: "bg-white text-secondary",
  },
  {
    icon: BarChart3,
    label: "Tracked revenue",
    tone: "bg-secondary text-white",
  },
];

const reasons = [
  {
    title: "Proven in e-commerce",
    text: "Doubled paid-channel sales at Mud Pies, a UK online shop, with Google Ads, Meta Ads and Microsoft Ads. Earlier, grew an online fashion shop's conversions by 500%.",
  },
  {
    title: "Meta Ads that sell",
    text: "A seasonal Instagram campaign that lifted sales 15% year on year for the same shop.",
  },
  {
    title: "Qualified and certified",
    text: "MSc in Digital Marketing (University of Northampton) and Certified Digital Marketing Professional (DMI).",
  },
  {
    title: "Shopify only",
    text: "I work only with Shopify stores, so your setup uses Shopify's own Google and Meta integrations, done properly. You deal with me directly, not an account manager.",
  },
];

export default function Services() {
  return (
    <div className="min-h-screen flex flex-col bg-background selection:bg-primary/30">
      <Navbar />
      <main className="flex-grow">
        <PageHero
          id="services-hero"
          eyebrow="Services"
          title={
            <>
              E-commerce paid media services for{" "}
              <Highlight>Shopify stores</Highlight>
            </>
          }
          intro={
            <>
              Google Ads and Meta Ads management for Shopify stores, with free
              setup. After launch, I earn {COMMISSION_RANGE} of the conversion
              value the campaigns bring you, and nothing if they don't.
            </>
          }
        >
          <div className="flex flex-col items-center justify-center gap-4 pt-2 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="h-14 w-full rounded-full bg-primary px-8 text-lg font-bold text-primary-foreground shadow-lg shadow-primary/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/40 sm:w-auto"
            >
              <Link href="/contact/">
                Book a free strategy call{" "}
                <CalendarCheck className="ml-2 h-5 w-5" aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="group h-14 w-full rounded-full border-secondary/15 bg-white/70 px-8 text-lg text-secondary backdrop-blur-sm hover:bg-white sm:w-auto"
            >
              <Link href="/pricing/">
                How pricing works{" "}
                <ArrowRight
                  className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </Button>
          </div>
        </PageHero>

        {/* Problem */}
        <Reveal>
          <section className="overflow-hidden bg-white py-20">
            <div className="container max-w-6xl">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div className="space-y-6">
                  <h2 className="text-3xl md:text-4xl font-extrabold text-secondary leading-tight">
                    You've built a great Shopify store. <br />
                    Advertising shouldn't be <Highlight>a gamble.</Highlight>
                  </h2>
                  <ul className="space-y-4">
                    {problems.map(p => (
                      <li
                        key={p}
                        className="flex items-start gap-3 text-lg text-muted-foreground"
                      >
                        <X
                          className="mt-1 h-5 w-5 shrink-0 text-red-500"
                          aria-hidden="true"
                        />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="font-medium text-lg text-secondary border-l-4 border-primary pl-4 py-1">
                    My model fixes the incentive: I set everything up for free
                    and I'm paid a share of the value your ads create. If your
                    campaigns don't convert, I don't earn.
                  </p>
                </div>
                <div className="relative">
                  <ul className="grid grid-cols-2 gap-4 relative z-10">
                    {tiles.map(({ icon: Icon, label, tone }, i) => (
                      <li
                        key={label}
                        className={`flex aspect-square flex-col items-center justify-center gap-4 rounded-3xl border border-gray-100 p-6 text-center shadow-lg transition-transform duration-300 hover:-rotate-1 ${tone} ${i === 1 ? "translate-y-8" : i === 2 ? "-translate-y-8" : ""}`}
                      >
                        <Icon className="h-12 w-12" aria-hidden="true" />
                        <span className="text-lg font-extrabold">{label}</span>
                      </li>
                    ))}
                  </ul>
                  <div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-primary/10 to-blue-200/20 rounded-full blur-3xl -z-10"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>
          </section>
        </Reveal>

        <Reveal>
          <ServicesOverview
            eyebrow="Two specialist services"
            title="E-commerce Google Ads and Meta Ads, managed end to end"
            intro="Pick one channel or combine both for your Shopify store. Either way, setup is free and my fee comes only from results."
          />
        </Reveal>

        {/* Free setup contents */}
        <Reveal>
          <section className="py-20 md:py-24 bg-white">
            <div className="container max-w-5xl">
              <SectionHeading
                eyebrow="Included for free"
                title="What the free setup includes"
                intro="Everything your Shopify store needs to launch e-commerce campaigns that can be measured properly from day one."
              />
              <ul className="grid gap-4 sm:grid-cols-2">
                {included.map(item => (
                  <li
                    key={item}
                    className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-background/60 p-5 text-secondary transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-md"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                      <Check
                        className="h-5 w-5"
                        strokeWidth={3}
                        aria-hidden="true"
                      />
                    </span>
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </Reveal>

        <Reveal>
          <PricingModel />
        </Reveal>
        <Reveal>
          <ConsultancyTeaser />
        </Reveal>
        <Reveal>
          <HowItWorks variant="timeline" />
        </Reveal>

        {/* Why me */}
        <Reveal>
          <section className="py-20 md:py-24 bg-white">
            <div className="container max-w-6xl">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
                <div className="space-y-6">
                  <SectionHeading
                    align="left"
                    eyebrow="Why work with me"
                    title="A specialist who only wins when you do"
                    intro="I focus on Google Ads and Meta Ads for Shopify stores, and my pricing means every decision is about making your budget profitable."
                  />
                  <Button
                    asChild
                    variant="outline"
                    className="rounded-full px-6 font-bold text-secondary"
                  >
                    <Link href="/portfolio/">
                      Read the case studies{" "}
                      <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                    </Link>
                  </Button>
                </div>
                <ul className="grid gap-5 sm:grid-cols-2">
                  {reasons.map(r => (
                    <li
                      key={r.title}
                      className="rounded-3xl bg-secondary p-7 text-white transition-transform duration-300 hover:-translate-y-1"
                    >
                      <CheckCircle2
                        className="mb-3 h-6 w-6 text-primary"
                        aria-hidden="true"
                      />
                      <h3 className="mb-2 text-lg font-bold">{r.title}</h3>
                      <p className="text-sm leading-relaxed text-blue-100">
                        {r.text}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </Reveal>

        <Reveal>
          <WhoItsFor tone="dark" />
        </Reveal>
        <Reveal>
          <CtaBanner />
        </Reveal>
      </main>
      <Footer />
      <MobileCtaBar heroId="services-hero" />
    </div>
  );
}
