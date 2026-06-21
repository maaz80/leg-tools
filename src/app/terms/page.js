import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata = {
     title: 'Terms of Use — LegTools.com',
     description:
          'Read the Terms of Use for LegTools.com. Understand the rules, permissions, and conditions of using our online calculators.',
     alternates: {
          canonical: 'https://legtools.com/terms',
     },
}

export default function TermsPage() {
     return (
          <>
               <Navbar />
               <main className="max-w-3xl mx-auto px-4 py-12">
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900 mb-4">Terms of Use</h1>
                    <p className="text-sm text-gray-500 mb-8 leading-relaxed">
                         Effective Date: June 20, 2026. Please read these terms carefully.
                    </p>

                    <div className="prose prose-slate max-w-none space-y-6 text-sm text-gray-655 leading-relaxed">
                         <p>
                              By accessing and using <strong>LegTools.com</strong> (the "Website"), you agree to comply with and be bound by the following Terms of Use. If you do not agree to these terms, please do not use the Website.
                         </p>

                         <h2 className="text-lg font-bold text-gray-900 mt-8 mb-2">1. Educational Purpose Only</h2>
                         <p>
                              All calculators, lists, tools, charts, and information provided on this Website are designed and intended solely for <strong>educational and informational purposes</strong>. They are simple estimation simulators and do not constitute certified tax, legal, medical, or financial advice.
                         </p>

                         <h2 className="text-lg font-bold text-gray-900 mt-8 mb-2">2. Limitation of Liability</h2>
                         <p>
                              The operators of LegTools.com make no representations or warranties of any kind, express or implied, regarding the accuracy, completeness, or reliability of the calculations or data displayed. In no event shall LegTools.com, its owners, or developers be held liable for any decisions, financial losses, legal penalties, or actions taken in reliance upon the outputs of these tools.
                         </p>

                         <h2 className="text-lg font-bold text-gray-900 mt-8 mb-2">3. Intellectual Property</h2>
                         <p>
                              The code, layout, designs, text databases (including state VLT limits, tax ratios), and articles are the property of LegTools.com. You are permitted to use the calculators for personal, non-commercial purposes. You may not scrape, copy, or redistribute the databases or site content without explicit written permission.
                         </p>

                         <h2 className="text-lg font-bold text-gray-900 mt-8 mb-2">4. Acceptable Use</h2>
                         <p>
                              You agree to use this Website only for lawful purposes. You are prohibited from attempting to compromise the security of the Website, inject malicious scripts, or disrupt the performance of our servers.
                         </p>

                         <p className="pt-4">
                              For questions regarding these Terms of Use, please contact us at <a href="mailto:support@legtools.com" className="text-gray-950 font-semibold underline hover:text-gray-700">support@legtools.com</a>.
                         </p>
                    </div>
               </main>
               <Footer />
          </>
     )
}
