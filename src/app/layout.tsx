import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ScrollToTop } from "@/components/ScrollToTop";
import { ThemeProvider } from "@/components/ThemeProvider";
import { homeService } from "@/services/homeService";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "vietnamese"],
});

export const metadata: Metadata = {
  title: "Ban học tập Công nghệ Phần mềm",
  description: "Ban học tập Đoàn khoa Công nghệ Phần mềm",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const site = await homeService.getSiteConfig();

  return (
    <html lang="vi" className={`${inter.variable} antialiased`} suppressHydrationWarning>
      <body className="flex min-h-screen w-full flex-col font-sans">
        <ThemeProvider>
          <Header site={site} />
          <main className="w-full flex-1 pt-[64px] md:pt-[90px]">{children}</main>
          <Footer site={site} />
          <ScrollToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
