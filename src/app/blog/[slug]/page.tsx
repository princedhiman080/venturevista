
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
  MessageCircle,
  List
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
    toc: [
      { id: 'automation', label: '1. Leverage Automation' },
      { id: 'retention', label: '2. Customer Retention' },
      { id: 'digital', label: '3. Digital Footprint' },
      { id: 'culture', label: '4. Team Culture' },
      { id: 'faqs', label: 'Frequently Asked Questions' },
    ],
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
                <Calendar className="h-4 w-4" />
                <span>{post.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>{post.readTime}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {post.tags.slice(0, 3).map(tag => (
                  <span key={tag} className="text-[10px] uppercase tracking-wider text-primary">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-12 max-w-6xl">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Sidebar (Left) */}
            <aside className="w-full lg:w-64 shrink-0 order-2 lg:order-1">
              <div className="sticky top-24 space-y-8">
                {/* Table of Contents */}
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                  <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <List className="h-4 w-4" /> Table of Contents
                  </h3>
                  <nav className="space-y-3">
                    {post.toc.map((item) => (
                      <a 
                        key={item.id} 
                        href={`#${item.id}`} 
                        className="block text-sm text-slate-500 hover:text-primary font-medium transition-colors"
                      >
                        {item.label}
                      </a>
                    ))}
                  </nav>
                </div>

                {/* Social Share */}
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                  <h3 className="font-bold text-slate-900 mb-4 text-sm uppercase tracking-widest">Share Article</h3>
                  <div className="flex gap-3">
                    <Button variant="outline" size="icon" className="h-10 w-10 rounded-full border-slate-200 hover:bg-slate-50"><Facebook className="h-5 w-5" /></Button>
                    <Button variant="outline" size="icon" className="h-10 w-10 rounded-full border-slate-200 hover:bg-slate-50"><Twitter className="h-5 w-5" /></Button>
                    <Button variant="outline" size="icon" className="h-10 w-10 rounded-full border-slate-200 hover:bg-slate-50"><Linkedin className="h-5 w-5" /></Button>
                  </div>
                </div>
              </div>
            </aside>

            {/* Main Content Area (Right) */}
            <div className="flex-1 order-1 lg:order-2">
              <div className="relative h-[300px] md:h-[500px] w-full rounded-3xl overflow-hidden mb-12 shadow-sm border">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              <article 
                className="prose prose-slate prose-lg max-w-none text-slate-600 leading-relaxed space-y-8 mb-20"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />

              {/* FAQs Section */}
              <div id="faqs" className="pt-12 border-t">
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
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
