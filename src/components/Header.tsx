"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import type { NavItem, SiteConfig } from "@/types/common";
import { SocialIcon } from "./Icons";

function isRouteActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function DesktopNavLinks({ navItems }: { navItems: NavItem[] }) {
  const pathname = usePathname();

  return (
    <nav className="flex items-center">
      {navItems.map((item) => {
        const active = !item.external && isRouteActive(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noopener noreferrer" : undefined}
            className={`relative px-3 py-2 font-semibold transition-colors hover:text-primary ${
              active ? "text-primary" : "text-text-semidark"
            }`}
          >
            <span>{item.label}</span>
            {active && (
              <span className="absolute right-5 bottom-0 left-5 h-0.5 rounded-full bg-gradient-to-r from-primary to-primary-to" />
            )}
          </Link>
        );
      })}
    </nav>
  );
}

function DesktopNavFallback({ navItems }: { navItems: NavItem[] }) {
  return (
    <nav className="flex items-center">
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          target={item.external ? "_blank" : undefined}
          rel={item.external ? "noopener noreferrer" : undefined}
          className="relative px-3 py-2 font-semibold text-text-semidark transition-colors hover:text-primary"
        >
          <span>{item.label}</span>
        </Link>
      ))}
    </nav>
  );
}

function MobileNavLinks({
  navItems,
  onNavigate,
}: {
  navItems: NavItem[];
  onNavigate: () => void;
}) {
  const pathname = usePathname();

  return (
    <nav className="mt-[64px] flex flex-col">
      {navItems.map((item) => {
        const active = !item.external && isRouteActive(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noopener noreferrer" : undefined}
            onClick={onNavigate}
            className={`w-full px-3 py-3 text-center font-semibold transition-colors hover:bg-bg-light ${
              active
                ? "bg-gradient-to-r from-primary/30 to-primary-to/30 text-primary"
                : "text-text-semidark"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function Header({ site }: { site: SiteConfig }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Desktop Header */}
      <header
        className={`fixed top-0 z-40 hidden h-[90px] w-full items-center justify-between bg-bg px-p-body transition-shadow duration-300 md:flex ${
          scrolled ? "shadow-md shadow-black/5 dark:shadow-black/30" : ""
        }`}
      >
        <div className="flex flex-1 items-center">
          <Link href="/" className="inline-block">
            <Image
              src={site.logoSrc}
              alt="logo"
              width={60}
              height={60}
              className="h-[60px] w-auto"
              priority
            />
          </Link>
        </div>

        <Suspense fallback={<DesktopNavFallback navItems={site.navItems} />}>
          <DesktopNavLinks navItems={site.navItems} />
        </Suspense>

        <div className="flex flex-1 justify-end">
          <div className="flex space-x-2">
            {site.socialLinks.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                style={{ backgroundColor: social.color }}
                className="flex h-9 w-9 items-center justify-center rounded-full text-white transition-transform hover:scale-105 hover:opacity-90"
              >
                <SocialIcon platform={social.platform} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </header>

      {/* Mobile Header */}
      <header
        className={`fixed top-0 z-40 flex h-[64px] w-full items-center justify-between bg-bg px-p-body transition-shadow duration-300 md:hidden ${
          scrolled ? "shadow-md shadow-black/5 dark:shadow-black/30" : ""
        }`}
      >
        <Link href="/" className="inline-block">
          <Image
            src={site.logoSrc}
            alt="logo"
            width={44}
            height={44}
            className="h-11 w-auto"
            priority
          />
        </Link>

        <button
          type="button"
          aria-label="Mở menu"
          onClick={() => setMobileOpen(true)}
          className="cursor-pointer p-1"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.8}
            className="h-8 w-8"
          >
            <defs>
              <linearGradient
                id="mobile-menu-gradient"
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="rgb(var(--clr-primary))" />
                <stop offset="100%" stopColor="rgb(var(--clr-primary-to))" />
              </linearGradient>
            </defs>
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              stroke="url(#mobile-menu-gradient)"
              d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
            />
          </svg>
        </button>

        {/* Mobile Drawer */}
        <div
          className={`fixed inset-0 z-50 transition-all duration-200 ${
            mobileOpen ? "visible" : "invisible pointer-events-none"
          }`}
        >
          <div
            onClick={() => setMobileOpen(false)}
            className={`fixed inset-0 bg-black/50 transition-opacity duration-200 ${
              mobileOpen ? "opacity-100" : "opacity-0"
            }`}
          />
          <div
            className={`relative flex h-screen w-full max-w-[360px] flex-col bg-bg transition-transform duration-300 ${
              mobileOpen ? "translate-x-0" : "-translate-x-full"
            }`}
          >
            <button
              type="button"
              aria-label="Đóng menu"
              onClick={() => setMobileOpen(false)}
              className="absolute top-4 right-4 cursor-pointer text-primary"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.8}
                stroke="currentColor"
                className="h-8 w-8"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            <Suspense fallback={<div className="mt-[64px]" />}>
              <MobileNavLinks
                navItems={site.navItems}
                onNavigate={() => setMobileOpen(false)}
              />
            </Suspense>

            <div className="mt-6 flex justify-center space-x-2">
              {site.socialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  style={{ backgroundColor: social.color }}
                  className="flex h-9 w-9 items-center justify-center rounded-full text-white"
                >
                  <SocialIcon platform={social.platform} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
