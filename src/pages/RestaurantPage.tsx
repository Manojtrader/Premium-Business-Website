import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Clock,
  MapPin,
  Phone,
  Mail,
  Menu,
  X,
  Utensils,
  Wine,
  Calendar,
} from 'lucide-react';
import { GENERATED_IMAGES, isValidEmail, isValidPhone } from '../data/assets';
import { PhotoFrame } from '../components/VisualPlates';
import { FieldError, SubmissionReceipt } from '../components/FormFeedback';

type MenuCategory = 'Tasting Menu' | 'À La Carte' | 'Cellar & Pairings' | 'Pastry';
type DietaryFilter = 'All' | 'Signature' | 'Vegetarian' | 'Gluten-Free';

interface DishItem {
  id: string;
  category: MenuCategory;
  name: string;
  description: string;
  pairing: string;
  price: number;
  dietary: Exclude<DietaryFilter, 'All'>[];
}

const MENU_ITEMS: DishItem[] = [
  {
    id: 'rt-01',
    category: 'Tasting Menu',
    name: 'Hokkaido Scallop Crudo & White Truffle Dashi',
    description: 'Hand-dived scallop, aged kombu consommé, charred leek oil, shaved Alba truffle.',
    pairing: '2018 Billecart-Salmon Cuvée Nicolas François',
    price: 42,
    dietary: ['Signature', 'Gluten-Free'],
  },
  {
    id: 'rt-02',
    category: 'Tasting Menu',
    name: 'Dry-Aged Duck Breast over Hearth Grapevine',
    description: 'Fourteen-day crown aged duck, smoked blackberry reduction, glazed salsify.',
    pairing: '2017 Domaine Dujac Morey-Saint-Denis',
    price: 68,
    dietary: ['Signature', 'Gluten-Free'],
  },
  {
    id: 'rt-03',
    category: 'Tasting Menu',
    name: 'Salt-Baked Celeriac & Morel Mille-Feuille',
    description: 'Slow-roasted celeriac ribbons, wild wood morels, brown-butter hazelnut emulsion.',
    pairing: '2020 Domaine Leflaive Puligny-Montrachet',
    price: 46,
    dietary: ['Vegetarian'],
  },
  {
    id: 'rt-04',
    category: 'À La Carte',
    name: 'Charcoal-Seared Dover Sole Meunière',
    description: 'Wild Atlantic sole, clarified Normandy butter, preserved Meyer lemon, caper leaf.',
    pairing: '2019 Raveneau Chablis Premier Cru',
    price: 78,
    dietary: ['Signature', 'Gluten-Free'],
  },
  {
    id: 'rt-05',
    category: 'À La Carte',
    name: 'A5 Miyazaki Striploin & Bone Marrow Jus',
    description: 'Binchotan-finished striploin, black garlic purée, crispy shallot tartlet.',
    pairing: '2015 Château Montrose Saint-Estèphe',
    price: 115,
    dietary: ['Signature'],
  },
  {
    id: 'rt-06',
    category: 'À La Carte',
    name: 'Heirloom Beetroot & Smoked Goat Curd Tart',
    description: 'Buckwheat pastry shell, pickled elderberry, aged balsamic reduction.',
    pairing: '2021 Pascal Cotat Sancerre Les Monts Damnés',
    price: 34,
    dietary: ['Vegetarian', 'Gluten-Free'],
  },
  {
    id: 'rt-07',
    category: 'Cellar & Pairings',
    name: 'Grand Cru Sommelier Flight (6 Pours)',
    description: 'Curated progression spanning Champagne, White Burgundy, Northern Rhône, and Sauternes.',
    pairing: '75ml tasting pours selected tableside',
    price: 165,
    dietary: ['Signature', 'Vegetarian', 'Gluten-Free'],
  },
  {
    id: 'rt-08',
    category: 'Cellar & Pairings',
    name: 'Botanical Zero-Proof Pairing (5 Infusions)',
    description: 'Cold-distilled verjus, roasted oolong kombucha, smoked fig leaf, toasted barley tea.',
    pairing: 'Crafted daily in the cellar laboratory',
    price: 85,
    dietary: ['Vegetarian', 'Gluten-Free'],
  },
  {
    id: 'rt-09',
    category: 'Pastry',
    name: 'Valrhona 70% Guanaja & Smoked Tonka Tart',
    description: 'Warm dark ganache, roasted buckwheat praline ice cream, gold-leaf cacao nib.',
    pairing: '1998 Château d’Yquem (50ml)',
    price: 28,
    dietary: ['Signature', 'Vegetarian'],
  },
  {
    id: 'rt-10',
    category: 'Pastry',
    name: 'Poached Quince & Saffron Sabayon',
    description: 'Late-harvest quince, crisp almond tuile, cardamom blossom sorbet.',
    pairing: '2018 Kracher Beerenauslese Cuvée',
    price: 24,
    dietary: ['Vegetarian', 'Gluten-Free'],
  },
];

