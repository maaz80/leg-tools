# 4. Code Splitting, Lazy Loading, Skeletons & JS/CSS Bundling

Performance aur initial loading latency improve karne ke liye bundle structures optimized hona bohot zaroori hai. Niche humne is category ka comprehensive analysis kiya hai:

---

## 📦 1. Code Splitting (Automatic Route-Based)
* **Next.js Default Splits:** Project route-based code splitting follow karta hai. Next.js ke folder-system routing (App Router) ki wajah se, har tool (jaise `paycheck-tax-calculator` ya `window-tint-laws`) ka separate Javascript chunk dynamic route ke according generate hota hai.
* **Benefits:** Jab user Window Tint page par aata hai, use Paycheck calculator ki JS load karne ki zaroori nahi hoti. Yeh standard pre-optimized bundling behavior is app me perfect implement hai.

---

## ⚡ 2. Lazy Loading (Missing Manual Implementation)
* **Status:** Pure codebase me dynamic loading (`next/dynamic` ya React `lazy()`) ka manual usage nahi kiya gaya hai.
* **Impact:** Chuki tools single page components me render ho rahe hain, standard components directly load hote hain. Halanki static rendering ki wajah se current performance accurate hai, par future me larger interactive elements ke dynamic addition par loading bottleneck ho sakti hai.

---

## 💀 3. Loading Skeletons
* **Status:** Kisi bhi calculator page par custom skeleton layouts implemented nahi hain.
* **Necessity:** Skeletons ki zaroorat waha hoti hai jaha remote databases/APIs se live data fetch hota hai (jaise network loading states). Kyuki aapke saare calculators pure local mathematical calculations perform karte hain aur dynamic calculations instant hoti hain, isliye runtime calculations ke liye skeleton ki zaroorat nahi padti.
* **Improvement:** Agar future me state tax rates ya electricity rates ko live API backend se link kiya jaye, to loading visual skeletons add karne honge.

---

## ⚠️ 4. JS Bundling & Dynamic Imports Optimization Issue (Critical)
* **Problem:** [src/components/ToolCard.jsx](file:///D:/Live/claude/legtools/src/components/ToolCard.jsx) aur dusre navigation elements me dynamic icons import use ho raha hai:
  ```javascript
  import * as Md from 'react-icons/md'
  // ...
  const Icon = Md[tool.icon]
  ```
  * *Reason:* Wildcard import `* as Md` Next.js dynamic bundle optimization/tree-shaking ko completely disable kar deta hai. Webpack aur Turbopack identify nahi kar paate ki kaun se icons useful hain aur kaun se nahi.
  * *Impact:* React-icons/md package ke lagbhag **hazaar+ unused icons** compile bundle ka part ban kar client bundle size ko heavily bloat (increase) kar dete hain.

* **Solution:** Sabhi required icons ko module system ke through directly standard structure me call karein:
  ```javascript
  import { MdAttachMoney, MdHome, MdDirectionsCar, ... } from 'react-icons/md'
  const ICON_MAP = { MdAttachMoney, MdHome, ... }
  ```

---

## 🎨 5. CSS Optimization (Rating: 🟢 Optimized)
* **Tailwind v4 Benefits:** `@import "tailwindcss"` use kiya gaya hai jo Tailwind CSS v4 architecture ko dynamic state runtime provide karta hai. Compiling compile-time par unused class utilities ko purge kar ke CSS bundle sizes ko strictly optimize karti hai, isliye custom CSS optimization perfect and robust hai.
