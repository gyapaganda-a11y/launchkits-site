/**
 * LaunchKits Site Framework
 * https://launchkits.dev
 * MIT License
 */

import type { SitePreset } from '@/lib/presets'

export function Hero({ preset }: { preset: SitePreset }) {
  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${preset.heroImage})` }}
      >
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
          {preset.tagline}
        </h1>
        <p className="mt-6 text-lg sm:text-xl text-white/80 max-w-2xl mx-auto">
          {preset.description}
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={preset.ctaHref}
            className="px-8 py-3.5 text-base font-semibold text-white rounded-lg transition-all hover:scale-105"
            style={{ backgroundColor: preset.accentColor }}
          >
            {preset.ctaText}
          </a>
          <a
            href="#services"
            className="px-8 py-3.5 text-base font-semibold text-white border border-white/30 rounded-lg hover:bg-white/10 transition-colors"
          >
            Learn More
          </a>
        </div>
      </div>
    </section>
  )
}
