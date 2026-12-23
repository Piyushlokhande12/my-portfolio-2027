import React from 'react';
import { Bot, Check, CheckCircle2, Code2, Lock, Server, ShieldCheck } from 'lucide-react';
import { TechLogoMark } from './TechIcon';

/** Crisp dark inset UI mockups tailored strictly to Piyush's real projects & services */

export const MstDaoMockup: React.FC = () => (
  <div className="w-full rounded-xl bg-white/90 dark:bg-[#101827] p-4 text-[#0F172A] dark:text-white shadow-sm border border-blue-200/80 dark:border-blue-400/20">
    <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 mb-3">
      <span className="inline-flex items-center gap-1.5 font-mono">
        <ShieldCheck className="w-3.5 h-3.5 text-[#2563EB] dark:text-sky-400" />
        POST /proposals/vote
      </span>
      <span className="font-mono font-semibold text-emerald-600 dark:text-emerald-400">
        200 OK
      </span>
    </div>
    <div className="font-mono text-sm font-semibold text-[#0B0F19] dark:text-white">
      On-Chain Governance API
    </div>
    <div className="mt-2 h-2 w-full rounded-full bg-blue-100 dark:bg-white/10 overflow-hidden">
      <div className="h-full w-4/5 bg-gradient-to-r from-[#38BDF8] to-[#2563EB] rounded-full" />
    </div>
    <div className="mt-3 grid grid-cols-3 gap-2 text-center font-mono text-[10px] text-slate-700 dark:text-slate-200">
      <div className="rounded-lg bg-slate-100 dark:bg-white/10 py-1.5 flex items-center justify-center gap-1">
        <TechLogoMark iconKey="nestjs" className="w-4.5 h-4.5" />
        NestJS
      </div>
      <div className="rounded-lg bg-slate-100 dark:bg-white/10 py-1.5 flex items-center justify-center gap-1">
        <TechLogoMark iconKey="solidity" className="w-4.5 h-4.5" />
        Solidity
      </div>
      <div className="rounded-lg bg-slate-100 dark:bg-white/10 py-1.5 flex items-center justify-center gap-1">
        <TechLogoMark iconKey="web3" className="w-4.5 h-4.5" />
        Web3
      </div>
    </div>
  </div>
);

export const TragoMockup: React.FC = () => (
  <div className="w-full rounded-xl bg-white/90 dark:bg-[#112122] p-4 text-[#0F172A] dark:text-white shadow-sm border border-teal-200/80 dark:border-teal-400/20">
    <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-300 mb-2.5">
      <span className="inline-flex items-center gap-1.5 font-mono">
        <Lock className="w-3.5 h-3.5 text-[#0D9488] dark:text-teal-300" />
        JWT + RBAC Guard
      </span>
      <span className="text-[10px] text-[#0F766E] dark:text-teal-200 font-mono font-semibold">
        MVC
      </span>
    </div>
    <div className="space-y-1.5 font-mono text-[11px]">
      <div className="flex items-center justify-between rounded-lg bg-slate-100 dark:bg-white/8 px-2.5 py-1.5">
        <span className="text-slate-700 dark:text-slate-200">GET /api/trips</span>
        <span className="font-semibold text-[#0F766E] dark:text-teal-300">indexed</span>
      </div>
      <div className="flex items-center justify-between rounded-lg bg-slate-100 dark:bg-white/8 px-2.5 py-1.5">
        <span className="text-slate-700 dark:text-slate-200">POST /bookings</span>
        <span className="font-semibold text-emerald-600 dark:text-emerald-300">verified</span>
      </div>
    </div>
  </div>
);

export const EcommerceMockup: React.FC = () => (
  <div className="w-full rounded-xl bg-white/90 dark:bg-[#111E2C] p-4 text-[#0F172A] dark:text-white shadow-sm border border-sky-200/80 dark:border-sky-400/20">
    <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-300 mb-2.5">
      <span className="font-mono">POST /orders/verify</span>
      <CheckCircle2 className="w-3.5 h-3.5 text-[#0284C7] dark:text-sky-400" />
    </div>
    <div className="space-y-2 text-[11px]">
      <div className="flex items-center justify-between">
        <span className="text-slate-600 dark:text-slate-300">Payment webhook</span>
        <span className="font-mono font-semibold text-emerald-600 dark:text-emerald-300">
          Verified
        </span>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-slate-600 dark:text-slate-300">Inventory lock</span>
        <span className="font-mono font-semibold text-[#0284C7] dark:text-sky-300">
          Atomic
        </span>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-slate-600 dark:text-slate-300">Order status</span>
        <span className="font-mono font-semibold text-[#4F46E5] dark:text-indigo-300">
          Auto-updated
        </span>
      </div>
    </div>
  </div>
);

export const RagChatbotMockup: React.FC = () => (
  <div className="w-full rounded-xl bg-white/90 dark:bg-[#16162A] p-4 text-[#0F172A] dark:text-white shadow-sm border border-indigo-200/80 dark:border-indigo-400/20">
    <div className="flex items-center gap-2 text-[11px] text-[#4338CA] dark:text-indigo-300 mb-3">
      <Bot className="w-3.5 h-3.5" />
      <span className="font-semibold">RAG Knowledge Assistant</span>
    </div>
    <div className="space-y-2 text-[11px]">
      <div className="rounded-lg bg-slate-100 dark:bg-white/10 px-3 py-2 text-slate-700 dark:text-slate-200">
        Summarize our refund policy from PDF.
      </div>
      <div className="rounded-lg bg-indigo-50 dark:bg-indigo-500/30 border border-indigo-200 dark:border-indigo-400/30 px-3 py-2 text-indigo-950 dark:text-indigo-50">
        Refunds process within 5 business days.{' '}
        <span className="text-[#4F46E5] dark:text-indigo-200 font-mono text-[10px]">
          [policy.pdf p.4]
        </span>
      </div>
    </div>
  </div>
);

