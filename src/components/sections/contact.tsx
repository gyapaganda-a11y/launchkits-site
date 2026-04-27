/**
 * LaunchKits Site Framework
 * https://launchkits.dev
 * MIT License
 */
'use client'

import { useState } from 'react'
import type { SitePreset } from '@/lib/presets'
import { Mail, Phone, MapPin, Send } from 'lucide-react'

export function Contact({ preset }: { preset: SitePreset }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('sending')
    const form = new FormData(e.currentTarget)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.get('name'),
          email: form.get('email'),
          phone: form.get('phone'),
          message: form.get('message'),
        }),
      })
      setStatus(res.ok ? 'sent' : 'error')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-14">Get in Touch</h2>
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact info */}
          <div className="space-y-6">
            {preset.phone && (
              <div className="flex items-center gap-3">
                <Phone size={20} className="text-gray-400" />
                <a href={`tel:${preset.phone.replace(/\D/g, '')}`} className="text-gray-700 hover:text-gray-900">{preset.phone}</a>
              </div>
            )}
            {preset.email && (
              <div className="flex items-center gap-3">
                <Mail size={20} className="text-gray-400" />
                <a href={`mailto:${preset.email}`} className="text-gray-700 hover:text-gray-900">{preset.email}</a>
              </div>
            )}
            {preset.address && (
              <div className="flex items-start gap-3">
                <MapPin size={20} className="text-gray-400 mt-0.5" />
                <span className="text-gray-700">{preset.address}</span>
              </div>
            )}
            {preset.address && (
              <div className="mt-6 rounded-xl overflow-hidden border border-gray-100 h-64">
                <iframe
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(preset.address)}&output=embed`}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            )}
          </div>

          {/* Contact form */}
          <div>
            {status === 'sent' ? (
              <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
                <p className="text-green-800 font-semibold">Message sent!</p>
                <p className="text-green-600 text-sm mt-2">We'll get back to you as soon as possible.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text" name="name" placeholder="Your Name" required
                  className="w-full px-4 py-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-200"
                />
                <input
                  type="email" name="email" placeholder="Your Email" required
                  className="w-full px-4 py-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-200"
                />
                <input
                  type="tel" name="phone" placeholder="Phone (optional)"
                  className="w-full px-4 py-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-200"
                />
                <textarea
                  name="message" placeholder="Your Message" rows={4} required
                  className="w-full px-4 py-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-200 resize-vertical"
                />
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 text-white text-sm font-semibold rounded-lg transition-colors disabled:opacity-50"
                  style={{ backgroundColor: preset.accentColor }}
                >
                  <Send size={16} />
                  {status === 'sending' ? 'Sending...' : 'Send Message'}
                </button>
                {status === 'error' && <p className="text-red-500 text-sm text-center">Something went wrong. Please try again.</p>}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
