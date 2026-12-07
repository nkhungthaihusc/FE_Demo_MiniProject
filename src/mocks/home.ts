import type { HomeData } from "@/types/home";

export const mockHomeData: HomeData = {
  hero: {
    highlightTitle: "Ban Học Tập",
    title: "Đoàn Khoa Công Nghệ Phần Mềm",
    description:
      "Được thành lập vào 02/11/2015, Ban học tập Đoàn khoa Công nghệ Phần mềm là nơi để chia sẻ kiến thức, là điểm đến cho các bạn sinh viên có thể tìm kiếm tài liệu cũng như trau dồi thêm kỹ năng cần thiết.",
    primaryCta: {
      label: "Giới thiệu",
      href: "/about",
    },
    secondaryCta: {
      label: "Tài liệu",
      href: "/document",
    },
  },
  slideImages: [
    {
      id: 1,
      title: "Đấu Trường IT 2026",
      subtitle: "Cuộc thi học thuật thường niên",
      src: "/images/slides/dtit.svg",
      link: "https://dtit2026.bhtcnpm.com/",
      external: true,
    },
    {
      id: 2,
      title: "Đấu Trường IT - Vòng 1",
      subtitle: "Thử thách tư duy thuật toán & CNTT",
      src: "/images/slides/dtit-v1.svg",
      link: "https://dtit2026.bhtcnpm.com/",
      external: true,
    },
    {
      id: 3,
      title: "Tài liệu Training Giữa kỳ 2",
      subtitle: "Ôn tập kiến thức các môn nền tảng",
      src: "/images/slides/tltn-gk2.svg",
      link: "/document/4-tai-lieu-training",
      external: false,
    },
    {
      id: 4,
      title: "Sổ tay kiến thức",
      subtitle: "Tổng hợp chi tiết theo từng môn học",
      src: "/images/slides/stkt.svg",
      link: "https://handbook.bhtcnpm.com/",
      external: true,
    },
    {
      id: 5,
      title: "Rainy Word",
      subtitle: "Chuỗi hoạt động tiếng Anh cùng Creative Owl",
      src: "/images/slides/rainyword.svg",
      link: "http://english.bhtcnpm.com",
      external: true,
    },
    {
      id: 6,
      title: "Sinh nhật 10 năm BHT CNPM",
      subtitle: "02/11/2015 - 02/11/2025",
      src: "/images/slides/sn10nam.svg",
      link: "/about",
      external: false,
    },
  ],
};
