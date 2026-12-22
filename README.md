# Ahmad Dhafin Al Farisy — Portfolio

Personal portfolio website built with **Daylight Editorial Bento** aesthetic, **Next.js 15 static export**, **Tailwind CSS v4**, and **Framer Motion**, ready for free zero-pause hosting on **GitHub Pages** (`https://dhafin-dev.github.io/`).

## Features
- **Interactive Hero Field-Card Stack** — cycle through Duta FST UNAIR 2026, 2× Intl Gold Medalist, and Top 5 Duta SDGs UNAIR 2026.
- **Filterable Work Bento & Index View** — URL-synced `?category=` filters (`All`, `Full-Stack`, `AI & Web`, `Robotics & IoT`) + Grid/Index view switcher.
- **SYS.LAB Live Playground** — interactive LaundryLog QR Receipt generator, TanyaRT RAG assistant preview, and MERI Robot telemetry switcher.
- **Two-Worlds Ledger** — toggle between Engineering Stack (with clickable project highlighting) and Leadership & SDGs.
- **Case Studies, About & 404** — static routes generated via `generateStaticParams()`.
- **Global Contact Modal & Motion Control** — one-click email copy (`ahmdhafin@gmail.com`), social links (`@Dhafin-dev`, `in/ahmdhafin`, `@ahmdhafin`), and persistent `system / full / reduced` motion setting.

## Local Development
```bash
npm install
npm run dev
```

## Static Build (GitHub Pages)
```bash
npm run build
```
Outputs static files to `./out/`. Push to `main` on `Dhafin-dev/Dhafin-dev.github.io` with GitHub Pages source set to **GitHub Actions** to deploy automatically.
