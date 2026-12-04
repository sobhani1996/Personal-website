import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import Highlight from "@/components/Highlight";
import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import {
  CALCULATOR_HREF,
  COMMISSION_RANGE,
  CONTACT,
  OFFER_AD_SPEND_NOTE,
} from "@/content/offer";
import { SHOW_FREELANCE_OFFER } from "@/content/visibility";
import {
  ArrowRight,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { Link } from "wouter";

const callAgenda = [
  "Your Shopify store, products, typical customer and average order value",
  "Whether Google Ads, Meta Ads or both make sense for you",
  "A realistic starting budget and what results to expect",
  `The commission rate (${COMMISSION_RANGE}) that would apply to you`,
];

/** Phone, WhatsApp, email, LinkedIn and location. */
function DirectContact() {
  return (
    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
      <h2 className="text-2xl font-bold text-secondary mb-6">
        {SHOW_FREELANCE_OFFER
          ? "Prefer to get in touch directly?"
          : "Other ways to reach me"}
      </h2>

      <div className="space-y-6">
        <div className="flex items-start space-x-4">
          <div className="w-11 h-11 rounded-xl bg-secondary text-primary flex items-center justify-center flex-shrink-0">
            <Phone className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground mb-1">
              Phone
            </p>
            <a
              href={CONTACT.phoneHref}
              className="text-lg font-semibold text-secondary hover:underline"
            >
              {CONTACT.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="flex items-start space-x-4">
          <div className="w-11 h-11 rounded-xl bg-secondary text-primary flex items-center justify-center flex-shrink-0">
            <MessageCircle className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground mb-1">
              WhatsApp
            </p>
            <a
              href={CONTACT.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="text-lg font-semibold text-secondary hover:underline"
            >
              Message me on WhatsApp
            </a>
          </div>
        </div>

        <div className="flex items-start space-x-4">
          <div className="w-11 h-11 rounded-xl bg-secondary text-primary flex items-center justify-center flex-shrink-0">
            <Mail className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground mb-1">
              Email
            </p>
            <div className="space-y-1">
              <a
                href={`mailto:${CONTACT.email}`}
                className="block text-lg font-semibold text-secondary [overflow-wrap:anywhere] hover:underline"
              >
                {CONTACT.email}
              </a>
              <a
                href={`mailto:${CONTACT.emailAlt}`}
                className="block text-lg font-semibold text-secondary [overflow-wrap:anywhere] hover:underline"
              >
                {CONTACT.emailAlt}
              </a>
            </div>
          </div>
        </div>

        <div className="flex items-start space-x-4">
          <div className="w-11 h-11 rounded-xl bg-secondary text-primary flex items-center justify-center flex-shrink-0">
            <Linkedin className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground mb-1">
              LinkedIn
            </p>
            <a
              href={CONTACT.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-lg font-semibold text-secondary [overflow-wrap:anywhere] hover:underline"
            >
              linkedin.com/in/mori-sobhani
            </a>
          </div>
        </div>

        <div className="flex items-start space-x-4">
          <div className="w-11 h-11 rounded-xl bg-secondary text-primary flex items-center justify-center flex-shrink-0">
            <MapPin className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground mb-1">
              Location
            </p>
            <p className="text-lg font-semibold text-secondary">
              {CONTACT.postalCode}, {CONTACT.locality}, United Kingdom
            </p>
            {SHOW_FREELANCE_OFFER && (
              <p className="text-sm text-muted-foreground">
                Working remotely with Shopify stores across the UK.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Contact() {
  return (
    <div className="min-h-screen flex flex-col bg-background selection:bg-primary/30">
      <Navbar />
      <main className="flex-grow pb-16">
        {SHOW_FREELANCE_OFFER ? (
          <PageHero
            eyebrow="Contact"
            title={
              <>
                Let's talk about your <Highlight>Shopify ads</Highlight>
              </>
            }
            intro="Send me a message or book a free 30-minute strategy call. No obligation: we'll look at whether Google Ads or Meta Ads can bring your Shopify store profitable sales."
          />
        ) : (
          <PageHero
            eyebrow="Contact"
            title={
              <>
                Let's <Highlight>connect</Highlight>
              </>
            }
            intro="Questions about something I've written, or just want to say hello? Send me a message and I'll get back to you, or find me on LinkedIn."
          />
        )}
        <div className="container max-w-6xl">
          {SHOW_FREELANCE_OFFER ? (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start mb-12">
                <ContactForm />
                {/* Calendar */}
                <div className="bg-white p-4 rounded-3xl shadow-sm border border-gray-100">
                  <h2 className="px-4 pt-4 text-2xl font-bold text-secondary">
                    Pick a time that suits you
                  </h2>
                  <iframe
                    src="https://calendar.google.com/calendar/appointments/schedules/AcZssZ2OalRHXjKS-mYlrI-3Kr6SA86PVUq5TKOXWrUp7Msf1OckLYWaU6XlmaK8pfDgXQi_gFwKb1cl?gv=true"
                    style={{ border: 0 }}
                    width="100%"
                    height="700"
                    loading="lazy"
                    title="Book a free strategy call with Mori Sobhani"
                  ></iframe>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                <div className="bg-secondary text-white p-8 rounded-3xl shadow-lg relative overflow-hidden">
                  <div className="relative z-10">
                    <h2 className="text-2xl font-bold mb-4">
                      What we'll cover on the call
                    </h2>
                    <ul className="space-y-3 text-blue-100">
                      {callAgenda.map(item => (
                        <li key={item} className="flex items-start gap-3">
                          <span
                            className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-6 text-sm text-blue-200">
                      {OFFER_AD_SPEND_NOTE}
                    </p>
                    <Link
                      href={CALCULATOR_HREF}
                      className="mt-5 inline-flex items-center gap-2 font-bold text-primary underline-offset-4 hover:underline"
                    >
                      See your numbers before the call
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                  <div
                    className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl"
                    aria-hidden="true"
                  ></div>
                </div>
                <DirectContact />
              </div>
            </>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              <ContactForm />
              <DirectContact />
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
