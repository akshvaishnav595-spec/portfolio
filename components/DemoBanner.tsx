import Link from "next/link";
import { site } from "@/lib/site";

export default function DemoBanner() {
  return (
    <div className="bg-slate-900 text-slate-100 text-xs sm:text-sm">
      <div className="mx-auto max-w-6xl px-4 py-2 flex items-center justify-between gap-3">
        <span>
          Demo project by <strong>{site.fullName}</strong>. The business is fictional.
        </span>
        <Link href="/#work" className="shrink-0 underline underline-offset-2 hover:text-white">
          ← Back to portfolio
        </Link>
      </div>
    </div>
  );
}
