export type Locale = 'fr' | 'ar' | 'en'

export interface WilayaItem {
  id: number
  name: string
  arName: string
}

export const WILAYAS: WilayaItem[] = [
  { id: 1, name: 'Adrar', arName: 'أدرار' },
  { id: 2, name: 'Chlef', arName: 'الشلف' },
  { id: 3, name: 'Laghouat', arName: 'الأغواط' },
  { id: 4, name: 'Oum El Bouaghi', arName: 'أم البواقي' },
  { id: 5, name: 'Batna', arName: 'باتنة' },
  { id: 6, name: 'Béjaïa', arName: 'بجاية' },
  { id: 7, name: 'Biskra', arName: 'بسكرة' },
  { id: 8, name: 'Béchar', arName: 'بشار' },
  { id: 9, name: 'Blida', arName: 'البليدة' },
  { id: 10, name: 'Bouira', arName: 'البويرة' },
  { id: 11, name: 'Tamanrasset', arName: 'تمنراست' },
  { id: 12, name: 'Tébessa', arName: 'تبسة' },
  { id: 13, name: 'Tlemcen', arName: 'تلمسان' },
  { id: 14, name: 'Tiaret', arName: 'تيارت' },
  { id: 15, name: 'Tizi Ouzou', arName: 'تيزي وزو' },
  { id: 16, name: 'Alger', arName: 'الجزائر' },
  { id: 17, name: 'Djelfa', arName: 'الجلفة' },
  { id: 18, name: 'Jijel', arName: 'جيجل' },
  { id: 19, name: 'Sétif', arName: 'سطيف' },
  { id: 20, name: 'Saïda', arName: 'سعيدة' },
  { id: 21, name: 'Skikda', arName: 'سكيكدة' },
  { id: 22, name: 'Sidi Bel Abbès', arName: 'سيدي بلعباس' },
  { id: 23, name: 'Annaba', arName: 'عنابة' },
  { id: 24, name: 'Guelma', arName: 'قالمة' },
  { id: 25, name: 'Constantine', arName: 'قسنطينة' },
  { id: 26, name: 'Médéa', arName: 'المدية' },
  { id: 27, name: 'Mostaganem', arName: 'مستغانم' },
  { id: 28, name: "M'Sila", arName: 'المسيلة' },
  { id: 29, name: 'Mascara', arName: 'معسكر' },
  { id: 30, name: 'Ouargla', arName: 'ورقلة' },
  { id: 31, name: 'Oran', arName: 'وهران' },
  { id: 32, name: 'El Bayadh', arName: 'البيض' },
  { id: 33, name: 'Illizi', arName: 'إليزي' },
  { id: 34, name: 'Bordj Bou Arréridj', arName: 'برج بوعريريج' },
  { id: 35, name: 'Boumerdès', arName: 'بومرداس' },
  { id: 36, name: 'El Tarf', arName: 'الطارف' },
  { id: 37, name: 'Tindouf', arName: 'تندوف' },
  { id: 38, name: 'Tissemsilt', arName: 'تيسمسيلت' },
  { id: 39, name: 'El Oued', arName: 'الوادي' },
  { id: 40, name: 'Khenchela', arName: 'خنشلة' },
  { id: 41, name: 'Souk Ahras', arName: 'سوق أهراس' },
  { id: 42, name: 'Tipaza', arName: 'تيبازة' },
  { id: 43, name: 'Mila', arName: 'ميلة' },
  { id: 44, name: 'Aïn Defla', arName: 'عين الدفلى' },
  { id: 45, name: 'Naâma', arName: 'النعامة' },
  { id: 46, name: 'Aïn Témouchent', arName: 'عين تموشنت' },
  { id: 47, name: 'Ghardaïa', arName: 'غرداية' },
  { id: 48, name: 'Relizane', arName: 'غليزان' },
  { id: 49, name: 'Timimoun', arName: 'تيميمون' },
  { id: 50, name: 'Bordj Badji Mokhtar', arName: 'برج باجي مختار' },
  { id: 51, name: 'Ouled Djellal', arName: 'أولاد جلال' },
  { id: 52, name: 'Béni Abbès', arName: 'بني عباس' },
  { id: 53, name: 'In Salah', arName: 'عين صالح' },
  { id: 54, name: 'In Guezzam', arName: 'عين قزام' },
  { id: 55, name: 'Touggourt', arName: 'تقرت' },
  { id: 56, name: 'Djanet', arName: 'جانت' },
  { id: 57, name: "El M'Ghair", arName: 'المغير' },
  { id: 58, name: 'El Meniaa', arName: 'المنيعة' },
]

