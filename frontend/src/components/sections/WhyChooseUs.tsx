"use client";
import { motion } from "framer-motion";
import { Award, Zap, TrendingUp, Brain, HeadphonesIcon, Cpu } from "lucide-react";
import { whyChooseUs } from "@/lib/data";
const iconMap: Record<string, React.ElementType> = { Award, Zap, TrendingUp, Brain, HeadphonesIcon, Cpu };

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="relative py-24 bg-[#050816] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <span className="text-blue-400 text-sm font-medium mb-4 block">WHY AGENTRAX</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">Built for Excellence</h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">What sets us apart from the competition</p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyChooseUs.map((item, i) => { const Icon = iconMap[item.icon] || Award; return (
            <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} whileHover={{ y: -3 }} className="glass-card rounded-xl p-6">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-600/20 flex items-center justify-center mb-3"><Icon className="text-blue-400" size={20} /></div>
              <h3 className="text-white font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-400 text-sm">{item.description}</p>
            </motion.div>
          );})}
        </div>
      </div>
    </section>
  );
}
