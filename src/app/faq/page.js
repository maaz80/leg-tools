import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'
import { MdQuestionAnswer, MdPercent, MdSecurity, MdDirectionsCar, MdHelpOutline } from 'react-icons/md'

export const metadata = {
     title: 'Frequently Asked Questions (FAQ) — LegTools.com',
     description:
          'Find answers to common questions about LegTools calculators, calculation accuracy, privacy features, and local state VLT tint limits.',
     alternates: {
          canonical: 'https://legtools.com/faq',
     },
     openGraph: {
          title: 'Frequently Asked Questions (FAQ) | LegTools.com',
          description:
               'Find answers to common questions about LegTools calculators, calculation accuracy, privacy features, and local state VLT tint limits.',
          url: 'https://legtools.com/faq',
          images: [
               {
                    url: 'https://legtools.com/og-image.png',
                    width: 1200,
                    height: 630,
                    alt: 'LegTools FAQ',
               },
          ],
     },
     twitter: {
          card: 'summary_large_image',
          title: 'Frequently Asked Questions (FAQ) | LegTools.com',
          description:
               'Find answers to common questions about LegTools calculators, calculation accuracy, privacy features, and local state VLT tint limits.',
          images: ['https://legtools.com/og-image.png'],
     },
}

const FAQ_SECTIONS = [
     {
          title: 'General Platform Questions',
          icon: MdQuestionAnswer,
          color: 'text-blue-600 bg-blue-50',
          items: [
               {
                    q: 'Is LegTools completely free to use?',
                    a: 'Yes, 100% of our calculators, state law reference pages, and guides are completely free to use. There are no paid memberships, paywalls, or features locked behind subscriptions.'
               },
               {
                    q: 'Do I need to sign up or create an account to use the tools?',
                    a: 'No. We do not require usernames, passwords, or emails. You can open any tool and start calculating instantly without any registration barriers.'
               },
               {
                    q: 'How can I access the tools directly?',
                    a: 'You can access all calculators from our homepage. Popular tools include our Rent vs Buy Calculator, Paycheck Tax Calculator, and the Window Tint Laws Finder.'
               },
               {
                    q: 'Is there a limit on how many calculations I can run?',
                    a: 'No. There are no daily or lifetime limits. You can perform as many calculations as you need, whenever you want. The calculations happen locally in your browser, consuming none of our server bandwidth.'
               }
          ]
     },
     {
          title: 'Accuracy & Calculations',
          icon: MdPercent,
          color: 'text-amber-600 bg-amber-50',
          items: [
               {
                    q: 'Where do you source the data for calculations?',
                    a: 'We use official public databases. For example, our Grocery Inflation Tracker uses data from the US Bureau of Labor Statistics (BLS). Our State Window Tint limits are verified through state legislative statutes, DMV registers, and window film organizations.'
               },
               {
                    q: 'Are the paycheck tax brackets up to date?',
                    a: 'Yes, we regularly audit and update state and federal tax withholding formulas to ensure calculations align with current tax codes.'
               },
               {
                    q: 'Can I use these calculators as official advice?',
                    a: 'No. Our tools are designed as educational estimators to help guide your decision making. They are not legal, financial, or tax advice. For binding financial and legal audits, please consult a certified public accountant (CPA) or licensed attorney.'
               },
               {
                    q: 'How often are the inflation trackers updated?',
                    a: 'Our grocery inflation tracker is updated monthly as soon as the US Bureau of Labor Statistics (BLS) releases new CPI average retail food price data.'
               }
          ]
     },
     {
          title: 'Privacy & Safety',
          icon: MdSecurity,
          color: 'text-green-600 bg-green-50',
          items: [
               {
                    q: 'Is my financial data stored on your servers?',
                    a: 'No. Your privacy is our highest priority. All calculations and inputs happen locally inside your browser (client-side). We do not record, collect, or store your wages, state choices, debt figures, or search terms.'
               },
               {
                    q: 'Do you track my browsing activity?',
                    a: 'We do not run tracking cookies. We only use lightweight, privacy-compliant analytics to measure overall website visits to optimize site performance.'
               },
               {
                    q: 'Do you share my calculation data with third parties?',
                    a: 'Since we do not collect or store any of your inputs, calculations, or financial profiles, it is mathematically impossible for us to share, sell, or leak your data to third parties.'
               }
          ]
     },
     {
          title: 'Specific Tool Calculations',
          icon: MdDirectionsCar,
          color: 'text-purple-600 bg-purple-50',
          items: [
               {
                    q: 'How does the Rent vs Buy calculator estimate the break-even year?',
                    a: 'The calculator runs a year-by-year cash flow comparison. It contrasts rent cost, rental inflation, and investment returns (opportunity cost of down payment) against home price appreciation, mortgage interest, property taxes, home insurance, and maintenance costs.'
               },
               {
                    q: 'How does the Window Tint Laws finder determine compliance?',
                    a: 'It checks your state\'s Visible Light Transmission (VLT %) percentage limits. It cross-checks whether you drive a passenger sedan or an SUV/Van (which have more lenient rules in many states for back side and rear windows) and verifies reflectivity and medical exemption rules.'
               }
          ]
     }
]

export default function FAQPage() {
     return (
          <>
               <Navbar />
               <main className="max-w-3xl mx-auto px-4 py-12">
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900 mb-4">Frequently Asked Questions</h1>
                    <p className="text-sm text-gray-500 mb-10 leading-relaxed">
                         Find quick answers to common questions about LegTools.com, calculator accuracy, data privacy, and usage limits.
                    </p>

                    <div className="space-y-8">
                         {FAQ_SECTIONS.map((section, idx) => {
                              const Icon = section.icon
                              return (
                                   <div key={idx} className="space-y-4">
                                        <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider flex items-center gap-2">
                                             <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${section.color}`}>
                                                  <Icon size={16} />
                                             </div>
                                             {section.title}
                                        </h2>

                                        <div className="space-y-2">
                                             {section.items.map((item, itemIdx) => (
                                                  <details key={itemIdx} className="group bg-white hover:bg-gray-50/50 rounded-xl transition-colors mb-2 overflow-hidden shadow-2xs">
                                                       <summary className="flex items-center justify-between px-5 py-4 cursor-pointer text-sm font-medium text-gray-800 list-none">
                                                            {item.q}
                                                            <span className="text-gray-400 group-open:rotate-180 transition-transform text-lg leading-none">›</span>
                                                       </summary>
                                                       <p className="px-5 pb-4 text-sm text-gray-500 leading-relaxed pt-1">
                                                            {item.a}
                                                       </p>
                                                  </details>
                                             ))}
                                        </div>
                                   </div>
                              )
                         })}
                    </div>

                    <div className="bg-slate-900 text-white rounded-xl p-6 shadow-sm mt-12 flex flex-col md:flex-row items-center justify-between gap-4">
                         <div>
                              <h3 className="font-bold text-sm">Still have questions?</h3>
                              <p className="text-xs text-slate-300 mt-1">Get in touch directly via our form or drop us an email.</p>
                         </div>
                         <div className="flex gap-2">
                              <Link href="/contact" className="bg-white text-slate-900 text-xs font-bold px-4 py-2 rounded-lg hover:bg-slate-100 transition-colors">
                                   Contact Form →
                              </Link>
                         </div>
                    </div>
               </main>
               <Footer />
          </>
     )
}
