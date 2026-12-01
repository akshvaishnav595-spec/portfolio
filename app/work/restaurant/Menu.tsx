"use client";
import { useState } from "react";

const menu: Record<string, [string, string, number, boolean][]> = {
  Starters: [
    ["Paneer Tikka", "Cottage cheese, smoky tandoor, mint chutney", 320, true],
    ["Chicken Malai Kebab", "Cream and cardamom marinated, charcoal grilled", 380, false],
    ["Dahi ke Kebab", "Hung curd patties, crisp outside, soft inside", 290, true],
    ["Amritsari Fish", "Gram flour batter, carom seeds, lemon", 420, false],
  ],
  Mains: [
    ["Dal Tandoor", "Black lentils slow-cooked overnight with butter", 340, true],
    ["Butter Chicken", "Tandoori chicken in a silky tomato gravy", 450, false],
    ["Laal Maas", "Fiery Rajasthani mutton curry", 520, false],
    ["Paneer Lababdar", "Onion-tomato gravy, cream, kasuri methi", 380, true],
  ],
  Breads: [
    ["Garlic Naan", "Fresh from the clay oven", 90, true],
    ["Lachha Paratha", "Flaky layered whole wheat", 80, true],
    ["Missi Roti", "Gram flour, spices, ghee", 70, true],
  ],
  Desserts: [
    ["Gulab Jamun", "Two warm dumplings, rose syrup", 160, true],
    ["Kulfi Falooda", "Pistachio kulfi, vermicelli, basil seeds", 220, true],
  ],
};

export default function Menu() {
  const cats = Object.keys(menu);
  const [cat, setCat] = useState(cats[0]);
  const [vegOnly, setVegOnly] = useState(false);
  const items = menu[cat].filter((i) => !vegOnly || i[3]);
  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        {cats.map((c) => (
          <button key={c} onClick={() => setCat(c)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${c === cat ? "bg-amber-500 text-stone-950" : "bg-stone-800 text-stone-300 hover:bg-stone-700"}`}>
            {c}
          </button>
        ))}
        <label className="ml-auto flex items-center gap-2 text-sm text-stone-300">
          <input type="checkbox" checked={vegOnly} onChange={(e) => setVegOnly(e.target.checked)} className="accent-emerald-500" /> Veg only
        </label>
      </div>
      <ul className="mt-8 grid gap-x-12 gap-y-6 md:grid-cols-2">
        {items.map(([name, desc, price, veg]) => (
          <li key={name} className="flex gap-4 border-b border-dashed border-stone-700 pb-5">
            <span className={`mt-1.5 h-3.5 w-3.5 shrink-0 border-2 p-0.5 ${veg ? "border-emerald-500" : "border-red-500"}`}>
              <span className={`block h-full w-full rounded-full ${veg ? "bg-emerald-500" : "bg-red-500"}`} />
            </span>
            <div className="flex-1">
              <div className="flex items-baseline justify-between gap-4">
                <h4 className="font-serif text-lg text-stone-100">{name}</h4>
                <span className="font-semibold text-amber-400">₹{price}</span>
              </div>
              <p className="text-sm text-stone-400">{desc}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
