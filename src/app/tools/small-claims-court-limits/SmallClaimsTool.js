'use client'

import { useState, useMemo, useCallback } from 'react'
import {
     MdSearch,
     MdGavel,
     MdCheckCircle,
     MdCancel,
     MdInfoOutline,
     MdArrowUpward,
     MdArrowDownward,
     MdOpenInNew,
     MdShare,
} from 'react-icons/md'

// ─── DATA ────────────────────────────────────────────────────────────────────
const STATES = [
     { state: 'Alabama', abbr: 'AL', individual: 6000, business: 6000, fee: '$60–$185', corpOk: true, court: 'Small Claims Court' },
     { state: 'Alaska', abbr: 'AK', individual: 10000, business: 10000, fee: '$30–$100', corpOk: true, court: 'Small Claims Court' },
     { state: 'Arizona', abbr: 'AZ', individual: 3500, business: 3500, fee: '$26–$71', corpOk: true, court: 'Justice Court' },
     { state: 'Arkansas', abbr: 'AR', individual: 5000, business: 5000, fee: '$35–$75', corpOk: true, court: 'Small Claims Court' },
     { state: 'California', abbr: 'CA', individual: 12500, business: 6250, fee: '$30–$75', corpOk: true, court: 'Small Claims Court' },
     { state: 'Colorado', abbr: 'CO', individual: 7500, business: 7500, fee: '$31–$55', corpOk: true, court: 'County Court' },
     { state: 'Connecticut', abbr: 'CT', individual: 5000, business: 5000, fee: '$95–$175', corpOk: true, court: 'Small Claims Court' },
     { state: 'Delaware', abbr: 'DE', individual: 25000, business: 25000, fee: '$40–$175', corpOk: true, court: 'Justice of the Peace Court' },
     { state: 'Florida', abbr: 'FL', individual: 8000, business: 8000, fee: '$55–$300', corpOk: true, court: 'County Court' },
     { state: 'Georgia', abbr: 'GA', individual: 15000, business: 15000, fee: '$50–$120', corpOk: true, court: 'Magistrate Court' },
     { state: 'Hawaii', abbr: 'HI', individual: 5000, business: 5000, fee: '$30–$80', corpOk: false, court: 'Small Claims Court' },
     { state: 'Idaho', abbr: 'ID', individual: 5000, business: 5000, fee: '$30–$75', corpOk: true, court: 'Small Claims Court' },
     { state: 'Illinois', abbr: 'IL', individual: 10000, business: 10000, fee: '$74–$221', corpOk: true, court: 'Small Claims Court' },
     { state: 'Indiana', abbr: 'IN', individual: 10000, business: 10000, fee: '$35–$120', corpOk: true, court: 'Small Claims Court' },
     { state: 'Iowa', abbr: 'IA', individual: 6500, business: 6500, fee: '$50–$95', corpOk: true, court: 'Small Claims Court' },
     { state: 'Kansas', abbr: 'KS', individual: 4000, business: 4000, fee: '$45–$85', corpOk: true, court: 'Small Claims Court' },
     { state: 'Kentucky', abbr: 'KY', individual: 2500, business: 2500, fee: '$50–$100', corpOk: true, court: 'Small Claims Court' },
     { state: 'Louisiana', abbr: 'LA', individual: 5000, business: 5000, fee: '$65–$150', corpOk: true, court: 'City Court' },
     { state: 'Maine', abbr: 'ME', individual: 6000, business: 6000, fee: '$50–$80', corpOk: true, court: 'Small Claims Court' },
     { state: 'Maryland', abbr: 'MD', individual: 5000, business: 5000, fee: '$34–$78', corpOk: true, court: 'District Court' },
     { state: 'Massachusetts', abbr: 'MA', individual: 7000, business: 7000, fee: '$40–$150', corpOk: true, court: 'Small Claims Court' },
     { state: 'Michigan', abbr: 'MI', individual: 7000, business: 7000, fee: '$30–$70', corpOk: true, court: 'Small Claims Court' },
     { state: 'Minnesota', abbr: 'MN', individual: 15000, business: 15000, fee: '$55–$75', corpOk: true, court: 'Conciliation Court' },
     { state: 'Mississippi', abbr: 'MS', individual: 3500, business: 3500, fee: '$50–$80', corpOk: true, court: 'Justice Court' },
     { state: 'Missouri', abbr: 'MO', individual: 5000, business: 5000, fee: '$30–$65', corpOk: true, court: 'Small Claims Court' },
     { state: 'Montana', abbr: 'MT', individual: 7000, business: 7000, fee: '$30–$70', corpOk: true, court: 'Justice Court' },
     { state: 'Nebraska', abbr: 'NE', individual: 3600, business: 3600, fee: '$39–$75', corpOk: true, court: 'Small Claims Court' },
     { state: 'Nevada', abbr: 'NV', individual: 10000, business: 10000, fee: '$30–$90', corpOk: true, court: 'Justice Court' },
     { state: 'New Hampshire', abbr: 'NH', individual: 10000, business: 10000, fee: '$90–$165', corpOk: true, court: 'Small Claims Court' },
     { state: 'New Jersey', abbr: 'NJ', individual: 5000, business: 5000, fee: '$30–$75', corpOk: true, court: 'Special Civil Part' },
     { state: 'New Mexico', abbr: 'NM', individual: 10000, business: 10000, fee: '$25–$80', corpOk: true, court: 'Magistrate Court' },
     { state: 'New York', abbr: 'NY', individual: 10000, business: 5000, fee: '$15–$20', corpOk: true, court: 'Small Claims Court' },
     { state: 'North Carolina', abbr: 'NC', individual: 10000, business: 10000, fee: '$96–$156', corpOk: true, court: 'Small Claims Court' },
     { state: 'North Dakota', abbr: 'ND', individual: 15000, business: 15000, fee: '$10–$75', corpOk: true, court: 'Small Claims Court' },
     { state: 'Ohio', abbr: 'OH', individual: 6000, business: 6000, fee: '$34–$75', corpOk: true, court: 'Small Claims Court' },
     { state: 'Oklahoma', abbr: 'OK', individual: 10000, business: 10000, fee: '$58–$100', corpOk: true, court: 'Small Claims Court' },
     { state: 'Oregon', abbr: 'OR', individual: 10000, business: 10000, fee: '$52–$95', corpOk: true, court: 'Small Claims Court' },
     { state: 'Pennsylvania', abbr: 'PA', individual: 12000, business: 12000, fee: '$100–$175', corpOk: true, court: 'Magisterial District Court' },
     { state: 'Rhode Island', abbr: 'RI', individual: 2500, business: 2500, fee: '$45–$90', corpOk: true, court: 'Small Claims Court' },
     { state: 'South Carolina', abbr: 'SC', individual: 7500, business: 7500, fee: '$80–$150', corpOk: true, court: 'Magistrates Court' },
     { state: 'South Dakota', abbr: 'SD', individual: 12000, business: 12000, fee: '$30–$70', corpOk: true, court: 'Small Claims Court' },
     { state: 'Tennessee', abbr: 'TN', individual: 25000, business: 25000, fee: '$65–$140', corpOk: true, court: 'General Sessions Court' },
     { state: 'Texas', abbr: 'TX', individual: 20000, business: 20000, fee: '$54–$267', corpOk: true, court: 'Justice Court' },
     { state: 'Utah', abbr: 'UT', individual: 11000, business: 11000, fee: '$60–$185', corpOk: true, court: 'Small Claims Court' },
     { state: 'Vermont', abbr: 'VT', individual: 5000, business: 5000, fee: '$55–$90', corpOk: true, court: 'Small Claims Court' },
     { state: 'Virginia', abbr: 'VA', individual: 5000, business: 5000, fee: '$30–$75', corpOk: true, court: 'General District Court' },
     { state: 'Washington', abbr: 'WA', individual: 10000, business: 10000, fee: '$14–$50', corpOk: false, court: 'Small Claims Court' },
     { state: 'West Virginia', abbr: 'WV', individual: 10000, business: 10000, fee: '$45–$90', corpOk: true, court: 'Magistrate Court' },
     { state: 'Wisconsin', abbr: 'WI', individual: 10000, business: 10000, fee: '$94–$150', corpOk: true, court: 'Small Claims Court' },
     { state: 'Wyoming', abbr: 'WY', individual: 6000, business: 6000, fee: '$15–$55', corpOk: true, court: 'Circuit Court' },
]

