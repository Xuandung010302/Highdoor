"use client";

import { useEffect, useRef } from "react";
import { partnerBrands } from "@/lib/brands";

export function BrandMarquee() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const sync = () => {
      root.style.setProperty("--marquee-set", `${root.clientWidth}px`);
    };

    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(root);
    window.addEventListener("resize", sync);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", sync);
    };
  }, []);

  const row = [...partnerBrands, ...partnerBrands];

  return (
    <section
      className="overflow-hidden border-t border-line bg-white py-8"
      aria-label="Thương hiệu đồng hành"
    >
      <p className="mb-5 text-center text-xs font-semibold tracking-[0.2em] text-ink-soft uppercase">
        Thương hiệu sử dụng
      </p>
      <div ref={rootRef} className="brand-marquee">
        <div className="brand-marquee-track">
          {row.map((brand, i) => (
            <span key={`${brand.name}-${i}`} className="brand-pill">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={brand.logo}
                alt=""
                aria-hidden
                className="brand-logo"
              />
              <span className="brand-name">{brand.name}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
