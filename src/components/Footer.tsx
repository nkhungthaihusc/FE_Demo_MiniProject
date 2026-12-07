"use client";

import Image from "next/image";
import Link from "next/link";
import type { SiteConfig } from "@/types/common";
import { useTheme } from "./ThemeProvider";

export function Footer({ site }: { site: SiteConfig }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <footer className="bg-bg-light px-p-body py-10">
      <div className="mx-auto flex max-w-container flex-col gap-8 md:flex-row md:flex-wrap">
        <div className="flex flex-1 flex-col items-center text-center md:mr-4 md:items-start md:text-left">
          <Image
            src={site.logoSrc}
            alt={site.brandName}
            width={36}
            height={36}
            className="h-9 w-9"
          />
          <p className="mt-4 max-w-md text-sm leading-relaxed text-text">
            {site.description}
          </p>
        </div>

        <div className="flex flex-1 flex-wrap justify-center gap-8 md:justify-evenly">
          <div className="flex min-w-[160px] flex-col items-center md:items-start">
            <p className="text-lg font-semibold text-text-semidark">
              Truy cập nhanh
            </p>
            <div className="mt-2 flex flex-col text-center md:text-left">
              {site.navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className="block py-1 transition-colors hover:text-primary"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex min-w-[180px] flex-col items-center md:items-start">
            <p className="text-lg font-semibold text-text-semidark">Liên hệ</p>
            <div className="mt-2 flex flex-col text-center md:text-left">
              <a
                href={site.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block py-1 transition-colors hover:text-primary"
              >
                {site.facebookLabel}
              </a>
              <a
                href={`mailto:${site.email}`}
                className="block py-1 transition-colors hover:text-primary"
              >
                {site.email}
              </a>
            </div>
          </div>

          <div className="flex min-w-[150px] flex-col items-center md:items-start">
            <p className="text-lg font-semibold text-text-semidark">
              Tuỳ chỉnh
            </p>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? "Chuyển giao diện sáng" : "Chuyển giao diện tối"}
              className="mt-3 flex h-8 w-[70px] cursor-pointer items-center rounded-full bg-gradient-to-r from-primary/40 to-primary-to/40 px-0.5 transition-colors"
            >
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-full bg-bg-light shadow transition-transform duration-200 ${
                  isDark ? "translate-x-[38px]" : "translate-x-0"
                }`}
              >
                {isDark ? (
                  <svg
                    className="h-5 w-5 text-indigo-400"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M9.528 1.718a.75.75 0 01.162.819A8.97 8.97 0 009 6a9 9 0 009 9 8.97 8.97 0 003.463-.69.75.75 0 01.981.98 10.503 10.503 0 01-9.694 6.46c-5.799 0-10.5-4.701-10.5-10.5 0-4.368 2.667-8.112 6.46-9.694a.75.75 0 01.818.162z"
                    />
                  </svg>
                ) : (
                  <svg
                    className="h-5 w-5 text-orange-500"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM18.894 6.166a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.59zM21.75 12a.75.75 0 01-.75.75h-2.25a.75.75 0 010-1.5H21a.75.75 0 01.75.75zM17.834 18.894a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 10-1.061 1.06l1.59 1.591zM12 18a.75.75 0 01.75.75V21a.75.75 0 01-1.5 0v-2.25A.75.75 0 0112 18zM7.758 17.303a.75.75 0 00-1.061-1.06l-1.591 1.59a.75.75 0 001.06 1.061l1.591-1.59zM6 12a.75.75 0 01-.75.75H3a.75.75 0 010-1.5h2.25A.75.75 0 016 12zM6.697 7.757a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 00-1.061 1.06l1.59 1.591z" />
                  </svg>
                )}
              </span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
