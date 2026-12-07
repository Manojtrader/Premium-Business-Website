import { useState, useEffect } from 'react';

export const GENERATED_IMAGES = {
  aurelleHero: '/src/assets/images/aurelle_hero_jewellery_1796655864361.jpg',
  aurelleEarrings: '/src/assets/images/aurelle_atelier_craft_1796655866125.jpg',
  estatexHero: '/src/assets/images/estatex_villa_architecture_1796655866008.jpg',
  royalTableHero: '/src/assets/images/royal_table_dining_1796655866862.jpg',
  ironDistrictHero: '/src/assets/images/iron_district_training_1796655865716.jpg',
  nexoraHero: '/src/assets/images/nexora_executive_studio_1796655866348.jpg',
} as const;

export interface DemoSiteMeta {
  id: string;
  route: string;
  brand: string;
  sector: string;
  summary: string;
  palette: [string, string, string];
  typography: string;
  heroImage: string;
}

export const DEMO_SITES: DemoSiteMeta[] = [
  {
    id: 'jewellery',
    route: '/jewellery',
    brand: 'AURELLE',
    sector: 'Haute Joaillerie & Atelier',
    summary: 'Obsidian, champagne gold, and warm ivory storefront with live category filtering, piece detail drawers, and configurable WhatsApp concierge links.',
    palette: ['#09090B', '#D4AF37', '#FAF7F2'],
    typography: 'Cormorant Garamond + DM Sans',
    heroImage: GENERATED_IMAGES.aurelleHero,
  },
  {
    id: 'real-estate',
    route: '/real-estate',
    brand: 'ESTATEX',
    sector: 'Architectural Real Estate',
    summary: 'Editorial property monograph featuring live search, location & price filters, architectural floorplate specs, and private viewing scheduling.',
    palette: ['#F7F6F2', '#141413', '#8C6D46'],
    typography: 'Playfair Display + Plus Jakarta Sans',
    heroImage: GENERATED_IMAGES.estatexHero,
  },
  {
    id: 'restaurant',
    route: '/restaurant',
    brand: 'THE ROYAL TABLE',
    sector: 'Contemporary Fine Dining',
    summary: 'Dark walnut and burnished gold dining room experience with tasting menu tabs, dietary filters, sommelier gallery, and validated table reservations.',
    palette: ['#18100C', '#D6A85E', '#F3ECE1'],
    typography: 'Cormorant Garamond + Plus Jakarta Sans',
    heroImage: GENERATED_IMAGES.royalTableHero,
  },
  {
    id: 'gym',
    route: '/gym',
    brand: 'IRON DISTRICT',
    sector: 'Strength & Performance Club',
    summary: 'Industrial charcoal and electric orange athletic club with interactive tier comparison, coach roster, facility zones, and membership enrolment.',
    palette: ['#060607', '#141518', '#FF5500'],
    typography: 'Barlow Condensed + DM Sans',
    heroImage: GENERATED_IMAGES.ironDistrictHero,
  },
  {
    id: 'business',
    route: '/business',
    brand: 'NEXORA',
    sector: 'International Corporate Advisory',
    summary: 'Swiss-grid consultancy platform presenting numbered advisory practices, expandable service specs, quantified demo case studies, and lead intake.',
    palette: ['#FAFAFA', '#0B132B', '#1D4ED8'],
    typography: 'Plus Jakarta Sans + JetBrains Mono',
    heroImage: GENERATED_IMAGES.nexoraHero,
  },
];

const DEFAULT_WHATSAPP = '+15550192834';
const STORAGE_KEY = 'atelier_v_whatsapp_number';

export function formatWhatsAppUrl(phone: string, message: string): string {
  const digits = phone.replace(/[^\d]/g, '') || '15550192834';
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function useWhatsAppConfig() {
  const [phone, setPhone] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) || DEFAULT_WHATSAPP;
    } catch {
      return DEFAULT_WHATSAPP;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, phone);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [phone]);

  return { phone, setPhone, defaultPhone: DEFAULT_WHATSAPP };
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/[^\d]/g, '');
  return digits.length >= 7 && digits.length <= 15;
}
