import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'
import { TOOLS } from '@/lib/tools'

export const metadata = {
     title: 'About Us — Free Daily Calculators for US Residents',
     description:
          'Learn about LegTools.com. We build free, clean, mobile-friendly calculators for taxes, rent vs buy, student loans, and legal limits with no sign-ups or paywalls.',
     alternates: {
          canonical: 'https://legtools.com/about',
     },
     openGraph: {
          title: 'About Us | LegTools.com',
          description:
               'Learn about LegTools.com. We build free, clean, mobile-friendly calculators for taxes, rent vs buy, student loans, and legal limits with no sign-ups or paywalls.',
          url: 'https://legtools.com/about',
          images: [
               {
                    url: 'https://legtools.com/og-image.png',
                    width: 1200,
                    height: 630,
                    alt: 'About LegTools',
               },
          ],
     },
     twitter: {
          card: 'summary_large_image',
          title: 'About Us | LegTools.com',
          description:
               'Learn about LegTools.com. We build free, clean, mobile-friendly calculators for everyday US decisions.',
          images: ['https://legtools.com/og-image.png'],
     },
}

export default function AboutPage() {
     return (
          <>
               <Navbar />
               <main className="max-w-3xl mx-auto px-4 py-12">
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900 mb-4">About LegTools.com</h1>
                    <p className="text-sm text-gray-500 mb-8 leading-relaxed">
                         Free. Private. Transparent. High-utility tools built for everyday decisions.
                    </p>

                    <div className="prose prose-slate max-w-none space-y-6 text-sm text-gray-600 leading-relaxed">
                         <p>
                              Welcome to <strong>LegTools.com</strong>, a curated suite of lightweight web calculators and guides designed specifically to solve common financial, housing, and legal questions for US residents.
                         </p>

                         <h2 className="text-lg font-bold text-gray-900 mt-8 mb-2">Our Philosophy</h2>
                         <p>
                              The modern web is filled with bloated tools that force you to sign up, input your personal email address, or pay subscription fees just to get a simple mathematical breakdown. We believe that utility tools should be fast, private, and free.
                         </p>
                         <ul className="list-disc pl-5 space-y-1.5">
                              <li><strong>No Sign-up Ever:</strong> You don't need to create an account or provide a username/password to use any of our calculators.</li>
                              <li><strong>Privacy-First:</strong> We do not store your calculated values, salary details, or personal choices. All computations happen in your browser.</li>
                              <li><strong>Zero Bloat:</strong> Our pages are pre-rendered statically to ensure lightning-fast loading speeds on mobile devices.</li>
                         </ul>

                         <h2 className="text-lg font-bold text-gray-900 mt-8 mb-4">Explore Our Tools</h2>
                         <p>
                              We organize our tools into simple categories so you can quickly find what you need to calculate:
                         </p>

                         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
                              <div className="p-4 rounded-xl border border-gray-100 bg-white">
                                   <h3 className="font-bold text-xs text-blue-600 uppercase tracking-wide mb-2">Finance & Taxes</h3>
                                   <ul className="space-y-1.5 text-xs text-gray-500">
                                        <li>
                                             <Link href="/tools/paycheck-tax-calculator" className="hover:underline hover:text-gray-900">
                                                  Paycheck Tax Calculator →
                                             </Link>
                                        </li>
                                        <li>
                                             <Link href="/tools/rent-vs-buy-calculator" className="hover:underline hover:text-gray-900">
                                                  Rent vs Buy Calculator →
                                             </Link>
                                        </li>
                                        <li>
                                             <Link href="/tools/student-loan-payoff-calculator" className="hover:underline hover:text-gray-900">
                                                  Student Loan Payoff Calculator →
                                             </Link>
                                        </li>
                                   </ul>
                              </div>

                              <div className="p-4 rounded-xl border border-gray-100 bg-white">
                                   <h3 className="font-bold text-xs text-amber-600 uppercase tracking-wide mb-2">Legal & Auto</h3>
                                   <ul className="space-y-1.5 text-xs text-gray-500">
                                        <li>
                                             <Link href="/tools/window-tint-laws" className="hover:underline hover:text-gray-900">
                                                  Window Tint Laws Finder →
                                             </Link>
                                        </li>
                                        <li>
                                             <Link href="/tools/small-claims-court-limits" className="hover:underline hover:text-gray-900">
                                                  Small Claims Court Limits →
                                             </Link>
                                        </li>
                                   </ul>
                              </div>

                              <div className="p-4 rounded-xl border border-gray-100 bg-white">
                                   <h3 className="font-bold text-xs text-purple-600 uppercase tracking-wide mb-2">Home & Living</h3>
                                   <ul className="space-y-1.5 text-xs text-gray-500">
                                        <li>
                                             <Link href="/tools/moving-cost-estimator" className="hover:underline hover:text-gray-900">
                                                  Moving Cost Estimator →
                                             </Link>
                                        </li>
                                        <li>
                                             <Link href="/tools/grocery-inflation-tracker" className="hover:underline hover:text-gray-900">
                                                  Grocery Inflation Tracker →
                                             </Link>
                                        </li>
                                        <li>
                                             <Link href="/tools/electricity-bill-calculator" className="hover:underline hover:text-gray-900">
                                                  Electricity Bill Estimator →
                                             </Link>
                                        </li>
                                   </ul>
                              </div>

                              <div className="p-4 rounded-xl border border-gray-100 bg-white">
                                   <h3 className="font-bold text-xs text-rose-600 uppercase tracking-wide mb-2">Productivity</h3>
                                   <ul className="space-y-1.5 text-xs text-gray-500">
                                        <li>
                                             <Link href="/tools/meeting-cost-calculator" className="hover:underline hover:text-gray-900">
                                                  Meeting Cost Ticker →
                                             </Link>
                                        </li>
                                        <li>
                                             <Link href="/tools/email-subject-tester" className="hover:underline hover:text-gray-900">
                                                  Email Subject Line Tester →
                                             </Link>
                                        </li>
                                   </ul>
                              </div>
                         </div>

                         <h2 className="text-lg font-bold text-gray-900 mt-8 mb-2">How We Maintain LegTools</h2>
                         <p>
                              This site is supported through non-intrusive display ads and strategic affiliate marketing links (such as home refinancing, moving services, or office tools). Rest assured, all affiliate recommendations are thoroughly vetted and are only displayed when they offer direct, high-value cost savings to our users. We never sell your data because we do not collect it in the first place.
                         </p>

                         <p className="pt-4">
                              Have feedback or a request for a new calculator? Please reach out to us via our <Link href="/contact" className="text-gray-950 font-semibold underline hover:text-gray-700">Contact Page</Link>.
                         </p>
                    </div>
               </main>
               <Footer />
          </>
     )
}
