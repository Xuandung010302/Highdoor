import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { company } from "@/lib/company";
import { works } from "@/lib/works";

export const metadata: Metadata = {
  title: "Công trình",
};

export default function CongTrinhPage() {
  const hasWorks = works.length > 0;

  return (
    <>
      <PageHero
        title="Công trình"
        subtitle="Hình ảnh thi công cửa nhôm kính, vách kính và cầu thang kính của Highdoor."
      />

      <section className="bg-fog py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          {hasWorks ? (
            <ul className="grid gap-12">
              {works.map((item) => (
                <li key={item.src}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.src}
                    alt={item.title}
                    className="aspect-[16/10] w-full object-cover md:aspect-[21/9]"
                  />
                  <div className="mt-5">
                    <h2 className="text-2xl font-semibold tracking-tight text-ink">
                      {item.title}
                    </h2>
                    {item.place ? (
                      <p className="mt-1 text-ink-soft">{item.place}</p>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </section>

      <section className="border-t border-line bg-mist py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-5 text-center md:px-8">
          <h2 className="text-2xl font-semibold tracking-tight text-ink md:text-3xl">
            Xem thêm công trình trên Facebook
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-ink-soft">
            Album đầy đủ được cập nhật trên fanpage Highdoor.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={company.facebookHref}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-deep"
            >
              Mở Facebook Highdoor
            </a>
            <Link
              href="/lien-he"
              className="border border-ink/15 px-8 py-3.5 text-sm font-semibold text-ink transition hover:border-brand hover:text-brand"
            >
              Liên hệ thi công
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
