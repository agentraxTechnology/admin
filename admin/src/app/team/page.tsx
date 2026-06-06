"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Plus, Edit2, Trash2 } from "lucide-react";
import { getTeam, deleteTeamMember } from "@/lib/api";

export default function AdminTeam() {
  const [members, setMembers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const load = () => {
    setLoading(true);
    getTeam().then(setMembers).catch(console.error).finally(() => setLoading(false));
  };
  useEffect(() => { load(); }, []);
  const handleDelete = async (id: string) => {
    if (confirm("Delete?")) { await deleteTeamMember(id); load(); }
  };
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Team Members</h1>
        <Link href="/team/new" className="px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-semibold flex items-center gap-2">
          <Plus size={16} />New Member
        </Link>
      </div>
      <div className="glass-card rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/5 text-gray-500 text-xs uppercase tracking-wider">
              <th className="text-left p-4 font-medium">Name</th>
              <th className="text-left p-4 font-medium hidden md:table-cell">Role</th>
              <th className="text-left p-4 font-medium hidden sm:table-cell">Order</th>
              <th className="text-right p-4 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={4} className="p-8 text-center text-gray-500">Loading...</td></tr>
            ) : members.length === 0 ? (
              <tr><td colSpan={4} className="p-8 text-center text-gray-500">No team members yet.</td></tr>
            ) : members.map((m: any) => (
              <tr key={m._id} className="border-b border-white/5 hover:bg-white/5">
                <td className="p-4">
                  <p className="text-white font-medium">{m.name}</p>
                  <p className="text-gray-500 text-xs">{m.email || ''}</p>
                </td>
                <td className="p-4 text-gray-400 text-xs hidden md:table-cell">{m.role || '-'}</td>
                <td className="p-4 text-gray-400 text-xs hidden sm:table-cell">{m.order ?? '-'}</td>
                <td className="p-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Link href={`/team/${m._id}`} className="p-1.5 rounded-lg hover:bg-white/10 text-gray-400 hover:text-blue-400">
                      <Edit2 size={14} />
                    </Link>
                    <button onClick={() => handleDelete(m._id)} className="p-1.5 rounded-lg hover:bg-white/10 text-gray-400 hover:text-red-400">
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