function fmt(n) {
     return '$' + n.toLocaleString('en-US')
}

// ─── COMPONENT ───────────────────────────────────────────────────────────────
export default function SmallClaimsTool() {
     const [selectedState, setSelectedState] = useState('')
     const [claimAmount, setClaimAmount] = useState('')
     const [filerType, setFilerType] = useState('individual')
     const [search, setSearch] = useState('')
     const [sortKey, setSortKey] = useState('state')
     const [sortAsc, setSortAsc] = useState(true)
     const [shared, setShared] = useState(false)

     // Selected state data
     const stateData = useMemo(
          () => STATES.find((s) => s.abbr === selectedState) || null,
          [selectedState]
     )

     // Claim check result
     const claimResult = useMemo(() => {
          if (!stateData || !claimAmount) return null
          const limit = filerType === 'individual' ? stateData.individual : stateData.business
          const amount = parseFloat(claimAmount.replace(/[^0-9.]/g, ''))
          if (isNaN(amount) || amount <= 0) return null
          return {
               fits: amount <= limit,
               limit,
               amount,
               over: Math.max(0, amount - limit),
          }
     }, [stateData, claimAmount, filerType])

     // Table filtering + sorting
     const tableData = useMemo(() => {
          let rows = STATES.filter((s) =>
               s.state.toLowerCase().includes(search.toLowerCase())
          )
          rows = [...rows].sort((a, b) => {
               let av = a[sortKey]
               let bv = b[sortKey]
               if (typeof av === 'string') av = av.toLowerCase()
               if (typeof bv === 'string') bv = bv.toLowerCase()
               if (av < bv) return sortAsc ? -1 : 1
               if (av > bv) return sortAsc ? 1 : -1
               return 0
          })
          return rows
     }, [search, sortKey, sortAsc])

     const handleShare = useCallback(() => {
          if (!stateData) return
          const limitVal = filerType === 'individual' ? stateData.individual : stateData.business
          const text = `Did you know the Small Claims Court limit in ${stateData.state} is ${fmt(limitVal)} for ${filerType}s? ⚖️\nCheck limits and file fees for all 50 states: https://legtools.com/tools/small-claims-court-limits`
          navigator.clipboard.writeText(text).then(() => {
               setShared(true)
               setTimeout(() => setShared(false), 2000)
          })
     }, [stateData, filerType])

     function handleSort(key) {
          if (sortKey === key) setSortAsc((a) => !a)
          else { setSortKey(key); setSortAsc(true) }
     }

     function SortIcon({ col }) {
          if (sortKey !== col) return <MdArrowUpward size={12} className="text-gray-300" />
          return sortAsc
               ? <MdArrowUpward size={12} className="text-gray-700" />
               : <MdArrowDownward size={12} className="text-gray-700" />
     }

     return (
          <div>

               {/* ── STEP 1: State selector ─────────────────────────────────────── */}
               <p className="text-xs font-medium text-gray-500 uppercase tracking-widest mb-3">
                    Step 1 — Select your state
               </p>
               <select
                    value={selectedState}
                    onChange={(e) => setSelectedState(e.target.value)}
                    className="input-field mb-6 cursor-pointer"
               >
                    <option value="">Choose a state…</option>
                    {STATES.map((s) => (
                         <option key={s.abbr} value={s.abbr}>
                              {s.state}
                         </option>
                    ))}
               </select>

               {/* ── STATE RESULT CARD ──────────────────────────────────────────── */}
               {stateData && (
                    <div className="bg-gray-50 rounded-xl p-5 mb-6 border border-gray-100">
                         <div className="flex items-start justify-between mb-4">
                              <div>
                                   <h2 className="text-base font-semibold text-gray-900">{stateData.state}</h2>
                                   <p className="text-xs text-gray-400">{stateData.court}</p>
                              </div>
                              <div className="flex items-center gap-2">
                                   {shared && (
                                        <span className="text-[10px] text-green-600 bg-green-50 px-2 py-1 rounded border border-green-100 font-medium animate-pulse">
                                             Copied!
                                        </span>
                                   )}
                                   <button
                                        onClick={handleShare}
                                        className="p-2 bg-white rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-100 transition-colors hover:text-gray-900 cursor-pointer"
                                        title="Copy shareable legal fact"
                                        aria-label="Share"
                                   >
                                        <MdShare size={15} />
                                   </button>
                                   <MdGavel size={18} className="text-gray-400" />
                              </div>
                         </div>

                         <div className="grid grid-cols-2 gap-3 mb-5">
                              <div className="bg-white rounded-lg px-4 py-3 border border-gray-100">
                                   <p className="text-[10px] text-gray-400 uppercase tracking-wide mb-1">Individual limit</p>
                                   <p className="text-lg font-semibold text-gray-900">{fmt(stateData.individual)}</p>
                              </div>
                              <div className="bg-white rounded-lg px-4 py-3 border border-gray-100">
                                   <p className="text-[10px] text-gray-400 uppercase tracking-wide mb-1">Business limit</p>
                                   <p className="text-lg font-semibold text-gray-900">{fmt(stateData.business)}</p>
                              </div>
                              <div className="bg-white rounded-lg px-4 py-3 border border-gray-100">
                                   <p className="text-[10px] text-gray-400 uppercase tracking-wide mb-1">Filing fee</p>
                                   <p className="text-xs font-semibold text-gray-800">{stateData.fee}</p>
                              </div>
                              <div className="bg-white rounded-lg px-4 py-3 border border-gray-100">
                                   <p className="text-[10px] text-gray-400 uppercase tracking-wide mb-1">Corps can file?</p>
                                   <p className="text-xs font-semibold flex items-center gap-1">
                                        {stateData.corpOk
                                             ? <><MdCheckCircle size={14} className="text-green-500" /> Yes</>
                                             : <><MdCancel size={14} className="text-red-400" /> No</>}
                                   </p>
                              </div>
                         </div>

                         {/* ── STEP 2: Claim checker ─────────────────────────────────── */}
                         <p className="text-xs font-medium text-gray-500 uppercase tracking-widest mb-2">
                              Step 2 — Check your claim amount (optional)
                         </p>

                         <div className="flex gap-2 mb-3">
                              <button
                                   onClick={() => setFilerType('individual')}
                                   className={`flex-1 text-xs py-2 rounded-lg border transition-colors cursor-pointer ${filerType === 'individual'
                                             ? 'bg-gray-900 text-white border-gray-900 font-medium'
                                             : 'bg-white text-gray-500 border-gray-200 hover:border-gray-400'
                                        }`}
                              >
                                   Individual
                              </button>
                              <button
                                   onClick={() => setFilerType('business')}
                                   className={`flex-1 text-xs py-2 rounded-lg border transition-colors cursor-pointer ${filerType === 'business'
                                             ? 'bg-gray-900 text-white border-gray-900 font-medium'
                                             : 'bg-white text-gray-500 border-gray-200 hover:border-gray-400'
                                        }`}
                              >
                                   Business
                              </button>
                         </div>

                         <div className="relative mb-3">
                              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">$</span>
                              <input
                                   type="number"
                                   placeholder="Enter your claim amount"
                                   value={claimAmount}
                                   onChange={(e) => setClaimAmount(e.target.value)}
                                   className="input-field pl-7"
                              />
                         </div>

                         {/* Claim result */}
                         {claimResult && (
                              <div className={`rounded-lg px-4 py-3 flex items-start gap-3 ${claimResult.fits
                                        ? 'bg-green-50 border border-green-100'
                                        : 'bg-red-50 border border-red-100'
                                   }`}>
                                   {claimResult.fits
                                        ? <MdCheckCircle size={18} className="text-green-500 mt-0.5 flex-shrink-0" />
                                        : <MdCancel size={18} className="text-red-400 mt-0.5 flex-shrink-0" />}
                                   <div>
                                        {claimResult.fits ? (
                                             <>
                                                  <p className="text-sm font-semibold text-green-800">Your claim qualifies</p>
                                                  <p className="text-xs text-green-600 mt-0.5">
                                                       {fmt(claimResult.amount)} is within the {fmt(claimResult.limit)} limit for {stateData.state}.
                                                  </p>
                                             </>
                                        ) : (
                                             <>
                                                  <p className="text-sm font-semibold text-red-700">Claim exceeds the limit</p>
                                                  <p className="text-xs text-red-500 mt-0.5">
                                                       Your claim of {fmt(claimResult.amount)} is {fmt(claimResult.over)} over the {fmt(claimResult.limit)} limit.
                                                       You can reduce your claim to fit the limit or file in a higher court.
                                                  </p>
                                             </>
                                        )}
                                   </div>
                              </div>
                         )}

                         {/* ── STEP 3: Simple Filing Steps & Official Links ──────────── */}
                         <div className="mt-5 border-t border-gray-200 pt-5">
                              <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-widest mb-3">
                                   Filing Guidelines ({stateData.state})
                              </p>
                              <div className="space-y-3">
                                   <div className="flex gap-3">
                                        <div className="w-5 h-5 rounded-full bg-gray-900 text-white flex items-center justify-center text-[10px] font-semibold flex-shrink-0 mt-0.5">1</div>
                                        <div>
                                             <p className="text-xs font-semibold text-gray-800">Prepare Evidence</p>
                                             <p className="text-[11px] text-gray-500 leading-relaxed">Gather receipts, contracts, photo proofs, and text exchanges to support your claim.</p>
                                        </div>
                                   </div>
                                   <div className="flex gap-3">
                                        <div className="w-5 h-5 rounded-full bg-gray-900 text-white flex items-center justify-center text-[10px] font-semibold flex-shrink-0 mt-0.5">2</div>
                                        <div>
                                             <p className="text-xs font-semibold text-gray-800">File & Pay Fee ({stateData.fee})</p>
                                             <p className="text-[11px] text-gray-500 leading-relaxed">Fill state court forms and pay the filing fee. File in the courthouse where the dispute occurred or the defendant lives.</p>
                                        </div>
                                   </div>
                                   <div className="flex gap-3">
                                        <div className="w-5 h-5 rounded-full bg-gray-900 text-white flex items-center justify-center text-[10px] font-semibold flex-shrink-0 mt-0.5">3</div>
                                        <div>
                                             <p className="text-xs font-semibold text-gray-800">Formal Service & Hearing</p>
                                             <p className="text-[11px] text-gray-500 leading-relaxed">Legally notify the defendant of the lawsuit (Service of Process) and present your case at the hearing.</p>
                                        </div>
                                   </div>
                              </div>

                              {/* Search link for official site */}
                              <a
                                   href={`https://www.google.com/search?q=${encodeURIComponent(stateData.state + ' ' + stateData.court + ' official filing website')}`}
                                   target="_blank"
                                   rel="noopener noreferrer"
                                   className="mt-4 w-full flex items-center justify-center gap-1.5 text-xs text-gray-600 bg-white border border-gray-200 hover:bg-gray-50 hover:text-gray-900 transition-colors py-2 rounded-lg font-medium cursor-pointer"
                              >
                                   Search Official {stateData.state} Court Site <MdOpenInNew size={12} />
                              </a>
                         </div>
                    </div>
               )}

               {/* ── TABLE ─────────────────────────────────────────────────────── */}
               <div className="border-t border-gray-100 pt-6">
                    <div className="flex items-center justify-between mb-3">
                         <p className="text-xs font-medium text-gray-500 uppercase tracking-widest">
                              All 50 states
                         </p>
                         <div className="relative w-44">
                              <MdSearch size={15} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
                              <input
                                   type="text"
                                   placeholder="Filter states…"
                                   value={search}
                                   onChange={(e) => setSearch(e.target.value)}
                                   className="w-full border border-gray-200 rounded-lg pl-8 pr-3 py-1.5 text-xs bg-white focus:outline-none focus:ring-1 focus:ring-gray-900"
                              />
                         </div>
                    </div>

                    <div className="overflow-x-auto rounded-xl border border-gray-100">
                         <table className="w-full text-xs">
                              <thead>
                                   <tr className="bg-gray-50 border-b border-gray-100">
                                        {[
                                             { key: 'state', label: 'State' },
                                             { key: 'individual', label: 'Individual' },
                                             { key: 'business', label: 'Business' },
                                             { key: 'fee', label: 'Filing Fee' },
                                        ].map(({ key, label }) => (
                                             <th
                                                  key={key}
                                                  onClick={() => handleSort(key)}
                                                  className="text-left px-3 py-2.5 font-medium text-gray-500 cursor-pointer hover:text-gray-800 select-none whitespace-nowrap"
                                             >
                                                  <span className="inline-flex items-center gap-1">
                                                       {label} <SortIcon col={key} />
                                                  </span>
                                             </th>
                                        ))}
                                        <th className="text-left px-3 py-2.5 font-medium text-gray-500 whitespace-nowrap">Corps?</th>
                                   </tr>
                              </thead>
                              <tbody>
                                   {tableData.map((s, i) => (
                                        <tr
                                             key={s.abbr}
                                             onClick={() => { setSelectedState(s.abbr); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
                                             className={`border-b border-gray-50 cursor-pointer transition-colors hover:bg-gray-50 ${s.abbr === selectedState ? 'bg-blue-50' : i % 2 === 0 ? 'bg-white' : 'bg-gray-50/40'
                                                  }`}
                                        >
                                             <td className="px-3 py-2.5 font-medium text-gray-800 whitespace-nowrap">
                                                  {s.state}
                                             </td>
                                             <td className="px-3 py-2.5 text-gray-700 font-medium">{fmt(s.individual)}</td>
                                             <td className="px-3 py-2.5 text-gray-500">{fmt(s.business)}</td>
                                             <td className="px-3 py-2.5 text-gray-500">{s.fee}</td>
                                             <td className="px-3 py-2.5">
                                                  {s.corpOk
                                                       ? <MdCheckCircle size={14} className="text-green-400" />
                                                       : <MdCancel size={14} className="text-red-300" />}
                                             </td>
                                        </tr>
                                   ))}
                              </tbody>
                         </table>
                    </div>

                    <p className="flex items-start gap-1.5 text-[11px] text-gray-400 mt-3 leading-relaxed">
                         <MdInfoOutline size={13} className="mt-0.5 flex-shrink-0" />
                         Limits and fees may change. Always verify with your local courthouse before filing. Not legal advice.
                    </p>
               </div>
          </div>
     )
}