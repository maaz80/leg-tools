import ElectricityTool from './ElectricityTool'
import ToolLayout from '@/components/ToolLayout'

export const metadata = {
     title: 'Electricity Bill Calculator by Appliance 2025',
     description:
          'Estimate your monthly electricity bill by selecting your appliances and US state. See exactly which devices cost the most — free, instant, no sign-up.',
     alternates: {
          canonical: 'https://legtools.com/tools/electricity-bill-calculator',
     },
     openGraph: {
          title: 'Electricity Bill Calculator by Appliance | LegTools.com',
          description:
               'Pick your appliances, set your state, see your estimated monthly bill instantly. Free for US residents.',
          url: 'https://legtools.com/tools/electricity-bill-calculator',
          images: [
               {
                    url: 'https://legtools.com/og-image.png',
                    width: 1200,
                    height: 630,
                    alt: 'Electricity Bill Calculator by Appliance 2025',
               },
          ],
     },
     twitter: {
          card: 'summary_large_image',
          title: 'Electricity Bill Calculator by Appliance 2025',
          description:
               'Estimate your monthly electricity bill by selecting your appliances and US state. See exactly which devices cost the most — free, instant, no sign-up.',
          images: ['https://legtools.com/og-image.png'],
     },
}

const faqs = [
     {
          q: 'How is my electricity bill calculated?',
          a: 'We use the formula: Cost = Watts × Hours per day × 30 days ÷ 1000 × State rate (¢/kWh). Each appliance is calculated separately then summed.',
     },
     {
          q: 'Where do state electricity rates come from?',
          a: 'Rates are sourced from the US Energy Information Administration (EIA) 2025 residential average rates. Actual rates vary by utility provider and plan.',
     },
     {
          q: 'Why is my actual bill different from this estimate?',
          a: 'Real bills include fixed charges, delivery fees, taxes, and tiered pricing that vary by utility. This tool estimates your base energy consumption cost only.',
     },
     {
          q: 'Which appliances use the most electricity?',
          a: 'Central AC, electric water heaters, and electric dryers are typically the top 3 energy consumers in a US home — together accounting for over 50% of the average bill.',
     },
     {
          q: 'How can I lower my electricity bill?',
          a: 'Run high-wattage appliances (washer, dryer, dishwasher) during off-peak hours, switch to LED bulbs, set your thermostat to 78°F in summer, and unplug devices on standby.',
     },
]

export default function ElectricityPage() {
     return (
          <ToolLayout
               title="Electricity Bill Calculator"
               description="Select your appliances and state to see your estimated monthly electricity cost — updated with 2025 EIA rates."
               slug="electricity-bill-calculator"
               faqs={faqs}
               lastUpdated="January 2025"
          >
               <ElectricityTool />
          </ToolLayout>
     )
}