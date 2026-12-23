import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { GitHubLogo, WhatsAppLogo } from './BrandIcons';
import { buildWhatsAppUrl } from '../data/portfolioData';
import { ProjectItem } from '../types';

export const ProjectModal: React.FC<{
  project: ProjectItem | null;
  onClose: () => void;
}> = ({ project, onClose }) => {
  const [lens, setLens] = useState<'product' | 'system'>('product');

  useEffect(() => {
    if (!project) return;
    setLens('product');
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white dark:bg-[#11151E] text-[#0B0F19] dark:text-[#F1F5F9] shadow-2xl border border-slate-200 dark:border-white/10"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white/95 dark:bg-[#11151E]/95 backdrop-blur-sm border-b border-slate-200 dark:border-white/10">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {project.category} · {project.period}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="w-9 h-9 rounded-full bg-slate-100 dark:bg-white/10 flex items-center justify-center hover:bg-slate-200 dark:hover:bg-white/20 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl leading-tight">
                  {project.title}
                </h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {project.shortDescription}
                </p>
              </div>

              {/* Dual-Lens Toggle inspired by mayursonare.vercel.app */}
              <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-white/8">
                {(['product', 'system'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setLens(tab)}
                    className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      lens === tab
                        ? 'bg-white text-[#0B0F19] shadow-sm dark:bg-[#1C2BFF] dark:text-white'
                        : 'text-slate-600 dark:text-slate-300 hover:text-[#0B0F19] dark:hover:text-white'
                    }`}
                  >
                    {tab === 'product' ? 'Product View' : 'System Architecture'}
                  </button>
                ))}
              </div>

              {lens === 'product' ? (
                <div className="space-y-4">
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {project.productView.summary}
                  </p>
                  <ul className="space-y-2.5">
                    {project.productView.outcomes.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300"
                      >
                        <Check className="w-4 h-4 text-[#1C2BFF] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="rounded-xl bg-slate-100 dark:bg-[#0C1018] px-4 py-3 font-mono text-xs text-slate-800 dark:text-sky-300">
                    {project.systemView.architecture}
                  </div>
                  <ul className="space-y-2.5">
                    {project.systemView.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300"
                      >
                        <Check className="w-4 h-4 text-[#0EA5E9] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="pt-4 border-t border-slate-200 dark:border-white/10 text-xs text-slate-500 dark:text-slate-400">
                Tech stack: {project.tech.join(' · ')}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#0B0F19] text-white dark:bg-white dark:text-[#0B0F19] text-xs font-semibold hover:opacity-90"
                >
                  <GitHubLogo className="w-4.5 h-4.5" />
                  View GitHub <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={buildWhatsAppUrl(
                    `Hi Piyush, I saw your "${project.title}" project and would like to discuss a similar build.`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#16A34A] text-white text-xs font-semibold hover:bg-[#15803D]"
                >
                  <WhatsAppLogo className="w-4.5 h-4.5" />
                  Discuss on WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
