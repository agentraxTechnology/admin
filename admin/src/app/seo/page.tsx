"use client";
import { useState, useEffect } from "react";
import { getSettings, updateSettings } from "@/lib/api";

export default function AdminSEO() {
  const [form, setForm] = useState({ metaTitle: "", metaDescription: "", ogImage: "", googleAnalyticsId: "", robotsTxt: "" });
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    setLoading(true);
    getSettings().then((s: any) => {
      if (s?.seo) setForm(s.seo);
    }).catch(console.error).finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setSaving(true); setMsg("");
    try { await updateSettings({ seo: form }); setMsg("Saved!"); } catch(err) { setMsg("Error saving"); } finally { setSaving(false); }
  };
  const update = (k: string, v: any) => setForm(f => ({...f, [k]: v}));

  if (loading) return <div className="text-center text-gray-500 py-12">Loading...</div>;
  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <div className="flex items-center justify-between"><h1 className="text-2xl font-bold text-white">SEO Settings</h1><span className="text-gray-500 text-sm">Manage meta & search</span></div>
      <form onSubmit={handleSubmit} className="glass-card rounded-xl p-6 space-y-4">
        {['metaTitle','metaDescription','ogImage','googleAnalyticsId','robotsTxt'].map(f => (
          <div key={f}><label className="block text-gray-400 text-xs font-medium mb-1 capitalize">{f.replace(/([A-Z])/g,' $1')}</label>
            {f === 'metaDescription' || f === 'robotsTxt' ? <textarea rows={f === 'robotsTxt' ? 4 : 3} value={(form as any)[f]} onChange={e => update(f, e.target.value)} className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50" /> :
            <input value={(form as any)[f]} onChange={e => update(f, e.target.value)} className="w-full h-11 rounded-lg border border-white/10 bg-white/5 px-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50" />}
          </div>
        ))}
        <div className="flex items-center gap-3 pt-2"><button type="submit" disabled={saving} className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-semibold disabled:opacity-50">{saving ? 'Saving...' : 'Save SEO Settings'}</button>{msg && <span className="text-sm text-green-400">{msg}</span>}</div>
      </form>
    </div>
  );
}
