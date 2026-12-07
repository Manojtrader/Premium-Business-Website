import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Menu,
  X,
  Phone,
  Mail,
  MessageCircle,
  Check,
  SlidersHorizontal,
} from 'lucide-react';
import {
  DEMO_SITES,
  useWhatsAppConfig,
  formatWhatsAppUrl,
  isValidEmail,
} from '../data/assets';
import { PhotoFrame } from '../components/VisualPlates';
import { FieldError, SubmissionReceipt } from '../components/FormFeedback';

export default function ShowcaseHub() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { phone: waPhone, setPhone: setWaPhone, defaultPhone } = useWhatsAppConfig();
  const [waSavedToast, setWaSavedToast] = useState(false);

  // Quick agency enquiry state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [sector, setSector] = useState('Luxury Retail');
  const [brief, setBrief] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSaveWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    setWaSavedToast(true);
    setTimeout(() => setWaSavedToast(false), 2400);
  };

  const handleAgencySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!name.trim()) nextErrors.name = 'Please enter your full name.';
    if (!isValidEmail(email)) nextErrors.email = 'Please enter a valid business email.';
    if (brief.trim().length < 10)
      nextErrors.brief = 'Please share a brief summary of your project (at least 10 characters).';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmittedRef(`AV-${Math.floor(10000 + Math.random() * 90000)}`);
  };

  return (
    <div
      className="min-h-screen bg-[#F7F6F2] text-[#141413]"
      style={{ fontFamily: 'var(--font-sans-geometric)' }}
    >
      {/* Top Bar: 3-Zone Contract */}
      <header className="sticky top-0 z-40 bg-[#F7F6F2]/92 backdrop-blur-md border-b border-[#141413]/10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 h-14 sm:h-16 flex items-center justify-between gap-8">
          <Link
            to="/"
            className="text-lg font-semibold tracking-tight text-[#141413] whitespace-nowrap shrink-0"
          >
            Atelier V
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57524B]">
            <a href="#demos" className="hover:text-[#141413] transition-colors whitespace-nowrap shrink-0">
              Demonstrations
            </a>
            <a href="#systems" className="hover:text-[#141413] transition-colors whitespace-nowrap shrink-0">
              Design Systems
            </a>
            <a href="#whatsapp-config" className="hover:text-[#141413] transition-colors whitespace-nowrap shrink-0">
              WhatsApp Config
            </a>
            <a href="#agency-brief" className="hover:text-[#141413] transition-colors whitespace-nowrap shrink-0">
              Commission
            </a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#agency-brief"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-medium bg-[#141413] text-[#F7F6F2] rounded-md hover:bg-[#2A2927] transition-colors whitespace-nowrap shrink-0"
            >
              Request Custom Build
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden p-2 rounded-md text-[#141413] hover:bg-[#141413]/5"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#141413]/10 bg-[#F7F6F2] px-5 py-4 space-y-3">
            <a
              href="#demos"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-1.5 text-sm font-medium text-[#141413]"
            >
              Demonstrations
            </a>
            <a
              href="#systems"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-1.5 text-sm font-medium text-[#141413]"
            >
              Design Systems
            </a>
            <a
              href="#whatsapp-config"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-1.5 text-sm font-medium text-[#141413]"
            >
              WhatsApp Config
            </a>
            <a
              href="#agency-brief"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center w-full py-2.5 text-xs font-medium bg-[#141413] text-[#F7F6F2] rounded-md"
            >
              Request Custom Build
            </a>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="max-w-[1380px] mx-auto px-5 sm:px-8 pt-14 pb-16 sm:pt-20 sm:pb-20 border-b border-[#141413]/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8 space-y-6"
          >
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#6D675E]">
              International Web Design Portfolio · Five Independent Verticals
            </p>
            <h1
              className="text-balance font-medium tracking-tight text-[#141413] leading-[1.04]"
              style={{ fontSize: 'clamp(2.35rem, 4.4vw, 4.1rem)' }}
            >
              Five distinct brand architectures built for commercial conversion.
            </h1>
            <p className="text-base sm:text-lg text-[#524E47] max-w-2xl leading-relaxed">
              Every sector demands its own visual grammar, typographic cadence, and purchasing psychology. Explore five complete, interactive demonstration websites—each engineered as an independent digital flagship.
            </p>
          </motion.div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
            <a
              href="#demos"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#141413] text-[#F7F6F2] text-sm font-medium rounded-md hover:bg-[#2A2927] transition-colors whitespace-nowrap"
            >
              Explore All 5 Demos
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <span className="text-xs text-[#6D675E]">
              All listings, menus, and testimonials are curated demo content.
            </span>
          </div>
        </div>

        {/* Quick Route Strip */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {DEMO_SITES.map((site, idx) => (
            <Link
              key={site.id}
              to={site.route}
              className="group flex items-center justify-between p-3.5 bg-white/70 border border-[#141413]/10 rounded-lg hover:border-[#141413]/40 hover:bg-white transition-all"
            >
              <div className="min-w-0">
                <div className="text-[11px] font-mono text-[#787268] tabular-nums">
                  0{idx + 1} · {site.route}
                </div>
                <div className="text-sm font-semibold text-[#141413] truncate mt-0.5">
                  {site.brand}
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#787268] group-hover:text-[#141413] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
            </Link>
          ))}
        </div>
      </section>

      {/* Five Website Previews Grid */}
      <section id="demos" className="max-w-[1380px] mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141413]">
              Live Website Demonstrations
            </h2>
            <p className="text-sm text-[#57524B] mt-1.5">
              Select any vertical to enter its independent website experience, test filters, and submit interactive enquiries.
            </p>
          </div>
          <span className="text-xs font-mono text-[#6D675E] tabular-nums">
            5 / 5 INTERACTIVE ROUTES
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-7">
          {DEMO_SITES.map((site, index) => {
            const isLarge = index < 2;
            return (
              <motion.article
                key={site.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className={`group flex flex-col bg-white border border-[#141413]/12 rounded-xl overflow-hidden hover:border-[#141413]/35 transition-colors ${
                  isLarge ? 'lg:col-span-3' : 'lg:col-span-2'
                }`}
              >
                <Link to={site.route} className="block relative aspect-[16/9] overflow-hidden bg-neutral-900">
                  <PhotoFrame
                    src={site.heroImage}
                    alt={`${site.brand} — ${site.sector} website preview`}
                    className="w-full h-full"
                    imgClassName="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                    fallbackTitle={site.brand}
                  />
                </Link>

                <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3 text-xs text-[#6D675E]">
                      <span className="font-mono uppercase tracking-wider">{site.route}</span>
                      <span>{site.sector}</span>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-xl font-semibold tracking-tight text-[#141413]">
                        {site.brand}
                      </h3>
                      <div className="flex items-center gap-1.5" aria-label="Color palette swatches">
                        {site.palette.map((hex) => (
                          <span
                            key={hex}
                            title={hex}
                            className="w-3.5 h-3.5 rounded-full border border-[#141413]/20"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                    </div>

                    <p className="text-sm text-[#524E47] leading-relaxed">{site.summary}</p>
                  </div>

                  <div className="pt-4 border-t border-[#141413]/10 flex items-center justify-between gap-4">
                    <span className="text-xs text-[#6D675E] truncate">{site.typography}</span>
                    <Link
                      to={site.route}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#141413] text-[#F7F6F2] rounded-md hover:bg-[#2A2927] transition-colors whitespace-nowrap shrink-0"
                    >
                      Open Website
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Design System Differentiation Matrix */}
      <section id="systems" className="border-y border-[#141413]/10 bg-white py-16 sm:py-20">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141413]">
              Architectural Differentiation
            </h2>
            <p className="text-sm text-[#524E47] mt-2 leading-relaxed">
              Each demonstration operates on an isolated layout grid, color ratio, and interaction model tailored to how clients evaluate purchases in that industry.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[760px]">
              <thead>
                <tr className="border-b border-[#141413]/15 text-xs font-mono uppercase tracking-wider text-[#6D675E]">
                  <th className="py-3.5 pr-4 font-medium">Brand</th>
                  <th className="py-3.5 px-4 font-medium">Visual Identity</th>
                  <th className="py-3.5 px-4 font-medium">Type Pairing</th>
                  <th className="py-3.5 px-4 font-medium">Core Conversion Flow</th>
                  <th className="py-3.5 pl-4 font-medium text-right">Route</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#141413]/10 text-sm">
                <tr>
                  <td className="py-4 pr-4 font-semibold text-[#141413]">AURELLE</td>
                  <td className="py-4 px-4 text-[#524E47]">Obsidian, Champagne Gold, Ivory</td>
                  <td className="py-4 px-4 text-[#524E47]">Cormorant Garamond · DM Sans</td>
                  <td className="py-4 px-4 text-[#524E47]">Category Filter + Piece Drawer + WhatsApp</td>
                  <td className="py-4 pl-4 text-right font-mono text-xs">
                    <Link to="/jewellery" className="underline underline-offset-4 hover:text-black">
                      /jewellery
                    </Link>
                  </td>
                </tr>
                <tr>
                  <td className="py-4 pr-4 font-semibold text-[#141413]">ESTATEX</td>
                  <td className="py-4 px-4 text-[#524E47]">Limestone, Charcoal, Warm Bronze</td>
                  <td className="py-4 px-4 text-[#524E47]">Playfair Display · Plus Jakarta Sans</td>
                  <td className="py-4 px-4 text-[#524E47]">Property Search + Blueprint Gallery + Viewing Form</td>
                  <td className="py-4 pl-4 text-right font-mono text-xs">
                    <Link to="/real-estate" className="underline underline-offset-4 hover:text-black">
                      /real-estate
                    </Link>
                  </td>
                </tr>
                <tr>
                  <td className="py-4 pr-4 font-semibold text-[#141413]">THE ROYAL TABLE</td>
                  <td className="py-4 px-4 text-[#524E47]">Deep Walnut, Burnished Gold, Cream</td>
                  <td className="py-4 px-4 text-[#524E47]">Cormorant Garamond · Plus Jakarta Sans</td>
                  <td className="py-4 px-4 text-[#524E47]">Tasting Menu Tabs + Dietary Filter + Reservation</td>
                  <td className="py-4 pl-4 text-right font-mono text-xs">
                    <Link to="/restaurant" className="underline underline-offset-4 hover:text-black">
                      /restaurant
                    </Link>
                  </td>
                </tr>
                <tr>
                  <td className="py-4 pr-4 font-semibold text-[#141413]">IRON DISTRICT</td>
                  <td className="py-4 px-4 text-[#524E47]">Pitch Black, Charcoal, Electric Orange</td>
                  <td className="py-4 px-4 text-[#524E47]">Barlow Condensed · DM Sans</td>
                  <td className="py-4 px-4 text-[#524E47]">Tier Comparison + Coach Booking + Membership Form</td>
                  <td className="py-4 pl-4 text-right font-mono text-xs">
                    <Link to="/gym" className="underline underline-offset-4 hover:text-black">
                      /gym
                    </Link>
                  </td>
                </tr>
                <tr>
                  <td className="py-4 pr-4 font-semibold text-[#141413]">NEXORA</td>
                  <td className="py-4 px-4 text-[#524E47]">Alabaster, Slate Navy, Cobalt Blue</td>
                  <td className="py-4 px-4 text-[#524E47]">Plus Jakarta Sans · JetBrains Mono</td>
                  <td className="py-4 px-4 text-[#524E47]">Practice Specs + Case Outcomes + Lead Intake</td>
                  <td className="py-4 pl-4 text-right font-mono text-xs">
                    <Link to="/business" className="underline underline-offset-4 hover:text-black">
                      /business
                    </Link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Configurable WhatsApp Concierge Tool + Agency Lead Form */}
      <section className="max-w-[1380px] mx-auto px-5 sm:px-8 py-16 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div id="whatsapp-config" className="lg:col-span-5 space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#6D675E]">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Live Portfolio Utility</span>
            </div>
            <h2 className="text-2xl font-semibold tracking-tight text-[#141413]">
              Configurable WhatsApp Routing
            </h2>
            <p className="text-sm text-[#524E47] leading-relaxed">
              Presenting to a jewellery boutique or private client? Enter any WhatsApp business phone number below to dynamically re-route all WhatsApp enquiry buttons across the AURELLE demonstration.
            </p>
          </div>

          <form onSubmit={handleSaveWhatsApp} className="p-6 bg-white border border-[#141413]/12 rounded-xl space-y-4">
            <div>
              <label htmlFor="hub-wa-phone" className="block text-xs font-medium text-[#141413] mb-1.5">
                Target WhatsApp Number (with country code)
              </label>
              <input
                id="hub-wa-phone"
                type="tel"
                value={waPhone}
                onChange={(e) => setWaPhone(e.target.value)}
                placeholder="+15550192834"
                className="w-full px-3.5 py-2.5 text-sm font-mono bg-[#F7F6F2] border border-[#141413]/15 rounded-md focus:outline-none focus:ring-2 focus:ring-[#141413]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#141413] text-white rounded-md hover:bg-[#2A2927] transition-colors"
              >
                {waSavedToast ? <Check className="w-3.5 h-3.5" /> : null}
                {waSavedToast ? 'Number Updated' : 'Apply Number'}
              </button>
              <button
                type="button"
                onClick={() => setWaPhone(defaultPhone)}
                className="px-3 py-2 text-xs font-medium text-[#57524B] hover:text-[#141413] transition-colors"
              >
                Reset Sample
              </button>
              <a
                href={formatWhatsAppUrl(
                  waPhone,
                  'Hello, I am previewing the Atelier V portfolio demonstrations.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border border-[#141413]/20 rounded-md hover:bg-[#F7F6F2] transition-colors ml-auto"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                Test Link
              </a>
            </div>
          </form>

          <div className="pt-2 space-y-2.5 text-sm text-[#524E47]">
            <a
              href="tel:+12125550190"
              className="flex items-center gap-2.5 hover:text-[#141413] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#6D675E]" />
              <span className="tabular-nums">+1 (212) 555-0190 · Agency Desk (Demo)</span>
            </a>
            <a
              href="mailto:studio@atelierv-demo.example"
              className="flex items-center gap-2.5 hover:text-[#141413] transition-colors"
            >
              <Mail className="w-4 h-4 text-[#6D675E]" />
              <span>studio@atelierv-demo.example</span>
            </a>
          </div>
        </div>

        <div id="agency-brief" className="lg:col-span-7">
          <div className="p-6 sm:p-8 bg-white border border-[#141413]/12 rounded-xl">
            <h3 className="text-xl font-semibold tracking-tight text-[#141413]">
              Commission a Custom Brand Flagship
            </h3>
            <p className="text-sm text-[#524E47] mt-1 mb-6">
              Select your industry vertical and outline your business goals.
            </p>

            {submittedRef ? (
              <SubmissionReceipt
                title="Project Brief Logged"
                summary={`Thank you, ${name}. Your demonstration brief for ${sector} has been formatted and logged under reference ${submittedRef}.`}
                referenceId={submittedRef}
                onReset={() => {
                  setSubmittedRef(null);
                  setName('');
                  setEmail('');
                  setBrief('');
                }}
              />
            ) : (
              <form onSubmit={handleAgencySubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="agency-name" className="block text-xs font-medium text-[#141413] mb-1.5">
                      Full Name
                    </label>
                    <input
                      id="agency-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Elena Vance"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F7F6F2] border border-[#141413]/15 rounded-md focus:outline-none focus:ring-2 focus:ring-[#141413]"
                    />
                    <FieldError message={errors.name} />
                  </div>
                  <div>
                    <label htmlFor="agency-email" className="block text-xs font-medium text-[#141413] mb-1.5">
                      Business Email
                    </label>
                    <input
                      id="agency-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="elena@company.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F7F6F2] border border-[#141413]/15 rounded-md focus:outline-none focus:ring-2 focus:ring-[#141413]"
                    />
                    <FieldError message={errors.email} />
                  </div>
                </div>

                <div>
                  <label htmlFor="agency-sector" className="block text-xs font-medium text-[#141413] mb-1.5">
                    Closest Reference Sector
                  </label>
                  <select
                    id="agency-sector"
                    value={sector}
                    onChange={(e) => setSector(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F7F6F2] border border-[#141413]/15 rounded-md focus:outline-none focus:ring-2 focus:ring-[#141413]"
                  >
                    <option>Luxury Retail (Aurelle Reference)</option>
                    <option>Real Estate & Architecture (Estatex Reference)</option>
                    <option>Hospitality & Dining (Royal Table Reference)</option>
                    <option>Fitness & Wellness (Iron District Reference)</option>
                    <option>B2B & Corporate Advisory (Nexora Reference)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="agency-brief-text" className="block text-xs font-medium text-[#141413] mb-1.5">
                    Project Scope & Timeline
                  </label>
                  <textarea
                    id="agency-brief-text"
                    rows={3}
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder="Share your target launch window, key features, and desired brand direction..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F7F6F2] border border-[#141413]/15 rounded-md focus:outline-none focus:ring-2 focus:ring-[#141413]"
                  />
                  <FieldError message={errors.brief} />
                </div>

                <button
                  type="submit"
                  className="px-5 py-2.5 text-sm font-medium bg-[#141413] text-[#F7F6F2] rounded-md hover:bg-[#2A2927] transition-colors"
                >
                  Submit Portfolio Enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="border-t border-[#141413]/10 py-10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#6D675E]">
          <div>
            <span className="font-semibold text-[#141413]">Atelier V Portfolio</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>All five websites contain curated demonstration brands, sample listings, and illustrative metrics.</span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            {DEMO_SITES.map((s) => (
              <Link key={s.id} to={s.route} className="hover:text-[#141413] transition-colors">
                {s.brand}
              </Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
