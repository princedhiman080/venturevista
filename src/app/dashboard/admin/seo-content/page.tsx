
'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Globe, FileText, Search, Save } from 'lucide-react';

export default function AdminSEOContentPage() {
  const { toast } = useToast();
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCategory || !selectedLocation) {
      toast({
        variant: "destructive",
        title: "Selection Required",
        description: "Please select both a category and location first.",
      });
      return;
    }
    toast({
      title: "Content Saved",
      description: `SEO settings for ${selectedCategory} in ${selectedLocation} have been updated.`,
    });
  };

  return (
    <div className="bg-[#0f172a] min-h-screen text-slate-200 p-8 rounded-3xl">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-white mb-2">SEO & Page Content</h1>
        <p className="text-slate-400">Control meta tags and rich text for category/location pages</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Selector Panel */}
        <aside className="lg:col-span-1 space-y-6">
          <Card className="bg-[#1e293b] border-slate-800 rounded-2xl overflow-hidden shadow-xl">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2 text-white">
                <Search className="h-5 w-5 text-[#6366f1]" /> Select Target Page
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-500 uppercase tracking-widest">Category</label>
                <Select onValueChange={setSelectedCategory}>
                  <SelectTrigger className="bg-[#0f172a] border-slate-700 text-white rounded-xl h-12">
                    <SelectValue placeholder="Choose Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="restaurants">Restaurants</SelectItem>
                    <SelectItem value="hotels">Hotels</SelectItem>
                    <SelectItem value="dentists">Dentists</SelectItem>
                    <SelectItem value="immigration">Immigration Services</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-500 uppercase tracking-widest">Location</label>
                <Select onValueChange={setSelectedLocation}>
                  <SelectTrigger className="bg-[#0f172a] border-slate-700 text-white rounded-xl h-12">
                    <SelectValue placeholder="Choose Location" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="new-york">New York</SelectItem>
                    <SelectItem value="london">London</SelectItem>
                    <SelectItem value="chandigarh">Chandigarh</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="pt-4 border-t border-slate-800">
                <p className="text-xs text-slate-400 italic">
                  Managing: <strong>/{selectedCategory || '...'}/{selectedLocation || '...'}</strong>
                </p>
              </div>
            </CardContent>
          </Card>
        </aside>

        {/* Editor Panel */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSave} className="space-y-8">
            {/* Meta Section */}
            <Card className="bg-[#1e293b] border-slate-800 rounded-2xl overflow-hidden shadow-xl">
              <CardHeader className="border-b border-slate-800 bg-slate-800/20">
                <CardTitle className="text-lg flex items-center gap-2 text-white">
                  <Globe className="h-5 w-5 text-[#6366f1]" /> Meta Configuration
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8 space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400">Meta Title</label>
                  <Input 
                    placeholder="e.g. Top Restaurants in Chandigarh - VentureVista" 
                    className="bg-[#0f172a] border-slate-700 text-white h-12 rounded-xl"
                  />
                  <p className="text-[10px] text-slate-500">Recommended: 50-60 characters</p>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400">Meta Description</label>
                  <Textarea 
                    placeholder="Describe the listings and value proposition..." 
                    className="bg-[#0f172a] border-slate-700 text-white min-h-[100px] rounded-xl"
                  />
                  <p className="text-[10px] text-slate-500">Recommended: 150-160 characters</p>
                </div>
              </CardContent>
            </Card>

            {/* Rich Text Section */}
            <Card className="bg-[#1e293b] border-slate-800 rounded-2xl overflow-hidden shadow-xl">
              <CardHeader className="border-b border-slate-800 bg-slate-800/20">
                <CardTitle className="text-lg flex items-center gap-2 text-white">
                  <FileText className="h-5 w-5 text-[#6366f1]" /> Bottom Content Box (Rich Text)
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400">HTML / Rich Content</label>
                  <Textarea 
                    placeholder="Enter the descriptive content that appears below the search results..." 
                    className="bg-[#0f172a] border-slate-700 text-white min-h-[300px] rounded-xl font-mono text-xs"
                  />
                  <FormDescription className="text-slate-500">You can use basic HTML tags like &lt;h2&gt;, &lt;p&gt;, &lt;ul&gt;, etc.</FormDescription>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-end">
              <Button type="submit" className="bg-[#6366f1] hover:bg-[#4f46e5] text-white font-bold h-14 px-12 rounded-2xl shadow-xl shadow-indigo-500/30 gap-3">
                <Save className="h-5 w-5" /> Save Changes
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

import { FormDescription } from '@/components/ui/form';
