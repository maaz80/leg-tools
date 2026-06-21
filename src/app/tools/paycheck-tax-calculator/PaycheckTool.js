'use client'

import { useState, useMemo } from 'react'
import { MdInfoOutline } from 'react-icons/md'
import CustomSelect from '@/components/CustomSelect'

// ─── 2025 DATA ───────────────────────────────────────────────────────────────

// Federal brackets 2025 [threshold, rate] — Single
const FED_BRACKETS_SINGLE = [
     [11925, 0.10],
     [48475, 0.12],
     [103350, 0.22],
     [197300, 0.24],
     [250525, 0.32],
     [626350, 0.35],
     [Infinity, 0.37],
]

// Federal brackets 2025 — MFJ (roughly 2x single thresholds)
const FED_BRACKETS_MFJ = [
     [23850, 0.10],
     [96950, 0.12],
     [206700, 0.22],
     [394600, 0.24],
     [501050, 0.32],
     [751600, 0.35],
     [Infinity, 0.37],
]

// Federal brackets 2025 — Head of Household
const FED_BRACKETS_HOH = [
     [17000, 0.10],
     [64850, 0.12],
     [103350, 0.22],
     [197300, 0.24],
     [250500, 0.32],
     [626350, 0.35],
     [Infinity, 0.37],
]

const STANDARD_DEDUCTION = {
     single: 15000,
     mfj: 30000,
     hoh: 22500,
}

// California state tax brackets 2025
const CA_BRACKETS_SINGLE = [
     [11079, 0.01],
     [26264, 0.02],
     [41452, 0.04],
     [57542, 0.06],
     [72724, 0.08],
     [371479, 0.093],
     [445771, 0.103],
     [742953, 0.113],
     [Infinity, 0.123],
]

const CA_BRACKETS_MFJ = [
     [22158, 0.01],
     [52528, 0.02],
     [82904, 0.04],
     [115084, 0.06],
     [145448, 0.08],
     [742958, 0.093],
     [891542, 0.103],
     [1485906, 0.113],
     [Infinity, 0.123],
]

// New York state tax brackets 2025
const NY_BRACKETS_SINGLE = [
     [8500, 0.04],
     [11700, 0.045],
     [13900, 0.0525],
     [80650, 0.055],
     [215400, 0.06],
     [1077550, 0.0685],
     [5000000, 0.0965],
     [25000000, 0.103],
     [Infinity, 0.109],
]

const NY_BRACKETS_MFJ = [
     [17150, 0.04],
     [23600, 0.045],
     [27900, 0.0525],
     [161550, 0.055],
     [323200, 0.06],
     [2155350, 0.0685],
     [5000000, 0.0965],
     [25000000, 0.103],
     [Infinity, 0.109],
]

