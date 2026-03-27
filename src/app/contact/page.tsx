import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { CONTACT, MAP_EMBED_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact",
  description: "Hours, location, and direct lines to Jimmy's Burger & Grill in Plano.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
      <h1 className="font-display text-4xl font-extrabold text-ink sm:text-5xl">
        Contact
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">
        Stop by the grill, call the catering line, or drop a note — we respond
        fast during service hours.
      </p>

      <div className="mt-12 grid gap-12 lg:grid-cols-2">
        <div className="space-y-8">
          <div className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-black/5">
            <h2 className="font-display text-lg font-bold text-ink">Location</h2>
            <p className="mt-2 text-muted">
              {CONTACT.addressLine1}
              <br />
              {CONTACT.cityStateZip}
            </p>
          </div>
          <div className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-black/5">
            <h2 className="font-display text-lg font-bold text-ink">Phone</h2>
            <a
              href={CONTACT.phoneHref}
              className="mt-2 inline-block text-lg font-bold text-brand hover:underline"
            >
              {CONTACT.phone}
            </a>
          </div>
          <div className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-black/5">
            <h2 className="font-display text-lg font-bold text-ink">Hours</h2>
            <p className="mt-2 text-muted">{CONTACT.hours.weekdays}</p>
            <p className="text-muted">{CONTACT.hours.weekend}</p>
          </div>
          <div className="overflow-hidden rounded-2xl ring-1 ring-black/10 shadow-lg">
            <iframe
              title="Map — Jimmy's Burger & Grill"
              src={MAP_EMBED_URL}
              className="h-64 w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
        <ContactForm />
      </div>
    </div>
  );
}
