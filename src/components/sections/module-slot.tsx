/**
 * LaunchKits Site Framework
 * https://launchkits.dev
 * MIT License
 *
 * Module Slot: A graceful placeholder for LaunchKits modules.
 * When the corresponding module is installed via the assembler,
 * this component gets replaced with the real module UI.
 *
 * launchkits:module-slot
 */

import { Sparkles } from 'lucide-react'

interface ModuleSlotProps {
  moduleName: string
  moduleId: string
  description: string
  ctaText: string
}

export function ModuleSlot({ moduleName, moduleId, description, ctaText }: ModuleSlotProps) {
  return (
    <section className="py-16 px-4 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-600 text-xs font-medium rounded-full mb-4">
          <Sparkles size={12} />
          Available with {moduleName} module
        </div>
        <h3 className="text-2xl font-bold text-gray-900">{ctaText}</h3>
        <p className="mt-3 text-gray-600">{description}</p>
        <a
          href={`https://launchkits.dev/tools/${moduleId}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 mt-6 px-6 py-3 bg-gray-900 text-white text-sm font-semibold rounded-lg hover:bg-gray-800 transition-colors"
        >
          Add {moduleName} Module
        </a>
      </div>
    </section>
  )
}
