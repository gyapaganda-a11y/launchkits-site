/**
 * LaunchKits Site Framework
 * https://launchkits.dev
 * MIT License
 */

import type { SitePreset } from '@/lib/presets'

export function FAQ({ preset }: { preset: SitePreset }) {
  if (preset.faqs.length === 0) return null
  return (
    <section id="faq" className="py-20 px-4 bg-gray-50">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-14">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          {preset.faqs.map((faq, i) => (
            <details key={i} className="bg-white rounded-xl border border-gray-100 shadow-sm group">
              <summary className="px-6 py-4 cursor-pointer text-gray-900 font-medium text-sm flex items-center justify-between list-none">
                {faq.q}
                <span className="text-gray-400 group-open:rotate-180 transition-transform ml-4">&#9662;</span>
              </summary>
              <div className="px-6 pb-4 text-sm text-gray-600 leading-relaxed">
                {faq.a}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
