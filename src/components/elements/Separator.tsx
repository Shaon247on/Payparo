'use client';

import { motion } from 'framer-motion';
import React from 'react';

interface SeparatorProps {
  className?: string;
}

export const Separator: React.FC<SeparatorProps> = ({ className = '' }) => {
  return (
    <div
      className={`relative w-full flex justify-center ${className}`}
    >
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{
          duration: 0.8,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="
          h-[2px]
          w-full
          max-w-6xl
          origin-center
          bg-gradient-to-r
          from-transparent
          via-[#0091E5]
          to-transparent
        "
      />
    </div>
  );
};