const MENU_TABS: MenuCategory[] = ['Tasting Menu', 'À La Carte', 'Cellar & Pairings', 'Pastry'];
const DIETARY_FILTERS: DietaryFilter[] = ['All', 'Signature', 'Vegetarian', 'Gluten-Free'];

const ROOM_SPACES = [
  {
    id: 'room-1',
    title: 'The Main Walnut Dining Room',
    capacity: '38 Covers',
    detail: 'Hand-rubbed American walnut paneling, antique brass sconces, and custom acoustic drapery.',
  },
  {
    id: 'room-2',
    title: 'The Hearth Counter',
    capacity: '8 Chef Seats',
    detail: 'Front-row limestone pass overlooking the wood-fired hearth and plating station.',
  },
  {
    id: 'room-3',
    title: 'The Sovereign Vault',
    capacity: '14 Private Guests',
    detail: 'Candlelit private dining salon adjacent to the 1,200-label temperature-controlled cellar.',
  },
];

export default function RestaurantPage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('Tasting Menu');
  const [dietary, setDietary] = useState<DietaryFilter>('All');

  // Reservation form state
  const [resDate, setResDate] = useState('');
  const [resTime, setResTime] = useState('19:30');
  const [partySize, setPartySize] = useState('2 Guests');
  const [seating, setSeating] = useState('Main Walnut Room');
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [dietaryNotes, setDietaryNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [bookingRef, setBookingRef] = useState<string | null>(null);

  const visibleDishes = MENU_ITEMS.filter((item) => {
    const matchCat = item.category === activeCategory;
    const matchDiet = dietary === 'All' || item.dietary.includes(dietary);
    return matchCat && matchDiet;
  });

  const handleReservationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!resDate) next.resDate = 'Please select your dining date.';
    if (!guestName.trim()) next.guestName = 'Please enter the reservation name.';
    if (!isValidEmail(guestEmail)) next.guestEmail = 'Please enter a valid email address.';
    if (!isValidPhone(guestPhone)) next.guestPhone = 'Please enter a valid telephone number.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setBookingRef(`TRT-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  return (
    <div
      className="min-h-screen bg-[#18100C] text-[#F3ECE1]"
      style={{ fontFamily: 'var(--font-sans-geometric)' }}
    >
      {/* Top Bar: 3-Zone Contract */}
      <header className="sticky top-0 z-40 bg-[#18100C]/94 backdrop-blur-md border-b border-[#D6A85E]/20">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 h-14 sm:h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="text-xl font-medium tracking-[0.12em] text-[#F3ECE1] whitespace-nowrap shrink-0"
            style={{ fontFamily: 'var(--font-serif-luxury)' }}
          >
            THE ROYAL TABLE
          </a>

          <nav className="hidden md:flex items-center gap-7 text-xs tracking-[0.14em] uppercase text-[#CBBBA8]">
            <a href="#menu" className="hover:text-[#D6A85E] transition-colors whitespace-nowrap shrink-0">
              Menu
            </a>
            <a href="#gallery" className="hover:text-[#D6A85E] transition-colors whitespace-nowrap shrink-0">
              Dining Room
            </a>
            <a href="#chef" className="hover:text-[#D6A85E] transition-colors whitespace-nowrap shrink-0">
              The Chef
            </a>
            <a href="#hours" className="hover:text-[#D6A85E] transition-colors whitespace-nowrap shrink-0">
              Hours
            </a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#reserve"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold tracking-wider uppercase bg-[#D6A85E] text-[#18100C] rounded-sm hover:bg-[#E5BE7D] transition-colors whitespace-nowrap shrink-0"
            >
              Reserve Table
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="md:hidden p-2 text-[#F3ECE1]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden bg-[#211611] border-t border-[#D6A85E]/20 px-5 py-4 space-y-3">
            <a href="#menu" onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm">
              Seasonal Menu
            </a>
            <a href="#gallery" onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm">
              Dining Room
            </a>
            <a href="#chef" onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm">
              Chef Introduction
            </a>
            <a
              href="#reserve"
              onClick={() => setMobileOpen(false)}
              className="block w-full text-center py-2.5 text-xs font-semibold uppercase tracking-wider bg-[#D6A85E] text-[#18100C] rounded-sm"
            >
              Reserve Table
            </a>
          </div>
        )}
      </header>

      {/* Chiaroscuro Hero */}
      <section id="top" className="max-w-[1360px] mx-auto px-5 sm:px-8 py-12 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 flex flex-col justify-between space-y-8 py-2"
          >
            <div className="space-y-5">
              <p className="text-xs tracking-[0.22em] uppercase text-[#D6A85E]">
                Wood-Fire Gastronomy · Demo Dining Room
              </p>
              <h1
                className="text-balance font-normal leading-[1.04] text-[#F3ECE1]"
                style={{
                  fontFamily: 'var(--font-serif-luxury)',
                  fontSize: 'clamp(2.5rem, 4.5vw, 4.3rem)',
                }}
              >
                An evening paced by open hearth and cellar.
              </h1>
              <p className="text-sm sm:text-base text-[#CBBBA8] leading-relaxed max-w-md">
                Seven-course seasonal tasting menus and rare vintage pairings served nightly inside our walnut-paneled dining room.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap gap-3">
                <a
                  href="#reserve"
                  className="px-6 py-3 bg-[#D6A85E] text-[#18100C] text-xs font-semibold tracking-[0.14em] uppercase rounded-sm hover:bg-[#E5BE7D] transition-colors whitespace-nowrap"
                >
                  Reserve a Table
                </a>
                <a
                  href="#menu"
                  className="px-6 py-3 border border-[#D6A85E]/45 text-[#F3ECE1] text-xs font-medium tracking-[0.14em] uppercase rounded-sm hover:bg-[#D6A85E]/10 transition-colors whitespace-nowrap"
                >
                  View Tasting Menu
                </a>
              </div>
              <p className="text-xs text-[#A3927F]">
                Dinner Service Wednesday – Sunday · 17:30 to 23:00
              </p>
            </div>
          </motion.div>

          <div className="lg:col-span-7">
            <div className="aspect-[16/9] lg:h-full rounded-sm overflow-hidden border border-[#D6A85E]/25">
              <PhotoFrame
                src={GENERATED_IMAGES.royalTableHero}
                alt="Candlelit fine dining table in dark walnut salon at The Royal Table"
                className="w-full h-full"
                fallbackTitle="The Royal Table Dining Room"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Menu Section */}
      <section id="menu" className="bg-[#211611] py-16 sm:py-24 border-y border-[#D6A85E]/15">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
            <p className="text-xs tracking-[0.2em] uppercase text-[#D6A85E]">
              Autumn–Winter Sample Menu
            </p>
            <h2
              className="text-3xl sm:text-5xl font-normal text-[#F3ECE1]"
              style={{ fontFamily: 'var(--font-serif-luxury)' }}
            >
              Culinary Archive & Cellar
            </h2>
          </div>

          {/* Category Tabs & Dietary Selector */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 pb-8 border-b border-[#D6A85E]/20">
            <div className="flex flex-wrap justify-center gap-1.5 p-1 bg-[#18100C] rounded-sm border border-[#D6A85E]/15">
              {MENU_TABS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveCategory(tab)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                    activeCategory === tab
                      ? 'bg-[#D6A85E] text-[#18100C]'
                      : 'text-[#CBBBA8] hover:text-[#F3ECE1]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              {DIETARY_FILTERS.map((df) => (
                <button
                  key={df}
                  type="button"
                  onClick={() => setDietary(df)}
                  className={`px-3 py-1.5 text-xs rounded-sm border transition-colors whitespace-nowrap ${
                    dietary === df
                      ? 'border-[#D6A85E] text-[#D6A85E] bg-[#D6A85E]/10'
                      : 'border-white/10 text-[#A3927F] hover:text-[#F3ECE1]'
                  }`}
                >
                  {df}
                </button>
              ))}
            </div>
          </div>

          {/* Menu List */}
          {visibleDishes.length === 0 ? (
            <div className="py-12 text-center space-y-3">
              <p className="text-sm text-[#CBBBA8]">No dishes match that dietary filter in this section.</p>
              <button
                type="button"
                onClick={() => setDietary('All')}
                className="px-4 py-2 text-xs font-medium bg-[#D6A85E] text-[#18100C] rounded-sm"
              >
                Show All Courses
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[#D6A85E]/15">
              {visibleDishes.map((dish) => (
                <div
                  key={dish.id}
                  className="py-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                >
                  <div className="space-y-1.5 max-w-2xl">
                    <div className="flex flex-wrap items-baseline gap-3">
                      <h3
                        className="text-xl sm:text-2xl font-normal text-[#F3ECE1]"
                        style={{ fontFamily: 'var(--font-serif-luxury)' }}
                      >
                        {dish.name}
                      </h3>
                      <span className="text-[11px] uppercase tracking-widest text-[#D6A85E]">
                        {dish.dietary.join(' · ')}
                      </span>
                    </div>
                    <p className="text-sm text-[#CBBBA8] leading-relaxed">{dish.description}</p>
                    <p className="text-xs text-[#A3927F] flex items-center gap-1.5 pt-0.5">
                      <Wine className="w-3.5 h-3.5 text-[#D6A85E]" />
                      <span>Pairing: {dish.pairing}</span>
                    </p>
                  </div>
                  <div className="text-lg font-medium tabular-nums text-[#D6A85E] shrink-0">
                    ${dish.price}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Dining Room Gallery & Chef Introduction */}
      <section id="gallery" className="max-w-[1360px] mx-auto px-5 sm:px-8 py-16 sm:py-24 space-y-20">
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-[#D6A85E]">Interior Architecture</p>
              <h2
                className="text-3xl sm:text-4xl font-normal mt-1"
                style={{ fontFamily: 'var(--font-serif-luxury)' }}
              >
                Three Intimate Rooms
              </h2>
            </div>
            <span className="text-xs text-[#A3927F]">60 Total Seats · Private Vault Available</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-6 aspect-[16/10] lg:aspect-auto rounded-sm overflow-hidden border border-[#D6A85E]/25">
              <PhotoFrame
                src={GENERATED_IMAGES.royalTableHero}
                alt="Evening service inside The Royal Table walnut dining room"
                className="w-full h-full"
                fallbackTitle="Main Dining Room"
              />
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 gap-4">
              {ROOM_SPACES.map((room, idx) => (
                <div
                  key={room.id}
                  className="p-6 bg-[#211611] border border-[#D6A85E]/20 rounded-sm flex flex-col justify-between gap-2"
                >
                  <div className="flex items-center justify-between text-xs uppercase tracking-widest text-[#D6A85E]">
                    <span>0{idx + 1}. Salon</span>
                    <span className="tabular-nums">{room.capacity}</span>
                  </div>
                  <h3
                    className="text-2xl font-normal text-[#F3ECE1]"
                    style={{ fontFamily: 'var(--font-serif-luxury)' }}
                  >
                    {room.title}
                  </h3>
                  <p className="text-sm text-[#CBBBA8] leading-relaxed">{room.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Chef Introduction */}
        <div
          id="chef"
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center p-8 sm:p-12 bg-[#211611] border border-[#D6A85E]/20 rounded-sm"
        >
          <div className="lg:col-span-4 flex flex-col items-center justify-center p-8 bg-[#18100C] border border-[#D6A85E]/25 rounded-sm text-center space-y-4">
            <div className="w-24 h-24 rounded-full border border-[#D6A85E]/60 flex items-center justify-center">
              <Utensils className="w-8 h-8 text-[#D6A85E]" />
            </div>
            <div>
              <div
                className="text-2xl text-[#F3ECE1]"
                style={{ fontFamily: 'var(--font-serif-luxury)' }}
              >
                Chef Henri Moreau
              </div>
              <div className="text-xs uppercase tracking-[0.16em] text-[#D6A85E] mt-1">
                Culinary Director (Demo Profile)
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-4">
            <p className="text-xs tracking-[0.2em] uppercase text-[#D6A85E]">From the Hearth</p>
            <h3
              className="text-3xl sm:text-4xl font-normal leading-snug"
              style={{ fontFamily: 'var(--font-serif-luxury)' }}
            >
              “Classical French sauces anchored by smoke, fermentation, and restraint.”
            </h3>
            <p className="text-sm sm:text-base text-[#CBBBA8] leading-relaxed">
              Trained across Lyon and Copenhagen before founding this demonstration dining concept, Chef Henri Moreau builds each seasonal menu around single-estate micro-harvests, dry-aged coastal fish, and reductions finished over white oak embers.
            </p>
          </div>
        </div>
      </section>

      {/* Hours, Location & Table Reservation Enquiry */}
      <section id="hours" className="bg-[#120C09] py-16 sm:py-24 border-t border-[#D6A85E]/15">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs tracking-[0.2em] uppercase text-[#D6A85E]">Visit & Hours</p>
            <h2
              className="text-3xl sm:text-4xl font-normal"
              style={{ fontFamily: 'var(--font-serif-luxury)' }}
            >
              Location & Service Hours
            </h2>

            <div className="space-y-4 text-sm text-[#CBBBA8]">
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#D6A85E] mt-1 shrink-0" />
                <div className="space-y-1">
                  <p className="font-medium text-[#F3ECE1]">Dinner Service</p>
                  <p>Wednesday – Saturday: 17:30 – 23:00</p>
                  <p>Sunday Tasting Salon: 17:00 – 21:30</p>
                  <p className="text-xs text-[#A3927F]">Closed Monday & Tuesday</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#D6A85E] mt-1 shrink-0" />
                <div>
                  <p className="font-medium text-[#F3ECE1]">18 Berkeley Mews, Mayfair</p>
                  <p className="text-xs text-[#A3927F]">Sample Hospitality Address (Demo)</p>
                </div>
              </div>

              <a href="tel:+442079460192" className="flex items-center gap-3 hover:text-[#D6A85E]">
                <Phone className="w-4 h-4 text-[#D6A85E]" />
                <span className="tabular-nums">+44 20 7946 0192</span>
              </a>

              <a
                href="mailto:reservations@royaltable-demo.example"
                className="flex items-center gap-3 hover:text-[#D6A85E]"
              >
                <Mail className="w-4 h-4 text-[#D6A85E]" />
                <span>reservations@royaltable-demo.example</span>
              </a>
            </div>
          </div>

          <div id="reserve" className="lg:col-span-7">
            <div className="p-6 sm:p-8 bg-[#211611] border border-[#D6A85E]/25 rounded-sm">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#D6A85E] mb-2">
                <Calendar className="w-3.5 h-3.5" />
                <span>Table Reservation Enquiry</span>
              </div>
              <h3
                className="text-2xl font-normal text-[#F3ECE1] mb-6"
                style={{ fontFamily: 'var(--font-serif-luxury)' }}
              >
                Request Your Evening Table
              </h3>

              {bookingRef ? (
                <SubmissionReceipt
                  dark
                  accentClass="text-[#D6A85E]"
                  buttonClass="bg-[#D6A85E] text-[#18100C] hover:bg-[#E5BE7D]"
                  title="Table Request Received"
                  summary={`We have logged a demonstration table request for ${partySize} on ${resDate} at ${resTime} (${seating}) under ${guestName}.`}
                  referenceId={bookingRef}
                  onReset={() => {
                    setBookingRef(null);
                    setGuestName('');
                    setGuestEmail('');
                    setGuestPhone('');
                    setDietaryNotes('');
                  }}
                />
              ) : (
                <form onSubmit={handleReservationSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label htmlFor="rt-date" className="block text-xs text-[#CBBBA8] mb-1.5">
                        Date
                      </label>
                      <input
                        id="rt-date"
                        type="date"
                        value={resDate}
                        onChange={(e) => setResDate(e.target.value)}
                        className="w-full px-3 py-2.5 text-sm bg-[#18100C] border border-[#D6A85E]/25 rounded-sm text-[#F3ECE1] focus:outline-none focus:border-[#D6A85E]"
                      />
                      <FieldError message={errors.resDate} />
                    </div>
                    <div>
                      <label htmlFor="rt-time" className="block text-xs text-[#CBBBA8] mb-1.5">
                        Seating Time
                      </label>
                      <select
                        id="rt-time"
                        value={resTime}
                        onChange={(e) => setResTime(e.target.value)}
                        className="w-full px-3 py-2.5 text-sm bg-[#18100C] border border-[#D6A85E]/25 rounded-sm text-[#F3ECE1] focus:outline-none focus:border-[#D6A85E]"
                      >
                        <option>17:30</option>
                        <option>18:30</option>
                        <option>19:30</option>
                        <option>20:30</option>
                        <option>21:15</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="rt-party" className="block text-xs text-[#CBBBA8] mb-1.5">
                        Party Size
                      </label>
                      <select
                        id="rt-party"
                        value={partySize}
                        onChange={(e) => setPartySize(e.target.value)}
                        className="w-full px-3 py-2.5 text-sm bg-[#18100C] border border-[#D6A85E]/25 rounded-sm text-[#F3ECE1] focus:outline-none focus:border-[#D6A85E]"
                      >
                        <option>2 Guests</option>
                        <option>4 Guests</option>
                        <option>6 Guests</option>
                        <option>8 Guests (Chef Counter)</option>
                        <option>Private Vault (Up to 14)</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="rt-seating" className="block text-xs text-[#CBBBA8] mb-1.5">
                        Room Preference
                      </label>
                      <select
                        id="rt-seating"
                        value={seating}
                        onChange={(e) => setSeating(e.target.value)}
                        className="w-full px-3 py-2.5 text-sm bg-[#18100C] border border-[#D6A85E]/25 rounded-sm text-[#F3ECE1] focus:outline-none focus:border-[#D6A85E]"
                      >
                        <option>Main Walnut Room</option>
                        <option>Hearth Counter</option>
                        <option>The Sovereign Vault</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="rt-name" className="block text-xs text-[#CBBBA8] mb-1.5">
                        Guest Name
                      </label>
                      <input
                        id="rt-name"
                        type="text"
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        placeholder="Claire Beaumont"
                        className="w-full px-3 py-2.5 text-sm bg-[#18100C] border border-[#D6A85E]/25 rounded-sm text-[#F3ECE1] focus:outline-none focus:border-[#D6A85E]"
                      />
                      <FieldError message={errors.guestName} />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="rt-email" className="block text-xs text-[#CBBBA8] mb-1.5">
                        Email Address
                      </label>
                      <input
                        id="rt-email"
                        type="email"
                        value={guestEmail}
                        onChange={(e) => setGuestEmail(e.target.value)}
                        placeholder="claire@domain.com"
                        className="w-full px-3 py-2.5 text-sm bg-[#18100C] border border-[#D6A85E]/25 rounded-sm text-[#F3ECE1] focus:outline-none focus:border-[#D6A85E]"
                      />
                      <FieldError message={errors.guestEmail} />
                    </div>
                    <div>
                      <label htmlFor="rt-phone" className="block text-xs text-[#CBBBA8] mb-1.5">
                        Telephone
                      </label>
                      <input
                        id="rt-phone"
                        type="tel"
                        value={guestPhone}
                        onChange={(e) => setGuestPhone(e.target.value)}
                        placeholder="+44 20 7946 0199"
                        className="w-full px-3 py-2.5 text-sm bg-[#18100C] border border-[#D6A85E]/25 rounded-sm text-[#F3ECE1] focus:outline-none focus:border-[#D6A85E]"
                      />
                      <FieldError message={errors.guestPhone} />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="rt-diet" className="block text-xs text-[#CBBBA8] mb-1.5">
                      Dietary Requirements or Occasion Notes
                    </label>
                    <textarea
                      id="rt-diet"
                      rows={2}
                      value={dietaryNotes}
                      onChange={(e) => setDietaryNotes(e.target.value)}
                      placeholder="Allergies, tasting menu preferences, or anniversary notes..."
                      className="w-full px-3 py-2.5 text-sm bg-[#18100C] border border-[#D6A85E]/25 rounded-sm text-[#F3ECE1] focus:outline-none focus:border-[#D6A85E]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="px-6 py-3 bg-[#D6A85E] text-[#18100C] text-xs font-semibold tracking-[0.14em] uppercase rounded-sm hover:bg-[#E5BE7D] transition-colors"
                  >
                    Confirm Reservation Enquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#120C09] border-t border-[#D6A85E]/15 py-8 pb-20 sm:pb-10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#9C8B78]">
          <div>
            <span
              className="text-sm tracking-[0.16em] text-[#F3ECE1]"
              style={{ fontFamily: 'var(--font-serif-luxury)' }}
            >
              THE ROYAL TABLE
            </span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>Demonstration fine dining website. Menus, chef profile, and pairings are sample content.</span>
          </div>
          <div className="flex items-center gap-5">
            <a href="tel:+442079460192" className="hover:text-[#F3ECE1] tabular-nums">
              +44 20 7946 0192
            </a>
            <a href="mailto:reservations@royaltable-demo.example" className="hover:text-[#F3ECE1]">
              reservations@royaltable-demo.example
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
