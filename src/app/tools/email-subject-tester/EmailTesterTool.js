'use client'

import { useState, useMemo, useEffect } from 'react'
import { 
     MdInfoOutline, 
     MdCheckCircle, 
     MdWarning, 
     MdError, 
     MdDesktopWindows, 
     MdPhoneIphone, 
     MdEmail, 
     MdContentCopy, 
     MdDone, 
     MdRefresh, 
     MdOutlineStarBorder, 
     MdOutlineStar 
} from 'react-icons/md'

// List of common email spam trigger words
const SPAM_WORDS = [
     'free', 'guarantee', 'guaranteed', 'winner', 'win', 'cash', 'earn', 'save $', 'save big',
     'money', 'make money', 'earn money', 'act now', 'click here', 'click below', 'exclusive deal',
     'risk-free', 'risk free', 'no risk', 'limited time', 'limited offer', '100% free', '100%',
     'congratulations', 'congrats', 'special promotion', 'apply now', 'lowest price', 'cheap',
     'hidden fees', 'billing', 'credit card', 'no credit', 'double your', 'investment', 'debt',
     'cancel at any time', 'as seen on', 'clearance', 'unsolicited', 'meet singles', 'urgent',
     'immediate', 'action required', 'weight loss', 'cure', 'luxury', 'shopper'
]

// Common English stop words to filter out when extracting keyword for suggestions
const STOP_WORDS = new Set([
     'a', 'about', 'above', 'after', 'again', 'against', 'all', 'am', 'an', 'and', 'any', 'are', 
     'aren\'t', 'as', 'at', 'be', 'because', 'been', 'before', 'being', 'below', 'between', 'both', 
     'but', 'by', 'can\'t', 'cannot', 'could', 'couldn\'t', 'did', 'didn\'t', 'do', 'does', 'doesn\'t', 
     'doing', 'don\'t', 'down', 'during', 'each', 'few', 'for', 'from', 'further', 'had', 'hadn\'t', 
     'has', 'hasn\'t', 'have', 'haven\'t', 'having', 'he', 'he\'d', 'he\'ll', 'he\'s', 'her', 'here', 
     'here\'s', 'hers', 'herself', 'him', 'himself', 'his', 'how', 'how\'s', 'i', 'i\'d', 'i\'ll', 
     'i\'m', 'i\'ve', 'if', 'in', 'into', 'is', 'isn\'t', 'it', 'it\'s', 'its', 'itself', 'let\'s', 
     'me', 'more', 'most', 'mustn\'t', 'my', 'myself', 'no', 'nor', 'not', 'of', 'off', 'on', 'once', 
     'only', 'or', 'other', 'ought', 'our', 'ours', 'ourselves', 'out', 'over', 'own', 'same', 'shan\'t', 
     'she', 'she\'d', 'she\'ll', 'she\'s', 'should', 'shouldn\'t', 'so', 'some', 'such', 'than', 'that', 
     'that\'s', 'the', 'their', 'theirs', 'them', 'themselves', 'then', 'there', 'there\'s', 'these', 
     'they', 'they\'d', 'they\'ll', 'they\'re', 'they\'ve', 'this', 'those', 'through', 'to', 'too', 
     'under', 'until', 'up', 'very', 'was', 'wasn\'t', 'we', 'we\'d', 'we\'ll', 'we\'re', 'we\'ve', 
     'were', 'weren\'t', 'what', 'what\'s', 'when', 'when\'s', 'where', 'where\'s', 'which', 'while', 
     'who', 'who\'s', 'whom', 'why', 'why\'s', 'with', 'won\'t', 'would', 'wouldn\'t', 'you', 'you\'d', 
     'you\'ll', 'you\'re', 'you\'ve', 'your', 'yours', 'yourself', 'yourselves'
])

// Copywriter templates for suggestions
const SUGGESTION_TEMPLATES = [
     { type: 'Urgency & FOMO', formula: 'Last chance: Get your [KEYWORD] before it\'s gone tonight' },
     { type: 'Curiosity Spark', formula: 'The one mistake people make with [KEYWORD]...' },
     { type: 'Direct Benefit', formula: 'How to level up your [KEYWORD] (in under 5 minutes)' },
     { type: 'Question / Hook', formula: 'Are you struggling with [KEYWORD]?' },
     { type: 'Proof / Numbers', formula: '5 secrets to double your [KEYWORD] starting today' }
]

