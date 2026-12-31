<div align="center">

# PoE Budget Calculator

**Plan IEEE 802.3af / 802.3at / 802.3bt switch power budgets with popular presets, cable length derating, port allocation charts, and instant exports.**

[![Live Demo](https://img.shields.io/badge/Live-poe.obkworks.tr-2563eb?style=for-the-badge&logo=vercel&logoColor=white)](https://poe.obkworks.tr)
[![Vue 3](https://img.shields.io/badge/Vue-3.5-42b883?style=for-the-badge&logo=vue.js&logoColor=white)](https://vuejs.org/)
[![Vite](https://img.shields.io/badge/Vite-6-646cff?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38bdf8?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Chart.js](https://img.shields.io/badge/Chart.js-4.4-ff6384?style=for-the-badge&logo=chart.js&logoColor=white)](https://www.chartjs.org/)

[![Bilingual](https://img.shields.io/badge/i18n-EN_%7C_FA-3b82f6?style=flat-square)](#features)
[![Theme](https://img.shields.io/badge/Theme-Dark_%26_Light-0f172a?style=flat-square)](#features)
[![Client-Side](https://img.shields.io/badge/Architecture-100%25_Client--Side-1e40af?style=flat-square)](#security--privacy)
[![Zero Backend](https://img.shields.io/badge/Backend-None-64748b?style=flat-square)](#security--privacy)

</div>

---

## Overview

**PoE Budget Calculator** is a standalone, privacy-first single-page application for network engineers and IT teams. Compare real-world switch PoE budgets against connected device classes (`802.3af`, `802.3at`, `802.3bt`, or custom wattage), model cable length losses, catch port/budget overloads immediately, and export clean reports—entirely inside the browser.

> 🌐 **Live:** [https://poe.obkworks.tr](https://poe.obkworks.tr)

## Features

| Feature | Details |
| :--- | :--- |
| **6 popular switch presets + manual mode** | Includes Cisco Catalyst `9200L-24P-4G` & `2960-X-24PS-L`, Ubiquiti UniFi `USW-24-PoE` & `USW-Pro-24-PoE`, MikroTik `CRS328-24P-4S+RM`, and HPE Aruba `Instant On 1930 24G PoE+`, plus custom manual budget/port entry. |
| **Full IEEE 802.3 class support** | Classes `0–3` (802.3af), Class `4` (802.3at), Classes `5–6` (802.3bt Type 3), Classes `7–8` (802.3bt Type 4), and custom per-device wattage. |
| **IEEE Reserved vs. Typical Draw** | Side-by-side comparison of worst-case IEEE class reservation against real-world typical wattage. |
| **UPS Calculator integration & N+1 PSU** | Calculates estimated AC wall draw (~85% PSU efficiency) with a one-click link to `ups.obkworks.tr/ups-calculator?w=...`, plus an N+1 redundant PSU failover warning. |
| **Auto-recommend upgrade switch** | Automatically suggests the closest suitable switch from the catalog when load exceeds budget or available PoE ports. |
| **Visual switch front panel** | Color-coded, port-by-port faceplate showing assigned devices and free ports with hover tooltips. |
| **Cold-boot / Night IR spike margin** | Optional `0%–30%` headroom slider simulating simultaneous reboot or IR LED night-vision surges. |
| **Cable length derating** | Optional `0–100m` run length adjustment (`Cat5e`, `Cat6`, `Cat6A`) modeling copper resistance overhead at the PSE port. |
| **Budget & port-count validation** | Color-coded progress bar (blue / amber / red) plus clear warnings when wattage exceeds the switch budget or devices exceed available PoE ports. |
| **Interactive allocation chart** | Powered by Chart.js visualizing wattage drawn per device group alongside remaining headroom. |
| **Shareable URL query params** | Encodes switch selection, cable settings, and device rows directly into the URL for quick sharing. |
| **Sanitized exports** | Generates **PDF** (`jsPDF`), **Excel** (`.xlsx` via SheetJS `0.20.3`), **CSV**, and **TXT** reports with formula-injection escaping. |
| **Bilingual (EN / FA)** | Defaults to English with full RTL Persian support; always renders Latin digits (`123`) in both languages. |
| **Dark / Light theme** | Defaults to Dark Mode on first visit, saved in `localStorage`. |
| **Responsive & accessible** | Mobile-first layouts, circular scroll-progress Back-to-Top button, and a dedicated `/404` page. |

## Routes

| Path | Description |
| :--- | :--- |
| `/` | Landing page with tool overview, highlights, cross-links, and the **OBKWorks Ecosystem**. |
| `/poe-calculator` | Standalone PoE budget calculator, device list builder, chart, and export toolbar. |
| `/privacy` | Bilingual privacy policy covering client-side execution and `localStorage`. |
| `/contact` | Direct contact hub featuring Email, Telegram, LinkedIn, GitHub, and personal website. |
| `/404` | Custom styled 404 page with Header, Footer, Dark/Light mode, and bilingual navigation. |

## Tech Stack

- **Framework:** Vue 3 (Composition API) + Vite
- **Routing:** Vue Router 4
- **Styling:** Tailwind CSS (class-based dark mode, responsive RTL/LTR)
- **Internationalization:** `vue-i18n` v11
- **Charts:** `chart.js` + `vue-chartjs`
- **Exports:** `jspdf` v4, `jspdf-autotable` v5, SheetJS (`xlsx` 0.20.3)
- **Icons:** `lucide-vue-next`
- **Hosting:** Vercel (Static SPA)

## Fonts Setup

Rename `Vazirmatn[wght].woff2` to **`Vazirmatn.woff2`** (without square brackets) and place it at:

```text
public/fonts/Vazirmatn.woff2
```

## Security & Privacy

- Strict HTTP security headers configured via `vercel.json` (`HSTS`, `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, and strict `CSP`).
- Zero external CDN dependencies—fonts are loaded locally from `public/fonts/`.
- CSV/TXT/XLSX export sanitization neutralizes leading formula characters (`=`, `+`, `-`, `@`, `\t`, `\r`).

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Verify dependencies
npm audit
```

---

## Author & Contact

Built by **Omid Bolandy (obk)**

[![Website](https://img.shields.io/badge/Website-www.obkworks.tr-2563eb?style=flat-square&logo=googlechrome&logoColor=white)](https://www.obkworks.tr)
[![Email](https://img.shields.io/badge/Email-omidbolandy%40gmail.com-ea4335?style=flat-square&logo=gmail&logoColor=white)](mailto:omidbolandy@gmail.com)
[![Telegram](https://img.shields.io/badge/Telegram-%40obkWorksBot-26a5e4?style=flat-square&logo=telegram&logoColor=white)](https://t.me/obkWorksBot)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-in%2Fomid--bolandy-0a66c2?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/omid-bolandy)
[![GitHub](https://img.shields.io/badge/GitHub-omidbolandy-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/omidbolandy)
