'use client';

import { motion } from 'framer-motion';
import { Snowflake, Flame, Wind } from 'lucide-react';

const services = [
  {
    id: 'cooling',
    title: 'Cooling',
    icon: Snowflake,
    description: 'We offer efficient and reliable solutions to keep your home cool and comfortable year-round.',
  },
  {
    id: 'heating',
    title: 'Heating',
    icon: Flame,
    description: 'Enjoy cozy and comfortable indoor temperatures with our top-quality heating services.',
  },
  {
    id: 'ventilation',
    title: 'Ventilation',
    icon: Wind,
    description: 'We specialize in installing, repairing, and maintaining ventilation systems to improve air circulation.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-[var(--color-primary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Our Services
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              className="group flex flex-col"
            >
              {/* Service Icon */}
              <div className="w-24 h-24 mx-auto bg-white/5 rounded-full flex items-center justify-center mb-6 group-hover:bg-[var(--color-accent)]/20 transition-colors duration-500">
                <service.icon className="h-12 w-12 text-[var(--color-accent)] group-hover:scale-110 transition-transform duration-500" />
              </div>

              {/* Service Info */}
              <h3 className="text-2xl font-bold text-white mb-3 text-center">
                {service.title}
              </h3>
              <p className="text-white/70 text-center leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
