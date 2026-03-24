'use client';

import Link from 'next/link';
import { Phone, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/#contact', label: 'Contact' },
  ];

  return (
    <header className="fixed top-0 z-50 w-full bg-[var(--color-primary)]/95 backdrop-blur-md border-b border-white/10 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center gap-3">
              {/* Replace with your logo image: <Image src="/images/logo.png" ... /> */}
              <img 
                src="/images/transparent-bg.png" 
                alt="HVAC Rescue Logo" 
                className="h-20 w-auto" 
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-white/90 hover:text-[var(--color-accent)] font-medium transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <a
              href="tel:12054719474"
              className="flex items-center text-[var(--color-warm)] font-bold text-lg hover:text-white transition-colors"
            >
              <Phone className="h-5 w-5 mr-2" />
              (205) 471-9474
            </a>
          </nav>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white hover:text-[var(--color-accent)] focus:outline-none"
            >
              <span className="sr-only">Open main menu</span>
              {isMobileMenuOpen ? (
                <X className="block h-8 w-8" aria-hidden="true" />
              ) : (
                <Menu className="block h-8 w-8" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[var(--color-primary)]/95 backdrop-blur-md border-t border-white/10">
          <div className="px-4 pt-4 pb-3 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-3 py-3 text-base font-medium text-white/90 hover:text-[var(--color-accent)] hover:bg-white/5 rounded-md transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="pt-2 pb-4 border-t border-white/10">
            <div className="flex items-center justify-center px-4 py-3">
              <a
                href="tel:12054719474"
                className="flex items-center text-[var(--color-warm)] font-bold text-lg"
              >
                <Phone className="h-5 w-5 mr-2" />
                (205) 471-9474
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
