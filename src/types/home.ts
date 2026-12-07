export interface HeroSlide {
  id: number | string;
  title: string;
  subtitle?: string;
  src: string;
  link?: string;
  external?: boolean;
}

export interface HomeData {
  hero: {
    highlightTitle: string;
    title: string;
    description: string;
    primaryCta: {
      label: string;
      href: string;
    };
    secondaryCta: {
      label: string;
      href: string;
    };
  };
  slideImages: HeroSlide[];
}
