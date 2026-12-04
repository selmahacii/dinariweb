import type { Locale } from './dinari-data'

export interface SiteCopy {
  nav: {
    ariaLabel: string
    method: string
    workflow: string
    pricing: string
    faq: string
    track: string
    cta: string
    openMenu: string
    closeMenu: string
  }
  hero: {
    badge: string
    titlePrefix: string
    titleHighlight: string
    subtitle: string
    ctaPrimary: string
    ctaSecondary: string
    microNote: string
    metrics: Array<{ value: string; label: string; highlight?: boolean }>
    capabilityPills: string[]
    walletPersonalTab: string
    walletProTab: string
    phoneBalanceLabel: string
    phoneBalanceVal: string
    phoneProBalanceLabel: string
    phoneProBalanceVal: string
    phoneQuickP2P: string
    phoneQuickQR: string
    phoneQuickEscrow: string
    phoneNotifTitle: string
    phoneNotifDesc: string
    phoneProNotifTitle: string
    phoneProNotifDesc: string
    phoneShieldPill: string
    phoneFooterNetwork: string
    phoneScreenTitle: string
    phoneActionHeading: string
    phoneCardsHeading: string
    phoneActivityHeading: string
    phoneViewAll: string
    phoneCardPromoTag: string
    phoneCardPromoTitle: string
    phoneCardPromoSub: string
    phoneActivityDate: string
    phoneActivityAmountPersonal: string
    phoneActivityAmountPro: string
  }
  darkComparison: {
    eyebrow: string
    titleMuted: string
    titleBright: string
    desc: string
    cta: string
    bar1Title: string
    bar1LeftLabel: string
    bar1RightLabel: string
    bar2Title: string
    bar2LeftLabel: string
    bar2RightLabel: string
    statNum: string
    statLabel: string
    footnote: string
  }
  methodSection: {
    eyebrow: string
    title: string
    subtitle: string
    inDinariLabel: string
    cards: Array<{
      num: string
      badge: string
      title: string
      desc: string
      highlight: string
    }>
  }
  stepsSection: {
    eyebrow: string
    title: string
    subtitle: string
    tabWalkthrough: string
    tabMobile: string
    tabStudio: string
    exampleCaption: string
    channelPills: string[]
    safetyPill: string
    steps: Array<{
      num: string
      title: string
      desc: string
      pill: string
    }>
  }
  audiences: {
    title: string
    subtitle: string
    cards: Array<{
      eyebrow: string
      hook: string
      statValue: string
      statLabel: string
      attribution: string
      cta: string
      href: string
    }>
  }
  beforeAfter: {
    eyebrow: string
    title: string
    subtitle: string
    dmColTitle: string
    dinariColTitle: string
    rows: Array<{ before: string; after: string }>
    galleryTitle: string
    gallerySubtitle: string
    storefrontSlug: string
    orderCta: string
    wilayaLabel: string
  }
  pricingSection: {
    eyebrow: string
    title: string
    subtitle: string
    simTitle: string
    presetsLabel: string
    productPriceLabel: string
    shippingFeeLabel: string
    choosePlanLabel: string
    clientPaysLabel: string
    deliveryPartLabel: string
    dinariFeeLabel: string
    inYourPocketLabel: string
    neverTaxedNote: string
    perMonth: string
    onSalesNote: string
    seeIncluded: string
    hideIncluded: string
    chooseOffer: string
    guarantees: string[]
    guaranteeBoxTitle: string
    guaranteeBoxDesc: string
    ctaNote: string
  }
  trackSection: {
    title: string
    subtitle: string
    refPlaceholder: string
    phonePlaceholder: string
    submitLabel: string
  }
  securitySection: {
    eyebrow: string
    title: string
    subtitle: string
    col1Title: string
    col1Points: Array<{ title: string; desc: string }>
    col2Title: string
    col2Items: Array<{
      status: 'ready' | 'pending' | 'soon'
      title: string
      badge: string
    }>
    platformNoticeTitle: string
    platformNoticeText: string
  }
  downloadSection: {
    eyebrow: string
    title: string
    subtitle: string
    browserTitle: string
    browserBadge: string
    browserDesc: string
    browserCta: string
    androidTitle: string
    androidBadge: string
    androidDesc: string
    androidCta: string
    androidHelp: string
    qrCaption: string
    qrAriaLabel: string
    storesNote: string
  }
  contactSection: {
    title: string
    subtitle: string
    nameLabel: string
    phoneLabel: string
    wilayaLabel: string
    wilayaPlaceholder: string
    messageLabel: string
    consentLabel: string
    submitBtn: string
    sendingBtn: string
    successMsg: string
    validationMissing: string
    validationConsent: string
    networkError: string
    honeypotLabel: string
  }
  faqSection: {
    eyebrow: string
    title: string
    items: Array<{ q: string; a: string }>
  }
  footer: {
    tagline: string
    address: string
    colPlatformTitle: string
    colSolutionsTitle: string
    colAccessTitle: string
    colCompanyTitle: string
    legalNotice: string
    privacy: string
    cookies: string
    copyright: string
  }
  legalModal: {
    publisherLabel: string
    publisherValue: string
    registrationLabel: string
    registrationValue: string
    contactLabel: string
    activityLabel: string
    activityValue: string
    privacyDataLabel: string
    privacyDataValue: string
    privacyCookiesLabel: string
    privacyCookiesValue: string
  }
  cookiesBanner: {
    text: string
    refuse: string
    accept: string
  }
}

