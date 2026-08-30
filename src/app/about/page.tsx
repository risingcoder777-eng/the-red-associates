import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Scale, Shield, Eye, Target, Heart, Lightbulb,
  CheckCircle2, Phone, ArrowRight, Building2,
  FileText, Handshake, BookOpen, Briefcase
} from 'lucide-react';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

/* ─── Data ──────────────────────────────────────────────────────── */

const principles = [
  {
    icon: Shield,
    title: 'Integrity',
    desc: 'Professional conduct grounded in ethics, responsibility and transparency.',
  },
  {
    icon: Target,
    title: 'Precision',
    desc: 'Careful attention to legal research, facts, documents and procedural requirements.',
  },
  {
    icon: BookOpen,
    title: 'Diligence',
    desc: 'Thorough preparation and considered analysis at every stage of a matter.',
  },
  {
    icon: Eye,
    title: 'Confidentiality',
    desc: 'Respect for the confidential nature of professional legal engagements.',
  },
  {
    icon: Scale,
    title: 'Advocacy',
    desc: 'Clear and responsible presentation of legal positions before appropriate forums.',
  },
];

const reasons = [
  'Multidisciplinary practice spanning all major areas of law',
  'Approach grounded in thorough understanding of facts and law',
  'Focused legal research and precise documentation',
  'Representation before courts, tribunals and statutory authorities',
  'Commitment to professional integrity and responsible advocacy',
  'Clear communication and considered legal strategy',
];

const practiceHighlights = [
  { icon: Scale, label: 'Civil & Property' },
  { icon: Shield, label: 'Criminal Law' },
  { icon: Building2, label: 'Corporate & Commercial' },
  { icon: Heart, label: 'Family & Matrimonial' },
  { icon: Briefcase, label: 'Labour & Employment' },
  { icon: FileText, label: 'Tax Litigation' },
  { icon: Lightbulb, label: 'Intellectual Property' },
  { icon: Handshake, label: 'Dispute Resolution' },
];

