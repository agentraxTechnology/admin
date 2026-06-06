"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { FolderKanban, Code2, FileText, MessageSquare, Star, Users, CalendarCheck, ArrowUp, ArrowDown, Activity, TrendingUp } from "lucide-react";
import { getProjects, getServices, getBlogs, getTestimonials, getLeads, getBookings, getContacts } from "@/lib/api";

export default function AdminDashboard() {
  const [stats, setStats] = useState({ projects:0, services:0, blogs:0, testimonials:0, leads:0, contacts:0, bookings:0 });
  const [recentLeads, setRecentLeads] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getProjects(), getServices(), getBlogs(), getTestimonials(), getLeads(), getContacts(), getBookings()]).then(([p,s,b,t,l,c,book]) => {
      setStats({ projects:p.length, services:s.length, blogs:b.length, testimonials:t.length, leads:l.length, contacts:c.length, bookings:book.length });
      setRecentLeads(l.slice(-5).reverse());
    }).catch(console.error).finally(() => setLoading(false));
  }, []);

  const cards = [
    { label:"Projects", value:stats.projects, icon:FolderKanban, href:"/projects", color:"blue" },
    { label:"Services", value:stats.services, icon:Code2, href:"/services", color:"purple" },
    { label:"Blog Posts", value:stats.blogs, icon:FileText, href:"/blogs", color:"green" },
    { label:"Testimonials", value:stats.testimonials, icon:Star, href:"/testimonials", color:"yellow" },
    { label:"Leads", value:stats.leads, icon:Users, href:"/leads", color:"pink" },
    { label:"Messages", value:stats.contacts, icon:MessageSquare, href:"/contacts", color:"indigo" },
    { label:"Bookings", value:stats.bookings, icon:CalendarCheck, href:"/bookings", color:"orange" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between"><h1 className="text-2xl font-bold text-white">Dashboard</h1><span className="text-gray-500 text-sm">{new Date().toLocaleDateString('en-US', { weekday:'long', year:'numeric', month:'long', day:'numeric' })}</span></div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {cards.map((c) => {
          const Icon = c.icon;
          return (<Link key={c.href} href={c.href} className="glass-card rounded-xl p-4 hover:-translate-y-0.5 transition-all">
            <div className="flex items-center justify-between mb-3"><span className={`w-9 h-9 rounded-lg bg-${c.color}-500/10 flex items-center justify-center`}><Icon size={18} className={`text-${c.color}-400`} /></span><span className="text-2xl font-bold text-white">{c.value}</span></div>
            <p className="text-gray-400 text-sm">{c.label}</p>
          </Link>);
        })}
      </div>
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="glass-card rounded-xl p-5">
          <div className="flex items-center justify-between mb-4"><h2 className="text-white font-semibold">Recent Leads</h2><Link href="/leads" className="text-blue-400 text-sm hover:underline">View all</Link></div>
          {loading ? <p className="text-gray-500 text-sm">Loading...</p> : recentLeads.length === 0 ? <p className="text-gray-500 text-sm">No leads yet.</p> : (
            <div className="space-y-3">
              {recentLeads.map((l,i) => (
                <div key={l._id || i} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                  <div><p className="text-white text-sm font-medium">{l.name}</p><p className="text-gray-500 text-xs">{l.email} {l.company && `· ${l.company}`}</p></div>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-yellow-500/10 text-yellow-400 capitalize">{l.status || 'new'}</span>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="glass-card rounded-xl p-5">
          <div className="flex items-center justify-between mb-4"><h2 className="text-white font-semibold">Quick Actions</h2></div>
          <div className="grid grid-cols-2 gap-3">
            <Link href="/projects/new" className="p-3 rounded-lg bg-blue-500/10 text-blue-400 text-sm hover:bg-blue-500/20 transition-all text-center">+ New Project</Link>
            <Link href="/blogs/new" className="p-3 rounded-lg bg-purple-500/10 text-purple-400 text-sm hover:bg-purple-500/20 transition-all text-center">+ New Blog</Link>
            <Link href="/services/new" className="p-3 rounded-lg bg-green-500/10 text-green-400 text-sm hover:bg-green-500/20 transition-all text-center">+ New Service</Link>
            <Link href="/team/new" className="p-3 rounded-lg bg-pink-500/10 text-pink-400 text-sm hover:bg-pink-500/20 transition-all text-center">+ Team Member</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
