'use client'

import { useState, useMemo, useCallback } from 'react'
import {
     MdElectricBolt,
     MdInfoOutline,
     MdExpandMore,
     MdExpandLess,
     MdDelete,
} from 'react-icons/md'

// ─── STATE RATES (EIA 2025 residential avg ¢/kWh) ──────────────────────────
const STATE_RATES = {
     AL: 10.65, AK: 22.54, AZ: 12.43, AR: 9.99, CA: 25.08, CO: 12.28,
     CT: 24.75, DC: 13.70, DE: 12.90, FL: 12.16, GA: 11.28, HI: 38.42,
     IA: 10.44, ID: 9.58, IL: 12.53, IN: 12.02, KS: 11.43, KY: 10.15,
     LA: 9.58, MA: 22.59, MD: 13.94, ME: 18.24, MI: 17.01, MN: 13.41,
     MO: 10.55, MS: 11.22, MT: 10.97, NC: 11.55, ND: 9.89, NE: 10.20,
     NH: 20.28, NJ: 16.20, NM: 13.09, NV: 11.60, NY: 19.40, OH: 12.87,
     OK: 9.41, OR: 11.14, PA: 14.38, RI: 21.32, SC: 12.50, SD: 10.67,
     TN: 10.88, TX: 11.35, UT: 10.12, VA: 12.37, VT: 18.68, WA: 10.12,
     WI: 14.31, WV: 10.89, WY: 9.37,
}

const STATE_NAMES = {
     AL: 'Alabama', AK: 'Alaska', AZ: 'Arizona', AR: 'Arkansas', CA: 'California',
     CO: 'Colorado', CT: 'Connecticut', DC: 'Washington D.C.', DE: 'Delaware',
     FL: 'Florida', GA: 'Georgia', HI: 'Hawaii', IA: 'Iowa', ID: 'Idaho',
     IL: 'Illinois', IN: 'Indiana', KS: 'Kansas', KY: 'Kentucky', LA: 'Louisiana',
     MA: 'Massachusetts', MD: 'Maryland', ME: 'Maine', MI: 'Michigan', MN: 'Minnesota',
     MO: 'Missouri', MS: 'Mississippi', MT: 'Montana', NC: 'North Carolina',
     ND: 'North Dakota', NE: 'Nebraska', NH: 'New Hampshire', NJ: 'New Jersey',
     NM: 'New Mexico', NV: 'Nevada', NY: 'New York', OH: 'Ohio', OK: 'Oklahoma',
     OR: 'Oregon', PA: 'Pennsylvania', RI: 'Rhode Island', SC: 'South Carolina',
     SD: 'South Dakota', TN: 'Tennessee', TX: 'Texas', UT: 'Utah', VA: 'Virginia',
     VT: 'Vermont', WA: 'Washington', WI: 'Wisconsin', WV: 'West Virginia', WY: 'Wyoming',
}

