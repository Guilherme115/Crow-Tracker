import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: "Is using Crow Tracker bannable?",
    answer: "No. Crow Tracker uses the official Supercell API and external screenshot analysis. We do not inject code into the game client or modify game files."
  },
  {
    question: "How accurate is the win rate prediction?",
    answer: "Our AI model currently holds a 94% accuracy rate for ranked matches in Mythic 1 through Masters, based on draft compositions."
  },
  {
    question: "Does screenshot analysis work on mobile?",
    answer: "Yes! You can upload screenshots directly from your iOS or Android device. Our OCR engine is optimized for mobile resolution."
  },
  {
    question: "Is the API data real-time?",
    answer: "Yes. We fetch data directly from the official servers. Battle logs usually update within 30-60 seconds of a match concluding."
  }
];

const FAQ: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section className="bg-deepBlack text-white py-24 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-neon/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 max-w-4xl">
        <div className="text-center mb-16">
          <span className="text-neon font-mono text-xs uppercase tracking-[0.2em] mb-4 block">Support & Trust</span>
          <h2 className="font-display text-4xl md:text-5xl uppercase tracking-tighter">
            Tracker <span className="text-transparent" style={{ WebkitTextStroke: '1px white' }}>FAQ</span>
          </h2>
        </div>

        <div className="flex flex-col border-t border-white/20">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-white/20">
              <button
                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                className="w-full py-8 flex items-center justify-between text-left group hover:bg-white/5 transition-colors px-4"
              >
                <span className="font-display text-xl md:text-2xl uppercase pr-8 group-hover:text-neon transition-colors">
                  {faq.question}
                </span>
                <div className="relative flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full border border-white/30 group-hover:border-neon transition-colors">
                  <motion.div
                    animate={{ rotate: activeIndex === index ? 90 : 0, opacity: activeIndex === index ? 0 : 1 }}
                    transition={{ duration: 0.2 }}
                    className="absolute"
                  >
                    <Plus size={16} />
                  </motion.div>
                  <motion.div
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: activeIndex === index ? 0 : -90, opacity: activeIndex === index ? 1 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="absolute text-neon"
                  >
                    <Minus size={16} />
                  </motion.div>
                </div>
              </button>
              
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="pb-8 px-4 text-gray-400 font-sans leading-relaxed max-w-2xl">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;