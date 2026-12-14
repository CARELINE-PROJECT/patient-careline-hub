import { useState, type ReactNode } from "react";

/** Identical reserved area for every homepage logo, without stretching artwork. */
export function BannerLogo({ src, fallback }: { src?: string | undefined; fallback: ReactNode }) {
  const [failed, setFailed] = useState(false);
  return <span data-testid="banner-logo" className="flex h-12 w-34 shrink-0 items-center justify-center overflow-hidden rounded-md bg-white p-1">
    {src && !failed
      ? <img src={src} alt="" width={128} height={40} loading="lazy" onError={() => setFailed(true)} className="h-10 w-32 object-contain" />
      : <span className="font-display text-lg text-branddeep">{fallback}</span>}
  </span>;
}