export type PlanId = 'batolis' | 'bronze' | 'silver' | 'golden'

export interface PricingTier {
  id: PlanId
  name: string
  monthlyDzd: number
  /** Charged with the monthly price when it is debited. */
  serviceFeeDzd: number
  ratePercent: number
  /** null means unlimited */
  products: number | null
  stores: number | null
  landingPages: number | null
}

export const PRICING_TIERS: PricingTier[] = [
  { id: 'batolis', name: 'Batolis', monthlyDzd: 0, serviceFeeDzd: 0, ratePercent: 2, products: 5, stores: 0, landingPages: 1 },
  { id: 'bronze', name: 'Bronze', monthlyDzd: 1490, serviceFeeDzd: 10, ratePercent: 0, products: 10, stores: 1, landingPages: 3 },
  { id: 'silver', name: 'Silver', monthlyDzd: 4900, serviceFeeDzd: 10, ratePercent: 0, products: 15, stores: 1, landingPages: 10 },
  { id: 'golden', name: 'Golden', monthlyDzd: 12900, serviceFeeDzd: 10, ratePercent: 0, products: null, stores: null, landingPages: null },
]

export interface StoreThemeOption {
  id: 'store' | 'brand' | 'business' | 'minimal'
  name: Record<Locale, string>
  subtitle: Record<Locale, string>
  accentHex: string
  headerBg: string
  productTitle: Record<Locale, string>
  priceNumber: number
  priceText: string
}

export const STOREFRONT_THEMES: StoreThemeOption[] = [
  {
    id: 'store',
    name: {
      fr: 'Boutique Classique',
      ar: 'متجر كلاسيكي',
      en: 'Classic Store',
    },
    subtitle: {
      fr: 'Catalogue clair & formulaire 58 wilayas direct',
      ar: 'كتالوج واضح ونموذج طلب مباشر لـ 58 ولاية',
      en: 'Clear catalog & direct 58-wilaya checkout',
    },
    accentHex: '#0D7377',
    headerBg: '#001A3B',
    productTitle: {
      fr: 'Sac en cuir artisanal — Alger',
      ar: 'حقيبة جلدية يدوية — الجزائر',
      en: 'Handcrafted Leather Bag — Algiers',
    },
    priceNumber: 2000,
    priceText: '2 000 DA',
  },
  {
    id: 'brand',
    name: {
      fr: 'Image de Marque',
      ar: 'هوية وعلامة',
      en: 'Brand Showcase',
    },
    subtitle: {
      fr: 'Mise en scène éditoriale pour créateurs & labels',
      ar: 'عرض بصري راقٍ للمصممين والعلامات المحلية',
      en: 'Editorial showcase for creators & labels',
    },
    accentHex: '#B45309',
    headerBg: '#1E293B',
    productTitle: {
      fr: 'Coffret soin naturel — Édition Limitée',
      ar: 'طقم عناية طبيعي — إصدار خاص',
      en: 'Natural Care Gift Set — Limited',
    },
    priceNumber: 3400,
    priceText: '3 400 DA',
  },
  {
    id: 'business',
    name: {
      fr: 'Professionnel',
      ar: 'احترافي للأعمال',
      en: 'Business Pro',
    },
    subtitle: {
      fr: 'Structuré pour la confiance & gros volumes',
      ar: 'مصمم للثقة والطلبات ذات الحجم الكبير',
      en: 'Structured for trust & higher volume',
    },
    accentHex: '#005C5B',
    headerBg: '#0F172A',
    productTitle: {
      fr: 'Montre acier inoxydable + Garantie',
      ar: 'ساعة فولاذ مقاوم للصدأ مع ضمان',
      en: 'Stainless Steel Watch + Warranty',
    },
    priceNumber: 6800,
    priceText: '6 800 DA',
  },
  {
    id: 'minimal',
    name: {
      fr: 'Épuré',
      ar: 'تصميم بسيط',
      en: 'Minimal Store',
    },
    subtitle: {
      fr: 'Navigation ultra rapide pour bio Instagram & TikTok',
      ar: 'تصفح فائق السرعة لروابط إنستغرام وتيك توك',
      en: 'Ultra-fast navigation for social bios',
    },
    accentHex: '#63A047',
    headerBg: '#064E3B',
    productTitle: {
      fr: 'Écouteurs sans fil — Livraison Express',
      ar: 'سماعات لاسلكية — توصيل سريع',
      en: 'Wireless Earbuds — Express Shipping',
    },
    priceNumber: 4500,
    priceText: '4 500 DA',
  },
]
