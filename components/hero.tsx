'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, ArrowRight, Zap, Droplet, Wrench } from 'lucide-react';
import { LogoWordmark, Logo } from './logo';
import { WHATSAPP_ENQUIRE } from '@/lib/data';

const STATS = [
  { value: 150, suffix: '+', label: 'Products' },
  { value: 12, suffix: '+', label: 'Leading Brands' },
  { value: 500, suffix: '+', label: 'Happy Clients' },
  { value: 10, suffix: '+', label: 'Years Experience' },
];

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-24">
      {/* Background image with gradient overlays */}
      <div className="absolute inset-0">
        {/* Unsplash: modern construction site at dusk */}
        <img
          src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=2000&q=80"
          alt="Modern construction site"
          className="h-full w-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/85 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent" />
        <div className="absolute inset-0 bg-radial-orange" />
        <div className="absolute inset-0 bg-grid opacity-40" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left: copy */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-orange-300"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-orange-500" />
              </span>
              Authorized Dealer of Leading Brands
            </motion.div>

            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mt-6"
            >
              <div className="flex items-center gap-4">
                <Logo className="h-16 w-16 drop-shadow-2xl" />
                <div>
                  <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                    PNR <span className="text-gradient-orange">TRADERS</span>
                  </h1>
                  <p className="mt-1 text-sm font-medium uppercase tracking-[0.25em] text-slate-300">
                    Madurai, Tamil Nadu
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-8 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              Everything You Need for{' '}
              <span className="text-gradient-orange">Electrical, Plumbing</span>{' '}
              & <span className="text-gradient-white">Hardware Solutions</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              Your trusted wholesale & retail supplier of Electrical, Plumbing,
              Hardware and Building Materials — from leading brands, at
              competitive prices, with expert support.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <a
                href="#catalog"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-white shadow-orange-glow transition-all hover:bg-orange-500"
              >
                View Products
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href={WHATSAPP_ENQUIRE}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-xl glass-strong px-6 py-3.5 text-sm font-semibold text-white transition-all hover:border-orange-500/40"
              >
                <MessageCircle className="h-4 w-4 text-green-400" />
                WhatsApp Now
              </a>
            </motion.div>

            {/* Category chips */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="mt-8 flex flex-wrap gap-2.5"
            >
              {[
                { icon: Zap, label: 'Electrical' },
                { icon: Droplet, label: 'Plumbing' },
                { icon: Wrench, label: 'Hardware' },
              ].map((c) => (
                <a
                  key={c.label}
                  href={`#${c.label.toLowerCase()}`}
                  className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:text-orange-300"
                >
                  <c.icon className="h-3.5 w-3.5 text-orange-400" />
                  {c.label}
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right: floating stat card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="hidden lg:col-span-5 lg:block"
          >
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-orange-500/10 blur-2xl" />
              <div className="relative glass-strong rounded-3xl p-7 shadow-card-glow">
                <div className="grid grid-cols-2 gap-4">
                  {STATS.map((s, i) => (
                    <motion.div
                      key={s.label}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.6 + i * 0.1 }}
                      className="rounded-2xl bg-white/5 p-5 text-center"
                    >
                      <div className="font-display text-3xl font-extrabold text-gradient-orange">
                        <Counter value={s.value} suffix={s.suffix} />
                      </div>
                      <div className="mt-1 text-xs uppercase tracking-wider text-slate-400">
                        {s.label}
                      </div>
                    </motion.div>
                  ))}
                </div>
                <div className="mt-5 rounded-2xl bg-gradient-to-r from-orange-500/15 to-transparent p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500/20">
                      <MessageCircle className="h-5 w-5 text-orange-400" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white">
                        Need a quote today?
                      </div>
                      <div className="text-xs text-slate-400">
                        Chat with our team on WhatsApp
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2"
      >
        <div className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-white/20 p-1.5">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            className="h-2 w-1 rounded-full bg-orange-400"
          />
        </div>
      </motion.div>
    </section>
  );
}

function Counter({ value, suffix }: { value: number; suffix: string }) {
  return (
    <motion.span
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      <CountUp end={value} />
      {suffix}
    </motion.span>
  );
}

function CountUp({ end }: { end: number }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const dur = 1600;
    const tick = (now: number) => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(eased * end));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [end]);
  return <>{n}</>;
}
