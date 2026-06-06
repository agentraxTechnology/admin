"use client";
import { motion } from "framer-motion";
import { Phone, FileSearch, Palette, Code, CheckCircle, Rocket, HeadphonesIcon } from "lucide-react";
import { processSteps } from "@/lib/data";

const iconMap: Record<string, React.ElementType> = { Phone, FileSearch, Palette, Code, CheckCircle, Rocket, HeadphonesIcon };

export default function Process() {
  return (
    <section id="process" className="relative py-24 bg-[#050816]">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <span className="text-blue-400 text-sm font-medium mb-4 block">HOW WE WORK</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">Our Development Process</h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">A proven methodology that ensures quality, transparency, and timely delivery</p>
        </motion.div>
        <div className="relative">
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500 via-purple-500 to-blue-500/20 hidden md:block" />
          <div className="space-y-12">
            {processSteps.map((step, i) => { const Icon = iconMap[step.icon] || Code; const isLeft = i % 2 === 0; return (
              <motion.div key={step.step} initial={{ opacity: 0, x: isLeft ? -50 : 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className={`relative flex items-center gap-8 md:gap-0 ${isLeft ? "md:flex-row" : "md:flex-row-reverse"}`}>
                <div className={`flex-1 ${isLeft ? "md:text-right md:pr-16" : "md:text-left md:pl-16"}`}>
                  <div className="glass-card rounded-xl p-6 inline-block max-w-md">
                    <span className="text-blue-400 text-xs font-medium">Step {step.step}</span>
                    <h3 className="text-white font-semibold text-lg mt-1">{step.title}</h3>
                    <p className="text-gray-400 text-sm mt-1">{step.description}</p>
                  </div>
                </div>
                <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-[#050816] border-2 border-blue-500/30 flex items-center justify-center z-10">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center"><Icon className="text-white" size={16} /></div>
                </div>
                <div className="flex-1 hidden md:block" />
              </motion.div>
            );})}
          </div>
        </div>
      </div>
    </section>
  );
}
