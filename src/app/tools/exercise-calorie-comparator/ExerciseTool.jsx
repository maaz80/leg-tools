'use client'

import { useState, useMemo, useEffect, useRef } from 'react'
import { MdAdd, MdClose, MdInfoOutline } from 'react-icons/md'

// ─── MET DATA ────────────────────────────────────────────────────────────────
const EXERCISES = [
     // Cardio
     { id: 'walk_slow', name: 'Walking (2 mph)', met: 2.8, category: 'Cardio' },
     { id: 'walk_mod', name: 'Walking (3 mph)', met: 3.5, category: 'Cardio' },
     { id: 'walk_brisk', name: 'Brisk Walk (4 mph)', met: 5.0, category: 'Cardio' },
     { id: 'run_5mph', name: 'Running (5 mph)', met: 8.3, category: 'Cardio' },
     { id: 'run_6mph', name: 'Running (6 mph)', met: 9.8, category: 'Cardio' },
     { id: 'run_8mph', name: 'Running (8 mph)', met: 11.8, category: 'Cardio' },
     { id: 'jump_rope', name: 'Jump Rope', met: 12.3, category: 'Cardio' },
     { id: 'hiit', name: 'HIIT', met: 12.0, category: 'Cardio' },
     { id: 'cycling_mod', name: 'Cycling (moderate)', met: 8.0, category: 'Cardio' },
     { id: 'cycling_fast', name: 'Cycling (fast)', met: 10.0, category: 'Cardio' },
     { id: 'swimming', name: 'Swimming (laps)', met: 8.0, category: 'Cardio' },
     { id: 'rowing', name: 'Rowing Machine', met: 7.0, category: 'Cardio' },
     { id: 'elliptical', name: 'Elliptical', met: 5.0, category: 'Cardio' },
     { id: 'stair', name: 'Stair Climbing', met: 9.0, category: 'Cardio' },
     // Strength
     { id: 'weights_light', name: 'Weight Training (light)', met: 3.5, category: 'Strength' },
     { id: 'weights_mod', name: 'Weight Training (moderate)', met: 5.0, category: 'Strength' },
     { id: 'weights_heavy', name: 'Weight Training (heavy)', met: 6.0, category: 'Strength' },
     { id: 'crossfit', name: 'CrossFit', met: 8.5, category: 'Strength' },
     { id: 'pushups', name: 'Push-ups / Calisthenics', met: 3.8, category: 'Strength' },
     // Sports
     { id: 'basketball', name: 'Basketball', met: 8.0, category: 'Sports' },
     { id: 'soccer', name: 'Soccer', met: 10.0, category: 'Sports' },
     { id: 'tennis', name: 'Tennis (singles)', met: 8.0, category: 'Sports' },
     { id: 'golf', name: 'Golf (walking)', met: 4.3, category: 'Sports' },
     { id: 'volleyball', name: 'Volleyball', met: 4.0, category: 'Sports' },
     { id: 'boxing', name: 'Boxing (sparring)', met: 12.0, category: 'Sports' },
     // Mind-body
     { id: 'yoga', name: 'Yoga', met: 3.0, category: 'Mind-body' },
     { id: 'pilates', name: 'Pilates', met: 3.5, category: 'Mind-body' },
     { id: 'stretching', name: 'Stretching', met: 2.3, category: 'Mind-body' },
     // Daily life
     { id: 'dancing', name: 'Dancing', met: 7.8, category: 'Daily life' },
     { id: 'hiking', name: 'Hiking', met: 7.0, category: 'Daily life' },
     // Custom
     { id: 'custom_met', name: 'Custom Exercise...', met: 1.0, category: 'Custom' },
]

const CATEGORIES = ['Cardio', 'Strength', 'Sports', 'Mind-body', 'Daily life', 'Custom']

const DURATIONS = [
     { label: '15m', value: 15 },
     { label: '30m', value: 30 },
     { label: '45m', value: 45 },
     { label: '1h', value: 60 },
     { label: '90m', value: 90 },
]

const SLOT_COLORS = [
     { bg: 'bg-gray-900', text: 'text-white', bar: 'bg-gray-900', light: 'bg-gray-50 border-gray-200' },
     { bg: 'bg-gray-600', text: 'text-white', bar: 'bg-gray-500', light: 'bg-gray-50 border-gray-200' },
     { bg: 'bg-gray-300', text: 'text-gray-800', bar: 'bg-gray-300', light: 'bg-gray-50 border-gray-100' },
]

