"use client";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { testimonials } from "@/lib/data";

const clientLogos = ["TechVentures", "DataFlow", "HealthTech", "FinScale", "RetailTech", "NeoBank", "CloudBase", "AIWorks"];

export default function TrustSection() {
  return (
    <section className="relative py-20 bg-[#050816] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Trusted by Industry Leaders</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Companies worldwide trust Agentrax to deliver exceptional software solutions</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {clientLogos.map((name, i) => (
            <motion.div key={name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
              className="glass-card rounded-xl p-6 flex items-center justify-center group cursor-default">
              <span className="text-gray-500 group-hover:text-gray-300 text-lg font-bold tracking-wider transition-colors">{name}</span>
            </motion.div>
          ))}
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.slice(0, 3).map((t, i) => (
            <motion.div key={t.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="glass-card rounded-xl p-6">
              <div className="flex gap-1 mb-4">{Array.from({ length: t.rating }).map((_, j) => (<Star key={j} size={16} className="text-yellow-500 fill-yellow-500" />))}</div>
              <p className="text-gray-300 text-sm mb-4 leading-relaxed">&ldquo;{t.content}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">{t.name.split(" ").map((n) => n[0]).join("")}</div>
                <div><p className="text-white font-medium text-sm">{t.name}</p><p className="text-gray-500 text-xs">{t.role}, {t.company}</p></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
