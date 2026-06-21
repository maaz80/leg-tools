import GroceryTrackerTool from './GroceryTrackerTool'
import ToolLayout from '@/components/ToolLayout'

export const metadata = {
     title: 'Grocery Price Inflation Tracker 2025 — US Food Costs',
     description:
          'Calculate how much your monthly grocery bill has inflated since 2020. Item-by-item price tracking, city cost-of-living adjustments, and savings tips.',
     alternates: {
          canonical: 'https://legtools.com/tools/grocery-inflation-tracker',
     },
     openGraph: {
          title: 'Grocery Price Inflation Tracker | LegTools.com',
          description:
               'Track the price change of eggs, milk, meat, and bread in your city. See how much grocery costs rose since 2020.',
          url: 'https://legtools.com/tools/grocery-inflation-tracker',
          images: [
               {
                    url: 'https://legtools.com/og-image.png',
                    width: 1200,
                    height: 630,
                    alt: 'Grocery Price Inflation Tracker 2025 — US Food Costs',
               },
          ],
     },
     twitter: {
          card: 'summary_large_image',
          title: 'Grocery Price Inflation Tracker 2025 — US Food Costs',
          description:
               'Calculate how much your monthly grocery bill has inflated since 2020. Item-by-item price tracking, city cost-of-living adjustments, and savings tips.',
          images: ['https://legtools.com/og-image.png'],
     },
}

const faqs = [
     {
          q: 'Where does the grocery inflation data come from?',
          a: 'Our calculator utilizes historical data sourced from the US Bureau of Labor Statistics (BLS) Consumer Price Index (CPI) for Average Retail Food Prices. It models the actual price changes from January 2020 to 2025.',
     },
     {
          q: 'Why did food prices rise so much faster than general inflation?',
          a: 'Food price inflation (agflation) was driven by supply chain disruptions, rising fuel and transportation costs, fertilizer shortages, avian flu (which spiked egg prices by over 150%), and increased packaging costs. These combined factors pushed food costs up faster than general housing or apparel.',
     },
     {
          q: 'How does the city cost-of-living adjustment work?',
          a: 'Different US cities have different distribution costs and local demand. The calculator applies regional cost-of-living factors to adjust baseline food index prices to match your local market (e.g., food costs in New York or San Francisco are significantly higher than the national average).',
     },
     {
          q: 'What are the best ways to combat grocery inflation?',
          a: 'Proven ways to save include: switching to store/generic brands, planning meals around weekly flyers, using cash-back apps like Honey and Rakuten, buying staple grains and beans in bulk, and avoiding pre-cut or processed convenience foods.',
     },
]

export default function GroceryInflationTrackerPage() {
     return (
          <ToolLayout
               title="Grocery Price Inflation Tracker"
               description="See exactly how inflation has impacted your monthly food budget. Compare what you spend today with 2020 prices."
               slug="grocery-inflation-tracker"
               faqs={faqs}
               lastUpdated="January 2025"
          >
               <GroceryTrackerTool />
          </ToolLayout>
     )
}
