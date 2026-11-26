# 🚗 CarExchange — Certified Pre-Owned Car Marketplace

A modern, full-featured **pre-owned automotive marketplace** built with **React 18** and **Vite**. Modeled after tier-1 commercial automotive platforms (such as Cars24, Carvana, and AutoTrader), CarExchange connects verified car owners and buyers across Gujarat with 140-point technical inspection transparency, instant car valuation, doorstep test-drive booking, and zero middleman brokerage.

---

## 🌟 Key Features & Interactive Tools

### 1. 🎛️ Automotive Product Search Console
* **Direct Mode Switching**: Quickly switch between **Buy Used Cars**, **Instant Car Valuation**, and **Sell Your Car**.
* **Visual Body Style Selector**: Interactive vehicle category pills (**SUV & 4x4**, **Sedan**, **Hatchback**) with real-time matching inventory counts.
* **Smart Budget & Brand Filtering**: Instant multi-parameter filtering without reloading the page.

### 2. 📈 Live Car Valuation Barometer (Homepage Tool)
* An interactive resale calculator built directly into the homepage.
* Adjust **Brand**, **Registration Year**, **Transmission**, and an **Odometer Slider (5,000 – 90,000 km)** to compute estimated Gujarat resale prices in real-time.

### 3. 🖼️ In-Card Multi-Photo Carousel
* Hovering over any vehicle card reveals **interactive previous/next arrows (`‹`, `›`) and pagination dots**.
* Prospective buyers can browse multi-angle exterior and interior photos directly from the search feed without having to navigate away.

### 4. 🔬 140-Point Diagnostic Blueprint Scanner
* Interactive technical inspection scanner detailing 5 critical vehicle zones:
  * **Engine & Powertrain** (32 points) — Compression ratio, transmission fluidity, emission tests.
  * **Chassis & Frame Integrity** (30 points) — OEM welds, apron integrity, digital paint gauge.
  * **Brakes & Suspension** (28 points) — Pad thickness (>75%), ABS latency, shock rebound.
  * **Electricals & OBD-II Diagnostics** (30 points) — Computer fault memory, battery health.
  * **Interior & Air Conditioning** (20 points) — Chilling temp, deodorization, seat mechanism.

### 5. 📅 Doorstep Test Drive Booking System
* Select preferred date, time slot (Morning, Noon, Afternoon, Evening), and contact information.
* Bookings automatically sync into the **User Dashboard** with real-time confirmation.

### 6. 💳 Interactive Loan & EMI Calculator
* Available on every car detail page.
* Real-time sliders for **Down Payment (10% to 80%)** and **Loan Tenure (1 to 7 Years)**.
* Live calculation of monthly EMI, total interest, and total repayable amount.

### 7. ⚖️ Side-by-Side Comparison Matrix
* Compare up to **3 vehicles simultaneously** across 15+ engineering specs.
* Automatic **"Best Value" highlights** for lowest price, lowest kilometers, and newest year.

### 8. 📝 4-Step "Sell Your Car" Wizard
* Real-time listing wizard with **Live Card Preview** as you type.
* Curated preset automotive photography selector or custom image URL input.
* **Persistent Storage**: Newly listed vehicles instantly publish to the live marketplace and persist in `localStorage`.

---

## 📁 Project Structure

```text
car-exchange/
├── index.html                     # HTML5 entry with SVG automotive favicon
├── package.json                   # Scripts and dependencies (React 18, Vite 5)
├── vite.config.js                 # Vite bundler configuration
└── src/
    ├── main.jsx                   # React root mount & AppProvider wrapper
    ├── App.jsx                    # Routing switcher, comparison tray & toast notifications
    │
    ├── context/
    │   └── AppContext.jsx         # Centralized state (cars, user auth, wishlist, compare, bookings)
    │
    ├── data/
    │   └── cars.js                # 16 detailed vehicle listings, specs, gallery sets & brand logos
    │
    ├── components/
    │   ├── Navbar.jsx / .css      # Commercial multi-tier navigation (hub selector, search, subnav)
    │   ├── Footer.jsx / .css      # Footer with regional hub directory and trust certifications
    │   ├── CarCard.jsx / .css     # Interactive cards with in-card photo carousels & list view
    │   └── Icon.jsx               # Lightweight, scalable inline SVG icon library
    │
    ├── pages/
    │   ├── HomePage.jsx / .css    # Search console, valuation tool, diagnostic blueprint & shelves
    │   ├── BrowsePage.jsx / .css  # Multi-facet filter sidebar, search, and grid/list switch
    │   ├── DetailPage.jsx / .css  # Photo gallery, specs, inspection report, EMI calc & test drive
    │   ├── SellPage.jsx / .css    # 4-step listing wizard with live card preview & publishing
    │   ├── ComparePage.jsx / .css # Spec comparison matrix with best-value highlights
    │   ├── WishlistPage.jsx / .css# Saved vehicles management
    │   ├── ProfilePage.jsx / .css # Dashboard with booked test drives & user listings
    │   ├── SignInPage.jsx         # Authentication screen with 1-click Demo Login
    │   ├── RegisterPage.jsx       # User registration with field validation
    │   ├── AboutPage.jsx / .css   # Company mission, executive team & inspection standards
    │   └── ContactPage.jsx / .css # Regional Gujarat hubs (Ahmedabad, Surat, Vadodara, Rajkot)
    │
    └── styles/
        └── global.css             # Design tokens, color system, elevation shadows, utilities
```

---

## 🛠️ Tech Stack & Design System

* **Core Framework**: React 18 (Hooks, Context API, Suspense-ready)
* **Build Tool**: Vite 5 (Ultra-fast Hot Module Replacement)
* **Styling**: Pure Modular CSS with custom design tokens (no bloated CSS-in-JS or external component libraries)
* **Typography**: [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) (display titles) & [Inter](https://fonts.google.com/specimen/Inter) (body text)
* **Icons**: Hand-tuned SVG vector library ([`src/components/Icon.jsx`](src/components/Icon.jsx))
* **Color Palette**:
  * Navy & Slate Obsidian (`#0B132B`, `#0F172A`)
  * Cobalt Blue Primary (`#2563EB`, hover `#1D4ED8`)
  * High-Contrast Marketplace Accent (`#FF5722`)
  * Certified Emerald Green (`#059669`, `#10B981`)
  * Clean Light Neutral Surfaces (`#FFFFFF`, `#F8FAFC`, `#F1F5F9`)

---

## ⚡ Quick Start

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v18 or later) installed on your machine.

### 1. Clone the repository
```bash
git clone https://github.com/hetjani2102/car-exchange.git
cd car-exchange
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start local development server
```bash
npm run dev
```

### 4. Open in your browser
Navigate to:
👉 **`http://localhost:5173/`**

---

## 🔑 Demo Account (For Instant Testing)

You can explore the site as a guest, or test authenticated features (such as saving cars, booking test drives, or listing vehicles):
* Click **"Sign In"** in the navigation bar.
* Click **"⚡ Try Demo Account"** to log in instantly with pre-filled credentials (`demo@carexchange.in`).

---

## 📦 Building for Production

To create an optimized production build:
```bash
npm run build
```
Preview the production build locally:
```bash
npm run preview
```

---

## 📄 License
This project is open-source and available under the [MIT License](LICENSE).
