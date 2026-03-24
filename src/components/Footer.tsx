'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Facebook, Twitter, Instagram, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[var(--color-primary)] text-white pt-16 pb-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-12">

          {/* Brand & Description */}
          <div className="space-y-4">
            <img 
              src="/images/transparent-bg.png" 
              alt="HVAC Rescue Logo" 
              className="h-24 w-auto mb-4" 
            />
            <p className="text-white/60 text-sm leading-relaxed">
              Professional AC repair, heating repair, HVAC installation, and maintenance. Serving Walker County, Jasper, Cullman County, and Cullman, AL. Your comfort is our mission.
            </p>
            <div className="flex space-x-4 pt-2">
              <Link href="#" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-[var(--color-accent)] transition-colors">
                <span className="sr-only">Facebook</span>
                <Facebook className="h-6 w-6" />
              </Link>
              <Link href="#" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-[var(--color-accent)] transition-colors">
                <span className="sr-only">X (Twitter)</span>
                <Twitter className="h-6 w-6" />
              </Link>
              <Link href="#" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-[var(--color-accent)] transition-colors">
                <span className="sr-only">Instagram</span>
                <Instagram className="h-6 w-6" />
              </Link>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold uppercase tracking-wider text-white">Our Services</h4>
            <ul className="space-y-2">
              <li><Link href="/#services" className="text-white/60 hover:text-[var(--color-accent)] transition-colors">Cooling</Link></li>
              <li><Link href="/#services" className="text-white/60 hover:text-[var(--color-accent)] transition-colors">Heating</Link></li>
              <li><Link href="/#services" className="text-white/60 hover:text-[var(--color-accent)] transition-colors">Ventilation</Link></li>
              <li><Link href="/#services" className="text-white/60 hover:text-[var(--color-accent)] transition-colors">Maintenance</Link></li>
              <li><Link href="/#services" className="text-white/60 hover:text-[var(--color-accent)] transition-colors">Installation</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold uppercase tracking-wider text-white">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <Phone className="h-5 w-5 text-[var(--color-accent)] mr-3 mt-0.5 flex-shrink-0" />
                <a href="tel:12054719474" className="text-white/60 hover:text-white transition-colors">
                  (205) 471-9474
                </a>
              </li>
              <li className="flex items-start">
                <Mail className="h-5 w-5 text-[var(--color-accent)] mr-3 mt-0.5 flex-shrink-0" />
                <a href="mailto:hvacrescues@gmail.com" className="text-white/60 hover:text-white break-all transition-colors">
                  hvacrescues@gmail.com
                </a>
              </li>
              <li className="flex items-start">
                <MapPin className="h-5 w-5 text-[var(--color-accent)] mr-3 mt-0.5 flex-shrink-0" />
                <span className="text-white/60 leading-tight">
                  1507 Josephine St<br />
                  Jasper, AL 35501
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center text-sm text-white/40">
          <p>© {new Date().getFullYear()} HVAC Rescue LLC. All rights reserved.</p>
          <div className="mt-4 md:mt-0 space-x-4">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
