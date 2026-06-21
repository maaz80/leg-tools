import SmallClaimsTool from './SmallClaimsTool'
import ToolLayout from '@/components/ToolLayout'

export const metadata = {
     title: 'Small Claims Court Limits by State 2025',
     description:
          'Find the maximum amount you can sue for in small claims court — all 50 US states. Includes filing fees, court names, and claim amount checker. Free, instant.',
     alternates: {
          canonical: 'https://legtools.com/tools/small-claims-court-limits',
     },
     openGraph: {
          title: 'Small Claims Court Limits by State 2025 | LegTools.com',
          description:
               'Instantly check how much you can sue for in small claims court in your state. All 50 states, updated 2025.',
          url: 'https://legtools.com/tools/small-claims-court-limits',
          images: [
               {
                    url: 'https://legtools.com/og-image.png',
                    width: 1200,
                    height: 630,
                    alt: 'Small Claims Court Limits by State 2025',
               },
          ],
     },
     twitter: {
          card: 'summary_large_image',
          title: 'Small Claims Court Limits by State 2025',
          description:
               'Find the maximum amount you can sue for in small claims court — all 50 US states. Includes filing fees, court names, and claim amount checker. Free, instant.',
          images: ['https://legtools.com/og-image.png'],
     },
}

const faqs = [
     {
          q: 'What is small claims court?',
          a: 'Small claims court is a special division of civil court for resolving low-dollar disputes quickly and cheaply — no lawyer needed in most states. Common cases include unpaid invoices, security deposit disputes, property damage, and personal loans.',
     },
     {
          q: 'What happens if my claim is over the limit?',
          a: "You have two options: reduce your claim to fit within the limit (waiving the excess), or file in a higher court like district or superior court — which is more expensive and complex.",
     },
     {
          q: 'Can businesses file small claims?',
          a: 'Most states allow corporations to file, but some — like Hawaii and Washington — only allow individuals. Business limits are also lower in states like California ($6,250 vs $12,500 for individuals).',
     },
     {
          q: 'Do I need a lawyer for small claims court?',
          a: 'No — small claims court is specifically designed so you can represent yourself. In fact, some states prohibit attorneys from appearing in small claims hearings.',
     },
     {
          q: 'How accurate is this data?',
          a: 'Our data is updated for 2025 based on state judiciary websites. Limits and fees do change — always verify the current amount with your local courthouse clerk before filing.',
     },
]

export default function SmallClaimsPage() {
     return (
          <ToolLayout
               title="Small Claims Court Limits by State"
               description="Find the max you can sue for, filing fees, and whether your claim qualifies — all 50 states, updated 2025."
               slug="small-claims-court-limits"
               faqs={faqs}
               lastUpdated="January 2025"
          >
               <SmallClaimsTool />
          </ToolLayout>
     )
}