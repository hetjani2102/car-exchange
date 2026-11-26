# 🚗 CarExchange — Full React App

Gujarat's most trusted car marketplace. Multi-page React app built without any external UI libraries.

---

## 📁 Project Structure

```
car-exchange/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx                  # Entry point
    ├── App.jsx                   # Router & layout
    ├── styles/
    │   └── global.css            # CSS variables, animations, utilities
    ├── context/
    │   └── AppContext.jsx        # Global state (page, user, wishlist, compare)
    ├── data/
    │   └── cars.js               # 16 car listings + helpers
    ├── components/
    │   ├── Icon.jsx              # SVG icon system
    │   ├── Navbar.jsx / .css     # Sticky navigation bar
    │   ├── Footer.jsx / .css     # Site footer
    │   └── CarCard.jsx / .css   # Grid + List card variants
    └── pages/
        ├── SignInPage.jsx / AuthPages.css    # Sign in
        ├── RegisterPage.jsx                  # Registration
        ├── HomePage.jsx / .css               # Landing page
        ├── BrowsePage.jsx / .css             # Browse + filter
        ├── DetailPage.jsx / .css             # Car detail
        ├── SellPage.jsx / .css               # Multi-step sell form
        ├── WishlistPage.jsx / .css           # Saved cars
        ├── ComparePage.jsx / .css            # Side-by-side compare
        ├── ProfilePage.jsx / .css            # User profile
        ├── AboutPage.jsx / .css              # About us
        └── ContactPage.jsx / .css            # Contact + FAQ
```

---

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open in browser
http://localhost:5173
```

---

## 📄 Pages Included

| Page | Route (internal) | Description |
|------|-----------------|-------------|
| Sign In | `signin` | Login with email/password or demo account |
| Register | `register` | Create new account with validation |
| Home | `home` | Hero, featured cars, how it works, testimonials |
| Browse | `browse` | Full listings with filters, search, sort, grid/list view |
| Car Detail | `detail` | Full specs, seller info, EMI calculator, similar cars |
| Sell | `sell` | 4-step wizard to list a car |
| Wishlist | `wishlist` | Saved cars (requires sign in) |
| Compare | `compare` | Side-by-side comparison of up to 3 cars |
| Profile | `profile` | User dashboard with listings and activity |
| About | `about` | Company story, team, values |
| Contact | `contact` | Contact form + FAQ accordion |

---

## ✨ Features

- **No external UI libraries** — pure React + CSS
- **Global state** via React Context (no Redux needed)
- **16 sample car listings** with full data
- **Advanced filters**: make, type, fuel, transmission, city, price range, km range
- **Compare bar** — floats at bottom when cars are added
- **Wishlist** with heart toggle on every card
- **Toast notifications** for all actions
- **Fully responsive** — mobile, tablet, desktop
- **Multi-step sell form** with progress bar
- **EMI calculator** on detail page
- **Demo login** — click "Try Demo Account" on sign-in page

---

## 🎨 Design System

- **Fonts**: Syne (display/headings) + Manrope (body)
- **Primary color**: `#c0392b` (deep red)
- **Background**: warm off-white `#f6f4f0`
- **CSS Variables** for consistent theming throughout

---

## 🔧 Tech Stack

- React 18
- Vite 5
- Pure CSS (no Tailwind, no CSS-in-JS)
- Google Fonts (Syne + Manrope)
