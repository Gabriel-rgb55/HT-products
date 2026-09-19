"use client";

import Image from "next/image";
import { useState } from "react";

type ProductImageProps = {
  src: string;
  alt: string;
  fill?: true;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

export default function ProductImage({ src, alt, className, sizes, priority = false }: ProductImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (!src || failedSrc === src) {
    return (
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0f1b33] via-[#0a1326] to-[#070d1b] px-6 text-center" role="img" aria-label={`Produktbild för ${alt} saknas`}>
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-white/5 text-blue-300">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-8 w-8">
            <path d="M4 7.5h16v11H4z" />
            <path d="M8 7.5V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2.5" />
            <path d="m4 13 5-3 5 4 3-2 3 2" />
          </svg>
        </div>
        <span className="text-sm font-medium text-slate-300">Produktbild kommer snart</span>
      </div>
    );
  }

  return <Image src={src} alt={alt} fill priority={priority} className={className} sizes={sizes} onError={() => setFailedSrc(src)} />;
}
