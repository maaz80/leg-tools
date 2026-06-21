// src/components/Footer.js
import Link from 'next/link'
import { TOOLS } from '@/lib/tools'

const COMPANY_LINKS = [
     { href: '/about', label: 'About' },
     { href: '/blog', label: 'Blog' },
     { href: '/faq', label: 'FAQ' },
     { href: '/guide', label: 'Guide' },
     { href: '/privacy-policy', label: 'Privacy Policy' },
     { href: '/disclaimer', label: 'Disclaimer' },
     { href: '/terms', label: 'Terms of Use' },
     { href: '/contact', label: 'Contact' },
]

export default function Footer() {
     return (
          <footer className="bg-gray-900 text-gray-400 mt-16">
               <div className="max-w-5xl mx-auto px-4 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">

                    <div className="space-y-3">
                         <Link href="/" className="inline-block">
                              <img 
                                   src="/legtools-logo.svg" 
                                   alt="LegTools" 
                                   className="h-8 w-auto max-w-[130px] sm:h-9 sm:max-w-[150px] object-contain brightness-0 invert opacity-90 hover:opacity-100 transition-opacity"
                              />
                         </Link>
                         <p className="text-xs leading-relaxed">
                              Free daily-use calculators for US residents. No sign-up ever.
                         </p>
                    </div>

                    <div>
                         <p className="text-white font-semibold text-sm mb-3">Tools</p>
                         <ul className="space-y-2">
                              {TOOLS.slice(0, 6).map((tool) => (
                                   <li key={tool.slug}>
                                        <Link
                                             href={`/tools/${tool.slug}`}
                                             className="text-xs hover:text-white transition-colors"
                                        >
                                             {tool.name}
                                        </Link>
                                   </li>
                              ))}
                         </ul>
                    </div>

                    <div>
                         <p className="text-white font-semibold text-sm mb-3">More Tools</p>
                         <ul className="space-y-2">
                              {TOOLS.slice(6).map((tool) => (
                                   <li key={tool.slug}>
                                        <Link
                                             href={`/tools/${tool.slug}`}
                                             className="text-xs hover:text-white transition-colors"
                                        >
                                             {tool.name}
                                        </Link>
                                   </li>
                              ))}
                         </ul>
                    </div>

                    <div>
                         <p className="text-white font-semibold text-sm mb-3">Company</p>
                         <ul className="space-y-2">
                              {COMPANY_LINKS.map((link) => (
                                   <li key={link.href}>
                                        <Link
                                             href={link.href}
                                             className="text-xs hover:text-white transition-colors"
                                        >
                                             {link.label}
                                        </Link>
                                   </li>
                              ))}
                         </ul>
                    </div>
               </div>

               <div className="border-t border-gray-800 text-center py-4">
                    <p className="text-xs text-gray-600">
                         © {new Date().getFullYear()} LegTools.com · Not financial, legal, or medical advice.
                    </p>
               </div>
          </footer>
     )
}