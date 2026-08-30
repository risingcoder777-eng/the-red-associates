'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, ArrowRight } from 'lucide-react';
import { navLinks } from '@/data/navigation';
import { Button } from '@/components/ui/Button';
import { MobileMenu } from './MobileMenu';
import { cn } from '@/lib/utils';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          'fixed top-0 w-full z-40 transition-all duration-300 h-[88px] flex items-center border-b border-[#E5E7EB]',
          isScrolled ? 'bg-white/98 backdrop-blur-md shadow-sm' : 'bg-white'
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex justify-between items-center h-full">
          {/* Logo — transparent PNG, no background */}
          <Link href="/" className="flex items-center h-full flex-shrink-0">
            <Image
              src="/images/logo.png"
              alt="THE RED ASSOCIATES"
              width={240}
              height={88}
              className="object-contain w-auto"
              style={{ height: 80 }}
              priority
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              // Strip hash/query for active-state matching so /contact#contact-form still highlights on /contact
              const linkPath = link.href.split(/[?#]/)[0];
              const isActive = pathname === linkPath;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'font-bold text-[14px] transition-colors relative group py-2',
                    isActive ? 'text-[#B91C1C]' : 'text-[#1F2937] hover:text-[#B91C1C]'
                  )}
                >
                  {link.label}
                  <span 
                    className={cn(
                      'absolute bottom-0 left-0 w-full h-0.5 bg-[#B91C1C] transition-transform origin-left duration-300',
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    )} 
                  />
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <Button variant="primary" href="/contact?tab=consultation#contact-form" className="!rounded-lg px-6 gap-2 text-sm uppercase tracking-wider font-bold">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
              Book Consultation
              <ArrowRight size={16} className="ml-1" />
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2 text-[#1F2937] hover:text-[#B91C1C]"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
        </div>
      </header>

      <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
    </>
  );
}
