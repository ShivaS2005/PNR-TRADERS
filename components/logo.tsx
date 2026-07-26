'use client';

import { useState } from 'react';

export function Logo({ className = 'h-10 w-10' }: { className?: string }) {
  const [imgError, setImgError] = useState(false);

  if (!imgError) {
    return (
      <img
        src="/images/pnr-traders-logo.jpg"
        alt="PNR Traders logo"
        className={`${className} rounded-[14px] object-contain`}
        onError={() => setImgError(true)}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="PNR Traders logo"
    >
      <defs>
        <linearGradient id="pnr-orange" x1="0" y1="0" x2="64" y2="64">
          <stop stopColor="#fb923c" />
          <stop offset="1" stopColor="#ea580c" />
        </linearGradient>
        <linearGradient id="pnr-navy" x1="0" y1="0" x2="64" y2="64">
          <stop stopColor="#0b1a33" />
          <stop offset="1" stopColor="#020617" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="14" fill="url(#pnr-navy)" stroke="url(#pnr-orange)" strokeWidth="2" />
      {/* Lightning bolt + water drop fusion mark */}
      <path d="M34 10 L18 36 H29 L26 54 L46 26 H33 Z" fill="url(#pnr-orange)" />
      <circle cx="20" cy="48" r="3" fill="#e2e8f0" opacity="0.9" />
    </svg>
  );
}

export function LogoWordmark({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <Logo className="h-9 w-9 shrink-0" />
      <div className="leading-none">
        <div className="font-display text-lg font-bold tracking-tight text-white">
          PNR <span className="text-gradient-orange">TRADERS</span>
        </div>
        <div className="mt-0.5 text-[10px] uppercase tracking-[0.22em] text-slate-400">
          Madurai
        </div>
      </div>
    </div>
  );
}
