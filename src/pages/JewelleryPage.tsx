import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  MessageCircle,
  X,
  Menu,
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  SlidersHorizontal,
  Check,
} from 'lucide-react';
import {
  GENERATED_IMAGES,
  useWhatsAppConfig,
  formatWhatsAppUrl,
  isValidEmail,
  isValidPhone,
} from '../data/assets';
import { PhotoFrame, JewelleryVectorPlate } from '../components/VisualPlates';
import { FieldError, SubmissionReceipt } from '../components/FormFeedback';

type JewelleryCategory = 'All' | 'Rings' | 'Necklaces' | 'Earrings' | 'Bracelets';
type MetalFilter = 'All Metals' | '18k Champagne Gold' | 'Platinum';

interface JewelleryPiece {
  id: string;
  name: string;
  collection: string;
  category: Exclude<JewelleryCategory, 'All'>;
  metal: Exclude<MetalFilter, 'All Metals'>;
  price: number;
  caratSpec: string;
  clarity: string;
  originNote: string;
  description: string;
  photo?: string;
  vectorVariant: 'solitaire' | 'collar' | 'cuff' | 'emerald' | 'signet';
  sizes: string[];
}

const JEWELLERY_PIECES: JewelleryPiece[] = [
  {
    id: 'aur-01',
    name: 'Solstice Solitaire Ring',
    collection: 'Lumière Architectural',
    category: 'Rings',
    metal: '18k Champagne Gold',
    price: 8400,
    caratSpec: '1.85 ct Round Brilliant',
    clarity: 'VVS1 · Color E',
    originNote: 'Demo Atelier Piece · Hand-forged gallery setting',
    description:
      'Set in brushed 18k champagne gold with a sculpted cathedral Gallery and micro-pavé shoulder accents that catch low ambient light.',
    photo: GENERATED_IMAGES.aurelleHero,
    vectorVariant: 'solitaire',
    sizes: ['49 (US 5)', '52 (US 6)', '54 (US 7)', '57 (US 8)'],
  },
  {
    id: 'aur-02',
    name: 'Vespera Pear-Drop Earrings',
    collection: 'Silk & Slate Series',
    category: 'Earrings',
    metal: '18k Champagne Gold',
    price: 5900,
    caratSpec: '2.10 ctw Matched Pear Cut',
    clarity: 'IF · Color D',
    originNote: 'Demo Atelier Piece · Articulated bezel drop',
    description:
      'Matched pear-cut diamonds suspended from slender articulated champagne gold links designed for fluid movement.',
    photo: GENERATED_IMAGES.aurelleEarrings,
    vectorVariant: 'emerald',
    sizes: ['One Size · 34mm Drop'],
  },
  {
    id: 'aur-03',
    name: 'Nocturne Collar Necklace',
    collection: 'Élan Haute Joaillerie',
    category: 'Necklaces',
    metal: '18k Champagne Gold',
    price: 12600,
    caratSpec: '3.40 ctw Marquise & Pavé',
    clarity: 'VVS2 · Color E',
    originNote: 'Demo Atelier Piece · Flexible torque articulation',
    description:
      'A collarbone-skimming torque forged in satin-finished champagne gold anchored by a hand-carved kite-set diamond drop.',
    vectorVariant: 'collar',
    sizes: ['38 cm Choker', '42 cm Standard'],
  },
  {
    id: 'aur-04',
    name: 'Meridian Sculpted Cuff',
    collection: 'Forme Brut',
    category: 'Bracelets',
    metal: '18k Champagne Gold',
    price: 6750,
    caratSpec: '0.95 ctw Flush-Set Diamonds',
    clarity: 'VS1 · Color F',
    originNote: 'Demo Atelier Piece · Hollow-core spring hinge',
    description:
      'Fluid oval-section cuff balanced for daily wear, finished with concealed flush-set diamonds along its architectural ridge.',
    vectorVariant: 'cuff',
    sizes: ['Small (15 cm)', 'Medium (16.5 cm)', 'Large (18 cm)'],
  },
  {
    id: 'aur-05',
    name: 'Étoile Emerald-Cut Pendant',
    collection: 'Lumière Architectural',
    category: 'Necklaces',
    metal: 'Platinum',
    price: 9200,
    caratSpec: '2.05 ct Step-Cut Diamond',
    clarity: 'FL · Color D',
    originNote: 'Demo Atelier Piece · 950 Platinum gallery',
    description:
      'A crisp hall-of-mirrors emerald-cut diamond framed in sharp 950 platinum knife-edge prongs on a fine box chain.',
    vectorVariant: 'emerald',
    sizes: ['40 cm', '45 cm'],
  },
  {
    id: 'aur-06',
    name: 'Sovereign Bezel Signet',
    collection: 'Heritage Archive',
    category: 'Rings',
    metal: 'Platinum',
    price: 4300,
    caratSpec: '0.65 ct Shield-Cut Diamond',
    clarity: 'VVS1 · Color E',
    originNote: 'Demo Atelier Piece · Custom monogram engraving',
    description:
      'Substantial court-profile signet cast in 950 platinum with a flush-set shield diamond and optional interior inscription.',
    vectorVariant: 'signet',
    sizes: ['52 (US 6)', '56 (US 7.5)', '60 (US 9)', '62 (US 10)'],
  },
];

