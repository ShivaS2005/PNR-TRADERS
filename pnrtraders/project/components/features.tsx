'use client';

import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Tag,
  Store,
  Headset,
  Truck,
  type LucideIcon,
} from 'lucide-react';
import { FEATURES } from '@/lib/data';

const ICONS: Record<string, LucideIcon> = {
  ShieldCheck,
  Tag,
  Store,
  Headset,
  Truck,
};

export default function Features() {
  return (
    <section className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why PNR Traders"
          title="Built on Trust, Delivered with Quality"
          subtitle="Five reasons contractors, electricians and builders across Madurai choose us."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {FEATURES.map((f, i) => {
            const Icon = ICONS[f.icon] ?? ShieldCheck;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-2xl glass p-6 transition-shadow hover:shadow-card-glow"
              >
                <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-orange-500/10 blur-2xl transition-opacity group-hover:opacity-100 opacity-40" />
                <div className="relative">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500/20 to-orange-600/10 ring-1 ring-orange-500/30">
                    <Icon className="h-6 w-6 text-orange-400" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-semibold text-white">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {f.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  center = true,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  center?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6 }}
      className={center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}
    >
      <span className="inline-flex items-center gap-2 rounded-full glass-orange px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-orange-300">
        {eyebrow}
      </span>
      <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-slate-400">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