// State income tax rates 2025 (flat or effective avg for progressive states)
// null = no state income tax
const STATE_TAX = {
     AL: { name: 'Alabama', rate: 0.050, type: 'progressive', topBracket: 3001 },
     AK: { name: 'Alaska', rate: null, type: 'none' },
     AZ: { name: 'Arizona', rate: 0.025, type: 'flat' },
     AR: { name: 'Arkansas', rate: 0.047, type: 'progressive', topBracket: 84500 },
     CA: { name: 'California', rate: 0.093, type: 'progressive', topBracket: 66295 },
     CO: { name: 'Colorado', rate: 0.044, type: 'flat' },
     CT: { name: 'Connecticut', rate: 0.065, type: 'progressive', topBracket: 500000 },
     DE: { name: 'Delaware', rate: 0.066, type: 'progressive', topBracket: 60000 },
     FL: { name: 'Florida', rate: null, type: 'none' },
     GA: { name: 'Georgia', rate: 0.0539, type: 'flat' },
     HI: { name: 'Hawaii', rate: 0.110, type: 'progressive', topBracket: 400000 },
     ID: { name: 'Idaho', rate: 0.058, type: 'flat' },
     IL: { name: 'Illinois', rate: 0.0495, type: 'flat' },
     IN: { name: 'Indiana', rate: 0.030, type: 'flat' },
     IA: { name: 'Iowa', rate: 0.038, type: 'flat' },
     KS: { name: 'Kansas', rate: 0.057, type: 'progressive', topBracket: 30000 },
     KY: { name: 'Kentucky', rate: 0.040, type: 'flat' },
     LA: { name: 'Louisiana', rate: 0.030, type: 'progressive', topBracket: 50000 },
     ME: { name: 'Maine', rate: 0.075, type: 'progressive', topBracket: 58050 },
     MD: { name: 'Maryland', rate: 0.0575, type: 'progressive', topBracket: 250000 },
     MA: { name: 'Massachusetts', rate: 0.050, type: 'flat' },
     MI: { name: 'Michigan', rate: 0.0425, type: 'flat' },
     MN: { name: 'Minnesota', rate: 0.0985, type: 'progressive', topBracket: 183340 },
     MS: { name: 'Mississippi', rate: 0.047, type: 'flat' },
     MO: { name: 'Missouri', rate: 0.048, type: 'progressive', topBracket: 9072 },
     MT: { name: 'Montana', rate: 0.059, type: 'progressive', topBracket: 20500 },
     NE: { name: 'Nebraska', rate: 0.0584, type: 'progressive', topBracket: 33180 },
     NV: { name: 'Nevada', rate: null, type: 'none' },
     NH: { name: 'New Hampshire', rate: null, type: 'none' },
     NJ: { name: 'New Jersey', rate: 0.0897, type: 'progressive', topBracket: 500000 },
     NM: { name: 'New Mexico', rate: 0.059, type: 'progressive', topBracket: 210000 },
     NY: { name: 'New York', rate: 0.0685, type: 'progressive', topBracket: 215400 },
     NC: { name: 'North Carolina', rate: 0.0425, type: 'flat' },
     ND: { name: 'North Dakota', rate: 0.025, type: 'progressive', topBracket: 440600 },
     OH: { name: 'Ohio', rate: 0.035, type: 'progressive', topBracket: 115300 },
     OK: { name: 'Oklahoma', rate: 0.0475, type: 'progressive', topBracket: 12200 },
     OR: { name: 'Oregon', rate: 0.099, type: 'progressive', topBracket: 125000 },
     PA: { name: 'Pennsylvania', rate: 0.0307, type: 'flat' },
     RI: { name: 'Rhode Island', rate: 0.0599, type: 'progressive', topBracket: 166950 },
     SC: { name: 'South Carolina', rate: 0.064, type: 'progressive', topBracket: 17330 },
     SD: { name: 'South Dakota', rate: null, type: 'none' },
     TN: { name: 'Tennessee', rate: null, type: 'none' },
     TX: { name: 'Texas', rate: null, type: 'none' },
     UT: { name: 'Utah', rate: 0.0455, type: 'flat' },
     VT: { name: 'Vermont', rate: 0.0875, type: 'progressive', topBracket: 213150 },
     VA: { name: 'Virginia', rate: 0.0575, type: 'progressive', topBracket: 17000 },
     WA: { name: 'Washington', rate: null, type: 'none' },
     WV: { name: 'West Virginia', rate: 0.065, type: 'progressive', topBracket: 60000 },
     WI: { name: 'Wisconsin', rate: 0.0765, type: 'progressive', topBracket: 405550 },
     WY: { name: 'Wyoming', rate: null, type: 'none' },
     DC: { name: 'Washington D.C.', rate: 0.0875, type: 'progressive', topBracket: 1000000 },
}

const SORTED_STATES = Object.entries(STATE_TAX)
     .sort((a, b) => a[1].name.localeCompare(b[1].name))

const FILING_STATUS_OPTIONS = [
     { value: 'single', label: 'Single' },
     { value: 'mfj', label: 'Married Filing Jointly' },
     { value: 'hoh', label: 'Head of Household' },
]

const PAY_PERIODS = {
     weekly: { label: 'Weekly', periods: 52 },
     biweekly: { label: 'Bi-weekly', periods: 26 },
     semimonthly: { label: 'Semi-monthly', periods: 24 },
     monthly: { label: 'Monthly', periods: 12 },
}

const PAY_FREQ_OPTIONS = Object.entries(PAY_PERIODS).map(([key, val]) => ({
     value: key,
     label: `${val.label} (${val.periods}x/yr)`,
}))

const STATE_OPTIONS = SORTED_STATES.map(([code, s]) => ({
     value: code,
     label: `${s.name}${s.rate === null ? ' (no income tax)' : ''}`,
}))

