'use client'

import { useState } from 'react'
import { MdMessage, MdCheckCircle, MdError } from 'react-icons/md'

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Feedback',
    message: '',
  })
  const [status, setStatus] = useState(null) // 'success' or 'error'

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error')
      return
    }
    // Simulate form submission
    setStatus('success')
    setFormData({
      name: '',
      email: '',
      subject: 'Feedback',
      message: '',
    })
  }

  return (
    <div className="md:col-span-7 bg-white p-6 rounded-xl border border-gray-100 shadow-sm space-y-4">
      <h2 className="text-sm font-bold text-gray-900 flex items-center gap-1.5 uppercase tracking-wide">
        <MdMessage className="text-gray-500" />
        Send a Message
      </h2>

      {status === 'success' && (
        <div className="bg-green-50 border border-green-100 text-green-800 p-3 rounded-lg flex items-center gap-2 text-xs">
          <MdCheckCircle className="text-green-600 flex-shrink-0" size={16} />
          Thank you! Your message has been sent successfully. We will get back to you soon.
        </div>
      )}

      {status === 'error' && (
        <div className="bg-red-50 border border-red-100 text-red-800 p-3 rounded-lg flex items-center gap-2 text-xs">
          <MdError className="text-red-600 flex-shrink-0" size={16} />
          Please fill in all required fields.
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="John Doe"
            className="input-field py-2 text-xs sm:text-sm"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
            Email Address <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="john@example.com"
            className="input-field py-2 text-xs sm:text-sm"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
            Topic
          </label>
          <select
            value={formData.subject}
            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
            className="input-field py-2 text-xs sm:text-sm"
          >
            <option value="Feedback">General Feedback</option>
            <option value="Tool Suggestion">Suggest a New Calculator</option>
            <option value="Bug Report">Report a Calculator Issue</option>
            <option value="Advertising">Advertising / Partnership</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
            Your Message <span className="text-red-500">*</span>
          </label>
          <textarea
            rows="4"
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            placeholder="Type your message here..."
            className="input-field py-2 text-xs sm:text-sm resize-none"
            required
          />
        </div>

        <button type="submit" className="btn-primary w-full py-2.5 cursor-pointer">
          Send Message
        </button>
      </form>
    </div>
  )
}
