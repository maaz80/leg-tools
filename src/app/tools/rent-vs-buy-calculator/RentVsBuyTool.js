'use client'

import { useState, useMemo } from 'react'
import { MdInfoOutline, MdHome, MdAttachMoney, MdShowChart, MdCalculate } from 'react-icons/md'
import CustomSelect from '@/components/CustomSelect'

// Top 50 US Cities general home prices and median rents (2025 estimates)
const CITY_DATA = {
     NYC: { name: 'New York, NY', homePrice: 780000, monthlyRent: 3600 },
     LA: { name: 'Los Angeles, CA', homePrice: 900000, monthlyRent: 2900 },
     CHI: { name: 'Chicago, IL', homePrice: 340000, monthlyRent: 1900 },
     HOU: { name: 'Houston, TX', homePrice: 275000, monthlyRent: 1550 },
     PHX: { name: 'Phoenix, AZ', homePrice: 420000, monthlyRent: 1750 },
     PHI: { name: 'Philadelphia, PA', homePrice: 280000, monthlyRent: 1600 },
     SA: { name: 'San Antonio, TX', homePrice: 260000, monthlyRent: 1450 },
     SD: { name: 'San Diego, CA', homePrice: 850000, monthlyRent: 2800 },
     DAL: { name: 'Dallas, TX', homePrice: 380000, monthlyRent: 1800 },
     SJ: { name: 'San Jose, CA', homePrice: 1250000, monthlyRent: 3100 },
     AUS: { name: 'Austin, TX', homePrice: 520000, monthlyRent: 2100 },
     JAX: { name: 'Jacksonville, FL', homePrice: 300000, monthlyRent: 1600 },
     SF: { name: 'San Francisco, CA', homePrice: 1150000, monthlyRent: 3300 },
     COL: { name: 'Columbus, OH', homePrice: 290000, monthlyRent: 1500 },
     FW: { name: 'Fort Worth, TX', homePrice: 320000, monthlyRent: 1650 },
     IND: { name: 'Indianapolis, IN', homePrice: 240000, monthlyRent: 1350 },
     CLT: { name: 'Charlotte, NC', homePrice: 390000, monthlyRent: 1750 },
     SEA: { name: 'Seattle, WA', homePrice: 820000, monthlyRent: 2500 },
     DEN: { name: 'Denver, CO', homePrice: 560000, monthlyRent: 2000 },
     WDC: { name: 'Washington, DC', homePrice: 650000, monthlyRent: 2400 },
     BOS: { name: 'Boston, MA', homePrice: 750000, monthlyRent: 2800 },
     MIA: { name: 'Miami, FL', homePrice: 540000, monthlyRent: 2400 },
     ATL: { name: 'Atlanta, GA', homePrice: 395000, monthlyRent: 1850 },
     NSH: { name: 'Nashville, TN', homePrice: 440000, monthlyRent: 1900 },
     DET: { name: 'Detroit, MI', homePrice: 120000, monthlyRent: 1100 },
     MIN: { name: 'Minneapolis, MN', homePrice: 330000, monthlyRent: 1650 },
     ORL: { name: 'Orlando, FL', homePrice: 375000, monthlyRent: 1800 },
     POR: { name: 'Portland, OR', homePrice: 510000, monthlyRent: 1850 },
     LV: { name: 'Las Vegas, NV', homePrice: 410000, monthlyRent: 1700 },
     BAL: { name: 'Baltimore, MD', homePrice: 210000, monthlyRent: 1500 },
     MIL: { name: 'Milwaukee, WI', homePrice: 190000, monthlyRent: 1300 },
     ABQ: { name: 'Albuquerque, NM', homePrice: 310000, monthlyRent: 1400 },
     TUC: { name: 'Tucson, AZ', homePrice: 320000, monthlyRent: 1450 },
     FRE: { name: 'Fresno, CA', homePrice: 370000, monthlyRent: 1500 },
     SAC: { name: 'Sacramento, CA', homePrice: 470000, monthlyRent: 1850 },
     KC: { name: 'Kansas City, MO', homePrice: 250000, monthlyRent: 1350 },
     OAK: { name: 'Oakland, CA', homePrice: 780000, monthlyRent: 2450 },
     CLE: { name: 'Cleveland, OH', homePrice: 115000, monthlyRent: 1100 },
     PIT: { name: 'Pittsburgh, PA', homePrice: 220000, monthlyRent: 1300 },
     STL: { name: 'St. Louis, MO', homePrice: 170000, monthlyRent: 1200 },
     RCH: { name: 'Richmond, VA', homePrice: 340000, monthlyRent: 1550 },
     CIN: { name: 'Cincinnati, OH', homePrice: 230000, monthlyRent: 1350 },
     LOU: { name: 'Louisville, KY', homePrice: 225000, monthlyRent: 1300 },
     TPA: { name: 'Tampa, FL', homePrice: 370000, monthlyRent: 1800 },
     OKC: { name: 'Oklahoma City, OK', homePrice: 215000, monthlyRent: 1250 },
     OMA: { name: 'Omaha, NE', homePrice: 260000, monthlyRent: 1350 },
     TUL: { name: 'Tulsa, OK', homePrice: 195000, monthlyRent: 1200 },
     NOL: { name: 'New Orleans, LA', homePrice: 310000, monthlyRent: 1550 },
     RDU: { name: 'Raleigh, NC', homePrice: 420000, monthlyRent: 1800 }
}

