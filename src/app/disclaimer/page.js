import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata = {
     title: 'Disclaimer — LegTools.com',
     description:
          'Read the general disclaimer for LegTools.com. All calculators and charts are for educational and estimation purposes only.',
     alternates: {
          canonical: 'https://legtools.com/disclaimer',
     },
}

export default function DisclaimerPage() {
     return (
          <>
               <Navbar />
               <main className="max-w-3xl mx-auto px-4 py-12">
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900 mb-4">Disclaimer</h1>
                    <p className="text-sm text-gray-500 mb-8 leading-relaxed">
                         Effective Date: June 20, 2026. General disclosures and limitations of liability.
                    </p>

                    <div className="prose prose-slate max-w-none space-y-6 text-sm text-gray-655 leading-relaxed">
                         <p>
                              The information, tools, calculators, and content provided on <strong>LegTools.com</strong> (the "Website") is for <strong>general informational and educational purposes only</strong>.
                         </p>

                         <h2 className="text-lg font-bold text-gray-900 mt-8 mb-2">No Professional Advice</h2>
                         <p>
                              None of the calculations, outputs, or guidelines displayed on the Website constitute financial, tax, legal, medical, or investment advice. The mathematical formulas and databases are simplified models and may not account for your specific personal, corporate, or local legal variables.
                         </p>

                         <h2 className="text-lg font-bold text-gray-900 mt-8 mb-2">Accuracy Disclaimer</h2>
                         <p>
                              While we strive to keep our databases (such as tax rates, inflation ratios, and window VLT regulations) up to date, laws and financial parameters change frequently. We make no guarantees, express or implied, regarding the current legality, completeness, or exact precision of any information or tool calculations.
                         </p>

                         <h2 className="text-lg font-bold text-gray-900 mt-8 mb-2">Use at Your Own Risk</h2>
                         <p>
                              Any action you take based on the calculations, guides, or suggestions found on LegTools.com is strictly <strong>at your own risk</strong>. We strongly recommend consulting with a certified public accountant (CPA), qualified financial advisor, licensed attorney, or doctor before making major decisions.
                         </p>

                         <p className="pt-4">
                              For questions or feedback regarding this Disclaimer, please reach out to us at <a href="mailto:support@legtools.com" className="text-gray-950 font-semibold underline hover:text-gray-700">support@legtools.com</a>.
                         </p>
                    </div>
               </main>
               <Footer />
          </>
     )
}
