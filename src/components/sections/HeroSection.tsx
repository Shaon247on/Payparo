"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { PhoneCarousel } from "../elements/Phonecarousel";
import Image from "next/image";

const dynamicWords = ["AI ESCROW", "PAYMENTS", "TRUST"];

const phoneImages = [
  "/images/phone-1.png",
  "/images/phone-2.png",
  "/images/phone-3.png",
];

interface TypingTextProps {
  text: string;
}

const TypingText: React.FC<TypingTextProps> = ({ text }) => {
  const [displayedText, setDisplayedText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    setDisplayedText("");
    setCurrentIndex(0);
  }, [text]);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + text[currentIndex]);
        setCurrentIndex((prev) => prev + 1);
      }, 100);

      return () => clearTimeout(timeout);
    }
  }, [currentIndex, text]);

  return (
    <span className="inline-block min-w-[280px] text-left">
      {displayedText}
      <motion.span
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: 0.8, repeat: Infinity }}
        className="inline-block w-1 xl:h-20 bg-gradient-to-b to-[#0091E5] from-[#999999] ml-2"
      />
    </span>
  );
};

export const HeroSection: React.FC = () => {
  const [currentWord, setCurrentWord] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % dynamicWords.length);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative bg-[#080D09] overflow-hidden pt-20 lg:pt-0">
      {/* Animated Background Glow */}
      <motion.div
        animate={{
          y: [0, -30, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-0 top-1/4 w-150 max-h-screen rounded-full opacity-20"
        style={{
          background: "radial-gradient(circle, #0091E5 0%, transparent 70%)",
          filter: "blur(120px)",
        }}
      />

      <motion.div
        animate={{
          y: [0, 40, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
        className="absolute right-0 bottom-1/4 border-4 border-green-700 w-125 h-125 rounded-full opacity-15"
        style={{
          background: "radial-gradient(circle, #00E5A0 0%, transparent 70%)",
          filter: "blur(100px)",
        }}
      />

      <div className="container mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-0 lg:gap-16 items-start min-h-screen py-12 lg:py-0 mt-8 md:mt-14 lg:mt-24 xl:mt-32">
          {/* Left Side - Content */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-8 order-2 lg:order-1"
          >
            {/* Heading */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold lg:leading-16 xl:leading-22"
              >
                <div className="text-gray-400 tracking-tight">SMARTER</div>
                <div className="text-gray-400 tracking-tight">DEALS</div>
                <div className="flex flex-col sm:flex-col sm:items-start lg:gap-4 mt-2">
                  <span className="text-gray-400 tracking-tight whitespace-nowrap">
                    WITH
                  </span>
                  <span
                    className="text-transparent bg-clip-text font-black tracking-tight"
                    style={{
                      backgroundImage:
                        "linear-gradient(360deg, #0091E5 30%, #999999 100%)",
                    }}
                  >
                    <TypingText text={dynamicWords[currentWord]} />
                  </span>
                </div>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="text-lg sm:text-lg text-gray-400 max-w-xl leading-relaxed"
              >
                Experience A New Way To Shop Online With Secure Payments Held
                Safely Until Every Deal Is Completed And Everyone Is Satisfied.
              </motion.p>
            </div>

            {/* Store Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button
                variant="outline"
                size="lg"
                className="group h-16 hover:bg-blue-200 relative overflow-hidden bg-transparent border-2 border-white/20 hover:border-white/40 text-white rounded-2xl px-8 py-6 transition-all duration-300 hover:shadow-lg hover:shadow-white/10"
                asChild
              >
                <motion.a
                  href="https://apps.apple.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-3"
                >
                  <Image
                    src={"/apple.png"}
                    alt="apple icon"
                    width={24}
                    height={24}
                    className="size-8"
                  />

                  <div className="flex flex-col items-start">
                    <span className="text-xs text-gray-400">
                      Download on the
                    </span>
                    <span className="text-lg font-semibold">Apple Store</span>
                  </div>
                </motion.a>
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="group h-16 relative overflow-hidden bg-transparent border-2 border-white/20 hover:border-white/40 text-white rounded-2xl px-8 py-6 transition-all duration-300 hover:shadow-lg hover:shadow-white/10"
                asChild
              >
                <motion.a
                  href="https://play.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-3"
                >
                  <Image
                    src={"/play.png"}
                    alt="google play icon"
                    width={24}
                    height={24}
                    className="size-8"
                  />
                  <div className="flex flex-col items-start">
                    <span className="text-xs text-gray-400">Get it on</span>
                    <span className="text-lg font-semibold">Google Play</span>
                  </div>
                </motion.a>
              </Button>
            </motion.div>
          </motion.div>

          {/* Right Side - Phone Carousel */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="relative order-1 lg:order-2 hidden lg:block"
          >
            <PhoneCarousel images={phoneImages} interval={3500} />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
