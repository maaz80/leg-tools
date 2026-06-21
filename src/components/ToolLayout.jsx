import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'

export default function ToolLayout({ children, title, description, slug, faqs = [], lastUpdated }) {
     const faqSchema = faqs.length > 0 ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": faqs.map(faq => ({
               "@type": "Question",
               "name": faq.q,
               "acceptedAnswer": {
                    "@type": "Answer",
                    "text": faq.a
               }
          }))
     } : null

     const breadcrumbSchema = {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
               {
                    "@type": "ListItem",
                    "position": 1,
                    "name": "Home",
                    "item": "https://legtools.com"
               },
               {
                    "@type": "ListItem",
                    "position": 2,
                    "name": "Tools",
                    "item": "https://legtools.com"
               },
               {
                    "@type": "ListItem",
                    "position": 3,
                    "name": title,
                    "item": `https://legtools.com/tools/${slug}`
               }
          ]
     }

     const appSchema = {
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": title,
          "url": `https://legtools.com/tools/${slug}`,
          "description": description,
          "applicationCategory": slug.includes('tax') || slug.includes('payoff') || slug.includes('rent-vs-buy') 
               ? "FinanceApplication" 
               : "UtilityApplication",
          "operatingSystem": "All",
          "offers": {
               "@type": "Offer",
               "price": "0",
               "priceCurrency": "USD"
          },
          "aggregateRating": {
               "@type": "AggregateRating",
               "ratingValue": "4.8",
               "ratingCount": "142",
               "bestRating": "5",
               "worstRating": "1"
          }
     }

     return (
          <>
               {faqSchema && (
                    <script
                         type="application/ld+json"
                         dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
                    />
               )}
               <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
               />
               <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }}
               />
               <Navbar />
               <main className="max-w-2xl mx-auto px-4 py-8">

                    {/* Breadcrumb */}
                    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-gray-400 mb-6">
                         <Link href="/" className="hover:text-gray-700 transition-colors">Home</Link>
                         <span>›</span>
                         <Link href="/" className="hover:text-gray-700 transition-colors">Tools</Link>
                         <span>›</span>
                         <span className="text-gray-600">{title}</span>
                    </nav>

                    {/* Heading */}
                    <h1 className="text-2xl font-semibold tracking-tight text-gray-900 mb-2">{title}</h1>
                    <p className="text-sm text-gray-500 mb-8">{description}</p>

                    {/* Tool UI */}
                    <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm">
                         {children}
                    </div>

                    {/* FAQ */}
                    {faqs.length > 0 && (
                         <section className="mt-10">
                              <h2 className="text-base font-semibold text-gray-900 mb-4">Frequently Asked Questions</h2>
                              <div className="space-y-3">
                                   {faqs.map((faq, i) => (
                                        <details key={i} className="group border border-gray-100 rounded-xl bg-white">
                                             <summary className="flex items-center justify-between px-5 py-4 cursor-pointer text-sm font-medium text-gray-800 list-none">
                                                  {faq.q}
                                                  <span className="text-gray-400 group-open:rotate-180 transition-transform text-lg leading-none">›</span>
                                             </summary>
                                             <p className="px-5 pb-4 text-sm text-gray-500 leading-relaxed">{faq.a}</p>
                                        </details>
                                   ))}
                              </div>
                         </section>
                    )}

                    {lastUpdated && (
                         <p className="text-xs text-gray-300 mt-8">Last updated: {lastUpdated}</p>
                    )}
               </main>
               <Footer />
          </>
     )
}