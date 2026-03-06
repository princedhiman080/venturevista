
'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Settings as SettingsIcon, Save, Shield, Bell, Database } from 'lucide-react';
import { Switch } from '@/components/ui/switch';

export default function AdminSettingsPage() {
  return (
    <div className="bg-[#0f172a] min-h-screen text-slate-200 p-8 rounded-3xl">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-white mb-2">System Settings</h1>
        <p className="text-slate-400">Configure global platform behavior and security</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* General Config */}
        <Card className="bg-[#1e293b] border-slate-800 rounded-2xl overflow-hidden shadow-xl">
          <CardHeader className="border-b border-slate-800 bg-slate-800/20">
            <CardTitle className="text-lg flex items-center gap-2 text-white">
              <SettingsIcon className="h-5 w-5 text-accent" /> Platform Identity
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8 space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-400">Site Name</label>
              <Input defaultValue="VentureVista" className="bg-[#0f172a] border-slate-700 text-white h-12 rounded-xl" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-400">Support Email</label>
              <Input defaultValue="support@venturevista.com" className="bg-[#0f172a] border-slate-700 text-white h-12 rounded-xl" />
            </div>
            <div className="pt-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-white">Maintenance Mode</p>
                <p className="text-xs text-slate-500">Only admins can access the site when enabled</p>
              </div>
              <Switch />
            </div>
          </CardContent>
        </Card>

        {/* Moderation Settings */}
        <Card className="bg-[#1e293b] border-slate-800 rounded-2xl overflow-hidden shadow-xl">
          <CardHeader className="border-b border-slate-800 bg-slate-800/20">
            <CardTitle className="text-lg flex items-center gap-2 text-white">
              <Shield className="h-5 w-5 text-accent" /> Moderation & Security
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-white">Manual Approval</p>
                <p className="text-xs text-slate-500">New listings require admin sign-off before going live</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-white">Email Verification</p>
                <p className="text-xs text-slate-500">Users must verify email before posting listings</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-slate-800">
              <div className="flex items-center gap-3">
                <Database className="h-5 w-5 text-slate-500" />
                <span className="text-sm font-bold text-slate-400">DB Version</span>
              </div>
              <span className="text-xs font-mono text-slate-600 tracking-widest uppercase">v2.4.0-stable</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="mt-10 flex justify-end">
        <Button className="bg-[#6366f1] hover:bg-[#4f46e5] text-white font-bold h-14 px-12 rounded-2xl shadow-xl shadow-indigo-500/30 gap-3">
          <Save className="h-5 w-5" /> Save Global Settings
        </Button>
      </div>
    </div>
  );
}
