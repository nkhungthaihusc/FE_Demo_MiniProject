import type { SiteConfig } from "@/types/common";

export const mockSiteConfig: SiteConfig = {
  brandName: "Ban Học Tập",
  fullName: "Ban học tập Đoàn khoa Công nghệ Phần mềm",
  foundedDate: "02/11/2015",
  description:
    "Được thành lập vào 02/11/2015, Ban học tập Đoàn khoa Công nghệ Phần mềm là nơi để chia sẻ kiến thức, là điểm đến cho các bạn sinh viên có thể tìm kiếm tài liệu cũng như trau dồi thêm kỹ năng cần thiết.",
  email: "admin@bhtcnpm.com",
  facebookLabel: "fb.com/bhtcnpm",
  facebookUrl: "http://fb.bhtcnpm.com",
  logoSrc: "/images/logo.svg",
  navItems: [
    { label: "Trang chủ", href: "/" },
    { label: "Giới thiệu", href: "/about" },
    { label: "Tài liệu", href: "/document" },
    {
      label: "Sổ tay kiến thức",
      href: "https://handbook.bhtcnpm.com",
      external: true,
    },
  ],
  socialLinks: [
    {
      id: "youtube",
      platform: "youtube",
      label: "YouTube",
      href: "http://youtube.bhtcnpm.com",
      color: "#ef4444",
      hoverColor: "#dc3c3c",
    },
    {
      id: "facebook",
      platform: "facebook",
      label: "Facebook",
      href: "http://fb.bhtcnpm.com",
      color: "#0ea5e9",
      hoverColor: "#0a96d2",
    },
    {
      id: "instagram",
      platform: "instagram",
      label: "Instagram",
      href: "http://english.bhtcnpm.com",
      color: "#fb923c",
      hoverColor: "#e68232",
    },
    {
      id: "tiktok",
      platform: "tiktok",
      label: "TikTok",
      href: "https://www.tiktok.com/@creative.owl.se",
      color: "#09b8a7",
      hoverColor: "#0aaa96",
    },
  ],
};