export const COPY: Record<Locale, SiteCopy> = {
  en: {
    nav: {
      ariaLabel: 'Main navigation',
      method: 'Method',
      workflow: 'Workflow',
      pricing: 'Pricing',
      faq: 'FAQ',
      track: 'Track Parcel',
      cta: 'Get Started',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      badge: 'For Algerian online buyers, creators & 58-wilaya brands',
      titlePrefix: 'Pay online and sell across Algeria, ',
      titleHighlight: 'with full protection.',
      subtitle:
        'Dinari unites dual personal and business DZD wallets, instant phone or QR transfers, Dhamen escrow protection until parcel confirmation, and 2-minute storefronts across 58 wilayas.',
      ctaPrimary: 'Get Dinari now',
      ctaSecondary: 'See how protection works',
      microNote: '0 DZD account signup · Dual Personal & Pro wallets · 0% shipping fee commission',
      metrics: [
        { value: '58', label: 'Algerian wilayas covered (Home & Stopdesk)' },
        { value: '0 DZD', label: 'Account signup & delivery fee commission', highlight: true },
        { value: '2 min', label: 'To launch a branded storefront link' },
        { value: '100%', label: 'Dhamen escrow until parcel delivery confirmed' },
      ],
      capabilityPills: [
        'Dual Personal & Pro Wallets',
        'Dhamen Conditional Escrow',
        'Instant P2P & QR Transfers',
        'Yalidine & NoEst Ready',
        'CIB / Edahabia Partner Rollout',
      ],
      walletPersonalTab: 'Personal Wallet',
      walletProTab: 'Merchant Pro',
      phoneBalanceLabel: 'Personal Balance (DZD)',
      phoneBalanceVal: '12,450 DZD',
      phoneProBalanceLabel: 'Merchant Escrow Ready',
      phoneProBalanceVal: '2,000 DZD',
      phoneQuickP2P: 'P2P',
      phoneQuickQR: 'QR Pay',
      phoneQuickEscrow: 'Dhamen',
      phoneNotifTitle: 'Order #CMD-8421',
      phoneNotifDesc: '2,000 DZD safely locked until parcel inspection in Béchar',
      phoneProNotifTitle: 'Delivered #CMD-8421',
      phoneProNotifDesc: 'Buyer confirmed receipt → +2,000 DZD released (0% shipping fee)',
      phoneShieldPill: 'Dhamen Protection Active • Zero Scam Risk',
      phoneFooterNetwork: '58 Wilayas',
      phoneScreenTitle: 'Dinari Wallet',
      phoneActionHeading: 'Select a service',
      phoneCardsHeading: 'Active escrow & store cards',
      phoneActivityHeading: 'Latest activity',
      phoneViewAll: 'View all',
      phoneCardPromoTag: '2,000 DZD',
      phoneCardPromoTitle: 'Dhamen Escrow',
      phoneCardPromoSub: 'Protected Pay',
      phoneActivityDate: 'Today • Béchar',
      phoneActivityAmountPersonal: '2,000 DZD Held',
      phoneActivityAmountPro: '+2,000 DZD',
    },
    darkComparison: {
      eyebrow: 'DM CHAOS VS. PROTECTED COMMERCE',
      titleMuted: 'Unstructured DMs lose trust.',
      titleBright: 'Dinari gives you the system.',
      desc: 'Instead of juggling manual addresses in private messages or asking shoppers to wire money blindly, Dinari automates 58-wilaya checkout and keeps funds protected until delivery passes inspection.',
      cta: 'Track an active parcel',
      bar1Title: 'Commission charged on courier shipping fees',
      bar1LeftLabel: 'Dinari · 0% (Never taxed)',
      bar1RightLabel: 'Courier share 100% protected',
      bar2Title: 'Order capture & escrow clarity',
      bar2LeftLabel: '2-min structured checkout form',
      bar2RightLabel: 'Manual DM ping-pong eliminated',
      statNum: '58',
      statLabel: 'Wilayas with instant Home & Stopdesk tariff display',
      footnote: 'Zero invented claims — Dinari applies platform commission strictly to merchandise price.',
    },
    methodSection: {
      eyebrow: 'TRUST ARCHITECTURE',
      title: 'Six safeguards engineered into every dinar',
      subtitle: 'Clear consumer rules backed by ledger discipline — zero financial jargon, zero surprise fees.',
      inDinariLabel: 'In Dinari:',
      cards: [
        {
          num: '01',
          badge: 'Escrow Lock',
          title: 'Dhamen Conditional Custody',
          desc: 'Buyer funds stay securely held by Dinari rather than leaving blindly upfront, releasing only upon confirmed parcel receipt.',
          highlight: 'Freeze payout in 1 tap before confirmation if anything is off.',
        },
        {
          num: '02',
          badge: 'Strict Isolation',
          title: 'Dual Personal & Business Wallets',
          desc: 'Run personal DZD balance and everyday peer transfers completely separated from commercial online store payouts.',
          highlight: 'Customer funds are accounted separately from operating expenses.',
        },
        {
          num: '03',
          badge: '0% Delivery Cut',
          title: 'Shipping Fees Never Taxed',
          desc: 'Delivery fees belong to the courier driver and carrier network across all 58 wilayas, never Dinari.',
          highlight: 'Commission calculates strictly on item price alone.',
        },
        {
          num: '04',
          badge: 'Instant QR & P2P',
          title: 'Send & Pay Without Typing Errors',
          desc: 'Send money to friends or verified stores in seconds via phone number or scannable QR code.',
          highlight: 'Recipient identity and exact DZD amount display before confirming.',
        },
        {
          num: '05',
          badge: '4 Themes',
          title: 'Storefronts Ready in 2 Minutes',
          desc: 'Replace scattered Instagram and TikTok messages with clean product links, promo pages, and coupons.',
          highlight: 'Connect Yalidine/NoEst or use built-in Home & Stopdesk routes.',
        },
        {
          num: '06',
          badge: 'Full Honesty',
          title: 'CIB / Edahabia & Immutable Ledger',
          desc: 'Card rails are technically engineered with zero storage of full 16-digit PAN numbers or CVV2 codes.',
          highlight: 'Official bank rollout underway; utility bills follow next.',
        },
      ],
    },
    stepsSection: {
      eyebrow: 'INTERACTIVE WORKFLOW',
      title: 'Set up protection once. Run smoothly every day.',
      subtitle: 'Walk through a real Béchar-to-Algiers order or toggle tabs inside the window to preview mobile wallets and store themes.',
      tabWalkthrough: 'Escrow Flow',
      tabMobile: 'Wallet App',
      tabStudio: 'Store Themes',
      exampleCaption: 'Interactive flow — select a step or use arrow keys',
      channelPills: ['Direct Links', 'QR Payments', 'P2P Transfers', '58W Home & Stopdesk', 'Yalidine / NoEst'],
      safetyPill: 'Disputed orders lock funds automatically before payout',
      steps: [
        {
          num: '01',
          title: 'Place order & lock funds in Dhamen',
          desc: 'Choose your item (e.g. 2,000 DZD bag) and Home or Stopdesk delivery for Béchar. Payment locks safely inside Dinari.',
          pill: 'Escrow Locked',
        },
        {
          num: '02',
          title: 'Ship & follow live across 58 wilayas',
          desc: 'The merchant dispatches through connected couriers while both sides follow real-time progress at dinari.dz/track.',
          pill: 'In Transit',
        },
        {
          num: '03',
          title: 'Inspect parcel before releasing funds',
          desc: 'Verify item condition upon delivery. Spotted an issue before confirming? Pause the release immediately for fair review.',
          pill: 'Buyer Check',
        },
        {
          num: '04',
          title: 'Instant net settlement to Merchant Wallet',
          desc: 'Confirmation releases 100% of net item value straight into the merchant Pro Wallet (2,000 DZD on Ed Dhamen).',
          pill: '+2,000 DZD Released',
        },
      ],
    },
    audiences: {
      title: 'Built for every side of Algerian commerce',
      subtitle: 'Whether you shop once a month or ship hundreds of parcels across 58 wilayas.',
      cards: [
        {
          eyebrow: 'FOR ONLINE SHOPPERS',
          hook: '“I want my parcel verified before the seller gets paid.”',
          statValue: '100% Escrow',
          statLabel: 'Dhamen protection until delivery confirmed',
          attribution: 'Instant parcel tracking at /track with reference + phone',
          cta: 'See protection steps',
          href: '#workflow',
        },
        {
          eyebrow: 'FOR SOCIAL & DM SELLERS',
          hook: '“I waste hours retyping wilaya addresses and shipping fees.”',
          statValue: '2 Minutes',
          statLabel: 'Branded checkout link ready for IG, TikTok & WhatsApp',
          attribution: 'Includes 4 themes, coupons & cart recovery tools',
          cta: 'Preview store themes',
          href: '#workflow',
        },
        {
          eyebrow: 'FOR HIGH-VOLUME BRANDS',
          hook: '“Commission cuts eat into profits as my order count scales.”',
          statValue: '0% Sales Fee',
          statLabel: 'Zero transaction commission on Ed Dhamen plan',
          attribution: 'Plus 0% commission ever charged on delivery charges',
          cta: 'Simulate your profit',
          href: '#pricing',
        },
      ],
    },
    beforeAfter: {
      eyebrow: 'OPERATIONAL UPGRADE',
      title: 'Manual DMs vs. structured Dinari storefronts',
      subtitle: 'See exactly what changes the moment you switch from DM selling.',
      dmColTitle: 'Traditional DM Selling',
      dinariColTitle: 'Your Dinari Storefront',
      rows: [
        {
          before: 'Chasing buyer phone, commune & wilaya line by line',
          after: 'Structured 58-wilaya checkout filled by the customer',
        },
        {
          before: 'Repeating delivery prices across chats all day',
          after: 'Home & Stopdesk tariffs displayed automatically',
        },
        {
          before: 'Scattered spreadsheets and unverified cash risk',
          after: 'Unified ledger with protected payouts & tracking IDs',
        },
        {
          before: 'No dedicated landing URL for Meta / TikTok ads',
          after: '4 store templates + campaign pages out of the box',
        },
      ],
      galleryTitle: '4 storefront templates ready out of the box',
      gallerySubtitle: 'Click a style to inspect live checkout formatting:',
      storefrontSlug: 'dinari.dz/s/your-brand',
      orderCta: 'Confirm Protected Order',
      wilayaLabel: '58-wilaya Home or Stopdesk — Auto rate',
    },
    pricingSection: {
      eyebrow: 'TRANSPARENT OFFER & SIMULATOR',
      title: 'Start at 0 DZD fixed cost. Keep 100% as volume grows.',
      subtitle: 'Calculate exact unit payouts below — shipping fees are always 0% taxed.',
      simTitle: 'Real-Time Margin & Escrow Calculator',
      presetsLabel: 'Quick scenarios:',
      productPriceLabel: 'Merchandise price',
      shippingFeeLabel: 'Courier fee (0% Dinari fee)',
      choosePlanLabel: 'Choose merchant plan',
      clientPaysLabel: 'Total paid by buyer',
      deliveryPartLabel: 'Courier share (never taxed)',
      dinariFeeLabel: 'Dinari fee',
      inYourPocketLabel: 'Net into Merchant Wallet',
      neverTaxedNote: 'Shipping Never Taxed',
      perMonth: '/ month',
      onSalesNote: 'on merchandise value only',
      seeIncluded: 'View included tools',
      hideIncluded: 'Hide tools',
      chooseOffer: 'Select this plan',
      guarantees: [
        '0 DZD account creation & Bidaya starter tier',
        '0% commission ever deducted from courier delivery fees',
        'Separated Personal & Merchant Pro DZD wallets',
        'Automated 58-wilaya Home & Stopdesk shipping rates',
        'Tamper-evident double-entry payout receipts',
        'Multi-carrier integration (Yalidine, NoEst & more)',
      ],
      guaranteeBoxTitle: 'The Zero Delivery-Tax Guarantee',
      guaranteeBoxDesc: 'Whether you ship for 400 DZD or 1,200 DZD, every dinar of shipping goes directly to your carrier.',
      ctaNote: 'Web PWA (app.dinari.dz) & signed Android APK (v1.0.0) live today',
    },
    trackSection: {
      title: 'Already expecting a Dinari parcel?',
      subtitle: 'Look up shipment progress online using your order reference and phone number.',
      refPlaceholder: 'Order ID (e.g. CMD-123456)',
      phonePlaceholder: 'Phone number (e.g. 0550...)',
      submitLabel: 'Check shipment',
    },
    securitySection: {
      eyebrow: 'SECURITY & TRANSPARENCY',
      title: 'Safeguards & current rollout status',
      subtitle: 'Strict compliance honesty — clear separation between live tools and upcoming bank rails.',
      col1Title: 'How money & data stay protected',
      col1Points: [
        {
          title: 'Client-Funds Segregation',
          desc: 'Wallet balances and held escrow funds remain ledger-separated from company operating expenses.',
        },
        {
          title: 'Zero Full PAN / CVV2 Storage',
          desc: 'Card architecture never stores full 16-digit card numbers or CVV2 security codes.',
        },
        {
          title: 'Progressive Verification (> 50,000 DZD)',
          desc: 'Higher account volumes trigger progressive ID verification against fake profiles.',
        },
        {
          title: 'Dispute Hold & Append-Only Ledger',
          desc: 'Open disputes lock payouts immediately with immutable transaction history.',
        },
      ],
      col2Title: 'Where features stand today',
      col2Items: [
        {
          status: 'ready',
          title: 'Dual DZD Wallet, P2P & QR, Dhamen Escrow & 58-Wilaya Storefronts',
          badge: 'Live Today',
        },
        {
          status: 'pending',
          title: 'CIB, Edahabia & BaridiMob Bank Card Rail',
          badge: 'Integration ready — Partner activation underway',
        },
        {
          status: 'soon',
          title: 'Utility Bills & Telecom Recharge Modules',
          badge: 'In preparation (Coming soon)',
        },
      ],
      platformNoticeTitle: 'Platform Regulatory Disclosure',
      platformNoticeText:
        'Dinari is an Algerian financial technology and commerce platform offering DZD wallets, escrow workflows, and merchant storefronts. Dinari is not a bank, holds no banking license, and provides zero credit or interest.',
    },
    downloadSection: {
      eyebrow: 'INSTANT ACCESS',
      title: 'Start using Dinari in seconds',
      subtitle: 'Open directly in any browser or install the signed Android APK.',
      browserTitle: 'Web App (iPhone, Android & Desktop)',
      browserBadge: 'No Install',
      browserDesc: 'Launch app.dinari.dz immediately and pin it to your mobile home screen.',
      browserCta: 'Launch Web App',
      androidTitle: 'Dinari for Android (v1.0.0)',
      androidBadge: 'Signed APK',
      androidDesc: 'Download the signed Android release directly or scan the QR code from another device.',
      androidCta: 'Download Android APK',
      androidHelp: 'Enable “Install unknown apps” if prompted by Android.',
      qrCaption: 'Scan on mobile',
      qrAriaLabel: 'Dinari Android APK download QR code',
      storesNote: 'Google Play Store & Apple App Store listings are in preparation.',
    },
    contactSection: {
      title: 'Ready to onboard your store or have questions?',
      subtitle: 'Leave your details and our Algiers team will get back to you promptly.',
      nameLabel: 'Full name or Business name',
      phoneLabel: 'Algerian phone number',
      wilayaLabel: 'Wilaya (1–58)',
      wilayaPlaceholder: 'Select your wilaya (01 to 58)',
      messageLabel: 'How can we help? (optional)',
      consentLabel: 'I consent for Dinari to process this inquiry and contact me directly.',
      submitBtn: 'Submit request',
      sendingBtn: 'Sending...',
      successMsg: 'Thank you! Your request has been received by our Algiers team.',
      validationMissing: 'Please enter your name, phone number, and wilaya.',
      validationConsent: 'Please check the consent box so we can contact you.',
      networkError: 'Network error. Please check your connection and try again.',
      honeypotLabel: 'Company website',
    },
    faqSection: {
      eyebrow: 'FAQ',
      title: 'Frequently asked questions',
      items: [
        {
          q: 'How does Dhamen protection prevent scams when shopping online?',
          a: 'When you pay through Dhamen Protected Checkout, funds lock safely inside Dinari rather than going straight to the seller. Money releases only once you receive and inspect your parcel. If anything looks wrong, pause payout in one tap before confirming.',
        },
        {
          q: 'Is opening a personal Dinari Wallet or starter store really free?',
          a: 'Yes. Account creation is 0 DZD, and the Bidaya merchant plan carries zero monthly subscription fee (3.5% applies strictly on completed product sales, never on courier charges).',
        },
        {
          q: 'Why does Dinari charge 0% commission on shipping fees?',
          a: 'Delivery charges compensate your courier driver or carrier partner across the 58 wilayas, not our platform. Dinari computes commission strictly on merchandise value alone.',
        },
        {
          q: 'Can I keep personal DZD transfers separate from my online store?',
          a: 'Yes. One unified account manages a Dual Wallet setup separating personal P2P & QR activity from commercial storefront balances and payouts.',
        },
        {
          q: 'Can sellers connect existing Yalidine or NoEst courier accounts?',
          a: 'Yes. Connect your own carrier contract or route via pre-configured Home and Stopdesk delivery partners with live /track shipment lookup.',
        },
        {
          q: 'Are CIB, Edahabia, and utility bill payments already live?',
          a: 'CIB & Edahabia card integration is technically ready (never storing full 16-digit PAN or CVV2) and completing official activation with banking partners; utility bills are next in preparation. Dual Wallets, P2P/QR, Dhamen escrow, and 58-wilaya tracking are live today.',
        },
        {
          q: 'Does Dinari operate as a bank or issue credit/interest?',
          a: 'No. Dinari is an Algerian commerce and wallet software technology platform. It is not a bank, does not issue loans, and offers zero interest or credit.',
        },
      ],
    },
    footer: {
      tagline: 'Protected digital wallets, Dhamen escrow checkout, and 58-wilaya storefronts built for Algeria.',
      address: 'Dely Ibrahim, Algiers, Algeria',
      colPlatformTitle: 'Platform',
      colSolutionsTitle: 'Use Cases',
      colAccessTitle: 'Access & Tools',
      colCompanyTitle: 'Company & Legal',
      legalNotice: 'Legal Notice',
      privacy: 'Privacy Policy',
      cookies: 'Manage Cookies',
      copyright: 'Dinari Algeria. All rights reserved.',
    },
    legalModal: {
      publisherLabel: 'Publisher',
      publisherValue: 'Dinari Algeria — Dely Ibrahim, Algiers, Algeria.',
      registrationLabel: 'Corporate & Legal Filings',
      registrationValue:
        'Published under Algerian law — official registration records (RC / NIF) communicated upon formal inquiry via contact@dinari.dz.',
      contactLabel: 'Official Contact',
      activityLabel: 'Scope & Status',
      activityValue:
        'Algerian digital wallet, escrow checkout workflows, and 58-wilaya storefront technology platform (not a licensed bank; offers no loans or interest).',
      privacyDataLabel: 'Personal Data',
      privacyDataValue:
        'Information entered in contact or order-tracking forms is strictly used to answer inquiries or show shipment progress with explicit consent.',
      privacyCookiesLabel: 'Cookies',
      privacyCookiesValue:
        'Only essential functional preferences are stored unless agreed otherwise. Zero third-party ad trackers are loaded.',
    },
    cookiesBanner: {
      text: 'We use strictly essential storage needed for site preferences. No third-party advertising trackers are active.',
      refuse: 'Refuse',
      accept: 'Accept',
    },
  },
  fr: {
    nav: {
      ariaLabel: 'Navigation principale',
      method: 'Méthode',
      workflow: 'Parcours',
      pricing: 'Tarifs',
      faq: 'FAQ',
      track: 'Suivre un colis',
      cta: 'Commencer',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
    },
    hero: {
      badge: 'Pour acheteurs, créateurs et marques e-commerce • 58 wilayas',
      titlePrefix: 'Payez en ligne et vendez partout, ',
      titleHighlight: 'en toute protection.',
      subtitle:
        'Dinari réunit Double Wallet DZD Personnel & Pro, transferts instantanés par téléphone ou QR, paiement protégé Dhamen jusqu’à confirmation du colis et boutiques connectées aux 58 wilayas.',
      ctaPrimary: 'Accéder à Dinari',
      ctaSecondary: 'Voir comment ça marche',
      microNote: 'Inscription 0 DA · Double Wallet Perso & Pro · 0 % commission sur la livraison',
      metrics: [
        { value: '58', label: 'Wilayas desservies (Domicile & Stopdesk)' },
        { value: '0 DA', label: 'Inscription & commission sur livraison', highlight: true },
        { value: '2 min', label: 'Pour lancer votre vitrine en ligne' },
        { value: '100%', label: 'Fonds protégés jusqu’à réception validée' },
      ],
      capabilityPills: [
        'Double Wallet Perso & Pro',
        'Séquestre Conditionnel Dhamen',
        'Transferts P2P & QR Instantanés',
        'Yalidine & NoEst Compatibles',
        'Activation CIB / Edahabia en cours',
      ],
      walletPersonalTab: 'Portefeuille Perso',
      walletProTab: 'Espace Pro',
      phoneBalanceLabel: 'Solde Personnel (DA)',
      phoneBalanceVal: '12 450 DA',
      phoneProBalanceLabel: 'Séquestre Marchand',
      phoneProBalanceVal: '2 000 DA',
      phoneQuickP2P: 'Envoi',
      phoneQuickQR: 'QR Pay',
      phoneQuickEscrow: 'Dhamen',
      phoneNotifTitle: 'Commande #CMD-8421',
      phoneNotifDesc: '2 000 DA bloqués en sécurité jusqu’à vérification à Béchar',
      phoneProNotifTitle: 'Livrée #CMD-8421',
      phoneProNotifDesc: 'Réception confirmée → +2 000 DA libérés (0 % sur livraison)',
      phoneShieldPill: 'Protection Dhamen active • Zéro arnaque',
      phoneFooterNetwork: '58 Wilayas',
      phoneScreenTitle: 'Wallet Dinari',
      phoneActionHeading: 'Choisir un service',
      phoneCardsHeading: 'Cartes & commandes actives',
      phoneActivityHeading: 'Activité récente',
      phoneViewAll: 'Tout voir',
      phoneCardPromoTag: '2 000 DA',
      phoneCardPromoTitle: 'Dhamen',
      phoneCardPromoSub: 'Achat Protégé',
      phoneActivityDate: 'Aujourd’hui • Béchar',
      phoneActivityAmountPersonal: '2 000 DA bloqués',
      phoneActivityAmountPro: '+2 000 DA',
    },
    darkComparison: {
      eyebrow: 'DM ANARCHIQUES VS. DINARI',
      titleMuted: 'Les DM manuels font perdre des ventes.',
      titleBright: 'Dinari structure chaque dinar.',
      desc: 'Au lieu de copier des adresses en messages privés ou d’exiger des virements sans garantie, Dinari automatise vos commandes sur 58 wilayas et protège l’argent jusqu’à la livraison.',
      cta: 'Suivre un colis en direct',
      bar1Title: 'Commission prise sur les frais de livraison',
      bar1LeftLabel: 'Dinari · 0 % (Jamais taxé)',
      bar1RightLabel: '100 % réservé au transporteur',
      bar2Title: 'Clarté des commandes & séquestre',
      bar2LeftLabel: 'Formulaire structuré en 2 min',
      bar2RightLabel: 'Finis les allers-retours en DM',
      statNum: '58',
      statLabel: 'Wilayas avec calcul automatique Domicile & Stopdesk',
      footnote: 'Zéro chiffre inventé — la commission Dinari porte uniquement sur le prix produit.',
    },
    methodSection: {
      eyebrow: 'ARCHITECTURE DE CONFIANCE',
      title: 'Six garanties intégrées à chaque dinar',
      subtitle: 'Des règles simples et vérifiables — zéro jargon technique, zéro coût caché.',
      inDinariLabel: 'Dans Dinari :',
      cards: [
        {
          num: '01',
          badge: 'Séquestre',
          title: 'Protection Conditionnelle Dhamen',
          desc: 'L’argent reste bloqué sous garde Dinari et n’est libéré au vendeur qu’après confirmation du colis.',
          highlight: 'Gelez le versement en 1 clic avant validation en cas de souci.',
        },
        {
          num: '02',
          badge: 'Séparation nette',
          title: 'Double Wallet Perso & Pro',
          desc: 'Séparez vos transferts quotidiens en DZD des encaissements commerciaux de votre boutique.',
          highlight: 'Fonds clients comptabilisés à part des charges de l’entreprise.',
        },
        {
          num: '03',
          badge: '0 % livraison',
          title: 'Frais transporteur jamais taxés',
          desc: 'Les frais de livraison rémunèrent intégralement le livreur sur les 58 wilayas.',
          highlight: 'Commission calculée exclusivement sur le prix de l’article.',
        },
        {
          num: '04',
          badge: 'QR & P2P',
          title: 'Envois rapides sans erreur',
          desc: 'Transférez par numéro de téléphone ou payez via QR code vérifié en quelques secondes.',
          highlight: 'Identité du destinataire et montant contrôlés avant envoi.',
        },
        {
          num: '05',
          badge: '4 Thèmes',
          title: 'Vitrine prête en 2 minutes',
          desc: 'Transformez vos liens Instagram et TikTok en boutique structurée avec coupons et suivi.',
          highlight: 'Branchez Yalidine/NoEst ou profitez du réseau configuré.',
        },
        {
          num: '06',
          badge: 'Transparence',
          title: 'Rail CIB / Edahabia & Grand Livre',
          desc: 'Intégration monétique conçue sans stockage du numéro complet à 16 chiffres ni CVV2.',
          highlight: 'Activation bancaire en cours ; factures en préparation.',
        },
      ],
    },
    stepsSection: {
      eyebrow: 'PARCOURS INTERACTIF',
      title: 'Configurez une fois. Vendez et achetez sereinement.',
      subtitle: 'Explorez un achat réel Béchar ← Alger étape par étape, ou prévisualisez le Wallet et les 4 thèmes de boutique.',
      tabWalkthrough: 'Parcours Dhamen',
      tabMobile: 'Wallet Mobile',
      tabStudio: '4 Thèmes Vitrine',
      exampleCaption: 'Parcours interactif — cliquez sur une étape ou utilisez les flèches',
      channelPills: ['Liens directs', 'Paiement QR', 'Transferts P2P', 'Domicile & Stopdesk', 'Yalidine / NoEst'],
      safetyPill: 'En cas de litige avant validation, les fonds restent bloqués',
      steps: [
        {
          num: '01',
          title: 'Commandez et sécurisez le montant',
          desc: 'Choisissez l’article (ex. sac 2 000 DA) et la livraison vers Béchar. Le paiement reste protégé chez Dinari.',
          pill: 'Argent protégé',
        },
        {
          num: '02',
          title: 'Expédition suivie sur 58 wilayas',
          desc: 'Le vendeur expédie via son transporteur et chacun suit le trajet sur dinari.dz/track.',
          pill: 'En acheminement',
        },
        {
          num: '03',
          title: 'Inspectez le colis à réception',
          desc: 'Contrôlez la conformité puis validez. Une anomalie ? Geler le versement en 1 clic avant confirmation.',
          pill: 'Contrôle acheteur',
        },
        {
          num: '04',
          title: 'Libération nette vers le Wallet Pro',
          desc: 'Votre validation crédite immédiatement 2 000 DA nets dans l’espace Pro du vendeur (offre Ed Dhamen).',
          pill: '+2 000 DA libérés',
        },
      ],
    },
    audiences: {
      title: 'Pensé pour chaque acteur du commerce algérien',
      subtitle: 'Que vous achetiez ponctuellement en ligne ou expédiez partout sur 58 wilayas.',
      cards: [
        {
          eyebrow: 'POUR ACHETEURS',
          hook: '« Je veux vérifier mon colis avant que le vendeur soit payé. »',
          statValue: '100% Séquestre',
          statLabel: 'Protection Dhamen jusqu’à confirmation',
          attribution: 'Suivi instantané sur /track avec référence + téléphone',
          cta: 'Voir les étapes',
          href: '#workflow',
        },
        {
          eyebrow: 'POUR VENDEURS RÉSEAUX SOCIAUX',
          hook: '« Je perds des heures à répéter les tarifs de livraison en DM. »',
          statValue: '2 Minutes',
          statLabel: 'Lien boutique pro prêt pour IG, TikTok & WhatsApp',
          attribution: '4 thèmes prêts, codes promo & relance paniers',
          cta: 'Tester les thèmes',
          href: '#workflow',
        },
        {
          eyebrow: 'POUR MARQUES EN CROISSANCE',
          hook: '« Les commissions pèsent sur ma marge quand mon volume augmente. »',
          statValue: '0 % Commission',
          statLabel: 'Sur vos ventes avec la formule Ed Dhamen',
          attribution: 'Et 0 % à vie sur tous les frais de livraison',
          cta: 'Simuler mon revenu',
          href: '#pricing',
        },
      ],
    },
    beforeAfter: {
      eyebrow: 'GAIN OPÉRATIONNEL',
      title: 'Vente en DM vs. Vitrine Dinari',
      subtitle: 'Visualisez ce qui change dès le premier jour.',
      dmColTitle: 'Vente classique en DM',
      dinariColTitle: 'Votre Vitrine Dinari',
      rows: [
        {
          before: 'Copier-coller manuel nom, téléphone et commune',
          after: 'Formulaire clair rempli par le client (58 wilayas)',
        },
        {
          before: 'Répéter les frais de livraison toute la journée',
          after: 'Tarif Domicile / Stopdesk affiché automatiquement',
        },
        {
          before: 'Cahiers dispersés et risque cash sans garantie',
          after: 'Historique infalsifiable & paiement protégé Dhamen',
        },
        {
          before: 'Aucun lien adapté aux campagnes sponsorisées',
          after: '4 thèmes boutique + pages produits prêtes',
        },
      ],
      galleryTitle: '4 styles de vitrines inclus',
      gallerySubtitle: 'Cliquez pour prévisualiser le rendu boutique :',
      storefrontSlug: 'dinari.dz/s/votre-boutique',
      orderCta: 'Commander en sécurité',
      wilayaLabel: 'Livraison 58 wilayas — Tarif calculé',
    },
    pricingSection: {
      eyebrow: 'OFFRE & SIMULATEUR',
      title: 'Démarrez à 0 DA/mois. Gardez jusqu’à 100 % en grandissant.',
      subtitle: 'Calculez votre revenu net — la livraison n’est jamais soumise à commission.',
      simTitle: 'Simulateur de marge en direct',
      presetsLabel: 'Exemples rapides :',
      productPriceLabel: 'Prix du produit',
      shippingFeeLabel: 'Frais de livraison (0 % taxe)',
      choosePlanLabel: 'Choisir une formule',
      clientPaysLabel: 'Total payé par le client',
      deliveryPartLabel: 'Part livreur (jamais taxée)',
      dinariFeeLabel: 'Commission Dinari',
      inYourPocketLabel: 'Net dans votre Wallet Pro',
      neverTaxedNote: 'Livraison 0 % taxée',
      perMonth: '/ mois',
      onSalesNote: 'sur le prix produit uniquement',
      seeIncluded: 'Voir le détail',
      hideIncluded: 'Masquer',
      chooseOffer: 'Choisir cette offre',
      guarantees: [
        'Inscription 0 DA & formule gratuite Bidaya sans engagement',
        '0 % de commission sur les frais de livraison',
        'Double Wallet DZD séparant perso et boutique',
        'Calcul automatique 58 wilayas Domicile & Stopdesk',
        'Reçus et grand livre double-entrée infalsifiables',
        'Compatibilité multi-transporteurs (Yalidine, NoEst…)',
      ],
      guaranteeBoxTitle: 'Garantie Zéro Commission Livraison',
      guaranteeBoxDesc: 'Chaque dinar de livraison revient intégralement à votre transporteur.',
      ctaNote: 'Web PWA (app.dinari.dz) & APK Android v1.0.0 signée disponibles dès aujourd’hui',
    },
    trackSection: {
      title: 'Vous suivez une commande Dinari ?',
      subtitle: 'Consultez la progression avec votre référence commande et votre numéro de téléphone.',
      refPlaceholder: 'N° commande (ex. CMD-123456)',
      phonePlaceholder: 'Téléphone (ex. 0550...)',
      submitLabel: 'Vérifier le colis',
    },
    securitySection: {
      eyebrow: 'SÉCURITÉ & TRANSPARENCE',
      title: 'Garde-fous & état réel du déploiement',
      subtitle: 'Distinction claire entre services actifs aujourd’hui et intégrations bancaires en cours.',
      col1Title: 'Protection des fonds & données',
      col1Points: [
        {
          title: 'Fonds clients séparés de l’entreprise',
          desc: 'Soldes et achats protégés comptabilisés distinctement des charges Dinari.',
        },
        {
          title: 'Zéro stockage de carte complète ni CVV2',
          desc: 'Aucun stockage des 16 chiffres ni du code CVV2 sur nos serveurs.',
        },
        {
          title: 'Vérification progressive (> 50 000 DA)',
          desc: 'Contrôle d’identité au-delà des seuils pour bloquer les faux comptes.',
        },
        {
          title: 'Gel litige & grand livre immuable',
          desc: 'Tout litige gèle le transfert sur une piste d’audit infalsifiable.',
        },
      ],
      col2Title: 'Disponibilité réelle aujourd’hui',
      col2Items: [
        {
          status: 'ready',
          title: 'Double Wallet DZD, P2P/QR, Séquestre Dhamen & Boutiques 58 wilayas',
          badge: 'Disponible dès aujourd’hui',
        },
        {
          status: 'pending',
          title: 'Cartes CIB, Edahabia & BaridiMob',
          badge: 'Intégration prête — Activation partenaires en cours',
        },
        {
          status: 'soon',
          title: 'Paiement de factures & services',
          badge: 'En préparation (bientôt disponible)',
        },
      ],
      platformNoticeTitle: 'Précision réglementaire',
      platformNoticeText:
        'Dinari est une plateforme technologique algérienne de portefeuille digital en DZD, séquestre et vitrines e-commerce. Dinari n’est ni une banque ni un établissement de crédit et n’offre ni prêt ni intérêts.',
    },
    downloadSection: {
      eyebrow: 'ACCÈS DIRECT',
      title: 'Utiliser Dinari maintenant',
      subtitle: 'Depuis votre navigateur ou en téléchargeant l’APK Android signée.',
      browserTitle: 'Application Web (iPhone, Android & PC)',
      browserBadge: 'Sans installation',
      browserDesc: 'Ouvrez app.dinari.dz instantanément et ajoutez-le sur votre écran d’accueil.',
      browserCta: 'Ouvrir l’Application Web',
      androidTitle: 'Application Android (v1.0.0)',
      androidBadge: 'APK Signée',
      androidDesc: 'Téléchargez le fichier Android officiel ou scannez ce QR code.',
      androidCta: 'Télécharger l’APK Android',
      androidHelp: 'Autorisez l’installation depuis cette source si Android vous le demande.',
      qrCaption: 'Scanner sur mobile',
      qrAriaLabel: 'QR code de téléchargement Dinari Android',
      storesNote: 'Publication officielle sur Google Play et App Store en cours de préparation.',
    },
    contactSection: {
      title: 'Besoin d’accompagnement pour votre boutique ?',
      subtitle: 'Laissez vos coordonnées et notre équipe à Alger vous rappellera rapidement.',
      nameLabel: 'Nom complet ou Boutique',
      phoneLabel: 'Téléphone algérien',
      wilayaLabel: 'Wilaya (1–58)',
      wilayaPlaceholder: 'Choisissez votre wilaya (01 à 58)',
      messageLabel: 'Votre message (facultatif)',
      consentLabel: 'J’accepte que Dinari utilise ces informations pour me recontacter.',
      submitBtn: 'Envoyer la demande',
      sendingBtn: 'Envoi en cours...',
      successMsg: 'Merci ! Votre demande a bien été transmise à notre équipe à Alger.',
      validationMissing: 'Veuillez saisir votre nom, téléphone et wilaya.',
      validationConsent: 'Veuillez cocher la case d’accord pour être recontacté.',
      networkError: 'Erreur réseau, veuillez réessayer.',
      honeypotLabel: 'Site web',
    },
    faqSection: {
      eyebrow: 'FAQ',
      title: 'Questions fréquentes',
      items: [
        {
          q: 'Comment la protection Dhamen évite-t-elle les arnaques en ligne ?',
          a: 'L’argent reste bloqué sous garde Dinari tant que vous n’avez pas vérifié et confirmé votre colis. En cas de non-conformité avant validation, vous gelez le paiement en 1 clic.',
        },
        {
          q: 'L’inscription et la première boutique sont-elles gratuites ?',
          a: 'Oui, l’ouverture de compte coûte 0 DA et l’offre Bidaya est à 0 DA/mois (3,5 % uniquement sur les ventes abouties, hors livraison).',
        },
        {
          q: 'Pourquoi Dinari prend-il 0 % sur la livraison ?',
          a: 'Les frais de transport rémunèrent le livreur. Dinari applique sa commission strictement sur le prix du produit.',
        },
        {
          q: 'Puis-je séparer mon argent personnel de ma boutique ?',
          a: 'Oui, grâce au Double Wallet Personnel & Pro inclus dans le même compte.',
        },
        {
          q: 'Puis-je connecter mon compte Yalidine ou NoEst ?',
          a: 'Oui, connectez vos propres contrats transporteurs ou utilisez le réseau Domicile & Stopdesk configuré.',
        },
        {
          q: 'Les cartes CIB / Edahabia et factures sont-elles déjà actives ?',
          a: 'L’intégration technique CIB/Edahabia (zéro stockage 16 chiffres / CVV2) est en cours d’activation avec nos partenaires bancaires ; les factures suivront. Wallet DZD, P2P/QR et séquestre Dhamen fonctionnent aujourd’hui.',
        },
        {
          q: 'Dinari est-elle une banque ou offre-t-elle du crédit ?',
          a: 'Non. Dinari est une plateforme technologique de portefeuille DZD et de e-commerce ; ni banque, ni prêt, ni intérêts.',
        },
      ],
    },
    footer: {
      tagline: 'Portefeuilles digitaux DZD, séquestre Dhamen et vitrines connectées sur 58 wilayas.',
      address: 'Dely Ibrahim, Alger, Algérie',
      colPlatformTitle: 'Plateforme',
      colSolutionsTitle: 'Usages',
      colAccessTitle: 'Accès & Outils',
      colCompanyTitle: 'Société & Légal',
      legalNotice: 'Mentions légales',
      privacy: 'Confidentialité',
      cookies: 'Gérer mes cookies',
      copyright: 'Dinari Algérie. Tous droits réservés.',
    },
    legalModal: {
      publisherLabel: 'Éditeur',
      publisherValue: 'Dinari Algérie — Dely Ibrahim, Alger, Algérie.',
      registrationLabel: 'Identifiants légaux',
      registrationValue:
        'Édité conformément au droit algérien — informations d’immatriculation (RC / NIF) communiquées sur demande formelle via contact@dinari.dz.',
      contactLabel: 'Contact officiel',
      activityLabel: 'Activité & Statut',
      activityValue:
        'Plateforme technologique algérienne de portefeuille digital DZD, séquestre commercial et vitrines sur 58 wilayas (ni banque, ni crédit/intérêts).',
      privacyDataLabel: 'Données personnelles',
      privacyDataValue:
        'Les données saisies servent uniquement au suivi de commande ou à vous recontacter avec votre accord explicite.',
      privacyCookiesLabel: 'Cookies',
      privacyCookiesValue: 'Aucun traceur publicitaire tiers n’est activé sans votre accord.',
    },
    cookiesBanner: {
      text: 'Nous utilisons uniquement les cookies essentiels au bon fonctionnement du site. Aucun suivi publicitaire n’est activé.',
      refuse: 'Refuser',
      accept: 'Accepter',
    },
  },
  ar: {
    nav: {
      ariaLabel: 'القائمة الرئيسية',
      method: 'الآلية',
      workflow: 'المسار',
      pricing: 'الأسعار',
      faq: 'الأسئلة الشائعة',
      track: 'تتبّع طردك',
      cta: 'ابدأ الآن',
      openMenu: 'فتح القائمة',
      closeMenu: 'إغلاق القائمة',
    },
    hero: {
      badge: 'للمتسوقين وأصحاب المشاريع والعلامات عبر 58 ولاية',
      titlePrefix: 'ادفع أونلاين وبِع في كل الجزائر ',
      titleHighlight: 'بحماية كاملة.',
      subtitle:
        'تجمع منصة ديناري بين المحفظة المزدوجة (شخصي وتجاري) بالدينار، التحويلات الفورية برقم الهاتف أو QR، الدفع المحمي ضامن حتى تأكيد الطرد ومتاجر جاهزة في دقيقتين لـ 58 ولاية.',
      ctaPrimary: 'ابدأ مع ديناري',
      ctaSecondary: 'كيف تعمل الحماية',
      microNote: 'تسجيل مجاني 0 دج · محفظة شخصي وتجاري · 0% عمولة على التوصيل',
      metrics: [
        { value: '58', label: 'ولاية مغطاة بالتوصيل للمنزل والمكتب' },
        { value: '0 دج', label: 'تكلفة التسجيل وعمولة التوصيل', highlight: true },
        { value: '2 د', label: 'لإطلاق واجهة متجرك الاحترافية' },
        { value: '100%', label: 'أموال محمية بضامن حتى تأكيد الاستلام' },
      ],
      capabilityPills: [
        'محفظة مزدوجة شخصي وتجاري',
        'ضمان مشروط ضامن',
        'تحويل فوري P2P و QR',
        'ربط ياليدين ونويست جاهز',
        'تفعيل CIB والذهبية قيد الإنجاز',
      ],
      walletPersonalTab: 'المحفظة الشخصية',
      walletProTab: 'حساب التاجر',
      phoneBalanceLabel: 'الرصيد الشخصي (دج)',
      phoneBalanceVal: '12,450 دج',
      phoneProBalanceLabel: 'ضمان طلب قيد التوصيل',
      phoneProBalanceVal: '2,000 دج',
      phoneQuickP2P: 'تحويل',
      phoneQuickQR: 'دفع QR',
      phoneQuickEscrow: 'ضامن',
      phoneNotifTitle: 'طلب #CMD-8421',
      phoneNotifDesc: '2,000 دج محجوزة بأمان حتى فحص الطرد في بشار',
      phoneProNotifTitle: 'مُسلّم #CMD-8421',
      phoneProNotifDesc: 'أكّد الزبون الاستلام ← تحرير +2,000 دج صافية',
      phoneShieldPill: 'حماية ضامن مفعّلة • صفر احتيال',
      phoneFooterNetwork: '58 ولاية',
      phoneScreenTitle: 'محفظة ديناري',
      phoneActionHeading: 'اختر خدمة',
      phoneCardsHeading: 'البطاقات والطلبات المحمية',
      phoneActivityHeading: 'آخر العمليات',
      phoneViewAll: 'عرض الكل',
      phoneCardPromoTag: '2,000 دج',
      phoneCardPromoTitle: 'حماية ضامن',
      phoneCardPromoSub: 'دفع محمي 100%',
      phoneActivityDate: 'اليوم • بشار',
      phoneActivityAmountPersonal: '2,000 دج محجوزة',
      phoneActivityAmountPro: '+2,000 دج',
    },
    darkComparison: {
      eyebrow: 'فوضى الرسائل مقابل التجارة المنظمة',
      titleMuted: 'البيع العشوائي في الرسائل يضيّع الطلبات.',
      titleBright: 'ديناري تنظّم كل دينار.',
      desc: 'بدل نسخ العناوين يدوياً في الخاص أو مطالبة الزبون بتحويل مسبق دون ضمان، تؤتمت ديناري طلبات 58 ولاية وتحفظ المال حتى معاينة الطرد.',
      cta: 'تتبّع طرداً حالياً',
      bar1Title: 'العمولة المقتطعة من مصاريف التوصيل',
      bar1LeftLabel: 'ديناري · 0% (معفى تماماً)',
      bar1RightLabel: 'حصة الموزع محفوظة 100%',
      bar2Title: 'وضوح الطلبات والضمان المشروط',
      bar2LeftLabel: 'نموذج طلب منظم في دقيقتين',
      bar2RightLabel: 'إنهاء تكرار الرسائل اليدوية',
      statNum: '58',
      statLabel: 'ولاية بتسعير تلقائي للتوصيل للمنزل والمكتب',
      footnote: 'شفافية تامة — تحسب عمولة ديناري حصراً على سعر السلعة دون التوصيل.',
    },
    methodSection: {
      eyebrow: 'بنية الثقة',
      title: 'ست ضمانات مدمجة في كل عملية',
      subtitle: 'قواعد واضحة ومباشرة لحماية أموالك — دون مصطلحات تقنية معقدة.',
      inDinariLabel: 'في ديناري:',
      cards: [
        {
          num: '01',
          badge: 'حجز مشروط',
          title: 'حماية ضامن للأموال',
          desc: 'تبقى أموال المشتري محجوزة بأمان لدى ديناري ولا تحول للبائع إلا بعد تأكيد الاستلام.',
          highlight: 'تجميد الدفع بنقرة واحدة قبل التأكيد عند وجود خلل.',
        },
        {
          num: '02',
          badge: 'فصل محاسبي',
          title: 'محفظة مزدوجة: شخصي وتجاري',
          desc: 'افصل رصيدك الشخصي وتحويلاتك اليومية عن مبيعات متجرك الإلكتروني في حساب واحد.',
          highlight: 'فصل تام لأموال العملاء عن نفقات التشغيل.',
        },
        {
          num: '03',
          badge: '0% توصيل',
          title: 'صفر عمولة على التوصيل',
          desc: 'مصاريف الشحن من حق الموزع وشركات التوصيل عبر 58 ولاية وليست دخلاً للمنصة.',
          highlight: 'العمولة تُحتسب حصراً على قيمة المنتج.',
        },
        {
          num: '04',
          badge: 'QR و P2P',
          title: 'تحويلات فورية بدون أخطاء',
          desc: 'أرسل لأقاربك أو ادفع للمتاجر برقم الهاتف أو مسح رمز QR في لحظات.',
          highlight: 'تظهر هوية المستلم والمبلغ بوضوح قبل التأكيد.',
        },
        {
          num: '05',
          badge: '4 تصاميم',
          title: 'متجرك جاهز في دقيقتين',
          desc: 'استبدل رسائل إنستغرام وتيك توك بروابط شراء احترافية وكوبونات خصم.',
          highlight: 'اربط ياليدين/نويست أو استعمل شبكة التوصيل المدمجة.',
        },
        {
          num: '06',
          badge: 'شفافية كاملة',
          title: 'البطاقات البنكية والسجل الثابت',
          desc: 'ربط تقني مصمم دون تخزين للأرقام الـ 16 أو رمز الأمان CVV2.',
          highlight: 'التفعيل البنكي قيد الإنجاز، وتليها الفواتير.',
        },
      ],
    },
    stepsSection: {
      eyebrow: 'المسار التفاعلي',
      title: 'اضبط متجرك مرة. وبِع بأمان كل يوم.',
      subtitle: 'تصفح مثال طلب واقعي بين بشار والجزائر العاصمة أو بدّل التبويبات لمعاينة المحفظة والقوالب.',
      tabWalkthrough: 'مسار ضامن',
      tabMobile: 'تطبيق المحفظة',
      tabStudio: 'قوالب المتاجر',
      exampleCaption: 'مسار تفاعلي — اختر أي خطوة أو استعمل الأسهم',
      channelPills: ['روابط مباشرة', 'دفع QR', 'تحويل فوري P2P', 'توصيل للمنزل والمكتب', 'ياليدين / نويست'],
      safetyPill: 'النزاعات المفتوحة تجمد صرف الأموال تلقائياً قبل التحويل',
      steps: [
        {
          num: '01',
          title: 'اطلب مع حفظ المبلغ في ضامن',
          desc: 'اختر المنتج (مثلاً 2,000 دج) والتوصيل لبشار. يبقى المبلغ محفوظاً لدى ديناري.',
          pill: 'مبلغ محمي',
        },
        {
          num: '02',
          title: 'شحن ومتابعة عبر 58 ولاية',
          desc: 'يرسل التاجر الطرد ويتابع الطرفان المسار لحظة بلحظة عبر dinari.dz/track.',
          pill: 'في الطريق',
        },
        {
          num: '03',
          title: 'افحص الطرد قبل تحرير المبلغ',
          desc: 'تحقق من مطابقة الطلب عند التسليم. هل يوجد خلل؟ جمّد الصرف بنقرة قبل التأكيد.',
          pill: 'معاينة المشتري',
        },
        {
          num: '04',
          title: 'تحويل فوري لحساب التاجر',
          desc: 'يُحوّل صافي المبلغ فوراً لمحفظة التاجر (2,000 دج كاملة في باقة الضامن).',
          pill: 'تحرير +2,000 دج',
        },
      ],
    },
    audiences: {
      title: 'مصممة لكل أطراف التجارة في الجزائر',
      subtitle: 'سواء كنت تتسوق أونلاين أو تشحن مئات الطرود يومياً عبر 58 ولاية.',
      cards: [
        {
          eyebrow: 'للمتسوقين أونلاين',
          hook: '«أريد التحقق من طلبي قبل أن يستلم البائع المال.»',
          statValue: 'حماية 100%',
          statLabel: 'حجز ضامن حتى تأكيد الاستلام الفعلي',
          attribution: 'تتبع مباشر في /track برقم الطلب والهاتف',
          cta: 'اكتشف الخطوات',
          href: '#workflow',
        },
        {
          eyebrow: 'لبائعي السوشيال ميديا',
          hook: '«أضيّع ساعات في إعادة كتابة أسعار التوصيل بالرسائل.»',
          statValue: 'دقيقتان فقط',
          statLabel: 'رابط متجر جاهز لإنستغرام وتيك توك وواتساب',
          attribution: 'يشمل 4 قوالب وأكواد خصم واسترجاع السلات',
          cta: 'جرّب قوالب المتاجر',
          href: '#workflow',
        },
        {
          eyebrow: 'للعلامات التجارية',
          hook: '«العمولات تنقص من هامش الربح مع تضاعف المبيعات.»',
          statValue: '0% عمولة',
          statLabel: 'صفر عمولة مبيعات في باقة الضامن غير المحدودة',
          attribution: 'مع 0% دائماً على تكاليف التوصيل',
          cta: 'احسب صافي ربحك',
          href: '#pricing',
        },
      ],
    },
    beforeAfter: {
      eyebrow: 'نقلة عملية',
      title: 'البيع في الرسائل مقابل متجر ديناري',
      subtitle: 'شاهد الفرق منذ الطلب الأول.',
      dmColTitle: 'البيع التقليدي في الرسائل',
      dinariColTitle: 'متجرك على ديناري',
      rows: [
        {
          before: 'نسخ الهاتف والعنوان يدوياً لكل زبون',
          after: 'استمارة 58 ولاية يملؤها الزبون بوضوح',
        },
        {
          before: 'الرد طوال اليوم على سعر التوصيل',
          after: 'حساب تلقائي لسعر المنزل أو المكتب Stopdesk',
        },
        {
          before: 'دفاتر مشتتة ومخاطر الدفع غير المحمي',
          after: 'سجل إيصالات ثابت وحماية ضامن مدمجة',
        },
        {
          before: 'غياب رابط احترافي لحملات الإعلانات',
          after: '4 قوالب متاجر + صفحات عروض جاهزة',
        },
      ],
      galleryTitle: '4 قوالب متاجر جاهزة',
      gallerySubtitle: 'انقر لمعاينة واجهة الطلب:',
      storefrontSlug: 'dinari.dz/s/votre-boutique',
      orderCta: 'تأكيد الطلب المحمي',
      wilayaLabel: 'توصيل لـ 58 ولاية — تسعير تلقائي',
    },
    pricingSection: {
      eyebrow: 'عروض واضحة ومحاكي أرباح',
      title: 'ابدأ مجاناً بـ 0 دج. واحتفظ حتى 100% من مبيعاتك.',
      subtitle: 'احسب أرباحك بدقة — مصاريف التوصيل معفاة تماماً من أي عمولة.',
      simTitle: 'محاكي هامش الربح والضمان',
      presetsLabel: 'أمثلة سريعة:',
      productPriceLabel: 'سعر السلعة',
      shippingFeeLabel: 'تكلفة التوصيل (0% عمولة)',
      choosePlanLabel: 'اختر الباقة',
      clientPaysLabel: 'المجموع المدفوع',
      deliveryPartLabel: 'حصة الموزع (معفاة)',
      dinariFeeLabel: 'عمولة ديناري',
      inYourPocketLabel: 'صافي الربح في محفظة التاجر',
      neverTaxedNote: 'التوصيل 0% عمولة',
      perMonth: '/ شهرياً',
      onSalesNote: 'على سعر المنتج فقط',
      seeIncluded: 'عرض المميزات',
      hideIncluded: 'إخفاء',
      chooseOffer: 'ابدأ بهذه الباقة',
      guarantees: [
        'فتح حساب بـ 0 دج وباقة البداية بدون التزام شهري',
        '0% عمولة تقتطع من تكاليف التوصيل إطلاقاً',
        'محفظة مزدوجة تفصل بين الشخصي والتجاري',
        'تسعير تلقائي عبر 58 ولاية للمنزل والمكتب',
        'إيصالات وسجل قيود مالية ثابت',
        'تكامل مرن مع ياليدين ونويست وغيرهما',
      ],
      guaranteeBoxTitle: 'ضمان 0% عمولة على الشحن',
      guaranteeBoxDesc: 'كل دينار للتوصيل يذهب كاملاً لشركة النقل دون أي اقتطاع.',
      ctaNote: 'تطبيق الويب (app.dinari.dz) وتطبيق أندرويد APK v1.0.0 متاحان اليوم',
    },
    trackSection: {
      title: 'هل تنتظر طرداً عبر ديناري؟',
      subtitle: 'تابع شحنتك برقم الطلب ورقم هاتفك مباشرة.',
      refPlaceholder: 'رقم الطلب (مثال: CMD-123456)',
      phonePlaceholder: 'رقم الهاتف (مثال: 0550...)',
      submitLabel: 'تتبّع طلبي',
    },
    securitySection: {
      eyebrow: 'الأمان والشفافية',
      title: 'ضمانات الحماية والوضع الفعلي للخدمات',
      subtitle: 'مصارحة كاملة بين الخدمات الفعالة اليوم والمسارات قيد التفعيل البنكي.',
      col1Title: 'كيف نحمي أموالك وبياناتك',
      col1Points: [
        {
          title: 'فصل أموال العملاء عن مصاريف الشركة',
          desc: 'أرصدة المستخدمين والطلبات المحمية مستقلة محاسبياً عن نفقات المنصة.',
        },
        {
          title: 'عدم تخزين الأرقام الـ 16 أو CVV2',
          desc: 'لا يتم أبداً حفظ الرقم الكامل للبطاقة البنكية أو رمز الأمان.',
        },
        {
          title: 'توثيق متدرج (+50,000 دج)',
          desc: 'فحص الهوية فوق العتبات القانونية لمنع الحسابات الوهمية.',
        },
        {
          title: 'تجميد فوري وسجل ثابت',
          desc: 'النزاع يوقف السحب فوراً بسجل لا يمكن تعديله.',
        },
      ],
      col2Title: 'حالة الوسائل والخدمات اليوم',
      col2Items: [
        {
          status: 'ready',
          title: 'المحفظة المزدوجة DZD، P2P/QR، ضامن ومتاجر 58 ولاية',
          badge: 'متاح اليوم',
        },
        {
          status: 'pending',
          title: 'البطاقات البنكية CIB والذهبية وبريدي موب',
          badge: 'الربط التقني جاهز — قيد التفعيل الرسمي',
        },
        {
          status: 'soon',
          title: 'دفع الفواتير وتعبئة الرصيد',
          badge: 'قيد التحضير (قريباً)',
        },
      ],
      platformNoticeTitle: 'توضيح تنظيمي مهم',
      platformNoticeText:
        'ديناري منصة تكنولوجية جزائرية للمحافظ الرقمية بالدينار، الضمان المشروط والمتاجر الإلكترونية. وليست بنكاً ولا تقدم أي قروض أو فوائد.',
    },
    downloadSection: {
      eyebrow: 'وصول فوري',
      title: 'ابدأ استخدام ديناري الآن',
      subtitle: 'مباشرة من متصفحك أو عبر تطبيق الأندرويد الموقّع.',
      browserTitle: 'تطبيق الويب (آيفون، أندرويد وحاسوب)',
      browserBadge: 'بدون تثبيت',
      browserDesc: 'افتح app.dinari.dz مباشرة وأضفه إلى شاشتك الرئيسية في ثوانٍ.',
      browserCta: 'فتح تطبيق الويب',
      androidTitle: 'تطبيق أندرويد (v1.0.0)',
      androidBadge: 'APK موقّع',
      androidDesc: 'حمّل ملف التطبيق الرسمي أو امسح رمز QR عبر الهاتف.',
      androidCta: 'تحميل تطبيق Android',
      androidHelp: 'اسمح بالتثبيت من هذا المصدر إذا طلب منك النظام ذلك.',
      qrCaption: 'امسح بالهاتف',
      qrAriaLabel: 'رمز QR لتحميل تطبيق ديناري للأندرويد',
      storesNote: 'الإطلاق الرسمي على Google Play و App Store قيد التحضير.',
    },
    contactSection: {
      title: 'هل تحتاج مرافقة لإطلاق متجرك؟',
      subtitle: 'اترك بياناتك وسيتواصل معك فريقنا في الجزائر العاصمة في أقرب وقت.',
      nameLabel: 'الاسم الكامل أو اسم المتجر',
      phoneLabel: 'رقم الهاتف الجزائري',
      wilayaLabel: 'الولاية (1–58)',
      wilayaPlaceholder: 'اختر ولايتك (من 01 إلى 58)',
      messageLabel: 'كيف يمكننا مساعدتك؟ (اختياري)',
      consentLabel: 'أوافق على تواصل فريق ديناري معي بخصوص هذا الطلب.',
      submitBtn: 'إرسال الطلب',
      sendingBtn: 'جارٍ الإرسال...',
      successMsg: 'شكراً لك! تم استلام طلبك بنجاح.',
      validationMissing: 'يرجى إدخال الاسم ورقم الهاتف واختيار الولاية.',
      validationConsent: 'يرجى تأكيد الموافقة على إعادة التواصل معك.',
      networkError: 'خطأ في الاتصال، يرجى المحاولة مجدداً.',
      honeypotLabel: 'الموقع الإلكتروني',
    },
    faqSection: {
      eyebrow: 'الأسئلة الشائعة',
      title: 'إجابات واضحة ومباشرة',
      items: [
        {
          q: 'كيف تحميني خدمة ضامن عند الشراء عبر الإنترنت؟',
          a: 'تبقى الأموال محجوزة بأمان لدى ديناري حتى تستلم الطرد وتفحصه. إذا كان غير مطابق قبل التأكيد، يمكنك تجميد الصرف بنقرة واحدة.',
        },
        {
          q: 'هل فتح حساب شخصي أو أول متجر مجاني فعلاً؟',
          a: 'نعم، فتح الحساب بـ 0 دج وباقة البداية بدون اشتراك شهري (3.5% فقط على المبيعات المكتملة خارج التوصيل).',
        },
        {
          q: 'لماذا لا تقتطع ديناري عمولة على التوصيل؟',
          a: 'تكاليف الشحن تعود لشركات التوصيل. تُحسب عمولة ديناري حصراً على قيمة المنتج.',
        },
        {
          q: 'هل يمكنني الفصل بين رصيدي الشخصي وحساب متجري؟',
          a: 'نعم، عبر المحفظة المزدوجة المدمجة في حسابك.',
        },
        {
          q: 'هل أستطيع ربط ياليدين أو نويست؟',
          a: 'نعم، يمكنك ربط عقدك الخاص أو استخدام شبكة التوصيل للمنزل والمكتب عبر 58 ولاية.',
        },
        {
          q: 'هل البطاقات البنكية والفواتير مفعلة الآن؟',
          a: 'الربط التقني لـ CIB والذهبية جاهز (دون تخزين الأرقام الـ 16 أو CVV2) وفي مرحلة التفعيل البنكي الرسمي، والفواتير قيد الإعداد.',
        },
        {
          q: 'هل ديناري بنك أم تقدم قروضاً؟',
          a: 'لا، ديناري منصة تكنولوجية جزائرية وليست بنكاً ولا تقدم أي قروض أو فوائد.',
        },
      ],
    },
    footer: {
      tagline: 'محافظ رقمية بالدينار، حماية ضامن ومتاجر إلكترونية عبر 58 ولاية.',
      address: 'دالي إبراهيم، الجزائر العاصمة، الجزائر',
      colPlatformTitle: 'المنصة',
      colSolutionsTitle: 'الاستخدامات',
      colAccessTitle: 'الوصول والأدوات',
      colCompanyTitle: 'الشركة والقانون',
      legalNotice: 'إشعار قانوني',
      privacy: 'سياسة الخصوصية',
      cookies: 'إدارة ملفات الارتباط',
      copyright: 'ديناري الجزائر. جميع الحقوق محفوظة.',
    },
    legalModal: {
      publisherLabel: 'الناشر',
      publisherValue: 'ديناري الجزائر — دالي إبراهيم، الجزائر العاصمة، الجزائر.',
      registrationLabel: 'البيانات القانونية',
      registrationValue:
        'منصة تعمل وفق القانون الجزائري — تُقدم بيانات السجل التجاري والرقم الجبائي (RC / NIF) عند الطلب الرسمي عبر contact@dinari.dz.',
      contactLabel: 'التواصل الرسمي',
      activityLabel: 'النشاط والصفة',
      activityValue:
        'منصة تكنولوجية جزائرية للمحافظ الرقمية بالدينار ومعاملات الضمان المشروط والمتاجر عبر 58 ولاية (ليست بنكاً ولا تقدم قروضاً أو فوائد).',
      privacyDataLabel: 'البيانات الشخصية',
      privacyDataValue:
        'تُستخدم البيانات المدخلة فقط للرد على استفساراتك أو تتبع طلباتك بموافقتك الصريحة.',
      privacyCookiesLabel: 'ملفات الارتباط',
      privacyCookiesValue: 'لا يتم تفعيل أي تتبع إعلاني لطرف ثالث دون موافقتك.',
    },
    cookiesBanner: {
      text: 'نستخدم فقط ملفات تخزين ضرورية لتفضيلات الموقع. لا يتم تفعيل أي تتبع إعلاني.',
      refuse: 'رفض',
      accept: 'قبول',
    },
  },
}
