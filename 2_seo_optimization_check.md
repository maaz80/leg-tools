# 2. SEO Optimization aur Search Recommendation

Aapka primary goal hai ki jab koi normal American user Google pe dynamic tax, legal, ya calculator queries search kare, to aapki website upar dikhe. Is aspect ka details me audit niche diya gaya hai:

---

## 🔍 Target Keywords & American Search Intent
Saare pages me keywords acche se target kiye gaye hain:
* **"US Window Tint Laws by State 2026 — Legal VLT Finder"**
* **"Paycheck Tax Calculator 2025 — Federal & State Withholding"**
* **"Electricity Bill Calculator by Appliance 2025"**

Yeh topics local search volumes (jaise 80K+ tint laws, 33K+ paycheck tax calculator) ke terms ko sahi targets me focus karte hain jo typical American search intent se match hote hain.

---

## ⚠️ SEO ke Major Technical Gaps (Critical Improvements)

Informational SEO meta tags to basic set hain, par kuch crucial backend SEO parameters missing hain jo indexing aur ranking rok denge:

### 1. Homepage Client Component Constraint
* **Problem:** Aapka main landing page [src/app/page.js](file:///D:/Live/claude/legtools/src/app/page.js) ek client component hai (use of `'use client'`). Client components se unique `export const metadata` export nahi kiya ja sakta. Isliye homepage ke paas custom metadata nahi hai, aur yeh base layout (`layout.js`) ka generic title use kar raha hai: *"LegTools — Free Daily Calculators for US"*.
* **Impact:** Homepage search results me custom dynamic descriptions ya rich titles target nahi kar payega.
* **Solution:** Homepage ko dynamic server component banayein (remove `'use client'`), aur select category UI list filters ko ek clean child client component me render karein. Isse hum homepage par custom SEO metadata export kar payenge.

### 2. robots.txt Aur sitemap.xml Ki Kami
* **Problem:** Project ke `public` folder me aur `/src/app` standard paths me **no `robots.txt`** aur **no `sitemap.js` / `sitemap.xml`** file hai.
* **Impact:** Googlebot aur Bingbot website index aur crawl karne me bohot time lagayenge. Deep nested dynamic routes (jaise individual blog slugs) search engine crawl bots crawl hi nahi kar payenge kyunki unke links direct index maps (sitemap) me linked nahi hain.

### 3. Structured Data (JSON-LD Schema Markup) Ki Absence
* **Problem:** Kahi par bhi JSON-LD schema schemas (jaise FAQPage Schema, Calculator Schema, ya BreadcrumbList Schema) injection code nahi kiya gaya hai.
* **Impact:** American users jab search karte hain tab unhe direct questions ke direct answer snippets Google rich highlights me dikhte hain. Bina Schema ke, aapke custom FAQs (`ToolLayout` ke inside) Google rich result snippets me rank nahi honge.

### 4. Missing OpenGraph Images (og:image)
* **Problem:** Metadata ke andar standard OpenGraph social media cover links (`og:image` and `twitter:image`) define nahi hain.
* **Impact:** Social media (LinkedIn, Twitter, Reddit) ya messaging apps par links share karne se empty previews show honge, jo click-through rates (CTR) ko heavily reduce karenge.
