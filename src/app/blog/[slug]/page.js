import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'
import { BLOGS } from '@/lib/blogs'
import { MdArrowBack, MdCalendarToday, MdTimer, MdPerson } from 'react-icons/md'
import { notFound } from 'next/navigation'

export async function generateStaticParams() {
     return BLOGS.map((post) => ({
          slug: post.slug,
     }))
}

export async function generateMetadata({ params }) {
     const resolvedParams = await params
     const { slug } = resolvedParams
     const post = BLOGS.find((p) => p.slug === slug)

     if (!post) {
          return {
               title: 'Article Not Found',
          }
     }

     return {
          title: post.title,
          description: post.summary,
          alternates: {
               canonical: `https://legtools.com/blog/${post.slug}`,
          },
          openGraph: {
               title: `${post.title} | LegTools.com`,
               description: post.summary,
               url: `https://legtools.com/blog/${post.slug}`,
               type: 'article',
               publishedTime: post.date,
               authors: [post.author],
               images: [
                    {
                         url: 'https://legtools.com/og-image.png',
                         width: 1200,
                         height: 630,
                         alt: post.title,
                    },
               ],
          },
          twitter: {
               card: 'summary_large_image',
               title: `${post.title} | LegTools.com`,
               description: post.summary,
               images: ['https://legtools.com/og-image.png'],
          },
     }
}

export default async function BlogPostPage({ params }) {
     const resolvedParams = await params
     const { slug } = resolvedParams
     const post = BLOGS.find((p) => p.slug === slug)

     if (!post) {
          notFound()
     }

     return (
          <>
               <Navbar />
               <main className="max-w-3xl mx-auto px-4 py-12">
                    {/* Back link */}
                    <Link href="/blog" className="inline-flex items-center gap-1 text-xs text-gray-500 hover:text-gray-900 mb-8 font-medium">
                         <MdArrowBack size={14} />
                         Back to blog listing
                    </Link>

                    {/* Article header */}
                    <header className="space-y-4 mb-8 pb-8 border-b border-gray-100">
                         {/* Category */}
                         <span className={`inline-block text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                              post.category === 'Finance'
                                   ? 'bg-blue-50 text-blue-600'
                                   : 'bg-amber-50 text-amber-600'
                         }`}>
                              {post.category}
                         </span>

                         {/* Title */}
                         <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-900 leading-tight">
                              {post.title}
                         </h1>

                         {/* Meta info */}
                         <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-gray-400">
                              <span className="flex items-center gap-1">
                                   <MdCalendarToday size={12} />
                                   {post.date}
                              </span>
                              <span className="flex items-center gap-1">
                                   <MdTimer size={13} />
                                   {post.readTime}
                              </span>
                              <span className="flex items-center gap-1">
                                   <MdPerson size={13} />
                                   By {post.author}
                              </span>
                         </div>
                    </header>

                    {/* Article Body */}
                    <div 
                         className="prose prose-slate max-w-none text-sm text-gray-700 leading-relaxed space-y-5
                                    [&>h2]:text-base [&>h2]:font-bold [&>h2]:text-gray-900 [&>h2]:mt-8 [&>h2]:mb-3
                                    [&>ul]:list-disc [&>ul]:pl-5 [&>ul]:space-y-1.5 [&>ol]:list-decimal [&>ol]:pl-5 [&>ol]:space-y-1.5"
                         dangerouslySetInnerHTML={{ __html: post.content }}
                    />
               </main>
               <Footer />
          </>
     )
}
