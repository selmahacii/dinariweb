'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  Wallet,
  CreditCard,
  ArrowRightLeft,
  QrCode,
  ShieldCheck,
  ShoppingBag,
  CheckCircle2,
  Lock,
  Headphones,
  Smartphone,
  ChevronDown,
  Menu,
  X,
  Download,
  Store,
  UserCheck,
  Building2,
  Mail,
  MapPin,
  Check,
  ArrowRight,
  Shield,
  FileText,
} from 'lucide-react'

const APK_PATH = '/downloads/dinari-v1.0.5.apk'

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [downloadModalOpen, setDownloadModalOpen] = useState(false)
  const [legalModalContent, setLegalModalContent] = useState<null | {
    title: string
    body: React.ReactNode
  }>(null)
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0)

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index)
  }

  return (
    <div className="min-h-screen bg-white text-[#1A1A1A] flex flex-col font-sans">
      {/* ===================================================================
          1. HEADER (Navigation)
      ==================================================================== */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 transition-all">
        <div className="site-container flex items-center justify-between h-20">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D7377] rounded-lg"
            aria-label="Dinari Accueil"
          >
            <div className="relative w-10 h-10 flex-shrink-0">
              <Image
                src="/images/dinari-logo.png"
                alt="Logo Dinari"
                fill
                sizes="40px"
                className="object-contain"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-extrabold tracking-tight text-[#1A365D]">
                Dinari
              </span>
              <span className="text-[10px] font-semibold text-[#0D7377] -mt-1 tracking-wider uppercase">
                Algérie
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav
            className="hidden md:flex items-center gap-8"
            aria-label="Navigation principale"
          >
            <a
              href="#services"
              className="text-sm font-medium text-gray-700 hover:text-[#0D7377] transition-colors"
            >
              Fonctionnalités
            </a>
            <a
              href="#securite"
              className="text-sm font-medium text-gray-700 hover:text-[#0D7377] transition-colors"
            >
              Sécurité & Confiance
            </a>
            <a
              href="#pour-qui"
              className="text-sm font-medium text-gray-700 hover:text-[#0D7377] transition-colors"
            >
              Pour qui ?
            </a>
            <a
              href="#vendeurs"
              className="text-sm font-medium text-gray-700 hover:text-[#0D7377] transition-colors"
            >
              Espace Vendeurs
            </a>
            <a
              href="#faq"
              className="text-sm font-medium text-gray-700 hover:text-[#0D7377] transition-colors"
            >
              FAQ
            </a>
          </nav>

          {/* Action Button */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => setDownloadModalOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0D7377] text-white text-sm font-semibold hover:bg-[#095053] active:scale-[0.98] transition-all shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D7377] focus-visible:ring-offset-2"
            >
              <Download className="w-4 h-4" />
              <span>Télécharger l'app</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D7377]"
            aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-b border-gray-200 bg-white px-4 pt-3 pb-6 shadow-lg animate-in slide-in-from-top duration-200">
            <nav className="flex flex-col gap-3" aria-label="Menu mobile">
              <a
                href="#services"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-lg text-base font-medium text-gray-800 hover:bg-gray-50"
              >
                Fonctionnalités
              </a>
              <a
                href="#securite"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-lg text-base font-medium text-gray-800 hover:bg-gray-50"
              >
                Sécurité & Confiance
              </a>
              <a
                href="#pour-qui"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-lg text-base font-medium text-gray-800 hover:bg-gray-50"
              >
                Pour qui ?
              </a>
              <a
                href="#vendeurs"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-lg text-base font-medium text-gray-800 hover:bg-gray-50"
              >
                Espace Vendeurs
              </a>
              <a
                href="#faq"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-lg text-base font-medium text-gray-800 hover:bg-gray-50"
              >
                FAQ
              </a>
              <div className="pt-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false)
                    setDownloadModalOpen(true)
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0D7377] text-white text-base font-semibold hover:bg-[#095053] transition-all"
                >
                  <Download className="w-5 h-5" />
                  <span>Télécharger l'app</span>
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* ===================================================================
          2. HERO SECTION (Première impression — Vendre en 5 secondes)
      ==================================================================== */}
      <section className="relative pt-12 pb-20 md:pt-16 md:pb-28 bg-gradient-to-b from-[#F4F9FF] via-white to-white overflow-hidden">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Column: Clear benefit copy */}
            <div className="lg:col-span-7 flex flex-col items-start text-left">
              {/* Informative pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EBF7F7] border border-[#0D7377]/25 text-[#0D7377] text-xs font-semibold mb-6">
                <ShieldCheck className="w-4 h-4 text-[#0D7377]" />
                <span>Portefeuille digital & Paiements sécurisés en Algérie</span>
              </div>

              {/* Concrete H1 Title */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[52px] font-extrabold text-[#1A365D] tracking-tight leading-[1.16] mb-6">
                Payez, envoyez et achetez en toute sécurité,{' '}
                <span className="text-[#0D7377]">partout en Algérie.</span>
              </h1>

              {/* Subtitle stating concrete uses */}
              <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-2xl mb-8">
                Dinari est votre portefeuille digital au quotidien : réglez vos
                achats par carte <strong>CIB</strong> ou <strong>Edahabia</strong>,
                transférez de l'argent instantanément et achetez sur la
                marketplace avec la garantie que votre argent n'est versé qu'après
                confirmation de votre commande.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-6">
                <button
                  onClick={() => setDownloadModalOpen(true)}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#FFD93D] text-[#001428] font-bold text-base hover:bg-[#FFD700] transition-all shadow-sm active:scale-[0.98]"
                >
                  <Download className="w-5 h-5 text-[#001428]" />
                  <span>Télécharger l'app</span>
                </button>
                <a
                  href="#services"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white border border-gray-200 text-[#1A365D] font-semibold text-base hover:bg-gray-50 transition-all shadow-sm"
                >
                  <span>Découvrir les services</span>
                  <ArrowRight className="w-4 h-4 text-gray-500" />
                </a>
              </div>

              {/* Direct APK Link & Store status */}
              <div className="flex flex-wrap items-center gap-y-2 gap-x-4 text-xs text-gray-500">
                <a
                  href={APK_PATH}
                  download
                  className="inline-flex items-center gap-1.5 font-medium text-[#0D7377] hover:underline"
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>Téléchargement direct APK Android (v1.0.5)</span>
                </a>
                <span className="hidden sm:inline text-gray-300">•</span>
                <span className="text-gray-500 font-normal">
                  Bientôt disponible sur Google Play et App Store
                </span>
              </div>
            </div>

            {/* Right Column: Phone Mockup with real app screenshot */}
            <div className="lg:col-span-5 flex justify-center relative">
              {/* Subtle background glow */}
              <div
                className="absolute inset-0 max-w-[340px] mx-auto rounded-full bg-teal-100/50 filter blur-3xl -z-10"
                aria-hidden="true"
              />

              <div className="relative">
                {/* Smartphone Frame */}
                <div className="mockup-frame">
                  <div className="mockup-notch">
                    <div className="mockup-speaker" />
                    <div className="mockup-camera" />
                  </div>
                  <div className="mockup-screen">
                    <Image
                      src="/images/dinarii.png"
                      alt="Interface réelle de l'application Dinari"
                      width={412}
                      height={896}
                      className="w-full h-full object-cover"
                      priority
                    />
                  </div>
                </div>

                {/* Factual floating badge 1 */}
                <div className="hidden sm:flex absolute -left-6 top-16 items-center gap-3 bg-white/95 backdrop-blur-sm border border-gray-100 px-4 py-3 rounded-2xl shadow-lg">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-[#14A085] flex-shrink-0">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-bold text-[#1A365D]">
                      CIB & Edahabia
                    </p>
                    <p className="text-[11px] text-gray-500">
                      Paiements 100% sécurisés
                    </p>
                  </div>
                </div>

                {/* Factual floating badge 2 */}
                <div className="hidden sm:flex absolute -right-6 bottom-16 items-center gap-3 bg-white/95 backdrop-blur-sm border border-gray-100 px-4 py-3 rounded-2xl shadow-lg">
                  <div className="w-9 h-9 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center text-[#0D7377] flex-shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-bold text-[#1A365D]">
                      Achat Protégé
                    </p>
                    <p className="text-[11px] text-gray-500">
                      Argent garanti jusqu'à livraison
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          3. BANDEAU DE CONFIANCE IMMÉDIATE (4 piliers factuels)
      ==================================================================== */}
      <section className="border-y border-gray-100 bg-[#F4F9FF]/60 py-8">
        <div className="site-container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Point 1 */}
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-white border border-[#E2EEFC] text-[#0D7377] flex items-center justify-center flex-shrink-0 shadow-xs">
                <CreditCard className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#1A365D] mb-1">
                  Cartes CIB & Edahabia
                </h4>
                <p className="text-xs text-gray-600 leading-normal">
                  Réglez directement avec votre carte bancaire ou postale en toute simplicité.
                </p>
              </div>
            </div>

            {/* Point 2 */}
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-white border border-[#E2EEFC] text-[#14A085] flex items-center justify-center flex-shrink-0 shadow-xs">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#1A365D] mb-1">
                  Séquestre à la livraison
                </h4>
                <p className="text-xs text-gray-600 leading-normal">
                  L'argent n'est versé au vendeur qu'après validation du colis.
                </p>
              </div>
            </div>

            {/* Point 3 */}
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-white border border-[#E2EEFC] text-[#0D7377] flex items-center justify-center flex-shrink-0 shadow-xs">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#1A365D] mb-1">
                  Données confidentielles
                </h4>
                <p className="text-xs text-gray-600 leading-normal">
                  Vos coordonnées bancaires ne sont jamais stockées sur nos serveurs.
                </p>
              </div>
            </div>

            {/* Point 4 */}
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-white border border-[#E2EEFC] text-[#14A085] flex items-center justify-center flex-shrink-0 shadow-xs">
                <ArrowRightLeft className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#1A365D] mb-1">
                  Transferts instantanés
                </h4>
                <p className="text-xs text-gray-600 leading-normal">
                  Envoyez et recevez des dinars en quelques secondes sans délai.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          4. LES SERVICES DINARI, UN PAR UN (Le cœur du site)
      ==================================================================== */}
      <section id="services" className="py-20 bg-white">
        <div className="site-container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold text-[#0D7377] uppercase tracking-wider">
              Fonctionnalités au quotidien
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1A365D] tracking-tight mt-2 mb-4">
              Tout ce que vous pouvez faire avec Dinari
            </h2>
            <p className="text-base text-gray-600 leading-relaxed">
              Une application unique conçue pour répondre aux besoins réels des
              consommateurs et commerçants en Algérie.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Service 1: Portefeuille digital */}
            <div className="flex flex-col justify-between p-7 rounded-2xl bg-[#F4F9FF] border border-[#E2EEFC] hover:border-[#0D7377]/40 transition-all">
              <div>
                <div className="w-12 h-12 rounded-xl bg-white border border-[#E2EEFC] flex items-center justify-center text-[#0D7377] mb-6 shadow-xs">
                  <Wallet className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-[#1A365D] mb-3">
                  Portefeuille digital
                </h3>
                <p className="text-sm font-semibold text-[#0D7377] mb-3">
                  "Votre argent, toujours avec vous. Rechargez, consultez votre solde et votre historique en un coup d'œil."
                </p>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Gardez une visibilité totale sur votre solde en Dinars (DZD).
                  Rechargez votre compte quand vous le souhaitez et suivez chaque
                  dépense ou encaissement en temps réel sur votre smartphone.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#E2EEFC]/80 flex items-center gap-2 text-xs font-semibold text-gray-700">
                <Check className="w-4 h-4 text-[#14A085]" />
                <span>Solde DZD consultable 24h/24</span>
              </div>
            </div>

            {/* Service 2: Paiement CIB / Edahabia */}
            <div className="flex flex-col justify-between p-7 rounded-2xl bg-[#F4F9FF] border border-[#E2EEFC] hover:border-[#0D7377]/40 transition-all">
              <div>
                <div className="w-12 h-12 rounded-xl bg-white border border-[#E2EEFC] flex items-center justify-center text-[#0D7377] mb-6 shadow-xs">
                  <CreditCard className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-[#1A365D] mb-3">
                  Paiement CIB / Edahabia
                </h3>
                <p className="text-sm font-semibold text-[#0D7377] mb-3">
                  "Payez vos achats en ligne directement avec votre carte, en toute sécurité — vos informations bancaires ne sont jamais stockées."
                </p>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Réglez en toute confiance avec votre carte bancaire CIB de
                  n'importe quelle banque algérienne ou votre carte postale Edahabia.
                  La transaction est traitée via une passerelle bancaire sécurisée.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#E2EEFC]/80 flex items-center gap-2 text-xs font-semibold text-gray-700">
                <Check className="w-4 h-4 text-[#14A085]" />
                <span>Compatible CIB & Edahabia</span>
              </div>
            </div>

            {/* Service 3: Transferts instantanés */}
            <div className="flex flex-col justify-between p-7 rounded-2xl bg-[#F4F9FF] border border-[#E2EEFC] hover:border-[#0D7377]/40 transition-all">
              <div>
                <div className="w-12 h-12 rounded-xl bg-white border border-[#E2EEFC] flex items-center justify-center text-[#0D7377] mb-6 shadow-xs">
                  <ArrowRightLeft className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-[#1A365D] mb-3">
                  Transferts instantanés
                </h3>
                <p className="text-sm font-semibold text-[#0D7377] mb-3">
                  "Envoyez de l'argent à un proche ou un vendeur en quelques secondes, par numéro ou par QR code."
                </p>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Besoin de dépanner un proche, partager l'addition ou régler un
                  service ? Entrez simplement son numéro de téléphone ou scannez
                  son compte : l'argent arrive immédiatement sur son compte Dinari.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#E2EEFC]/80 flex items-center gap-2 text-xs font-semibold text-gray-700">
                <Check className="w-4 h-4 text-[#14A085]" />
                <span>Instantané et sans délai d'attente</span>
              </div>
            </div>

            {/* Service 4: QR Code personnel et boutique */}
            <div className="flex flex-col justify-between p-7 rounded-2xl bg-[#F4F9FF] border border-[#E2EEFC] hover:border-[#0D7377]/40 transition-all">
              <div>
                <div className="w-12 h-12 rounded-xl bg-white border border-[#E2EEFC] flex items-center justify-center text-[#0D7377] mb-6 shadow-xs">
                  <QrCode className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-[#1A365D] mb-3">
                  QR Code personnel & boutique
                </h3>
                <p className="text-sm font-semibold text-[#0D7377] mb-3">
                  "Recevez un paiement instantanément en montrant simplement votre code."
                </p>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Chaque utilisateur et chaque commerçant dispose d'un QR code
                  dédié. Fini la monnaie manquante et les manipulations d'espèces :
                  un scan rapide confirme le paiement sur place en un instant.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#E2EEFC]/80 flex items-center gap-2 text-xs font-semibold text-gray-700">
                <Check className="w-4 h-4 text-[#14A085]" />
                <span>Paiement sans contact ni espèces</span>
              </div>
            </div>

            {/* Service 5: Achats protégés (marketplace) */}
            <div className="flex flex-col justify-between p-7 rounded-2xl bg-[#F4F9FF] border border-[#14A085]/30 hover:border-[#14A085] transition-all relative">
              <div className="absolute top-4 right-4">
                <span className="px-2.5 py-1 rounded-full bg-[#14A085]/15 text-[#14A085] text-[11px] font-bold">
                  Séquestre garanti
                </span>
              </div>
              <div>
                <div className="w-12 h-12 rounded-xl bg-white border border-[#E2EEFC] flex items-center justify-center text-[#14A085] mb-6 shadow-xs">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-[#1A365D] mb-3">
                  Achats protégés (Marketplace)
                </h3>
                <p className="text-sm font-semibold text-[#14A085] mb-3">
                  "Achetez en ligne l'esprit tranquille : votre argent n'est versé au vendeur qu'une fois votre commande bien reçue."
                </p>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Finie la peur de commander sur internet. Lors de votre achat, le
                  montant est mis sous séquestre sécurisé. Le vendeur expédie votre
                  colis, et vos fonds ne sont débloqués que si le produit reçu est
                  bien conforme.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#E2EEFC]/80 flex items-center gap-2 text-xs font-semibold text-gray-700">
                <Check className="w-4 h-4 text-[#14A085]" />
                <span>Protection contre les colis non conformes</span>
              </div>
            </div>

            {/* Service 6: Espace vendeur */}
            <div
              id="vendeurs"
              className="flex flex-col justify-between p-7 rounded-2xl bg-[#F4F9FF] border border-[#E2EEFC] hover:border-[#0D7377]/40 transition-all"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-white border border-[#E2EEFC] flex items-center justify-center text-[#0D7377] mb-6 shadow-xs">
                  <ShoppingBag className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-[#1A365D] mb-3">
                  Espace vendeur
                </h3>
                <p className="text-sm font-semibold text-[#0D7377] mb-3">
                  "Vendez en ligne et soyez payé simplement, sans gérer vous-même les paiements par carte."
                </p>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Ouvrez votre boutique en quelques clics depuis l'application.
                  Proposez le paiement digital à vos clients, éliminez le risque de
                  colis refusés au paiement à la livraison (COD) et recevez vos
                  fonds garantis dès confirmation de livraison.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#E2EEFC]/80 flex items-center gap-2 text-xs font-semibold text-gray-700">
                <Check className="w-4 h-4 text-[#14A085]" />
                <span>Zéro frais d'infrastructure bancaire</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          5. POURQUOI DINARI EST FIABLE (Section Confiance - Fond Navy #001428)
      ==================================================================== */}
      <section
        id="securite"
        className="py-20 md:py-28 bg-[#001428] text-white relative overflow-hidden"
      >
        <div className="site-container relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold text-[#FFD700] uppercase tracking-wider">
              Confiance & Fiabilité
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-2 mb-4">
              Pourquoi vous pouvez faire confiance à Dinari
            </h2>
            <p className="text-base text-gray-300 leading-relaxed">
              Une sécurité rigoureuse, pensée pour protéger chaque transaction
              et garantir la sérénité des acheteurs comme des vendeurs en Algérie.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {/* Point 1 */}
            <div className="bg-[#002242] p-6 rounded-2xl border border-white/10 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#0D7377]/30 border border-[#0D7377]/40 text-[#FFD700] flex items-center justify-center mb-5">
                  <CreditCard className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2.5">
                  Paiements par carte sécurisés
                </h3>
                <p className="text-sm text-gray-300 leading-relaxed">
                  Vos paiements par carte CIB et Edahabia s'effectuent via une
                  passerelle bancaire sécurisée. Vos codes confidentiels ne
                  nous sont jamais transmis.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/10 text-xs text-gray-400">
                Cartes bancaires CIB & Edahabia
              </div>
            </div>

            {/* Point 2 */}
            <div className="bg-[#002242] p-6 rounded-2xl border border-white/10 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#14A085]/30 border border-[#14A085]/40 text-[#14A085] flex items-center justify-center mb-5">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2.5">
                  Argent garanti jusqu'à livraison
                </h3>
                <p className="text-sm text-gray-300 leading-relaxed">
                  Sur notre marketplace, l'argent de votre commande est consigné
                  en séquestre. Le vendeur n'est rémunéré que lorsque vous avez
                  reçu et validé votre article.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/10 text-xs text-gray-400">
                Séquestre vérifié à la réception
              </div>
            </div>

            {/* Point 3 */}
            <div className="bg-[#002242] p-6 rounded-2xl border border-white/10 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#0D7377]/30 border border-[#0D7377]/40 text-[#FFD700] flex items-center justify-center mb-5">
                  <Lock className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2.5">
                  Protection des données (SSL/TLS)
                </h3>
                <p className="text-sm text-gray-300 leading-relaxed">
                  Toutes les communications au sein de l'application sont
                  intégralement chiffrées. Dinari ne stocke jamais votre code PIN
                  ni le numéro complet de votre carte bancaire.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/10 text-xs text-gray-400">
                Zéro stockage de coordonnées sensibles
              </div>
            </div>

            {/* Point 4 */}
            <div className="bg-[#002242] p-6 rounded-2xl border border-white/10 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#14A085]/30 border border-[#14A085]/40 text-[#14A085] flex items-center justify-center mb-5">
                  <Headphones className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2.5">
                  Médiation humaine en Algérie
                </h3>
                <p className="text-sm text-gray-300 leading-relaxed">
                  En cas de litige, colis endommagé ou marchandise non conforme,
                  notre équipe d'assistance basée en Algérie examine les éléments
                  pour garantir un arbitrage impartial.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/10 text-xs text-gray-400">
                Support et résolution équitable
              </div>
            </div>
          </div>

          {/* Legal Transparency box */}
          <div className="max-w-4xl mx-auto rounded-2xl bg-white/5 border border-white/10 p-6 md:p-8 text-center text-sm text-gray-300">
            <p className="font-semibold text-white mb-2">
              Note d'information & Transparence
            </p>
            <p className="leading-relaxed">
              Dinari est une plateforme technologique algérienne de portefeuille
              digital, de sécurisation de transactions et d'achats en ligne.{' '}
              <span className="text-[#FFD700] font-medium">
                Dinari n'est pas un établissement bancaire
              </span>
              , ne collecte pas de dépôts d'épargne avec intérêts et n'octroie
              aucun crédit.
            </p>
          </div>
        </div>
      </section>

      {/* ===================================================================
          6. POUR QUI ? (2 colonnes distinctes)
      ==================================================================== */}
      <section id="pour-qui" className="py-20 bg-gray-50 border-b border-gray-100">
        <div className="site-container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold text-[#0D7377] uppercase tracking-wider">
              Une solution pour tous
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1A365D] tracking-tight mt-2 mb-4">
              Dinari s'adresse à tout le monde
            </h2>
            <p className="text-base text-gray-600 leading-relaxed">
              Que vous souhaitiez simplifier vos dépenses personnelles ou faire
              grandir votre commerce, découvrez comment Dinari vous accompagne.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Colonne 1: Pour vous au quotidien */}
            <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-xs flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 text-[#0D7377] text-xs font-bold mb-5">
                  <UserCheck className="w-4 h-4" />
                  <span>Pour vous, au quotidien</span>
                </div>
                <h3 className="text-2xl font-bold text-[#1A365D] mb-3">
                  Particuliers & Acheteurs
                </h3>
                <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                  Prenez le contrôle de vos dépenses quotidiennes sans les
                  inconvénients de la monnaie physique ni la peur d'acheter en ligne.
                </p>

                <ul className="space-y-3.5 mb-6 text-sm text-gray-700">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#14A085] flex-shrink-0 mt-0.5" />
                    <span>
                      <strong>Commandez en ligne sans stress</strong> : l'argent n'est versé qu'une fois votre colis inspecté.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#14A085] flex-shrink-0 mt-0.5" />
                    <span>
                      <strong>Payez avec votre carte CIB ou Edahabia</strong> sans saisir vos coordonnées sur des sites inconnus.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#14A085] flex-shrink-0 mt-0.5" />
                    <span>
                      <strong>Envoyez de l'argent instantanément</strong> à vos proches juste avec un numéro de téléphone.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#14A085] flex-shrink-0 mt-0.5" />
                    <span>
                      <strong>Réglez chez les commerçants</strong> en scannant simplement leur QR code.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="pt-4 border-t border-gray-100">
                <button
                  onClick={() => setDownloadModalOpen(true)}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0D7377] text-white text-sm font-semibold hover:bg-[#095053] transition-all"
                >
                  <Download className="w-4 h-4" />
                  <span>Installer l'application gratuite</span>
                </button>
              </div>
            </div>

            {/* Colonne 2: Pour votre activité */}
            <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-xs flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-[#B27B00] text-xs font-bold mb-5">
                  <Store className="w-4 h-4 text-[#B27B00]" />
                  <span>Pour votre activité</span>
                </div>
                <h3 className="text-2xl font-bold text-[#1A365D] mb-3">
                  Commerçants & Vendeurs
                </h3>
                <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                  Développez vos ventes partout en Algérie avec des encaissements
                  sécurisés et zéro tracas de terminaux bancaires physiques.
                </p>

                <ul className="space-y-3.5 mb-6 text-sm text-gray-700">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#0D7377] flex-shrink-0 mt-0.5" />
                    <span>
                      <strong>Éliminez les refus à la livraison</strong> : expédiez uniquement les commandes déjà financées et garanties.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#0D7377] flex-shrink-0 mt-0.5" />
                    <span>
                      <strong>Acceptez les cartes CIB & Edahabia</strong> sans investissement matériel lourd.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#0D7377] flex-shrink-0 mt-0.5" />
                    <span>
                      <strong>Encaissez au comptoir via QR code</strong> en quelques secondes sans manipuler d'espèces.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#0D7377] flex-shrink-0 mt-0.5" />
                    <span>
                      <strong>Suivez votre trésorerie en direct</strong> et transférez vos fonds vers votre compte bancaire ou postal.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="pt-4 border-t border-gray-100">
                <a
                  href="#vendeurs"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#1A365D] text-white text-sm font-semibold hover:bg-[#001428] transition-all"
                >
                  <Store className="w-4 h-4" />
                  <span>Ouvrir ma boutique Dinari</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          7. FAQ (Questions fréquentes posées par un Algérien)
      ==================================================================== */}
      <section id="faq" className="py-20 bg-white">
        <div className="site-container max-w-4xl">
          <div className="text-center mb-16">
            <span className="text-xs font-bold text-[#0D7377] uppercase tracking-wider">
              Vos questions
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1A365D] tracking-tight mt-2 mb-4">
              Questions fréquemment posées
            </h2>
            <p className="text-base text-gray-600 leading-relaxed">
              Des réponses directes et transparentes pour tout comprendre sur le
              fonctionnement de Dinari.
            </p>
          </div>

          <div className="space-y-4">
            {/* Q1 */}
            <div className="border border-gray-200 rounded-2xl overflow-hidden">
              <button
                onClick={() => toggleFaq(0)}
                className="w-full flex items-center justify-between p-6 text-left bg-white hover:bg-gray-50 transition-colors"
                aria-expanded={openFaqIndex === 0}
              >
                <span className="text-base sm:text-lg font-bold text-[#1A365D]">
                  Dinari est-il une banque ?
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-gray-500 transition-transform duration-200 ${
                    openFaqIndex === 0 ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaqIndex === 0 && (
                <div className="px-6 pb-6 pt-1 text-sm text-gray-600 leading-relaxed border-t border-gray-100 bg-[#F4F9FF]/40">
                  <p>
                    <strong>Non.</strong> Dinari n'est pas un établissement
                    bancaire ni un établissement de crédit. Dinari est une
                    application technologique de portefeuille digital et
                    d'intermédiation de paiement. Nous ne proposons pas de prêts,
                    nous ne collectons pas de dépôts avec intérêts et nous ne
                    faisons aucun placement avec votre argent.
                  </p>
                </div>
              )}
            </div>

            {/* Q2 */}
            <div className="border border-gray-200 rounded-2xl overflow-hidden">
              <button
                onClick={() => toggleFaq(1)}
                className="w-full flex items-center justify-between p-6 text-left bg-white hover:bg-gray-50 transition-colors"
                aria-expanded={openFaqIndex === 1}
              >
                <span className="text-base sm:text-lg font-bold text-[#1A365D]">
                  Quelles cartes puis-je utiliser sur Dinari ?
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-gray-500 transition-transform duration-200 ${
                    openFaqIndex === 1 ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaqIndex === 1 && (
                <div className="px-6 pb-6 pt-1 text-sm text-gray-600 leading-relaxed border-t border-gray-100 bg-[#F4F9FF]/40">
                  <p>
                    Vous pouvez utiliser l'ensemble des cartes émises en Algérie :
                  </p>
                  <ul className="list-disc list-inside mt-2 space-y-1">
                    <li>
                      La carte interbancaire <strong>CIB</strong> (délivrée par
                      toutes les banques en Algérie).
                    </li>
                    <li>
                      La carte <strong>Edahabia</strong> (délivrée par Algérie
                      Poste).
                    </li>
                  </ul>
                  <p className="mt-2">
                    Toutes les opérations par carte sont traitées conformément
                    aux protocoles de sécurité les plus rigoureux.
                  </p>
                </div>
              )}
            </div>

            {/* Q3 */}
            <div className="border border-gray-200 rounded-2xl overflow-hidden">
              <button
                onClick={() => toggleFaq(2)}
                className="w-full flex items-center justify-between p-6 text-left bg-white hover:bg-gray-50 transition-colors"
                aria-expanded={openFaqIndex === 2}
              >
                <span className="text-base sm:text-lg font-bold text-[#1A365D]">
                  Comment fonctionne la protection sur mes achats (séquestre) ?
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-gray-500 transition-transform duration-200 ${
                    openFaqIndex === 2 ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaqIndex === 2 && (
                <div className="px-6 pb-6 pt-1 text-sm text-gray-600 leading-relaxed border-t border-gray-100 bg-[#F4F9FF]/40">
                  <p>
                    Le fonctionnement est simple et sécurise les deux parties :
                  </p>
                  <ol className="list-decimal list-inside mt-2 space-y-1.5">
                    <li>
                      Lorsque vous validez une commande sur la marketplace, le
                      montant de l'achat est placé sous séquestre sécurisé.
                    </li>
                    <li>
                      Le vendeur est informé que la commande est financée et
                      procède à l'expédition en toute sérénité.
                    </li>
                    <li>
                      À la réception, vous disposez d'un délai pour vérifier votre
                      article.
                    </li>
                    <li>
                      Dès que vous confirmez la bonne réception, les fonds sont
                      débloqués et transmis au vendeur. En cas d'anomalie, notre
                      service de médiation intervient.
                    </li>
                  </ol>
                </div>
              )}
            </div>

            {/* Q4 */}
            <div className="border border-gray-200 rounded-2xl overflow-hidden">
              <button
                onClick={() => toggleFaq(3)}
                className="w-full flex items-center justify-between p-6 text-left bg-white hover:bg-gray-50 transition-colors"
                aria-expanded={openFaqIndex === 3}
              >
                <span className="text-base sm:text-lg font-bold text-[#1A365D]">
                  Mes coordonnées bancaires sont-elles enregistrées par Dinari ?
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-gray-500 transition-transform duration-200 ${
                    openFaqIndex === 3 ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaqIndex === 3 && (
                <div className="px-6 pb-6 pt-1 text-sm text-gray-600 leading-relaxed border-t border-gray-100 bg-[#F4F9FF]/40">
                  <p>
                    <strong>Non.</strong> Lorsque vous effectuez un paiement par
                    carte, la saisie s'effectue directement sur une interface
                    bancaire sécurisée. Dinari ne voit, ne traite et ne
                    conserve jamais vos numéros de carte bancaire ni votre code
                    confidentiel.
                  </p>
                </div>
              )}
            </div>

            {/* Q5 */}
            <div className="border border-gray-200 rounded-2xl overflow-hidden">
              <button
                onClick={() => toggleFaq(4)}
                className="w-full flex items-center justify-between p-6 text-left bg-white hover:bg-gray-50 transition-colors"
                aria-expanded={openFaqIndex === 4}
              >
                <span className="text-base sm:text-lg font-bold text-[#1A365D]">
                  Comment puis-je devenir vendeur sur Dinari ?
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-gray-500 transition-transform duration-200 ${
                    openFaqIndex === 4 ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaqIndex === 4 && (
                <div className="px-6 pb-6 pt-1 text-sm text-gray-600 leading-relaxed border-t border-gray-100 bg-[#F4F9FF]/40">
                  <p>
                    Il vous suffit de télécharger l'application Dinari sur votre
                    smartphone, de créer votre compte utilisateur et de vous
                    rendre dans la section « Espace Vendeur ». Vous pourrez y
                    renseigner les informations de votre activité, ajouter vos
                    produits et commencer à recevoir des paiements sécurisés dès
                    activation de votre profil.
                  </p>
                </div>
              )}
            </div>

            {/* Q6 */}
            <div className="border border-gray-200 rounded-2xl overflow-hidden">
              <button
                onClick={() => toggleFaq(5)}
                className="w-full flex items-center justify-between p-6 text-left bg-white hover:bg-gray-50 transition-colors"
                aria-expanded={openFaqIndex === 5}
              >
                <span className="text-base sm:text-lg font-bold text-[#1A365D]">
                  Comment télécharger et installer l'application Dinari ?
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-gray-500 transition-transform duration-200 ${
                    openFaqIndex === 5 ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaqIndex === 5 && (
                <div className="px-6 pb-6 pt-1 text-sm text-gray-600 leading-relaxed border-t border-gray-100 bg-[#F4F9FF]/40">
                  <p>
                    L'application Dinari pour Android est disponible en
                    téléchargement direct au format APK officiel sur ce site web :{' '}
                    <a
                      href={APK_PATH}
                      download
                      className="text-[#0D7377] font-semibold underline hover:text-[#095053]"
                    >
                      Télécharger dinari-v1.0.5.apk
                    </a>
                    .
                  </p>
                  <p className="mt-2 text-xs text-gray-500">
                    La disponibilité sur Google Play Store et Apple App Store sera annoncée prochainement.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          8. CTA FINAL (Téléchargement de l'application)
      ==================================================================== */}
      <section
        id="telecharger"
        className="py-16 md:py-24 bg-[#0D7377] text-white relative overflow-hidden"
      >
        <div className="site-container relative z-10 text-center max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            Téléchargez Dinari dès maintenant
          </h2>
          <p className="text-base sm:text-lg text-teal-50 leading-relaxed max-w-xl mx-auto mb-8">
            Rejoignez une nouvelle expérience de paiement simple, moderne et
            sécurisée, conçue pour vous en Algérie.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
            <a
              href={APK_PATH}
              download
              className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-[#FFD93D] text-[#001428] font-bold text-base hover:bg-[#FFD700] transition-all shadow-md active:scale-[0.98] w-full sm:w-auto"
            >
              <Smartphone className="w-5 h-5 text-[#001428]" />
              <span>Télécharger l'APK (Android v1.0.5)</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-teal-100">
            <span className="px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15">
              Disponible en téléchargement direct Android
            </span>
            <span className="px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15">
              Bientôt sur Google Play & App Store
            </span>
          </div>
        </div>
      </section>

      {/* ===================================================================
          9. FOOTER
      ==================================================================== */}
      <footer className="bg-[#001428] text-white pt-16 pb-12 border-t border-white/10">
        <div className="site-container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
            {/* Brand Col */}
            <div className="lg:col-span-2">
              <Link href="/" className="inline-flex items-center gap-3 mb-4">
                <div className="relative w-8 h-8 flex-shrink-0">
                  <Image
                    src="/images/dinari-logo.png"
                    alt="Logo Dinari"
                    fill
                    sizes="32px"
                    className="object-contain"
                  />
                </div>
                <span className="text-xl font-bold tracking-tight text-white">
                  Dinari
                </span>
              </Link>
              <p className="text-sm text-gray-300 leading-relaxed max-w-sm mb-6">
                L'application algérienne de portefeuille digital et d'achats
                protégés. Réglez par carte CIB/Edahabia, transférez sans délai et
                achetez en ligne en toute sérénité.
              </p>
              <p className="text-xs text-gray-400">
                Application officielle Dinari Algérie.
              </p>
            </div>

            {/* Links Col 1: Fonctionnalités */}
            <div>
              <h4 className="text-xs font-bold text-[#FFD700] uppercase tracking-wider mb-4">
                Fonctionnalités
              </h4>
              <ul className="space-y-2.5 text-sm text-gray-300">
                <li>
                  <a href="#services" className="hover:text-white transition-colors">
                    Portefeuille digital
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-white transition-colors">
                    Cartes CIB & Edahabia
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-white transition-colors">
                    Transferts instantanés
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-white transition-colors">
                    Paiement QR Code
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-white transition-colors">
                    Achats protégés
                  </a>
                </li>
                <li>
                  <a href="#vendeurs" className="hover:text-white transition-colors">
                    Espace Vendeur
                  </a>
                </li>
              </ul>
            </div>

            {/* Links Col 2: Sécurité & Légal */}
            <div>
              <h4 className="text-xs font-bold text-[#FFD700] uppercase tracking-wider mb-4">
                Sécurité & Légal
              </h4>
              <ul className="space-y-2.5 text-sm text-gray-300">
                <li>
                  <a href="#securite" className="hover:text-white transition-colors">
                    Sécurité des paiements
                  </a>
                </li>
                <li>
                  <a href="#securite" className="hover:text-white transition-colors">
                    Système de séquestre
                  </a>
                </li>
                <li>
                  <button
                    onClick={() =>
                      setLegalModalContent({
                        title: "Conditions d'utilisation (CGU)",
                        body: (
                          <div className="space-y-3 text-sm text-gray-600 leading-relaxed">
                            <p>
                              <strong>1. Objet du service :</strong> Dinari est
                              une application de portefeuille digital et
                              d'intermédiation technique facilitant les paiements
                              et les achats protégés entre acheteurs et vendeurs
                              en Algérie.
                            </p>
                            <p>
                              <strong>2. Nature de la plateforme :</strong> Dinari
                              n'est pas un établissement de crédit ni une banque.
                              Aucune opération d'épargne avec intérêts ni d'octroi
                              de crédit n'est proposée.
                            </p>
                            <p>
                              <strong>3. Séquestre sur les achats :</strong> Pour
                              chaque transaction réalisée via la marketplace, les
                              fonds restent consignés sous séquestre jusqu'à la
                              confirmation de réception conforme par l'acheteur.
                            </p>
                            <p>
                              <strong>4. Cartes de paiement :</strong> Les
                              opérations par carte CIB et Edahabia sont exécutées
                              sur des passerelles de paiement sécurisées. Dinari
                              ne conserve aucune donnée confidentielle de carte.
                            </p>
                          </div>
                        ),
                      })
                    }
                    className="hover:text-white transition-colors text-left"
                  >
                    Conditions d'utilisation (CGU)
                  </button>
                </li>
                <li>
                  <button
                    onClick={() =>
                      setLegalModalContent({
                        title: 'Politique de confidentialité',
                        body: (
                          <div className="space-y-3 text-sm text-gray-600 leading-relaxed">
                            <p>
                              <strong>1. Protection des données :</strong> Vos
                              données personnelles sont traitées avec la plus
                              stricte confidentialité et protégées par des
                              protocoles de chiffrement conformes aux standards
                              actuels (SSL/TLS).
                            </p>
                            <p>
                              <strong>2. Coordonnées bancaires :</strong> Vos
                              codes secrets (code PIN) et vos numéros complets de
                              carte ne transitent jamais en clair et ne sont
                              jamais stockés sur nos serveurs.
                            </p>
                            <p>
                              <strong>3. Utilisation des données :</strong> Vos
                              informations ne sont utilisées que pour le bon
                              fonctionnement de vos transferts, commandes et
                              notifications de livraison.
                            </p>
                          </div>
                        ),
                      })
                    }
                    className="hover:text-white transition-colors text-left"
                  >
                    Politique de confidentialité
                  </button>
                </li>
                <li>
                  <button
                    onClick={() =>
                      setLegalModalContent({
                        title: 'Mentions légales',
                        body: (
                          <div className="space-y-3 text-sm text-gray-600 leading-relaxed">
                            <p>
                              <strong>Éditeur :</strong> Plateforme Dinari
                              Algérie.
                            </p>
                            <p>
                              <strong>Activité :</strong> Solution technologique
                              de paiement et portefeuille digital.
                            </p>
                            <p>
                              <strong>Contact :</strong> contact@dinari.com — Alger,
                              Algérie.
                            </p>
                            <p>
                              <strong>Statut :</strong> Dinari est une solution
                              technologique d'intermédiation et ne constitue pas
                              un établissement bancaire.
                            </p>
                          </div>
                        ),
                      })
                    }
                    className="hover:text-white transition-colors text-left"
                  >
                    Mentions légales
                  </button>
                </li>
              </ul>
            </div>

            {/* Links Col 3: Support & Contact */}
            <div>
              <h4 className="text-xs font-bold text-[#FFD700] uppercase tracking-wider mb-4">
                Support & Contact
              </h4>
              <ul className="space-y-2.5 text-sm text-gray-300">
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#0D7377]" />
                  <a
                    href="mailto:contact@dinari.com"
                    className="hover:text-white transition-colors"
                  >
                    contact@dinari.com
                  </a>
                </li>
                <li className="flex items-center gap-2 text-gray-400">
                  <MapPin className="w-4 h-4 text-[#0D7377]" />
                  <span>Alger, Algérie</span>
                </li>
                <li className="pt-2">
                  <a
                    href="#faq"
                    className="text-xs text-[#FFD700] hover:underline"
                  >
                    Consulter la FAQ
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom disclaimer */}
          <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-400">
            <p className="text-center md:text-left">
              Dinari est une plateforme technologique algérienne indépendante de
              portefeuille digital et de paiements sécurisés. Dinari n'est pas un
              établissement de crédit ou une banque.
            </p>
            <p className="text-center md:text-right flex-shrink-0">
              © {new Date().getFullYear()} Dinari. Tous droits réservés.
            </p>
          </div>
        </div>
      </footer>

      {/* ===================================================================
          MODAL: TÉLÉCHARGER L'APPLICATION
      ==================================================================== */}
      {downloadModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150"
          role="dialog"
          aria-modal="true"
          aria-labelledby="download-modal-title"
        >
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative border border-gray-100 animate-in zoom-in-95 duration-150 text-left">
            <button
              onClick={() => setDownloadModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
              aria-label="Fermer la fenêtre"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-12 h-12 rounded-2xl bg-teal-50 border border-teal-100 text-[#0D7377] flex items-center justify-center mb-5">
              <Smartphone className="w-6 h-6" />
            </div>

            <h3
              id="download-modal-title"
              className="text-2xl font-bold text-[#1A365D] mb-2"
            >
              Télécharger Dinari
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-6">
              Installez l'application dès aujourd'hui sur votre smartphone Android
              pour profiter de paiements protégés en Algérie.
            </p>

            <div className="space-y-3.5 mb-6">
              {/* Option 1: Direct Android APK */}
              <a
                href={APK_PATH}
                download
                className="w-full flex items-center justify-between p-4 rounded-2xl border-2 border-[#0D7377] bg-teal-50/50 hover:bg-teal-50 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#0D7377] text-white flex items-center justify-center">
                    <Download className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#1A365D]">
                      Téléchargement direct APK
                    </p>
                    <p className="text-xs text-gray-500">
                      Version officielle 1.0.5 (Android)
                    </p>
                  </div>
                </div>
                <span className="text-xs font-bold text-[#0D7377] group-hover:translate-x-1 transition-transform">
                  Télécharger →
                </span>
              </a>

              {/* Option 2: Google Play */}
              <div className="flex items-center justify-between p-4 rounded-2xl border border-gray-200 bg-gray-50 opacity-80">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gray-200 text-gray-600 flex items-center justify-center">
                    <Store className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">
                      Google Play Store
                    </p>
                    <p className="text-xs text-gray-500">Pour smartphones Android</p>
                  </div>
                </div>
                <span className="text-[11px] font-semibold text-gray-500 bg-gray-200/80 px-2.5 py-1 rounded-full">
                  Bientôt disponible
                </span>
              </div>

              {/* Option 3: Apple App Store */}
              <div className="flex items-center justify-between p-4 rounded-2xl border border-gray-200 bg-gray-50 opacity-80">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gray-200 text-gray-600 flex items-center justify-center">
                    <Store className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">
                      Apple App Store
                    </p>
                    <p className="text-xs text-gray-500">Pour iPhone (iOS)</p>
                  </div>
                </div>
                <span className="text-[11px] font-semibold text-gray-500 bg-gray-200/80 px-2.5 py-1 rounded-full">
                  Bientôt disponible
                </span>
              </div>
            </div>

            <div className="pt-2 text-center">
              <button
                onClick={() => setDownloadModalOpen(false)}
                className="text-xs font-semibold text-gray-500 hover:text-gray-800"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================
          MODAL: TEXTES LÉGAUX (CGU, Confidentialité, Mentions légales)
      ==================================================================== */}
      {legalModalContent && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative border border-gray-100 animate-in zoom-in-95 duration-150 text-left max-h-[85vh] overflow-y-auto">
            <button
              onClick={() => setLegalModalContent(null)}
              className="absolute top-5 right-5 p-2 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
              aria-label="Fermer la fenêtre"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-100 text-[#0D7377] flex items-center justify-center mb-4">
              <FileText className="w-5 h-5" />
            </div>

            <h3 className="text-xl font-bold text-[#1A365D] mb-4">
              {legalModalContent.title}
            </h3>

            <div className="mb-6">{legalModalContent.body}</div>

            <div className="pt-3 border-t border-gray-100 text-right">
              <button
                onClick={() => setLegalModalContent(null)}
                className="px-5 py-2 rounded-xl bg-[#0D7377] text-white text-xs font-semibold hover:bg-[#095053] transition-colors"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
