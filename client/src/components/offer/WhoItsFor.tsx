import { Coffee, Package, PawPrint, Shirt, Sofa, Sparkles } from "lucide-react";
import SectionHeading from "./SectionHeading";

const types = [
  {
    icon: Shirt,
    title: "Fashion & accessories",
    text: "Clothing, jewellery and accessories brands that want more sales from Google Shopping, Instagram and Facebook.",
  },
  {
    icon: Sparkles,
    title: "Beauty & wellbeing",
    text: "Skincare, cosmetics and wellbeing products with strong visuals and customers who come back to reorder.",
  },
  {
    icon: Sofa,
    title: "Home, gifts & lifestyle",
    text: "Homeware, gift and lifestyle stores, including the big seasonal peaks like Black Friday and Christmas.",
  },
  {
    icon: Coffee,
    title: "Food & drink",
    text: "Coffee, snacks, drinks and speciality food sold online and delivered across the UK.",
  },
  {
    icon: PawPrint,
    title: "Pet products",
    text: "Food, treats, toys and accessories for pet owners, a loyal audience that buys again and again.",
  },
  {
    icon: Package,
    title: "Specialist stores",
    text: "Hobby, outdoor and niche product stores with a clear customer to target.",
  },
];

export default function WhoItsFor({
  tone = "light",
}: {
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <section
      className={`relative overflow-hidden py-20 md:py-24 ${dark ? "bg-secondary" : "bg-white"}`}
      aria-labelledby="who-heading"
    >
      {dark && (
        <div
          className="absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-primary/15 blur-3xl"
          aria-hidden="true"
        />
      )}
      <div className="container relative max-w-6xl">
        <SectionHeading
          tone={tone}
          eyebrow="Who I work with"
          title={
            <span id="who-heading">Built for Shopify e-commerce stores</span>
          }
          intro="If you run an e-commerce store on Shopify and sell physical products, the pay-on-results model can work for you. Some of the stores it suits best:"
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {types.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className={`rounded-3xl p-7 transition-colors ${dark ? "border border-white/10 bg-white/5 hover:bg-white/10" : "border border-gray-100 bg-background/60"}`}
            >
              <div
                className={`mb-4 flex h-12 w-12 items-center justify-center rounded-2xl ${dark ? "bg-primary text-primary-foreground" : "text-secondary"}`}
              >
                <Icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3
                className={`mb-2 text-lg font-bold ${dark ? "text-white" : "text-secondary"}`}
              >
                {title}
              </h3>
              <p
                className={`leading-relaxed ${dark ? "text-blue-100" : "text-muted-foreground"}`}
              >
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
