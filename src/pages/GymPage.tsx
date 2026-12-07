import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Dumbbell,
  Flame,
  Clock,
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  Check,
  ArrowRight,
  UserCheck,
} from 'lucide-react';
import { GENERATED_IMAGES, isValidEmail, isValidPhone } from '../data/assets';
import { PhotoFrame } from '../components/VisualPlates';
import { FieldError, SubmissionReceipt } from '../components/FormFeedback';

interface MembershipPlan {
  id: string;
  name: string;
  monthly: number;
  annual: number;
  tagline: string;
  features: string[];
  highlighted?: boolean;
}

const PLANS: MembershipPlan[] = [
  {
    id: 'district-access',
    name: 'District Access',
    monthly: 145,
    annual: 125,
    tagline: 'Unrestricted strength floor, turf lane, and locker amenities.',
    features: [
      '05:00 – 23:00 daily biometric club access',
      '14 Eleiko competition racks & calibrated plates',
      '40m sled & conditioning turf corridor',
      '1 baseline movement screening upon onboarding',
    ],
  },
  {
    id: 'performance-lab',
    name: 'Performance Lab',
    monthly: 240,
    annual: 205,
    tagline: 'Full club access paired with small-group conditioning and thermal recovery.',
    highlighted: true,
    features: [
      'Everything in District Access',
      'Unlimited Metcon, Olympic Lifting & Mobility sessions',
      'Contrast Suite: 92°C Finnish sauna & 6°C cold plunges',
      'Quarterly force-plate & VO2 performance testing',
    ],
  },
  {
    id: 'black-card',
    name: 'Black Card Coaching',
    monthly: 520,
    annual: 460,
    tagline: 'Dedicated strength coach, private locker, and bespoke periodization.',
    features: [
      'Everything in Performance Lab',
      '4 private 1-on-1 coaching sessions monthly',
      'Individualized nutrition & macro periodization plan',
      'Private ventilated gear locker & laundry service',
    ],
  },
];

const TRAINERS = [
  {
    id: 'coach-1',
    name: 'Devon Mercer',
    role: 'Head of Strength & Powerlifting',
    credentials: 'CSCS · Former National Raw Totalist (Demo Bio)',
    specialty: 'Barbell biomechanics, maximal force output, and posterior-chain resilience.',
    initials: 'DM',
  },
  {
    id: 'coach-2',
    name: 'Sora Takahashi',
    role: 'Metabolic & Conditioning Director',
    credentials: 'EXOS-XPS · Track & Energy Systems (Demo Bio)',
    specialty: 'Lactate threshold progression, sprint mechanics, and hybrid endurance prep.',
    initials: 'ST',
  },
  {
    id: 'coach-3',
    name: 'Helena Vance',
    role: 'Mobility & Recovery Specialist',
    credentials: 'FRCms · Sports Therapy MSc (Demo Bio)',
    specialty: 'Joint capsule longevity, post-rehab return-to-load, and breathwork recovery.',
    initials: 'HV',
  },
];

const FACILITIES = [
  {
    id: 'fac-1',
    zone: 'ZONE 01 · IRON FLOOR',
    title: 'Calibrated Barbell Sanctuary',
    metric: '10,400 SQ FT',
    description:
      'Fourteen competition-spec power racks, custom 30mm high-density shock tiles, and dumbbell sets forged up to 75 kg.',
  },
  {
    id: 'fac-2',
    zone: 'ZONE 02 · TURF & ENGINE',
    title: 'Anaerobic Conditioning Lane',
    metric: '40M SPRINT TRACK',
    description:
      'Dual sled tracks, Concept2 SkiErgs, RowErgs, curved non-motorized treadmills, and heavy sandbag conditioning bays.',
  },
  {
    id: 'fac-3',
    zone: 'ZONE 03 · CONTRAST SUITE',
    title: 'Thermal Recovery Lab',
    metric: '92°C / 6°C CONTRAST',
    description:
      'Cedar dry sauna paired with dual temperature-regulated 6°C cold immersion basins and pneumatic compression lounges.',
  },
];

