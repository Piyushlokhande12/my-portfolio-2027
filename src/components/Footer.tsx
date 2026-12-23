import React from 'react';
import {
  Download,
  Moon,
  Sun,
} from 'lucide-react';
import {
  GitHubLogo,
  GmailLogo,
  LinkedInLogo,
  WhatsAppLogo,
} from './BrandIcons';
import { buildWhatsAppUrl, PROFILE } from '../data/portfolioData';
import { ThemeMode } from '../types';
import { downloadResumePdf } from '../utils/downloadResume';

interface FooterProps {
  theme: ThemeMode;
  onToggleTheme: (next: ThemeMode) => void;
}

export const Footer: React.FC<FooterProps> = ({ theme, onToggleTheme }) => {
  return (
    <footer className="bg-white dark:bg-[#0C1018] border-t border-slate-200 dark:border-white/10 text-[#0B0F19] dark:text-[#F1F5F9]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-slate-200 dark:border-white/10">
          <div className="md:col-span-5 space-y-4">
            <a
              href="#home"
              className="font-display font-extrabold text-4xl tracking-tight inline-block"
            >
              {PROFILE.shortName}
            </a>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-sm leading-relaxed">
              {PROFILE.fullName} — Backend Developer, Web Development &amp; RAG AI Chatbot Engineer based in {PROFILE.location}.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={buildWhatsAppUrl('Hi Piyush, I visited your portfolio and would like to connect!')}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#16A34A] text-white text-xs font-semibold hover:bg-[#15803D] transition-colors"
              >
                <WhatsAppLogo className="w-4.5 h-4.5" />
                Chat on WhatsApp
              </a>
              <button
                type="button"
                onClick={() => downloadResumePdf(PROFILE.resumeFileName)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-slate-300 dark:border-white/20 text-xs font-semibold hover:border-[#1C2BFF] transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Resume PDF
              </button>
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold mb-3">Sections</h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li><a href="#home" className="hover:text-[#1C2BFF]">Home</a></li>
              <li><a href="#services" className="hover:text-[#1C2BFF]">Services</a></li>
              <li><a href="#projects" className="hover:text-[#1C2BFF]">Projects</a></li>
              <li><a href="#stack" className="hover:text-[#1C2BFF]">Tech Stack</a></li>
              <li><a href="#experience" className="hover:text-[#1C2BFF]">Experience</a></li>
              <li><a href="#contact" className="hover:text-[#1C2BFF]">Contact</a></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold mb-3">Connect</h3>
            <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 hover:text-[#1C2BFF] break-all"
                >
                  <GmailLogo className="w-5 h-5 shrink-0" />
                  {PROFILE.email}
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#1C2BFF]"
                >
                  <LinkedInLogo className="w-5 h-5 shrink-0 text-[#0A66C2]" />
                  linkedin.com/in/piyush-lokhande-9118a0252
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#1C2BFF]"
                >
                  <GitHubLogo className="w-5 h-5 shrink-0" />
                  github.com/Piyushlokhande12
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            © 2026 {PROFILE.fullName} · Built with React, TypeScript &amp; Tailwind CSS
          </div>

          {/* Dual-Theme Toggle */}
          <div
            role="group"
            aria-label="Theme switcher"
            className="inline-flex items-center p-1 rounded-full bg-slate-100 dark:bg-white/10"
          >
            <button
              type="button"
              aria-label="Switch to dark theme"
              aria-pressed={theme === 'dark'}
              onClick={() => onToggleTheme('dark')}
              className={`w-9 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                theme === 'dark'
                  ? 'bg-[#1C2BFF] text-white'
                  : 'text-slate-500 hover:text-[#0B0F19]'
              }`}
            >
              <Moon className="w-4 h-4" />
            </button>
            <button
              type="button"
              aria-label="Switch to light theme"
              aria-pressed={theme === 'light'}
              onClick={() => onToggleTheme('light')}
              className={`w-9 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                theme === 'light'
                  ? 'bg-[#1C2BFF] text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Sun className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
