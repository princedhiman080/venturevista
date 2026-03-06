'use client';

import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Search, MoreHorizontal, Shield, User as UserIcon, Plus, Trash2, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";

interface UserRecord {
  id: string;
  name: string;
  email: string;
  role: 'ADMIN' | 'USER';
  status: 'ACTIVE' | 'INACTIVE';
  joined: string;
}

const initialUsers: UserRecord[] = [
  { id: '1', name: 'Hardeep', email: 'hardeep@venturevista.com', role: 'ADMIN', status: 'ACTIVE', joined: 'Oct 10, 2024' },
  { id: '2', name: 'John Doe', email: 'john@example.com', role: 'USER', status: 'ACTIVE', joined: 'Oct 12, 2024' },
  { id: '3', name: 'Sarah Wilson', email: 'sarah@example.com', role: 'USER', status: 'ACTIVE', joined: 'Oct 15, 2024' },
  { id: '4', name: 'Mike Ross', email: 'mike@example.com', role: 'USER', status: 'ACTIVE', joined: 'Oct 18, 2024' },
];

export default function AdminUsersPage() {
  const { toast } = useToast();
  const [users, setUsers] = useState<UserRecord[]>(initialUsers);
  const [searchTerm, setSearchTerm] = useState('');
  const [newUser, setNewUser] = useState({ name: '', email: '', role: 'USER' as const });
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUser.name || !newUser.email) return;

    const record: UserRecord = {
      id: Date.now().toString(),
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      status: 'ACTIVE',
      joined: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };

    setUsers([record, ...users]);
    setNewUser({ name: '', email: '', role: 'USER' });
    setIsDialogOpen(false);
    toast({ title: "User Added", description: `${record.name} has been added to the system.` });
  };

  const handleDeleteUser = (id: string, name: string) => {
    // Prevent deleting Hardeep (Main Admin)
    if (name === 'Hardeep') {
      toast({
        variant: "destructive",
        title: "Action Denied",
        description: "Primary administrator account cannot be deleted."
      });
      return;
    }

    setUsers(users.filter(u => u.id !== id));
    toast({
      title: "User Removed",
      description: "User account has been permanently deleted.",
      variant: "destructive"
    });
  };

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-[#0f172a] min-h-screen text-slate-200 p-8 rounded-3xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Users</h1>
          <p className="text-slate-400">Manage platform accounts and permissions</p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
            <Input 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search users..." 
              className="bg-[#1e293b] border-slate-700 text-white pl-10 rounded-xl" 
            />
          </div>

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-[#6366f1] hover:bg-[#4f46e5] text-white font-bold h-12 rounded-xl px-6 gap-2">
                <Plus className="h-4 w-4" /> Add User
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-[#1e293b] border-slate-700 text-white">
              <DialogHeader>
                <DialogTitle>Add New User Account</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleAddUser} className="space-y-4 py-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400">Full Name</label>
                  <Input 
                    value={newUser.name}
                    onChange={(e) => setNewUser({...newUser, name: e.target.value})}
                    placeholder="Enter name" 
                    className="bg-[#0f172a] border-slate-700" 
                    required 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400">Email Address</label>
                  <Input 
                    type="email"
                    value={newUser.email}
                    onChange={(e) => setNewUser({...newUser, email: e.target.value})}
                    placeholder="user@example.com" 
                    className="bg-[#0f172a] border-slate-700" 
                    required 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400">Role</label>
                  <select 
                    value={newUser.role}
                    onChange={(e) => setNewUser({...newUser, role: e.target.value as any})}
                    className="w-full bg-[#0f172a] border-slate-700 h-11 rounded-md px-3 outline-none"
                  >
                    <option value="USER">Standard User</option>
                    <option value="ADMIN">Administrator</option>
                  </select>
                </div>
                <DialogFooter className="pt-4">
                  <Button type="submit" className="bg-[#6366f1] hover:bg-[#4f46e5] w-full">Create User Account</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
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
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-slate-800/30 transition-colors">
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-4">
                        <div className="h-10 w-10 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold border border-indigo-500/30 uppercase">
                          {user.name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-white">{user.name}</p>
                          <p className="text-xs text-slate-500">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      {user.role === 'ADMIN' ? (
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
                        {user.status}
                      </Badge>
                    </td>
                    <td className="px-8 py-5 text-xs text-slate-500 font-medium">
                      {user.joined}
                    </td>
                    <td className="px-8 py-5 text-right">
                      <div className="flex justify-end gap-2">
                        <Button 
                          onClick={() => handleDeleteUser(user.id, user.name)}
                          variant="ghost" 
                          size="sm" 
                          className={`h-8 w-8 p-0 ${user.name === 'Hardeep' ? 'text-slate-700 cursor-not-allowed' : 'text-rose-500 hover:bg-rose-500/10'}`}
                          disabled={user.name === 'Hardeep'}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-slate-500 hover:text-white hover:bg-slate-800">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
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
  );
}
