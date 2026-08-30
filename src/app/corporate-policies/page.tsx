import { Metadata } from 'next';
import Image from 'next/image';
import { PolicyCard } from '@/components/ui/PolicyCard';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { policies } from '@/data/policies';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Corporate Policies',
};

export default function CorporatePoliciesPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-[88px] bg-white relative overflow-hidden">
        {/* Courthouse watermark */}
        <div
          className="absolute inset-0 w-full md:w-[65%] pointer-events-none z-0 flex items-center opacity-40 md:opacity-80"
          style={{ mixBlendMode: 'multiply' }}
        >
          <Image src="/images/courthouse.png" alt="" width={900} height={700} className="object-contain w-full h-auto" />
        </div>

        {/* Red curve — right (same design at all sizes) */}
        <div
          className="absolute top-0 right-0 w-[30%] md:w-[32%] h-[140px] md:h-full rounded-bl-[80px] md:rounded-bl-[400px] pointer-events-none z-0"
          style={{ background: 'linear-gradient(145deg, #B91C1C 0%, #7F1D1D 100%)' }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-12 lg:py-16">
          <div className="max-w-[560px]">
            <div className="inline-flex items-center gap-2 text-[#B91C1C] text-[12px] font-bold tracking-[0.12em] uppercase mb-4">
              <div className="w-6 h-px bg-[#B91C1C]"></div>
              Legal & Compliance
            </div>
            <h1 className="text-[30px] sm:text-[36px] md:text-[48px] font-bold font-serif text-[#1F2937] leading-[1.1] mb-4">
              Corporate Policies<br />
              <span className="text-[#B91C1C] italic">& Compliance.</span>
            </h1>
            <div className="w-12 h-0.5 bg-[#B91C1C] mb-4" />
            <p className="text-[15px] text-gray-600 leading-[1.75] max-w-[480px] mb-6">
              Transparency, privacy and responsible legal practice are at the core of how we operate. These policies govern your use of our website and services.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-3">
              <Link href="/contact#contact-form" className="inline-flex items-center justify-center gap-2 px-6 h-[44px] bg-[#B91C1C] text-white font-bold rounded-lg text-[12px] uppercase tracking-wider shadow-[0_6px_16px_rgba(185,28,28,0.3)] hover:bg-[#991B1B] hover:-translate-y-0.5 transition-all">
                Contact Us
              </Link>
              <Link href="#policies" className="inline-flex items-center justify-center gap-2 px-6 h-[44px] bg-white border border-gray-200 text-[#1F2937] font-bold rounded-lg text-[12px] uppercase tracking-wider hover:border-[#B91C1C] hover:text-[#B91C1C] hover:-translate-y-0.5 transition-all">
                View Policies
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Policy Cards Grid */}
      <section id="policies" className="py-16 md:py-20 bg-[#FAFAFA]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-6 h-px bg-[#B91C1C]"></div>
            <span className="text-[#B91C1C] text-[12px] font-bold tracking-[0.12em] uppercase">
              Our Policies
            </span>
          </div>
          <h2 className="text-[26px] sm:text-[32px] md:text-[40px] font-bold font-serif text-[#1F2937] mb-3">
            Governance & Compliance
          </h2>
          <p className="text-[13px] md:text-[14px] text-gray-500 max-w-[600px] mb-10 md:mb-12">
            Click any policy below to expand and read the full text.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {policies.map((policy, index) => (
              <ScrollReveal key={policy.id} delay={Math.min(index * 0.06, 0.3)}>
                <PolicyCard policy={policy} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>



      {/* CTA Banner */}
      <section className="py-24 bg-[#1F2937] relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[#7F1D1D] opacity-90 mix-blend-multiply"></div>
          <svg className="absolute w-full h-full object-cover opacity-20" viewBox="0 0 100 100" preserveAspectRatio="none">
            <pattern id="grid" width="4" height="4" patternUnits="userSpaceOnUse">
              <path d="M 4 0 L 0 0 0 4" fill="none" stroke="white" strokeWidth="0.5"/>
            </pattern>
            <rect width="100" height="100" fill="url(#grid)"/>
          </svg>
        </div>
        
        <div className="max-w-[1200px] mx-auto px-6 relative z-10 text-center">
          <h2 className="text-[36px] md:text-[48px] font-bold font-serif text-white mb-6">
            Questions about our policies?
          </h2>
          <p className="text-white/80 text-xl max-w-2xl mx-auto mb-10">
            Contact us for clarification on any of our corporate policies.
          </p>
          <Link href="/contact#contact-form" className="inline-flex items-center justify-center px-8 py-4 bg-white text-[#B91C1C] rounded-[10px] font-bold text-[13px] uppercase tracking-wider hover:bg-[#F8F4F1] transition-colors duration-300">
            Contact Us
          </Link>
        </div>
      </section>
    </main>
  );
}
