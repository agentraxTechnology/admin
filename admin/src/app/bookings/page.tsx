"use client";
import { useState, useEffect } from "react";
import { Trash2, Calendar, Clock, ChevronDown, ChevronUp, Mail, Phone, Building2, Tags, Wallet, MessageSquare } from "lucide-react";
import { getBookings, deleteBooking, updateBooking } from "@/lib/api";

export default function AdminBookings() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<string | null>(null);
  const load = () => {
    setLoading(true);
    getBookings().then(setBookings).catch(console.error).finally(() => setLoading(false));
  };
  useEffect(() => { load(); }, []);
  const handleDelete = async (id: string) => {
    if (confirm("Delete?")) { await deleteBooking(id); load(); }
  };
  const handleConfirm = async (id: string) => {
    await updateBooking(id, { status: 'confirmed' });
    load();
  };
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Bookings</h1>
        <span className="text-gray-500 text-sm">{bookings.length} total</span>
      </div>
      <div className="space-y-3">
        {loading ? (
          <div className="text-center text-gray-500 py-12">Loading...</div>
        ) : bookings.length === 0 ? (
          <div className="text-center text-gray-500 py-12">No bookings yet.</div>
        ) : bookings.map((b: any) => (
          <div key={b._id} className="glass-card rounded-xl overflow-hidden">
            <div className="p-4 cursor-pointer" onClick={() => setExpanded(expanded === b._id ? null : b._id)}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-600/20 flex items-center justify-center text-white font-bold">
                    {b.name?.charAt(0) || '?'}
                  </div>
                  <div>
                    <p className="text-white font-medium">{b.name}</p>
                    <p className="text-gray-500 text-xs">{b.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${b.status === 'confirmed' ? 'bg-green-500/10 text-green-400' : b.status === 'cancelled' ? 'bg-red-500/10 text-red-400' : 'bg-yellow-500/10 text-yellow-400'}`}>
                    {b.status || 'pending'}
                  </span>
                  {expanded === b._id ? <ChevronUp size={16} className="text-gray-500" /> : <ChevronDown size={16} className="text-gray-500" />}
                </div>
              </div>
              <div className="flex flex-wrap gap-4 mt-3 text-xs text-gray-500">
                {b.projectType && <span className="flex items-center gap-1"><Tags size={12} />{b.projectType}</span>}
                {b.budget && <span className="flex items-center gap-1"><Wallet size={12} />{b.budget}</span>}
                {b.createdAt && <span className="flex items-center gap-1"><Calendar size={12} />{new Date(b.createdAt).toLocaleDateString()}</span>}
              </div>
            </div>
            {expanded === b._id && (
              <div className="border-t border-white/5 px-4 py-4 space-y-3">
                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="flex items-center gap-2 text-sm">
                    <Mail size={14} className="text-gray-500 shrink-0" />
                    <span className="text-gray-400">Email:</span>
                    <span className="text-white">{b.email}</span>
                  </div>
                  {b.phone && (
                    <div className="flex items-center gap-2 text-sm">
                      <Phone size={14} className="text-gray-500 shrink-0" />
                      <span className="text-gray-400">Phone:</span>
                      <span className="text-white">{b.phone}</span>
                    </div>
                  )}
                  {b.company && (
                    <div className="flex items-center gap-2 text-sm">
                      <Building2 size={14} className="text-gray-500 shrink-0" />
                      <span className="text-gray-400">Company:</span>
                      <span className="text-white">{b.company}</span>
                    </div>
                  )}
                  {b.projectType && (
                    <div className="flex items-center gap-2 text-sm">
                      <Tags size={14} className="text-gray-500 shrink-0" />
                      <span className="text-gray-400">Project Type:</span>
                      <span className="text-white">{b.projectType}</span>
                    </div>
                  )}
                  {b.budget && (
                    <div className="flex items-center gap-2 text-sm">
                      <Wallet size={14} className="text-gray-500 shrink-0" />
                      <span className="text-gray-400">Budget:</span>
                      <span className="text-white">{b.budget}</span>
                    </div>
                  )}
                  {b.date && (
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar size={14} className="text-gray-500 shrink-0" />
                      <span className="text-gray-400">Preferred Date:</span>
                      <span className="text-white">{new Date(b.date).toLocaleDateString()}</span>
                    </div>
                  )}
                  {b.time && (
                    <div className="flex items-center gap-2 text-sm">
                      <Clock size={14} className="text-gray-500 shrink-0" />
                      <span className="text-gray-400">Preferred Time:</span>
                      <span className="text-white">{b.time}</span>
                    </div>
                  )}
                </div>
                {b.message && (
                  <div className="flex items-start gap-2 text-sm">
                    <MessageSquare size={14} className="text-gray-500 shrink-0 mt-0.5" />
                    <span className="text-gray-400">Message:</span>
                    <span className="text-white">{b.message}</span>
                  </div>
                )}
                <div className="text-xs text-gray-600">Submitted: {new Date(b.createdAt).toLocaleString()}</div>
                <div className="flex gap-2 pt-2">
                  {b.status === 'pending' && (
                    <button onClick={() => handleConfirm(b._id)} className="px-3 py-1.5 rounded-lg text-xs bg-green-500/10 text-green-400 hover:bg-green-500/20">
                      Confirm
                    </button>
                  )}
                  <button onClick={() => handleDelete(b._id)} className="px-3 py-1.5 rounded-lg text-xs bg-red-500/10 text-red-400 hover:bg-red-500/20">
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