export const ExperienceMockup: React.FC = () => (
  <div className="w-full rounded-xl bg-white/90 dark:bg-[#141A24] p-4 text-[#0F172A] dark:text-white shadow-sm border border-slate-200/90 dark:border-slate-500/25">
    <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-300 mb-2.5">
      <span className="font-mono font-medium">Codes For Tomorrow</span>
      <span className="font-mono font-semibold text-[#1D4ED8] dark:text-sky-300">
        5 mo
      </span>
    </div>
    <div className="space-y-2 text-[11px] text-slate-700 dark:text-slate-200">
      <div className="flex items-center gap-2">
        <Check className="w-3.5 h-3.5 text-[#0284C7] dark:text-sky-400 shrink-0" />
        <span>Modular NestJS REST APIs</span>
      </div>
      <div className="flex items-center gap-2">
        <Check className="w-3.5 h-3.5 text-[#0284C7] dark:text-sky-400 shrink-0" />
        <span>JWT Auth &amp; Error Middleware</span>
      </div>
      <div className="flex items-center gap-2">
        <Check className="w-3.5 h-3.5 text-[#0284C7] dark:text-sky-400 shrink-0" />
        <span>MongoDB / PostgreSQL Schemas</span>
      </div>
    </div>
  </div>
);

export const ServiceHeroPreview: React.FC<{ variant: 'web' | 'rag' | 'api' }> = ({
  variant,
}) => {
  if (variant === 'web') {
    return (
      <div className="rounded-xl bg-gradient-to-br from-[#F4F6FA] via-[#EAEFF7] to-[#DFEAFA] dark:from-[#1E293B] dark:via-[#1B263B] dark:to-[#172033] p-3.5 text-[#0F172A] dark:text-slate-100 border border-slate-200/90 dark:border-slate-700/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] dark:shadow-none">
        <div className="flex items-center gap-1.5 mb-2.5">
          <span className="w-2 h-2 rounded-full bg-rose-400/90" />
          <span className="w-2 h-2 rounded-full bg-amber-400/90" />
          <span className="w-2 h-2 rounded-full bg-emerald-400/90" />
          <span className="ml-auto text-[10px] font-mono font-medium text-slate-500 dark:text-slate-300">
            React + TS
          </span>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          <div className="col-span-2 h-8 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#38BDF8] shadow-sm" />
          <div className="h-8 rounded-lg bg-white/90 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-600/60 flex items-center justify-center">
            <Code2 className="w-3.5 h-3.5 text-[#1D4ED8] dark:text-sky-300" />
          </div>
          <div className="h-3.5 rounded-md bg-white/80 dark:bg-slate-700/60 border border-slate-200/60 dark:border-slate-600/40" />
          <div className="h-3.5 rounded-md bg-white/80 dark:bg-slate-700/60 border border-slate-200/60 dark:border-slate-600/40" />
          <div className="h-3.5 rounded-md bg-white/80 dark:bg-slate-700/60 border border-slate-200/60 dark:border-slate-600/40" />
        </div>
      </div>
    );
  }

  if (variant === 'rag') {
    return (
      <div className="rounded-xl bg-gradient-to-br from-[#F6F5FB] via-[#EEEBF8] to-[#E6E1F7] dark:from-[#26203A] dark:via-[#211C33] dark:to-[#1B172B] p-3.5 text-[#1E1B4B] dark:text-slate-100 border border-violet-200/80 dark:border-violet-700/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] dark:shadow-none space-y-2">
        <div className="flex items-center justify-between text-[10px] text-[#6D28D9] dark:text-violet-300 font-mono font-semibold">
          <span>RAG Pipeline</span>
          <Bot className="w-3.5 h-3.5" />
        </div>
        <div className="rounded-lg bg-white/90 dark:bg-slate-800/75 border border-violet-200/70 dark:border-violet-600/40 px-2.5 py-1.5 text-[10px] font-medium text-slate-700 dark:text-slate-200 shadow-xs">
          Docs → Vectors → Grounded Reply
        </div>
        <div className="h-1.5 w-full rounded-full bg-slate-200/90 dark:bg-slate-700/80 overflow-hidden">
          <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#38BDF8]" />
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-gradient-to-br from-[#F2F7F5] via-[#E8F2EE] to-[#DDECED] dark:from-[#182B27] dark:via-[#142522] dark:to-[#111F1D] p-3.5 text-[#0F172A] dark:text-slate-100 border border-emerald-200/80 dark:border-emerald-700/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] dark:shadow-none space-y-1.5 font-mono text-[10px]">
      <div className="flex items-center justify-between text-[#047857] dark:text-emerald-300 font-semibold">
        <span>GET /api/v1/status</span>
        <Server className="w-3.5 h-3.5" />
      </div>
      <div className="rounded-lg bg-white/90 dark:bg-slate-800/75 border border-emerald-200/70 dark:border-emerald-600/40 px-2.5 py-1.5 text-slate-700 dark:text-slate-200 shadow-xs">
        NestJS · JWT · RBAC · SQL
      </div>
      <div className="text-right font-semibold text-[#0284C7] dark:text-sky-300">
        200 OK · Modular
      </div>
    </div>
  );
};
