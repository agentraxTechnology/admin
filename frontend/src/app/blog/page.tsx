import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Blog – Insights & Resources",
  description: "Expert insights on software development, AI, mobile apps, SaaS, business automation, and DevOps from the Agentrax team.",
};

export default function BlogPage() {
  return (
    <div className="pt-24 pb-16 bg-[#050816] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Insights & Resources</h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">Expert insights on software development, AI, and digital transformation</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.map((post) => (
            <article key={post.slug} className="glass-card rounded-xl overflow-hidden group hover:-translate-y-1 transition-all duration-200">
              <div className="h-44 relative overflow-hidden">{(post as any).image ? <img src={(post as any).image} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" /> : <div className="h-full bg-gradient-to-br from-blue-500/10 to-purple-600/10 flex items-center justify-center"><span className="text-3xl font-bold text-white/10">{post.category}</span></div>}</div>
              <div className="p-5">
                <span className="text-blue-400 text-xs font-medium">{post.category}</span>
                <h2 className="text-white font-semibold text-lg mt-1 mb-2 group-hover:text-blue-400 transition-colors"><Link href={`/blog/${post.slug}`}>{post.title}</Link></h2>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{post.excerpt}</p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <div className="flex items-center gap-3"><span>{post.date}</span><span>{post.readTime}</span></div>
                  <Link href={`/blog/${post.slug}`} className="text-blue-400 hover:text-blue-300 transition-colors">Read more →</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
