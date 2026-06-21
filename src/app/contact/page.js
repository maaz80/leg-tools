// src/app/contact/page.js
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'
import ContactForm from '@/components/ContactForm'
import { MdEmail, MdHelpOutline } from 'react-icons/md'

export const metadata = {
  title: 'Contact Us | LegTools.com',
  description:
    'Have a question, feedback, or calculator suggestion? Contact the LegTools team directly. We are always looking to improve our daily utility tools.',
  alternates: {
    canonical: 'https://legtools.com/contact',
  },
  openGraph: {
    title: 'Contact Us | LegTools.com',
    description:
      'Have a question, feedback, or calculator suggestion? Contact the LegTools team directly. We are always looking to improve our daily utility tools.',
    url: 'https://legtools.com/contact',
    images: [
      {
        url: 'https://legtools.com/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Contact LegTools',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Us | LegTools.com',
    description:
      'Have a question, feedback, or calculator suggestion? Contact the LegTools team directly.',
    images: ['https://legtools.com/og-image.png'],
  },
}

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 mb-4">Contact Us</h1>
        <p className="text-sm text-gray-500 mb-8 leading-relaxed">
          Have a question, feedback, or a suggestion for a new calculator? We would love to hear from you.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Contact Form Client Component */}
          <ContactForm />

          {/* Contact Info Sidebar */}
          <div className="md:col-span-5 space-y-6">
            {/* Direct Email Card */}
            <div className="bg-gray-50 border border-gray-100 p-5 rounded-xl space-y-3">
              <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider flex items-center gap-1.5">
                <MdEmail className="text-gray-500" />
                Direct Contact
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                You can email us directly if you have detailed questions or partnership inquiries:
              </p>
              <a href="mailto:support@legtools.com" className="block text-xs sm:text-sm font-semibold text-gray-950 underline hover:text-gray-700">
                support@legtools.com
              </a>
            </div>

            {/* Help Center Suggestion */}
            <div className="bg-white border border-gray-100 p-5 rounded-xl space-y-3">
              <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider flex items-center gap-1.5">
                <MdHelpOutline className="text-gray-500" />
                Looking for Answers?
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                We have pre-compiled detailed answers for common platform questions. Check out our help pages:
              </p>
              <div className="flex flex-col gap-1.5">
                <Link href="/faq" className="text-xs font-semibold text-gray-950 hover:underline hover:text-gray-700">
                  Frequently Asked Questions (FAQ) →
                </Link>
                <Link href="/guide" className="text-xs font-semibold text-gray-950 hover:underline hover:text-gray-700">
                  General Tool User Guide →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
