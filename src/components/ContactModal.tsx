import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Mail,
  MessageSquare,
  X,
} from 'lucide-react';
import { GmailLogo, WhatsAppLogo } from './BrandIcons';
import { buildMailtoUrl, buildWhatsAppUrl, PROFILE } from '../data/portfolioData';

export type ContactModalTab = 'inquiry' | 'call';

interface ContactModalProps {
  open: boolean;
  initialTab?: ContactModalTab;
  initialService?: string;
  onClose: () => void;
}

const SERVICE_OPTIONS = [
  'Web Development',
  'RAG AI Chatbots',
  'Backend & REST APIs',
  'Full-Time Backend Developer Role',
];

const TIME_SLOTS = [
  '10:00 AM',
  '11:30 AM',
  '02:00 PM',
  '04:00 PM',
  '06:00 PM',
  '07:30 PM',
];

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function startOfDay(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function getDefaultSelectedDate() {
  const d = startOfDay(new Date());
  d.setDate(d.getDate() + 1);
  return d;
}

function isSameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function formatDateLabel(d: Date) {
  return d.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function buildMonthGrid(year: number, month: number): (Date | null)[] {
  const firstDay = new Date(year, month, 1);
  const startWeekday = firstDay.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (Date | null)[] = [];
  for (let i = 0; i < startWeekday; i += 1) cells.push(null);
  for (let day = 1; day <= daysInMonth; day += 1) {
    cells.push(new Date(year, month, day));
  }
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

export const ContactModal: React.FC<ContactModalProps> = ({
  open,
  initialTab = 'inquiry',
  initialService = 'Web Development',
  onClose,
}) => {
  const today = useMemo(() => startOfDay(new Date()), []);
  const defaultDate = useMemo(() => getDefaultSelectedDate(), []);

  const [tab, setTab] = useState<ContactModalTab>(initialTab);
  const [service, setService] = useState(initialService);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  // Full interactive month calendar state
  const [viewYear, setViewYear] = useState(defaultDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(defaultDate.getMonth());
  const [selectedDate, setSelectedDate] = useState<Date>(defaultDate);
  const [slot, setSlot] = useState(TIME_SLOTS[1]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!open) return;
    setTab(initialTab);
    setService(
      SERVICE_OPTIONS.includes(initialService) ? initialService : SERVICE_OPTIONS[0]
    );
    setReady(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, initialTab, initialService, onClose]);

  const monthCells = useMemo(
    () => buildMonthGrid(viewYear, viewMonth),
    [viewYear, viewMonth]
  );

  const monthLabel = new Date(viewYear, viewMonth, 1).toLocaleDateString('en-IN', {
    month: 'long',
    year: 'numeric',
  });

  const canGoPrev =
    viewYear > today.getFullYear() ||
    (viewYear === today.getFullYear() && viewMonth > today.getMonth());

  const handlePrevMonth = () => {
    if (!canGoPrev) return;
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const selectedDateLabel = formatDateLabel(selectedDate);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    if (tab === 'inquiry' && !message.trim()) return;
    setReady(true);
  };

  const composedBody =
    tab === 'call'
      ? `Hi Piyush,\n\nI'd like to schedule a 5-minute discovery call.\n\nDate: ${selectedDateLabel}\nTime: ${slot} IST\nTopic: ${service}\nName: ${name}\nEmail: ${email}${message.trim() ? `\nNotes: ${message}` : ''}`
      : `Hi Piyush,\n\nI'd like to inquire about: ${service}\n\nName: ${name}\nEmail: ${email}\n\nProject Details:\n${message}`;

  const mailtoHref = buildMailtoUrl(
    tab === 'call'
      ? `5-Min Discovery Call — ${selectedDateLabel} at ${slot} IST`
      : `Service Inquiry: ${service} — ${name}`,
    composedBody
  );
  const whatsappHref = buildWhatsAppUrl(composedBody);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Contact Piyush"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-2xl bg-white dark:bg-[#131722] text-[#0B0F19] dark:text-[#F1F5F9] shadow-2xl border border-slate-200 dark:border-white/10"
          >
            {/* Sticky Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-3 px-6 py-4 bg-white/95 dark:bg-[#131722]/95 backdrop-blur-sm border-b border-slate-200 dark:border-white/10">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={PROFILE.cutoutPortrait}
                  alt={PROFILE.fullName}
                  className="w-9 h-9 rounded-full object-cover object-top bg-slate-100 border border-slate-200 dark:border-white/15 shrink-0"
                />
                <div className="min-w-0">
                  <div className="font-display font-bold text-base leading-tight truncate">
                    Let&apos;s work together
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                    Send via Email or WhatsApp in one click
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close contact modal"
                className="w-8 h-8 rounded-full bg-slate-100 dark:bg-white/10 flex items-center justify-center hover:bg-slate-200 dark:hover:bg-white/20 cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-5">
              {/* Unified Mode Switcher */}
              <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-slate-100 dark:bg-white/8">
                <button
                  type="button"
                  onClick={() => {
                    setTab('inquiry');
                    setReady(false);
                  }}
                  className={`inline-flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    tab === 'inquiry'
                      ? 'bg-white text-[#0B0F19] shadow-xs dark:bg-[#1C2BFF] dark:text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:text-[#0B0F19] dark:hover:text-white'
                  }`}
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  Project Inquiry
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTab('call');
                    setReady(false);
                  }}
                  className={`inline-flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    tab === 'call'
                      ? 'bg-white text-[#0B0F19] shadow-xs dark:bg-[#1C2BFF] dark:text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:text-[#0B0F19] dark:hover:text-white'
                  }`}
                >
                  <Calendar className="w-3.5 h-3.5" />
                  Book 5-Min Call
                </button>
              </div>

              {ready ? (
                <div className="py-6 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/15 text-emerald-600 mx-auto flex items-center justify-center">
                    <Check className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xl">
                      {tab === 'call' ? 'Call request ready!' : 'Message ready!'}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 max-w-sm mx-auto">
                      {tab === 'call'
                        ? `Confirm ${selectedDateLabel} at ${slot} IST for ${service} using Email or WhatsApp.`
                        : `Send your ${service} inquiry directly to Piyush via Email or WhatsApp.`}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1C2BFF] text-white text-sm font-semibold hover:bg-[#1421D9] transition-colors"
                    >
                      <GmailLogo className="w-5 h-5" />
                      Send via Email
                    </a>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#16A34A] text-white text-sm font-semibold hover:bg-[#15803D] transition-colors"
                    >
                      <WhatsAppLogo className="w-5 h-5" />
                      Send on WhatsApp
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => setReady(false)}
                    className="text-xs text-slate-500 hover:text-[#1C2BFF] underline cursor-pointer pt-1"
                  >
                    Edit details
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {tab === 'call' && (
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 p-4">
                      {/* Full Interactive Month Calendar with Prev / Next Controls */}
                      <div className="md:col-span-7">
                        <div className="flex items-center justify-between mb-3">
                          <span className="font-display font-bold text-sm text-[#0B0F19] dark:text-white">
                            {monthLabel}
                          </span>
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={handlePrevMonth}
                              disabled={!canGoPrev}
                              aria-label="Previous month"
                              className={`w-7 h-7 rounded-lg border flex items-center justify-center transition-colors ${
                                canGoPrev
                                  ? 'bg-white dark:bg-[#0D111A] border-slate-200 dark:border-white/15 text-slate-700 dark:text-slate-200 hover:border-[#1C2BFF] hover:text-[#1C2BFF] cursor-pointer'
                                  : 'border-slate-200/60 dark:border-white/5 text-slate-300 dark:text-slate-600 cursor-not-allowed'
                              }`}
                            >
                              <ChevronLeft className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={handleNextMonth}
                              aria-label="Next month"
                              className="w-7 h-7 rounded-lg bg-white dark:bg-[#0D111A] border border-slate-200 dark:border-white/15 text-slate-700 dark:text-slate-200 hover:border-[#1C2BFF] hover:text-[#1C2BFF] flex items-center justify-center transition-colors cursor-pointer"
                            >
                              <ChevronRight className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        <div className="grid grid-cols-7 gap-1 mb-1 text-center">
                          {WEEKDAYS.map((wd) => (
                            <div
                              key={wd}
                              className="font-mono text-[10px] font-semibold uppercase text-slate-400 dark:text-slate-500 py-1"
                            >
                              {wd}
                            </div>
                          ))}
                        </div>

                        <div className="grid grid-cols-7 gap-1">
                          {monthCells.map((cell, idx) => {
                            if (!cell) {
                              return <div key={`empty-${idx}`} className="h-8" />;
                            }
                            const isPast = cell < today;
                            const isToday = isSameDay(cell, today);
                            const isSelected = isSameDay(cell, selectedDate);
                            return (
                              <button
                                key={cell.toISOString()}
                                type="button"
                                disabled={isPast}
                                onClick={() => setSelectedDate(cell)}
                                className={`h-8 w-full rounded-lg font-mono text-xs font-medium tabular-nums transition-all ${
                                  isSelected
                                    ? 'bg-[#1C2BFF] text-white font-semibold shadow-sm cursor-pointer'
                                    : isPast
                                    ? 'text-slate-300 dark:text-slate-600 cursor-not-allowed'
                                    : isToday
                                    ? 'bg-sky-50 dark:bg-sky-500/15 text-[#1C2BFF] dark:text-sky-300 ring-1 ring-[#1C2BFF]/40 hover:bg-sky-100 cursor-pointer'
                                    : 'bg-white dark:bg-[#0D111A] text-slate-700 dark:text-slate-200 border border-slate-200/70 dark:border-white/8 hover:border-[#1C2BFF]/60 hover:bg-blue-50/70 dark:hover:bg-white/10 cursor-pointer'
                                }`}
                              >
                                {cell.getDate()}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Time Slots Column */}
                      <div className="md:col-span-5 flex flex-col justify-between border-t md:border-t-0 md:border-l border-slate-200 dark:border-white/10 pt-3 md:pt-0 md:pl-4">
                        <div>
                          <div className="text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1 flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5 text-[#1C2BFF] dark:text-sky-400" />
                            Time (IST)
                          </div>
                          <div className="font-mono text-[11px] text-[#1C2BFF] dark:text-sky-300 mb-3">
                            {selectedDateLabel}
                          </div>
                          <div className="grid grid-cols-2 gap-1.5">
                            {TIME_SLOTS.map((t) => {
                              const active = t === slot;
                              return (
                                <button
                                  key={t}
                                  type="button"
                                  onClick={() => setSlot(t)}
                                  className={`rounded-lg py-2 px-2 text-[11px] font-mono tabular-nums font-semibold border transition-colors cursor-pointer ${
                                    active
                                      ? 'bg-[#1C2BFF] text-white border-[#1C2BFF] shadow-xs'
                                      : 'bg-white dark:bg-[#0D111A] border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:border-[#1C2BFF]/60'
                                  }`}
                                >
                                  {t}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="mt-4 pt-3 border-t border-slate-200/80 dark:border-white/10 text-[11px] text-slate-500 dark:text-slate-400">
                          5-min Google Meet link sent after confirming via Email or WhatsApp.
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <label className="block">
                      <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                        Your name
                      </span>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full name"
                        className="mt-1.5 w-full rounded-lg bg-slate-50 dark:bg-[#0C1018] border border-slate-200 dark:border-white/12 px-3.5 py-2.5 text-sm outline-none focus:border-[#1C2BFF] focus:ring-2 focus:ring-[#1C2BFF]/15 transition"
                      />
                    </label>
                    <label className="block">
                      <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                        Your email
                      </span>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-1.5 w-full rounded-lg bg-slate-50 dark:bg-[#0C1018] border border-slate-200 dark:border-white/12 px-3.5 py-2.5 text-sm outline-none focus:border-[#1C2BFF] focus:ring-2 focus:ring-[#1C2BFF]/15 transition"
                      />
                    </label>
                  </div>

                  <label className="block">
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {tab === 'call' ? 'Topic' : 'Service needed'}
                    </span>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="mt-1.5 w-full rounded-lg bg-slate-50 dark:bg-[#0C1018] border border-slate-200 dark:border-white/12 px-3.5 py-2.5 text-sm outline-none focus:border-[#1C2BFF] focus:ring-2 focus:ring-[#1C2BFF]/15 transition"
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt}>{opt}</option>
                      ))}
                    </select>
                  </label>

                  <label className="block">
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {tab === 'call' ? 'Notes (optional)' : 'Project details'}
                    </span>
                    <textarea
                      required={tab === 'inquiry'}
                      rows={tab === 'call' ? 2 : 3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={
                        tab === 'call'
                          ? 'Briefly share what you would like to cover...'
                          : 'Tell me about your project, timeline, or role details...'
                      }
                      className="mt-1.5 w-full rounded-lg bg-slate-50 dark:bg-[#0C1018] border border-slate-200 dark:border-white/12 px-3.5 py-2.5 text-sm outline-none focus:border-[#1C2BFF] focus:ring-2 focus:ring-[#1C2BFF]/15 transition resize-none"
                    />
                  </label>

                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <button
                      type="submit"
                      className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 rounded-full bg-[#1C2BFF] text-white py-2.5 px-5 text-sm font-semibold hover:bg-[#1421D9] transition-colors cursor-pointer"
                    >
                      <Mail className="w-4 h-4" />
                      {tab === 'call'
                        ? `Confirm ${selectedDate.toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                          })} · ${slot}`
                        : 'Continue to Send'}
                    </button>
                    <a
                      href={buildWhatsAppUrl(
                        `Hi Piyush, I'd like to discuss ${service}.`
                      )}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#16A34A] text-[#16A34A] dark:text-emerald-400 dark:border-emerald-500/50 py-2.5 px-4 text-sm font-semibold hover:bg-[#16A34A]/10 transition-colors"
                    >
                      <WhatsAppLogo className="w-5 h-5" />
                      WhatsApp
                    </a>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
