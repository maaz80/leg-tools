'use client'

import { useState, useMemo } from 'react'
import { MdInfoOutline, MdShoppingCart, MdLightbulbOutline, MdTrendingUp } from 'react-icons/md'
import CustomSelect from '@/components/CustomSelect'

const CITY_FACTORS = {
     NAT: { name: 'National Average', factor: 1.0 },
     NYC: { name: 'New York, NY', factor: 1.32 },
     SF: { name: 'San Francisco, CA', factor: 1.28 },
     LA: { name: 'Los Angeles, CA', factor: 1.20 },
     CHI: { name: 'Chicago, IL', factor: 1.08 },
     HOU: { name: 'Houston, TX', factor: 0.92 },
     MIA: { name: 'Miami, FL', factor: 1.12 },
     SEA: { name: 'Seattle, WA', factor: 1.18 },
     DEN: { name: 'Denver, CO', factor: 1.04 },
     DAL: { name: 'Dallas, TX', factor: 0.96 },
     ATL: { name: 'Atlanta, GA', factor: 1.02 }
}

const CITY_OPTIONS = Object.entries(CITY_FACTORS).map(([code, city]) => ({
     value: code,
     label: `${city.name} (${city.factor === 1.0 ? 'Baseline' : `${city.factor > 1.0 ? '+' : ''}${Math.round((city.factor - 1) * 100)}%`})`
}))

const DIET_PROFILES = {
     balanced: {
          name: 'Balanced Diet',
          weights: { 'Dairy & Eggs': 0.25, 'Meat & Poultry': 0.35, 'Produce': 0.20, 'Grains': 0.15, 'Beverages': 0.05 }
     },
     meat: {
          name: 'Meat Heavy',
          weights: { 'Dairy & Eggs': 0.15, 'Meat & Poultry': 0.60, 'Produce': 0.10, 'Grains': 0.10, 'Beverages': 0.05 }
     },
     veggie: {
          name: 'Vegetarian / Plant-Based',
          weights: { 'Dairy & Eggs': 0.20, 'Meat & Poultry': 0.00, 'Produce': 0.50, 'Grains': 0.20, 'Beverages': 0.10 }
     }
}

const DIET_OPTIONS = Object.entries(DIET_PROFILES).map(([key, p]) => ({
     value: key,
     label: p.name
}))

// Retail Average Food Prices (BLS average retail prices Jan 2020 vs Jan 2025)
const RETAIL_FOOD_ITEMS = [
     { name: 'Eggs (Grade A, Dozen)', p2020: 1.46, p2025: 3.82, cat: 'Dairy & Eggs' },
     { name: 'Milk (Whole, Gallon)', p2020: 3.25, p2025: 4.08, cat: 'Dairy & Eggs' },
     { name: 'Cheddar Cheese (per lb)', p2020: 5.30, p2025: 6.95, cat: 'Dairy & Eggs' },
     { name: 'Chicken Breasts (per lb)', p2020: 3.02, p2025: 4.65, cat: 'Meat & Poultry' },
     { name: 'Ground Beef (per lb)', p2020: 3.84, p2025: 5.48, cat: 'Meat & Poultry' },
     { name: 'White Bread (Loaf)', p2020: 1.37, p2025: 2.18, cat: 'Grains' },
     { name: 'Potatoes (per lb)', p2020: 0.78, p2025: 1.22, cat: 'Produce' },
     { name: 'Bananas (per lb)', p2020: 0.52, p2025: 0.64, cat: 'Produce' },
     { name: 'Apples (Red Delicious, per lb)', p2020: 1.32, p2025: 1.84, cat: 'Produce' },
     { name: 'Coffee (per lb bag)', p2020: 4.45, p2025: 6.35, cat: 'Beverages' }
]

