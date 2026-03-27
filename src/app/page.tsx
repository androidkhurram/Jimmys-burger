import Image from "next/image";
import { ButtonLink } from "@/components/ButtonLink";
import { MenuCard } from "@/components/MenuCard";
import { HeroVideoBackdrop } from "@/components/HeroVideoBackdrop";
import { DOORDASH_URL, CONTACT, MAP_EMBED_URL, HERO_VIDEO_MP4 } from "@/lib/constants";
import { images } from "@/lib/images";
import { MENU_ITEMS, FEATURED_HOME_IDS } from "@/data/menu";
import { TESTIMONIALS } from "@/data/testimonials";

const desiImages = [
  {
    src: images.biryani,
    alt: "Chicken biryani with raita",
    label: "Biryani",
  },
  {
    src: images.karahi,
    alt: "Chicken karahi in a bowl",
    label: "Karahi",
  },
  {
    src: images.naan,
    alt: "Fresh flatbread and curries",
    label: "Naan",
  },
];

export default function HomePage() {
  const featured = FEATURED_HOME_IDS.map((id) =>
    MENU_ITEMS.find((item) => item.id === id),
  ).filter(Boolean) as typeof MENU_ITEMS;

  return (
    <>
      <section className="relative flex min-h-[85vh] items-center justify-center overflow-hidden px-4 py-24 sm:px-6 sm:py-32">
        <HeroVideoBackdrop posterSrc={images.hero} videoSrc={HERO_VIDEO_MP4} />
        <div
          className="absolute inset-0 z-[1] bg-gradient-to-t from-black/92 via-black/62 to-black/38"
          aria-hidden
        />
        <div className="relative z-[2] mx-auto max-w-4xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-accent">
            Burgers • Desi • Catering
          </p>
          <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
            Plano&apos;s Favorite Burgers — Plus Authentic Pakistani Catering
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-white/90 sm:text-xl">
            Fresh burgers, flavorful desi dishes, and catering for weddings &
            events.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <ButtonLink href={DOORDASH_URL} external className="min-w-[200px]">
              Order Online
            </ButtonLink>
            <ButtonLink
              href="/menu"
              variant="secondary"
              className="min-w-[200px] border-white bg-white/95 text-brand hover:bg-white"
            >
              View Menu
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="text-center">
          <h2 className="font-display text-3xl font-extrabold text-ink sm:text-4xl">
            Customer favorites
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-muted">
            A taste of our grill — smash burgers, wings, and plates that keep
            Plano coming back.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((item) => (
            <MenuCard
              key={item.id}
              name={item.name}
              description={item.description}
              image={item.image}
              price={item.price}
            />
          ))}
        </div>
      </section>

      <section className="border-y border-accent/20 bg-gradient-to-b from-accent/10 to-cream py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-extrabold text-ink sm:text-4xl">
              Authentic Pakistani & Indian Cuisine
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Our kitchen honors classic recipes with quality ingredients —
              slow-layered spices, whole cuts of meat, and fresh breads from the
              tandoor. Whether it&apos;s a weeknight karahi or a celebration
              biryani, we cook with the same care as we do at home.
            </p>
            <ButtonLink href="/menu" className="mt-8">
              Explore Full Menu
            </ButtonLink>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:gap-5">
            {desiImages.map((img, i) => (
              <div
                key={img.alt}
                className={`relative aspect-square overflow-hidden rounded-2xl shadow-lg ring-1 ring-black/5 ${
                  i === 0 ? "col-span-2 aspect-[2/1] sm:aspect-[21/9]" : ""
                }`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <span className="font-display text-lg font-bold text-white">
                    {img.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface-dark py-16 text-white sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-premium">
                Premium catering
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">
                Catering for Weddings, Parties & Corporate Events
              </h2>
              <ul className="mt-8 space-y-4 text-lg text-white/85">
                {[
                  "Pakistani weddings & multi-day celebrations",
                  "Indian cultural events & community gatherings",
                  "Birthday parties & family milestones",
                  "Corporate catering — buffets, box lunches, & executive dinners",
                ].map((line) => (
                  <li key={line} className="flex gap-3">
                    <span className="mt-1 text-accent" aria-hidden>
                      ✓
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
              <ButtonLink
                href="/catering"
                variant="primary"
                className="mt-10 bg-brand hover:bg-brand/90"
              >
                Request Catering Quote
              </ButtonLink>
            </div>
            <div className="relative grid gap-4 sm:grid-cols-2">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl ring-1 ring-white/10 sm:col-span-2 sm:aspect-[16/9]">
                <Image
                  src={images.homeBuffet}
                  alt="Catering buffet trays"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="relative aspect-square overflow-hidden rounded-2xl ring-1 ring-white/10">
                <Image
                  src={images.homeEventSetup}
                  alt="Event table setup"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              </div>
              <div className="relative aspect-square overflow-hidden rounded-2xl ring-1 ring-white/10">
                <Image
                  src={images.homeGuests}
                  alt="Guests at an outdoor gathering"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 className="font-display text-3xl font-extrabold text-ink sm:text-4xl">
              Loved in Plano
            </h2>
            <p className="mt-2 text-muted">
              ⭐ 4.5+ average across delivery platforms (demo placeholder).
            </p>
          </div>
          <a
            href={DOORDASH_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-bold text-brand hover:underline"
          >
            Order & review us →
          </a>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {TESTIMONIALS.map((t) => (
            <blockquote
              key={t.author}
              className="flex flex-col rounded-2xl bg-white p-6 shadow-md ring-1 ring-black/5"
            >
              <p className="text-sm leading-relaxed text-ink">&ldquo;{t.quote}&rdquo;</p>
              <footer className="mt-4 text-xs font-semibold uppercase tracking-wide text-muted">
                {t.author} — {t.context}
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="border-t border-black/5 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-display text-3xl font-extrabold text-ink sm:text-4xl">
            Visit us
          </h2>
          <div className="mt-10 grid gap-10 lg:grid-cols-2">
            <div>
              <p className="font-display text-lg font-bold">{CONTACT.fullAddress}</p>
              <p className="mt-2 text-muted">
                <a href={CONTACT.phoneHref} className="font-semibold text-brand">
                  {CONTACT.phone}
                </a>
              </p>
              <p className="mt-4 text-sm text-muted">{CONTACT.hours.weekdays}</p>
              <p className="text-sm text-muted">{CONTACT.hours.weekend}</p>
            </div>
            <div className="overflow-hidden rounded-2xl ring-1 ring-black/10 shadow-lg">
              <iframe
                title="Map — Jimmy's Burger & Grill"
                src={MAP_EMBED_URL}
                className="h-64 w-full border-0 sm:h-80"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
