# Website Audit & Next.js Migration Plan — PJN Technologies (`pjntech.com`)

**Audit Date:** December 14, 2026  
**Scope:** Full read-only technical, SEO, asset, and contact/email audit of the repository at `pjntech` prior to Next.js redesign and migration.  
**Evidence Labels Used:**
- **CONFIRMED** — Directly verified in repository files.
- **LIKELY** — Supported by repository evidence, but depends on external dashboard/live runtime state not accessible from the repo.
- **UNKNOWN** — Cannot be determined from repository files alone (requires live site, DNS, hosting dashboard, Google Search Console, or EmailJS/Web3Forms/Google account inspection).

---

## 1. Executive Summary

- **CONFIRMED:** The current `pjntech.com` website is a **purely static multi-page site** (21 production/legacy HTML files, 4 test HTML files in `tests/`, 1 JSON data file `projects.json`, and 51 image files under `assets/`), with **no build system, no `package.json`, no Node.js backend, and no serverless API routes**.
- **CONFIRMED:** Hosting configuration and deployment guides (`vercel.json`, `VERCEL-DEPLOYMENT.md`) indicate **Vercel** static hosting with a custom domain (`pjntech.com`, `www` → apex redirect) registered on **Hostinger** (`VERCEL-DEPLOYMENT.md:4-6`). **LIKELY:** Production runs on Vercel; **UNKNOWN:** whether live DNS/production currently serves from Vercel or an Apache/Nginx/IIS server (configs for all four exist in root: `vercel.json`, `.htaccess`, `nginx.conf`, `web.config`).
- **CONFIRMED (Critical Finding — Contact Form & "Gmail API" Error):**
  - Neither Gmail API OAuth code, Nodemailer/SMTP, nor Google Apps Script exists anywhere in the repository.
  - `Contact.html` (`lines 331–338, 444–493`) sends email **directly from the browser via EmailJS SDK v4** (`@emailjs/browser@4`) using hardcoded client-side EmailJS identifiers (`Public Key`, `Service ID`, `Template ID` — redacted).
  - **LIKELY Root Cause of the "Gmail API" Error:** Inside the EmailJS dashboard, the configured EmailJS service (`service_...`) is connected to a Gmail account via Google OAuth. When EmailJS's Gmail OAuth refresh token expires, is revoked, or lacks required scopes (commonly returning `"Gmail_API: Invalid grant"` or `"Request had insufficient authentication scopes"`), `emailjs.send(...)` rejects and `Contact.html:484` prints `"Error: " + (error.text || error.message || ...)` directly into `#response`.
  - **CONFIRMED (Critical Bug on `/getstart`):** `getstart.html` (`lines 293–366`) defines a **Web3Forms** HTML form (`action="https://api.web3forms.com/submit"`, hardcoded `access_key`, `h-captcha`), **but** `lines 470–519` attach a conflicting `submit` event listener that calls `e.preventDefault()` and invokes `emailjs.send(...)` **without loading the EmailJS SDK script**. Submitting `/getstart` therefore throws `ReferenceError: emailjs is not defined` in the browser.
  - **CONFIRMED (Dead Homepage Form):** The `"Let's build something great"` email input + `"Request a consult"` button on `index.html:1088–1099` has no `<form>` element and no JavaScript handler—clicking it does nothing.
- **CONFIRMED (SEO Preservation Priority):**
  - The site enforces **clean extensionless URLs** with **mixed-case slugs** (`/Company`, `/Contact`, `/work`, `/getstart`, `/case-study`, `/thank-you`, `/marketing/*`, `/technology/*`), a `www.pjntech.com` → `https://pjntech.com` permanent redirect, and `.html` → clean URL permanent redirects (`vercel.json:1–197`).
  - `index.html` includes Google Tag Manager (`GTM-ML6HPB84`, `lines 501–516`), Google Search Console HTML tag verification (`google-site-verification`, `line 510`), `Organization`, `WebSite`, and `SiteNavigationElement` JSON-LD schemas.
  - Several SEO defects must be fixed during migration without breaking indexed URLs: duplicate/conflicting JSON-LD on `index.html`, `SearchAction` pointing to nonexistent `/search`, empty `<h1>` tags on `Contact.html` and `getstart.html`, client-only rendering of `work.html` and `case-study.html?id=...`, `.html` canonical/JSON-LD URLs on several pages, missing `robots.txt` blocks on `Company_animation.html`, and copy-pasted metadata on `getstart.html`.

---

## 2. Existing Project Overview

- **CONFIRMED:** The repository represents the static corporate website for **PJN Technologies Pvt Ltd** (`https://pjntech.com`), showcasing digital transformation, software engineering, AI, data, design, and digital marketing services, plus a dynamic JSON-backed portfolio and lead capture forms.
- **CONFIRMED:** Repository Git history (`git log -n 5`) shows recent work migrating directory names from `"marketing servies"` / `"technology services"` to `/marketing` and `/technology` and adding clean URL rewrites (`21f5f59`, `7be57e9`).
- **CONFIRMED:** The root contains extensive operational markdown documentation (`README.md`, `VERCEL-DEPLOYMENT.md`, `DEPLOYMENT-GUIDE.md`, `HOSTING-SOLUTIONS.md`, `CONTACT-FORM-SOLUTIONS.md`, `WEB3FORMS-SETUP-GUIDE.md`, `GOOGLE-SEARCH-CONSOLE-GUIDE.md`, `SEO-IMPLEMENTATION.md`, `SEO-OPTIMIZATION-SUMMARY.md`, `SCHEMA-VALIDATION-REPORT.md`, `SITELINKS-OPTIMIZATION-GUIDE.md`, `PERFORMANCE-OPTIMIZATION.md`).

---

## 3. Current Technology Stack

| Layer | Technology / Pattern | Status | Evidence / Locations |
|---|---|---|---|
| **Markup** | Static HTML5 (`<!DOCTYPE html>`) | **CONFIRMED** | All 25 `.html` files |
| **Styling** | Tailwind CSS v3 Play CDN (`https://cdn.tailwindcss.com`) + inline `<style>` blocks | **CONFIRMED** | Loaded via `<script src="https://cdn.tailwindcss.com">` in all 21 main pages (`index.html:118`, `Contact.html:132`, etc.) |
| **JavaScript** | Vanilla ES6+ inline `<script>` tags (no bundler, no TS, no external `.js` files) | **CONFIRMED** | Inline scripts in `index.html`, `Contact.html`, `getstart.html`, `work.html`, `case-study.html`, `Company.html`, `thank-you.html`, `marketing/*`, `technology/*` |
| **3D / Visuals** | Spline iframe (`index.html:527`), Cobe WebGL globe via Skypack (`index.html:1241`), Three.js r128 WebGL shader (`Company.html:41,478–591`, `Company_animation.html:100`), UnicornStudio UMD v1.4.29 (`Contact.html:233`, `getstart.html:233`) | **CONFIRMED** | External CDN scripts and iframe embeds |
| **Icons** | Font Awesome Free (`6.5.2` via jsDelivr on most pages; `6.4.0` via cdnjs on `Contact.html`, `getstart.html`, `ai-solutions-development.html`, `mobile-app-development.html`), Google Material Symbols Outlined, Lucide UMD (`Contact.html:133`, `getstart.html:133`), inline SVGs | **CONFIRMED** | `<head>` links across pages |
| **Charts** | Chart.js CDN (`Contact.html:134`, `getstart.html:134` — unused leftover from `tests/test2.html`) | **CONFIRMED** | Loaded in `Contact.html` & `getstart.html` with no matching `<canvas>` elements |
| **Fonts** | Google Fonts: `Inter`, `Geist Sans`, `Plus Jakarta Sans` | **CONFIRMED** | `index.html:222–228`, `Contact.html:129`, etc. |
| **Email / Forms** | EmailJS Browser SDK v4 (`@emailjs/browser@4`) on `Contact.html:333`; Web3Forms HTML form + broken EmailJS listener on `getstart.html:293–366,470–519` | **CONFIRMED** | Client-side only; no backend |
| **Analytics / Tagging** | Google Tag Manager (`GTM-ML6HPB84`) | **CONFIRMED** | Only in `index.html:501–516` and `thank-you.html:16–24,53–55` |
| **Build / Package Tools** | None (`package.json`, lockfiles, `node_modules`, Vite/Webpack absent) | **CONFIRMED** | Root directory listing |
| **Data Store** | Static JSON file (`projects.json`) fetched via browser `fetch()` | **CONFIRMED** | `projects.json`, `work.html:574`, `case-study.html:488` |

---

## 4. Folder and File Structure

- **CONFIRMED:** Complete repository inventory (excluding `.git`):