function fmt(n) {
     return (n || 0).toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

export default function GroceryTrackerTool() {
     const [monthlySpend, setMonthlySpend] = useState(400)
     const [cityCode, setCityCode] = useState('NAT')
     const [dietProfile, setDietProfile] = useState('balanced')

     // Calculation of weighted average inflation
     const stats = useMemo(() => {
          const spend = Number(monthlySpend) || 0
          const cityMult = CITY_FACTORS[cityCode]?.factor || 1.0
          const weights = DIET_PROFILES[dietProfile].weights

          // Calculate average inflation rate for each category
          const categoryRatios = {}
          const categories = [...new Set(RETAIL_FOOD_ITEMS.map(item => item.cat))]

          categories.forEach(cat => {
               const items = RETAIL_FOOD_ITEMS.filter(item => item.cat === cat)
               const sum2020 = items.reduce((sum, item) => sum + item.p2020, 0)
               const sum2025 = items.reduce((sum, item) => sum + item.p2025, 0)
               categoryRatios[cat] = sum2020 > 0 ? sum2025 / sum2020 : 1.0
          })

          // Calculate weighted inflation ratio
          let weightedInflationRatio = 0
          let totalWeight = 0
          Object.entries(weights).forEach(([cat, weight]) => {
               const ratio = categoryRatios[cat] || 1.43 // fallback ratio
               weightedInflationRatio += ratio * weight
               totalWeight += weight
          })
          if (totalWeight > 0) {
               weightedInflationRatio = weightedInflationRatio / totalWeight
          }

          // Ratios & Costs
          const cost2020 = spend / (weightedInflationRatio)
          const inflationLoss = spend - cost2020
          const inflationPercent = (weightedInflationRatio - 1) * 100

          // Calculate regional values
          const regionalSpend = spend * cityMult
          const regionalCost2020 = cost2020 * cityMult
          const regionalLoss = regionalSpend - regionalCost2020

          // Itemized breakdown table based on regional factors
          const itemizedDetails = RETAIL_FOOD_ITEMS.map(item => {
               const adjusted2020 = item.p2020 * cityMult
               const adjusted2025 = item.p2025 * cityMult
               const diff = adjusted2025 - adjusted2020
               const pct = (diff / adjusted2020) * 100
               return {
                    ...item,
                    price2020: adjusted2020,
                    price2025: adjusted2025,
                    difference: diff,
                    percentage: pct
               }
          })

          return {
               cost2020: regionalCost2020,
               loss: regionalLoss,
               inflationPercent,
               spend: regionalSpend,
               itemizedDetails
          }
     }, [monthlySpend, cityCode, dietProfile])

     return (
          <div className="space-y-6">

               {/* Honey/Rakuten Coupon cross-sell banner */}
               <div className="bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-100 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 animate-fade-in">
                    <div>
                         <span className="text-[10px] font-bold text-orange-800 uppercase bg-orange-100 px-2 py-0.5 rounded-full">Cashback & Savings</span>
                         <p className="text-sm font-bold text-orange-900 mt-1">Automatic Coupon Discounts at Checkout</p>
                         <p className="text-xs text-orange-700 leading-relaxed max-w-md">
                              Install the free Honey browser extension to scan and apply promo codes dynamically on target grocery sites.
                         </p>
                    </div>
                    <a 
                         href="https://www.joinhoney.com/" 
                         target="_blank" 
                         rel="noopener noreferrer"
                         className="bg-orange-600 text-white hover:bg-orange-500 text-xs font-semibold px-4 py-2 rounded-lg whitespace-nowrap transition-colors"
                    >
                         Get Honey Free &rarr;
                    </a>
               </div>

               {/* Inputs layout */}
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                         <label className="block text-xs font-medium text-gray-500 mb-1.5">
                              Monthly Grocery Spending: <strong>${Number(monthlySpend).toLocaleString()} / mo</strong>
                         </label>
                         <input
                              type="range"
                              min="100"
                              max="1500"
                              step="50"
                              value={monthlySpend}
                              onChange={(e) => setMonthlySpend(Number(e.target.value))}
                              className="w-full accent-gray-900 cursor-pointer h-1.5 bg-gray-200 rounded-lg"
                         />
                    </div>

                    <div>
                         <label className="block text-xs font-medium text-gray-500 mb-1.5">Your Metro Area</label>
                         <CustomSelect
                              value={cityCode}
                              onChange={setCityCode}
                              options={CITY_OPTIONS}
                              className="input-field text-xs sm:text-sm py-2 sm:py-2.5 bg-white border border-gray-200 rounded-lg"
                         />
                    </div>

                    <div>
                         <label className="block text-xs font-medium text-gray-500 mb-1.5">Diet Profile</label>
                         <CustomSelect
                              value={dietProfile}
                              onChange={setDietProfile}
                              options={DIET_OPTIONS}
                              className="input-field text-xs sm:text-sm py-2 sm:py-2.5 bg-white border border-gray-200 rounded-lg"
                         />
                    </div>
               </div>

               {/* Big Result Card */}
               <div className="bg-gray-50 border border-gray-100 rounded-xl p-5 text-center flex flex-col items-center justify-center space-y-4">
                    <div>
                         <p className="text-xs uppercase tracking-widest font-bold text-gray-400">Monthly Inflation Impact</p>
                         <h2 className="text-4xl font-extrabold text-gray-900 mt-2">
                              {fmt(stats.spend)} today
                         </h2>
                         <p className="text-xs text-gray-500 mt-1">
                              would have cost you only <strong className="text-gray-900">{fmt(stats.cost2020)}</strong> in 2020.
                         </p>
                    </div>

                    <div className="w-full max-w-md bg-white border border-gray-200/60 rounded-xl p-4 flex justify-between items-center text-xs font-medium">
                         <div className="text-left">
                              <span className="text-gray-400 block text-[10px] uppercase font-bold">Food Inflation</span>
                              <span className="text-lg font-bold text-red-500">+{stats.inflationPercent.toFixed(1)}%</span>
                         </div>
                         <div className="h-8 w-px bg-gray-200" />
                         <div className="text-right">
                              <span className="text-gray-400 block text-[10px] uppercase font-bold">Monthly Buying Power Loss</span>
                              <span className="text-lg font-bold text-gray-800">{fmt(stats.loss)} / mo</span>
                         </div>
                    </div>
               </div>

               {/* Retail Price Table */}
               <div className="bg-white border border-gray-100 rounded-xl p-4">
                    <p className="text-xs font-bold text-gray-800 mb-3 flex items-center gap-1.5">
                         <MdTrendingUp size={16} className="text-red-500" /> Average US Food Retail Price Change (2020 vs 2025)
                    </p>
                    <div className="w-full">
                         <table className="w-full text-left text-xs">
                              <thead>
                                   <tr className="border-b border-gray-100 text-gray-400">
                                        <th className="pb-2 font-medium">Item Name</th>
                                        <th className="pb-2 font-medium hidden sm:table-cell">Category</th>
                                        <th className="pb-2 font-medium">2020 Price</th>
                                        <th className="pb-2 font-medium">2025 Price</th>
                                        <th className="pb-2 font-medium text-right">Increase</th>
                                   </tr>
                              </thead>
                              <tbody className="divide-y divide-gray-50 font-medium">
                                   {stats.itemizedDetails.map(item => (
                                        <tr key={item.name} className="text-gray-700">
                                             <td className="py-2.5 pr-2">{item.name}</td>
                                             <td className="py-2.5 text-gray-400 hidden sm:table-cell">{item.cat}</td>
                                             <td className="py-2.5">${item.price2020.toFixed(2)}</td>
                                             <td className="py-2.5 text-gray-900">${item.price2025.toFixed(2)}</td>
                                             <td className="py-2.5 text-right font-bold text-red-500">
                                                  +${item.difference.toFixed(2)} ({item.percentage.toFixed(0)}%)
                                             </td>
                                        </tr>
                                   ))}
                              </tbody>
                         </table>
                    </div>
               </div>

               {/* Inflation savings tips */}
               <div className="bg-amber-50/50 border border-amber-100 rounded-xl p-5 space-y-3">
                    <h4 className="text-xs font-bold text-amber-900 uppercase tracking-wider flex items-center gap-1.5">
                         <MdLightbulbOutline size={16} className="text-amber-600" /> Actionable Tips to Beat Food Inflation
                    </h4>
                    <ul className="space-y-2 text-xs text-amber-800 leading-relaxed list-disc list-inside">
                         <li><strong>Buy Store Brands:</strong> Store brands (e.g. Great Value, Kirkland Signature) average 20-30% cheaper for identical ingredients.</li>
                         <li><strong>Egg Alternative Substitution:</strong> If baking, substitute 1 egg with 1/4 cup unsweetened applesauce to save on dairy budgets.</li>
                         <li><strong>Plan Meals Around Grains:</strong> Incorporate high-protein staples like black beans, brown rice, and chickpeas to reduce meat spending.</li>
                         <li><strong>Avoid Pre-packaged Cuts:</strong> Buying whole chickens and cutting them yourself saves up to 40% per pound compared to pre-sliced cutlets.</li>
                    </ul>
               </div>
          </div>
     )
}
