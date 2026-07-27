export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none">
      <circle cx="32" cy="32" r="31" stroke="var(--gold)" strokeWidth="1.5" />
      <path
        d="M20 40c1-8 4-12 12-12s11 4 12 12"
        stroke="var(--gold-2)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <rect x="24" y="18" width="16" height="8" rx="1" fill="var(--gold-2)" />
      <rect x="21" y="25" width="22" height="2.4" rx="1.2" fill="var(--gold-2)" />
      <circle cx="32" cy="34" r="5.5" stroke="var(--gold-2)" strokeWidth="1.4" />
      <path d="M27 46h10" stroke="var(--gold-2)" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function LogoWordmark({ className }: { className?: string }) {
  return (
    <div className={className}>
      <div className="font-display text-sm tracking-[0.3em] text-foreground leading-tight">
        BARBEARIA
      </div>
      <div className="font-display text-sm tracking-[0.3em] text-gold-2 leading-tight">
        OLD SCHOOL
      </div>
    </div>
  );
}
