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
    tag: 'DZD Management',
    title: 'Digital Wallet in Dinars (DZD)',
    desc: 'A digital wallet to manage balances, pay for purchases, and receive settlements transparently.',
    badge: 'Instant DZD Balance',
    accent: 'teal',
  },
  {
    icon: Activity,
    tag: 'Traceability',
    title: 'Transparent Milestone Tracking',
    desc: 'Every status is synchronized in real time with the logistics carrier, from initial dispatch scan to final inspection.',
    badge: 'Synchronized Statuses',
    accent: 'teal',
  },
  {
    icon: BadgeCheck,
    tag: 'Deterministic',
    title: 'Predefined Settlement Rules',
    desc: 'Disbursement terms and inspection windows are agreed upfront, eliminating unexpected delays.',
    badge: 'Deterministic Terms',
    accent: 'gold',
  },
  {
    icon: Scale,
    tag: 'Resolution',
    title: 'Dispute & Exception Management',
    desc: 'In case of damaged goods or logistics issues, our mediation team resolves claims objectively.',
    badge: 'Dedicated Mediation',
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
    carrier: 'Shipping Waybill Issued',
    guarantee: 'Dinari Bilateral Guarantee',
    points: [
      'Amount locked until delivery inspection',
      'Seller notified that payout is secured',
      'Buyer guaranteed against unfulfilled orders',
    ],
  },
  {
    num: '04',
    title: 'Shipment in Transit',
    status: 'IN TRANSIT',
    badge: 'Parcel in Transit',
    desc: 'The seller fulfills and hands over the parcel to the logistics carrier with synchronized tracking.',
    amount: '25 000 DZD',
    escrow: 'Active Escrow (In Transit)',
    carrier: 'Carrier · In Transit',
    guarantee: 'Transparent Tracking',
    points: [
      'Carrier pickup with tracking number assigned',
      'Real-time status updates accessible to both parties',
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
    badge: 'Transaction Completed',
    desc: 'Upon verified delivery validation, escrowed funds are instantly released and credited to the seller balance.',
    amount: '25 000 DZD',
    escrow: 'Released & Disbursed',
    carrier: 'Delivery Completed',
    guarantee: 'Settlement Completed',
    points: [
      'Instant credit to merchant balance',
      'Digital receipt summary delivered to both parties',
      'Final closure of the transaction',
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
    tag: 'HOW IT WORKS',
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
    tag: 'DISPUTES & CLAIMS',
    q: 'Que se passe-t-il si le produit reçu n’est pas conforme ?',
    a: 'If the delivered product is defective or does not match the order, the buyer raises a dispute. Funds remain safely frozen in escrow while Dinari mediation team resolves the claim fairly.',
    badges: ['Protected Funds', 'Procédure équitable', 'Assistance dédiée'],
  },
  {
    id: 5,
    category: 'engine',
    tag: 'B2B INFRASTRUCTURE',
    q: 'What is the difference between Dinari App and Dinari Engine?',
    a: 'Dinari App is the mobile application for individuals and merchants to manage funds, make purchases, and track orders. Dinari Engine is the B2B developer infrastructure (REST API & Webhooks) allowing marketplaces and platforms to orchestrate programmable escrow within their own applications.',
    badges: ['App for Consumers', 'Engine for Platforms', 'Unified Infrastructure'],
  },
  {
    id: 6,
    category: 'engine',
    tag: 'INTEGRATION',
    q: 'Does Dinari Engine replace existing payment gateways?',
    a: 'No. Dinari Engine does not replace your acquirers or bank rails. It sits as a trust and conditional settlement orchestration layer on top of CIB/Edahabia payments to manage escrow logic, milestones, and split payouts.',
    badges: ['Overlay Layer', 'Conditional Logic', 'Programmable APIs'],
  },
  {
    id: 7,
    category: 'escrow',
    tag: 'MOBILE APP',
    q: 'How do I get started with Dinari App?',
    a: 'Download the app, create your verified account, top up your DZD balance via CIB/Edahabia, and initiate protected purchases or P2P transfers in seconds.',
    badges: ['Android App', 'Live Tracking', 'DZD Balance'],
  },
  {
    id: 8,
    category: 'engine',
    tag: 'DEVELOPERS',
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
          <a href="#produit" onClick={() => setMenuOpen(false)}>Escrow Flow</a>
          <a href="#fonctionnement" onClick={() => setMenuOpen(false)}>How It Works</a>
          <a href="#engine" onClick={() => setMenuOpen(false)}>Ecosystem</a>
          <a href="#securite" onClick={() => setMenuOpen(false)}>Security</a>
          <a href="#faq" onClick={() => setMenuOpen(false)}>FAQ</a>
          <a className="mobile-cta" href="#download" onClick={() => setMenuOpen(false)}>Download App</a>
        </div>
        <div className="nav-actions">
          <a className="nav-engine-link" href="/engine">
            <span className="nav-engine-badge">API</span>
            <span>Dinari Engine</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <a className="button button-gold nav-cta" href="#download">
            <Download className="w-3.5 h-3.5" />
            <span>Download App</span>
          </a>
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
          <div className="outly-kicker">
            <span className="outly-kicker-dot" />
            <span>YOU INSPECT, WE RELEASE · ESCROW FOR ALGERIA</span>
          </div>
          <h1>
            Buy without doubt.<br />
            Sell with certainty.<br />
            <em>Escrow built for trust.</em>
          </h1>
          <p className="hero-lead-text">
            Dinari holds buyer funds in neutral custody until the parcel is physically delivered and inspected. No fake deliveries, no unpaid parcels.
          </p>
          <div className="hero-buttons">
            <a className="button button-gold hero-btn-main" href="#produit">
              <span>Explore How It Works</span> <ArrowRight />
            </a>
            <a className="button button-navy hero-btn-sub" href="#download">
              <span>Download App</span> <Download />
            </a>
          </div>
          <div className="outly-trust-chips">
            <span className="outly-chip">✓ Zero advance payment risk</span>
            <span className="outly-chip">✓ Secret delivery PIN verification</span>
            <span className="outly-chip">✓ 100% CIB &amp; Edahabia support</span>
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

    <section className="outly-bento-section" id="fonctionnement">
      <div className="container">
        <div className="section-head centered" style={{ marginBottom: '48px' }}>
          <div className="outly-pill-badge">
            <ShieldCheck className="w-3.5 h-3.5 text-teal" />
            <span>DESIGNED FOR COMPLETE PEACE OF MIND</span>
          </div>
          <h2>
            You inspect the product.<br />
            <span className="text-teal">Dinari protects the payment.</span>
          </h2>
          <p className="max-w-xl mx-auto text-muted">
            A human-centered protection framework. Both parties stay in complete control at every milestone of the transaction.
          </p>
        </div>

        {/* Bento Grid Layout (Outly style) */}
        <div className="outly-bento-grid">
          {/* Card 1: Main Feature Box (Hero Bento) */}
          <div className="bento-card bento-hero">
            <div className="bento-badge">CORE MECHANISM</div>
            <h3>Conditional Escrow Hold</h3>
            <p>
              When a buyer orders, funds are deposited into an isolated fiduciary account. The seller receives instant proof that payment is guaranteed, while the buyer knows money never reaches the merchant until goods are verified.
            </p>
            <div className="bento-visual-preview">
              <div className="preview-status-bar">
                <span className="preview-dot" />
                <span>ACTIVE CUSTODY ESCROW</span>
                <strong>25,000 DZD</strong>
              </div>
              <div className="preview-flow-steps">
                <div className="p-step done"><span>1</span> Payment Locked</div>
                <div className="p-step active"><span>2</span> In Transit</div>
                <div className="p-step"><span>3</span> Delivered</div>
                <div className="p-step"><span>4</span> Disbursed</div>
              </div>
            </div>
          </div>

          {/* Card 2: Handshake Protection */}
          <div className="bento-card bento-small">
            <div className="bento-badge green">DELIVERY VERIFICATION</div>
            <h3>Secret PIN Release</h3>
            <p>
              Couriers cannot mark an order delivered on their own. The buyer provides a one-time confidential OTP code only after checking product satisfaction.
            </p>
            <div className="bento-otp-chip">
              <span className="otp-label">Secret Inspection PIN</span>
              <strong className="otp-value">307 · 652</strong>
            </div>
          </div>

          {/* Card 3: Seller Security */}
          <div className="bento-card bento-small">
            <div className="bento-badge gold">MERCHANT ASSURANCE</div>
            <h3>Zero Refused Payouts</h3>
            <p>
              Stop wasting cash on returned parcels and fake orders. Ship packages knowing that settlement funds are already locked and guaranteed before dispatch.
            </p>
            <div className="bento-check-row">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>100% Guaranteed Disbursement</span>
            </div>
          </div>

          {/* Card 4: Balanced Mediation */}
          <div className="bento-card bento-wide">
            <div className="bento-badge purple">HUMAN ARBITRATION</div>
            <div className="bento-split-content">
              <div>
                <h3>Fair Dispute Resolution</h3>
                <p>
                  Damaged package or wrong item? Report an issue within the inspection window. Our dedicated mediation team in Algiers resolves claims transparently with carrier proof.
                </p>
              </div>
              <div className="bento-support-pill">
                <Headphones className="w-5 h-5 text-teal" />
                <div>
                  <strong>Dedicated Mediation Desk</strong>
                  <small>Algiers, Algeria · Real humans</small>
                </div>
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
                <strong>Parcel Arriving Today</strong>
                <small>Inspect before release</small>
              </div>
            </div>

            {/* Floating Transfer P2P Chip (Middle Left) */}
            <div className="app-floating-badge badge-p2p">
              <CheckCircle2 className="badge-check-icon" />
              <div>
                <small>Buyer Payment Locked</small>
                <strong>+14,500 DZD (Reserved)</strong>
              </div>
            </div>

            {/* Floating Escrow Status Chip (Bottom Right) */}
            <div className="app-floating-badge badge-balance">
              <ShieldCheck className="badge-shield-icon" />
              <div>
                <small>Available Balance</small>
                <strong>51,600 DZD (Protected)</strong>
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

    <section className="engine-showcase-section" id="engine">
      <div className="container">
        {/* Section Header */}
        <div className="engine-showcase-head">
          <div className="engine-pill-tag">
            <span className="engine-pill-dot" />
            <span>ONE ECOSYSTEM · TWO SYNCHRONIZED PATHWAYS</span>
          </div>
          <h2>
            Dinari for Everyone.<br />
            <em>Engine for Developers.</em>
          </h2>
          <p>
            Whether you are buying and selling online with a protected mobile wallet, or embedding programmable escrows inside your e-commerce platform via APIs — Dinari unifies both on one real-time ledger.
          </p>
        </div>

        {/* 2 Clear, Balanced Ecosystem Cards */}
        <div className="engine-dual-grid">
          {/* Card 1: Consumer & Merchant Experience */}
          <div className="engine-path-card consumer-card">
            <div className="path-card-ambient" />
            <div className="path-card-top">
              <div className="path-icon-avatar teal">
                <Smartphone className="w-6 h-6" />
              </div>
              <div className="path-badge-group">
                <span className="path-badge teal">01 · CONSUMER WALLET</span>
                <span className="path-subtag">FOR BUYERS &amp; MERCHANTS</span>
              </div>
            </div>

            <h3 className="path-title">Dinari Mobile App</h3>
            <p className="path-lead">
              The intuitive consumer wallet for everyday protected commerce in Algeria. Buy with peace of mind and sell with guaranteed payouts.
            </p>

            <div className="path-feature-stack">
              <div className="path-feature-item">
                <div className="path-check-icon teal"><CheckCircle2 className="w-4 h-4" /></div>
                <div>
                  <strong>Protected Escrow Hold</strong>
                  <span>Your funds are locked safely until you inspect the parcel upon delivery.</span>
                </div>
              </div>

              <div className="path-feature-item">
                <div className="path-check-icon teal"><CheckCircle2 className="w-4 h-4" /></div>
                <div>
                  <strong>Secret OTP / PIN Handover</strong>
                  <span>The carrier receives release approval only when you give your secret delivery code.</span>
                </div>
              </div>

              <div className="path-feature-item">
                <div className="path-check-icon teal"><CheckCircle2 className="w-4 h-4" /></div>
                <div>
                  <strong>Instant DZD Top-Up &amp; Balance</strong>
                  <span>Seamless recharge using CIB or Edahabia cards with instant transaction receipts.</span>
                </div>
              </div>
            </div>

            <div className="path-action-row">
              <a className="button path-btn-primary teal" href="#download">
                <Download className="w-4 h-4" />
                <span>Get Dinari App</span>
              </a>
              <span className="path-hint">iOS &amp; Android v1.0.5</span>
            </div>
          </div>

          {/* Central Synchronized Ledger Node */}
          <div className="engine-central-bridge">
            <div className="bridge-vertical-line" />
            <div className="bridge-pill">
              <span className="bridge-pulse" />
              <div className="bridge-text">
                <strong>UNIFIED REAL-TIME LEDGER</strong>
                <small>Synchronized state &amp; audit trail</small>
              </div>
            </div>
            <div className="bridge-vertical-line" />
          </div>

          {/* Card 2: B2B Enterprise & Developers */}
          <div className="engine-path-card b2b-card">
            <div className="path-card-ambient" />
            <div className="path-card-top">
              <div className="path-icon-avatar navy">
                <Code2 className="w-6 h-6" />
              </div>
              <div className="path-badge-group">
                <span className="path-badge navy">02 · B2B INFRASTRUCTURE</span>
                <span className="path-subtag">FOR MARKETPLACES &amp; APIS</span>
              </div>
            </div>

            <h3 className="path-title">Dinari Engine (API)</h3>
            <p className="path-lead">
              The programmable escrow and payout kernel. Integrate programmatic fund locks, automated commission splits, and carrier webhooks into your stack.
            </p>

            <div className="path-feature-stack">
              <div className="path-feature-item">
                <div className="path-check-icon navy"><CheckCircle2 className="w-4 h-4" /></div>
                <div>
                  <strong>Programmatic Escrow APIs</strong>
                  <span>Lock and release funds triggered directly by logistics events and merchant webhooks.</span>
                </div>
              </div>

              <div className="path-feature-item">
                <div className="path-check-icon navy"><CheckCircle2 className="w-4 h-4" /></div>
                <div>
                  <strong>Automated Split Settlement</strong>
                  <span>Retain marketplace commissions automatically while disbursing net amounts to vendors.</span>
                </div>
              </div>

              <div className="path-feature-item">
                <div className="path-check-icon navy"><CheckCircle2 className="w-4 h-4" /></div>
                <div>
                  <strong>Licensed Banking &amp; Custody Rails</strong>
                  <span>Dedicated fiduciary custody accounts and automated reconciliation with SATIM networks.</span>
                </div>
              </div>
            </div>

            <div className="path-action-row">
              <a className="button path-btn-primary navy" href="/engine">
                <span>Explore Engine Docs</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a className="path-btn-secondary" href="/engine#sandbox">
                <span>Try Sandbox DZD</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Compact 3-Step Lifecycle Banner */}
        <div className="engine-lifecycle-bar">
          <div className="lifecycle-step-item">
            <span className="lifecycle-num">01</span>
            <div className="lifecycle-content">
              <strong>Order &amp; Hold</strong>
              <span>Buyer funds locked in escrow</span>
            </div>
          </div>
          <div className="lifecycle-divider"><ArrowRight className="w-4 h-4" /></div>
          <div className="lifecycle-step-item">
            <span className="lifecycle-num">02</span>
            <div className="lifecycle-content">
              <strong>Dispatch &amp; Track</strong>
              <span>Carrier moves parcel with live telemetry</span>
            </div>
          </div>
          <div className="lifecycle-divider"><ArrowRight className="w-4 h-4" /></div>
          <div className="lifecycle-step-item">
            <span className="lifecycle-num">03</span>
            <div className="lifecycle-content">
              <strong>Inspect &amp; Settle</strong>
              <span>Secret OTP entered $\rightarrow$ seller paid instantly</span>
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
    {/* =========================================================================
        Final CTA Section - Unified Minimalist Closing Pathway
        Palette: #012456, #008080, #0fdce2, #f2f2f2
        ========================================================================= */}
    <section className="closing-cta-section" id="rejoindre">
      <div className="container">
        <div className="closing-cta-card">
          <div className="closing-cta-badge">
            <span className="closing-badge-dot" />
            <span>TRANSACTION SECURITY FOR ALGERIA</span>
          </div>

          <h2 className="closing-cta-title">
            A modern foundation for<br />
            <em>digital commerce trust.</em>
          </h2>

          <p className="closing-cta-desc">
            Whether you are an individual buying online, a merchant securing receivables, or a marketplace building custom workflows: Dinari protects every transaction.
          </p>

          <div className="closing-pathways-grid">
            <a className="closing-pathway-card app-path" href="#download">
              <div className="closing-path-icon teal">
                <Smartphone className="w-5 h-5" />
              </div>
              <div className="closing-path-body">
                <strong>Discover the App</strong>
                <span>For buyers &amp; local merchants</span>
              </div>
              <ArrowRight className="closing-path-arrow" />
            </a>

            <a className="closing-pathway-card engine-path" href="/engine">
              <div className="closing-path-icon cyan">
                <Code2 className="w-5 h-5" />
              </div>
              <div className="closing-path-body">
                <strong>Explore Dinari Engine</strong>
                <span>For platforms, marketplaces &amp; APIs</span>
              </div>
              <ArrowUpRight className="closing-path-arrow" />
            </a>
          </div>

          <div className="closing-direct-support">
            <span className="closing-support-dot" />
            <span>Direct engineering &amp; institutional support:</span>
            <a href="mailto:contact@dinari.com">contact@dinari.com</a>
          </div>
        </div>
      </div>
    </section>

    {/* =========================================================================
        Minimalist FinTech Footer
        ========================================================================= */}
    <footer className="site-footer" id="footer">
      <div className="container">
        <div className="footer-main-row">
          {/* Identity & Mission */}
          <div className="footer-brand-col">
            <Brand />
            <p className="footer-mission-text">
              The trust and transaction-protection platform for digital commerce in Algeria. Protecting buyers and guaranteeing merchant settlement.
            </p>
            <div className="footer-hq-meta">
              <span>Algiers, Algeria</span>
              <span className="footer-meta-sep">•</span>
              <a href="mailto:contact@dinari.com">contact@dinari.com</a>
            </div>
          </div>

          {/* Clean 3-Column Navigation Grid */}
          <div className="footer-links-grid">
            <div className="footer-nav-col">
              <h4>Ecosystem</h4>
              <ul>
                <li><a href="#download">Dinari Mobile App <span className="footer-version-pill">v1.0.5</span></a></li>
                <li><a href="/engine">Dinari Engine (B2B)</a></li>
                <li><a href="#fonctionnement">How It Works</a></li>
                <li><a href="#produit">Escrow Workflow</a></li>
              </ul>
            </div>

            <div className="footer-nav-col">
              <h4>Security &amp; Trust</h4>
              <ul>
                <li><a href="#securite">Escrow Mechanism</a></li>
                <li><a href="#securite">Carrier Tracking</a></li>
                <li><a href="#faq">Dispute Resolution</a></li>
                <li><a href="#securite">Data Privacy</a></li>
              </ul>
            </div>

            <div className="footer-nav-col">
              <h4>Developers</h4>
              <ul>
                <li><a href="/engine#api">API Documentation</a></li>
                <li><a href="/engine#sandbox">Sandbox DZD</a></li>
                <li><a href="#faq">FAQ</a></li>
                <li><a href="mailto:contact@dinari.com">Partner Support</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright, Legal & Back to Top */}
        <div className="footer-sub-row">
          <p>© 2026 Dinari Technologies Inc. All rights reserved.</p>
          <div className="footer-legal-links">
            <a href="#footer">Terms</a>
            <span className="footer-sep">•</span>
            <a href="#footer">Privacy</a>
            <span className="footer-sep">•</span>
            <a href="#footer">Arbitration Charter</a>
          </div>
          <a href="#top" className="footer-top-btn" aria-label="Back to top">
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  </main>
}
