"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Plus, Edit2, Trash2, ArrowUp, ArrowDown } from "lucide-react";
import { getServices, deleteService, updateService } from "@/lib/api";

export default function AdminServices() {
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const load = () => {
    setLoading(true);
    getServices().then(s => setServices(s.sort((a: any, b: any) => (a.order || 0) - (b.order || 0)))).catch(console.error).finally(() => setLoading(false));
  };
  useEffect(() => { load(); }, []);
  const handleDelete = async (id: string) => {
    if (confirm("Delete?")) { await deleteService(id); load(); }
  };
  const handleMove = async (id: string, dir: number) => {
    const idx = services.findIndex(s => s._id === id);
    if ((dir === -1 && idx === 0) || (dir === 1 && idx === services.length - 1)) return;
    const arr = [...services];
    const [item] = arr.splice(idx, 1);
    arr.splice(idx + dir, 0, item);
    for (let i = 0; i < arr.length; i++) await updateService(arr[i]._id, { order: i });
    load();
  };
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Services</h1>
        <Link href="/services/new" className="px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-semibold flex items-center gap-2">
          <Plus size={16} />New Service
        </Link>
      </div>
      <div className="glass-card rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/5 text-gray-500 text-xs uppercase tracking-wider">
              <th className="text-left p-4 font-medium">Title</th>
              <th className="text-left p-4 font-medium hidden md:table-cell">Icon</th>
              <th className="text-center p-4 font-medium hidden sm:table-cell">Order</th>
              <th className="text-right p-4 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={4} className="p-8 text-center text-gray-500">Loading...</td></tr>
            ) : services.length === 0 ? (
              <tr><td colSpan={4} className="p-8 text-center text-gray-500">No services yet.</td></tr>
            ) : services.map((s: any) => (
              <tr key={s._id} className="border-b border-white/5 hover:bg-white/5">
                <td className="p-4">
                  <p className="text-white font-medium">{s.title}</p>
                  <p className="text-gray-500 text-xs mt-0.5">{s.excerpt?.slice(0, 80)}</p>
                </td>
                <td className="p-4 text-gray-400 hidden md:table-cell">{s.icon || '-'}</td>
                <td className="p-4 text-center hidden sm:table-cell">
                  <div className="flex items-center justify-center gap-1">
                    <span className="text-gray-400 text-xs">{s.order ?? '-'}</span>
                    <div className="flex flex-col">
                      <button onClick={() => handleMove(s._id, -1)} className="text-gray-500 hover:text-white p-0.5"><ArrowUp size={12} /></button>
                      <button onClick={() => handleMove(s._id, 1)} className="text-gray-500 hover:text-white p-0.5"><ArrowDown size={12} /></button>
                    </div>
                  </div>
                </td>
                <td className="p-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Link href={`/services/${s._id}`} className="p-1.5 rounded-lg hover:bg-white/10 text-gray-400 hover:text-blue-400"><Edit2 size={14} /></Link>
                    <button onClick={() => handleDelete(s._id)} className="p-1.5 rounded-lg hover:bg-white/10 text-gray-400 hover:text-red-400"><Trash2 size={14} /></button>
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
