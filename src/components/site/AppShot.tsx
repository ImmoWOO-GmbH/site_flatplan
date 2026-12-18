import { getImageProps } from "next/image";
import type { ReactNode } from "react";

/**
 * App-Screenshot des Beispielprojekts mit Desktop- und Mobilvariante.
 * Feste Seitenverhältnisse (CSS) verhindern Layout-Shift, lädt lazy.
 */
export function AppShot({
  name,
  alt,
  sizes = "(min-width:1024px) 38rem, (min-width:768px) 46vw, 100vw",
}: {
  name: string;
  alt: string;
  sizes?: string;
}) {
  const desktop = getImageProps({ src: `/images/app/${name}-desktop.webp`, alt, width: 1920, height: 1200, sizes, quality: 80 }).props;
  const mobile = getImageProps({ src: `/images/app/${name}-mobil.webp`, alt, width: 780, height: 1688, sizes: "(min-width:768px) 1px, 22rem", quality: 80 }).props;
  return (
    <div className="appshot">
      <picture>
        <source media="(min-width:768px)" srcSet={desktop.srcSet} sizes={desktop.sizes} />
        <img {...mobile} alt={alt} loading="lazy" decoding="async" />
      </picture>
    </div>
  );
}

export function AppShotGrid({ children }: { children: ReactNode }) {
  return <div className="appshot-grid">{children}</div>;
}
