export interface Hero {
  id: string;
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
  imageUrl: string;
}

export interface Banner {
  id: string;
  title: string;
  text: string;
  imageUrl: string;
  order: number;
  isActive: boolean;
}

export interface TextSection {
  id: string;
  key: string;
  title: string;
  body: string;
  order: number;
}

export interface Homepage {
  hero: Hero | null;
  banners: Banner[];
  textSections: TextSection[];
}

export interface UpdateHeroInput {
  title?: string;
  subtitle?: string;
  ctaText?: string;
  ctaLink?: string;
  imageUrl?: string;
}

export interface UpdateBannerInput {
  title?: string;
  text?: string;
  imageUrl?: string;
  order?: number;
  isActive?: boolean;
}

export interface UpdateTextSectionInput {
  title?: string;
  body?: string;
  order?: number;
}