| Path | Size | Purpose |
|---|---|---|
| `/` (root) | — | Main HTML pages, server configs, `projects.json`, `robots.txt`, `sitemap.xml`, documentation `.md` files |
| `/index.html` | 75,364 B | Homepage |
| `/Company.html` | 34,631 B | About Us / Company page (live route `/Company`) |
| `/Company_animation.html` | 42,587 B | Alternate/older Company page with extra SEO/OG/JSON-LD (unlinked, not in `vercel.json` or `sitemap.xml`) |
| `/work.html` | 39,503 B | Portfolio grid dynamically populated from `projects.json` |
| `/case-study.html` | 33,732 B | Dynamic case study detail template (`?id=1`, `2`, `3`) |
| `/Contact.html` | 42,012 B | Contact page with EmailJS form |
| `/getstart.html` | 43,062 B | Get Started page (Web3Forms markup + broken EmailJS handler) |
| `/thank-you.html` | 6,221 B | Post-submission confirmation page with 10s redirect |
| `/projects.json` | 5,825 B | Portfolio & case study data (3 projects: IDs `1`, `2`, `3`) |
| `/robots.txt` | 586 B | Search crawler directives & sitemap pointer |
| `/sitemap.xml` | 3,966 B | XML sitemap listing 20 URLs |
| `/vercel.json` | 5,454 B | Vercel clean URL rewrites, 308/permanent redirects, security headers |
| `/.htaccess` | 4,815 B | Apache rewrite, redirect, header, compression, and caching rules |
| `/.htaccess-simple` | 1,556 B | Legacy simplified Apache rewrites (references obsolete folder names `"marketing servies/"` & `"technology services/"`) |
| `/nginx.conf` | 2,765 B | Nginx server block template |
| `/web.config` | 9,722 B | IIS URL Rewrite and header config |
| `/marketing/*.html` (7 files) | ~43–48 KB each | Marketing service detail pages (`content`, `email`, `mobile`, `performance`, `ppc`, `seo`, `social-media`) |
| `/technology/*.html` (6 files) | ~45–52 KB each | Technology service detail pages (`ai-solutions-development`, `custom-software-development`, `data-engineering`, `graphic-designing`, `mobile-app-development`, `software-engineering`) |
| `/tests/*.html` (4 files) | 2.3–43 KB | Unused prototype/test HTML files (`Contact123.html`, `test.html`, `test2.html` "ArcTask" template, `test3.html`) |
| `/assets/` (51 files) | ~10.6 MB total | Logos, background image, client logos (`clients_contact/`), partner logos (`companies/`), testimonial avatars (`Featured/`), portfolio thumbnails (`work_img/`), unorganized backup logos (`New folder/`) |
| `/*.md` (12 files) | ~83 KB | Guides and prior audit/setup docs |

---

## 5. Complete Page and Route Inventory

All 25 HTML files in the repository were inspected (**CONFIRMED**):

| File Path | Public Clean URL | Purpose | Main Sections | Outbound / Internal Links |
|---|---|---|---|---|
| `index.html` | `/` | Homepage | Loading screen, Nav, Spline 3D hero, Partner logo marquee (Cobe 3D globe), Tech section ("Shaping Tomorrow's Technology"), Services grid (7 Marketing + 6 Tech), Testimonials (3 cards; 1 commented out), FAQ (5 items), Broken email CTA, 5-column Footer | `#home`, `#services`, `#technology-services`, `Company`, `work`, `Contact`, `getstart`, `case-study`, `marketing/*`, `technology/*`, LinkedIn, GitHub, Instagram, many `#` footer placeholders |
| `Company.html` | `/Company` | About Company | Three.js shader bg, Nav, Hero + metrics (`50+`, `12+`, `450+`), "What we believe" (3 cards), "Our Core Values" (5 cards), "Who we are" + "At a glance", "How we work" (4 steps), Careers CTA, Bottom CTA, Footer | `/`, `/#services`, `/#technology-services`, `Company` (desktop), `case-study` (bug on mobile line 136!), `work`, `Contact`, `getstart`, LinkedIn, `#` placeholders for GitHub/Twitter |
| `Company_animation.html` | `/Company_animation` (unmapped in `vercel.json`) | Alternate About page (contains OG/Twitter/AboutPage JSON-LD missing in `Company.html`) | Same content as `Company.html` | Same as `Company.html` except mobile "Company" points to `Company` and footer links to LinkedIn/GitHub/Instagram |
| `work.html` | `/work` | Portfolio listing | Background image, Nav, Hero, Stats (`50+`, `95%`, `12+`, `24h`), `#projects-grid` (fetched from `projects.json`), "How We Work", Testimonials, CTA, Footer | `#portfolio`, `Contact`, `getstart`, `case-study?id={1,2,3}` (dynamic), nav & social links |
| `case-study.html` | `/case-study` (uses `?id=1\|2\|3`) | Case study detail | Background image, Nav, Back link, Hero (title, tags, desc, project URL, image), Overview, Challenge, Solution, Tech tags, Results, Duration/Team/Client stats, CTA, Footer | `work`, `Contact`, dynamic external `projectData.url`, `#` placeholders for GitHub/Twitter in footer |
| `Contact.html` | `/Contact` | Contact / Enquiry | UnicornStudio bg, Fixed Nav, Client logos grid (11 of 12) + stats, EmailJS Contact Form, Minimal Footer | `/`, `/#services`, `/#technology-services`, `Company`, `work`, `Contact`, `getstart`, `thank-you` (JS redirect), social links |
| `getstart.html` | `/getstart` | Project initiation / Get Started | Identical layout to `Contact.html`; Web3Forms markup + broken EmailJS JS | Same nav/footer; redirects to `thank-you.html` in markup/JS |
| `thank-you.html` | `/thank-you` | Submission confirmation | Animated SVG checkmark, "What Happens Next?" (3 steps), CTA buttons, 10s countdown auto-redirect to `index.html` | `/`, `work`, `case-study`, `Company`, `Contact` (mislabeled "Get Started" at line 118), `index.html` (JS line 139) |
| `marketing/seo.html` | `/marketing/seo` | SEO Services | Nav, Hero, 6 service cards, Stats & Trends 2024, Ranking Factors, 4-step Process, Healthcare Case Study, CTA, Footer | `/`, `/#services`, `/#technology-services`, `/Company`, `/work`, `/Contact`, `/getstart`, social links |
| `marketing/ppc.html` | `/marketing/ppc` | PPC Marketing | Nav, Hero, 6 service cards, 3 Platforms (Google/Meta/LinkedIn), Campaign types & metrics, 4-step Process, SaaS Case Study, CTA, Footer | Same shared nav/CTA/footer links |
| `marketing/social-media.html` | `/marketing/social-media` | Social Media Marketing | Nav, Hero, 6 platform cards, Stats & Trends 2024, Demographics, 4-step Process, Fitness Case Study, CTA, Footer | Same shared nav/CTA/footer links |
| `marketing/content.html` | `/marketing/content` | Content Marketing | Nav, Hero, 6 service cards, Stats & Trends 2024, Metrics, 4-step Process, B2B SaaS Case Study, CTA, Footer | Same shared nav/CTA/footer links |
| `marketing/email.html` | `/marketing/email` | Email Marketing | Nav, Hero, 6 service cards, Stats & Trends 2024, Benchmarks, 4-step Process, E-Commerce Case Study, CTA, Footer | Same shared nav/CTA/footer links |
| `marketing/mobile.html` | `/marketing/mobile` | Mobile Marketing | Nav, Hero, 6 service cards, Stats & Trends 2024, Metrics, 4-step Process, Retail Case Study, CTA, Footer | Same shared nav/CTA/footer links |
| `marketing/performance.html` | `/marketing/performance` | Performance & Database Marketing | Nav, Hero, 6 service cards, Stats & Trends 2024, Metrics, 4-step Process, Fintech Case Study, CTA, Footer | Same shared nav/CTA/footer links |
| `technology/software-engineering.html` | `/technology/software-engineering` | Software Engineering | Nav, Hero, Code-terminal cards + 4 secondary cards, Impact stats & Trends 2024, 4-step Process, E-commerce Case Study, CTA (`/Contact`, `/work`), Footer | `/`, `/#services`, `/#technology-services`, `/Company`, `/work`, `/Contact`, `/getstart`, social links |
| `technology/custom-software-development.html` | `/technology/custom-software-development` | Custom Software Dev | Nav, Hero, 4-stage Process flow + 6 gradient cards, Impact stats & Trends 2024, Process, Case Study, CTA, Footer | Same shared nav/CTA (`/Contact`, `/work`) |
| `technology/data-engineering.html` | `/technology/data-engineering` | Data Engineering | Nav, Hero, Pipeline flow + 6 dashboard metric cards, Impact stats & Trends 2024, Process, Retail Case Study, CTA, Footer | Same shared nav/CTA (`/Contact`, `/work`) |
| `technology/graphic-designing.html` | `/technology/graphic-designing` | Graphic Designing | Nav, Hero, 2 featured + 4 secondary creative cards, Impact stats & Trends 2024, Process, Fintech Brand Case Study, CTA, Footer | Same shared nav/CTA (`/Contact`, `/work`) |
| `technology/mobile-app-development.html` | `/technology/mobile-app-development` | Mobile App Dev | Nav, Hero, iOS/Android app-store cards + 4 secondary cards, Impact stats & Trends 2024, Process, FinTech Banking Case Study, CTA, Footer | Same shared nav/CTA (`/Contact`, `/work`) |
| `technology/ai-solutions-development.html` | `/technology/ai-solutions-development` | AI Solutions & Dev | Nav, Hero, Neural network flow + 2 AI cards + 4 secondary cards, Impact stats & Trends 2024, Process, E-commerce Chatbot Case Study, CTA, Footer | Same shared nav/CTA (`/Contact`, `/work`) |
| `tests/Contact123.html` | `/tests/Contact123` (disallowed in `robots.txt`) | Three.js shader test | Fullscreen WebGL shader only | None |
| `tests/test.html` | `/tests/test` (disallowed) | Spline hero test | Empty hero + Spline iframe | `#` |
| `tests/test2.html` | `/tests/test2` (disallowed) | "ArcTask" template | SaaS landing page template (source of leftover JS in `Contact.html` & `getstart.html`) | `#features`, `#product`, `#analytics`, `#pricing`, `#try`, `#overview` |
| `tests/test3.html` | `/tests/test3` (disallowed) | Aurora Comets test | Fullscreen WebGL shader only | None |

