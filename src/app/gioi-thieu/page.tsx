import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { company } from "@/lib/company";

export const metadata: Metadata = {
  title: "Giới thiệu",
};

const steps = [
  {
    title: "Khảo sát",
    copy: "Đo đạc hiện trạng, tư vấn hệ nhôm kính phù hợp nhu cầu và ngân sách.",
  },
  {
    title: "Báo giá",
    copy: "Chốt kích thước, vật liệu, phụ kiện. Báo giá rõ từng hạng mục.",
  },
  {
    title: "Thi công",
    copy: "Gia công và lắp đặt theo tiến độ đã thống nhất, bàn giao sạch sẽ.",
  },
];

export default function GioiThieuPage() {
  return (
    <>
      <PageHero
        title="Giới thiệu"
        subtitle="Highdoor hoạt động tại Đà Nẵng từ năm 2017, tập trung thi công cửa và các hạng mục nhôm kính."
      />
      <section className="bg-fog py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="grid gap-12 md:grid-cols-2 md:gap-16">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-ink md:text-3xl">
                Về chúng tôi
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-soft md:text-lg">
                Highdoor đồng hành cùng gia chủ và chủ đầu tư trong các hạng mục
                cửa nhôm kính, vách kính, cầu thang kính. Chúng tôi ưu tiên kỹ
                thuật lắp đặt, độ hoàn thiện và tiến độ thi công.
              </p>
              <dl className="mt-8 space-y-4 text-sm">
                <div>
                  <dt className="text-ink-soft">Trụ sở</dt>
                  <dd className="mt-1 font-medium text-ink">
                    {company.address}
                  </dd>
                </div>
                <div>
                  <dt className="text-ink-soft">Hotline</dt>
                  <dd className="mt-1 font-medium text-ink">
                    <a href={company.phoneHref} className="hover:text-brand">
                      {company.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-ink md:text-3xl">
                Quy trình làm việc
              </h2>
              <ol className="mt-6 space-y-8">
                {steps.map((step, i) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="pt-0.5 text-sm font-semibold tabular-nums tracking-wide text-brand">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-ink">
                        {step.title}
                      </h3>
                      <p className="mt-2 leading-relaxed text-ink-soft">
                        {step.copy}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <Link
            href="/lien-he"
            className="mt-14 inline-block bg-brand px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-deep"
          >
            Liên hệ Highdoor
          </Link>
        </div>
      </section>
    </>
  );
}
