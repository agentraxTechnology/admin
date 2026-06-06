"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ExternalLink, CheckCircle2 } from "lucide-react";
import { getProjects } from "@/lib/api";

const categories = ["All", "Web Apps", "Mobile Apps", "SaaS", "AI Solutions", "E-commerce", "Education", "Marketplace"];

export default function Portfolio() {
  const [projects, setProjects] = useState<any[]>([]);
  const [active, setActive] = useState("All");

  useEffect(() => {
    getProjects().then(setProjects).catch(console.error);
  }, []);

  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="portfolio" className="relative py-24 bg-[#050816] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <span className="text-blue-400 text-sm font-medium mb-4 block">OUR WORK</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">Featured Projects</h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">Delivering exceptional results for businesses worldwide</p>
        </motion.div>
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (<button key={cat} onClick={() => setActive(cat)} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${active === cat ? "bg-blue-500 text-white" : "bg-white/5 text-gray-400 hover:text-white hover:bg-white/10"}`}>{cat}</button>))}
        </div>
        <motion.div layout className="grid md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div key={project._id || project.title} layout initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.4, delay: i * 0.08 }} className="group glass-card rounded-2xl overflow-hidden">
                <div className="relative h-64 md:h-72 bg-gradient-to-br from-blue-500/10 to-purple-600/10 overflow-hidden">
                  {project.featuredImage ? (
                    <img src={project.featuredImage} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center"><span className="text-6xl font-bold text-white/10">{project.title?.charAt(0)}</span></div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-[#050816]/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <span className="px-3 py-1.5 rounded-full bg-blue-500/90 text-white text-xs font-medium backdrop-blur-sm">{project.category}</span>
                    <div className="flex gap-2">
                      {(project.technologies || []).slice(0, 2).map((tech: string) => (
                        <span key={tech} className="px-2 py-1 rounded-md bg-black/60 text-gray-300 text-xs backdrop-blur-sm">{tech}</span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-white font-bold text-xl mb-2 group-hover:text-blue-400 transition-colors">{project.title}</h3>
                  <p className="text-gray-400 text-sm mb-4 line-clamp-2">{project.problem || project.challenge || project.description}</p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {(project.technologies || []).map((tech: string) => (
                      <span key={tech} className="px-2.5 py-1 rounded-md bg-white/5 text-gray-400 text-xs border border-white/5">{tech}</span>
                    ))}
                  </div>
                  <div className="bg-green-500/5 border border-green-500/10 rounded-xl p-3 mb-4">
                    <p className="text-green-400 text-xs font-medium leading-relaxed">{project.businessImpact || project.results}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {(project.features || []).slice(0, 4).map((f: string) => (
                      <span key={f} className="inline-flex items-center gap-1 text-gray-500 text-xs"><CheckCircle2 size={12} className="text-blue-400" />{f}</span>
                    ))}
                    {project.features?.length > 4 && <span className="text-gray-600 text-xs self-center">+{project.features.length - 4} more</span>}
                  </div>
                  <Link href={`/projects/${project.slug}`} className="mt-4 inline-flex items-center gap-1 text-blue-400 text-sm font-medium hover:text-blue-300 transition-colors">View Case Study <ArrowRight size={14} /></Link>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        {filtered.length === 0 && !projects.length && (
          <p className="text-center text-gray-500 py-12">Loading projects...</p>
        )}
      </div>
    </section>
  );
}
