'use client';

import React, { useState, useEffect, useRef, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  MapPin, Phone, Mail, Clock, Send, ArrowRight,
  CheckCircle2, MessageSquare, Calendar, Scale
} from 'lucide-react';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { footerData } from '@/data/footer';
import { validateName, validateIndianPhone, validateEmail, validateSubject, validateMessage } from '@/lib/validate';
import ConsultationFlow from '@/components/consultation/ConsultationFlow';

const { contactInfo } = footerData;

const contactCards = [
  {
    icon: Phone,
    label: 'Call Us',
    value: contactInfo.phone,
    sub: 'Mon – Sat, 9AM – 7PM',
    href: `tel:${contactInfo.phone}`,
    color: 'bg-blue-50 text-blue-600',
  },
  {
    icon: Mail,
    label: 'Email Us',
    value: contactInfo.email,
    sub: 'We reply within 24 hrs',
    href: `mailto:${contactInfo.email}`,
    color: 'bg-red-50 text-[#B91C1C]',
  },
  {
    icon: MapPin,
    label: 'Visit Us',
    value: 'Valasaravakkam, Chennai',
    sub: contactInfo.address,
    href: footerData.contactInfo.mapsUrl,
    color: 'bg-amber-50 text-amber-600',
  },
  {
    icon: Clock,
    label: 'Working Hours',
    value: 'Mon – Sat',
    sub: '9:00 AM – 7:00 PM IST',
    href: '#',
    color: 'bg-green-50 text-green-600',
  },
];

const practiceAreas = [
  'Civil & Property Litigation',
  'Criminal Litigation',
  'Commercial & Corporate',
  'Family & Matrimonial',
  'Labour & Employment',
  'Tax Litigation',
  'Intellectual Property',
  'Alternative Dispute Resolution',
  'Other',
];

