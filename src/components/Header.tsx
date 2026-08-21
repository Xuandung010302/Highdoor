"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { company, nav } from "@/lib/company";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const solid = scrolled || !isHome || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition duration-300 ${
        solid
          ? "border-b border-line bg-fog/95 text-ink shadow-sm backdrop-blur-md"
          : "bg-transparent text-white"
      }`}
    >
      <div className="mx-auto flex h-[var(--header-h)] max-w-6xl items-center justify-between px-5 md:px-8">
        <Link href="/" className="inline-flex items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={company.logoSrc}
            alt=""
            aria-hidden
            className="h-10 w-auto object-contain md:h-11"
          />
          <span
            className={`font-display text-lg font-bold tracking-tight md:text-xl ${
              solid ? "text-ink" : "text-white"
            }`}
          >
            {company.brand}
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Chính">
          {nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition ${
                  active
                    ? solid
                      ? "text-brand"
                      : "text-white"
                    : solid
                      ? "text-ink-soft hover:text-ink"
                      : "text-white/75 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={company.phoneHref}
            className={`hidden text-sm font-semibold sm:inline ${
              solid ? "text-brand" : "text-white"
            }`}
          >
            {company.phoneDisplay}
          </a>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center md:hidden"
            aria-label={open ? "Đóng menu" : "Mở menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Menu</span>
            <span className="flex w-5 flex-col gap-1.5">
              <span
                className={`h-0.5 w-full transition ${solid ? "bg-ink" : "bg-white"} ${open ? "translate-y-2 rotate-45" : ""}`}
              />
              <span
                className={`h-0.5 w-full transition ${solid ? "bg-ink" : "bg-white"} ${open ? "opacity-0" : ""}`}
              />
              <span
                className={`h-0.5 w-full transition ${solid ? "bg-ink" : "bg-white"} ${open ? "-translate-y-2 -rotate-45" : ""}`}
              />
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-line bg-fog px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`py-1 text-base font-medium ${
                  pathname === item.href ? "text-brand" : "text-ink"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={company.phoneHref}
              className="pt-2 text-base font-semibold text-brand"
            >
              {company.phoneDisplay}
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
