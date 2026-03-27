"use client";

import Image from "next/image";
import { useState } from "react";
import { DOORDASH_URL } from "@/lib/constants";
import { MENU_CATEGORIES, MENU_ITEMS, type MenuCategory } from "@/data/menu";

export function MenuCategoryTabs() {
  const [active, setActive] = useState<MenuCategory>("burgers");

  function scrollTo(cat: MenuCategory) {
    setActive(cat);
    document.getElementById(`section-${cat}`)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  return (
    <div className="md:pb-24">
      <div className="sticky top-[57px] z-30 -mx-4 border-b border-black/5 bg-cream/95 px-4 py-3 backdrop-blur-sm sm:-mx-6 sm:px-6">
        <div
          className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          role="tablist"
          aria-label="Menu categories"
        >
          {MENU_CATEGORIES.map((cat) => {
            const selected = cat.id === active;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => scrollTo(cat.id)}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-bold transition ${
                  selected
                    ? "bg-brand text-white shadow-md"
                    : "bg-white text-ink ring-1 ring-black/10 hover:ring-brand/40"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 space-y-16">
        {MENU_CATEGORIES.map((cat) => (
          <section
            key={cat.id}
            id={`section-${cat.id}`}
            className="scroll-mt-36 md:scroll-mt-32"
          >
            <h2 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
              {cat.label}
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {MENU_ITEMS.filter((i) => i.category === cat.id).map((item) => (
                <article
                  key={item.id}
                  className="flex overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-black/5"
                >
                  <div className="relative w-28 shrink-0 sm:w-36">
                    {item.image ? (
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 112px, 144px"
                      />
                    ) : (
                      <div className="flex h-full min-h-[112px] items-center justify-center bg-cream font-display text-2xl font-bold text-brand/35 sm:min-h-[120px]">
                        {item.name.slice(0, 1)}
                      </div>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-lg font-bold text-ink">
                        {item.name}
                      </h3>
                      {item.price ? (
                        <span className="shrink-0 text-sm font-bold text-brand">
                          {item.price}
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                    {item.featured ? (
                      <p className="mt-3 text-xs font-bold uppercase tracking-wide text-accent">
                        Top pick
                      </p>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="fixed bottom-0 left-0 right-0 z-30 hidden border-t border-black/10 bg-white/95 px-4 py-3 backdrop-blur-md md:block">
        <div className="mx-auto flex max-w-6xl flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
          <p className="text-center text-sm text-muted sm:text-left">
            Hungry now? Tap Order Online — pickup & delivery available.
          </p>
          <a
            href={DOORDASH_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 rounded-xl bg-brand px-6 py-3 text-center text-sm font-bold text-white shadow-md transition hover:bg-brand/90"
          >
            Order Online
          </a>
        </div>
      </div>
    </div>
  );
}
