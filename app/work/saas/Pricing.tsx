"use client";
import { useState } from "react";

const plans = [
  { name: "Free", m: 0, desc: "For freelancers just starting out.", f: ["5 invoices / month", "1 business profile", "PDF export", "Email support"] },
  { name: "Pro", m: 12, desc: "For growing businesses that bill every week.", f: ["Unlimited invoices", "Recurring invoices", "Payment reminders", "Online payments (UPI, cards)", "3 team members"], hot: true },
  { name: "Team", m: 29, desc: "For agencies and finance teams.", f: ["Everything in Pro", "Unlimited team members", "Approval workflows", "Accounting exports", "Priority support"] },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(true);
  return (
    <div>
      <div className="flex items-center justify-center gap-3 text-sm font-medium">
        <span className={yearly ? "text-slate-400" : "text-slate-900"}>Monthly</span>
        <button aria-label="Toggle yearly billing" onClick={() => setYearly(!yearly)} className={`relative h-7 w-12 rounded-full transition ${yearly ? "bg-violet-600" : "bg-slate-300"}`}>
          <span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${yearly ? "left-6" : "left-1"}`} />
        </button>
        <span className={yearly ? "text-slate-900" : "text-slate-400"}>Yearly <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs text-emerald-700">2 months free</span></span>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {plans.map((p) => {
          const price = yearly ? Math.round((p.m * 10) / 12) : p.m;
          return (
            <div key={p.name} className={`flex flex-col rounded-2xl p-8 ${p.hot ? "bg-slate-900 text-white ring-2 ring-violet-500" : "border border-slate-200 bg-white"}`}>
              <h3 className="font-semibold">{p.name}</h3>
              <p className={`mt-1 text-sm ${p.hot ? "text-slate-400" : "text-slate-500"}`}>{p.desc}</p>
              <p className="mt-6"><span className="text-5xl font-extrabold">${price}</span><span className={p.hot ? "text-slate-400" : "text-slate-500"}> /mo</span></p>
              <p className={`text-xs ${p.hot ? "text-slate-400" : "text-slate-500"}`}>{p.m === 0 ? "Free forever" : yearly ? `Billed $${p.m * 10} yearly` : "Billed monthly"}</p>
              <ul className="mt-6 grid flex-1 gap-2.5 text-sm">
                {p.f.map((x) => <li key={x} className="flex gap-2"><span className="text-violet-500">✓</span>{x}</li>)}
              </ul>
              <a href="#" className={`mt-8 rounded-lg px-4 py-3 text-center text-sm font-semibold ${p.hot ? "bg-violet-600 hover:bg-violet-500" : "bg-slate-100 text-slate-900 hover:bg-slate-200"}`}>{p.m === 0 ? "Start free" : "Start 14-day trial"}</a>
            </div>
          );
        })}
      </div>
    </div>
  );
}
