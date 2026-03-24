'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const galleryImages = [
  { id: 1, src: '/gallery/553442948_122185681592432314_4631564907977078193_n.jpg', alt: 'HVAC Installation' },
  { id: 2, src: '/gallery/605708698_122200888934432314_7367320317558583028_n.jpg', alt: 'AC Repair Service' },
  { id: 3, src: '/gallery/623430884_122200833986432314_3912938513216128746_n.jpg', alt: 'Heating System Maintenance' },
  { id: 4, src: '/gallery/654796142_122205780266432314_7984645788635400401_n.jpg', alt: 'New HVAC Unit' },
  { id: 5, src: '/gallery/654849880_122205780218432314_5850701163384333167_n (1).jpg', alt: 'Ductwork Inspection' },
  { id: 6, src: '/gallery/654965242_122205780092432314_5281393736658363513_n.jpg', alt: 'Commercial HVAC' },
  { id: 7, src: '/gallery/655013780_122205780254432314_4416346680980640448_n.jpg', alt: 'Air Quality Check' },
  { id: 8, src: '/gallery/656186923_122205780188432314_5991093279384106326_n.jpg', alt: 'HVAC Service Team' },
];

export default function Gallery() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = scrollRef.current.offsetWidth;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-primary)]">
            Our Work Gallery
          </h2>
          <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
            Take a look at some of our recent installations and repair projects.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative group block"
        >
          {/* Navigation Buttons for Desktop */}
          <button 
            onClick={() => scroll('left')} 
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-8 z-10 bg-white shadow-xl text-[var(--color-primary)] p-3 rounded-full hover:bg-[var(--color-warm)] hover:text-white transition-colors opacity-0 group-hover:opacity-100 hidden md:flex items-center justify-center focus:outline-none"
            aria-label="Previous images"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button 
            onClick={() => scroll('right')} 
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-8 z-10 bg-white shadow-xl text-[var(--color-primary)] p-3 rounded-full hover:bg-[var(--color-warm)] hover:text-white transition-colors opacity-0 group-hover:opacity-100 hidden md:flex items-center justify-center focus:outline-none"
            aria-label="Next images"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Carousel Container */}
          <div 
            ref={scrollRef}
            className="flex overflow-x-auto gap-6 sm:gap-8 snap-x snap-mandatory pb-8 pt-4 -mx-4 px-4 sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
          >
            {galleryImages.map((img) => (
              <div
                key={img.id}
                className="relative w-[85vw] sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.33rem)] shrink-0 aspect-square rounded-2xl overflow-hidden shadow-lg snap-start group/card cursor-pointer bg-gray-100"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover/card:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                {/* Gradient and text overlay */}
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[var(--color-primary)]/90 via-[var(--color-primary)]/40 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 flex items-end">
                  <span className="text-white font-bold p-6 text-xl tracking-wide w-full truncate">{img.alt}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
