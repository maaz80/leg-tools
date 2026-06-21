import EmailTesterTool from './EmailTesterTool'
import ToolLayout from '@/components/ToolLayout'

export const metadata = {
     title: 'Free Email Subject Line Tester & Optimizer (2025)',
     description:
          'Test and score your email subject lines. Check for spam words, analyze character length, preview in mobile/desktop inboxes, and boost your open rates instantly.',
     alternates: {
          canonical: 'https://legtools.com/tools/email-subject-tester',
     },
     openGraph: {
          title: 'Free Email Subject Line Tester & Optimizer',
          description:
               'Analyze your subject lines for spam triggers, ideal length, and preview how they appear in Gmail, Outlook, and Apple Mail.',
          url: 'https://legtools.com/tools/email-subject-tester',
          images: [
               {
                    url: 'https://legtools.com/og-image.png',
                    width: 1200,
                    height: 630,
                    alt: 'Free Email Subject Line Tester & Optimizer (2025)',
               },
          ],
     },
     twitter: {
          card: 'summary_large_image',
          title: 'Free Email Subject Line Tester & Optimizer (2025)',
          description:
               'Test and score your email subject lines. Check for spam words, analyze character length, preview in mobile/desktop inboxes, and boost your open rates instantly.',
          images: ['https://legtools.com/og-image.png'],
     },
}

const faqs = [
     {
          q: 'What is a good email subject line score?',
          a: 'A score of 80 or above is considered excellent. This means your subject line is the optimal length (40-60 characters), contains 1-2 emojis, avoids spam trigger words, utilizes personalization, and has an engaging tone that encourages high open rates.',
     },
     {
          q: 'What are spam trigger words in email marketing?',
          a: 'Spam trigger words are terms that trigger security filters in email platforms like Gmail and Outlook, landing your messages in the spam or promotions folder. Common spam words include "Free", "Act Now", "100% Guaranteed", "Earn Money", "Winner", and "Click Here". Our tool scans your subject lines against a comprehensive list to flag these hazards.',
     },
     {
          q: 'Why does subject line length matter?',
          a: 'Most mobile devices truncate email subject lines after 40 to 50 characters. If your subject line is too long, the reader won\'t see the full message, which hurts open rates. Keeping your subject line between 40-60 characters (or 5-9 words) ensures it is fully readable on almost all devices.',
     },
     {
          q: 'How does personalization affect email open rates?',
          a: 'Adding personalization—such as the subscriber\'s first name or company—can increase open rates by up to 26%. You can test personalization in our tool by adding placeholder tags like [First Name] or {{first_name}}.',
     },
     {
          q: 'How does the inbox preview feature work?',
          a: 'Our inbox preview simulates how your subject line and preheader (preview text) will appear in Gmail, Apple Mail, and Microsoft Outlook across desktop and mobile views. This helps you ensure key words aren\'t cut off before the user clicks.',
     },
]

export default function EmailTesterPage() {
     return (
          <ToolLayout
               title="Email Subject Line Tester"
               description="Grade your email subject lines, find spam trigger words, see mobile inbox previews, and get copywriting templates to improve your open rates."
               slug="email-subject-tester"
               faqs={faqs}
               lastUpdated="January 2025"
          >
               <EmailTesterTool />
          </ToolLayout>
     )
}
