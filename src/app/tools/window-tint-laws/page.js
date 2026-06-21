import TintLawsTool from './TintLawsTool'
import ToolLayout from '@/components/ToolLayout'

export const metadata = {
     title: 'US Window Tint Laws by State 2026 — Legal VLT Finder',
     description:
          'Interactive state-by-state window tint calculator. Check legal Visible Light Transmission (VLT %) percentages for your sedan or SUV with state laws, exemptions, and fines.',
     alternates: {
          canonical: 'https://legtools.com/tools/window-tint-laws',
     },
     openGraph: {
          title: 'State-by-State Window Tint Laws Finder | LegTools.com',
          description:
               'Check legal VLT limits, reflection limits, medical exemptions, and penalties for all 50 US states. Sedan vs. SUV vehicle toggle included.',
          url: 'https://legtools.com/tools/window-tint-laws',
          images: [
               {
                    url: 'https://legtools.com/og-image.png',
                    width: 1200,
                    height: 630,
                    alt: 'US Window Tint Laws by State 2026 — Legal VLT Finder',
               },
          ],
     },
     twitter: {
          card: 'summary_large_image',
          title: 'US Window Tint Laws by State 2026 — Legal VLT Finder',
          description:
               'Interactive state-by-state window tint calculator. Check legal Visible Light Transmission (VLT %) percentages for your sedan or SUV with state laws, exemptions, and fines.',
          images: ['https://legtools.com/og-image.png'],
     },
}

const faqs = [
     {
          q: 'What does VLT% stand for in window tinting?',
          a: 'VLT stands for Visible Light Transmission. It is the percentage of visible light that can pass through your car windows. For example, a 35% tint allows 35% of light to pass through, making it darker than a 70% tint (which allows 70% of light through). If you have factory privacy glass, you must calculate the net VLT (glass VLT × film VLT) to avoid going under the legal limit.',
     },
     {
          q: 'Why do window tint laws differ between Sedans and SUVs/Vans?',
          a: 'In the US, federal and state vehicle regulations classify SUVs, Vans, and Crossovers as Multi-Purpose Passenger Vehicles (MPVs). Because these vehicles are frequently used for cargo carrying, commercial transport, or family utility, states allow darker tints (often "Any" darkness) on the rear side and back windows. Passenger sedans, however, are subject to stricter limits to maintain safe road visibility and support law enforcement checks.',
     },
     {
          q: 'What is the AS-1 line on a windshield?',
          a: 'The AS-1 line is a manufacturer\'s mark on the front windshield, usually located 4 to 6 inches below the top of the glass. In most states, you are only allowed to tint the area above this line (with non-reflective film). If your windshield does not have a marked AS-1 line, state statutes typically default to a maximum measurement, such as the top 5 or 6 inches of the glass.',
     },
     {
          q: 'How do I get a medical exemption for window tint?',
          a: 'If you suffer from light-sensitive medical conditions (e.g., lupus, photophobia, solar urticaria, or melanoma), most states offer a medical waiver. To get one, you must have a licensed physician or dermatologist sign a state-specific medical exemption application. Depending on your state, you must either keep this signed form in your glovebox or submit it to the DMV to receive a special registration decal or waiver certificate.',
     },
     {
          q: 'What happens if I get pulled over with illegal window tint?',
          a: 'If a police officer suspects your window tint is illegal, they will test the glass using a handheld VLT light meter. If your windows fail to meet the state standard, you will receive an equipment infraction ticket. In many states, this starts as a "fix-it" ticket, which has a nominal fine (around $25) if you remove the tint and get the vehicle certified within 30 days. Otherwise, standard cash fines range from $50 to $250+ depending on the state, and some states (like New York) may apply points to your driving record.',
     },
]

export default function WindowTintLawsPage() {
     return (
          <ToolLayout
               title="State-by-State Window Tint Laws Finder"
               description="Select your state and vehicle type to find the exact legal window tint percentages (VLT %), reflectivity limits, medical exemptions, and state-specific penalties."
               slug="window-tint-laws"
               faqs={faqs}
               lastUpdated="June 2026"
          >
               <TintLawsTool />
          </ToolLayout>
     )
}
