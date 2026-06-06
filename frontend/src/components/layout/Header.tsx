"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Home", href: "#" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Process", href: "#process" },
  { label: "AI Solutions", href: "#ai-solutions" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = navItems.map((i) => i.href.replace("#", ""));
    const observer = new IntersectionObserver(
      (entries) => { entries.forEach((entry) => { if (entry.isIntersecting) setActiveSection(`#${entry.target.id}`); }); },
      { threshold: 0.3 }
    );
    sections.forEach((id) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  return (
    <header className={cn("fixed top-0 left-0 right-0 z-50 transition-all duration-300", scrolled ? "bg-[#050816]/90 backdrop-blur-xl border-b border-white/5" : "bg-transparent")}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <a href="/" className="flex items-center gap-3">
            <img src="/logo.png" alt="Agentrax" className="h-11 w-11 rounded-xl object-cover" />
            <span className="text-white font-bold text-2xl">Agentrax</span>
          </a>
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <a key={item.label} href={item.href} className={cn("px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200", activeSection === item.href ? "text-white bg-white/10" : "text-gray-400 hover:text-white hover:bg-white/5")}>{item.label}</a>
            ))}
            <a href="#consultation" className="ml-4 px-5 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-200">Book Free Call</a>
          </nav>
          <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors">
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="lg:hidden bg-[#050816]/95 backdrop-blur-xl border-t border-white/5">
            <div className="px-4 py-4 space-y-1">
              {navItems.map((item) => (
                <a key={item.label} href={item.href} onClick={() => setMobileOpen(false)} className={cn("block px-4 py-3 rounded-lg text-sm font-medium transition-all", activeSection === item.href ? "text-white bg-white/10" : "text-gray-400 hover:text-white hover:bg-white/5")}>{item.label}</a>
              ))}
              <a href="#consultation" onClick={() => setMobileOpen(false)} className="block mt-3 px-4 py-3 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-semibold text-center">Book Free Call</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
