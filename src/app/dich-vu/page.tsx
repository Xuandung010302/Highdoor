import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { company } from "@/lib/company";

export const metadata: Metadata = {
  title: "Dịch vụ",
};

const services = [
  {
    title: "Kính cường lực & nhôm Xingfa",
    copy: "Gia công kính cường lực, thi công cửa và hệ nhôm Xingfa cao cấp cho nhà ở và công trình.",
  },
  {
    title: "Nhôm cầu cách nhiệt & mặt dựng ALU",
    copy: "Nhôm cầu cách nhiệt, mặt dựng kính và tấm ALU cho mặt đứng công trình.",
  },
  {
    title: "Lan can & cầu thang kính",
    copy: "Lan can kính, cầu thang kính cường lực, phụ kiện đồng bộ, bàn giao sạch sẽ.",
  },
  {
    title: "Vách kính & cửa nhôm kính",
    copy: "Vách ngăn, cửa đi cửa sổ các hệ thông dụng, đo đạc và lắp đặt tại Đà Nẵng.",
  },
];

export default function DichVuPage() {
  return (
    <>
      <PageHero
        title="Dịch vụ"
        subtitle={company.tagline}
      />
      <section className="bg-fog py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <ul className="grid gap-10 sm:grid-cols-2">
            {services.map((item, i) => (
              <li key={item.title} className="border-t border-line pt-6">
                <span className="text-sm font-semibold tabular-nums tracking-wide text-brand">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight text-ink">
                  {item.title}
                </h2>
                <p className="mt-3 max-w-md text-base leading-relaxed text-ink-soft">
                  {item.copy}
                </p>
              </li>
            ))}
          </ul>
          <Link
            href="/lien-he"
            className="mt-14 inline-block bg-brand px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-deep"
          >
            Liên hệ báo giá
          </Link>
        </div>
      </section>
    </>
  );
}
