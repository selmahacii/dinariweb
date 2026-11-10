'use client'

import { useState } from 'react'
import {
  Activity,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowRightLeft,
  ArrowUp,
  ArrowUpRight,
  BadgeCheck,
  Bell,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  CircleCheck,
  Code2,
  Copy,
  CreditCard,
  Download,
  ExternalLink,
  Eye,
  FileText,
  GitBranch,
  Globe,
  Headphones,
  Lock,
  Mail,
  MapPin,
  Menu,
  Network,
  QrCode,
  Repeat,
  RotateCcw,
  Scale,
  Server,
  Shield,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Terminal,
  Truck,
  Users,
  Wallet,
  X,
  Zap,
} from 'lucide-react'

const APK_DOWNLOAD_URL = '/downloads/dinari-v1.0.5.apk'

const problemPointsBuyer = [
  'Et si le colis reçu ne correspond pas à ce qui a été promis ?',
  'Et si le produit arrive endommagé ou défectueux ?',
  'Payer en avance comporte un risque d’abandon ou d’arnaque.',
]

const problemPointsSeller = [
  'What if I ship the package and the buyer refuses to pay?',
  'Failed deliveries incur return costs and lock up inventory.',
  'Attendre l’argent du transporteur crée de l’incertitude de trésorerie.',
]

const featureItems = [
  {
    icon: ShieldCheck,
    tag: 'Buyer Protection',
    title: 'Vérification avant déblocage',
    desc: 'Buyers verify condition and satisfaction before funds are disbursed to the merchant.',
    badge: 'Protected Funds',
    accent: 'teal',
  },
  {
    icon: Lock,
    tag: 'Merchant Protection',
    title: 'Transaction garantie à l’expédition',
    desc: 'Sellers receive authenticated proof that payment is safely locked in escrow prior to shipping.',
    badge: 'Paiement garanti',
    accent: 'gold',
  },
  {
    icon: Wallet,
    tag: 'Gestion DZD',
    title: 'Wallet digital en dinars (DZD)',
    desc: 'A digital wallet to manage balances, pay for purchases, and receive settlements transparently.',
    badge: 'Solde DZD immédiat',
    accent: 'teal',
  },
  {
    icon: Activity,
    tag: 'Traçabilité',
    title: 'Suivi transparent des étapes',
    desc: 'Chaque statut est synchronisé en temps réel avec le transporteur, du premier scan jusqu’à la confirmation finale.',
    badge: 'Statuts synchronisés',
    accent: 'teal',
  },
  {
    icon: BadgeCheck,
    tag: 'Transparence',
    title: 'Conditions de règlement définies',
    desc: 'Les modalités de libération et les délais d’inspection sont convenus à l’avance pour éviter tout malentendu.',
    badge: 'Deterministic Terms',
    accent: 'gold',
  },
  {
    icon: Scale,
    tag: 'Résolution',
    title: 'Gestion des anomalies & litiges',
    desc: 'In case of damaged goods or logistics issues, our mediation team resolves claims objectively.',
    badge: 'Médiation dédiée',
    accent: 'teal',
  },
]

const flowSteps = [
  {
    num: '01',
    tag: 'Order',
    title: 'Order Initiation',
    desc: 'The buyer selects the item and initiates the transaction with agreed conditions.',
    badge: 'Terms Agreed',
    Icon: ShoppingBag,
  },
  {
    num: '02',
    tag: 'Payment',
    title: 'Payment Escrow',
    desc: 'The buyer funds the transaction via their Dinari wallet or debit card.',
    badge: 'Funds Secured',
    Icon: CreditCard,
  },
  {
    num: '03',
    tag: 'Escrow',
    title: 'Escrow Hold',
    desc: 'Funds are securely locked in custody and cannot be accessed without delivery validation.',
    badge: 'Protected Funds',
    Icon: ShieldCheck,
    highlight: true,
  },
  {
    num: '04',
    tag: 'Shipping',
    title: 'Tracked Dispatch',
    desc: 'The seller ships goods knowing payment is already guaranteed and locked.',
    badge: 'Synced Tracking',
    Icon: Truck,
  },
  {
    num: '05',
    tag: 'Inspection',
    title: 'Delivery & Release',
    desc: 'The buyer receives and inspects the goods, authorizing instant payout.',
    badge: 'Instant Settlement',
    Icon: CheckCircle2,
  },
]

const transactionSteps = [
  {
    num: '01',
    title: 'Order Agreement',
    status: 'ORDER',
    badge: 'Terms Agreed',
    desc: 'Buyer and seller agree on item details, price, and fulfillment conditions. Order is recorded with clear terms.',
    amount: '25 000 DZD',
    escrow: 'En attente de paiement',
    carrier: 'Carrier · Préparé',
    guarantee: 'Conditions convenues',
    points: [
      'Validation claire du montant et des détails du produit',
      'Conditions de validation et délais d’inspection définis',
      'Notification envoyée en direct aux deux parties',
    ],
  },
  {
    num: '02',
    title: 'Secured Payment',
    status: 'PAYMENT',
    badge: 'Funds Verified',
    desc: 'Buyer funds the order via Dinari balance or bank card. Available balance is checked before dispatch.',
    amount: '25,000 DZD',
    escrow: 'Balance Check OK',
    carrier: 'Awaiting Carrier Pickup',
    guarantee: 'Protected Transaction',
    points: [
      'Instant balance and limit verification',
      'Strong buyer authentication (2FA)',
      'Immediate order status update',
    ],
  },
  {
    num: '03',
    title: 'Escrow Lock',
    status: 'ESCROWED',
    badge: 'Protected Funds',
    desc: 'The transaction amount is safely locked in escrow: protected from early disbursement and shielded against order loss.',
    amount: '25 000 DZD',
    escrow: 'Funds Held in Escrow',
    carrier: 'Bordereau d’expédition émis',
    guarantee: 'Garantie bilatérale Dinari',
    points: [
      'Amount locked until delivery inspection',
      'Seller notified that payout is secured',
      'Buyer guaranteed against unfulfilled orders',
    ],
  },
  {
    num: '04',
    title: 'Expédition',
    status: 'EXPÉDITION',
    badge: 'Colis en route',
    desc: 'The seller fulfills and hands over the parcel to the logistics carrier with synchronized tracking.',
    amount: '25 000 DZD',
    escrow: 'Active Escrow (In Transit)',
    carrier: 'Carrier · En acheminement',
    guarantee: 'Suivi transparent',
    points: [
      'Prise en charge par le transporteur avec numéro de suivi',
      'Mises à jour d’état consultables par les deux parties',
      'Arrival notification pushed to buyer',
    ],
  },
  {
    num: '05',
    title: 'Delivery & Inspection',
    status: 'DELIVERED',
    badge: 'Inspection Completed',
    desc: 'The buyer inspects the parcel upon arrival and inputs their confidential OTP to validate satisfaction.',
    amount: '25,000 DZD',
    escrow: 'Validation Confirmed',
    carrier: 'Delivered to Recipient',
    guarantee: 'Proof-of-Delivery Inspection',
    points: [
      'Physical handover to recipient',
      'Product conformity inspection window',
      'Release authorization via secret OTP / QR',
    ],
  },
  {
    num: '06',
    title: 'Settlement',
    status: 'RÈGLEMENT',
    badge: 'Transaction clôturée',
    desc: 'Upon verified delivery validation, escrowed funds are instantly released and credited to the seller balance.',
    amount: '25 000 DZD',
    escrow: 'Released & Disbursed',
    carrier: 'Delivery Completed',
    guarantee: 'Settlement effectué',
    points: [
      'Instant credit to merchant balance',
      'Reçu numérique récapitulatif délivré aux deux parties',
      'Clôture définitive de la transaction',
    ],
  },
]

const architectureItems = [
  {
    title: 'Funding check',
    tag: 'PROVISION', desc: 'Verifies in real time that buyer funds and limits are available before locking the transaction.',
    endpoint: 'POST /v1/funding/verify',
  },
  {
    title: 'Business rules',
    tag: 'RULES', desc: 'Applies automated business logic, platform fee splits, and custom release criteria.',
    endpoint: 'POST /v1/rules/evaluate',
  },
  {
    title: 'Operation Ledger', tag: 'LEDGER', desc: 'Maintains an immutable double-entry ledger for transparent accounting balance and compliance.',
    endpoint: 'GET /v1/ledger/accounts/{id}',
  },
  {
    title: 'Escrow hold',
    tag: 'ESCROW',
    desc: 'Locks and protects transaction funds until delivery is verified.',
    endpoint: 'POST /v1/escrow/hold',
  },
  {
    title: 'Auto-Settlement', tag: 'SETTLEMENT', desc: 'Automates payouts and instant disbursements to merchants once fulfillment is verified.',
    endpoint: 'POST /v1/settlement/release',
  },
  {
    title: 'Reconciliation',
    tag: 'RECONCILIATION', desc: 'Reconciles bank entries with carrier telemetry and webhook receipts automatically.',
    endpoint: 'POST /v1/reconcile/run',
  },
  {
    title: 'Dispute Management', tag: 'DISPUTES', desc: 'Handles returns, frozen escrows, and claim mediation through deterministic workflows.',
    endpoint: 'POST /v1/disputes/escalate',
  },
  {
    title: 'Webhooks & Events', tag: 'EVENTS', desc: 'Streams signed HMAC-SHA256 event notifications to platform servers on every transition.',
    endpoint: 'EVENT transaction.escrow.locked',
  },
]

const faqs = [
  {
    id: 1,
    category: 'escrow',
    tag: 'ESCROW',
    q: 'What is Dinari?',
    a: 'Dinari is a trust and transaction-protection platform for digital commerce in Algeria. It allows buyers to purchase with complete confidence and merchants to fulfill orders knowing payment is locked in escrow.',
    badges: ['Buyer Protection', 'Merchant Guarantee', 'Digital Commerce'],
  },
  {
    id: 2,
    category: 'escrow',
    tag: 'FONCTIONNEMENT',
    q: 'How does an escrow transaction work?',
    a: 'The buyer funds the order, but funds are not sent directly to the seller: they are held in protected escrow. The seller ships the goods. Upon delivery, the buyer inspects the package and validates receipt with a secret OTP, instantly triggering settlement.',
    badges: ['Secured Payment', 'Guaranteed Shipping', 'Inspection Window'],
  },
  {
    id: 3,
    category: 'escrow',
    tag: 'PROTECTION',
    q: 'Why is this safer than Cash on Delivery (COD) or direct wire?',
    a: 'Direct payment exposes buyers to non-delivery or fraud. Cash on Delivery (COD) exposes sellers to high cancellation rates and costly return fees. Dinari protects both sides: funds are reserved upfront, and only released after inspection.',
    badges: ['Zero Non-Payment Risk', 'Zero Blind Prepayment', 'Fair Bilateral Balance'],
  },
  {
    id: 4,
    category: 'escrow',
    tag: 'LITIGES & ANOMALIES',
    q: 'Que se passe-t-il si le produit reçu n’est pas conforme ?',
    a: 'If the delivered product is defective or does not match the order, the buyer raises a dispute. Funds remain safely frozen in escrow while Dinari mediation team resolves the claim fairly.',
    badges: ['Protected Funds', 'Procédure équitable', 'Assistance dédiée'],
  },
  {
    id: 5,
    category: 'engine',
    tag: 'INFRASTRUCTURE B2B',
    q: 'What is the difference between Dinari App and Dinari Engine?',
    a: 'Dinari App is the mobile application for individuals and merchants to manage funds, make purchases, and track orders. Dinari Engine is the B2B developer infrastructure (REST API & Webhooks) allowing marketplaces and platforms to orchestrate programmable escrow within their own applications.',
    badges: ['App for Consumers', 'Engine for Platforms', 'Unified Infrastructure'],
  },
  {
    id: 6,
    category: 'engine',
    tag: 'INTÉGRATION',
    q: 'Does Dinari Engine replace existing payment gateways?',
    a: 'No. Dinari Engine does not replace your acquirers or bank rails. It sits as a trust and conditional settlement orchestration layer on top of CIB/Edahabia payments to manage escrow logic, milestones, and split payouts.',
    badges: ['Overlay Layer', 'Conditional Logic', 'Programmable APIs'],
  },
  {
    id: 7,
    category: 'escrow',
    tag: 'APPLICATION MOBILE',
    q: 'How do I get started with Dinari App?',
    a: 'Download the app, create your verified account, top up your DZD balance via CIB/Edahabia, and initiate protected purchases or P2P transfers in seconds.',
    badges: ['Android App', 'Live Tracking', 'DZD Balance'],
  },
  {
    id: 8,
    category: 'engine',
    tag: 'DEVELOPPEURS',
    q: 'How can a business or marketplace integrate the API?',
    a: 'Engineering teams can explore the Dinari Engine developer portal, test escrow creation and webhooks in our DZD sandbox environment, and go live with licensed bank custody accounts.',
    badges: ['Complete Docs', 'Sandbox Environment', 'Fast API Integration'],
  },
]

