import Link from "next/link";
import { company } from "@/lib/company";
import { DoorOpen } from "@/components/DoorOpen";

export function Hero() {
  return (
    <DoorOpen>
      <section className="relative min-h-[100svh] overflow-hidden pt-[var(--header-h)]">
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(125deg, #7a1824 0%, #9a1f2e 40%, #1a4f6e 100%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 70% 55% at 85% 20%, rgba(232,184,32,0.32), transparent 52%), radial-gradient(ellipse 50% 40% at 12% 78%, rgba(78,163,212,0.3), transparent 55%)",
          }}
        />

        <div className="door-content-reveal relative mx-auto flex min-h-[calc(100svh-var(--header-h))] max-w-6xl flex-col justify-center px-5 py-16 md:px-8 md:py-20">
          <div className="inline-flex w-fit rounded-2xl bg-white p-5 shadow-lg sm:p-7">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={company.logoSrc2x}
              alt=""
              aria-hidden
              className="h-36 w-auto object-contain sm:h-44 md:h-52"
            />
          </div>
          <h1 className="mt-7 font-display text-5xl font-extrabold tracking-tight text-white sm:text-6xl md:text-7xl">
            {company.brand}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90 md:text-xl">
            {company.tagline}
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/lien-he"
              className="bg-accent-hot px-7 py-3.5 text-sm font-semibold text-ink transition hover:bg-white"
            >
              Nhận tư vấn
            </Link>
            <Link
              href="/cong-trinh"
              className="border border-white/45 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
            >
              Xem công trình
            </Link>
          </div>
        </div>
      </section>
    </DoorOpen>
  );
}
