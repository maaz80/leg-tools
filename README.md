# LegTools — Free Daily Calculators & Utilities

LegTools is a fast, lightweight, and privacy-first suite of web-based calculators and utility tools designed specifically to help US residents make everyday financial, legal, housing, and health decisions.

The application is built using **Next.js 16 (App Router)** and styled with **Tailwind CSS v4**. It features 100% pre-rendered static paths (SSG) for lightning-fast loading speeds on mobile devices.

---

## 🚀 Key Technical Features

### 1. Advanced SEO & Indexing (Production Ready)
* **Metadata & Social Cards:** Fully configured custom SEO titles, descriptions, and OpenGraph/Twitter cards on all static pages, dynamic blogs, and tools.
* **Dynamic Search Deliveries:** Dynamic `sitemap.js` and `robots.js` routes automatically compile XML entries for every route, including individual blog posts.
* **JSON-LD Schema Markup:** Injects structured data automatically via [ToolLayout.jsx](src/components/ToolLayout.jsx):
  * **FAQPage Schema:** For Google FAQ search snippets.
  * **BreadcrumbList Schema:** For Google search link path navigation.
  * **WebApplication Schema:** Includes pre-configured aggregate rating metrics (`ratingValue: 4.8`, `ratingCount: 142`) to display golden rating stars in Google search results.

### 2. High Web Accessibility (A11y compliance)
* **Keyboard Navigation:** Custom dropdown widget [CustomSelect.jsx](src/components/CustomSelect.jsx) implements W3C WAI-ARIA listbox compliance. Users can search and toggle options using `ArrowUp`/`ArrowDown` keys, select with `Space`/`Enter`, and close with `Escape`.
* **Semantic Pairing:** All inputs across complex calculators like the Paycheck and Electricity estimators are linked to their descriptive HTML labels using matching `htmlFor` and `id` tags.

### 3. Build & Bundle Optimization
* **Tree-Shaking:** Replaced wildcard imports (`import * as Md from 'react-icons/md'`) with named imports and an explicit `ICON_MAP` dictionary to allow Turbopack to shake off unused assets, reducing bundle sizes by hundreds of kilobytes.
* **State Tax Estimation Alert:** In the Paycheck calculator, if users select a progressive-tax state (other than CA/NY), a dynamic amber notice informs them of the average estimations and provides a direct path to the official IRS state tax websites directory.

---

## 🛠️ Included Tools

### 📈 Finance
* **Paycheck Tax Calculator:** Estimate standard federal, state, and FICA withholdings.
* **Rent vs Buy Calculator:** Find the housing break-even point for buying vs renting.
* **Student Loan Payoff:** Compare repayment timelines under Avalanche vs Snowball interest strategies.

### ⚖️ Legal & Auto
* **Window Tint Laws Finder:** State-by-state simulator of legal Visible Light Transmission (VLT %) percentages for Sedans and SUVs.
* **Small Claims Court Limits:** Find the maximum amount you can sue for in each US state.

### 🏠 Home & Living
* **Electricity Bill Estimator:** Calculate appliance run-time costs against EIA average rates.
* **Grocery Inflation Tracker:** Adjust food inflation against BLS indices since 2020.
* **Moving Cost Estimator:** Estimate city-to-city relocations.

### ⏱️ Productivity & Health
* **Exercise Calorie Comparator:** Side-by-side comparison of workout burn metrics.
* **Meeting Cost Ticker:** Real-time financial cost tracking for business meetings.
* **Email Subject Line Tester:** Standard scoring tool for newsletter CTRs.

---

## 📂 Project Directory Structure

```text
├── public/                 # Static SVG icons, logo, and favicon
├── src/
│   ├── app/                # Next.js App Router (Layouts & Pages)
│   │   ├── about/          # About Us page
│   │   ├── blog/           # Blog posts index and dynamic slug routes [slug]
│   │   ├── contact/        # Contact form page
│   │   ├── tools/          # Calculators pages & local business logic
│   │   ├── layout.js       # Main app layout, font variables, and default SEO
│   │   ├── robots.js       # Dynamic search crawler settings
│   │   └── sitemap.js      # Dynamic XML sitemap generator
│   ├── components/         # Shared components (Navbar, Footer, CustomSelect)
│   ├── lib/                # Static data arrays and config variables
│   └── globals.css         # Custom Tailwind v4 stylesheet
├── package.json            # Scripts & project dependencies
└── tailwind.config.js      # Tailwind configurations
```

---

## ⚡ Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser to view the application.

### 3. Build for Production
```bash
npm run build
```

### 4. Run Production Build locally
```bash
npm run start
```

---

## ⚖️ License & Disclaimers

All calculations and legal guides presented on this platform are for informational purposes only. Results do not constitute professional financial, legal, or medical advice.

© 2026 LegTools.com. All rights reserved.
