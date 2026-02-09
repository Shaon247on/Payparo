'use client';

import { motion } from 'framer-motion';
import { Shield, Bot, Wallet, Truck, UserCheck, Smartphone } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Trusted & Secure',
    description: 'Bank-Grade Encryption And Multi-Factor Authentication Protect Every Transaction You Make.',
    borderColor: '#0091E5', // Blue
  },
  {
    icon: Bot,
    title: 'AI Support',
    description: 'Our Proprietary AI Reviews Disputes In Real-Time With 99.9% Accuracy For Fair Resolutions.',
    borderColor: '#FCD34D', // Yellow
  },
  {
    icon: Wallet,
    title: 'Instant Wallet',
    description: 'Deposit And Withdraw Funds Instantly Via Multiple Global Payment Gateways.',
    borderColor: '#FCD34D', // Yellow
  },
  {
    icon: Truck,
    title: 'Order Tracking',
    description: 'Integrated Real-Time Tracking For Physical Goods Directly Within The App Interface.',
    borderColor: '#0091E5', // Blue
  },
  {
    icon: UserCheck,
    title: 'Verified Accounts',
    description: 'Every User Undergoes A Strict KYC Process To Ensure You\'re Dealing With Real People.',
    borderColor: '#34D399', // Green
  },
  {
    icon: Smartphone,
    title: 'User-Friendly UI',
    description: 'Intuitive Design Built For Speed. Manage All Your Deals From A Single, Sleek Dashboard.',
    borderColor: '#34D399', // Green
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const cardHoverVariants = {
  rest: { 
    y: 0,
  },
  hover: { 
    y: -6,
    transition: {
      duration: 0.3,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};

export default function AdvancedFeatures() {
  return (
    <section className="relative py-20 md:py-28 lg:py-32 overflow-hidden bg-[#080D09]">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16 lg:mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="font-poppins font-bold italic text-[36px] md:text-[56px] lg:text-[80px] leading-[100%] text-white mb-4 md:mb-6"
          >
            ADVANCED FEATURES
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-roboto font-normal text-[16px] md:text-[18px] lg:text-[20px] leading-[100%] text-[#85A9C4] max-w-3xl mx-auto"
          >
            Experience the next generation of digital payments with our AI-powered escrow engine designed for ultimate security
          </motion.p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-50px' }}
                variants={cardVariants}
                transition={{ 
                  duration: 0.5, 
                  delay: index * 0.1,
                  ease: [0.22, 1, 0.36, 1]
                }}
                variants={cardHoverVariants}
                whileHover="hover"
                animate="rest"
                className="group cursor-pointer"
              >
                <div 
                  className="relative h-full bg-[#0A1419] rounded-2xl p-6 md:p-8 overflow-hidden transition-shadow duration-300 group-hover:shadow-2xl"
                  style={{
                    borderLeft: `4px solid ${feature.borderColor}`,
                    boxShadow: `0 4px 6px -1px rgba(0, 0, 0, 0.1)`,
                  }}
                >
                  {/* Hover Glow Effect */}
                  <div 
                    className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none"
                    style={{
                      background: `linear-gradient(135deg, ${feature.borderColor}30 0%, transparent 100%)`,
                    }}
                  />

                  {/* Icon Container */}
                  <div 
                    className="inline-flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-xl mb-4 md:mb-6 transition-all duration-300"
                    style={{
                      backgroundColor: '#050A0D',
                      border: `2px solid ${feature.borderColor}`,
                    }}
                  >
                    <Icon 
                      className="w-6 h-6 md:w-7 md:h-7" 
                      strokeWidth={2}
                      style={{ color: feature.borderColor }}
                    />
                  </div>

                  {/* Title */}
                  <h3 className="font-poppins font-medium text-[18px] md:text-[20px] leading-[115%] text-white mb-3 md:mb-4">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="font-poppins font-normal text-[13px] md:text-[14px] leading-[100%] text-[#85A9C4]">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}