// ─── TAX HELPERS ─────────────────────────────────────────────────────────────
function calcProgressiveTax(taxableIncome, brackets) {
     let tax = 0
     let prev = 0
     for (const [threshold, rate] of brackets) {
          if (taxableIncome <= prev) break
          const slice = Math.min(taxableIncome, threshold) - prev
          tax += slice * rate
          prev = threshold
     }
     return tax
}

function calcFederalTax(taxableIncome, filingStatus) {
     const brackets =
          filingStatus === 'mfj' ? FED_BRACKETS_MFJ :
               filingStatus === 'hoh' ? FED_BRACKETS_HOH :
                    FED_BRACKETS_SINGLE
     return calcProgressiveTax(taxableIncome, brackets)
}

function calcStateTax(taxableIncome, filingStatus, stateCode) {
     const s = STATE_TAX[stateCode]
     if (!s || s.rate === null) return 0

     // CA Progressive calculation
     if (stateCode === 'CA') {
          const stateDeduction = filingStatus === 'single' ? 5706 : 11412
          const taxable = Math.max(0, taxableIncome - stateDeduction)
          return calcProgressiveTax(taxable, filingStatus === 'single' ? CA_BRACKETS_SINGLE : CA_BRACKETS_MFJ)
     }

     // NY Progressive calculation
     if (stateCode === 'NY') {
          const stateDeduction = filingStatus === 'single' ? 8000 : (filingStatus === 'mfj' ? 16050 : 11200)
          const taxable = Math.max(0, taxableIncome - stateDeduction)
          return calcProgressiveTax(taxable, filingStatus === 'single' ? NY_BRACKETS_SINGLE : NY_BRACKETS_MFJ)
     }

     // Other progressive states approximation
     if (s.type === 'progressive') {
          const stateDeduction = filingStatus === 'single' ? 8000 : (filingStatus === 'mfj' ? 16000 : 12000)
          const taxable = Math.max(0, taxableIncome - stateDeduction)
          return taxable * s.rate
     }

     // Flat tax states or standard
     return taxableIncome * s.rate
}

function calcFICA(ficaTaxableIncome, filingStatus) {
     const SS_CAP = 176100
     const ss = Math.min(ficaTaxableIncome, SS_CAP) * 0.062
     const medi = ficaTaxableIncome * 0.0145
     
     const threshold = filingStatus === 'mfj' ? 250000 : 200000
     const extraMedi = ficaTaxableIncome > threshold ? (ficaTaxableIncome - threshold) * 0.009 : 0
     
     return { ss, medi: medi + extraMedi, total: ss + medi + extraMedi }
}

