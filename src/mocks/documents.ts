import type {
  BreadcrumbItem,
  DocumentFolderResponse,
  DocumentNode,
  DocumentSearchHit,
  DocumentSearchResponse,
} from "@/types/document";

export const mockDocumentTree: DocumentNode[] = [
  {
    id: "cat-1",
    name: "1. Môn Đại cương",
    slug: "1-mon-dai-cuong",
    type: "folder",
    children: [
      {
        id: "it001",
        name: "IT001. Nhập môn lập trình",
        slug: "it001-nhap-mon-lap-trinh",
        type: "folder",
        children: [
          {
            id: "it001-lt",
            name: "Lý thuyết",
            slug: "ly-thuyet",
            type: "folder",
            children: [
              {
                id: "it001-lt-1",
                name: "[BHT CNPM] Slide Nhập môn lập trình C++.pdf",
                slug: "slide-nmlt-cpp",
                type: "file",
                fileType: "pdf",
                externalUrl: "https://drive.google.com/",
                updatedAt: "2026-01-15",
              },
              {
                id: "it001-lt-2",
                name: "Tổng hợp bài tập mảng & con trỏ.pdf",
                slug: "bai-tap-mang-con-tro",
                type: "file",
                fileType: "pdf",
                externalUrl: "https://drive.google.com/",
                updatedAt: "2026-01-20",
              },
            ],
          },
          {
            id: "it001-dt",
            name: "Đề thi",
            slug: "de-thi",
            type: "folder",
            children: [
              {
                id: "it001-dt-1",
                name: "[BHT CNPM] Đề thi mẫu Giữa kỳ IT001.pdf",
                slug: "de-thi-mau-gk-it001",
                type: "file",
                fileType: "pdf",
                externalUrl: "https://drive.google.com/",
                updatedAt: "2026-02-10",
              },
              {
                id: "it001-dt-2",
                name: "[BHT CNPM] Đề thi mẫu Cuối kỳ IT001.pdf",
                slug: "de-thi-mau-ck-it001",
                type: "file",
                fileType: "pdf",
                externalUrl: "https://drive.google.com/",
                updatedAt: "2026-02-12",
              },
            ],
          },
        ],
      },
      {
        id: "it002",
        name: "IT002. Lập trình hướng đối tượng",
        slug: "it002-lap-trinh-huong-doi-tuong",
        type: "folder",
        children: [
          {
            id: "it002-1",
            name: "Tổng hợp kiến thức OOP (Kế thừa, Đa hình).pdf",
            slug: "tong-hop-oop",
            type: "file",
            fileType: "pdf",
            externalUrl: "https://drive.google.com/",
          },
          {
            id: "it002-2",
            name: "Bộ đề thi thực hành OOP các năm.rar",
            slug: "de-thuc-hanh-oop",
            type: "file",
            fileType: "rar",
            externalUrl: "https://drive.google.com/",
          },
        ],
      },
      {
        id: "it003",
        name: "IT003. Cấu trúc dữ liệu và giải thuật",
        slug: "it003-cau-truc-du-lieu-va-giai-thuat",
        type: "folder",
        children: [
          {
            id: "it003-1",
            name: "Tree, AVL, Hash Table & Graph Notes.pdf",
            slug: "dsa-notes",
            type: "file",
            fileType: "pdf",
            externalUrl: "https://drive.google.com/",
          },
        ],
      },
      {
        id: "it004",
        name: "IT004. Cơ sở dữ liệu",
        slug: "it004-co-so-du-lieu",
        type: "folder",
        children: [
          {
            id: "it004-1",
            name: "Đại số quan hệ & SQL thực hành.pdf",
            slug: "sql-thuc-hanh",
            type: "file",
            fileType: "pdf",
            externalUrl: "https://drive.google.com/",
          },
        ],
      },
      {
        id: "it005",
        name: "IT005. Nhập môn Mạng máy tính",
        slug: "it005-nhap-mon-mang-may-tinh",
        type: "folder",
        children: [
          {
            id: "it005-1",
            name: "Chia subnet & mô hình OSI/TCP-IP.pdf",
            slug: "chia-subnet",
            type: "file",
            fileType: "pdf",
            externalUrl: "https://drive.google.com/",
          },
        ],
      },
      {
        id: "it006",
        name: "IT006. Kiến trúc máy tính",
        slug: "it006-kien-truc-may-tinh",
        type: "folder",
        children: [],
      },
      {
        id: "it007",
        name: "IT007. Hệ điều hành",
        slug: "it007-he-dieu-hanh",
        type: "folder",
        children: [],
      },
      {
        id: "it008",
        name: "IT008. Lập trình trực quan",
        slug: "it008-lap-trinh-truc-quan",
        type: "folder",
        children: [],
      },
      {
        id: "it012",
        name: "IT012. Tổ chức và Cấu trúc Máy tính II",
        slug: "it012-to-chuc-va-cau-truc-may-tinh-ii",
        type: "folder",
        children: [],
      },
      {
        id: "ma003",
        name: "MA003. Đại số tuyến tính",
        slug: "ma003-dai-so-tuyen-tinh",
        type: "folder",
        children: [
          {
            id: "ma003-1",
            name: "Tài liệu ôn tập Không gian vector & Ánh xạ tuyến tính.pdf",
            slug: "on-tap-dstt",
            type: "file",
            fileType: "pdf",
            externalUrl: "https://drive.google.com/",
          },
        ],
      },
      {
        id: "ma004",
        name: "MA004. Cấu trúc rời rạc",
        slug: "ma004-cau-truc-roi-rac",
        type: "folder",
        children: [],
      },
      {
        id: "ma006",
        name: "MA006. Giải tích",
        slug: "ma006-giai-tich",
        type: "folder",
        children: [
          {
            id: "ma006-lt",
            name: "Lý thuyết",
            slug: "ly-thuyet",
            type: "folder",
            children: [
              {
                id: "ma006-lt-1",
                name: "Tài liệu Giải tích lớp thầy Cao Thanh Tình.rar",
                slug: "tai-lieu-giai-tich",
                type: "file",
                fileType: "rar",
                externalUrl: "https://drive.google.com/",
              },
            ],
          },
          {
            id: "ma006-dt",
            name: "Đề thi",
            slug: "de-thi",
            type: "folder",
            children: [
              {
                id: "ma006-dt-1",
                name: "[BHT CNPM] Giải tích GK HK2.jpg",
                slug: "giai-tich-gk",
                type: "file",
                fileType: "image",
                externalUrl: "https://drive.google.com/",
              },
              {
                id: "ma006-dt-2",
                name: "[BHT CNPM] Giải tích CK HK2.jpg",
                slug: "giai-tich-ck",
                type: "file",
                fileType: "image",
                externalUrl: "https://drive.google.com/",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "cat-2",
    name: "2. Môn Cơ sở ngành",
    slug: "2-mon-co-so-nganh",
    type: "folder",
    children: [
      {
        id: "se104",
        name: "SE104. Nhập môn Công nghệ Phần mềm",
        slug: "se104-nhap-mon-cong-nghe-phan-mem",
        type: "folder",
        children: [
          {
            id: "se104-1",
            name: "Mẫu tài liệu SRS & Thiết kế hệ thống.pdf",
            slug: "mau-srs",
            type: "file",
            fileType: "pdf",
            externalUrl: "https://drive.google.com/",
          },
        ],
      },
      {
        id: "se102",
        name: "SE102. Nhập môn phát triển Game",
        slug: "se102-nhap-mon-phat-trien-game",
        type: "folder",
        children: [],
      },
    ],
  },
  {
    id: "cat-3",
    name: "3. Môn Chuyên ngành",
    slug: "3-mon-chuyen-nganh",
    type: "folder",
    children: [
      {
        id: "se347",
        name: "SE347. Công nghệ Web và ứng dụng",
        slug: "se347-cong-nghe-web",
        type: "folder",
        children: [
          {
            id: "se347-1",
            name: "Next.js & RESTful API Checklist.pdf",
            slug: "nextjs-checklist",
            type: "file",
            fileType: "pdf",
            externalUrl: "https://drive.google.com/",
          },
        ],
      },
      {
        id: "se405",
        name: "SE405. Chuyên đề Mobile và Pervasive Computing",
        slug: "se405-mobile",
        type: "folder",
        children: [],
      },
    ],
  },
  {
    id: "cat-4",
    name: "4. Tài liệu Training",
    slug: "4-tai-lieu-training",
    type: "folder",
    children: [
      {
        id: "tr-ma006",
        name: "MA006. Giải tích",
        slug: "ma006-giai-tich",
        type: "folder",
        children: [
          {
            id: "tr-ma006-1",
            name: "[Training GK2] Slide & Đề giải mẫu Giải tích.pdf",
            slug: "training-gk2-giai-tich",
            type: "file",
            fileType: "pdf",
            externalUrl: "https://drive.google.com/",
          },
        ],
      },
      {
        id: "tr-it001",
        name: "IT001. Nhập môn lập trình",
        slug: "it001-nhap-mon-lap-trinh",
        type: "folder",
        children: [
          {
            id: "tr-it001-1",
            name: "[Training CK] Tổng hợp đề mẫu NMLT.pdf",
            slug: "training-ck-nmlt",
            type: "file",
            fileType: "pdf",
            externalUrl: "https://drive.google.com/",
          },
        ],
      },
    ],
  },
  {
    id: "cat-5",
    name: "5. Sổ tay kiến thức",
    slug: "5-so-tay-kien-thuc",
    type: "folder",
    children: [
      {
        id: "stkt-web",
        name: "Truy cập Sổ tay kiến thức trực tuyến",
        slug: "so-tay-kien-thuc-online",
        type: "file",
        fileType: "link",
        externalUrl: "https://handbook.bhtcnpm.com",
      },
    ],
  },
  {
    id: "cat-6",
    name: "6. Môn Chính trị và xã hội (SS)",
    slug: "6-mon-chinh-tri-va-xa-hoi",
    type: "folder",
    children: [
      {
        id: "ss004",
        name: "SS004. Kỹ năng nghề nghiệp",
        slug: "ss004-ky-nang-nghe-nghiep",
        type: "folder",
        children: [],
      },
    ],
  },
  {
    id: "cat-7",
    name: "7. Repo GitHub sinh viên trường",
    slug: "7-repo-github-sinh-vien-truong",
    type: "folder",
    children: [
      {
        id: "gh-uit",
        name: "Tổng hợp awesome-uit-resources",
        slug: "awesome-uit-resources",
        type: "file",
        fileType: "link",
        externalUrl: "https://github.com/",
      },
    ],
  },
];

export function resolveMockFolder(
  pathSegments: string[]
): DocumentFolderResponse {
  const breadcrumbs: BreadcrumbItem[] = [
    { label: "Tài liệu", href: "/document" },
  ];

  let currentList: DocumentNode[] = mockDocumentTree;
  let currentFolderName = "Tài liệu học tập";
  const builtPath: string[] = [];

  for (const segment of pathSegments) {
    const matched = currentList.find(
      (node) => node.type === "folder" && node.slug === segment
    );
    if (!matched) {
      return {
        currentFolderName: "Không tìm thấy thư mục",
        breadcrumbs,
        items: [],
        notFound: true,
      };
    }
    builtPath.push(matched.slug);
    breadcrumbs.push({
      label: matched.name,
      href: `/document/${builtPath.join("/")}`,
    });
    currentFolderName = matched.name;
    currentList = matched.children || [];
  }

  const baseRoute =
    builtPath.length > 0 ? `/document/${builtPath.join("/")}` : "/document";

  return {
    currentFolderName,
    breadcrumbs,
    items: currentList.map((node) => ({
      id: node.id,
      name: node.name,
      slug: node.slug,
      type: node.type,
      fileType: node.fileType,
      updatedAt: node.updatedAt,
      external: node.type === "file",
      href:
        node.type === "folder"
          ? `${baseRoute}/${node.slug}`
          : node.externalUrl || "#",
    })),
  };
}

export function searchMockDocuments(query: string): DocumentSearchResponse {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return { query, folders: [], files: [] };
  }

  const folders: DocumentSearchHit[] = [];
  const files: DocumentSearchHit[] = [];

  function walk(
    nodes: DocumentNode[],
    slugTrail: string[],
    nameTrail: string[]
  ) {
    for (const node of nodes) {
      const nextSlugs = [...slugTrail, node.slug];
      const nextNames = [...nameTrail, node.name];
      const pathLabel = `Tài liệu/${nextNames.join("/")}`;

      if (node.name.toLowerCase().includes(normalized)) {
        if (node.type === "folder") {
          folders.push({
            id: node.id,
            name: node.name,
            type: "folder",
            pathLabel,
            href: `/document/${nextSlugs.join("/")}`,
          });
        } else {
          files.push({
            id: node.id,
            name: node.name,
            type: "file",
            pathLabel,
            href: node.externalUrl || "#",
            external: true,
          });
        }
      }

      if (node.children?.length) {
        walk(node.children, nextSlugs, nextNames);
      }
    }
  }

  walk(mockDocumentTree, [], []);

  return {
    query,
    folders: folders.slice(0, 10),
    files: files.slice(0, 15),
  };
}
