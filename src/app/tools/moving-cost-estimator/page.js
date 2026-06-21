import MovingEstimatorTool from './MovingEstimatorTool'
import ToolLayout from '@/components/ToolLayout'

export const metadata = {
     title: 'Moving Cost Estimator 2025 — City-to-City Calculator',
     description:
          'Calculate your estimated US moving costs. Model local and long-distance moves based on house size, travel distance, and packing services.',
     alternates: {
          canonical: 'https://legtools.com/tools/moving-cost-estimator',
     },
     openGraph: {
          title: 'Moving Cost Estimator | LegTools.com',
          description:
               'Estimate truck rental, local labor, and packing supplies costs for your next move. Free US moving calculator.',
          url: 'https://legtools.com/tools/moving-cost-estimator',
          images: [
               {
                    url: 'https://legtools.com/og-image.png',
                    width: 1200,
                    height: 630,
                    alt: 'Moving Cost Estimator 2025 — City-to-City Calculator',
               },
          ],
     },
     twitter: {
          card: 'summary_large_image',
          title: 'Moving Cost Estimator 2025 — City-to-City Calculator',
          description:
               'Calculate your estimated US moving costs. Model local and long-distance moves based on house size, travel distance, and packing services.',
          images: ['https://legtools.com/og-image.png'],
     },
}

const faqs = [
     {
          q: 'How are moving costs calculated?',
          a: 'Moving costs are calculated using three main factors: house size (which dictates truck size, packaging supplies, and labor hours), distance traveled (which dictates truck mileage fees and fuel), and the time of year (summer peak season adds up to a 25% premium).',
     },
     {
          q: 'What is the difference between a local and long-distance move?',
          a: 'Local moves (typically under 50-100 miles) are charged on an hourly basis for loading, driving, and unloading. Long-distance moves (over 100 miles) are usually charged based on a flat weight of the shipment and the total mileage fee, as hourly driving rates are not practical for long haul.',
     },
     {
          q: 'Why are summer moves more expensive?',
          a: 'Over 60% of all US moves happen between May and August (due to school breaks and weather). This surge in demand creates severe truck shortages and labor constraints, causing professional movers to raise rates by 15% to 30% during this peak window.',
     },
     {
          q: 'How can I lower my moving expenses?',
          a: 'To minimize moving costs: pack your own boxes, sell or donate heavy items before moving, rent a truck (like U-Haul) or mobile container (like PODS) to do it yourself, and try to schedule your move mid-month during the winter off-season.',
     },
]

export default function MovingEstimatorPage() {
     return (
          <ToolLayout
               title="Moving Cost Estimator"
               description="Plan your next relocation budget. Calculate estimates for professional movers, packing supplies, and travel costs."
               slug="moving-cost-estimator"
               faqs={faqs}
               lastUpdated="January 2025"
          >
               <MovingEstimatorTool />
          </ToolLayout>
     )
}
