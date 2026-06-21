import PaycheckTool from './PaycheckTool'
import ToolLayout from '@/components/ToolLayout'

export const metadata = {
     title: 'Paycheck Tax Calculator 2025 — Federal & State Withholding',
     description:
          'Calculate your exact take-home pay after federal tax, state tax, Social Security, and Medicare. Free 2025 paycheck calculator — all 50 states, instant results.',
     alternates: {
          canonical: 'https://legtools.com/tools/paycheck-tax-calculator',
     },
     openGraph: {
          title: 'Paycheck Tax Calculator 2025 | LegTools.com',
          description:
               'See your exact take-home pay after all taxes. Federal + state + FICA. Free, instant, no sign-up.',
          url: 'https://legtools.com/tools/paycheck-tax-calculator',
          images: [
               {
                    url: 'https://legtools.com/og-image.png',
                    width: 1200,
                    height: 630,
                    alt: 'Paycheck Tax Calculator 2025 — Federal & State Withholding',
               },
          ],
     },
     twitter: {
          card: 'summary_large_image',
          title: 'Paycheck Tax Calculator 2025 — Federal & State Withholding',
          description:
               'Calculate your exact take-home pay after federal tax, state tax, Social Security, and Medicare. Free 2025 paycheck calculator — all 50 states, instant results.',
          images: ['https://legtools.com/og-image.png'],
     },
}

const faqs = [
     {
          q: 'What is the 2025 standard deduction?',
          a: 'For 2025, the standard deduction is $15,000 for single filers, $30,000 for married filing jointly, and $22,500 for heads of household. These are applied before calculating your federal income tax.',
     },
     {
          q: 'What are the 2025 federal income tax brackets?',
          a: 'The 2025 brackets are: 10% on income up to $11,925, 12% on $11,925–$48,475, 22% on $48,475–$103,350, 24% on $103,350–$197,300, 32% on $197,300–$250,525, 35% on $250,525–$626,350, and 37% above $626,350. These are for single filers — MFJ brackets are roughly double.',
     },
     {
          q: 'What is FICA tax?',
          a: 'FICA stands for Federal Insurance Contributions Act. It includes Social Security (6.2% on wages up to $176,100 in 2025) and Medicare (1.45% on all wages, plus an extra 0.9% over $200,000 for single filers).',
     },
     {
          q: 'How does pay frequency affect my paycheck?',
          a: 'Your annual tax is the same regardless of pay frequency. Bi-weekly employees get 26 paychecks per year, so each is smaller than monthly (12 paychecks). The total annual take-home is identical.',
     },
     {
          q: 'Why is my actual paycheck different from this estimate?',
          a: 'This calculator estimates federal and state income tax plus FICA. Your actual paycheck may also deduct health insurance premiums, 401(k) contributions, HSA contributions, garnishments, and local city taxes which vary by employer and location.',
     },
     {
          q: 'Which states have no income tax in 2025?',
          a: 'Nine states have no state income tax: Alaska, Florida, Nevada, New Hampshire, South Dakota, Tennessee, Texas, Washington, and Wyoming.',
     },
]

export default function PaycheckPage() {
     return (
          <ToolLayout
               title="Paycheck Tax Calculator 2025"
               description="See your exact take-home pay after federal tax, state tax, Social Security, and Medicare — updated for 2025."
               slug="paycheck-tax-calculator"
               faqs={faqs}
               lastUpdated="January 2025"
          >
               <PaycheckTool />
          </ToolLayout>
     )
}