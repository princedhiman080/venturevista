import React from 'react';
import Link from 'next/link';
import { 
  LayoutDashboard, 
  ListOrdered, 
  Users, 
  FileText, 
  Settings, 
  MapPin, 
  Tag, 
  LogOut,
  Globe,
  Bell,
  Search,
  Layout,
  PanelBottom
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const sidebarLinks = [
    { label: 'Overview', icon: LayoutDashboard, href: '/dashboard/admin' },
    { label: 'Business Listings', icon: ListOrdered, href: '/dashboard/admin/listings' },
    { label: 'Categories', icon: Tag, href: '/dashboard/admin/categories' },
    { label: 'Locations', icon: MapPin, href: '/dashboard/admin/locations' },
    { label: 'SEO & Content', icon: Layout, href: '/dashboard/admin/seo-content' },
    { label: 'Footer Settings', icon: PanelBottom, href: '/dashboard/admin/footer' },
    { label: 'User Directory', icon: Users, href: '/dashboard/admin/users' },
    { label: 'News & Blog', icon: FileText, href: '/dashboard/admin/blog' },
    { label: 'System Settings', icon: Settings, href: '/dashboard/admin/settings' },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Admin Sidebar */}
      <aside className="w-72 bg-slate-950 text-slate-400 flex flex-col fixed h-full z-30 shadow-2xl">
        <div className="p-8">
          <Link href="/dashboard/admin" className="text-2xl font-black font-headline text-white tracking-tighter flex items-center gap-2">
            <div className="h-8 w-8 bg-accent rounded-lg" /> VentureVista
          </Link>
          <div className="mt-4 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] uppercase tracking-widest font-extrabold text-slate-500">Live Administrator</span>
          </div>
        </div>
        
        <nav className="flex-1 px-4 space-y-2 mt-4">
          <div className="px-4 mb-4 text-[10px] font-bold text-slate-600 uppercase tracking-widest">Navigation</div>
          {sidebarLinks.map((link) => (
            <Link 
              key={link.href} 
              href={link.href}
              className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all hover:bg-white/5 hover:text-white text-sm font-bold group"
            >
              <link.icon className="h-4 w-4 text-slate-600 group-hover:text-accent transition-colors" />
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="p-6 mt-auto space-y-2 border-t border-white/5">
          <Link href="/">
            <Button variant="ghost" className="w-full justify-start gap-3 text-slate-400 hover:text-white hover:bg-white/5 font-bold h-12 rounded-xl">
              <Globe className="h-4 w-4" />
              View Site
            </Button>
          </Link>
          <Link href="/logout">
            <Button variant="ghost" className="w-full justify-start gap-3 text-rose-400 hover:text-rose-300 hover:bg-rose-50/10 font-bold h-12 rounded-xl">
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 ml-72 min-h-screen flex flex-col">
        <header className="bg-white h-20 border-b flex items-center justify-between px-10 sticky top-0 z-20">
          <div className="flex items-center gap-4 flex-1 max-w-md">
            <div className="relative w-full">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <Input placeholder="Search records, users, listings..." className="pl-10 h-11 bg-slate-50 border-none rounded-xl text-sm" />
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <button className="relative h-10 w-10 flex items-center justify-center text-slate-400 hover:text-primary transition-colors">
              <Bell className="h-5 w-5" />
              <span className="absolute top-2 right-2 h-2 w-2 bg-rose-500 rounded-full border-2 border-white" />
            </button>
            <Separator orientation="vertical" className="h-8" />
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-black text-slate-900">Hardeep</p>
                <p className="text-[10px] text-muted-foreground font-bold">Platform Admin</p>
              </div>
              <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center text-white text-sm font-bold shadow-lg shadow-primary/20">
                H
              </div>
            </div>
          </div>
        </header>
        <div className="p-10 bg-slate-100/50 flex-1">
          {children}
        </div>
      </main>
    </div>
  );
}
