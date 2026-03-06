'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { 
  Save, 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin,
  Info,
  Globe,
  Copyright
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function AdminFooterPage() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    description: "VentureVista is the world's leading business discovery platform. We help people find and connect with trusted local businesses everywhere.",
    address: "123 Venture Way, Business Park, NY 10001",
    phone: "+1 (555) 123-4567",
    email: "support@venturevista.com",
    facebook: "https://facebook.com/venturevista",
    twitter: "https://twitter.com/venturevista",
    instagram: "https://instagram.com/venturevista",
    linkedin: "https://linkedin.com/company/venturevista",
    copyright: "© 2024 VentureVista. All Rights Reserved. Built for global business growth."
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Footer Settings Updated",
      description: "Site-wide footer content has been updated successfully."
    });
  };

  return (
    <div className="bg-[#0f172a] min-h-screen text-slate-200 p-8 rounded-3xl">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-white mb-2">Footer Management</h1>
        <p className="text-slate-400">Control global site footer content, contact info, and social links</p>
      </div>

      <form onSubmit={handleSave} className="space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Brand & Basic Info */}
          <div className="space-y-8">
            <Card className="bg-[#1e293b] border-slate-800 rounded-2xl overflow-hidden shadow-xl">
              <CardHeader className="border-b border-slate-800 bg-slate-800/20">
                <CardTitle className="text-lg flex items-center gap-2 text-white">
                  <Info className="h-5 w-5 text-accent" /> Brand & Copyright
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8 space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400">Footer Description</label>
                  <Textarea 
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    placeholder="Brief description for the footer brand column..."
                    className="bg-[#0f172a] border-slate-700 min-h-[100px] rounded-xl text-slate-200"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400">Copyright Text</label>
                  <div className="relative">
                    <Copyright className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                    <Input 
                      value={formData.copyright}
                      onChange={(e) => setFormData({...formData, copyright: e.target.value})}
                      className="bg-[#0f172a] border-slate-700 pl-10 h-12 rounded-xl text-slate-200"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-[#1e293b] border-slate-800 rounded-2xl overflow-hidden shadow-xl">
              <CardHeader className="border-b border-slate-800 bg-slate-800/20">
                <CardTitle className="text-lg flex items-center gap-2 text-white">
                  <Globe className="h-5 w-5 text-accent" /> Social Media Links
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8 space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Facebook</label>
                    <div className="relative">
                      <Facebook className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
                      <Input 
                        value={formData.facebook}
                        onChange={(e) => setFormData({...formData, facebook: e.target.value})}
                        className="bg-[#0f172a] border-slate-700 pl-10 h-11"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Twitter / X</label>
                    <div className="relative">
                      <Twitter className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
                      <Input 
                        value={formData.twitter}
                        onChange={(e) => setFormData({...formData, twitter: e.target.value})}
                        className="bg-[#0f172a] border-slate-700 pl-10 h-11"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Instagram</label>
                    <div className="relative">
                      <Instagram className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
                      <Input 
                        value={formData.instagram}
                        onChange={(e) => setFormData({...formData, instagram: e.target.value})}
                        className="bg-[#0f172a] border-slate-700 pl-10 h-11"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">LinkedIn</label>
                    <div className="relative">
                      <Linkedin className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
                      <Input 
                        value={formData.linkedin}
                        onChange={(e) => setFormData({...formData, linkedin: e.target.value})}
                        className="bg-[#0f172a] border-slate-700 pl-10 h-11"
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <Card className="bg-[#1e293b] border-slate-800 rounded-2xl overflow-hidden shadow-xl">
              <CardHeader className="border-b border-slate-800 bg-slate-800/20">
                <CardTitle className="text-lg flex items-center gap-2 text-white">
                  <MapPin className="h-5 w-5 text-accent" /> Contact Us Details
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8 space-y-8">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400">Office Address</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                    <Input 
                      value={formData.address}
                      onChange={(e) => setFormData({...formData, address: e.target.value})}
                      className="bg-[#0f172a] border-slate-700 pl-10 h-12 rounded-xl"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400">Public Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                    <Input 
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="bg-[#0f172a] border-slate-700 pl-10 h-12 rounded-xl"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400">Public Support Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                    <Input 
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="bg-[#0f172a] border-slate-700 pl-10 h-12 rounded-xl"
                    />
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-[#0f172a] border border-slate-700">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Live Preview</h4>
                  <div className="space-y-3">
                    <p className="text-sm text-slate-300 flex items-center gap-3 italic">
                      <MapPin className="h-3 w-3 text-accent" /> {formData.address}
                    </p>
                    <p className="text-sm text-slate-300 flex items-center gap-3 italic">
                      <Phone className="h-3 w-3 text-accent" /> {formData.phone}
                    </p>
                    <p className="text-sm text-slate-300 flex items-center gap-3 italic">
                      <Mail className="h-3 w-3 text-accent" /> {formData.email}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <div className="flex justify-end">
              <Button type="submit" className="bg-[#6366f1] hover:bg-[#4f46e5] text-white font-bold h-16 px-16 rounded-2xl shadow-2xl shadow-indigo-500/20 gap-3 text-lg w-full lg:w-auto">
                <Save className="h-5 w-5" /> Save Footer Settings
              </Button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
