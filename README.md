# Aksh: freelance portfolio + 3 demo sites

Next.js 16 + React 19 + Tailwind CSS 4. One project, four pages:

| Page | Path |
|---|---|
| Portfolio home (services, packages, work, process, FAQ, contact) | `/` |
| Restaurant demo: Tandoor & Tales | `/work/restaurant` |
| Clinic demo: Sunrise Family Clinic | `/work/clinic` |
| SaaS landing demo: InvoiceKite | `/work/saas` |

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build check
```

## Your to-do list (about 1 evening)

1. **Fill in your details** in `lib/site.ts`: full name, business email, WhatsApp number (digits with country code, e.g. `919876543210`), Fiverr profile link. Leave Upwork/LinkedIn/GitHub empty until they exist; empty ones are hidden.
2. **Push to GitHub** (free account at github.com):
   ```bash
   git init && git add . && git commit -m "Portfolio and demo sites"
   git branch -M main
   git remote add origin https://github.com/<your-username>/portfolio.git
   git push -u origin main
   ```
   Create the empty repo `portfolio` on GitHub first (public, so clients can see your code).
3. **Deploy on Vercel** (free): vercel.com → sign up with GitHub → Add New Project → pick `portfolio` → Deploy. No settings needed.
4. **Set the live URL**: copy your Vercel URL (e.g. `aksh-dev.vercel.app`) into `siteUrl` in `lib/site.ts`, commit and push. Vercel redeploys automatically on every push.
5. **Optional, later**: buy a domain (~₹800/yr, e.g. `akshbuilds.in`) and add it in Vercel → Project → Settings → Domains.

## Editing tips

- Prices and packages: `packages` array at the top of `app/page.tsx`.
- Demo cards on the home page: `work` array in `app/page.tsx`.
- Each demo lives in `app/work/<name>/`. Forms are front-end only (they show a success message). For a real client, connect them to WhatsApp, email (Resend) or a Supabase table.
- Demos are clearly labelled as fictional businesses via the banner at the top. Keep it that way.
