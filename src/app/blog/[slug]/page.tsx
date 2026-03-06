
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { 
  Calendar, 
  User, 
  Clock, 
  ArrowLeft, 
  Share2, 
  Facebook, 
  Twitter, 
  Linkedin,
  MessageCircle
} from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Image from 'next/image';
import Link from 'next/link';

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

const blogPosts = {
  'scale-your-small-business-2024': {
    title: 'How to scale your small business in 2024',
    content: `
      <p>Scaling a business is a monumental task that requires careful planning, strategic investment, and a deep understanding of your market. As we navigate through 2024, the landscape for small businesses is more dynamic than ever.</p>
      
      <h2 id="automation">1. Leverage Automation and AI</h2>
      <p>In 2024, automation is no longer just for large corporations. Small businesses can now access powerful tools to automate repetitive tasks, from email marketing to inventory management. This frees up your team to focus on high-value creative and strategic work.</p>
      
      <h2 id="retention">2. Focus on Customer Retention</h2>
      <p>While acquiring new customers is important, retaining existing ones is far more cost-effective. Implementing a robust CRM system and loyalty programs can significantly increase the lifetime value of your customers.</p>
      
      <h2 id="digital">3. Expand Your Digital Footprint</h2>
      <p>Your online presence is your modern storefront. Ensure your website is optimized for mobile, has fast loading speeds, and provides an excellent user experience. Investing in SEO and content marketing will help you reach a broader audience organically.</p>
      
      <h2 id="culture">4. Build a Strong Team Culture</h2>
      <p>As you scale, your company culture becomes the glue that holds everything together. Hire people who align with your values and provide them with the tools and autonomy they need to succeed.</p>
    `,
    category: 'Business Strategy',
    author: 'Jaswinder Singh',
    date: 'March 02, 2024',
    image: 'https://picsum.photos/seed/blog1/1200/600',
    readTime: '15 min read',
    tags: ['Headless CMS', 'Ecommerce', 'Development', 'Next.js', 'Shopify'],
    faqs: [
      {
        question: "What is the most important factor in scaling?",
        answer: "Strategy and timing. Moving too fast without a solid foundation (like a good team or efficient processes) can lead to operational failure."
      },
      {
        question: "Is AI necessary for small businesses in 2024?",
        answer: "While not strictly 'necessary' for survival, AI tools provide a significant competitive advantage in efficiency, customer support, and data analysis."
      }
    ]
  }
};

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = blogPosts[slug as keyof typeof blogPosts] || blogPosts['scale-your-small-business-2024'];

  return (
    <>
      <Navbar />
      <main className="bg-white pb-20">
        {/* Header Section */}
        <div className="bg-slate-50 border-b py-12 md:py-20">
          <div className="container mx-auto px-4 max-w-6xl">
            <nav className="flex items-center text-sm font-bold text-muted-foreground mb-6 gap-2">
              <Link href="/blog" className="hover:text-primary transition-colors">Blog</Link>
              <span>/</span>
              <span className="text-primary truncate">{post.title}</span>
            </nav>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold font-headline mb-8 text-slate-900 leading-tight">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-6 text-sm font-bold text-slate-500">
              <div className="flex items-center gap-2">
                <div className="h-10 w-10 rounded-full bg-slate-200 overflow-hidden relative">
                   <Image src="https://picsum.photos/seed/author/100/100" alt={post.author} fill className="object-cover" />
                </div>
                <div>
                  <div className="text-slate-900">{post.author}</div>
                  <div className="text-xs text-slate-400">{post.date} | {post.readTime}</div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {post.tags.map(tag => (
                  <span key={tag} className="text-[10px] uppercase tracking-wider text-primary hover:underline cursor-pointer">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-12 max-w-6xl">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Left Sidebar: TOC & Share */}
            <aside className="w-full lg:w-64 space-y-8 hidden lg:block">
              <div className="bg-slate-50 p-6 rounded-2xl border sticky top-24">
                <h3 className="font-bold text-sm mb-4 uppercase tracking-widest text-slate-900">Table of Contents</h3>
                <nav className="flex flex-col gap-3 text-sm font-medium text-slate-500">
                  <a href="#automation" className="hover:text-primary transition-colors">Understanding Automation</a>
                  <a href="#retention" className="hover:text-primary transition-colors">Customer Retention</a>
                  <a href="#digital" className="hover:text-primary transition-colors">Digital Footprint</a>
                  <a href="#culture" className="hover:text-primary transition-colors">Team Culture</a>
                  <a href="#faqs" className="hover:text-primary transition-colors">FAQs</a>
                </nav>

                <div className="mt-10 pt-8 border-t">
                  <h3 className="font-bold text-xs mb-4 uppercase tracking-widest text-slate-900">Share On:</h3>
                  <div className="flex gap-3">
                    <Button variant="outline" size="icon" className="h-8 w-8 rounded-full border-slate-200"><Facebook className="h-4 w-4" /></Button>
                    <Button variant="outline" size="icon" className="h-8 w-8 rounded-full border-slate-200"><Twitter className="h-4 w-4" /></Button>
                    <Button variant="outline" size="icon" className="h-8 w-8 rounded-full border-slate-200"><Linkedin className="h-4 w-4" /></Button>
                  </div>
                </div>
              </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 max-w-3xl">
              <div className="relative h-[300px] md:h-[450px] w-full rounded-3xl overflow-hidden mb-12 shadow-sm border">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              <article 
                className="prose prose-slate prose-lg max-w-none text-slate-600 leading-relaxed space-y-8"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />

              {/* FAQs Section */}
              <div id="faqs" className="mt-20 pt-12 border-t">
                <h2 className="text-3xl font-extrabold font-headline mb-8 text-slate-900">Frequently Asked Questions</h2>
                <Accordion type="single" collapsible className="w-full">
                  {post.faqs.map((faq, index) => (
                    <AccordionItem key={index} value={`item-${index}`} className="border-b border-slate-100 py-2">
                      <AccordionTrigger className="text-left font-bold text-lg hover:no-underline hover:text-primary transition-colors">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-slate-500 text-base leading-relaxed">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>

              {/* Author Bio */}
              <div className="mt-20 p-10 bg-slate-900 rounded-[2.5rem] text-white flex flex-col md:flex-row items-center gap-8">
                <div className="h-24 w-24 rounded-full bg-accent flex-shrink-0 flex items-center justify-center text-primary text-3xl font-bold border-4 border-white/10">
                  {post.author[0]}
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">Written by {post.author}</h4>
                  <p className="text-slate-400 leading-relaxed font-medium">
                    Industry veteran with over 15 years of experience in business growth and digital transformation. Helping entrepreneurs build sustainable and scalable systems.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
