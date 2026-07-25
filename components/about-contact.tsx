'use client';

import { motion } from 'framer-motion';
import { MapPin, Phone, MessageCircle, Instagram, Clock, Navigation } from 'lucide-react';
import { BUSINESS, WHATSAPP_ENQUIRE } from '@/lib/data';
import { SectionHeading } from './features';

export function About() {
  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Copy */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
          >
            <SectionHeading
              center={false}
              eyebrow="About Us"
              title="Your Trusted Partner in Madurai"
            />
            <p className="mt-5 text-base leading-relaxed text-slate-300">
              PNR Traders is a trusted wholesale and retail supplier in Madurai
              offering premium Electrical, Plumbing, Hardware and Building
              Materials from leading brands. We combine competitive prices with
              expert customer support to serve contractors, electricians,
              plumbers and home owners across Tamil Nadu.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                { k: 'Wholesale & Retail', v: 'Flexible buying for every need' },
                { k: 'Genuine Brands', v: 'Only authentic, warranted stock' },
                { k: 'Expert Guidance', v: 'Technical support from our team' },
                { k: 'Fast Local Delivery', v: 'Across Madurai & nearby areas' },
              ].map((item) => (
                <div
                  key={item.k}
                  className="rounded-2xl glass p-4"
                >
                  <div className="text-sm font-semibold text-white">{item.k}</div>
                  <div className="mt-1 text-xs text-slate-400">{item.v}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Visual card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="absolute -inset-4 rounded-3xl bg-orange-500/10 blur-3xl" />
            <div className="relative overflow-hidden rounded-3xl glass-strong shadow-card-glow">
              <img
                src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80"
                alt="PNR Traders showroom"
                className="h-72 w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="font-display text-2xl font-bold text-white">
                  Serving Madurai with Pride
                </div>
                <p className="mt-1 text-sm text-slate-300">
                  Electrical · Plumbing · Hardware · Building Materials
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const contactItems = [
    {
      icon: Phone,
      label: 'Phone',
      value: BUSINESS.phone,
      href: `tel:+91${BUSINESS.phone}`,
    },
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      value: BUSINESS.whatsapp,
      href: WHATSAPP_ENQUIRE,
    },
    {
      icon: Instagram,
      label: 'Instagram',
      value: '@pnrtraders.in',
      href: BUSINESS.instagram,
    },
    {
      icon: MapPin,
      label: 'Location',
      value: BUSINESS.location,
      href: BUSINESS.maps,
    },
  ];

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get in Touch"
          title="Contact PNR Traders"
          subtitle="Reach out for quotes, product availability or expert guidance. We're here to help."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {/* Contact cards */}
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {contactItems.map((c, i) => (
                <motion.a
                  key={c.label}
                  href={c.href}
                  target={c.label === 'Instagram' || c.label === 'Location' ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="group flex items-center gap-4 rounded-2xl glass p-5 transition-shadow hover:shadow-card-glow"
                >
                  <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500/20 to-orange-600/10 ring-1 ring-orange-500/30">
                    <c.icon className="h-5 w-5 text-orange-400" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs uppercase tracking-wider text-slate-500">
                      {c.label}
                    </div>
                    <div className="truncate text-sm font-semibold text-white">
                      {c.value}
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Hours */}
            <div className="flex items-center gap-4 rounded-2xl glass p-5">
              <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500/20 to-orange-600/10 ring-1 ring-orange-500/30">
                <Clock className="h-5 w-5 text-orange-400" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-slate-500">
                  Business Hours
                </div>
                <div className="text-sm font-semibold text-white">
                  Mon – Sat: 9:00 AM – 8:00 PM
                </div>
                <div className="text-xs text-slate-400">Sunday: By appointment</div>
              </div>
            </div>

            {/* Map link */}
            <a
              href={BUSINESS.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-4 text-sm font-semibold text-white shadow-orange-glow transition-all hover:bg-orange-500"
            >
              <Navigation className="h-4 w-4" />
              Get Directions on Google Maps
            </a>
          </div>

          {/* Map embed */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-3xl glass-strong shadow-card-glow"
          >
            <iframe
              title="PNR Traders location on Google Maps"
              src="https://www.google.com/maps?q=PNR+Traders+Madurai+Tamil+Nadu&output=embed"
              className="h-full min-h-[360px] w-full"
              style={{ border: 0, filter: 'invert(0.9) hue-rotate(180deg) contrast(0.9)' }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10 rounded-3xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
