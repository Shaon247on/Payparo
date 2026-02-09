'use client';

import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, cardHover } from '@/lib/motionVariants';
import { Clock, Shield, CreditCard } from 'lucide-react';

const services = [
  {
    icon: Clock,
    title: 'REGISTER IN MINUTES',
    description: 'Get started quickly with our streamlined registration process that takes just minutes to complete',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Shield,
    title: 'DIGITAL ESCROW SERVICE',
    description: 'Secure your transactions with our trusted digital escrow system protecting both buyers and sellers',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    icon: CreditCard,
    title: 'SECURE ONLINE PAYMENTS',
    description: 'Process payments safely with bank-level encryption and multiple payment methods supported',
    gradient: 'from-emerald-500 to-green-500',
  },
];

export default function ServiceHighlights() {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                variants={fadeInUp}
                initial="rest"
                whileHover="hover"
                className="group"
              >
                <motion.div
                  variants={cardHover}
                  className="relative h-full bg-gradient-to-br from-white/[0.08] to-transparent border border-white/10 rounded-2xl p-8 md:p-10 backdrop-blur-sm overflow-hidden flex flex-col"
                >
                  {/* Background Glow */}
                  <div className={`absolute top-0 left-0 w-32 h-32 bg-gradient-to-br ${service.gradient} opacity-20 blur-3xl rounded-full transition-opacity duration-300 group-hover:opacity-30`} />
                  
                  {/* Icon */}
                  <div className="relative mb-6">
                    <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${service.gradient} shadow-lg transition-transform duration-300 group-hover:scale-110`}>
                      <Icon className="w-8 h-8 text-white" strokeWidth={2} />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl md:text-2xl font-bold text-white mb-4 tracking-tight">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-400 text-sm md:text-base leading-relaxed flex-grow">
                    {service.description}
                  </p>

                  {/* Hover Border Gradient */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#0091E5]/0 to-[#0091E5]/0 group-hover:from-[#0091E5]/10 group-hover:to-transparent transition-all duration-300 pointer-events-none" />
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}