"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, CheckCircle, ArrowRight } from "lucide-react";
import { createBooking } from "@/lib/api";

const projectTypes = [
  { value: "web", label: "Web Application" }, { value: "mobile", label: "Mobile App" },
  { value: "saas", label: "SaaS Platform" }, { value: "ai", label: "AI/Automation" },
  { value: "devops", label: "DevOps/Cloud" }, { value: "other", label: "Other" },
];
const budgetRanges = [
  { value: "5k-15k", label: "$5,000 - $15,000" }, { value: "15k-50k", label: "$15,000 - $50,000" },
  { value: "50k-100k", label: "$50,000 - $100,000" }, { value: "100k+", label: "$100,000+" },
  { value: "not-sure", label: "Not Sure Yet" },
];

export default function ConsultationBooking() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", company: "", projectType: "", budget: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try { await createBooking(formData); setSubmitted(true); } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  return (
    <section id="consultation" className="relative py-24 bg-[#050816]">
      <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 via-purple-500/5 to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <span className="text-blue-400 text-sm font-medium mb-4 block">GET STARTED</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">Book Your Free Strategy Call</h2>
            <p className="text-gray-400 text-lg mb-8">Let&apos;s discuss your project and explore how we can help you achieve your goals.</p>
            <div className="space-y-4 mb-8">
              {[{ icon: Calendar, text: "30-minute discovery call" }, { icon: Clock, text: "Get a detailed project estimate" }, { icon: CheckCircle, text: "No obligation, no pressure" }].map((item, i) => (
                <div key={i} className="flex items-center gap-3"><div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center"><item.icon className="text-blue-400" size={16} /></div><span className="text-gray-300">{item.text}</span></div>
              ))}
            </div>
            <div className="glass-card rounded-xl p-6">
              <h4 className="text-white font-semibold mb-2">What happens after booking?</h4>
              <ol className="space-y-3">
                {["We review your project requirements", "Our team prepares a tailored solution", "We present timeline and cost estimate", "You decide if it's the right fit"].map((step, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-gray-400"><span className="w-6 h-6 rounded-full bg-blue-500/10 text-blue-400 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">{i + 1}</span>{step}</li>
                ))}
              </ol>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            {submitted ? (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="glass-card rounded-2xl p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-4"><CheckCircle className="text-green-400" size={32} /></div>
                <h3 className="text-white text-xl font-bold mb-2">Thank You!</h3>
                <p className="text-gray-400 mb-4">We&apos;ve received your request. Our team will contact you within 24 hours to schedule your free strategy call.</p>
                <p className="text-gray-500 text-sm">In the meantime, feel free to explore our portfolio and case studies.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6 md:p-8 space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div><label className="block text-gray-400 text-xs font-medium mb-1.5">Name *</label><input required placeholder="Your full name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full h-11 rounded-lg border border-white/10 bg-white/5 px-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50" /></div>
                  <div><label className="block text-gray-400 text-xs font-medium mb-1.5">Email *</label><input required type="email" placeholder="your@email.com" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full h-11 rounded-lg border border-white/10 bg-white/5 px-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50" /></div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div><label className="block text-gray-400 text-xs font-medium mb-1.5">Phone</label><input type="tel" placeholder="+1 (234) 567-890" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full h-11 rounded-lg border border-white/10 bg-white/5 px-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50" /></div>
                  <div><label className="block text-gray-400 text-xs font-medium mb-1.5">Company</label><input placeholder="Your company name" value={formData.company} onChange={e => setFormData({...formData, company: e.target.value})} className="w-full h-11 rounded-lg border border-white/10 bg-white/5 px-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50" /></div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div><label className="block text-gray-400 text-xs font-medium mb-1.5">Project Type *</label>
                    <select required value={formData.projectType} onChange={e => setFormData({...formData, projectType: e.target.value})} className="w-full h-11 rounded-lg border border-white/10 bg-white/5 px-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 appearance-none cursor-pointer">
                      <option value="" disabled>Select option</option>
                      {projectTypes.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                    </select>
                  </div>
                  <div><label className="block text-gray-400 text-xs font-medium mb-1.5">Budget Range</label>
                    <select value={formData.budget} onChange={e => setFormData({...formData, budget: e.target.value})} className="w-full h-11 rounded-lg border border-white/10 bg-white/5 px-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 appearance-none cursor-pointer">
                      <option value="" disabled>Select option</option>
                      {budgetRanges.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                    </select>
                  </div>
                </div>
                <div><label className="block text-gray-400 text-xs font-medium mb-1.5">Message</label><textarea rows={4} placeholder="Tell us about your project, goals, and requirements..." value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 resize-none" /></div>
                <button type="submit" disabled={loading} className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold text-lg hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 flex items-center justify-center gap-2 group disabled:opacity-50">
                  {loading ? "Submitting..." : <>Book Your Free Strategy Call<ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" /></>}
                </button>
                <p className="text-gray-500 text-xs text-center">No spam. We respect your privacy and will never share your information.</p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
