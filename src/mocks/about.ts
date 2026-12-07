import type { AboutData, CohortGroup, MemberItem } from "@/types/about";

const AVATAR_COLORS = [
  "#3f9eff",
  "#7c5cff",
  "#b673f8",
  "#0ea5e9",
  "#09b8a7",
  "#fb923c",
];

function makeMember(
  id: string,
  name: string,
  role: string,
  colorIdx: number
): MemberItem {
  const parts = name.trim().split(/\s+/);
  const initials =
    parts.length >= 2
      ? `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
      : name.slice(0, 2).toUpperCase();
  return {
    id,
    name,
    role,
    initials,
    accentColor: AVATAR_COLORS[colorIdx % AVATAR_COLORS.length],
  };
}

const mockCohorts: CohortGroup[] = [
  {
    cohort: "Khóa 20",
    members: [
      makeMember("k20-1", "Lê Anh Xuân", "Thành viên Ban chuyên môn", 0),
      makeMember("k20-2", "Bùi Phạm Hồng Khoa", "Thành viên Ban chuyên môn", 1),
      makeMember("k20-3", "Nguyễn Minh Khôi", "Thành viên Ban học thuật", 2),
      makeMember("k20-4", "Trần Thảo Vy", "Thành viên Ban truyền thông", 3),
      makeMember("k20-5", "Phạm Gia Huy", "Thành viên Ban kỹ thuật", 4),
      makeMember("k20-6", "Võ Ngọc Hân", "Thành viên Ban nội dung", 5),
    ],
  },
  {
    cohort: "Khóa 19",
    members: [
      makeMember("k19-1", "Trần Quốc Bảo", "Trưởng Ban học tập", 0),
      makeMember("k19-2", "Nguyễn Hoàng Nam", "Phó Ban học tập", 1),
      makeMember("k19-3", "Lê Thị Thu Hà", "Trưởng mảng Training", 2),
      makeMember("k19-4", "Đỗ Minh Tuấn", "Trưởng mảng Sổ tay", 3),
      makeMember("k19-5", "Huỳnh Gia Bảo", "Thành viên Ban chuyên môn", 4),
      makeMember("k19-6", "Phạm Khánh Linh", "Thành viên Ban truyền thông", 5),
    ],
  },
  {
    cohort: "Khóa 18",
    members: [
      makeMember("k18-1", "Nguyễn Đức Anh", "Cựu Trưởng ban", 0),
      makeMember("k18-2", "Vũ Hoàng Long", "Cựu Phó ban", 1),
      makeMember("k18-3", "Trịnh Mai Phương", "Thành viên chuyên môn", 2),
      makeMember("k18-4", "Ngô Tấn Phát", "Thành viên kỹ thuật", 3),
      makeMember("k18-5", "Đặng Bảo Ngọc", "Thành viên truyền thông", 4),
    ],
  },
  {
    cohort: "Khóa 17",
    members: [
      makeMember("k17-1", "Lý Gia Kiệt", "Cựu Trưởng ban", 1),
      makeMember("k17-2", "Trần Minh Quân", "Cựu Phó ban", 2),
      makeMember("k17-3", "Nguyễn Thanh Trúc", "Cố vấn chuyên môn", 3),
      makeMember("k17-4", "Bùi Văn Đạt", "Thành viên chuyên môn", 4),
    ],
  },
  {
    cohort: "Khóa 16",
    members: [
      makeMember("k16-1", "Phan Nhật Hào", "Cố vấn học thuật", 0),
      makeMember("k16-2", "Đinh Thùy Dương", "Cựu Trưởng mảng Nội dung", 2),
      makeMember("k16-3", "Hoàng Văn Phúc", "Thành viên chuyên môn", 4),
    ],
  },
  {
    cohort: "Khóa 15",
    members: [
      makeMember("k15-1", "Tô Hữu Nghĩa", "Cố vấn chuyên môn", 1),
      makeMember("k15-2", "Lâm Ngọc Nhi", "Cựu Thành viên", 3),
      makeMember("k15-3", "Châu Minh Trí", "Cựu Thành viên", 5),
    ],
  },
];

export const mockAboutData: AboutData = {
  intro: {
    emoji: "🚀",
    prefix: "Bạn biết về",
    highlight: "Ban học tập",
    suffix: "chưa!",
    paragraphs: [
      "Được thành lập vào 02/11/2015, Ban học tập Đoàn khoa Công nghệ Phần mềm là nơi để chia sẻ kiến thức, là điểm đến cho các bạn sinh viên có thể tìm kiếm tài liệu cũng như trau dồi thêm kỹ năng cần thiết.",
      "Ban Học Tập luôn hi vọng sẽ giúp các sinh viên có cùng đam mê có thể gặp gỡ, giao lưu, trao đổi, chia sẻ với nhau để trau dồi những kỹ năng chuyên môn và có điều kiện phát triển bản thân, chia sẻ kinh nghiệm. Hãy cùng đồng hành cùng Ban học tập và hướng đến mục tiêu chung",
    ],
    slogan: "Sharing is Learning",
  },
  stats: [
    { id: "members", value: 50, label: "Thành viên" },
    { id: "training-sessions", value: 120, suffix: "+", label: "Buổi training" },
    {
      id: "participants",
      value: 20000,
      suffix: "+",
      label: "Số lượt tham gia training",
    },
    { id: "seminars", value: 19, label: "Buổi seminar" },
    { id: "years", value: 10, suffix: "+", label: "Năm hoạt động" },
  ],
  platforms: [
    {
      id: "youtube",
      platform: "youtube",
      title: "Youtube",
      description: "Tổng hợp video các buổi training online, giải đề",
      href: "http://youtube.bhtcnpm.com",
    },
    {
      id: "fanpage",
      platform: "facebook",
      title: "Fanpage",
      description: "Fanpage chính thức của Ban học tập Công nghệ Phần mềm",
      href: "http://fb.bhtcnpm.com",
    },
    {
      id: "group",
      platform: "group",
      title: "Group",
      description: "Group facebook dành để trao đổi, thảo luận",
      href: "http://nnsc.bhtcnpm.com",
    },
    {
      id: "instagram",
      platform: "instagram",
      title: "Instagram",
      description: "Theo dõi các hoạt động về tiếng Anh của Ban học tập",
      href: "http://english.bhtcnpm.com",
    },
    {
      id: "tiktok",
      platform: "tiktok",
      title: "TikTok",
      description: "Theo dõi các hoạt động về tiếng Anh của Ban học tập",
      href: "https://www.tiktok.com/@creative.owl.se",
    },
    {
      id: "teams",
      platform: "teams",
      title: "Microsoft Teams",
      description: "Tham gia các buổi training ôn tập kiến thức",
      href: "https://teams.microsoft.com/",
    },
  ],
  activities: [
    {
      id: "training",
      title: "Ôn tập trước kỳ thi",
      image: "/images/activities/training.svg",
      paragraphs: [
        "Hay còn được gọi là hoạt động Training. Đây là hoạt động nổi bật và được nhiều sinh viên biết đến nhất của Ban Học Tập Công Nghệ Phần Mềm. Trong mỗi học kì, Ban Học Tập sẽ tổ chức 2 đợt training: giữa kỳ và cuối kỳ cho các bạn sinh viên.",
        "Ở những đợt training, Ban Học Tập sẽ củng cố kiến thức, giải đề thi mẫu do Ban Học Tập tự soạn để giúp các bạn sinh viên nắm vững kiến thức trọng tâm, làm quen với dạng bài và cấu trúc đề thi.",
      ],
    },
    {
      id: "handbook",
      title: "Sổ tay kiến thức",
      image: "/images/activities/stkt.svg",
      paragraphs: [
        "Được xuất bản lần đầu tiên vào ngày 15/06/2023, Sổ tay kiến thức là tài liệu tổng hợp kiến thức, giúp các bạn sinh viên có thể dễ dàng tiếp cận và ôn tập kiến thức một cách hiệu quả nhất.",
        "Mục tiêu của hoạt động này là biên soạn những cuốn sổ tay chứa đựng tất cả những kiến thức, bài tập, ví dụ chi tiết cho các môn học. Hoạt động này hứa hẹn sẽ đem tới nơi tổng hợp chi tiết nhất cho từng môn học.",
      ],
    },
    {
      id: "annual-seminar",
      title: "Seminar thường niên",
      image: "/images/activities/uitadventure.svg",
      paragraphs: [
        "Hoạt động chào đón tân sinh viên mà Ban Học Tập Khoa Công Nghệ Phần Mềm tổ chức hằng năm, với mục tiêu là tạo ra một buổi giao lưu, học hỏi kinh nghiệm từ các anh chị khóa trên cho các bạn tân sinh viên, cung cấp cái nhìn tổng quát và định hướng học tập trong những năm Đại học.",
        "Chủ đề của các buổi Seminar sẽ gồm những phương pháp, kinh nghiệm xoay quanh các vấn đề thân thuộc như: phương pháp học tiếng Anh, phương pháp học Lập trình, phát triển kỹ năng mềm, quản lý tài chính và học bổng.",
      ],
    },
    {
      id: "tech-seminar",
      title: "Seminar công nghệ",
      image: "/images/activities/seminar.svg",
      paragraphs: [
        "Với vai trò là cầu nối giữa doanh nghiệp và sinh viên, Ban Học Tập Công Nghệ Phần Mềm luôn cố gắng mang đến cho các bạn sinh viên những buổi Seminar hữu ích với những kiến thức thực tế ở môi trường doanh nghiệp. Tại đây, sinh viên được lắng nghe chia sẻ kinh nghiệm thực chiến từ các diễn giả và đại diện doanh nghiệp.",
      ],
    },
    {
      id: "dtit",
      title: "Cuộc thi học thuật Đấu trường IT",
      image: "/images/activities/dtit.svg",
      paragraphs: [
        "Đấu trường IT là cuộc thi học thuật do Ban học tập Công nghệ Phần mềm tổ chức thường niên nhằm tạo sân chơi bổ ích, cạnh tranh và môi trường học tập lành mạnh để các bạn sinh viên có cơ hội thử sức và củng cố kiến thức nền tảng.",
        "Đấu trường IT không chỉ là nơi để thử thách tư duy thuật toán, kiến thức CNTT và tiếng Anh chuyên ngành, mà còn là cơ hội kết nối, học hỏi và trải nghiệm những thử thách đa dạng cùng cộng đồng sinh viên.",
      ],
    },
    {
      id: "internal-training",
      title: "Training nội bộ",
      image: "/images/activities/ctv.svg",
      paragraphs: [
        "Đây là hoạt động dành riêng cho cộng tác viên của Ban Học Tập Công Nghệ Phần Mềm. Ngoài những buổi training củng cố kiến thức các môn học, cộng tác viên còn được training về công nghệ mới và các kỹ năng mềm cần thiết.",
        "Ban học tập sẽ mở đơn tuyển cộng tác viên vào đầu mỗi học kỳ, hãy theo dõi chúng mình và đăng ký ngay để không bỏ lỡ cơ hội trở thành một mảnh ghép của đại gia đình BHT nhé!",
      ],
    },
  ],
  cohorts: mockCohorts,
};
