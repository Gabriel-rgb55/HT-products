export function LogoMark({ className = "h-11 w-11" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 64 64" className={className}>
      <defs>
        <linearGradient id="ht-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#27272a" />
          <stop offset="0.45" stopColor="#060a14" />
          <stop offset="1" stopColor="#000000" />
        </linearGradient>
        <linearGradient id="ht-accent" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#14b8a6" />
          <stop offset="1" stopColor="#5eead4" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="14" fill="url(#ht-bg)" />
      <rect x="0.75" y="0.75" width="62.5" height="62.5" rx="13.25" fill="none" stroke="#fff" strokeOpacity="0.14" strokeWidth="1.5" />
      <path d="M8 12h8v13h12V12h8v34h-8V33H16v13H8V12Z" fill="#fff" />
      <path d="M39 12h18v8h-5v26h-8V20h-5v-8Z" fill="#fff" />
      <rect x="8" y="52" width="48" height="3.5" rx="1.75" fill="url(#ht-accent)" />
    </svg>
  );
}

export default function Logo({ onDark = false }: { onDark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-3">
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className={`text-[1.65rem] font-black tracking-tight ${onDark ? "text-[#ffffff]" : "text-[#060a14]"}`}>HT</span>
        <span className={`mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.42em] ${onDark ? "text-[#a9b4c4]" : "text-[#475569]"}`}>Products</span>
      </span>
    </span>
  );
}