---

## 6. Shared Components and Website Features

- **CONFIRMED — Navigation Header (3 inconsistent variants duplicated across files):**
  - Variant A (`index.html:533–574`, `Company.html:102–144`, `work.html:197–240`, `case-study.html:193–236`, `marketing/*`, `technology/*`): Non-fixed `<nav>`, oversized `h-44` logo (`assets/logo main.png` on `index.html`, `assets/logo bg.png` or `/assets/logo bg.png` elsewhere), 6 desktop links + `"Get Started"` button + `#mobileMenuButton` toggling `#mobileMenu`.
  - Variant B (`Contact.html:175–224`, `getstart.html:175–224`): Fixed translucent `<nav id="site-header">` with `h-8 md:h-10` logo (`assets/lo.png`), scroll-progress bar (`#scroll-progress`), and hide-on-scroll listener (`Contact.html:517–530`).
  - No dropdown menus or sidebars exist (**CONFIRMED**).
- **CONFIRMED — Footer (2 distinct layouts):**
  - `index.html:1101–1205`: Multi-column footer (Brand + Socials, Product, Company, Quick Links, Copyright + bottom legal links). Product, Company, and bottom legal links are all `#` placeholders.
  - All other pages (except `thank-you.html` which has no footer): Compact single-bar footer with `assets/lo.png` (or `/assets/logo.png` broken on `ai-solutions-development.html`), 3 social icons, and dynamic copyright year.
- **CONFIRMED — Interactive Features & Event Handlers:**
  1. **Loading Screen (`index.html:519–521, 1210–1214`):** Splits `"Loading..."` into `<span>` characters with rainbow CSS wave animation and hides after a fixed `3000ms` `setTimeout` (delays perceived LCP by 3+ seconds!).
  2. **Dynamic Circular Favicon (`index.html:75–101`, `Contact.html:98–124`, etc.):** Draws `assets/logo4.png` onto a 32×32 `<canvas>` with circular clip on `window.load` and swaps `<link rel="icon">` to a `data:` URL.
  3. **Mobile Menu Toggle (all main pages except `thank-you.html`):** Click listener on `#mobileMenuButton` toggles `.hidden` on `#mobileMenu` and swaps FontAwesome class `fa-bars` ↔ `fa-times` on `#mobileMenuIcon`.
  4. **3D Globe (`index.html:1240–1323`):** Imports `createGlobe` from `https://cdn.skypack.dev/cobe` (only initialized when `min-width: 1024px`).
  5. **WebGL Shaders / Backgrounds:** `index.html:527` embeds Spline iframe; `Company.html:477–591` runs a Three.js fragment shader; `Contact.html:231–233` & `getstart.html:231–233` load UnicornStudio.
  6. **Dynamic Portfolio & Case Studies (`work.html:567–639`, `case-study.html:469–592`):** Client-side `fetch('projects.json')` renders project cards on `/work` and reads `?id=` via `URLSearchParams` on `/case-study`. `work.html:581–596` falls back to a hardcoded `"TechMart Platform"` dummy object if fetch fails.
  7. **Contact Form Submission (`Contact.html:444–493`, `getstart.html:470–519`):** Async `submit` handler invoking `emailjs.send(...)`.
  8. **Thank You Countdown (`thank-you.html:128–141`):** 10-second `setInterval` countdown redirecting to `index.html`.
  9. **Local Dev Router Fallback (`index.html:1406–1426`, `marketing/*`, `technology/*`):** Rewrites internal `href` attributes to append `.html` when `hostname` is `localhost`/`127.0.0.1` or `file:`.
  10. **Dead Template JS (`Contact.html:496–800`, `getstart.html:522–826`):** Leftover `ArcTask` dashboard scripts (`Chart.js`, `#task-list`, `#add-quick`, `#nav-toggle`, scroll-spy) targeting nonexistent DOM IDs.

---

## 7. Assets and Third-Party Integrations

### 7.1 Asset Inventory (`assets/` — 51 files, ~10.6 MB) — **CONFIRMED**

| Asset Group | Files & Sizes | Usage | Issues Flagged |
|---|---|---|---|
| **Brand Logos (Root)** | `logo main.png` (131.5 KB), `logo-main.png` (131.5 KB), `logo bg.png` (42.4 KB), `lo.png` (41.1 KB), `logo4.png` (29.4 KB) | `logo main.png` used in `index.html` nav/footer; `logo-main.png` used in `og:image`, `twitter:image`, JSON-LD `logo`; `logo bg.png` used in subpage navs; `lo.png` used in subpage footers & `Contact`/`getstart` navs; `logo4.png` used as favicon | **Duplicated:** `logo main.png` and `logo-main.png` are byte-identical (134,654 B); space in filenames (`logo main.png`, `logo bg.png`, `contact back.png`). **Missing target:** `/assets/logo.png` referenced in `technology/ai-solutions-development.html:668,714` does not exist. |
| **Unused Root Images** | `123.png` (254.4 KB), `345.png` (223.6 KB) | Not referenced in any HTML/JSON file | **Unused** (~478 KB) |
| **Background Image** | `contact back.png` (290.1 KB) | CSS `body` background on `work.html`, `case-study.html`, `marketing/*`, `technology/*` | Filename contains a space; unoptimized PNG |
| **Client Logos (`clients_contact/`)** | `1.png`–`12.png` (5.4–10 KB each, except `2.png` at **186.6 KB**) | `1.png`–`11.png` used in `Contact.html:268–278` & `getstart.html:268–278` | **`12.png` unused**; **`2.png` oversized** (186.6 KB vs ~7 KB for others) |
| **Partner Logos (`companies/`)** | 14 PNG files (`acc.png`, `aws.png`, `capgemini.png`, `cognizant.png`, `hcl.png`, `hitachi.png`, `hp.png`, `ibm.png`, `Infosys.png`, `Microsoft.png`, `mphasis.png`, `tcs.png`, `tech-mahindra.png`, `wipro.png`, 4.7–132.5 KB) | Used in `index.html:602–630` marquee group 1 | **6 broken `<img>` tags** in marquee duplicate group 2 (`index.html:641–663`): `wipro.webp`, `Accenture.png`, `tcs.jpeg`, `microsoft-1024x1024.png`, `aws-01-1024x1024.png`, `Blusafe_logo.webp` do not exist on disk. `aws.png` (132.5 KB) & `tcs.png` (127 KB) are large for 48px-tall logos. |
| **Testimonials (`Featured/`)** | `Jaspar Carmichael Jack.webp` (10.7 KB), `Kashiyappa.jpg` (108.6 KB), `Shreya Rajpal.jpg` (37.9 KB), `karunya ram.jpg` (**6,197.4 KB / 6.2 MB**) | First 3 used in `index.html:966,1002,1037` | **`karunya ram.jpg` is severely oversized (6.2 MB)** and currently commented out (`index.html:916–933`) |
| **Portfolio (`work_img/`)** | `fergusjames.jpg` (5.3 KB), `tantraa.png` (9.9 KB), `karunya ram.png` (29.7 KB) | Used in `projects.json` → `work.html` & `case-study.html` | Space in `karunya ram.png` |
| **Backup Folder (`New folder/`)** | 10 files (`w logo.png` **1,041.4 KB**, `li logo.png` 197.3 KB, `logo main - Copy.png`, `logo main 1.png`, etc., ~1.73 MB total) | Not referenced anywhere | **100% unused scratch/backup assets** |

