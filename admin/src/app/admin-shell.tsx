"use client";
import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { LayoutDashboard, FolderKanban, Code2, FileText, MessageSquare, Star, Users, Phone, CalendarCheck, Settings, Image, Search, LogOut, Menu, UserCircle } from "lucide-react";

const navItems = [
  { label: "Dashboard", href: "/", icon: LayoutDashboard },
  { label: "Projects", href: "/projects", icon: FolderKanban },
  { label: "Services", href: "/services", icon: Code2 },
  { label: "Blogs", href: "/blogs", icon: FileText },
  { label: "Testimonials", href: "/testimonials", icon: Star },
  { label: "Leads (CRM)", href: "/leads", icon: Users },
  { label: "Contacts", href: "/contacts", icon: MessageSquare },
  { label: "Bookings", href: "/bookings", icon: CalendarCheck },
  { label: "Team", href: "/team", icon: UserCircle },
  { label: "Media", href: "/media", icon: Image },
  { label: "SEO", href: "/seo", icon: Search },
  { label: "Settings", href: "/settings", icon: Settings },
];

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const [authed, setAuthed] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [ready, setReady] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userData = localStorage.getItem("user");
    if (!token) {
      if (pathname !== "/login") router.push("/login");
      setReady(true);
    } else {
      setAuthed(true);
      if (userData) setUser(JSON.parse(userData));
      setReady(true);
    }
  }, [router, pathname]);

  if (!ready) return null;
  if (pathname === "/login") return <>{children}</>;
  if (!authed) return null;

  return (
    <div className="flex min-h-screen">
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-[#0a0a1a] border-r border-white/5 transform transition-transform duration-200 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0 overflow-y-auto`}>
        <div className="p-4 border-b border-white/5">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center"><span className="text-white font-bold text-sm">A</span></div>
            <div><span className="text-white font-bold">Agentrax</span><span className="text-gray-500 text-xs block">Admin Panel</span></div>
          </Link>
        </div>
        <nav className="p-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
            return (<Link key={item.href} href={item.href} onClick={() => setSidebarOpen(false)} className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${isActive ? "bg-blue-500/10 text-blue-400" : "text-gray-400 hover:text-white hover:bg-white/5"}`}><Icon size={18} />{item.label}</Link>);
          })}
        </nav>
        <div className="p-3 border-t border-white/5">
          <button onClick={() => { localStorage.removeItem("token"); localStorage.removeItem("user"); router.push("/login"); }} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-gray-400 hover:text-red-400 hover:bg-red-500/10 w-full transition-all"><LogOut size={18} />Logout</button>
        </div>
      </aside>
      <div className="flex-1 flex flex-col min-h-screen">
        <header className="sticky top-0 z-40 bg-[#050816]/90 backdrop-blur-xl border-b border-white/5 px-4 lg:px-6 h-14 flex items-center gap-4">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 text-gray-400 hover:text-white"><Menu size={20} /></button>
          {sidebarOpen && <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />}
          <div className="flex-1" />
          {user && (<div className="flex items-center gap-3">
            <div className="text-right"><p className="text-white text-sm font-medium">{user.name}</p><p className="text-gray-500 text-xs capitalize">{user.role?.replace('_', ' ')}</p></div>
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">{user.name?.charAt(0) || 'A'}</div>
          </div>)}
        </header>
        <main className="flex-1 p-4 lg:p-6">{children}</main>
      </div>
    </div>
  );
}
