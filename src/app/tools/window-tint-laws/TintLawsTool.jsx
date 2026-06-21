'use client'

import { useState, useMemo } from 'react'
import {
     MdInfoOutline,
     MdCheckCircle,
     MdWarning,
     MdError,
     MdDirectionsCar,
     MdTune,
     MdList,
     MdGavel,
     MdHealthAndSafety,
     MdStickyNote2,
     MdHelpOutline
} from 'react-icons/md'
import { TINT_DATA } from '@/lib/tintData'
import CustomSelect from '@/components/CustomSelect'

// State Options for CustomSelect
const STATE_OPTIONS = Object.keys(TINT_DATA).map((code) => ({
     value: code,
     label: `${TINT_DATA[code].name} (${code})`,
}))

// Helper to parse VLT string to a number for comparison
const parseVLT = (vltStr) => {
     if (!vltStr) return 100
     const str = vltStr.toLowerCase()
     if (str.includes('any')) return 0 // 0% light required, i.e., 100% black is legal
     if (str.includes('banned')) return 100 // no aftermarket tint, i.e. 100% clear only
     const match = str.match(/\d+/)
     return match ? parseInt(match[0], 10) : 35
}

// Convert VLT % to opacity for dark charcoal overlay in SVG
const vltToOpacity = (vlt) => {
     return Math.min(Math.max((100 - vlt) / 100, 0), 0.95)
}

