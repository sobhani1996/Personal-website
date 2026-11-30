import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { CONTACT } from "@/content/offer";
import { newsletterIssues } from "@/data/newsletterIssues";
import { Download, Linkedin } from "lucide-react";

export default function Newsletter() {
  const [latest, ...older] = newsletterIssues;

  return (
    <div className="min-h-screen flex flex-col bg-background selection:bg-primary/30">
      <Navbar />
      <main className="flex-grow pt-28 pb-16">
        <div className="container max-w-5xl">
          <header className="mb-12 space-y-4">
            <p className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
              Free weekly newsletter
            </p>
            <h1 className="text-4xl md:text-6xl font-extrabold text-secondary tracking-tight">
              Claude This Week
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed">
              The past week's new Claude features and what they mean for Google
              Ads, Meta Ads, SEO, GA4, content and social media. One short PDF
              every week, free to download.
            </p>
          </header>

          {latest ? (
            <article
              id={latest.id}
              className="bg-white rounded-[2rem] border border-gray-100 shadow-sm p-6 md:p-10"
            >
              <div className="flex flex-wrap items-center gap-3 text-sm font-bold text-muted-foreground">
                <span className="rounded-full bg-primary px-3 py-1 text-primary-foreground">
                  Latest: Issue {latest.no}
                </span>
                <span>{latest.dates}</span>
              </div>
              <h2 className="mt-5 text-3xl md:text-4xl font-extrabold text-secondary tracking-tight">
                {latest.title}
              </h2>
              <p className="mt-3 text-lg text-muted-foreground leading-relaxed">
                {latest.summary}
              </p>

              <h3 className="mt-8 text-lg font-bold text-secondary">
                In this issue
              </h3>
              <ul className="mt-3 space-y-3">
                {latest.highlights.map(h => (
                  <li key={h} className="flex gap-3 leading-relaxed">
                    <span
                      className="mt-2 h-2.5 w-2.5 shrink-0 rounded-sm bg-primary"
                      aria-hidden="true"
                    />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button
                  asChild
                  className="rounded-full h-12 px-6 bg-primary font-bold text-primary-foreground hover:bg-primary/90"
                >
                  <a href={latest.pdf} download>
                    <Download className="mr-2 h-5 w-5" aria-hidden="true" />
                    Download the PDF
                  </a>
                </Button>
                <span className="text-sm text-muted-foreground">
                  {latest.pages} pages, {latest.sizeKb} KB
                </span>
              </div>
            </article>
          ) : (
            <p className="text-lg text-muted-foreground">
              The first issue is on its way.
            </p>
          )}

          {older.length > 0 && (
            <section className="mt-14" aria-labelledby="earlier">
              <h2
                id="earlier"
                className="text-2xl font-extrabold text-secondary tracking-tight"
              >
                Earlier issues
              </h2>
              <ul className="mt-4 divide-y divide-gray-200 border-y border-gray-200">
                {older.map(issue => (
                  <li
                    key={issue.id}
                    id={issue.id}
                    className="py-5 flex flex-col md:flex-row md:items-center md:justify-between gap-3"
                  >
                    <div>
                      <p className="text-sm font-bold text-muted-foreground">
                        Issue {issue.no}, {issue.dates}
                      </p>
                      <p className="mt-1 font-bold text-secondary">
                        {issue.title}
                      </p>
                    </div>
                    <a
                      href={issue.pdf}
                      download
                      className="inline-flex items-center gap-2 font-bold text-secondary hover:text-primary transition-colors shrink-0"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      PDF, {issue.sizeKb} KB
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="mt-14 rounded-[2rem] bg-secondary text-white p-8 md:p-10 flex flex-col md:flex-row gap-6 md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-extrabold">Get next week's issue</h2>
              <p className="mt-2 text-blue-100">
                I share every new issue on LinkedIn as a short carousel.
              </p>
            </div>
            <Button
              asChild
              className="rounded-full h-12 px-6 bg-primary font-bold text-primary-foreground hover:bg-primary/90 shrink-0"
            >
              <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">
                <Linkedin className="mr-2 h-5 w-5" aria-hidden="true" />
                Follow on LinkedIn
              </a>
            </Button>
          </section>

          <p className="mt-8 text-sm text-muted-foreground max-w-3xl">
            Put together by Mori Sobhani with research and drafting help from
            Claude. Claude is a product of Anthropic; this newsletter isn't
            affiliated with Anthropic.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
