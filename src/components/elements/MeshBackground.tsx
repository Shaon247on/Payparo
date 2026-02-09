"use client";

import { motion } from "framer-motion";

export function MeshBackground() {
  return (
    <div className="absolute inset-0 pointer-events-none z-0 bg-black overflow-hidden flex items-center justify-center">
      {/* Central Radial Glow */}
      <div 
        className="absolute w-full h-full opacity-40" 
        style={{
          background: "radial-gradient(circle at center, #0091E5 0%, transparent 70%)"
        }} 
      />

      {/* Square Grid Container */}
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: "circOut" }}
        className="relative w-full h-full"
      >
        {/* Horizontal Lines */}
        <div className="absolute inset-0 flex flex-col justify-between">
          {[...Array(8)].map((_, i) => (
            <div key={`h-${i}`} className="w-full h-[1px] bg-white/5" />
          ))}
        </div>

        {/* Vertical Lines - Creating pure squares */}
        <div className="absolute inset-0 flex justify-between">
          {[...Array(36)].map((_, i) => (
            <div key={`v-${i}`} className="h-full w-[1px] bg-white/5" />
          ))}
        </div>
      </motion.div>
    </div>
  );
}