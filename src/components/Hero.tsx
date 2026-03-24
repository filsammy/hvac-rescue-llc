'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative text-white overflow-hidden min-h-screen flex items-center justify-center">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/videos/vecteezy_asian-maintenance-engineer-recheck-works-on-the-roof-of_16781374 (1) (1) (1) (1).mp4" type="video/mp4" />
      </video>
      {/* Gradient overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0e27]/40 via-[#0a0e27]/20 to-[#0a0e27]/90" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <h1 className="font-playfair italic text-5xl sm:text-6xl lg:text-8xl font-bold tracking-tight leading-tight">
            Breathe Clean
            <br />
            Live Well
          </h1>

          <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed italic">
            We specialize in heating and air conditioning repair, replacement, maintenance and improving indoor air quality
            for homes and businesses.
          </p>

          <div className="pt-4">
            <Link
              href="#contact"
              className="inline-block bg-[var(--color-warm)] hover:bg-orange-600 text-white px-10 py-4 rounded-xl font-bold text-lg transition-all duration-300 shadow-lg shadow-orange-500/30"
            >
              Contact Us
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
