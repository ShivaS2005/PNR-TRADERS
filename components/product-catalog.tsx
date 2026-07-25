'use client';

import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  MessageCircle,
  X,
  Package,
  SlidersHorizontal,
  Zap,
  Droplet,
  Wrench,
  CheckCircle2,
  Layers,
} from 'lucide-react';
import {
  PRODUCTS,
  type Product,
  type Category,
  WHATSAPP_PRODUCT,
} from '@/lib/data';
import { SectionHeading } from './features';
import { ProductModal } from './product-modal';

const CATEGORIES: { key: Category | 'All'; label: string; icon: typeof Zap }[] = [
  { key: 'All', label: 'All', icon: Layers },
  { key: 'Electrical', label: 'Electrical', icon: Zap },
  { key: 'Plumbing', label: 'Plumbing', icon: Droplet },
  { key: 'Hardware', label: 'Hardware', icon: Wrench },
];

const SECTION_IDS: Record<Category, string> = {
  Electrical: 'electrical',
  Plumbing: 'plumbing',
  Hardware: 'hardware',
};

const availabilityStyle: Record<Product['availability'], string> = {
  'In Stock': 'text-emerald-400 bg-emerald-500/10 ring-emerald-500/30',
  'Limited Stock': 'text-amber-400 bg-amber-500/10 ring-amber-500/30',
  'Made to Order': 'text-sky-400 bg-sky-500/10 ring-sky-500/30',
};

export function ProductCatalog() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<Category | 'All'>('All');
  const [selected, setSelected] = useState<Product | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const inCat = category === 'All' || p.category === category;
      if (!inCat) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.brands.some((b) => b.toLowerCase().includes(q)) ||
        p.description.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  // Group by category for display
  const groups = useMemo(() => {
    const map = new Map<Category, Product[]>();
    for (const p of filtered) {
      if (!map.has(p.category)) map.set(p.category, []);
      map.get(p.category)!.push(p);
    }
    return map;
  }, [filtered]);

  const counts = useMemo(
    () => ({
      All: PRODUCTS.length,
      Electrical: PRODUCTS.filter((p) => p.category === 'Electrical').length,
      Plumbing: PRODUCTS.filter((p) => p.category === 'Plumbing').length,
      Hardware: PRODUCTS.filter((p) => p.category === 'Hardware').length,
    }),
    []
  );

  return (
    <section id="catalog" className="relative py-20 sm:py-24">
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Product Catalog"
          title="Browse Our Full Range"
          subtitle="150+ products across Electrical, Plumbing and Hardware — all genuine, all in stock. Search by name, brand or category."
        />

        {/* Search + filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mt-10 max-w-3xl"
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products, brands or categories..."
              className="w-full rounded-2xl glass-strong py-4 pl-12 pr-12 text-sm text-white placeholder:text-slate-500 outline-none transition-all focus:border-orange-500/50 focus:ring-2 focus:ring-orange-500/20"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                aria-label="Clear search"
              >
                <X className="h-5 w-5" />
              </button>
            )}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
              <SlidersHorizontal className="h-3.5 w-3.5" /> Filter:
            </span>
            {CATEGORIES.map((c) => {
              const active = category === c.key;
              return (
                <button
                  key={c.key}
                  onClick={() => setCategory(c.key)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-all ${
                    active
                      ? 'bg-primary text-white shadow-orange-glow'
                      : 'glass text-slate-300 hover:text-white'
                  }`}
                >
                  <c.icon className="h-4 w-4" />
                  {c.label}
                  <span
                    className={`ml-1 rounded-full px-1.5 py-0.5 text-[10px] ${
                      active ? 'bg-white/20' : 'bg-white/5'
                    }`}
                  >
                    {counts[c.key]}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Results */}
        {filtered.length === 0 ? (
          <div className="mt-16 text-center">
            <Package className="mx-auto h-12 w-12 text-slate-600" />
            <p className="mt-4 text-lg font-medium text-slate-300">
              No products found
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Try a different search term or category.
            </p>
          </div>
        ) : (
          <div className="mt-14 space-y-16">
            {(['Electrical', 'Plumbing', 'Hardware'] as Category[])
              .filter((cat) => groups.has(cat))
              .map((cat) => (
                <div key={cat} id={SECTION_IDS[cat]}>
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-2xl font-bold text-white">
                      <span className="text-gradient-orange">{cat}</span>{' '}
                      Products
                    </h3>
                    <span className="text-sm text-slate-400">
                      {groups.get(cat)!.length} items
                    </span>
                  </div>
                  <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {groups.get(cat)!.map((p, i) => (
                      <ProductCard
                        key={p.id}
                        product={p}
                        index={i}
                        onClick={() => setSelected(p)}
                      />
                    ))}
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>

      <ProductModal product={selected} onClose={() => setSelected(null)} />
    </section>
  );
}

function ProductCard({
  product,
  index,
  onClick,
}: {
  product: Product;
  index: number;
  onClick: () => void;
}) {
  const enquire = WHATSAPP_PRODUCT(product.name, product.category);
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.3) }}
      className="group relative flex flex-col overflow-hidden rounded-2xl glass transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-glow hover:border-orange-500/30"
    >
      {/* Image */}
      <button
        onClick={onClick}
        className="relative aspect-[4/3] w-full overflow-hidden bg-white/5"
        aria-label={`View ${product.name} details`}
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
        <span
          className={`absolute right-3 top-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold ring-1 ${availabilityStyle[product.availability]}`}
        >
          <CheckCircle2 className="h-3 w-3" />
          {product.availability}
        </span>
        <span className="absolute left-3 top-3 rounded-full bg-background/70 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-orange-300 backdrop-blur">
          {product.category}
        </span>
      </button>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4">
        <h4 className="font-display text-base font-semibold text-white">
          {product.name}
        </h4>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-400">
          {product.description}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {product.brands.slice(0, 3).map((b) => (
            <span
              key={b}
              className="rounded-md bg-white/5 px-2 py-0.5 text-[10px] font-medium text-slate-300"
            >
              {b}
            </span>
          ))}
          {product.brands.length > 3 && (
            <span className="rounded-md bg-white/5 px-2 py-0.5 text-[10px] font-medium text-slate-500">
              +{product.brands.length - 3}
            </span>
          )}
        </div>

        <div className="mt-4 flex items-center gap-2 pt-1">
          <button
            onClick={onClick}
            className="flex-1 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/10"
          >
            Details
          </button>
          <a
            href={enquire}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-primary px-3 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-orange-500"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            Enquire
          </a>
        </div>
      </div>
    </motion.article>
  );
}