// ─── APPLIANCES DATA ────────────────────────────────────────────────────────
const APPLIANCE_GROUPS = [
     {
          group: 'Heating & Cooling',
          items: [
               { id: 'central_ac', name: 'Central AC', watts: 3500, defaultHours: 8 },
               { id: 'window_ac', name: 'Window AC', watts: 1440, defaultHours: 6 },
               { id: 'space_heater', name: 'Space Heater', watts: 1500, defaultHours: 4 },
               { id: 'ceiling_fan', name: 'Ceiling Fan', watts: 75, defaultHours: 8 },
               { id: 'heat_pump', name: 'Heat Pump', watts: 3000, defaultHours: 6 },
          ],
     },
     {
          group: 'Kitchen',
          items: [
               { id: 'refrigerator', name: 'Refrigerator', watts: 150, defaultHours: 24 },
               { id: 'electric_oven', name: 'Electric Oven/Range', watts: 3000, defaultHours: 1 },
               { id: 'microwave', name: 'Microwave', watts: 1000, defaultHours: 0.5 },
               { id: 'dishwasher', name: 'Dishwasher', watts: 1800, defaultHours: 1 },
               { id: 'coffee_maker', name: 'Coffee Maker', watts: 800, defaultHours: 0.5 },
          ],
     },
     {
          group: 'Laundry',
          items: [
               { id: 'washer', name: 'Washing Machine', watts: 500, defaultHours: 1 },
               { id: 'dryer_elec', name: 'Electric Dryer', watts: 5000, defaultHours: 1 },
          ],
     },
     {
          group: 'Water Heating',
          items: [
               { id: 'water_heater', name: 'Electric Water Heater', watts: 4500, defaultHours: 3 },
          ],
     },
     {
          group: 'Entertainment & Office',
          items: [
               { id: 'tv_led', name: 'LED TV (55")', watts: 100, defaultHours: 5 },
               { id: 'desktop_pc', name: 'Desktop PC', watts: 200, defaultHours: 4 },
               { id: 'laptop', name: 'Laptop', watts: 50, defaultHours: 6 },
               { id: 'gaming_console', name: 'Gaming Console', watts: 150, defaultHours: 3 },
          ],
     },
     {
          group: 'Lighting & Other',
          items: [
               { id: 'led_bulb', name: 'LED Bulb', watts: 10, defaultHours: 6 },
               { id: 'phone_charger', name: 'Phone Charger', watts: 10, defaultHours: 3 },
               { id: 'wifi_router', name: 'WiFi Router', watts: 15, defaultHours: 24 },
               { id: 'ev_charger', name: 'EV Charger (L2)', watts: 7200, defaultHours: 2 },
          ],
     },
]

const ALL_ITEMS = APPLIANCE_GROUPS.flatMap((g) => g.items)

function calcMonthlyCost(watts, qty, hoursPerDay, ratePerKwh) {
     return (watts * qty * hoursPerDay * 30) / 1000 * ratePerKwh
}