const SORTED_CITIES = Object.entries(CITY_DATA)
     .sort((a, b) => a[1].name.localeCompare(b[1].name))

const CITY_OPTIONS = [
     { value: 'CUSTOM', label: '-- Custom Inputs (User Defined) --' },
     ...SORTED_CITIES.map(([code, city]) => ({
          value: code,
          label: `${city.name} (Med: $${city.homePrice.toLocaleString()})`
     }))
]

function fmt(n) {
     return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 })
}

export default function RentVsBuyTool() {
     const [activeTab, setActiveTab] = useState('main') // 'main' or 'refi'
     const [selectedCity, setSelectedCity] = useState('NYC')

     // Calculator states
     const [homePrice, setHomePrice] = useState(780000)
     const [monthlyRent, setMonthlyRent] = useState(3600)
     const [downPaymentPct, setDownPaymentPct] = useState(20)
     const [interestRate, setInterestRate] = useState(6.5)
     const [loanTerm, setLoanTerm] = useState(30)

     // Advanced assumptions
     const [appreciation, setAppreciation] = useState(3.5)
     const [rentInflation, setRentInflation] = useState(3.0)
     const [stockGrowth, setStockGrowth] = useState(7.0)

     // Refinance tool states
     const [refiBalance, setRefiBalance] = useState(400000)
     const [refiCurrentRate, setRefiCurrentRate] = useState(7.5)
     const [refiNewRate, setRefiNewRate] = useState(5.8)
     const [refiRemainingTerm, setRefiRemainingTerm] = useState(25)
     const [refiClosingCosts, setRefiClosingCosts] = useState(5000)

     // Handle City Change
     const handleCityChange = (code) => {
          setSelectedCity(code)
          if (code !== 'CUSTOM') {
               const city = CITY_DATA[code]
               setHomePrice(city.homePrice)
               setMonthlyRent(city.monthlyRent)
          }
     }

     // Cash Flow 30-Year Model
     const model = useMemo(() => {
          const price = Number(homePrice) || 0
          const rent = Number(monthlyRent) || 0
          const downPct = Number(downPaymentPct) || 0
          const rate = (Number(interestRate) || 0) / 100
          const term = Number(loanTerm) || 30
          const appRate = appreciation / 100
          const rentInfRate = rentInflation / 100
          const invRate = stockGrowth / 100

          const downPayment = price * (downPct / 100)
          const loanAmt = Math.max(0, price - downPayment)
          const buyingClosingCosts = price * 0.025 // 2.5% closing cost estimate

          // Monthly mortgage calculation
          const r = rate / 12
          const n = term * 12
          const monthlyMortgage = r > 0 ? (loanAmt * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1) : loanAmt / n

          const years = Array.from({ length: 30 }, (_, index) => index + 1)
          const timeline = []
          let breakEvenYear = null

          // Renter Opportunity Fund: starts with the Down Payment + Buying Closing Costs
          let renterInvestedAssets = downPayment + buyingClosingCosts

          // Cumulative costs trackers
          let renterTotalCost = 0
          let buyerTotalCost = buyingClosingCosts

          for (let y = 1; y <= 30; y++) {
               // 1. BUYING YEAR MODEL
               const appreciatedHomeVal = price * Math.pow(1 + appRate, y)
               
               // Mortgage balance remaining at year end
               let remainingPrincipal = loanAmt
               const monthlyRate = rate / 12
               const totalPayments = y * 12
               if (monthlyRate > 0) {
                    const factor = Math.pow(1 + monthlyRate, term * 12)
                    const currentFactor = Math.pow(1 + monthlyRate, totalPayments)
                    remainingPrincipal = Math.max(0, loanAmt * (factor - currentFactor) / (factor - 1))
               } else {
                    remainingPrincipal = Math.max(0, loanAmt - (loanAmt / (term * 12)) * totalPayments)
               }

               // Annual ownership costs (Property Tax 1.2%, Home Ins 0.5%, Maintenance 1% of current appreciated home value)
               const annualTax = appreciatedHomeVal * 0.012
               const annualIns = appreciatedHomeVal * 0.005
               const annualMaint = appreciatedHomeVal * 0.01

               // Total mortgage payments in year y
               const mortgagePaidInYear = monthlyMortgage * 12
               const annualBuyingOutflow = mortgagePaidInYear + annualTax + annualIns + annualMaint
               buyerTotalCost += annualBuyingOutflow

               // Selling commission (6% if sold this year)
               const sellingCosts = appreciatedHomeVal * 0.06
               const buyerEquityVal = appreciatedHomeVal - remainingPrincipal - sellingCosts
               const buyerNetWorth = buyerEquityVal

               // 2. RENTING YEAR MODEL
               const annualRentPaid = rent * 12 * Math.pow(1 + rentInfRate, y - 1)
               renterTotalCost += annualRentPaid

               // Opportunity investment growth
               renterInvestedAssets = renterInvestedAssets * (1 + invRate)

               // Cash flow difference: If buying outflow > renting outflow, renter invests the difference
               const difference = annualBuyingOutflow - annualRentPaid
               if (difference > 0) {
                    renterInvestedAssets += difference
               } else {
                    // If renting is more expensive, buyer theoretically has more to invest (we subtract it from renter assets)
                    renterInvestedAssets += difference // difference is negative, so it reduces renter asset pool
               }

               const renterNetWorth = renterInvestedAssets

               // Find Break-even point (where buying net worth crosses renting net worth)
               const benefit = buyerNetWorth - renterNetWorth

               timeline.push({
                    year: y,
                    homeValue: appreciatedHomeVal,
                    mortgageBalance: remainingPrincipal,
                    buyingCost: buyerTotalCost,
                    buyerNetWorth,
                    rentingCost: renterTotalCost,
                    renterNetWorth,
                    benefit
               })

               if (benefit > 0 && breakEvenYear === null) {
                    breakEvenYear = y
               }
          }

          return {
               monthlyMortgage,
               downPayment,
               loanAmt,
               breakEvenYear,
               timeline
          }
     }, [homePrice, monthlyRent, downPaymentPct, interestRate, loanTerm, appreciation, rentInflation, stockGrowth])

     // Refinance calculation logic
     const refiResult = useMemo(() => {
          const bal = Number(refiBalance) || 0
          const currRate = (Number(refiCurrentRate) || 0) / 100
          const newRate = (Number(refiNewRate) || 0) / 100
          const remTerm = Number(refiRemainingTerm) || 0
          const costs = Number(refiClosingCosts) || 0

          if (bal <= 0 || remTerm <= 0) return null

          const rCurr = currRate / 12
          const nCurr = remTerm * 12
          const currentMonthly = rCurr > 0 ? (bal * rCurr * Math.pow(1 + rCurr, nCurr)) / (Math.pow(1 + rCurr, nCurr) - 1) : bal / nCurr

          const rNew = newRate / 12
          const nNew = remTerm * 12
          const newMonthly = rNew > 0 ? (bal * rNew * Math.pow(1 + rNew, nNew)) / (Math.pow(1 + rNew, nNew) - 1) : bal / nNew

          const monthlySavings = currentMonthly - newMonthly
          const totalInterestSaved = (currentMonthly * nCurr) - (newMonthly * nNew) - costs
          const breakEvenMonths = monthlySavings > 0 ? costs / monthlySavings : 0

          return {
               currentMonthly,
               newMonthly,
               monthlySavings,
               totalInterestSaved,
               breakEvenMonths
          }
     }, [refiBalance, refiCurrentRate, refiNewRate, refiRemainingTerm, refiClosingCosts])

     return (
          <div>
               {/* Tab Controllers */}
               <div className="flex bg-gray-100 rounded-lg p-0.5 mb-6">
                    <button
                         onClick={() => setActiveTab('main')}
                         className={`flex-1 py-2 text-xs font-semibold rounded-md transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                              activeTab === 'main'
                                   ? 'bg-white text-gray-900 shadow-xs'
                                   : 'text-gray-500 hover:text-gray-900'
                         }`}
                    >
                         <MdHome size={15} /> Rent vs Buy Break-Even
                    </button>
                    <button
                         onClick={() => setActiveTab('refi')}
                         className={`flex-1 py-2 text-xs font-semibold rounded-md transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                              activeTab === 'refi'
                                   ? 'bg-white text-gray-900 shadow-xs'
                                   : 'text-gray-500 hover:text-gray-900'
                         }`}
                    >
                         <MdCalculate size={15} /> Refinance Calculator
                    </button>
               </div>

               {activeTab === 'main' ? (
                    <div>
                         {/* City Presets */}
                         <div className="mb-5">
                              <label className="block text-xs font-medium text-gray-500 mb-1.5">US Metro Area Preset</label>
                              <CustomSelect
                                   value={selectedCity}
                                   onChange={handleCityChange}
                                   options={CITY_OPTIONS}
                                   className="input-field text-xs sm:text-sm py-2 sm:py-2.5 bg-white border border-gray-200 rounded-lg"
                              />
                         </div>

                         {/* Core Inputs grid */}
                         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                              <div>
                                   <label className="block text-xs font-medium text-gray-500 mb-1.5">Home Purchase Price</label>
                                   <div className="relative">
                                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">$</span>
                                        <input
                                             type="number"
                                             value={homePrice}
                                             onChange={(e) => {
                                                  setSelectedCity('CUSTOM')
                                                  setHomePrice(e.target.value)
                                             }}
                                             className="input-field pl-7 py-2 sm:py-2.5 text-xs sm:text-sm"
                                        />
                                   </div>
                              </div>

                              <div>
                                   <label className="block text-xs font-medium text-gray-500 mb-1.5">Equivalent Monthly Rent</label>
                                   <div className="relative">
                                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">$</span>
                                        <input
                                             type="number"
                                             value={monthlyRent}
                                             onChange={(e) => {
                                                  setSelectedCity('CUSTOM')
                                                  setMonthlyRent(e.target.value)
                                             }}
                                             className="input-field pl-7 py-2 sm:py-2.5 text-xs sm:text-sm"
                                        />
                                   </div>
                              </div>

                              <div>
                                   <label className="block text-xs font-medium text-gray-500 mb-1.5">
                                        Down Payment ({downPaymentPct}%) — {fmt(model.downPayment)}
                                   </label>
                                   <input
                                        type="range"
                                        min="0"
                                        max="100"
                                        step="1"
                                        value={downPaymentPct}
                                        onChange={(e) => setDownPaymentPct(e.target.value)}
                                        className="w-full accent-gray-900 cursor-pointer h-1.5 bg-gray-200 rounded-lg"
                                   />
                              </div>

                              <div>
                                   <label className="block text-xs font-medium text-gray-500 mb-1.5">
                                        Mortgage Interest Rate ({interestRate}%)
                                   </label>
                                   <input
                                        type="range"
                                        min="2"
                                        max="10"
                                        step="0.1"
                                        value={interestRate}
                                        onChange={(e) => setInterestRate(e.target.value)}
                                        className="w-full accent-gray-900 cursor-pointer h-1.5 bg-gray-200 rounded-lg"
                                   />
                              </div>
                         </div>

                         {/* Advanced Assumptions Accordion */}
                         <details className="group border border-gray-100 rounded-xl bg-gray-50/50 mb-6">
                              <summary className="flex items-center justify-between px-4 py-3 cursor-pointer text-xs font-semibold text-gray-600 list-none select-none">
                                   ⚙️ Edit Advanced Economic Assumptions
                                   <span className="text-gray-400 group-open:rotate-180 transition-transform text-md">▼</span>
                              </summary>
                              <div className="px-4 pb-4 pt-2 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-gray-100">
                                   <div>
                                        <label className="block text-[10px] font-semibold text-gray-500 mb-1">Home Price Growth (% / yr)</label>
                                        <input
                                             type="number"
                                             step="0.1"
                                             value={appreciation}
                                             onChange={(e) => setAppreciation(Number(e.target.value))}
                                             className="input-field py-1.5 px-2.5 text-xs bg-white"
                                        />
                                   </div>
                                   <div>
                                        <label className="block text-[10px] font-semibold text-gray-500 mb-1">Rent Inflation (% / yr)</label>
                                        <input
                                             type="number"
                                             step="0.1"
                                             value={rentInflation}
                                             onChange={(e) => setRentInflation(Number(e.target.value))}
                                             className="input-field py-1.5 px-2.5 text-xs bg-white"
                                        />
                                   </div>
                                   <div>
                                        <label className="block text-[10px] font-semibold text-gray-500 mb-1">Stock Portfolio growth (% / yr)</label>
                                        <input
                                             type="number"
                                             step="0.1"
                                             value={stockGrowth}
                                             onChange={(e) => setStockGrowth(Number(e.target.value))}
                                             className="input-field py-1.5 px-2.5 text-xs bg-white"
                                        />
                                   </div>
                              </div>
                         </details>

                         {/* Break-even Result Highlight */}
                         <div className={`p-5 rounded-xl border text-center mb-6 animate-fade-in ${
                              model.breakEvenYear 
                                   ? 'bg-emerald-50/60 border-emerald-100 text-emerald-950' 
                                   : 'bg-amber-50/60 border-amber-100 text-amber-950'
                         }`}>
                              <p className="text-xs uppercase tracking-widest font-bold opacity-60 mb-1">Result Analysis</p>
                              {model.breakEvenYear ? (
                                   <div>
                                        <p className="text-2xl font-bold">Buying breaks even in {model.breakEvenYear} Years!</p>
                                        <p className="text-xs mt-1 text-emerald-800 leading-relaxed">
                                             If you stay in this home longer than <strong>{model.breakEvenYear} years</strong>, buying is more profitable than renting. Otherwise, renting and investing the down payment yields higher savings.
                                        </p>
                                   </div>
                              ) : (
                                   <div>
                                        <p className="text-xl font-bold">Renting is cheaper long term</p>
                                        <p className="text-xs mt-1 text-amber-800 leading-relaxed">
                                             Under current parameters (high interest rate or opportunity cost), renting remains cheaper than buying for the next 30 years.
                                        </p>
                                   </div>
                              )}
                         </div>

                         {/* Mini Breakdown Table */}
                         <div className="bg-white border border-gray-100 rounded-xl p-4 mb-6">
                              <p className="text-xs font-bold text-gray-800 mb-3 flex items-center gap-1.5">
                                   <MdShowChart size={16} /> 30-Year Financial Timeline Simulation
                              </p>
                              <div className="w-full">
                                   <table className="w-full text-left text-[10px] md:text-xs">
                                        <thead>
                                             <tr className="border-b border-gray-100 text-gray-400">
                                                  <th className="pb-2 font-medium">Year</th>
                                                  <th className="pb-2 font-medium hidden sm:table-cell">Home Value</th>
                                                  <th className="pb-2 font-medium hidden sm:table-cell">Mortgage Balance</th>
                                                  <th className="pb-2 font-medium">Buying Outflows</th>
                                                  <th className="pb-2 font-medium">Renting Outflows</th>
                                                  <th className="pb-2 font-medium text-right">Owner Advantage</th>
                                             </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-50 font-medium">
                                             {[1, 3, 5, 10, 15, 20, 30].map(y => {
                                                  const d = model.timeline[y - 1]
                                                  if (!d) return null
                                                  return (
                                                       <tr key={y} className="text-gray-700">
                                                            <td className="py-2.5 text-gray-500 w-10">Yr {y}</td>
                                                            <td className="py-2.5 hidden sm:table-cell">{fmt(d.homeValue)}</td>
                                                            <td className="py-2.5 hidden sm:table-cell">{fmt(d.mortgageBalance)}</td>
                                                            <td className="py-2.5 text-red-500/80">{fmt(d.buyingCost)}</td>
                                                            <td className="py-2.5 text-red-500/80">{fmt(d.rentingCost)}</td>
                                                            <td className={`py-2.5 text-right font-bold ${d.benefit >= 0 ? 'text-emerald-600' : 'text-amber-600'}`}>
                                                                 {d.benefit >= 0 ? `+${fmt(d.benefit)}` : fmt(d.benefit)}
                                                            </td>
                                                       </tr>
                                                  )
                                             })}
                                        </tbody>
                                   </table>
                              </div>
                         </div>
                    </div>
               ) : (
                    /* Refinance Cross-Sell Tool */
                    <div className="space-y-5 animate-fade-in">
                         <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 flex items-start gap-2.5 text-xs text-gray-600 leading-relaxed">
                              <MdInfoOutline size={16} className="mt-0.5 text-gray-400 flex-shrink-0" />
                              <span>Have a mortgage? See how much refi saves you. Enter current remaining balance and rates. We deduct closing costs automatically.</span>
                         </div>

                         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              <div>
                                   <label className="block text-xs font-medium text-gray-500 mb-1.5">Remaining Principal Balance</label>
                                   <div className="relative">
                                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">$</span>
                                        <input
                                             type="number"
                                             value={refiBalance}
                                             onChange={(e) => setRefiBalance(e.target.value)}
                                             className="input-field pl-7 py-2 sm:py-2.5 text-xs sm:text-sm"
                                        />
                                   </div>
                              </div>

                              <div>
                                   <label className="block text-xs font-medium text-gray-500 mb-1.5">Remaining Term (Years)</label>
                                   <input
                                        type="number"
                                        value={refiRemainingTerm}
                                        onChange={(e) => setRefiRemainingTerm(e.target.value)}
                                        className="input-field py-2 sm:py-2.5 text-xs sm:text-sm"
                                   />
                              </div>

                              <div>
                                   <label className="block text-xs font-medium text-gray-500 mb-1.5">Current Mortgage Rate (%)</label>
                                   <input
                                        type="number"
                                        step="0.1"
                                        value={refiCurrentRate}
                                        onChange={(e) => setRefiCurrentRate(e.target.value)}
                                        className="input-field py-2 sm:py-2.5 text-xs sm:text-sm"
                                   />
                              </div>

                              <div>
                                   <label className="block text-xs font-medium text-gray-500 mb-1.5">Proposed Refinance Rate (%)</label>
                                   <input
                                        type="number"
                                        step="0.1"
                                        value={refiNewRate}
                                        onChange={(e) => setRefiNewRate(e.target.value)}
                                        className="input-field py-2 sm:py-2.5 text-xs sm:text-sm"
                                   />
                              </div>

                              <div className="sm:col-span-2">
                                   <label className="block text-xs font-medium text-gray-500 mb-1.5">Estimated Closing Costs ($)</label>
                                   <input
                                        type="number"
                                        value={refiClosingCosts}
                                        onChange={(e) => setRefiClosingCosts(e.target.value)}
                                        className="input-field py-2 sm:py-2.5 text-xs sm:text-sm"
                                   />
                              </div>
                         </div>

                         {refiResult && (
                              <div className="bg-emerald-50/60 border border-emerald-100 rounded-xl p-5 space-y-4">
                                   <div className="flex flex-col sm:flex-row justify-between gap-4 text-center sm:text-left">
                                        <div>
                                             <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800">Monthly Savings</span>
                                             <p className="text-3xl font-extrabold text-emerald-950 mt-0.5">
                                                  {refiResult.monthlySavings > 0 ? fmt(refiResult.monthlySavings) : '$0'}
                                             </p>
                                        </div>
                                        <div>
                                             <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800">Net Lifetime Savings</span>
                                             <p className="text-3xl font-extrabold text-emerald-950 mt-0.5">
                                                  {refiResult.totalInterestSaved > 0 ? fmt(refiResult.totalInterestSaved) : '$0'}
                                             </p>
                                        </div>
                                   </div>

                                   <div className="border-t border-emerald-100 pt-3.5 text-xs text-emerald-900 leading-relaxed font-medium">
                                        {refiResult.monthlySavings > 0 ? (
                                             <p>
                                                  ✅ By refinancing, your monthly payment drops from <strong>{fmt(refiResult.currentMonthly)}</strong> to <strong>{fmt(refiResult.newMonthly)}</strong>.
                                                  You will break even on closing costs in <strong>{Math.ceil(refiResult.breakEvenMonths)} months</strong>.
                                             </p>
                                        ) : (
                                             <p className="text-amber-800">
                                                  ⚠️ The new proposed interest rate does not reduce your monthly payment. We recommend keeping your current loan term or looking for a lower rate.
                                             </p>
                                        )}
                                   </div>
                              </div>
                         )}
                    </div>
               )}
          </div>
     )
}
