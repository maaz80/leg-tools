import RentVsBuyTool from './RentVsBuyTool'
import ToolLayout from '@/components/ToolLayout'

export const metadata = {
     title: 'Rent vs Buy Calculator 2025 — Find Your Break-Even Year',
     description:
          'Calculate if renting or buying is better for you. Dynamic US city data, opportunity cost, mortgage, and property taxes modeled instantly.',
     alternates: {
          canonical: 'https://legtools.com/tools/rent-vs-buy-calculator',
     },
     openGraph: {
          title: 'Rent vs Buy Calculator | LegTools.com',
          description:
               'See the exact break-even year when buying a house becomes cheaper than renting in your city. Free, instant.',
          url: 'https://legtools.com/tools/rent-vs-buy-calculator',
          images: [
               {
                    url: 'https://legtools.com/og-image.png',
                    width: 1200,
                    height: 630,
                    alt: 'Rent vs Buy Calculator 2025 — Find Your Break-Even Year',
               },
          ],
     },
     twitter: {
          card: 'summary_large_image',
          title: 'Rent vs Buy Calculator 2025 — Find Your Break-Even Year',
          description:
               'Calculate if renting or buying is better for you. Dynamic US city data, opportunity cost, mortgage, and property taxes modeled instantly.',
          images: ['https://legtools.com/og-image.png'],
     },
}

const faqs = [
     {
          q: 'What does the break-even year mean in a Rent vs. Buy calculator?',
          a: 'The break-even year is the point where the total cost of buying a home (including down payment, interest, taxes, and selling fees) becomes cheaper than renting and investing your down payment in the market. If you plan to live in a home longer than this year, buying is usually the better financial choice.',
     },
     {
          q: 'How does opportunity cost affect the calculation?',
          a: 'If you rent, you do not have to pay a down payment or closing costs. You can invest that money in the stock market (opportunity cost). Our calculator assumes this money grows at 7% annually. Buying only wins if the home appreciation and saved rent outpace this stock market growth.',
     },
     {
          q: 'Should I buy if I plan to relocate in 3 years?',
          a: 'Generally no. When you buy and sell a home, you pay heavy transaction fees (closing costs of 2-4% when buying, and broker commissions of 5-6% when selling). In the first few years, these fees usually outpace any equity you build, making renting cheaper.',
     },
     {
          q: 'What is included in the homebuying costs?',
          a: 'Buying costs include the home purchase price, down payment, monthly mortgage principal & interest, property taxes (roughly 1.2%), homeowners insurance (roughly 0.5%), annual maintenance (roughly 1%), and selling commissions (6%) when you sell.',
     },
]

export default function RentVsBuyPage() {
     return (
          <ToolLayout
               title="Rent vs Buy Calculator"
               description="Find out if renting or buying makes more financial sense based on your location and how long you plan to stay."
               slug="rent-vs-buy-calculator"
               faqs={faqs}
               lastUpdated="January 2025"
          >
               <RentVsBuyTool />
          </ToolLayout>
     )
}