function getEmojiCount(str) {
     if (!str) return 0
     try {
          const matches = str.match(/\p{Extended_Pictographic}/gu) || []
          return matches.length
     } catch (e) {
          const matches = str.match(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g) || []
          return matches.length
     }
}

export default function EmailTesterTool() {
     const [subject, setSubject] = useState('Get 100% FREE access to my new guide now!!!')
     const [previewText, setPreviewText] = useState('Don\'t wait, this limited offer will end very soon. Register today.')
     const [previewPlatform, setPreviewPlatform] = useState('gmail') // 'gmail', 'apple', 'outlook'
     const [previewDevice, setPreviewDevice] = useState('mobile') // 'mobile', 'desktop'
     const [copiedText, setCopiedText] = useState(null)

     // Clear current fields
     const handleClear = () => {
          setSubject('')
          setPreviewText('')
     }

     // Copy text feedback helper
     const handleCopy = (text, key) => {
          navigator.clipboard.writeText(text)
          setCopiedText(key)
          setTimeout(() => setCopiedText(null), 2000)
     }

     // Analyze the subject line
     const analysis = useMemo(() => {
          const s = subject.trim()
          const charCount = s.length
          const wordCount = s ? s.split(/\s+/).length : 0

          // Check capitalization
          const isAllCaps = charCount > 5 && s === s.toUpperCase()
          const words = s.split(/\s+/)
          const isTitleCase = words.length > 2 && words.every(w => {
               if (w.length <= 2) return true
               const firstChar = w.charAt(0)
               return firstChar === firstChar.toUpperCase()
          })

          // Check punctuation
          const exclamationCount = (s.match(/!/g) || []).length
          const questionCount = (s.match(/\?/g) || []).length
          const hasMultipleExclamations = /!!+/g.test(s)
          const hasMultipleQuestions = /\?\?+/g.test(s)

          // Check emojis
          const emojiCount = getEmojiCount(s)

          // Check numbers
          const hasNumber = /\d+/.test(s)

          // Check spam words
          const foundSpam = []
          const sLower = s.toLowerCase()
          SPAM_WORDS.forEach(word => {
               const regex = new RegExp(`\\b${word}\\b|${word}`, 'i')
               if (regex.test(sLower)) {
                    // Match boundary if alphanumeric, else direct test
                    const cleanWord = word.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')
                    const matchRegex = /^[a-z0-9]/i.test(word) 
                         ? new RegExp(`\\b${cleanWord}\\b`, 'i')
                         : new RegExp(cleanWord, 'i')

                    if (matchRegex.test(sLower) && !foundSpam.includes(word)) {
                         foundSpam.push(word)
                    }
               }
          })

          // Check personalization
          const hasPersonalization = /[{}[\]%]+/.test(s) || /name|subscriber|you\b/i.test(s)

          // Scoring logic
          let score = 60 // Base score

          // Length metrics (Optimal is 40-60 chars)
          let lengthScore = 0
          if (charCount >= 40 && charCount <= 60) {
               score += 15
               lengthScore = 100
          } else if ((charCount >= 30 && charCount < 40) || (charCount > 60 && charCount <= 70)) {
               score += 8
               lengthScore = 75
          } else if (charCount > 0) {
               score -= 5
               lengthScore = 40
          } else {
               score = 0
          }

          // Word metrics (Optimal is 6-10 words)
          let wordScore = 0
          if (wordCount >= 6 && wordCount <= 10) {
               score += 10
               wordScore = 100
          } else if (wordCount > 0) {
               score += 5
               wordScore = 60
          }

          // Capitalization metrics
          if (isAllCaps) {
               score -= 20
          } else if (isTitleCase) {
               score += 5
          }

          // Emojis (Optimal is 1-2)
          if (emojiCount === 1 || emojiCount === 2) {
               score += 10
          } else if (emojiCount > 2) {
               score -= 10
          }

          // Numbers
          if (hasNumber) {
               score += 5
          }

          // Personalization
          if (hasPersonalization) {
               score += 10
          }

          // Punctuation
          if (hasMultipleExclamations || exclamationCount > 2) {
               score -= 15
          } else if (exclamationCount === 1) {
               score += 3
          }

          if (hasMultipleQuestions || questionCount > 2) {
               score -= 10
          } else if (questionCount === 1) {
               score += 3
          }

          // Spam trigger word penalty
          if (foundSpam.length > 0) {
               score -= foundSpam.length * 12
          }

          // Clamp score between 0 and 100
          const finalScore = Math.max(0, Math.min(100, score))

          // Tone & suggestions compilation
          const suggestions = []
          const warnings = []
          const passes = []

          // Length checks
          if (charCount === 0) {
               suggestions.push('Enter a subject line to begin analysis.')
          } else if (charCount < 40) {
               warnings.push(`Too short (${charCount} chars). Add more descriptive details to capture attention.`)
               suggestions.push('Aim for 40-60 characters to balance detail and mobile readability.')
          } else if (charCount > 60) {
               warnings.push(`Too long (${charCount} chars). Subject will get truncated on standard mobile devices.`)
               suggestions.push('Keep it under 60 characters so mobile readers see the full message.')
          } else {
               passes.push('Ideal character length (40-60 chars). Fully readable on almost all mobile and desktop devices.')
          }

          // Word checks
          if (wordCount > 0 && (wordCount < 5 || wordCount > 10)) {
               suggestions.push('Aim for a word count between 6-10 words for maximum impact.')
          } else if (wordCount > 0) {
               passes.push(`Great word count (${wordCount} words).`)
          }

          // Capitalization checks
          if (isAllCaps) {
               warnings.push('Avoid ALL CAPS. It resembles shouting and triggers spam filters.')
          } else {
               passes.push('Appropriate capitalization. Good readability.')
          }

          // Emojis check
          if (emojiCount === 0) {
               suggestions.push('Add a single relevant emoji to boost open rates by 10-15% and pop out in inbox feeds.')
          } else if (emojiCount > 2) {
               warnings.push(`Excessive emojis (${emojiCount} found). Too many emojis look spammy and reduce credibility.`)
          } else {
               passes.push(`Perfect emoji usage (${emojiCount} found). Standard and engaging.`)
          }

          // Number check
          if (!hasNumber && charCount > 0) {
               suggestions.push('Try adding a number or percentage (e.g. "5 tips" or "Save 30%"). Numbers grab eyeballs.')
          } else if (hasNumber) {
               passes.push('Contains a number/metric, which improves engagement and click-through rates.')
          }

          // Personalization check
          if (!hasPersonalization && charCount > 0) {
               suggestions.push('Utilize personalization. Add tags like {{first_name}} or [First Name] to build instant trust.')
          } else if (hasPersonalization) {
               passes.push('Personalization detected. Subscribers respond better to custom fields.')
          }

          // Punctuation check
          if (hasMultipleExclamations || hasMultipleQuestions) {
               warnings.push('Avoid repetitive punctuation like "!!!" or "???". This is a key spam filter trigger.')
          } else {
               passes.push('No excessive punctuation triggers detected.')
          }

          // Spam words check
          if (foundSpam.length > 0) {
               warnings.push(`Spam words detected: ${foundSpam.join(', ')}. This can land your email directly in the Promotions/Spam tab.`)
               suggestions.push('Replace high-risk sales words with softer, benefit-driven alternatives.')
          } else if (charCount > 0) {
               passes.push('Spam-free zone. Avoids common trigger words.')
          }

          // Sentiment rating
          let rating = 'Needs Work'
          let ratingColor = 'text-red-500 bg-red-50'
          let ratingBorder = 'border-red-100'
          if (finalScore >= 80) {
               rating = 'Excellent'
               ratingColor = 'text-emerald-600 bg-emerald-50'
               ratingBorder = 'border-emerald-100'
          } else if (finalScore >= 60) {
               rating = 'Good'
               ratingColor = 'text-amber-600 bg-amber-50'
               ratingBorder = 'border-amber-100'
          }

          // Extract keyword for templates
          let keyword = 'Offer'
          if (s) {
               // Tokenize, remove punctuation, filter stop words & spam words
               const wordsCleaned = s
                    .replace(/[^\w\s]/g, '')
                    .toLowerCase()
                    .split(/\s+/)
                    .filter(w => w.length > 3 && !STOP_WORDS.has(w) && !SPAM_WORDS.includes(w))
               
               if (wordsCleaned.length > 0) {
                    // Grab the longest cleaned word as the primary keyword
                    wordsCleaned.sort((a, b) => b.length - a.length)
                    keyword = wordsCleaned[0]
                    // Capitalize first letter
                    keyword = keyword.charAt(0).toUpperCase() + keyword.slice(1)
               }
          }

          // Generate template proposals
          const templates = SUGGESTION_TEMPLATES.map(t => {
               return {
                    type: t.type,
                    subject: t.formula.replace('[KEYWORD]', keyword)
               }
          })

          return {
               score: finalScore,
               rating,
               ratingColor,
               ratingBorder,
               charCount,
               wordCount,
               emojiCount,
               foundSpam,
               hasPersonalization,
               warnings,
               suggestions,
               passes,
               templates
          }
     }, [subject])

     // Calculate mobile and desktop truncations for Inbox preview
     const inboxData = useMemo(() => {
          const sub = subject || '(No Subject)'
          const body = previewText || '(No Preview Text)'

          // Gmail mobile: Subject cuts off around 35-40 chars, preview cuts off around 45-50 chars
          // Gmail desktop: Total width is shared, usually 120-140 characters combined
          let mobileSubjectLimit = 38
          let mobilePreviewLimit = 50
          let desktopCombinedLimit = 110

          if (previewPlatform === 'apple') {
               mobileSubjectLimit = 42
               mobilePreviewLimit = 65
          } else if (previewPlatform === 'outlook') {
               mobileSubjectLimit = 35
               mobilePreviewLimit = 40
          }

          const trunc = (str, limit) => {
               if (str.length <= limit) return str
               return str.slice(0, limit) + '...'
          }

          return {
               mobileSub: trunc(sub, mobileSubjectLimit),
               mobileBody: trunc(body, mobilePreviewLimit),
               desktopSub: trunc(sub, Math.min(sub.length, 55)),
               desktopBody: trunc(body, Math.max(0, desktopCombinedLimit - Math.min(sub.length, 55)))
          }
     }, [subject, previewText, previewPlatform])

     return (
          <div className="space-y-8">
               
               {/* Primary input panel */}
               <div className="space-y-4">
                    <div>
                         <label htmlFor="subject-input" className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                              Email Subject Line
                         </label>
                         <div className="relative">
                              <input
                                   id="subject-input"
                                   type="text"
                                   className="input-field pr-16"
                                   placeholder="e.g. Master your finances with these 5 quick tips"
                                   value={subject}
                                   onChange={(e) => setSubject(e.target.value)}
                              />
                              <span className={`absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium ${
                                   analysis.charCount > 60 || analysis.charCount < 30 ? 'text-amber-500' : 'text-gray-400'
                              }`}>
                                   {analysis.charCount} / 60
                              </span>
                         </div>
                    </div>

                    <div>
                         <label htmlFor="preview-input" className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                              Preview Text / Preheader <span className="text-gray-400 font-normal">(Optional)</span>
                         </label>
                         <div className="relative">
                              <input
                                   id="preview-input"
                                   type="text"
                                   className="input-field pr-16"
                                   placeholder="e.g. Stop wasting hours on manual spreadsheets. Get our template now."
                                   value={previewText}
                                   onChange={(e) => setPreviewText(e.target.value)}
                              />
                              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-gray-400">
                                   {previewText.length} chars
                              </span>
                         </div>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                         <span className="text-xs text-gray-400 flex items-center gap-1">
                              <MdInfoOutline className="text-sm" />
                              Optimal length is 40-60 characters for best mobile visibility.
                         </span>
                         {(subject || previewText) && (
                              <button
                                   onClick={handleClear}
                                   className="text-xs text-gray-500 hover:text-gray-900 transition-colors flex items-center gap-1 cursor-pointer font-medium"
                              >
                                   <MdRefresh className="text-sm" /> Clear
                              </button>
                         )}
                    </div>
               </div>

               {/* Grid Layout: Main analysis score & breakdown */}
               <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                    
                    {/* Left: Overall score donut and breakdown metrics */}
                    <div className="md:col-span-4 flex flex-col items-center justify-center p-6 border border-gray-100 rounded-xl bg-gray-50/50 text-center">
                         <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">Subject Line Score</h3>
                         
                         {/* Circle dial */}
                         <div className="relative w-32 h-32 mb-4">
                              <svg className="w-full h-full transform -rotate-90">
                                   <circle
                                        cx="64"
                                        cy="64"
                                        r="54"
                                        stroke="#f3f4f6"
                                        strokeWidth="8"
                                        fill="transparent"
                                   />
                                   <circle
                                        cx="64"
                                        cy="64"
                                        r="54"
                                        stroke={
                                             analysis.score >= 80 ? '#10b981' : analysis.score >= 60 ? '#f59e0b' : '#ef4444'
                                        }
                                        strokeWidth="8"
                                        fill="transparent"
                                        strokeDasharray={`${2 * Math.PI * 54}`}
                                        strokeDashoffset={`${2 * Math.PI * 54 * (1 - analysis.score / 100)}`}
                                        className="transition-all duration-500 ease-out"
                                        strokeLinecap="round"
                                   />
                              </svg>
                              <div className="absolute inset-0 flex flex-col items-center justify-center">
                                   <span className="text-3xl font-bold tracking-tight text-gray-900">{analysis.score}</span>
                                   <span className="text-[10px] font-semibold text-gray-400 uppercase">out of 100</span>
                              </div>
                         </div>

                         {/* Rating bubble */}
                         <div className={`px-4 py-1.5 rounded-full text-xs font-semibold border ${analysis.ratingBorder} ${analysis.ratingColor}`}>
                              {analysis.rating} Rating
                         </div>
                    </div>

                    {/* Right: Checklist metrics */}
                    <div className="md:col-span-8 space-y-4">
                         <div className="border border-gray-100 rounded-xl p-5 bg-white space-y-3">
                              <h3 className="text-sm font-semibold text-gray-900 border-b border-gray-50 pb-2 flex items-center gap-2">
                                   <MdEmail className="text-gray-400 text-lg" />
                                   Subject Quality Check
                              </h3>
                              
                              <div className="grid grid-cols-2 gap-x-4 gap-y-3.5 text-xs sm:text-sm">
                                   <div className="flex items-center justify-between border-b border-gray-50 pb-1.5">
                                        <span className="text-gray-500">Characters</span>
                                        <span className="font-semibold text-gray-900">{analysis.charCount}</span>
                                   </div>
                                   <div className="flex items-center justify-between border-b border-gray-50 pb-1.5">
                                        <span className="text-gray-500">Words</span>
                                        <span className="font-semibold text-gray-900">{analysis.wordCount}</span>
                                   </div>
                                   <div className="flex items-center justify-between border-b border-gray-50 pb-1.5">
                                        <span className="text-gray-500">Emojis</span>
                                        <span className={`font-semibold ${analysis.emojiCount > 2 ? 'text-amber-600' : 'text-gray-900'}`}>
                                             {analysis.emojiCount}
                                        </span>
                                   </div>
                                   <div className="flex items-center justify-between border-b border-gray-50 pb-1.5">
                                        <span className="text-gray-500">Spam words</span>
                                        <span className={`font-semibold ${analysis.foundSpam.length > 0 ? 'text-red-500' : 'text-emerald-600'}`}>
                                             {analysis.foundSpam.length}
                                        </span>
                                   </div>
                              </div>

                              {/* Highlight flagged spam words */}
                              {analysis.foundSpam.length > 0 && (
                                   <div className="p-3 bg-red-50 border border-red-100 rounded-lg text-xs text-red-700 flex flex-col gap-1">
                                        <span className="font-semibold">⚠️ Flagged Spam Triggers:</span>
                                        <span className="italic">"{analysis.foundSpam.join('", "')}"</span>
                                   </div>
                              )}
                         </div>
                    </div>
               </div>

               {/* Detailed checklist */}
               <div className="border border-gray-100 rounded-xl p-5 bg-white space-y-4">
                    <h3 className="text-sm font-semibold text-gray-900 border-b border-gray-50 pb-2">Analysis Breakdown</h3>
                    
                    <div className="space-y-3">
                         {analysis.passes.map((pass, i) => (
                              <div key={`pass-${i}`} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-600">
                                   <MdCheckCircle className="text-emerald-500 text-lg flex-shrink-0 mt-0.5" />
                                   <span>{pass}</span>
                              </div>
                         ))}

                         {analysis.warnings.map((warn, i) => (
                              <div key={`warn-${i}`} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-600">
                                   <MdError className="text-red-500 text-lg flex-shrink-0 mt-0.5" />
                                   <span className="font-medium text-gray-800">{warn}</span>
                              </div>
                         ))}

                         {analysis.suggestions.map((sug, i) => (
                              <div key={`sug-${i}`} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-600">
                                   <MdWarning className="text-amber-500 text-lg flex-shrink-0 mt-0.5" />
                                   <span>{sug}</span>
                              </div>
                         ))}
                    </div>
               </div>

               {/* Inbox simulator */}
               <div className="border border-gray-100 rounded-xl p-5 bg-white space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-50 pb-3 gap-3">
                         <div>
                              <h3 className="text-sm font-semibold text-gray-900">Real-Time Inbox Preview</h3>
                              <p className="text-xs text-gray-400 mt-0.5">See how readers view your subject and preview text in their inbox</p>
                         </div>
                         
                         {/* Toggle Controls */}
                         <div className="flex items-center gap-2 self-start sm:self-center">
                              {/* Platform selectors */}
                              <div className="flex rounded-lg bg-gray-100 p-0.5 border border-gray-100">
                                   {['gmail', 'apple', 'outlook'].map((p) => (
                                        <button
                                             key={p}
                                             onClick={() => setPreviewPlatform(p)}
                                             className={`px-2.5 py-1 text-[10px] font-semibold rounded-md uppercase transition-colors cursor-pointer ${
                                                  previewPlatform === p 
                                                       ? 'bg-white text-gray-900 shadow-xs' 
                                                       : 'text-gray-500 hover:text-gray-900'
                                             }`}
                                        >
                                             {p}
                                        </button>
                                   ))}
                              </div>

                              {/* Device selectors */}
                              <div className="flex rounded-lg bg-gray-100 p-0.5 border border-gray-100">
                                   <button
                                        onClick={() => setPreviewDevice('mobile')}
                                        className={`p-1 rounded-md transition-colors cursor-pointer ${
                                             previewDevice === 'mobile' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-500 hover:text-gray-900'
                                        }`}
                                        title="Mobile view"
                                   >
                                        <MdPhoneIphone className="text-base" />
                                   </button>
                                   <button
                                        onClick={() => setPreviewDevice('desktop')}
                                        className={`p-1 rounded-md transition-colors cursor-pointer ${
                                             previewDevice === 'desktop' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-500 hover:text-gray-900'
                                        }`}
                                        title="Desktop view"
                                   >
                                        <MdDesktopWindows className="text-base" />
                                   </button>
                              </div>
                         </div>
                    </div>

                    {/* Inbox Simulator Window */}
                    <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 sm:p-6 overflow-hidden">
                         
                         {/* GMAIL SIMULATION */}
                         {previewPlatform === 'gmail' && (
                              <div className="bg-white border border-gray-200/80 rounded-lg shadow-xs overflow-hidden max-w-md mx-auto">
                                   
                                   {/* Top Inbox Header */}
                                   <div className="bg-gray-50 px-3.5 py-2.5 border-b border-gray-100 text-xs text-gray-400 flex items-center justify-between">
                                        <span className="font-semibold text-gray-600">Primary Inbox</span>
                                        <span>Today</span>
                                   </div>

                                   {/* Mobile view */}
                                   {previewDevice === 'mobile' ? (
                                        <div className="p-3.5 flex gap-3 hover:bg-gray-50/50 transition-colors">
                                             {/* Circular Avatar */}
                                             <div className="w-9 h-9 rounded-full bg-red-100 text-red-600 font-bold flex items-center justify-center text-sm flex-shrink-0">
                                                  L
                                             </div>
                                             {/* Message snippet */}
                                             <div className="min-w-0 flex-1 space-y-0.5">
                                                  <div className="flex items-center justify-between">
                                                       <span className="text-xs font-bold text-gray-900">LegTools Team</span>
                                                       <span className="text-[10px] text-gray-400 font-medium">10:46 AM</span>
                                                  </div>
                                                  <div className="text-xs font-bold text-gray-900 truncate">
                                                       {inboxData.mobileSub}
                                                  </div>
                                                  <p className="text-xs text-gray-400 truncate pr-4">
                                                       {inboxData.mobileBody}
                                                  </p>
                                             </div>
                                             {/* Star Icon */}
                                             <div className="flex-shrink-0 self-center">
                                                  <MdOutlineStarBorder className="text-gray-300 text-lg" />
                                             </div>
                                        </div>
                                   ) : (
                                        /* Desktop view */
                                        <div className="p-3.5 flex items-center gap-4 hover:bg-gray-50/50 transition-colors text-xs border-b border-gray-50">
                                             <div className="flex items-center gap-2 flex-shrink-0 text-gray-300">
                                                  <input type="checkbox" className="rounded-sm border-gray-300 cursor-default" readOnly />
                                                  <MdOutlineStarBorder className="text-lg" />
                                             </div>
                                             <span className="font-bold text-gray-900 w-32 flex-shrink-0 truncate">LegTools Team</span>
                                             
                                             <div className="flex-1 min-w-0 truncate">
                                                  <span className="font-bold text-gray-900">{inboxData.desktopSub}</span>
                                                  <span className="text-gray-400 mx-2">—</span>
                                                  <span className="text-gray-400">{inboxData.desktopBody}</span>
                                             </div>
                                             <span className="text-[10px] text-gray-400 font-semibold flex-shrink-0 ml-4">10:46 AM</span>
                                        </div>
                                   )}
                              </div>
                         )}

                         {/* APPLE MAIL SIMULATION */}
                         {previewPlatform === 'apple' && (
                              <div className="bg-white border border-gray-200/80 rounded-lg shadow-xs overflow-hidden max-w-md mx-auto">
                                   
                                   <div className="bg-gray-50 px-3.5 py-2.5 border-b border-gray-100 text-xs text-gray-400 flex items-center justify-between">
                                        <span className="font-semibold text-gray-600">All Inboxes</span>
                                        <span>Updated Just Now</span>
                                   </div>

                                   {/* Mobile view */}
                                   {previewDevice === 'mobile' ? (
                                        <div className="p-3.5 border-b border-gray-100 space-y-1 relative hover:bg-gray-50/50">
                                             <div className="flex items-center justify-between">
                                                  <span className="text-xs font-bold text-gray-900">LegTools Team</span>
                                                  <span className="text-xs text-gray-400">10:46 AM</span>
                                             </div>
                                             <div className="text-xs font-semibold text-gray-900 truncate pr-6">
                                                  {inboxData.mobileSub}
                                             </div>
                                             <p className="text-xs text-gray-400 line-clamp-2 pr-4 leading-relaxed">
                                                  {inboxData.mobileBody}
                                             </p>
                                             {/* Blue read dot indicator */}
                                             <div className="absolute left-1.5 top-5 w-2 h-2 bg-blue-500 rounded-full" />
                                        </div>
                                   ) : (
                                        /* Desktop view */
                                        <div className="p-3.5 flex items-start gap-3 border-b border-gray-100 hover:bg-gray-50/50 text-xs">
                                             <div className="w-2 h-2 bg-blue-500 rounded-full mt-1.5 flex-shrink-0" />
                                             <div className="flex-1 min-w-0 space-y-0.5">
                                                  <div className="flex justify-between font-bold text-gray-900">
                                                       <span>LegTools Team</span>
                                                       <span className="font-normal text-gray-400">10:46 AM</span>
                                                  </div>
                                                  <div className="font-semibold text-gray-900 truncate">
                                                       {inboxData.desktopSub}
                                                  </div>
                                                  <p className="text-gray-400 truncate">
                                                       {inboxData.desktopBody}
                                                  </p>
                                             </div>
                                        </div>
                                   )}
                              </div>
                         )}

                         {/* OUTLOOK SIMULATION */}
                         {previewPlatform === 'outlook' && (
                              <div className="bg-white border border-gray-200/80 rounded-lg shadow-xs overflow-hidden max-w-md mx-auto">
                                   
                                   <div className="bg-[#0078d4]/10 px-3.5 py-2.5 border-b border-gray-100 text-xs flex items-center justify-between text-[#0078d4] font-semibold">
                                        <span>Focused Inbox</span>
                                        <span className="text-gray-400 font-normal">Filter</span>
                                   </div>

                                   {/* Mobile view */}
                                   {previewDevice === 'mobile' ? (
                                        <div className="p-3.5 flex gap-3 border-b border-gray-100 hover:bg-gray-50/50 relative">
                                             {/* Outlook Letter Circle */}
                                             <div className="w-8 h-8 rounded-full bg-[#0078d4]/10 text-[#0078d4] font-bold flex items-center justify-center text-xs flex-shrink-0">
                                                  LT
                                             </div>
                                             <div className="min-w-0 flex-1 space-y-0.5">
                                                  <div className="flex justify-between items-baseline">
                                                       <span className="text-xs font-bold text-gray-900">LegTools Team</span>
                                                       <span className="text-[10px] text-gray-400">Fri 10:46 AM</span>
                                                  </div>
                                                  <div className="text-xs font-bold text-[#0078d4] truncate">
                                                       {inboxData.mobileSub}
                                                  </div>
                                                  <p className="text-xs text-gray-400 truncate">
                                                       {inboxData.mobileBody}
                                                  </p>
                                             </div>
                                             {/* Left blue highlight stripe */}
                                             <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#0078d4]" />
                                        </div>
                                   ) : (
                                        /* Desktop view */
                                        <div className="p-3 border-b border-gray-100 hover:bg-gray-50/50 text-xs flex items-center gap-3 relative">
                                             <div className="w-1 absolute left-0 top-0 bottom-0 bg-[#0078d4]" />
                                             <div className="w-32 flex-shrink-0 font-bold text-gray-900 truncate">LegTools Team</div>
                                             <div className="flex-1 min-w-0 truncate">
                                                  <span className="font-bold text-gray-900">{inboxData.desktopSub}</span>
                                                  <span className="text-gray-400 mx-1.5">—</span>
                                                  <span className="text-gray-400">{inboxData.desktopBody}</span>
                                             </div>
                                             <span className="text-[10px] text-gray-400 flex-shrink-0 ml-3">10:46 AM</span>
                                        </div>
                                   )}
                              </div>
                         )}

                         <p className="text-center text-[10px] text-gray-400 mt-3 italic">
                              *Preview simulation widths are approximate and vary based on user screen sizes and font settings.
                         </p>
                    </div>
               </div>

               {/* AI Copywriting Recommendations */}
               {subject.trim().length > 0 && (
                    <div className="border border-gray-100 rounded-xl p-5 bg-white space-y-4">
                         <div>
                              <h3 className="text-sm font-semibold text-gray-900">High-Converting Alternatives</h3>
                              <p className="text-xs text-gray-400 mt-0.5">
                                   We analyzed your topic keywords and generated these optimized copywriting frameworks:
                              </p>
                         </div>

                         <div className="space-y-3">
                              {analysis.templates.map((tpl, idx) => (
                                   <div 
                                        key={`tpl-${idx}`} 
                                        className="p-3.5 border border-gray-100 rounded-xl hover:border-gray-300 transition-all bg-gray-50/20 flex items-center justify-between gap-4"
                                   >
                                        <div className="min-w-0">
                                             <span className="inline-block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">
                                                  {tpl.type}
                                             </span>
                                             <p className="text-xs sm:text-sm font-semibold text-gray-900 truncate">
                                                  {tpl.subject}
                                             </p>
                                        </div>

                                        <button
                                             onClick={() => handleCopy(tpl.subject, `tpl-${idx}`)}
                                             className="btn-primary py-1.5 px-3 flex-shrink-0 flex items-center gap-1.5 bg-gray-100 hover:bg-gray-200 text-gray-800 text-[10px] sm:text-xs"
                                        >
                                             {copiedText === `tpl-${idx}` ? (
                                                  <>
                                                       <MdDone className="text-emerald-600 text-sm" />
                                                       <span className="text-emerald-700 font-semibold">Copied</span>
                                                  </>
                                             ) : (
                                                  <>
                                                       <MdContentCopy className="text-gray-500 text-sm" />
                                                       <span>Copy</span>
                                                  </>
                                             )}
                                        </button>
                                   </div>
                              ))}
                         </div>
                    </div>
               )}

               {/* ConvertKit Affiliate Promotion banner */}
               <div className="border border-[#e1523d]/10 rounded-xl p-5 bg-linear-to-r from-[#e1523d]/5 to-transparent flex flex-col sm:flex-row items-center gap-5 justify-between">
                    <div className="space-y-1.5 text-center sm:text-left">
                         <span className="inline-block text-[10px] font-bold text-[#e1523d] uppercase tracking-wider bg-[#e1523d]/10 px-2 py-0.5 rounded">
                              Recommended Platform
                         </span>
                         <h3 className="text-sm font-semibold text-gray-900">Ready to send your email newsletter?</h3>
                         <p className="text-xs text-gray-500 max-w-md">
                              Grow your audience and drive sales with ConvertKit's powerful automation builder. Start sending beautiful emails for free.
                         </p>
                    </div>

                    <a 
                         href="https://convertkit.com?lmref=legtools_placeholder" 
                         target="_blank" 
                         rel="noopener noreferrer" 
                         className="btn-primary bg-[#e1523d] hover:bg-[#c93f2c] flex-shrink-0 text-center"
                    >
                         Try ConvertKit Free
                    </a>
               </div>

          </div>
     )
}
