import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { MdErrorOutline, MdDirectionsCar, MdAttachMoney, MdHome, MdLocalShipping, MdOutlineEmail } from 'react-icons/md'

export const metadata = {
     title: 'Page Not Found — LegTools.com',
     description: 'The page you are looking for does not exist. Explore our free paycheck, housing, and legal calculators on LegTools.',
}

export default function NotFound() {
     return (
          <>
               <Navbar />
               <main className="max-w-3xl mx-auto px-4 py-16 text-center">
                    {/* Error Icon */}
                    <div className="w-16 h-16 bg-red-50 text-red-650 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-red-100">
                         <MdErrorOutline size={36} />
                    </div>

                    <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-900 mb-2">
                         404 — Page Not Found
                    </h1>
                    <p className="text-sm text-gray-500 max-w-md mx-auto mb-10 leading-relaxed">
                         Sorry, the page you are looking for doesn't exist, has been removed, or the address was typed incorrectly.
                    </p>

                    {/* Quick Tool Links */}
                    <div className="text-left max-w-xl mx-auto border border-gray-100 bg-white p-6 rounded-2xl shadow-xs space-y-4">
                         <h2 className="text-xs font-bold text-gray-900 uppercase tracking-wider border-b border-gray-50 pb-2">
                              Jump directly to our calculators:
                         </h2>

                         <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                              <Link href="/tools/paycheck-tax-calculator" className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-50 text-gray-700 hover:text-gray-900 transition-colors">
                                   <MdAttachMoney className="text-blue-600" size={16} />
                                   <span>Paycheck Tax Calculator</span>
                              </Link>
                              
                              <Link href="/tools/rent-vs-buy-calculator" className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-50 text-gray-700 hover:text-gray-900 transition-colors">
                                   <MdHome className="text-green-600" size={16} />
                                   <span>Rent vs Buy Calculator</span>
                              </Link>
                              
                              <Link href="/tools/window-tint-laws" className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-50 text-gray-700 hover:text-gray-900 transition-colors">
                                   <MdDirectionsCar className="text-amber-600" size={16} />
                                   <span>Window Tint Laws Finder</span>
                              </Link>
                              
                              <Link href="/tools/moving-cost-estimator" className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-50 text-gray-700 hover:text-gray-900 transition-colors">
                                   <MdLocalShipping className="text-purple-600" size={16} />
                                   <span>Moving Cost Estimator</span>
                              </Link>

                              <Link href="/tools/email-subject-tester" className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-50 text-gray-700 hover:text-gray-900 transition-colors">
                                   <MdOutlineEmail className="text-rose-600" size={16} />
                                   <span>Email Subject Line Tester</span>
                              </Link>

                              <Link href="/" className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-50 text-gray-900 font-semibold transition-colors">
                                   <span>View All Calculators →</span>
                              </Link>
                         </div>
                    </div>
               </main>
               <Footer />
          </>
     )
}
