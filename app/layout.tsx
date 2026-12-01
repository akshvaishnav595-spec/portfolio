import type { Metadata } from "next";
import "./globals.css";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.siteUrl),
  title: `${site.fullName} | ${site.role}`,
  description:
    "Fast, modern websites and web apps for businesses: landing pages, business sites and custom web apps built with Next.js.",
  openGraph: {
    title: `${site.fullName} | ${site.role}`,
    description: "Fast, modern websites and web apps for businesses.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white text-slate-900">{children}</body>
    </html>
  );
}
