'use client';

import React from 'react';
import Link from 'next/link';
import { Phone, ArrowRight, ArrowLeft } from 'lucide-react';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { PracticeAreaHero } from './PracticeAreaHero';
import { PracticeServiceCard } from './PracticeServiceCard';
import { PracticeAreaIllustration } from './PracticeAreaIllustration';
import { PracticeAreaData } from '@/types';
import { footerData } from '@/data/footer';

interface PracticeAreaDetailProps {
  data: PracticeAreaData;
}

export function PracticeAreaDetail({ data }: PracticeAreaDetailProps) {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* 1. Hero */}
      <PracticeAreaHero data={data} />

      {/* 2. Overview Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <ScrollReveal direction="right">
              <div>
                <div className="inline-flex items-center gap-2 text-[#B91C1C] text-[12px] font-bold tracking-[0.12em] uppercase mb-4">
                  <div className="w-6 h-px bg-[#B91C1C]" />
                  Overview
                </div>
                <h2 className="text-[32px] md:text-[38px] font-bold font-serif text-[#1F2937] leading-tight mb-6">
                  Comprehensive Legal Representation in {data.title}
                </h2>
                <div className="text-[15px] text-gray-600 leading-[1.8] space-y-4">
                  <p>{data.overviewText}</p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="left">
              <PracticeAreaIllustration areaId={data.id} className="w-full max-w-[500px] mx-auto" />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 3. Services Section */}
      <section className="py-20 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-[600px] mx-auto mb-16">
              <div className="inline-flex items-center gap-2 text-[#B91C1C] text-[12px] font-bold tracking-[0.12em] uppercase mb-4">
                <div className="w-6 h-px bg-[#B91C1C]" />
                Our Services
                <div className="w-6 h-px bg-[#B91C1C]" />
              </div>
              <h2 className="text-[32px] md:text-[38px] font-bold font-serif text-[#1F2937]">
                How We Can Help
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.services.map((service, i) => (
              <ScrollReveal key={i} delay={i * 0.08}>
                <PracticeServiceCard service={service} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Approach Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-[600px] mx-auto mb-16">
              <div className="inline-flex items-center gap-2 text-[#B91C1C] text-[12px] font-bold tracking-[0.12em] uppercase mb-4">
                <div className="w-6 h-px bg-[#B91C1C]" />
                Our Approach
                <div className="w-6 h-px bg-[#B91C1C]" />
              </div>
              <h2 className="text-[32px] md:text-[38px] font-bold font-serif text-[#1F2937]">
                How We Work
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {data.approachSteps.map((step, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="bg-white rounded-[20px] p-7 border border-gray-100 h-full flex flex-col">
                  <span className="text-[32px] font-black text-[#B91C1C]/15 leading-none mb-4 font-serif block">
                    {step.step}
                  </span>
                  <h3 className="text-[18px] font-bold text-[#1F2937] mb-2">{step.title}</h3>
                  <p className="text-[13px] text-gray-500 leading-[1.7] flex-grow">{step.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CTA Banner */}
      <section className="py-12 bg-[#7F1D1D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-5 text-center lg:text-left">
              <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 mx-auto lg:mx-0">
                <Phone size={24} className="text-white" />
              </div>
              <div>
                <h3 className="text-white text-[22px] font-bold font-serif">Need Strategic Counsel for {data.title}?</h3>
                <p className="text-white/70 text-[14px] mt-1">Schedule a consultation with our specialized legal team.</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
              <Link
                href="/contact?tab=consultation#contact-form"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#B91C1C] text-white font-bold text-[13px] uppercase tracking-wider rounded-[10px] hover:bg-[#991B1B] transition-colors shadow-lg"
              >
                Book Consultation <ArrowRight size={16} />
              </Link>
              <Link
                href="/expertise"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent border border-white/30 text-white font-bold text-[13px] uppercase tracking-wider rounded-[10px] hover:bg-white/10 transition-colors"
              >
                <ArrowLeft size={16} /> Back to Expertise
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
