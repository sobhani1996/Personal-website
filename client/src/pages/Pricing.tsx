import Footer from "@/components/Footer";
import Highlight from "@/components/Highlight";
import MobileCtaBar from "@/components/MobileCtaBar";
import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import ConsultancyTeaser from "@/components/offer/ConsultancyTeaser";
import CtaBanner from "@/components/offer/CtaBanner";
import Faq from "@/components/offer/Faq";
import HowItWorks from "@/components/offer/HowItWorks";
import PricingModel from "@/components/offer/PricingModel";
import SectionHeading from "@/components/offer/SectionHeading";
import {
  COMMISSION_MAX,
  COMMISSION_MIN,
  COMMISSION_RANGE,
  COMMISSION_TIERS,
  PRICING_FAQ,
} from "@/content/offer";
import {
  ArrowRight,
  CalendarCheck,
  Check,
  ShieldCheck,
  ShoppingBag,
} from "lucide-react";
import { Link } from "wouter";

const comparison = [
  { label: "Setup fee", typical: "Often charged up front", mine: "£0" },
  {
    label: "Monthly fee",
    typical: "Fixed retainer, whether ads work or not",
    mine: "£0",
  },
  {
    label: "Fee is based on",
    typical: "Hours worked or a % of ad spend",
    mine: `${COMMISSION_RANGE} of conversion value`,
  },
  {
    label: "If the ads don't convert",
    typical: "You still pay the retainer",
    mine: "You pay me nothing",
  },
  {
    label: "What I'm rewarded for",
    typical: "Managing more budget",
    mine: "Bringing you profitable sales",
  },
];

