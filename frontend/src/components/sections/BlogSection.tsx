"use client";
import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { blogPosts } from "@/lib/data";

export default function BlogSection() {
  return (
    <section id="blog" className="relative py-24 bg-[#050816]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <span className="text-blue-400 text-sm font-medium mb-4 block">BLOG</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">Insights & Resources</h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">Expert insights on software development, AI, and digital transformation</p>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.slice(0, 6).map((post, i) => (
            <motion.article key={post.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} whileHover={{ y: -3 }} className="glass-card rounded-xl overflow-hidden group">
              <div className="h-44 relative overflow-hidden">{(post as any).image ? <img src={(post as any).image} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" /> : <div className="h-full bg-gradient-to-br from-blue-500/10 to-purple-600/10 flex items-center justify-center"><span className="text-3xl font-bold text-white/10">{post.category}</span></div>}</div>
              <div className="p-5">
                <span className="text-blue-400 text-xs font-medium">{post.category}</span>
                <h3 className="text-white font-semibold text-lg mt-1 mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">{post.title}</h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{post.excerpt}</p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <div className="flex items-center gap-3"><span className="flex items-center gap-1"><Calendar size={12} />{post.date}</span><span className="flex items-center gap-1"><Clock size={12} />{post.readTime}</span></div>
                  <a href={`/blog/${post.slug}`} className="text-blue-400 hover:text-blue-300 flex items-center gap-1 transition-colors">Read <ArrowRight size={12} /></a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
