"use client";
import { useState, useEffect } from "react";
import { Trash2, Upload, ExternalLink } from "lucide-react";
import { getMedia, deleteMedia, uploadMedia } from "@/lib/api";

export default function AdminMedia() {
  const [media, setMedia] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const load = () => { setLoading(true); getMedia().then(setMedia).catch(console.error).finally(() => setLoading(false)); };
  useEffect(() => { load(); }, []);
  const handleDelete = async (id: string) => { if (confirm("Delete?")) { await deleteMedia(id); load(); }};
  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]; if (!file) return;
    setUploading(true);
    try { await uploadMedia(file); load(); } catch(err) { alert('Upload failed'); } finally { setUploading(false); }
  };
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between"><h1 className="text-2xl font-bold text-white">Media Library</h1><label className="px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-semibold flex items-center gap-2 cursor-pointer hover:shadow-lg hover:shadow-blue-500/25 transition-all"><Upload size={16} />{uploading ? 'Uploading...' : 'Upload'}<input type="file" accept="image/*" onChange={handleUpload} className="hidden" disabled={uploading} /></label></div>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {loading ? <p className="text-gray-500 text-sm col-span-full">Loading...</p> : media.length === 0 ? <p className="text-gray-500 text-sm col-span-full">No media uploaded yet.</p> : media.map((m: any) => (
          <div key={m._id} className="glass-card rounded-xl overflow-hidden group relative aspect-square">
            <img src={m.url} alt={m.filename || ''} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
              <a href={m.url} target="_blank" className="p-1.5 rounded-lg bg-white/10 text-white hover:bg-white/20"><ExternalLink size={14} /></a>
              <button onClick={() => handleDelete(m._id)} className="p-1.5 rounded-lg bg-white/10 text-red-400 hover:bg-red-500/20"><Trash2 size={14} /></button>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/80 to-transparent"><p className="text-white text-xs truncate">{m.filename || 'image'}</p></div>
          </div>
        ))}
      </div>
    </div>
  );
}
