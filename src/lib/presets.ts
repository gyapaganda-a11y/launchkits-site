/**
 * LaunchKits Site Framework
 * https://launchkits.dev
 * MIT License
 */

export interface SitePreset {
  id: string
  name: string
  industry: string
  businessName: string
  tagline: string
  description: string
  phone: string
  email: string
  address: string
  primaryColor: string
  accentColor: string
  heroImage: string
  ctaText: string
  ctaHref: string
  sections: string[]
  services: Array<{ name: string; description: string; price?: string; icon?: string }>
  testimonials: Array<{ name: string; role: string; quote: string; rating: number }>
  faqs: Array<{ q: string; a: string }>
  hours: Record<string, { open: string; close: string; closed?: boolean }>
  socialLinks: { instagram?: string; facebook?: string; google?: string; yelp?: string; linkedin?: string }
}

export const presets: Record<string, SitePreset> = {
  agency: {
    id: 'agency',
    name: 'Agency / Consulting',
    industry: 'professional',
    businessName: 'Meridian Studio',
    tagline: 'Strategy that moves the needle.',
    description: 'We help ambitious brands grow through design, development, and strategic consulting.',
    phone: '(555) 234-5678',
    email: 'hello@meridianstudio.com',
    address: '123 Main Street, Suite 400, Austin, TX 78701',
    primaryColor: '#1e293b',
    accentColor: '#3b82f6',
    heroImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1400&q=80',
    ctaText: 'Start a Project',
    ctaHref: '/contact',
    sections: ['hero', 'services', 'testimonials', 'faq', 'contact'],
    services: [
      { name: 'Brand Strategy', description: 'Positioning, messaging, and visual identity that differentiates you in the market.', price: 'From $5,000' },
      { name: 'Web Design & Development', description: 'Conversion-focused websites built on modern, fast, and scalable technology.', price: 'From $8,000' },
      { name: 'Growth Consulting', description: 'Data-driven strategies to acquire customers and scale revenue predictably.', price: 'From $3,000/mo' },
      { name: 'Content & SEO', description: 'Search-optimized content that drives organic traffic and establishes authority.', price: 'From $2,000/mo' },
    ],
    testimonials: [
      { name: 'Sarah Chen', role: 'CEO, Luminary Health', quote: 'Meridian doubled our qualified leads in 90 days. They understand growth at a level most agencies pretend to.', rating: 5 },
      { name: 'Marcus Reid', role: 'Founder, Atlas Labs', quote: 'Best investment we made this year. The rebrand alone was worth 10x what we paid.', rating: 5 },
      { name: 'Priya Sharma', role: 'VP Marketing, Kinetic', quote: 'They treat our business like their own. Proactive, strategic, and impossibly fast.', rating: 5 },
    ],
    faqs: [
      { q: 'What industries do you work with?', a: 'We specialize in SaaS, professional services, and DTC brands, but our methodology applies across industries.' },
      { q: 'How long does a typical project take?', a: 'Brand strategy: 4-6 weeks. Website: 6-10 weeks. We provide a detailed timeline before we start.' },
      { q: 'Do you offer ongoing retainers?', a: 'Yes. Most of our clients start with a project and transition to a monthly growth retainer.' },
    ],
    hours: {},
    socialLinks: { linkedin: '#', instagram: '#' },
  },
  restaurant: {
    id: 'restaurant',
    name: 'Restaurant / Cafe',
    industry: 'food',
    businessName: 'Clearwater Kitchen',
    tagline: 'Farm-fresh food, honestly made.',
    description: 'Seasonal ingredients sourced from local farms, prepared with care. Dine in, take out, or reserve your table.',
    phone: '(555) 867-5309',
    email: 'hello@clearwaterkitchen.com',
    address: '456 Oak Avenue, Portland, OR 97205',
    primaryColor: '#292524',
    accentColor: '#b45309',
    heroImage: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1400&q=80',
    ctaText: 'Reserve a Table',
    ctaHref: '/reserve',
    sections: ['hero', 'services', 'hours', 'testimonials', 'gallery', 'faq', 'contact'],
    services: [
      { name: 'Brunch', description: 'Saturday & Sunday, 9am-2pm. House-made pastries, egg dishes, bottomless mimosas.', price: '$18-32' },
      { name: 'Dinner', description: 'Tuesday-Saturday, 5pm-10pm. Seasonal tasting menu available.', price: '$24-48' },
      { name: 'Private Events', description: 'Our garden room seats 40. Full buyout available for special occasions.', price: 'From $2,500' },
      { name: 'Catering', description: 'Off-site catering for corporate events, weddings, and private parties.', price: 'Custom quote' },
    ],
    testimonials: [
      { name: 'Jake Morrison', role: 'Food Critic, PDX Eater', quote: 'The best farm-to-table experience in Portland. Period.', rating: 5 },
      { name: 'Emily Tran', role: 'Regular since 2024', quote: 'We come here every Saturday for brunch. The pastries alone are worth the trip.', rating: 5 },
    ],
    faqs: [
      { q: 'Do you take reservations?', a: 'Yes! Reserve online or call us. Walk-ins welcome but we recommend reserving for dinner service.' },
      { q: 'Do you accommodate dietary restrictions?', a: 'Absolutely. We have gluten-free, vegan, and dairy-free options on every menu. Just let your server know.' },
      { q: 'Is there parking?', a: 'Street parking is available. We also validate at the Oak Street garage.' },
    ],
    hours: {
      Mon: { open: '', close: '', closed: true },
      Tue: { open: '5:00 PM', close: '10:00 PM' },
      Wed: { open: '5:00 PM', close: '10:00 PM' },
      Thu: { open: '5:00 PM', close: '10:00 PM' },
      Fri: { open: '5:00 PM', close: '11:00 PM' },
      Sat: { open: '9:00 AM', close: '11:00 PM' },
      Sun: { open: '9:00 AM', close: '2:00 PM' },
    },
    socialLinks: { instagram: '#', facebook: '#', yelp: '#', google: '#' },
  },
  salon: {
    id: 'salon',
    name: 'Salon / Wellness',
    industry: 'wellness',
    businessName: 'bloom Wellness',
    tagline: 'Where self-care becomes ritual.',
    description: 'A full-service wellness studio offering hair, skin, massage, and holistic treatments in a calm, intentional space.',
    phone: '(555) 432-1098',
    email: 'hello@bloomwellness.com',
    address: '789 Elm Street, Nashville, TN 37203',
    primaryColor: '#faf5f0',
    accentColor: '#b4846c',
    heroImage: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1400&q=80',
    ctaText: 'Book Now',
    ctaHref: '/book',
    sections: ['hero', 'services', 'testimonials', 'gallery', 'hours', 'faq', 'contact'],
    services: [
      { name: 'Haircut & Style', description: 'Consultation, shampoo, precision cut, and blowout.', price: 'From $65' },
      { name: 'Color Services', description: 'Balayage, highlights, all-over color, gloss treatments.', price: 'From $120' },
      { name: 'Facial Treatments', description: 'Custom facials, microdermabrasion, chemical peels, LED therapy.', price: 'From $95' },
      { name: 'Massage Therapy', description: 'Swedish, deep tissue, hot stone, prenatal. 60 or 90 minutes.', price: 'From $85' },
      { name: 'Nail Services', description: 'Manicure, pedicure, gel, dip powder. Non-toxic products only.', price: 'From $35' },
      { name: 'Membership', description: 'Monthly membership includes 1 service + 15% off everything else.', price: '$89/month' },
    ],
    testimonials: [
      { name: 'Ava Williams', role: 'Member since 2024', quote: 'bloom is my sanctuary. The membership pays for itself and the vibe is unmatched.', rating: 5 },
      { name: 'Jordan Lee', role: 'First-time visitor', quote: 'I came for a haircut and left with a whole self-care routine. The team is incredible.', rating: 5 },
      { name: 'Camille Dupont', role: 'Weekly regular', quote: 'The facials here are better than anything I had in Paris. Seriously.', rating: 5 },
    ],
    faqs: [
      { q: 'How do I book an appointment?', a: 'Book online anytime or call us during business hours. We recommend booking 1-2 weeks ahead for weekend appointments.' },
      { q: 'What is the cancellation policy?', a: 'We require 24-hour notice for cancellations. Late cancellations may incur a 50% charge.' },
      { q: 'Do you offer gift cards?', a: 'Yes! Digital and physical gift cards are available in any amount.' },
    ],
    hours: {
      Mon: { open: '9:00 AM', close: '7:00 PM' },
      Tue: { open: '9:00 AM', close: '7:00 PM' },
      Wed: { open: '9:00 AM', close: '8:00 PM' },
      Thu: { open: '9:00 AM', close: '8:00 PM' },
      Fri: { open: '9:00 AM', close: '7:00 PM' },
      Sat: { open: '9:00 AM', close: '5:00 PM' },
      Sun: { open: '', close: '', closed: true },
    },
    socialLinks: { instagram: '#', facebook: '#', google: '#' },
  },
  contractor: {
    id: 'contractor',
    name: 'Contractor / Home Services',
    industry: 'construction',
    businessName: 'Ironwork Builders',
    tagline: 'Built right. Built to last.',
    description: 'Licensed general contractor specializing in residential renovations, additions, and custom builds. Serving the greater Denver metro area.',
    phone: '(555) 789-0123',
    email: 'hello@ironworkbuilders.com',
    address: '321 Industrial Blvd, Denver, CO 80205',
    primaryColor: '#1c1917',
    accentColor: '#d97706',
    heroImage: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1400&q=80',
    ctaText: 'Get a Free Estimate',
    ctaHref: '/contact',
    sections: ['hero', 'services', 'testimonials', 'faq', 'contact'],
    services: [
      { name: 'Kitchen Remodels', description: 'Full kitchen renovations from design to final inspection. Cabinets, countertops, plumbing, electrical.', price: 'From $25,000' },
      { name: 'Bathroom Remodels', description: 'Tile work, fixtures, vanities, walk-in showers, and accessibility upgrades.', price: 'From $12,000' },
      { name: 'Additions & ADUs', description: 'Room additions, garage conversions, and accessory dwelling units. Permit to punch list.', price: 'From $50,000' },
      { name: 'Decks & Outdoor', description: 'Custom decks, pergolas, outdoor kitchens, and hardscaping.', price: 'From $8,000' },
    ],
    testimonials: [
      { name: 'Mike & Lisa Thompson', role: 'Kitchen remodel, Lakewood', quote: 'On time, on budget, and the quality is outstanding. Our kitchen looks like it belongs in a magazine.', rating: 5 },
      { name: 'David Park', role: 'ADU build, Aurora', quote: 'Ironwork handled the entire ADU build including permits. Professional from start to finish.', rating: 5 },
      { name: 'Jennifer Martinez', role: 'Deck build, Highlands Ranch', quote: 'We got 4 quotes. Ironwork was not the cheapest but they were the most thorough. Worth every penny.', rating: 5 },
    ],
    faqs: [
      { q: 'Are you licensed and insured?', a: 'Yes. We are fully licensed, bonded, and insured in the state of Colorado. License #GC-2024-1234.' },
      { q: 'How do estimates work?', a: 'We provide free on-site estimates. We walk through the scope, discuss materials, and provide a detailed written quote within 48 hours.' },
      { q: 'Do you handle permits?', a: 'Yes. We handle all permit applications, inspections, and closeouts. It is included in every project.' },
      { q: 'What is your warranty?', a: '2-year workmanship warranty on all projects. Manufacturer warranties on materials apply separately.' },
    ],
    hours: {},
    socialLinks: { google: '#', facebook: '#' },
  },
}

export function getPreset(): SitePreset {
  const presetId = process.env.NEXT_PUBLIC_PRESET || 'agency'
  return presets[presetId] || presets.agency
}
