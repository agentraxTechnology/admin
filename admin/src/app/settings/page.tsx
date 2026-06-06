"use client";
import { useState, useEffect } from "react";
import { getSettings, updateSettings } from "@/lib/api";
import { Save } from "lucide-react";

export default function AdminSettings() {
  const [form, setForm] = useState({ siteName: "", siteDescription: "", supportEmail: "", phone: "", address: "", socialLinks: { twitter: "", linkedin: "", github: "" }, workingHours: "" });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    getSettings().then((s: any) => {
      if (s) setForm(prev => ({ ...prev, ...s }));
    }).catch(console.error).finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setSaving(true); setMsg("");
    try { await updateSettings(form); setMsg("Settings saved!"); } catch(err) { setMsg("Error saving"); } finally { setSaving(false); }
  };
  const update = (k: string, v: any) => setForm(f => ({...f, [k]: v}));
  const updateSocial = (k: string, v: string) => setForm(f => ({...f, socialLinks: { ...f.socialLinks, [k]: v }}));

  if (loading) return <div className="text-center text-gray-500 py-12">Loading...</div>;
  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <h1 className="text-2xl font-bold text-white">Settings</h1>
      <form onSubmit={handleSubmit} className="glass-card rounded-xl p-6 space-y-4">
        {['siteName','siteDescription','supportEmail','phone','address','workingHours'].map(f => (
          <div key={f}><label className="block text-gray-400 text-xs font-medium mb-1 capitalize">{f.replace(/([A-Z])/g,' $1')}</label>
            {f === 'siteDescription' ? <textarea rows={3} value={(form as any)[f]} onChange={e => update(f, e.target.value)} className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50" /> :
            <input type={f === 'supportEmail' ? 'email' : 'text'} value={(form as any)[f]} onChange={e => update(f, e.target.value)} className="w-full h-11 rounded-lg border border-white/10 bg-white/5 px-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50" />}
          </div>
        ))}
        <div><label className="block text-gray-400 text-xs font-medium mb-1">Social Links</label><div className="space-y-2">{['twitter','linkedin','github'].map(s => (<input key={s} placeholder={s} value={(form.socialLinks as any)[s]} onChange={e => updateSocial(s, e.target.value)} className="w-full h-11 rounded-lg border border-white/10 bg-white/5 px-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50" />))}</div></div>
        <div className="flex items-center gap-3 pt-2"><button type="submit" disabled={saving} className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-semibold disabled:opacity-50 flex items-center gap-2"><Save size={16} />{saving ? 'Saving...' : 'Save Settings'}</button>{msg && <span className={`text-sm ${msg.includes('Error') ? 'text-red-400' : 'text-green-400'}`}>{msg}</span>}</div>
      </form>
    </div>
  );
}