export default function Pricing() {
  return (
    <div className="min-h-screen flex flex-col bg-background selection:bg-primary/30">
      <Navbar />
      <main className="flex-grow">
        <PageHero
          id="pricing-hero"
          eyebrow="Pricing"
          title={
            <>
              Free setup. You pay only when the ads{" "}
              <Highlight>bring results.</Highlight>
            </>
          }
          intro={
            <>
              I set up Google Ads or Meta Ads for your Shopify store at no cost.
              After launch, my only fee is {COMMISSION_MIN}% to {COMMISSION_MAX}
              % of the conversion value the campaigns generate. No setup fee and
              no retainer for ads management.
            </>
          }
        >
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
        </PageHero>

        <Reveal>
          <PricingModel showPricingLink={false} eyebrow="The model" />
        </Reveal>
        <Reveal>
          <ConsultancyTeaser />
        </Reveal>

        {/* What is conversion value */}
        <Reveal>
          <section className="py-20 md:py-24">
            <div className="container max-w-6xl">
              <SectionHeading
                eyebrow="Explained"
                title="What counts as conversion value?"
                intro="A conversion is a purchase on your Shopify store that comes from your ads. Its value is recorded in Google Ads or Meta Ads Manager through the tracking I set up for free."
              />
              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-3xl border border-gray-100 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary text-primary">
                    <ShoppingBag className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <h3 className="mb-2 text-xl font-bold text-secondary">
                    Orders tracked from Shopify
                  </h3>
                  <p className="leading-relaxed text-muted-foreground">
                    The conversion value is the order value of each sale your
                    ads bring in, sent from your Shopify checkout to Google Ads
                    or Meta Ads Manager. A £120 order brings a fee of between
                    £3.60 and £8.40, depending on the agreed rate.
                  </p>
                </div>
                <div className="rounded-3xl border border-gray-100 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary text-primary">
                    <ShieldCheck className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <h3 className="mb-2 text-xl font-bold text-secondary">
                    Numbers you can check
                  </h3>
                  <p className="leading-relaxed text-muted-foreground">
                    Shopify's official Google and Meta apps report each order to
                    the ad platforms, and you see the same figures I do in your
                    own ad accounts. My fee only counts orders from the
                    campaigns I manage.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </Reveal>

        {/* Rate factors */}
        <Reveal>
          <section className="bg-white py-20 md:py-24">
            <div className="container max-w-4xl">
              <SectionHeading
                eyebrow={`Your rate: ${COMMISSION_RANGE}`}
                title="How your commission rate is set"
                intro="Your rate depends on your business's current monthly online revenue. Smaller businesses pay a higher percentage, because the commission has to cover the same management work on a lower revenue."
              />
              <div className="overflow-x-auto rounded-3xl border border-gray-100 bg-white shadow-sm">
                <table className="w-full min-w-[300px] text-left">
                  <caption className="sr-only">
                    Commission rate by current monthly online revenue
                  </caption>
                  <thead>
                    <tr className="bg-secondary">
                      <th
                        scope="col"
                        className="p-5 text-sm font-bold uppercase tracking-wider text-blue-100"
                      >
                        Your current monthly online revenue
                      </th>
                      <th
                        scope="col"
                        className="p-5 text-sm font-bold uppercase tracking-wider text-primary"
                      >
                        My commission
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {COMMISSION_TIERS.map(t => (
                      <tr
                        key={t.revenue}
                        className="border-b border-gray-100 last:border-0"
                      >
                        <th
                          scope="row"
                          className="p-5 font-bold text-secondary"
                        >
                          {t.revenue}
                        </th>
                        <td className="p-5">
                          <span className="inline-flex min-w-[4.5rem] justify-center rounded-full bg-primary px-4 py-1 font-heading text-2xl font-extrabold text-secondary">
                            {t.rate}%
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                Your current revenue is your average monthly online sales over
                the three months before we start. Your rate is confirmed in
                writing before launch, so there are no surprises.
              </p>
              <div className="relative mt-6 overflow-hidden rounded-3xl bg-secondary p-7 text-white">
                <div
                  className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary/20 blur-3xl"
                  aria-hidden="true"
                />
                <p className="relative mb-2 text-sm font-bold uppercase tracking-wider text-primary">
                  Example
                </p>
                <p className="relative text-lg leading-relaxed text-blue-50">
                  Your online shop currently makes{" "}
                  <strong className="text-white">£8,000 a month</strong>, so
                  your rate is <strong className="text-white">7%</strong>. If
                  the ads bring in{" "}
                  <strong className="text-white">£3,000</strong> of sales in a
                  month, my fee is{" "}
                  <strong className="text-primary">£210</strong>.
                </p>
              </div>
              <Link
                href="/roas-calculator/"
                className="group mt-6 flex items-center justify-between gap-4 rounded-3xl border-2 border-primary bg-primary/10 p-6 font-bold text-secondary transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/20"
              >
                <span>
                  Work out your own numbers: commission, break-even ROAS and
                  profit, in the free profit calculator.
                </span>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary text-primary transition-transform group-hover:translate-x-1">
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </span>
              </Link>
            </div>
          </section>
        </Reveal>

        {/* Comparison */}
        <Reveal>
          <section className="py-20 md:py-24">
            <div className="container max-w-5xl">
              <SectionHeading
                eyebrow="Compare"
                title="Pay-on-results vs a typical retainer"
                intro="Many agencies charge a fixed monthly fee. Here is how my model is different."
              />
              <div className="overflow-x-auto rounded-3xl border border-gray-100 bg-white shadow-sm">
                <table className="w-full min-w-[560px] text-left">
                  <caption className="sr-only">
                    Comparison of a typical agency retainer with Mori Sobhani's
                    pay-on-results pricing
                  </caption>
                  <thead>
                    <tr className="border-b border-gray-100 bg-background/60">
                      <th
                        scope="col"
                        className="p-5 text-sm font-bold uppercase tracking-wider text-muted-foreground"
                      >
                        <span className="sr-only">Item</span>
                      </th>
                      <th
                        scope="col"
                        className="p-5 text-sm font-bold uppercase tracking-wider text-muted-foreground"
                      >
                        Typical retainer
                      </th>
                      <th
                        scope="col"
                        className="bg-secondary p-5 text-sm font-bold uppercase tracking-wider text-primary"
                      >
                        Working with me
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparison.map(row => (
                      <tr
                        key={row.label}
                        className="border-b border-gray-100 last:border-0"
                      >
                        <th
                          scope="row"
                          className="p-5 font-bold text-secondary"
                        >
                          {row.label}
                        </th>
                        <td className="p-5 text-muted-foreground">
                          {row.typical}
                        </td>
                        <td className="bg-primary/10 p-5 font-bold text-secondary">
                          <span className="flex items-start gap-2">
                            <Check
                              className="mt-0.5 h-5 w-5 shrink-0 text-green-600"
                              strokeWidth={3}
                              aria-hidden="true"
                            />
                            {row.mine}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </Reveal>

        <Reveal>
          <HowItWorks variant="timeline" />
        </Reveal>
        <Reveal>
          <Faq items={PRICING_FAQ} title="Pricing questions" />
        </Reveal>
        <Reveal>
          <CtaBanner title="Find out what pay-on-results could look like for you" />
        </Reveal>
      </main>
      <Footer />
      <MobileCtaBar heroId="pricing-hero" />
    </div>
  );
}