### 7.2 External Integrations — **CONFIRMED**
- **Google Tag Manager:** Container `GTM-ML6HPB84` (`index.html:501–516`, `thank-you.html:16–24,53–55`). Missing from all other 19 pages!
- **Google Search Console Verification:** `<meta name="google-site-verification" content="_I-Erxl0arLIgNR8a0AIf0EZZ-3HaV2N9cbflsBYlW8" />` in `index.html:510`. No standalone `google*.html` verification file exists in the repo.
- **EmailJS:** `@emailjs/browser@4` loaded in `Contact.html:333` (and called without loading in `getstart.html:492`).
- **Web3Forms:** `https://api.web3forms.com/submit` + `https://web3forms.com/client/script.js` + hCaptcha container in `getstart.html:293–366` (intercepted/blocked by JS listener).
- **3D/Animation Services:** `my.spline.design` iframe (`index.html:527`), `cdn.skypack.dev/cobe` (`index.html:1241`), `cdn.jsdelivr.net/.../unicornStudio.umd.js` (`Contact.html:233`, `getstart.html:233`), `cdnjs.cloudflare.com/.../three.min.js` (`Company.html:41`).
- **CDNs:** `cdn.tailwindcss.com`, `fonts.googleapis.com`, `cdn.jsdelivr.net`, `cdnjs.cloudflare.com`, `unpkg.com`.
- **Maps / Chat / Payment:** None present (**CONFIRMED**).

### 7.3 Hosting & Deployment Setup
- **CONFIRMED:** `vercel.json` is configured for Vercel static hosting (`cleanUrls`, `rewrites`, `redirects`, `headers`), and `VERCEL-DEPLOYMENT.md:4–6` documents Domain = Hostinger, Hosting = Vercel. Git origin is `https://github.com/nithishdpnpjnthech-cmyk/pjntech.git`.
- **LIKELY:** The live site at `https://pjntech.com` is deployed on Vercel from this repository.
- **UNKNOWN:** Active Vercel project settings, environment variables, custom domain DNS records at Hostinger, and whether `.htaccess` / `nginx.conf` / `web.config` are used anywhere in production.

---

## 8. Existing SEO Configuration

### 8.1 `robots.txt` (`robots.txt:1–37`) — **CONFIRMED**
- Allows `*`, `Googlebot`, `Bingbot`, `Slurp`, `DuckDuckBot` on `/`.
- Sets `Crawl-delay: 1`.
- Disallows `/tests/`.
- Explicitly allows `/assets/`, `/marketing/`, `/technology/`, `/index.html`, `/Company`, `/work`, `/Contact`, `/getstart`, `/case-study`.
- Declares `Sitemap: https://pjntech.com/sitemap.xml`.
- **Gap:** Does not disallow `/Company_animation` / `/Company_animation.html`.

### 8.2 `sitemap.xml` (`sitemap.xml:1–140`) — **CONFIRMED**
- Valid `urlset` (no sitemap index or image sitemap), listing **20 clean URLs** (all `lastmod` `2026-07-29`):
  - Main (7): `/`, `/Company`, `/work`, `/Contact`, `/getstart`, `/case-study`, `/thank-you`
  - Marketing (7): `/marketing/seo`, `/marketing/social-media`, `/marketing/ppc`, `/marketing/content`, `/marketing/email`, `/marketing/mobile`, `/marketing/performance`
  - Technology (6): `/technology/software-engineering`, `/technology/mobile-app-development`, `/technology/custom-software-development`, `/technology/ai-solutions-development`, `/technology/data-engineering`, `/technology/graphic-designing`
- **Gaps:** Includes `/thank-you` (`priority 0.5`) which conversion pages typically omit or `noindex`; omits individual case study pages (which are query-based `/case-study?id=1|2|3`).

### 8.3 Google Configuration — **CONFIRMED / UNKNOWN**
- **CONFIRMED:** GTM ID `GTM-ML6HPB84` (`index.html:508`, `thank-you.html:23`) and Search Console verification meta tag (`index.html:510`).
- **UNKNOWN:** Google Analytics 4 (`GA4`) measurement ID inside GTM, GTM triggers/tags, actual Google index coverage, Search Console indexing status, and DNS verification records.

### 8.4 Per-Page SEO Audit — **CONFIRMED**

| Page | `<title>` | Meta Desc (Len) | Canonical | Robots Meta | OG & Twitter | H1 | JSON-LD Types | Key SEO Issues |
|---|---|---|---|---|---|---|---|---|
| `index.html` | `PJN Technologies \| Digital Transformation & Tech Solutions` | 133 chars | `https://pjntech.com/` | `index, follow, ...` | Complete | 1 (`Digital Transformation & Tech Solutions`) | `Organization` (x2!), `WebSite` (x2!), `ItemList` (`SiteNavigationElement`) | Duplicate conflicting `Organization` (`foundingDate` 2020 vs 2012) & `WebSite`; `SearchAction` targets nonexistent `/search?q=` |
| `Company.html` | `About Us - PJN Technologies` | 131 chars | `https://pjntech.com/Company` | **Missing** | **Missing** | 1 (`About PJN Technologies`) | `BreadcrumbList` only | Missing OG/Twitter/Robots meta & `AboutPage` schema (present in `Company_animation.html`) |
| `Company_animation.html` | `About PJN Technologies - Company Profile \| Digital Marketing Solutions` | 125 chars | `https://pjntech.com/Company` | `index, follow, ...` | Present (twitter:url has `.html`) | 1 | `AboutPage` (url has `.html`), `Organization` | Orphan duplicate file sharing canonical `/Company` |
| `work.html` | `Our Works & Portfolio - PJN Technologies` | 132 chars | `https://pjntech.com/work` | `index, follow, ...` | Complete | 1 (`Our Work`) | `BreadcrumbList`, `CollectionPage` (`.html` url + dummy `"TechMart Platform"`), `Organization` | Portfolio items rendered client-side only; JSON-LD lists wrong fallback project & `.html` URL |
| `case-study.html` | `Case Studies & Success Stories - PJN Technologies` | 133 chars | `https://pjntech.com/case-study` | `index, follow, ...` | Complete | 1 (**empty in SSR HTML**, populated by JS) | `BreadcrumbList`, `Article`, `Organization` | Crawlers without full JS/query handling see empty H1/content; `?id=1..3` not distinct crawlable URLs |
| `Contact.html` | `Contact Us - PJN Technologies` | 150 chars | `https://pjntech.com/Contact` | `index, follow, ...` | Complete | 1 (**empty `<h1></h1>` at line 240!**) | `BreadcrumbList`, `ContactPage` (`.html` url), `Organization` | Empty `<h1>`; JSON-LD `url` has `.html` |
| `getstart.html` | `Get Started - PJN Technologies` | 129 chars | `https://pjntech.com/getstart` | `index, follow, ...` | Copy-pasted `"Contact PJN Technologies"` | 1 (**empty `<h1></h1>` at line 240!**) | `BreadcrumbList`, `ContactPage` (points to `/Contact.html`!), `Organization` | Empty `<h1>`; OG/Twitter/JSON-LD copy-pasted from `Contact.html` |
| `thank-you.html` | `Thank You - PJN Technologies` | **Missing** (matcher hit `name="viewport"` length 0 / none) | `https://pjntech.com/thank-you` | **Missing** | **Missing** | 1 (`Thank You!`) | None | Included in `sitemap.xml` without `noindex` |
| `marketing/*.html` (7) | Unique per page | 167–256 chars (slightly >160) | Clean URL `https://pjntech.com/marketing/...` | `index, follow, ...` | Complete | 1 per page | `Service` on all 7; `BreadcrumbList` only on `social-media.html` | Missing `BreadcrumbList` on 6 of 7; meta descriptions >160 chars; no GTM |
| `technology/*.html` (6) | Unique per page | 194–215 chars (>160) | Clean URL `https://pjntech.com/technology/...` | `index, follow, ...` | Complete | 1 per page | `Service` on 4 (`ai`, `custom`, `mobile-app`, `software`); **0 JSON-LD** on `data-engineering` & `graphic-designing` | Missing `BreadcrumbList` on all 6; missing JSON-LD on 2; inflated `AggregateRating` on `ai` (4.9/120) & `mobile-app` (4.8/150) vs `index.html` (5.0/28); no GTM |

- **CONFIRMED (Image Alt Text):** All `<img>` elements in all 21 main pages have `alt` attributes (`noAlt: 0`), though `index.html:1002` has a copy-paste error: Kashyapa Brahma's avatar has `alt="Emily Rodriguez"`, and nav logos use generic `alt="Logo"`.

