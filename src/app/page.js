// src/app/page.js
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ToolsGrid from '../components/ToolsGrid'

export const metadata = {
  title: 'LegTools — Free Daily Calculators for US (Tax, Finance, Legal)',
  description:
    'Free online calculators for everyday US needs. Estimate paycheck taxes, rent vs buy break-even, electricity costs, student loans, tint laws, and more. No signup required.',
  alternates: {
    canonical: 'https://legtools.com',
  },
  openGraph: {
    title: 'LegTools — Free Daily Calculators for US',
    description:
      'Free online calculators for everyday US needs. Estimate paycheck taxes, rent vs buy break-even, electricity costs, student loans, tint laws, and more. No signup required.',
    url: 'https://legtools.com',
    siteName: 'LegTools',
    type: 'website',
    images: [
      {
        url: 'https://legtools.com/og-image.png',
        width: 1200,
        height: 630,
        alt: 'LegTools — Free Daily Calculators for US',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LegTools — Free Daily Calculators for US',
    description:
      'Free online calculators for everyday US needs. Estimate paycheck taxes, rent vs buy break-even, electricity costs, student loans, tint laws, and more. No signup required.',
    images: ['https://legtools.com/og-image.png'],
  },
}

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <ToolsGrid />
      </main>
      <Footer />
    </>
  )
}