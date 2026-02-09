"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  fadeInUp,
  staggerContainer,
} from "@/lib/motionVariants";
import Image from "next/image";

const tabs = [
  {
    id: "reliability",
    label: "Reliability",
    content: "Our platform ensures 99.9% uptime with robust infrastructure and real-time transaction monitoring. Trust PayParo for consistent, dependable service.",
    color: "bg-[#1E8E4E]", 
  },
  {
    id: "easy",
    label: "Easy to Use",
    content: "Intuitive interface designed for seamless navigation. Complete transactions in just a few clicks with our streamlined user experience.",
    color: "bg-[#0089D7]",
  },
  {
    id: "trust",
    label: "Trust",
    content: "Bank-level security protocols protect every transaction. Join thousands of satisfied users who trust PayParo with their most important deals.",
    color: "bg-[#D6920D]",
  },
];

export default function WhyChooseUs() {
  const [activeTab, setActiveTab] = useState("reliability");
  const currentTab = tabs.find((tab) => tab.id === activeTab) || tabs[0];

  return (
    
    <section className="relative py-20 overflow-hidden min-h-screen flex items-center">
      {/* Blue "Beeping" Glow - Positioned higher */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div 
          animate={{ 
            opacity: [0.1, 0.2, 0.1],
            scale: [1, 1.05, 1] 
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[15%] left-[10%] w-[500px] h-[500px] bg-[#0091E5] blur-[120px] rounded-full" 
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="flex flex-col items-center"
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <motion.h2
              variants={fadeInUp}
              className="font-roboto font-black italic text-[40px] md:text-[60px] lg:text-[65px] leading-tight text-white uppercase tracking-tight drop-shadow-sm"
              style={{ WebkitTextStroke: '1px rgba(0,0,0,0.05)' }}
            >
              Why Choose Us
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="font-roboto mt-2 text-[16px] md:text-[18px] text-[#7A9BB6] max-w-2xl mx-auto font-medium"
            >
              Smarter, safer, faster — AI guards every deal from fraud to final delivery
            </motion.p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-32 items-center w-full max-w-6xl mt-10">
            
            {/* Left Side - Overlapping Image Collage */}
            <div className="relative h-[450px] w-full max-w-[500px] mx-auto lg:mx-0">
              {/* Back Image (Top Left) */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="absolute top-0 left-0 w-[55%] aspect-square rounded-2xl overflow-hidden border-4 border-white shadow-xl z-10"
              >
                <Image src="/images/why-2.png" alt="Team" fill className="object-cover" />
              </motion.div>

              {/* Middle Image (Large Vertical) */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="absolute top-10 right-4 w-[50%] h-[85%] rounded-2xl overflow-hidden border-4 border-white shadow-2xl z-20"
              >
                <Image src="/images/why-1.png" alt="App" fill className="object-cover" />
              </motion.div>

              {/* Bottom Image (Overlapping Handshake) */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="absolute bottom-6 left-0 w-[65%] h-[43%] rounded-2xl overflow-hidden border-4 border-white shadow-2xl z-30"
              >
                <Image src="/images/why-3.png" alt="Handshake" fill className="object-cover" />
              </motion.div>
            </div>

            {/* Right Side - Stacked Action Buttons + Content */}
            <div className="flex flex-col gap-5">
              {tabs.map((tab) => (
                <div key={tab.id} className="flex flex-col gap-3">
                  <motion.button
                    whileHover={{ x: 10 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setActiveTab(tab.id)}
                    className={`
                      w-full lg:w-[400px] py-6 rounded-[18px] text-white font-bold text-2xl shadow-lg
                      transition-all duration-300 relative overflow-hidden text-center
                      ${tab.color} ${activeTab === tab.id ? "ring-4 ring-blue-400/20" : "opacity-90"}
                    `}
                  >
                    {tab.label}
                  </motion.button>

                  {/* Dynamic Content Area attached to the button */}
                  <AnimatePresence mode="wait">
                    {activeTab === tab.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="text-[#4A5568] font-medium text-lg leading-relaxed px-2 pb-4 max-w-[400px]">
                          {tab.content}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}