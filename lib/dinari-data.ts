export type Locale = 'fr' | 'ar' | 'en'

export type PlanId = 'bidaya' | 'elmahir' | 'errais' | 'eddhamen'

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

export interface PricingTier {
  id: PlanId
  name: string
  ratePercent: number
  monthlyDzd: number
  badge?: Record<Locale, string>
  tagline: Record<Locale, string>
  summary: Record<Locale, string>
  breakEven?: Record<Locale, string>
  extraFeatures: Record<Locale, string[]>
  featured?: boolean
  goldBorder?: boolean
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'bidaya',
    name: 'Bidaya',
    ratePercent: 3.5,
    monthlyDzd: 0,
    tagline: {
      fr: 'Pour démarrer sans engagement',
      ar: 'للانطلاق بدون التزام شهري',
      en: 'Launch online with zero fixed fees',
    },
    summary: {
      fr: '1 page produit partageable avec protection Dhamen & livraison 58 wilayas.',
      ar: 'صفحة منتج للمشاركة مع حماية ضامن والتوصيل لـ 58 ولاية.',
      en: '1 shareable checkout link with Dhamen escrow & 58-wilaya shipping.',
    },
    extraFeatures: {
      fr: [
        'Vitrine gratuite et permanente sans abonnement',
        'Suivi clair des commandes et reçus infalsifiables',
        'Zéro commission sur les frais de livraison',
      ],
      ar: [
        'واجهة مجانية ودائمة بدون اشتراك شهري',
        'متابعة واضحة للطلبات وإيصالات غير قابلة للتعديل',
        'صفر عمولة على مصاريف التوصيل',
      ],
      en: [
        'Permanent zero-subscription starter storefront',
        'Immutable order ledger & tamper-evident receipts',
        '0% commission ever charged on delivery fees',
      ],
    },
  },
  {
    id: 'elmahir',
    name: 'El Mahir',
    ratePercent: 2.5,
    monthlyDzd: 990,
    featured: true,
    badge: {
      fr: 'Le plus choisi',
      ar: 'الأكثر اختياراً',
      en: 'Most popular',
    },
    tagline: {
      fr: 'Pour les boutiques actives',
      ar: 'للمتاجر النشطة عبر الإنترنت',
      en: 'Built for active merchants & creators',
    },
    summary: {
      fr: 'Boutique complète + 3 pages promo, badge Vendeur Vérifié et suivi hebdo.',
      ar: 'متجر كامل + 3 صفحات عروض، شارة بائع موثّق ومتابعة أسبوعية.',
      en: 'Full online storefront + 3 promo pages, Verified Seller badge & weekly stats.',
    },
    breakEven: {
      fr: 'Astuce claire : devient plus avantageux que l’offre gratuite dès 99 000 DA de ventes par mois.',
      ar: 'نصيحة واضحة: يصبح أوفر من العرض المجاني ابتداءً من 99,000 دج مبيعات شهرياً.',
      en: 'Break-even insight: outperforms Bidaya once monthly merchandise sales pass 99,000 DZD.',
    },
    extraFeatures: {
      fr: [
        'Lien boutique propre à mettre en bio Instagram ou TikTok',
        'Commission réduite à 2,5 % hors livraison',
        'Statistiques hebdomadaires des vues et commandes',
      ],
      ar: [
        'رابط متجر احترافي لوضعه في بايو إنستغرام أو تيك توك',
        'عمولة مخفضة إلى 2.5% خارج مصاريف التوصيل',
        'إحصائيات أسبوعية للمشاهدات والطلبات',
      ],
      en: [
        'Clean branded URL for Instagram, Facebook & TikTok bios',
        'Lowered 2.5% platform rate (excluding shipping)',
        'Weekly traffic, conversion & order dashboards',
      ],
    },
  },
  {
    id: 'errais',
    name: 'Er Rais',
    ratePercent: 1.5,
    monthlyDzd: 3900,
    tagline: {
      fr: 'Pour les marques qui font du volume',
      ar: 'للعلامات التجارية ذات الحجم الكبير',
      en: 'Engineered for high-volume e-commerce brands',
    },
    summary: {
      fr: 'Boutique + 10 pages promo, articles illimités, import Excel, factures PDF & stats wilayas.',
      ar: 'متجر + 10 صفحات عروض، منتجات غير محدودة، استيراد Excel وفواتير PDF.',
      en: 'Storefront + 10 campaign pages, unlimited SKUs, pro PDF invoices & wilaya stats.',
    },
    breakEven: {
      fr: 'Astuce claire : devient plus avantageux dès 291 000 DA de ventes par mois.',
      ar: 'نصيحة واضحة: يصبح الأكثر توفيرًا ابتداءً من 291,000 دج مبيعات شهرياً.',
      en: 'Break-even insight: saves more from 291,000 DZD/month in merchandise volume.',
    },
    extraFeatures: {
      fr: [
        'Import catalogue rapide par fichier Excel / CSV',
        'Retrait du logo Dinari sur votre boutique publique',
        'Suivi des campagnes publicitaires Facebook & Instagram',
      ],
      ar: [
        'استيراد سريع للمنتجات عبر ملف Excel / CSV',
        'إزالة شعار ديناري من واجهة متجرك العامة',
        'تتبع نتائج إعلانات فيسبوك وإنستغرام بدقة',
      ],
      en: [
        'Bulk catalog onboarding via Excel / CSV upload',
        'Full white-label storefront (remove Dinari footer badge)',
        'Meta & social ad conversion tracking support',
      ],
    },
  },
  {
    id: 'eddhamen',
    name: 'Ed Dhamen',
    ratePercent: 0,
    monthlyDzd: 9900,
    goldBorder: true,
    badge: {
      fr: '0 % commission',
      ar: '0% عمولة',
      en: '0% commission',
    },
    tagline: {
      fr: 'Zéro commission, liberté totale',
      ar: 'صفر عمولة، حرية كاملة',
      en: 'Zero sales fee, 100% unit margin',
    },
    summary: {
      fr: 'Boutiques & pages illimitées, support prioritaire et 100 % du prix produit pour vous.',
      ar: 'متاجر وصفحات غير محدودة، دعم أولوي و100% من سعر المنتج لك.',
      en: 'Unlimited stores & campaign pages, priority support & 100% of every product sale.',
    },
    breakEven: {
      fr: 'Astuce claire : devient le plus rentable dès 400 000 DA de ventes par mois.',
      ar: 'نصيحة واضحة: الأكثر ربحية ابتداءً من 400,000 دج مبيعات شهرياً.',
      en: 'Break-even insight: unmatched unit economics starting at 400,000 DZD/month.',
    },
    extraFeatures: {
      fr: [
        'Vous gardez 100 % du prix de chaque article vendu',
        'Pages promo et vitrines illimitées',
        'Accompagnement prioritaire par notre équipe',
      ],
      ar: [
        'تحتفظ بكامل سعر كل منتج يتم بيعه (100%)',
        'متاجر وصفحات عروض بدون حد أقصى',
        'مرافقة ودعم بأولوية قصوى من فريقنا',
      ],
      en: [
        'Retain 100% of every completed merchandise sale',
        'Unlimited storefronts and promo funnel pages',
        'Priority merchant onboarding & operations support',
      ],
    },
  },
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
