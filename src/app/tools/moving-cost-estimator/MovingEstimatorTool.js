'use client'

import { useState, useMemo } from 'react'
import { MdInfoOutline, MdLocalShipping, MdPeople, MdInbox, MdCalendarToday } from 'react-icons/md'
import CustomSelect from '@/components/CustomSelect'

// 25 Major US City Coordinates for client-side distance calculations
const CITY_COORDS = {
     NYC: { name: 'New York, NY', lat: 40.7128, lon: -74.0060 },
     LA: { name: 'Los Angeles, CA', lat: 34.0522, lon: -118.2437 },
     CHI: { name: 'Chicago, IL', lat: 41.8781, lon: -87.6298 },
     HOU: { name: 'Houston, TX', lat: 29.7604, lon: -95.3698 },
     PHX: { name: 'Phoenix, AZ', lat: 33.4484, lon: -112.0740 },
     PHI: { name: 'Philadelphia, PA', lat: 39.9526, lon: -75.1652 },
     SA: { name: 'San Antonio, TX', lat: 29.4241, lon: -98.4936 },
     SD: { name: 'San Diego, CA', lat: 32.7157, lon: -117.1611 },
     DAL: { name: 'Dallas, TX', lat: 32.7767, lon: -96.7970 },
     SJ: { name: 'San Jose, CA', lat: 37.3382, lon: -121.8863 },
     AUS: { name: 'Austin, TX', lat: 30.2672, lon: -97.7431 },
     SF: { name: 'San Francisco, CA', lat: 37.7749, lon: -122.4194 },
     CLT: { name: 'Charlotte, NC', lat: 35.2271, lon: -80.8431 },
     SEA: { name: 'Seattle, WA', lat: 47.6062, lon: -122.3321 },
     DEN: { name: 'Denver, CO', lat: 39.7392, lon: -104.9903 },
     WDC: { name: 'Washington, DC', lat: 38.9072, lon: -77.0369 },
     BOS: { name: 'Boston, MA', lat: 42.3601, lon: -71.0589 },
     MIA: { name: 'Miami, FL', lat: 25.7617, lon: -80.1918 },
     ATL: { name: 'Atlanta, GA', lat: 33.7490, lon: -84.3880 },
     NSH: { name: 'Nashville, TN', lat: 36.1627, lon: -86.7816 },
     DET: { name: 'Detroit, MI', lat: 42.3314, lon: -83.0458 },
     MIN: { name: 'Minneapolis, MN', lat: 44.9778, lon: -93.2650 },
     LV: { name: 'Las Vegas, NV', lat: 36.1716, lon: -115.1398 },
     POR: { name: 'Portland, OR', lat: 45.5152, lon: -122.6784 },
     TPA: { name: 'Tampa, FL', lat: 27.9506, lon: -82.4572 }
}

const SORTED_CITIES = Object.entries(CITY_COORDS)
     .sort((a, b) => a[1].name.localeCompare(b[1].name))

const CITY_OPTIONS = SORTED_CITIES.map(([code, city]) => ({
     value: code,
     label: city.name
}))

const HOME_SIZE_OPTIONS = [
     { value: 'studio', label: 'Studio Apartment' },
     { value: '1bed', label: '1 Bedroom Home / Apt' },
     { value: '2bed', label: '2 Bedroom Home / Apt' },
     { value: '3bed', label: '3 Bedroom Single House' },
     { value: '4bed', label: '4+ Bedroom Large House' }
]

const PACKING_OPTIONS = [
     { value: 'self', label: 'Self Pack (We pack everything)' },
     { value: 'fragile', label: 'Fragile Only (Movers pack breakables)' },
     { value: 'full', label: 'Full Service (Movers pack everything)' }
]

const SEASON_OPTIONS = [
     { value: 'standard', label: 'Standard Season (Spring/Fall)' },
     { value: 'peak', label: 'Peak Season (May - August) +25%' },
     { value: 'offpeak', label: 'Off-Peak Season (November - February) -15%' }
]

