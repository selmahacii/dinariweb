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
          <a href="#how" onClick={() => setMenuOpen(false)}>How it works</a>
          <a href="#app" onClick={() => setMenuOpen(false)}>App</a>
          <a href="#faq" onClick={() => setMenuOpen(false)}>FAQ</a>
          <a className="mobile-cta" href="#download" onClick={() => setMenuOpen(false)}>Download</a>
        </div>
        <div className="nav-actions">
          <a className="button button-gold nav-cta" href="#download">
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
          <div className="simple-hero-badge">
            <span>🇩🇿 Trusted Escrow in Algeria</span>
          </div>
          <h1>
            Buy without worry.<br />
            Sell with certainty.
          </h1>
          <p className="hero-lead-text">
            Dinari holds payment safely in escrow. Sellers ship knowing the money is reserved, and buyers only release funds after inspecting their delivery.
          </p>
          <div className="hero-buttons">
            <a className="button button-gold hero-btn-main" href="#download">
              <span>Download App</span> <Download className="w-4 h-4 ml-1" />
            </a>
            <a className="button button-outline hero-btn-sub" href="#how">
              <span>See How It Works</span> <ArrowRight className="w-4 h-4 ml-1" />
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <PhoneMockup />
        </div>
      </div>
    </section>

    <section className="ultra-clean-how" id="how">
      <div className="container">
        <div className="clean-section-header">
          <span className="clean-sub">HOW IT WORKS</span>
          <h2>Simple, safe commerce in 3 steps.</h2>
          <p>Both buyer and seller are protected from start to finish.</p>
        </div>

        <div className="clean-steps-row">
          <div className="clean-step-box">
            <div className="clean-step-tag">1</div>
            <h3>Payment is secured</h3>
            <p>The buyer orders and pays via CIB, Edahabia, or balance. Dinari holds the funds in safe custody.</p>
          </div>

          <div className="clean-step-arrow">→</div>

          <div className="clean-step-box">
            <div className="clean-step-tag">2</div>
            <h3>Seller ships with peace of mind</h3>
            <p>The seller sees the payment is guaranteed and dispatches the parcel with synchronized tracking.</p>
          </div>

          <div className="clean-step-arrow">→</div>

          <div className="clean-step-box">
            <div className="clean-step-tag">3</div>
            <h3>Inspect &amp; release</h3>
            <p>The buyer checks the package upon arrival and validates satisfaction. The seller receives the money instantly.</p>
          </div>
        </div>
      </div>
    </section>

    <section className="ultra-clean-benefits" id="app">
      <div className="container">
        <div className="benefits-two-col">
          <div className="benefit-col buyer-col">
            <div className="benefit-pill">FOR BUYERS</div>
            <h3>Never worry about scams again</h3>
            <ul className="benefit-list">
              <li>✓ Money is never sent to the seller in advance</li>
              <li>✓ You inspect the parcel physically before validating</li>
              <li>✓ Instant refund if the wrong item or empty box arrives</li>
            </ul>
          </div>

          <div className="benefit-col seller-col">
            <div className="benefit-pill seller-pill">FOR SELLERS</div>
            <h3>Zero fake orders or unpaid deliveries</h3>
            <ul className="benefit-list">
              <li>✓ Funds are reserved before you spend a dinar on shipping</li>
              <li>✓ Say goodbye to buyers refusing delivery at the door</li>
              <li>✓ Fast, direct payout credited to your balance or bank</li>
            </ul>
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
