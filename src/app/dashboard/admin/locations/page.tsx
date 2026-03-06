
'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface Location {
  id: string;
  name: string;
  slug: string;
}

const initialLocations: Location[] = [
  { id: '1', name: 'New York', slug: 'new-york' },
  { id: '2', name: 'London', slug: 'london' },
  { id: '3', name: 'Chandigarh', slug: 'chandigarh' },
  { id: '4', name: 'Tokyo', slug: 'tokyo' },
];

export default function AdminLocationsPage() {
  const [locations, setLocations] = useState<Location[]>(initialLocations);
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');

  const handleAddLocation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !slug) return;
    const newLoc = { id: Date.now().toString(), name, slug };
    setLocations([...locations, newLoc]);
    setName('');
    setSlug('');
  };

  return (
    <div className="bg-[#0f172a] min-h-screen text-slate-200 p-8 rounded-3xl">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-white mb-2">Locations</h1>
        <p className="text-slate-400">Manage cities and regions for listings</p>
      </div>

      <Card className="bg-[#1e293b] border-slate-800 shadow-2xl mb-8 rounded-2xl overflow-hidden">
        <CardContent className="p-8">
          <h2 className="text-lg font-bold text-white mb-6">Add New Location</h2>
          <form onSubmit={handleAddLocation} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-400">Location Name</label>
                <Input 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Los Angeles" 
                  className="bg-[#0f172a] border-slate-700 text-white h-12 rounded-xl focus:ring-accent"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-400">Slug</label>
                <Input 
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="e.g. los-angeles" 
                  className="bg-[#0f172a] border-slate-700 text-white h-12 rounded-xl focus:ring-accent"
                />
              </div>
            </div>
            <Button className="w-full bg-[#6366f1] hover:bg-[#4f46e5] text-white font-bold h-12 rounded-xl shadow-lg shadow-indigo-500/20">
              Add Location
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="bg-[#1e293b] border border-slate-800 rounded-2xl overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-[#0f172a] text-slate-400 text-xs uppercase tracking-widest font-bold">
              <th className="px-8 py-5">Name</th>
              <th className="px-8 py-5">Slug</th>
              <th className="px-8 py-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {locations.map((loc) => (
              <tr key={loc.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-8 py-5 text-sm font-medium text-white">{loc.name}</td>
                <td className="px-8 py-5">
                  <Badge variant="outline" className="bg-[#0f172a] border-slate-700 text-slate-400 font-mono rounded-lg px-3 py-1">
                    {loc.slug}
                  </Badge>
                </td>
                <td className="px-8 py-5 text-right">
                  <div className="flex justify-end gap-4 text-sm">
                    <button className="text-[#6366f1] hover:text-indigo-400 font-bold">Edit</button>
                    <button className="text-rose-500 hover:text-rose-400 font-bold">Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
