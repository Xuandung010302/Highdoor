import Link from "next/link";
import { company, nav } from "@/lib/company";

export function Footer() {
  return (
    <footer className="border-t border-line bg-mist">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3 md:px-8">
        <div>
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={company.logoSrc}
              alt=""
              aria-hidden
              className="h-12 w-auto object-contain"
            />
            <p className="font-display text-lg font-bold tracking-tight text-ink">
              {company.brand}
            </p>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-soft">
            {company.tagline} tại Đà Nẵng.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold text-ink">Menu</p>
          <ul className="mt-3 space-y-2">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-ink-soft transition hover:text-brand"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-ink">Liên hệ</p>
          <a
            href={company.phoneHref}
            className="mt-3 block text-sm font-medium text-ink transition hover:text-brand"
          >
            {company.phoneDisplay}
          </a>
          <a
            href={company.mapsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 block text-sm leading-relaxed text-ink-soft transition hover:text-brand"
          >
            {company.addressShort}
          </a>
          <a
            href={company.emailHref}
            className="mt-2 block text-sm text-ink-soft transition hover:text-brand"
          >
            {company.email}
          </a>
          <a
            href={company.messengerHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block text-sm font-medium text-brand"
          >
            Nhắn Facebook
          </a>
        </div>
      </div>

      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-5 py-5 text-xs text-ink-soft md:px-8">
          © {new Date().getFullYear()} {company.brand}
        </p>
      </div>
    </footer>
  );
}
