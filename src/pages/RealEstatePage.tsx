import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  MapPin,
  BedDouble,
  Bath,
  Maximize2,
  X,
  Menu,
  Phone,
  Mail,
  ArrowUpRight,
  Check,
} from 'lucide-react';
import { GENERATED_IMAGES, isValidEmail, isValidPhone } from '../data/assets';
import { PhotoFrame, ArchitecturalPlate } from '../components/VisualPlates';
import { FieldError, SubmissionReceipt } from '../components/FormFeedback';

interface PropertyListing {
  id: string;
  code: string;
  title: string;
  location: string;
  region: 'Malibu' | 'Zurich' | 'Kyoto' | 'New York' | 'Aspen';
  type: 'Villa' | 'Penthouse' | 'Courtyard Residence' | 'Townhouse';
  price: number;
  beds: number;
  baths: number;
  sqft: number;
  year: number;
  architect: string;
  photo?: string;
  plateType: 'penthouse' | 'courtyard' | 'pavilion' | 'townhouse' | 'alpine';
  amenities: string[];
  summary: string;
}

const PROPERTIES: PropertyListing[] = [
  {
    id: 'est-01',
    code: 'EX-01',
    title: 'Point Dume Cantilever Villa',
    location: 'Malibu Coast, California',
    region: 'Malibu',
    type: 'Villa',
    price: 14800000,
    beds: 5,
    baths: 6,
    sqft: 6850,
    year: 2025,
    architect: 'Studio Kestrel (Demo)',
    photo: GENERATED_IMAGES.estatexHero,
    plateType: 'pavilion',
    amenities: ['75ft Infinity Pool', 'Board-Formed Concrete', 'Private Beach Path', '800-Bottle Wine Vault'],
    summary:
      'Cantilevered architectural residence crafted in board-formed concrete, honed travertine, and western red cedar overlooking coastal ridges at twilight.',
  },
  {
    id: 'est-02',
    code: 'EX-02',
    title: 'Zürichberg Glass Penthouse',
    location: 'Zürichberg, Zurich',
    region: 'Zurich',
    type: 'Penthouse',
    price: 9400000,
    beds: 4,
    baths: 4,
    sqft: 4120,
    year: 2024,
    architect: 'Atelier Lindner (Demo)',
    plateType: 'penthouse',
    amenities: ['360° Alpine Terrace', 'Private Lift Core', 'Geothermal Radiant Floor', 'Gallery Lighting'],
    summary:
      'Full-floor sky residence above Lake Zurich with triple-glazed acoustic curtain walls, Swiss oak joinery, and a cantilevered wraparound loggia.',
  },
  {
    id: 'est-03',
    code: 'EX-03',
    title: 'Higashiyama Cedar Courtyard',
    location: 'Higashiyama Ward, Kyoto',
    region: 'Kyoto',
    type: 'Courtyard Residence',
    price: 6200000,
    beds: 4,
    baths: 3,
    sqft: 3640,
    year: 2023,
    architect: 'Takeda Spatial (Demo)',
    plateType: 'courtyard',
    amenities: ['Private Moss Garden', 'Hinoki Cypress Bath', 'Tea Pavilion', 'Underfloor Heating'],
    summary:
      'Contemporary interpretation of a traditional machiya organised around a quiet moss and granite courtyard with charred cedar louvers.',
  },
  {
    id: 'est-04',
    code: 'EX-04',
    title: 'Vestry Limestone Townhouse',
    location: 'Tribeca, New York',
    region: 'New York',
    type: 'Townhouse',
    price: 18500000,
    beds: 6,
    baths: 7,
    sqft: 7400,
    year: 2025,
    architect: 'Mercer & Cole (Demo)',
    plateType: 'townhouse',
    amenities: ['Private Garage Bay', 'Atrium Skylight', 'Roof Sculpture Deck', 'Staff Suite'],
    summary:
      'Twenty-six-foot-wide limestone townhouse uniting industrial cast-iron proportions with a four-storey central lightwell.',
  },
  {
    id: 'est-05',
    code: 'EX-05',
    title: 'Red Mountain Timber Pavilion',
    location: 'Red Mountain, Aspen',
    region: 'Aspen',
    type: 'Villa',
    price: 12900000,
    beds: 5,
    baths: 6,
    sqft: 5900,
    year: 2024,
    architect: 'Nordic Alpine Lab (Demo)',
    plateType: 'alpine',
    amenities: ['Ski Locker Room', 'Cedar Wellness Sauna', 'Snow-Melt Drive', 'Panoramic Hearth'],
    summary:
      'High-altitude sanctuary anchored into granite bedrock with blackened steel trusses and uninterrupted Continental Divide sightlines.',
  },
  {
    id: 'est-06',
    code: 'EX-06',
    title: 'Seefeld Promenade Duplex',
    location: 'Seefeld, Zurich',
    region: 'Zurich',
    type: 'Penthouse',
    price: 5750000,
    beds: 3,
    baths: 3,
    sqft: 2980,
    year: 2025,
    architect: 'Vogel & Partner (Demo)',
    plateType: 'penthouse',
    amenities: ['Lakefront Berth Access', 'Acoustic Study', 'Bulthaup Kitchen', 'Concierge Desk'],
    summary:
      'Quiet double-height duplex steps from the lake promenade featuring smoked larch paneling and museum-grade environmental controls.',
  },
];

