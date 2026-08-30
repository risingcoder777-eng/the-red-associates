'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Phone, Mail, Clock, ChevronRight } from 'lucide-react';
import { footerData } from '@/data/footer';

export function Footer() {
  return (
    <footer className="bg-[#7F1D1D] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-10">
          {/* Column 1 */}
          <div>
            <Link href="/" className="inline-block mb-4" style={{ filter: 'brightness(0) invert(1)' }}>
              <Image src="/images/logo.png" alt="THE RED ASSOCIATES" width={220} height={70} className="object-contain" />
            </Link>
            <p className="text-[13px] text-gray-400 mb-4 max-w-sm leading-[1.6]">{footerData.aboutText}</p>
            <div className="flex gap-3">
              {footerData.socialLinks.map((social) => {
                const svgs: Record<string, React.ReactNode> = {
                  Linkedin: <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>,
                  Facebook: <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>,
                  Instagram: <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678a6.162 6.162 0 100 12.324 6.162 6.162 0 100-12.324zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405a1.441 1.441 0 11-2.882 0 1.441 1.441 0 012.882 0z"/></svg>,
                };
                return (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.platform}
                    className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-gray-400 hover:bg-[#F59E0B] hover:text-white transition-all duration-200"
                  >
                    {svgs[social.icon]}
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2 */}
          <div>
            <h3 className="font-semibold text-[15px] mb-4">Quick Links</h3>
            <ul className="space-y-2.5">
              {footerData.quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-[13px] text-gray-300 hover:text-[#F59E0B] transition-colors flex items-center gap-2">
                    <ChevronRight size={14} />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h3 className="font-semibold text-[15px] mb-4">Practice Areas</h3>
            <ul className="space-y-2.5">
              {footerData.expertiseLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-[13px] text-gray-300 hover:text-[#F59E0B] transition-colors flex items-center gap-2">
                    <ChevronRight size={14} />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <h3 className="font-semibold text-[15px] mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="text-[#F59E0B] shrink-0 mt-0.5" size={16} />
                <a
                  href={footerData.contactInfo.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[13px] text-gray-300 hover:text-[#F59E0B] transition-colors"
                >
                  {footerData.contactInfo.address}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="text-[#F59E0B] shrink-0 mt-0.5" size={16} />
                <a href={`tel:${footerData.contactInfo.phone.replace(/\s/g, '')}`} className="text-[13px] text-gray-300 hover:text-[#F59E0B] transition-colors">
                  {footerData.contactInfo.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="text-[#F59E0B] shrink-0 mt-0.5" size={16} />
                <a href={`mailto:${footerData.contactInfo.email}`} className="text-[13px] text-gray-300 hover:text-[#F59E0B] transition-colors">
                  {footerData.contactInfo.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="text-[#F59E0B] shrink-0 mt-0.5" size={16} />
                <span className="text-[13px] text-gray-300">{footerData.contactInfo.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Statutory Disclaimer — required by Bar Council of India rules */}
        <div className="border-t border-white/10 mt-8 pt-6">
          <p className="text-[11px] text-white/50 leading-[1.75] max-w-4xl mx-auto text-center">
            <span className="font-bold text-white/70 tracking-wider uppercase text-[10px]">Disclaimer:</span>{' '}
            The professional rules governing advocates in India do not permit advertising or solicitation of legal work.
            By accessing this website, you acknowledge and confirm that you are seeking information regarding The Red Associates entirely of your own accord and that no solicitation, advertisement, invitation, or inducement has been made by the firm or any of its members.
            The information contained herein is provided solely for general informational purposes and should not be construed as legal advice or as creating an advocate-client relationship.
            The Red Associates shall not be responsible or liable for any loss, consequence, or action arising from reliance upon the information provided on this website.
            All contents are the intellectual property of The Red Associates and are protected accordingly.
          </p>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 mt-6 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-[12px]">© 2026 THE RED ASSOCIATES. All Rights Reserved.</p>
          <div className="flex gap-6">
            <Link href="/corporate-policies#privacy-policy" className="text-gray-400 hover:text-[#F59E0B] text-[12px] transition-colors">Privacy Policy</Link>
            <Link href="/corporate-policies#disclaimer" className="text-gray-400 hover:text-[#F59E0B] text-[12px] transition-colors">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
