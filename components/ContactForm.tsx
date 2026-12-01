"use client";
import { useState } from "react";
import { site, whatsappLink } from "@/lib/site";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", business: "", need: "Business website", budget: "", details: "" });
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });

  const message = `Hi ${site.name}, I'm ${form.name || "[name]"}${form.business ? ` from ${form.business}` : ""}.
I need: ${form.need}${form.budget ? ` (budget: ${form.budget})` : ""}.
${form.details}`;

  const field = "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200";

  return (
    <form className="grid gap-4" onSubmit={(e) => { e.preventDefault(); window.open(whatsappLink(message), "_blank"); }}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-medium">Your name
          <input required className={field} value={form.name} onChange={set("name")} placeholder="Priya Sharma" />
        </label>
        <label className="grid gap-1.5 text-sm font-medium">Business name
          <input className={field} value={form.business} onChange={set("business")} placeholder="Sharma Bakery" />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-medium">What do you need?
          <select className={field} value={form.need} onChange={set("need")}>
            <option>Landing page</option>
            <option>Business website</option>
            <option>Custom web app</option>
            <option>Fix or redesign my current site</option>
            <option>Not sure yet</option>
          </select>
        </label>
        <label className="grid gap-1.5 text-sm font-medium">Budget (optional)
          <input className={field} value={form.budget} onChange={set("budget")} placeholder="₹15,000 / $200" />
        </label>
      </div>
      <label className="grid gap-1.5 text-sm font-medium">Project details
        <textarea rows={4} className={field} value={form.details} onChange={set("details")} placeholder="Tell me about your business and what the site should do." />
      </label>
      <div className="flex flex-wrap gap-3">
        <button className="rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700">
          Send on WhatsApp
        </button>
        <a
          href={`mailto:${site.email}?subject=${encodeURIComponent("Website project: " + form.need)}&body=${encodeURIComponent(message)}`}
          className="rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold hover:bg-slate-50"
        >
          Send by email
        </a>
      </div>
    </form>
  );
}
