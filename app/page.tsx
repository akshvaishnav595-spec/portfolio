import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import { site, whatsappLink } from "@/lib/site";

const packages = [
  {
    name: "Starter",
    inr: "₹8,000",
    usd: "$100",
    time: "3 to 5 days",
    for: "A single page that turns visitors into calls and enquiries.",
    features: ["1-page landing site", "Mobile friendly and fast", "WhatsApp, call and map buttons", "Contact form", "Basic SEO setup", "Free hosting setup"],
  },
  {
    name: "Business",
    inr: "₹20,000",
    usd: "$250",
    time: "7 to 10 days",
    for: "A complete site for a shop, clinic, restaurant or service business.",
    features: ["Up to 6 pages", "Menu, services or gallery section", "Booking or enquiry form", "Google Maps and reviews", "SEO and Google Business tips", "1 month of free changes"],
    popular: true,
  },
  {
    name: "Custom App",
    inr: "₹50,000+",
    usd: "$600+",
    time: "2 to 4 weeks",
    for: "Dashboards, logins, bookings, payments and admin panels.",
    features: ["User login and roles", "Database and admin panel", "Payments (Razorpay / Stripe)", "Email notifications", "API integrations", "Deployment and handover"],
  },
];

const work = [
  {
    href: "/work/restaurant",
    title: "Tandoor & Tales",
    tag: "Restaurant website",
    blurb: "Menu with categories, table booking over WhatsApp, opening hours and location.",
    grad: "from-amber-500 via-orange-600 to-red-700",
  },
  {
    href: "/work/clinic",
    title: "Sunrise Family Clinic",
    tag: "Healthcare website",
    blurb: "Doctors, services, timings and an appointment request form patients can use in a minute.",
    grad: "from-sky-500 via-cyan-600 to-teal-600",
  },
  {
    href: "/work/saas",
    title: "InvoiceKite",
    tag: "SaaS landing page",
    blurb: "Conversion-focused product page with features, monthly/yearly pricing and FAQ.",
    grad: "from-violet-600 via-indigo-600 to-blue-600",
  },
];

const steps = [
  ["Free call", "We talk for 15 minutes about your business, goals and budget."],
  ["Clear quote", "You get a fixed price, timeline and list of pages. No surprises."],
  ["Build and preview", "You see a live preview link while I build and can ask for changes."],
  ["Launch and support", "I put it live on your domain and help you with updates after launch."],
];

const faqs = [
  ["Do I need to buy hosting?", "Usually no. Most sites run on free or very cheap hosting. You only pay for your domain name (about ₹800 to ₹1,200 a year)."],
  ["Can I update the site myself?", "Yes. I can add a simple admin panel or a content editor so you can change text, prices and photos."],
  ["How do payments work?", "50% to start and 50% before launch. On Fiverr or Upwork, the platform holds the payment safely."],
  ["Do you work with clients outside India?", "Yes. I work in English, overlap with UK/EU evenings and US mornings, and accept payment through Fiverr, Upwork or bank transfer."],
];

