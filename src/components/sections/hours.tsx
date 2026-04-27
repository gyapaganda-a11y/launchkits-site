/**
 * LaunchKits Site Framework
 * https://launchkits.dev
 * MIT License
 */

import type { SitePreset } from '@/lib/presets'
import { Clock } from 'lucide-react'

const dayOrder = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export function Hours({ preset }: { preset: SitePreset }) {
  if (Object.keys(preset.hours).length === 0) return null
  return (
    <section className="py-20 px-4">
      <div className="max-w-xl mx-auto text-center">
        <Clock size={32} className="mx-auto text-gray-400 mb-4" />
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Hours</h2>
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          {dayOrder.map(day => {
            const h = preset.hours[day]
            if (!h) return null
            return (
              <div key={day} className="flex items-center justify-between px-6 py-3 border-b border-gray-50 last:border-0">
                <span className="font-medium text-gray-900 text-sm">{day}</span>
                <span className={`text-sm ${h.closed ? 'text-gray-400' : 'text-gray-600'}`}>
                  {h.closed ? 'Closed' : `${h.open} - ${h.close}`}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
