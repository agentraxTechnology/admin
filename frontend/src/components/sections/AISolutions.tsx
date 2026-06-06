"use client";
import { motion } from "framer-motion";
import { Bot, Cpu, Workflow, Users, Target, Sparkles, ArrowRight } from "lucide-react";
import { aiSolutions } from "@/lib/data";
const iconMap: Record<string, React.ElementType> = { Bot, Cpu, Workflow, Users, Target, Sparkles };

export default function AISolutions() {
  return (
    <section id="ai-solutions" className="relative py-24 bg-[#050816]">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/5 to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <span className="text-purple-400 text-sm font-medium mb-4 block">AI & AUTOMATION</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">AI Solutions That Transform</h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">Harness the power of artificial intelligence to automate, optimize, and scale</p>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {aiSolutions.map((solution, i) => { const Icon = iconMap[solution.icon] || Bot; return (
            <motion.div key={solution.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} whileHover={{ y: -3 }} className="relative group glass-card rounded-xl p-6 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center mb-4"><Icon className="text-purple-400" size={24} /></div>
                <h3 className="text-white font-semibold text-lg mb-2">{solution.title}</h3>
                <p className="text-gray-400 text-sm mb-4">{solution.description}</p>
                <ul className="space-y-2">{solution.features.map((f) => (<li key={f} className="flex items-center gap-2 text-gray-500 text-xs"><span className="w-1.5 h-1.5 rounded-full bg-purple-500" />{f}</li>))}</ul>
                <a href="#consultation" className="inline-flex items-center gap-1 text-purple-400 text-sm font-medium mt-4 hover:text-purple-300 transition-colors group/link">Learn More <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" /></a>
              </div>
            </motion.div>
          );})}
        </div>
      </div>
    </section>
  );
}