function Brand({ dark = false }: { dark?: boolean }) {
  return (
    <a href="#top" className={`brand ${dark ? 'brand-dark' : ''}`} aria-label="Dinari, accueil">
      <img src="/images/dinari-logo.png" alt="" className="brand-mark-image" />
      <span>Dinari</span>
    </a>
  )
}

function PhoneMockup({ className = '' }: { className?: string }) {
  return (
    <div className={`phone-wrap ${className}`} aria-label="Aperçu de l’application Dinari">
      <div className="phone-glow" />
      <div className="phone">
        <div className="phone-notch">
          <span className="notch-speaker" />
          <span className="notch-camera" />
        </div>
        <div className="phone-screen">
          <img
            className="dashboard-reference"
            src="/images/dinarii.png"
            alt="Dinari Mobile App overview showing wallet balance, active orders, and transactions"
          />
          <div className="phone-reflection" />
          <span className="live-status-ping" title="Delivery in progress" />
        </div>
      </div>
    </div>
  )
}

const trustFeatures = [
  {
    num: '01',
    icon: Activity,
    tag: 'AUDITABILITY',
    title: 'End-to-End Traceability',
    desc: 'Every status transition is cryptographically logged and publicly auditable by both parties.',
    meta: 'Historique clair & transparent',
    metric: 'ISO Timestamped',
  },
  {
    num: '02',
    icon: ShieldCheck,
    tag: 'SECURITY',
    title: 'Contrôles d’accès & d’identité',
    desc: 'Multi-factor authentication ensuring only authorized parties trigger fund release.',
    meta: 'Verified Authentication',
    metric: 'Hardware Security',
  },
  {
    num: '03',
    icon: Lock,
    tag: 'DATA PRIVACY',
    title: 'Encrypted Payload Protection',
    desc: 'Transaction records and customer credentials are encrypted with AES-GCM at rest.',
    meta: 'Données chiffrées & isolées',
    metric: 'PCI-DSS Compliant Tier',
  },
  {
    num: '04',
    icon: Repeat,
    tag: 'RELIABILITY',
    title: 'Operation Idempotency',
    desc: 'Payment orders cannot execute twice even in flaky 3G/4G coverage.',
    meta: 'UUID Deduplication',
    metric: 'Single Execution',
  },
  {
    num: '05',
    icon: CheckCircle2,
    tag: 'TRANSPARENCY',
    title: 'Double-Entry Audit Logs',
    desc: 'Strict financial bookkeeping ensuring every single dinar in escrow is accounted for.',
    meta: 'Structured Audit Logs',
    metric: 'Continuous Verification',
  },
  {
    num: '06',
    icon: Scale,
    tag: 'DISPUTE RESOLUTION',
    title: 'Fair Dispute Escalation',
    desc: 'Formalized resolution pathways for damaged shipments, mismatched items, and chargebacks.',
    meta: 'Médiation & résolution équitable',
    metric: 'Dedicated Support SLA',
  },
]

const apiCodeExamples = [
  {
    id: 'hold',
    tab: '01 · Create Escrow',
    method: 'POST',
    endpoint: '/v1/escrow/hold',
    status: '200 OK · 38ms',
    code: `POST /v1/escrow/hold
Content-Type: application/json
Idempotency-Key: e7b1a204-58f2-4bc2

{
  "order_id": "ORD-10482",
  "amount": 25000,
  "currency": "DZD",
  "buyer_id": "usr_dz_9410",
  "seller_id": "mkt_dz_0028",
  "carrier": "yalidine",
  "tracking_code": "YAL-781920-DZ",
  "auto_release": "on_verified_delivery"
}`,
    response: `{
  "escrow_id": "esc_948201a",
  "status": "held_in_escrow",
  "amount_locked": 25000,
  "buyer_guarantee": "active",
  "created_at": "2026-10-02T22:30:00Z"
}`,
  },
  {
    id: 'release',
    tab: '02 · Release Funds',
    method: 'POST',
    endpoint: '/v1/escrow/release',
    status: '200 OK · 42ms',
    code: `POST /v1/escrow/release
Content-Type: application/json

{
  "escrow_id": "esc_948201a",
  "confirmation_code": "OTP-7821",
  "delivery_proof": "carrier_scan_confirmed",
  "split": {
    "merchant_net": 24250,
    "platform_fee": 750
  }
}`,
    response: `{
  "escrow_id": "esc_948201a",
  "status": "settled",
  "merchant_payout": "credited_instantly",
  "payout_reference": "VIR-SATIM-88219"
}`,
  },
  {
    id: 'webhook',
    tab: '03 · Live Webhooks',
    method: 'EVENT',
    endpoint: 'transaction.escrow.locked',
    status: 'SIGNED HMAC-SHA256',
    code: `EVENT transaction.escrow.locked
X-Dinari-Signature: t=179098,v1=9e8f...

{
  "event_id": "evt_09182371",
  "event": "transaction.escrow.locked",
  "timestamp": "2026-10-02T22:30:01Z",
  "data": {
    "escrow_id": "esc_948201a",
    "order_id": "ORD-10482",
    "amount": 25000,
    "status": "protected"
  }
}`,
    response: `HTTP/1.1 200 OK
Acknowledged by your webhook receiver in 18ms`,
  },
]

