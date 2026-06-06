"use client";
import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { getServices, createService, updateService } from "@/lib/api";

export default function ServiceForm() {
  const router = useRouter(); const params = useParams(); const id = params.id as string;
  const isEdit = id !== "new";
  const [form, setForm] = useState({ title: "", excerpt: "", content: "", icon: "", image: "", order: 0, features: "" });
  const [loading, setLoading] = useState(false); const [fetching, setFetching] = useState(isEdit);
  useEffect(() => { if (isEdit) { getServices().then(all => { const p = all.find((x:any)=>x._id===id); if(p) setForm({...p, features: p.features?.join?.('\n') || ''}); }).finally(() => setFetching(false)); } }, [isEdit, id]);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setLoading(true);
    const data = { ...form, features: form.features.split('\n').map(s=>s.trim()).filter(Boolean), order: Number(form.order) };
    try { isEdit ? await updateService(id, data) : await createService(data); router.push('/services'); } catch(err) { alert('Error'); } finally { setLoading(false); }
  };
  const update = (k: string, v: any) => setForm(f => ({...f, [k]: v}));
  if (fetching) return <div className="text-center text-gray-500 py-12">Loading...</div>;
  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <h1 className="text-2xl font-bold text-white">{isEdit ? 'Edit' : 'New'} Service</h1>
      <form onSubmit={handleSubmit} className="glass-card rounded-xl p-6 space-y-4">
        {['title','excerpt','content','icon','image'].map(f => (
          <div key={f}><label className="block text-gray-400 text-xs font-medium mb-1 capitalize">{f}</label>
            {f === 'content' ? <textarea rows={4} value={(form as any)[f]} onChange={e => update(f, e.target.value)} className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50" /> :
            <input type={f === 'image' ? 'url' : 'text'} value={(form as any)[f]} onChange={e => update(f, e.target.value)} className="w-full h-11 rounded-lg border border-white/10 bg-white/5 px-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50" />}
          </div>
        ))}
        <div><label className="block text-gray-400 text-xs font-medium mb-1">Order</label><input type="number" value={form.order} onChange={e => update('order', e.target.value)} className="w-full h-11 rounded-lg border border-white/10 bg-white/5 px-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50" /></div>
        <div><label className="block text-gray-400 text-xs font-medium mb-1">Features (one per line)</label><textarea rows={4} value={form.features} onChange={e => update('features', e.target.value)} className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50" /></div>
        <div className="flex gap-3 pt-2"><button type="submit" disabled={loading} className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-semibold disabled:opacity-50">{loading ? 'Saving...' : 'Save'}</button><button type="button" onClick={() => router.back()} className="px-6 py-2.5 rounded-lg border border-white/10 text-gray-400 text-sm hover:text-white">Cancel</button></div>
      </form>
    </div>
  );
}
