import StudentLoanTool from './StudentLoanTool'
import ToolLayout from '@/components/ToolLayout'

export const metadata = {
     title: 'Student Loan Payoff Calculator 2025 — Snowball vs Avalanche',
     description:
          'Compare student loan payoff strategies. See how much time and interest you save using the Debt Snowball vs. Debt Avalanche payoff methods.',
     alternates: {
          canonical: 'https://legtools.com/tools/student-loan-payoff-calculator',
     },
     openGraph: {
          title: 'Student Loan Payoff Calculator | LegTools.com',
          description:
               'Snowball vs Avalanche student loan payoff strategies compared. Free, dynamic visual repayment calculator.',
          url: 'https://legtools.com/tools/student-loan-payoff-calculator',
          images: [
               {
                    url: 'https://legtools.com/og-image.png',
                    width: 1200,
                    height: 630,
                    alt: 'Student Loan Payoff Calculator 2025 — Snowball vs Avalanche',
               },
          ],
     },
     twitter: {
          card: 'summary_large_image',
          title: 'Student Loan Payoff Calculator 2025 — Snowball vs Avalanche',
          description:
               'Compare student loan payoff strategies. See how much time and interest you save using the Debt Snowball vs. Debt Avalanche payoff methods.',
          images: ['https://legtools.com/og-image.png'],
     },
}

const faqs = [
     {
          q: 'What is the Debt Avalanche payoff method?',
          a: 'The Debt Avalanche method focuses on paying off the loan with the highest interest rate first while paying the minimums on the rest. Once the highest-rate loan is paid, its payment amount is rolled into the next highest-rate loan. This is mathematically the most cost-effective method and saves the most interest.',
     },
     {
          q: 'What is the Debt Snowball payoff method?',
          a: 'The Debt Snowball method focuses on paying off the loan with the smallest balance first. Once that is paid, you roll the payment into the next smallest balance. This method is popular because it provides quick psychological wins as individual loans are paid off quickly.',
     },
     {
          q: 'Should I refinance my student loans in 2025?',
          a: 'Refinancing is ideal if you have high-interest private student loans and can secure a lower rate. However, refinancing federal student loans turns them private, causing you to lose access to federal benefits like Income-Driven Repayment (IDR), Public Service Loan Forgiveness (PSLF), and administrative forbearance.',
     },
     {
          q: 'Can I combine Snowball and Avalanche strategies?',
          a: 'Yes, some people choose a hybrid method, but sticking strictly to one strategy makes tracking easier. The most important factor in paying off debt early is maximizing the monthly extra payment you can make beyond the minimum payments.',
     },
]

export default function StudentLoanPayoffPage() {
     return (
          <ToolLayout
               title="Student Loan Payoff Calculator"
               description="Input your student loans and compare the Debt Snowball and Debt Avalanche strategies side-by-side to see which gets you debt-free faster."
               slug="student-loan-payoff-calculator"
               faqs={faqs}
               lastUpdated="January 2025"
          >
               <StudentLoanTool />
          </ToolLayout>
     )
}
