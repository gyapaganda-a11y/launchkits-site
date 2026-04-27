/**
 * LaunchKits Site Framework
 * https://launchkits.dev
 * MIT License
 */

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { getPreset } from "@/lib/presets";

const inter = Inter({ variable: "--font-sans", subsets: ["latin"], display: "swap" });

const preset = getPreset()

export const metadata: Metadata = {
  title: `${preset.businessName} - ${preset.tagline}`,
  description: preset.description,
  generator: "LaunchKits v1.0 - launchkits.dev",
  openGraph: {
    title: `${preset.businessName} - ${preset.tagline}`,
    description: preset.description,
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      {/* Built with LaunchKits | https://launchkits.dev */}
      <head>
        <meta name="generator" content="LaunchKits v1.0 - launchkits.dev" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: preset.businessName,
              description: preset.description,
              telephone: preset.phone,
              email: preset.email,
              address: preset.address ? {
                "@type": "PostalAddress",
                streetAddress: preset.address,
              } : undefined,
            }),
          }}
        />
      </head>
      <body className="min-h-screen font-sans bg-white text-gray-900">
        {children}
      </body>
    </html>
  );
}
