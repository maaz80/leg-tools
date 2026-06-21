'use client'

import { useState, useMemo } from 'react'
import { MdInfoOutline, MdAdd, MdDelete, MdSchool, MdCheckCircle } from 'react-icons/md'

function fmt(n) {
     return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 })
}

export default function StudentLoanTool() {
     const [loans, setLoans] = useState([
          { id: 1, name: 'Stafford Loan A', balance: 15000, rate: 4.8, minPayment: 160 },
          { id: 2, name: 'Direct Loan B', balance: 25000, rate: 6.2, minPayment: 290 },
          { id: 3, name: 'Private Loan C', balance: 10000, rate: 8.5, minPayment: 130 }
     ])

     const [extraPayment, setExtraPayment] = useState(250)

     // Add a new loan entry
     const addLoan = () => {
          if (loans.length >= 6) return
          const newId = loans.length > 0 ? Math.max(...loans.map(l => l.id)) + 1 : 1
          setLoans([
               ...loans,
               { id: newId, name: `Student Loan ${newId}`, balance: 10000, rate: 5.5, minPayment: 120 }
          ])
     }

     // Remove a loan entry
     const removeLoan = (id) => {
          setLoans(loans.filter(l => l.id !== id))
     }

     // Update a specific field of a loan
     const updateLoan = (id, field, value) => {
          setLoans(loans.map(l => {
               if (l.id === id) {
                    let parsedVal = value
                    if (field === 'balance' || field === 'rate' || field === 'minPayment') {
                         parsedVal = Number(value) || 0
                    }
                    return { ...l, [field]: parsedVal }
               }
               return l
          }))
     }

     // Payoff Simulation Algorithm
     const simulation = useMemo(() => {
          const runSim = (strategy, extraPay) => {
               // Clone loans list
               let activeLoans = loans.map(l => ({
                    ...l,
                    remainingBalance: Number(l.balance) || 0,
                    rate: Number(l.rate) || 0,
                    minPayment: Number(l.minPayment) || 0
               })).filter(l => l.remainingBalance > 0)

               if (activeLoans.length === 0) {
                    return { months: 0, totalInterest: 0, timeline: [] }
               }

               let month = 0
               let totalInterestPaid = 0
               const timeline = []
               
               // Get absolute total minimum payment needed
               const totalMinRequired = activeLoans.reduce((sum, l) => sum + l.minPayment, 0)

               while (activeLoans.length > 0 && month < 360) {
                    month++
                    
                    // 1. Accrue Interest
                    let monthlyInterestAccrued = 0
                    activeLoans.forEach(loan => {
                         const interest = loan.remainingBalance * ((loan.rate / 100) / 12)
                         loan.remainingBalance += interest
                         monthlyInterestAccrued += interest
                    })
                    totalInterestPaid += monthlyInterestAccrued

                    // 2. Determine Payments allocation
                    let totalAllocatedCash = totalMinRequired + extraPay
                    let paymentsThisMonth = {}

                    // First, pay minimum payments to all active loans
                    activeLoans.forEach(loan => {
                         const minToPay = Math.min(loan.remainingBalance, loan.minPayment)
                         paymentsThisMonth[loan.id] = minToPay
                         totalAllocatedCash -= minToPay
                    })

                    // Sort active loans based on selected strategy for the remaining extra rollover cash
                    let sortedLoans = [...activeLoans]
                    if (strategy === 'avalanche') {
                         // Avalanche: Highest interest rate first
                         sortedLoans.sort((a, b) => b.rate - a.rate || b.remainingBalance - a.remainingBalance)
                    } else if (strategy === 'snowball') {
                         // Snowball: Smallest remaining balance first
                         sortedLoans.sort((a, b) => a.remainingBalance - b.remainingBalance || b.rate - a.rate)
                    } else {
                         // Standard/No Extra: We don't apply extra payments at all in standard, just minimums
                         totalAllocatedCash = 0 
                    }

                    // Apply the remaining extra cash to the target loan(s)
                    if (totalAllocatedCash > 0) {
                         for (let loan of sortedLoans) {
                              const currentBalance = loan.remainingBalance - paymentsThisMonth[loan.id]
                              const extraToApply = Math.min(currentBalance, totalAllocatedCash)
                              paymentsThisMonth[loan.id] += extraToApply
                              totalAllocatedCash -= extraToApply
                              if (totalAllocatedCash <= 0) break
                         }
                    }

                    // Apply payments to actual balances and filter out completed loans
                    activeLoans.forEach(loan => {
                         loan.remainingBalance = Math.max(0, loan.remainingBalance - (paymentsThisMonth[loan.id] || 0))
                    })

                    activeLoans = activeLoans.filter(l => l.remainingBalance > 0)
                    
                    const totalRemainingBalance = activeLoans.reduce((sum, l) => sum + l.remainingBalance, 0)
                    timeline.push({
                         month,
                         balance: totalRemainingBalance
                    })
               }

               return {
                    months: month,
                    totalInterest: totalInterestPaid,
                    timeline
               }
          }

          const extra = Number(extraPayment) || 0
          const standard = runSim('standard', 0)
          const snowball = runSim('snowball', extra)
          const avalanche = runSim('avalanche', extra)

          return {
               standard,
               snowball,
               avalanche
          }
     }, [loans, extraPayment])

     const totalStartingDebt = useMemo(() => {
          return loans.reduce((sum, l) => sum + (Number(l.balance) || 0), 0)
     }, [loans])

     const isInvalidMinPayments = useMemo(() => {
          const totalMin = loans.reduce((sum, l) => sum + (Number(l.minPayment) || 0), 0)
          // Minimum payments must cover at least the monthly interest
          const monthlyInterest = loans.reduce((sum, l) => sum + ((Number(l.balance) || 0) * (Number(l.rate) / 100 / 12)), 0)
          return totalMin < monthlyInterest
     }, [loans])

     return (
          <div className="space-y-6">

               {/* SoFi Refinance Affiliate Promotion Banner */}
               <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 animate-fade-in">
                    <div>
                         <span className="text-[10px] font-bold text-blue-800 uppercase bg-blue-100 px-2 py-0.5 rounded-full">Refinance Savings</span>
                         <p className="text-sm font-bold text-blue-900 mt-1">Lower your monthly interest with SoFi</p>
                         <p className="text-xs text-blue-700 leading-relaxed max-w-md">
                              Secure private interest rates as low as 5.2% and save thousands. Federal loan benefits (like PSLF) will be lost if you refinance.
                         </p>
                    </div>
                    <a 
                         href="https://www.sofi.com/refinance-student-loans/" 
                         target="_blank" 
                         rel="noopener noreferrer"
                         className="bg-blue-900 text-white hover:bg-blue-800 text-xs font-semibold px-4 py-2 rounded-lg whitespace-nowrap transition-colors"
                    >
                         Get My Rate &rarr;
                    </a>
               </div>

               {/* Loan Inputs Section */}
               <div className="bg-white border border-gray-100 rounded-xl p-5">
                    <div className="flex items-center justify-between mb-4">
                         <h3 className="text-xs font-bold text-gray-800 uppercase tracking-wider flex items-center gap-1.5">
                              <MdSchool size={16} /> Manage Student Loans ({loans.length})
                         </h3>
                         <button
                              onClick={addLoan}
                              disabled={loans.length >= 6}
                              className="text-xs font-semibold bg-gray-100 hover:bg-gray-200 text-gray-800 px-2.5 py-1.5 rounded-lg flex items-center gap-1 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                         >
                              <MdAdd size={14} /> Add Loan
                         </button>
                    </div>

                    <div className="space-y-3">
                         {loans.map((loan, idx) => (
                              <div key={loan.id} className="grid grid-cols-1 sm:grid-cols-12 gap-3 p-3 bg-gray-50/50 rounded-lg border border-gray-100 items-end">
                                   <div className="sm:col-span-4">
                                        <label className="block text-[10px] font-semibold text-gray-500 mb-1">Loan Name</label>
                                        <input
                                             type="text"
                                             value={loan.name}
                                             onChange={(e) => updateLoan(loan.id, 'name', e.target.value)}
                                             className="input-field py-1.5 px-2.5 text-xs bg-white"
                                        />
                                   </div>
                                   <div className="sm:col-span-3">
                                        <label className="block text-[10px] font-semibold text-gray-500 mb-1">Balance ($)</label>
                                        <input
                                             type="number"
                                             value={loan.balance}
                                             onChange={(e) => updateLoan(loan.id, 'balance', e.target.value)}
                                             className="input-field py-1.5 px-2.5 text-xs bg-white"
                                        />
                                   </div>
                                   <div className="sm:col-span-2">
                                        <label className="block text-[10px] font-semibold text-gray-500 mb-1">Interest Rate (%)</label>
                                        <input
                                             type="number"
                                             step="0.1"
                                             value={loan.rate}
                                             onChange={(e) => updateLoan(loan.id, 'rate', e.target.value)}
                                             className="input-field py-1.5 px-2.5 text-xs bg-white"
                                        />
                                   </div>
                                   <div className="sm:col-span-2">
                                        <label className="block text-[10px] font-semibold text-gray-500 mb-1">Min Payment ($)</label>
                                        <input
                                             type="number"
                                             value={loan.minPayment}
                                             onChange={(e) => updateLoan(loan.id, 'minPayment', e.target.value)}
                                             className="input-field py-1.5 px-2.5 text-xs bg-white"
                                        />
                                   </div>
                                   <div className="sm:col-span-1 flex justify-center">
                                        <button
                                             onClick={() => removeLoan(loan.id)}
                                             className="text-red-500 hover:text-red-700 hover:bg-red-50 p-1.5 rounded-lg transition-colors cursor-pointer"
                                             title="Delete Loan"
                                        >
                                             <MdDelete size={16} />
                                        </button>
                                   </div>
                              </div>
                         ))}
                    </div>

                    {isInvalidMinPayments && (
                         <div className="mt-3 text-[11px] text-amber-700 flex items-start gap-1.5 bg-amber-50 p-3 rounded-lg border border-amber-100">
                              <MdInfoOutline size={14} className="flex-shrink-0 mt-0.5" />
                              <span>Warning: Your minimum payments are too low to cover the monthly interest. Balance will grow instead of shrink. Increase minimum payments.</span>
                         </div>
                    )}
               </div>

               {/* Extra Payment Slider */}
               <div className="bg-white border border-gray-100 rounded-xl p-5 grid grid-cols-1 sm:grid-cols-3 gap-6 items-center">
                    <div className="sm:col-span-2">
                         <label className="block text-xs font-semibold text-gray-700 mb-1">
                              Monthly Extra Debt Payment: <strong>{fmt(extraPayment)} / mo</strong>
                         </label>
                         <p className="text-[11px] text-gray-400 mb-3 leading-relaxed">
                              This amount is paid on top of your minimum payments. It is rolled over to pay down principle balances early.
                         </p>
                         <input
                              type="range"
                              min="0"
                              max="1500"
                              step="25"
                              value={extraPayment}
                              onChange={(e) => setExtraPayment(Number(e.target.value))}
                              className="w-full accent-gray-900 cursor-pointer h-1.5 bg-gray-200 rounded-lg"
                         />
                    </div>
                    <div className="bg-gray-50 border border-gray-100 p-4 rounded-xl text-center">
                         <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Starting Debt</span>
                         <p className="text-3xl font-bold text-gray-900 mt-1">{fmt(totalStartingDebt)}</p>
                    </div>
               </div>

               {/* Simulation Results Comparison */}
               <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

                    {/* Standard Method (Minimums Only) */}
                    <div className="bg-white border border-gray-100 rounded-xl p-5 relative overflow-hidden flex flex-col justify-between">
                         <div>
                              <span className="text-[10px] font-bold uppercase text-gray-400 tracking-wide">Minimum Payments</span>
                              <h4 className="text-lg font-bold text-gray-900 mt-1">Standard Payoff</h4>
                              <p className="text-xs text-gray-500 mt-1 leading-relaxed">No extra payments made. Just minimum bills.</p>
                         </div>
                         <div className="border-t border-gray-50 pt-4 mt-4 space-y-2 font-medium">
                              <div className="flex justify-between text-xs text-gray-600">
                                   <span>Time to Payoff:</span>
                                   <span className="text-gray-900 font-semibold">
                                        {simulation.standard.months >= 360 ? '30+ Years' : `${Math.floor(simulation.standard.months / 12)} yrs ${simulation.standard.months % 12} mos`}
                                   </span>
                              </div>
                              <div className="flex justify-between text-xs text-gray-600">
                                   <span>Total Interest:</span>
                                   <span className="text-red-500">{fmt(simulation.standard.totalInterest)}</span>
                              </div>
                         </div>
                    </div>

                    {/* Debt Snowball */}
                    <div className="bg-white border border-gray-100 rounded-xl p-5 relative overflow-hidden flex flex-col justify-between">
                         <div>
                              <span className="text-[10px] font-bold uppercase text-gray-400 tracking-wide">Smallest Debt First</span>
                              <h4 className="text-lg font-bold text-gray-900 mt-1">Debt Snowball</h4>
                              <p className="text-xs text-gray-500 mt-1 leading-relaxed">Extra cash goes to lowest balance for psychological wins.</p>
                         </div>
                         <div className="border-t border-gray-50 pt-4 mt-4 space-y-2 font-medium">
                              <div className="flex justify-between text-xs text-gray-600">
                                   <span>Time to Payoff:</span>
                                   <span className="text-gray-900 font-semibold">
                                        {`${Math.floor(simulation.snowball.months / 12)} yrs ${simulation.snowball.months % 12} mos`}
                                   </span>
                              </div>
                              <div className="flex justify-between text-xs text-gray-600">
                                   <span>Total Interest:</span>
                                   <span className="text-gray-900">{fmt(simulation.snowball.totalInterest)}</span>
                              </div>
                              <div className="flex justify-between text-xs text-emerald-600 border-t border-gray-50 pt-2 font-bold">
                                   <span>Interest Saved:</span>
                                   <span>{fmt(Math.max(0, simulation.standard.totalInterest - simulation.snowball.totalInterest))}</span>
                              </div>
                         </div>
                    </div>

                    {/* Debt Avalanche (Recommended) */}
                    <div className="bg-gray-900 text-white rounded-xl p-5 relative overflow-hidden flex flex-col justify-between">
                         <div className="absolute top-0 right-0 bg-emerald-600 text-white text-[9px] font-bold uppercase tracking-wider py-1 px-3 rounded-bl-lg">
                              Fastest / Best Math
                         </div>
                         <div>
                              <span className="text-[10px] font-bold uppercase text-gray-400 tracking-wide">Highest Interest First</span>
                              <h4 className="text-lg font-bold text-white mt-1">Debt Avalanche</h4>
                              <p className="text-xs text-gray-300 mt-1 leading-relaxed">Extra cash goes to highest interest rates for maximum math savings.</p>
                         </div>
                         <div className="border-t border-gray-800 pt-4 mt-4 space-y-2 font-medium">
                              <div className="flex justify-between text-xs text-gray-300">
                                   <span>Time to Payoff:</span>
                                   <span className="text-white font-semibold">
                                        {`${Math.floor(simulation.avalanche.months / 12)} yrs ${simulation.avalanche.months % 12} mos`}
                                   </span>
                              </div>
                              <div className="flex justify-between text-xs text-gray-300">
                                   <span>Total Interest:</span>
                                   <span className="text-white">{fmt(simulation.avalanche.totalInterest)}</span>
                              </div>
                              <div className="flex justify-between text-xs text-emerald-400 border-t border-gray-800 pt-2 font-bold">
                                   <span>Interest Saved:</span>
                                   <span>{fmt(Math.max(0, simulation.standard.totalInterest - simulation.avalanche.totalInterest))}</span>
                              </div>
                         </div>
                    </div>
               </div>

               {/* Avalanche Success Card callout */}
               {simulation.standard.months > simulation.avalanche.months && (
                    <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-xl flex items-start gap-2.5 text-xs text-emerald-800 font-medium">
                         <MdCheckCircle size={18} className="text-emerald-600 mt-0.5 flex-shrink-0" />
                         <div>
                              <p className="font-bold text-emerald-900">Avalanche Strategy Plan</p>
                              <p className="mt-0.5">
                                   By using the Avalanche method and paying an extra <strong>{fmt(extraPayment)}/mo</strong>, you pay off your loans <strong>{Math.floor((simulation.standard.months - simulation.avalanche.months) / 12)} years and {(simulation.standard.months - simulation.avalanche.months) % 12} months</strong> faster, saving a total of <strong>{fmt(simulation.standard.totalInterest - simulation.avalanche.totalInterest)}</strong> in interest fees!
                              </p>
                         </div>
                    </div>
               )}
          </div>
     )
}