export default function Home() {
  return (
    <main>
      {/* Nav */}
      <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/80 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <a href="#" className="text-lg font-bold tracking-tight">{site.name}<span className="text-indigo-600">.</span></a>
          <div className="hidden gap-7 text-sm font-medium text-slate-600 md:flex">
            <a href="#services" className="hover:text-slate-900">Services</a>
            <a href="#work" className="hover:text-slate-900">Work</a>
            <a href="#process" className="hover:text-slate-900">Process</a>
            <a href="#faq" className="hover:text-slate-900">FAQ</a>
          </div>
          <a href="#contact" className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700">Get a quote</a>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_#e0e7ff,_transparent_60%)]" />
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 md:grid-cols-[1.2fr_1fr] md:py-28">
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white px-3 py-1 text-xs font-semibold text-indigo-700">
              <span className="h-2 w-2 rounded-full bg-emerald-500" /> Taking new projects this month
            </p>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
              Websites that bring your business <span className="text-indigo-600">more customers.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-slate-600">
              I&apos;m {site.fullName}, a {site.role.toLowerCase()}. I build fast, mobile-friendly websites and web apps for
              restaurants, clinics, shops, startups and service businesses, from a one-page site to a full custom app.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#work" className="rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700">See my work</a>
              <a href={whatsappLink(`Hi ${site.name}, I'd like a website for my business.`)} target="_blank" className="rounded-lg border border-slate-300 bg-white px-6 py-3 font-semibold hover:bg-slate-50">Chat on WhatsApp</a>
            </div>
            <p className="mt-6 text-sm text-slate-500">{site.location}</p>
          </div>
          <div className="relative">
            <div className="rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl shadow-indigo-100">
              <div className="flex gap-1.5 px-2 py-2"><span className="h-3 w-3 rounded-full bg-red-400" /><span className="h-3 w-3 rounded-full bg-amber-400" /><span className="h-3 w-3 rounded-full bg-emerald-400" /></div>
              <pre className="overflow-hidden rounded-xl bg-slate-950 p-5 text-xs leading-relaxed text-slate-300 sm:text-sm"><code>{`const project = {
  client: "your business",
  stack: ["Next.js", "React",
          "Tailwind", "Supabase"],
  speed: "⚡ 95+ Lighthouse",
  mobile: true,
  delivered: "on time",
};`}</code></pre>
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-8 text-center md:grid-cols-4">
          {[["Fixed price", "Agreed before we start"], ["Fast delivery", "Starter sites in under a week"], ["Mobile first", "Looks great on every phone"], ["After-launch help", "Changes and support included"]].map(([t, d]) => (
            <div key={t}><p className="font-bold">{t}</p><p className="text-sm text-slate-500">{d}</p></div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="services" className="mx-auto max-w-6xl px-4 py-24">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Simple packages, clear prices</h2>
        <p className="mt-3 max-w-2xl text-slate-600">Pick a starting point. Every project gets a fixed quote after a quick call.</p>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {packages.map((p) => (
            <div key={p.name} className={`relative flex flex-col rounded-2xl border p-7 ${p.popular ? "border-indigo-600 shadow-xl shadow-indigo-100" : "border-slate-200"}`}>
              {p.popular && <span className="absolute -top-3 left-7 rounded-full bg-indigo-600 px-3 py-1 text-xs font-semibold text-white">Most popular</span>}
              <h3 className="text-lg font-semibold">{p.name}</h3>
              <p className="mt-1 text-sm text-slate-500">{p.for}</p>
              <p className="mt-5 text-4xl font-extrabold">{p.inr}</p>
              <p className="text-sm text-slate-500">or {p.usd} · {p.time}</p>
              <ul className="mt-6 grid gap-2.5 text-sm">
                {p.features.map((f) => <li key={f} className="flex gap-2"><span className="text-indigo-600">✓</span>{f}</li>)}
              </ul>
              <a href="#contact" className={`mt-8 rounded-lg px-4 py-2.5 text-center text-sm font-semibold ${p.popular ? "bg-indigo-600 text-white hover:bg-indigo-700" : "border border-slate-300 hover:bg-slate-50"}`}>Start with {p.name}</a>
            </div>
          ))}
        </div>
      </section>

      {/* Work */}
      <section id="work" className="bg-slate-950 py-24 text-white">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Recent work</h2>
          <p className="mt-3 max-w-2xl text-slate-400">Live demo sites for different industries. Click any one to explore it like a real customer would.</p>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {work.map((w) => (
              <Link key={w.href} href={w.href} className="group overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition hover:-translate-y-1 hover:border-white/30">
                <div className={`flex h-44 items-end bg-gradient-to-br ${w.grad} p-5`}>
                  <span className="text-2xl font-bold drop-shadow">{w.title}</span>
                </div>
                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-indigo-300">{w.tag}</p>
                  <p className="mt-2 text-sm text-slate-300">{w.blurb}</p>
                  <p className="mt-4 text-sm font-semibold group-hover:underline">View live demo →</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="mx-auto max-w-6xl px-4 py-24">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">How we&apos;ll work together</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-4">
          {steps.map(([t, d], i) => (
            <div key={t} className="rounded-2xl border border-slate-200 p-6">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700">{i + 1}</span>
              <h3 className="mt-4 font-semibold">{t}</h3>
              <p className="mt-1 text-sm text-slate-600">{d}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 rounded-2xl bg-slate-50 p-6 text-sm text-slate-600">
          <span className="font-semibold text-slate-900">Tech I use: </span>
          Next.js, React, TypeScript, Tailwind CSS, Node.js, Supabase / PostgreSQL, Razorpay & Stripe, Vercel.
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-t border-slate-200 bg-slate-50 py-24">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Questions</h2>
          <div className="mt-10 divide-y divide-slate-200">
            {faqs.map(([q, a]) => (
              <details key={q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between font-semibold">
                  {q}<span className="text-slate-400 transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-slate-600">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto grid max-w-6xl gap-12 px-4 py-24 md:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Let&apos;s build your website</h2>
          <p className="mt-3 text-slate-600">Tell me a little about your project. I reply within 24 hours with ideas and a quote.</p>
          <div className="mt-8 grid gap-3 text-sm">
            <a className="hover:text-indigo-600" href={`mailto:${site.email}`}>✉️ {site.email}</a>
            <a className="hover:text-indigo-600" href={whatsappLink("Hi!")} target="_blank">💬 WhatsApp</a>
            <a className="hover:text-indigo-600" href={site.fiverr} target="_blank">🟢 Hire me on Fiverr</a>
            {site.upwork && <a className="hover:text-indigo-600" href={site.upwork} target="_blank">🔵 Hire me on Upwork</a>}
            {site.linkedin && <a className="hover:text-indigo-600" href={site.linkedin} target="_blank">in LinkedIn</a>}
            {site.github && <a className="hover:text-indigo-600" href={site.github} target="_blank">⌨️ GitHub</a>}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 p-6 shadow-sm sm:p-8"><ContactForm /></div>
      </section>

      <footer className="border-t border-slate-200 py-8 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} {site.fullName}. Built with Next.js and Tailwind CSS.
      </footer>
    </main>
  );
}
