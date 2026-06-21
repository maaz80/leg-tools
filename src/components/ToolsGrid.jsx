'use client'

import { useState } from 'react'
import ToolCard from './ToolCard'
import { TOOLS, CATEGORIES } from '../lib/tools'

export default function ToolsGrid() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered =
    activeCategory === 'All'
      ? TOOLS
      : TOOLS.filter((t) => t.category === activeCategory)

  return (
    <>
      {/* Hero section */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4 py-10">
          <h1 className="text-2xl font-semibold tracking-tight text-gray-900 mb-2">
            Free daily calculators
          </h1>
          <p className="text-[13px] text-gray-500 mb-6">
            Built for US users. No sign-up. No paywalls.
          </p>

          {/* Category filter pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`category-pill ${
                  activeCategory === cat ? 'category-pill-active' : ''
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tools grid */}
      <div className="max-w-5xl mx-auto px-4 py-8">
        <p className="text-[11px] text-gray-400 uppercase tracking-widest font-medium mb-5">
          {activeCategory === 'All' ? 'All tools' : activeCategory}
          {' '}&mdash;{' '}
          {filtered.length} result{filtered.length !== 1 ? 's' : ''}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filtered.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </div>
    </>
  )
}
