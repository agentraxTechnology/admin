import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts } from "@/lib/data";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";

interface Props { params: Promise<{ slug: string }>; }
export async function generateStaticParams() { return blogPosts.map((post) => ({ slug: post.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params).slug;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt, openGraph: { title: post.title, description: post.excerpt, type: "article", publishedTime: post.date, authors: [post.author] } };
}

export default async function BlogPostPage({ params }: Props) {
  const slug = (await params).slug;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();
  return (
    <div className="pt-24 pb-16 bg-[#050816] min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/blog" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8 text-sm"><ArrowLeft size={16} />Back to Blog</Link>
        <article>
          <span className="text-blue-400 text-sm font-medium">{post.category}</span>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mt-2 mb-4">{post.title}</h1>
          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-8 pb-8 border-b border-white/5">
            <span className="flex items-center gap-1.5"><User size={14} />{post.author}</span>
            <span className="flex items-center gap-1.5"><Calendar size={14} />{post.date}</span>
            <span className="flex items-center gap-1.5"><Clock size={14} />{post.readTime}</span>
          </div>
          <div className="text-gray-300 leading-relaxed space-y-4">
            <p>{post.excerpt}</p>
            <p>This is a sample blog post content. In a production environment, this would contain the full article content with rich formatting, code snippets, images, and more.</p>
            <p>Stay tuned for more in-depth articles and tutorials from the Agentrax team. We are committed to sharing our expertise and helping businesses navigate the digital landscape.</p>
          </div>
        </article>
        <div className="mt-12 pt-8 border-t border-white/5">
          <Link href="#consultation" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all">Get a Free Consultation</Link>
        </div>
      </div>
    </div>
  );
}