export default function RealEstatePage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [regionFilter, setRegionFilter] = useState<string>('All');
  const [typeFilter, setTypeFilter] = useState<string>('All');
  const [maxPrice, setMaxPrice] = useState<number>(20000000);
  const [minBeds, setMinBeds] = useState<number>(0);

  const [activeProperty, setActiveProperty] = useState<PropertyListing | null>(null);
  const [galleryTab, setGalleryTab] = useState<'exterior' | 'elevation'>('exterior');

  // Viewing enquiry form
  const [selectedListingId, setSelectedListingId] = useState<string>(PROPERTIES[0].id);
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROPERTIES.filter((p) => {
      const matchesQ =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.type.toLowerCase().includes(q);
      const matchesRegion = regionFilter === 'All' || p.region === regionFilter;
      const matchesType = typeFilter === 'All' || p.type === typeFilter;
      const matchesPrice = p.price <= maxPrice;
      const matchesBeds = p.beds >= minBeds;
      return matchesQ && matchesRegion && matchesType && matchesPrice && matchesBeds;
    });
  }, [searchQuery, regionFilter, typeFilter, maxPrice, minBeds]);

  const openModal = (prop: PropertyListing) => {
    setActiveProperty(prop);
    setGalleryTab(prop.photo ? 'exterior' : 'elevation');
  };

  const handleEnquireAboutProperty = (prop: PropertyListing) => {
    setSelectedListingId(prop.id);
    setActiveProperty(null);
    const el = document.getElementById('viewing-enquiry');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!clientName.trim()) next.clientName = 'Please enter your full name.';
    if (!isValidEmail(clientEmail)) next.clientEmail = 'Please provide a valid email address.';
    if (!isValidPhone(clientPhone)) next.clientPhone = 'Please enter a valid telephone number.';
    if (!preferredDate) next.preferredDate = 'Please select a preferred viewing date.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setSubmittedRef(`EX-${Math.floor(10000 + Math.random() * 90000)}`);
  };

  return (
    <div
      className="min-h-screen bg-[#F7F6F2] text-[#141413]"
      style={{ fontFamily: 'var(--font-sans-geometric)' }}
    >
      {/* Top Bar: 3-Zone Contract */}
      <header className="sticky top-0 z-40 bg-[#F7F6F2]/94 backdrop-blur-md border-b border-[#141413]/12">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 h-14 sm:h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="text-lg font-semibold tracking-[0.16em] text-[#141413] whitespace-nowrap shrink-0"
          >
            ESTATEX
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57524B]">
            <a href="#listings" className="hover:text-[#141413] transition-colors whitespace-nowrap shrink-0">
              Residences
            </a>
            <a href="#search-bar" className="hover:text-[#141413] transition-colors whitespace-nowrap shrink-0">
              Search
            </a>
            <a href="#editorial" className="hover:text-[#141413] transition-colors whitespace-nowrap shrink-0">
              Architecture
            </a>
            <a href="#viewing-enquiry" className="hover:text-[#141413] transition-colors whitespace-nowrap shrink-0">
              Private Office
            </a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#viewing-enquiry"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-medium bg-[#141413] text-[#F7F6F2] rounded-sm hover:bg-[#8C6D46] transition-colors whitespace-nowrap shrink-0"
            >
              Schedule Viewing
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="md:hidden p-2 text-[#141413]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden bg-[#F7F6F2] border-t border-[#141413]/12 px-5 py-4 space-y-3">
            <a href="#listings" onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm font-medium">
              Residences
            </a>
            <a href="#search-bar" onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm font-medium">
              Search & Filters
            </a>
            <a href="#editorial" onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm font-medium">
              Architectural Ethos
            </a>
            <a
              href="#viewing-enquiry"
              onClick={() => setMobileOpen(false)}
              className="block w-full text-center py-2.5 text-xs font-medium bg-[#141413] text-[#F7F6F2] rounded-sm"
            >
              Schedule Viewing
            </a>
          </div>
        )}
      </header>

      {/* Architectural Editorial Hero */}
      <section id="top" className="max-w-[1380px] mx-auto px-5 sm:px-8 pt-10 pb-14">
        <div className="relative rounded-sm overflow-hidden border border-[#141413]/15 aspect-[16/9] max-h-[620px] w-full">
          <PhotoFrame
            src={GENERATED_IMAGES.estatexHero}
            alt="Point Dume cantilevered architectural villa at twilight"
            className="w-full h-full"
            fallbackTitle="Estatex Flagship Residence"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6 text-[#FAF9F5]">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#D7C3A3]">
                Architectural Real Estate Monograph · Demo Portfolio
              </p>
              <h1
                className="text-balance font-normal leading-[1.06]"
                style={{
                  fontFamily: 'var(--font-serif-editorial)',
                  fontSize: 'clamp(2.1rem, 4.2vw, 3.85rem)',
                }}
              >
                Residences defined by structure, light, and provenance.
              </h1>
            </div>
            <a
              href="#listings"
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#F7F6F2] text-[#141413] text-xs font-semibold tracking-[0.12em] uppercase rounded-sm hover:bg-[#D7C3A3] transition-colors whitespace-nowrap shrink-0 self-start lg:self-end"
            >
              Explore Portfolio
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* 4-Column Architectural Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-x border-b border-[#141413]/12 bg-white">
          <div className="p-5 border-r border-b lg:border-b-0 border-[#141413]/10">
            <div className="text-xs font-mono uppercase text-[#756E64]">Active Regions</div>
            <div className="text-lg font-semibold mt-1 tabular-nums">5 Global Markets</div>
          </div>
          <div className="p-5 lg:border-r border-b lg:border-b-0 border-[#141413]/10">
            <div className="text-xs font-mono uppercase text-[#756E64]">Sample Portfolio</div>
            <div className="text-lg font-semibold mt-1 tabular-nums">$67.5M Listed</div>
          </div>
          <div className="p-5 border-r border-[#141413]/10">
            <div className="text-xs font-mono uppercase text-[#756E64]">Curation Focus</div>
            <div className="text-lg font-semibold mt-1">Modernist & Heritage</div>
          </div>
          <div className="p-5">
            <div className="text-xs font-mono uppercase text-[#756E64]">Advisory Desk</div>
            <div className="text-lg font-semibold mt-1">Private Off-Market</div>
          </div>
        </div>
      </section>

      {/* Search & Multi-Faceted Filter Bar */}
      <section id="search-bar" className="max-w-[1380px] mx-auto px-5 sm:px-8 pb-8">
        <div className="p-5 sm:p-6 bg-white border border-[#141413]/12 rounded-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end">
            <div className="lg:col-span-4">
              <label htmlFor="est-search" className="block text-[11px] font-mono uppercase text-[#6D675E] mb-1.5">
                Search Location or Residence
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-[#787268] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="est-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Malibu, Penthouse, Kyoto..."
                  className="w-full pl-9 pr-3 py-2 text-sm bg-[#F7F6F2] border border-[#141413]/15 rounded-sm focus:outline-none focus:ring-2 focus:ring-[#8C6D46]"
                />
              </div>
            </div>

            <div className="lg:col-span-2">
              <label htmlFor="est-region" className="block text-[11px] font-mono uppercase text-[#6D675E] mb-1.5">
                Region
              </label>
              <select
                id="est-region"
                value={regionFilter}
                onChange={(e) => setRegionFilter(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-[#F7F6F2] border border-[#141413]/15 rounded-sm focus:outline-none focus:ring-2 focus:ring-[#8C6D46]"
              >
                <option value="All">All Regions</option>
                <option value="Malibu">Malibu</option>
                <option value="Zurich">Zurich</option>
                <option value="Kyoto">Kyoto</option>
                <option value="New York">New York</option>
                <option value="Aspen">Aspen</option>
              </select>
            </div>

            <div className="lg:col-span-2">
              <label htmlFor="est-type" className="block text-[11px] font-mono uppercase text-[#6D675E] mb-1.5">
                Typology
              </label>
              <select
                id="est-type"
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-[#F7F6F2] border border-[#141413]/15 rounded-sm focus:outline-none focus:ring-2 focus:ring-[#8C6D46]"
              >
                <option value="All">All Types</option>
                <option value="Villa">Villa</option>
                <option value="Penthouse">Penthouse</option>
                <option value="Courtyard Residence">Courtyard Residence</option>
                <option value="Townhouse">Townhouse</option>
              </select>
            </div>

            <div className="lg:col-span-2">
              <label htmlFor="est-price" className="block text-[11px] font-mono uppercase text-[#6D675E] mb-1.5">
                Max Price
              </label>
              <select
                id="est-price"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full px-3 py-2 text-sm bg-[#F7F6F2] border border-[#141413]/15 rounded-sm focus:outline-none focus:ring-2 focus:ring-[#8C6D46]"
              >
                <option value={20000000}>Up to $20M</option>
                <option value={15000000}>Up to $15M</option>
                <option value={10000000}>Up to $10M</option>
                <option value={7000000}>Up to $7M</option>
              </select>
            </div>

            <div className="lg:col-span-2">
              <label htmlFor="est-beds" className="block text-[11px] font-mono uppercase text-[#6D675E] mb-1.5">
                Bedrooms
              </label>
              <select
                id="est-beds"
                value={minBeds}
                onChange={(e) => setMinBeds(Number(e.target.value))}
                className="w-full px-3 py-2 text-sm bg-[#F7F6F2] border border-[#141413]/15 rounded-sm focus:outline-none focus:ring-2 focus:ring-[#8C6D46]"
              >
                <option value={0}>Any Bedrooms</option>
                <option value={4}>4+ Bedrooms</option>
                <option value={5}>5+ Bedrooms</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Listings Grid */}
      <section id="listings" className="max-w-[1380px] mx-auto px-5 sm:px-8 pb-20">
        <div className="flex items-center justify-between mb-8">
          <h2
            className="text-2xl sm:text-3xl font-normal"
            style={{ fontFamily: 'var(--font-serif-editorial)' }}
          >
            Selected Residences
          </h2>
          <span className="text-xs font-mono text-[#6D675E] tabular-nums">
            {filtered.length} OF {PROPERTIES.length} SAMPLE PROPERTIES
          </span>
        </div>

        {filtered.length === 0 ? (
          <div className="p-14 bg-white border border-[#141413]/12 rounded-sm text-center space-y-3">
            <p className="text-base text-[#57524B]">No residences match your current search criteria.</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setRegionFilter('All');
                setTypeFilter('All');
                setMaxPrice(20000000);
                setMinBeds(0);
              }}
              className="px-4 py-2 text-xs font-medium bg-[#141413] text-[#F7F6F2] rounded-sm"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((prop) => (
              <article
                key={prop.id}
                className="group bg-white border border-[#141413]/12 rounded-sm overflow-hidden flex flex-col hover:border-[#8C6D46] transition-colors"
              >
                <button
                  type="button"
                  onClick={() => openModal(prop)}
                  className="block w-full aspect-[4/3] overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6D46]"
                >
                  {prop.photo ? (
                    <PhotoFrame
                      src={prop.photo}
                      alt={prop.title}
                      className="w-full h-full"
                      imgClassName="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                      fallbackTitle={prop.title}
                    />
                  ) : (
                    <ArchitecturalPlate
                      code={prop.code}
                      type={prop.plateType}
                      elevationLabel={`${prop.region.toUpperCase()} · ${prop.year}`}
                    />
                  )}
                </button>

                <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-xs text-[#6D675E]">
                      <span className="font-mono">{prop.code} · {prop.type}</span>
                      <span className="font-mono tabular-nums">${(prop.price / 1000000).toFixed(2)}M</span>
                    </div>

                    <h3
                      className="text-xl font-normal text-[#141413]"
                      style={{ fontFamily: 'var(--font-serif-editorial)' }}
                    >
                      {prop.title}
                    </h3>

                    <p className="flex items-center gap-1.5 text-xs text-[#57524B]">
                      <MapPin className="w-3.5 h-3.5 text-[#8C6D46]" />
                      {prop.location}
                    </p>

                    <p className="text-sm text-[#57524B] line-clamp-2 leading-relaxed pt-1">
                      {prop.summary}
                    </p>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-[#141413]/10">
                    <div className="flex items-center justify-between text-xs font-mono text-[#4A463F] tabular-nums">
                      <span className="flex items-center gap-1.5">
                        <BedDouble className="w-3.5 h-3.5 text-[#8C6D46]" />
                        {prop.beds} Beds
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Bath className="w-3.5 h-3.5 text-[#8C6D46]" />
                        {prop.baths} Baths
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Maximize2 className="w-3.5 h-3.5 text-[#8C6D46]" />
                        {prop.sqft.toLocaleString()} sq ft
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openModal(prop)}
                        className="flex-1 py-2 text-xs font-medium bg-[#141413] text-[#F7F6F2] rounded-sm hover:bg-[#8C6D46] transition-colors"
                      >
                        View Monograph
                      </button>
                      <button
                        type="button"
                        onClick={() => handleEnquireAboutProperty(prop)}
                        className="px-3.5 py-2 text-xs font-medium border border-[#141413]/20 text-[#141413] rounded-sm hover:bg-[#F7F6F2] transition-colors"
                      >
                        Enquire
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Architectural Advisory Editorial Band */}
      <section id="editorial" className="bg-[#141413] text-[#F7F6F2] py-16 sm:py-20">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#C5A47E]">
              Editorial Representation · Sample Agency Copy
            </p>
            <h2
              className="text-3xl sm:text-4xl font-normal leading-tight text-balance"
              style={{ fontFamily: 'var(--font-serif-editorial)' }}
            >
              Every residence is catalogued with architectural rigor.
            </h2>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm text-[#CFCAC0]">
            <div className="p-5 border border-white/12 rounded-sm space-y-2">
              <div className="text-xs font-mono text-[#C5A47E]">01. PROVENANCE</div>
              <p className="leading-relaxed">
                Complete structural dossiers, material schedules, and original studio drawings verified prior to listing.
              </p>
            </div>
            <div className="p-5 border border-white/12 rounded-sm space-y-2">
              <div className="text-xs font-mono text-[#C5A47E]">02. DISCRETION</div>
              <p className="leading-relaxed">
                Private off-market introductions coordinated directly between principal buyers and architectural estates.
              </p>
            </div>
            <div className="p-5 border border-white/12 rounded-sm space-y-2">
              <div className="text-xs font-mono text-[#C5A47E]">03. ADVISORY</div>
              <p className="leading-relaxed">
                Cross-border legal and structural inspection coordination across North America, Europe, and Japan.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Viewing Enquiry Form */}
      <section id="viewing-enquiry" className="max-w-[1380px] mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#8C6D46]">
              Private Client Desk
            </p>
            <h2
              className="text-3xl font-normal"
              style={{ fontFamily: 'var(--font-serif-editorial)' }}
            >
              Request a Private Viewing or Dossier
            </h2>
            <p className="text-sm text-[#57524B] leading-relaxed">
              Select a sample residence to receive its floorplan package or schedule an architectural tour with our demonstration advisory team.
            </p>

            <div className="space-y-3 pt-2 text-sm text-[#3A3732]">
              <a href="tel:+13105550174" className="flex items-center gap-3 hover:text-[#8C6D46]">
                <Phone className="w-4 h-4 text-[#8C6D46]" />
                <span className="tabular-nums">+1 (310) 555-0174</span>
              </a>
              <a href="mailto:private@estatex-demo.example" className="flex items-center gap-3 hover:text-[#8C6D46]">
                <Mail className="w-4 h-4 text-[#8C6D46]" />
                <span>private@estatex-demo.example</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 bg-white border border-[#141413]/12 rounded-sm">
              {submittedRef ? (
                <SubmissionReceipt
                  title="Viewing Request Confirmed"
                  summary={`Thank you, ${clientName}. Your private viewing request for ${
                    PROPERTIES.find((p) => p.id === selectedListingId)?.title
                  } on ${preferredDate} has been logged under ${submittedRef}.`}
                  referenceId={submittedRef}
                  buttonClass="bg-[#141413] text-[#F7F6F2] hover:bg-[#8C6D46]"
                  onReset={() => {
                    setSubmittedRef(null);
                    setClientName('');
                    setClientEmail('');
                    setClientPhone('');
                    setPreferredDate('');
                    setNotes('');
                  }}
                />
              ) : (
                <form onSubmit={handleEnquirySubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="est-prop-select" className="block text-xs font-medium mb-1.5">
                        Selected Residence
                      </label>
                      <select
                        id="est-prop-select"
                        value={selectedListingId}
                        onChange={(e) => setSelectedListingId(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F7F6F2] border border-[#141413]/15 rounded-sm focus:outline-none focus:ring-2 focus:ring-[#8C6D46]"
                      >
                        {PROPERTIES.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.code} · {p.title} (${(p.price / 1000000).toFixed(2)}M)
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="est-date" className="block text-xs font-medium mb-1.5">
                        Preferred Viewing Date
                      </label>
                      <input
                        id="est-date"
                        type="date"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F7F6F2] border border-[#141413]/15 rounded-sm focus:outline-none focus:ring-2 focus:ring-[#8C6D46]"
                      />
                      <FieldError message={errors.preferredDate} />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label htmlFor="est-name" className="block text-xs font-medium mb-1.5">
                        Full Name
                      </label>
                      <input
                        id="est-name"
                        type="text"
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="Marcus Sterling"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F7F6F2] border border-[#141413]/15 rounded-sm focus:outline-none focus:ring-2 focus:ring-[#8C6D46]"
                      />
                      <FieldError message={errors.clientName} />
                    </div>
                    <div>
                      <label htmlFor="est-email" className="block text-xs font-medium mb-1.5">
                        Email
                      </label>
                      <input
                        id="est-email"
                        type="email"
                        value={clientEmail}
                        onChange={(e) => setClientEmail(e.target.value)}
                        placeholder="marcus@domain.com"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F7F6F2] border border-[#141413]/15 rounded-sm focus:outline-none focus:ring-2 focus:ring-[#8C6D46]"
                      />
                      <FieldError message={errors.clientEmail} />
                    </div>
                    <div>
                      <label htmlFor="est-phone" className="block text-xs font-medium mb-1.5">
                        Telephone
                      </label>
                      <input
                        id="est-phone"
                        type="tel"
                        value={clientPhone}
                        onChange={(e) => setClientPhone(e.target.value)}
                        placeholder="+1 310 555 0144"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F7F6F2] border border-[#141413]/15 rounded-sm focus:outline-none focus:ring-2 focus:ring-[#8C6D46]"
                      />
                      <FieldError message={errors.clientPhone} />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="est-notes" className="block text-xs font-medium mb-1.5">
                      Additional Requirements
                    </label>
                    <textarea
                      id="est-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Request floorplan PDF, structural survey, or virtual walkthrough..."
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F7F6F2] border border-[#141413]/15 rounded-sm focus:outline-none focus:ring-2 focus:ring-[#8C6D46]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="px-6 py-3 bg-[#141413] text-[#F7F6F2] text-xs font-semibold tracking-[0.12em] uppercase rounded-sm hover:bg-[#8C6D46] transition-colors"
                  >
                    Submit Viewing Request
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#141413]/12 py-8 pb-20 sm:pb-10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#6D675E]">
          <div>
            <span className="font-semibold tracking-[0.14em] text-[#141413]">ESTATEX</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>Demonstration architectural real estate showcase. All sample properties are illustrative.</span>
          </div>
          <div className="flex items-center gap-5">
            <a href="tel:+13105550174" className="hover:text-[#141413] tabular-nums">
              +1 (310) 555-0174
            </a>
            <a href="mailto:private@estatex-demo.example" className="hover:text-[#141413]">
              private@estatex-demo.example
            </a>
          </div>
        </div>
      </footer>

      {/* Property Detail Monograph Modal */}
      <AnimatePresence>
        {activeProperty && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveProperty(null)}
              className="fixed inset-0 bg-black/70 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              role="dialog"
              aria-modal="true"
              aria-label={activeProperty.title}
              className="relative z-10 w-full max-w-4xl bg-[#F7F6F2] text-[#141413] rounded-sm overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-[#141413]/12 bg-white">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-[#8C6D46]">{activeProperty.code}</span>
                  <span className="text-sm font-semibold">{activeProperty.title}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProperty(null)}
                  aria-label="Close property monograph"
                  className="p-1.5 hover:bg-[#F7F6F2] rounded-sm"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                {activeProperty.photo && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setGalleryTab('exterior')}
                      className={`px-3 py-1.5 text-xs font-medium rounded-sm ${
                        galleryTab === 'exterior'
                          ? 'bg-[#141413] text-white'
                          : 'bg-white border border-[#141413]/15 text-[#57524B]'
                      }`}
                    >
                      Twilight Photograph
                    </button>
                    <button
                      type="button"
                      onClick={() => setGalleryTab('elevation')}
                      className={`px-3 py-1.5 text-xs font-medium rounded-sm ${
                        galleryTab === 'elevation'
                          ? 'bg-[#141413] text-white'
                          : 'bg-white border border-[#141413]/15 text-[#57524B]'
                      }`}
                    >
                      Architectural Plate
                    </button>
                  </div>
                )}

                <div className="aspect-[16/9] rounded-sm overflow-hidden border border-[#141413]/12">
                  {galleryTab === 'exterior' && activeProperty.photo ? (
                    <PhotoFrame
                      src={activeProperty.photo}
                      alt={activeProperty.title}
                      className="w-full h-full"
                      fallbackTitle={activeProperty.title}
                    />
                  ) : (
                    <ArchitecturalPlate
                      code={activeProperty.code}
                      type={activeProperty.plateType}
                      elevationLabel={`${activeProperty.region.toUpperCase()} · ${activeProperty.sqft.toLocaleString()} SQ FT`}
                    />
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  <div className="md:col-span-7 space-y-4">
                    <h3
                      className="text-2xl font-normal"
                      style={{ fontFamily: 'var(--font-serif-editorial)' }}
                    >
                      ${activeProperty.price.toLocaleString()} · {activeProperty.location}
                    </h3>
                    <p className="text-sm text-[#4A463F] leading-relaxed">
                      {activeProperty.summary}
                    </p>
                    <div className="text-xs text-[#6D675E] font-mono">
                      Architect: {activeProperty.architect} · Completed {activeProperty.year}
                    </div>
                  </div>

                  <div className="md:col-span-5 bg-white p-5 border border-[#141413]/10 rounded-sm space-y-3">
                    <div className="text-xs font-mono uppercase text-[#8C6D46]">Key Amenities</div>
                    <ul className="space-y-2 text-sm">
                      {activeProperty.amenities.map((am) => (
                        <li key={am} className="flex items-center gap-2">
                          <Check className="w-3.5 h-3.5 text-[#8C6D46] shrink-0" />
                          <span>{am}</span>
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={() => handleEnquireAboutProperty(activeProperty)}
                      className="mt-4 w-full py-2.5 bg-[#141413] text-[#F7F6F2] text-xs font-semibold uppercase tracking-wider rounded-sm hover:bg-[#8C6D46] transition-colors"
                    >
                      Arrange Private Viewing
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
