import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'
import {
     MdBook,
     MdAttachMoney,
     MdHome,
     MdSchool,
     MdGavel,
     MdFitnessCenter,
     MdElectricBolt,
     MdShoppingCart,
     MdLocalShipping,
     MdTimer,
     MdEmail,
     MdDirectionsCar
} from 'react-icons/md'

export const metadata = {
     title: 'LegTools Guide — How to Use Our Online Calculators',
     description:
          'Detailed guidelines, inputs description, and formulas for all LegTools calculators. Learn how to estimate paycheck taxes, housing break-even, debt payoff, and more.',
     alternates: {
          canonical: 'https://legtools.com/guide',
     },
     openGraph: {
          title: 'LegTools Guide | LegTools.com',
          description:
               'Detailed guidelines, inputs description, and formulas for all LegTools calculators. Learn how to estimate paycheck taxes, housing break-even, debt payoff, and more.',
          url: 'https://legtools.com/guide',
          images: [
               {
                    url: 'https://legtools.com/og-image.png',
                    width: 1200,
                    height: 630,
                    alt: 'LegTools User Guide',
               },
          ],
     },
     twitter: {
          card: 'summary_large_image',
          title: 'LegTools Guide | LegTools.com',
          description:
               'Detailed guidelines, inputs description, and formulas for all LegTools calculators.',
          images: ['https://legtools.com/og-image.png'],
     },
}

