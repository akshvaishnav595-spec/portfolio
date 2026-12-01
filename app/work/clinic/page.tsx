import type { Metadata } from "next";
import DemoBanner from "@/components/DemoBanner";
import Appointment from "./Appointment";

export const metadata: Metadata = { title: "Sunrise Family Clinic | Healthcare demo" };

const services = [
  ["🩺", "General Medicine", "Fever, infections, BP, diabetes and routine check-ups."],
  ["👶", "Child Care", "Vaccinations, growth tracking and newborn care."],
  ["🦷", "Dental Care", "Cleaning, fillings, root canal and braces."],
  ["🧴", "Skin & Hair", "Acne, allergies, hair fall and skin treatments."],
  ["🧪", "Lab Tests", "Blood tests with reports on WhatsApp the same day."],
  ["🏠", "Home Visits", "Doctor visits for elderly and bed-ridden patients."],
];

const doctors = [
  ["Dr. Meera Iyer", "MBBS, MD · General Physician", "18 yrs", "from-teal-400 to-cyan-500"],
  ["Dr. Arjun Rao", "MBBS, DCH · Paediatrician", "12 yrs", "from-sky-400 to-blue-500"],
  ["Dr. Kavya Nair", "BDS, MDS · Dentist", "9 yrs", "from-emerald-400 to-teal-500"],
  ["Dr. Sameer Khan", "MBBS, MD · Dermatologist", "11 yrs", "from-cyan-400 to-sky-600"],
];

export default function Clinic() {
  return (
    <div className="min-h-screen bg-white text-slate-800">
      <DemoBanner />
      <div className="bg-teal-700 text-teal-50">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-4 py-2 text-xs sm:text-sm">
          <span>📞 +91 00000 00000</span><span>Mon to Sat 9 AM to 9 PM · Sun 10 AM to 1 PM</span>
        </div>
      </div>
      <header className="sticky top-0 z-20 border-b border-slate-100 bg-white/90 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <span className="flex items-center gap-2 text-xl font-bold text-teal-700"><span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-600 text-white">+</span>Sunrise Clinic</span>
          <div className="hidden gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#services" className="hover:text-teal-700">Services</a>
            <a href="#doctors" className="hover:text-teal-700">Doctors</a>
            <a href="#appointment" className="hover:text-teal-700">Contact</a>
          </div>
          <a href="#appointment" className="rounded-lg bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700">Book appointment</a>
        </nav>
      </header>

      <section className="bg-gradient-to-b from-teal-50 to-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 md:grid-cols-2">
          <div>
            <p className="inline-block rounded-full bg-teal-100 px-3 py-1 text-xs font-semibold text-teal-800">Trusted by 25,000+ families</p>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl">Caring for your whole family, under one roof.</h1>
            <p className="mt-5 text-lg text-slate-600">Experienced doctors, short waiting times and same-day lab reports. Book your visit online in under a minute.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#appointment" className="rounded-lg bg-teal-600 px-6 py-3 font-semibold text-white shadow-lg shadow-teal-200 hover:bg-teal-700">Book an appointment</a>
              <a href="#services" className="rounded-lg border border-slate-300 bg-white px-6 py-3 font-semibold hover:bg-slate-50">Our services</a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[["4.9★", "Google rating"], ["15 min", "Average wait"], ["12+", "Specialists"], ["Same day", "Lab reports"]].map(([n, l]) => (
              <div key={l} className="rounded-2xl border border-teal-100 bg-white p-6 shadow-sm">
                <p className="text-3xl font-extrabold text-teal-700">{n}</p><p className="mt-1 text-sm text-slate-500">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-3xl font-bold text-slate-900">Our services</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(([i, t, d]) => (
            <div key={t} className="rounded-2xl border border-slate-200 p-6 transition hover:border-teal-300 hover:shadow-md">
              <span className="text-3xl">{i}</span><h3 className="mt-3 font-semibold text-slate-900">{t}</h3><p className="mt-1 text-sm text-slate-600">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="doctors" className="bg-slate-50 py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-slate-900">Meet our doctors</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {doctors.map(([n, q, y, g]) => (
              <div key={n} className="overflow-hidden rounded-2xl bg-white shadow-sm">
                <div className={`flex h-36 items-center justify-center bg-gradient-to-br ${g} text-4xl font-bold text-white`}>{n.split(" ")[1][0]}{n.split(" ")[2][0]}</div>
                <div className="p-5"><h3 className="font-semibold text-slate-900">{n}</h3><p className="text-sm text-slate-500">{q}</p><p className="mt-2 text-xs font-semibold text-teal-700">{y} experience</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-3xl font-bold text-slate-900">What patients say</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[["The doctors actually listen. My son's check-up was quick and he wasn't scared at all.", "Neha, parent"], ["Booked online at night and was seen at 10 AM the next morning. Reports came on WhatsApp.", "Rohit, patient"], ["Very clean clinic and polite staff. Best dental experience I've had.", "Fatima, patient"]].map(([q, n]) => (
            <figure key={n} className="rounded-2xl border border-slate-200 p-6"><p className="text-amber-500">★★★★★</p><blockquote className="mt-3 text-slate-700">&ldquo;{q}&rdquo;</blockquote><figcaption className="mt-4 text-sm font-semibold text-slate-500">{n}</figcaption></figure>
          ))}
        </div>
      </section>

      <section id="appointment" className="bg-teal-700 py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-2">
          <div className="text-teal-50">
            <h2 className="text-3xl font-bold text-white">Book your visit</h2>
            <p className="mt-3 text-teal-100">Pick a doctor and a time that suits you. We&apos;ll call to confirm.</p>
            <dl className="mt-8 grid gap-5 text-sm">
              <div><dt className="font-semibold text-white">Address</dt><dd>2nd Floor, Green Plaza, Main Road, Your City</dd></div>
              <div><dt className="font-semibold text-white">Timings</dt><dd>Mon to Sat 9 AM to 9 PM · Sunday 10 AM to 1 PM</dd></div>
              <div><dt className="font-semibold text-white">Phone</dt><dd>+91 00000 00000</dd></div>
            </dl>
          </div>
          <div className="rounded-2xl bg-white p-8 shadow-xl"><Appointment /></div>
        </div>
      </section>

      <footer className="py-8 text-center text-sm text-slate-500">© Sunrise Family Clinic (demo). For information only, not medical advice.</footer>
    </div>
  );
}
