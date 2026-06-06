"use client";
import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { getProjects, createProject, updateProject } from "@/lib/api";

export default function ProjectForm() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  const isEdit = id !== "new";
  const [form, setForm] = useState({ title: "", category: "", excerpt: "", content: "", image: "", tags: "", liveUrl: "", githubUrl: "", featured: false });
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEdit);

  useEffect(() => { if (isEdit) { getProjects().then(all => { const p = all.find((x:any)=>x._id===id); if(p) setForm({...p, tags: p.tags?.join?.(', ') || ''}); }).finally(() => setFetching(false)); } }, [isEdit, id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setLoading(true);
    const data = { ...form, tags: form.tags.split(',').map(t=>t.trim()).filter(Boolean) };
    try { isEdit ? await updateProject(id, data) : await createProject(data); router.push('/projects'); } catch(err) { alert('Error saving project'); } finally { setLoading(false); }
  };
  const update = (k: string, v: any) => setForm(f => ({...f, [k]: v}));

  if (fetching) return <div className="text-center text-gray-500 py-12">Loading...</div>;
  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <h1 className="text-2xl font-bold text-white">{isEdit ? 'Edit' : 'New'} Project</h1>
      <form onSubmit={handleSubmit} className="glass-card rounded-xl p-6 space-y-4">
        {['title','category','excerpt','content','image','liveUrl','githubUrl','tags'].map(f => (
          <div key={f}><label className="block text-gray-400 text-xs font-medium mb-1 capitalize">{f.replace(/([A-Z])/g,' $1')}</label>
            {f === 'content' ? <textarea rows={4} value={(form as any)[f]} onChange={e => update(f, e.target.value)} className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50" /> :
            <input type={f === 'image' ? 'url' : 'text'} value={(form as any)[f]} onChange={e => update(f, e.target.value)} className="w-full h-11 rounded-lg border border-white/10 bg-white/5 px-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50" />}
          </div>
        ))}
        <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={form.featured} onChange={e => update('featured', e.target.checked)} className="rounded border-white/10" /><span className="text-gray-400 text-sm">Featured</span></label>
        <div className="flex gap-3 pt-2"><button type="submit" disabled={loading} className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-semibold disabled:opacity-50">{loading ? 'Saving...' : 'Save'}</button><button type="button" onClick={() => router.back()} className="px-6 py-2.5 rounded-lg border border-white/10 text-gray-400 text-sm hover:text-white">Cancel</button></div>
      </form>
    </div>
  );
}