const TRANSFORMATIONS = [
  {
    id: 'tr-1',
    member: 'Marcus K., 34 (Demo Case Study)',
    program: '16-Week Strength & Body Recomposition',
    beforeMetric: '105 kg Squat · 24% BF',
    afterMetric: '155 kg Squat · 14.5% BF',
    quote:
      'Structured progressive overload and weekly coach check-ins turned erratic evening workouts into measurable strength gains.',
    curvePoints: '10,72 45,66 80,52 115,44 150,30 185,18',
  },
  {
    id: 'tr-2',
    member: 'Elena R., 29 (Demo Case Study)',
    program: '12-Week Hybrid Engine Prep',
    beforeMetric: '56 bpm RHR · 25:40 5K',
    afterMetric: '47 bpm RHR · 20:55 5K',
    quote:
      'Pairing zone-2 aerobic blocks with heavy lower-body strength cut nearly five minutes off my 5K without joint fatigue.',
    curvePoints: '10,68 45,58 80,54 115,38 150,28 185,14',
  },
  {
    id: 'tr-3',
    member: 'Tariq A., 41 (Demo Case Study)',
    program: '20-Week Executive Return-to-Load',
    beforeMetric: 'Lower Back Limitation · 78 kg DL',
    afterMetric: 'Pain-Free Mobility · 160 kg DL',
    quote:
      'Six weeks of targeted hip stability before touching heavy barbells rebuilt confidence I thought I had lost in my thirties.',
    curvePoints: '10,76 45,62 80,48 115,36 150,24 185,12',
  },
];

