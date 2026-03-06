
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
  Plus
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const sidebarLinks = [
    { label: 'Dashboard', icon: LayoutDashboard, href: '/dashboard/admin' },
    { label: 'Listings', icon: ListOrdered, href: '/dashboard/admin/listings' },
    { label: 'Categories', icon: Tag, href: '/dashboard/admin/categories' },
    { label: 'Locations', icon: MapPin, href: '/dashboard/admin/locations' },
    { label: 'Users', icon: Users, href: '/dashboard/admin/users' },
    { label: 'Blog Posts', icon: FileText, href: '/dashboard/admin/blog' },
    { label: 'Settings', icon: Settings, href: '/dashboard/admin/settings' },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Admin Sidebar */}
      <aside className="w-64 bg-slate-900 text-slate-400 flex flex-col fixed h-full z-30">
        <div className="p-6">
          <Link href="/dashboard/admin" className="text-2xl font-bold font-headline text-white">VentureVista</Link>
          <div className="mt-2 text-[10px] uppercase tracking-widest font-bold text-slate-500">Admin Panel</div>
        </div>
        
        <nav className="flex-1 px-4 space-y-1">
          {sidebarLinks.map((link) => (
            <Link 
              key={link.href} 
              href={link.href}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors hover:bg-slate-800 hover:text-white text-sm font-medium"
            >
              <link.icon className="h-4 w-4" />
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="p-4 mt-auto border-t border-slate-800">
          <Link href="/">
            <Button variant="ghost" className="w-full justify-start gap-3 text-slate-400 hover:text-white hover:bg-slate-800">
              <Globe className="h-4 w-4" />
              View Site
            </Button>
          </Link>
          <Link href="/logout">
            <Button variant="ghost" className="w-full justify-start gap-3 text-slate-400 hover:text-white hover:bg-slate-800">
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 ml-64 min-h-screen">
        <header className="bg-white h-16 border-b flex items-center justify-between px-8 sticky top-0 z-20">
          <h2 className="font-bold font-headline text-lg">Admin Dashboard</h2>
          <div className="flex items-center gap-4">
            <Link href="/dashboard/admin/listings/new">
              <Button size="sm" className="gap-2 rounded-lg">
                <Plus className="h-4 w-4" />
                New Listing
              </Button>
            </Link>
            <Separator orientation="vertical" className="h-6" />
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold">A</div>
              <span className="text-sm font-bold">Admin User</span>
            </div>
          </div>
        </header>
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
