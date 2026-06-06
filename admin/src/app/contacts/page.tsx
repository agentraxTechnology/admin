"use client";
import { useState, useEffect } from "react";
import { Trash2, ChevronDown, ChevronUp, Mail, Phone, MessageSquare } from "lucide-react";
import { getContacts, deleteContact } from "@/lib/api";

export default function AdminContacts() {
  const [contacts, setContacts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<string | null>(null);
  const load = () => {
    setLoading(true);
    getContacts().then(setContacts).catch(console.error).finally(() => setLoading(false));
  };
  useEffect(() => { load(); }, []);
  const handleDelete = async (id: string) => {
    if (confirm("Delete?")) { await deleteContact(id); load(); }
  };
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Contact Messages</h1>
        <span className="text-gray-500 text-sm">{contacts.length} messages</span>
      </div>
      <div className="space-y-3">
        {loading ? (
          <div className="text-center text-gray-500 py-12">Loading...</div>
        ) : contacts.length === 0 ? (
          <div className="text-center text-gray-500 py-12">No messages yet.</div>
        ) : contacts.map((c: any) => (
          <div key={c._id} className="glass-card rounded-xl overflow-hidden">
            <div className="p-4 cursor-pointer" onClick={() => setExpanded(expanded === c._id ? null : c._id)}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-600/20 flex items-center justify-center text-white font-bold">
                    {c.name?.charAt(0) || '?'}
                  </div>
                  <div>
                    <p className="text-white font-medium">{c.name}</p>
                    <p className="text-gray-500 text-xs">{c.subject || 'No subject'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-gray-500 text-xs">{c.createdAt ? new Date(c.createdAt).toLocaleDateString() : ''}</span>
                  {expanded === c._id ? <ChevronUp size={16} className="text-gray-500" /> : <ChevronDown size={16} className="text-gray-500" />}
                </div>
              </div>
            </div>
            {expanded === c._id && (
              <div className="border-t border-white/5 px-4 py-4 space-y-3">
                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="flex items-center gap-2 text-sm">
                    <Mail size={14} className="text-gray-500 shrink-0" />
                    <span className="text-gray-400">Email:</span>
                    <span className="text-white">{c.email}</span>
                  </div>
                  {c.phone && (
                    <div className="flex items-center gap-2 text-sm">
                      <Phone size={14} className="text-gray-500 shrink-0" />
                      <span className="text-gray-400">Phone:</span>
                      <span className="text-white">{c.phone}</span>
                    </div>
                  )}
                  {c.subject && (
                    <div className="flex items-center gap-2 text-sm sm:col-span-2">
                      <MessageSquare size={14} className="text-gray-500 shrink-0" />
                      <span className="text-gray-400">Subject:</span>
                      <span className="text-white">{c.subject}</span>
                    </div>
                  )}
                </div>
                {c.message && (
                  <div className="bg-white/5 rounded-lg p-3">
                    <p className="text-white text-sm whitespace-pre-wrap">{c.message}</p>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-600">Submitted: {new Date(c.createdAt).toLocaleString()}</span>
                  <button onClick={() => handleDelete(c._id)} className="px-3 py-1.5 rounded-lg text-xs bg-red-500/10 text-red-400 hover:bg-red-500/20">
                    Delete
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
