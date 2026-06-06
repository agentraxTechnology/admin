"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle, MessageCircle } from "lucide-react";
import { createContact } from "@/lib/api";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try { await createContact(formData); setSubmitted(true); } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  return (
    <section id="contact" className="relative py-24 bg-[#050816] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <span className="text-blue-400 text-sm font-medium mb-4 block">CONTACT</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">Let&apos;s Build Something Great</h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">Ready to start your project? Reach out to us and let&apos;s make it happen</p>
        </motion.div>
        <div className="grid lg:grid-cols-5 gap-8 max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="lg:col-span-2 space-y-4">
            {[{ icon: Mail, label: "Email", value: "agentrax.com@gmail.com", href: "mailto:agentrax.com@gmail.com" },
              { icon: Phone, label: "Phone", value: "+1 (234) 567-890", href: "tel:+1234567890" },
              { icon: MapPin, label: "Location", value: "Global Delivery" },
            ].map((item) => (
              <div key={item.label} className="glass-card rounded-xl p-5">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center shrink-0"><item.icon className="text-blue-400" size={18} /></div>
                  <div><p className="text-gray-400 text-xs mb-0.5">{item.label}</p>{item.href ? <a href={item.href} className="text-white font-medium hover:text-blue-400 transition-colors">{item.value}</a> : <p className="text-white font-medium">{item.value}</p>}</div>
                </div>
              </div>
            ))}
            <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 glass-card rounded-xl p-5 hover:bg-white/10 transition-all group">
              <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center"><MessageCircle className="text-green-400" size={18} /></div>
              <div><p className="text-gray-400 text-xs mb-0.5">WhatsApp</p><p className="text-white font-medium group-hover:text-green-400 transition-colors">Chat with us now</p></div>
            </a>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="lg:col-span-3">
            {submitted ? (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="glass-card rounded-2xl p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-4"><CheckCircle className="text-green-400" size={32} /></div>
                <h3 className="text-white text-xl font-bold mb-2">Message Sent!</h3><p className="text-gray-400">We&apos;ll get back to you within 24 hours.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6 md:p-8 space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <input required placeholder="Your Name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full h-11 rounded-lg border border-white/10 bg-white/5 px-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50" />
                  <input required type="email" placeholder="Your Email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full h-11 rounded-lg border border-white/10 bg-white/5 px-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50" />
                </div>
                <input placeholder="Subject" value={formData.subject} onChange={e => setFormData({...formData, subject: e.target.value})} className="w-full h-11 rounded-lg border border-white/10 bg-white/5 px-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50" />
                <textarea required rows={4} placeholder="Tell us about your project..." value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 resize-none" />
                <button type="submit" disabled={loading} className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 flex items-center justify-center gap-2 group disabled:opacity-50">
                  {loading ? "Sending..." : <><Send size={16} className="group-hover:translate-x-1 transition-transform" /> Send Message</>}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
