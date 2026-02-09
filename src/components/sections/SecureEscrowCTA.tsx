"use client";

import { motion } from "framer-motion";
import { slideInLeft, slideInRight, glowPulse } from "@/lib/motionVariants";
import Image from "next/image";
import { Button } from "../ui/button";

export default function SecureEscrowCTA() {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden bg-[#032738]">
      {/* Background with pulsing glow */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          variants={glowPulse}
          animate="animate"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-[#0091E5] opacity-[0.12] blur-[500px] rounded-full"
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Side - Content */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={slideInLeft}
            className="space-y-8"
          >
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black italic leading-tight text-white uppercase tracking-tight">
                AI-POWERED SECURE ESCROW
              </h2>
              <p className="text-white text-lg md:text-xl font-medium opacity-90">
                Real-Time Protection Meets Effortless Dispute Handling
              </p>
            </div>

            {/* App Store Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button
                variant="outline"
                size="lg"
                className="group bg-black h-16 hover:bg-blue-200 relative overflow-hidden border-2 border-white/20 hover:border-white/40 text-white rounded-2xl px-8 py-6 transition-all duration-300 hover:shadow-lg hover:shadow-white/10"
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
                className="group bg-black h-16 relative overflow-hidden border-2 border-white/20 hover:border-white/40 text-white rounded-2xl px-8 py-6 transition-all duration-300 hover:shadow-lg hover:shadow-white/10"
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

          {/* Right Side - Phone Mockup */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={slideInRight}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-112.5 aspect-4/5">
              {/* The Main Phone Asset */}
              <Image
                src="/images/res.png"
                alt="AI Review Result Mobile UI"
                fill
                className="object-contain absolute z-10 drop-shadow-[0_50px_35px_rgba(0,0,0,0.5)]"
                priority
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
