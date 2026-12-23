import React, { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

interface ShowcaseSlide {
  id: string;
  src: string;
  alt: string;
  label: string;
  accent: string;
}

const SLIDES: ShowcaseSlide[] = [
  {
    id: 'enterprise',
    src: '/assets/aistudio/Gemini_Generated_Image_d371efb2ec9d6623__1__e91dad79.png',
    alt: 'Enterprise call center live hub dashboard on laptop and desktop browser',
    label: 'Enterprise Hub',
    accent: '#2563EB',
  },
  {
    id: 'agent-assist',
    src: '/assets/aistudio/Gemini_Generated_Image_c375eaf5509ac372_d57ec59a.png',
    alt: 'Live agent assist mobile app and real-time analytics dashboard',
    label: 'Live Agent Assist',
    accent: '#0D9488',
  },
  {
    id: 'speech-ai',
    src: '/assets/aistudio/Gemini_Generated_Image_d371efb2ec9d6623__2__101e267d.png',
    alt: 'Real-time speech AI analytics and transcription dashboard on tablet and web',
    label: 'Speech Analytics',
    accent: '#059669',
  },
  {
    id: 'sales',
    src: '/assets/aistudio/Gemini_Generated_Image_d371efb2ec9d6623_136c2df4.png',
    alt: 'Sales conversion and supervisor analytics dashboard on desktop monitor and browser',
    label: 'Sales Analytics',
    accent: '#EA580C',
  },
];

const AUTO_INTERVAL_MS = 4200;

export const HeroShowcaseSlider: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);

  // Subtle interactive 3D pointer parallax tilt on hover
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-5, 5]), {
    stiffness: 260,
    damping: 26,
  });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [4, -4]), {
    stiffness: 260,
    damping: 26,
  });

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, AUTO_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [paused, index]);

  const goTo = (nextIdx: number) => {
    const wrapped = (nextIdx + SLIDES.length) % SLIDES.length;
    setDirection(wrapped > index || (index === SLIDES.length - 1 && wrapped === 0) ? 1 : -1);
    setIndex(wrapped);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mx.set(0);
    my.set(0);
    setPaused(false);
  };

  const activeSlide = SLIDES[index];

  return (
    <div
      className="w-full max-w-[290px] sm:max-w-[380px] md:max-w-[420px] lg:max-w-[440px] mx-auto lg:ml-auto lg:mr-0"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={handlePointerLeave}
      style={{ perspective: 1100 }}
    >
      {/* Main Interactive Slide Frame */}
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        onPointerMove={handlePointerMove}
        className="group relative aspect-[4/3] w-full rounded-xl sm:rounded-2xl overflow-hidden bg-white dark:bg-[#141822] border border-slate-200/90 dark:border-white/12 shadow-[0_18px_42px_-16px_rgba(15,23,42,0.22)] dark:shadow-[0_18px_42px_-16px_rgba(0,0,0,0.55)]"
      >
        {/* Auto-advance progress bar */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 z-20 h-[2.5px] bg-black/5 dark:bg-white/10"
        >
          <motion.div
            key={`${activeSlide.id}-${paused}`}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: paused ? 0 : 1 }}
            transition={{
              duration: paused ? 0 : AUTO_INTERVAL_MS / 1000,
              ease: 'linear',
            }}
            className="h-full origin-left"
            style={{ backgroundColor: activeSlide.accent }}
          />
        </div>

        {/* Draggable / Swipeable Slides */}
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={activeSlide.id}
            custom={direction}
            variants={{
              enter: (dir: number) => ({
                x: dir > 0 ? '14%' : '-14%',
                opacity: 0,
                scale: 0.98,
              }),
              center: { x: 0, opacity: 1, scale: 1 },
              exit: (dir: number) => ({
                x: dir > 0 ? '-14%' : '14%',
                opacity: 0,
                scale: 0.98,
              }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            onDragEnd={(_, info) => {
              if (info.offset.x < -40) goTo(index + 1);
              else if (info.offset.x > 40) goTo(index - 1);
            }}
            className="absolute inset-0 cursor-grab active:cursor-grabbing select-none"
          >
            <img
              src={activeSlide.src}
              alt={activeSlide.alt}
              draggable={false}
              className="w-full h-full object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>

        {/* Left / Right Arrow Controls */}
        <button
          type="button"
          onClick={() => goTo(index - 1)}
          aria-label="Previous showcase slide"
          className="absolute left-2 sm:left-2.5 top-1/2 -translate-y-1/2 z-20 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/90 dark:bg-[#0F131C]/85 border border-slate-200/80 dark:border-white/15 text-[#0B0F19] dark:text-white shadow-md backdrop-blur-sm flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover:opacity-100 hover:scale-105 hover:bg-white transition-all cursor-pointer"
        >
          <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </button>

        <button
          type="button"
          onClick={() => goTo(index + 1)}
          aria-label="Next showcase slide"
          className="absolute right-2 sm:right-2.5 top-1/2 -translate-y-1/2 z-20 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/90 dark:bg-[#0F131C]/85 border border-slate-200/80 dark:border-white/15 text-[#0B0F19] dark:text-white shadow-md backdrop-blur-sm flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover:opacity-100 hover:scale-105 hover:bg-white transition-all cursor-pointer"
        >
          <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </button>

        {/* Compact Bottom Counter + Pause/Play Pill */}
        <div className="absolute bottom-2 right-2 sm:bottom-2.5 sm:right-2.5 z-20 flex items-center gap-1 rounded-full bg-white/90 dark:bg-[#0F131C]/85 border border-slate-200/80 dark:border-white/15 backdrop-blur-sm px-2 py-0.5 shadow-sm">
          <span className="font-mono text-[10px] font-semibold tabular-nums text-[#0B0F19] dark:text-white">
            0{index + 1} / 0{SLIDES.length}
          </span>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
            className="w-4 h-4 rounded-full flex items-center justify-center text-slate-700 dark:text-slate-200 hover:text-[#1C2BFF] cursor-pointer"
          >
            {paused ? <Play className="w-2.5 h-2.5" /> : <Pause className="w-2.5 h-2.5" />}
          </button>
        </div>
      </motion.div>

      {/* Compact Interactive Label Selector Strip */}
      <div className="mt-2.5 sm:mt-3 grid grid-cols-2 sm:grid-cols-4 gap-1.5">
        {SLIDES.map((slide, idx) => {
          const active = idx === index;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => goTo(idx)}
              className={`group relative rounded-lg sm:rounded-xl px-2 py-1.5 text-left border transition-all cursor-pointer ${
                active
                  ? 'bg-white dark:bg-[#161B26] border-[#1C2BFF]/40 dark:border-sky-400/50 shadow-sm'
                  : 'bg-white/60 dark:bg-white/[0.04] border-slate-200/80 dark:border-white/10 hover:bg-white dark:hover:bg-white/[0.08]'
              }`}
            >
              <div className="flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 rounded-full shrink-0 transition-transform group-hover:scale-125"
                  style={{ backgroundColor: slide.accent, opacity: active ? 1 : 0.45 }}
                />
                <span
                  className={`text-[10px] font-semibold truncate ${
                    active
                      ? 'text-[#0B0F19] dark:text-white'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {slide.label}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
