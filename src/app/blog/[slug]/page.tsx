
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Calendar, User, Clock, ArrowLeft, Share2, Facebook, Twitter, Linkedin } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

// In a real app, this would come from a database
const blogPosts = {
  'scale-your-small-business-2024': {
    title: 'How to scale your small business in 2024',
    content: `
      <p>Scaling a business is a monumental task that requires careful planning, strategic investment, and a deep understanding of your market. As we navigate through 2024, the landscape for small businesses is more dynamic than ever, influenced by rapid technological advancements and changing consumer behaviors.</p>
      
      <h3>1. Leverage Automation and AI</h3>
      <p>In 2024, automation is no longer just for large corporations. Small businesses can now access powerful tools to automate repetitive tasks, from email marketing to inventory management. This frees up your team to focus on high-value creative and strategic work.</p>
      
      <h3>2. Focus on Customer Retention</h3>
      <p>While acquiring new customers is important, retaining existing ones is far more cost-effective. Implementing a robust CRM system and loyalty programs can significantly increase the lifetime value of your customers.</p>
      
      <h3>3. Expand Your Digital Footprint</h3>
      <p>Your online presence is your modern storefront. Ensure your website is optimized for mobile, has fast loading speeds, and provides an excellent user experience. Investing in SEO and content marketing will help you reach a broader audience organically.</p>
      
      <h3>4. Build a Strong Team Culture</h3>
      <p>As you scale, your company culture becomes the glue that holds everything together. Hire people who align with your values and provide them with the tools and autonomy they need to succeed.</p>
    `,
    category: 'Business Strategy',
    author: 'Admin',
    date: 'Oct 24, 2024',
    image: 'https://picsum.photos/seed/blog1/1200/800',
    readTime: '5 min read'
  },
  'top-10-marketing-trends': {
    title: 'Top 10 Marketing Trends for Local Services',
    content: `
      <p>Local marketing is undergoing a significant transformation. To stay relevant, local businesses must adapt to how modern consumers search for and interact with services in their immediate vicinity.</p>
      
      <h3>Hyper-Local SEO</h3>
      <p>Consumers are increasingly using "near me" searches. Optimizing your business for hyper-local keywords and ensuring your Google Business Profile is up-to-date is crucial.</p>
      
      <h3>Video Content for Social Media</h3>
      <p>Short-form video content on platforms like TikTok and Instagram Reels is a powerful way to showcase your services and build trust with your local community.</p>
      
      <h3>Personalized Email Campaigns</h3>
      <p>Generic emails are often ignored. Using customer data to personalize your communications can lead to much higher engagement and conversion rates.</p>
    `,
    category: 'Marketing',
    author: 'Marketing Team',
    date: 'Oct 22, 2024',
    image: 'https://picsum.photos/seed/blog2/1200/800',
    readTime: '8 min read'
  }
};

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = blogPosts[slug as keyof typeof blogPosts] || blogPosts['scale-your-small-business-2024'];

  return (
    <>
      <Navbar />
      <main className="bg-white">
        {/* Hero Section */}
        <div className="relative h-[400px] md:h-[500px] w-full">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="container mx-auto px-4 text-center text-white">
              <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-bold text-white/80 hover:text-white mb-6 transition-colors">
                <ArrowLeft className="h-4 w-4" /> Back to Blog
              </Link>
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold font-headline mb-6 max-w-4xl mx-auto leading-tight">
                {post.title}
              </h1>
              <div className="flex flex-wrap items-center justify-center gap-6 text-sm md:text-base font-medium text-white/90">
                <div className="flex items-center gap-2">
                  <User className="h-5 w-5 text-primary" />
                  <span>{post.author}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  <span>{post.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-primary" />
                  <span>{post.readTime}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <article className="container mx-auto px-4 py-16">
          <div className="max-w-3xl mx-auto">
            {/* Share Buttons */}
            <div className="flex items-center justify-between mb-10 pb-6 border-b">
              <span className="text-sm font-bold uppercase tracking-widest text-primary">{post.category}</span>
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider hidden sm:block">Share:</span>
                <Button variant="outline" size="icon" className="h-9 w-9 rounded-full"><Facebook className="h-4 w-4" /></Button>
                <Button variant="outline" size="icon" className="h-9 w-9 rounded-full"><Twitter className="h-4 w-4" /></Button>
                <Button variant="outline" size="icon" className="h-9 w-9 rounded-full"><Linkedin className="h-4 w-4" /></Button>
                <Button variant="outline" size="icon" className="h-9 w-9 rounded-full"><Share2 className="h-4 w-4" /></Button>
              </div>
            </div>

            {/* Content */}
            <div 
              className="prose prose-slate prose-lg max-w-none text-muted-foreground leading-relaxed space-y-6"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            {/* Tags/Categories */}
            <div className="mt-16 pt-8 border-t flex flex-wrap gap-2">
              <span className="text-sm font-bold mr-2">Tags:</span>
              {['Business', 'Growth', 'Strategy', '2024'].map(tag => (
                <span key={tag} className="px-3 py-1 bg-secondary rounded-full text-xs font-medium hover:bg-primary hover:text-white transition-colors cursor-pointer">
                  #{tag}
                </span>
              ))}
            </div>

            {/* Author Bio */}
            <div className="mt-16 p-8 bg-slate-50 rounded-3xl flex flex-col md:flex-row items-center gap-8">
              <div className="h-24 w-24 rounded-full bg-primary flex-shrink-0 flex items-center justify-center text-white text-3xl font-bold">
                {post.author[0]}
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2">Written by {post.author}</h4>
                <p className="text-muted-foreground leading-relaxed">
                  Our team of experts is dedicated to providing you with the best insights and tools to help your business succeed in today's competitive landscape.
                </p>
              </div>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
