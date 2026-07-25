'use client';

import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  MessageCircle,
  CheckCircle2,
  Wrench,
  Layers,
  Building2,
} from 'lucide-react';
import { useEffect } from 'react';
import { type Product, WHATSAPP_PRODUCT } from '@/lib/data';

const availabilityStyle: Record<Product['availability'], string> = {
  'In Stock': 'text-emerald-400 bg-emerald-500/10 ring-emerald-500/30',
  'Limited Stock': 'text-amber-400 bg-amber-500/10 ring-amber-500/30',
  'Made to Order': 'text-sky-400 bg-sky-500/10 ring-sky-500/30',
};

export function ProductModal({
  product,
  onClose,
}: {
  product: Product | null;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    if (product) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKey);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-end justify-center bg-background/80 p-0 backdrop-blur-md sm:items-center sm:p-6"
        >
          <motion.div
            initial={{ y: 60, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.98 }}
            transition={{ type: 'spring', damping: 26, stiffness: 280 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-t-3xl glass-strong shadow-card-glow sm:rounded-3xl"
          >
            <button
              onClick={onClose}
              className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-background/60 text-white backdrop-blur transition-colors hover:bg-background/90"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid max-h-[90vh] grid-cols-1 overflow-y-auto md:grid-cols-2">
              {/* Image */}
              <div className="relative aspect-square w-full bg-white/5 md:aspect-auto">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <span
                  className={`absolute left-4 top-4 inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold ring-1 ${availabilityStyle[product.availability]}`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {product.availability}
                </span>
              </div>

              {/* Content */}
              <div className="p-6 sm:p-8">
                <span className="inline-flex rounded-full glass-orange px-3 py-1 text-xs font-semibold uppercase tracking-wider text-orange-300">
                  {product.category}
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold text-white">
                  {product.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {product.description}
                </p>

                {/* Specs */}
                <div className="mt-6">
                  <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
                    <Layers className="h-4 w-4 text-orange-400" />
                    Specifications
                  </h4>
                  <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {product.specs.map((s) => (
                      <li
                        key={s}
                        className="flex items-center gap-2 rounded-lg bg-white/5 px-3 py-2 text-xs text-slate-300"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Applications */}
                <div className="mt-5">
                  <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
                    <Building2 className="h-4 w-4 text-orange-400" />
                    Applications
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {product.applications.map((a) => (
                      <span
                        key={a}
                        className="rounded-lg bg-white/5 px-3 py-1.5 text-xs text-slate-300"
                      >
                        {a}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Brands */}
                <div className="mt-5">
                  <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
                    <Wrench className="h-4 w-4 text-orange-400" />
                    Available Brands
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {product.brands.map((b) => (
                      <span
                        key={b}
                        className="rounded-lg bg-gradient-to-r from-orange-500/15 to-transparent px-3 py-1.5 text-xs font-medium text-orange-200 ring-1 ring-orange-500/20"
                      >
                        {b}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <a
                  href={WHATSAPP_PRODUCT(product.name, product.category)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 text-sm font-semibold text-white shadow-orange-glow transition-all hover:bg-orange-500"
                >
                  <MessageCircle className="h-5 w-5" />
                  Enquire on WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
