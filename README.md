# House of Crave · Sanctuary of Riverine Gastronomie

A luxury, production-ready restaurant website built with **Next.js (App Router)**, **TypeScript (Strict Mode)**, and **Tailwind CSS**, transformed directly from the original Google Stitch fine-dining editorial design export.

---

## 🏛️ Architectural Overview & Design System

- **Typography**: Editorial pairing of **Bodoni Moda** (hero displays and classical serif headlines) and **Plus Jakarta Sans** (pristine body and micro-label typography).
- **Color Palette**: Warm Ivory foundation (`#FBF9F5`), Deep Obsidian Charcoal (`#1B1C1A`), and Muted Burnished Gold (`#775A19`).
- **Editorial Layout**: Faithfully preserves the original hero composition, the 12-column Gastronomic Triptych grid, the Ahilyabai Royal Loggia showcase, and the riverway cartography.
- **Image Optimization**: Self-hosted local assets in `public/images/` served via Next.js `<Image>` with priority loading, responsive srcsets, and blur transitions.
- **Reservation Protocol**: Integrated client validation submitting to `/api/reservations` with bespoke allocation inquiry receipts and non-automated review notices.

---

## 📁 Project Structure

```
house-of-crave/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── reservations/
│   │   │       └── route.ts       # Secure reservation API with reference generator
│   │   ├── contact/
│   │   │   └── page.tsx           # Dedicated Concierge, Hours & Waypoint page
│   │   ├── menu/
│   │   │   └── page.tsx           # Dedicated 11-Sequence Gastronomie Folio
│   │   ├── globals.css            # Tailwind layers & custom luxury scrollbar
│   │   ├── layout.tsx             # Root Layout, Google Fonts & JSON-LD Restaurant Schema
│   │   ├── page.tsx               # Homepage assembling all editorial sections
│   │   ├── robots.ts              # Dynamic robots.txt
│   │   └── sitemap.ts             # Dynamic sitemap.xml
│   ├── components/
│   │   ├── Footer.tsx             # Coordinates, Concierge, and Protocol modals
│   │   ├── Hero.tsx               # Editorial headline, pricing monolith & terrace frame
│   │   ├── LocationSection.tsx    # River arrival guidance & cartography waypoint
│   │   ├── Navbar.tsx             # Fixed ribbon, brand crest & responsive mobile menu
│   │   ├── PrivateDining.tsx      # The Ahilyabai Royal Loggia feature
│   │   ├── ReservationForm.tsx    # Salon allocation form with validation & receipts
│   │   ├── RestaurantStory.tsx    # Philosophy of Stillness & 3 Metric Monoliths
│   │   └── SignatureDishes.tsx    # The Gastronomic Triptych showcase
│   ├── data/
│   │   ├── restaurant.ts          # Centralized configuration with owner placeholders
│   │   └── menu.ts                # Editable degustation sequences & cellar pairings
│   └── lib/
│       └── utils.ts               # Class merging & currency formatters
├── public/
│   └── images/
│       ├── hero-terrace.jpg       # High-res terrace dining photograph
│       ├── galouti-terrine.jpg    # Signature Lucknowi Galouti centerpiece
│       ├── malaiyo-nuage.jpg      # Malaiyo winter cloud dessert
│       ├── confit-riviere.jpg     # Confit de Rivière cold-stream catch
│       ├── ahilyabai-loggia.jpg   # Royal private dining chambers
│       └── varanasi-waypoint.jpg  # Riverway architectural cartography sketch
├── stitch-reference.html          # Original source of truth export
├── tailwind.config.ts             # Exact design tokens matching Stitch export
├── tsconfig.json                  # TypeScript strict configuration
└── next.config.mjs                # Image domains & build settings
```

---

## ⚡ Quick Start & Commands

### 1. Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the site.

### 2. Production Build & Start
```bash
npm run build
npm run start
```

---

## 📋 Information Needed from Restaurant Owner

All restaurant-specific configuration is centralized in [`src/data/restaurant.ts`](file:///c:/Users/HP/Desktop/House%20Of%20crave/src/data/restaurant.ts). The following placeholders are clearly marked for the owner's input:

1. **Official Contact Telephony & WhatsApp**:
   - Official restaurant desk phone number (currently placeholder `+91 542 240 8890`).
   - Official WhatsApp Business number for direct concierge bookings.
2. **Chef & Atelier Attribution**:
   - The unverified fictional name was replaced with `"The Culinary Atelier & Masters of Fire"`. Replace with the official Executive Chef / Chef Propriétaire name if desired.
3. **Menu Pricing & Sequence Approvals**:
   - Indicative tasting menu price (`₹14,500`) and individual dish prices in [`src/data/menu.ts`](file:///c:/Users/HP/Desktop/House%20Of%20crave/src/data/menu.ts).
4. **GST, FSSAI & Legal Entity Details**:
   - Toggle `isVerified: true` once registered business licenses are confirmed.
5. **Custom Domain & Google Search Console**:
   - Update `canonicalUrl` in `restaurantConfig.seo` with the verified domain upon Vercel deployment.