const CATEGORIES: JewelleryCategory[] = ['All', 'Rings', 'Necklaces', 'Earrings', 'Bracelets'];
const METALS: MetalFilter[] = ['All Metals', '18k Champagne Gold', 'Platinum'];

export default function JewelleryPage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [category, setCategory] = useState<JewelleryCategory>('All');
  const [metal, setMetal] = useState<MetalFilter>('All Metals');
  const [selectedPiece, setSelectedPiece] = useState<JewelleryPiece | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [showWaEditor, setShowWaEditor] = useState(false);

  const { phone: waPhone, setPhone: setWaPhone } = useWhatsAppConfig();

  // Salon appointment enquiry form
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [interest, setInterest] = useState('Private Salon Viewing');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [receiptRef, setReceiptRef] = useState<string | null>(null);

  const filteredPieces = JEWELLERY_PIECES.filter((item) => {
    const matchCategory = category === 'All' || item.category === category;
    const matchMetal = metal === 'All Metals' || item.metal === metal;
    return matchCategory && matchMetal;
  });

  const openPieceModal = (piece: JewelleryPiece) => {
    setSelectedPiece(piece);
    setSelectedSize(piece.sizes[0] || '');
  };

  const handleConciergeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!guestName.trim()) next.guestName = 'Please enter your name.';
    if (!isValidEmail(guestEmail)) next.guestEmail = 'Please provide a valid email address.';
    if (!isValidPhone(guestPhone)) next.guestPhone = 'Please enter a valid contact phone number.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setReceiptRef(`AUR-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  return (
    <div
      className="min-h-screen bg-[#09090B] text-[#FAF7F2]"
      style={{ fontFamily: 'var(--font-sans-body)' }}
    >
      {/* Top Bar: 3-Zone Contract */}
      <header className="sticky top-0 z-40 bg-[#09090B]/92 backdrop-blur-md border-b border-[#C8A96A]/20">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 h-14 sm:h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="text-xl tracking-[0.22em] font-medium text-[#FAF7F2] whitespace-nowrap shrink-0"
            style={{ fontFamily: 'var(--font-serif-luxury)' }}
          >
            AURELLE
          </a>

          <nav className="hidden md:flex items-center gap-7 text-xs tracking-[0.14em] uppercase text-[#C7BFB3]">
            <a href="#collections" className="hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0">
              Collections
            </a>
            <a href="#maison" className="hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0">
              Maison Story
            </a>
            <a href="#bespoke" className="hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0">
              Bespoke
            </a>
            <a href="#concierge" className="hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0">
              Concierge
            </a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#concierge"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-medium tracking-wide bg-[#C8A96A] text-[#09090B] rounded-sm hover:bg-[#D8BC82] transition-colors whitespace-nowrap shrink-0"
            >
              Book Salon Visit
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="md:hidden p-2 text-[#FAF7F2] hover:text-[#D4AF37]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden bg-[#0F0F12] border-t border-[#C8A96A]/20 px-5 py-4 space-y-3">
            <a href="#collections" onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm text-[#FAF7F2]">
              Collections
            </a>
            <a href="#maison" onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm text-[#FAF7F2]">
              Maison Story
            </a>
            <a href="#bespoke" onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm text-[#FAF7F2]">
              Bespoke Craft
            </a>
            <a
              href="#concierge"
              onClick={() => setMobileOpen(false)}
              className="block w-full text-center py-2.5 text-xs font-medium bg-[#C8A96A] text-[#09090B] rounded-sm"
            >
              Book Salon Visit
            </a>
          </div>
        )}
      </header>

      {/* Hero Split */}
      <section id="top" className="max-w-[1360px] mx-auto px-5 sm:px-8 py-12 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-between py-2 space-y-8"
          >
            <div className="space-y-5">
              <p className="text-xs tracking-[0.2em] uppercase text-[#C8A96A]">
                Haute Joaillerie · Paris & Geneva Demo
              </p>
              <h1
                className="text-balance font-normal leading-[1.03] text-[#FAF7F2]"
                style={{
                  fontFamily: 'var(--font-serif-luxury)',
                  fontSize: 'clamp(2.5rem, 4.5vw, 4.25rem)',
                }}
              >
                Light captured in 18k champagne gold.
              </h1>
              <p className="text-sm sm:text-base text-[#C4BDB1] leading-relaxed max-w-md">
                Aurelle crafts architectural solitaires, articulated collars, and heirloom signets in small numbered editions.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#collections"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#C8A96A] text-[#09090B] text-xs font-semibold tracking-[0.12em] uppercase rounded-sm hover:bg-[#D8BC82] transition-colors whitespace-nowrap"
              >
                Explore Collection
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={formatWhatsAppUrl(
                  waPhone,
                  'Hello AURELLE Concierge, I would like to enquire about your signature collection.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 border border-[#C8A96A]/45 text-[#FAF7F2] text-xs font-medium tracking-[0.1em] uppercase rounded-sm hover:border-[#C8A96A] hover:bg-[#C8A96A]/10 transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#C8A96A]" />
                WhatsApp Atelier
              </a>
            </div>
          </motion.div>

          <div className="lg:col-span-7">
            <div className="aspect-[16/9] lg:h-full rounded-sm overflow-hidden border border-[#C8A96A]/20">
              <PhotoFrame
                src={GENERATED_IMAGES.aurelleHero}
                alt="Aurelle 18k champagne gold solitaire ring and fine chain on volcanic stone"
                className="w-full h-full"
                fallbackTitle="Aurelle Champagne Gold Solitaire"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Warm Ivory Atelier Catalogue Section */}
      <section id="collections" className="bg-[#FAF7F2] text-[#141210] py-16 sm:py-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#141210]/12">
            <div>
              <p className="text-xs tracking-[0.18em] uppercase text-[#8A6F3B] mb-2">
                Curated Editions · Sample Jewellery Catalogue
              </p>
              <h2
                className="text-3xl sm:text-4xl font-normal tracking-tight text-[#141210]"
                style={{ fontFamily: 'var(--font-serif-luxury)' }}
              >
                The Signature Collection
              </h2>
            </div>

            {/* Functional Category & Metal Filters */}
            <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
              <div className="flex flex-wrap items-center gap-1 p-1 bg-[#EDE7DC] rounded-md">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                      category === cat
                        ? 'bg-[#141210] text-[#FAF7F2]'
                        : 'text-[#5A5248] hover:text-[#141210]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <select
                aria-label="Filter by metal finish"
                value={metal}
                onChange={(e) => setMetal(e.target.value as MetalFilter)}
                className="px-3 py-2 text-xs font-medium bg-white border border-[#141210]/15 rounded-md text-[#141210] focus:outline-none focus:ring-2 focus:ring-[#8A6F3B]"
              >
                {METALS.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {filteredPieces.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <p className="text-base text-[#5A5248]">No pieces match this exact filter combination.</p>
              <button
                type="button"
                onClick={() => {
                  setCategory('All');
                  setMetal('All Metals');
                }}
                className="px-4 py-2 text-xs font-medium bg-[#141210] text-[#FAF7F2] rounded-sm"
              >
                Reset Collection Filters
              </button>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPieces.map((piece) => (
                <article
                  key={piece.id}
                  className="group flex flex-col bg-white border border-[#141210]/10 rounded-sm overflow-hidden hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200"
                >
                  <button
                    type="button"
                    onClick={() => openPieceModal(piece)}
                    className="block w-full aspect-[4/3] overflow-hidden bg-[#111013] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6F3B]"
                  >
                    {piece.photo ? (
                      <PhotoFrame
                        src={piece.photo}
                        alt={piece.name}
                        className="w-full h-full"
                        imgClassName="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                        fallbackTitle={piece.name}
                      />
                    ) : (
                      <JewelleryVectorPlate
                        variant={piece.vectorVariant}
                        title={piece.collection}
                        carat={piece.caratSpec}
                      />
                    )}
                  </button>

                  <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-[#7D7366]">
                        <span>{piece.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{piece.metal}</span>
                      </div>
                      <h3
                        className="text-xl font-medium text-[#141210]"
                        style={{ fontFamily: 'var(--font-serif-luxury)' }}
                      >
                        {piece.name}
                      </h3>
                      <p className="text-xs text-[#6B6359]">{piece.caratSpec}</p>
                    </div>

                    <div className="pt-4 border-t border-[#141210]/10 flex items-center justify-between gap-3">
                      <span className="text-base font-semibold tabular-nums text-[#141210]">
                        ${piece.price.toLocaleString()}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openPieceModal(piece)}
                          className="px-3 py-1.5 text-xs font-medium border border-[#141210]/20 text-[#141210] rounded-sm hover:bg-[#FAF7F2] transition-colors whitespace-nowrap"
                        >
                          Details
                        </button>
                        <a
                          href={formatWhatsAppUrl(
                            waPhone,
                            `Hello AURELLE, I would like to enquire about the ${piece.name} (${piece.metal}, $${piece.price.toLocaleString()}).`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#141210] text-[#FAF7F2] rounded-sm hover:bg-[#2B2621] transition-colors whitespace-nowrap"
                        >
                          <MessageCircle className="w-3.5 h-3.5 text-[#D4AF37]" />
                          Enquire
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Maison Story & Bespoke Craft */}
      <section id="maison" className="bg-[#09090B] text-[#FAF7F2] py-16 sm:py-24 border-y border-[#C8A96A]/15">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] rounded-sm overflow-hidden border border-[#C8A96A]/20">
              <PhotoFrame
                src={GENERATED_IMAGES.aurelleEarrings}
                alt="Aurelle hand-set pear cut diamond earrings on ivory silk"
                className="w-full h-full"
                fallbackTitle="Aurelle Haute Joaillerie Craft"
              />
            </div>
          </div>

          <div id="bespoke" className="lg:col-span-6 space-y-6">
            <p className="text-xs tracking-[0.2em] uppercase text-[#C8A96A]">
              Maison Heritage · Demo Narrative
            </p>
            <h2
              className="text-3xl sm:text-5xl font-normal leading-[1.08] text-balance"
              style={{ fontFamily: 'var(--font-serif-luxury)' }}
            >
              Hand-forged alloys calibrated for warm skin tones.
            </h2>
            <p className="text-sm sm:text-base text-[#C4BDB1] leading-relaxed">
              Unlike mass-cast yellow alloys, Aurelle blends a proprietary 18k champagne gold with subtle palladium warmth. Each stone is hand-measured under 40x magnification so prongs disappear into the silhouette.
            </p>

            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/10">
              <div>
                <div
                  className="text-2xl sm:text-3xl text-[#D4AF37] tabular-nums"
                  style={{ fontFamily: 'var(--font-serif-luxury)' }}
                >
                  18k
                </div>
                <div className="text-xs text-[#A39B8F] mt-1">Recycled Champagne Alloy</div>
              </div>
              <div>
                <div
                  className="text-2xl sm:text-3xl text-[#D4AF37] tabular-nums"
                  style={{ fontFamily: 'var(--font-serif-luxury)' }}
                >
                  D–E
                </div>
                <div className="text-xs text-[#A39B8F] mt-1">Colorless Stone Grade</div>
              </div>
              <div>
                <div
                  className="text-2xl sm:text-3xl text-[#D4AF37] tabular-nums"
                  style={{ fontFamily: 'var(--font-serif-luxury)' }}
                >
                  4 wks
                </div>
                <div className="text-xs text-[#A39B8F] mt-1">Bespoke Commission Lead</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Private Salon Concierge & Configurable WhatsApp */}
      <section id="concierge" className="bg-[#111013] py-16 sm:py-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs tracking-[0.2em] uppercase text-[#C8A96A]">Private Salon</p>
            <h2
              className="text-3xl sm:text-4xl font-normal text-[#FAF7F2]"
              style={{ fontFamily: 'var(--font-serif-luxury)' }}
            >
              Arrange a Private Viewing
            </h2>
            <p className="text-sm text-[#C4BDB1] leading-relaxed">
              Speak directly with an Aurelle gemologist via WhatsApp or request an appointment at our demonstration salon.
            </p>

            <div className="space-y-3 pt-2 text-sm text-[#DFD8CC]">
              <a href="tel:+12125550148" className="flex items-center gap-3 hover:text-[#D4AF37] transition-colors">
                <Phone className="w-4 h-4 text-[#C8A96A]" />
                <span className="tabular-nums">+1 (212) 555-0148</span>
              </a>
              <a
                href="mailto:concierge@aurelle-demo.example"
                className="flex items-center gap-3 hover:text-[#D4AF37] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#C8A96A]" />
                <span>concierge@aurelle-demo.example</span>
              </a>
              <div className="flex items-center gap-3 text-[#A39B8F]">
                <MapPin className="w-4 h-4 text-[#C8A96A]" />
                <span>24 Rue Saint-Honoré · Demo Salon Address</span>
              </div>
            </div>

            {/* Configurable WhatsApp Number Controls */}
            <div className="p-4 bg-[#18171B] border border-[#C8A96A]/25 rounded-sm space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-[#FAF7F2] flex items-center gap-2">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-[#C8A96A]" />
                  WhatsApp Routing Number
                </span>
                <button
                  type="button"
                  onClick={() => setShowWaEditor((v) => !v)}
                  className="text-xs text-[#C8A96A] underline underline-offset-4"
                >
                  {showWaEditor ? 'Done' : 'Configure'}
                </button>
              </div>
              {showWaEditor ? (
                <div className="flex items-center gap-2">
                  <input
                    type="tel"
                    aria-label="Configure Aurelle WhatsApp phone number"
                    value={waPhone}
                    onChange={(e) => setWaPhone(e.target.value)}
                    className="flex-1 px-3 py-1.5 text-xs font-mono bg-[#09090B] border border-[#C8A96A]/35 rounded-sm text-[#FAF7F2] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowWaEditor(false)}
                    className="p-1.5 bg-[#C8A96A] text-[#09090B] rounded-sm"
                    aria-label="Confirm WhatsApp number"
                  >
                    <Check className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <p className="text-xs font-mono text-[#A39B8F] tabular-nums">Active target: {waPhone}</p>
              )}

              <a
                href={formatWhatsAppUrl(
                  waPhone,
                  'Hello AURELLE Salon, I would like to arrange a bespoke jewellery consultation.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full py-2.5 bg-[#C8A96A] text-[#09090B] text-xs font-semibold tracking-wider uppercase rounded-sm hover:bg-[#D8BC82] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Open WhatsApp Concierge
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 bg-[#18171B] border border-white/10 rounded-sm">
              {receiptRef ? (
                <SubmissionReceipt
                  dark
                  accentClass="text-[#D4AF37]"
                  buttonClass="bg-[#C8A96A] text-[#09090B] hover:bg-[#D8BC82]"
                  title="Salon Appointment Requested"
                  summary={`Thank you, ${guestName}. Your request for ${interest} has been logged under ${receiptRef}. Our demo concierge will confirm via ${guestEmail}.`}
                  referenceId={receiptRef}
                  onReset={() => {
                    setReceiptRef(null);
                    setGuestName('');
                    setGuestEmail('');
                    setGuestPhone('');
                    setMessage('');
                  }}
                />
              ) : (
                <form onSubmit={handleConciergeSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="aur-name" className="block text-xs text-[#C4BDB1] mb-1.5">
                        Client Name
                      </label>
                      <input
                        id="aur-name"
                        type="text"
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        placeholder="Camille Laurent"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#09090B] border border-white/15 rounded-sm text-[#FAF7F2] focus:outline-none focus:border-[#C8A96A]"
                      />
                      <FieldError message={errors.guestName} />
                    </div>
                    <div>
                      <label htmlFor="aur-email" className="block text-xs text-[#C4BDB1] mb-1.5">
                        Email Address
                      </label>
                      <input
                        id="aur-email"
                        type="email"
                        value={guestEmail}
                        onChange={(e) => setGuestEmail(e.target.value)}
                        placeholder="camille@domain.com"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#09090B] border border-white/15 rounded-sm text-[#FAF7F2] focus:outline-none focus:border-[#C8A96A]"
                      />
                      <FieldError message={errors.guestEmail} />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="aur-phone" className="block text-xs text-[#C4BDB1] mb-1.5">
                        Telephone / WhatsApp
                      </label>
                      <input
                        id="aur-phone"
                        type="tel"
                        value={guestPhone}
                        onChange={(e) => setGuestPhone(e.target.value)}
                        placeholder="+1 212 555 0199"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#09090B] border border-white/15 rounded-sm text-[#FAF7F2] focus:outline-none focus:border-[#C8A96A]"
                      />
                      <FieldError message={errors.guestPhone} />
                    </div>
                    <div>
                      <label htmlFor="aur-interest" className="block text-xs text-[#C4BDB1] mb-1.5">
                        Consultation Type
                      </label>
                      <select
                        id="aur-interest"
                        value={interest}
                        onChange={(e) => setInterest(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#09090B] border border-white/15 rounded-sm text-[#FAF7F2] focus:outline-none focus:border-[#C8A96A]"
                      >
                        <option>Private Salon Viewing</option>
                        <option>Bespoke Engagement Commission</option>
                        <option>High-Jewellery Valuation</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="aur-msg" className="block text-xs text-[#C4BDB1] mb-1.5">
                      Notes or Piece Reference
                    </label>
                    <textarea
                      id="aur-msg"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Specify preferred dates, ring size, or stone cut..."
                      className="w-full px-3.5 py-2.5 text-sm bg-[#09090B] border border-white/15 rounded-sm text-[#FAF7F2] focus:outline-none focus:border-[#C8A96A]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="px-6 py-3 bg-[#C8A96A] text-[#09090B] text-xs font-semibold tracking-[0.14em] uppercase rounded-sm hover:bg-[#D8BC82] transition-colors"
                  >
                    Request Appointment
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#09090B] border-t border-white/10 py-8 pb-20 sm:pb-10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#8D857A]">
          <div>
            <span
              className="text-sm tracking-[0.2em] text-[#FAF7F2]"
              style={{ fontFamily: 'var(--font-serif-luxury)' }}
            >
              AURELLE
            </span>
            <span className="mx-2.5" aria-hidden="true">·</span>
            <span>Demonstration luxury jewellery storefront with sample catalogue items.</span>
          </div>
          <div className="flex items-center gap-5">
            <a href="tel:+12125550148" className="hover:text-[#FAF7F2] tabular-nums">
              +1 (212) 555-0148
            </a>
            <a href="mailto:concierge@aurelle-demo.example" className="hover:text-[#FAF7F2]">
              concierge@aurelle-demo.example
            </a>
          </div>
        </div>
      </footer>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedPiece && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPiece(null)}
              className="fixed inset-0 bg-black/75 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.2 }}
              role="dialog"
              aria-modal="true"
              aria-label={selectedPiece.name}
              className="relative z-10 w-full max-w-3xl bg-[#FAF7F2] text-[#141210] rounded-sm overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2"
            >
              <button
                type="button"
                onClick={() => setSelectedPiece(null)}
                aria-label="Close product details"
                className="absolute top-3 right-3 z-20 p-2 bg-[#141210]/80 text-white rounded-full hover:bg-[#141210]"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="aspect-[4/3] md:aspect-auto bg-[#111013]">
                {selectedPiece.photo ? (
                  <PhotoFrame
                    src={selectedPiece.photo}
                    alt={selectedPiece.name}
                    className="w-full h-full"
                    fallbackTitle={selectedPiece.name}
                  />
                ) : (
                  <JewelleryVectorPlate
                    variant={selectedPiece.vectorVariant}
                    title={selectedPiece.collection}
                    carat={selectedPiece.caratSpec}
                  />
                )}
              </div>

              <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="text-[11px] uppercase tracking-[0.16em] text-[#8A6F3B]">
                    {selectedPiece.collection} · {selectedPiece.metal}
                  </div>
                  <h3
                    className="text-2xl sm:text-3xl font-medium text-[#141210]"
                    style={{ fontFamily: 'var(--font-serif-luxury)' }}
                  >
                    {selectedPiece.name}
                  </h3>
                  <div className="text-lg font-semibold tabular-nums">
                    ${selectedPiece.price.toLocaleString()}
                  </div>
                  <p className="text-sm text-[#4D463E] leading-relaxed">
                    {selectedPiece.description}
                  </p>

                  <div className="pt-2 space-y-2 text-xs text-[#5E554B] border-t border-[#141210]/10">
                    <div className="flex justify-between">
                      <span>Specification</span>
                      <span className="font-medium text-[#141210]">{selectedPiece.caratSpec}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Gem Grade</span>
                      <span className="font-medium text-[#141210]">{selectedPiece.clarity}</span>
                    </div>
                    <div className="text-[11px] text-[#7D7366] pt-1">{selectedPiece.originNote}</div>
                  </div>

                  <div>
                    <span className="block text-xs font-medium text-[#141210] mb-1.5">
                      Select Dimension / Fit
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedPiece.sizes.map((sz) => (
                        <button
                          key={sz}
                          type="button"
                          onClick={() => setSelectedSize(sz)}
                          className={`px-2.5 py-1 text-xs rounded-sm border transition-colors ${
                            selectedSize === sz
                              ? 'bg-[#141210] text-white border-[#141210]'
                              : 'border-[#141210]/20 text-[#141210] hover:border-[#141210]'
                          }`}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <a
                  href={formatWhatsAppUrl(
                    waPhone,
                    `Hello AURELLE, I would like to reserve or enquire about ${selectedPiece.name} (${selectedPiece.metal}, Size: ${selectedSize}) priced at $${selectedPiece.price.toLocaleString()}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-3 bg-[#141210] text-[#FAF7F2] text-xs font-semibold tracking-[0.12em] uppercase rounded-sm hover:bg-[#2B2621] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#D4AF37]" />
                  Enquire via WhatsApp
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
