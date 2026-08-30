'use client';

import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Lock, FileText, AlertTriangle, Cookie, Calendar, ShieldCheck, Eye, Shield, ArrowRight, X, LucideIcon } from 'lucide-react';
import { PolicyItem } from '@/types';

const IconMap: Record<string, LucideIcon> = {
  Lock,
  FileText,
  AlertTriangle,
  Cookie,
  Calendar,
  ShieldCheck,
  Eye,
  Shield,
};

interface PolicyCardProps {
  policy: PolicyItem;
}

export function PolicyCard({ policy }: PolicyCardProps) {
  const [open, setOpen] = useState(false);
  const IconComponent = IconMap[policy.icon] || FileText;

  // Lock body scroll while modal is open
  useEffect(() => {
    if (open) {
      const original = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = original;
      };
    }
  }, [open]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      {/* Card */}
      <div id={policy.id} className="group bg-white rounded-[20px] p-6 md:p-7 border border-gray-100 hover:border-[#B91C1C]/30 hover:shadow-[0_12px_32px_rgba(185,28,28,0.08)] hover:-translate-y-1 transition-all duration-300 h-full flex flex-col scroll-mt-24">
        <div className="w-11 h-11 md:w-12 md:h-12 rounded-[12px] bg-[#FEF2F2] flex items-center justify-center mb-4 md:mb-5 group-hover:bg-[#B91C1C] transition-colors duration-300">
          <IconComponent className="text-[#B91C1C] group-hover:text-white transition-colors duration-300" size={20} strokeWidth={1.75} />
        </div>
        <h3 className="text-[15px] md:text-[16px] font-bold text-[#1F2937] mb-2 md:mb-3 font-serif">{policy.title}</h3>
        <p className="text-[13px] text-gray-500 leading-[1.7] flex-grow mb-5">{policy.description}</p>

        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          className="mt-auto inline-flex items-center gap-1.5 text-[#B91C1C] text-[13px] font-bold hover:gap-2.5 transition-all self-start focus:outline-none focus:ring-2 focus:ring-[#B91C1C]/30 rounded"
        >
          <span>Read Policy</span>
          <ArrowRight size={14} />
        </button>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={`${policy.id}-title`}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />

            {/* Panel */}
            <motion.div
              className="relative bg-white rounded-[20px] w-full max-w-[560px] max-h-[85vh] overflow-hidden shadow-2xl flex flex-col"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-4 p-6 md:p-7 border-b border-gray-100">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 md:w-12 md:h-12 rounded-[12px] bg-[#FEF2F2] flex items-center justify-center flex-shrink-0">
                    <IconComponent className="text-[#B91C1C]" size={20} strokeWidth={1.75} />
                  </div>
                  <div>
                    <div className="inline-flex items-center gap-2 text-[#B91C1C] text-[10px] font-bold tracking-[0.12em] uppercase mb-1">
                      Corporate Policy
                    </div>
                    <h3 id={`${policy.id}-title`} className="text-[18px] md:text-[22px] font-bold text-[#1F2937] font-serif leading-tight">
                      {policy.title}
                    </h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close"
                  className="p-2 -m-2 text-gray-400 hover:text-[#B91C1C] transition-colors flex-shrink-0"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Body */}
              <div className="flex-1 overflow-y-auto p-6 md:p-7">
                <p className="text-[14px] text-gray-600 leading-[1.85] whitespace-pre-line">
                  {policy.fullText}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
