"use client";
import { useState, useEffect } from "react";
import { Globe, MessageCircle, Code, Box, Mail, Linkedin, Twitter, Github, Instagram } from "lucide-react";
import { getSettings } from "@/lib/api";

const footerLinks = {
  Services: ["Custom Software", "Web Development", "Mobile Apps", "SaaS Platforms", "AI Integration", "DevOps"],
  Company: ["About Us", "Portfolio", "Blog", "Careers", "Contact"],
  Support: ["Documentation", "FAQ", "Privacy Policy", "Terms of Service"],
};

const socialIcons: Record<string, any> = { linkedin: Linkedin, twitter: Twitter, github: Github, instagram: Instagram };

export default function Footer() {
  const [socialLinks, setSocialLinks] = useState<Record<string, string>>({});

  useEffect(() => {
    getSettings().then((s: any) => {
      if (s?.socialLinks) setSocialLinks(s.socialLinks);
    }).catch(() => {});
  }, []);

  return (
    <footer className="relative bg-[#050816] border-t border-white/5 pt-16 pb-8">
      <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <a href="/" className="flex items-center gap-3 mb-4">
              <img src="/logo.png" alt="Agentrax" className="h-11 w-11 rounded-xl object-cover" />
              <span className="text-white font-bold text-2xl">Agentrax</span>
            </a>
            <p className="text-gray-400 text-sm mb-6 max-w-xs">Intelligence That Delivers. We build world-class software solutions that help businesses scale and succeed.</p>
            <div className="flex gap-3 flex-wrap">
              {Object.entries(socialLinks).filter(([, url]) => url).map(([key, url]) => {
                const Icon = socialIcons[key] || Globe;
                return (
                  <a key={key} href={url} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-gray-400 hover:bg-blue-500/20 hover:text-blue-400 transition-all">
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>
          </div>
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white font-semibold mb-4 text-sm">{title}</h4>
              <ul className="space-y-3">{links.map((link) => (
                <li key={link}>
                  <a href={link === "About Us" ? "/" : link === "Portfolio" ? "/#portfolio" : link === "Blog" ? "/blog" : link === "Careers" ? "/careers" : link === "Contact" ? "/#contact" : link === "FAQ" ? "/#faq" : link === "Privacy Policy" ? "/privacy-policy" : link === "Terms of Service" ? "/terms" : link === "Documentation" ? "/blog" : "#"} className="text-gray-400 hover:text-blue-400 text-sm transition-colors">{link}</a>
                </li>
              ))}</ul>
            </div>
          ))}
        </div>
        <div className="border-t border-white/5 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">© {new Date().getFullYear()} Agentrax. All rights reserved.</p>
            <a href="mailto:agentrax.com@gmail.com" className="flex items-center gap-2 text-gray-400 hover:text-blue-400 text-sm transition-colors"><Mail size={14} />agentrax.com@gmail.com</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
