import MeetingCostTool from './MeetingCostTool'
import ToolLayout from '@/components/ToolLayout'

export const metadata = {
     title: 'Meeting Cost Calculator — Real-Time',
     description:
          'Calculate the real cost of any meeting based on attendees and salary. See money ticking away live. Free, no sign-up.',
     alternates: {
          canonical: 'https://legtools.com/tools/meeting-cost-calculator',
     },
     openGraph: {
          title: 'Meeting Cost Calculator | LegTools.com',
          description:
               'Find out exactly how much your meeting costs in real time.',
          url: 'https://legtools.com/tools/meeting-cost-calculator',
          images: [
               {
                    url: 'https://legtools.com/og-image.png',
                    width: 1200,
                    height: 630,
                    alt: 'Meeting Cost Calculator — Real-Time',
               },
          ],
     },
     twitter: {
          card: 'summary_large_image',
          title: 'Meeting Cost Calculator — Real-Time',
          description:
               'Calculate the real cost of any meeting based on attendees and salary. See money ticking away live. Free, no sign-up.',
          images: ['https://legtools.com/og-image.png'],
     },
}

const faqs = [
     {
          q: 'How is the meeting cost calculated?',
          a: 'We multiply the number of attendees by their average hourly salary, then divide by 3600 to get the per-second cost. This ticks up in real time as the meeting runs.',
     },
     {
          q: 'Is my data stored anywhere?',
          a: 'No. All calculations happen entirely in your browser. Nothing is sent to any server.',
     },
     {
          q: 'Why does meeting cost matter?',
          a: 'Studies show US companies lose over $37 billion per year to unnecessary meetings. Seeing the live cost helps teams make faster, more intentional decisions.',
     },
     {
          q: 'Can I share this result?',
          a: 'Yes — use the Share button to copy a pre-written message with your meeting cost to share on Slack or LinkedIn.',
     },
]

export default function MeetingCostPage() {
     return (
          <ToolLayout
               title="Meeting Cost Calculator"
               description="See exactly how much money your meeting is spending — in real time."
               slug="meeting-cost-calculator"
               faqs={faqs}
               lastUpdated="June 2025"
          >
               <MeetingCostTool />
          </ToolLayout>
     )
}