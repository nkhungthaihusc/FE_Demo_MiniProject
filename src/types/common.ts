export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  meta?: {
    total?: number;
    timestamp?: string;
    source?: "mock" | "api";
  };
}

export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

export type SocialPlatformKey =
  | "youtube"
  | "facebook"
  | "instagram"
  | "tiktok"
  | "group"
  | "teams";

export interface SocialLink {
  id: string;
  platform: SocialPlatformKey;
  label: string;
  href: string;
  color: string;
  hoverColor: string;
}

export interface SiteConfig {
  brandName: string;
  fullName: string;
  foundedDate: string;
  description: string;
  email: string;
  facebookLabel: string;
  facebookUrl: string;
  logoSrc: string;
  navItems: NavItem[];
  socialLinks: SocialLink[];
}