export default function GuidePage() {
     return (
          <>
               <Navbar />
               <main className="max-w-3xl mx-auto px-4 py-12">
                    <h1 className="text-xl md:text-3xl font-bold tracking-tight text-gray-900 mb-4 flex items-center gap-2">
                         <MdBook className="text-gray-500 animate-pulse" />
                         LegTools User Manual
                    </h1>
                    <p className="text-sm text-gray-500 mb-10 leading-relaxed">
                         Learn the math, required inputs, and interpretation guidelines for all 11 daily utility calculators in our suite.
                    </p>

                    <div className="space-y-6 text-sm text-gray-650 leading-relaxed">
                         
                         {/* 1. Paycheck Tax Calculator */}
                         <section className="bg-white border border-gray-100 rounded-xl p-6 shadow-2xs space-y-3">
                              <h2 className="text-sm font-bold text-gray-900 flex items-center gap-2 uppercase tracking-wide">
                                   <MdAttachMoney className="text-blue-600" size={18} />
                                   Paycheck Tax Calculator
                              </h2>
                              <p className="text-xs text-gray-500">
                                   <strong>Purpose:</strong> Estimates federal, state, and FICA tax withholdings to show your true take-home pay.
                              </p>
                              <p className="text-xs text-gray-500">
                                   <strong>How to use:</strong> Enter your gross annual salary or hourly rate, pay cycle frequency (weekly, bi-weekly, monthly), and select your US state. The tool applies current progressive income tax brackets, flat Social Security (6.2%), and Medicare (1.45%) rates to calculate net wages.
                              </p>
                              <Link href="/tools/paycheck-tax-calculator" className="inline-flex text-xs font-semibold text-blue-600 hover:underline">
                                   Open Paycheck Calculator →
                              </Link>
                         </section>

                         {/* 2. Rent vs Buy Calculator */}
                         <section className="bg-white border border-gray-100 rounded-xl p-6 shadow-2xs space-y-3">
                              <h2 className="text-sm font-bold text-gray-900 flex items-center gap-2 uppercase tracking-wide">
                                   <MdHome className="text-green-600" size={18} />
                                   Rent vs Buy Calculator
                              </h2>
                              <p className="text-xs text-gray-500">
                                   <strong>Purpose:</strong> Determines the exact break-even year where buying a home becomes cheaper than renting.
                              </p>
                              <p className="text-xs text-gray-500">
                                   <strong>How to use:</strong> Enter your monthly rent, target home purchase price, down payment percentage, mortgage interest rate, and local property taxes. The model simulates equity building, mortgage payments, maintenance costs, and opportunity cost of investing the down payment elsewhere to calculate the break-even timeline.
                              </p>
                              <Link href="/tools/rent-vs-buy-calculator" className="inline-flex text-xs font-semibold text-green-600 hover:underline">
                                   Open Rent vs Buy Calculator →
                              </Link>
                         </section>

                         {/* 3. Student Loan Payoff */}
                         <section className="bg-white border border-gray-100 rounded-xl p-6 shadow-2xs space-y-3">
                              <h2 className="text-sm font-bold text-gray-900 flex items-center gap-2 uppercase tracking-wide">
                                   <MdSchool className="text-blue-500" size={18} />
                                   Student Loan Payoff Comparator
                              </h2>
                              <p className="text-xs text-gray-500">
                                   <strong>Purpose:</strong> Evaluates interest savings between the Debt Avalanche (highest-interest first) and Debt Snowball (smallest-balance first) methods.
                              </p>
                              <p className="text-xs text-gray-500">
                                   <strong>How to use:</strong> Add your individual student loans with their respective balances and interest rates, and input your monthly extra payoff payment. The tool calculates exact payoff dates and total interest paid under both strategies.
                              </p>
                              <Link href="/tools/student-loan-payoff-calculator" className="inline-flex text-xs font-semibold text-blue-500 hover:underline">
                                   Open Student Loan Comparator →
                              </Link>
                         </section>

                         {/* 4. Small Claims Court Limits */}
                         <section className="bg-white border border-gray-100 rounded-xl p-6 shadow-2xs space-y-3">
                              <h2 className="text-sm font-bold text-gray-900 flex items-center gap-2 uppercase tracking-wide">
                                   <MdGavel className="text-amber-600" size={18} />
                                   Small Claims Court Limits
                              </h2>
                              <p className="text-xs text-gray-500">
                                   <strong>Purpose:</strong> Look up the maximum dollar amount you can sue for in small claims court, organized by state.
                              </p>
                              <p className="text-xs text-gray-500">
                                   <strong>How to use:</strong> Simply select your US state or search the reference table. The tool provides the dollar limit (e.g., $10,000 in California, $20,000 in Texas) alongside filing fees and links to state court websites.
                              </p>
                              <Link href="/tools/small-claims-court-limits" className="inline-flex text-xs font-semibold text-amber-600 hover:underline">
                                   Open Small Claims Limits →
                              </Link>
                         </section>

                         {/* 5. Exercise Calorie Comparator */}
                         <section className="bg-white border border-gray-100 rounded-xl p-6 shadow-2xs space-y-3">
                              <h2 className="text-sm font-bold text-gray-900 flex items-center gap-2 uppercase tracking-wide">
                                   <MdFitnessCenter className="text-emerald-600" size={18} />
                                   Exercise Calorie Comparator
                              </h2>
                              <p className="text-xs text-gray-500">
                                   <strong>Purpose:</strong> Compares calorie burn across different workouts adjusted for your body weight.
                              </p>
                              <p className="text-xs text-gray-500">
                                   <strong>How to use:</strong> Enter your body weight and exercise duration. Select activities (running, cycling, swimming, lifting) to see side-by-side estimated energy expenditure based on standard MET (Metabolic Equivalent of Task) values.
                              </p>
                              <Link href="/tools/exercise-calorie-comparator" className="inline-flex text-xs font-semibold text-emerald-600 hover:underline">
                                   Open Calorie Comparator →
                              </Link>
                         </section>

                         {/* 6. Electricity Bill Estimator */}
                         <section className="bg-white border border-gray-100 rounded-xl p-6 shadow-2xs space-y-3">
                              <h2 className="text-sm font-bold text-gray-900 flex items-center gap-2 uppercase tracking-wide">
                                   <MdElectricBolt className="text-yellow-600" size={18} />
                                   Electricity Bill Estimator
                              </h2>
                              <p className="text-xs text-gray-500">
                                   <strong>Purpose:</strong> Computes the electricity cost of specific home appliances based on local state utility rates.
                              </p>
                              <p className="text-xs text-gray-500">
                                   <strong>How to use:</strong> Input your appliance wattage, daily hours of use, and select your state. The tool applies local utility averages (cents per kWh) to estimate your monthly and yearly power bills.
                              </p>
                              <Link href="/tools/electricity-bill-calculator" className="inline-flex text-xs font-semibold text-yellow-600 hover:underline">
                                   Open Electricity Estimator →
                              </Link>
                         </section>

                         {/* 7. Grocery Inflation Tracker */}
                         <section className="bg-white border border-gray-100 rounded-xl p-6 shadow-2xs space-y-3">
                              <h2 className="text-sm font-bold text-gray-900 flex items-center gap-2 uppercase tracking-wide">
                                   <MdShoppingCart className="text-purple-600" size={18} />
                                   Grocery Inflation Tracker
                              </h2>
                              <p className="text-xs text-gray-500">
                                   <strong>Purpose:</strong> Measures how much your monthly grocery expenses have inflated since 2020.
                              </p>
                              <p className="text-xs text-gray-500">
                                   <strong>How to use:</strong> Enter your current monthly grocery bill. The tracker queries historical Bureau of Labor Statistics (BLS) Consumer Price Index (CPI) datasets to show what the same basket of food cost in 2020.
                              </p>
                              <Link href="/tools/grocery-inflation-tracker" className="inline-flex text-xs font-semibold text-purple-600 hover:underline">
                                   Open Grocery Tracker →
                              </Link>
                         </section>

                         {/* 8. Moving Cost Estimator */}
                         <section className="bg-white border border-gray-100 rounded-xl p-6 shadow-2xs space-y-3">
                              <h2 className="text-sm font-bold text-gray-900 flex items-center gap-2 uppercase tracking-wide">
                                   <MdLocalShipping className="text-rose-600" size={18} />
                                   Moving Cost Estimator
                              </h2>
                              <p className="text-xs text-gray-500">
                                   <strong>Purpose:</strong> Estimates local and long-distance moving costs including truck rentals, labor, and materials.
                              </p>
                              <p className="text-xs text-gray-500">
                                   <strong>How to use:</strong> Input your moving distance in miles, home size (bedrooms), and whether you need packing supplies or professional loading labor. It calculates average market quotes.
                              </p>
                              <Link href="/tools/moving-cost-estimator" className="inline-flex text-xs font-semibold text-rose-600 hover:underline">
                                   Open Moving Estimator →
                              </Link>
                         </section>

                         {/* 9. Meeting Cost Calculator */}
                         <section className="bg-white border border-gray-100 rounded-xl p-6 shadow-2xs space-y-3">
                              <h2 className="text-sm font-bold text-gray-900 flex items-center gap-2 uppercase tracking-wide">
                                   <MdTimer className="text-slate-650" size={18} />
                                   Meeting Cost Ticker
                              </h2>
                              <p className="text-xs text-gray-500">
                                   <strong>Purpose:</strong> Calculates the real-time financial drain of corporate meetings based on participant salaries.
                              </p>
                              <p className="text-xs text-gray-500">
                                   <strong>How to use:</strong> Input the number of attendees, their average hourly wage, and start the meeting ticker. The tool runs a real-time live clock showing the total dollar cost accumulating.
                              </p>
                              <Link href="/tools/meeting-cost-calculator" className="inline-flex text-xs font-semibold text-slate-700 hover:underline">
                                   Open Meeting Ticker →
                              </Link>
                         </section>

                         {/* 10. Email Subject Line Tester */}
                         <section className="bg-white border border-gray-100 rounded-xl p-6 shadow-2xs space-y-3">
                              <h2 className="text-sm font-bold text-gray-900 flex items-center gap-2 uppercase tracking-wide">
                                   <MdEmail className="text-rose-500" size={18} />
                                   Email Subject Line Tester
                              </h2>
                              <p className="text-xs text-gray-500">
                                   <strong>Purpose:</strong> Analyzes subject lines to maximize email open rates and avoid spam filter algorithms.
                              </p>
                              <p className="text-xs text-gray-500">
                                   <strong>How to use:</strong> Enter your draft subject line and preview text. The evaluator scores it from 0 to 100 based on character limits, capitalization, emojis, and a database of spam trigger words.
                              </p>
                              <Link href="/tools/email-subject-tester" className="inline-flex text-xs font-semibold text-rose-500 hover:underline">
                                   Open Subject Tester →
                              </Link>
                         </section>

                         {/* 11. Window Tint Laws Finder */}
                         <section className="bg-white border border-gray-100 rounded-xl p-6 shadow-2xs space-y-3">
                              <h2 className="text-sm font-bold text-gray-900 flex items-center gap-2 uppercase tracking-wide">
                                   <MdDirectionsCar className="text-amber-500" size={18} />
                                   Window Tint Laws Finder
                              </h2>
                              <p className="text-xs text-gray-500">
                                   <strong>Purpose:</strong> Checks legal Visible Light Transmission (VLT %) boundaries by state for passenger cars and SUVs.
                              </p>
                              <p className="text-xs text-gray-500">
                                   <strong>How to use:</strong> Select your state and vehicle type. Toggle to the <strong>Simulator</strong> tab to move VLT sliders for front, rear, and back windows, and check if your planned tint is legal or too dark.
                              </p>
                              <Link href="/tools/window-tint-laws" className="inline-flex text-xs font-semibold text-amber-500 hover:underline">
                                   Open Tint Laws Finder →
                              </Link>
                         </section>

                    </div>
               </main>
               <Footer />
          </>
     )
}
