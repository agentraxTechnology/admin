"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Plus, Edit2, Trash2, ExternalLink } from "lucide-react";
import { getBlogs, deleteBlog } from "@/lib/api";

export default function AdminBlogs() {
  const [blogs, setBlogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const load = () => {
    setLoading(true);
    getBlogs().then(setBlogs).catch(console.error).finally(() => setLoading(false));
  };
  useEffect(() => { load(); }, []);
  const handleDelete = async (id: string) => {
    if (confirm("Delete this blog post?")) {
      await deleteBlog(id);
      load();
    }
  };
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Blog Posts</h1>
        <Link href="/blogs/new" className="px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-semibold flex items-center gap-2">
          <Plus size={16} />New Blog
        </Link>
      </div>
      <div className="glass-card rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/5 text-gray-500 text-xs uppercase tracking-wider">
              <th className="text-left p-4 font-medium">Title</th>
              <th className="text-left p-4 font-medium hidden md:table-cell">Category</th>
              <th className="text-left p-4 font-medium hidden sm:table-cell">Author</th>
              <th className="text-right p-4 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={4} className="p-8 text-center text-gray-500">Loading...</td></tr>
            ) : blogs.length === 0 ? (
              <tr><td colSpan={4} className="p-8 text-center text-gray-500">No blogs yet.</td></tr>
            ) : blogs.map((b: any) => (
              <tr key={b._id} className="border-b border-white/5 hover:bg-white/5">
                <td className="p-4">
                  <p className="text-white font-medium">{b.title}</p>
                  <p className="text-gray-500 text-xs mt-0.5">{b.excerpt?.slice(0, 80)}</p>
                </td>
                <td className="p-4 text-gray-400 hidden md:table-cell">{b.category}</td>
                <td className="p-4 text-gray-400 hidden sm:table-cell">{b.author || '-'}</td>
                <td className="p-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Link href={`/blogs/${b._id}`} className="p-1.5 rounded-lg hover:bg-white/10 text-gray-400 hover:text-blue-400">
                      <Edit2 size={14} />
                    </Link>
                    <button onClick={() => handleDelete(b._id)} className="p-1.5 rounded-lg hover:bg-white/10 text-gray-400 hover:text-red-400">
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