/* ─── Page ───────────────────────────────────────────────────────── */

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">

      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="pt-[88px] bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 items-stretch min-h-[300px] lg:min-h-[380px]">

            {/* Left */}
            <ScrollReveal direction="right" className="flex flex-col justify-center py-10 lg:py-12 pr-0 lg:pr-12">
              <div className="inline-flex items-center gap-2 text-[#B91C1C] text-[12px] font-bold tracking-[0.12em] uppercase mb-4">
                <div className="w-6 h-px bg-[#B91C1C]" />
                About Us
              </div>
              <h1 className="text-[30px] sm:text-[36px] md:text-[48px] font-bold font-serif text-[#1F2937] leading-[1.1] mb-4">
                A Contemporary Approach<br />
                <span className="text-[#B91C1C] italic">To Legal Practice.</span>
              </h1>
              <div className="w-12 h-0.5 bg-[#B91C1C] mb-4" />
              <p className="text-[14px] sm:text-[15px] text-gray-600 leading-[1.75] max-w-[480px]">
                We are a multidisciplinary legal practice committed to the principles of professional integrity, legal precision and responsible advocacy. Our work extends across a broad range of contentious and advisory matters, bringing together litigation, dispute resolution and legal advisory under one practice.
              </p>
            </ScrollReveal>

            {/* Right — office image */}
            <ScrollReveal direction="left" className="relative hidden lg:block">
              <div className="absolute top-0 right-0 w-[110%] h-full">
                <Image
                  src="/images/office_reception.jpg"
                  alt="THE RED ASSOCIATES Office"
                  fill
                  priority
                  className="object-cover object-center"
                />
                {/* Red curve overlay on left edge */}
                <div className="absolute inset-0 bg-gradient-to-r from-white via-transparent to-transparent" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── Our Approach ─────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* Left — image */}
            <ScrollReveal direction="right">
              <div className="relative h-[400px] md:h-[460px] rounded-[20px] overflow-hidden shadow-xl">
                <Image
                  src="/images/hero.jpg"
                  alt="Legal Practice"
                  fill
                  className="object-cover object-center"
                />
              </div>
            </ScrollReveal>

            {/* Right — approach text */}
            <ScrollReveal direction="left">
              <div className="inline-flex items-center gap-2 text-[#B91C1C] text-[12px] font-bold tracking-[0.12em] uppercase mb-5">
                <div className="w-6 h-px bg-[#B91C1C]" />
                Our Approach
              </div>
              <h2 className="text-[32px] md:text-[38px] font-bold font-serif text-[#1F2937] leading-[1.2] mb-6">
                Grounded in Facts, Guided by Law
              </h2>
              <div className="space-y-4 text-[15px] text-gray-600 leading-[1.8] mb-8">
                <p>
                  Our approach begins with a thorough understanding of the facts, documents and legal issues involved in each matter. Through focused research, careful analysis and precise drafting, we seek to develop a clear understanding of the applicable law and the procedural framework governing the matter.
                </p>
                <p>
                  We believe that effective legal practice requires more than an understanding of legislation. It requires clarity in identifying the issues, diligence in preparation, precision in execution and responsibility in representation.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── Our Practice ─────────────────────────────────────────── */}
      <section className="py-16 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="bg-white rounded-[20px] p-8 md:p-10 border border-gray-100 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-6 h-px bg-[#B91C1C]" />
                <span className="text-[#B91C1C] text-[12px] font-bold tracking-[0.12em] uppercase">Our Practice</span>
              </div>
              <h3 className="text-[24px] md:text-[28px] font-bold font-serif text-[#1F2937] mb-4">
                Multidisciplinary Legal Representation
              </h3>
              <p className="text-[15px] text-gray-600 leading-[1.8] max-w-4xl">
                Our practice encompasses Civil, Criminal, Commercial, Family, Labour, Intellectual Property, Alternative Dispute Resolution and Tax Litigation, with representation before courts, tribunals, statutory authorities and other appropriate forums.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Our Principles ───────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Label */}
          <div className="flex items-center gap-3 mb-3">
            <div className="w-6 h-px bg-[#B91C1C]" />
            <span className="text-[#B91C1C] text-[12px] font-bold tracking-[0.12em] uppercase">Our Principles</span>
          </div>
          <h2 className="text-[32px] md:text-[38px] font-bold font-serif text-[#1F2937] mb-12">
            The Values That Guide Our Practice
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
            {principles.map((v, i) => (
              <ScrollReveal key={i} delay={i * 0.08}>
                <div className="flex flex-col items-center text-center p-6 rounded-[16px] border border-gray-100 hover:border-[#B91C1C]/20 hover:shadow-md transition-all duration-200 group bg-white">
                  <div className="w-12 h-12 rounded-full bg-[#FEF2F2] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <v.icon size={22} className="text-[#B91C1C]" strokeWidth={1.75} />
                  </div>
                  <div className="text-[15px] font-bold text-[#1F2937] mb-2">{v.title}</div>
                  <div className="text-[12px] text-gray-500 leading-[1.6]">{v.desc}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Practice Areas Overview ──────────────────────────────── */}
      <section className="py-16 bg-[#7F1D1D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 text-white/60 text-[12px] font-bold tracking-[0.12em] uppercase mb-4">
              <div className="w-6 h-px bg-white/40" />
              Areas of Practice
              <div className="w-6 h-px bg-white/40" />
            </div>
            <h2 className="text-[30px] md:text-[36px] font-bold font-serif text-white">
              Comprehensive Legal Solutions
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {practiceHighlights.map((area, i) => (
              <ScrollReveal key={i} delay={i * 0.06}>
                <div className="text-center p-5 rounded-[16px] bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-200">
                  <div className="mx-auto w-11 h-11 rounded-[10px] bg-white/10 flex items-center justify-center mb-3">
                    <area.icon size={20} className="text-white" strokeWidth={1.75} />
                  </div>
                  <h3 className="font-bold text-[13px] text-white">{area.label}</h3>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Choose Us ────────────────────────────────────────── */}
      <section className="py-20 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* Left — text */}
            <ScrollReveal direction="right">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-6 h-px bg-[#B91C1C]" />
                <span className="text-[#B91C1C] text-[12px] font-bold tracking-[0.12em] uppercase">Why The Red Associates</span>
              </div>
              <h2 className="text-[30px] md:text-[36px] font-bold font-serif text-[#1F2937] leading-[1.2] mb-8">
                Professional Integrity.<br />
                Responsible Advocacy.
              </h2>
              <ul className="space-y-4">
                {reasons.map((r, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-[#B91C1C] flex-shrink-0 mt-0.5" strokeWidth={2} />
                    <span className="text-[14px] text-gray-600 leading-relaxed">{r}</span>
                  </li>
                ))}
              </ul>
            </ScrollReveal>

            {/* Right — image */}
            <ScrollReveal direction="left">
              <div className="relative h-[360px] md:h-[420px] rounded-[20px] overflow-hidden shadow-xl">
                <Image
                  src="/images/conference_room.jpg"
                  alt="Legal consultation"
                  fill
                  className="object-cover object-center"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── CTA Banner ───────────────────────────────────────────── */}
      <section className="py-8 bg-[#7F1D1D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                <Phone size={18} className="text-white" />
              </div>
              <div>
                <div className="text-white text-[16px] sm:text-[18px] font-bold">Need Legal Assistance?</div>
                <div className="text-white/70 text-[12px] sm:text-[13px]">Schedule a consultation with our legal practice.</div>
              </div>
            </div>
            <Link
              href="/contact?tab=consultation#contact-form"
              className="inline-flex items-center gap-2 px-6 h-[42px] bg-[#B91C1C] text-white font-bold text-[12px] uppercase tracking-wider rounded-lg hover:bg-[#991B1B] transition-colors flex-shrink-0 shadow-lg"
            >
              Book A Consultation <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
