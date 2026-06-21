'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { MdPlayArrow, MdPause, MdRefresh, MdShare, MdPeople, MdAttachMoney } from 'react-icons/md'

function formatCost(val) {
     return val.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

export default function MeetingCostTool() {
     const [attendees, setAttendees] = useState(6)
     const [hourlyRate, setHourlyRate] = useState(75)
     const [running, setRunning] = useState(false)
     const [elapsed, setElapsed] = useState(0)   // seconds
     const [shared, setShared] = useState(false)
     const intervalRef = useRef(null)

     const costPerSecond = (attendees * hourlyRate) / 3600
     const totalCost = elapsed * costPerSecond
     const annualCost = totalCost * 52

     // Timer
     useEffect(() => {
          if (running) {
               intervalRef.current = setInterval(() => {
                    setElapsed((s) => s + 1)
               }, 1000)
          } else {
               clearInterval(intervalRef.current)
          }
          return () => clearInterval(intervalRef.current)
     }, [running])

     const handleReset = useCallback(() => {
          setRunning(false)
          setElapsed(0)
          setShared(false)
     }, [])

     const handleShare = useCallback(() => {
          const text = `Just tracked a ${formatTime(elapsed)} meeting with ${attendees} people — it cost ${formatCost(totalCost)} 😬\nCalculate yours: legtools.com/tools/meeting-cost-calculator`
          navigator.clipboard.writeText(text).then(() => {
               setShared(true)
               setTimeout(() => setShared(false), 2500)
          })
     }, [elapsed, attendees, totalCost])

     return (
          <div>
               {/* Inputs */}
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                    <div>
                         <label className="block text-xs font-medium text-gray-600 mb-1.5">
                              <span className="inline-flex items-center gap-1"><MdPeople size={14} /> Attendees</span>
                         </label>
                         <div className="flex items-center gap-3">
                              <input
                                   type="range"
                                   min="1"
                                   max="50"
                                   value={attendees}
                                   onChange={(e) => setAttendees(Number(e.target.value))}
                                   className="flex-1 accent-gray-900"
                              />
                              <span className="text-sm font-semibold text-gray-900 w-6 text-right">{attendees}</span>
                         </div>
                    </div>

                    <div>
                         <label className="block text-xs font-medium text-gray-600 mb-1.5">
                              <span className="inline-flex items-center gap-1"><MdAttachMoney size={14} /> Avg hourly salary</span>
                         </label>
                         <div className="flex items-center gap-3">
                              <input
                                   type="range"
                                   min="15"
                                   max="500"
                                   step="5"
                                   value={hourlyRate}
                                   onChange={(e) => setHourlyRate(Number(e.target.value))}
                                   className="flex-1 accent-gray-900"
                              />
                              <span className="text-sm font-semibold text-gray-900 w-14 text-right">${hourlyRate}/hr</span>
                         </div>
                    </div>
               </div>

               {/* Cost display */}
               <div className="bg-gray-50 rounded-xl px-6 py-8 text-center mb-6">
                    <p className="text-xs font-medium text-gray-400 uppercase tracking-widest mb-1">
                         {running ? 'Meeting cost so far' : elapsed > 0 ? 'Final cost' : 'Cost per minute'}
                    </p>
                    <p className="text-4xl font-semibold text-gray-900 tabular-nums tracking-tight">
                         {elapsed === 0 && !running
                              ? formatCost(costPerSecond * 60)
                              : formatCost(totalCost)}
                    </p>
                    {elapsed > 0 && (
                         <p className="text-xs text-gray-400 mt-2">
                              Duration: {formatTime(elapsed)} &nbsp;·&nbsp; {formatCost(costPerSecond)}/sec
                         </p>
                    )}
               </div>

               {/* Controls */}
               <div className="flex items-center gap-3">
                    <button
                         onClick={() => setRunning((r) => !r)}
                         className="flex-1 flex items-center justify-center gap-2 btn-primary py-3"
                    >
                         {running
                              ? <><MdPause size={18} /> Pause</>
                              : <><MdPlayArrow size={18} /> {elapsed === 0 ? 'Start Timer' : 'Resume'}</>}
                    </button>

                    <button
                         onClick={handleReset}
                         className="p-3 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 transition-colors"
                         title="Reset"
                    >
                         <MdRefresh size={20} />
                    </button>

                    {elapsed > 0 && (
                         <button
                              onClick={handleShare}
                              className="p-3 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 transition-colors"
                              title="Copy shareable text"
                         >
                              <MdShare size={20} />
                         </button>
                    )}
               </div>

               {shared && (
                    <p className="text-xs text-center text-gray-400 mt-3">Copied to clipboard ✓</p>
               )}

               {/* Weekly stat */}
               {elapsed > 0 && (
                    <div className="mt-5 border-t border-gray-100 pt-5">
                         <p className="text-xs text-gray-400 text-center">
                              If this meeting happens weekly →{' '}
                              <span className="font-semibold text-gray-700">{formatCost(annualCost)}/year</span>
                         </p>
                    </div>
               )}
          </div>
     )
}

function formatTime(seconds) {
     const m = Math.floor(seconds / 60).toString().padStart(2, '0')
     const s = (seconds % 60).toString().padStart(2, '0')
     return `${m}:${s}`
}