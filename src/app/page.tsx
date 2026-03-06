
import { Navbar } from '@/components/layout/Navbar';
import { Hero } from '@/components/home/Hero';
import { Footer } from '@/components/layout/Footer';
import { ListingCard } from '@/components/listings/ListingCard';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, Star, Globe, ShieldCheck, Zap, Grid, BookOpen } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const featuredListings = [
  { id: '1', title: 'The Modern Bistro', businessName: 'The Modern Bistro', shortDescription: 'An upscale dining experience in the heart of the city with locally sourced ingredients.', locationId: 'new-york', featuredImage: 'https://picsum.photos/seed/biz1/600/400', phone: '+1 212-555-0123', categoryId: 'restaurants' },
  { id: '2', title: 'Cloud Tech Solutions', businessName: 'Cloud Tech Solutions', shortDescription: 'Leading cloud infrastructure and cybersecurity services for enterprise clients.', locationId: 'london', featuredImage: 'https://picsum.photos/seed/biz2/600/400', phone: '+44 20 7946 0123', categoryId: 'tech' },
  { id: '3', title: 'Grand Plaza Hotel', businessName: 'Grand Plaza Hotel', shortDescription: 'Five-star luxury accommodation with panoramic city views and world-class spa.', locationId: 'tokyo', featuredImage: 'https://picsum.photos/seed/biz3/600/400', phone: '+81 3-5555-0123', categoryId: 'hotels' },
];

const categories = [
  { id: 'restaurants', name: 'Restaurants', icon: Star, count: 1250 },
  { id: 'hotels', name: 'Hotels', icon: Globe, count: 840 },
  { id: 'dentists', name: 'Dentists', icon: ShieldCheck, count: 420 },
  { id: 'automotive', name: 'Automotive', icon: Zap, count: 610 },
  { id: 'beauty', name: 'Beauty & Spa', icon: Star, count: 330 },
  { id: 'real-estate', name: 'Real Estate', icon: Zap, count: 980 },
];

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />

        {/* Popular Categories */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">Explore Popular Categories</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">Find exactly what you need by browsing our most popular business categories.</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {categories.map((cat) => (
                <Link key={cat.id} href={`/${cat.id}/all`}>
                  <Card className="hover:border-primary transition-all cursor-pointer group h-full">
                    <CardContent className="p-6 flex flex-col items-center text-center">
                      <div className="p-4 rounded-full bg-secondary group-hover:bg-primary group-hover:text-white transition-colors mb-4">
                        <cat.icon className="h-6 w-6" />
                      </div>
                      <h3 className="font-bold text-sm mb-1">{cat.name}</h3>
                      <span className="text-xs text-muted-foreground">{cat.count}+ Listings</span>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Listings */}
        <section className="py-20 bg-slate-50">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">Featured Businesses</h2>
                <p className="text-muted-foreground max-w-xl">Hand-picked top-rated businesses that provide exceptional services and quality products.</p>
              </div>
              <Link href="/all/all">
                <Button variant="outline" className="rounded-xl border-primary text-primary hover:bg-primary hover:text-white font-bold transition-all h-12 px-8">
                  View All Listings
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-6 max-w-5xl mx-auto">
              {featuredListings.map((listing) => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 relative overflow-hidden bg-primary text-white">
          <div className="container mx-auto px-4 relative z-10 flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1 text-center lg:text-left">
              <h2 className="text-4xl md:text-5xl font-bold font-headline mb-6">List Your Business Today</h2>
              <p className="text-xl text-primary-foreground/90 mb-10 max-w-2xl">
                Get more visibility, reach new customers, and grow your brand with VentureVista. Join thousands of successful business owners.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link href="/dashboard/user/add-listing">
                  <Button size="lg" className="bg-white text-primary hover:bg-slate-100 font-bold px-8 rounded-xl h-14 text-lg">
                    Get Started Now
                  </Button>
                </Link>
                <Link href="/about">
                  <Button size="lg" variant="ghost" className="border border-white text-white hover:bg-white/10 px-8 rounded-xl h-14 text-lg bg-transparent">
                    Learn More
                  </Button>
                </Link>
              </div>
            </div>
            <div className="flex-1 relative w-full h-[300px] lg:h-[400px]">
              <div className="absolute inset-0 bg-white/10 backdrop-blur-3xl rounded-3xl" />
              <div className="absolute inset-4 border-2 border-dashed border-white/20 rounded-2xl flex items-center justify-center p-8 text-center">
                <div>
                  <div className="h-20 w-20 bg-accent rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl">
                    <Zap className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">90% Reach Increase</h3>
                  <p className="text-primary-foreground/80">Average reach increase for new listings in the first 30 days.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Blog Preview */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold font-headline text-slate-900">Latest from our Blog</h2>
              <Link href="/blog" className="text-primary font-bold flex items-center gap-2 hover:underline">
                View All <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="overflow-hidden border-none bg-slate-50 hover:bg-slate-100 transition-colors">
                  <div className="relative h-48">
                    <Image
                      src={`https://picsum.photos/seed/blog${i}/800/600`}
                      alt="Blog Post"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <CardContent className="p-6">
                    <span className="text-xs font-bold text-accent uppercase tracking-widest mb-2 block">Business Strategy</span>
                    <h3 className="text-xl font-bold font-headline mb-3 hover:text-primary transition-colors cursor-pointer text-slate-900">
                      How to scale your small business in 2024
                    </h3>
                    <p className="text-muted-foreground text-sm line-clamp-2 mb-4 font-medium">
                      Discover the latest trends and techniques to grow your audience and increase revenue in the modern marketplace.
                    </p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground font-bold">
                      <BookOpen className="h-3 w-3" />
                      <span>5 min read</span>
                      <span className="mx-1">•</span>
                      <span>Oct 24, 2024</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
