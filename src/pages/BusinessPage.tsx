import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Building2,
  Check,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import { GENERATED_IMAGES, isValidEmail, isValidPhone } from '../data/assets';
import { PhotoFrame } from '../components/VisualPlates';
import { FieldError, SubmissionReceipt } from '../components/FormFeedback';

interface ServicePractice {
  id: string;
  number: string;
  title: string;
  summary: string;
  timeline: string;
  team: string;
  deliverables: string[];
  outcomeMetric: string;
}

const SERVICES: ServicePractice[] = [
  {
    id: 'srv-01',
    number: '01',
    title: 'Market & Revenue Architecture',
    summary:
      'Restructuring B2B pricing tiers, enterprise sales cadences, and regional market entry models to compress deal cycles.',
    timeline: '8–12 Weeks',
    team: 'Principal Strategist · Pricing Economist',
    deliverables: [
      'Unit-economics & contribution margin audit',
      'Enterprise account segmentation & tier packaging',
      'Regional expansion playbook across EMEA & APAC',
    ],
    outcomeMetric: '+34% Net Revenue Retention across pilot enterprise cohorts (Demo Benchmark)',
  },
  {
    id: 'srv-02',
    number: '02',
    title: 'Digital Product & Platform Systems',
    summary:
      'End-to-end engineering of customer portals, internal operations consoles, and multi-market commerce platforms.',
    timeline: '12–16 Weeks',
    team: 'Technical Architect · Design Systems Lead',
    deliverables: [
      'Componentized multi-brand design system',
      'High-availability API integration & SSO architecture',
      'Core Web Vitals & accessibility compliance audit',
    ],
    outcomeMetric: '420ms median global interaction latency post-migration (Demo Benchmark)',
  },
  {
    id: 'srv-03',
    number: '03',
    title: 'Enterprise Workflow Automation',
    summary:
      'Eliminating manual reconciliation across finance, procurement, and client onboarding through resilient pipeline orchestration.',
    timeline: '6–10 Weeks',
    team: 'Operations Engineer · Integration Lead',
    deliverables: [
      'Cross-ERP & CRM ledger synchronization',
      'Automated compliance & contract approval routing',
      'Executive KPI observability & anomaly alerting',
    ],
    outcomeMetric: '41% reduction in back-office settlement hours within 90 days (Demo Benchmark)',
  },
  {
    id: 'srv-04',
    number: '04',
    title: 'Institutional Brand Positioning',
    summary:
      'Clarifying executive narratives, investor communications, and digital flagship presence ahead of M&A or Series C milestones.',
    timeline: '6–8 Weeks',
    team: 'Managing Partner · Editorial Director',
    deliverables: [
      'Executive positioning & category narrative brief',
      'Investor & enterprise buyer digital flagship',
      'Visual identity system & governance guidelines',
    ],
    outcomeMetric: '2.3x inbound institutional RFP volume in two quarters (Demo Benchmark)',
  },
];

const CASE_STUDIES = [
  {
    id: 'cs-1',
    client: 'Kestrel Freight Logistics (Demo Client)',
    region: 'Rotterdam · Singapore',
    headline: '+38% qualified enterprise pipeline velocity in two quarters',
    summary:
      'Unified twelve fragmented regional freight portals into a single automated quoting and customs clearance platform.',
    metrics: ['+38% Pipeline Velocity', '12 Portals Consolidated', '99.94% SLA Uptime'],
  },
  {
    id: 'cs-2',
    client: 'Veridian Industrial Holdings (Demo Client)',
    region: 'Zurich · Munich',
    headline: '41% reduction in manual procurement reconciliation overhead',
    summary:
      'Designed and deployed an automated vendor ledger bridge connecting SAP S/4HANA with regional plant ERP instances.',
    metrics: ['-41% Admin Overhead', '14 Plants Connected', '11-Week Rollout'],
  },
  {
    id: 'cs-3',
    client: 'Helios Medical Devices (Demo Client)',
    region: 'Boston · London',
    headline: '$18.4M new institutional contract value post-repositioning',
    summary:
      'Overhauled clinical procurement documentation, technical spec calculators, and direct hospital buyer onboarding.',
    metrics: ['$18.4M New Contracts', '3.1x Shorter Onboarding', 'ISO-Aligned Docs'],
  },
];

