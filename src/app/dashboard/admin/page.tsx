
'use client';

import React from 'react';
import { 
  Users, 
  CheckCircle, 
  Clock, 
  XCircle, 
  ArrowUpRight,
  TrendingUp,
  List,
  Eye,
  MoreHorizontal
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

const data = [
  { name: 'Mon', views: 4000, listings: 2400 },
  { name: 'Tue', views: 3000, listings: 1398 },
  { name: 'Wed', views: 2000, listings: 9800 },
  { name: 'Thu', views: 2780, listings: 3908 },
  { name: 'Fri', views: 1890, listings: 4800 },
  { name: 'Sat', views: 2390, listings: 3800 },
  { name: 'Sun', views: 3490, listings: 4300 },
];

export default function AdminDashboardPage() {
  const stats = [
    { label: 'Total Users', value: '1,284', icon: Users, color: 'text-blue-500', bg: 'bg-blue-50' },
    { label: 'Active Listings', value: '4,592', icon: List, color: 'text-primary', bg: 'bg-primary/10' },
    { label: 'Pending Approval', value: '42', icon: Clock, color: 'text-amber-500', bg: 'bg-amber-50' },
    { label: 'Approved Today', value: '15', icon: CheckCircle, color: 'text-emerald-500', bg: 'bg-emerald-50' },
  ];

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold font-headline text-slate-900 tracking-tight">Admin Overview</h1>
          <p className="text-muted-foreground font-medium">Monitoring platform performance and pending approvals.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="rounded-xl font-bold border-slate-200">Download Report</Button>
          <Button className="rounded-xl font-bold bg-primary hover:bg-primary/90">Manage Settings</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.label} className="border-none shadow-sm overflow-hidden bg-white rounded-2xl">
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-muted-foreground uppercase tracking-wider">{stat.label}</p>
                <h3 className="text-3xl font-extrabold font-headline mt-1 text-slate-900">{stat.value}</h3>
              </div>
              <div className={`h-12 w-12 rounded-2xl flex items-center justify-center ${stat.bg} ${stat.color}`}>
                <stat.icon className="h-6 w-6" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Growth Chart */}
        <Card className="lg:col-span-2 border-none shadow-sm rounded-3xl bg-white overflow-hidden">
          <CardHeader>
            <CardTitle className="text-xl font-headline flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-emerald-500" /> Platform Growth
            </CardTitle>
            <CardDescription>Daily listing views vs new submissions</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px] p-6 pt-0">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} />
                <Tooltip 
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Area type="monotone" dataKey="views" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorViews)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* System Notifications */}
        <Card className="border-none shadow-sm rounded-3xl bg-white overflow-hidden">
          <CardHeader>
            <CardTitle className="text-xl font-headline">Quick Actions</CardTitle>
            <CardDescription>Actions requiring your attention</CardDescription>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-100 flex items-start gap-4">
              <div className="h-10 w-10 rounded-xl bg-amber-100 flex items-center justify-center text-amber-600 shrink-0">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-amber-900">42 Pending Reviews</h4>
                <p className="text-xs text-amber-700/80 mt-1">Manual verification required for new listings in New York.</p>
                <Button variant="link" className="p-0 h-auto text-xs font-bold text-amber-700 mt-2">Start Reviewing →</Button>
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-blue-50 border border-blue-100 flex items-start gap-4">
              <div className="h-10 w-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 shrink-0">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-blue-900">12 New Users Today</h4>
                <p className="text-xs text-blue-700/80 mt-1">User growth is up by 15% compared to yesterday.</p>
                <Button variant="link" className="p-0 h-auto text-xs font-bold text-blue-700 mt-2">View Users →</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-1 gap-8">
        {/* Recent Listings Table */}
        <Card className="border-none shadow-sm rounded-3xl bg-white overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between border-b pb-4">
            <div>
              <CardTitle className="text-xl font-headline">Pending Business Approvals</CardTitle>
              <CardDescription>Approve or reject recent submissions</CardDescription>
            </div>
            <Button variant="outline" className="rounded-xl h-10 border-slate-200">View All</Button>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50 text-[10px] uppercase tracking-widest font-bold text-slate-500">
                    <th className="px-6 py-4">Business</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4">Submitted</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <tr key={i} className="hover:bg-slate-50 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-4">
                          <div className="h-10 w-10 rounded-lg bg-slate-100 overflow-hidden relative">
                            <img src={`https://picsum.photos/seed/pend${i}/100/100`} alt="Biz" className="object-cover" />
                          </div>
                          <div>
                            <h4 className="font-bold text-sm text-slate-900">Premium Tech Solution {i}</h4>
                            <p className="text-xs text-muted-foreground">by user_89{i}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-xs font-medium text-slate-600 bg-slate-100 px-2 py-1 rounded-md">Technology</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-xs text-muted-foreground font-medium">Oct {20+i}, 2024</span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0 rounded-lg text-emerald-600 hover:bg-emerald-50"><CheckCircle className="h-4 w-4" /></Button>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0 rounded-lg text-rose-600 hover:bg-rose-50"><XCircle className="h-4 w-4" /></Button>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0 rounded-lg text-slate-400"><Eye className="h-4 w-4" /></Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
