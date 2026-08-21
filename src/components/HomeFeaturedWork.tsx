import Link from "next/link";
import { company } from "@/lib/company";
import { works } from "@/lib/works";

export function HomeFeaturedWork() {
  const first = works[0];

  return (
    <section className="relative min-h-[70svh] overflow-hidden bg-ink md:min-h-[80svh]">
      {first ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={first.src}
          alt={first.title}
          className="absolute inset-0 h-full w-full object-cover opacity-70"
        />
      ) : (
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(125deg, #1a1414 0%, #3a151c 50%, #1a4f6e 100%)",
          }}
        />
      )}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(18,10,12,0.92) 0%, rgba(18,10,12,0.55) 55%, rgba(18,10,12,0.35) 100%)",
        }}
      />
      <div className="relative mx-auto flex min-h-[70svh] max-w-6xl flex-col justify-end px-5 py-16 md:min-h-[80svh] md:justify-center md:px-8 md:py-20">
        <h2 className="text-3xl font-semibold tracking-tight text-white md:text-5xl">
          Công trình Highdoor
        </h2>
        <p className="mt-4 max-w-md text-base leading-relaxed text-white/75 md:text-lg">
          {first
            ? "Một số hạng mục đã thi công tại Đà Nẵng."
            : "Xem hình ảnh thi công trên fanpage, hoặc mở trang công trình khi album đã cập nhật."}
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/cong-trinh"
            className="bg-accent-hot px-7 py-3.5 text-sm font-semibold text-ink transition hover:bg-white"
          >
            Trang công trình
          </Link>
          <a
            href={company.facebookHref}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-white/40 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Facebook
          </a>
        </div>
      </div>
    </section>
  );
}
