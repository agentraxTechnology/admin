"use client";
import { motion } from "framer-motion";
import { Code2, Globe2, Smartphone, Cloud, Brain, Zap, Container, Server, ArrowRight } from "lucide-react";
import { services } from "@/lib/data";

const iconMap: Record<string, React.ElementType> = { Code2, Globe2, Smartphone, Cloud, Brain, Zap, Container, Server };

export default function Services() {
  return (
    <section id="services" className="relative py-24 bg-[#050816]">
      <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 via-transparent to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <span className="text-blue-400 text-sm font-medium mb-4 block">WHAT WE DO</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">Comprehensive Software Services</h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">End-to-end development services from concept to deployment and beyond</p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => { const Icon = iconMap[service.icon] || Code2; return (
            <motion.div key={service.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} whileHover={{ y: -5 }} className="group glass-card rounded-xl p-6 cursor-default">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-600/20 flex items-center justify-center mb-4 group-hover:from-blue-500/30 group-hover:to-purple-600/30 transition-all"><Icon className="text-blue-400" size={24} /></div>
              <h3 className="text-white font-semibold text-lg mb-2">{service.title}</h3>
              <p className="text-gray-400 text-sm mb-4 leading-relaxed">{service.description}</p>
              <ul className="space-y-2 mb-4">{service.features.map((f) => (<li key={f} className="text-gray-500 text-xs flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-blue-400" />{f}</li>))}</ul>
              <a href="#consultation" className="inline-flex items-center gap-1 text-blue-400 text-sm font-medium hover:text-blue-300 transition-colors group/link">Learn More<ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" /></a>
            </motion.div>
          );})}
        </div>
      </div>
    </section>
  );
}