// ─── SEARCHABLE SELECT COMPONENT ─────────────────────────────────────────────
function SearchableSelect({ value, onChange, exercises, categories, customLabel }) {
     const [isOpen, setIsOpen] = useState(false)
     const [search, setSearch] = useState('')
     const containerRef = useRef(null)

     useEffect(() => {
          function handleClickOutside(event) {
               if (containerRef.current && !containerRef.current.contains(event.target)) {
                    setIsOpen(false)
               }
          }
          document.addEventListener('mousedown', handleClickOutside)
          return () => document.removeEventListener('mousedown', handleClickOutside)
     }, [])

     const currentEx = exercises.find(e => e.id === value)
     const displayName = customLabel || (currentEx ? currentEx.name : 'Select Exercise')

     const filteredExercises = exercises.filter(e => 
          e.name.toLowerCase().includes(search.toLowerCase()) ||
          e.category.toLowerCase().includes(search.toLowerCase())
     )

     return (
          <div className="relative flex-1" ref={containerRef}>
               <button
                    type="button"
                    onClick={() => { setIsOpen(!isOpen); setSearch(''); }}
                    className="w-full flex items-center justify-between px-3 py-2 border border-gray-200 rounded-lg text-xs bg-white text-left cursor-pointer select-none focus:outline-none hover:border-gray-300"
               >
                    <span className="truncate font-medium text-gray-700">
                         {displayName}
                    </span>
                    <span className="text-gray-400 text-[9px] ml-2">▼</span>
               </button>

               {isOpen && (
                    <div className="absolute z-50 mt-1 w-full max-h-60 overflow-y-auto rounded-lg border border-gray-200 bg-white shadow-lg p-1 text-xs">
                         <div className="p-1 border-b border-gray-100">
                              <input
                                   type="text"
                                   placeholder="Search exercise..."
                                   value={search}
                                   onChange={(e) => setSearch(e.target.value)}
                                   className="w-full px-2 py-1.5 text-xs border border-gray-200 rounded focus:outline-none focus:border-gray-400"
                                   autoFocus
                              />
                         </div>

                         <div className="mt-1 max-h-48 overflow-y-auto">
                              {categories.map((cat) => {
                                   const catItems = filteredExercises.filter(e => e.category === cat)
                                   if (catItems.length === 0) return null

                                   return (
                                        <div key={cat} className="mb-1">
                                             <div className="px-2 py-0.5 text-[9px] font-bold text-gray-400 uppercase bg-gray-50 tracking-wider">
                                                  {cat}
                                             </div>
                                             {catItems.map((e) => (
                                                  <button
                                                       key={e.id}
                                                       type="button"
                                                       onClick={() => {
                                                            onChange(e.id)
                                                            setIsOpen(false)
                                                       }}
                                                       className={`w-full text-left px-2 py-1.5 hover:bg-gray-100 rounded transition-colors text-xs flex justify-between items-center ${
                                                            value === e.id ? 'bg-gray-50 font-medium text-gray-950' : 'text-gray-700'
                                                       }`}
                                                  >
                                                       <span>{e.name}</span>
                                                       {e.id !== 'custom_met' && (
                                                            <span className="text-[10px] text-gray-400">MET {e.met}</span>
                                                       )}
                                                  </button>
                                             ))}
                                        </div>
                                   )
                              })}
                              {filteredExercises.length === 0 && (
                                   <div className="px-2 py-3 text-center text-xs text-gray-400 font-medium">
                                        No exercises found
                                   </div>
                              )}
                         </div>
                    </div>
               )}
          </div>
     )
}

function calcCalories(met, weightKg, durationMin) {
     if (!weightKg || isNaN(weightKg) || weightKg <= 0) return 0
     return met * weightKg * (durationMin / 60)
}

