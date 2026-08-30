import React from 'react';
import Link from 'next/link';
import { ArrowRight, Phone, Mail } from 'lucide-react';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import BlogsClient, { Blog } from '@/components/blogs/BlogsClient';
import { fetchBlogs } from '@/lib/blogs';
import blogsFallback from '@/data/blogs.json';

// ISR — regenerate the page every 10 minutes
export const revalidate = 600;

export default async function BlogsPage() {
  // Call the shared fetch directly (no HTTP round-trip during build)
  let blogs: Blog[] = await fetchBlogs();

  // If sheet is empty or backend unreachable, show bundled fallback so the page isn't blank
  if (!blogs || blogs.length === 0) {
    blogs = blogsFallback as Blog[];
  }

  return (
    <div className="flex flex-col min-h-screen bg-white">

      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="pt-[88px] bg-white relative overflow-hidden">
        <div
          className="absolute top-0 right-0 w-[30%] md:w-[32%] h-[140px] md:h-full rounded-bl-[80px] md:rounded-bl-[400px] pointer-events-none z-0"
          style={{ background: 'linear-gradient(145deg, #B91C1C 0%, #7F1D1D 100%)' }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-12 lg:py-16">
          <div className="max-w-[560px]">
            <div className="inline-flex items-center gap-2 text-[#B91C1C] text-[12px] font-bold tracking-[0.12em] uppercase mb-4">
              <div className="w-6 h-px bg-[#B91C1C]" />
              Legal Insights
            </div>
            <h1 className="text-[30px] sm:text-[36px] md:text-[48px] font-bold font-serif text-[#1F2937] leading-[1.1] mb-4">
              Insights &amp; Legal<br />
              <span className="text-[#B91C1C] italic">Knowledge Hub.</span>
            </h1>
            <div className="w-12 h-0.5 bg-[#B91C1C] mb-4" />
            <p className="text-[15px] text-gray-600 leading-[1.75] max-w-[480px]">
              Expert analysis on legal trends, regulatory changes, and landmark judgments impacting your business and personal life.
            </p>
          </div>
        </div>
      </section>

      {/* ── Blogs (featured + grid) — client-rendered for search/filter ── */}
      <BlogsClient blogs={blogs} />

      {/* ── Newsletter ───────────────────────────────────────────── */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="bg-[#FAFAFA] rounded-[28px] p-8 md:p-10 lg:p-14 border border-gray-100 flex flex-col lg:flex-row items-center gap-8 lg:gap-10">
              <div className="flex-1 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 text-[#B91C1C] text-[12px] font-bold tracking-[0.12em] uppercase mb-4">
                  <div className="w-6 h-px bg-[#B91C1C]" />
                  Stay Informed
                </div>
                <h2 className="text-[24px] md:text-[30px] lg:text-[34px] font-bold font-serif text-[#1F2937] mb-3">
                  Subscribe to Our<br />Legal Newsletter
                </h2>
                <p className="text-[13px] md:text-[14px] text-gray-500 leading-relaxed max-w-[380px]">
                  Get the latest legal updates, firm news, and expert analysis delivered straight to your inbox — no spam, ever.
                </p>
              </div>
              <div className="w-full lg:w-auto flex-shrink-0 lg:min-w-[380px]">
                <form action="#" method="post" className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-grow">
                    <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="email"
                      required
                      placeholder="Enter your email address"
                      className="w-full pl-11 pr-4 py-3.5 rounded-[10px] border border-gray-200 bg-white text-[13px] text-gray-700 placeholder:text-gray-400 focus:outline-none focus:border-[#B91C1C] transition-colors"
                      suppressHydrationWarning
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-6 py-3.5 bg-[#B91C1C] text-white font-bold text-[13px] uppercase tracking-wider rounded-[10px] hover:bg-[#991B1B] transition-colors flex-shrink-0"
                  >
                    Subscribe
                  </button>
                </form>
                <p className="text-[11px] text-gray-400 mt-2 text-center sm:text-left">
                  By subscribing, you agree to our Privacy Policy. Unsubscribe anytime.
                </p>
              </div>
            </div>
          </ScrollReveal>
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
                <div className="text-white/70 text-[12px] sm:text-[13px]">Schedule a consultation with our legal experts today.</div>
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