---

## 9. URL and Sitemap Inventory

- **CONFIRMED (URL Rules via `vercel.json:1–197`):**
  - **Protocol & Host:** Apex domain `https://pjntech.com` (`www.pjntech.com` permanently redirects to `https://pjntech.com`).
  - **Extensions:** Extensionless clean URLs; all `/*.html` paths permanently redirect to clean URLs (`/index.html` → `/`).
  - **Trailing Slashes:** Canonical URLs, `sitemap.xml`, and `vercel.json` rewrites have **no trailing slash** (except `/`).
  - **Case Sensitivity (CRITICAL):** `/Contact` and `/Company` use **capital `C`** in `vercel.json`, `sitemap.xml`, `robots.txt`, canonical tags, and internal `<a href>` links. Linux/Vercel hosting and Next.js App Router are **case-sensitive**!
  - **Query Parameters:** `/case-study?id=1`, `?id=2`, `?id=3`.
  - **Indexed Status:** **UNKNOWN** from repo files alone (must verify in Google Search Console; `SCHEMA-VALIDATION-REPORT.md` records a Jan 23, 2026 Rich Results Test check, not full Search Console indexation).

---

## 10. Contact Forms and Email Architecture

### 10.1 Inventory of All Forms & Email Entry Points — **CONFIRMED**
1. **`Contact.html` (`lines 293–338, 444–493`)** — Primary Contact Form (`#contactForm`)
2. **`getstart.html` (`lines 293–366, 470–519`)** — Get Started Form (`#contactForm`)
3. **`index.html` (`lines 1088–1099`)** — Inline consultation CTA (`#contact` section) — **non-functional HTML only**
4. **Email string in `autoresponse` (`getstart.html:321`) & docs:** `contact@pjntech.com` (no `mailto:` links exist in any HTML file).

### 10.2 Primary Form Analysis (`Contact.html`) — **CONFIRMED**
- **HTML Fields & Validation (`Contact.html:293–325`):**
  - `first_name` (`#Fname`, `type="text"`, `required`)
  - `last_name` (`#Lname`, `type="text"`, optional)
  - `user_email` (`#email`, `type="email"`, `required`)
  - `user_phone` (`#phone`, `type="tel"`, `required`)
  - `message` (`#message`, `<textarea>`, optional)
  - Validation: Browser HTML5 `required` / `type="email"` only. No server-side validation, no rate limiting, no CSRF/honeypot/CAPTCHA.
- **Libraries & Actual Email-Sending Method:**
  - **EmailJS Browser SDK v4** loaded from `https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js` (`Contact.html:333`).
  - Does **NOT** use direct Gmail API OAuth in repo code, does **NOT** use Nodemailer/SMTP, does **NOT** use Google Apps Script, and does **NOT** use any Vercel serverless function.
- **Configuration Requirements (`Contact.html:336, 457–466`):**
  - Client-side hardcoded values (exposed in public HTML):
    - `EmailJS Public Key`: `[REDACTED]` (`line 336` & `line 466`)
    - `EmailJS Service ID`: `[REDACTED]` (`line 466`)
    - `EmailJS Template ID`: `[REDACTED]` (`line 466`)
  - Template payload keys sent: `name` (`Fname + " " + Lname`), `email`, `user_phone`, `message`, `title` (`"Contact Form Submission"`).
  - **No `.env` file** exists in the repository; no environment variables are used.
- **Current Request Flow:**
  ```
  Browser (Contact.html #contactForm)
    → HTML5 constraint validation
    → JS submit listener (e.preventDefault())
    → emailjs.send(serviceId, templateId, templateParams, publicKey) [HTTPS POST to api.emailjs.com]
    → EmailJS server authenticates with linked email provider (LIKELY Gmail via OAuth in EmailJS dashboard)
    → Recipient inbox (configured inside EmailJS dashboard)
  ```
- **Error Handling (`Contact.html:468–491`):**
  - On HTTP 200 (`response.status === 200`): redirects browser to `thank-you`.
  - On non-200 or rejected Promise: writes `"Error: " + (error.text || error.message || "Failed to send message")` in red (`#ef4444`) into `#response` and logs full error to browser `console.error`. Actual provider error text returned by EmailJS **is displayed directly to end users**.

### 10.3 Secondary Form Analysis (`getstart.html`) — **CONFIRMED**
- **HTML Markup (`getstart.html:293–366`):** Configured for **Web3Forms** (`action="https://api.web3forms.com/submit"`, hidden `access_key` `[REDACTED]`, `subject`, `from_name`, `autoresponse`, `redirect="https://pjntech.com/thank-you.html"`, `<div class="h-captcha" data-captcha="true"></div>`, and `<script src="https://web3forms.com/client/script.js" async defer></script>`).
- **Broken JS Override (`getstart.html:470–519`):** Attaches `form.addEventListener('submit', async (e) => { e.preventDefault(); ... await emailjs.send(...); })` **without including the EmailJS `<script>` tag**, breaking both Web3Forms and EmailJS.

### 10.4 Root Causes of Current Email Errors
1. **Why `"Gmail API"` error appears on `/Contact` — LIKELY:** The EmailJS Service ID hardcoded in `Contact.html:466` is linked in the EmailJS dashboard to a **Gmail service**. EmailJS uses OAuth2 to send via the Gmail API on the account owner's behalf. In Google Workspace / Gmail integrations with EmailJS, OAuth tokens commonly fail with `412 Gmail_API: Invalid grant` or `Request had insufficient authentication scopes` when the user changes their Google password, revokes app access, switches Google security settings, or the OAuth consent/scope expires. Because `Contact.html:484` prints `error.text` verbatim, the user sees the EmailJS `"Gmail_API: ..."` error message directly on the page. *(Requires checking the EmailJS dashboard to confirm.)*
2. **Why `/getstart` fails — CONFIRMED:** `emailjs` is undefined (`getstart.html` omits the EmailJS SDK script while blocking the Web3Forms form POST).
3. **Why homepage CTA fails — CONFIRMED:** `index.html:1092–1097` has no `<form>` or JS handler.
4. **Next.js Migration Compatibility:** Client-side EmailJS (`@emailjs/browser`) *could* run in a Next.js Client Component, **but** keeping it is discouraged: it exposes keys in client JS, relies on third-party EmailJS→Gmail OAuth fragility, lacks server-side validation/rate-limiting, and cannot safely hold SMTP/API credentials. Moving email sending to a **Next.js Route Handler (`POST /api/contact`)** with server-only environment variables (`RESEND_API_KEY` or `SMTP_*`) solves both reliability and security.

---

## 11. Current Bugs, Errors, and Risks

| Severity | Finding | Location | Status |
|---|---|---|---|
| **Critical** | `/getstart` form throws `ReferenceError: emailjs is not defined` and blocks Web3Forms POST | `getstart.html:293–366, 470–519` | **CONFIRMED** |
| **Critical** | `/Contact` form fails on EmailJS → Gmail OAuth token/scope failure and exposes raw provider error text to users | `Contact.html:466–487` | **CONFIRMED** (code) / **LIKELY** (Gmail OAuth root cause) |
| **High** | Homepage `"Request a consult"` CTA has no `<form>` or JS handler (dead UI) | `index.html:1088–1099` | **CONFIRMED** |
| **High** | 6 broken partner logo URLs in marquee duplicate group | `index.html:641–663` | **CONFIRMED** |
| **High** | Broken footer logo `/assets/logo.png` (missing file) | `technology/ai-solutions-development.html:668,714` | **CONFIRMED** |
| **High** | Mobile nav `"Company"` link routes to `case-study` instead of `Company` | `Company.html:136` | **CONFIRMED** |
| **High** | `Contact.html` and `getstart.html` have empty `<h1></h1>` tags | `Contact.html:240`, `getstart.html:240` | **CONFIRMED** |
| **Medium** | Hardcoded EmailJS keys/IDs and Web3Forms access key in public client HTML; zero spam/rate-limiting on `/Contact` | `Contact.html:336,466`, `getstart.html:297,492` | **CONFIRMED** |
| **Medium** | `index.html` has a forced 3-second loading screen overlay (`opacity: 0` on `#mainContent`) hurting LCP | `index.html:244–264, 472–479, 1214` | **CONFIRMED** |
| **Medium** | GTM (`GTM-ML6HPB84`) missing on 19 of 21 pages | Only in `index.html`, `thank-you.html` | **CONFIRMED** |
| **Medium** | Footer `"Product"`, `"Company"`, `"Terms"`, `"Privacy"`, `"Cookies"`, `"Contact"` links on homepage all point to `#`; GitHub/Twitter icons in `Company.html` & `case-study.html` point to `#` | `index.html:1152–1201`, `Company.html:393,400,433,440`, `case-study.html:384,391,424,431` | **CONFIRMED** |
| **Medium** | Duplicate/conflicting JSON-LD (`Organization`, `WebSite`, nonexistent `/search?q=`), `.html` URLs in JSON-LD, copy-pasted OG/JSON-LD in `getstart.html` | `index.html`, `Contact.html`, `getstart.html`, `work.html`, `Company_animation.html` | **CONFIRMED** |
| **Medium** | `thank-you.html` line 118 `"Get Started"` links to `Contact` and line 139 redirects to `index.html` instead of `/` | `thank-you.html:118,139` | **CONFIRMED** |
| **Low** | Unclosed/extra `</div>` tags; leftover ArcTask JS (`chart.js`, `lucide.js`) on Contact/GetStarted; 6.2 MB unused photo & ~1.7 MB backup assets | `index.html:934,1207`, `Contact.html:496–800`, `assets/Featured/karunya ram.jpg`, `assets/New folder/` | **CONFIRMED** |

