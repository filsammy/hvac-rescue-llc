'use client';

import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "I was so impressed with the professionalism and expertise of the technicians. I highly recommend their services!",
    name: 'Corry D.',
    initials: 'CD',
  },
  {
    quote: "They were able to get my heat working again quickly, and I was so grateful for their prompt service. I'll definitely be using them again in the future.",
    name: 'Laura Z.',
    initials: 'LZ',
  },
  {
    quote: "I've always been satisfied with their service. They're always on time, knowledgeable, and friendly.",
    name: 'Anna C.',
    initials: 'AC',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-[#f5f5f5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Testimonials
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-[var(--color-primary)] rounded-2xl p-8 flex flex-col justify-between"
            >
              <div>
                <Quote className="h-8 w-8 text-[var(--color-accent)] mb-4 opacity-60" />
                <blockquote className="text-white/90 italic text-lg leading-relaxed mb-6">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
              </div>

              <div className="flex items-center border-t border-white/10 pt-4 mt-auto">
                <div className="w-10 h-10 bg-[var(--color-accent)] rounded-full flex items-center justify-center text-[var(--color-primary)] font-bold text-sm mr-3">
                  {testimonial.initials}
                </div>
                <p className="font-bold text-white">{testimonial.name}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
