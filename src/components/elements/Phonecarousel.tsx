"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

interface PhoneCarouselProps {
  images: string[];
  interval?: number;
  className?: string;
}

type Position = "left" | "center" | "right";

interface PositionConfig {
  x: string;
  scale: number;
  rotate: number;
  opacity: number;
  zIndex: number;
}

const POSITIONS: Record<Position, PositionConfig> = {
  left: {
    x: "-25%",
    scale: 0.85,
    rotate: -8,
    opacity: 0.6,
    zIndex: 1,
  },
  center: {
    x: "0%",
    scale: 1,
    rotate: 0,
    opacity: 1,
    zIndex: 3,
  },
  right: {
    x: "25%",
    scale: 0.85,
    rotate: 8,
    opacity: 0.6,
    zIndex: 2,
  },
};

const getPosition = (
  index: number,
  activeIndex: number,
  totalImages: number,
): Position => {
  const diff = (index - activeIndex + totalImages) % totalImages;

  if (diff === 0) return "center";
  if (diff === 1) return "right";
  return "left";
};

export const PhoneCarousel: React.FC<PhoneCarouselProps> = ({
  images,
  interval = 3500,
  className = "",
}) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const rotateCarousel = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  useEffect(() => {
    const timer = setInterval(rotateCarousel, interval);
    return () => clearInterval(timer);
  }, [interval, rotateCarousel]);

  return (
    <div
      className={`relative w-full lg:h-full flex items-center justify-center ${className}`}
    >
      <div className="relative w-full max-w-2xl h-[520px] xl:h-[600px] mx-auto">
        {images.map((image, index) => {
          const position = getPosition(index, activeIndex, images.length);
          const config = POSITIONS[position];
          const isCenter = position === "center";

          return (
            <motion.div
              key={`phone-${index}`}
              className="absolute inset-0 flex items-start justify-center"
              initial={false}
              animate={{
                x: config.x,
                scale: config.scale,
                rotate: config.rotate, // main visual tilt
                rotateY: isCenter ? 0 : config.rotate * 0.4, // subtle depth
                opacity: config.opacity,
                zIndex: config.zIndex,
              }}
              transition={{
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1], // Apple's signature easing
              }}
              style={{
                transformStyle: "preserve-3d",
                perspective: "1000px",
              }}
            >
              {/* Phone Container */}
              <div
                className="
                        relative
                        w-full
                        h-full
                        max-w-70
                        sm:max-w-[320px]
                        lg:max-w-64
                        xl:max-w-72
                        sm:max-h-150
                        md:max-h-150
                        lg:max-h-130
                        xl:max-h-150
                        mx-auto
                        md:aspect-9/16
                        lg:aspect-square
                        xl:aspect-9/16
                        "
              >
                {/* Enhanced Shadow for Center Card */}
                {isCenter && (
                  <motion.div
                    className="absolute inset-0 rounded-[3rem]"
                    animate={{
                      opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    style={{
                      filter: "blur(50px)",
                      background:
                        "linear-gradient(135deg, rgba(0, 145, 229, 0.4), rgba(0, 229, 160, 0.4))",
                      transform: "translateY(30px) scale(0.95)",
                      zIndex: -1,
                    }}
                  />
                )}

                {/* Phone Frame */}
                <motion.div
                  className="relative w-full h-full rounded-[3rem] overflow-hidden border-4 border-gray-800/50 shadow-2xl bg-gradient-to-br from-gray-900 to-black"
                  animate={{
                    boxShadow: isCenter
                      ? "0 25px 50px -12px rgba(0, 0, 0, 0.5)"
                      : "0 10px 25px -5px rgba(0, 0, 0, 0.3)",
                  }}
                  transition={{ duration: 0.8 }}
                >
                  <Image
                    src={image}
                    alt={`Phone interface ${index + 1}`}
                    fill
                    className="object-cover"
                    priority={index === 0}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 40vw, 23vw"
                  />
                </motion.div>

                {/* Animated Glow Rim */}
                {isCenter && (
                  <motion.div
                    className="absolute -inset-1 rounded-[3.2rem] -z-10"
                    animate={{
                      opacity: [0.4, 0.7, 0.4],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 0.5,
                    }}
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(0, 145, 229, 0.3), rgba(0, 229, 160, 0.3))",
                      filter: "blur(25px)",
                    }}
                  />
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Progress Indicators */}
      {/* <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 flex gap-2">
        {images.map((_, index) => (
          <motion.button
            key={`indicator-${index}`}
            onClick={() => setActiveIndex(index)}
            className="relative"
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            aria-label={`Go to slide ${index + 1}`}
          >
            <div
              className={`h-2 rounded-full transition-all duration-500 ${
                index === activeIndex
                  ? "bg-gradient-to-r from-[#0091E5] to-[#00E5A0] w-8"
                  : "bg-gray-600 w-2"
              }`}
            />
          </motion.button>
        ))}
      </div> */}
    </div>
  );
};
