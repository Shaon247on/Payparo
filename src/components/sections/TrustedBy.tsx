"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const brands = [
  { name: "Walmart", logo: "/walmart-logo.png" },
  { name: "Amazon", logo: "/amazon-logo.png" },
  { name: "eBay", logo: "/ebay-logo.png" },
];

// Duplicate the array for seamless loop
const duplicatedBrands = [...brands, ...brands, ...brands];

export default function TrustedBy() {
  return (
    <section className="relative py-12 md:py-16 overflow-hidden bg-black">
      <div className="container mx-auto px-4">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-roboto font-bold italic text-[30px] md:text-[40px] mb-2 md:mb-4 lg:mb-6 lg:text-[60px] leading-[100%] text-white text-center uppercase"
          style={{ fontVariantCaps: "small-caps" }}
        >
          Trusted By Leading Retailers
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-roboto mb-16 md:mb-20 lg:mb-24 font-normal text-[16px] md:text-[18px] lg:text-[20px] leading-[100%] text-[#85A9C4] max-w-3xl mx-auto"
        >
          Track top-performing products across Walmart, Amazon, and eBay—all in
          one place
        </motion.p>

        {/* Infinite Ticker */}
        <div className="relative overflow-hidden">
          <motion.div
            className="flex gap-12 md:gap-16 lg:gap-20"
            animate={{
              x: [0, -33.333 + "%"], // Move by 1/3 since we have 3 copies
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 30,
                ease: "linear",
              },
            }}
            whileHover={{
              animationPlayState: "paused",
            }}
            style={{
              width: "max-content",
            }}
          >
            {duplicatedBrands.map((brand, index) => (
              <div
                key={`${brand.name}-${index}`}
                className="flex items-center gap-4 md:gap-6 flex-shrink-0 group"
              >
                <div className="relative w-12 h-12 md:w-16 md:h-16 lg:w-20 lg:h-20 transition-transform duration-300 group-hover:scale-110">
                  <Image
                    src={brand.logo}
                    alt={brand.name}
                    fill
                    className="object-contain"
                  />
                </div>
                <span className="text-white font-medium text-lg md:text-xl lg:text-2xl whitespace-nowrap">
                  {brand.name}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
