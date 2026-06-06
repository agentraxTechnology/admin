import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Briefcase, MapPin, Clock, DollarSign } from "lucide-react";

export const metadata: Metadata = {
  title: "Careers – Join Agentrax",
  description: "Join Agentrax and build the future of software, AI, and automation. We're hiring talented engineers, designers, and innovators.",
};

const positions = [
  { title: "Senior Full Stack Developer", type: "Full-time", location: "Remote", department: "Engineering", salary: "$120K - $180K", description: "Build scalable web applications using Next.js, React, Node.js, and cloud infrastructure." },
  { title: "AI/ML Engineer", type: "Full-time", location: "Remote", department: "AI", salary: "$140K - $200K", description: "Develop and deploy AI models for NLP, computer vision, and predictive analytics solutions." },
  { title: "UI/UX Designer", type: "Full-time", location: "Remote", department: "Design", salary: "$90K - $140K", description: "Create intuitive, beautiful interfaces for web and mobile applications." },
  { title: "DevOps Engineer", type: "Full-time", location: "Remote", department: "Infrastructure", salary: "$110K - $160K", description: "Manage CI/CD pipelines, cloud infrastructure, and container orchestration." },
  { title: "Project Manager", type: "Full-time", location: "Remote", department: "Management", salary: "$100K - $150K", description: "Lead cross-functional teams delivering complex software projects on time and budget." },
  { title: "Mobile App Developer", type: "Full-time", location: "Remote", department: "Engineering", salary: "$100K - $160K", description: "Build cross-platform mobile apps using React Native and Flutter." },
];

const perks = ["Competitive Salary & Equity", "Remote-First Culture", "Health & Dental Coverage", "Unlimited PTO", "Annual Learning Budget", "Home Office Setup", "Stock Options", "Team Retreats"];

export default function CareersPage() {
  return (
    <div className="pt-24 pb-16 bg-[#050816] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Join Our Team</h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">Help us build the future of intelligent software. We're looking for passionate people to solve challenging problems.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {positions.map((job) => (
            <div key={job.title} className="glass-card rounded-xl p-6 hover:-translate-y-1 transition-all duration-200">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs px-2 py-1 rounded-full bg-blue-500/10 text-blue-400">{job.department}</span>
                <span className="text-xs text-gray-500">{job.type}</span>
              </div>
              <h3 className="text-white font-semibold text-lg mb-2">{job.title}</h3>
              <p className="text-gray-400 text-sm mb-4">{job.description}</p>
              <div className="flex flex-wrap gap-3 text-xs text-gray-500 mb-4">
                <span className="flex items-center gap-1"><MapPin size={12} />{job.location}</span>
                <span className="flex items-center gap-1"><Clock size={12} />{job.type}</span>
                <span className="flex items-center gap-1"><DollarSign size={12} />{job.salary}</span>
              </div>
              <button className="w-full py-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all">Apply Now</button>
            </div>
          ))}
        </div>
        <div className="glass-card rounded-2xl p-8 md:p-12 text-center">
          <h2 className="text-2xl font-bold text-white mb-8">Why Work at Agentrax?</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {perks.map((perk) => (
              <div key={perk} className="flex items-center gap-3">
                <CheckCircle2 size={20} className="text-blue-400 shrink-0" />
                <span className="text-gray-300 text-sm">{perk}</span>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <p className="text-gray-400 text-sm mb-4">Don't see a role that fits? Send us your resume anyway.</p>
            <a href="mailto:careers@agentrax.com" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold hover:shadow-lg transition-all">Send Resume <ArrowRight size={16} /></a>
          </div>
        </div>
      </div>
    </div>
  );
}
