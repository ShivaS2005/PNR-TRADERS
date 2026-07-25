'use client';

import { motion } from 'framer-motion';
import { BRANDS } from '@/lib/data';
import { SectionHeading } from './features';

// Wordmark-style brand tiles rendered with the brand name as the logo.
// Uses a per-brand accent colour to give each tile a distinct identity.
const BRAND_STYLES: Record<string, { color: string; bg: string }> = {
  Finolex: { color: '#f97316', bg: 'rgba(249,115,22,0.10)' },
  Supreme: { color: '#60a5fa', bg: 'rgba(96,165,250,0.10)' },
  Legrand: { color: '#22d3ee', bg: 'rgba(34,211,238,0.10)' },
  Philips: { color: '#facc15', bg: 'rgba(250,204,21,0.10)' },
  Havells: { color: '#fb7185', bg: 'rgba(251,113,133,0.10)' },
  Polycab: { color: '#f59e0b', bg: 'rgba(245,158,11,0.10)' },
  'RR Kabel': { color: '#34d399', bg: 'rgba(52,211,153,0.10)' },
  Kundan: { color: '#c084fc', bg: 'rgba(192,132,252,0.10)' },
  CERA: { color: '#f472b6', bg: 'rgba(244,114,182,0.10)' },
  Parryware: { color: '#38bdf8', bg: 'rgba(56,189,248,0.10)' },
  Ashirvad: { color: '#4ade80', bg: 'rgba(74,222,128,0.10)' },
  Meera: { color: '#fbbf24', bg: 'rgba(251,191,36,0.10)' },
};

export default function Brands() {
  return (
    <section id="brands" className="relative py-20 sm:py-24">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/[0.02] to-transparent" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Partners"
          title="Authorized Dealer of Leading Brands"
          subtitle="We stock genuine products from India's most trusted manufacturers across electrical, plumbing and hardware."
        />

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {BRANDS.map((b, i) => {
            const style = BRAND_STYLES[b.name] ?? {
              color: '#f97316',
              bg: 'rgba(249,115,22,0.10)',
            };
            return (
              <motion.div
                key={b.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                whileHover={{ y: -5, scale: 1.03 }}
                className="group relative flex aspect-[5/3] items-center justify-center overflow-hidden rounded-2xl glass"
              >
                <div
                  className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{ background: style.bg }}
                />
                <div className="relative text-center">
                  <div
                    className="font-display text-lg font-bold tracking-tight transition-colors sm:text-xl"
                    style={{ color: style.color }}
                  >
                    {b.name}
                  </div>
                  <div className="mt-1 text-[10px] uppercase tracking-[0.18em] text-slate-500">
                    {b.category.join(' · ')}
                  </div>
                </div>
                <div className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100" style={{ background: style.color }} />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
