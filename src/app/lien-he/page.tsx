import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { company } from "@/lib/company";

export const metadata: Metadata = {
  title: "Liên hệ",
};

export default function LienHePage() {
  return (
    <>
      <PageHero
        title="Liên hệ"
        subtitle="Gọi Hotline, nhắn Zalo hoặc Facebook Messenger để được tư vấn và báo giá."
      />
      <section className="bg-fog py-16 md:py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-2 md:gap-16 md:px-8">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-ink">
              Hotline
            </h2>
            <ul className="mt-5 space-y-3">
              {company.phones.map((p) => (
                <li key={p.raw}>
                  <a
                    href={`tel:+84${p.raw.slice(1)}`}
                    className="text-xl font-semibold tabular-nums text-ink transition hover:text-brand"
                  >
                    {p.display}
                  </a>
                </li>
              ))}
            </ul>

            <h2 className="mt-10 text-2xl font-semibold tracking-tight text-ink">
              Địa chỉ
            </h2>
            <a
              href={company.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 block max-w-sm leading-relaxed text-ink-soft transition hover:text-brand"
            >
              {company.address}
            </a>

            <h2 className="mt-10 text-2xl font-semibold tracking-tight text-ink">
              Email
            </h2>
            <a
              href={company.emailHref}
              className="mt-3 block text-ink-soft transition hover:text-brand"
            >
              {company.email}
            </a>
          </div>

          <div className="flex flex-col justify-center gap-4 border-t border-line pt-8 md:border-t-0 md:border-l md:pt-0 md:pl-12">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={company.logoSrc}
              alt={company.brand}
              className="h-28 w-auto object-contain"
            />
            <p className="text-2xl font-semibold tracking-tight text-ink">
              Kết nối nhanh
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={company.phoneHref}
                className="bg-brand px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-deep"
              >
                Gọi ngay
              </a>
              <a
                href={company.zaloHref}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-ink/15 px-7 py-3.5 text-sm font-semibold text-ink transition hover:border-brand hover:text-brand"
              >
                Zalo
              </a>
              <a
                href={company.messengerHref}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-ink/15 px-7 py-3.5 text-sm font-semibold text-ink transition hover:border-brand hover:text-brand"
              >
                Nhắn Facebook
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
