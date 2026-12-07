import type { SocialPlatformKey } from "./common";

export interface StatItem {
  id: string;
  value: number;
  suffix?: string;
  label: string;
}

export interface PlatformItem {
  id: string;
  platform: SocialPlatformKey;
  title: string;
  description: string;
  href: string;
}

export interface ActivityItem {
  id: string;
  title: string;
  paragraphs: string[];
  image: string;
}

export interface MemberItem {
  id: string;
  name: string;
  role: string;
  avatar?: string;
  initials: string;
  accentColor: string;
}

export interface CohortGroup {
  cohort: string;
  members: MemberItem[];
}

export interface AboutData {
  intro: {
    emoji: string;
    prefix: string;
    highlight: string;
    suffix: string;
    paragraphs: string[];
    slogan: string;
  };
  stats: StatItem[];
  platforms: PlatformItem[];
  activities: ActivityItem[];
  cohorts: CohortGroup[];
}
