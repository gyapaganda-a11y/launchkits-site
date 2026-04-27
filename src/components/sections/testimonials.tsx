/**
 * LaunchKits Site Framework
 * https://launchkits.dev
 * MIT License
 */

import type { SitePreset } from '@/lib/presets'

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={`text-sm ${i < count ? 'text-amber-400' : 'text-gray-200'}`}>&#9733;</span>
      ))}
    </div>
  )
}

export function Testimonials({ preset }: { preset: SitePreset }) {
  if (preset.testimonials.length === 0) return null
  return (
    <section id="testimonials" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">What People Say</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {preset.testimonials.map((t, i) => (
            <div key={i} className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
              <Stars count={t.rating} />
              <p className="mt-4 text-gray-700 leading-relaxed italic">"{t.quote}"</p>
              <div className="mt-4 pt-4 border-t border-gray-50">
                <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
                <p className="text-xs text-gray-500">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
