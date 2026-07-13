# Sachin K B — Portfolio

A premium, animated, dark-futuristic portfolio built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

Live sections: Hero (typing animation + code-style signature panel) → About → Skills (circular + linear progress) → Projects (searchable/filterable cards) → Journey (education & experience timeline) → Certifications → Contact (EmailJS-powered form) → Footer.

---

## ✨ Features

- Dark futuristic theme — `#050816` background, `#00E5FF` primary, `#7B61FF` accent
- Glassmorphism cards, gradient text, glow shadows
- Canvas particle background + ambient blur orbs
- Custom mouse cursor (dot + trailing ring) with hover states, auto-disabled on touch devices
- Animated loading screen, scroll progress bar, back-to-top button
- Typing animation in the Hero, animated stat counters, animated skill bars + circular progress rings
- Project filtering by tech stack + live search
- Light/Dark theme toggle
- Full SEO: metadata, Open Graph, Twitter cards, JSON-LD (`Person` schema), auto-generated `sitemap.xml` / `robots.txt`
- Respects `prefers-reduced-motion`
- Fully responsive: mobile, tablet, laptop, desktop

## 🧱 Tech Stack

Next.js 14 · React 18 · TypeScript · Tailwind CSS · Framer Motion · Lucide Icons · EmailJS

## 📁 Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx        # Root layout, fonts, SEO metadata, JSON-LD
│   ├── page.tsx          # Composes all sections
│   ├── not-found.tsx     # Custom animated 404 page
│   ├── favicon.ico
│   └── globals.css       # Design tokens, glass utilities, custom cursor CSS
├── components/           # One component per section/feature
├── lib/
│   ├── data.ts           # ALL content lives here — edit this file to update the site
│   └── utils.ts
├── public/
│   ├── images/           # profile-placeholder.svg, og-image.png — replace with your own
│   ├── certs/            # drop certificate images here
│   └── resume-placeholder.txt  # replace by adding your real resume.pdf here
├── next-sitemap.config.js
├── tailwind.config.ts
└── package.json
```

## ✏️ Editing content

Everything text-based (name, headline, about, skills, projects, journey, certifications, stats, nav links) lives in **`lib/data.ts`**. You generally never need to touch the components to update copy.

### Things to personalize before you deploy

| What | Where |
|---|---|
| Email, phone, LinkedIn, GitHub URLs | `lib/data.ts` → `profile` object |
| Profile photo | Add `public/images/profile.jpg` and update the `src` in `components/About.tsx` |
| Resume PDF | Add `public/resume.pdf` (Navbar + Hero buttons already link to `/resume.pdf`) |
| Certifications | `lib/data.ts` → `certifications` array (add images under `public/certs/` if you want cert thumbnails) |
| Open Graph / social preview image | Replace `public/images/og-image.png` |
| Contact form | Create a free [EmailJS](https://www.emailjs.com) account, then fill in `.env.local` (see below) |
| Site URL (for sitemap/canonical/OG) | `app/layout.tsx` (`siteUrl` constant) and `next-sitemap.config.js` |

## 🚀 Getting started locally

```bash
npm install
cp .env.example .env.local   # then fill in your EmailJS keys
npm run dev
```

Visit `http://localhost:3000`.

## 🏗️ Build

```bash
npm run build
npm run start
```

`next-sitemap` runs automatically after `next build` (via the `postbuild` script) and generates `public/sitemap.xml` and `public/robots.txt`.

## ☁️ Deploying to Vercel

1. Push this project to a GitHub/GitLab/Bitbucket repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel auto-detects Next.js — no build settings need to change.
4. Add environment variables under **Project Settings → Environment Variables**:
   - `NEXT_PUBLIC_EMAILJS_SERVICE_ID`
   - `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`
   - `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`
   - `SITE_URL` (your production domain, e.g. `https://sachinkb.vercel.app`)
5. Click **Deploy**. Every push to your main branch redeploys automatically.

Alternatively, from the CLI:

```bash
npm i -g vercel
vercel        # preview deployment
vercel --prod # production deployment
```

## ✅ Quality

- Type-checked with `tsc` via `next build` (zero errors)
- Semantic HTML, visible focus states, `prefers-reduced-motion` support
- Designed to score 90+ on Lighthouse for Performance, Accessibility, Best Practices, and SEO — run `npx lighthouse https://your-domain.com` after deploying to verify on your own hosting/CDN conditions.

---

Built for **Sachin K B** — Computer Science Graduate · Aspiring Software Engineer · Python Developer · Machine Learning Enthusiast.