export default function ExerciseTool() {
     const [weight, setWeight] = useState('160')
     const [weightUnit, setWeightUnit] = useState('lbs')
     const [duration, setDuration] = useState('30')
     const [slots, setSlots] = useState([
          { exerciseId: 'run_5mph' },
          { exerciseId: 'cycling_mod' },
     ])
     const [weeksGoal, setWeeksGoal] = useState('')

     // URL State Synchronization
     useEffect(() => {
          const params = new URLSearchParams(window.location.search)
          const w = params.get('w')
          const u = params.get('u')
          const d = params.get('d')
          const s = params.get('s')
          const g = params.get('g')

          if (w) setWeight(w)
          if (u && (u === 'lbs' || u === 'kg')) setWeightUnit(u)
          if (d) setDuration(d)
          if (s) {
               const slotsArray = s.split(',').map((id, idx) => {
                    const slotObj = { exerciseId: id }
                    if (id === 'custom_met') {
                         const cn = params.get(`cn${idx}`)
                         const cm = params.get(`cm${idx}`)
                         if (cn) slotObj.customName = cn
                         if (cm) slotObj.customMet = cm
                    }
                    return slotObj
               })
               setSlots(slotsArray)
          }
          if (g) setWeeksGoal(g)
     }, [])

     useEffect(() => {
          if (typeof window === 'undefined') return
          const params = new URLSearchParams()
          params.set('w', weight.toString())
          params.set('u', weightUnit)
          params.set('d', duration.toString())
          params.set('s', slots.map(s => s.exerciseId).join(','))
          if (weeksGoal) params.set('g', weeksGoal)

          slots.forEach((s, idx) => {
               if (s.exerciseId === 'custom_met') {
                    if (s.customName) params.set(`cn${idx}`, s.customName)
                    if (s.customMet) params.set(`cm${idx}`, s.customMet.toString())
               }
          })

          const newUrl = `${window.location.pathname}?${params.toString()}`
          window.history.replaceState(null, '', newUrl)
     }, [weight, weightUnit, duration, slots, weeksGoal])

     // Convert unit and numeric value when toggled
     const handleUnitChange = (newUnit) => {
          if (newUnit === weightUnit) return
          setWeightUnit(newUnit)
          const wNum = parseFloat(weight)
          if (isNaN(wNum)) return
          if (newUnit === 'kg') {
               setWeight(Math.round(wNum / 2.20462).toString())
          } else {
               setWeight(Math.round(wNum * 2.20462).toString())
          }
     }

     // Weight in kg for direct calculation
     const weightKg = useMemo(() => {
          const wNum = parseFloat(weight)
          if (isNaN(wNum) || wNum <= 0) return 0
          return weightUnit === 'kg' ? wNum : wNum * 0.45359237
     }, [weight, weightUnit])

     // Duration in minutes as number
     const durationMin = useMemo(() => {
          const dNum = parseFloat(duration)
          return isNaN(dNum) || dNum <= 0 ? 0 : dNum
     }, [duration])

     // Calorie results
     const results = useMemo(() =>
          slots.map((s) => {
               if (s.exerciseId === 'custom_met') {
                    const customMetVal = parseFloat(s.customMet) || 1.0
                    const cal = calcCalories(customMetVal, weightKg, durationMin)
                    return {
                         id: 'custom_met',
                         name: s.customName || 'Custom Exercise',
                         met: customMetVal,
                         category: 'Custom',
                         calories: Math.round(cal),
                         isCustom: true
                    }
               }
               const ex = EXERCISES.find((e) => e.id === s.exerciseId)
               if (!ex) return null
               const cal = calcCalories(ex.met, weightKg, durationMin)
               return { ...ex, calories: Math.round(cal) }
          }),
          [slots, weightKg, durationMin]
     )

     const maxCal = useMemo(() =>
          Math.max(...results.map((r) => r?.calories ?? 0), 1),
          [results]
     )

     function addSlot() {
          if (slots.length >= 3) return
          setSlots([...slots, { exerciseId: 'yoga' }])
     }

     function removeSlot(i) {
          setSlots(slots.filter((_, idx) => idx !== i))
     }

     function updateSlot(i, exerciseId) {
          setSlots(slots.map((s, idx) => idx === i ? { exerciseId } : s))
     }

     function updateSlotCustom(i, key, val) {
          setSlots(slots.map((s, idx) => idx === i ? { ...s, [key]: val } : s))
     }

     // Pound to lose target
     const poundsTarget = parseFloat(weeksGoal)
     const calPerWeekNeeded = !isNaN(poundsTarget) && poundsTarget > 0
          ? poundsTarget * 3500
          : null

     return (
          <div>

               {/* ── Inputs row ───────────────────────────────────────────────── */}
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div>
                         <label className="block text-xs font-medium text-gray-500 mb-1.5">
                              Body weight
                         </label>
                         <div className="flex gap-2">
                              <input
                                   type="number"
                                   min="50"
                                   max="500"
                                   value={weight}
                                   onChange={(e) => {
                                        let val = e.target.value
                                        if (val.length > 1 && val.startsWith('0') && !val.startsWith('0.')) {
                                             val = val.replace(/^0+/, '')
                                        }
                                        setWeight(val)
                                   }}
                                   className="input-field"
                              />
                              <div className="flex border border-gray-200 rounded-lg overflow-hidden text-xs flex-shrink-0">
                                   {['lbs', 'kg'].map((u) => (
                                        <button
                                             key={u}
                                             onClick={() => handleUnitChange(u)}
                                             className={`px-3 py-2 transition-colors ${weightUnit === u
                                                       ? 'bg-gray-900 text-white'
                                                       : 'bg-white text-gray-500 hover:bg-gray-50'
                                                  }`}
                                        >
                                             {u}
                                        </button>
                                   ))}
                              </div>
                         </div>
                    </div>

                    <div>
                         <label className="block text-xs font-medium text-gray-500 mb-1.5">
                              Duration (minutes)
                         </label>
                         <div className="flex gap-2 items-center flex-wrap">
                              <input
                                   type="number"
                                   min="1"
                                   max="1440"
                                   value={duration}
                                   onChange={(e) => {
                                        let val = e.target.value
                                        if (val.length > 1 && val.startsWith('0') && !val.startsWith('0.')) {
                                             val = val.replace(/^0+/, '')
                                        }
                                        setDuration(val)
                                   }}
                                   className="input-field w-20"
                              />
                              <div className="flex gap-1 flex-wrap">
                                   {DURATIONS.map((d) => (
                                        <button
                                             key={d.value}
                                             onClick={() => setDuration(d.value.toString())}
                                             className={`text-xs px-2.5 py-1.5 rounded-lg border transition-colors ${Number(duration) === d.value
                                                       ? 'bg-gray-955 text-white border-gray-955'
                                                       : 'bg-white text-gray-500 border-gray-200 hover:border-gray-400'
                                                  }`}
                                        >
                                             {d.label}
                                        </button>
                                   ))}
                              </div>
                         </div>
                    </div>
               </div>

               {/* ── Exercise slots ───────────────────────────────────────────── */}
               <div className="space-y-3 mb-6">
                    {slots.map((slot, i) => {
                         const result = results[i]
                         const color = SLOT_COLORS[i]
                         const barPct = result ? Math.round((result.calories / maxCal) * 100) : 0

                         return (
                              <div key={i} className={`border rounded-xl p-4 ${color.light}`}>
                                   <div className="flex items-center gap-3 mb-3">
                                        {/* Slot number badge */}
                                        <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0 ${color.bg} ${color.text}`}>
                                             {i + 1}
                                        </span>

                                        {/* Exercise search select */}
                                        <SearchableSelect
                                             value={slot.exerciseId}
                                             onChange={(exerciseId) => updateSlot(i, exerciseId)}
                                             exercises={EXERCISES}
                                             categories={CATEGORIES}
                                             customLabel={slot.exerciseId === 'custom_met' && slot.customName ? slot.customName : null}
                                        />

                                        {/* Remove button */}
                                        {slots.length > 1 && (
                                             <button
                                                  onClick={() => removeSlot(i)}
                                                  className="p-1.5 text-gray-400 hover:text-gray-700 transition-colors"
                                                  title="Remove"
                                             >
                                                  <MdClose size={16} />
                                             </button>
                                        )}
                                   </div>

                                   {/* Custom Exercise details editing */}
                                   {slot.exerciseId === 'custom_met' && (
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4 p-3 bg-white rounded-lg border border-gray-200">
                                             <div>
                                                  <label className="block text-[10px] font-semibold text-gray-500 mb-1">
                                                       Activity Name
                                                  </label>
                                                  <input
                                                       type="text"
                                                       placeholder="e.g. Boxing, Gardening"
                                                       value={slot.customName || ''}
                                                       onChange={(e) => updateSlotCustom(i, 'customName', e.target.value)}
                                                       className="w-full px-2.5 py-1.5 text-xs border border-gray-200 rounded focus:outline-none focus:border-gray-400"
                                                  />
                                             </div>
                                             <div>
                                                  <label className="block text-[10px] font-semibold text-gray-500 mb-1 flex items-center gap-1">
                                                       MET Value 
                                                       <a href="https://compendiumofphysicalactivities.org/" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-gray-600" title="Look up MET value online">❓</a>
                                                  </label>
                                                  <input
                                                       type="number"
                                                       step="0.1"
                                                       min="0.5"
                                                       max="25"
                                                       placeholder="e.g. 6.0"
                                                       value={slot.customMet || ''}
                                                       onChange={(e) => updateSlotCustom(i, 'customMet', e.target.value)}
                                                       className="w-full px-2.5 py-1.5 text-xs border border-gray-200 rounded focus:outline-none focus:border-gray-400"
                                                  />
                                             </div>
                                        </div>
                                   )}

                                   {/* Result + bar */}
                                   {result && (
                                        <div>
                                             <div className="flex items-end justify-between mb-1.5">
                                                  <span className="text-2xl font-semibold text-gray-900 tabular-nums">
                                                       {result.calories.toLocaleString()}
                                                  </span>
                                                  <span className="text-xs text-gray-400 mb-1">calories burned</span>
                                             </div>
                                             <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                                                  <div
                                                       className={`h-2 rounded-full transition-all duration-500 ${color.bar}`}
                                                       style={{ width: `${barPct}%` }}
                                                  />
                                             </div>
                                             <div className="flex justify-between items-center text-[11px] text-gray-450 mt-1">
                                                  <p>
                                                       MET {result.met} &nbsp;·&nbsp; {result.category}
                                                       &nbsp;·&nbsp; {Math.round(result.calories / (duration / 60))} cal/hr
                                                  </p>
                                             </div>

                                             {/* Food equivalents */}
                                             {result.calories > 0 && (
                                                  <div className="mt-2.5 pt-2 border-t border-dashed border-gray-200 flex items-center gap-1.5 text-[11px] text-gray-500">
                                                       <span className="font-semibold text-gray-700">Equivalents:</span>
                                                       <span className="flex gap-2.5 flex-wrap">
                                                            <span>🍕 {Math.max(0.1, result.calories / 285).toFixed(1)} slice</span>
                                                            <span>🥤 {Math.max(0.1, result.calories / 140).toFixed(1)} soda</span>
                                                            <span>🍩 {Math.max(0.1, result.calories / 190).toFixed(1)} donut</span>
                                                       </span>
                                                  </div>
                                             )}
                                        </div>
                                   )}
                              </div>
                         )
                    })}
               </div>

               {/* Add slot button */}
               {slots.length < 3 && (
                    <button
                         onClick={addSlot}
                         className="w-full flex items-center justify-center gap-2 border border-dashed border-gray-300 rounded-xl py-3 text-sm text-gray-500 hover:border-gray-500 hover:text-gray-700 transition-colors mb-6"
                    >
                         <MdAdd size={18} /> Add exercise to compare
                    </button>
               )}

               {/* ── Winner callout ───────────────────────────────────────────── */}
               {results.length > 1 && results.every(Boolean) && (
                    <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 mb-6">
                         {(() => {
                              const winner = results.reduce((a, b) => a.calories > b.calories ? a : b)
                              const loser = results.reduce((a, b) => a.calories < b.calories ? a : b)
                              const diff = winner.calories - loser.calories
                              return (
                                   <p className="text-sm text-gray-700 text-center">
                                        <span className="font-semibold">{winner.name}</span> burns the most —{' '}
                                        <span className="font-semibold">{diff} more calories</span> than{' '}
                                        {loser.name} in {duration} min.
                                   </p>
                              )
                         })()}
                    </div>
               )}

               {/* ── Weight loss projection ───────────────────────────────────── */}
               <div className="border-t border-gray-100 pt-5">
                    <p className="text-xs font-medium text-gray-500 uppercase tracking-widest mb-3">
                         Weight loss projection (optional)
                    </p>
                    <div className="flex gap-3 items-center mb-2">
                         <input
                              type="number"
                              min="0.5"
                              max="5"
                              step="0.5"
                              placeholder="e.g. 1"
                              value={weeksGoal}
                              onChange={(e) => setWeeksGoal(e.target.value)}
                              className="input-field w-28"
                         />
                         <span className="text-sm text-gray-500">lbs to lose per week</span>
                    </div>

                    {calPerWeekNeeded && results[0] && (
                         <div className="space-y-2 mt-3">
                              {results.filter(Boolean).map((r, i) => {
                                   const sessionsPerWeek = r.calories > 0 ? Math.ceil(calPerWeekNeeded / r.calories) : 0
                                   const color = SLOT_COLORS[i]
                                   return (
                                        <div key={r.id} className="flex items-center justify-between bg-gray-50 rounded-lg px-4 py-3">
                                             <div className="flex items-center gap-2">
                                                  <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-semibold ${color.bg} ${color.text}`}>
                                                       {i + 1}
                                                  </span>
                                                  <span className="text-xs text-gray-700">{r.name}</span>
                                             </div>
                                             <span className="text-xs font-semibold text-gray-900">
                                                  {sessionsPerWeek}x / week
                                             </span>
                                        </div>
                                   )
                              })}
                              <p className="text-[11px] text-gray-400 mt-1">
                                   Based on 3,500 calories = 1 lb of fat. Combine with diet for best results.
                              </p>
                         </div>
                    )}
               </div>

               <p className="flex items-start gap-1.5 text-[11px] text-gray-400 mt-4 leading-relaxed">
                    <MdInfoOutline size={13} className="mt-0.5 flex-shrink-0" />
                    MET values from American College of Sports Medicine compendium. Results are estimates — actual burn varies by age, fitness level, and intensity.
               </p>
          </div>
     )
}