/* ── Helper to read search params and control tab/scroll ──── */
function SearchParamsHandler({
  setActiveTab,
  formSectionRef,
}: {
  setActiveTab: (tab: 'enquiry' | 'consultation') => void;
  formSectionRef: React.RefObject<HTMLElement | null>;
}) {
  const searchParams = useSearchParams();

  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab === 'consultation') {
      setActiveTab('consultation');
    }
    const wantsScroll = Boolean(tab) || (typeof window !== 'undefined' && window.location.hash === '#contact-form');
    if (!wantsScroll) return;

    // Try multiple times because refs may not be attached on the first tick
    // and mobile browsers can be slow to finish initial render.
    let attempts = 0;
    const maxAttempts = 20;
    const interval = setInterval(() => {
      attempts += 1;
      const el = formSectionRef.current || document.getElementById('contact-form');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        clearInterval(interval);
      } else if (attempts >= maxAttempts) {
        clearInterval(interval);
      }
    }, 100);
    return () => clearInterval(interval);
  }, [searchParams, setActiveTab, formSectionRef]);

  return null;
}

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [submitErrors, setSubmitErrors] = useState<string[]>([]);
  const [selected, setSelected] = useState('');
  const [activeTab, setActiveTab] = useState<'enquiry' | 'consultation'>('enquiry');
  const formSectionRef = useRef<HTMLElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setSubmitErrors([]);

    const form = e.currentTarget;
    const formData = new FormData(form);

    const payload = {
      fullName: formData.get('name') as string,
      phone: formData.get('phone') as string,
      email: formData.get('email') as string,
      subject: formData.get('subject') as string,
      area: selected,
      message: formData.get('message') as string,
    };

    // Client-side validation before sending
    const clientErrors: string[] = [];
    const nameCheck = validateName(payload.fullName);
    if (!nameCheck.valid) clientErrors.push(nameCheck.error);
    const phoneCheck = validateIndianPhone(payload.phone);
    if (!phoneCheck.valid) clientErrors.push(phoneCheck.error);
    const emailCheck = validateEmail(payload.email);
    if (!emailCheck.valid) clientErrors.push(emailCheck.error);
    const subjectCheck = validateSubject(payload.subject);
    if (!subjectCheck.valid) clientErrors.push(subjectCheck.error);
    const messageCheck = validateMessage(payload.message);
    if (!messageCheck.valid) clientErrors.push(messageCheck.error);

    if (clientErrors.length > 0) {
      setSubmitErrors(clientErrors);
      setSubmitStatus('error');
      setIsSubmitting(false);
      return;
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.status === 429) {
        setSubmitErrors(['Too many requests. Please wait a moment and try again.']);
        setSubmitStatus('error');
        return;
      }

      if (res.status === 422 && data.errors) {
        setSubmitErrors(data.errors);
        setSubmitStatus('error');
        return;
      }

      if (!res.ok || data.success === false) {
        setSubmitErrors([data.error || 'Something went wrong. Please try again.']);
        setSubmitStatus('error');
        return;
      }

      setSubmitStatus('success');
      form.reset();
      setSelected('');
    } catch {
      setSubmitErrors(['Network error. Please check your connection and try again.']);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Suspense fallback={null}>
        <SearchParamsHandler setActiveTab={setActiveTab} formSectionRef={formSectionRef} />
      </Suspense>
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="pt-[88px] bg-white relative overflow-hidden">
        {/* Red curve — right (same design at all sizes) */}
        <div
          className="absolute top-0 right-0 w-[30%] md:w-[32%] h-[140px] md:h-full rounded-bl-[80px] md:rounded-bl-[400px] pointer-events-none z-0"
          style={{ background: 'linear-gradient(145deg, #B91C1C 0%, #7F1D1D 100%)' }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-12 lg:py-16">
          <div className="max-w-[560px]">
            <div className="inline-flex items-center gap-2 text-[#B91C1C] text-[12px] font-bold tracking-[0.12em] uppercase mb-4">
              <div className="w-6 h-px bg-[#B91C1C]" />
              Get In Touch
            </div>
            <h1 className="text-[30px] sm:text-[36px] md:text-[48px] font-bold font-serif text-[#1F2937] leading-[1.1] mb-4">
              Let's Discuss<br />
              <span className="text-[#B91C1C] italic">Your Legal Matter.</span>
            </h1>
            <div className="w-12 h-0.5 bg-[#B91C1C] mb-4" />
            <p className="text-[15px] text-gray-600 leading-[1.75] max-w-[480px]">
              Schedule a consultation with our legal experts. We provide strategic counsel tailored to your specific situation — confidential, professional and results-driven.
            </p>
          </div>
        </div>
      </section>

      {/* ── Contact Info Cards ────────────────────────────────────── */}
      <section className="py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {contactCards.map((card, i) => (
              <ScrollReveal key={i} delay={i * 0.07}>
                <a href={card.href} className="group block bg-white rounded-[20px] p-6 border border-gray-100 hover:border-[#B91C1C]/20 hover:shadow-[0_8px_24px_rgba(185,28,28,0.07)] hover:-translate-y-0.5 transition-all duration-200">
                  <div className={`w-10 h-10 rounded-[10px] flex items-center justify-center mb-4 ${card.color}`}>
                    <card.icon size={18} strokeWidth={2} />
                  </div>
                  <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1">{card.label}</div>
                  <div className="text-[14px] font-bold text-[#1F2937] mb-0.5 leading-snug">{card.value}</div>
                  <div className="text-[12px] text-gray-400">{card.sub}</div>
                </a>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Main Form + Info Split ────────────────────────────────── */}
      <section id="contact-form" ref={formSectionRef} className="py-16 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">

            {/* ── Left: Dark Info Panel ─────────────────────────── */}
            <ScrollReveal direction="right" className="lg:col-span-2">
              <div className="bg-[#7F1D1D] rounded-[24px] p-8 lg:p-10 text-white h-full flex flex-col">
                {/* Header */}
                <div>
                  <div className="inline-flex items-center gap-2 text-white/60 text-[11px] font-bold tracking-[0.12em] uppercase mb-5">
                    <div className="w-5 h-px bg-white/40" />
                    Contact Information
                  </div>
                  <h2 className="text-[24px] font-bold font-serif mb-2">We're Here to Help</h2>
                  <p className="text-[13px] text-white/60 leading-relaxed mb-8">
                    Reach out through any channel. Our team responds promptly to all enquiries.
                  </p>
                </div>

                {/* Info rows */}
                <div className="space-y-6 flex-grow">
                  {[
                    { icon: Phone, label: 'Phone', val: contactInfo.phone },
                    { icon: Mail, label: 'Email', val: contactInfo.email },
                    { icon: MapPin, label: 'Address', val: contactInfo.address },
                    { icon: Clock, label: 'Hours', val: contactInfo.hours },
                  ].map((row, i) => (
                    <div key={i} className="flex items-start gap-4">
                      <div className="w-9 h-9 rounded-[10px] bg-white/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <row.icon size={16} className="text-[#F59E0B]" />
                      </div>
                      <div>
                        <div className="text-[11px] font-bold text-white/40 uppercase tracking-wider mb-0.5">{row.label}</div>
                        <div className="text-[13px] text-white/90 leading-relaxed">{row.val}</div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Social */}
                <div className="mt-10 pt-8 border-t border-white/10">
                  <div className="text-[11px] font-bold text-white/40 uppercase tracking-wider mb-4">Follow Us</div>
                  <div className="flex gap-3">
                    {footerData.socialLinks.map((social) => {
                      const SocialIconMap: Record<string, React.ElementType> = {
                        Linkedin: () => <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>,
                        Facebook: () => <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>,
                        Instagram: () => <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678a6.162 6.162 0 100 12.324 6.162 6.162 0 100-12.324zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405a1.441 1.441 0 11-2.882 0 1.441 1.441 0 012.882 0z"/></svg>,
                      };
                      const Icon = SocialIconMap[social.icon];
                      return (
                        <a
                          key={social.platform}
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={social.platform}
                          className="w-9 h-9 rounded-[10px] bg-white/10 flex items-center justify-center text-white hover:bg-[#B91C1C] transition-colors"
                        >
                          {Icon && <Icon />}
                        </a>
                      );
                    })}
                  </div>
                </div>

                {/* Seal badge */}
                <div className="mt-8 flex items-center gap-3 p-4 rounded-[14px] bg-white/5 border border-white/10">
                  <div className="w-10 h-10 rounded-full bg-[#B91C1C] flex items-center justify-center flex-shrink-0">
                    <Scale size={18} className="text-white" />
                  </div>
                  <div>
                    <div className="text-[12px] font-bold text-white">Confidential Consultation</div>
                    <div className="text-[11px] text-white/50">All enquiries are 100% confidential</div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* ── Right: Form ───────────────────────────────────── */}
            <ScrollReveal direction="left" className="lg:col-span-3">
              <div className="bg-white rounded-[24px] p-8 lg:p-10 border border-gray-100 shadow-sm h-full">
                
                {/* Tabs */}
                <div className="flex gap-0 mb-8 border-b border-gray-100">
                  <button
                    onClick={() => setActiveTab('enquiry')}
                    className={`px-6 py-3 font-bold text-[13px] uppercase tracking-wider transition-colors ${
                      activeTab === 'enquiry'
                        ? 'bg-[#B91C1C] text-white rounded-t-[12px]'
                        : 'bg-[#FAFAFA] text-gray-500 rounded-t-[12px] hover:text-[#B91C1C]'
                    }`}
                  >
                    Send Enquiry
                  </button>
                  <button
                    onClick={() => setActiveTab('consultation')}
                    className={`px-6 py-3 font-bold text-[13px] uppercase tracking-wider transition-colors ${
                      activeTab === 'consultation'
                        ? 'bg-[#B91C1C] text-white rounded-t-[12px]'
                        : 'bg-[#FAFAFA] text-gray-500 rounded-t-[12px] hover:text-[#B91C1C]'
                    }`}
                  >
                    Book Consultation
                  </button>
                </div>

                {activeTab === 'enquiry' ? (
                  <>
                    <div className="flex items-center gap-3 mb-2">
                      <MessageSquare size={18} className="text-[#B91C1C]" />
                      <h2 className="text-[22px] font-bold font-serif text-[#1F2937]">Send Us a Message</h2>
                    </div>
                    <p className="text-[13px] text-gray-400 mb-8">Fill in the form and we'll get back to you within 24 hours.</p>

                {submitStatus === 'success' ? (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mb-5">
                      <CheckCircle2 size={32} className="text-green-500" />
                    </div>
                    <h3 className="text-[20px] font-bold text-[#1F2937] mb-2">Message Sent!</h3>
                    <p className="text-[14px] text-gray-500 max-w-[300px]">
                      Thank you for reaching out. One of our attorneys will contact you shortly.
                    </p>
                    <button
                      onClick={() => setSubmitStatus('idle')}
                      className="mt-6 px-6 py-2.5 bg-[#B91C1C] text-white font-bold text-[13px] rounded-[10px] hover:bg-[#991B1B] transition-colors"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5" noValidate suppressHydrationWarning>
                    {/* Name + Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-[12px] font-bold text-gray-600 mb-1.5 uppercase tracking-wider">Full Name *</label>
                        <input name="name" required maxLength={100} placeholder="Arvind Kumar" suppressHydrationWarning className="w-full px-4 py-3 rounded-[10px] border border-gray-200 text-[14px] text-gray-700 placeholder:text-gray-300 focus:outline-none focus:border-[#B91C1C] transition-colors bg-[#FAFAFA] focus:bg-white" />
                      </div>
                      <div>
                        <label className="block text-[12px] font-bold text-gray-600 mb-1.5 uppercase tracking-wider">Phone Number * <span className="text-gray-400 normal-case tracking-normal font-normal">(Indian mobile)</span></label>
                        <input name="phone" type="tel" required maxLength={15} placeholder="+91 98765 43210" suppressHydrationWarning className="w-full px-4 py-3 rounded-[10px] border border-gray-200 text-[14px] text-gray-700 placeholder:text-gray-300 focus:outline-none focus:border-[#B91C1C] transition-colors bg-[#FAFAFA] focus:bg-white" />
                      </div>
                    </div>

                    {/* Email + Subject */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-[12px] font-bold text-gray-600 mb-1.5 uppercase tracking-wider">Email Address *</label>
                        <input name="email" type="email" required maxLength={254} placeholder="name@example.com" suppressHydrationWarning className="w-full px-4 py-3 rounded-[10px] border border-gray-200 text-[14px] text-gray-700 placeholder:text-gray-300 focus:outline-none focus:border-[#B91C1C] transition-colors bg-[#FAFAFA] focus:bg-white" />
                      </div>
                      <div>
                        <label className="block text-[12px] font-bold text-gray-600 mb-1.5 uppercase tracking-wider">Subject *</label>
                        <input name="subject" required maxLength={200} placeholder="Legal Consultation" suppressHydrationWarning className="w-full px-4 py-3 rounded-[10px] border border-gray-200 text-[14px] text-gray-700 placeholder:text-gray-300 focus:outline-none focus:border-[#B91C1C] transition-colors bg-[#FAFAFA] focus:bg-white" />
                      </div>
                    </div>

                    {/* Practice Area */}
                    <div>
                      <label className="block text-[12px] font-bold text-gray-600 mb-2 uppercase tracking-wider">Area of Legal Need</label>
                      <div className="flex flex-wrap gap-2">
                        {practiceAreas.map(area => (
                          <button
                            key={area}
                            type="button"
                            onClick={() => setSelected(area)}
                            className={`px-3 py-1.5 rounded-full border text-[11px] font-bold transition-all ${
                              selected === area
                                ? 'bg-[#B91C1C] text-white border-[#B91C1C]'
                                : 'bg-white text-gray-500 border-gray-200 hover:border-[#B91C1C] hover:text-[#B91C1C]'
                            }`}
                          >
                            {area}
                          </button>
                        ))}
                      </div>
                      <input type="hidden" name="area" value={selected} suppressHydrationWarning />
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block text-[12px] font-bold text-gray-600 mb-1.5 uppercase tracking-wider">Your Message * <span className="text-gray-400 normal-case tracking-normal font-normal">(min 10 characters)</span></label>
                      <textarea
                        name="message"
                        required
                        rows={4}
                        maxLength={2000}
                        minLength={10}
                        placeholder="Briefly describe your legal matter or question…"
                        suppressHydrationWarning
                        className="w-full px-4 py-3 rounded-[10px] border border-gray-200 text-[14px] text-gray-700 placeholder:text-gray-300 focus:outline-none focus:border-[#B91C1C] transition-colors bg-[#FAFAFA] focus:bg-white resize-none"
                      />
                    </div>

                    {/* Error */}
                    {submitStatus === 'error' && (
                      <div className="p-3 bg-red-50 text-red-600 rounded-[10px] border border-red-100 text-[13px]">
                        {submitErrors.length > 0 ? (
                          <ul className="list-disc list-inside space-y-1">
                            {submitErrors.map((err, i) => (
                              <li key={i}>{err}</li>
                            ))}
                          </ul>
                        ) : (
                          'Something went wrong. Please try again or call us directly.'
                        )}
                      </div>
                    )}

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#B91C1C] text-white font-bold text-[14px] uppercase tracking-wider rounded-[12px] hover:bg-[#991B1B] disabled:opacity-60 transition-all shadow-[0_8px_20px_rgba(185,28,28,0.25)] hover:shadow-[0_12px_28px_rgba(185,28,28,0.35)] hover:-translate-y-0.5"
                    >
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          Sending…
                        </>
                      ) : (
                        <><Send size={16} /> Send Message</>
                      )}
                    </button>
                    <p className="text-[11px] text-gray-400 text-center">
                      By submitting, you agree to our privacy policy. All enquiries are strictly confidential.
                    </p>
                  </form>
                )}
                  </>
                ) : (
                  <ConsultationFlow />
                )}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── Google Map ───────────────────────────────────────────── */}
      <section className="py-16 bg-white" id="map">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-6 h-px bg-[#B91C1C]" />
            <span className="text-[#B91C1C] text-[12px] font-bold tracking-[0.12em] uppercase">Find Us</span>
          </div>
          <h2 className="text-[28px] font-bold font-serif text-[#1F2937] mb-2">Our Office Location</h2>
          <a
            href={footerData.contactInfo.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[14px] text-gray-500 hover:text-[#B91C1C] transition-colors mb-8"
          >
            <MapPin size={15} />
            {contactInfo.address}
          </a>
          <div className="rounded-[24px] overflow-hidden border border-gray-100 shadow-sm h-[380px] bg-[#FAFAFA] flex items-center justify-center">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.0!2d80.1705!3d13.05!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5260d09eea85b5%3A0x0!2s183%2C%20Arcot%20Rd%2C%20Valasaravakkam%2C%20Chennai!5e0!3m2!1sen!2sin!4v1700000000000"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="The Red Associates Office — 183, Arcot Rd, Valasaravakkam, Chennai"
            />
          </div>
        </div>
      </section>

      {/* ── CTA Banner ───────────────────────────────────────────── */}
      <section className="py-8 bg-[#7F1D1D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                <Calendar size={18} className="text-white" />
              </div>
              <div>
                <div className="text-white text-[16px] sm:text-[18px] font-bold">Ready to Take the Next Step?</div>
                <div className="text-white/70 text-[12px] sm:text-[13px]">Book a consultation and speak directly with a specialist attorney.</div>
              </div>
            </div>
            <a
              href={`tel:${contactInfo.phone}`}
              className="inline-flex items-center gap-2 px-6 h-[42px] bg-[#B91C1C] text-white font-bold text-[12px] uppercase tracking-wider rounded-lg hover:bg-[#991B1B] transition-colors flex-shrink-0 shadow-lg"
            >
              <Phone size={14} /> Call Now
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
