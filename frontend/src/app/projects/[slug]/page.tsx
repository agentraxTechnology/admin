import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, ExternalLink, Calendar, Layers } from "lucide-react";
import { getProject } from "@/lib/api";

interface Props { params: Promise<{ slug: string }>; }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    const slug = (await params).slug;
    const project = await getProject(slug);
    return { title: project.title, description: project.description || project.overview?.slice(0, 160) };
  } catch { return {}; }
}

export default async function ProjectDetailPage({ params }: Props) {
  const slug = (await params).slug;
  let project: any;
  try { project = await getProject(slug); } catch { notFound(); }
  if (!project) notFound();

  return (
    <div className="pt-24 pb-16 bg-[#050816] min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/#portfolio" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8 text-sm"><ArrowLeft size={16} />Back to Portfolio</Link>

        {/* Hero Image */}
        {project.featuredImage && (
          <div className="relative h-72 md:h-96 rounded-2xl overflow-hidden mb-10">
            <img src={project.featuredImage} alt={project.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-[#050816]/10 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <span className="px-3 py-1.5 rounded-full bg-blue-500/90 text-white text-xs font-medium backdrop-blur-sm">{project.category}</span>
            </div>
          </div>
        )}

        {/* Title & Meta */}
        <div className="mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">{project.title}</h1>
          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-6">
            {project.clientName && <span className="flex items-center gap-1.5"><Layers size={14} />{project.clientName}</span>}
            {project.completionDate && <span className="flex items-center gap-1.5"><Calendar size={14} />{new Date(project.completionDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}</span>}
          </div>
          <div className="flex flex-wrap gap-2 mb-6">
            {(project.technologies || []).map((tech: string) => (
              <span key={tech} className="px-3 py-1.5 rounded-lg bg-white/5 text-gray-400 text-xs border border-white/5">{tech}</span>
            ))}
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2 space-y-8">
            {project.overview && (
              <div><h2 className="text-xl font-bold text-white mb-3">Overview</h2><p className="text-gray-300 leading-relaxed">{project.overview}</p></div>
            )}
            {project.problem && (
              <div><h2 className="text-xl font-bold text-white mb-3">Problem Solved</h2><p className="text-gray-300 leading-relaxed">{project.problem}</p></div>
            )}
            {project.solution && (
              <div><h2 className="text-xl font-bold text-white mb-3">Solution</h2><p className="text-gray-300 leading-relaxed">{project.solution}</p></div>
            )}
            {project.description && (
              <div><h2 className="text-xl font-bold text-white mb-3">About</h2><p className="text-gray-300 leading-relaxed">{project.description}</p></div>
            )}
          </div>
          <div className="space-y-6">
            {project.businessImpact && (
              <div className="glass-card rounded-xl p-5">
                <h3 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">Business Impact</h3>
                <p className="text-green-400 text-sm leading-relaxed">{project.businessImpact}</p>
              </div>
            )}
            {project.results && (
              <div className="glass-card rounded-xl p-5">
                <h3 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">Results</h3>
                <p className="text-gray-300 text-sm leading-relaxed">{project.results}</p>
              </div>
            )}
            {project.features && project.features.length > 0 && (
              <div className="glass-card rounded-xl p-5">
                <h3 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">Features</h3>
                <ul className="space-y-2">
                  {project.features.map((f: string) => (
                    <li key={f} className="flex items-start gap-2 text-gray-400 text-sm"><CheckCircle2 size={14} className="text-blue-400 mt-0.5 shrink-0" />{f}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Gallery */}
        {project.galleryImages && project.galleryImages.length > 0 && (
          <div className="mb-12">
            <h2 className="text-xl font-bold text-white mb-6">Gallery</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {project.galleryImages.map((img: string, i: number) => (
                <div key={i} className="rounded-xl overflow-hidden h-48">
                  <img src={img} alt={`${project.title} screenshot ${i + 1}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CTA */}
        <div className="glass-card rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-bold text-white mb-3">Interested in a Similar Solution?</h2>
          <p className="text-gray-400 mb-6">Let's discuss how we can build something extraordinary for your business.</p>
          <a href="/#consultation" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all">Get a Free Consultation <ExternalLink size={16} /></a>
        </div>
      </div>
    </div>
  );
}
