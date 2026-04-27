/**
 * LaunchKits Site Framework
 * https://launchkits.dev
 * MIT License
 */

import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white text-gray-900">
      <h1 className="text-6xl font-bold text-gray-200">404</h1>
      <p className="mt-4 text-lg text-gray-500">Page not found</p>
      <Link href="/" className="mt-6 px-6 py-2 bg-gray-900 text-white rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors">
        Back to Home
      </Link>
      <p className="mt-12 text-[10px] text-gray-300">
        Powered by <a href="https://launchkits.dev" target="_blank" rel="noopener noreferrer" className="hover:text-gray-400 underline">LaunchKits</a>
      </p>
    </div>
  )
}
