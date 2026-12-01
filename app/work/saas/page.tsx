import type { Metadata } from "next";
import DemoBanner from "@/components/DemoBanner";
import Pricing from "./Pricing";

export const metadata: Metadata = { title: "InvoiceKite | SaaS landing page demo" };

const features = [
  ["⚡", "Invoices in 30 seconds", "Pick a client, add items, send. Tax and totals are calculated for you."],
  ["🔁", "Recurring billing", "Set monthly retainers once and InvoiceKite sends them on time, every time."],
  ["🔔", "Automatic reminders", "Polite follow-ups go out before and after due dates, so you never chase."],
  ["💳", "Get paid online", "Clients pay by UPI, card or bank transfer straight from the invoice."],
  ["📊", "Cash-flow dashboard", "See what's paid, pending and overdue at a glance."],
  ["🔒", "Bank-grade security", "Encrypted data, two-factor login and daily backups."],
];

const faqs = [
  ["Is there really a free plan?", "Yes. Send up to 5 invoices a month for free, forever. No card needed."],
  ["Can I use my own logo and colours?", "Yes. Every plan lets you brand invoices with your logo, colours and payment terms."],
  ["Does it support GST and VAT?", "Yes. Add multiple tax rates per line item and InvoiceKite shows the breakdown on the invoice."],
  ["Can I cancel anytime?", "Yes. Cancel from settings in one click. You keep access until the end of your billing period."],
];

export default function Saas() {
  return (
    <div className="min-h-screen bg-white text-slate-800">
      <DemoBanner />
      <header className="sticky top-0 z-20 border-b border-slate-100 bg-white/80 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <span className="flex items-center gap-2 text-lg font-bold"><span className="flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br from-violet-500 to-indigo-600 text-sm text-white">◆</span>InvoiceKite</span>
          <div className="hidden gap-8 text-sm text-slate-600 md:flex">
            <a href="#features" className="hover:text-slate-900">Features</a>
            <a href="#pricing" className="hover:text-slate-900">Pricing</a>
            <a href="#faq" className="hover:text-slate-900">FAQ</a>
          </div>
          <div className="flex gap-2 text-sm">
            <a href="#" className="hidden rounded-lg px-3 py-2 font-medium hover:bg-slate-100 sm:block">Log in</a>
            <a href="#pricing" className="rounded-lg bg-slate-900 px-4 py-2 font-semibold text-white hover:bg-slate-700">Start free</a>
          </div>
        </nav>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_rgba(139,92,246,0.18),_transparent_60%)]" />
        <div className="mx-auto max-w-4xl px-4 pb-10 pt-24 text-center">
          <p className="inline-flex rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700">New: UPI payment links on every invoice →</p>
          <h1 className="mt-6 text-5xl font-extrabold tracking-tight text-slate-900 sm:text-6xl">Send invoices. <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">Get paid faster.</span></h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">InvoiceKite helps freelancers and small businesses create professional invoices, automate reminders and collect payments online.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a href="#pricing" className="rounded-lg bg-violet-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-violet-200 hover:bg-violet-700">Start free, no card needed</a>
            <a href="#features" className="rounded-lg border border-slate-300 px-6 py-3.5 font-semibold hover:bg-slate-50">See how it works</a>
          </div>
        </div>
        <div className="mx-auto max-w-5xl px-4 pb-20">
          <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-2xl shadow-violet-100">
            <div className="grid gap-4 rounded-xl bg-slate-50 p-5 md:grid-cols-[180px_1fr]">
              <aside className="hidden space-y-2 text-sm md:block">
                {["Dashboard", "Invoices", "Clients", "Payments", "Reports"].map((x, i) => (
                  <div key={x} className={`rounded-lg px-3 py-2 ${i === 0 ? "bg-white font-semibold shadow-sm" : "text-slate-500"}`}>{x}</div>
                ))}
              </aside>
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-3">
                  {[["Paid this month", "$12,480", "text-emerald-600"], ["Pending", "$3,210", "text-amber-600"], ["Overdue", "$640", "text-red-600"]].map(([l, v, c]) => (
                    <div key={l} className="rounded-lg bg-white p-4 shadow-sm"><p className="text-xs text-slate-500">{l}</p><p className={`mt-1 text-xl font-bold ${c}`}>{v}</p></div>
                  ))}
                </div>
                <div className="flex h-32 items-end gap-2 rounded-lg bg-white p-4 shadow-sm">
                  {[40, 65, 45, 80, 60, 90, 75, 100, 85, 70, 95, 88].map((h, i) => (
                    <div key={i} className="flex-1 rounded-t bg-gradient-to-t from-violet-500 to-indigo-400" style={{ height: `${h}%` }} />
                  ))}
                </div>
                <div className="rounded-lg bg-white text-sm shadow-sm">
                  {[["INV-1042", "Acme Studio", "$1,200", "Paid"], ["INV-1043", "Blue Leaf Cafe", "$340", "Pending"], ["INV-1044", "Northwind Co.", "$2,050", "Paid"]].map(([n, c, a, s]) => (
                    <div key={n} className="flex justify-between border-b border-slate-100 px-4 py-2.5 last:border-0">
                      <span className="text-slate-500">{n}</span><span className="hidden sm:block">{c}</span><span className="font-semibold">{a}</span>
                      <span className={`rounded-full px-2 text-xs leading-5 ${s === "Paid" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>{s}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <p className="mt-10 text-center text-sm text-slate-500">Trusted by 8,000+ freelancers and small teams</p>
        </div>
      </section>

      <section id="features" className="bg-slate-50 py-24">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Everything you need to get paid</h2>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(([i, t, d]) => (
              <div key={t} className="rounded-2xl bg-white p-7 shadow-sm"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-xl">{i}</span><h3 className="mt-4 font-semibold text-slate-900">{t}</h3><p className="mt-2 text-sm text-slate-600">{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="mx-auto max-w-6xl px-4 py-24">
        <h2 className="text-center text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Simple pricing</h2>
        <p className="mb-10 mt-3 text-center text-slate-600">Start free. Upgrade when you grow.</p>
        <Pricing />
      </section>

      <section id="faq" className="border-t border-slate-100 bg-slate-50 py-24">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-3xl font-bold text-slate-900">Frequently asked questions</h2>
          <div className="mt-10 divide-y divide-slate-200">
            {faqs.map(([q, a]) => (
              <details key={q} className="group py-5">
                <summary className="flex cursor-pointer list-none justify-between font-semibold text-slate-900">{q}<span className="text-slate-400 transition group-open:rotate-45">+</span></summary>
                <p className="mt-3 text-slate-600">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-r from-violet-600 to-indigo-600 py-20 text-center text-white">
        <h2 className="text-3xl font-bold sm:text-4xl">Stop chasing payments.</h2>
        <p className="mt-3 text-violet-100">Join thousands of businesses getting paid 2x faster.</p>
        <a href="#pricing" className="mt-8 inline-block rounded-lg bg-white px-7 py-3.5 font-semibold text-violet-700 hover:bg-violet-50">Create your first invoice</a>
      </section>
      <footer className="py-8 text-center text-sm text-slate-500">© InvoiceKite (demo product)</footer>
    </div>
  );
}
