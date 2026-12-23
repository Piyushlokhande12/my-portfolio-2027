import React, { useEffect, useRef, useState } from 'react';
import { MotionConfig, motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Calendar,
  Check,
  Copy,
  Download,
  GraduationCap,
  MessageSquare,
} from 'lucide-react';
import {
  GitHubLogo,
  LinkedInLogo,
  WhatsAppLogo,
} from './components/BrandIcons';
import { ContactModal, ContactModalTab } from './components/ContactModal';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/Modals';
import { Navbar } from './components/Navbar';
import {
  EcommerceMockup,
  ExperienceMockup,
  MstDaoMockup,
  RagChatbotMockup,
  ServiceHeroPreview,
  TragoMockup,
} from './components/PortfolioMockups';
import { HeroShowcaseSlider } from './components/HeroShowcaseSlider';
import { TechIcon, TechLogoMark } from './components/TechIcon';
import { TiltCard } from './components/TiltCard';
import {
  buildWhatsAppUrl,
  CERTIFICATIONS,
  CORE_EXPERTISE,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SERVICES,
  TECH_CATEGORIES,
} from './data/portfolioData';
import { ProjectItem, ThemeMode } from './types';
import { downloadResumePdf } from './utils/downloadResume';

const SERVICE_CARD_STYLES = [
  {
    surface:
      'bg-gradient-to-br from-[#EEF2FF] via-[#E5EEFF] to-[#D8E7FF] dark:from-[#1E293B] dark:via-[#232F46] dark:to-[#0F172A] border border-[#2563EB]/25 dark:border-sky-300/35',
    sheen:
      'bg-[linear-gradient(125deg,transparent_20%,rgba(186,230,253,0.08)_46%,rgba(255,255,255,0.12)_50%,rgba(186,230,253,0.05)_55%,transparent_75%)]',
    badge: 'text-[#1D4ED8] dark:text-sky-300',
    title: 'text-[#0B0F19] dark:text-white',
    desc: 'text-slate-700 dark:text-slate-100/90',
    feature: 'text-slate-700 dark:text-slate-100',
    btn: 'bg-[#1D4ED8] hover:bg-[#1E40AF] text-white',
    previewBg:
      'bg-white/60 border border-white/80 dark:bg-slate-950/60 dark:border-white/15',
  },
  {
    surface:
      'bg-gradient-to-br from-[#F5F3FF] via-[#EFEAFE] to-[#E6DEFE] dark:from-[#2E2142] dark:via-[#362652] dark:to-[#171226] border border-[#7C3AED]/25 dark:border-violet-300/35',
    sheen:
      'bg-[linear-gradient(125deg,transparent_20%,rgba(221,214,254,0.08)_46%,rgba(255,255,255,0.12)_50%,rgba(221,214,254,0.05)_55%,transparent_75%)]',
    badge: 'text-[#6D28D9] dark:text-violet-300',
    title: 'text-[#0B0F19] dark:text-white',
    desc: 'text-slate-700 dark:text-slate-100/90',
    feature: 'text-slate-700 dark:text-slate-100',
    btn: 'bg-[#6D28D9] hover:bg-[#5B21B6] text-white',
    previewBg:
      'bg-white/60 border border-white/80 dark:bg-slate-950/60 dark:border-white/15',
  },
  {
    surface:
      'bg-gradient-to-br from-[#ECFDF5] via-[#E0FBF0] to-[#CCF6E6] dark:from-[#1A332A] dark:via-[#224237] dark:to-[#0F1F1A] border border-[#059669]/25 dark:border-emerald-300/35',
    sheen:
      'bg-[linear-gradient(125deg,transparent_20%,rgba(167,243,208,0.08)_46%,rgba(255,255,255,0.12)_50%,rgba(167,243,208,0.05)_55%,transparent_75%)]',
    badge: 'text-[#047857] dark:text-emerald-300',
    title: 'text-[#0B0F19] dark:text-white',
    desc: 'text-slate-700 dark:text-slate-100/90',
    feature: 'text-slate-700 dark:text-slate-100',
    btn: 'bg-[#047857] hover:bg-[#065F46] text-white',
    previewBg:
      'bg-white/60 border border-white/80 dark:bg-slate-950/60 dark:border-white/15',
  },
];

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') return 'light';
    const saved = window.localStorage.getItem('portfolio-theme');
    return saved === 'dark' || saved === 'light' ? saved : 'light';
  });

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  // Unified Contact & Discovery Call Modal state
  const [contactOpen, setContactOpen] = useState(false);
  const [contactTab, setContactTab] = useState<ContactModalTab>('inquiry');
  const [contactService, setContactService] = useState('Web Development');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const openContactModal = (tab: ContactModalTab = 'inquiry', service = 'Web Development') => {
    setContactTab(tab);
    setContactService(service);
    setContactOpen(true);
  };

  // 1. Hero scroll-linked kinetic text effect + gradient sweep + rotating slash
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const line1X = useTransform(heroProgress, [0, 1], [0, -64]);
  const line2X = useTransform(heroProgress, [0, 1], [0, 64]);
  const heroSkew = useTransform(heroProgress, [0, 1], [0, -4]);
  const heroScale = useTransform(heroProgress, [0, 0.7], [1, 0.94]);
  const heroBgPos = useTransform(heroProgress, [0, 1], ['0% 50%', '100% 50%']);
  const slashY = useTransform(heroProgress, [0, 1], [0, 96]);
  const slashRotate = useTransform(heroProgress, [0, 1], [16, 65]);
  const portraitScrollY = useTransform(heroProgress, [0, 1], [0, -32]);

  // 2. Panoramic Sky scroll-linked portrait drift & staggered card parallax
  const skyRef = useRef<HTMLElement>(null);
  const { scrollYProgress: skyProgress } = useScroll({
    target: skyRef,
    offset: ['start end', 'end start'],
  });
  const skyPortraitY = useTransform(skyProgress, [0, 1], [22, -18]);
  const skyCard1Y = useTransform(skyProgress, [0, 1], [24, -18]);
  const skyCard2Y = useTransform(skyProgress, [0, 1], [12, -30]);
  const skyCard3Y = useTransform(skyProgress, [0, 1], [32, -12]);

  // 3. CTA Banner parallax polygon
  const ctaRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: ctaProgress } = useScroll({
    target: ctaRef,
    offset: ['start end', 'end start'],
  });
  const ctaPolyY = useTransform(ctaProgress, [0, 1], [40, -40]);
  const ctaPolyRotate = useTransform(ctaProgress, [0, 1], [-12, 2]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Ignore storage access errors
    }
  }, [theme]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  const allSkillsRow1 = TECH_CATEGORIES.slice(0, 3).flatMap((c) => c.items);
  const allSkillsRow2 = TECH_CATEGORIES.slice(3).flatMap((c) => c.items);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F6F4F0] text-[#0B0F19] dark:bg-[#0B0D12] dark:text-[#F1F5F9]">
        <Navbar />

        <main className="flex-1 overflow-x-clip">
          {/* 1. MONUMENTAL DEVELOPER HERO (Space Grotesk + Opposing Scroll Drift + Elastic Spring Portrait) */}
          <section
            id="home"
            ref={heroRef}
            className="relative max-w-[1360px] mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-12 sm:pb-16 lg:pb-24"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-7 relative">
                {/* Scroll-linked rotating diagonal slash */}
                <motion.div
                  style={{ y: slashY, rotate: slashRotate }}
                  aria-hidden="true"
                  className="hidden sm:block absolute top-8 right-2 md:right-6 w-2.5 h-24 md:h-32 rounded-full bg-gradient-to-b from-[#FF5C16] to-[#7C3AED] will-change-transform"
                />

                <p className="mt-6 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
                  FullStack Developer specializing in scalable REST APIs (Node.js, NestJS), full-stack Web Development, and custom RAG AI Chatbots. {PROFILE.availability}.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => downloadResumePdf(PROFILE.resumeFileName)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1c2bff] text-white dark:bg-white dark:text-[#0B0F19] text-sm font-semibold hover:bg-[#1C2BFF] dark:hover:bg-sky-200 hover:-translate-y-0.5 transition-all cursor-pointer shadow-sm"
                  >
                    <Download className="w-4 h-4" />
                    Download Resume
                  </button>

                  <a
                    href={buildWhatsAppUrl(
                      'Hi Piyush, I saw your portfolio and would like to connect!'
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#16A34A] text-white text-sm font-semibold hover:bg-[#15803D] hover:-translate-y-0.5 transition-all shadow-sm"
                  >
                    <WhatsAppLogo className="w-5 h-5" />
                    WhatsApp
                  </a>

                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn profile"
                    className="w-11 h-11 rounded-full border border-slate-300 dark:border-white/20 bg-white dark:bg-white/10 text-[#0A66C2] flex items-center justify-center hover:border-[#0A66C2] hover:-translate-y-0.5 transition-all"
                  >
                    <LinkedInLogo className="w-5 h-5" />
                  </a>

                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub profile"
                    className="w-11 h-11 rounded-full border border-slate-300 dark:border-white/20 bg-white dark:bg-white/10 text-[#0B0F19] dark:text-white flex items-center justify-center hover:border-[#1C2BFF] hover:-translate-y-0.5 transition-all"
                  >
                    <GitHubLogo className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Interactive Product & Dashboard Showcase Slider with Swipe, Auto-Play & 3D Tilt */}
              <motion.div
                style={{ y: portraitScrollY }}
                className="lg:col-span-5 w-full will-change-transform"
              >
                {/* <HeroShowcaseSlider /> */}
                <motion.h1
                  style={{ scale: heroScale }}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display font-bold text-[clamp(2.5rem,6.4vw,5.1rem)] leading-[0.98] tracking-[-0.03em] text-[#0B0F19] dark:text-white origin-left"
                >
                  <motion.span
                    style={{ x: line1X, skewX: heroSkew }}
                    className="block will-change-transform"
                  >
                    Piyush 
                  </motion.span>
                  <motion.span
                    style={{ x: line2X, skewX: heroSkew, backgroundPosition: heroBgPos }}
                    className="block hero-scroll-gradient will-change-transform"
                  >
                    Lokhande.
                  </motion.span>
                </motion.h1>
              </motion.div>
            </div>
          </section>

          {/* 2. PANORAMIC SKY BAND — Exact Tilted Sky Photo Properly Sized Across Mobile, Tablet, Laptop & Ultrawide */}
          <section
            id="services"
            ref={skyRef}
            className="relative overflow-hidden min-h-[500px] sm:min-h-[540px] lg:min-h-[540px] flex items-center bg-gradient-to-r from-[#87C1EE] via-[#A9D7F6] to-[#D6EEFC] dark:from-[#0C1D35] dark:via-[#142B4D] dark:to-[#0D0D0F] pt-[215px] sm:pt-[265px] pb-14 lg:py-16"
          >
            {/* Keep the portrait background treatment for smaller screens. */}
            <motion.div
              style={{ y: skyPortraitY }}
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 lg:-top-6 h-[270px] sm:h-[330px] w-full flex items-start justify-start will-change-transform lg:hidden"
            >
              {/* <img
                src={PROFILE.skyHeroPhoto}
                alt=""
                className="h-full w-auto max-w-none object-contain object-left-top lg:object-left-bottom opacity-95 dark:opacity-35 select-none"
                style={{
                  WebkitMaskImage:
                    'linear-gradient(to right, black 62%, transparent 94%), linear-gradient(to bottom, black 78%, transparent 100%)',
                  WebkitMaskComposite: 'source-in',
                  maskImage:
                    'linear-gradient(to right, black 62%, transparent 94%), linear-gradient(to bottom, black 78%, transparent 100%)',
                  maskComposite: 'intersect',
                }}
              /> */}
            </motion.div>

            {/* Subtle readability veil on dark mode */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden dark:block absolute inset-0 bg-gradient-to-r from-[#0C1D35]/40 via-[#0C1D35]/65 to-[#0D0D0F]/92"
            />

            <div className="relative z-10 w-full max-w-[1360px] mx-auto px-5 sm:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div
                  aria-hidden="true"
                  className="hidden lg:block lg:col-span-2 relative self-stretch min-h-[420px] overflow-hidden"
                >
                                    
                </div>
                
                <div className="lg:col-span-8">
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.45 }}
                    className="mb-6 text-left"
                  >
                    <p className="text-xs font-bold uppercase tracking-wider text-[#0B2A4A] dark:text-sky-300 mb-1.5">
                      Services
                    </p>
                      <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[46px] tracking-[-0.03em] leading-[1.02] text-[#0B0F19] dark:text-white">
                      Built for real impact
                    </h2>
                  </motion.div>

                  {/* 3 COMPACT, COLOR-TINTED, 3D-TILTING SERVICE CARDS */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 items-stretch">
                    {SERVICES.map((svc, idx) => {
                      const previewVariant =
                        idx === 0 ? 'web' : idx === 1 ? 'rag' : 'api';
                      const cardY =
                        idx === 0 ? skyCard1Y : idx === 1 ? skyCard2Y : skyCard3Y;
                      const style = SERVICE_CARD_STYLES[idx] ?? SERVICE_CARD_STYLES[0];

                      return (
                        <motion.div
                          key={svc.id}
                          style={{ y: cardY }}
                          className={`will-change-transform ${
                            idx === 2 ? 'sm:col-span-2 md:col-span-1' : ''
                          }`}
                        >
                          <TiltCard intensity={8} className="h-full">
                            <article
                              className={`relative h-full overflow-hidden rounded-2xl p-4 shadow-[0_16px_36px_rgba(11,15,25,0.14)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_16px_36px_rgba(0,0,0,0.45)] flex flex-col justify-between backdrop-blur-sm dark:backdrop-blur-xl ${style.surface}`}
                            >
                              <div
                                aria-hidden="true"
                                className={`pointer-events-none absolute inset-0 z-0 opacity-0 dark:opacity-100 ${style.sheen}`}
                              />
                              <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-0 z-0 hidden bg-gradient-to-b from-slate-950/15 via-slate-950/35 to-slate-950/55 dark:block"
                              />

                              <div className="relative z-10 flex h-full flex-col justify-between">
                                <div>
                                  <div className={`rounded-xl p-2.5 mb-3 ${style.previewBg}`}>
                                    <ServiceHeroPreview variant={previewVariant} />
                                  </div>

                                  <h3 className={`font-display text-lg font-bold leading-tight dark:text-xl dark:tracking-tight dark:drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)] ${style.title}`}>
                                    {svc.title}
                                  </h3>
                                  <p className={`mt-1.5 text-xs leading-relaxed line-clamp-3 dark:mt-2 dark:text-sm dark:drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)] ${style.desc}`}>
                                    {svc.tagline}
                                  </p>

                                  <ul className="mt-3 space-y-1 text-[11px] dark:mt-4 dark:space-y-2 dark:text-sm">
                                    {svc.deliverables.slice(0, 2).map((item) => (
                                      <li key={item} className={`flex items-start gap-1.5 dark:gap-2 ${style.feature}`}>
                                        <Check className={`mt-0.5 h-3 w-3 shrink-0 dark:h-4 dark:w-4 ${style.badge}`} />
                                        <span className="drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)]">
                                          {item}
                                        </span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>

                                <div className="mt-4 flex flex-wrap items-center gap-1.5 dark:mt-5 dark:gap-2">
                                  <button
                                    type="button"
                                    onClick={() => openContactModal('inquiry', svc.title)}
                                    className={`rounded-full px-3.5 py-1.5 text-[11px] font-semibold transition-colors whitespace-nowrap cursor-pointer dark:px-4 dark:py-2 dark:text-sm dark:font-medium ${style.btn}`}
                                  >
                                    Inquire
                                  </button>
                                  <a
                                    href={buildWhatsAppUrl(svc.whatsappMessage)}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-1 rounded-full bg-[#16A34A] px-3 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-[#15803D] whitespace-nowrap dark:px-4 dark:py-2 dark:text-sm dark:font-medium"
                                  >
                                    <WhatsAppLogo className="h-4 w-4" />
                                    Chat
                                  </a>
                                </div>
                              </div>
                            </article>
                          </TiltCard>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 3. DUAL OPPOSING KINETIC MARQUEES (Real Tech Brand Logos) */}
          <section className="py-14 sm:py-18 bg-[#EFECE7] dark:bg-[#111216] border-y border-black/6 dark:border-white/8 marquee-wrapper overflow-hidden">
            <div className="max-w-[1360px] mx-auto px-5 sm:px-8 mb-7 flex flex-col md:flex-row md:items-end justify-between gap-4">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4 }}
              >
                <h2 className="font-display font-extrabold text-4xl sm:text-5xl tracking-[-0.03em] leading-[0.98] text-[#0B0F19] dark:text-white">
                  Built with modern tools
                </h2>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                  Hover any lane to pause and inspect every language, framework, and database.
                </p>
              </motion.div>
              <a
                href="#stack"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1C2BFF] dark:text-sky-400 hover:underline shrink-0"
              >
                View full stack <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <div className="relative overflow-hidden py-2">
              <div className="flex gap-3.5 w-max animate-marquee-left">
                {[...allSkillsRow1, ...allSkillsRow1].map((item, idx) => (
                  <div
                    key={`m1-${item.name}-${idx}`}
                    className="dark-glass-card group shrink-0 w-[205px] sm:w-[235px] rounded-2xl bg-white dark:bg-[#16181E] border border-black/6 dark:border-white/10 p-3 flex items-center gap-3 hover:-translate-y-1 hover:border-[#1C2BFF]/45 transition-all"
                  >
                    <TechIcon iconKey={item.iconKey} />
                    <div className="min-w-0">
                      <div className="text-sm font-semibold truncate">{item.name}</div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                        {item.roleNote}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative overflow-hidden py-2 mt-1.5">
              <div className="flex gap-3.5 w-max animate-marquee-right">
                {[...allSkillsRow2, ...allSkillsRow2].map((item, idx) => (
                  <div
                    key={`m2-${item.name}-${idx}`}
                    className="dark-glass-card group shrink-0 w-[205px] sm:w-[235px] rounded-2xl bg-white dark:bg-[#16181E] border border-black/6 dark:border-white/10 p-3 flex items-center gap-3 hover:-translate-y-1 hover:border-[#1C2BFF]/45 transition-all"
                  >
                    <TechIcon iconKey={item.iconKey} />
                    <div className="min-w-0">
                      <div className="text-sm font-semibold truncate">{item.name}</div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                        {item.roleNote}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 3B. CORE EXPERTISE DEVELOPER CARDS (Clean Rounded Cards with Description & Hover Effects) */}
          <section className="max-w-[1360px] mx-auto px-5 sm:px-8 pt-16 sm:pt-20 pb-4">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4 }}
              className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3"
            >
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1C2BFF] dark:text-sky-400 mb-2">
                  Core Expertise
                </p>
                <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.025em] text-[#0B0F19] dark:text-white">
                  What I build with every day
                </h2>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md">
                Clean, production-focused engineering across backend APIs, web apps, databases, and AI chatbots.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {CORE_EXPERTISE.map((card, idx) => (
                <motion.button
                  key={card.id}
                  type="button"
                  onClick={() => openContactModal('inquiry', card.serviceMatch)}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className="dark-glass-card group text-left cursor-pointer relative overflow-hidden rounded-2xl bg-white dark:bg-[#14171F] border border-slate-200/90 dark:border-white/10 p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:border-[#1C2BFF]/40 dark:hover:border-sky-400/40 hover:shadow-[0_18px_40px_-14px_rgba(28,43,255,0.16)] dark:hover:shadow-[0_18px_40px_-14px_rgba(56,189,248,0.15)]"
                >
                  {/* Subtle top accent bar revealed on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 group-hover:scale-100 transition-transform duration-300"
                    style={{ backgroundColor: card.accentHex }}
                  />

                  <div>
                    <div className="flex items-start justify-between gap-3 mb-5">
                      <div className="w-14 h-14 rounded-xl bg-[#F5F7FC] dark:bg-white/8 border border-[#E3E8F2] dark:border-white/12 flex items-center justify-center transition-all duration-300 group-hover:scale-105 group-hover:-rotate-3 group-hover:border-[#1C2BFF]/35 group-hover:bg-[#EEF2FF] dark:group-hover:bg-sky-500/15">
                      <TechLogoMark iconKey={card.iconKey} className="w-8 h-8" />
                      </div>
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-semibold bg-[#EEF2FF] text-[#1C2BFF] dark:bg-sky-500/15 dark:text-sky-300 whitespace-nowrap">
                        {card.badge}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-xl text-[#0B0F19] dark:text-white leading-snug group-hover:text-[#1C2BFF] dark:group-hover:text-sky-300 transition-colors">
                      {card.title}
                    </h3>

                    <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {card.description}
                    </p>
                  </div>

                  <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1C2BFF] dark:text-sky-400">
                    <span>{card.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                  </div>
                </motion.button>
              ))}
            </div>
          </section>

          {/* 4. SIGNATURE 5-CARD DIAGONAL-WEDGE BENTO GRID (with 3D Tilt & Scroll Spring Entrance!) */}
          <section
            id="projects"
            className="max-w-[1360px] mx-auto px-5 sm:px-8 py-20 sm:py-24"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45 }}
              className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"
            >
              <div>
                <h2 className="font-display font-extrabold text-4xl sm:text-5xl tracking-[-0.03em] leading-[0.98] text-[#0B0F19] dark:text-white">
                  Projects &amp; featured builds
                </h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                  Click any project card to toggle between Product View and System Architecture.
                </p>
              </div>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B0F19] dark:text-white hover:text-[#1C2BFF] transition-colors shrink-0"
              >
                <GitHubLogo className="w-5 h-5" />
                View GitHub
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5">
              {/* Bento Card 1: MST DAO — Soft Blue Tint with Top-Right White Cut Corner */}
              <motion.div
                initial={{ opacity: 0, y: 28, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="sm:col-span-2 lg:col-span-7"
              >
                <TiltCard intensity={6} className="h-full">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(PROJECTS[0])}
                    className="group w-full h-full rounded-2xl bg-white dark:bg-[#1E2430] border border-blue-200/80 dark:border-blue-400/20 hover:border-blue-400/70 p-2 shadow-sm hover:shadow-xl transition-all cursor-pointer text-left"
                  >
                    <div className="dark-glass-card relative h-full min-h-[268px] proj-cut-tr rounded-xl bg-gradient-to-br from-[#EFF6FF] via-[#E4EEFF] to-[#DBEAFE] dark:from-[#16233D] dark:via-[#141F35] dark:to-[#111A2C] p-5 sm:p-7 flex flex-col justify-between text-[#0B0F19] dark:text-white overflow-hidden">
                      <div className="relative z-10 max-w-md pr-12">
                        <div className="font-mono text-xs font-medium text-[#1D4ED8] dark:text-sky-300 mb-1.5">
                          {PROJECTS[0].category} · {PROJECTS[0].period}
                        </div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-display font-bold text-3xl sm:text-4xl text-[#0B0F19] dark:text-white leading-none">
                            MST DAO
                          </h3>
                          <ArrowUpRight className="w-5 h-5 text-[#1D4ED8] dark:text-sky-300 opacity-75 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                        </div>
                        <p className="mt-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-[340px]">
                          Decentralized governance backend with NestJS, Solidity &amp; Web3.js vote recording.
                        </p>
                      </div>
                      <div className="relative z-10 mt-6 ml-auto w-full sm:w-[62%] transition-transform duration-300 ease-out group-hover:-translate-y-2 group-hover:-rotate-1 group-hover:scale-[1.02]">
                        <MstDaoMockup />
                      </div>
                    </div>
                  </button>
                </TiltCard>
              </motion.div>

              {/* Bento Card 2: Trago — Soft Teal Tint with Bottom-Left White Cut Corner */}
              <motion.div
                initial={{ opacity: 0, y: 28, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="sm:col-span-2 lg:col-span-5"
              >
                <TiltCard intensity={6} className="h-full">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(PROJECTS[1])}
                    className="group w-full h-full rounded-2xl bg-white dark:bg-[#1E2430] border border-teal-200/80 dark:border-teal-400/20 hover:border-teal-400/70 p-2 shadow-sm hover:shadow-xl transition-all cursor-pointer text-left"
                  >
                    <div className="dark-glass-card relative h-full min-h-[268px] proj-cut-bl rounded-xl bg-gradient-to-br from-[#F0FDFA] via-[#E2FAF5] to-[#CCFBF1] dark:from-[#102928] dark:via-[#0F2323] dark:to-[#0C1C1D] p-5 sm:p-7 flex flex-col justify-between text-[#0B0F19] dark:text-white overflow-hidden">
                      <div className="relative z-10">
                        <div className="font-mono text-xs font-medium text-[#0F766E] dark:text-teal-300 mb-1.5">
                          {PROJECTS[1].category} · {PROJECTS[1].period}
                        </div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-display font-bold text-3xl sm:text-4xl text-[#0B0F19] dark:text-white leading-none">
                            Trago
                          </h3>
                          <ArrowUpRight className="w-5 h-5 text-[#0F766E] dark:text-teal-300 opacity-75 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                        </div>
                        <p className="mt-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          JWT/RBAC travel guide booking platform built with clean MVC &amp; indexed MongoDB.
                        </p>
                      </div>
                      <div className="relative z-10 mt-6 ml-auto w-full sm:w-[92%] transition-transform duration-300 ease-out group-hover:-translate-y-2 group-hover:rotate-1 group-hover:scale-[1.02]">
                        <TragoMockup />
                      </div>
                    </div>
                  </button>
                </TiltCard>
              </motion.div>

              {/* Bento Card 3: E-commerce — Soft Sky Tint with Bottom-Right White Cut Corner */}
              <motion.div
                initial={{ opacity: 0, y: 28, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="sm:col-span-1 lg:col-span-4"
              >
                <TiltCard intensity={7} className="h-full">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(PROJECTS[2])}
                    className="group w-full h-full rounded-2xl bg-white dark:bg-[#1E2430] border border-sky-200/80 dark:border-sky-400/20 hover:border-sky-400/70 p-2 shadow-sm hover:shadow-xl transition-all cursor-pointer text-left"
                  >
                    <div className="dark-glass-card relative h-full min-h-[268px] proj-cut-br rounded-xl bg-gradient-to-br from-[#F0F9FF] via-[#E5F4FE] to-[#E0F2FE] dark:from-[#122638] dark:via-[#102030] dark:to-[#0D1A26] p-5 sm:p-6 flex flex-col justify-between text-[#0B0F19] dark:text-white overflow-hidden">
                      <div className="relative z-10">
                        <div className="font-mono text-xs font-medium text-[#0369A1] dark:text-sky-300 mb-1.5">
                          {PROJECTS[2].category}
                        </div>
                        <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#0B0F19] dark:text-white leading-none">
                          E-commerce
                        </h3>
                        <p className="mt-2.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                          Normalized schemas, payment verification &amp; automatic order updates.
                        </p>
                      </div>
                      <div className="relative z-10 mt-5 ml-auto w-full transition-transform duration-300 ease-out group-hover:-translate-y-2 group-hover:-rotate-1 group-hover:scale-[1.02]">
                        <EcommerceMockup />
                      </div>
                    </div>
                  </button>
                </TiltCard>
              </motion.div>

              {/* Bento Card 4: RAG AI Bots — Soft Indigo Tint with Top-Left White Cut Corner */}
              <motion.div
                initial={{ opacity: 0, y: 28, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="sm:col-span-1 lg:col-span-4"
              >
                <TiltCard intensity={7} className="h-full">
                  <a
                    href="#services"
                    className="group block w-full h-full rounded-2xl bg-white dark:bg-[#1E2430] border border-indigo-200/80 dark:border-indigo-400/20 hover:border-indigo-400/70 p-2 shadow-sm hover:shadow-xl transition-all text-left"
                  >
                    <div className="dark-glass-card relative h-full min-h-[268px] proj-cut-tl rounded-xl bg-gradient-to-br from-[#EEF2FF] via-[#E8EAFE] to-[#E0E7FF] dark:from-[#1D1D3B] dark:via-[#181831] dark:to-[#131426] p-5 sm:p-6 flex flex-col justify-between text-[#0B0F19] dark:text-white overflow-hidden">
                      <div className="relative z-10 pl-7">
                        <div className="font-mono text-xs font-medium text-[#4338CA] dark:text-indigo-300 mb-1.5">
                          AI Service
                        </div>
                        <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#0B0F19] dark:text-white leading-none">
                          RAG AI Bots
                        </h3>
                        <p className="mt-2.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                          Custom document Q&amp;A assistants grounded directly on your business data.
                        </p>
                      </div>
                      <div className="relative z-10 mt-5 ml-auto w-full transition-transform duration-300 ease-out group-hover:-translate-y-2 group-hover:rotate-1 group-hover:scale-[1.02]">
                        <RagChatbotMockup />
                      </div>
                    </div>
                  </a>
                </TiltCard>
              </motion.div>

              {/* Bento Card 5: Experience — Soft Cool Grey Tint with Dual Opposite White Chamfer Cuts */}
              <motion.div
                initial={{ opacity: 0, y: 28, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="sm:col-span-2 lg:col-span-4"
              >
                <TiltCard intensity={7} className="h-full">
                  <a
                    href="#stack"
                    className="group block w-full h-full rounded-2xl bg-white dark:bg-[#1E2430] border border-slate-200/90 dark:border-slate-500/25 hover:border-slate-400/80 p-2 shadow-sm hover:shadow-xl transition-all text-left"
                  >
                    <div className="dark-glass-card relative h-full min-h-[268px] proj-cut-chamfer rounded-xl bg-gradient-to-br from-[#F1F5F9] via-[#EAEFF5] to-[#E2E8F0] dark:from-[#1E2532] dark:via-[#19202B] dark:to-[#151B25] p-5 sm:p-6 flex flex-col justify-between text-[#0B0F19] dark:text-white overflow-hidden">
                      <div className="relative z-10 pr-8">
                        <div className="font-mono text-xs font-medium text-slate-600 dark:text-sky-300 mb-1.5">
                          Internship · 2026
                        </div>
                        <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#0B0F19] dark:text-white leading-none">
                          Experience
                        </h3>
                        <p className="mt-2.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                          Backend Developer Intern building modular NestJS &amp; Node.js APIs.
                        </p>
                      </div>
                      <div className="relative z-10 mt-5 ml-auto w-full transition-transform duration-300 ease-out group-hover:-translate-y-2 group-hover:-rotate-1 group-hover:scale-[1.02]">
                        <ExperienceMockup />
                      </div>
                    </div>
                  </a>
                </TiltCard>
              </motion.div>
            </div>
          </section>

          {/* 5. LIGHT SLATE-BLUE EXPERIENCE & TECH STACK SECTION (Larger Color-Tinted Cards) */}
          <section
            id="stack"
            className="bg-[#EDF2F8] dark:bg-[#0F131C] border-y border-slate-200/80 dark:border-white/8 text-[#0B0F19] dark:text-white py-20 sm:py-24"
          >
            <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45 }}
                className="mb-12"
              >
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1C2BFF] dark:text-sky-400 mb-2">
                  Background &amp; Toolkit
                </p>
                <h2 className="font-display font-bold text-4xl sm:text-5xl tracking-[-0.025em] leading-[1.02] text-[#0B0F19] dark:text-white">
                  Experience &amp; Tech Stack
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl">
                  Backed by real internship experience, an MCA degree, and strong fundamentals across backend, web, AI, and database engineering.
                </p>
              </motion.div>

              {/* 3 Roomier, Light Color-Tinted Highlight Cards (NO download button on Codes For Tomorrow, title MCA) */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.35 }}
                  className="dark-glass-card group rounded-2xl bg-gradient-to-br from-[#EFF6FF] to-white dark:from-[#152036] dark:to-[#131926] border border-blue-200/80 dark:border-blue-400/20 hover:border-blue-400/60 hover:shadow-lg p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="w-11 h-11 rounded-xl bg-blue-600/10 dark:bg-sky-500/20 text-[#1D4ED8] dark:text-sky-300 flex items-center justify-center">
                      <Briefcase className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-[11px] font-semibold px-3 py-1 rounded-full bg-white dark:bg-white/8 text-[#1D4ED8] dark:text-sky-300 border border-blue-200/70 dark:border-white/10">
                      {EXPERIENCE[0].period}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xl text-[#0B0F19] dark:text-white leading-snug">
                      Codes For Tomorrow
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5">
                      Backend Developer Intern · NestJS &amp; Node.js
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.35, delay: 0.06 }}
                  className="dark-glass-card group rounded-2xl bg-gradient-to-br from-[#ECFDF5] to-white dark:from-[#102924] dark:to-[#111E1D] border border-emerald-200/80 dark:border-emerald-400/20 hover:border-emerald-400/60 hover:shadow-lg p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="w-11 h-11 rounded-xl bg-emerald-600/10 dark:bg-emerald-500/20 text-[#047857] dark:text-emerald-300 flex items-center justify-center">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-[11px] font-semibold px-3 py-1 rounded-full bg-white dark:bg-white/8 text-[#047857] dark:text-emerald-300 border border-emerald-200/70 dark:border-white/10">
                      {EDUCATION.period}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xl text-[#0B0F19] dark:text-white leading-snug">
                      {EDUCATION.degree}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5">
                      {EDUCATION.institution} · {EDUCATION.score}
                    </p>
                  </div>
                </motion.div>

                <motion.a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.35, delay: 0.12 }}
                  className="dark-glass-card group rounded-2xl bg-gradient-to-br from-[#F5F3FF] to-white dark:from-[#1F1735] dark:to-[#161425] border border-violet-200/80 dark:border-violet-400/20 hover:border-violet-400/60 hover:shadow-lg p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="w-11 h-11 rounded-xl bg-violet-600/10 dark:bg-violet-500/20 text-[#6D28D9] dark:text-violet-300 flex items-center justify-center">
                      <Award className="w-5 h-5" />
                    </div>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold px-3 py-1 rounded-full bg-white dark:bg-white/8 text-[#6D28D9] dark:text-violet-300 border border-violet-200/70 dark:border-white/10">
                      Achievements
                      <ArrowUpRight className="w-3 h-3" />
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xl text-[#0B0F19] dark:text-white leading-snug">
                      100+ DSA Problems &amp; Participated in Hackathons
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5">
                      Smart India Hackathon · Hack Indore · Coursera Python
                    </p>
                  </div>
                </motion.a>
              </div>

              {/* 6 Larger, Color-Tinted Tech Stack Cards (Off-Black, Crisp & Readable!) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {TECH_CATEGORIES.map((category, idx) => {
                  const palettes = [
                    'from-[#EFF6FF] via-white to-[#F8FAFF] border-blue-200/80 hover:border-blue-400/60 dark:from-[#162136] dark:via-[#141A29] dark:to-[#131824] dark:border-blue-400/20',
                    'from-[#EEF2FF] via-white to-[#F8F9FF] border-indigo-200/80 hover:border-indigo-400/60 dark:from-[#1A1D38] dark:via-[#15182B] dark:to-[#131624] dark:border-indigo-400/20',
                    'from-[#ECFDF5] via-white to-[#F5FDF9] border-emerald-200/80 hover:border-emerald-400/60 dark:from-[#112A24] dark:via-[#12201E] dark:to-[#101A19] dark:border-emerald-400/20',
                    'from-[#F0F9FF] via-white to-[#F7FCFF] border-sky-200/80 hover:border-sky-400/60 dark:from-[#112536] dark:via-[#121D29] dark:to-[#101822] dark:border-sky-400/20',
                    'from-[#FFFBEB] via-white to-[#FFFDF5] border-amber-200/80 hover:border-amber-400/60 dark:from-[#292014] dark:via-[#1D1814] dark:to-[#181512] dark:border-amber-400/20',
                    'from-[#F5F3FF] via-white to-[#FAF8FF] border-violet-200/80 hover:border-violet-400/60 dark:from-[#211836] dark:via-[#181427] dark:to-[#151221] dark:border-violet-400/20',
                  ];
                  const badgePalettes = [
                    'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300',
                    'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300',
                    'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300',
                    'bg-sky-100 text-sky-700 dark:bg-sky-500/20 dark:text-sky-300',
                    'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300',
                    'bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300',
                  ];
                  const cardTint = palettes[idx % palettes.length];
                  const badgeTint = badgePalettes[idx % badgePalettes.length];

                  return (
                    <motion.div
                      key={category.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.35, delay: idx * 0.04 }}
                      className={`dark-glass-card group rounded-2xl bg-gradient-to-br border shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 p-6 sm:p-7 flex flex-col ${cardTint}`}
                    >
                      <div className="flex items-center justify-between mb-5">
                        <h3 className="font-display text-xl font-bold text-[#0B0F19] dark:text-white">
                          {category.title}
                        </h3>
                        <span className={`font-mono text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${badgeTint}`}>
                          {category.items.length} skills
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {category.items.map((skill) => (
                          <div
                            key={skill.name}
                            className="dark-glass-card flex items-center gap-3 rounded-xl bg-white dark:bg-white/[0.06] border border-slate-200/80 dark:border-white/10 px-3 py-2.5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:border-[#1C2BFF]/35 transition-colors min-w-0"
                          >
                            <div className="w-10 h-10 rounded-lg bg-[#F5F7FC] dark:bg-white flex items-center justify-center shrink-0 border border-slate-200/70 dark:border-transparent">
                              <TechLogoMark iconKey={skill.iconKey} className="w-6 h-6" />
                            </div>
                            <div className="min-w-0">
                              <div className="text-xs font-semibold text-[#0B0F19] dark:text-white truncate">
                                {skill.name}
                              </div>
                              <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                                {skill.roleNote}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              <div className="mt-10 pt-8 border-t border-slate-300/70 dark:border-white/10 grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                <div className="dark-glass-card rounded-2xl bg-white/80 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 p-6">
                  <h4 className="font-display font-bold text-base text-[#0B0F19] dark:text-white mb-3">
                    Internship Highlights — {EXPERIENCE[0].company}
                  </h4>
                  <ul className="space-y-2">
                    {EXPERIENCE[0].bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                        <Check className="w-4 h-4 text-[#059669] dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="dark-glass-card rounded-2xl bg-white/80 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 p-6">
                  <h4 className="font-display font-bold text-base text-[#0B0F19] dark:text-white mb-3">
                    Certifications &amp; Highlights
                  </h4>
                  <ul className="space-y-2">
                    {CERTIFICATIONS.map((c) => (
                      <li key={c} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                        <Check className="w-4 h-4 text-[#6D28D9] dark:text-violet-400 shrink-0 mt-0.5" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* 6. CONTACT & DISCOVERY CALL HUB (Unified Modal Trigger — Zero Cluttering Inline Forms) */}
          <section
            id="contact"
            className="relative py-20 sm:py-24 overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[520px] -z-10"
              style={{
                background:
                  'radial-gradient(ellipse 68% 60% at 72% 0%, rgba(28,43,255,0.10) 0%, transparent 64%)',
              }}
            />

            <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Direct Contact Card (Bright, Airy, Color-Tinted Developer Card) */}
                <div className="dark-glass-card lg:col-span-5 rounded-2xl bg-gradient-to-br from-[#EEF2FF] via-[#F0F9FF] to-[#ECFDF5] dark:from-[#151D31] dark:via-[#122030] dark:to-[#112420] border border-blue-200/80 dark:border-white/10 text-[#0B0F19] dark:text-white p-7 sm:p-8 flex flex-col justify-between shadow-xs">
                  <div>
                    <div className="flex items-center gap-3 mb-5">
                      <div className="relative">
                        <img
                          src={PROFILE.cutoutPortrait}
                          alt={PROFILE.fullName}
                          className="w-12 h-12 rounded-full object-cover object-top bg-white border-2 border-white dark:border-white/20 shadow-xs"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white dark:border-[#151D31]"
                        />
                      </div>
                      <div>
                        <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1C2BFF] dark:text-sky-400">
                          Direct Contact
                        </div>
                        <div className="text-xs font-medium text-emerald-700 dark:text-emerald-300">
                          Available for hire &amp; projects
                        </div>
                      </div>
                    </div>

                    <h2 className="font-display font-bold text-3xl leading-tight text-[#0B0F19] dark:text-white">
                      Let&apos;s talk directly
                    </h2>
                    <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      Need a fast website, custom RAG AI chatbot, or dedicated Backend Developer? Reach out instantly on WhatsApp or copy my email.
                    </p>

                    <div className="mt-6 space-y-2.5">
                      <a
                        href={buildWhatsAppUrl(
                          'Hi Piyush, I want to inquire about your services!'
                        )}
                        target="_blank"
                        rel="noreferrer"
                        className="w-full rounded-xl bg-[#16A34A] text-white px-5 py-3 text-sm font-semibold flex items-center justify-center gap-2 hover:bg-[#15803D] shadow-sm transition-all hover:-translate-y-0.5"
                      >
                        <WhatsAppLogo className="w-5 h-5" />
                        Chat on WhatsApp
                      </a>

                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="w-full rounded-xl bg-white dark:bg-white/10 text-[#0B0F19] dark:text-white border border-slate-200 dark:border-white/15 hover:border-[#1C2BFF]/50 px-5 py-3 text-sm font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer"
                      >
                        {copiedEmail ? (
                          <>
                            <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                            Email copied!
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4 text-[#1C2BFF] dark:text-sky-400" />
                            <span className="truncate">{PROFILE.email}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="mt-7 pt-5 border-t border-slate-200/80 dark:border-white/10 grid grid-cols-3 gap-2">
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-white/85 dark:bg-white/8 border border-slate-200/80 dark:border-white/10 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-[#0A66C2]/50 hover:text-[#0A66C2] transition-colors"
                    >
                      <LinkedInLogo className="w-4.5 h-4.5 text-[#0A66C2]" /> LinkedIn
                    </a>
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-white/85 dark:bg-white/8 border border-slate-200/80 dark:border-white/10 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-slate-500 transition-colors"
                    >
                      <GitHubLogo className="w-4.5 h-4.5" /> GitHub
                    </a>
                    <button
                      type="button"
                      onClick={() => downloadResumePdf(PROFILE.resumeFileName)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-white/85 dark:bg-white/8 border border-slate-200/80 dark:border-white/10 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-[#1C2BFF]/50 hover:text-[#1C2BFF] transition-colors cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" /> Resume
                    </button>
                  </div>
                </div>

                {/* Single Clean Action Card Opening the Unified Inquiry / Call Modal */}
                <div className="dark-glass-card lg:col-span-7 rounded-2xl bg-white dark:bg-[#141720] border border-slate-200/90 dark:border-white/10 p-7 sm:p-9 shadow-sm flex flex-col justify-between">
                  <div>
                    <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1C2BFF] dark:text-sky-400 mb-2">
                      Project Inquiry &amp; Discovery Call
                    </p>
                    <h3 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.02em] text-[#0B0F19] dark:text-white leading-tight">
                      Have a project or role in mind?
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
                      Open the inquiry form to share your scope, or pick a 5-minute Google Meet slot—everything sends cleanly through Email or WhatsApp.
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {[
                        'Web Development',
                        'RAG AI Chatbots',
                        'Backend & REST APIs',
                        'Full-Time Backend Developer Role',
                      ].map((topic) => (
                        <button
                          key={topic}
                          type="button"
                          onClick={() => openContactModal('inquiry', topic)}
                          className="rounded-lg border border-slate-200 dark:border-white/12 bg-slate-50 dark:bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 hover:border-[#1C2BFF]/50 hover:text-[#1C2BFF] dark:hover:text-sky-300 transition-colors cursor-pointer"
                        >
                          {topic}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => openContactModal('inquiry', 'Web Development')}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1C2BFF] text-white text-sm font-semibold hover:bg-[#1421D9] hover:-translate-y-0.5 transition-all cursor-pointer shadow-sm"
                    >
                      <MessageSquare className="w-4 h-4" />
                      Open Inquiry Form
                    </button>
                    <button
                      type="button"
                      onClick={() => openContactModal('call', 'Web Development')}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-slate-300 dark:border-white/20 bg-white dark:bg-white/6 text-[#0B0F19] dark:text-white text-sm font-semibold hover:border-[#1C2BFF] hover:-translate-y-0.5 transition-all cursor-pointer"
                    >
                      <Calendar className="w-4 h-4 text-[#1C2BFF] dark:text-sky-400" />
                      Schedule 5-Min Call
                    </button>
                  </div>
                </div>
              </div>

              {/* Signature Gradient Chamfered CTA Banner with Refined Developer Gradient */}
              <div
                ref={ctaRef}
                className="relative overflow-hidden chamfer-banner bg-gradient-to-br from-[#1C2BFF] via-[#4F46E5] to-[#0EA5E9] p-10 sm:p-14 text-white"
              >
                <motion.div
                  style={{ y: ctaPolyY, rotate: ctaPolyRotate }}
                  aria-hidden="true"
                  className="hidden md:block absolute -right-12 -bottom-16 w-[400px] h-[270px] bg-white/90 dark:bg-[#0D0D0F]/80 chamfer-card will-change-transform"
                />
                <div className="relative z-10 max-w-xl">
                  <h2 className="font-display font-bold text-4xl sm:text-5xl leading-[1.02] tracking-[-0.025em]">
                    Ready to ship your next build?
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-white/90 max-w-md">
                    Download my resume or start a direct WhatsApp chat to scope your web app, backend API, or RAG AI chatbot.
                  </p>
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => openContactModal('inquiry', 'Web Development')}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#0B0F19] text-sm font-semibold hover:bg-slate-100 hover:-translate-y-0.5 transition-all cursor-pointer"
                    >
                      <MessageSquare className="w-4 h-4 text-[#1C2BFF]" />
                      Send Inquiry
                    </button>
                    <button
                      type="button"
                      onClick={() => downloadResumePdf(PROFILE.resumeFileName)}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/45 text-white text-sm font-semibold hover:bg-white/15 hover:-translate-y-0.5 transition-all cursor-pointer"
                    >
                      <Download className="w-4 h-4" />
                      Download Resume
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        <Footer theme={theme} onToggleTheme={setTheme} />

        {/* Persistent Floating WhatsApp Button */}
        <a
          href={buildWhatsAppUrl(
            'Hi Piyush, I visited your portfolio and would like to talk!'
          )}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp with Piyush"
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#16A34A] text-white px-4 py-3 shadow-lg hover:bg-[#15803D] transition-transform hover:scale-105"
        >
          <WhatsAppLogo className="w-6 h-6" />
          <span className="hidden sm:inline text-xs font-semibold">WhatsApp</span>
        </a>

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
        <ContactModal
          open={contactOpen}
          initialTab={contactTab}
          initialService={contactService}
          onClose={() => setContactOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
