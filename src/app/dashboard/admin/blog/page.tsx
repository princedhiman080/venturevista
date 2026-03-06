
'use client';

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { FileText, Plus, Edit2, Trash2, Globe } from 'lucide-react';

export default function AdminBlogPage() {
  return (
    <div className="bg-[#0f172a] min-h-screen text-slate-200 p-8 rounded-3xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">News & Blog</h1>
          <p className="text-slate-400">Create and manage articles for the VentureVista blog</p>
        </div>
        <Button className="bg-[#6366f1] hover:bg-[#4f46e5] text-white font-bold h-12 rounded-xl px-6 gap-2">
          <Plus className="h-4 w-4" /> Create New Post
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="bg-[#1e293b] border-slate-800 rounded-2xl overflow-hidden hover:border-[#6366f1]/50 transition-colors group">
            <CardContent className="p-0 flex flex-col md:flex-row">
              <div className="w-full md:w-64 h-48 md:h-auto relative shrink-0">
                <img src={`https://picsum.photos/seed/blog-admin${i}/600/400`} alt="Post" className="w-full h-full object-cover" />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-[#6366f1] text-white border-none text-[10px] font-bold">BUSINESS</Badge>
                </div>
              </div>
              <div className="flex-1 p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-widest">
                      <Globe className="h-3 w-3" /> Published Oct {20+i}, 2024
                    </div>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-slate-400 hover:text-white hover:bg-slate-800"><Edit2 className="h-4 w-4" /></Button>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-rose-500 hover:bg-rose-500/10"><Trash2 className="h-4 w-4" /></Button>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-white group-hover:text-[#6366f1] transition-colors mb-3">
                    How to scale your small business in 2024
                  </h3>
                  <p className="text-slate-400 text-sm line-clamp-2 mb-6">
                    Discover the latest trends and techniques to grow your audience and increase revenue in the modern marketplace.
                  </p>
                </div>
                <div className="flex items-center justify-between border-t border-slate-800 pt-6">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-[10px] font-bold">JS</div>
                    <span className="text-xs font-bold text-slate-300">Jaswinder Singh</span>
                  </div>
                  <Badge variant="outline" className="border-emerald-500/20 text-emerald-500 bg-emerald-500/5 font-bold">LIVE</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
