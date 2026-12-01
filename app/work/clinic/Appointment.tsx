"use client";
import { useState } from "react";

const doctors = ["Dr. Meera Iyer (General Physician)", "Dr. Arjun Rao (Paediatrics)", "Dr. Kavya Nair (Dental)", "Dr. Sameer Khan (Dermatology)"];

export default function Appointment() {
  const [a, setA] = useState({ name: "", phone: "", doctor: doctors[0], date: "", slot: "Morning" });
  const [sent, setSent] = useState(false);
  const f = "w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100";
  if (sent)
    return (
      <div className="rounded-xl bg-teal-50 p-6 text-teal-900">
        <p className="text-lg font-semibold">✅ Request received</p>
        <p className="mt-2 text-sm">Thank you, {a.name}. Our front desk will call {a.phone} to confirm your {a.slot.toLowerCase()} appointment with {a.doctor.split(" (")[0]} on {a.date}.</p>
        <button onClick={() => setSent(false)} className="mt-4 text-sm font-semibold underline">Book another</button>
      </div>
    );
  return (
    <form className="grid gap-4" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
      <input required className={f} placeholder="Patient name" value={a.name} onChange={(e) => setA({ ...a, name: e.target.value })} />
      <input required type="tel" pattern="[0-9 +]{10,15}" className={f} placeholder="Mobile number" value={a.phone} onChange={(e) => setA({ ...a, phone: e.target.value })} />
      <select className={f} value={a.doctor} onChange={(e) => setA({ ...a, doctor: e.target.value })}>
        {doctors.map((d) => <option key={d}>{d}</option>)}
      </select>
      <div className="grid grid-cols-2 gap-4">
        <input required type="date" className={f} value={a.date} onChange={(e) => setA({ ...a, date: e.target.value })} />
        <select className={f} value={a.slot} onChange={(e) => setA({ ...a, slot: e.target.value })}>
          <option>Morning</option><option>Afternoon</option><option>Evening</option>
        </select>
      </div>
      <button className="rounded-lg bg-teal-600 px-5 py-3 font-semibold text-white hover:bg-teal-700">Request appointment</button>
      <p className="text-xs text-slate-500">For emergencies, call 108 or visit the nearest hospital.</p>
    </form>
  );
}
