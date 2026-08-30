import React from 'react';
import { Scale, Shield, Building2, Heart, Briefcase, FileText, Lightbulb, Handshake, LucideIcon } from 'lucide-react';
import { PracticeAreaData } from '@/types';

const IconMap: Record<string, LucideIcon> = {
  Scale,
  Shield,
  Building2,
  Heart,
  Briefcase,
  FileText,
  Lightbulb,
  Handshake,
};

interface PracticeAreaHeroProps {
  data: PracticeAreaData;
}

export function PracticeAreaHero({ data }: PracticeAreaHeroProps) {
  const IconComponent = IconMap[data.icon] || Scale;

  return (
    <section className="pt-[88px] bg-white relative overflow-hidden">
      {/* Decorative Red Curve */}
      <div
        className="absolute top-0 right-[-5%] w-[32%] h-[90%] rounded-bl-[400px] pointer-events-none z-0 hidden md:block"
        style={{ background: 'linear-gradient(145deg, #B91C1C 0%, #7F1D1D 100%)' }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-12 lg:py-16">
        <div className="max-w-[640px]">
          <div className="inline-flex items-center gap-2 text-[#B91C1C] text-[12px] font-bold tracking-[0.12em] uppercase mb-4">
            <div className="w-6 h-px bg-[#B91C1C]" />
            {data.title}
          </div>
          <h1 className="text-[44px] md:text-[58px] font-bold font-serif text-[#1F2937] leading-[1.05] mb-5">
            {data.heroTagline}<br />
            <span className="text-[#B91C1C] italic">{data.heroSubTagline}</span>
          </h1>
          <div className="w-12 h-0.5 bg-[#B91C1C] mb-6" />
          <p className="text-[15px] text-gray-600 leading-[1.8]">
            {data.description}
          </p>
        </div>
      </div>
    </section>
  );
}