const TESTIMONIALS = [
  {
    id: 'test-1',
    quote:
      'Before Nexora, our regional offices ran four incompatible quoting workflows. Within twelve weeks they shipped a unified intake engine that cut quote turnaround from four days to ninety minutes.',
    author: 'Martin Lindqvist',
    role: 'Chief Operating Officer, Kestrel Freight (Illustrative Demo Quote)',
  },
  {
    id: 'test-2',
    quote:
      'Their consultants operate like senior engineers rather than slide writers. Every strategic recommendation arrived paired with working system specifications our internal team could ship immediately.',
    author: 'Nadia Al-Mansoor',
    role: 'VP of Digital Transformation, Veridian Holdings (Illustrative Demo Quote)',
  },
];

const OFFICES = [
  { city: 'London', address: '22 Bishopsgate, EC2N 4BQ (Demo)', phone: '+44 20 7946 0811' },
  { city: 'Singapore', address: '8 Marina View, Asia Square (Demo)', phone: '+65 6555 0142' },
  { city: 'New York', address: '1 World Trade Center, Fl 44 (Demo)', phone: '+1 212 555 0177' },
];

export default function BusinessPage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeServiceId, setActiveServiceId] = useState<string>(SERVICES[0].id);

  // Lead gen form
  const [company, setCompany] = useState('');
  const [contactName, setContactName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [practice, setPractice] = useState(SERVICES[0].title);
  const [scope, setScope] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const activeService = SERVICES.find((s) => s.id === activeServiceId) || SERVICES[0];

  const handleRequestScope = (title: string) => {
    setPractice(title);
    document.getElementById('contact-brief')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!company.trim()) next.company = 'Please enter your organization name.';
    if (!contactName.trim()) next.contactName = 'Please enter your full name.';
    if (!isValidEmail(workEmail)) next.workEmail = 'Please enter a valid corporate email.';
    if (!isValidPhone(phone)) next.phone = 'Please enter a valid contact phone number.';
    if (scope.trim().length < 10)
      next.scope = 'Please outline your objectives (minimum 10 characters).';
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setSubmittedRef(`NX-${Math.floor(10000 + Math.random() * 90000)}`);
  };

  return (
    <div
      className="min-h-screen bg-[#FAFAFA] text-[#0B132B]"
      style={{ fontFamily: 'var(--font-sans-geometric)' }}
    >
      {/* Top Bar: 3-Zone Contract */}
      <header className="sticky top-0 z-40 bg-white/94 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 h-14 sm:h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="text-lg font-bold tracking-tight text-[#0B132B] whitespace-nowrap shrink-0"
          >
            NEXORA
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
            <a href="#services" className="hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0">
              Capabilities
            </a>
            <a href="#portfolio" className="hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0">
              Case Studies
            </a>
            <a href="#testimonials" className="hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0">
              Client Proof
            </a>
            <a href="#offices" className="hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0">
              Offices
            </a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact-brief"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold bg-[#1D4ED8] text-white rounded-md hover:bg-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
            >
              Schedule Briefing
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="md:hidden p-2 text-[#0B132B]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden bg-white border-t border-slate-200 px-5 py-4 space-y-3">
            <a href="#services" onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm font-medium">
              Capabilities
            </a>
            <a href="#portfolio" onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm font-medium">
              Case Studies
            </a>
            <a href="#testimonials" onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm font-medium">
              Client Proof
            </a>
            <a
              href="#contact-brief"
              onClick={() => setMobileOpen(false)}
              className="block w-full text-center py-2.5 text-xs font-semibold bg-[#1D4ED8] text-white rounded-md"
            >
              Schedule Briefing
            </a>
          </div>
        )}
      </header>

      {/* Executive Split Hero */}
      <section id="top" className="max-w-[1380px] mx-auto px-5 sm:px-8 pt-12 pb-16 sm:pt-16 sm:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-6 flex flex-col justify-between py-2 space-y-8"
          >
            <div className="space-y-5">
              <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#1D4ED8]">
                International Corporate Advisory · Demo Agency
              </p>
              <h1
                className="text-balance font-semibold tracking-tight text-[#0B132B] leading-[1.06]"
                style={{ fontSize: 'clamp(2.25rem, 4.1vw, 3.85rem)' }}
              >
                Operational architecture for scaling enterprises.
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Nexora partners with executive teams across London, Singapore, and New York to unify revenue systems, modernize legacy workflows, and ship durable digital platforms.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#contact-brief"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#1D4ED8] text-white text-sm font-medium rounded-md hover:bg-[#1E40AF] transition-colors whitespace-nowrap"
              >
                Schedule Discovery Call
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 px-5 py-3 border border-slate-300 bg-white text-[#0B132B] text-sm font-medium rounded-md hover:border-slate-400 transition-colors whitespace-nowrap"
              >
                Explore Capabilities
              </a>
            </div>
          </motion.div>

          <div className="lg:col-span-6">
            <div className="aspect-[16/9] lg:h-full rounded-lg overflow-hidden border border-slate-200 bg-slate-900">
              <PhotoFrame
                src={GENERATED_IMAGES.nexoraHero}
                alt="Nexora executive strategy session overlooking evening financial district"
                className="w-full h-full"
                fallbackTitle="Nexora Executive Advisory"
              />
            </div>
          </div>
        </div>

        {/* 4-Column Corporate Practice Bar */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 bg-white border border-slate-200 rounded-lg">
            <div className="text-xs font-mono text-slate-500">GLOBAL DESKS</div>
            <div className="text-lg font-semibold mt-1">London · SG · NYC</div>
          </div>
          <div className="p-5 bg-white border border-slate-200 rounded-lg">
            <div className="text-xs font-mono text-slate-500">DELIVERY MODEL</div>
            <div className="text-lg font-semibold mt-1">Principal-Led Squads</div>
          </div>
          <div className="p-5 bg-white border border-slate-200 rounded-lg">
            <div className="text-xs font-mono text-slate-500">DEMO BENCHMARK</div>
            <div className="text-lg font-semibold mt-1 tabular-nums">8–16 Week Sprints</div>
          </div>
          <div className="p-5 bg-white border border-slate-200 rounded-lg">
            <div className="text-xs font-mono text-slate-500">CLIENT SECTOR</div>
            <div className="text-lg font-semibold mt-1">Industrial & FinTech</div>
          </div>
        </div>
      </section>

      {/* Interactive Numbered Services & Expandable Service Details */}
      <section id="services" className="bg-white border-y border-slate-200 py-16 sm:py-24">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#1D4ED8] mb-2">
              Advisory Practices
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B132B]">
              Core Capabilities & Engagement Specs
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Select a practice area to inspect deliverables, sprint structure, and expected operational impact.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-2.5">
              {SERVICES.map((srv) => {
                const isSelected = srv.id === activeService.id;
                return (
                  <button
                    key={srv.id}
                    type="button"
                    onClick={() => setActiveServiceId(srv.id)}
                    className={`w-full text-left p-5 rounded-lg border transition-colors ${
                      isSelected
                        ? 'bg-[#0B132B] text-white border-[#0B132B]'
                        : 'bg-[#FAFAFA] text-[#0B132B] border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span
                        className={`text-xs font-mono ${
                          isSelected ? 'text-[#93C5FD]' : 'text-[#1D4ED8]'
                        }`}
                      >
                        {srv.number}. PRACTICE
                      </span>
                      <span
                        className={`text-xs font-mono tabular-nums ${
                          isSelected ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {srv.timeline}
                      </span>
                    </div>
                    <div className="text-lg font-semibold mt-1.5">{srv.title}</div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 p-7 sm:p-10 bg-[#FAFAFA] border border-slate-200 rounded-lg space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200">
                <span className="text-xs font-mono uppercase text-[#1D4ED8]">
                  {activeService.number}. Service Specification
                </span>
                <span className="text-xs font-mono text-slate-500">{activeService.team}</span>
              </div>

              <div className="space-y-3">
                <h3 className="text-2xl font-semibold text-[#0B132B]">{activeService.title}</h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {activeService.summary}
                </p>
              </div>

              <div className="space-y-2.5">
                <div className="text-xs font-mono uppercase text-slate-500">Key Deliverables</div>
                <ul className="space-y-2.5">
                  {activeService.deliverables.map((del) => (
                    <li key={del} className="flex items-start gap-2.5 text-sm text-[#0B132B]">
                      <Check className="w-4 h-4 text-[#1D4ED8] shrink-0 mt-0.5" />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 bg-white border border-slate-200 rounded-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-[11px] font-mono uppercase text-slate-500">Target Impact</div>
                  <div className="text-sm font-medium text-[#0B132B] mt-0.5">
                    {activeService.outcomeMetric}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleRequestScope(activeService.title)}
                  className="px-4 py-2 text-xs font-semibold bg-[#1D4ED8] text-white rounded-md hover:bg-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
                >
                  Request Scope Brief
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Case Studies & Attributable Testimonials */}
      <section id="portfolio" className="max-w-[1380px] mx-auto px-5 sm:px-8 py-16 sm:py-24 space-y-16">
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#1D4ED8]">
                Selected Engagements · Sample Case Studies
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B132B] mt-1">
                Documented Client Outcomes
              </h2>
            </div>
            <span className="text-xs text-slate-500">Illustrative portfolio metrics</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {CASE_STUDIES.map((cs) => (
              <article
                key={cs.id}
                className="p-7 bg-white border border-slate-200 rounded-lg flex flex-col justify-between gap-6"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="font-medium text-[#1D4ED8]">{cs.region}</span>
                    <span>{cs.client}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-[#0B132B] leading-snug">
                    {cs.headline}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{cs.summary}</p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-x-4 gap-y-1 text-xs font-mono text-slate-700 tabular-nums">
                  {cs.metrics.map((m) => (
                    <span key={m}>{m}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div id="testimonials" className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TESTIMONIALS.map((t) => (
            <blockquote
              key={t.id}
              className="p-7 bg-[#0B132B] text-white rounded-lg flex flex-col justify-between gap-5"
            >
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">“{t.quote}”</p>
              <footer className="pt-4 border-t border-white/10">
                <div className="text-sm font-semibold">{t.author}</div>
                <div className="text-xs text-slate-400 mt-0.5">{t.role}</div>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* Global Offices & Lead Generation Form */}
      <section id="offices" className="bg-white border-t border-slate-200 py-16 sm:py-24">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#1D4ED8]">
              Global Advisory Desks
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-[#0B132B]">
              Speak With a Managing Principal
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Submit your organization’s operational mandate or reach one of our regional demonstration desks directly.
            </p>

            <div className="space-y-4 pt-2">
              {OFFICES.map((office) => (
                <div key={office.city} className="p-4 bg-[#FAFAFA] border border-slate-200 rounded-md space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-[#0B132B] flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-[#1D4ED8]" />
                      {office.city}
                    </span>
                    <a
                      href={`tel:${office.phone.replace(/[^\d+]/g, '')}`}
                      className="text-xs font-mono text-[#1D4ED8] hover:underline tabular-nums"
                    >
                      {office.phone}
                    </a>
                  </div>
                  <p className="text-xs text-slate-500 flex items-center gap-1.5">
                    <MapPin className="w-3 h-3 shrink-0" />
                    {office.address}
                  </p>
                </div>
              ))}

              <a
                href="mailto:advisory@nexora-demo.example"
                className="inline-flex items-center gap-2.5 text-sm font-medium text-[#0B132B] hover:text-[#1D4ED8]"
              >
                <Mail className="w-4 h-4 text-[#1D4ED8]" />
                <span>advisory@nexora-demo.example</span>
              </a>
            </div>
          </div>

          <div id="contact-brief" className="lg:col-span-7">
            <div className="p-6 sm:p-8 bg-[#FAFAFA] border border-slate-200 rounded-lg">
              <h3 className="text-xl font-semibold text-[#0B132B] mb-1">
                Executive Briefing & Lead Intake
              </h3>
              <p className="text-sm text-slate-600 mb-6">
                All fields validated prior to submission.
              </p>

              {submittedRef ? (
                <SubmissionReceipt
                  title="Advisory Briefing Scheduled"
                  summary={`Thank you, ${contactName} (${company}). Your mandate under ${practice} has been assigned reference ${submittedRef}.`}
                  referenceId={submittedRef}
                  accentClass="text-[#1D4ED8]"
                  buttonClass="bg-[#1D4ED8] text-white hover:bg-[#1E40AF]"
                  onReset={() => {
                    setSubmittedRef(null);
                    setCompany('');
                    setContactName('');
                    setWorkEmail('');
                    setPhone('');
                    setScope('');
                  }}
                />
              ) : (
                <form onSubmit={handleLeadSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="nx-company" className="block text-xs font-medium text-[#0B132B] mb-1.5">
                        Organization Name
                      </label>
                      <input
                        id="nx-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Acme Global Logistics"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                      />
                      <FieldError message={errors.company} />
                    </div>
                    <div>
                      <label htmlFor="nx-name" className="block text-xs font-medium text-[#0B132B] mb-1.5">
                        Executive Name
                      </label>
                      <input
                        id="nx-name"
                        type="text"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Sophia Chen"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                      />
                      <FieldError message={errors.contactName} />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="nx-email" className="block text-xs font-medium text-[#0B132B] mb-1.5">
                        Corporate Email
                      </label>
                      <input
                        id="nx-email"
                        type="email"
                        value={workEmail}
                        onChange={(e) => setWorkEmail(e.target.value)}
                        placeholder="sophia@company.com"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                      />
                      <FieldError message={errors.workEmail} />
                    </div>
                    <div>
                      <label htmlFor="nx-phone" className="block text-xs font-medium text-[#0B132B] mb-1.5">
                        Direct Telephone
                      </label>
                      <input
                        id="nx-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+44 20 7946 0811"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                      />
                      <FieldError message={errors.phone} />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="nx-practice" className="block text-xs font-medium text-[#0B132B] mb-1.5">
                      Primary Practice Area
                    </label>
                    <select
                      id="nx-practice"
                      value={practice}
                      onChange={(e) => setPractice(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.number}. {s.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="nx-scope" className="block text-xs font-medium text-[#0B132B] mb-1.5">
                      Project Mandate & Objectives
                    </label>
                    <textarea
                      id="nx-scope"
                      rows={3}
                      value={scope}
                      onChange={(e) => setScope(e.target.value)}
                      placeholder="Outline your operational targets, regional scope, and preferred timeline..."
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                    />
                    <FieldError message={errors.scope} />
                  </div>

                  <button
                    type="submit"
                    className="px-6 py-3 bg-[#1D4ED8] text-white text-sm font-medium rounded-md hover:bg-[#1E40AF] transition-colors"
                  >
                    Submit Corporate Enquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0B132B] text-slate-300 py-8 pb-20 sm:pb-10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
          <div>
            <span className="font-bold tracking-tight text-white text-sm">NEXORA</span>
            <span className="mx-2 text-slate-500" aria-hidden="true">·</span>
            <span>Demonstration corporate consultancy portal. Case studies, testimonials, and offices are sample content.</span>
          </div>
          <div className="flex items-center gap-5">
            <a href="tel:+442079460811" className="hover:text-white flex items-center gap-1.5 tabular-nums">
              <Phone className="w-3.5 h-3.5" />
              +44 20 7946 0811
            </a>
            <a href="mailto:advisory@nexora-demo.example" className="hover:text-white">
              advisory@nexora-demo.example
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
