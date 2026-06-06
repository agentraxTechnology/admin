"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, ArrowUp, X } from "lucide-react";

export default function FloatingWidgets() {
  const [showScroll, setShowScroll] = useState(false);
  const [showExit, setShowExit] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowScroll(window.scrollY > 500);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !sessionStorage.getItem("exit-shown")) { setShowExit(true); sessionStorage.setItem("exit-shown", "true"); }
    };
    document.addEventListener("mouseleave", handleMouseLeave);
    return () => document.removeEventListener("mouseleave", handleMouseLeave);
  }, []);

  return (
    <>
      <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center text-white shadow-lg shadow-green-500/25 hover:shadow-green-500/40 hover:scale-105 transition-all duration-200 animate-bounce">
        <MessageCircle size={24} />
      </a>
      <AnimatePresence>
        {showScroll && (
          <motion.button initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-6 left-6 z-40 w-12 h-12 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 hover:bg-blue-500/20 transition-all">
            <ArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showExit && (
          <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 50 }} className="fixed bottom-24 right-6 z-50 w-80">
            <div className="glass-card rounded-2xl p-6 relative">
              <button onClick={() => setShowExit(false)} className="absolute top-3 right-3 text-gray-500 hover:text-white transition-colors"><X size={16} /></button>
              <h4 className="text-white font-semibold mb-2">Wait! Before you go...</h4>
              <p className="text-gray-400 text-sm mb-4">Get a <span className="text-blue-400 font-medium">free consultation</span> and project estimate worth $500. No obligation.</p>
              <a href="#consultation" onClick={() => setShowExit(false)}
                className="block w-full py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white text-center text-sm font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all">Claim Your Free Strategy Call</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
