"use client";

import { DOORDASH_URL } from "@/lib/constants";

export function StickyOrderButton() {
  return (
    <div className="pointer-events-none fixed bottom-0 left-0 right-0 z-40 pb-[env(safe-area-inset-bottom)] md:hidden">
      <div className="pointer-events-auto mx-auto max-w-md px-4 pb-4">
        <a
          href={DOORDASH_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-brand px-4 py-4 text-center text-base font-bold text-white shadow-lg shadow-brand/30 ring-2 ring-white/30 transition hover:bg-brand/90 active:scale-[0.99]"
        >
          <span aria-hidden>🍔</span>
          Order Now
        </a>
      </div>
    </div>
  );
}
