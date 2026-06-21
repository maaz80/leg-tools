// src/components/ToolCard.js
import Link from 'next/link'
import {
     MdAttachMoney,
     MdHome,
     MdSchool,
     MdGavel,
     MdDirectionsCar,
     MdFitnessCenter,
     MdElectricBolt,
     MdShoppingCart,
     MdLocalShipping,
     MdTimer,
     MdEmail
} from 'react-icons/md'
import { TOOLS } from '@/lib/tools'

const ICON_MAP = {
     MdAttachMoney,
     MdHome,
     MdSchool,
     MdGavel,
     MdDirectionsCar,
     MdFitnessCenter,
     MdElectricBolt,
     MdShoppingCart,
     MdLocalShipping,
     MdTimer,
     MdEmail
}

const CATEGORY_COLORS = {
     Finance: 'text-blue-600 bg-blue-50',
     Legal: 'text-amber-600 bg-amber-50',
     Health: 'text-green-600 bg-green-50',
     Home: 'text-purple-600 bg-purple-50',
     Productivity: 'text-rose-600 bg-rose-50',
}

export default function ToolCard({ tool }) {
     const Icon = ICON_MAP[tool.icon]
     const colorClass = CATEGORY_COLORS[tool.category] ?? 'text-gray-600 bg-gray-100'

     return (
          <Link href={`/tools/${tool.slug}`} className="tool-card group block">

               {/* Top row — icon + category */}
               <div className="flex items-start justify-between mb-3">
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${colorClass}`}>
                         {Icon && <Icon size={19} />}
                    </div>
                    <span className="text-[10px] font-medium text-gray-400 uppercase tracking-wide">
                         {tool.category}
                    </span>
               </div>

               {/* Name */}
               <p className="text-[13px] font-semibold text-gray-900 mb-1 leading-snug">
                    {tool.name}
               </p>

               {/* Description */}
               <p className="text-[12px] text-gray-500 leading-relaxed mb-3">
                    {tool.description}
               </p>

               {/* CTA */}
               <span className="inline-flex items-center gap-1 text-[12px] font-medium text-gray-900 group-hover:underline">
                    Use tool →
               </span>
          </Link>
     )
}