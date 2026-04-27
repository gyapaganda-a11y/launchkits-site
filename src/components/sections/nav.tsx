/**
 * LaunchKits Site Framework
 * https://launchkits.dev
 * MIT License
 */

import type { SitePreset } from '@/lib/presets'
import { Phone, Mail, Menu } from 'lucide-react'

export function Nav({ preset }: { preset: SitePreset }) {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="/" className="text-xl font-bold text-gray-900">
            {preset.businessName}
          </a>
          <nav className="hidden md:flex items-center gap-8">
            {preset.sections.includes('services') && <a href="#services" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">Services</a>}
            {preset.sections.includes('testimonials') && <a href="#testimonials" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">Reviews</a>}
            {preset.sections.includes('faq') && <a href="#faq" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">FAQ</a>}
            <a href="#contact" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">Contact</a>
            <a
              href={preset.ctaHref}
              className="px-5 py-2 text-sm font-semibold text-white rounded-lg transition-colors"
              style={{ backgroundColor: preset.accentColor }}
            >
              {preset.ctaText}
            </a>
          </nav>
          {preset.phone && (
            <a href={`tel:${preset.phone.replace(/\D/g, '')}`} className="hidden lg:flex items-center gap-1.5 text-sm text-gray-500">
              <Phone size={14} /> {preset.phone}
            </a>
          )}
        </div>
      </div>
    </header>
  )
}
