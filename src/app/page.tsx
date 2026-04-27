/**
 * LaunchKits Site Framework
 * https://launchkits.dev
 * MIT License
 */

import { getPreset } from "@/lib/presets";
import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { Testimonials } from "@/components/sections/testimonials";
import { FAQ } from "@/components/sections/faq";
import { Hours } from "@/components/sections/hours";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";
import { Nav } from "@/components/sections/nav";
import { ModuleSlot } from "@/components/sections/module-slot";

export default function HomePage() {
  const p = getPreset();

  const sectionMap: Record<string, React.ReactNode> = {
    hero: <Hero key="hero" preset={p} />,
    services: <Services key="services" preset={p} />,
    testimonials: <Testimonials key="testimonials" preset={p} />,
    faq: <FAQ key="faq" preset={p} />,
    hours: Object.keys(p.hours).length > 0 ? <Hours key="hours" preset={p} /> : null,
    contact: <Contact key="contact" preset={p} />,
    gallery: null, // placeholder for future gallery section
  };

  return (
    <>
      <Nav preset={p} />
      <main>
        {p.sections.map((section) => sectionMap[section] || null)}

        {/* launchkits:module-slot:booking */}
        <ModuleSlot
          moduleName="Booking"
          moduleId="booking"
          description="Let customers book appointments, classes, or services directly from your website."
          ctaText="Book Now"
        />

        {/* launchkits:module-slot:invoicing */}
        <ModuleSlot
          moduleName="Online Payments"
          moduleId="invoicing"
          description="Send invoices and accept payments online. Stripe-powered, PCI compliant."
          ctaText="Pay Invoice"
        />
      </main>
      <Footer preset={p} />
    </>
  );
}
