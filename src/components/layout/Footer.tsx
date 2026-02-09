"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/motionVariants";
import { TwitterIcon, InstagramIcon, FacebookIcon } from "lucide-react";
import { Separator } from "../elements/Separator";
import Image from "next/image";
import { Button } from "../ui/button";
import { MeshBackground } from "../elements/MeshBackground";

export default function Footer() {
  return (
    <footer id="footer" className="relative border-t border-white/10 overflow-hidden">
      {/* Background Layer */}
      <MeshBackground />

      <div className="container mx-auto px-4 py-12 md:py-16 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-12">
            {/* Company Info */}
            <motion.div variants={fadeInUp} className="space-y-4">
              <h3 className="text-xl font-bold text-white mb-4">Company</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                PayParo Inc. is a fintech company specializing in secure escrow
                services. We're dedicated to making online transactions safe and
                seamless for everyone.
              </p>
            </motion.div>

            {/* Contact Info */}
            <motion.div variants={fadeInUp} className="space-y-4">
              <h3 className="text-xl font-bold text-white mb-4">
                Contact Info
              </h3>
              <div className="space-y-3 text-sm">
                <p className="text-gray-300">
                  <span className="text-white font-medium">Call Us:</span>
                  <br /> +1 (234) 567-890
                </p>
                <p className="text-gray-300">
                  <span className="text-white font-medium">Email:</span>
                  <br /> support@payparo.com
                </p>
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div variants={fadeInUp} className="space-y-4">
              <h3 className="text-xl font-bold text-white mb-4">Quick Links</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href="#advanced-features"
                    className="text-gray-300 hover:text-[#0091E5] transition-colors duration-300"
                  >
                    Features
                  </a>
                </li>
                <li>
                  <a
                    href="#why-choose-us"
                    className="text-gray-300 hover:text-[#0091E5] transition-colors duration-300"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="#faq-section"
                    className="text-gray-300 hover:text-[#0091E5] transition-colors duration-300"
                  >
                    FAQs
                  </a>
                </li>
              </ul>
            </motion.div>

            {/* Download Buttons */}
            <motion.div variants={fadeInUp} className="space-y-4">
              <h3 className="text-xl font-bold text-white mb-4">Download</h3>
              <div className="flex flex-col gap-4">
                <Button
                  variant="outline"
                  className="h-14 bg-black/40 backdrop-blur-md border-white/20 text-white rounded-xl hover:bg-white/10"
                  asChild
                >
                  <a href="#" className="flex items-center gap-3">
                    <Image
                      src="/apple.png"
                      alt="apple"
                      width={24}
                      height={24}
                    />
                    <div className="text-left leading-none">
                      <p className="text-[10px] opacity-60">Download on the</p>
                      <p className="text-base font-bold">App Store</p>
                    </div>
                  </a>
                </Button>
                <Button
                  variant="outline"
                  className="h-14 bg-black/40 backdrop-blur-md border-white/20 text-white rounded-xl hover:bg-white/10"
                  asChild
                >
                  <a href="#" className="flex items-center gap-3">
                    <Image
                      src="/play.png"
                      alt="playstore"
                      width={24}
                      height={24}
                    />
                    <div className="text-left leading-none">
                      <p className="text-[10px] opacity-60">Get it on</p>
                      <p className="text-base font-bold">Google Play</p>
                    </div>
                  </a>
                </Button>
              </div>
            </motion.div>
          </div>

          <Separator />

          {/* Bottom Bar */}
          <motion.div
            variants={fadeInUp}
            className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
          >
            <p className="text-gray-400 text-sm">
              Copyright © 2026 PayParo. All rights reserved
            </p>

            <div className="flex items-center gap-4">
              {[TwitterIcon, InstagramIcon, FacebookIcon].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{
                    scale: 1.1,
                    backgroundColor: "rgba(255,255,255,0.1)",
                  }}
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400"
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  );
}