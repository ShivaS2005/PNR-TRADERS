'use client';

import { MessageCircle, Instagram, MapPin, Phone, ArrowUp, Zap, Droplet, Wrench } from 'lucide-react';
import { BUSINESS, WHATSAPP_ENQUIRE, BRANDS } from '@/lib/data';
import { LogoWordmark } from './logo';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Brands', href: '#brands' },
  { label: 'Contact', href: '#contact' },
];

const CATEGORIES = [
  { label: 'Electrical', href: '#electrical', icon: Zap },
  { label: 'Plumbing', href: '#plumbing', icon: Droplet },
  { label: 'Hardware', href: '#hardware', icon: Wrench },
];

const SOCIALS = [
  { label: 'WhatsApp', href: WHATSAPP_ENQUIRE, icon: MessageCircle },
  { label: 'Instagram', href: BUSINESS.instagram, icon: Instagram },
  { label: 'Google Maps', href: BUSINESS.maps, icon: MapPin },
  { label: 'Phone', href: `tel:+91${BUSINESS.phone}`, icon: Phone },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-background">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange-500/50 to-transparent" />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <LogoWordmark />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              Your trusted partner for Electrical, Plumbing & Hardware solutions
              in Madurai, Tamil Nadu.
            </p>
            <div className="mt-5 flex gap-2.5">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.label !== 'Phone' ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl glass text-slate-300 transition-all hover:bg-primary hover:text-white"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-sm text-slate-400 transition-colors hover:text-orange-300"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Categories
            </h4>
            <ul className="mt-4 space-y-2.5">
              {CATEGORIES.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    className="inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-orange-300"
                  >
                    <c.icon className="h-3.5 w-3.5 text-orange-400" />
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Brands */}
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Brands We Carry
            </h4>
            <ul className="mt-4 flex flex-wrap gap-2">
              {BRANDS.map((b) => (
                <li key={b.name}>
                  <a
                    href="#brands"
                    className="rounded-lg bg-white/5 px-2.5 py-1 text-xs text-slate-300 transition-colors hover:bg-orange-500/20 hover:text-orange-200"
                  >
                    {b.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-6 sm:flex-row">
          <p className="text-xs text-slate-500">
            © 2026 PNR TRADERS. All rights reserved.
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-2 rounded-xl glass px-4 py-2 text-xs font-medium text-slate-300 transition-colors hover:text-white"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
