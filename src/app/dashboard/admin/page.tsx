
import React from 'react';
import { 
  Users, 
  CheckCircle, 
  Clock, 
  XCircle, 
  FileText, 
  ArrowUpRight,
  TrendingUp,
  List
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function AdminDashboardPage() {
  const stats = [
    { label: 'Total Users', value: '1,284', icon: Users, color: 'text-blue-500', bg: 'bg-blue-50' },
    { label: 'Total Listings', value: '4,592', icon: List, color: 'text-primary', bg: 'bg-primary/10' },
    { label: 'Pending Approval', value: '42', icon: Clock, color: 'text-amber-500', bg: 'bg-amber-50' },
    { label: 'Rejected Listings', value: '12', icon: XCircle, color: 'text-rose-500', bg: 'bg-rose-50' },
    { label: 'Approved Listings', value: '4,538', icon: CheckCircle, color: 'text-emerald-500', bg: 'bg-emerald-50' },
    { label: 'Blog Posts', value: '156', icon: FileText, color: 'text-indigo-500', bg: 'bg-indigo-50' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold font-headline">Overview</h1>
        <p className="text-muted-foreground">Welcome back, Administrator. Here's what's happening today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <Card key={stat.label} className="border-none shadow-sm overflow-hidden">
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                <h3 className="text-3xl font-bold font-headline mt-1">{stat.value}</h3>
              </div>
              <div className={`h-12 w-12 rounded-xl flex items-center justify-center ${stat.bg} ${stat.color}`}>
                <stat.icon className="h-6 w-6" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Listings */}
        <Card className="border-none shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between border-b pb-4">
            <CardTitle className="text-xl font-headline">Recent Listings</CardTitle>
            <Button variant="link" className="text-primary p-0">View All</Button>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded bg-slate-200" />
                    <div>
                      <h4 className="font-bold text-sm">Business Name {i}</h4>
                      <p className="text-xs text-muted-foreground">Added 2 hours ago by user_{i}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 bg-amber-100 text-amber-600 rounded">Pending</span>
                    <Button variant="ghost" size="icon" className="h-8 w-8"><ArrowUpRight className="h-4 w-4" /></Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* System Activity */}
        <Card className="border-none shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between border-b pb-4">
            <CardTitle className="text-xl font-headline">System Activity</CardTitle>
            <TrendingUp className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-6">
              {[
                { activity: 'New user registration', time: '5 mins ago' },
                { activity: 'Blog post published: "Business Trends"', time: '45 mins ago' },
                { activity: 'Category "Restaurants" updated', time: '2 hours ago' },
                { activity: 'System backup completed', time: '12 hours ago' },
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="h-2 w-2 rounded-full bg-primary mt-1.5" />
                  <div>
                    <p className="text-sm font-medium">{item.activity}</p>
                    <p className="text-xs text-muted-foreground">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
