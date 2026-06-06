"use client";
import { useState, useEffect } from "react";
import { Trash2, Mail, Phone, Building2 } from "lucide-react";
import { getLeads, deleteLead, updateLead } from "@/lib/api";

const statuses = ['new', 'contacted', 'qualified', 'proposal', 'converted', 'lost'];

export default function AdminLeads() {
  const [leads, setLeads] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const load = () => {
    setLoading(true);
    getLeads().then(setLeads).catch(console.error).finally(() => setLoading(false));
  };
  useEffect(() => { load(); }, []);
  const handleDelete = async (id: string) => {
    if (confirm("Delete?")) { await deleteLead(id); load(); }
  };
  const handleStatus = async (id: string, status: string) => {
    await updateLead(id, { status });
    load();
  };
  const filtered = filter === "all" ? leads : leads.filter(l => l.status === filter);
  const counts: Record<string, number> = { all: leads.length };
  statuses.forEach(s => { counts[s] = leads.filter(l => l.status === s).length; });
  const statusColor = (s: string) => {
    const colors: Record<string, string> = { new: 'yellow', contacted: 'blue', qualified: 'purple', proposal: 'orange', converted: 'green', lost: 'red' };
    return colors[s] || 'gray';
  };
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Leads (CRM)</h1>
        <span className="text-gray-500 text-sm">{leads.length} total</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {['all', ...statuses].map(s => (
          <button key={s} onClick={() => setFilter(s)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all capitalize ${filter === s ? 'bg-blue-500/20 text-blue-400' : 'bg-white/5 text-gray-400 hover:text-white'}`}>
            {s} ({counts[s]})
          </button>
        ))}
      </div>
      <div className="glass-card rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/5 text-gray-500 text-xs uppercase tracking-wider">
              <th className="text-left p-4 font-medium">Name</th>
              <th className="text-left p-4 font-medium hidden md:table-cell">Contact</th>
              <th className="text-left p-4 font-medium hidden lg:table-cell">Company</th>
              <th className="text-left p-4 font-medium hidden sm:table-cell">Status</th>
              <th className="text-right p-4 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={5} className="p-8 text-center text-gray-500">Loading...</td></tr>
            ) : filtered.length === 0 ? (
              <tr><td colSpan={5} className="p-8 text-center text-gray-500">No leads.</td></tr>
            ) : filtered.map((l: any) => (
              <tr key={l._id} className="border-b border-white/5 hover:bg-white/5">
                <td className="p-4">
                  <p className="text-white font-medium">{l.name}</p>
                  <p className="text-gray-500 text-xs mt-0.5 capitalize">{l.service || 'General'}</p>
                </td>
                <td className="p-4 hidden md:table-cell">
                  <div className="text-gray-400 text-xs space-y-0.5">
                    <span className="flex items-center gap-1"><Mail size={10} />{l.email}</span>
                    {l.phone && <span className="flex items-center gap-1"><Phone size={10} />{l.phone}</span>}
                  </div>
                </td>
                <td className="p-4 text-gray-400 text-xs hidden lg:table-cell">{l.company || '-'}</td>
                <td className="p-4 hidden sm:table-cell">
                  <select value={l.status} onChange={e => handleStatus(l._id, e.target.value)}
                    className={`text-xs px-2 py-0.5 rounded-full border-0 cursor-pointer bg-${statusColor(l.status)}-500/10 text-${statusColor(l.status)}-400`}>
                    {statuses.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
                <td className="p-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button onClick={() => handleDelete(l._id)} className="p-1.5 rounded-lg hover:bg-white/10 text-gray-400 hover:text-red-400">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
