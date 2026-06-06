"use client";
import { useEffect, useRef, useMemo } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import StatsCounter from "./StatsCounter";

function ParticlesBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const particles: { x: number; y: number; vx: number; vy: number; size: number; alpha: number }[] = [];
    const count = Math.min(100, Math.floor((canvas.width * canvas.height) / 15000));
    for (let i = 0; i < count; i++) particles.push({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, vx: (Math.random() - 0.5) * 0.5, vy: (Math.random() - 0.5) * 0.5, size: Math.random() * 2 + 0.5, alpha: Math.random() * 0.5 + 0.1 });
    let animId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > canvas.width) p.vx *= -1; if (p.y < 0 || p.y > canvas.height) p.vy *= -1; ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fillStyle = `rgba(59, 130, 246, ${p.alpha})`; ctx.fill(); });
      for (let i = 0; i < particles.length; i++) { for (let j = i + 1; j < particles.length; j++) { const dx = particles[i].x - particles[j].x; const dy = particles[i].y - particles[j].y; const dist = Math.sqrt(dx * dx + dy * dy); if (dist < 150) { ctx.beginPath(); ctx.moveTo(particles[i].x, particles[i].y); ctx.lineTo(particles[j].x, particles[j].y); ctx.strokeStyle = `rgba(59, 130, 246, ${0.08 * (1 - dist / 150)})`; ctx.lineWidth = 0.5; ctx.stroke(); } } }
      animId = requestAnimationFrame(animate);
    };
    animate();
    const handleResize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    window.addEventListener("resize", handleResize);
    return () => { cancelAnimationFrame(animId); window.removeEventListener("resize", handleResize); };
  }, []);
  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />;
}

function FloatingIcons() {
  const icons = useMemo(() => [
    { Icon: "⚛️", x: "15%", y: "20%", delay: 0, duration: 6 },
    { Icon: "🤖", x: "85%", y: "25%", delay: 1, duration: 7 },
    { Icon: "⚡", x: "10%", y: "70%", delay: 2, duration: 5 },
    { Icon: "☁️", x: "75%", y: "75%", delay: 0.5, duration: 8 },
    { Icon: "🔷", x: "50%", y: "15%", delay: 1.5, duration: 6 },
    { Icon: "🌐", x: "90%", y: "50%", delay: 2.5, duration: 7 },
  ], []);
  return (<>{icons.map((item, i) => (<motion.div key={i} className="absolute text-2xl opacity-20 pointer-events-none" style={{ left: item.x, top: item.y }} animate={{ y: [0, -30, 0], opacity: [0.15, 0.3, 0.15] }} transition={{ duration: item.duration, delay: item.delay, repeat: Infinity, ease: "easeInOut" }}>{item.Icon}</motion.div>))}</>);
}

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-[#050816]">
      <ParticlesBackground /><FloatingIcons />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[150px]" />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-40">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-6">
                <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />Intelligence That Delivers
              </span>
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-6">
              Transform Your Ideas Into <span className="text-gradient">Powerful Digital Solutions</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg sm:text-xl text-gray-400 mb-8 max-w-xl leading-relaxed">
              We build websites, mobile apps, custom software, AI automation systems, and cloud solutions that help businesses scale faster.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4">
              <a href="#consultation"
                className="group relative inline-flex items-center justify-center px-8 py-4 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold text-lg overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/25">
                <span className="relative z-10 flex items-center gap-2">Book Free Consultation<ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" /></span>
              </a>
              <a href="#portfolio"
                className="inline-flex items-center justify-center px-8 py-4 rounded-xl border border-white/10 text-white font-semibold text-lg hover:bg-white/5 transition-all">
                <Play size={18} className="mr-2" />View Our Projects
              </a>
            </motion.div>
          </div>
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.4 }} className="hidden lg:block relative">
            <div className="relative">
              <div className="glass-card rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex gap-2"><div className="w-3 h-3 rounded-full bg-red-500" /><div className="w-3 h-3 rounded-full bg-yellow-500" /><div className="w-3 h-3 rounded-full bg-green-500" /></div>
                  <span className="text-gray-500 text-xs">dashboard.agentrax.com</span>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                    <div><p className="text-gray-400 text-xs">Total Revenue</p><p className="text-white font-bold text-xl">$2.4M</p></div>
                    <span className="text-green-400 text-xs font-medium bg-green-500/10 px-2 py-1 rounded-full">+24.5%</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-lg bg-white/5"><p className="text-gray-400 text-xs">Active Users</p><p className="text-white font-bold text-lg">12.5K</p></div>
                    <div className="p-3 rounded-lg bg-white/5"><p className="text-gray-400 text-xs">Projects</p><p className="text-white font-bold text-lg">100+</p></div>
                  </div>
                  <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                    <motion.div className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-600" initial={{ width: "0%" }} animate={{ width: "85%" }} transition={{ duration: 2, delay: 1 }} />
                  </div>
                  <p className="text-gray-500 text-xs text-right">85% Growth Rate</p>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-500/20 rounded-full blur-2xl animate-pulse-glow" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-purple-500/20 rounded-full blur-2xl animate-pulse-glow" />
            </div>
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.5 }} className="mt-16">
          <StatsCounter />
        </motion.div>
      </div>
    </section>
  );
}
