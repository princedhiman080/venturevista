'use client';

import React, { useState, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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
  Image as ImageIcon,
  ArrowLeft,
  Bold,
  Italic,
  List as ListIcon,
  Link as LinkIcon,
  Heading1,
  Heading2,
  Type,
  PlusCircle,
  MinusCircle,
  Upload
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface FAQ {
  question: string;
  answer: string;
}

interface Post {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  keywords: string;
  date: string;
  author: string;
  image: string;
  status: 'LIVE' | 'DRAFT';
  faqs: FAQ[];
}

const initialPosts: Post[] = [
  {
    id: '1',
    title: 'How to scale your small business in 2024',
    excerpt: 'Discover the latest trends and techniques to grow your audience and increase revenue in the modern marketplace.',
    content: 'Scaling a business is a monumental task that requires careful planning...',
    category: 'BUSINESS',
    keywords: 'business, scale, growth, 2024',
    date: 'Oct 21, 2024',
    author: 'Hardeep',
    image: 'https://picsum.photos/seed/blog-admin1/600/400',
    status: 'LIVE',
    faqs: [
      { question: 'What is scaling?', answer: 'Scaling is increasing revenue without increasing costs at the same rate.' }
    ]
  },
  {
    id: '2',
    title: 'Digital Marketing Strategies for Success',
    excerpt: 'Learn why digital presence is more important than ever for local and global businesses alike.',
    content: 'In the digital age, your presence is your storefront...',
    category: 'MARKETING',
    keywords: 'marketing, digital, strategies',
    date: 'Oct 22, 2024',
    author: 'Hardeep',
    image: 'https://picsum.photos/seed/blog-admin2/600/400',
    status: 'LIVE',
    faqs: []
  }
];

export default function AdminBlogPage() {
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [view, setView] = useState<'LIST' | 'EDITOR'>('LIST');
  const [editingPost, setEditingPost] = useState<Post | null>(null);

  // Form State
  const [formData, setFormData] = useState<Omit<Post, 'id' | 'date' | 'author' | 'image'>>({
    title: '',
    excerpt: '',
    content: '',
    category: 'BUSINESS',
    keywords: '',
    status: 'LIVE',
    faqs: [{ question: '', answer: '' }]
  });

  const [currentImageUrl, setCurrentImageUrl] = useState('');

  const handleOpenCreate = () => {
    setEditingPost(null);
    setFormData({ 
      title: '', 
      excerpt: '', 
      content: '', 
      category: 'BUSINESS', 
      keywords: '', 
      status: 'LIVE',
      faqs: [{ question: '', answer: '' }]
    });
    setCurrentImageUrl('');
    setView('EDITOR');
  };

  const handleOpenEdit = (post: Post) => {
    setEditingPost(post);
    setFormData({ 
      title: post.title, 
      excerpt: post.excerpt, 
      content: post.content,
      category: post.category, 
      keywords: post.keywords,
      status: post.status,
      faqs: post.faqs.length > 0 ? post.faqs : [{ question: '', answer: '' }]
    });
    setCurrentImageUrl(post.image);
    setView('EDITOR');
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
        ...formData,
        image: currentImageUrl || p.image
      } : p));
      toast({ title: "Post Updated", description: "Changes have been saved successfully." });
    } else {
      const newPost: Post = {
        id: Date.now().toString(),
        ...formData,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        author: 'Hardeep',
        image: currentImageUrl || `https://picsum.photos/seed/blog-new-${Date.now()}/600/400`,
      };
      setPosts([newPost, ...posts]);
      toast({ title: "Post Created", description: "Your new article is now live." });
    }
    setView('LIST');
  };

  const addFaq = () => {
    setFormData({ ...formData, faqs: [...formData.faqs, { question: '', answer: '' }] });
  };

  const removeFaq = (index: number) => {
    const newFaqs = [...formData.faqs];
    newFaqs.splice(index, 1);
    setFormData({ ...formData, faqs: newFaqs });
  };

  const handleFaqChange = (index: number, field: keyof FAQ, value: string) => {
    const newFaqs = [...formData.faqs];
    newFaqs[index][field] = value;
    setFormData({ ...formData, faqs: newFaqs });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // In a real app, you'd upload this to a server
      // For this prototype, we'll simulate an upload with a placeholder
      setCurrentImageUrl(`https://picsum.photos/seed/${file.name}/1200/800`);
      toast({
        title: "Image Uploaded",
        description: `${file.name} has been processed.`,
      });
    }
  };

  if (view === 'EDITOR') {
    return (
      <div className="bg-[#0f172a] min-h-screen text-slate-200 p-8 rounded-3xl">
        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button 
              variant="ghost" 
              onClick={() => setView('LIST')}
              className="text-slate-400 hover:text-white"
            >
              <ArrowLeft className="h-5 w-5 mr-2" /> Back
            </Button>
            <h1 className="text-3xl font-bold text-white">
              {editingPost ? 'Edit Blog Post' : 'Create New Post'}
            </h1>
          </div>
          <div className="flex gap-3">
            <Button 
              variant="ghost" 
              onClick={() => setView('LIST')}
              className="text-slate-400"
            >
              Cancel
            </Button>
            <Button 
              onClick={handleSave}
              className="bg-[#6366f1] hover:bg-[#4f46e5] text-white font-bold h-12 rounded-xl px-8 gap-2"
            >
              <Save className="h-4 w-4" /> 
              {editingPost ? 'Update Post' : 'Publish Post'}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="bg-[#1e293b] border-slate-800 rounded-2xl overflow-hidden shadow-xl">
              <CardHeader className="border-b border-slate-800 bg-slate-800/20">
                <CardTitle className="text-lg flex items-center gap-2 text-white">
                  <Type className="h-5 w-5 text-[#6366f1]" /> Core Content
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8 space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400">Article Title</label>
                  <Input 
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                    placeholder="Enter a compelling title..." 
                    className="bg-[#0f172a] border-slate-700 h-14 rounded-xl text-lg font-bold"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400">Content Editor</label>
                  <div className="border border-slate-700 rounded-xl overflow-hidden bg-[#0f172a]">
                    <div className="flex items-center gap-1 p-2 border-b border-slate-700 bg-slate-800/50">
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-slate-400 hover:text-white"><Heading1 className="h-4 w-4" /></Button>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-slate-400 hover:text-white"><Heading2 className="h-4 w-4" /></Button>
                      <div className="w-px h-4 bg-slate-700 mx-1" />
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-slate-400 hover:text-white font-bold"><Bold className="h-4 w-4" /></Button>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-slate-400 hover:text-white italic"><Italic className="h-4 w-4" /></Button>
                      <div className="w-px h-4 bg-slate-700 mx-1" />
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-slate-400 hover:text-white"><ListIcon className="h-4 w-4" /></Button>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-slate-400 hover:text-white"><LinkIcon className="h-4 w-4" /></Button>
                    </div>
                    <Textarea 
                      value={formData.content}
                      onChange={(e) => setFormData({...formData, content: e.target.value})}
                      placeholder="Start writing your masterpiece..." 
                      className="border-none min-h-[400px] resize-none focus-visible:ring-0 p-6 text-lg leading-relaxed"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-[#1e293b] border-slate-800 rounded-2xl overflow-hidden shadow-xl">
              <CardHeader className="border-b border-slate-800 bg-slate-800/20">
                <CardTitle className="text-lg flex items-center gap-2 text-white">
                  <PlusCircle className="h-5 w-5 text-[#6366f1]" /> Frequently Asked Questions
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8 space-y-6">
                {formData.faqs.map((faq, index) => (
                  <div key={index} className="p-6 bg-[#0f172a] rounded-2xl border border-slate-700 space-y-4 relative group">
                    <Button 
                      onClick={() => removeFaq(index)}
                      variant="ghost" 
                      size="sm" 
                      className="absolute top-4 right-4 text-rose-500 hover:bg-rose-500/10"
                    >
                      <MinusCircle className="h-4 w-4" />
                    </Button>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase">Question {index + 1}</label>
                      <Input 
                        value={faq.question}
                        onChange={(e) => handleFaqChange(index, 'question', e.target.value)}
                        placeholder="e.g. Is this service free?" 
                        className="bg-[#1e293b] border-slate-700"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase">Answer</label>
                      <Textarea 
                        value={faq.answer}
                        onChange={(e) => handleFaqChange(index, 'answer', e.target.value)}
                        placeholder="Provide the answer here..." 
                        className="bg-[#1e293b] border-slate-700 min-h-[80px]"
                      />
                    </div>
                  </div>
                ))}
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={addFaq}
                  className="w-full border-dashed border-slate-700 h-14 hover:bg-slate-800 rounded-xl text-slate-400"
                >
                  <Plus className="h-4 w-4 mr-2" /> Add FAQ Item
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar Area */}
          <div className="space-y-6">
            <Card className="bg-[#1e293b] border-slate-800 rounded-2xl overflow-hidden shadow-xl">
              <CardHeader className="border-b border-slate-800 bg-slate-800/20">
                <CardTitle className="text-lg text-white">Publishing Settings</CardTitle>
              </CardHeader>
              <CardContent className="p-8 space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400">Category</label>
                  <select 
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                    className="w-full bg-[#0f172a] border-slate-700 h-12 rounded-xl px-3 outline-none focus:ring-2 focus:ring-[#6366f1]"
                  >
                    <option value="BUSINESS">BUSINESS</option>
                    <option value="MARKETING">MARKETING</option>
                    <option value="STRATEGY">STRATEGY</option>
                    <option value="SEO">SEO</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400">Status</label>
                  <select 
                    value={formData.status}
                    onChange={(e) => setFormData({...formData, status: e.target.value as any})}
                    className="w-full bg-[#0f172a] border-slate-700 h-12 rounded-xl px-3 outline-none focus:ring-2 focus:ring-[#6366f1]"
                  >
                    <option value="LIVE">LIVE (Public)</option>
                    <option value="DRAFT">DRAFT (Private)</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400">Keywords (SEO)</label>
                  <Input 
                    value={formData.keywords}
                    onChange={(e) => setFormData({...formData, keywords: e.target.value})}
                    placeholder="tag1, tag2, tag3" 
                    className="bg-[#0f172a] border-slate-700"
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-[#1e293b] border-slate-800 rounded-2xl overflow-hidden shadow-xl">
              <CardHeader className="border-b border-slate-800 bg-slate-800/20">
                <CardTitle className="text-lg text-white">Media & Summary</CardTitle>
              </CardHeader>
              <CardContent className="p-8 space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400">Featured Image</label>
                  <div className="flex gap-2">
                    <Input 
                      placeholder="https://images.unsplash..." 
                      className="bg-[#0f172a] border-slate-700 flex-1"
                      value={currentImageUrl}
                      onChange={(e) => setCurrentImageUrl(e.target.value)}
                    />
                    <input 
                      type="file" 
                      ref={fileInputRef} 
                      className="hidden" 
                      accept="image/*"
                      onChange={handleFileUpload}
                    />
                    <Button 
                      variant="outline" 
                      className="shrink-0 border-slate-700 bg-[#1e293b] hover:bg-slate-800"
                      onClick={() => fileInputRef.current?.click()}
                      title="Upload Image"
                    >
                      <Upload className="h-4 w-4" />
                    </Button>
                  </div>
                  {currentImageUrl && (
                    <div className="mt-2 rounded-xl overflow-hidden border border-slate-700 bg-[#0f172a]">
                      <img src={currentImageUrl} alt="Preview" className="w-full h-32 object-cover" />
                    </div>
                  )}
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400">Summary / Excerpt</label>
                  <Textarea 
                    value={formData.excerpt}
                    onChange={(e) => setFormData({...formData, excerpt: e.target.value})}
                    placeholder="Short meta description..." 
                    className="bg-[#0f172a] border-slate-700 min-h-[120px]"
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0f172a] min-h-screen text-slate-200 p-8 rounded-3xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">News & Blog</h1>
          <p className="text-slate-400">Create and manage articles for the VentureVista blog</p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="relative hidden md:block w-64">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
            <Input placeholder="Search articles..." className="bg-[#1e293b] border-slate-700 pl-10 h-11 rounded-xl" />
          </div>
          <Button 
            onClick={handleOpenCreate}
            className="bg-[#6366f1] hover:bg-[#4f46e5] text-white font-bold h-12 rounded-xl px-6 gap-2"
          >
            <Plus className="h-4 w-4" /> Create New Post
          </Button>
        </div>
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
                      <span className="text-xs font-bold text-slate-300">Hardeep</span>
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
