"use client";

import { useState } from "react";

const initial = { name: "", email: "", message: "" };

export function ContactForm() {
  const [form, setForm] = useState(initial);
  const [done, setDone] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setDone(true);
  }

  if (done) {
    return (
      <div className="rounded-2xl bg-white p-8 text-center shadow-md ring-1 ring-black/5">
        <p className="font-display text-lg font-bold text-ink">
          Message received (demo).
        </p>
        <p className="mt-2 text-sm text-muted">
          Wire this form to your inbox or support tool when you&apos;re ready to
          launch.
        </p>
        <button
          type="button"
          onClick={() => {
            setDone(false);
            setForm(initial);
          }}
          className="mt-6 text-sm font-bold text-brand hover:underline"
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-4 rounded-2xl bg-white p-6 shadow-md ring-1 ring-black/5 sm:p-8"
    >
      <label className="grid gap-2 text-sm font-semibold">
        Name
        <input
          required
          value={form.name}
          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          className="rounded-xl border border-black/15 bg-cream px-4 py-3 outline-none focus:border-brand focus:ring-4 focus:ring-brand/15"
        />
      </label>
      <label className="grid gap-2 text-sm font-semibold">
        Email
        <input
          required
          type="email"
          value={form.email}
          onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
          className="rounded-xl border border-black/15 bg-cream px-4 py-3 outline-none focus:border-brand focus:ring-4 focus:ring-brand/15"
        />
      </label>
      <label className="grid gap-2 text-sm font-semibold">
        Message
        <textarea
          required
          rows={4}
          value={form.message}
          onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
          className="resize-y rounded-xl border border-black/15 bg-cream px-4 py-3 outline-none focus:border-brand focus:ring-4 focus:ring-brand/15"
        />
      </label>
      <button
        type="submit"
        className="rounded-xl bg-brand py-3 text-sm font-bold text-white hover:bg-brand/90"
      >
        Send message
      </button>
    </form>
  );
}
