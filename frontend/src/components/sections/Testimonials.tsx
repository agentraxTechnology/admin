"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const t = testimonials[current];
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  return (
    <section className="relative py-24 bg-[#050816] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <span className="text-blue-400 text-sm font-medium mb-4 block">TESTIMONIALS</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">What Our Clients Say</h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">Real feedback from real clients who trusted us with their vision</p>
        </motion.div>
        <div className="max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div key={current} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="glass-card rounded-2xl p-8 md:p-12 text-center relative">
              <Quote className="text-blue-500/20 mx-auto mb-6" size={48} />
              <p className="text-gray-200 text-lg md:text-xl leading-relaxed mb-8">&ldquo;{t.content}&rdquo;</p>
              <div className="flex justify-center gap-1 mb-4">{Array.from({ length: t.rating }).map((_, i) => (<Star key={i} size={18} className="text-yellow-500 fill-yellow-500" />))}</div>
              <div className="flex items-center justify-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold">{t.name.split(" ").map((n) => n[0]).join("")}</div>
                <div className="text-left"><p className="text-white font-semibold">{t.name}</p><p className="text-gray-500 text-sm">{t.role}, {t.company}</p></div>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="flex items-center justify-center gap-4 mt-8">
            <button onClick={prev} className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-white/30 transition-all"><ChevronLeft size={18} /></button>
            <div className="flex gap-2">{testimonials.map((_, i) => (<button key={i} onClick={() => setCurrent(i)} className={`w-2 h-2 rounded-full transition-all ${i === current ? "bg-blue-500 w-6" : "bg-white/20 hover:bg-white/40"}`} />))}</div>
            <button onClick={next} className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-white/30 transition-all"><ChevronRight size={18} /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
