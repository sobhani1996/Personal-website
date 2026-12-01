import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import SectionHeading from "@/components/offer/SectionHeading";

const testimonials = [
  {
    id: 1,
    quote:
      "Mori and I studied together on the MSc Digital Marketing programme at Northampton, and what stood out early on was how differently he thought about problems. In group work, he wasn't just generating ideas — he was connecting them to a clear rationale, which made discussions sharper and outputs stronger. If you're looking for someone who brings both creative range and genuine reliability to a marketing role, Mori is exactly that.",
    author: "Beverly Ezebuike, M.Sc.",
    role: "Partnerships Manager",
    avatar: "BE",
  },
  {
    id: 2,
    quote:
      "I had the pleasure of mentoring Mori, and throughout that time, what stood out most was his strong instinct for marketing, combined with a real willingness to learn and improve. He doesn't just execute tasks. He tries to understand the reasoning behind the work, which is an important quality for anyone growing in marketing. I'm confident Mori has a lot of potential in marketing and growth-related roles.",
    author: "Sepehr Sanaee",
    role: "Head of Growth & Development @ Open Forest",
    avatar: "SS",
  },
  {
    id: 3,
    quote:
      "Mori worked in my organisation during his MSc in Digital Marketing programme, I observed his development into a capable marketing professional. He contributed meaningfully to our marketing strategy, particularly excelling in social media strategy and content creation on LinkedIn. Any organisation seeking a digital marketer who balances analytical thinking with practical implementation would find value in Mori's contributions.",
    author: "Behzad Mokhtari",
    role: "IoT devices shipping late? I diagnose connectivity failures in 72 hours.",
    avatar: "BM",
  },
];

export default function Testimonials() {
  return (
    <section
      className="relative overflow-hidden bg-white py-20 md:py-28"
      aria-labelledby="testimonials-heading"
    >
      <div
        className="absolute -right-24 top-10 h-80 w-80 rounded-full bg-primary/15 blur-[90px]"
        aria-hidden="true"
      />
      <div className="container relative z-10 max-w-6xl">
        <Carousel opts={{ align: "start", loop: true }} className="w-full">
          <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <SectionHeading
                align="left"
                eyebrow="Kind words"
                title={
                  <span id="testimonials-heading">
                    What people say about working with me
                  </span>
                }
                intro="Feedback from colleagues and mentors I've worked alongside."
              />
              <div className="-mt-4 flex gap-3">
                <CarouselPrevious className="static h-12 w-12 translate-y-0 border-secondary/15 bg-white text-secondary hover:bg-secondary hover:text-white" />
                <CarouselNext className="static h-12 w-12 translate-y-0 border-secondary/15 bg-white text-secondary hover:bg-secondary hover:text-white" />
              </div>
            </div>

            <CarouselContent>
              {testimonials.map(item => (
                <CarouselItem key={item.id}>
                  <figure className="relative h-full rounded-[2rem] bg-background p-8 pt-14 md:p-12 md:pt-16">
                    <span
                      className="absolute left-8 top-2 font-heading text-[6rem] font-extrabold leading-none text-primary md:left-12"
                      aria-hidden="true"
                    >
                      &ldquo;
                    </span>
                    <blockquote className="text-lg font-medium leading-relaxed text-secondary md:text-xl">
                      {item.quote}
                    </blockquote>
                    <figcaption className="mt-8 flex items-center gap-4 border-t border-secondary/10 pt-6">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-secondary font-bold text-primary">
                        {item.avatar}
                      </div>
                      <div>
                        <div className="font-bold text-secondary">
                          {item.author}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {item.role}
                        </div>
                      </div>
                    </figcaption>
                  </figure>
                </CarouselItem>
              ))}
            </CarouselContent>
          </div>
        </Carousel>
      </div>
    </section>
  );
}
