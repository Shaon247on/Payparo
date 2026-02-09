'use client';

import { motion } from 'framer-motion';
import { fadeInUp, slideInLeft, slideInRight, staggerContainer } from '@/lib/motionVariants';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: 'How do i update my billing information?',
    answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin nec ante vitae purus tempus egestas. Curabitur euismod purus sed elit faucibus. Vivamus in ante sed libero feugiat fermentum.',
  },
  {
    question: 'How do i update my billing information?',
    answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin nec ante vitae purus tempus egestas. Curabitur euismod purus sed elit faucibus. Vivamus in ante sed libero feugiat fermentum.',
  },
  {
    question: 'How do i update my billing information?',
    answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin nec ante vitae purus tempus egestas. Curabitur euismod purus sed elit faucibus. Vivamus in ante sed libero feugiat fermentum.',
  },
  {
    question: 'How do i update my billing information?',
    answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin nec ante vitae purus tempus egestas. Curabitur euismod purus sed elit faucibus. Vivamus in ante sed libero feugiat fermentum.',
  },
  {
    question: 'How do i update my billing information?',
    answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin nec ante vitae purus tempus egestas. Curabitur euismod purus sed elit faucibus. Vivamus in ante sed libero feugiat fermentum.',
  },
];

export default function FAQSection() {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden bg-[#063044]">
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start"
        >
          {/* Left Side - Title */}
          <motion.div variants={slideInLeft} className="lg:sticky lg:top-28">
            <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold italic mb-6">
              <span className="text-white">
                Frequently Asked
              </span>
              <br />
              <span className="text-white">
                Question
              </span>
            </h2>
            <p className="text-[#85A9C4] text-base md:text-xl leading-relaxed">
              Trusted in more than 100 countries and 4 million customers.
            </p>
          </motion.div>

          {/* Right Side - Accordion */}
          <motion.div variants={slideInRight} className="bg-[#85A9C4]/10 p-8 md:p-12 lg:p-[50px] rounded-lg">
            <Accordion type="single" collapsible className="w-full space-y-0">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  <AccordionItem
                    value={`item-${index}`}
                    className="border-b border-[#85A9C4] data-[state=open]:border-[#FCD34D]"
                  >
                    <AccordionTrigger className="text-[#85A9C4] data-[state=open]:text-[#FCD34D] text-base md:text-lg lg:text-xl hover:no-underline py-6 font-normal">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-[#85A9C4] text-sm md:text-base leading-relaxed pb-6">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>
              ))}
            </Accordion>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}