"use client";
import { useState } from "react";

export default function Booking() {
  const [b, setB] = useState({ name: "", date: "", time: "20:00", guests: "2" });
  const [done, setDone] = useState(false);
  const f = "w-full rounded-lg border border-stone-600 bg-stone-900 px-3 py-2.5 text-sm text-stone-100 outline-none focus:border-amber-500";
  if (done)
    return (
      <div className="rounded-xl bg-emerald-900/40 p-6 text-emerald-200">
        <p className="font-semibold">Thanks {b.name}! Your table request is in.</p>
        <p className="mt-1 text-sm">Table for {b.guests} on {b.date} at {b.time}. We&apos;ll confirm on WhatsApp shortly.</p>
        <button onClick={() => setDone(false)} className="mt-4 text-sm underline">Make another booking</button>
      </div>
    );
  return (
    <form className="grid gap-3 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault(); setDone(true); }}>
      <input required className={`${f} sm:col-span-2`} placeholder="Your name" value={b.name} onChange={(e) => setB({ ...b, name: e.target.value })} />
      <input required type="date" className={f} value={b.date} onChange={(e) => setB({ ...b, date: e.target.value })} />
      <select className={f} value={b.time} onChange={(e) => setB({ ...b, time: e.target.value })}>
        {["12:30", "13:30", "19:00", "20:00", "21:00", "22:00"].map((t) => <option key={t}>{t}</option>)}
      </select>
      <select className={`${f} sm:col-span-2`} value={b.guests} onChange={(e) => setB({ ...b, guests: e.target.value })}>
        {["1", "2", "3", "4", "5", "6", "8", "10+"].map((g) => <option key={g} value={g}>{g} guests</option>)}
      </select>
      <button className="rounded-lg bg-amber-500 px-5 py-3 font-semibold text-stone-950 hover:bg-amber-400 sm:col-span-2">Request table</button>
    </form>
  );
}