export default function TintLawsTool() {
     const [selectedState, setSelectedState] = useState('CA')
     const [vehicleType, setVehicleType] = useState('sedan') // 'sedan' or 'suv'
     const [activeTab, setActiveTab] = useState('simulator') // 'simulator' or 'laws'
     const [searchQuery, setSearchQuery] = useState('')

     // Sliders state for custom VLT simulation
     const [frontVLT, setFrontVLT] = useState(35)
     const [rearVLT, setRearVLT] = useState(20)
     const [backVLT, setBackVLT] = useState(20)

     // Presets for quick selection
     const PRESETS = [5, 15, 20, 35, 50, 70, 100]

     const stateInfo = useMemo(() => TINT_DATA[selectedState], [selectedState])
     const activeLimits = useMemo(() => {
          return vehicleType === 'sedan' ? stateInfo.sedan : stateInfo.suv
     }, [stateInfo, vehicleType])

     // Calculate compliance for simulated VLT levels
     const compliance = useMemo(() => {
          const frontLimit = parseVLT(activeLimits.frontSide)
          const rearLimit = parseVLT(activeLimits.rearSide)
          const backLimit = parseVLT(activeLimits.backWindow)

          const frontLegal = activeLimits.frontSide.toLowerCase().includes('any') 
               ? true 
               : activeLimits.frontSide.toLowerCase().includes('banned')
                    ? frontVLT === 100
                    : frontVLT >= frontLimit

          const rearLegal = activeLimits.rearSide.toLowerCase().includes('any') 
               ? true 
               : activeLimits.rearSide.toLowerCase().includes('banned')
                    ? rearVLT === 100
                    : rearVLT >= rearLimit

          const backLegal = activeLimits.backWindow.toLowerCase().includes('any') 
               ? true 
               : activeLimits.backWindow.toLowerCase().includes('banned')
                    ? backVLT === 100
                    : backVLT >= backLimit

          return {
               front: frontLegal,
               rear: rearLegal,
               back: backLegal,
               allLegal: frontLegal && rearLegal && backLegal,
          }
     }, [activeLimits, frontVLT, rearVLT, backVLT])

     // Filtered states list for comparison table
     const filteredStates = useMemo(() => {
          return Object.keys(TINT_DATA).filter((code) => {
               const state = TINT_DATA[code]
               return (
                    state.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    code.toLowerCase().includes(searchQuery.toLowerCase())
               )
          })
     }, [searchQuery])

     return (
          <div className="space-y-8">
               {/* Controls Header */}
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-gray-50 p-5 rounded-xl border border-gray-100">
                    <div>
                         <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                              Select US State
                         </label>
                         <CustomSelect
                              value={selectedState}
                              onChange={setSelectedState}
                              options={STATE_OPTIONS}
                              className="input-field py-2"
                         />
                    </div>

                    <div>
                         <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                              Vehicle Class
                         </label>
                         <div className="grid grid-cols-2 gap-2 bg-white p-1 rounded-lg border border-gray-200">
                              <button
                                   onClick={() => setVehicleType('sedan')}
                                   className={`py-1.5 text-xs font-medium rounded-md transition-all cursor-pointer ${
                                        vehicleType === 'sedan'
                                             ? 'bg-gray-900 text-white shadow-sm'
                                             : 'text-gray-500 hover:text-gray-900'
                                   }`}
                              >
                                   Passenger Sedan
                              </button>
                              <button
                                   onClick={() => setVehicleType('suv')}
                                   className={`py-1.5 text-xs font-medium rounded-md transition-all cursor-pointer ${
                                        vehicleType === 'suv'
                                             ? 'bg-gray-900 text-white shadow-sm'
                                             : 'text-gray-500 hover:text-gray-900'
                                   }`}
                              >
                                   SUV / Van / MPV
                              </button>
                         </div>
                    </div>
               </div>

               {/* Mode Switch Tabs */}
               <div className="flex border-b border-gray-100">
                    <button
                         onClick={() => setActiveTab('simulator')}
                         className={`flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-semibold border-b-2 cursor-pointer transition-colors ${
                              activeTab === 'simulator'
                                   ? 'border-gray-900 text-gray-950'
                                   : 'border-transparent text-gray-400 hover:text-gray-700'
                         }`}
                    >
                         <MdTune size={16} />
                         Interactive Simulator
                    </button>
                    <button
                         onClick={() => setActiveTab('laws')}
                         className={`flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-semibold border-b-2 cursor-pointer transition-colors ${
                              activeTab === 'laws'
                                   ? 'border-gray-900 text-gray-950'
                                   : 'border-transparent text-gray-400 hover:text-gray-700'
                         }`}
                    >
                         <MdList size={16} />
                         State Law Details
                    </button>
               </div>

               {/* Tab Content */}
               {activeTab === 'simulator' ? (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                         {/* Sliders Configuration */}
                         <div className="lg:col-span-6 space-y-6">
                              <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                                   <MdTune className="text-gray-500" />
                                   Simulate Your Tint Settings (VLT %)
                              </h3>

                              {/* Front Side Slider */}
                              <div className="space-y-2 p-4 bg-white rounded-xl border border-gray-100 shadow-xs">
                                   <div className="flex justify-between items-center">
                                        <span className="text-xs font-semibold text-gray-800">
                                             Front Side Windows
                                        </span>
                                        <span className="text-xs font-bold text-gray-900 bg-gray-100 px-2 py-0.5 rounded">
                                             {frontVLT}% VLT
                                        </span>
                                   </div>
                                   <p className="text-[11px] text-gray-400">
                                        Legal Limit in {stateInfo.name}:{' '}
                                        <span className="font-medium text-gray-700">{activeLimits.frontSide}</span>
                                   </p>
                                   <input
                                        type="range"
                                        min="5"
                                        max="100"
                                        value={frontVLT}
                                        onChange={(e) => setFrontVLT(parseInt(e.target.value))}
                                        className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-gray-900"
                                   />
                                   <div className="flex justify-between gap-1 mt-1">
                                        {PRESETS.map((p) => (
                                             <button
                                                  key={p}
                                                  onClick={() => setFrontVLT(p)}
                                                  className={`text-[10px] font-medium px-2 py-0.5 rounded cursor-pointer transition-colors ${
                                                       frontVLT === p
                                                            ? 'bg-gray-950 text-white'
                                                            : 'bg-gray-50 text-gray-400 hover:bg-gray-200'
                                                  }`}
                                             >
                                                  {p}%
                                             </button>
                                        ))}
                                   </div>
                              </div>

                              {/* Rear Side Slider */}
                              <div className="space-y-2 p-4 bg-white rounded-xl border border-gray-100 shadow-xs">
                                   <div className="flex justify-between items-center">
                                        <span className="text-xs font-semibold text-gray-800">
                                             Rear Side Windows
                                        </span>
                                        <span className="text-xs font-bold text-gray-900 bg-gray-100 px-2 py-0.5 rounded">
                                             {rearVLT}% VLT
                                        </span>
                                   </div>
                                   <p className="text-[11px] text-gray-400">
                                        Legal Limit in {stateInfo.name}:{' '}
                                        <span className="font-medium text-gray-700">{activeLimits.rearSide}</span>
                                   </p>
                                   <input
                                        type="range"
                                        min="5"
                                        max="100"
                                        value={rearVLT}
                                        onChange={(e) => setRearVLT(parseInt(e.target.value))}
                                        className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-gray-900"
                                   />
                                   <div className="flex justify-between gap-1 mt-1">
                                        {PRESETS.map((p) => (
                                             <button
                                                  key={p}
                                                  onClick={() => setRearVLT(p)}
                                                  className={`text-[10px] font-medium px-2 py-0.5 rounded cursor-pointer transition-colors ${
                                                       rearVLT === p
                                                            ? 'bg-gray-950 text-white'
                                                            : 'bg-gray-50 text-gray-400 hover:bg-gray-200'
                                                  }`}
                                             >
                                                  {p}%
                                             </button>
                                        ))}
                                   </div>
                              </div>

                              {/* Back Window Slider */}
                              <div className="space-y-2 p-4 bg-white rounded-xl border border-gray-100 shadow-xs">
                                   <div className="flex justify-between items-center">
                                        <span className="text-xs font-semibold text-gray-800">
                                             Rear Windshield (Back Window)
                                        </span>
                                        <span className="text-xs font-bold text-gray-900 bg-gray-100 px-2 py-0.5 rounded">
                                             {backVLT}% VLT
                                        </span>
                                   </div>
                                   <p className="text-[11px] text-gray-400">
                                        Legal Limit in {stateInfo.name}:{' '}
                                        <span className="font-medium text-gray-700">{activeLimits.backWindow}</span>
                                   </p>
                                   <input
                                        type="range"
                                        min="5"
                                        max="100"
                                        value={backVLT}
                                        onChange={(e) => setBackVLT(parseInt(e.target.value))}
                                        className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-gray-900"
                                   />
                                   <div className="flex justify-between gap-1 mt-1">
                                        {PRESETS.map((p) => (
                                             <button
                                                  key={p}
                                                  onClick={() => setBackVLT(p)}
                                                  className={`text-[10px] font-medium px-2 py-0.5 rounded cursor-pointer transition-colors ${
                                                       backVLT === p
                                                            ? 'bg-gray-950 text-white'
                                                            : 'bg-gray-50 text-gray-400 hover:bg-gray-200'
                                                  }`}
                                             >
                                                  {p}%
                                             </button>
                                        ))}
                                   </div>
                              </div>
                         </div>

                         {/* Car Simulator Visuals */}
                         <div className="lg:col-span-6 space-y-6">
                              <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                                   <MdDirectionsCar className="text-gray-500" />
                                   Real-time Compliance Silhouette
                              </h3>

                              {/* Interactive SVG Container */}
                              <div className="bg-gray-100 border border-gray-200 rounded-xl p-6 flex flex-col items-center justify-center relative min-h-[220px]">
                                   {/* Car Silhouette SVG */}
                                   <svg viewBox="0 0 400 160" className="w-full max-w-[340px] drop-shadow-sm">
                                        {/* Ground line */}
                                        <line x1="10" y1="135" x2="390" y2="135" stroke="#d1d5db" strokeWidth="2" strokeDasharray="4 4" />

                                        {/* Wheels */}
                                        <circle cx="108" cy="120" r="18" fill="#1e293b" />
                                        <circle cx="108" cy="120" r="8" fill="#cbd5e1" />
                                        <circle cx="292" cy="120" r="18" fill="#1e293b" />
                                        <circle cx="292" cy="120" r="8" fill="#cbd5e1" />

                                        {vehicleType === 'sedan' ? (
                                             // Sedan Body Outline
                                             <path
                                                  d="M 20 110 L 32 94 L 80 90 L 138 42 L 265 42 L 315 84 L 375 88 L 380 115 L 320 115 C 320 102, 265 102, 265 115 L 135 115 C 135 102, 80 102, 80 115 Z"
                                                  fill="#e2e8f0"
                                                  stroke="#64748b"
                                                  strokeWidth="3.5"
                                             />
                                        ) : (
                                             // SUV Body Outline
                                             <path
                                                  d="M 20 110 L 32 94 L 80 90 L 140 38 L 325 38 L 350 78 L 358 115 L 320 115 C 320 102, 265 102, 265 115 L 135 115 C 135 102, 80 102, 80 115 Z"
                                                  fill="#e2e8f0"
                                                  stroke="#64748b"
                                                  strokeWidth="3.5"
                                             />
                                        )}

                                        {/* Windows Group */}
                                        {vehicleType === 'sedan' ? (
                                             <>
                                                  {/* Windshield */}
                                                  <path d="M 98 86 L 134 46 L 144 46 L 144 86 Z" fill="#93c5fd" opacity="0.3" />
                                                  {/* Front Side */}
                                                  <path d="M 148 46 L 198 46 L 198 86 L 148 86 Z" fill="#93c5fd" opacity="0.2" />
                                                  <path d="M 148 46 L 198 46 L 198 86 L 148 86 Z" fill="#090d16" fillOpacity={vltToOpacity(frontVLT)} stroke="#64748b" strokeWidth="1" />
                                                  {/* Rear Side */}
                                                  <path d="M 202 46 L 254 46 L 254 86 L 202 86 Z" fill="#93c5fd" opacity="0.2" />
                                                  <path d="M 202 46 L 254 46 L 254 86 L 202 86 Z" fill="#090d16" fillOpacity={vltToOpacity(rearVLT)} stroke="#64748b" strokeWidth="1" />
                                                  {/* Back Window */}
                                                  <path d="M 258 46 L 258 86 L 305 86 L 285 48 Z" fill="#93c5fd" opacity="0.2" />
                                                  <path d="M 258 46 L 258 86 L 305 86 L 285 48 Z" fill="#090d16" fillOpacity={vltToOpacity(backVLT)} stroke="#64748b" strokeWidth="1" />
                                             </>
                                        ) : (
                                             <>
                                                  {/* Windshield */}
                                                  <path d="M 103 86 L 138 42 L 146 42 L 146 86 Z" fill="#93c5fd" opacity="0.3" />
                                                  {/* Front Side */}
                                                  <path d="M 150 42 L 204 42 L 204 86 L 150 86 Z" fill="#93c5fd" opacity="0.2" />
                                                  <path d="M 150 42 L 204 42 L 204 86 L 150 86 Z" fill="#090d16" fillOpacity={vltToOpacity(frontVLT)} stroke="#64748b" strokeWidth="1" />
                                                  {/* Rear Side */}
                                                  <path d="M 208 42 L 268 42 L 268 86 L 208 86 Z" fill="#93c5fd" opacity="0.2" />
                                                  <path d="M 208 42 L 268 42 L 268 86 L 208 86 Z" fill="#090d16" fillOpacity={vltToOpacity(rearVLT)} stroke="#64748b" strokeWidth="1" />
                                                  {/* Back Window */}
                                                  <path d="M 272 42 L 318 42 L 332 68 L 310 86 L 272 86 Z" fill="#93c5fd" opacity="0.2" />
                                                  <path d="M 272 42 L 318 42 L 332 68 L 310 86 L 272 86 Z" fill="#090d16" fillOpacity={vltToOpacity(backVLT)} stroke="#64748b" strokeWidth="1" />
                                             </>
                                        )}
                                   </svg>

                                   {/* Status Overlay */}
                                   <div className="absolute top-3 left-3 bg-white px-2.5 py-1 rounded-md border border-gray-200 flex items-center gap-1.5 shadow-2xs">
                                        <span className="w-2.5 h-2.5 rounded-full bg-slate-900 border border-gray-300" style={{ opacity: vltToOpacity(frontVLT) }} />
                                        <span className="text-[10px] font-bold text-gray-800">Preview Room</span>
                                   </div>
                              </div>

                              {/* Legality Report Cards */}
                              <div className="space-y-2">
                                   {/* Status Header */}
                                   <div className={`p-4 rounded-xl border flex items-center justify-between ${
                                        compliance.allLegal
                                             ? 'bg-green-50 border-green-100 text-green-800'
                                             : 'bg-red-50 border-red-100 text-red-800'
                                   }`}>
                                        <span className="text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                                             {compliance.allLegal ? (
                                                  <>
                                                       <MdCheckCircle size={18} className="text-green-600" />
                                                       Compliant in {stateInfo.name}
                                                  </>
                                             ) : (
                                                  <>
                                                       <MdError size={18} className="text-red-600" />
                                                       Non-Compliant (Illegal Tint)
                                                  </>
                                             )}
                                        </span>
                                        <span className="text-xs font-semibold">
                                             {vehicleType === 'sedan' ? 'Passenger Sedan' : 'SUV/Van/MPV'}
                                        </span>
                                   </div>

                                   {/* Window Breakdown List */}
                                   <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                                        <div className={`p-3 rounded-xl border flex flex-col justify-between ${
                                             compliance.front ? 'bg-white border-gray-100' : 'bg-red-50/50 border-red-100'
                                        }`}>
                                             <div>
                                                  <p className="text-[11px] font-semibold text-gray-500">Front Side</p>
                                                  <p className="text-xs font-bold text-gray-900 mt-0.5">{frontVLT}% simulated</p>
                                             </div>
                                             <div className="flex items-center justify-between mt-3 pt-2 border-t border-gray-50">
                                                  <span className="text-[10px] text-gray-400">Limit: {activeLimits.frontSide}</span>
                                                  {compliance.front ? (
                                                       <span className="text-[10px] font-bold text-green-600 bg-green-50 px-1.5 py-0.5 rounded">Legal</span>
                                                  ) : (
                                                       <span className="text-[10px] font-bold text-red-600 bg-red-50 px-1.5 py-0.5 rounded">Too Dark</span>
                                                  )}
                                             </div>
                                        </div>

                                        <div className={`p-3 rounded-xl border flex flex-col justify-between ${
                                             compliance.rear ? 'bg-white border-gray-100' : 'bg-red-50/50 border-red-100'
                                        }`}>
                                             <div>
                                                  <p className="text-[11px] font-semibold text-gray-500">Rear Side</p>
                                                  <p className="text-xs font-bold text-gray-900 mt-0.5">{rearVLT}% simulated</p>
                                             </div>
                                             <div className="flex items-center justify-between mt-3 pt-2 border-t border-gray-50">
                                                  <span className="text-[10px] text-gray-400">Limit: {activeLimits.rearSide}</span>
                                                  {compliance.rear ? (
                                                       <span className="text-[10px] font-bold text-green-600 bg-green-50 px-1.5 py-0.5 rounded">Legal</span>
                                                  ) : (
                                                       <span className="text-[10px] font-bold text-red-600 bg-red-50 px-1.5 py-0.5 rounded">Too Dark</span>
                                                  )}
                                             </div>
                                        </div>

                                        <div className={`p-3 rounded-xl border flex flex-col justify-between ${
                                             compliance.back ? 'bg-white border-gray-100' : 'bg-red-50/50 border-red-100'
                                        }`}>
                                             <div>
                                                  <p className="text-[11px] font-semibold text-gray-500">Back Window</p>
                                                  <p className="text-xs font-bold text-gray-900 mt-0.5">{backVLT}% simulated</p>
                                             </div>
                                             <div className="flex items-center justify-between mt-3 pt-2 border-t border-gray-50">
                                                  <span className="text-[10px] text-gray-400">Limit: {activeLimits.backWindow}</span>
                                                  {compliance.back ? (
                                                       <span className="text-[10px] font-bold text-green-600 bg-green-50 px-1.5 py-0.5 rounded">Legal</span>
                                                  ) : (
                                                       <span className="text-[10px] font-bold text-red-600 bg-red-50 px-1.5 py-0.5 rounded">Too Dark</span>
                                                  )}
                                             </div>
                                        </div>
                                   </div>

                                   {/* Windshield Exemption Reminder */}
                                   <div className="bg-amber-50/55 border border-amber-100 rounded-xl p-3 flex items-start gap-2.5 text-amber-800 mt-3">
                                        <MdInfoOutline size={18} className="mt-0.5 text-amber-600 flex-shrink-0" />
                                        <div className="text-[11px]">
                                             <span className="font-bold">Windshield Tint Limit:</span> In {stateInfo.name}, windshield tint is restricted to {activeLimits.windshield}. Tinting the entire windshield is illegal in this state without a validated medical exemption.
                                        </div>
                                   </div>
                              </div>
                         </div>
                    </div>
               ) : (
                    /* General State Law Database View */
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-5 rounded-xl border border-gray-100 shadow-xs">
                         <div className="space-y-4">
                              <h3 className="text-sm font-bold text-gray-900 border-b border-gray-100 pb-2">
                                   VLT (Light Transmission) Rules
                              </h3>
                              <div className="grid grid-cols-2 gap-4">
                                   <div>
                                        <span className="text-[11px] text-gray-400 block">Windshield</span>
                                        <span className="text-xs font-semibold text-gray-800">{activeLimits.windshield}</span>
                                   </div>
                                   <div>
                                        <span className="text-[11px] text-gray-400 block">Front Side Windows</span>
                                        <span className="text-xs font-semibold text-gray-800">{activeLimits.frontSide}</span>
                                   </div>
                                   <div>
                                        <span className="text-[11px] text-gray-400 block">Rear Side Windows</span>
                                        <span className="text-xs font-semibold text-gray-800">{activeLimits.rearSide}</span>
                                   </div>
                                   <div>
                                        <span className="text-[11px] text-gray-400 block">Back Window</span>
                                        <span className="text-xs font-semibold text-gray-800">{activeLimits.backWindow}</span>
                                   </div>
                              </div>

                              <div className="pt-3 border-t border-gray-100 flex items-start gap-2">
                                   <MdGavel size={18} className="text-gray-400 flex-shrink-0 mt-0.5" />
                                   <div>
                                        <span className="text-[10px] text-gray-400 block uppercase font-bold tracking-wider">State Statute Ref</span>
                                        <span className="text-xs text-gray-700 italic">{stateInfo.statute}</span>
                                   </div>
                              </div>
                         </div>

                         <div className="space-y-4 border-t md:border-t-0 md:border-l border-gray-100 pt-4 md:pt-0 md:pl-6">
                              <h3 className="text-sm font-bold text-gray-900 border-b border-gray-100 pb-2">
                                   Compliance & Enforcement
                              </h3>

                              <div className="space-y-3">
                                   <div className="flex gap-2">
                                        <MdTune className="text-gray-400 flex-shrink-0 mt-0.5" size={16} />
                                        <div className="text-xs">
                                             <span className="font-semibold block text-gray-800">Reflectivity Rules</span>
                                             <span className="text-gray-500">{stateInfo.reflectivity}</span>
                                        </div>
                                   </div>

                                   <div className="flex gap-2">
                                        <MdHealthAndSafety className="text-gray-400 flex-shrink-0 mt-0.5" size={16} />
                                        <div className="text-xs">
                                             <span className="font-semibold block text-gray-800">Medical Exemption</span>
                                             <span className="text-gray-500">{stateInfo.medicalExemption}</span>
                                        </div>
                                   </div>

                                   <div className="flex gap-2">
                                        <MdStickyNote2 className="text-gray-400 flex-shrink-0 mt-0.5" size={16} />
                                        <div className="text-xs">
                                             <span className="font-semibold block text-gray-800">Compliance Certification sticker</span>
                                             <span className="text-gray-500">{stateInfo.stickerRequired}</span>
                                        </div>
                                   </div>

                                   <div className="flex gap-2">
                                        <MdError className="text-gray-400 flex-shrink-0 mt-0.5" size={16} />
                                        <div className="text-xs">
                                             <span className="font-semibold block text-gray-800">Fines & Penalties</span>
                                             <span className="text-gray-500">{stateInfo.penalties}</span>
                                        </div>
                                   </div>
                              </div>
                         </div>
                    </div>
               )}

               {/* Comparison Table Section (SEO booster) */}
               <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm mt-10">
                    <div className="sm:flex sm:items-center sm:justify-between mb-5">
                         <div>
                              <h3 className="text-base font-bold text-gray-900">50-State Window Tint Laws Reference Chart</h3>
                              <p className="text-xs text-gray-400 mt-1">Quick-reference values for passenger cars (sedans) in all US jurisdictions.</p>
                         </div>
                         <div className="mt-3 sm:mt-0 max-w-[240px]">
                              <input
                                   type="text"
                                   placeholder="Search state..."
                                   value={searchQuery}
                                   onChange={(e) => setSearchQuery(e.target.value)}
                                   className="input-field text-xs py-1.5"
                              />
                         </div>
                    </div>

                    <div className="overflow-x-auto border border-gray-100 rounded-lg">
                         <table className="w-full text-[11px] sm:text-xs text-left border-collapse">
                              <thead>
                                   <tr className="bg-gray-50 border-b border-gray-100 text-gray-500 font-semibold uppercase tracking-wider">
                                        <th className="px-4 py-2.5">State</th>
                                        <th className="px-4 py-2.5">Windshield</th>
                                        <th className="px-4 py-2.5">Front Side</th>
                                        <th className="px-4 py-2.5">Rear Side</th>
                                        <th className="px-4 py-2.5">Back Window</th>
                                        <th className="px-4 py-2.5 text-center">Medical Exemption</th>
                                   </tr>
                              </thead>
                              <tbody className="divide-y divide-gray-100 text-gray-700">
                                   {filteredStates.length > 0 ? (
                                        filteredStates.map((code) => {
                                             const state = TINT_DATA[code]
                                             return (
                                                  <tr
                                                       key={code}
                                                       className={`hover:bg-gray-50/50 transition-colors ${
                                                            selectedState === code ? 'bg-gray-50/70 font-semibold text-gray-950' : ''
                                                       }`}
                                                  >
                                                       <td className="px-4 py-2.5 font-medium whitespace-nowrap">
                                                            <button
                                                                 onClick={() => setSelectedState(code)}
                                                                 className="text-left hover:underline text-gray-900 font-semibold cursor-pointer"
                                                            >
                                                                 {state.name} ({code})
                                                            </button>
                                                       </td>
                                                       <td className="px-4 py-2.5">{state.sedan.windshield}</td>
                                                       <td className="px-4 py-2.5">{state.sedan.frontSide}</td>
                                                       <td className="px-4 py-2.5">{state.sedan.rearSide}</td>
                                                       <td className="px-4 py-2.5">{state.sedan.backWindow}</td>
                                                       <td className="px-4 py-2.5 text-center whitespace-nowrap">
                                                            {state.medicalExemption.toLowerCase().startsWith('no') ? (
                                                                 <span className="text-[10px] text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded">No</span>
                                                            ) : (
                                                                 <span className="text-[10px] text-green-700 bg-green-50 px-1.5 py-0.5 rounded">Yes</span>
                                                            )}
                                                       </td>
                                                  </tr>
                                             )
                                        })
                                   ) : (
                                        <tr>
                                             <td colSpan="6" className="text-center py-6 text-gray-400 italic bg-gray-50/30">
                                                  No matching states found. Try adjusting your search query.
                                             </td>
                                        </tr>
                                   )}
                              </tbody>
                         </table>
                    </div>
               </div>

               {/* Descriptive SEO Educational Guide */}
               <div className="bg-gray-50 border border-gray-100 rounded-xl p-5 space-y-4 text-xs text-gray-600 leading-relaxed">
                    <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                         <MdHelpOutline className="text-gray-500" />
                         Understanding Window Tint Regulations & VLT
                    </h3>
                    <p>
                         Applying window tint film is one of the most popular automotive modifications in the US.
                         However, failure to comply with state VLT regulations can result in expensive traffic citations and
                         failure to pass safety inspections. Always review your state laws before purchasing or installing window films.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                         <div className="space-y-1">
                              <span className="font-bold text-gray-800">What is VLT?</span>
                              <p>
                                   VLT stands for <strong>Visible Light Transmission</strong>. It represents the percentage of visible light that passes through your vehicle windows.
                                   A lower number means a darker tint (e.g. 5% "limo tint" allows only 5% of light inside). A higher number represents clear glass (e.g. 100% means clear).
                              </p>
                         </div>
                         <div className="space-y-1">
                              <span className="font-bold text-gray-800">Net VLT Calculation</span>
                              <p>
                                   Many factory vehicle windows come with a pre-existing glaze or minor tint (usually ~70% to 80% VLT).
                                   If you apply a 35% VLT film to a window that already has 75% VLT glass, your net light transmission will be calculated as:
                                   <code className="bg-gray-200 px-1 py-0.5 rounded mx-1 text-gray-800">0.75 * 0.35 = 26.2% Net VLT</code>.
                                   If your state legal limit is 35%, this combination is illegal.
                              </p>
                         </div>
                    </div>
               </div>
          </div>
     )
}
