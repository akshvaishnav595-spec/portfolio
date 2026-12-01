import type { Metadata } from "next";
import DemoBanner from "@/components/DemoBanner";
import Menu from "./Menu";
import Booking from "./Booking";

export const metadata: Metadata = { title: "Tandoor & Tales | Restaurant demo" };

export default function Restaurant() {
  return (
    <div className="min-h-screen bg-stone-950 text-stone-200">
      <DemoBanner />
      <header className="absolute inset-x-0 z-10">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5">
          <span className="font-serif text-2xl font-bold text-amber-400">Tandoor <span className="text-stone-100">&amp; Tales</span></span>
          <div className="hidden gap-8 text-sm md:flex">
            <a href="#menu" className="hover:text-amber-400">Menu</a>
            <a href="#story" className="hover:text-amber-400">Our story</a>
            <a href="#visit" className="hover:text-amber-400">Visit</a>
          </div>
          <a href="#book" className="rounded-full border border-amber-400 px-4 py-2 text-sm font-semibold text-amber-400 hover:bg-amber-400 hover:text-stone-950">Book a table</a>
        </nav>
      </header>

      <section className="relative flex min-h-[640px] items-center overflow-hidden md:min-h-[720px]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,_rgba(245,158,11,0.35),_transparent_50%),radial-gradient(circle_at_20%_80%,_rgba(220,38,38,0.3),_transparent_45%)]" />
        <div className="relative mx-auto w-full max-w-6xl px-4 pb-16 pt-28">
          <p className="text-sm uppercase tracking-[0.3em] text-amber-400">North Indian · Clay oven · Since 2009</p>
          <h1 className="mt-4 max-w-3xl font-serif text-5xl leading-tight text-white sm:text-7xl">Every dish tells a story from the tandoor.</h1>
          <p className="mt-6 max-w-xl text-lg text-stone-300">Slow-cooked dals, charcoal kebabs and breads straight from the clay oven. Dine in, take away, or order online.</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#book" className="rounded-full bg-amber-500 px-7 py-3.5 font-semibold text-stone-950 hover:bg-amber-400">Reserve your table</a>
            <a href="#menu" className="rounded-full border border-stone-500 px-7 py-3.5 font-semibold hover:border-stone-300">View menu</a>
          </div>
          <div className="mt-14 flex gap-10 text-sm">
            <div><p className="text-3xl font-bold text-white">4.7★</p><p className="text-stone-400">2,300+ Google reviews</p></div>
            <div><p className="text-3xl font-bold text-white">15 yrs</p><p className="text-stone-400">of family recipes</p></div>
          </div>
        </div>
      </section>

      <section id="menu" className="mx-auto max-w-6xl px-4 py-24">
        <p className="text-sm uppercase tracking-[0.3em] text-amber-400">The menu</p>
        <h2 className="mt-2 font-serif text-4xl text-white">Chef&apos;s favourites</h2>
        <div className="mt-10"><Menu /></div>
      </section>

      <section id="story" className="border-y border-stone-800 bg-stone-900">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-24 md:grid-cols-2">
          <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-amber-600 via-orange-700 to-red-900 p-8">
            <p className="font-serif text-3xl leading-snug text-white/90">&ldquo;The dal is cooked for 18 hours, the way my grandmother made it.&rdquo;</p>
            <p className="mt-4 text-amber-200">Chef Harpreet Kaur</p>
          </div>
          <div className="self-center">
            <h2 className="font-serif text-4xl text-white">A family kitchen, open to the city</h2>
            <p className="mt-5 text-stone-400">What started as a 12-seat dhaba is now the neighbourhood&apos;s favourite place for Sunday lunches, birthday dinners and late-night kebabs. We grind our own spices every morning and fire the tandoor with real charcoal.</p>
            <div className="mt-8 grid grid-cols-3 gap-4 text-center">
              {[["🔥", "Charcoal tandoor"], ["🌿", "Fresh spices daily"], ["🎉", "Private parties"]].map(([i, t]) => (
                <div key={t} className="rounded-xl bg-stone-800 p-4"><p className="text-2xl">{i}</p><p className="mt-1 text-xs text-stone-300">{t}</p></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="book" className="mx-auto grid max-w-6xl gap-12 px-4 py-24 md:grid-cols-2">
        <div id="visit">
          <h2 className="font-serif text-4xl text-white">Visit us</h2>
          <dl className="mt-8 grid gap-6 text-sm">
            <div><dt className="text-amber-400">Address</dt><dd className="mt-1">12 Food Street, Sector 18, Your City</dd></div>
            <div><dt className="text-amber-400">Hours</dt><dd className="mt-1">Lunch 12:00 to 15:30 · Dinner 19:00 to 23:30<br />Open all 7 days</dd></div>
            <div><dt className="text-amber-400">Call</dt><dd className="mt-1">+91 00000 00000</dd></div>
          </dl>
          <div className="mt-8 flex h-48 items-center justify-center rounded-2xl border border-stone-800 bg-stone-900 text-sm text-stone-500">Google Map embed goes here</div>
        </div>
        <div className="rounded-2xl border border-stone-800 bg-stone-900/60 p-8">
          <h3 className="font-serif text-2xl text-white">Book a table</h3>
          <p className="mb-6 mt-1 text-sm text-stone-400">We confirm every booking on WhatsApp within 15 minutes.</p>
          <Booking />
        </div>
      </section>

      <footer className="border-t border-stone-800 py-8 text-center text-sm text-stone-500">© Tandoor &amp; Tales (demo). All rights reserved.</footer>
    </div>
  );
}
