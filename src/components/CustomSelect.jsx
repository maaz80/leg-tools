'use client'

import { useState, useRef, useEffect } from 'react'

export default function CustomSelect({ value, onChange, options, placeholder = null, className = "", id }) {
     const [isOpen, setIsOpen] = useState(false)
     const [focusedIndex, setFocusedIndex] = useState(-1)
     
     const containerRef = useRef(null)
     const triggerRef = useRef(null)
     const optionsRef = useRef([])

     const selectedOption = options.find(o => o.value === value)

     // List of all choices including placeholder if present
     const allOptions = placeholder 
          ? [{ value: "", label: placeholder, isPlaceholder: true }, ...options]
          : options

     const activeIndex = allOptions.findIndex(o => o.value === value)

     // Close dropdown on click outside
     useEffect(() => {
          function handleClickOutside(event) {
               if (containerRef.current && !containerRef.current.contains(event.target)) {
                    setIsOpen(false)
               }
          }
          document.addEventListener('mousedown', handleClickOutside)
          return () => document.removeEventListener('mousedown', handleClickOutside)
     }, [])

     // Manage focus and index when dropdown opens
     useEffect(() => {
          if (isOpen) {
               // Focus the active/selected option, or first option if none is selected
               const indexToFocus = activeIndex !== -1 ? activeIndex : 0
               setFocusedIndex(indexToFocus)
               // Delay slightly to allow rendering before focusing
               setTimeout(() => {
                    if (optionsRef.current[indexToFocus]) {
                         optionsRef.current[indexToFocus].focus()
                    }
               }, 10)
          } else {
               setFocusedIndex(-1)
          }
     }, [isOpen, activeIndex])

     const handleKeyDown = (e) => {
          switch (e.key) {
               case 'Enter':
               case ' ':
                    e.preventDefault()
                    if (!isOpen) {
                         setIsOpen(true)
                    } else if (focusedIndex !== -1) {
                         const opt = allOptions[focusedIndex]
                         onChange(opt.value)
                         setIsOpen(false)
                         triggerRef.current.focus()
                    }
                    break
               case 'ArrowDown':
                    e.preventDefault()
                    if (!isOpen) {
                         setIsOpen(true)
                    } else {
                         const nextIndex = (focusedIndex + 1) % allOptions.length
                         setFocusedIndex(nextIndex)
                         optionsRef.current[nextIndex]?.focus()
                    }
                    break
               case 'ArrowUp':
                    e.preventDefault()
                    if (!isOpen) {
                         setIsOpen(true)
                    } else {
                         const prevIndex = (focusedIndex - 1 + allOptions.length) % allOptions.length
                         setFocusedIndex(prevIndex)
                         optionsRef.current[prevIndex]?.focus()
                    }
                    break
               case 'Escape':
                    e.preventDefault()
                    setIsOpen(false)
                    triggerRef.current.focus()
                    break
               case 'Tab':
                    setIsOpen(false)
                    break
               default:
                    break
          }
     }

     const handleOptionKeyDown = (e, index, opt) => {
          switch (e.key) {
               case 'Enter':
               case ' ':
                    e.preventDefault()
                    onChange(opt.value)
                    setIsOpen(false)
                    triggerRef.current.focus()
                    break
               case 'ArrowDown':
                    e.preventDefault()
                    const nextIndex = (index + 1) % allOptions.length
                    setFocusedIndex(nextIndex)
                    optionsRef.current[nextIndex]?.focus()
                    break
               case 'ArrowUp':
                    e.preventDefault()
                    const prevIndex = (index - 1 + allOptions.length) % allOptions.length
                    setFocusedIndex(prevIndex)
                    optionsRef.current[prevIndex]?.focus()
                    break
               case 'Escape':
                    e.preventDefault()
                    setIsOpen(false)
                    triggerRef.current.focus()
                    break
               case 'Tab':
                    setIsOpen(false)
                    break
               default:
                    break
          }
     }

     return (
          <div ref={containerRef} className="relative w-full" onKeyDown={handleKeyDown}>
               <button
                    id={id}
                    ref={triggerRef}
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-haspopup="listbox"
                    aria-expanded={isOpen}
                    className={`${className} flex items-center justify-between cursor-pointer text-left w-full pr-9 relative`}
               >
                    <span className="truncate">{selectedOption ? selectedOption.label : placeholder}</span>
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                         <svg className={`h-4 w-4 text-gray-400 transition-transform flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                         </svg>
                    </span>
               </button>
               
               {isOpen && (
                    <div 
                         role="listbox"
                         aria-label={placeholder || "Select option"}
                         className="absolute left-0 right-0 mt-1 max-h-60 overflow-y-auto z-40 bg-white border border-gray-200 rounded-xl shadow-lg py-1 [&::-webkit-scrollbar]:hidden"
                         style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                    >
                         {allOptions.map((opt, index) => {
                              const isSelected = opt.value === value
                              return (
                                   <button
                                        key={opt.value}
                                        ref={el => optionsRef.current[index] = el}
                                        type="button"
                                        role="option"
                                        aria-selected={isSelected}
                                        onClick={() => {
                                             onChange(opt.value)
                                             setIsOpen(false)
                                             triggerRef.current.focus()
                                        }}
                                        onKeyDown={(e) => handleOptionKeyDown(e, index, opt)}
                                        className={`w-full text-left px-4 py-2.5 text-xs sm:text-sm transition-colors flex items-center justify-between cursor-pointer focus:outline-hidden focus:bg-gray-100 ${
                                             isSelected
                                                  ? 'bg-gray-900 text-white font-medium focus:bg-gray-900!'
                                                  : opt.isPlaceholder
                                                       ? 'text-gray-400 italic hover:bg-gray-50 border-b border-gray-100'
                                                       : 'text-gray-700 hover:bg-gray-50'
                                        }`}
                                   >
                                        <span className="truncate">{opt.label}</span>
                                        {isSelected && (
                                             <svg className="w-4 h-4 text-white flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                             </svg>
                                        )}
                                   </button>
                              )
                         })}
                    </div>
               )}
          </div>
     )
}
