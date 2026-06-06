"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Plus, Edit2, Trash2, Star } from "lucide-react";
import { getTestimonials, deleteTestimonial } from "@/lib/api";

export default function AdminTestimonials() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const load = () => {
    setLoading(true);
    getTestimonials().then(setItems).catch(console.error).finally(() => setLoading(false));
  };
  useEffect(() => { load(); }, []);
  const handleDelete = async (id: string) => {
    if (confirm("Delete?")) { await deleteTestimonial(id); load(); }
  };
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Testimonials</h1>
        <Link href="/testimonials/new" className="px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-semibold flex items-center gap-2">
          <Plus size={16} />New Testimonial
        </Link>
      </div>
      <div className="glass-card rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/5 text-gray-500 text-xs uppercase tracking-wider">
              <th className="text-left p-4 font-medium">Client</th>
              <th className="text-left p-4 font-medium hidden md:table-cell">Company</th>
              <th className="text-center p-4 font-medium hidden sm:table-cell">Rating</th>
              <th className="text-right p-4 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={4} className="p-8 text-center text-gray-500">Loading...</td></tr>
            ) : items.length === 0 ? (
              <tr><td colSpan={4} className="p-8 text-center text-gray-500">No testimonials yet.</td></tr>
            ) : items.map((t: any) => (
              <tr key={t._id} className="border-b border-white/5 hover:bg-white/5">
                <td className="p-4">
                  <p className="text-white font-medium">{t.name}</p>
                  <p className="text-gray-500 text-xs mt-0.5">{t.role || ''}</p>
                </td>
                <td className="p-4 text-gray-400 hidden md:table-cell">{t.company || '-'}</td>
                <td className="p-4 text-center hidden sm:table-cell">
                  <div className="flex items-center justify-center gap-0.5">
                    {Array.from({ length: t.rating || 5 }).map((_, i) => (
                      <Star key={i} size={12} className="fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </td>
                <td className="p-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Link href={`/testimonials/${t._id}`} className="p-1.5 rounded-lg hover:bg-white/10 text-gray-400 hover:text-blue-400">
                      <Edit2 size={14} />
                    </Link>
                    <button onClick={() => handleDelete(t._id)} className="p-1.5 rounded-lg hover:bg-white/10 text-gray-400 hover:text-red-400">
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