---

## 12. Design, Responsive, Accessibility, and Performance Audit

- **CONFIRMED — Design & Consistency:** Consistent dark-mode aesthetic (`bg-black text-white`, blue/purple/teal gradients), but navigation bars differ between `index.html`/`marketing`/`technology` (`h-44` oversized logo) and `Contact`/`getstart` (fixed `h-10` nav), and footer layouts differ between `index.html` (5-col) and all subpages (single-bar).
- **CONFIRMED — Responsive Behaviour:** Uses Tailwind `sm:` / `md:` / `lg:` grids and a mobile menu drawer; however, `index.html` hides the Cobe 3D globe below `lg` (`hidden lg:flex`, `line 728`), and `Contact.html` / `getstart.html` have `border-r` on the left panel (`line 265`) even when stacked vertically on mobile (`grid md:grid-cols-2`).
- **CONFIRMED — Accessibility Issues:**
  - Empty `<h1>` on `Contact.html:240` and `getstart.html:240`; `case-study.html:258` H1 empty until JS hydration.
  - Form inputs in `Contact.html:297–318` and `getstart.html:330–351` have **no `<label>` elements** (placeholders only).
  - `#mobileMenuButton` lacks `aria-expanded="false"` on initial render and lacks `aria-controls="mobileMenu"`.
  - Mismatched alt text (`index.html:1002` `"Emily Rodriguez"` for Kashyapa Brahma); generic `alt="Logo"`.
  - Low-contrast gray text (`text-gray-500` / `text-gray-600` on `bg-black` in `thank-you.html:113,123` and footers).
  - Non-interactive feature cards on `index.html:690–723` have `cursor-pointer` without links or buttons.
- **CONFIRMED — Performance Baseline:**
  - Tailwind Play CDN (`cdn.tailwindcss.com`) parses & compiles CSS in the browser on every page load (not recommended for production).
  - `index.html` blocks visual reveal for **3,000 ms** via `#loadingScreen` + `#mainContent { opacity: 0 }`, plus embeds a heavy third-party Spline iframe and Skypack Cobe WebGL canvas.
  - Only `index.html` partner logos use `loading="lazy"`; images lack explicit `width`/`height` attributes (CLS risk) and remain unoptimized PNG/JPGs (except 1 WebP).
  - Unused `chart.js` & `lucide.js` bundles loaded on `Contact.html` and `getstart.html`.

---

## 13. What Must Be Preserved

1. **All 20 public clean URLs and exact casing** (`/`, `/Company`, `/work`, `/Contact`, `/getstart`, `/case-study`, `/thank-you`, 7 `/marketing/*`, 6 `/technology/*`).
2. **Domain & Protocol Canonicalization:** `https://pjntech.com` (301/308 redirect from `www.pjntech.com` to apex `pjntech.com`).
3. **Legacy `.html` → Clean URL Permanent Redirects** (all 20 mappings in `vercel.json:97–196`).
4. **Google Tag Manager ID (`GTM-ML6HPB84`)** and **Google Search Console verification** (`google-site-verification` token `_I-Erxl0arLIgNR8a0AIf0EZZ-3HaV2N9cbflsBYlW8`), expanded cleanly to all pages via Next.js root layout.
5. **`robots.txt` & `sitemap.xml` coverage** (migrated to Next.js `app/robots.ts` and `app/sitemap.ts` or static equivalents outputting the exact same allowed paths and URLs, plus clean case-study URLs if expanded).
6. **Core Brand Copy, Service Offerings, Portfolio Data (`projects.json`), Testimonials, and FAQ Content.**
7. **Structured Data Types:** `Organization`, `WebSite`, `SiteNavigationElement`, `BreadcrumbList`, `CollectionPage`, `AboutPage`, `ContactPage`, `Service`, and `Article` (cleaned of duplicates and `.html` URLs).
8. **Security Headers** from `vercel.json:198–220`.

---

## 14. What Should Be Improved or Replaced

- **Replace static HTML + Tailwind Play CDN** with **Next.js App Router + TypeScript + build-time Tailwind CSS**.
- **Replace duplicated headers/footers** with shared `<Navbar />` and `<Footer />` components, eliminating broken `#` links and the mobile `"Company" → case-study` bug.
- **Remove the 3-second artificial loading screen** on the homepage; render above-the-fold hero content immediately for strong LCP.
- **Replace broken/insecure client-side EmailJS/Web3Forms forms** with a unified, Zod-validated **Next.js Server Route (`POST /api/contact`)** + transactional email provider (or properly secured SMTP) with honeypot/Turnstile/rate-limiting, plus fix the homepage consultation CTA.
- **Fix SEO defects:** Populate unique `<h1>`, `<title>`, `<meta description>` (≤160 chars), OG/Twitter, and canonical URLs via Next.js `generateMetadata` / `metadata`; fix `Contact`, `getstart`, and `case-study` empty H1s; deduplicate `index.html` JSON-LD and remove nonexistent `/search?q=` `SearchAction`; server-render `/work` and `/case-study` so crawlers receive full HTML; optionally support clean `/case-study/[slug]` while keeping `/case-study?id=1|2|3` working.
- **Clean up & optimize assets:** Fix the 6 broken partner logos + `/assets/logo.png`, compress/convert images via `next/image`, remove unused `assets/New folder/`, `123.png`, `345.png`, `6.2 MB` unused photo, and delete `tests/` from production routing.

---

## 15. Recommended Next.js Technology Stack

- **Framework:** **Next.js 15 (App Router)** with **React 19** and **TypeScript** (strict mode) — enables Server Components by default for SEO-critical HTML rendering, built-in `Metadata` API, `app/sitemap.ts`, `app/robots.ts`, `next/image`, `next/font`, and native Route Handlers on Vercel.
- **Styling:** **Tailwind CSS v4 (or v3.4 build-time PostCSS)** with CSS design tokens in `globals.css` — matches existing Tailwind utility conventions without the Play CDN runtime penalty.
- **Fonts:** `next/font/google` (`Inter`, `Plus_Jakarta_Sans`, `Geist`) — self-hosted by Next.js with zero layout shift.
- **Icons:** `lucide-react` (tree-shakable React SVGs) + custom brand SVGs — replaces heavy Font Awesome & Material Symbols CDN stylesheets.
- **Validation:** `zod` — shared schema validation on both client form and `POST /api/contact` server route.
- **Email Delivery:** **Resend** (`resend` SDK) or **Nodemailer** (`nodemailer` with authenticated SMTP / Google Workspace App Password or OAuth). *(See Section 19 comparison.)*
- **Anti-Spam:** Cloudflare Turnstile (or honeypot + Upstash/in-memory rate limiting) on `/api/contact`.

---

## 16. Proposed Next.js Folder Structure

