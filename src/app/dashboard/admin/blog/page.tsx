'use client';

import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { 
  FileText, 
  Plus, 
  Edit2, 
  Trash2, 
  Globe, 
  Search, 
  X,
  Save,
  Image as ImageIcon
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { useToast } from '@/hooks/use-toast';

interface Post {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  author: string;
  image: string;
  status: 'LIVE' | 'DRAFT';
}

const initialPosts: Post[] = [
  {
    id: '1',
    title: 'How to scale your small business in 2024',
    excerpt: 'Discover the latest trends and techniques to grow your audience and increase revenue in the modern marketplace.',
    category: 'BUSINESS',
    date: 'Oct 21, 2024',
    author: 'Hardeep',
    image: 'https://picsum.photos/seed/blog-admin1/600/400',
    status: 'LIVE'
  },
  {
    id: '2',
    title: 'Digital Marketing Strategies for Success',
    excerpt: 'Learn why digital presence is more important than ever for local and global businesses alike.',
    category: 'MARKETING',
    date: 'Oct 22, 2024',
    author: 'Hardeep',
    image: 'https://picsum.photos/seed/blog-admin2/600/400',
    status: 'LIVE'
  }
];

export default function AdminBlogPage() {
  const { toast } = useToast();
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<Post | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    category: 'BUSINESS',
    status: 'LIVE' as 'LIVE' | 'DRAFT'
  });

  const handleOpenCreate = () => {
    setEditingPost(null);
    setFormData({ title: '', excerpt: '', category: 'BUSINESS', status: 'LIVE' });
    setIsDialogOpen(true);
  };

  const handleOpenEdit = (post: Post) => {
    setEditingPost(post);
    setFormData({ 
      title: post.title, 
      excerpt: post.excerpt, 
      category: post.category, 
      status: post.status 
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    setPosts(posts.filter(p => p.id !== id));
    toast({
      title: "Post Deleted",
      description: "The article has been permanently removed.",
      variant: "destructive"
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingPost) {
      setPosts(posts.map(p => p.id === editingPost.id ? { 
        ...p, 
        ...formData 
      } : p));
      toast({ title: "Post Updated", description: "Changes have been saved successfully." });
    } else {
      const newPost: Post = {
        id: Date.now().toString(),
        ...formData,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        author: 'Hardeep',
        image: `https://picsum.photos/seed/blog-new-${Date.now()}/600/400`,
      };
      setPosts([newPost, ...posts]);
      toast({ title: "Post Created", description: "Your new article is now live." });
    }
    setIsDialogOpen(false);
  };

  return (
    <div className="bg-[#0f172a] min-h-screen text-slate-200 p-8 rounded-3xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">News & Blog</h1>
          <p className="text-slate-400">Create and manage articles for the VentureVista blog</p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button 
              onClick={handleOpenCreate}
              className="bg-[#6366f1] hover:bg-[#4f46e5] text-white font-bold h-12 rounded-xl px-6 gap-2"
            >
              <Plus className="h-4 w-4" /> Create New Post
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-[#1e293b] border-slate-800 text-white max-w-2xl">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold">{editingPost ? 'Edit Blog Post' : 'Create New Post'}</DialogTitle>
              <DialogDescription className="text-slate-400">
                Fill in the details below to publish your article.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSave} className="space-y-6 py-4">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-400">Article Title</label>
                <Input 
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  placeholder="e.g. 10 Tips for Business Growth" 
                  className="bg-[#0f172a] border-slate-700 h-12 rounded-xl"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400">Category</label>
                  <Input 
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value.toUpperCase()})}
                    placeholder="BUSINESS, MARKETING, etc." 
                    className="bg-[#0f172a] border-slate-700 h-12 rounded-xl"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400">Status</label>
                  <select 
                    value={formData.status}
                    onChange={(e) => setFormData({...formData, status: e.target.value as any})}
                    className="w-full bg-[#0f172a] border-slate-700 h-12 rounded-xl px-3 outline-none focus:ring-2 focus:ring-[#6366f1]"
                  >
                    <option value="LIVE">LIVE</option>
                    <option value="DRAFT">DRAFT</option>
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-400">Summary / Excerpt</label>
                <Textarea 
                  value={formData.excerpt}
                  onChange={(e) => setFormData({...formData, excerpt: e.target.value})}
                  placeholder="A short summary of the post..." 
                  className="bg-[#0f172a] border-slate-700 min-h-[100px] rounded-xl"
                  required
                />
              </div>
              <DialogFooter>
                <Button type="button" variant="ghost" onClick={() => setIsDialogOpen(false)} className="text-slate-400 hover:text-white">Cancel</Button>
                <Button type="submit" className="bg-[#6366f1] hover:bg-[#4f46e5] px-8 rounded-xl font-bold">
                  {editingPost ? 'Save Changes' : 'Publish Post'}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {posts.length === 0 ? (
          <div className="text-center py-20 bg-[#1e293b] rounded-3xl border border-dashed border-slate-700">
            <FileText className="h-12 w-12 text-slate-600 mx-auto mb-4" />
            <p className="text-slate-500 font-medium">No blog posts found. Create your first one!</p>
          </div>
        ) : (
          posts.map((post) => (
            <Card key={post.id} className="bg-[#1e293b] border-slate-800 rounded-2xl overflow-hidden hover:border-[#6366f1]/50 transition-colors group">
              <CardContent className="p-0 flex flex-col md:flex-row">
                <div className="w-full md:w-64 h-48 md:h-auto relative shrink-0">
                  <img src={post.image} alt="Post" className="w-full h-full object-cover" />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-[#6366f1] text-white border-none text-[10px] font-bold">{post.category}</Badge>
                  </div>
                </div>
                <div className="flex-1 p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-widest">
                        <Globe className="h-3 w-3" /> Published {post.date}
                      </div>
                      <div className="flex gap-2">
                        <Button 
                          onClick={() => handleOpenEdit(post)}
                          variant="ghost" 
                          size="sm" 
                          className="h-8 w-8 p-0 text-slate-400 hover:text-white hover:bg-slate-800"
                        >
                          <Edit2 className="h-4 w-4" />
                        </Button>
                        <Button 
                          onClick={() => handleDelete(post.id)}
                          variant="ghost" 
                          size="sm" 
                          className="h-8 w-8 p-0 text-rose-500 hover:bg-rose-500/10"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-white group-hover:text-[#6366f1] transition-colors mb-3">
                      {post.title}
                    </h3>
                    <p className="text-slate-400 text-sm line-clamp-2 mb-6">
                      {post.excerpt}
                    </p>
                  </div>
                  <div className="flex items-center justify-between border-t border-slate-800 pt-6">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-[10px] font-bold">H</div>
                      <span className="text-xs font-bold text-slate-300">{post.author}</span>
                    </div>
                    <Badge 
                      variant="outline" 
                      className={post.status === 'LIVE' ? "border-emerald-500/20 text-emerald-500 bg-emerald-500/5 font-bold" : "border-slate-500/20 text-slate-500 bg-slate-500/5 font-bold"}
                    >
                      {post.status}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
