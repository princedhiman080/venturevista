
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  PlusCircle, 
  Search, 
  Filter, 
  Edit2, 
  Trash2, 
  Eye, 
  MoreVertical 
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

const myListings = [
  { id: '1', name: 'The Modern Bistro', category: 'Restaurants', status: 'APPROVED', date: 'Oct 24, 2024' },
  { id: '2', name: 'Skyline Fitness Gym', category: 'Health & Wellness', status: 'PENDING', date: 'Oct 26, 2024' },
  { id: '3', name: 'Quick Repair Shop', category: 'Automotive', status: 'REJECTED', date: 'Oct 15, 2024' },
];

export default function MyListingsPage() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'APPROVED': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
      case 'PENDING': return 'bg-amber-50 text-amber-600 border-amber-100';
      case 'REJECTED': return 'bg-rose-50 text-rose-600 border-rose-100';
      default: return 'bg-slate-50 text-slate-600';
    }
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold font-headline mb-1">My Business Listings</h1>
          <p className="text-muted-foreground">Manage your published and pending business pages.</p>
        </div>
        <Link href="/dashboard/user/add-listing">
          <Button className="rounded-xl gap-2 font-bold bg-primary hover:bg-primary/90 shadow-md">
            <PlusCircle className="h-4 w-4" /> Add New
          </Button>
        </Link>
      </div>

      <div className="bg-slate-50 p-4 rounded-xl mb-6 flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search your listings..." className="pl-10 h-10 border-none bg-white" />
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <Button variant="outline" size="sm" className="bg-white gap-2 flex-1"><Filter className="h-4 w-4" /> Filter</Button>
          <Button variant="outline" size="sm" className="bg-white flex-1">Export CSV</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {myListings.map((listing) => (
          <Card key={listing.id} className="border-none shadow-sm hover:shadow-md transition-shadow overflow-hidden">
            <CardContent className="p-0">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between p-5 gap-4">
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 rounded-xl bg-slate-100 flex items-center justify-center">
                    <LayoutGrid className="h-6 w-6 text-slate-400" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">{listing.name}</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-muted-foreground font-medium">{listing.category}</span>
                      <span className="text-xs text-slate-300">•</span>
                      <span className="text-xs text-muted-foreground">{listing.date}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-wrap items-center gap-4">
                  <Badge variant="outline" className={`font-bold py-1 px-3 border rounded-lg ${getStatusColor(listing.status)}`}>
                    {listing.status}
                  </Badge>
                  
                  <div className="flex items-center gap-1">
                    <Button variant="ghost" size="icon" className="h-9 w-9 text-slate-400 hover:text-primary"><Eye className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="icon" className="h-9 w-9 text-slate-400 hover:text-amber-500"><Edit2 className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="icon" className="h-9 w-9 text-slate-400 hover:text-rose-500"><Trash2 className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="icon" className="h-9 w-9 text-slate-400"><MoreVertical className="h-4 w-4" /></Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

import { Input } from '@/components/ui/input';
import { LayoutGrid } from 'lucide-react';
