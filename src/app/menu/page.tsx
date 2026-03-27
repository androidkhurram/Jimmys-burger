import type { Metadata } from "next";
import { MenuCategoryTabs } from "@/components/MenuCategoryTabs";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Burgers, wings, sides, drinks, and Pakistani / Indian favorites — built for dine-in, pickup, and delivery.",
};

export default function MenuPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="max-w-3xl">
        <p className="text-sm font-bold uppercase tracking-wider text-brand">
          The menu
        </p>
        <h1 className="mt-2 font-display text-4xl font-extrabold text-ink sm:text-5xl">
          Flame, flavor & fam favorites
        </h1>
        <p className="mt-4 text-lg text-muted">
          Toggle categories to jump ahead — each section is loaded with photos on
          our top sellers.
        </p>
      </div>

      <div className="mt-12">
        <MenuCategoryTabs />
      </div>
    </div>
  );
}
