
'use client';

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Search, MoreHorizontal, Shield, User as UserIcon } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function AdminUsersPage() {
  return (
    <div className="bg-[#0f172a] min-h-screen text-slate-200 p-8 rounded-3xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">User Directory</h1>
          <p className="text-slate-400">Manage user accounts and platform permissions</p>
        </div>
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
          <Input placeholder="Search users by name or email..." className="bg-[#1e293b] border-slate-700 text-white pl-10 rounded-xl" />
        </div>
      </div>

      <Card className="bg-[#1e293b] border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-[#0f172a] text-slate-500 text-[10px] uppercase tracking-widest font-bold">
                  <th className="px-8 py-5">User</th>
                  <th className="px-8 py-5">Role</th>
                  <th className="px-8 py-5">Status</th>
                  <th className="px-8 py-5">Joined</th>
                  <th className="px-8 py-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {[1, 2, 3, 4, 5].map((i) => (
                  <tr key={i} className="hover:bg-slate-800/30 transition-colors">
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-4">
                        <div className="h-10 w-10 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold border border-indigo-500/30">
                          {i === 1 ? 'JS' : 'U' + i}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-white">{i === 1 ? 'Jaswinder Singh' : `User ${i}`}</p>
                          <p className="text-xs text-slate-500">user_{i}@venturevista.com</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      {i === 1 ? (
                        <div className="flex items-center gap-1.5 text-accent">
                          <Shield className="h-3 w-3" />
                          <span className="text-xs font-bold uppercase tracking-tighter">Admin</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5 text-slate-400">
                          <UserIcon className="h-3 w-3" />
                          <span className="text-xs font-bold uppercase tracking-tighter">User</span>
                        </div>
                      )}
                    </td>
                    <td className="px-8 py-5">
                      <Badge variant="outline" className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20 text-[10px] font-bold">
                        ACTIVE
                      </Badge>
                    </td>
                    <td className="px-8 py-5 text-xs text-slate-500 font-medium">
                      Oct {10 + i}, 2024
                    </td>
                    <td className="px-8 py-5 text-right">
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-slate-500 hover:text-white hover:bg-slate-800">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
