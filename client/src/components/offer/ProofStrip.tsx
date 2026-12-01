import CountUp from "@/components/CountUp";
import { PROOF } from "@/content/offer";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";

export default function ProofStrip() {
  return (
    <section
      className="relative overflow-hidden bg-secondary text-white"
      aria-label="Results from past campaigns"
    >
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(rgb(255 255 255 / 0.08) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/20 blur-3xl"
        aria-hidden="true"
      />
      <div className="container relative max-w-6xl py-14 md:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/10">
          {PROOF.map(p => (
            <div key={p.label} className="text-center lg:px-8 lg:text-left">
              <p className="font-heading text-5xl font-extrabold tracking-tight text-primary md:text-6xl">
                <CountUp value={p.value} />
              </p>
              <p className="mt-3 text-sm leading-relaxed text-blue-100">
                {p.label}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center lg:text-left">
          <Link
            href="/portfolio/"
            className="group inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:border-primary hover:text-primary"
          >
            See the case studies behind these numbers
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
