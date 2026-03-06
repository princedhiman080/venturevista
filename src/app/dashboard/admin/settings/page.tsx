'use client';

import React, { useState, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { 
  Settings as SettingsIcon, 
  Save, 
  Shield, 
  ImageIcon, 
  Globe, 
  Search, 
  Code,
  Layout,
  Share2,
  Database,
  Upload
} from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';

export default function AdminSettingsPage() {
  const { toast } = useToast();
  const fileInputs = {
    logo: useRef<HTMLInputElement>(null),
    favicon: useRef<HTMLInputElement>(null),
    ogImage: useRef<HTMLInputElement>(null)
  };

  const [formData, setFormData] = useState({
    siteName: 'VentureVista',
    siteTagline: 'Connect with the Best Businesses Globally',
    logoUrl: 'https://picsum.photos/seed/logo/200/50',
    faviconUrl: '/favicon.ico',
    metaTitle: 'VentureVista - Your Global Business Directory',
    metaDescription: 'Discover the best local businesses, services, and opportunities with VentureVista. SEO-optimized classified listings.',
    ogTitle: 'VentureVista - Global Business Directory',
    ogDescription: 'The premier destination for business listings worldwide.',
    ogImage: 'https://picsum.photos/seed/venture-og/1200/630',
    headScripts: '<!-- Google Tag Manager -->\n<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({\'gtm.start\':\nnew Date().getTime(),event:\'gtm.js\'});var f=d.getElementsByTagName(s)[0],\nj=d.createElement(s),dl=l!=\'dataLayer\'?\'&l=\'+l:\'\';j.async=true;j.src=\n\'https://www.googletagmanager.com/gtm.js?id=\'+i+dl;f.parentNode.insertBefore(j,f);\n})(window,document,\'script\',\'dataLayer\',\'GTM-XXXXXXX\');</script>\n<!-- End Google Tag Manager -->'
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Settings Saved",
      description: "Platform identity, SEO, and scripts have been updated successfully."
    });
  };

  const handleFileUpload = (field: keyof typeof formData) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData({
        ...formData,
        [field]: `https://picsum.photos/seed/${file.name}/1200/800`
      });
      toast({
        title: "File Uploaded",
        description: `${file.name} set as ${field}.`,
      });
    }
  };

  return (
    <div className="bg-[#0f172a] min-h-screen text-slate-200 p-8 rounded-3xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">System Settings</h1>
          <p className="text-slate-400">Configure global platform behavior, SEO, and external scripts</p>
        </div>
        <Button 
          onClick={handleSave}
          className="bg-[#6366f1] hover:bg-[#4f46e5] text-white font-bold h-12 rounded-xl px-10 gap-2 shadow-lg shadow-indigo-500/20"
        >
          <Save className="h-4 w-4" /> Save All Settings
        </Button>
      </div>

      <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Identity & Access */}
        <div className="lg:col-span-1 space-y-8">
          <Card className="bg-[#1e293b] border-slate-800 rounded-2xl overflow-hidden shadow-xl">
            <CardHeader className="border-b border-slate-800 bg-slate-800/20">
              <CardTitle className="text-lg flex items-center gap-2 text-white">
                <ImageIcon className="h-5 w-5 text-accent" /> Platform Identity
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-400">Site Name</label>
                <Input 
                  value={formData.siteName}
                  onChange={(e) => setFormData({...formData, siteName: e.target.value})}
                  className="bg-[#0f172a] border-slate-700 text-white" 
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-400">Logo URL / Upload</label>
                <div className="flex gap-2">
                  <Input 
                    value={formData.logoUrl}
                    onChange={(e) => setFormData({...formData, logoUrl: e.target.value})}
                    className="bg-[#0f172a] border-slate-700 text-white flex-1" 
                  />
                  <input type="file" ref={fileInputs.logo} className="hidden" accept="image/*" onChange={handleFileUpload('logoUrl')} />
                  <Button 
                    type="button" 
                    variant="outline" 
                    className="shrink-0 border-slate-500 bg-slate-700 hover:bg-slate-600 text-white shadow-sm"
                    onClick={() => fileInputs.logo.current?.click()}
                  >
                    <Upload className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-400">Favicon URL / Upload</label>
                <div className="flex gap-2">
                  <Input 
                    value={formData.faviconUrl}
                    onChange={(e) => setFormData({...formData, faviconUrl: e.target.value})}
                    className="bg-[#0f172a] border-slate-700 text-white flex-1" 
                  />
                  <input type="file" ref={fileInputs.favicon} className="hidden" accept="image/*" onChange={handleFileUpload('faviconUrl')} />
                  <Button 
                    type="button" 
                    variant="outline" 
                    className="shrink-0 border-slate-500 bg-slate-700 hover:bg-slate-600 text-white shadow-sm"
                    onClick={() => fileInputs.favicon.current?.click()}
                  >
                    <Upload className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <label className="text-sm font-bold text-slate-400">Tagline / Header Text</label>
                <Textarea 
                  value={formData.siteTagline}
                  onChange={(e) => setFormData({...formData, siteTagline: e.target.value})}
                  className="bg-[#0f172a] border-slate-700 text-white min-h-[80px]" 
                />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-[#1e293b] border-slate-800 rounded-2xl overflow-hidden shadow-xl">
            <CardHeader className="border-b border-slate-800 bg-slate-800/20">
              <CardTitle className="text-lg flex items-center gap-2 text-white">
                <Shield className="h-5 w-5 text-accent" /> Access Controls
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-white">Maintenance Mode</p>
                  <p className="text-xs text-slate-500">Only admins can access front-end</p>
                </div>
                <Switch />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-white">User Registrations</p>
                  <p className="text-xs text-slate-500">Allow new public accounts</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                <div className="flex items-center gap-3">
                  <Database className="h-5 w-5 text-slate-500" />
                  <span className="text-sm font-bold text-slate-400">DB Version</span>
                </div>
                <span className="text-xs font-mono text-slate-600 tracking-widest uppercase">v3.1.2-stable</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Columns: SEO & Scripts */}
        <div className="lg:col-span-2 space-y-8">
          <Card className="bg-[#1e293b] border-slate-800 rounded-2xl overflow-hidden shadow-xl">
            <CardHeader className="border-b border-slate-800 bg-slate-800/20">
              <CardTitle className="text-lg flex items-center gap-2 text-white">
                <Layout className="h-5 w-5 text-[#6366f1]" /> Homepage SEO & Meta
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400">Homepage Meta Title</label>
                  <Input 
                    value={formData.metaTitle}
                    onChange={(e) => setFormData({...formData, metaTitle: e.target.value})}
                    className="bg-[#0f172a] border-slate-700 text-white" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400">Open Graph (OG) Title</label>
                  <Input 
                    value={formData.ogTitle}
                    onChange={(e) => setFormData({...formData, ogTitle: e.target.value})}
                    className="bg-[#0f172a] border-slate-700 text-white" 
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-400">Meta Description</label>
                <Textarea 
                  value={formData.metaDescription}
                  onChange={(e) => setFormData({...formData, metaDescription: e.target.value})}
                  className="bg-[#0f172a] border-slate-700 text-white min-h-[80px]" 
                />
              </div>

              <div className="space-y-2 pt-4 border-t border-slate-800">
                <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest flex items-center gap-2 mb-4">
                  <Share2 className="h-3 w-3" /> Social Sharing (Open Graph)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-400">OG Image URL / Upload</label>
                    <div className="flex gap-2">
                      <Input 
                        value={formData.ogImage}
                        onChange={(e) => setFormData({...formData, ogImage: e.target.value})}
                        className="bg-[#0f172a] border-slate-700 text-white flex-1" 
                      />
                      <input type="file" ref={fileInputs.ogImage} className="hidden" accept="image/*" onChange={handleFileUpload('ogImage')} />
                      <Button 
                        type="button" 
                        variant="outline" 
                        className="shrink-0 border-slate-500 bg-slate-700 hover:bg-slate-600 text-white shadow-sm"
                        onClick={() => fileInputs.ogImage.current?.click()}
                      >
                        <Upload className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-400">OG Description</label>
                    <Input 
                      value={formData.ogDescription}
                      onChange={(e) => setFormData({...formData, ogDescription: e.target.value})}
                      className="bg-[#0f172a] border-slate-700 text-white" 
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-[#1e293b] border-slate-800 rounded-2xl overflow-hidden shadow-xl">
            <CardHeader className="border-b border-slate-800 bg-slate-800/20">
              <CardTitle className="text-lg flex items-center gap-2 text-white">
                <Code className="h-5 w-5 text-[#6366f1]" /> Scripts Injection (Head Area)
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <div className="space-y-4">
                <p className="text-xs text-slate-400 italic">
                  Paste scripts here to inject them directly into the <code>&lt;head&gt;</code> of all public pages. Useful for GTM, Google Search Console, Analytics, and Schema LD+JSON.
                </p>
                <Textarea 
                  value={formData.headScripts}
                  onChange={(e) => setFormData({...formData, headScripts: e.target.value})}
                  className="bg-[#0f172a] border-slate-700 text-emerald-400 font-mono text-xs min-h-[250px] leading-relaxed" 
                  placeholder="<!-- Paste tracking scripts here -->"
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </form>
    </div>
  );
}
