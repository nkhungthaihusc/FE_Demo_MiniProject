import type { Metadata } from "next";
import Image from "next/image";
import { MemberTimeline } from "@/components/about/MemberTimeline";
import { SocialIcon } from "@/components/Icons";
import { aboutService } from "@/services/aboutService";
import type { SocialPlatformKey } from "@/types/common";

export const metadata: Metadata = {
  title: "Giới thiệu | Ban học tập Công nghệ Phần mềm",
  description: "Giới thiệu về Ban học tập Đoàn khoa Công nghệ Phần mềm",
};

const PLATFORM_STYLES: Record<
  SocialPlatformKey,
  { bg: string; iconColor: string }
> = {
  youtube: { bg: "bg-red-500/10", iconColor: "text-red-500" },
  facebook: { bg: "bg-sky-500/10", iconColor: "text-sky-500" },
  group: { bg: "bg-blue-500/10", iconColor: "text-blue-500" },
  instagram: { bg: "bg-orange-500/10", iconColor: "text-orange-500" },
  tiktok: { bg: "bg-teal-500/10", iconColor: "text-teal-500" },
  teams: { bg: "bg-indigo-500/10", iconColor: "text-indigo-500" },
};

export default async function AboutPage() {
  const data = await aboutService.getAboutData();

  return (
    <div>
      {/* Hero Intro */}
      <section className="flex flex-col items-center justify-center px-p-body pt-12 pb-16 text-center">
        <h1 className="heading-section text-center">
          <span className="mr-2">{data.intro.emoji}</span>
          {data.intro.prefix}{" "}
          <span className="gradient-text">{data.intro.highlight}</span>{" "}
          {data.intro.suffix}
        </h1>

        <div className="mx-auto mt-4 max-w-3xl space-y-4 text-base leading-relaxed text-text sm:text-lg">
          {data.intro.paragraphs.map((p, idx) => {
            const isLast = idx === data.intro.paragraphs.length - 1;
            return (
              <p key={idx}>
                {p}
                {isLast && (
                  <>
                    {" "}
                    <span className="gradient-text font-semibold">
                      {data.intro.slogan}
                    </span>{" "}
                    nhé.
                  </>
                )}
              </p>
            );
          })}
        </div>
      </section>

      {/* Stats Strip */}
      <section className="bg-bg-light px-p-body py-10">
        <div className="mx-auto grid max-w-container grid-cols-2 gap-6 text-center md:grid-cols-5">
          {data.stats.map((stat) => (
            <div key={stat.id} className="flex flex-col items-center">
              <div className="gradient-text text-4xl font-extrabold sm:text-5xl">
                {stat.value.toLocaleString("vi-VN")}
                {stat.suffix || ""}
              </div>
              <div className="mt-2 text-sm font-medium text-text-semidark sm:text-base">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Platforms Grid */}
      <section className="overflow-hidden px-p-body py-20">
        <div className="mx-auto max-w-container">
          <header className="w-full text-center">
            <h2 className="heading-section">
              Theo dõi <span className="gradient-text">Ban học tập</span> trên
              các nền tảng, mạng xã hội
            </h2>
            <p className="mx-auto max-w-2xl text-base text-text sm:text-lg">
              Ban học tập hiện tại đang có mặt trên các nền tảng như Facebook,
              Youtube, Instagram, TikTok và Microsoft Teams
            </p>
          </header>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.platforms.map((item) => {
              const style = PLATFORM_STYLES[item.platform];
              return (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col rounded-2xl border border-black/5 bg-bg-light p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md dark:border-gray-800"
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${style.bg} ${style.iconColor}`}
                  >
                    <SocialIcon platform={item.platform} className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-text-dark transition-colors group-hover:text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text">
                    {item.description}
                  </p>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Highlighted Activities */}
      <section className="px-p-body pt-10 pb-16">
        <div className="mx-auto max-w-container">
          <header className="w-full text-center">
            <h2 className="heading-section">
              Hoạt động nổi bật của{" "}
              <span className="gradient-text">Ban học tập</span>
            </h2>
          </header>

          <div className="mt-12 space-y-16">
            {data.activities.map((activity, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <div
                  key={activity.id}
                  className={`flex flex-col items-center gap-8 lg:flex-row lg:gap-12 ${
                    reversed ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  <div className="w-full lg:w-1/2">
                    <div className="relative aspect-[560/340] w-full overflow-hidden rounded-2xl shadow-lg">
                      <Image
                        src={activity.image}
                        alt={activity.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 560px"
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <div className="w-full space-y-4 lg:w-1/2">
                    <h3 className="text-2xl font-bold text-text-dark sm:text-3xl">
                      {activity.title}
                    </h3>
                    {activity.paragraphs.map((para, pIdx) => (
                      <p
                        key={pIdx}
                        className="text-base leading-relaxed text-text"
                      >
                        {para}
                      </p>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Members Timeline */}
      <section className="px-p-body py-20">
        <div className="mx-auto max-w-container">
          <header className="w-full text-center">
            <h2 className="heading-section">
              Thành viên <span className="gradient-text">Ban học tập</span>
            </h2>
            <p className="text-base text-text sm:text-lg">
              Di chuột hoặc chạm vào ảnh đại diện để xem thông tin thành viên
            </p>
          </header>

          <MemberTimeline cohorts={data.cohorts} />
        </div>
      </section>
    </div>
  );
}
