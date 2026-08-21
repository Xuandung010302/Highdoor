export const company = {
  brand: "Highdoor",
  pageName: "Nhôm Kính Highdoor",
  legalName: "Công ty TNHH Xây dựng và Đầu tư Highdoor",
  taxId: "0401816395",
  director: "Nguyễn Cảm",
  foundedLabel: "2017",
  phone: "0888244449",
  phoneDisplay: "0888 244 449",
  phoneHref: "tel:+84888244449",
  phones: [
    { raw: "0888144449", display: "0888 144 449" },
    { raw: "0888244449", display: "0888 244 449" },
    { raw: "0888544449", display: "0888 544 449" },
  ],
  email: "highdoordn@gmail.com",
  emailHref: "mailto:highdoordn@gmail.com",
  /** Live public URL (Google indexes this). Change when custom domain is ready. */
  siteUrl: "https://highdoor.vercel.app",
  website: "https://highdoor.vercel.app",
  zaloHref: "https://zalo.me/0888244449",
  facebookHref: "https://www.facebook.com/highdoor.0888244449.0944954449/",
  /** Username trong URL fanpage — dùng cho link Messenger m.me */
  facebookPageUsername: "highdoor.0888244449.0944954449",
  /**
   * Mở Messenger + sẵn "Hi" (khách bấm Gửi 1 lần).
   * Khớp FAQ tự động trên Page: Hi / Xin chào.
   * Meta không cho website tự gửi tin mà không có thao tác của khách.
   */
  messengerHref: `https://m.me/highdoor.0888244449.0944954449?text=${encodeURIComponent("Hi")}`,
  logoSrc: "/brand/logo.png",
  logoSrc2x: "/brand/logo@2x.png",
  tagline: "Gia công kính cường lực, nhôm Xingfa, mặt dựng kính ALU, lan can và cầu thang kính",
  address: "216/22 Hoàng Văn Thái, Đà Nẵng",
  addressShort: "216/22 Hoàng Văn Thái, Đà Nẵng",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=216%2F22+Ho%C3%A0ng+V%C4%83n+Th%C3%A1i+%C4%90%C3%A0+N%E1%BA%B5ng",
  services: [
    "Gia công kính cường lực, nhôm Xingfa cao cấp",
    "Nhôm cầu cách nhiệt, mặt dựng kính ALU",
    "Lan can, cầu thang kính",
  ],
} as const;

export const nav = [
  { href: "/", label: "Trang chủ" },
  { href: "/dich-vu", label: "Dịch vụ" },
  { href: "/cong-trinh", label: "Công trình" },
  { href: "/gioi-thieu", label: "Giới thiệu" },
  { href: "/lien-he", label: "Liên hệ" },
] as const;