```text
src/
├── app/
│   ├── layout.tsx                  # Root layout: fonts, GTM, GSC verification, Navbar, Footer
│   ├── page.tsx                    # / (Homepage)
│   ├── not-found.tsx               # Custom 404 page
│   ├── error.tsx                   # Error boundary
│   ├── robots.ts                   # Generates /robots.txt
│   ├── sitemap.ts                  # Generates /sitemap.xml
│   ├── Company/
│   │   └── page.tsx                # /Company (preserves exact uppercase route)
│   ├── Contact/
│   │   └── page.tsx                # /Contact (preserves exact uppercase route)
│   ├── work/
│   │   └── page.tsx                # /work (SSR from src/data/projects.ts)
│   ├── case-study/
│   │   └── page.tsx                # /case-study?id=... (SSR via searchParams)
│   ├── getstart/
│   │   └── page.tsx                # /getstart
│   ├── thank-you/
│   │   └── page.tsx                # /thank-you (robots: noindex, follow)
│   ├── marketing/
│   │   └── [slug]/
│   │       └── page.tsx            # Static params for seo, ppc, social-media, content, email, mobile, performance
│   ├── technology/
│   │   └── [slug]/
│   │       └── page.tsx            # Static params for 6 technology pages
│   └── api/
│       └── contact/
│           └── route.ts            # POST /api/contact (server-side validation + email)
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx              # Client Component (mobile menu drawer)
│   │   └── Footer.tsx              # Server Component
│   ├── forms/
│   │   ├── ContactForm.tsx         # Client Component shared by /Contact & /getstart
│   │   └── ConsultCtaForm.tsx      # Client Component for homepage CTA
│   ├── home/
│   │   ├── HeroVisual.tsx          # Lazy-loaded Client Component (Spline / Three.js / Cobe)
│   │   ├── PartnerMarquee.tsx
│   │   └── FaqSection.tsx
│   ├── services/
│   │   └── ServicePageTemplate.tsx # Shared layout for marketing & technology pages
│   └── seo/
│       └── JsonLd.tsx              # Typed JSON-LD injector
├── data/
│   ├── projects.ts                 # Migrated from projects.json
│   ├── marketing-services.ts       # Structured data for 7 marketing pages
│   └── technology-services.ts      # Structured data for 6 technology pages
└── lib/
    ├── validation/
    │   └── contact.ts              # Shared Zod schema
    └── email/
        └── send-contact-email.ts   # Server-only mail service
public/
├── assets/                         # Cleaned, optimized images (preserving URLs like /assets/logo-main.png)
└── projects.json                   # Optional backward-compatible static copy if needed
```

---

## 17. Old-to-New URL Mapping

| Old Public URL | Old File | New Next.js Route | Redirect / Preservation Rule |
|---|---|---|---|
| `/` & `/index.html` | `index.html` | `src/app/page.tsx` (`/`) | `/index.html` → `/` (301/308) |
| `/Company` & `/Company.html` | `Company.html` | `src/app/Company/page.tsx` (`/Company`) | Exact uppercase `/Company`; `/Company.html`, `/company` → `/Company` (301) |
| `/Company_animation` | `Company_animation.html` | *(Retire)* | 301 redirect `/Company_animation(.html)` → `/Company` |
| `/work` & `/work.html` | `work.html` | `src/app/work/page.tsx` (`/work`) | `/work.html` → `/work` (301) |
| `/Contact` & `/Contact.html` | `Contact.html` | `src/app/Contact/page.tsx` (`/Contact`) | Exact uppercase `/Contact`; `/Contact.html`, `/contact` → `/Contact` (301) |
| `/getstart` & `/getstart.html` | `getstart.html` | `src/app/getstart/page.tsx` (`/getstart`) | `/getstart.html` → `/getstart` (301) |
| `/case-study` & `/case-study.html` | `case-study.html` | `src/app/case-study/page.tsx` (`/case-study?id=1\|2\|3`) | `/case-study.html` → `/case-study` (301); preserve `?id=` query support |
| `/thank-you` & `/thank-you.html` | `thank-you.html` | `src/app/thank-you/page.tsx` (`/thank-you`) | `/thank-you.html` → `/thank-you` (301) |
| `/marketing/seo` (+ `.html`) | `marketing/seo.html` | `/marketing/[slug]` | `.html` → clean URL (301) |
| `/marketing/social-media` (+ `.html`) | `marketing/social-media.html` | `/marketing/[slug]` | `.html` → clean URL (301) |
| `/marketing/ppc` (+ `.html`) | `marketing/ppc.html` | `/marketing/[slug]` | `.html` → clean URL (301) |
| `/marketing/content` (+ `.html`) | `marketing/content.html` | `/marketing/[slug]` | `.html` → clean URL (301) |
| `/marketing/email` (+ `.html`) | `marketing/email.html` | `/marketing/[slug]` | `.html` → clean URL (301) |
| `/marketing/mobile` (+ `.html`) | `marketing/mobile.html` | `/marketing/[slug]` | `.html` → clean URL (301) |
| `/marketing/performance` (+ `.html`) | `marketing/performance.html` | `/marketing/[slug]` | `.html` → clean URL (301) |
| `/technology/software-engineering` (+ `.html`) | `technology/software-engineering.html` | `/technology/[slug]` | `.html` → clean URL (301) |
| `/technology/mobile-app-development` (+ `.html`) | `technology/mobile-app-development.html` | `/technology/[slug]` | `.html` → clean URL (301) |
| `/technology/custom-software-development` (+ `.html`) | `technology/custom-software-development.html` | `/technology/[slug]` | `.html` → clean URL (301) |
| `/technology/ai-solutions-development` (+ `.html`) | `technology/ai-solutions-development.html` | `/technology/[slug]` | `.html` → clean URL (301) |
| `/technology/data-engineering` (+ `.html`) | `technology/data-engineering.html` | `/technology/[slug]` | `.html` → clean URL (301) |
| `/technology/graphic-designing` (+ `.html`) | `technology/graphic-designing.html` | `/technology/[slug]` | `.html` → clean URL (301) |
| `/tests/*` | `tests/*.html` | *(Removed)* | Return 404/410 (already disallowed in `robots.txt`) |

---

## 18. SEO-Safe Migration Strategy

1. **Preserve Exact URLs & Trailing Slash Policy:** Configure `trailingSlash: false` in `next.config.ts`; implement all 20 `.html` → clean URL permanent redirects and `www.pjntech.com` → `https://pjntech.com` redirect in `next.config.ts` (`redirects()`) / Vercel Domain settings. Add lowercase `/company` → `/Company` and `/contact` → `/Contact` 301 redirects for user convenience while keeping canonicals at `/Company` and `/Contact`.
2. **Verification & Tag Manager:** Add `verification: { google: '_I-Erxl0arLIgNR8a0AIf0EZZ-3HaV2N9cbflsBYlW8' }` in root `app/layout.tsx` `metadata`, and load `GTM-ML6HPB84` once in `app/layout.tsx` via `next/third-parties/google` (`GoogleTagManager`) or Next `<Script>`.
3. **Metadata Parity & Cleanup:** Use `metadataBase: new URL('https://pjntech.com')`. Provide unique `title`, `description` (120–160 chars), `alternates.canonical`, `openGraph`, and `twitter` metadata per route—fixing `getstart`'s copy-pasted tags and keeping `/assets/logo-main.png` available at that exact path for `og:image`. Set `robots: { index: false, follow: true }` on `/thank-you` only if business confirms it shouldn't rank (or preserve `index, follow` until confirmed).
4. **Sitemap & Robots:** Generate `sitemap.xml` via `src/app/sitemap.ts` containing all 20 canonical URLs (excluding `/tests/*`), and `robots.txt` via `src/app/robots.ts` preserving `Disallow: /tests/` and `Sitemap: https://pjntech.com/sitemap.xml`.
5. **Structured Data Cleanup:** Keep `Organization` (consolidated to 1 valid block), `WebSite` (without broken `/search?q=` target), `ItemList`/`SiteNavigationElement`, `BreadcrumbList` on every non-home route, `AboutPage`, `ContactPage`, `CollectionPage` (populated from `projects.ts` instead of `"TechMart Platform"`), `Article`, and `Service` (fix `ai-solutions-development` & `mobile-app-development` `AggregateRating` consistency).
6. **SSR for Portfolio & Case Studies:** Render `/work` and `/case-study?id=...` on the server so search engines see full `<h1>`, project descriptions, and metadata without waiting for client `fetch()`.

---

## 19. Contact Form and Email Migration Strategy

### Comparison of Options for Next.js

| Option | Pros | Cons | Recommendation |
|---|---|---|---|
| **Option A: Next.js `POST /api/contact` + Resend** | Server-side validation & rate limiting; no exposed keys; reliable transactional delivery + auto-reply; zero OAuth token expiry; free tier (3,000 emails/mo) | Requires domain DNS verification (SPF/DKIM) on Hostinger | **Recommended** |
| **Option B: Next.js `POST /api/contact` + Nodemailer (SMTP / Google Workspace)** | Uses existing PJN mailbox directly | Requires Google Workspace App Password or OAuth refresh token management; subject to Gmail daily sending limits & auth expiry | Viable fallback if DNS changes aren't possible |
| **Option C: Keep EmailJS / Web3Forms** | Minimal code change | Exposes client keys; EmailJS free tier still breaks whenever Gmail OAuth token expires; Web3Forms auto-reply requires paid Pro plan (`WEB3FORMS-SETUP-GUIDE.md:29`) | **Not Recommended** |

