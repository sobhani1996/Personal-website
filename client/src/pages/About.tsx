import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, CalendarCheck, FileText } from "lucide-react";
import { Link } from "wouter";
import ConnectBanner from "@/components/ConnectBanner";
import CtaBanner from "@/components/offer/CtaBanner";
import { COMMISSION_RANGE } from "@/content/offer";
import { CURRENT_ROLE, MUD_PIES_STEPS } from "@/content/career";
import { SHOW_FREELANCE_OFFER } from "@/content/visibility";

export default function About() {
  const skills = [
    "Google Ads (Search, Performance Max, Shopping)",
    "Meta Ads (Facebook & Instagram)",
    "Conversion Tracking & GA4",
    "Meta Pixel & Conversions API",
    "Keyword Research",
    "Audience Targeting & Retargeting",
    "Ad Copywriting",
    "Ad Creative (Canva & CapCut)",
    "Landing Page Optimisation",
    "Google Search Console",
    "Microsoft Ads (Bing)",
    "LinkedIn Ads",
    "Campaign Reporting & Analytics"
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background selection:bg-primary/30">
      <Navbar />
      <main className="flex-grow pt-24">
        <div className="container max-w-4xl">
          {/* Header Section */}
          <div className="text-center mb-16 space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <h1 className="text-4xl md:text-6xl font-extrabold text-secondary tracking-tight">
              About Mori Sobhani
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              {SHOW_FREELANCE_OFFER
                ? "E-commerce paid media specialist helping Shopify stores grow sales with Google Ads and Meta Ads, with free setup and pay-on-results pricing."
                : `${CURRENT_ROLE.title} specialising in e-commerce, Google Ads and Meta Ads, based in Portsmouth, UK.`}
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
              <Button asChild className="rounded-full px-8 h-12 bg-primary text-primary-foreground font-bold hover:bg-primary/90 shadow-lg shadow-primary/20">
                {SHOW_FREELANCE_OFFER ? (
                  <Link href="/contact/"><CalendarCheck className="mr-2 w-4 h-4" aria-hidden="true" /> Book a free strategy call</Link>
                ) : (
                  <Link href="/portfolio/">See my work <ArrowRight className="ml-2 w-4 h-4" aria-hidden="true" /></Link>
                )}
              </Button>
              <Button asChild variant="outline" className="rounded-full px-8 h-12 border-secondary/20 hover:bg-secondary/5">
                <Link href="/cv/"><FileText className="mr-2 w-4 h-4" aria-hidden="true" /> View my CV</Link>
              </Button>
            </div>
          </div>

          {/* Professional Summary */}
          <section className="mb-20">
            <div className="bg-white rounded-[2rem] p-8 md:p-12 soft-shadow border border-gray-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/3" />
              
              <h2 className="text-2xl font-bold text-secondary mb-6 relative z-10">What I do</h2>
              <div className="space-y-4 text-lg text-muted-foreground relative z-10 leading-relaxed">
                {SHOW_FREELANCE_OFFER ? (
                  <p>
                    I'm a <strong>paid media specialist</strong> based in Portsmouth. I plan, build and manage <strong>Google Ads</strong> and <strong>Meta Ads</strong> (Facebook and Instagram) campaigns for <strong>Shopify stores</strong>, with one goal: turning ad budget into profitable sales.
                  </p>
                ) : (
                  <p>
                    I'm a <strong>digital marketer</strong> based in Portsmouth, specialising in <strong>e-commerce</strong>. I plan, build and manage <strong>Google Ads</strong> and <strong>Meta Ads</strong> (Facebook and Instagram) campaigns with one goal: turning ad budget into profitable online sales.
                  </p>
                )}
                <p>
                  I joined <strong>{CURRENT_ROLE.company}</strong>, a UK online shop, in February 2026 as {MUD_PIES_STEPS[0].title}, and in November 2026 I was promoted to <strong>{CURRENT_ROLE.title}</strong>. There I've doubled sales from paid channels across Google Ads, Meta Ads and Microsoft Ads (Bing). Before that I ran Google Ads, Meta Ads and LinkedIn Ads campaigns for an online fashion shop and a B2B tech start-up, and I hold an MSc in Digital Marketing. My background in SEO, analytics and content means I also look at the things around the ads, like product pages and tracking, that decide whether a click becomes a sale.
                </p>
                {SHOW_FREELANCE_OFFER && (
                  <p>
                    I work differently from most agencies: <strong>I set up your campaigns for free</strong>, and after launch my only fee is <strong>{COMMISSION_RANGE} of the conversion value</strong> the ads bring you. If your ads don't convert, I don't earn, so we always want the same thing.
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* Skills Grid */}
          <section className="mb-20">
            <h2 className="text-2xl font-bold text-secondary mb-8 text-center">Paid media skills</h2>
            <div className="flex flex-wrap justify-center gap-3">
              {skills.map((skill, index) => (
                <Badge 
                  key={index} 
                  variant="secondary" 
                  className="px-4 py-2 text-sm font-medium whitespace-normal text-center bg-white text-secondary border border-gray-200 hover:bg-primary hover:text-primary-foreground transition-colors shadow-sm cursor-default" style={{display: 'block'}}
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </section>

          {/* Certifications Section */}
          <section className="mb-20">
            <h2 className="text-2xl font-bold text-secondary mb-8 text-center">Certifications</h2>
            <div className="grid md:grid-cols-2 gap-6 mb-12">
              {[
                {
                  title: "Certified Digital Marketing Professional",
                  issuer: "Digital Marketing Institute",
                  date: "Jun 2025"
                },
                {
                  title: "Generative AI for Digital Marketers",
                  issuer: "LinkedIn",
                  date: "Jul 2025"
                },
                {
                  title: "Selling with Stories",
                  issuer: "LinkedIn",
                  date: "Jul 2025"
                },
                {
                  title: "B2B Marketing on LinkedIn",
                  issuer: "LinkedIn",
                  date: "Mar 2025"
                },
                {
                  title: "B2B Foundations: Social Media Marketing",
                  issuer: "LinkedIn",
                  date: "Feb 2025"
                },
                {
                  title: "LinkedIn Creator Posting Strategy",
                  issuer: "LinkedIn",
                  date: "Jan 2025"
                }
              ].map((cert, index) => (
                <div key={index} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                  <h3 className="font-bold text-secondary text-lg mb-1">{cert.title}</h3>
                  <p className="text-primary font-medium text-sm mb-2">{cert.issuer}</p>
                  <p className="text-muted-foreground text-xs">{cert.date}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Education Section */}
          <section className="mb-20">
            <h2 className="text-2xl font-bold text-secondary mb-8">Education</h2>
            <div className="grid gap-6">
              <Card className="border-none soft-shadow overflow-hidden">
                <CardContent className="p-8">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-secondary">MSc Digital Marketing</h3>
                      <p className="text-primary font-medium">University of Northampton</p>
                    </div>
                    <span className="text-sm text-muted-foreground bg-gray-50 px-3 py-1 rounded-full mt-2 md:mt-0">2024 - 2025</span>
                  </div>
                  <ul className="space-y-2 text-muted-foreground list-disc list-inside">
                    <li>Award-Winning Business Plan: 3rd place for developing a £1,500 marketing strategy.</li>
                    <li>B2B Expansion Project: Developed comprehensive digital expansion plan for a UK rug company.</li>
                    <li>Social Media Audit: Conducted detailed audit for national retailer TK Maxx.</li>
                  </ul>
                </CardContent>
              </Card>


            </div>
          </section>
        </div>
        {SHOW_FREELANCE_OFFER ? (
          <CtaBanner title="Let's see if your Shopify store is a good fit" />
        ) : (
          <ConnectBanner />
        )}
      </main>
      <Footer />
    </div>
  );
}