function fmt(n) {
     return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

// ─── COMPONENT ───────────────────────────────────────────────────────────────
export default function ElectricityTool() {
     const [state, setState] = useState('TX')
     const [customRate, setCustomRate] = useState('')
     const [checked, setChecked] = useState(() => {
          // Default checked: common appliances
          return Object.fromEntries(
               ALL_ITEMS.map((a) => [a.id, ['central_ac', 'refrigerator', 'water_heater', 'washer', 'dryer_elec', 'tv_led', 'led_bulb', 'wifi_router'].includes(a.id)])
          )
     })
     const [hours, setHours] = useState(() =>
          Object.fromEntries(ALL_ITEMS.map((a) => [a.id, a.defaultHours]))
     )
     const [watts, setWatts] = useState(() =>
          Object.fromEntries(ALL_ITEMS.map((a) => [a.id, a.watts]))
     )
     const [qtys, setQtys] = useState(() =>
          Object.fromEntries(ALL_ITEMS.map((a) => [a.id, a.id === 'led_bulb' ? 10 : 1]))
     )
     const [openGroups, setOpenGroups] = useState(() =>
          Object.fromEntries(APPLIANCE_GROUPS.map((g) => [g.group, true]))
     )

     // Custom user-added devices state
     const [customDevices, setCustomDevices] = useState([])

     const rate = useMemo(() => {
          const custom = parseFloat(customRate)
          if (!isNaN(custom) && custom > 0) return custom / 100
          return (STATE_RATES[state] ?? 12) / 100
     }, [state, customRate])

     // Predefined appliance costs calculation
     const applianceCosts = useMemo(() =>
          Object.fromEntries(
               ALL_ITEMS.map((a) => {
                    const w = watts[a.id] ?? a.watts
                    const q = qtys[a.id] ?? 1
                    const h = hours[a.id] ?? a.defaultHours
                    const cost = checked[a.id] ? calcMonthlyCost(w, q, h, rate) : 0
                    return [a.id, cost]
               })
          ),
          [checked, hours, watts, qtys, rate]
     )

     // Custom device costs calculation
     const customCosts = useMemo(() =>
          Object.fromEntries(
               customDevices.map((c) => [
                    c.id,
                    c.checked ? calcMonthlyCost(c.watts, c.qty, c.hours, rate) : 0,
               ])
          ),
          [customDevices, rate]
     )

     // Total Monthly sum of predefined and custom costs
     const totalMonthly = useMemo(() => {
          const predefinedTotal = Object.values(applianceCosts).reduce((s, v) => s + v, 0)
          const customTotal = Object.values(customCosts).reduce((s, v) => s + v, 0)
          return predefinedTotal + customTotal
     }, [applianceCosts, customCosts])

     // Top 3 energy hogs including both custom & predefined
     const topHogs = useMemo(() => {
          const predefinedList = ALL_ITEMS
               .filter((a) => checked[a.id])
               .map((a) => ({
                    id: a.id,
                    name: a.name,
                    cost: applianceCosts[a.id]
               }))

          const customList = customDevices
               .filter((c) => c.checked)
               .map((c) => ({
                    id: c.id,
                    name: c.name || 'Custom Device',
                    cost: customCosts[c.id]
               }))

          return [...predefinedList, ...customList]
               .sort((a, b) => b.cost - a.cost)
               .slice(0, 3)
     }, [checked, applianceCosts, customDevices, customCosts])

     const toggleCheck = useCallback((id) => {
          setChecked((prev) => ({ ...prev, [id]: !prev[id] }))
     }, [])

     const setHour = useCallback((id, val) => {
          const n = Math.max(0, Math.min(24, parseFloat(val) || 0))
          setHours((prev) => ({ ...prev, [id]: n }))
     }, [])

     const setWatt = useCallback((id, val) => {
          const n = Math.max(1, parseInt(val) || 0)
          setWatts((prev) => ({ ...prev, [id]: n }))
     }, [])

     const setQty = useCallback((id, val) => {
          const n = Math.max(1, parseInt(val) || 0)
          setQtys((prev) => ({ ...prev, [id]: n }))
     }, [])

     const toggleGroup = useCallback((group) => {
          setOpenGroups((prev) => ({ ...prev, [group]: !prev[group] }))
     }, [])

     // Custom Devices Handlers
     const addCustomDevice = useCallback(() => {
          setCustomDevices((prev) => [
               ...prev,
               {
                    id: 'custom_' + Date.now(),
                    name: '',
                    watts: 1000,
                    qty: 1,
                    hours: 2,
                    checked: true,
               }
          ])
     }, [])

     const updateCustomDevice = useCallback((id, key, val) => {
          setCustomDevices((prev) =>
               prev.map((item) => {
                    if (item.id === id) {
                         let updatedVal = val
                         if (key === 'watts' || key === 'qty') {
                              updatedVal = Math.max(1, parseInt(val) || 0)
                         } else if (key === 'hours') {
                              updatedVal = Math.max(0, Math.min(24, parseFloat(val) || 0))
                         }
                         return { ...item, [key]: updatedVal }
                    }
                    return item
               })
          )
     }, [])

     const removeCustomDevice = useCallback((id) => {
          setCustomDevices((prev) => prev.filter((item) => item.id !== id))
     }, [])

     return (
          <div>

               {/* ── State + Rate row ─────────────────────────────────────────── */}
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                    <div>
                         <label className="block text-xs font-medium text-gray-500 mb-1.5">Your state</label>
                         <select
                              value={state}
                              onChange={(e) => { setState(e.target.value); setCustomRate('') }}
                              className="input-field"
                         >
                              {Object.entries(STATE_NAMES).sort((a, b) => a[1].localeCompare(b[1])).map(([abbr, name]) => (
                                   <option key={abbr} value={abbr}>{name}</option>
                              ))}
                         </select>
                    </div>
                    <div>
                         <label className="block text-xs font-medium text-gray-500 mb-1.5">
                              Rate (¢/kWh) — auto-filled, override if you know yours
                         </label>
                         <input
                              type="number"
                              step="0.1"
                              placeholder={`${STATE_RATES[state] ?? 12} ¢/kWh (${STATE_NAMES[state]})`}
                              value={customRate}
                              onChange={(e) => setCustomRate(e.target.value)}
                              className="input-field"
                         />
                    </div>
               </div>

               {/* ── Total cost banner ────────────────────────────────────────── */}
               <div className="bg-gray-50 rounded-xl px-6 py-5 text-center mb-6 border border-gray-100">
                    <div className="flex items-center justify-center gap-2 mb-1">
                         <MdElectricBolt size={16} className="text-gray-400" />
                         <p className="text-xs font-medium text-gray-400 uppercase tracking-widest">
                              Estimated monthly bill
                         </p>
                    </div>
                    <p className="text-4xl font-semibold text-gray-900 mb-1">{fmt(totalMonthly)}</p>
                    <p className="text-xs text-gray-400">
                         {fmt(totalMonthly * 12)}/year &nbsp;·&nbsp; at {(rate * 100).toFixed(2)}¢/kWh
                    </p>

                    {/* Top hogs */}
                    {topHogs.length > 0 && (
                         <div className="mt-4 pt-4 border-t border-gray-200 flex justify-center gap-6">
                              {topHogs.map((a) => (
                                   <div key={a.id} className="text-center">
                                        <p className="text-[7px] md:text-[11px] text-gray-400 uppercase tracking-wide">#{topHogs.indexOf(a) + 1} energy hog</p>
                                        <p className="text-[7px] md:text-[11px] font-medium text-gray-700 mt-0.5 max-w-[100px] truncate">{a.name || 'Custom'}</p>
                                        <p className="text-[7px] md:text-[11px] text-gray-500">{fmt(a.cost)}/mo</p>
                                   </div>
                              ))}
                         </div>
                    )}
               </div>

               {/* ── Appliance groups ─────────────────────────────────────────── */}
               <div className="space-y-2">
                    {APPLIANCE_GROUPS.map((g) => (
                         <div key={g.group} className="border border-gray-100 rounded-xl overflow-hidden bg-white">

                              {/* Group header */}
                              <button
                                   onClick={() => toggleGroup(g.group)}
                                   className="w-full flex items-center justify-between px-4 py-3 bg-gray-50 hover:bg-gray-100 transition-colors"
                              >
                                   <span className="text-xs font-semibold text-gray-700 uppercase tracking-wide">
                                        {g.group}
                                   </span>
                                   <div className="flex items-center gap-3">
                                        <span className="text-xs text-gray-400">
                                             {fmt(
                                                  g.items.reduce((s, a) => s + (applianceCosts[a.id] ?? 0), 0)
                                             )}/mo
                                        </span>
                                        {openGroups[g.group]
                                             ? <MdExpandLess size={18} className="text-gray-400" />
                                             : <MdExpandMore size={18} className="text-gray-400" />}
                                   </div>
                              </button>

                              {/* Appliance rows */}
                              {openGroups[g.group] && (
                                   <div className="divide-y divide-gray-50">
                                        {g.items.map((a) => (
                                             <div
                                                  key={a.id}
                                                  className={`p-4 transition-colors ${checked[a.id] ? 'bg-white' : 'bg-gray-50/50 opacity-60'}`}
                                             >
                                                  {/* Row 1: Checkbox, Name, and Monthly Cost */}
                                                  <div className="flex items-center gap-3">
                                                       <input
                                                            type="checkbox"
                                                            id={a.id}
                                                            checked={checked[a.id]}
                                                            onChange={() => toggleCheck(a.id)}
                                                            className="w-4 h-4 accent-gray-900 cursor-pointer flex-shrink-0"
                                                       />

                                                       <label htmlFor={a.id} className="flex-1 cursor-pointer min-w-0">
                                                            <p className="text-sm text-gray-800 font-medium">{a.name}</p>
                                                            <p className="text-[11px] text-gray-400">
                                                                 {checked[a.id]
                                                                      ? `${watts[a.id]}W · ${qtys[a.id]} unit${qtys[a.id] > 1 ? 's' : ''}`
                                                                      : `${a.watts}W`
                                                                 }
                                                            </p>
                                                       </label>

                                                       {/* Monthly cost */}
                                                       <div className="text-right flex-shrink-0 w-16">
                                                            <p className="text-xs font-semibold text-gray-900">
                                                                 {checked[a.id] ? fmt(applianceCosts[a.id]) : '—'}
                                                            </p>
                                                            <p className="text-[10px] text-gray-400">/ mo</p>
                                                       </div>
                                                  </div>

                                                  {/* Row 2: Custom fields (Watt, Qty, Hours) - shown only when checked */}
                                                  {checked[a.id] && (
                                                       <div className="grid grid-cols-3 gap-3 mt-3 pl-7">
                                                            <div>
                                                                 <label htmlFor={`watts-${a.id}`} className="block text-[10px] font-medium text-gray-400 mb-1">Watts</label>
                                                                 <input
                                                                      id={`watts-${a.id}`}
                                                                      type="number"
                                                                      min="1"
                                                                      value={watts[a.id]}
                                                                      onChange={(e) => setWatt(a.id, e.target.value)}
                                                                      className="w-full border border-gray-200 rounded-lg px-2 py-1 text-xs text-center bg-white text-gray-800 focus:outline-none focus:ring-1 focus:ring-gray-900"
                                                                 />
                                                            </div>
                                                            <div>
                                                                 <label htmlFor={`qty-${a.id}`} className="block text-[10px] font-medium text-gray-400 mb-1">Quantity</label>
                                                                 <input
                                                                      id={`qty-${a.id}`}
                                                                      type="number"
                                                                      min="1"
                                                                      value={qtys[a.id]}
                                                                      onChange={(e) => setQty(a.id, e.target.value)}
                                                                      className="w-full border border-gray-200 rounded-lg px-2 py-1 text-xs text-center bg-white text-gray-800 focus:outline-none focus:ring-1 focus:ring-gray-900"
                                                                 />
                                                            </div>
                                                            <div>
                                                                 <label htmlFor={`hours-${a.id}`} className="block text-[10px] font-medium text-gray-400 mb-1">Daily Hours</label>
                                                                 <input
                                                                      id={`hours-${a.id}`}
                                                                      type="number"
                                                                      min="0"
                                                                      max="24"
                                                                      step="0.5"
                                                                      value={hours[a.id]}
                                                                      onChange={(e) => setHour(a.id, e.target.value)}
                                                                      className="w-full border border-gray-200 rounded-lg px-2 py-1 text-xs text-center bg-white text-gray-800 focus:outline-none focus:ring-1 focus:ring-gray-900"
                                                                 />
                                                            </div>
                                                       </div>
                                                  )}
                                             </div>
                                        ))}
                                   </div>
                              )}
                         </div>
                    ))}

                    {/* ── Custom Devices Group ────────────────────────────────────── */}
                    <div className="border border-gray-100 rounded-xl overflow-hidden bg-white mt-4">
                         <div className="flex items-center justify-between px-4 py-3 bg-gray-50 border-b border-gray-100">
                              <span className="text-xs font-semibold text-gray-700 uppercase tracking-wide">
                                   Custom Devices
                              </span>
                              <button
                                   onClick={addCustomDevice}
                                   className="text-xs font-semibold text-gray-900 bg-white border border-gray-200 px-3 py-1 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                              >
                                   + Add Device
                              </button>
                         </div>

                         {customDevices.length === 0 ? (
                              <div className="p-6 text-center text-xs text-gray-400">
                                   No custom devices added. Click "+ Add Device" to include items not in the list.
                              </div>
                         ) : (
                              <div className="divide-y divide-gray-50">
                                   {customDevices.map((c) => (
                                        <div key={c.id} className="p-4 transition-colors">
                                             {/* Row 1: Checkbox, Name Input, Delete, Cost */}
                                             <div className="flex items-center gap-3">
                                                  <input
                                                       type="checkbox"
                                                       checked={c.checked}
                                                       onChange={() => updateCustomDevice(c.id, 'checked', !c.checked)}
                                                       className="w-4 h-4 accent-gray-900 cursor-pointer flex-shrink-0"
                                                  />
                                                  <input
                                                       type="text"
                                                       value={c.name}
                                                       onChange={(e) => updateCustomDevice(c.id, 'name', e.target.value)}
                                                       placeholder="Device name (e.g. Electric Car)"
                                                       className="flex-1 text-sm font-medium text-gray-800 bg-transparent border-b border-transparent hover:border-gray-200 focus:border-gray-900 focus:outline-none py-0.5 min-w-0"
                                                  />

                                                  {/* Cost & Delete */}
                                                  <div className="flex items-center gap-3 flex-shrink-0 text-right">
                                                       <div>
                                                            <p className="text-xs font-semibold text-gray-900">
                                                                 {c.checked ? fmt(customCosts[c.id]) : '—'}
                                                            </p>
                                                            <p className="text-[10px] text-gray-400">/ mo</p>
                                                       </div>
                                                       <button
                                                            onClick={() => removeCustomDevice(c.id)}
                                                            className="p-1.5 text-gray-400 hover:text-red-500 rounded-md hover:bg-gray-50 transition-colors cursor-pointer"
                                                            title="Delete device"
                                                       >
                                                            <MdDelete size={16} />
                                                       </button>
                                                  </div>
                                             </div>

                                             {/* Row 2: Watts, Qty, Hours/day (only if checked) */}
                                             {c.checked && (
                                                  <div className="grid grid-cols-3 gap-3 mt-3 pl-7">
                                                       <div>
                                                            <label htmlFor={`custom-watts-${c.id}`} className="block text-[10px] font-medium text-gray-400 mb-1">Watts</label>
                                                            <input
                                                                 id={`custom-watts-${c.id}`}
                                                                 type="number"
                                                                 min="1"
                                                                 value={c.watts}
                                                                 onChange={(e) => updateCustomDevice(c.id, 'watts', e.target.value)}
                                                                 className="w-full border border-gray-200 rounded-lg px-2 py-1 text-xs text-center bg-white text-gray-800 focus:outline-none focus:ring-1 focus:ring-gray-900"
                                                            />
                                                       </div>
                                                       <div>
                                                            <label htmlFor={`custom-qty-${c.id}`} className="block text-[10px] font-medium text-gray-400 mb-1">Quantity</label>
                                                            <input
                                                                 id={`custom-qty-${c.id}`}
                                                                 type="number"
                                                                 min="1"
                                                                 value={c.qty}
                                                                 onChange={(e) => updateCustomDevice(c.id, 'qty', e.target.value)}
                                                                 className="w-full border border-gray-200 rounded-lg px-2 py-1 text-xs text-center bg-white text-gray-800 focus:outline-none focus:ring-1 focus:ring-gray-900"
                                                            />
                                                       </div>
                                                       <div>
                                                            <label htmlFor={`custom-hours-${c.id}`} className="block text-[10px] font-medium text-gray-400 mb-1">Daily Hours</label>
                                                            <input
                                                                 id={`custom-hours-${c.id}`}
                                                                 type="number"
                                                                 min="0"
                                                                 max="24"
                                                                 step="0.5"
                                                                 value={c.hours}
                                                                 onChange={(e) => updateCustomDevice(c.id, 'hours', e.target.value)}
                                                                 className="w-full border border-gray-200 rounded-lg px-2 py-1 text-xs text-center bg-white text-gray-800 focus:outline-none focus:ring-1 focus:ring-gray-900"
                                                            />
                                                       </div>
                                                  </div>
                                             )}
                                        </div>
                                   ))}
                              </div>
                         )}
                    </div>
               </div>

               <p className="flex items-start gap-1.5 text-[11px] text-gray-400 mt-4 leading-relaxed">
                    <MdInfoOutline size={13} className="mt-0.5 flex-shrink-0" />
                    Estimates use EIA 2025 residential average rates. Actual bills include fixed charges, delivery fees, and taxes which vary by utility.
               </p>
          </div>
     )
}