/**
 * LaunchKits Site Framework
 * https://launchkits.dev
 * MIT License
 */

import type { SitePreset } from '@/lib/presets'
import { Package } from 'lucide-react'

export function Footer({ preset }: { preset: SitePreset }) {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-gray-400 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-white font-bold text-lg">{preset.businessName}</p>
            {preset.address && <p className="text-sm mt-1">{preset.address}</p>}
          </div>
          <div className="flex items-center gap-4">
            {preset.phone && <a href={`tel:${preset.phone.replace(/\D/g, '')}`} className="text-sm hover:text-white transition-colors">{preset.phone}</a>}
            {preset.email && <a href={`mailto:${preset.email}`} className="text-sm hover:text-white transition-colors">{preset.email}</a>}
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs">&copy; {year} {preset.businessName}. All rights reserved.</p>
          <a
            href="https://launchkits.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-[11px] text-gray-500 hover:text-gray-400 transition-colors"
          >
            <Package size={10} />
            Built with LaunchKits
          </a>
        </div>
      </div>
    </footer>
  )
}