### Recommended Implementation Architecture
```text
Browser Form (ContactForm.tsx / ConsultCtaForm.tsx)
  → Client Zod validation + Turnstile token + Honeypot field
  → POST /api/contact
  → Server rate limiter + Turnstile verification + Zod sanitization
  → Resend SDK (RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL in Vercel env vars)
      ├── Email 1: Lead notification to PJN team (replyTo = user's email)
      └── Email 2: Confirmation auto-reply to user
  → JSON { ok: true } → Client redirects to /thank-you
  → JSON { ok: false, error: "Friendly message" } (raw provider errors logged server-side only)
```
- **Required Server-Only Env Vars (never prefixed with `NEXT_PUBLIC_`):** `RESEND_API_KEY` (or `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`), `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, `TURNSTILE_SECRET_KEY` (and `NEXT_PUBLIC_TURNSTILE_SITE_KEY` for the widget).

---

## 20. Testing and Quality Checklist

- **Route & Redirect Parity:** Verify HTTP 200 on all 20 clean URLs; verify 301/308 redirects on all 20 `.html` URLs, `www.pjntech.com`, `/company`, `/contact`, and `/Company_animation`. Verify `/tests/*` returns 404.
- **SEO Parity:** Compare `<title>`, `<meta name="description">`, `<link rel="canonical">`, `robots`, OG/Twitter tags, `<h1>` count (=1 non-empty per page), and JSON-LD (via Rich Results Test) before and after launch; verify `/robots.txt` and `/sitemap.xml` match old structure; verify `GTM-ML6HPB84` fires on every page and `google-site-verification` meta tag exists on `/`.
- **Contact Forms & Email:** Test valid submission, invalid field validation, honeypot rejection, rate-limit response, error state UI (no raw stack traces/OAuth errors leaked), and live inbox delivery + auto-reply from `/Contact`, `/getstart`, and homepage CTA.
- **Responsive & Visual:** Test 375px mobile, 768px tablet, 1280px laptop, and 1440px+ desktop; verify mobile drawer toggles `aria-expanded`, zero horizontal overflow, and all images load with zero 404s.
- **Accessibility & Performance:** Run Lighthouse (`Performance ≥ 90`, `Accessibility ≥ 95`, `SEO = 100`), verify `<label>` associations on all form inputs, keyboard navigation, and `next/image` WebP/AVIF delivery.

---

## 21. Deployment and Rollback Plan

- **Deployment (Fits Current Vercel + Hostinger Setup — CONFIRMED/LIKELY):**
  1. Keep current production branch/deployment untouched while building the Next.js app on a dedicated branch (e.g., `feat/nextjs-redesign`).
  2. Use **Vercel Preview Deployments** to run the full Section 20 checklist against the preview URL.
  3. Configure server-only environment variables (`RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, etc.) in the **Vercel Dashboard** (Production + Preview).
  4. Verify DNS records in Hostinger if configuring SPF/DKIM for Resend (do not alter A/CNAME records pointing to Vercel).
  5. Merge to `main` (or promote the verified production deployment in Vercel).
  6. Immediately run smoke checks on `https://pjntech.com/` (`sitemap.xml`, `robots.txt`, `/Contact`, `/getstart`, `/marketing/seo`, `/technology/ai-solutions-development`).
- **Rollback Plan (< 2 minutes on Vercel):**
  - In Vercel Dashboard → Deployments, click **Instant Rollback** to promote the last known-good static HTML deployment immediately.
  - Because no DNS records or Search Console URL paths change, rollback is instantaneous with zero SEO downtime.

---

## 22. Open Questions and Items Requiring Manual Verification

| Item | Current Status | How to Verify |
|---|---|---|
| Live production host & DNS (`pjntech.com`) | **LIKELY** Vercel + Hostinger DNS | Check Hostinger DNS panel and response headers (`x-vercel-id`, `server`) on live `https://pjntech.com` |
| Exact EmailJS `"Gmail API"` error string & dashboard state | **LIKELY** expired/revoked Gmail OAuth in EmailJS | Log in to EmailJS dashboard (`service_...`), inspect Gmail service connection status & email logs |
| Web3Forms account activation status | **UNKNOWN** | Check Web3Forms inbox/account for the `access_key` used in `getstart.html:297` |
| Google Search Console indexed URLs & coverage | **UNKNOWN** | Log in to Google Search Console for `https://pjntech.com` and inspect Pages, Sitemaps, and Enhancements |
| GTM (`GTM-ML6HPB84`) internal tags & GA4 ID | **UNKNOWN** | Log in to Google Tag Manager and inspect container `GTM-ML6HPB84` |
| Target recipient email inbox (`contact@pjntech.com` vs personal Gmail) | **UNKNOWN** | Confirm with business owner which inbox should receive leads and which domain mailbox can be verified for SPF/DKIM |
| Policy on `/thank-you` indexing & legal pages (`Terms`, `Privacy`, `Cookies`) | **UNKNOWN** | Confirm whether legal pages will be written or placeholder footer links removed, and whether `/thank-you` should be `noindex` |
| Case study URL strategy (`/case-study?id=1` vs `/case-study/[slug]`) | **UNKNOWN** | Confirm if `?id=1,2,3` are externally linked or in GSC before adding slug aliases |

---

## 23. Prioritized Implementation Roadmap

| Priority | Task | Reason | Files/Areas Affected | Dependency | Acceptance Criteria |
|---|---|---|---|---|---|
| **P0** | Verify EmailJS/Gmail error & target recipient inbox | Confirm business email destination and DNS access before writing mail backend | External dashboards (EmailJS, Hostinger DNS, Google Workspace) | Owner account access | Recipient inbox confirmed; SPF/DKIM/SMTP strategy chosen |
| **P0** | Audit live GSC & GTM `GTM-ML6HPB84` baseline | Establish exact indexed URLs and active analytics tags prior to migration | Google Search Console, GTM | Owner account access | Baseline CSV of indexed URLs and GA4/GTM tags exported |
| **P1** | Initialize Next.js App Router + TypeScript + Tailwind project on feature branch | Foundation for redesign without disrupting live static site | `package.json`, `tsconfig.json`, `next.config.ts`, `src/app/` | None | `next build` passes; old static site stays live on `main` |
| **P1** | Configure `next.config.ts` redirects, headers, and `trailingSlash: false` | Preserve `www` → apex redirect, 20 `.html` → clean URL redirects, and security headers | `next.config.ts` | P1 project init | All 20 `.html` URLs and `www` redirect permanently (301/308) to exact canonical clean URLs |
| **P1** | Build shared `<Navbar />`, `<Footer />`, and root layout with GTM & GSC verification | Fix mobile `"Company" → case-study` bug, missing GTM on 19 pages, and broken `#` links | `src/app/layout.tsx`, `src/components/layout/` | P1 project init | Identical nav/footer on all routes; `GTM-ML6HPB84` on all pages; verification tag on `/` |
| **P1** | Implement `POST /api/contact` + `ContactForm` + `ConsultCtaForm` | Fix broken `/Contact` EmailJS/Gmail error, broken `/getstart` script conflict, dead homepage CTA, and exposed keys | `src/app/api/contact/route.ts`, `src/components/forms/`, `src/lib/` | P0 email decision | All 3 forms validate client+server, protect against spam, send real email + auto-reply, and redirect to `/thank-you` without exposing secrets |
| **P1** | Migrate all 20 public routes + dynamic `/marketing/[slug]` & `/technology/[slug]` | Achieve 100% URL and content parity using Server Components | `src/app/**/page.tsx`, `src/data/` | P1 layout | Every route in Section 17 returns HTTP 200 with full SSR HTML |
| **P2** | Implement SEO metadata, `robots.ts`, `sitemap.ts`, and cleaned JSON-LD | Fix empty H1s, duplicate JSON-LD, `/search?q=` target, `.html` URLs, and copy-pasted OG tags | `src/app/robots.ts`, `src/app/sitemap.ts`, `src/components/seo/JsonLd.tsx` | P1 routes | Rich Results Test passes with 0 errors; every page has 1 unique non-empty `<h1>`, canonical, OG/Twitter, and valid schema |
| **P2** | Clean, rename, and optimize assets with `next/image` | Fix 6 broken partner logos, broken `/assets/logo.png`, and remove ~8 MB of unused/oversized images | `public/assets/`, components | P1 routes | 0 broken images in console/network; `/assets/logo-main.png` preserved for OG; unused files removed |
| **P2** | Remove 3s loading screen & lazy-load WebGL/Spline visuals | Fix severe LCP delay and accessibility/contrast/label issues | `src/app/page.tsx`, `HeroVisual.tsx` | P1 routes | Lighthouse Performance ≥ 90, Accessibility ≥ 95, SEO = 100 |
| **P3** | Full QA on Vercel Preview & Production Cutover | Validate zero regressions before replacing live site | Vercel Preview → Production | All P1/P2 tasks | All Section 20 checklist items pass; production smoke test green; rollback tested/ready |
