'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/services', label: 'Services' },
    { href: '/gallery', label: 'Gallery' },
    { href: '/service-areas', label: 'Service Areas' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 luxury-transition ${
        isScrolled ? 'bg-black/95 backdrop-blur-md border-b border-[#1E1E1E]' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20 lg:h-24">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 luxury-transition hover:opacity-80">
            <div className="text-2xl lg:text-3xl font-bold tracking-wider">
              <span className="text-[#C9A24D]">JLA</span>
              <span className="text-white ml-2">FLOORS & TILE</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-light tracking-wider text-white/80 hover:text-[#C9A24D] luxury-transition uppercase"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="px-6 py-3 bg-[#C9A24D] text-black font-medium text-sm tracking-wider uppercase luxury-transition hover:bg-[#D4AF37]"
            >
              Request Estimate
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-white p-2"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isMobileMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-black/98 backdrop-blur-md border-t border-[#1E1E1E]">
          <div className="px-6 py-6 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block text-base text-white/80 hover:text-[#C9A24D] luxury-transition uppercase tracking-wider"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}

            {/* Click-to-Call Button */}
            <a
              href="tel:920-860-6250"
              className="flex items-center justify-center gap-3 w-full px-6 py-3 border border-[#C9A24D] text-[#C9A24D] font-medium text-sm tracking-wider uppercase luxury-transition hover:bg-[#C9A24D] hover:text-black"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              (920) 860-6250
            </a>

            <Link
              href="/contact"
              className="block w-full text-center px-6 py-3 bg-[#C9A24D] text-black font-medium text-sm tracking-wider uppercase luxury-transition hover:bg-[#D4AF37]"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Request Estimate
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
