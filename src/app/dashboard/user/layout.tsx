
import React from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { 
  User, 
  LayoutGrid, 
  Settings, 
  PlusCircle, 
  LogOut,
  ChevronRight,
  Shield
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function UserDashboardLayout({ children }: { children: React.ReactNode }) {
  const sidebarLinks = [
    { label: 'Profile Management', icon: User, href: '/dashboard/user' },
    { label: 'My Listings', icon: LayoutGrid, href: '/dashboard/user/listings' },
    { label: 'Add New Listing', icon: PlusCircle, href: '/dashboard/user/add-listing' },
    { label: 'Account Settings', icon: Settings, href: '/dashboard/user/settings' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 bg-secondary/10 py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <aside className="w-full lg:w-72 space-y-4">
              <div className="bg-white rounded-2xl shadow-sm overflow-hidden p-6 text-center">
                <div className="relative h-24 w-24 mx-auto mb-4">
                  <div className="absolute inset-0 rounded-full border-4 border-primary/20" />
                  <div className="h-full w-full rounded-full bg-slate-200 flex items-center justify-center text-3xl font-bold text-slate-500">
                    JD
                  </div>
                </div>
                <h3 className="text-xl font-bold font-headline">John Doe</h3>
                <p className="text-sm text-muted-foreground">Member since Oct 2024</p>
                <Link href="/dashboard/admin" className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-primary hover:underline">
                  <Shield className="h-3 w-3" /> Access Admin Panel
                </Link>
              </div>

              <nav className="bg-white rounded-2xl shadow-sm overflow-hidden py-4">
                {sidebarLinks.map((link) => (
                  <Link 
                    key={link.href} 
                    href={link.href}
                    className="flex items-center justify-between px-6 py-4 transition-colors hover:bg-slate-50 group border-b last:border-0"
                  >
                    <div className="flex items-center gap-4 text-sm font-bold">
                      <link.icon className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                      {link.label}
                    </div>
                    <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-all group-hover:translate-x-1" />
                  </Link>
                ))}
                <Link 
                  href="/logout"
                  className="flex items-center gap-4 px-6 py-4 transition-colors hover:bg-rose-50 text-rose-500 text-sm font-bold"
                >
                  <LogOut className="h-5 w-5" />
                  Logout
                </Link>
              </nav>
            </aside>

            {/* Main Content */}
            <div className="flex-1">
              <div className="bg-white rounded-2xl shadow-sm p-8 min-h-[500px]">
                {children}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
