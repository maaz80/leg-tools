import { Poppins } from 'next/font/google'
import './globals.css'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  display: 'swap',
  variable: '--font-poppins',
})

export const metadata = {
  title: {
    default: 'LegTools — Free Daily Calculators for US',
    template: '%s | LegTools.com',
  },
  description:
    'Free online calculators for everyday US needs — tax, rent, health, legal, and more. No sign-up required.',
  metadataBase: new URL('https://legtools.com'),
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/legtools-favicon.svg',
    shortcut: '/legtools-favicon.svg',
    apple: '/legtools-favicon.svg',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className={`${poppins.className} bg-gray-100 text-gray-900 antialiased`}>
        {children}
      </body>
    </html>
  )
}