export default function GymPage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [billing, setBilling] = useState<'monthly' | 'annual'>('monthly');
  const [activeFacility, setActiveFacility] = useState(FACILITIES[0].id);

  // Membership enquiry form state
  const [selectedPlan, setSelectedPlan] = useState<string>(PLANS[1].name);
  const [preferredCoach, setPreferredCoach] = useState<string>('No Preference (Club Tour)');
  const [goal, setGoal] = useState<string>('Strength & Hypertrophy');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSelectPlan = (planName: string) => {
    setSelectedPlan(planName);
    document.getElementById('membership-enquiry')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectCoach = (coachName: string) => {
    setPreferredCoach(coachName);
    document.getElementById('membership-enquiry')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!fullName.trim()) next.fullName = 'Please enter your full name.';
    if (!isValidEmail(email)) next.email = 'Please provide a valid email address.';
    if (!isValidPhone(phone)) next.phone = 'Please enter a valid contact number.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setSubmittedRef(`ID-${Math.floor(10000 + Math.random() * 90000)}`);
  };

  return (
    <div
      className="min-h-screen bg-[#060607] text-[#F4F4F5]"
      style={{ fontFamily: 'var(--font-sans-body)' }}
    >
      {/* Top Bar: 3-Zone Contract */}
      <header className="sticky top-0 z-40 bg-[#060607]/94 backdrop-blur-md border-b border-white/10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 h-14 sm:h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="text-2xl font-bold tracking-[0.08em] uppercase text-white whitespace-nowrap shrink-0"
            style={{ fontFamily: 'var(--font-condensed-athletic)' }}
          >
            IRON DISTRICT
          </a>

          <nav className="hidden md:flex items-center gap-7 text-xs font-semibold tracking-[0.12em] uppercase text-neutral-400">
            <a href="#facilities" className="hover:text-[#FF5500] transition-colors whitespace-nowrap shrink-0">
              Facilities
            </a>
            <a href="#plans" className="hover:text-[#FF5500] transition-colors whitespace-nowrap shrink-0">
              Memberships
            </a>
            <a href="#trainers" className="hover:text-[#FF5500] transition-colors whitespace-nowrap shrink-0">
              Coaches
            </a>
            <a href="#results" className="hover:text-[#FF5500] transition-colors whitespace-nowrap shrink-0">
              Results
            </a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#membership-enquiry"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-bold tracking-wider uppercase bg-[#FF5500] text-white rounded-xs hover:bg-[#FF6E24] transition-colors whitespace-nowrap shrink-0"
            >
              Join Club
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="md:hidden p-2 text-white"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden bg-[#121316] border-t border-white/10 px-5 py-4 space-y-3">
            <a href="#facilities" onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm font-medium">
              Facilities
            </a>
            <a href="#plans" onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm font-medium">
              Memberships
            </a>
            <a href="#trainers" onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm font-medium">
              Coaches
            </a>
            <a
              href="#membership-enquiry"
              onClick={() => setMobileOpen(false)}
              className="block w-full text-center py-2.5 text-xs font-bold uppercase tracking-wider bg-[#FF5500] text-white rounded-xs"
            >
              Join Club
            </a>
          </div>
        )}
      </header>

      {/* Athletic Brutalist Hero */}
      <section id="top" className="max-w-[1380px] mx-auto px-5 sm:px-8 pt-10 pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-5 bg-[#121316] border border-white/10 p-7 sm:p-10 flex flex-col justify-between gap-8"
          >
            <div className="space-y-4">
              <p className="text-xs font-mono tracking-[0.18em] uppercase text-[#FF5500]">
                Strength & Conditioning Club · Demo Flagship
              </p>
              <h1
                className="text-balance font-bold uppercase leading-[0.95] tracking-tight text-white"
                style={{
                  fontFamily: 'var(--font-condensed-athletic)',
                  fontSize: 'clamp(2.75rem, 5vw, 4.75rem)',
                }}
              >
                Built for heavy output and disciplined recovery.
              </h1>
              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                An industrial training floor capped at 450 active members—calibrated barbells, 40m sled turf, and thermal contrast recovery under one concrete roof.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="#plans"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#FF5500] text-white text-xs font-bold tracking-[0.14em] uppercase rounded-xs hover:bg-[#FF6E24] transition-colors whitespace-nowrap"
              >
                Compare Memberships
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#membership-enquiry"
                className="inline-flex items-center gap-2 px-5 py-3 border border-white/20 text-white text-xs font-semibold tracking-[0.12em] uppercase rounded-xs hover:border-[#FF5500] transition-colors whitespace-nowrap"
              >
                Book Facility Tour
              </a>
            </div>
          </motion.div>

          <div className="lg:col-span-7">
            <div className="aspect-[16/9] lg:h-full border border-white/10 overflow-hidden bg-[#121316]">
              <PhotoFrame
                src={GENERATED_IMAGES.ironDistrictHero}
                alt="Iron District concrete strength studio with calibrated racks and warm amber strip lighting"
                className="w-full h-full"
                fallbackTitle="Iron District Training Floor"
              />
            </div>
          </div>
        </div>

        {/* 4-Column Spec Strip */}
        <div className="mt-4 grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10">
          <div className="bg-[#0D0E10] p-5">
            <div className="text-[11px] font-mono text-neutral-400">TRAINING FLOOR</div>
            <div className="text-xl font-bold mt-1 tabular-nums text-white">18,500 SQ FT</div>
          </div>
          <div className="bg-[#0D0E10] p-5">
            <div className="text-[11px] font-mono text-neutral-400">MEMBER CAP</div>
            <div className="text-xl font-bold mt-1 tabular-nums text-white">450 ACTIVE</div>
          </div>
          <div className="bg-[#0D0E10] p-5">
            <div className="text-[11px] font-mono text-neutral-400">COMPETITION RACKS</div>
            <div className="text-xl font-bold mt-1 tabular-nums text-white">14 STATIONS</div>
          </div>
          <div className="bg-[#0D0E10] p-5">
            <div className="text-[11px] font-mono text-neutral-400">CLUB HOURS</div>
            <div className="text-xl font-bold mt-1 tabular-nums text-[#FF5500]">05:00 – 23:00</div>
          </div>
        </div>
      </section>

      {/* Facilities Interactive Zones */}
      <section id="facilities" className="bg-[#121316] py-16 sm:py-20 border-y border-white/10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#FF5500]">
                Club Architecture
              </p>
              <h2
                className="text-3xl sm:text-5xl font-bold uppercase tracking-tight text-white mt-1"
                style={{ fontFamily: 'var(--font-condensed-athletic)' }}
              >
                Three Dedicated Performance Zones
              </h2>
            </div>
            <span className="text-xs font-mono text-neutral-400">COMMERCIAL GRADE HARDWARE</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {FACILITIES.map((fac) => {
              const selected = activeFacility === fac.id;
              return (
                <button
                  key={fac.id}
                  type="button"
                  onClick={() => setActiveFacility(fac.id)}
                  className={`text-left p-6 sm:p-7 border transition-colors flex flex-col justify-between gap-6 ${
                    selected
                      ? 'bg-[#181A1F] border-[#FF5500]'
                      : 'bg-[#0B0C0E] border-white/10 hover:border-white/30'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-[#FF5500]">{fac.zone}</span>
                      <span className="text-neutral-400 tabular-nums">{fac.metric}</span>
                    </div>
                    <h3
                      className="text-2xl font-bold uppercase text-white"
                      style={{ fontFamily: 'var(--font-condensed-athletic)' }}
                    >
                      {fac.title}
                    </h3>
                    <p className="text-sm text-neutral-300 leading-relaxed">{fac.description}</p>
                  </div>
                  <div className="text-xs font-mono uppercase tracking-wider text-neutral-400 flex items-center gap-2">
                    <Dumbbell className="w-3.5 h-3.5 text-[#FF5500]" />
                    <span>{selected ? 'Active Zone Inspection' : 'Inspect Equipment'}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Membership Plans */}
      <section id="plans" className="max-w-[1380px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#FF5500]">
              Membership Tiers · Sample Rates
            </p>
            <h2
              className="text-3xl sm:text-5xl font-bold uppercase tracking-tight text-white mt-1"
              style={{ fontFamily: 'var(--font-condensed-athletic)' }}
            >
              Commit to the Floor
            </h2>
          </div>

          <div className="inline-flex items-center p-1 bg-[#121316] border border-white/15 rounded-xs self-start">
            <button
              type="button"
              onClick={() => setBilling('monthly')}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                billing === 'monthly' ? 'bg-[#FF5500] text-white' : 'text-neutral-400 hover:text-white'
              }`}
            >
              Monthly Rolling
            </button>
            <button
              type="button"
              onClick={() => setBilling('annual')}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                billing === 'annual' ? 'bg-[#FF5500] text-white' : 'text-neutral-400 hover:text-white'
              }`}
            >
              Annual Plan (Save 15%)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {PLANS.map((plan) => {
            const price = billing === 'monthly' ? plan.monthly : plan.annual;
            return (
              <div
                key={plan.id}
                className={`p-7 sm:p-8 flex flex-col justify-between gap-8 border ${
                  plan.highlighted
                    ? 'bg-[#15171C] border-[#FF5500]'
                    : 'bg-[#0D0E10] border-white/12'
                }`}
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <h3
                      className="text-2xl font-bold uppercase text-white"
                      style={{ fontFamily: 'var(--font-condensed-athletic)' }}
                    >
                      {plan.name}
                    </h3>
                    {plan.highlighted && (
                      <span className="text-[11px] font-mono uppercase text-[#FF5500]">
                        Most Selected
                      </span>
                    )}
                  </div>

                  <div className="flex items-baseline gap-1.5">
                    <span className="text-4xl font-bold text-white tabular-nums">${price}</span>
                    <span className="text-xs font-mono text-neutral-400">/ MONTH</span>
                  </div>

                  <p className="text-sm text-neutral-300 leading-relaxed">{plan.tagline}</p>

                  <ul className="space-y-3 pt-4 border-t border-white/10 text-sm text-neutral-200">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#FF5500] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectPlan(plan.name)}
                  className={`w-full py-3 text-xs font-bold uppercase tracking-[0.14em] transition-colors ${
                    plan.highlighted
                      ? 'bg-[#FF5500] text-white hover:bg-[#FF6E24]'
                      : 'bg-white text-black hover:bg-neutral-200'
                  }`}
                >
                  Select {plan.name}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Coaching Roster */}
      <section id="trainers" className="bg-[#121316] py-16 sm:py-20 border-y border-white/10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="mb-10">
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#FF5500]">
              Coaching Staff · Demo Profiles
            </p>
            <h2
              className="text-3xl sm:text-5xl font-bold uppercase tracking-tight text-white mt-1"
              style={{ fontFamily: 'var(--font-condensed-athletic)' }}
            >
              Performance Directors
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TRAINERS.map((coach) => (
              <div
                key={coach.id}
                className="p-6 bg-[#08090B] border border-white/10 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div
                      className="w-14 h-14 bg-[#181A1F] border border-[#FF5500]/50 flex items-center justify-center text-xl font-bold text-[#FF5500]"
                      style={{ fontFamily: 'var(--font-condensed-athletic)' }}
                    >
                      {coach.initials}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">{coach.name}</h3>
                      <p className="text-xs text-[#FF5500]">{coach.role}</p>
                    </div>
                  </div>
                  <p className="text-xs font-mono text-neutral-400">{coach.credentials}</p>
                  <p className="text-sm text-neutral-300 leading-relaxed">{coach.specialty}</p>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectCoach(coach.name)}
                  className="inline-flex items-center justify-center gap-2 w-full py-2.5 border border-white/15 text-xs font-semibold uppercase tracking-wider text-white hover:border-[#FF5500] hover:text-[#FF5500] transition-colors"
                >
                  <UserCheck className="w-3.5 h-3.5" />
                  Book Intro with {coach.name.split(' ')[0]}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Member Transformation Case Studies & Testimonials */}
      <section id="results" className="max-w-[1380px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#FF5500]">
              Verified Output · Illustrative Demo Transformations
            </p>
            <h2
              className="text-3xl sm:text-5xl font-bold uppercase tracking-tight text-white mt-1"
              style={{ fontFamily: 'var(--font-condensed-athletic)' }}
            >
              Measured Progression
            </h2>
          </div>
          <span className="text-xs text-neutral-400">Sample member telemetry & testimonials</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {TRANSFORMATIONS.map((item) => (
            <article
              key={item.id}
              className="p-6 bg-[#121316] border border-white/10 flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-mono text-neutral-400">
                  <span>{item.program}</span>
                  <Flame className="w-3.5 h-3.5 text-[#FF5500]" />
                </div>

                {/* Output Progression SVG Graph */}
                <div className="p-4 bg-[#070709] border border-white/8">
                  <svg viewBox="0 0 200 84" className="w-full h-20" aria-hidden="true">
                    <line x1="8" y1="74" x2="192" y2="74" stroke="#27272A" strokeWidth="1" />
                    <polyline
                      fill="none"
                      stroke="#FF5500"
                      strokeWidth="2.2"
                      points={item.curvePoints}
                    />
                  </svg>
                  <div className="flex items-center justify-between text-xs font-mono tabular-nums pt-2 border-t border-white/8">
                    <span className="text-neutral-400">{item.beforeMetric}</span>
                    <span className="text-[#FF5500] font-semibold">{item.afterMetric}</span>
                  </div>
                </div>

                <p className="text-sm text-neutral-200 leading-relaxed">“{item.quote}”</p>
              </div>

              <div className="text-xs font-medium text-neutral-400 pt-3 border-t border-white/10">
                {item.member}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Membership Enquiry Form */}
      <section id="membership-enquiry" className="bg-[#121316] py-16 sm:py-24 border-t border-white/10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#FF5500]">
              Club Admissions
            </p>
            <h2
              className="text-3xl sm:text-5xl font-bold uppercase tracking-tight text-white"
              style={{ fontFamily: 'var(--font-condensed-athletic)' }}
            >
              Claim Your Assessment Pass
            </h2>
            <p className="text-sm text-neutral-300 leading-relaxed">
              Every prospective member begins with a 45-minute facility walkthrough and movement screen. Submit your details below to lock in a tour or membership tier.
            </p>

            <div className="space-y-3 text-sm text-neutral-300 pt-2">
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-[#FF5500]" />
                <span>410 Foundry Way, Warehouse District (Demo)</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#FF5500]" />
                <span className="tabular-nums">Mon – Sun · 05:00 – 23:00</span>
              </div>
              <a href="tel:+13125550163" className="flex items-center gap-3 hover:text-[#FF5500]">
                <Phone className="w-4 h-4 text-[#FF5500]" />
                <span className="tabular-nums">+1 (312) 555-0163</span>
              </a>
              <a href="mailto:admissions@irondistrict-demo.example" className="flex items-center gap-3 hover:text-[#FF5500]">
                <Mail className="w-4 h-4 text-[#FF5500]" />
                <span>admissions@irondistrict-demo.example</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 bg-[#08090B] border border-white/12">
              {submittedRef ? (
                <SubmissionReceipt
                  dark
                  accentClass="text-[#FF5500]"
                  buttonClass="bg-[#FF5500] text-white hover:bg-[#FF6E24]"
                  title="Membership Enquiry Logged"
                  summary={`Welcome, ${fullName}. Your enquiry for ${selectedPlan} (${billing}) with ${preferredCoach} has been recorded under ${submittedRef}.`}
                  referenceId={submittedRef}
                  onReset={() => {
                    setSubmittedRef(null);
                    setFullName('');
                    setEmail('');
                    setPhone('');
                  }}
                />
              ) : (
                <form onSubmit={handleEnquirySubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="gym-plan" className="block text-xs font-mono uppercase text-neutral-400 mb-1.5">
                        Selected Membership
                      </label>
                      <select
                        id="gym-plan"
                        value={selectedPlan}
                        onChange={(e) => setSelectedPlan(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#121316] border border-white/15 text-white focus:outline-none focus:border-[#FF5500]"
                      >
                        {PLANS.map((p) => (
                          <option key={p.id} value={p.name}>
                            {p.name} (${billing === 'monthly' ? p.monthly : p.annual}/mo)
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="gym-coach" className="block text-xs font-mono uppercase text-neutral-400 mb-1.5">
                        Onboarding Coach
                      </label>
                      <select
                        id="gym-coach"
                        value={preferredCoach}
                        onChange={(e) => setPreferredCoach(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#121316] border border-white/15 text-white focus:outline-none focus:border-[#FF5500]"
                      >
                        <option>No Preference (Club Tour)</option>
                        {TRAINERS.map((t) => (
                          <option key={t.id} value={t.name}>
                            {t.name} ({t.role})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="gym-name" className="block text-xs font-mono uppercase text-neutral-400 mb-1.5">
                        Full Name
                      </label>
                      <input
                        id="gym-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Jordan Hayes"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#121316] border border-white/15 text-white focus:outline-none focus:border-[#FF5500]"
                      />
                      <FieldError message={errors.fullName} />
                    </div>
                    <div>
                      <label htmlFor="gym-goal" className="block text-xs font-mono uppercase text-neutral-400 mb-1.5">
                        Primary Training Focus
                      </label>
                      <select
                        id="gym-goal"
                        value={goal}
                        onChange={(e) => setGoal(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#121316] border border-white/15 text-white focus:outline-none focus:border-[#FF5500]"
                      >
                        <option>Strength & Hypertrophy</option>
                        <option>Hybrid Conditioning</option>
                        <option>Mobility & Recovery</option>
                        <option>1-on-1 Coaching</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="gym-email" className="block text-xs font-mono uppercase text-neutral-400 mb-1.5">
                        Email Address
                      </label>
                      <input
                        id="gym-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="jordan@domain.com"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#121316] border border-white/15 text-white focus:outline-none focus:border-[#FF5500]"
                      />
                      <FieldError message={errors.email} />
                    </div>
                    <div>
                      <label htmlFor="gym-phone" className="block text-xs font-mono uppercase text-neutral-400 mb-1.5">
                        Mobile Number
                      </label>
                      <input
                        id="gym-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+1 312 555 0198"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#121316] border border-white/15 text-white focus:outline-none focus:border-[#FF5500]"
                      />
                      <FieldError message={errors.phone} />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-7 py-3 bg-[#FF5500] text-white text-xs font-bold tracking-[0.14em] uppercase hover:bg-[#FF6E24] transition-colors"
                  >
                    Submit Membership Enquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#060607] border-t border-white/10 py-8 pb-20 sm:pb-10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-neutral-400">
          <div>
            <span
              className="text-base font-bold tracking-wider text-white uppercase"
              style={{ fontFamily: 'var(--font-condensed-athletic)' }}
            >
              IRON DISTRICT
            </span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>Demonstration athletic club site. Trainers, plans, and transformation data are illustrative.</span>
          </div>
          <div className="flex items-center gap-5">
            <a href="tel:+13125550163" className="hover:text-white tabular-nums">
              +1 (312) 555-0163
            </a>
            <a href="mailto:admissions@irondistrict-demo.example" className="hover:text-white">
              admissions@irondistrict-demo.example
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