function calculateDistance(lat1, lon1, lat2, lon2) {
     const R = 3958.8 // Radius of Earth in miles
     const dLat = (lat2 - lat1) * Math.PI / 180
     const dLon = (lon2 - lon1) * Math.PI / 180
     const a =
          Math.sin(dLat / 2) * Math.sin(dLat / 2) +
          Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
          Math.sin(dLon / 2) * Math.sin(dLon / 2)
     const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
     return R * c * 1.15 // Multiply by 1.15 to convert straight line distance to road mileage
}

function fmt(n) {
     return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 })
}

export default function MovingEstimatorTool() {
     const [startCity, setStartCity] = useState('NYC')
     const [endCity, setEndCity] = useState('MIA')
     const [homeSize, setHomeSize] = useState('2bed')
     const [packingType, setPackingType] = useState('self')
     const [moveSeason, setMoveSeason] = useState('standard')

     const result = useMemo(() => {
          const c1 = CITY_COORDS[startCity]
          const c2 = CITY_COORDS[endCity]
          if (!c1 || !c2) return null

          const isLocal = startCity === endCity
          const distance = isLocal ? 20 : calculateDistance(c1.lat, c1.lon, c2.lat, c2.lon)

          // 1. Truck & Mileage Base Calculations
          let baseTruckFee = 0
          let mileageRate = 0
          let packingSuppliesCost = 0
          let baseLaborHours = 0
          let moversNeeded = 2

          switch (homeSize) {
               case 'studio':
                    baseTruckFee = 150
                    mileageRate = 0.85
                    packingSuppliesCost = 75
                    baseLaborHours = 4
                    moversNeeded = 2
                    break
               case '1bed':
                    baseTruckFee = 250
                    mileageRate = 1.10
                    packingSuppliesCost = 120
                    baseLaborHours = 6
                    moversNeeded = 2
                    break
               case '2bed':
                    baseTruckFee = 450
                    mileageRate = 1.35
                    packingSuppliesCost = 210
                    baseLaborHours = 8
                    moversNeeded = 3
                    break
               case '3bed':
                    baseTruckFee = 750
                    mileageRate = 1.65
                    packingSuppliesCost = 320
                    baseLaborHours = 12
                    moversNeeded = 4
                    break
               case '4bed':
                    baseTruckFee = 1100
                    mileageRate = 2.10
                    packingSuppliesCost = 450
                    baseLaborHours = 16
                    moversNeeded = 5
                    break
               default:
                    baseTruckFee = 450
                    mileageRate = 1.35
                    packingSuppliesCost = 210
                    baseLaborHours = 8
                    moversNeeded = 3
          }

          // 2. Labor Calculations
          const hourlyLaborRate = 50 // $50/hour/mover
          let totalLaborCost = 0

          if (isLocal) {
               // Local is hourly
               totalLaborCost = baseLaborHours * moversNeeded * hourlyLaborRate
          } else {
               // Long distance is flat loading/unloading rate plus travel time
               const loadingRate = baseLaborHours * moversNeeded * hourlyLaborRate * 0.90
               const travelLaborCost = (distance / 50) * 1.5 * moversNeeded * 12 // travel hours flat rate
               totalLaborCost = loadingRate + travelLaborCost
          }

          // 3. Packing Service Calculations
          let packingServiceCost = 0
          if (packingType === 'fragile') {
               packingServiceCost = packingSuppliesCost * 0.60 + (baseLaborHours * 0.30 * moversNeeded * hourlyLaborRate)
          } else if (packingType === 'full') {
               packingServiceCost = packingSuppliesCost * 1.5 + (baseLaborHours * 0.80 * moversNeeded * hourlyLaborRate)
          }

          // 4. Transportation Truck Cost (Fuel included at $0.35/mile)
          const truckCost = baseTruckFee + (mileageRate * distance) + (distance * 0.35)

          // 5. Seasonal Adjustments
          let seasonalMultiplier = 1.0
          if (moveSeason === 'peak') seasonalMultiplier = 1.25
          if (moveSeason === 'offpeak') seasonalMultiplier = 0.85

          // Summing totals
          const rawTotal = (truckCost + totalLaborCost + packingSuppliesCost + packingServiceCost) * seasonalMultiplier
          const insuranceAndTaxes = rawTotal * 0.08
          const proMovingTotal = rawTotal + insuranceAndTaxes

          // DIY Estimator comparison (Rent Truck + Packing Supplies + Fuel + Food/Beer for friends)
          const diyTruckCost = 39.95 * (distance > 100 ? Math.ceil(distance / 350) + 1 : 1) + (distance * 0.79)
          const diyFuel = distance * 0.25
          const diyTotal = diyTruckCost + diyFuel + packingSuppliesCost + 150 // $150 food/beer helper bonus

          return {
               distance,
               isLocal,
               proMovingTotal,
               diyTotal,
               breakdown: {
                    labor: totalLaborCost * seasonalMultiplier,
                    truck: truckCost * seasonalMultiplier,
                    packing: (packingSuppliesCost + packingServiceCost) * seasonalMultiplier,
                    fees: insuranceAndTaxes
               },
               movers: moversNeeded,
               hours: baseLaborHours
          }
     }, [startCity, endCity, homeSize, packingType, moveSeason])

     return (
          <div className="space-y-6">

               {/* U-Haul / PODS Affiliate promo banner */}
               <div className="bg-gradient-to-r from-red-50 to-orange-50 border border-red-100 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 animate-fade-in">
                    <div>
                         <span className="text-[10px] font-bold text-red-800 uppercase bg-red-100 px-2 py-0.5 rounded-full font-bold">DIY Savings</span>
                         <p className="text-sm font-bold text-red-900 mt-1">Rent a moving truck with U-Haul</p>
                         <p className="text-xs text-red-700 leading-relaxed max-w-md">
                              Prefer a DIY move? Rent a U-Haul truck starting at just $19.95/day plus mileage to save up to 70% compared to professional services.
                         </p>
                    </div>
                    <a 
                         href="https://www.uhaul.com/" 
                         target="_blank" 
                         rel="noopener noreferrer"
                         className="bg-red-600 text-white hover:bg-red-500 text-xs font-semibold px-4 py-2 rounded-lg whitespace-nowrap transition-colors"
                    >
                         Get U-Haul Quote &rarr;
                    </a>
               </div>

               {/* Form parameters */}
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                         <label className="block text-xs font-medium text-gray-500 mb-1.5">Start Location (Origin)</label>
                         <CustomSelect
                              value={startCity}
                              onChange={setStartCity}
                              options={CITY_OPTIONS}
                              className="input-field text-xs sm:text-sm py-2 sm:py-2.5 bg-white border border-gray-200 rounded-lg"
                         />
                    </div>

                    <div>
                         <label className="block text-xs font-medium text-gray-500 mb-1.5">Destination (End Location)</label>
                         <CustomSelect
                              value={endCity}
                              onChange={setEndCity}
                              options={CITY_OPTIONS}
                              className="input-field text-xs sm:text-sm py-2 sm:py-2.5 bg-white border border-gray-200 rounded-lg"
                         />
                    </div>

                    <div>
                         <label className="block text-xs font-medium text-gray-500 mb-1.5">Home / Apartment Size</label>
                         <CustomSelect
                              value={homeSize}
                              onChange={setHomeSize}
                              options={HOME_SIZE_OPTIONS}
                              className="input-field text-xs sm:text-sm py-2 sm:py-2.5 bg-white border border-gray-200 rounded-lg"
                         />
                    </div>

                    <div>
                         <label className="block text-xs font-medium text-gray-500 mb-1.5">Packing Service Type</label>
                         <CustomSelect
                              value={packingType}
                              onChange={setPackingType}
                              options={PACKING_OPTIONS}
                              className="input-field text-xs sm:text-sm py-2 sm:py-2.5 bg-white border border-gray-200 rounded-lg"
                         />
                    </div>

                    <div className="sm:col-span-2">
                         <label className="block text-xs font-medium text-gray-500 mb-1.5">Move Season / Time of Year</label>
                         <CustomSelect
                              value={moveSeason}
                              onChange={setMoveSeason}
                              options={SEASON_OPTIONS}
                              className="input-field text-xs sm:text-sm py-2 sm:py-2.5 bg-white border border-gray-200 rounded-lg"
                         />
                    </div>
               </div>

               {/* Result Summary */}
               {result && (
                    <div className="space-y-6 animate-fade-in">
                         {/* Comparison Box */}
                         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              <div className="bg-gray-900 text-white rounded-xl p-5 text-center flex flex-col justify-between items-center space-y-2">
                                   <div>
                                        <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Professional Movers</span>
                                        <h3 className="text-3xl font-extrabold mt-1">{fmt(result.proMovingTotal)}</h3>
                                        <p className="text-xs text-gray-300 mt-1 max-w-[200px]">Full loading, transport, and unloading service.</p>
                                   </div>
                                   <div className="flex gap-4 border-t border-gray-800 pt-3.5 w-full justify-center text-xs text-gray-400 font-semibold">
                                        <span>👥 {result.movers} Movers</span>
                                        <span>⏱️ {result.hours} Hours Est.</span>
                                   </div>
                              </div>

                              <div className="bg-white border border-gray-200 rounded-xl p-5 text-center flex flex-col justify-between items-center space-y-2">
                                   <div>
                                        <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Do-It-Yourself Cost</span>
                                        <h3 className="text-3xl font-extrabold text-gray-900 mt-1">{fmt(result.diyTotal)}</h3>
                                        <p className="text-xs text-gray-500 mt-1 max-w-[200px]">Truck rental + fuel + packing supplies.</p>
                                   </div>
                                   <div className="text-xs text-emerald-600 font-bold border-t border-gray-100 pt-3.5 w-full">
                                        Save {fmt(Math.max(0, result.proMovingTotal - result.diyTotal))} by self-moving!
                                   </div>
                              </div>
                         </div>

                         {/* Price Breakdown */}
                         <div className="bg-gray-50 border border-gray-100 rounded-xl p-5">
                              <h4 className="text-xs font-bold text-gray-800 mb-4 uppercase tracking-wider flex items-center gap-1.5">
                                   <MdLocalShipping size={16} /> Professional Moving Pricing Breakdown ({Math.round(result.distance)} miles)
                              </h4>
                              <div className="space-y-2.5 font-medium text-xs">
                                   <div className="flex justify-between py-1 border-b border-gray-200/40 text-gray-700">
                                        <span className="flex items-center gap-1"><MdPeople size={14} className="text-gray-400" /> Crew Labor Fee</span>
                                        <span>{fmt(result.breakdown.labor)}</span>
                                   </div>
                                   <div className="flex justify-between py-1 border-b border-gray-200/40 text-gray-700">
                                        <span className="flex items-center gap-1"><MdLocalShipping size={14} className="text-gray-400" /> Truck Rental & Fuel Mileage</span>
                                        <span>{fmt(result.breakdown.truck)}</span>
                                   </div>
                                   <div className="flex justify-between py-1 border-b border-gray-200/40 text-gray-700">
                                        <span className="flex items-center gap-1"><MdInbox size={14} className="text-gray-400" /> Packing Boxes & Materials</span>
                                        <span>{fmt(result.breakdown.packing)}</span>
                                   </div>
                                   <div className="flex justify-between py-1 border-b border-gray-200/40 text-gray-700">
                                        <span className="flex items-center gap-1"><MdCalendarToday size={14} className="text-gray-400" /> Insurance & Taxes</span>
                                        <span>{fmt(result.breakdown.fees)}</span>
                                   </div>
                                   <div className="flex justify-between pt-3 text-sm font-extrabold text-gray-900">
                                        <span>Estimated Total</span>
                                        <span>{fmt(result.proMovingTotal)}</span>
                                   </div>
                              </div>
                         </div>
                    </div>
               )}
          </div>
     )
}
