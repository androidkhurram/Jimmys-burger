"use client";

import { useState } from "react";

const initial = {
  name: "",
  phone: "",
  email: "",
  eventType: "",
  guests: "",
  eventDate: "",
  message: "",
};

export function CateringQuoteForm() {
  const [form, setForm] = useState(initial);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-accent/30 bg-white p-8 text-center shadow-md ring-1 ring-black/5">
        <p className="font-display text-xl font-bold text-ink">
          Thanks — we&apos;ll be in touch shortly.
        </p>
        <p className="mt-2 text-muted">
          This demo form doesn&apos;t send email yet. Connect Formspree, Resend,
          or your CRM to go live.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setForm(initial);
          }}
          className="mt-6 text-sm font-bold text-brand hover:underline"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-5 rounded-2xl border border-black/5 bg-white p-6 shadow-lg ring-1 ring-black/5 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-ink">
          Name
          <input
            required
            name="name"
            autoComplete="name"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            className="rounded-xl border border-black/15 bg-cream px-4 py-3 text-base font-normal text-ink outline-none ring-brand/0 transition focus:border-brand focus:ring-4 focus:ring-brand/15"
          />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-ink">
          Phone
          <input
            required
            name="phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
            className="rounded-xl border border-black/15 bg-cream px-4 py-3 text-base font-normal outline-none focus:border-brand focus:ring-4 focus:ring-brand/15"
          />
        </label>
      </div>
      <label className="grid gap-2 text-sm font-semibold text-ink">
        Email
        <input
          required
          name="email"
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
          className="rounded-xl border border-black/15 bg-cream px-4 py-3 text-base font-normal outline-none focus:border-brand focus:ring-4 focus:ring-brand/15"
        />
      </label>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-ink">
          Event type
          <select
            required
            name="eventType"
            value={form.eventType}
            onChange={(e) =>
              setForm((f) => ({ ...f, eventType: e.target.value }))
            }
            className="rounded-xl border border-black/15 bg-cream px-4 py-3 text-base font-normal outline-none focus:border-brand focus:ring-4 focus:ring-brand/15"
          >
            <option value="">Select…</option>
            <option>Pakistani wedding</option>
            <option>Indian / cultural event</option>
            <option>Birthday / private party</option>
            <option>Corporate</option>
            <option>Other</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm font-semibold text-ink">
          Number of guests
          <input
            required
            name="guests"
            inputMode="numeric"
            placeholder="Approx."
            value={form.guests}
            onChange={(e) => setForm((f) => ({ ...f, guests: e.target.value }))}
            className="rounded-xl border border-black/15 bg-cream px-4 py-3 text-base font-normal outline-none focus:border-brand focus:ring-4 focus:ring-brand/15"
          />
        </label>
      </div>
      <label className="grid gap-2 text-sm font-semibold text-ink">
        Event date
        <input
          required
          name="eventDate"
          type="date"
          value={form.eventDate}
          onChange={(e) => setForm((f) => ({ ...f, eventDate: e.target.value }))}
          className="rounded-xl border border-black/15 bg-cream px-4 py-3 text-base font-normal outline-none focus:border-brand focus:ring-4 focus:ring-brand/15"
        />
      </label>
      <label className="grid gap-2 text-sm font-semibold text-ink">
        Message
        <textarea
          name="message"
          rows={4}
          value={form.message}
          onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
          placeholder="Venue, dietary needs, menu ideas…"
          className="resize-y rounded-xl border border-black/15 bg-cream px-4 py-3 text-base font-normal outline-none focus:border-brand focus:ring-4 focus:ring-brand/15"
        />
      </label>
      <button
        type="submit"
        className="rounded-xl bg-brand px-6 py-4 text-base font-bold text-white shadow-md transition hover:bg-brand/90"
      >
        Request Quote
      </button>
    </form>
  );
}