const cycleSteps = [
  {
    num: '01',
    phase: 'STEP 01',
    stepName: 'INITIATE',
    title: 'Initiate Order',
    tag: 'COMMERCIAL TERMS',
    icon: FileText,
    desc: 'Buyer and seller agree on the product, pricing, and fulfillment timeline. Dinari generates a clear, binding transaction summary.',
    protocol: 'Bilateral Agreement & Locked Terms',
    actors: 'Buyer ↔ Seller',
    guarantee: 'Deterministic Terms',
    codeEvent: 'order.created',
    executionStatus: 'Order Created & Recorded',
    specs: [
      { label: 'Protocole', val: 'Order Terms' },
      { label: 'Parties', val: 'Buyer ↔ Seller' },
      { label: 'Garantie', val: 'Deterministic Terms' },
    ],
    jsonPayload: `{
  "event": "order.created",
  "order_id": "ORD-DZ-2026-8891",
  "phase": "01_ORDER",
  "parties": {
    "buyer": "usr_dz_9410",
    "seller": "mkt_dz_0028"
  },
  "terms": {
    "amount": 25000,
    "currency": "DZD",
    "inspection_window": "48h post-delivery"
  }
}`,
  },
  {
    num: '02',
    phase: 'STEP 02',
    stepName: 'LOCK ESCROW',
    title: 'Lock Escrow Funds',
    tag: 'ESCROW SÉCURISÉ',
    icon: Lock,
    desc: 'Funds are provisioned and held safely in escrow. The seller has irrevocable certainty that payment is secured before shipping.',
    protocol: 'Dinari Conditional Escrow',
    actors: 'Dinari ↔ Buyer',
    guarantee: 'Isolated Fiduciary Guarantee',
    codeEvent: 'escrow.funds_held',
    executionStatus: 'Funds Locked in Escrow',
    specs: [
      { label: 'Protocole', val: 'Dinari Escrow' },
      { label: 'Parties', val: 'Dinari ↔ Buyer' },
      { label: 'Garantie', val: 'Payment Locked' },
    ],
    jsonPayload: `{
  "event": "escrow.funds_held",
  "order_id": "ORD-DZ-2026-8891",
  "phase": "02_SEQUESTRE",
  "amount_held": 25000,
  "currency": "DZD",
  "status": "held_in_escrow",
  "buyer_protection": "active"
}`,
  },
  {
    num: '03',
    phase: 'STEP 03',
    stepName: 'DISPATCH',
    title: 'Tracked Dispatch',
    tag: 'TRACKED LOGISTICS',
    icon: Truck,
    desc: 'Carrier transports the parcel with continuous webhook tracking. Both parties monitor transit status in real time.',
    protocol: 'Synchronized Carrier Telemetry',
    actors: 'Carrier ↔ Destinataire',
    guarantee: 'Verified Real-Time Tracking',
    codeEvent: 'shipment.in_transit',
    executionStatus: 'Out for Delivery',
    specs: [
      { label: 'Protocole', val: 'Carrier Telemetry' },
      { label: 'Acteurs', val: 'Carrier ↔ Destinataire' },
      { label: 'Garantie', val: 'Real-Time Tracking' },
    ],
    jsonPayload: `{
  "event": "shipment.in_transit",
  "order_id": "ORD-DZ-2026-8891",
  "phase": "03_EXPEDITION",
  "carrier": "express_logistics",
  "tracking_code": "DZ-781920-TR",
  "status": "out_for_delivery"
}`,
  },
  {
    num: '04',
    phase: 'STEP 04',
    stepName: 'INSPECT',
    title: 'Inspect & Confirm',
    tag: 'HANDOVER & INSPECTION',
    icon: CheckCircle2,
    desc: 'Buyer receives the parcel, inspects product conformity, and verifies delivery with a secret OTP code to trigger release.',
    protocol: 'Authenticated Buyer Receipt (OTP)',
    actors: 'Buyer ↔ Dinari',
    guarantee: 'Enforced Inspection Window',
    codeEvent: 'order.buyer_confirmed',
    executionStatus: 'Receipt Validated',
    specs: [
      { label: 'Protocole', val: 'Delivery Verification' },
      { label: 'Parties', val: 'Buyer ↔ Dinari' },
      { label: 'Garantie', val: 'Inspection Passed' },
    ],
    jsonPayload: `{
  "event": "order.buyer_confirmed",
  "order_id": "ORD-DZ-2026-8891",
  "phase": "04_VALIDATION",
  "buyer_confirmation": "conforme",
  "release_authorized": true
}`,
  },
  {
    num: '05',
    phase: 'STEP 05',
    stepName: 'SETTLE',
    title: 'Release & Settle',
    tag: 'MERCHANT PAYOUT',
    icon: BadgeCheck,
    desc: 'Upon verified delivery confirmation, escrow is instantly lifted and net funds are credited to the seller available balance.',
    protocol: 'Settlement immédiat & reçu officiel',
    actors: 'Dinari ↔ Seller',
    guarantee: 'Settlement irrévocable',
    codeEvent: 'settlement.completed',
    executionStatus: 'Transaction Settled Successfully',
    specs: [
      { label: 'Protocole', val: 'Settlement' },
      { label: 'Parties', val: 'Dinari ↔ Seller' },
      { label: 'Garantie', val: 'Disbursed Payout' },
    ],
    jsonPayload: `{
  "event": "settlement.completed",
  "order_id": "ORD-DZ-2026-8891",
  "phase": "05_REGLEMENT",
  "seller_payout": 25000,
  "currency": "DZD",
  "status": "settled",
  "receipt_issued": true
}`,
  },
]

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [step, setStep] = useState(0)
  const [activeFlowStep, setActiveFlowStep] = useState(2)
  const [activeArch, setActiveArch] = useState(0)
  const [activeApiTab, setActiveApiTab] = useState(0)
  const [activeCycleStep, setActiveCycleStep] = useState(0)
  const [copiedCode, setCopiedCode] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(1)
  const [faqCategory, setFaqCategory] = useState<'all' | 'escrow' | 'engine'>('all')
  const [ecoTab, setEcoTab] = useState<'consumer' | 'engine'>('consumer')
  const apkReady = Boolean(APK_DOWNLOAD_URL)

  // Mobile-First Progressive Disclosure States
  const [mobileProblemBuyerOpen, setMobileProblemBuyerOpen] = useState(false)
  const [mobileProblemSellerOpen, setMobileProblemSellerOpen] = useState(false)
  const [mobileBuyerAccordion, setMobileBuyerAccordion] = useState<number | null>(null)
  const [mobileSellerAccordion, setMobileSellerAccordion] = useState<number | null>(null)
  const [showDemoTechDetails, setShowDemoTechDetails] = useState(false)
  const [showApkSpecs, setShowApkSpecs] = useState(false)
  const [showEngineArchMobile, setShowEngineArchMobile] = useState(false)
  const [showApiCodeMobile, setShowApiCodeMobile] = useState(false)
  const [showAllSecurityMobile, setShowAllSecurityMobile] = useState(false)
  const [showCycleDataMobile, setShowCycleDataMobile] = useState(false)
  const [footerGroupMobile, setFooterGroupMobile] = useState<string | null>(null)

  const filteredFaqs = faqs.filter((item) => {
    if (faqCategory === 'all') return true
    return item.category === faqCategory
  })

  const handleCopy = (text: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(text)
      setCopiedCode(true)
      setTimeout(() => setCopiedCode(false), 2000)
    }
  }

  return <main id="top">
    <nav className="navbar">
      <div className="nav-inner">
        <Brand />
        <div id="primary-navigation" className={`nav-links ${menuOpen ? 'is-open' : ''}`}>
          <a href="#produit" onClick={() => setMenuOpen(false)}>Product</a>
          <a href="#engine" onClick={() => setMenuOpen(false)}>Dinari Engine</a>
          <a href="#fonctionnement" onClick={() => setMenuOpen(false)}>How It Works</a>
          <a href="#securite" onClick={() => setMenuOpen(false)}>Security</a>
          <a href="#faq" onClick={() => setMenuOpen(false)}>FAQ</a>
          <a className="mobile-cta" href="#download" onClick={() => setMenuOpen(false)}>Download App</a>
        </div>
        <div className="nav-actions">
          <a className="nav-secondary" href="/engine">Explore Engine <ArrowUpRight /></a>
          <a className="button button-gold nav-cta" href="#download">Download App</a>
          <button type="button" className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="primary-navigation" aria-label={menuOpen ? 'Close menu' : 'Open menu'}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </nav>
    {menuOpen && <div className="mobile-backdrop" onClick={() => setMenuOpen(false)} aria-hidden="true" />}

    <section className="hero">
      <div className="hero-grid" />
      <div className="orb orb-one" />
      <div className="orb orb-two" />
      <div className="container hero-content">
        <div className="hero-copy">
          <div className="kicker">
            <span /> DIGITAL WALLET &amp; TRANSACTION PROTECTION
          </div>
          <h1>
            Everyday Finance.<br />
            Protected Transactions.<br />
            <em>Smarter Business.</em>
          </h1>
          <div className="hero-buttons">
            <a className="button button-gold hero-btn-main" href="#fonctionnement">
              <span>Discover Dinari</span> <ArrowRight />
            </a>
            <a className="button button-navy hero-btn-sub" href="#download">
              <span>Download App</span> <Download />
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-label label-top">
            <div className="visual-label-head">
              <span className="pulse" />
              <span>PROTECTED TRANSACTIONS</span>
            </div>
            <div className="visual-label-body">
              <strong>ESCROW</strong>
              <small>ACTIVE</small>
            </div>
            <div className="visual-label-sub">
              <ShieldCheck className="w-3 h-3 visual-sub-icon" />
              <span>Protected Funds</span>
            </div>
          </div>
          <PhoneMockup />

          {/* Floating Chip 1: Transfert P2P Instantané */}
          <div className="floating-chip chip-one">
            <div className="chip-icon-box success">
              <CircleCheck />
            </div>
            <div className="chip-content">
              <strong>Instant P2P Transfer</strong>
              <small>Protected · Digital Receipt</small>
            </div>
          </div>

          {/* Floating Chip 2: Solde Portefeuille & Séquestre */}
          <div className="floating-chip chip-two">
            <div className="chip-header-line">
              <Wallet className="chip-wallet-icon" />
              <span>WALLET BALANCE</span>
            </div>
            <div className="chip-amount-row">
              <span className="chip-line" />
              <strong>51 600</strong>
              <small>DZD</small>
            </div>
            <div className="chip-escrow-pill">
              <Lock className="w-3 h-3 chip-gold-icon" />
              <span>Held in Escrow</span>
            </div>
          </div>

          <div className="hero-node node-one" />
          <div className="hero-node node-two" />
        </div>
      </div>
    </section>

    {/* Section Schéma Visuel Minimaliste (Inspiré du Flow Workflow épuré) */}
    <section className="flow-diagram-section" id="produit">
      <div className="container">
        <div className="section-head centered" style={{ marginBottom: '32px' }}>
          <div className="diagram-sequence-tag">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>ESCROW &amp; TRUST WORKFLOW</span>
          </div>
          <h2>
            Online trust,<br />
            <span>simple as a workflow.</span>
          </h2>
          <p>
            Neither buyer nor seller takes a risk. Funds are secured and only released upon verified inspection.
          </p>
        </div>

        {/* Visual Workflow Canvas styled after the clean clean node diagram */}
        <div className="flow-diagram-wrap">
          <div className="diagram-canvas">
            {/* Step 1: Top Initial Node */}
            <div className="diagram-top-row">
              <div className="diagram-node primary-teal">
                <div className="diagram-node-header">
                  <div className="diagram-node-icon teal">
                    <FileText />
                  </div>
                  <div className="diagram-node-text">
                    <strong>01. Order Agreement</strong>
                    <span>Agreed terms, item details, and payout rules between both parties</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Connecting line */}
            <div className="diagram-connector-label">
              <span>Bilateral commitment flow</span>
              <ArrowDown className="w-3.5 h-3.5 text-muted" />
            </div>

            {/* Step 2: Mid Parallel Row (Acheteur vs Vendeur) */}
            <div className="diagram-mid-row">
              {/* Buyer Branch */}
              <div className="diagram-node primary-blue">
                <div className="diagram-node-header">
                  <div className="diagram-node-icon blue">
                    <Wallet />
                  </div>
                  <div className="diagram-node-text">
                    <strong>Buyer: Secured Payment</strong>
                    <span>Secured in Dinari Escrow (Protected Funds)</span>
                  </div>
                </div>
              </div>

              {/* Seller Branch */}
              <div className="diagram-node primary-purple">
                <div className="diagram-node-header">
                  <div className="diagram-node-icon purple">
                    <Truck />
                  </div>
                  <div className="diagram-node-text">
                    <strong>Seller: Confident Shipping</strong>
                    <span>Dispatches package knowing settlement funds are already locked</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Condition: Waiting for inspection (Amber dashed pill) */}
            <div className="diagram-wait-row">
              <div className="diagram-condition-pill">
                <span className="pulse-dot-amber" />
                <span>Awaiting physical delivery &amp; product inspection</span>
              </div>
            </div>

            {/* Step 3: Outcomes (Accepted vs Exception / Fallback) */}
            <div className="diagram-bottom-row">
              {/* Fallback / Retouche Sequence (Left Amber) */}
              <div className="diagram-fallback-card">
                <div className="diagram-fallback-head">
                  <Scale />
                  <span>If Non-Compliant or Damaged (Protection)</span>
                </div>
                <div className="diagram-fallback-items">
                  <div className="diagram-fallback-row">
                    <span>Instant issue report</span>
                    <small>Inspection window</small>
                  </div>
                  <div className="diagram-fallback-row">
                    <span>Fair Dinari mediation</span>
                    <small>Carrier proof &amp; scan</small>
                  </div>
                  <div className="diagram-fallback-row">
                    <span>Full buyer refund guarantee</span>
                    <small>Funds returned</small>
                  </div>
                </div>
              </div>

              {/* Success Sequence (Right Green) */}
              <div className="diagram-sequence-card">
                <div className="diagram-sequence-head">
                  <CheckCircle2 />
                  <span>Inspection Confirmed (Standard Path)</span>
                </div>
                <div className="diagram-sequence-items">
                  <div className="diagram-seq-row">
                    <b>Package received &amp; inspected</b>
                    <small>Secret OTP / PIN confirmed</small>
                  </div>
                  <div className="diagram-seq-row">
                    <b>Escrow immediately released</b>
                    <small>Real-time</small>
                  </div>
                  <div className="diagram-seq-row">
                    <b>Instant merchant settlement</b>
                    <small>DZD balance credited</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="section demo-section" id="fonctionnement">
      <div className="demo-ambient-glow" aria-hidden="true" />
      <div className="container">
        <div className="section-head split">
          <div>
            <div className="kicker"><span /> INTERACTIVE SIMULATION</div>
            <h2>See how<br /><em>Dinari works.</em></h2>
          </div>
          <p>A step-by-step interactive walkthrough of a Dinari escrow transaction. Explore each automated validation gate without real funds.</p>
        </div>

        <div className="demo-panel">
          {/* Sidebar */}
          <div className="demo-sidebar">
            <div className="demo-caption">
              <span>TRANSACTION LIFECYCLE</span>
              <span className="demo-badge">6 steps</span>
            </div>

            <div className="demo-steps-list">
              {transactionSteps.map((s, i) => {
                const isSelected = i === step
                const isDone = i < step
                return (
                  <button
                    type="button"
                    className={`demo-step ${isSelected ? 'selected' : ''} ${isDone ? 'done' : ''}`}
                    key={s.title}
                    onClick={() => setStep(i)}
                  >
                    <div className="demo-step-num">
                      {isDone ? <Check /> : s.num}
                    </div>
                    <div className="demo-step-meta">
                      <b>{s.title}</b>
                      <span className="demo-step-tag">{s.status}</span>
                    </div>
                    {isSelected && <ArrowRight className="demo-step-arrow" />}
                  </button>
                )
              })}
            </div>

            <div className="demo-sidebar-footer">
              <div className="demo-protocol-pill">
                <ShieldCheck />
                <div>
                  <strong>Dinari Escrow Engine</strong>
                  <small>100% automated orchestration</small>
                </div>
              </div>
            </div>
          </div>

          {/* Right Display Console */}
          <div className="demo-display">
            <div className="display-top">
              <div className="display-top-title">
                <span className="display-prompt">&gt;</span>
                <span>DINARI / SIMULATEUR DE ESCROW</span>
                <span className="display-id">#TX-2026-DZ</span>
              </div>
              <div className="live-dot">
                <i /> Live Simulation
              </div>
            </div>

            <div className="display-center">
              {/* Column A: Live Transaction Card */}
              <div className="live-tx-card">
                <div className="tx-card-header">
                  <div className="tx-card-brand">
                    <ShieldCheck className="tx-brand-icon" />
                    <span>DINARI ESCROW</span>
                  </div>
                  <span className={`tx-status-badge status-${step}`}>
                    <span className="tx-status-dot" />
                    {transactionSteps[step].status}
                  </span>
                </div>

                <div className="tx-orbit-wrap">
                  <div className="transaction-orbit">
                    <div className="orbit-ring ring-a" />
                    <div className="orbit-ring ring-b" />
                    <div className="orbit-glow" />
                    <div className="orbit-core">
                      <ShieldCheck />
                      <small>ESCROW</small>
                      <strong>{transactionSteps[step].amount}</strong>
                    </div>
                  </div>
                </div>

                <div className="tx-data-grid">
                  <div className="tx-data-item">
                    <small>Funds Status</small>
                    <strong>{transactionSteps[step].escrow}</strong>
                  </div>
                  <div className="tx-data-item">
                    <small>Carrier</small>
                    <strong>{transactionSteps[step].carrier}</strong>
                  </div>
                  <div className="tx-data-item">
                    <small>Protection</small>
                    <strong>{transactionSteps[step].guarantee}</strong>
                  </div>
                  <div className="tx-data-item">
                    <small>Settlement</small>
                    <strong>DZD (Algerian Dinar)</strong>
                  </div>
                </div>
              </div>

              {/* Column B: Step Explanations & Checkpoints */}
              <div className="display-copy">
                <div className="display-step-badge">
                  <span className="display-index">ÉTAPE {transactionSteps[step].num} / 06</span>
                  <span className="display-pill-badge">{transactionSteps[step].badge}</span>
                </div>

                <h3>{transactionSteps[step].title}</h3>
                <p className="display-main-desc">{transactionSteps[step].desc}</p>

                <div className="mobile-only demo-tech-toggle-box">
                  <button
                    type="button"
                    className="mobile-details-btn"
                    onClick={() => setShowDemoTechDetails(!showDemoTechDetails)}
                    aria-expanded={showDemoTechDetails}
                  >
                    <span>{showDemoTechDetails ? 'Hide Technical Specs' : 'Voir les détails techniques'}</span>
                    {showDemoTechDetails ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>
                </div>

                <div className={`display-checkpoints ${!showDemoTechDetails ? 'mobile-hidden' : ''}`}>
                  <div className="checkpoints-title">CHECKS PERFORMED AT THIS STAGE:</div>
                  <ul>
                    {transactionSteps[step].points.map((pt, idx) => (
                      <li key={idx}>
                        <CheckCircle2 className="chk-icon" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="demo-controls-wrapper">
                  <div className="demo-controls">
                    <button
                      type="button"
                      className="demo-btn-prev"
                      onClick={() => setStep(Math.max(0, step - 1))}
                      disabled={step === 0}
                    >
                      Previous
                    </button>
                    <button
                      type="button"
                      className="button button-gold demo-btn-next"
                      onClick={() => setStep(step === transactionSteps.length - 1 ? 0 : step + 1)}
                    >
                      {step === transactionSteps.length - 1 ? (
                        <>Restart <RotateCcw /></>
                      ) : (
                        <>Next step <ArrowRight /></>
                      )}
                    </button>
                  </div>

                  {/* Micro Step Dots Indicator */}
                  <div className="demo-dots" aria-label="Sélecteur d’étape">
                    {transactionSteps.map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        className={`demo-dot ${i === step ? 'active' : ''} ${i < step ? 'done' : ''}`}
                        onClick={() => setStep(i)}
                        aria-label={`Aller à l'étape ${i + 1}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Progress Bar */}
            <div className="display-progress-wrapper">
              <div className="display-progress-track">
                <span
                  className="display-progress-bar"
                  style={{ width: `${((step + 1) / transactionSteps.length) * 100}%` }}
                />
              </div>
              <div className="display-progress-meta">
                <span>Progress: <b>{Math.round(((step + 1) / transactionSteps.length) * 100)}%</b></span>
                <span><b>{step + 1}</b> sur 6 steps validées</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="section app-section" id="application">
      <div className="app-ambient-glow" aria-hidden="true" />
      <div className="container app-layout">
        {/* Left: Phone visual with floating interactive chips */}
        <div className="app-visual">
          <div className="app-backdrop-shape" aria-hidden="true" />
          <div className="app-phone-container">
            <PhoneMockup />
            
            {/* Floating Live Notification Chip (Top Left) */}
            <div className="app-floating-badge badge-notif">
              <span className="app-badge-dot" />
              <div>
                <strong>Order out for delivery</strong>
                <small>Inspection upon receipt</small>
              </div>
            </div>

            {/* Floating Transfer P2P Chip (Middle Left) */}
            <div className="app-floating-badge badge-p2p">
              <CheckCircle2 className="badge-check-icon" />
              <div>
                <small>Instant P2P Transfer</small>
                <strong>+14,500 DZD (Received)</strong>
              </div>
            </div>

            {/* Floating Escrow Status Chip (Bottom Right) */}
            <div className="app-floating-badge badge-balance">
              <ShieldCheck className="badge-shield-icon" />
              <div>
                <small>Digital Wallet Balance</small>
                <strong>51,600 DZD (Secured)</strong>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Rich Copy, Feature Value Props, Download Box */}
        <div className="app-copy">
          <div className="kicker dark"><span /> DINARI APPLICATION</div>
          <h2>Your wallet.<br /><span>Your protection.</span></h2>
          <p className="app-lead">
            Dinari combines an <strong>Algerian Dinar (DZD) digital wallet</strong> with an advanced transaction escrow kernel. Manage your balances, pay for purchases online, and sell with complete confidence that every dinar is protected.
          </p>

          {/* Core capabilities */}
          <div className="app-feature-list">
            <div className="app-feature-row">
              <div className="app-feat-icon feat-teal">
                <Wallet />
              </div>
              <div className="app-feat-text">
                <strong>DZD Digital Wallet & Live Balance</strong>
                <span>Top up seamlessly via CIB or Edahabia, check balances in real-time, and retain 24/7 visibility over your funds.</span>
              </div>
            </div>

            <div className="app-feature-row">
              <div className="app-feat-icon feat-gold">
                <ShieldCheck />
              </div>
              <div className="app-feat-text">
                <strong>Conditional Escrow Transactions</strong>
                <span>Buy and sell with peace of mind: payment is held safely until goods are delivered and verified.</span>
              </div>
            </div>

            <div className="app-feature-row">
              <div className="app-feat-icon feat-teal">
                <Repeat />
              </div>
              <div className="app-feat-text">
                <strong>Peer-to-Peer (P2P) Transfers</strong>
                <span>Send and receive money instantly between users with instant notifications and verifiable receipts.</span>
              </div>
            </div>

            <div className="app-feature-row">
              <div className="app-feat-icon feat-gold">
                <Activity />
              </div>
              <div className="app-feat-text">
                <strong>Order Tracking & Audit History</strong>
                <span>Track every delivery milestone, active escrow states, and download timestamped digital receipts.</span>
              </div>
            </div>
          </div>

          {/* Download Action Box */}
          <div className="app-action-box">
            <div className="app-btn-group">
              <a className="button button-navy app-download-btn" href={APK_DOWNLOAD_URL} download="dinari-v1.0.5.apk">
                <Download className="w-4 h-4" />
                <span className="desktop-only">Download App Android</span>
                <span className="mobile-only">Download for Android</span>
                <ArrowUpRight className="app-btn-arrow desktop-only" />
              </a>
              <a className="app-qr-link desktop-only" href="#download">
                <QrCode className="w-4 h-4" />
                <span>Scan QR Code</span>
              </a>
            </div>

            {/* Mobile collapsible specs button */}
            <div className="mobile-only" style={{ marginTop: '12px', textAlign: 'center' }}>
              <button
                type="button"
                className="mobile-details-btn"
                onClick={() => setShowApkSpecs(!showApkSpecs)}
                aria-expanded={showApkSpecs}
                style={{ margin: '0 auto' }}
              >
                <span>{showApkSpecs ? 'Hide Technical Specs' : 'Technical App Specs'}</span>
                {showApkSpecs ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>
            </div>

            {/* Spec & Security Badges Strip */}
            <div className={`app-specs-strip ${!showApkSpecs ? 'mobile-hidden' : ''}`}>
              <div className="app-spec-item">
                <span className="spec-label">OS</span>
                <b>Android 8.0+</b>
              </div>
              <div className="app-spec-item">
                <span className="spec-label">VERSION</span>
                <b>v1.0.5</b>
              </div>
              <div className="app-spec-item">
                <span className="spec-label">BUILD</span>
                <b>arm64-v8a (28.4 Mo)</b>
              </div>
              <div className="app-spec-item">
                <span className="spec-label">SECURITY</span>
                <b className="spec-verified">✓ Verified</b>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="section engine-section" id="engine">
      <div className="engine-ambient-glow" />
      <div className="container">
        {/* Section Header */}
        <div className="engine-intro">
          <div className="engine-intro-col-left">
            <div className="kicker kicker-gold">
              <span className="pulse-dot" />
              B2B TRANSACTION INFRASTRUCTURE &amp; API
            </div>
            <h2>
              Dinari<br />
              <em>Engine.</em>
            </h2>
            <div className="engine-header-cta">
              <a className="button button-gold-glow" href="/engine">
                Explore Dinari Engine <ArrowUpRight />
              </a>
              <span className="engine-latency-tag">
                <span className="latency-indicator" /> Programmable Infrastructure
              </span>
            </div>
          </div>
          <div className="engine-intro-col-right">
            <p className="engine-lead">
              The programmable escrow and trust infrastructure for digital commerce.
            </p>
            <p className="engine-description">
              Dinari Engine enables marketplaces, platforms, and fintechs to embed programmatic escrow, automated inspection, and split-settlement directly via unified APIs.
            </p>
            
            {/* Architectural Positioning Callout */}
            <div className="engine-positioning-card">
              <div className="positioning-badge-icon">
                <span className="not-symbol">≠</span>
              </div>
              <div className="positioning-copy">
                <b>Dedicated transaction orchestration infrastructure for platforms.</b>
                <p>
                  Embed fund locks, multi-party releases, and logistics synchronization into your existing software stack.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* High-Tech 3-Tier Architecture Diagram */}
        <div className="architecture">
          {/* Column 1: Clients & Sources */}
          <div className="arch-column clients">
            <div className="arch-column-header">
              <span className="arch-tier-num">01</span>
              <span className="arch-label">CLIENT SOURCES &amp; APPS</span>
            </div>
            <div className="arch-boxes">
              <div className="arch-box">
                <div className="arch-box-icon"><Smartphone /></div>
                <div className="arch-box-text">
                  <b>Dinari Mobile</b>
                  <small>iOS &amp; Android consumer app</small>
                </div>
              </div>
              <div className="arch-box">
                <div className="arch-box-icon"><Code2 /></div>
                <div className="arch-box-text">
                  <b>Your Marketplace</b>
                  <small>REST APIs &amp; Merchant Webhooks</small>
                </div>
              </div>
              <div className="arch-box">
                <div className="arch-box-icon"><Truck /></div>
                <div className="arch-box-text">
                  <b>Logistics Carriers</b>
                  <small>Tracking events &amp; proof-of-delivery</small>
                </div>
              </div>
            </div>
            <div className="arch-column-foot">Signed requests HTTPS / TLS 1.3</div>
          </div>

          {/* Left Connector (animated pulse toward Engine) */}
          <div className="arch-connector" title="Request flow">
            <div className="connector-line">
              <span className="connector-particle" />
            </div>
            <div className="connector-badge">
              <ArrowRight />
            </div>
          </div>

          {/* Column 2: Central Engine Matrix (The Heart) */}
          <div className="arch-engine">
            <div className="arch-engine-header">
              <div className="engine-brand-pill">
                <span className="engine-pulse" />
                <span className="gold-label">DINARI ENGINE</span>
                <span className="engine-chip-role">ORCHESTRATION KERNEL</span>
              </div>
              <span className="engine-status-pill">
                <span className="engine-status-dot" /> OS OPÉRATIONNEL · v1.4
              </span>
            </div>

            {/* 8-Card Micro-Services Grid */}
            <div className="arch-engine-grid">
              {architectureItems.map((item, i) => (
                <button
                  key={item.title}
                  type="button"
                  className={`arch-card-btn ${activeArch === i ? 'active' : ''}`}
                  onClick={() => setActiveArch(i)}
                >
                  <div className="arch-card-top">
                    <span className="arch-slot-num">0{i + 1}</span>
                    <span className="arch-tag">{item.tag}</span>
                  </div>
                  <div className="arch-card-body">
                    <b className="arch-item-title">{item.title}</b>
                    <ArrowUpRight className="arch-item-arrow" />
                  </div>
                  <div className="arch-card-indicator" />
                </button>
              ))}
            </div>

            {/* Live Interactive Detail Inspector */}
            <div className="arch-detail">
              <div className="arch-detail-header">
                <div className="arch-detail-title-group">
                  <span className="arch-detail-badge">PILIER ACTIVE · 0{activeArch + 1}</span>
                  <h4>{architectureItems[activeArch]?.title}</h4>
                </div>
                <div className="arch-detail-code">
                  <code>{architectureItems[activeArch]?.endpoint}</code>
                </div>
              </div>
              <p className="arch-detail-desc">{architectureItems[activeArch]?.desc}</p>
              <div className="arch-detail-foot">
                <span className="arch-status-live">
                  <span className="arch-live-led" /> Processed in real-time by Dinari Kernel
                </span>
                <a href="/engine" className="arch-detail-link">
                  Explore API Documentation <ArrowRight />
                </a>
              </div>
            </div>
          </div>

          {/* Right Connector (animated pulse toward Partners) */}
          <div className="arch-connector" title="Exécution & Settlements">
            <div className="connector-line">
              <span className="connector-particle" />
            </div>
            <div className="connector-badge">
              <ArrowRight />
            </div>
          </div>

          {/* Column 3: Partner Infrastructure & Settlements */}
          <div className="arch-column external">
            <div className="arch-column-header">
              <span className="arch-tier-num">03</span>
              <span className="arch-label">PAYMENT NETWORKS &amp; SETTLEMENT</span>
            </div>
            <div className="arch-boxes">
              <div className="arch-box">
                <div className="arch-box-icon"><Network /></div>
                <div className="arch-box-text">
                  <b>CIB &amp; Edahabia Networks</b>
                  <small>GIE Monétique, SATIM &amp; Acquirers</small>
                </div>
              </div>
              <div className="arch-box">
                <div className="arch-box-icon"><Server /></div>
                <div className="arch-box-text">
                  <b>Dedicated Fiduciary Accounts</b>
                  <small>Licensed Partner Custody Banks</small>
                </div>
              </div>
              <div className="arch-box">
                <div className="arch-box-icon"><GitBranch /></div>
                <div className="arch-box-text">
                  <b>Clearing &amp; Reconciliation</b>
                  <small>Final wire settlement &amp; audit trail</small>
                </div>
              </div>
            </div>
            <div className="arch-column-foot">Settlements sécurisés &amp; audités</div>
          </div>
        </div>

        {/* Mobile-Only Brief Dinari Engine Section */}
        <div className="engine-mobile-brief">
          <div className="engine-mobile-card">
            <div className="kicker kicker-gold">
              <span className="pulse-dot" /> INFRASTRUCTURE &amp; API B2B
            </div>

            <h2 className="engine-mobile-title">
              Dinari <em>Engine.</em>
            </h2>

            <p className="engine-mobile-lead">
              The programmable escrow and trust infrastructure for digital commerce.
            </p>

            {/* 6 Key Modules Grid (Compact 2 columns) */}
            <div className="engine-mobile-perks">
              <div className="engine-perk-item">
                <ShieldCheck className="perk-icon" />
                <span>Escrow</span>
              </div>
              <div className="engine-perk-item">
                <Scale className="perk-icon" />
                <span>Business Rules</span>
              </div>
              <div className="engine-perk-item">
                <Activity className="perk-icon" />
                <span>Ledger</span>
              </div>
              <div className="engine-perk-item">
                <BadgeCheck className="perk-icon" />
                <span>Settlement</span>
              </div>
              <div className="engine-perk-item">
                <Repeat className="perk-icon" />
                <span>Reconciliation</span>
              </div>
              <div className="engine-perk-item">
                <Zap className="perk-icon" />
                <span>Webhooks</span>
              </div>
            </div>

            {/* Programmable default summary */}
            <div className="engine-mobile-specs-summary">
              <div className="engine-spec-chip">API programmable</div>
              <div className="engine-spec-chip">REST + Webhooks</div>
              <div className="engine-spec-chip">Sandbox DZD</div>
            </div>

            {/* Collapsible Architecture Details */}
            <div className="mobile-arch-toggle-wrap">
              <button
                type="button"
                className="mobile-details-btn"
                onClick={() => setShowEngineArchMobile(!showEngineArchMobile)}
                aria-expanded={showEngineArchMobile}
                style={{ margin: '10px auto' }}
              >
                <span>{showEngineArchMobile ? 'Hide architecture' : 'View architecture'}</span>
                {showEngineArchMobile ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>
            </div>

            {showEngineArchMobile && (
              <div className="engine-mobile-arch-detail">
                <div className="mobile-arch-item">
                  <strong>01. Votre Application</strong>
                  <p>Consomme l’API Engine via HTTPS / TLS 1.3</p>
                </div>
                <div className="mobile-arch-item">
                  <strong>02. Dinari Engine</strong>
                  <p>Orchestrates finite state machines, escrow locks, and HMAC webhooks</p>
                </div>
                <div className="mobile-arch-item">
                  <strong>03. Réseaux &amp; Settlements</strong>
                  <p>Dedicated bank custody accounts and automated clearing channels</p>
                </div>
              </div>
            )}

            {/* Direct Link Actions to Dinari Engine */}
            <div className="engine-mobile-actions">
              <a className="button button-gold-glow engine-mobile-btn-primary" href="/engine">
                <span>Explore Dinari Engine</span>
                <ArrowUpRight />
              </a>
              <a className="button button-outline-dark engine-mobile-btn-secondary" href="/engine#sandbox">
                <span>Access Sandbox DZD</span>
                <ArrowRight />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="section ecosystem-section" id="ecosystem">
      <div className="eco-ambient-orb orb-left" />
      <div className="eco-ambient-orb orb-right" />
      <div className="container">
        {/* Section Header */}
        <div className="section-head centered light-head eco-head">
          <div className="kicker kicker-gold">
            <span className="pulse-dot" /> DEUX FACES D’UN MÊME ÉCOOS
          </div>
          <h2>
            Dinari is the trust platform.<br />
            <em>Engine is the API kernel.</em>
          </h2>
          <p className="ecosystem-intro">
            A digital wallet app for daily protected transactions. An API infrastructure for platforms and marketplaces.
          </p>
        </div>

        {/* Mobile Segmented Switcher */}
        <div className="eco-mobile-tabs" role="tablist" aria-label="Faces de l’écosystème">
          <button
            type="button"
            role="tab"
            aria-selected={ecoTab === 'consumer'}
            className={`eco-tab-btn ${ecoTab === 'consumer' ? 'active' : ''}`}
            onClick={() => setEcoTab('consumer')}
          >
            <Smartphone className="eco-tab-icon" />
            <span>01 · Dinari App</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={ecoTab === 'engine'}
            className={`eco-tab-btn ${ecoTab === 'engine' ? 'active' : ''}`}
            onClick={() => setEcoTab('engine')}
          >
            <Code2 className="eco-tab-icon" />
            <span>02 · Dinari Engine</span>
          </button>
        </div>

        {/* Mobile Live Sync Banner */}
        <div className="eco-bridge-mobile-sync">
          <span className="sync-pulse-dot" />
          <span>Flux unifié · Orchestré en temps réel sur le même grand livre</span>
        </div>

        {/* Dual Cards + Interactive Synergy Hub */}
        <div className="ecosystem-showcase">
          {/* Card 1: Consumer & Merchant Experience */}
          <div className={`eco-card-v2 consumer-v2 ${ecoTab === 'consumer' ? 'is-active-mobile' : 'is-hidden-mobile'}`}>
            <div className="eco-card-ambient" />
            <div className="eco-card-inner">
              <div className="eco-top-row">
                <div className="eco-pill-badge">
                  <Smartphone className="eco-pill-icon" />
                  <span>01 · CONSUMER WALLET</span>
                </div>
                <span className="eco-target-tag">BUYERS &amp; MERCHANTS</span>
              </div>

              <div className="eco-brand-title">
                <h3>Dinari App</h3>
                <span className="eco-brand-subtitle">Everyday protected transactions</span>
              </div>

              <p className="eco-desc">
                The intuitive consumer app: automatic escrow holds, carrier tracking, and secure delivery OTPs.
              </p>

              {/* Micro UI Preview Box */}
              <div className="eco-preview-box">
                <div className="eco-preview-header">
                  <span className="eco-preview-title">SECURE APPLICATION</span>
                  <span className="eco-preview-status">● ACTIVE</span>
                </div>
                <div className="eco-preview-stats">
                  <div className="eco-stat-item">
                    <small>ESCROW</small>
                    <b>100% Guaranteed</b>
                  </div>
                  <div className="eco-stat-item">
                    <small>VALIDATION</small>
                    <b>OTP / QR PIN</b>
                  </div>
                  <div className="eco-stat-item">
                    <small>WALLET</small>
                    <b>Instant Top-up</b>
                  </div>
                </div>
              </div>

              {/* Feature Checklist */}
              <ul className="eco-feature-list">
                <li>
                  <div className="eco-check-icon"><CheckCircle2 /></div>
                  <div>
                    <b>Protected Buying &amp; Selling</b>
                    <span>Protected funds held until delivery confirmation.</span>
                  </div>
                </li>
                <li>
                  <div className="eco-check-icon"><CheckCircle2 /></div>
                  <div>
                    <b>Algerian Dinar (DZD) Digital Wallet</b>
                    <span>Top up seamlessly via CIB, Edahabia, or bank transfer.</span>
                  </div>
                </li>
                <li>
                  <div className="eco-check-icon"><CheckCircle2 /></div>
                  <div>
                    <b>Real-Time Order Tracking</b>
                    <span>Transparent, timestamped statuses at every step.</span>
                  </div>
                </li>
                <li>
                  <div className="eco-check-icon"><CheckCircle2 /></div>
                  <div>
                    <b>Tamper-Proof Audit History</b>
                    <span>Digital receipts and irrevocable final settlement.</span>
                  </div>
                </li>
              </ul>

              <div className="eco-action-row">
                <a className="button eco-btn-consumer" href="#download">
                  Discover the App <ArrowRight />
                </a>
              </div>
            </div>
          </div>

          {/* Central Synergy Bridge */}
          <div className="eco-bridge">
            <div className="eco-bridge-line top-line">
              <span className="bridge-stream stream-down" />
            </div>

            <div className="eco-hub-node">
              <div className="hub-core-ring" />
              <div className="hub-center-symbol">
                <Repeat className="hub-icon" />
              </div>
              <span className="hub-label">UNIFIED LEDGER</span>
            </div>

            <div className="eco-bridge-info">
              <div className="bridge-tag">
                <Zap className="bridge-tag-icon" />
                <span>ORCHESTRATED IN REAL TIME</span>
              </div>
              <small>Single immutable ledger · Synchronized state</small>
            </div>

            <div className="eco-bridge-line bottom-line">
              <span className="bridge-stream stream-up" />
            </div>
          </div>

          {/* Card 2: Enterprise & API Engine */}
          <div className={`eco-card-v2 engine-v2 ${ecoTab === 'engine' ? 'is-active-mobile' : 'is-hidden-mobile'}`}>
            <div className="eco-card-ambient" />
            <div className="eco-card-inner">
              <div className="eco-top-row">
                <div className="eco-pill-badge gold">
                  <Code2 className="eco-pill-icon" />
                  <span>02 · INFRASTRUCTURE ENGINE</span>
                </div>
                <span className="eco-target-tag gold">PLATFORMS &amp; ENTERPRISES</span>
              </div>

              <div className="eco-brand-title">
                <h3 className="gold-title">Dinari Engine</h3>
                <span className="eco-brand-subtitle">Programmable Escrow &amp; Ledger Layer</span>
              </div>

              <p className="eco-desc">
                The complete developer API to orchestrate escrow holds and automate payouts directly inside your software.
              </p>

              {/* Micro Code Preview Box */}
              <div className="eco-code-box">
                <div className="eco-code-header">
                  <span className="eco-code-dots"><i /><i /><i /></span>
                  <code>POST /v1/escrow/create</code>
                  <span className="eco-code-badge">200 OK</span>
                </div>
                <pre className="eco-code-snippet">
                  <code>{`{\n  "status": "held_in_escrow",\n  "amount": 45000,\n  "currency": "DZD",\n  "settlement": "automatic_on_delivery"\n}`}</code>
                </pre>
              </div>

              {/* Feature Checklist */}
              <ul className="eco-feature-list">
                <li>
                  <div className="eco-check-icon gold"><CheckCircle2 /></div>
                  <div>
                    <b>Smart Escrow &amp; Business Rules</b>
                    <span>Lock and release funds based on dynamic logistics events.</span>
                  </div>
                </li>
                <li>
                  <div className="eco-check-icon gold"><CheckCircle2 /></div>
                  <div>
                    <b>Multi-Party Double-Entry Ledger</b>
                    <span>Cryptographic audit trails and flawless accounting balance.</span>
                  </div>
                </li>
                <li>
                  <div className="eco-check-icon gold"><CheckCircle2 /></div>
                  <div>
                    <b>Automated Split-Settlement</b>
                    <span>Automate platform commission splits and bank disbursements.</span>
                  </div>
                </li>
                <li>
                  <div className="eco-check-icon gold"><CheckCircle2 /></div>
                  <div>
                    <b>Signed Webhooks &amp; Events</b>
                    <span>HMAC-SHA256 event streams delivered to your backend.</span>
                  </div>
                </li>
              </ul>

              <div className="eco-action-row">
                <a className="button eco-btn-engine" href="/engine">
                  Explore API Documentation <ArrowUpRight />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="section api-section" id="api">
      <div className="api-ambient-glow" />
      <div className="container">
        <div className="api-layout-v2">
          {/* Left Column: Developer Value Prop & Tools */}
          <div className="api-copy-col">
            <div className="kicker kicker-teal">
              <span className="pulse-dot-teal" /> REST API &amp; DEVELOPER SDKS
            </div>
            
            <h2 className="api-title">
              Construisez au-dessus<br />
              <span className="api-gradient-text">de votre infrastructure.</span>
            </h2>
            
            <p className="api-lead">
              Dinari Engine operates as a non-custodial orchestration layer. Keep your existing banking partners and carriers: plug in programmatic escrow, disputes, and automated settlement in minutes.
            </p>

            {/* Developer Benefits Grid (4 Key Features) */}
            <div className="api-perks-grid">
              <div className="api-perk-item">
                <div className="api-perk-icon"><ShieldCheck /></div>
                <div>
                  <b>Native Idempotency</b>
                  <p>UUID idempotency keys: zero duplicate debits or phantom operations.</p>
                </div>
              </div>
              <div className="api-perk-item">
                <div className="api-perk-icon"><Zap /></div>
                <div>
                  <b>HMAC-Signed Webhooks</b>
                  <p>Instant push events on carrier scans, dispute triggers, and releases.</p>
                </div>
              </div>
              <div className="api-perk-item">
                <div className="api-perk-icon"><Terminal /></div>
                <div>
                  <b>Instant DZD Sandbox</b>
                  <p>Simulate end-to-end buyer and seller lifecycles with mock DZD.</p>
                </div>
              </div>
              <div className="api-perk-item">
                <div className="api-perk-icon"><Code2 /></div>
                <div>
                  <b>SDKs &amp; OpenAPI Specs</b>
                  <p>Production-ready libraries for Node.js, Python, PHP, and Go.</p>
                </div>
              </div>
            </div>

            {/* Install command quick copy pill */}
            <div className="api-install-strip">
              <div className="install-command">
                <span className="cmd-prompt">$</span>
                <code>npm install @dinari/engine-sdk</code>
              </div>
              <button
                type="button"
                className="cmd-copy-btn"
                onClick={() => handleCopy('npm install @dinari/engine-sdk')}
                title="Copy install command"
              >
                {copiedCode ? <Check className="text-green" /> : <Copy />}
                <span>{copiedCode ? 'Copié !' : 'Copier'}</span>
              </button>
            </div>

            {/* CTA Buttons */}
            <div className="api-actions">
              <a className="button button-navy-glow" href="/engine">
                Explore Dinari Engine <ArrowUpRight />
              </a>
              <a className="button button-outline-dark" href="/engine#sandbox">
                Access Sandbox <ArrowRight />
              </a>
            </div>

            {/* Developer Specs / Trust Strip */}
            <div className="api-specs-footer">
              <span>● OpenAPI 3.1</span>
              <span>● Chiffrement AES-256</span>
              <span>● SLA Disponibilité 99.99%</span>
            </div>

            {/* Mobile Toggle Code Example Button */}
            <div className="mobile-only" style={{ marginTop: '16px', textAlign: 'center' }}>
              <button
                type="button"
                className="mobile-details-btn"
                onClick={() => setShowApiCodeMobile(!showApiCodeMobile)}
                aria-expanded={showApiCodeMobile}
                style={{ margin: '0 auto' }}
              >
                <span>{showApiCodeMobile ? 'Hide API Example' : 'View API Example'}</span>
                {showApiCodeMobile ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* Right Column: Interactive API Console */}
          <div className={`api-console-col ${!showApiCodeMobile ? 'mobile-hidden' : ''}`}>
            <div className="api-console-window">
              {/* Tab Selector */}
              <div className="console-tabs-bar">
                {apiCodeExamples.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`console-tab-btn ${activeApiTab === idx ? 'active' : ''}`}
                    onClick={() => setActiveApiTab(idx)}
                  >
                    <span>{item.tab}</span>
                  </button>
                ))}
              </div>

              {/* Console Window Header */}
              <div className="console-window-head">
                <div className="console-dots">
                  <span className="dot dot-red" />
                  <span className="dot dot-yellow" />
                  <span className="dot dot-green" />
                </div>
                <div className="console-endpoint-pill">
                  <span className="method-pill">{apiCodeExamples[activeApiTab].method}</span>
                  <code>{apiCodeExamples[activeApiTab].endpoint}</code>
                </div>
                <button
                  type="button"
                  className="console-copy-btn"
                  onClick={() => handleCopy(apiCodeExamples[activeApiTab].code)}
                  title="Copier le code"
                >
                  {copiedCode ? <Check /> : <Copy />}
                  <small>{copiedCode ? 'Copié' : 'Copier'}</small>
                </button>
              </div>

              {/* Code Editor Body */}
              <div className="console-code-body">
                <pre>
                  <code>{apiCodeExamples[activeApiTab].code}</code>
                </pre>
              </div>

              {/* Response Drawer */}
              <div className="console-response-drawer">
                <div className="response-drawer-header">
                  <div className="response-status">
                    <span className="response-dot" />
                    <b>SERVER JSON RESPONSE</b>
                  </div>
                  <span className="response-latency-badge">
                    {apiCodeExamples[activeApiTab].status}
                  </span>
                </div>
                <pre className="response-json">
                  <code>{apiCodeExamples[activeApiTab].response}</code>
                </pre>
              </div>

              {/* Console Footer */}
              <div className="console-window-foot">
                <span className="console-status-live">
                  <span className="console-pulse" /> Dinari DZD Sandbox · Active Environment
                </span>
                <span className="console-version-tag">Engine v1.4 REST</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="section trust-section" id="securite">
      <div className="trust-ambient-orb" />
      <div className="container">
        {/* Section Header */}
        <div className="section-head split trust-head">
          <div>
            <div className="kicker kicker-teal">
              <span className="pulse-dot-teal" /> SECURITY &amp; TRANSPARENCY
            </div>
            <h2>
              Trust shouldn’t be<br />
              <span className="trust-gradient-text">a black box.</span>
            </h2>
          </div>
          <div className="trust-head-copy">
            <p>
              Trust is built through verifiable rules, cryptographic access controls, and transparent transaction state machines at every stage.
            </p>
            <div className="trust-live-pill">
              <span className="live-ping-dot" /> Active Transaction State Machine
            </div>
          </div>
        </div>

        {/* 6-Card Modern Fintech Security Grid */}
        <div className="trust-grid-v2">
          {trustFeatures.map((item, idx) => {
            const Icon = item.icon
            const isExtraMobile = idx >= 4
            return (
              <div
                className={`trust-card-v2 ${isExtraMobile && !showAllSecurityMobile ? 'mobile-hidden' : ''}`}
                key={item.title}
              >
                <div className="trust-card-ambient" />
                <div className="trust-card-top">
                  <div className="trust-icon-box">
                    <Icon />
                  </div>
                  <div className="trust-badges">
                    <span className="trust-slot-num">{item.num}</span>
                    <span className="trust-metric-badge">{item.metric}</span>
                  </div>
                </div>

                <div className="trust-card-body">
                  <span className="trust-tag-label">{item.tag}</span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>

                <div className="trust-card-footer">
                  <div className="trust-meta-code">
                    <span className="trust-meta-led" />
                    <code>{item.meta}</code>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Mobile Accordion Toggle for Extra Security Items */}
        <div className="mobile-only" style={{ textAlign: 'center', margin: '14px 0 18px' }}>
          <button
            type="button"
            className="mobile-details-btn"
            onClick={() => setShowAllSecurityMobile(!showAllSecurityMobile)}
            aria-expanded={showAllSecurityMobile}
            style={{ margin: '0 auto' }}
          >
            <span>{showAllSecurityMobile ? 'Hide extra security items' : 'View all security controls'}</span>
            {showAllSecurityMobile ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* Bottom Trust & Assurance Guarantee Strip */}
        <div className="trust-assurance-strip">
          <div className="assurance-item">
            <div className="assurance-icon"><ShieldCheck /></div>
            <div>
              <b>Protected Escrow</b>
              <span>Funds locked until delivery is formally verified</span>
            </div>
          </div>
          <div className="assurance-item">
            <div className="assurance-icon"><Lock /></div>
            <div>
              <b>TLS 1.3 Encryption</b>
              <span>All network requests protected with modern cryptographic ciphers</span>
            </div>
          </div>
          <div className="assurance-item">
            <div className="assurance-icon"><Repeat /></div>
            <div>
              <b>Deterministic Idempotency</b>
              <span>Guaranteed duplicate protection across all write endpoints</span>
            </div>
          </div>
          <div className="assurance-item">
            <div className="assurance-icon"><Scale /></div>
            <div>
              <b>Arbitration Process</b>
              <span>Balanced dispute mediation backed by verifiable carrier records</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="section cycle-section-v2" id="cycle">
      <div className="cycle-ambient-glow" />
      <div className="container">
        {/* Section Header */}
        <div className="section-head split cycle-head">
          <div>
            <div className="kicker kicker-teal">
              <span className="pulse-dot-teal" /> WORKFLOW DE ESCROW
            </div>
            <h2>
              Intuitive for users.<br />
              <span className="cycle-gradient-text">Rigorous in execution.</span>
            </h2>
          </div>
          <div className="cycle-head-copy">
            <p>
              A simple 5-step transaction lifecycle for both parties. Every milestone guarantees requirements are met before settlement occurs.
            </p>
            <div className="cycle-live-pill">
              <span className="live-ping-dot" /> Active Lifecycle
            </div>
          </div>
        </div>

        {/* Stepper Progress Ribbon */}
        <div className="cycle-stepper-wrap">
          <div className="cycle-stepper-line">
            <div
              className="cycle-stepper-progress"
              style={{ width: `${(activeCycleStep / (cycleSteps.length - 1)) * 100}%` }}
            />
          </div>
          <div className="cycle-stepper-nodes">
            {cycleSteps.map((s, idx) => {
              const isPassed = idx <= activeCycleStep
              const isCurrent = idx === activeCycleStep
              return (
                <button
                  type="button"
                  key={s.num}
                  className={`cycle-stepper-node ${isPassed ? 'passed' : ''} ${isCurrent ? 'current' : ''}`}
                  onClick={() => setActiveCycleStep(idx)}
                >
                  <div className="stepper-circle">
                    {idx < activeCycleStep ? <Check /> : s.num}
                  </div>
                  <span className="stepper-label">{s.stepName}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* 5 Connected Cards Grid */}
        <div className="cycle-cards-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
          {cycleSteps.map((item, idx) => {
            const Icon = item.icon
            const isSelected = activeCycleStep === idx
            return (
              <div
                key={item.num}
                className={`cycle-card-v3 ${isSelected ? 'selected' : ''}`}
                onClick={() => setActiveCycleStep(idx)}
              >
                <div className="cycle-card-top">
                  <div className="cycle-card-phase-badge">
                    <span>{item.phase}</span>
                  </div>
                  <div className="cycle-card-icon-box">
                    <Icon />
                  </div>
                </div>

                <div className="cycle-card-body">
                  <span className="cycle-card-tag">{item.tag}</span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>

                <div className="cycle-card-specs">
                  {item.specs.map((spec) => (
                    <div className="cycle-spec-row" key={spec.label}>
                      <span className="spec-label">{spec.label}</span>
                      <span className="spec-val">{spec.val}</span>
                    </div>
                  ))}
                </div>

                <div className="cycle-card-footer">
                  <div className="cycle-code-chip">
                    <span className="cycle-chip-dot" />
                    <code>{item.codeEvent}</code>
                  </div>
                  <div className="cycle-card-select-hint">
                    {isSelected ? (
                      <span className="hint-active">Actif</span>
                    ) : (
                      <span className="hint-view">Inspecter <ArrowRight /></span>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Interactive Live Execution Console */}
        <div className="cycle-inspector-console">
          <div className="inspector-console-head">
            <div className="inspector-console-title">
              <span className="console-radar-dot" />
              <b>TRANSACTION INSPECTOR · STEP {cycleSteps[activeCycleStep].num} / 05</b>
              <span className="inspector-phase-tag">{cycleSteps[activeCycleStep].stepName}</span>
            </div>
            <div className="inspector-controls">
              <button
                type="button"
                className="inspector-nav-btn"
                onClick={() => setActiveCycleStep((prev) => Math.max(0, prev - 1))}
                disabled={activeCycleStep === 0}
                aria-label="Étape précédente"
              >
                <ArrowLeft />
                <span>Previous</span>
              </button>
              <button
                type="button"
                className="inspector-nav-btn next-btn"
                onClick={() => setActiveCycleStep((prev) => (prev + 1) % cycleSteps.length)}
                aria-label="Next step"
              >
                <span>{activeCycleStep === cycleSteps.length - 1 ? 'Restart le cycle' : 'Next step'}</span>
                <ArrowRight />
              </button>
            </div>
          </div>

          <div className="inspector-console-body">
            {/* Left: Narrative & Guarantees */}
            <div className="inspector-narrative">
              <div className="inspector-phase-indicator">
                <span className="phase-pill-big">{cycleSteps[activeCycleStep].phase} · {cycleSteps[activeCycleStep].stepName}</span>
                <span className="phase-status-pill">
                  <span className="status-ping" /> {cycleSteps[activeCycleStep].executionStatus}
                </span>
              </div>

              <h4>{cycleSteps[activeCycleStep].title}</h4>
              <p className="inspector-lead">{cycleSteps[activeCycleStep].desc}</p>

              <div className="inspector-checks">
                <div className="inspector-check-item">
                  <div className="check-icon"><CheckCircle2 /></div>
                  <div>
                    <b>Protocol Gate</b>
                    <span>{cycleSteps[activeCycleStep].protocol}</span>
                  </div>
                </div>
                <div className="inspector-check-item">
                  <div className="check-icon"><ShieldCheck /></div>
                  <div>
                    <b>Transaction Guarantee</b>
                    <span>{cycleSteps[activeCycleStep].guarantee}</span>
                  </div>
                </div>
                <div className="inspector-check-item">
                  <div className="check-icon"><BadgeCheck /></div>
                  <div>
                    <b>Involved Parties</b>
                    <span>{cycleSteps[activeCycleStep].actors}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile Toggle for JSON Data */}
            <div className="mobile-only" style={{ gridColumn: '1 / -1', textAlign: 'center', marginTop: '10px' }}>
              <button
                type="button"
                className="mobile-details-btn"
                onClick={() => setShowCycleDataMobile(!showCycleDataMobile)}
                aria-expanded={showCycleDataMobile}
                style={{ margin: '0 auto' }}
              >
                <span>{showCycleDataMobile ? 'Hide technical data' : 'View technical data'}</span>
                {showCycleDataMobile ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>
            </div>

            {/* Right: Code / JSON Ledger Event */}
            <div className={`inspector-code-pane ${!showCycleDataMobile ? 'mobile-hidden' : ''}`}>
              <div className="code-pane-bar">
                <div className="code-pane-dots">
                  <span className="dot dot-red" />
                  <span className="dot dot-yellow" />
                  <span className="dot dot-green" />
                </div>
                <span className="code-pane-filename">dinari_transaction.json</span>
                <button
                  type="button"
                  className="code-pane-copy"
                  onClick={() => handleCopy(cycleSteps[activeCycleStep].jsonPayload)}
                  title="Copier l’état JSON"
                >
                  {copiedCode ? <Check /> : <Copy />}
                  <small>{copiedCode ? 'Copié' : 'Copier'}</small>
                </button>
              </div>
              <pre className="code-pane-content">
                <code>{cycleSteps[activeCycleStep].jsonPayload}</code>
              </pre>
              <div className="code-pane-foot">
                <span className="code-foot-hash">
                  <CheckCircle2 /> Timestamped Transaction Event
                </span>
                <span className="code-foot-state">Verified State</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Architectural Pillars Strip */}
        <div className="cycle-guarantee-ribbon">
          <div className="ribbon-card">
            <div className="ribbon-icon"><ShieldCheck /></div>
            <div>
              <b>Strict Sequential Gates</b>
              <p>No shortcuts: funds cannot be unlocked without authenticated proof of delivery.</p>
            </div>
          </div>
          <div className="ribbon-card">
            <div className="ribbon-icon"><Lock /></div>
            <div>
              <b>Neutral Fiduciary Hold</b>
              <p>Buyers inspect goods before disbursement; sellers ship knowing payment is reserved.</p>
            </div>
          </div>
          <div className="ribbon-card">
            <div className="ribbon-icon"><Scale /></div>
            <div>
              <b>Fair Dispute Mediation</b>
              <p>In case of logistics or product issues, Dinari arbitrates using verifiable carrier logs.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="section download-section-v2" id="download">
      <div className="container">
        <div className="download-card-v2">
          {/* Ambient orbs & grid lines inside card */}
          <div className="download-ambient-orb orb-teal" />
          <div className="download-ambient-orb orb-gold" />
          <div className="download-grid-pattern" />
          <div className="download-radar-rings" />

          {/* Top Pill / Status Ribbon */}
          <div className="download-top-ribbon">
            <div className="download-badge-official">
              <span className="live-ping-gold" /> OFFICIAL MOBILE RELEASE
            </div>
            <div className="download-release-meta">
              <span className="release-status-dot" /> Version 1.0.5 Beta · SHA-256 Signed Binary
            </div>
          </div>

          {/* Main Card Content: Split Layout */}
          <div className="download-main-grid">
            {/* Left Column: Value Prop, Specs & CTAs */}
            <div className="download-content-col">
              <h2 className="download-title">
                Download<br />
                <em>Dinari Mobile.</em>
              </h2>

              <p className="download-description">
                The complete transaction protection experience in your pocket. Track deliveries live, confirm handoffs with secret OTPs, and protect every dinar.
              </p>

              {/* 4 Technical Specs Chips */}
              <div className="download-specs-grid">
                <div className="spec-card">
                  <span className="spec-head">COMPATIBILITY</span>
                  <b>Android 8.0+</b>
                  <small>arm64-v8a</small>
                </div>
                <div className="spec-card">
                  <span className="spec-head">FILE SIZE</span>
                  <b>28.4 Mo</b>
                  <small>Optimized 4G / 5G</small>
                </div>
                <div className="spec-card">
                  <span className="spec-head">INSTALLATION</span>
                  <b>Direct APK</b>
                  <small>Sideload ready</small>
                </div>
                <div className="spec-card">
                  <span className="spec-head">SECURITY</span>
                  <b>100% Verified</b>
                  <small>Zero malware / signed</small>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="download-actions-row">
                <a
                  className="button button-gold download-btn-primary"
                  href={APK_DOWNLOAD_URL}
                  download="dinari-v1.0.5.apk"
                >
                  <Download />
                  <div className="download-btn-text">
                    <span>Download Android APK</span>
                    <small>Version v1.0.5 · Instant Install</small>
                  </div>
                </a>

                <a className="button download-btn-secondary" href="#produit">
                  <Globe />
                  <span>Open Web App</span>
                </a>
              </div>

              {/* Safety reassurance note */}
              <div className="download-security-pill">
                <ShieldCheck />
                <span>Official signed Dinari DZ package · Over-the-air updates</span>
              </div>
            </div>

            {/* Right Column: QR Scanner Station (Desktop Only) */}
            <div className="download-qr-col desktop-only">
              <div className="qr-station-box">
                <div className="qr-station-head">
                  <div className="qr-station-title">
                    <Smartphone />
                    <b>CAMERA SCAN</b>
                  </div>
                  <span className="qr-station-badge">Direct APK Link</span>
                </div>

                <div className="qr-visual-container">
                  <div className="qr-corner-bracket corner-tl" />
                  <div className="qr-corner-bracket corner-tr" />
                  <div className="qr-corner-bracket corner-bl" />
                  <div className="qr-corner-bracket corner-br" />
                  
                  {/* Laser scan beam animation */}
                  <div className="qr-scan-beam" />

                  {/* QR Code with Dinari Center Emblem */}
                  <div className="qr-white-card">
                    <QrCode className="qr-actual-svg" />
                    <div className="qr-center-emblem">
                      <img src="/images/dinari-logo.png" alt="" />
                    </div>
                  </div>
                </div>

                <div className="qr-station-foot">
                  <b>Point your smartphone camera</b>
                  <p>Or scan with Google Lens for an immediate direct download.</p>
                  <div className="qr-devices-tag">
                    Compatible Samsung, Xiaomi, Realme, Oppo, Huawei &amp; Honor
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Perks Row: 3 Mobile Superpower Cards */}
          <div className="download-perks-strip">
            <div className="download-perk-item">
              <div className="perk-icon-box"><Bell /></div>
              <div>
                <b>Real-Time Push Alerts</b>
                <p>Instant notifications upon escrow lock, carrier scans, and delivery handoff.</p>
              </div>
            </div>

            <div className="download-perk-item">
              <div className="perk-icon-box"><ShieldCheck /></div>
              <div>
                <b>Bilateral OTP &amp; QR Verification</b>
                <p>Couriers cannot complete delivery without your one-time code: inspection is guaranteed.</p>
              </div>
            </div>

            <div className="download-perk-item">
              <div className="perk-icon-box"><Wallet /></div>
              <div>
                <b>DZD Wallet &amp; CIB Cards</b>
                <p>Top up via Edahabia or CIB, and disburse to any Algerian bank account.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="section faq-section-v2" id="faq">
      <div className="faq-ambient-glow" />
      <div className="container">
        <div className="faq-layout-v2">
          {/* Left Column: Title & Direct Contact Hub */}
          <div className="faq-left-col">
            <div className="kicker kicker-teal">
              <span className="pulse-dot-teal" /> KNOWLEDGE BASE &amp; SUPPORT
            </div>

            <h2 className="faq-title">
              Essential<br />
              <span className="faq-gradient-text">answers.</span>
            </h2>

            <p className="faq-subtitle">
              Clear, straightforward answers about our escrow mechanisms, legal compliance, and developer integration.
            </p>

            {/* Direct Assistance Card */}
            <div className="faq-support-card">
              <div className="support-card-head">
                <div className="support-icon-avatar">
                  <Headphones />
                </div>
                <div>
                  <span className="support-badge-status">
                    <span className="support-ping-dot" /> ACTIVE TEAM IN ALGIERS
                  </span>
                  <b>Need direct assistance?</b>
                </div>
              </div>

              <p className="support-card-desc">
                Our technical and customer success specialists reply within 2 hours.
              </p>

              <div className="support-card-links">
                <a className="support-email-pill" href="mailto:contact@dinari.com">
                  <Mail />
                  <span>contact@dinari.com</span>
                </a>
                <span className="support-hours-tag">Support 7d/7 · 9am - 7pm</span>
              </div>

              <div className="support-card-cta">
                <a className="button button-gold support-action-btn" href="mailto:contact@dinari.com">
                  <span>Contact Support</span>
                  <ArrowUpRight />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Category Tabs & Accordion Cards */}
          <div className="faq-right-col">
            {/* Category Filter Pills */}
            <div className="faq-filter-bar">
              <button
                type="button"
                className={`faq-filter-btn ${faqCategory === 'all' ? 'active' : ''}`}
                onClick={() => setFaqCategory('all')}
              >
                <span>All Questions</span>
                <small>8</small>
              </button>
              <button
                type="button"
                className={`faq-filter-btn ${faqCategory === 'escrow' ? 'active' : ''}`}
                onClick={() => setFaqCategory('escrow')}
              >
                <span>Escrow &amp; Consumers</span>
                <small>4</small>
              </button>
              <button
                type="button"
                className={`faq-filter-btn ${faqCategory === 'engine' ? 'active' : ''}`}
                onClick={() => setFaqCategory('engine')}
              >
                <span>Engine &amp; Developers</span>
                <small>4</small>
              </button>
            </div>

            {/* Accordion Cards List */}
            <div className="faq-accordion-list">
              {filteredFaqs.map((item) => {
                const isOpen = openFaq === item.id
                return (
                  <div className={`faq-card-v2 ${isOpen ? 'open' : ''}`} key={item.id}>
                    <button
                      type="button"
                      className="faq-card-trigger"
                      onClick={() => setOpenFaq(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                    >
                      <div className="faq-trigger-left">
                        <span className="faq-item-num">0{item.id}</span>
                        <div className="faq-trigger-text">
                          <span className="faq-tag-pill">{item.tag}</span>
                          <h3>{item.q}</h3>
                        </div>
                      </div>
                      <div className="faq-chevron-box" aria-hidden="true">
                        <ChevronDown />
                      </div>
                    </button>

                    {isOpen && (
                      <div className="faq-card-content">
                        <p>{item.a}</p>
                        <div className="faq-card-badges">
                          {item.badges.map((b) => (
                            <span className="faq-micro-chip" key={b}>
                              <CheckCircle2 />
                              <span>{b}</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* =========================================================================
        Final CTA Section - 2 Clear Pathways (App vs Engine)
        ========================================================================= */}
    <section className="final-cta-v2" id="rejoindre">
      <div className="final-cta-glow-bg" />
      <div className="final-cta-grid-pattern" />

      <div className="container final-cta-container">
        <div className="final-cta-badge">
          <ShieldCheck className="final-cta-badge-icon" />
          <span>TRANSACTION SECURITY FOR ALGERIA</span>
        </div>

        <h2 className="final-cta-title">
          A modern foundation for <br />
          <em>digital commerce trust.</em>
        </h2>

        <p className="final-cta-lead">
          Whether you are an individual buying online, a merchant securing receivables, or a marketplace building custom workflows: Dinari protects every transaction.
        </p>

        {/* 2 Main Pathways: App vs Engine */}
        <div className="final-cta-actions" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', maxWidth: '780px', margin: '0 auto 40px' }}>
          <a className="final-btn final-btn-gold" href="#download">
            <div className="final-btn-icon-wrap">
              <Smartphone className="final-btn-icon" />
            </div>
            <div className="final-btn-text">
              <strong>Discover the App</strong>
              <small>For buyers &amp; merchants</small>
            </div>
            <ArrowRight className="final-btn-arrow" />
          </a>

          <a className="final-btn final-btn-glass" href="/engine">
            <div className="final-btn-icon-wrap">
              <Code2 className="final-btn-icon" />
            </div>
            <div className="final-btn-text">
              <strong>Explore Dinari Engine</strong>
              <small>For platforms &amp; marketplaces</small>
            </div>
            <ArrowUpRight className="final-btn-arrow" />
          </a>
        </div>
      </div>
    </section>

    {/* =========================================================================
        Institutional Footer - Multi-Column FinTech Structure
        ========================================================================= */}
    <footer className="footer-v2" id="footer">
      <div className="container footer-v2-container">
        {/* Top Status & Fast Contact Bar */}
        <div className="footer-v2-status-bar">
          <div className="footer-quick-email">
            <Mail className="footer-quick-email-icon" />
            <span>Direct support:</span>
            <a href="mailto:contact@dinari.com" className="footer-email-link">contact@dinari.com</a>
          </div>
        </div>

        {/* 4 Multi-Column Grid */}
        <div className="footer-v2-grid">
          {/* Column 1: Identity & Algérie HQ */}
          <div className="footer-col footer-col-brand">
            <Brand />
            <p className="footer-brand-mission">
              The trust and transaction-protection platform for digital commerce in Algeria. Protecting buyers and guaranteeing merchant settlement.
            </p>
            <div className="footer-contact-box">
              <div className="footer-contact-row">
                <MapPin className="footer-contact-icon" />
                <span>Algiers, Algeria</span>
              </div>
              <div className="footer-contact-row">
                <Mail className="footer-contact-icon" />
                <a href="mailto:contact@dinari.com">contact@dinari.com</a>
              </div>
              <div className="footer-contact-row">
                <Activity className="footer-contact-icon" />
                <span>Customer Support & Mediation</span>
              </div>
            </div>
          </div>

          {/* Column 2: Écosystème & Produit */}
          <div className={`footer-col ${footerGroupMobile === 'eco' ? 'is-open' : ''}`}>
            <h4 
              className="footer-col-title footer-mobile-toggle" 
              onClick={() => setFooterGroupMobile(footerGroupMobile === 'eco' ? null : 'eco')}
            >
              <span>Ecosystem &amp; Products</span>
              <ChevronDown className="footer-toggle-chevron mobile-only" />
            </h4>
            <ul className={`footer-link-list ${footerGroupMobile === 'eco' ? 'is-expanded' : ''}`}>
              <li>
                <a href="#download">
                  <span>Dinari Mobile App</span>
                  <span className="footer-tag-hot">v1.0.5</span>
                </a>
              </li>
              <li>
                <a href="/engine">
                  <span>Dinari Engine (B2B)</span>
                  <ArrowUpRight className="footer-sub-arrow" />
                </a>
              </li>
              <li>
                <a href="#fonctionnement">How It Works</a>
              </li>
              <li>
                <a href="#avantages">Buyer &amp; Seller Protection</a>
              </li>
              <li>
                <a href="#cycle">Transaction Lifecycle</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Sécurité & Confiance */}
          <div className={`footer-col ${footerGroupMobile === 'sec' ? 'is-open' : ''}`}>
            <h4 
              className="footer-col-title footer-mobile-toggle" 
              onClick={() => setFooterGroupMobile(footerGroupMobile === 'sec' ? null : 'sec')}
            >
              <span>Security &amp; Trust</span>
              <ChevronDown className="footer-toggle-chevron mobile-only" />
            </h4>
            <ul className={`footer-link-list ${footerGroupMobile === 'sec' ? 'is-expanded' : ''}`}>
              <li>
                <a href="#securite">
                  <ShieldCheck className="footer-mini-icon" />
                  <span>Escrow Mechanism</span>
                </a>
              </li>
              <li>
                <a href="#securite">
                  <Lock className="footer-mini-icon" />
                  <span>Transaction Security</span>
                </a>
              </li>
              <li>
                <a href="#securite">
                  <BadgeCheck className="footer-mini-icon" />
                  <span>Delivery Tracking</span>
                </a>
              </li>
              <li>
                <a href="#faq">
                  <Scale className="footer-mini-icon" />
                  <span>Dispute Resolution</span>
                </a>
              </li>
              <li>
                <a href="#securite">Data Privacy</a>
              </li>
            </ul>
          </div>

          {/* Column 4: Développeurs & Assistance */}
          <div className={`footer-col ${footerGroupMobile === 'dev' ? 'is-open' : ''}`}>
            <h4 
              className="footer-col-title footer-mobile-toggle" 
              onClick={() => setFooterGroupMobile(footerGroupMobile === 'dev' ? null : 'dev')}
            >
              <span>Developers &amp; Support</span>
              <ChevronDown className="footer-toggle-chevron mobile-only" />
            </h4>
            <ul className={`footer-link-list ${footerGroupMobile === 'dev' ? 'is-expanded' : ''}`}>
              <li>
                <a href="/engine#api">
                  <Terminal className="footer-mini-icon" />
                  <span>API Documentation</span>
                </a>
              </li>
              <li>
                <a href="/engine#sandbox">
                  <Code2 className="footer-mini-icon" />
                  <span>Sandbox Environment</span>
                </a>
              </li>
              <li>
                <a href="#faq">Frequently Asked Questions (FAQ)</a>
              </li>
              <li>
                <a href="mailto:contact@dinari.com">
                  <Mail className="footer-mini-icon" />
                  <span>Technical &amp; B2B Support</span>
                </a>
              </li>
              <li>
                <a href="mailto:contact@dinari.com">
                  <span>Talk with our team</span>
                  <ExternalLink className="footer-sub-arrow" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright, Legal & Back to Top */}
        <div className="footer-v2-bottom">
          <div className="footer-bottom-copy">
            © 2026 Dinari. All rights reserved. Trusted transaction infrastructure in Algeria.
          </div>

          <div className="footer-bottom-links">
            <a href="#footer">Terms of Service</a>
            <span className="footer-sep">•</span>
            <a href="#footer">Privacy Policy</a>
            <span className="footer-sep">•</span>
            <a href="#footer">Arbitration Charter</a>
            <span className="footer-sep">•</span>
            <a href="mailto:contact@dinari.com">contact@dinari.com</a>
          </div>

          <a href="#top" className="footer-back-to-top" aria-label="Remonter en haut de la page">
            <span>Back to top</span>
            <ArrowUp className="footer-top-icon" />
          </a>
        </div>
      </div>
    </footer>
  </main>
}
