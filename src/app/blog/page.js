import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'
import { BLOGS } from '@/lib/blogs'
import { MdBook, MdTimer, MdCalendarToday } from 'react-icons/md'

export const metadata = {
     title: 'LegTools Blog — Personal Finance, Legal & Lifestyle Insights',
     description:
          'Expert guides and practical walkthroughs on paycheck taxes, rent vs buy break-even, and state-by-state window tint rules.',
     alternates: {
          canonical: 'https://legtools.com/blog',
     },
     openGraph: {
          title: 'LegTools Blog | LegTools.com',
          description:
               'Expert guides and practical walkthroughs on paycheck taxes, rent vs buy break-even, and state-by-state window tint rules.',
          url: 'https://legtools.com/blog',
          images: [
               {
                    url: 'https://legtools.com/og-image.png',
                    width: 1200,
                    height: 630,
                    alt: 'LegTools Blog',
               },
          ],
     },
     twitter: {
          card: 'summary_large_image',
          title: 'LegTools Blog | LegTools.com',
          description:
               'Expert guides and practical walkthroughs on paycheck taxes, rent vs buy break-even, and state-by-state window tint rules.',
          images: ['https://legtools.com/og-image.png'],
     },
}

export default function BlogIndexPage() {
     return (
          <>
               <Navbar />
               <main className="max-w-4xl mx-auto px-4 py-12">
                    <div className="text-center max-w-xl mx-auto mb-12">
                         <h1 className="text-3xl font-bold tracking-tight text-gray-900 mb-3 flex items-center justify-center gap-2">
                              <MdBook className="text-gray-500" size={28} />
                              LegTools Insights
                         </h1>
                         <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
                              Learn how to calculate deductions, evaluate housing choices, and navigate state compliance rules with our deep-dive guides.
                         </p>
                    </div>

                    {/* Blog Posts Grid (Borderless Cards) */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                         {BLOGS.map((post) => (
                              <article key={post.slug} className="bg-white rounded-xl overflow-hidden hover:shadow-md transition-shadow flex flex-col justify-between shadow-xs">
                                   <div className="p-5 space-y-3">
                                        {/* Date and read time */}
                                        <div className="flex items-center gap-3 text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
                                             <span className="flex items-center gap-1">
                                                  <MdCalendarToday size={11} />
                                                  {post.date}
                                             </span>
                                             <span>•</span>
                                             <span className="flex items-center gap-1">
                                                  <MdTimer size={12} />
                                                  {post.readTime}
                                             </span>
                                        </div>

                                        {/* Category Badge */}
                                        <span className={`inline-block text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                                             post.category === 'Finance'
                                                  ? 'bg-blue-50 text-blue-600'
                                                  : 'bg-amber-50 text-amber-600'
                                        }`}>
                                             {post.category}
                                        </span>

                                        {/* Title */}
                                        <h2 className="text-sm sm:text-base font-bold text-gray-900 leading-snug hover:underline">
                                             <Link href={`/blog/${post.slug}`}>
                                                  {post.title}
                                             </Link>
                                        </h2>

                                        {/* Preview Summary */}
                                        <p className="text-xs text-gray-500 leading-relaxed">
                                             {post.summary}
                                        </p>
                                   </div>

                                   {/* Read Link (Borderless Card Footer) */}
                                   <div className="px-5 pb-5 pt-3 bg-gray-50/20">
                                        <Link href={`/blog/${post.slug}`} className="text-xs font-bold text-gray-950 hover:underline">
                                             Read full article →
                                        </Link>
                                   </div>
                              </article>
                         ))}
                    </div>
               </main>
               <Footer />
          </>
     )
}
