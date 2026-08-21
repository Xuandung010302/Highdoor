import Link from "next/link";

const highlights = [
  {
    title: "Cửa nhôm kính",
    copy: "Cửa đi, cửa sổ các hệ thông dụng. Đo đạc tại chỗ, lắp đặt chắc chắn.",
    href: "/dich-vu",
  },
  {
    title: "Vách kính",
    copy: "Vách ngăn, mặt tiền kính lấy sáng cho nhà phố và công trình thương mại.",
    href: "/dich-vu",
  },
  {
    title: "Cầu thang kính",
    copy: "Lan can và cầu thang kính cường lực, hoàn thiện gọn đường nét.",
    href: "/dich-vu",
  },
];

export function HomeHighlights() {
  return (
    <section className="bg-fog py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <h2 className="animate-rise text-3xl font-semibold tracking-tight text-ink md:text-4xl">
          Giải pháp nhôm kính cho công trình của bạn
        </h2>
        <p className="animate-rise-delay-1 mt-4 max-w-2xl text-base leading-relaxed text-ink-soft md:text-lg">
          Highdoor thi công tại Đà Nẵng với đội ngũ giàu kinh nghiệm, đồng hành
          từ khảo sát đến bàn giao.
        </p>

        <ul className="mt-12 grid gap-8 md:grid-cols-3">
          {highlights.map((item, i) => (
            <li
              key={item.title}
              className={`border-t border-line pt-6 ${
                i === 0
                  ? "animate-rise-delay-1"
                  : i === 1
                    ? "animate-rise-delay-2"
                    : "animate-rise-delay-3"
              }`}
            >
              <h3 className="text-xl font-semibold text-ink">
                {item.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-ink-soft">
                {item.copy}
              </p>
              <Link
                href={item.href}
                className="mt-4 inline-block text-sm font-semibold text-brand transition hover:text-brand-deep"
              >
                Chi tiết dịch vụ
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
