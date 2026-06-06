"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Plus, Edit2, Trash2, ExternalLink } from "lucide-react";
import { getProjects, deleteProject } from "@/lib/api";

export default function AdminProjects() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const load = () => { setLoading(true); getProjects().then(setProjects).catch(console.error).finally(() => setLoading(false)); };
  useEffect(() => { load(); }, []);
  const handleDelete = async (id: string) => { if (confirm("Delete this project?")) { await deleteProject(id); load(); } };
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between"><h1 className="text-2xl font-bold text-white">Projects</h1><Link href="/projects/new" className="px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-semibold flex items-center gap-2"><Plus size={16} />New Project</Link></div>
      <div className="glass-card rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead><tr className="border-b border-white/5 text-gray-500 text-xs uppercase tracking-wider"><th className="text-left p-4 font-medium">Title</th><th className="text-left p-4 font-medium hidden md:table-cell">Category</th><th className="text-left p-4 font-medium hidden sm:table-cell">Status</th><th className="text-right p-4 font-medium">Actions</th></tr></thead>
          <tbody>{loading ? <tr><td colSpan={4} className="p-8 text-center text-gray-500">Loading...</td></tr> : projects.length === 0 ? <tr><td colSpan={4} className="p-8 text-center text-gray-500">No projects yet.</td></tr> : projects.map((p: any) => (<tr key={p._id} className="border-b border-white/5 hover:bg-white/5"><td className="p-4"><p className="text-white font-medium">{p.title}</p><p className="text-gray-500 text-xs mt-0.5">{p.excerpt?.slice(0,80)}</p></td><td className="p-4 text-gray-400 hidden md:table-cell">{p.category}</td><td className="p-4 hidden sm:table-cell"><span className={`text-xs px-2 py-0.5 rounded-full ${p.featured ? 'bg-green-500/10 text-green-400' : 'bg-gray-500/10 text-gray-400'}`}>{p.featured ? 'Featured' : 'Standard'}</span></td><td className="p-4 text-right"><div className="flex items-center justify-end gap-2"><Link href={`/projects/${p._id}`} className="p-1.5 rounded-lg hover:bg-white/10 text-gray-400 hover:text-blue-400"><Edit2 size={14} /></Link><a href={`/#projects`} target="_blank" className="p-1.5 rounded-lg hover:bg-white/10 text-gray-400 hover:text-green-400"><ExternalLink size={14} /></a><button onClick={() => handleDelete(p._id)} className="p-1.5 rounded-lg hover:bg-white/10 text-gray-400 hover:text-red-400"><Trash2 size={14} /></button></div></td></tr>))}</tbody>
        </table>
      </div>
    </div>
  );
}
