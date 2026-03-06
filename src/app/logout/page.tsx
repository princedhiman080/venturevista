
"use client"

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

export default function LogoutPage() {
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    // In a real app with Auth, you would call signOut() here
    toast({
      title: "Logged Out",
      description: "You have been successfully logged out. Redirecting...",
    });

    const timer = setTimeout(() => {
      router.push('/');
    }, 1500);

    return () => clearTimeout(timer);
  }, [router, toast]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-900 text-white">
      <div className="flex flex-col items-center gap-6">
        <Loader2 className="h-12 w-12 text-accent animate-spin" />
        <h1 className="text-2xl font-bold font-headline">Logging out of VentureVista...</h1>
        <p className="text-slate-400">Please wait while we clear your session.</p>
      </div>
    </div>
  );
}
