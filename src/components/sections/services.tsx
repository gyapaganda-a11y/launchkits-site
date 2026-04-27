/**
 * LaunchKits Site Framework
 * https://launchkits.dev
 * MIT License
 */

import type { SitePreset } from '@/lib/presets'

export function Services({ preset }: { preset: SitePreset }) {
  return (
    <section id="services" className="py-20 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">What We Offer</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Everything you need, nothing you don't.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {preset.services.map((service, i) => (
            <div
              key={i}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
              <h3 className="text-lg font-semibold text-gray-900">{service.name}</h3>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">{service.description}</p>
              {service.price && (
                <p className="mt-4 text-sm font-semibold" style={{ color: preset.accentColor }}>
                  {service.price}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
