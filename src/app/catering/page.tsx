import Image from "next/image";
import type { Metadata } from "next";
import { CateringQuoteForm } from "@/components/CateringQuoteForm";
import { ButtonLink } from "@/components/ButtonLink";
import { DOORDASH_URL } from "@/lib/constants";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "Catering",
  description:
    "Wedding trays, corporate spreads, and celebration feasts — authentic Pakistani flavor with full-service catering in DFW.",
};

const occasions = [
  {
    title: "Pakistani weddings",
    body: "Multi-course feasts, live-action stations, and crowd-moving biryani trays tailored to your events.",
    image: images.cateringWedding,
  },
  {
    title: "Indian & cultural events",
    body: "Community melas, Eid gatherings, and Diwali parties with halal-friendly menus and labeled service.",
    image: images.cateringCultural,
  },
  {
    title: "Birthday parties",
    body: "Kid-friendly mains, elevated wings, and family-style desi spreads that satisfy every generation.",
    image: images.cateringBirthday,
  },
  {
    title: "Corporate catering",
    body: "Box lunches, buffet lines, and executive dinners — on-time drop-off with hospitality polish.",
    image: images.cateringCorporate,
  },
];

const samples = [
  {
    name: "Biryani trays",
    note: "Chicken, goat, or veg — sealed for transport.",
    image: images.biryani,
  },
  {
    name: "Karahi service",
    note: "Chicken, mutton, or paneer — finished with fresh herbs.",
    image: images.karahi,
  },
  {
    name: "BBQ & kebabs",
    note: "Seekh, malai boti, and grill-marked legends.",
    image: images.burgerBbq,
  },
  {
    name: "Naan basket",
    note: "Garlic, sesame, and family-style rotation.",
    image: images.naan,
  },
];

export default function CateringPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-surface-dark px-4 py-20 text-white sm:px-6 sm:py-28">
        <Image
          src={images.cateringHero}
          alt=""
          fill
          className="object-cover opacity-40"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-surface-dark via-surface-dark/95 to-surface-dark/80" />
        <div className="relative mx-auto max-w-4xl">
          <p className="text-sm font-bold uppercase tracking-widest text-premium">
            Jimmy&apos;s catering
          </p>
          <h1 className="mt-4 font-display text-4xl font-extrabold sm:text-5xl md:text-6xl">
            Catering for Every Occasion
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/85">
            From weddings to corporate events, we bring authentic flavor to your
            table — with buffet builds, tray service, and hospitality-minded
            staff options.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#quote"
              className="rounded-xl bg-brand px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-brand/90"
            >
              Request Quote
            </a>
            <ButtonLink href={DOORDASH_URL} external variant="outlineLight">
              Order pickup →
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <h2 className="font-display text-3xl font-extrabold text-ink sm:text-4xl">
          Built for your moment
        </h2>
        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          {occasions.map((o) => (
            <article
              key={o.title}
              className="overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-black/5"
            >
              <div className="relative aspect-[16/10]">
                <Image
                  src={o.image}
                  alt={o.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-bold text-ink">
                  {o.title}
                </h3>
                <p className="mt-2 text-muted">{o.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-black/5 bg-gradient-to-br from-accent/15 to-cream py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-display text-3xl font-extrabold text-ink sm:text-4xl">
            Sample catering menu
          </h2>
          <p className="mt-3 max-w-2xl text-muted">
            Mix and match — we&apos;ll scale portions, add dietary callouts, and
            coordinate seamless service windows.
          </p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {samples.map((s) => (
              <li
                key={s.name}
                className="overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-black/5"
              >
                <div className="relative aspect-[16/10]">
                  <Image
                    src={s.image}
                    alt={s.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="p-5">
                  <p className="font-display font-bold text-ink">{s.name}</p>
                  <p className="mt-2 text-sm text-muted">{s.note}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="quote"
        className="mx-auto max-w-6xl scroll-mt-28 px-4 py-16 sm:px-6 sm:py-24"
      >
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <div>
            <h2 className="font-display text-3xl font-extrabold text-ink sm:text-4xl">
              Tell us about your event
            </h2>
            <p className="mt-4 text-muted">
              Share headcount, date, and occasion — our team will follow up with
              tray counts, pricing tiers, and add-ons like desserts or beverage
              service.
            </p>
            <ul className="mt-8 space-y-3 text-sm font-semibold text-ink">
              <li className="flex gap-2">
                <span className="text-accent">★</span> Dedicated coordinator
              </li>
              <li className="flex gap-2">
                <span className="text-accent">★</span> Halal-forward prep
              </li>
              <li className="flex gap-2">
                <span className="text-accent">★</span> Plano-based kitchen
              </li>
            </ul>
          </div>
          <CateringQuoteForm />
        </div>
      </section>
    </>
  );
}
