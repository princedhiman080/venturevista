
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BookOpen, Calendar, User, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const blogPosts = [
  {
    id: '1',
    title: 'How to scale your small business in 2024',
    slug: 'scale-your-small-business-2024',
    excerpt: 'Discover the latest trends and techniques to grow your audience and increase revenue in the modern marketplace.',
    category: 'Business Strategy',
    author: 'Admin',
    date: 'Oct 24, 2024',
    image: 'https://picsum.photos/seed/blog1/800/600',
    readTime: '5 min read'
  },
  {
    id: '2',
    title: 'Top 10 Marketing Trends for Local Services',
    slug: 'top-10-marketing-trends',
    excerpt: 'Stay ahead of the competition by implementing these cutting-edge marketing strategies tailored for local businesses.',
    category: 'Marketing',
    author: 'Marketing Team',
    date: 'Oct 22, 2024',
    image: 'https://picsum.photos/seed/blog2/800/600',
    readTime: '8 min read'
  },
  {
    id: '3',
    title: 'The Importance of SEO for Your Business Listing',
    slug: 'seo-importance-business-listing',
    excerpt: 'Learn why search engine optimization is the secret weapon for getting your business discovered by local customers.',
    category: 'SEO',
    author: 'SEO Expert',
    date: 'Oct 20, 2024',
    image: 'https://picsum.photos/seed/blog3/800/600',
    readTime: '6 min read'
  },
  {
    id: '4',
    title: 'Effective Customer Relationship Management',
    slug: 'effective-crm-strategies',
    excerpt: 'Building lasting relationships with your clients is the foundation of any successful long-term business venture.',
    category: 'Management',
    author: 'Business Consultant',
    date: 'Oct 18, 2024',
    image: 'https://picsum.photos/seed/blog4/800/600',
    readTime: '10 min read'
  }
];

export default function BlogListingPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        {/* Header */}
        <div className="bg-slate-900 py-20 text-white">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold font-headline mb-6">VentureVista Blog</h1>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Insights, tips, and strategies to help you navigate the world of global business and local services.
            </p>
          </div>
        </div>

        {/* Blog Grid */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10">
              {blogPosts.map((post) => (
                <Card key={post.id} className="overflow-hidden border-none shadow-md hover:shadow-xl transition-all group bg-white rounded-3xl">
                  <div className="relative h-64 md:h-80 overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-primary text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  <CardContent className="p-8">
                    <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        <span>{post.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        <span>{post.author}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <BookOpen className="h-3 w-3" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                    <h2 className="text-2xl font-bold font-headline mb-4 group-hover:text-primary transition-colors">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h2>
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      {post.excerpt}
                    </p>
                    <Link href={`/blog/${post.slug}`}>
                      <Button variant="ghost" className="p-0 text-primary font-bold hover:bg-transparent group/btn">
                        Read More <ArrowRight className="h-4 w-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Newsletter */}
            <div className="mt-20 p-10 bg-accent rounded-3xl text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
              <div className="max-w-md">
                <h3 className="text-2xl font-bold font-headline mb-2">Subscribe to our newsletter</h3>
                <p className="text-accent-foreground/90">Get the latest business tips and directory updates delivered straight to your inbox.</p>
              </div>
              <div className="flex w-full md:w-auto gap-2">
                <input 
                  type="email" 
                  placeholder="Your email address" 
                  className="bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 flex-1 md:w-64"
                />
                <Button className="bg-white text-accent hover:bg-slate-100 font-bold px-6 py-3 h-auto">Join Now</Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
