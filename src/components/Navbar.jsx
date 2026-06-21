// src/components/Navbar.js
'use client'

import Link from 'next/link'
import { useState } from 'react'
import { MdMenu, MdClose } from 'react-icons/md'

const NAV_LINKS = [
     { href: '/', label: 'Tools' },
     { href: '/blog', label: 'Blogs' },
     { href: '/faq', label: 'FAQ' },
     { href: '/about', label: 'About' },
]

export default function Navbar() {
     const [open, setOpen] = useState(false)

     return (
          <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
               <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">

                    {/* Logo */}
                    <Link
                         href="/"
                         className="flex items-center"
                    >
                         <img 
                              src="/legtools-logo.svg" 
                              alt="LegTools" 
                              className="h-8 w-auto max-w-[130px] sm:h-9 sm:max-w-[150px] object-contain transition-all duration-200"
                         />
                    </Link>

                    {/* Desktop nav */}
                    <nav className="hidden md:flex items-center gap-1">
                         {NAV_LINKS.map((link) => (
                              <Link
                                   key={link.href}
                                   href={link.href}
                                   className="text-[13px] text-gray-500 hover:text-gray-900 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors"
                              >
                                   {link.label}
                              </Link>
                         ))}
                    </nav>

                    {/* Mobile hamburger */}
                    <button
                         className="md:hidden p-2 text-gray-500 hover:text-gray-900"
                         onClick={() => setOpen(!open)}
                         aria-label="Toggle menu"
                    >
                         {open ? <MdClose size={22} /> : <MdMenu size={22} />}
                    </button>
               </div>

               {/* Mobile dropdown */}
               {open && (
                    <div className="md:hidden border-t border-gray-100 bg-white px-4 py-3 flex flex-col gap-1">
                         {NAV_LINKS.map((link) => (
                              <Link
                                   key={link.href}
                                   href={link.href}
                                   className="text-[13px] text-gray-600 hover:text-gray-900 py-2 px-3 rounded-lg hover:bg-gray-50"
                                   onClick={() => setOpen(false)}
                              >
                                   {link.label}
                              </Link>
                         ))}
                    </div>
               )}
          </header>
     )
}