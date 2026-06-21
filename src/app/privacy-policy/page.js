import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata = {
     title: 'Privacy Policy — LegTools.com',
     description:
          'Learn how LegTools.com handles your personal data. We offer privacy-first, client-side calculations with no databases or tracking cookies.',
     alternates: {
          canonical: 'https://legtools.com/privacy-policy',
     },
}

export default function PrivacyPolicyPage() {
     return (
          <>
               <Navbar />
               <main className="max-w-3xl mx-auto px-4 py-12">
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900 mb-4">Privacy Policy</h1>
                    <p className="text-sm text-gray-500 mb-8 leading-relaxed">
                         Effective Date: June 20, 2026. Your privacy is paramount to us.
                    </p>

                    <div className="prose prose-slate max-w-none space-y-6 text-sm text-gray-650 leading-relaxed">
                         <p>
                              At <strong>LegTools.com</strong>, we are committed to protecting your privacy. This Privacy Policy details the steps we take to ensure your data remains secure and confidential.
                         </p>

                         <h2 className="text-lg font-bold text-gray-900 mt-8 mb-2">1. No Data Collection</h2>
                         <p>
                              We do not require you to sign up, log in, or provide any personal information (such as your name, email, or telephone number) to use our website. All calculators are freely accessible to the public.
                         </p>

                         <h2 className="text-lg font-bold text-gray-900 mt-8 mb-2">2. Client-Side Calculations</h2>
                         <p>
                              All calculations, salary inputs, mortgage choices, debt figures, and parameters you input into our calculators occur <strong>locally inside your browser</strong> (client-side processing). No inputs are sent to our servers, and we do not store your financial or personal calculations. Once you close the tab, your data is gone.
                         </p>

                         <h2 className="text-lg font-bold text-gray-900 mt-8 mb-2">3. Cookies & Analytics</h2>
                         <p>
                              We use lightweight, privacy-friendly analytics software to count page visits and monitor general website performance. These analytics do not collect personally identifiable information (PII) or track you across other websites.
                         </p>

                         <h2 className="text-lg font-bold text-gray-900 mt-8 mb-2">4. Third-Party Links & Advertising</h2>
                         <p>
                              LegTools.com contains links to third-party sites (such as financial service providers, affiliate links, and utilities). We are not responsible for the privacy practices or contents of those external websites. We recommend reading the privacy policy of any site you visit.
                         </p>
                         <p>
                              We may display advertisements through platforms like Google AdSense. These advertising partners may use cookies to serve personalized ads based on your visits to this and other websites. You can opt out of personalized advertising by visiting Google's Ads Settings.
                         </p>

                         <h2 className="text-lg font-bold text-gray-900 mt-8 mb-2">5. Updates to this Policy</h2>
                         <p>
                              We may update our Privacy Policy from time to time. Any changes will be posted on this page with the updated effective date at the top. We encourage you to review this policy periodically.
                         </p>

                         <p className="pt-4">
                              If you have any questions about this Privacy Policy, please contact us at <a href="mailto:support@legtools.com" className="text-gray-950 font-semibold underline hover:text-gray-700">support@legtools.com</a>.
                         </p>
                    </div>
               </main>
               <Footer />
          </>
     )
}
