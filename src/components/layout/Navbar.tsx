'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useScrollPosition } from '@/hooks/UseScrollPosition';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';

const navItems = [
  { label: 'Features', href: '#advanced-features' },
  { label: 'FAQs', href: '#faq-section' },
  { label: 'Contact', href: '#footer' },
  { label: 'About Us', href: '#why-choose-us' },
];

export const Navbar: React.FC = () => {
  const { isScrolled } = useScrollPosition(20);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <motion.div
        animate={{
          backgroundColor: isScrolled
            ? 'rgba(8, 13, 9, 0.75)'
            : 'rgba(8, 13, 9, 0)',
          borderColor: isScrolled
            ? 'rgba(255, 255, 255, 0.08)'
            : 'rgba(255, 255, 255, 0)',
        }}
        transition={{
          duration: 0.3,
          ease: [0.4, 0, 0.2, 1],
        }}
        className="border-b"
        style={{
          backdropFilter: isScrolled ? 'blur(20px) saturate(180%)' : 'none',
          WebkitBackdropFilter: isScrolled ? 'blur(20px) saturate(180%)' : 'none',
        }}
      >
        <div className="container mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2 group hover:scale-105 transform duration-300"
            >
              <div className="flex items-baseline gap-0">
                <Image src={"/icon.png"} alt='company Icon' width={152} height={41} className='w-40 h-10'/>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  className="relative px-4 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors duration-200"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {item.label}
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#0091E5] to-[#00E5A0] origin-left"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                  />
                </motion.a>
              ))}
            </div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <Button
              size={"lg"}
                className="px-10 py-6 rounded-md relative overflow-hidden bg-gradient-to-b from-[#0091E5] to-[#00507F] text-white font-semibold hover:shadow-lg hover:shadow-[#0091E5]/30 transition-all duration-300 border-0"
                asChild
              >
                <motion.a
                  href="#download"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="relative z-10">GET APP</span>
                  <motion.div
                    className="absolute inset-0 bg-white"
                    initial={{ scale: 0, opacity: 0 }}
                    whileHover={{ scale: 1, opacity: 0.1 }}
                    transition={{ duration: 0.4 }}
                  />
                </motion.a>
              </Button>
            </motion.div>

            {/* Mobile Menu Button */}
            <motion.button
              className="lg:hidden p-2 text-gray-300 hover:text-white transition-colors"
              whileTap={{ scale: 0.9 }}
              aria-label="Toggle menu"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.nav>
  );
};