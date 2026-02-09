'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const steps = [
  {
    number: 1,
    title: 'Agree Terms',
    description: 'Buyer and Seller agree on price and terms. A secure transaction is created.',
  },
  {
    number: 2,
    title: 'Buyer Pays',
    description: 'Buyer submits payments to PayParo\'s secure escrow vault. Seller is notified.',
  },
  {
    number: 3,
    title: 'Seller Delivers',
    description: 'Seller ships the goods or performs the service knowing funds are secured.',
  },
  {
    number: 4,
    title: 'Funds Released',
    description: 'Buyer approves the delivery. Payparo instantly releases funds to seller',
  },
];

const arrowVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { 
      repeat: Infinity, 
      duration: 1, 
      repeatType: 'reverse' as const,
      ease: 'easeInOut'
    }
  }
};

export default function HowItWorks() {
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);

  return (
    <section className="relative py-20 md:py-28 lg:py-32 overflow-hidden bg-black">
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-roboto font-bold italic text-[40px] md:text-[60px] lg:text-[80px] leading-[100%] text-white text-center mb-16 md:mb-20 lg:mb-24 uppercase"
          style={{ fontVariantCaps: 'small-caps' }}
        >
          HOW PAYPARO WORKS
        </motion.h2>

        {/* Steps Container */}
        <div className="relative max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-6 lg:gap-4">
            {steps.map((step, index) => (
              <div key={step.number} className="relative">
                {/* Step Card */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  onMouseEnter={() => setHoveredStep(step.number)}
                  onMouseLeave={() => setHoveredStep(null)}
                  className="relative bg-transparent p-6 text-center cursor-pointer group"
                >
                  {/* Circular Number Badge */}
                  <div className="flex justify-center mb-6">
                    <div 
                      className="w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-[#0091E5] flex items-center justify-center text-white font-roboto text-2xl md:text-3xl font-bold transition-all duration-300 group-hover:bg-[#0091E5] group-hover:scale-110"
                    >
                      {step.number}
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="font-roboto font-normal text-[20px] md:text-[25px] text-white mb-4 capitalize">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="font-roboto font-normal text-[14px] md:text-[16px] leading-[26px] text-[#85A9C4]">
                    {step.description}
                  </p>
                </motion.div>

                {/* Animated Arrow Between Cards (Desktop Only) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-16 -right-2 z-10">
                    <AnimatePresence>
                      {hoveredStep === step.number && (
                        <motion.div
                          variants={arrowVariants}
                          initial="hidden"
                          animate="visible"
                          exit="hidden"
                        >
                          <ArrowRight 
                            className="text-[#0091E5]" 
                            size={32} 
                            strokeWidth={3}
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}