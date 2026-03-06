
"use client"

import React from 'react';
import Link from 'next/link';
import { Home, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="min-h-[70vh] flex flex-col items-center justify-center bg-slate-50 text-center px-4">
        <div className="max-w-md">
          <div className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-3xl bg-primary/10 text-primary">
            <Search className="h-10 w-10" />
          </div>
          <h1 className="text-6xl font-black font-headline text-primary mb-4">404</h1>
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Page Not Found</h2>
          <p className="text-muted-foreground mb-10 font-medium">
            The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
          </p>
          <Link href="/">
            <Button size="lg" className="rounded-xl px-8 h-14 bg-primary hover:bg-primary/90 gap-2 font-bold shadow-xl shadow-primary/20">
              <Home className="h-5 w-5" />
              Back to Homepage
            </Button>
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
