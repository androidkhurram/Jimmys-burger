import Image from "next/image";
import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "About",
  description:
    "Our story — quality ingredients, authentic recipes, and a Plano community we’re proud to feed.",
};

export default function AboutPage() {
  return (
    <div>
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-xl ring-1 ring-black/5 lg:aspect-auto lg:min-h-[480px]">
            <Image
              src={images.aboutKitchen}
              alt="Kitchen team prepping food"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-brand">
              Our story
            </p>
            <h1 className="mt-3 font-display text-4xl font-extrabold text-ink sm:text-5xl">
              Born in the kitchen. Built for Plano.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              Jimmy&apos;s Burger & Grill started with a simple idea: serve the
              smash burgers we crave on weeknights — and the desi comfort food
              we celebrate on weekends — without compromising either side.
              Every patty is hand-finished, spices are toasted in small batches,
              and breads hit the pick-up window still warm.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              We&apos;re obsessively local: sponsoring schools, feeding
              first responders, and tailoring catering menus that honor the
              traditions our guests grew up with. From a quick DoorDash on
              Tuesday to a three-day wedding marathon, we show up with the same
              standard — make it generous, make it flavorful, make it right.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <ButtonLink href="/menu">See the menu</ButtonLink>
              <ButtonLink href="/catering" variant="secondary">
                Plan catering
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-black/5 bg-white py-14 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-3">
          {[
            {
              title: "Quality first",
              body: "Premium beef, whole spices, and produce that’s inspected daily — no shortcuts on the flat-top or in the karahi pot.",
            },
            {
              title: "Authentic recipes",
              body: "Family-taught techniques meet modern service — consistent spice layers, respectful halal prep, and honest portions.",
            },
            {
              title: "Community roots",
              body: "Plano is home. We cater here, hire here, and iterate on the menu from real guest conversations — not focus groups.",
            },
          ].map((card) => (
            <div key={card.title} className="rounded-2xl bg-cream p-6 ring-1 ring-black/5">
              <h2 className="font-display text-xl font-bold text-ink">
                {card.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {card.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
