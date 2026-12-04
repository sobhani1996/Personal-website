import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CONTACT } from "@/content/offer";
import { SHOW_FREELANCE_OFFER } from "@/content/visibility";
import { sendForm } from "@/lib/web3forms";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { useState, type FormEvent } from "react";

// Submissions are emailed to CONTACT.email by Web3Forms (see lib/web3forms).

const shopifyOptions = ["Yes", "Not yet, I'm moving to Shopify", "No"];
const services = [
  "Google Ads (Shopping & Search)",
  "Meta Ads (Facebook & Instagram)",
  "Both",
  "E-commerce consultancy",
  "Not sure yet",
];
const budgets = [
  "Not sure yet",
  "Under £500",
  "£500 – £1,500",
  "£1,500 – £5,000",
  "Over £5,000",
];

const selectClass =
  "h-11 w-full rounded-md border border-input bg-transparent px-3 text-base shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 md:text-sm";

type Status = "idle" | "sending" | "sent" | "error";

// Chosen once, at module level, so the build drops the unused version.
const subjectPrefix = SHOW_FREELANCE_OFFER ? "New enquiry" : "New message";
const emailFields: (d: Record<string, string>) => Record<string, string> =
  SHOW_FREELANCE_OFFER
    ? d => ({
        Name: d.name,
        Email: d.email,
        Phone: d.phone,
        Store: d.business,
        "Store website": d.website,
        "On Shopify": d.shopify,
        "Interested in": d.service,
        "Monthly ad budget": d.budget,
        Message: d.message,
      })
    : d => ({
        Name: d.name,
        Email: d.email,
        Phone: d.phone,
        Message: d.message,
      });

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<
      string,
      string
    >;
    if (data._honey) return; // bot filled the hidden field

    setStatus("sending");
    setError("");
    try {
      await sendForm(
        `${subjectPrefix} from ${data.name} (mrsobhani.uk)`,
        emailFields(data),
        data.email
      );
      form.reset();
      setStatus("sent");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "The message couldn't be sent."
      );
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div
        className="flex flex-col items-center rounded-3xl border border-gray-100 bg-white p-10 text-center shadow-sm"
        role="status"
      >
        <CheckCircle2
          className="mb-4 h-14 w-14 text-green-600"
          aria-hidden="true"
        />
        <h2 className="mb-2 text-2xl font-bold text-secondary">
          Thanks, your message is on its way
        </h2>
        <p className="mb-6 text-muted-foreground">
          I'll get back to you as soon as I can.
        </p>
        <Button
          variant="outline"
          className="rounded-full"
          onClick={() => setStatus("idle")}
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-3xl border border-gray-100 bg-white p-6 shadow-sm md:p-8"
      aria-labelledby="contact-form-heading"
    >
      <div>
        <h2
          id="contact-form-heading"
          className="text-2xl font-bold text-secondary"
        >
          Send me a message
        </h2>
        <p className="mt-1 text-muted-foreground">
          {SHOW_FREELANCE_OFFER
            ? "Tell me a little about your Shopify store and I'll get back to you."
            : "I'll get back to you as soon as I can."}
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="cf-name">Name *</Label>
          <Input
            id="cf-name"
            name="name"
            autoComplete="name"
            required
            className="h-11"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="cf-email">Email *</Label>
          <Input
            id="cf-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className="h-11"
          />
        </div>
        <div
          className={`space-y-2 ${SHOW_FREELANCE_OFFER ? "" : "sm:col-span-2"}`}
        >
          <Label htmlFor="cf-phone">Phone</Label>
          <Input
            id="cf-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className="h-11"
          />
        </div>
        {SHOW_FREELANCE_OFFER && (
          <>
            <div className="space-y-2">
              <Label htmlFor="cf-business">Store name</Label>
              <Input
                id="cf-business"
                name="business"
                autoComplete="organization"
                className="h-11"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cf-website">Store website</Label>
              <Input
                id="cf-website"
                name="website"
                type="text"
                inputMode="url"
                placeholder="yourstore.co.uk"
                className="h-11"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cf-shopify">Is your store on Shopify? *</Label>
              <select
                id="cf-shopify"
                name="shopify"
                required
                className={selectClass}
                defaultValue=""
              >
                <option value="" disabled>
                  Choose one
                </option>
                {shopifyOptions.map(o => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="cf-service">I'm interested in</Label>
              <select
                id="cf-service"
                name="service"
                className={selectClass}
                defaultValue={services[0]}
              >
                {services.map(s => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="cf-budget">Monthly ad budget</Label>
              <select
                id="cf-budget"
                name="budget"
                className={selectClass}
                defaultValue={budgets[0]}
              >
                {budgets.map(b => (
                  <option key={b}>{b}</option>
                ))}
              </select>
            </div>
          </>
        )}
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="cf-message">Message *</Label>
          <Textarea
            id="cf-message"
            name="message"
            required
            rows={5}
            placeholder={
              SHOW_FREELANCE_OFFER
                ? "What do you sell, who buys from you, and what would you like the ads to achieve?"
                : undefined
            }
          />
        </div>
      </div>

      {/* Honeypot: hidden from people, filled in by spam bots. */}
      <input
        type="text"
        name="_honey"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <label className="flex items-start gap-3 text-sm text-muted-foreground">
        <input
          type="checkbox"
          name="consent"
          value="yes"
          required
          className="mt-1 h-4 w-4 accent-[#1e3a8a]"
        />
        <span>
          I agree that my details are used to reply to my message, as described
          in the{" "}
          <a
            href="/privacy-policy/"
            className="font-semibold text-secondary underline"
          >
            privacy policy
          </a>
          . *
        </span>
      </label>

      {status === "error" && (
        <p
          className="rounded-xl bg-red-50 p-4 text-sm text-red-700"
          role="alert"
        >
          {error} Please try again, or email me at{" "}
          <a
            href={`mailto:${CONTACT.email}`}
            className="font-semibold underline"
          >
            {CONTACT.email}
          </a>
          .
        </p>
      )}

      <Button
        type="submit"
        size="lg"
        disabled={status === "sending"}
        className="h-12 w-full rounded-full bg-primary text-base font-bold text-primary-foreground hover:bg-primary/90 sm:w-auto sm:px-10"
      >
        {status === "sending" ? (
          <>
            Sending{" "}
            <Loader2 className="ml-2 h-4 w-4 animate-spin" aria-hidden="true" />
          </>
        ) : (
          <>
            Send message <Send className="ml-2 h-4 w-4" aria-hidden="true" />
          </>
        )}
      </Button>
    </form>
  );
}