function fmt(n) {
     return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

function pct(n, total) {
     if (!total) return '0.0%'
     return ((n / total) * 100).toFixed(1) + '%'
}

// ─── CUSTOM SELECT COMPONENT ──────────────────────────────────────────────────


// ─── COMPONENT ───────────────────────────────────────────────────────────────
export default function PaycheckTool() {
     const [payType, setPayType] = useState('salary') // 'salary' or 'hourly'
     const [salary, setSalary] = useState(75000)
     const [hourlyRate, setHourlyRate] = useState(35)
     const [hoursPerWeek, setHoursPerWeek] = useState(40)
     const [payFreq, setPayFreq] = useState('biweekly')
     const [filingStatus, setFilingStatus] = useState('single')
     const [stateCode, setStateCode] = useState('TX')
     const [preTax401k, setPreTax401k] = useState(0)
     const [preTaxHealth, setPreTaxHealth] = useState(0)
     const [extraWithhold, setExtraWithhold] = useState(0)
     const [compareState, setCompareState] = useState('')

     const annual = useMemo(() => {
          if (payType === 'salary') {
               return Number(salary) || 0
          }
          return (Number(hourlyRate) || 0) * (Number(hoursPerWeek) || 0) * 52
     }, [payType, salary, hourlyRate, hoursPerWeek])

     const preTax401kAnnual = useMemo(() => {
          return (Number(preTax401k) / 100) * annual
     }, [preTax401k, annual])

     const isOver401kLimit = preTax401kAnnual > 23500

     const result = useMemo(() => {
          const periods = PAY_PERIODS[payFreq].periods
          const preTaxHealthAnnual = Number(preTaxHealth) * periods
          const pretaxDeduct = preTax401kAnnual + preTaxHealthAnnual
          const taxableIncome = Math.max(0, annual - pretaxDeduct - STANDARD_DEDUCTION[filingStatus])

          const fedTaxAnnual = calcFederalTax(taxableIncome, filingStatus)
          const stateTaxAnnual = calcStateTax(Math.max(0, annual - pretaxDeduct), filingStatus, stateCode)
          
          const ficaTaxableIncome = Math.max(0, annual - preTaxHealthAnnual)
          const fica = calcFICA(ficaTaxableIncome, filingStatus)
          
          const extraAnnual = Number(extraWithhold) * periods
          const totalTaxAnnual = fedTaxAnnual + stateTaxAnnual + fica.total + extraAnnual

          const netAnnual = annual - totalTaxAnnual - pretaxDeduct

          return {
               gross: annual / periods,
               fedTax: fedTaxAnnual / periods,
               stateTax: stateTaxAnnual / periods,
               ss: fica.ss / periods,
               medicare: fica.medi / periods,
               extra: Number(extraWithhold),
               pretax: pretaxDeduct / periods,
               net: netAnnual / periods,
               netAnnual,
               effectiveRate: annual > 0 ? ((fedTaxAnnual + stateTaxAnnual) / annual) * 100 : 0,
               stateHasNoTax: STATE_TAX[stateCode]?.rate === null,
               stateName: STATE_TAX[stateCode]?.name ?? stateCode,
          }
     }, [annual, payFreq, filingStatus, stateCode, preTax401kAnnual, preTaxHealth, extraWithhold])

     const taxSavings = useMemo(() => {
          if (preTax401kAnnual <= 0) return 0
          
          const periods = PAY_PERIODS[payFreq].periods
          const preTaxHealthAnnual = Number(preTaxHealth) * periods
          
          // 1. Taxable income WITH 401k
          const taxableWith = Math.max(0, annual - preTax401kAnnual - preTaxHealthAnnual - STANDARD_DEDUCTION[filingStatus])
          const fedTaxWith = calcFederalTax(taxableWith, filingStatus)
          const stateTaxWith = calcStateTax(Math.max(0, annual - preTax401kAnnual - preTaxHealthAnnual), filingStatus, stateCode)
          
          // 2. Taxable income WITHOUT 401k
          const taxableWithout = Math.max(0, annual - preTaxHealthAnnual - STANDARD_DEDUCTION[filingStatus])
          const fedTaxWithout = calcFederalTax(taxableWithout, filingStatus)
          const stateTaxWithout = calcStateTax(Math.max(0, annual - preTaxHealthAnnual), filingStatus, stateCode)
          
          return Math.max(0, (fedTaxWithout + stateTaxWithout) - (fedTaxWith + stateTaxWith))
     }, [annual, preTax401kAnnual, payFreq, preTaxHealth, filingStatus, stateCode])

     const compareResult = useMemo(() => {
          if (!compareState || compareState === stateCode) return null
          
          const periods = PAY_PERIODS[payFreq].periods
          const preTaxHealthAnnual = Number(preTaxHealth) * periods
          const pretaxDeduct = preTax401kAnnual + preTaxHealthAnnual
          
          const stateTaxAnnual = calcStateTax(Math.max(0, annual - pretaxDeduct), filingStatus, compareState)
          const ficaTaxableIncome = Math.max(0, annual - preTaxHealthAnnual)
          const fica = calcFICA(ficaTaxableIncome, filingStatus)
          const fedTaxAnnual = calcFederalTax(Math.max(0, annual - pretaxDeduct - STANDARD_DEDUCTION[filingStatus]), filingStatus)
          const extraAnnual = Number(extraWithhold) * periods
          const totalTaxAnnual = fedTaxAnnual + stateTaxAnnual + fica.total + extraAnnual
          const netAnnual = annual - totalTaxAnnual - pretaxDeduct
          
          return {
               net: netAnnual / periods,
               netAnnual,
               stateTax: stateTaxAnnual / periods,
               stateName: STATE_TAX[compareState]?.name ?? compareState
          }
     }, [annual, payFreq, filingStatus, compareState, stateCode, preTax401kAnnual, preTaxHealth, extraWithhold])

     const compareStateOptions = useMemo(() => {
          return SORTED_STATES
               .filter(([code]) => code !== stateCode)
               .map(([code, s]) => ({
                    value: code,
                    label: s.name
               }))
     }, [stateCode])

     const isStateApproximated = useMemo(() => {
          const stateObj = STATE_TAX[stateCode]
          return stateObj?.type === 'progressive' && stateCode !== 'CA' && stateCode !== 'NY'
     }, [stateCode])

     const isCompareStateApproximated = useMemo(() => {
          if (!compareState) return false
          const compareObj = STATE_TAX[compareState]
          return compareObj?.type === 'progressive' && compareState !== 'CA' && compareState !== 'NY'
     }, [compareState])

     const approximatedStateNames = useMemo(() => {
          const names = []
          if (isStateApproximated) names.push(STATE_TAX[stateCode]?.name)
          if (isCompareStateApproximated) names.push(STATE_TAX[compareState]?.name)
          if (names.length === 2) return `${names[0]} and ${names[1]}`
          return names[0] || ''
     }, [isStateApproximated, isCompareStateApproximated, stateCode, compareState])

     return (
          <div>

               {/* ── Inputs ───────────────────────────────────────────────────── */}
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">

                    {/* Pay Type Toggle */}
                    <div className="sm:col-span-2">
                         <div className="flex bg-gray-100/80 rounded-lg p-1">
                              <button
                                   type="button"
                                   onClick={() => setPayType('salary')}
                                   className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-all cursor-pointer ${
                                        payType === 'salary'
                                             ? 'bg-white text-gray-900 shadow-xs'
                                             : 'text-gray-500 hover:text-gray-900'
                                   }`}
                              >
                                   Annual Salary
                              </button>
                              <button
                                   type="button"
                                   onClick={() => setPayType('hourly')}
                                   className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-all cursor-pointer ${
                                        payType === 'hourly'
                                             ? 'bg-white text-gray-900 shadow-xs'
                                             : 'text-gray-500 hover:text-gray-900'
                                   }`}
                              >
                                   Hourly Rate
                              </button>
                         </div>
                    </div>

                    {/* Dynamic Inputs based on Pay Type */}
                    {payType === 'salary' ? (
                         <div className="sm:col-span-2">
                              <label htmlFor="annual-salary" className="block text-xs font-medium text-gray-500 mb-1.5">
                                   Annual gross salary
                              </label>
                              <div className="relative">
                                   <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">$</span>
                                   <input
                                        id="annual-salary"
                                        type="number"
                                        min="0"
                                        step="1000"
                                        value={salary}
                                        onChange={(e) => setSalary(e.target.value)}
                                        className="input-field pl-7 py-2 sm:py-2.5 text-xs sm:text-sm"
                                        placeholder="75000"
                                   />
                              </div>
                         </div>
                    ) : (
                         <>
                              <div>
                                   <label htmlFor="hourly-rate" className="block text-xs font-medium text-gray-500 mb-1.5">
                                        Hourly rate
                                   </label>
                                   <div className="relative">
                                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">$</span>
                                        <input
                                             id="hourly-rate"
                                             type="number"
                                             min="0"
                                             step="0.5"
                                             value={hourlyRate}
                                             onChange={(e) => setHourlyRate(e.target.value)}
                                             className="input-field pl-7 py-2 sm:py-2.5 text-xs sm:text-sm"
                                             placeholder="35"
                                        />
                                   </div>
                              </div>
                              <div>
                                   <label htmlFor="hours-per-week" className="block text-xs font-medium text-gray-500 mb-1.5">
                                        Hours worked per week
                                   </label>
                                   <input
                                        id="hours-per-week"
                                        type="number"
                                        min="0"
                                        max="168"
                                        step="1"
                                        value={hoursPerWeek}
                                        onChange={(e) => setHoursPerWeek(e.target.value)}
                                        className="input-field py-2 sm:py-2.5 text-xs sm:text-sm"
                                        placeholder="40"
                                   />
                              </div>
                         </>
                    )}

                    {/* Filing status */}
                    <div>
                         <label htmlFor="filing-status" className="block text-xs font-medium text-gray-500 mb-1.5">Filing status</label>
                         <CustomSelect
                              id="filing-status"
                              value={filingStatus}
                              onChange={setFilingStatus}
                              options={FILING_STATUS_OPTIONS}
                              className="input-field py-2 sm:py-2.5 text-xs sm:text-sm bg-white border border-gray-200 rounded-lg"
                         />
                    </div>

                    {/* Pay frequency */}
                    <div>
                         <label htmlFor="pay-frequency" className="block text-xs font-medium text-gray-500 mb-1.5">Pay frequency</label>
                         <CustomSelect
                              id="pay-frequency"
                              value={payFreq}
                              onChange={setPayFreq}
                              options={PAY_FREQ_OPTIONS}
                              className="input-field py-2 sm:py-2.5 text-xs sm:text-sm bg-white border border-gray-200 rounded-lg"
                         />
                    </div>

                    {/* State */}
                    <div className="sm:col-span-2">
                         <label htmlFor="state-select" className="block text-xs font-medium text-gray-500 mb-1.5">State</label>
                         <CustomSelect
                              id="state-select"
                              value={stateCode}
                              onChange={setStateCode}
                              options={STATE_OPTIONS}
                              className="input-field py-2 sm:py-2.5 text-xs sm:text-sm bg-white border border-gray-200 rounded-lg"
                         />
                    </div>

                    {/* Pre-tax deductions */}
                    <div>
                         <label htmlFor="pre-tax-401k" className="block text-xs font-medium text-gray-500 mb-1.5">
                              401(k) contribution (% of salary)
                         </label>
                         <div className="relative">
                              <input
                                   id="pre-tax-401k"
                                   type="number"
                                   min="0"
                                   max="80"
                                   step="0.5"
                                   value={preTax401k}
                                   onChange={(e) => setPreTax401k(e.target.value)}
                                   className="input-field pr-8 py-2 sm:py-2.5 text-xs sm:text-sm"
                                   placeholder="0"
                              />
                              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">%</span>
                         </div>
                         {isOver401kLimit && (
                              <p className="text-[10px] text-amber-600 mt-1 font-medium">
                                   ⚠️ Exceeds 2025 IRS limit of $23,500 ({fmt(preTax401kAnnual)}/yr)
                              </p>
                         )}
                    </div>

                    <div>
                         <label htmlFor="pre-tax-health" className="block text-xs font-medium text-gray-500 mb-1.5">
                              Health insurance (per paycheck)
                         </label>
                         <div className="relative">
                              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">$</span>
                              <input
                                   id="pre-tax-health"
                                   type="number"
                                   min="0"
                                   step="10"
                                   value={preTaxHealth}
                                   onChange={(e) => setPreTaxHealth(e.target.value)}
                                   className="input-field pl-7 py-2 sm:py-2.5 text-xs sm:text-sm"
                                   placeholder="0"
                              />
                         </div>
                    </div>

                    <div className="sm:col-span-2">
                         <label htmlFor="extra-withhold" className="block text-xs font-medium text-gray-500 mb-1.5">
                              Additional withholding (per paycheck)
                         </label>
                         <div className="relative">
                              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">$</span>
                              <input
                                   id="extra-withhold"
                                   type="number"
                                   min="0"
                                   step="10"
                                   value={extraWithhold}
                                   onChange={(e) => setExtraWithhold(e.target.value)}
                                   className="input-field pl-7 py-2 sm:py-2.5 text-xs sm:text-sm"
                                   placeholder="0"
                              />
                         </div>
                    </div>
               </div>

               {/* ── State Tax Approximation Warning ──────────────────────────── */}
               {(isStateApproximated || isCompareStateApproximated) && (
                    <div className="bg-amber-50/70 border border-amber-100/80 rounded-xl p-4 mb-4 text-amber-800 text-xs font-medium flex items-start gap-2.5 animate-fade-in">
                         <MdInfoOutline size={16} className="mt-0.5 text-amber-600 flex-shrink-0" />
                         <div>
                              <p className="font-semibold text-amber-900 mb-0.5">State Tax Estimation Notice</p>
                              <p className="text-amber-700 leading-relaxed">
                                   State tax calculations for <strong>{approximatedStateNames}</strong> are estimated using progressive averages. For exact calculations and official tables, visit the{' '}
                                   <a 
                                        href="https://www.irs.gov/businesses/small-businesses-self-employed/state-government-websites" 
                                        target="_blank" 
                                        rel="noopener noreferrer"
                                        className="text-amber-900 underline hover:text-amber-950 font-semibold"
                                   >
                                        official state tax agency website
                                   </a>.
                              </p>
                         </div>
                    </div>
               )}

               {/* ── Tax Savings Banner ────────────────────────────────────────── */}
               {taxSavings > 0 && (
                    <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4 mb-4 text-emerald-800 text-xs font-medium flex items-center justify-between gap-3 animate-fade-in">
                         <div>
                              <p className="font-semibold text-emerald-900 mb-0.5">🎉 401(k) Tax Savings!</p>
                              <p className="text-emerald-700">You save {fmt(taxSavings / PAY_PERIODS[payFreq].periods)} in taxes per paycheck by saving for retirement.</p>
                         </div>
                         <div className="text-right whitespace-nowrap bg-emerald-100/80 px-2.5 py-1.5 rounded-lg border border-emerald-200/50">
                              <span className="text-[10px] text-emerald-700 block uppercase font-bold tracking-wider">Annual Saved</span>
                              <span className="font-bold text-emerald-900">{fmt(taxSavings)}</span>
                         </div>
                    </div>
               )}

               {/* ── Result banner ────────────────────────────────────────────── */}
               <div className="bg-gray-50 border border-gray-100 rounded-xl px-6 py-6 mb-4">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-4">
                         <div>
                              <p className="text-[10px] sm:text-xs text-gray-400 uppercase tracking-wider mb-1">
                                   Take-home per {PAY_PERIODS[payFreq].label.toLowerCase()} paycheck
                              </p>
                              <p className="text-3xl sm:text-4xl font-semibold text-gray-900 tabular-nums">
                                   {fmt(result.net)}
                              </p>
                         </div>
                         <div className="text-left sm:text-right">
                              <p className="text-xs text-gray-400 mb-1">Annual take-home</p>
                              <p className="text-lg sm:text-xl font-semibold text-gray-700">{fmt(result.netAnnual)}</p>
                         </div>
                    </div>

                    {/* Breakdown rows */}
                    <div className="space-y-2 border-t border-gray-200 pt-4">
                         {[
                              { label: 'Gross pay', value: result.gross, sub: '' },
                              { label: 'Federal income tax', value: -result.fedTax, sub: `${result.effectiveRate.toFixed(1)}% effective rate` },
                              { label: `${result.stateName} state tax`, value: result.stateHasNoTax ? 0 : -result.stateTax, sub: result.stateHasNoTax ? 'No state income tax' : '' },
                              { label: 'Social Security (6.2%)', value: -result.ss, sub: 'Up to $176,100' },
                              { label: 'Medicare (1.45%)', value: -result.medicare, sub: '' },
                              ...(result.pretax > 0 ? [{ label: 'Pre-tax deductions', value: -result.pretax, sub: '401k + health ins' }] : []),
                              ...(result.extra > 0 ? [{ label: 'Extra withholding', value: -result.extra, sub: '' }] : []),
                         ].map((row, i, arr) => {
                              const isLast = i === arr.length - 1
                              return (
                                   <div key={row.label} className={`flex items-center justify-between py-1.5 ${isLast ? 'border-t border-gray-200 pt-2.5 mt-1' : ''}`}>
                                        <div>
                                             <p className="text-xs font-medium text-gray-700">{row.label}</p>
                                             {row.sub && <p className="text-[11px] text-gray-400">{row.sub}</p>}
                                        </div>
                                        <p className={`text-sm font-semibold tabular-nums ${row.value < 0 ? 'text-gray-600' : 'text-gray-900'}`}>
                                             {row.value < 0 ? `−${fmt(Math.abs(row.value))}` : fmt(row.value)}
                                        </p>
                                   </div>
                              )
                         })}

                         {/* Net row */}
                         <div className="flex items-center justify-between border-t border-gray-300 pt-2.5 mt-1">
                              <p className="text-sm font-semibold text-gray-900">Net take-home</p>
                              <p className="text-sm font-bold text-gray-900 tabular-nums">{fmt(result.net)}</p>
                         </div>
                    </div>
               </div>

               {/* Visual bar — % breakdown */}
               <div className="mb-6">
                    <p className="text-[11px] text-gray-400 mb-2">How your gross pay is split</p>
                    <div className="flex h-3 rounded-full overflow-hidden w-full gap-px">
                         {[
                              { value: result.net, color: 'bg-gray-900', label: 'Take-home' },
                              { value: result.fedTax, color: 'bg-gray-400', label: 'Federal' },
                              { value: result.stateTax, color: 'bg-gray-300', label: 'State' },
                              { value: result.ss + result.medicare, color: 'bg-gray-200', label: 'FICA' },
                         ].map((seg) => {
                              const width = result.gross > 0 ? (seg.value / result.gross) * 100 : 0
                              return width > 0 ? (
                                   <div
                                        key={seg.label}
                                        className={`${seg.color} h-full`}
                                        style={{ width: `${width}%` }}
                                        title={`${seg.label}: ${pct(seg.value, result.gross)}`}
                                   />
                              ) : null
                         })}
                    </div>
                    <div className="flex gap-4 mt-2 flex-wrap">
                         {[
                              { label: 'Take-home', value: result.net, color: 'bg-gray-900' },
                              { label: 'Federal', value: result.fedTax, color: 'bg-gray-400' },
                              { label: 'State', value: result.stateTax, color: 'bg-gray-300' },
                              { label: 'FICA', value: result.ss + result.medicare, color: 'bg-gray-200' },
                         ].map((s) => (
                              <div key={s.label} className="flex items-center gap-1.5">
                                   <div className={`w-2.5 h-2.5 rounded-sm ${s.color}`} />
                                   <span className="text-[11px] text-gray-500">{s.label}: {pct(s.value, result.gross)}</span>
                              </div>
                         ))}
                    </div>
               </div>

               {/* ── State Comparison Section ─────────────────────────────────── */}
               <div className="border-t border-gray-100 pt-5 mt-5 mb-5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                         <label htmlFor="compare-state" className="text-xs font-semibold text-gray-700">Compare with another state</label>
                         <div className="w-full sm:w-auto min-w-[200px]">
                              <CustomSelect
                                   id="compare-state"
                                   value={compareState}
                                   onChange={setCompareState}
                                   options={compareStateOptions}
                                   placeholder="-- Select state to compare --"
                                   className="text-xs bg-gray-50 border border-gray-200 rounded-lg pl-3 pr-8 py-1.5"
                              />
                         </div>
                    </div>
                    
                    {compareResult && (
                         <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 flex flex-col gap-2.5 animate-fade-in">
                              <div className="flex items-center justify-between text-xs">
                                   <span className="text-gray-500">{STATE_TAX[stateCode]?.name} take-home</span>
                                   <span className="font-semibold text-gray-700">{fmt(result.net)}</span>
                              </div>
                              <div className="flex items-center justify-between text-xs">
                                   <span className="text-gray-500">{compareResult.stateName} take-home</span>
                                   <span className="font-semibold text-gray-700">{fmt(compareResult.net)}</span>
                              </div>
                              <div className="border-t border-gray-200/60 pt-2 flex items-center justify-between text-xs font-bold">
                                   <span>Difference</span>
                                   <span className={result.netAnnual > compareResult.netAnnual ? 'text-emerald-600' : result.netAnnual < compareResult.netAnnual ? 'text-red-500' : 'text-gray-700'}>
                                        {result.netAnnual > compareResult.netAnnual 
                                             ? `+${fmt(result.net - compareResult.net)}/paycheck in ${STATE_TAX[stateCode]?.name}` 
                                             : result.netAnnual < compareResult.netAnnual 
                                                  ? `+${fmt(compareResult.net - result.net)}/paycheck in ${compareResult.stateName}`
                                                  : 'No difference'}
                                   </span>
                              </div>
                         </div>
                    )}
               </div>

               <p className="flex items-start gap-1.5 text-[11px] text-gray-400 leading-relaxed">
                    <MdInfoOutline size={13} className="mt-0.5 flex-shrink-0" />
                    Uses 2025 IRS tax brackets and standard deductions. Does not include local city taxes, HSA deductions, or non-standard W-4 adjustments. Not tax advice.
               </p>
          </div>
     )
}