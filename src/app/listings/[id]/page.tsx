
"use client"

import React, { use } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Phone, 
  MapPin, 
  Globe, 
  Clock, 
  CheckCircle2, 
  MessageSquare, 
  Share2, 
  Star,
  ShieldCheck,
  Calendar,
  ArrowLeft
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface ListingDetailsPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function ListingDetailsPage({ params }: ListingDetailsPageProps) {
  const router = useRouter();
  const { id } = use(params);

  // Mock listing data - in real app, fetch from Firestore
  const listing = {
    id,
    businessName: 'The Modern Bistro',
    title: 'Top rated dining in Chandigarh',
    description: 'The Modern Bistro offers a unique culinary journey with fresh, locally sourced ingredients. Our chefs specialize in contemporary fusion cuisine that delights the senses and satisfies the soul. From intimate dinners to family celebrations, we provide a warm and inviting atmosphere that makes every visit memorable. We take pride in our service and aim for 100% customer satisfaction.',
    category: 'Restaurants',
    location: 'Chandigarh, India',
    featuredImage: 'https://picsum.photos/seed/biz1/1200/800',
    phone: '+91 98765 43210',
    website: 'https://modernbistro.com',
    rating: 4.0,
    ratingCount: 397,
    status: 'APPROVED',
    isVerified: true,
  };

  const cleanPhone = listing.phone.replace(/\s+/g, '').replace('+', '');

  return (
    <>
      <Navbar />
      <main className="bg-slate-50 min-h-screen pb-20">
        {/* Breadcrumbs / Back Button Area */}
        <div className="bg-white border-b py-4">
          <div className="container mx-auto px-4 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs text-muted-foreground uppercase font-bold tracking-widest">
              <Link href="/" className="hover:text-primary transition-colors">Home</Link>
              <span>/</span>
              <span>{listing.category}</span>
              <span>/</span>
              <span className="text-primary">{listing.businessName}</span>
            </div>
            {/* Back Button - Fixed Javascript Error */}
            <Button 
              variant="ghost" 
              size="sm" 
              className="gap-2 font-bold text-slate-600 hover:text-primary"
              onClick={() => router.back()}
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Results
            </Button>
          </div>
        </div>

        {/* Hero Section */}
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content (Left 2/3) */}
            <div className="lg:col-span-2 space-y-8">
              {/* Profile Card */}
              <div className="bg-white rounded-2xl overflow-hidden shadow-sm border">
                <div className="relative h-[300px] md:h-[400px]">
                  <Image
                    src={listing.featuredImage}
                    alt={listing.businessName}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 p-8 text-white w-full">
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <div className="bg-emerald-600 text-white px-2.5 py-1 rounded text-sm font-bold flex items-center gap-1">
                        {listing.rating.toFixed(1)} <Star className="h-3 w-3 fill-white" />
                      </div>
                      {listing.isVerified && (
                        <Badge className="bg-[#007bff] hover:bg-[#007bff] text-white border-none gap-1 py-1">
                          <CheckCircle2 className="h-3 w-3 fill-white text-[#007bff]" />
                          Verified
                        </Badge>
                      )}
                      <Badge variant="secondary" className="bg-white/20 text-white backdrop-blur-md border-none">
                        Top Rated
                      </Badge>
                    </div>
                    <h1 className="text-3xl md:text-4xl font-extrabold font-headline mb-2">{listing.businessName}</h1>
                    <div className="flex items-center gap-2 text-white/80">
                      <MapPin className="h-4 w-4" />
                      <span>{listing.location}</span>
                    </div>
                  </div>
                </div>
                
                <div className="p-8">
                  <div className="flex flex-wrap gap-4 mb-8">
                    <Button asChild className="bg-[#007bff] hover:bg-[#0069d9] text-white rounded-xl gap-2 font-bold px-8 h-12">
                      <a href={`tel:${listing.phone}`}>
                        <Phone className="h-5 w-5" />
                        Call Now
                      </a>
                    </Button>
                    <Button asChild className="bg-[#25d366] hover:bg-[#21bd5c] text-white rounded-xl gap-2 font-bold px-8 h-12">
                      <a href={`https://wa.me/${cleanPhone}`} target="_blank" rel="noopener noreferrer">
                        <MessageSquare className="h-5 w-5" />
                        WhatsApp
                      </a>
                    </Button>
                    <Button variant="outline" className="rounded-xl gap-2 font-bold px-6 h-12 border-slate-200">
                      <Share2 className="h-5 w-5" />
                      Share
                    </Button>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h2 className="text-2xl font-bold font-headline mb-4">About the Business</h2>
                      <p className="text-slate-600 leading-relaxed text-lg">
                        {listing.description}
                      </p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t">
                      <div className="space-y-4">
                        <div className="flex items-center gap-3 text-slate-600">
                          <Globe className="h-5 w-5 text-primary" />
                          <span className="font-medium">{listing.website}</span>
                        </div>
                        <div className="flex items-center gap-3 text-slate-600">
                          <Phone className="h-5 w-5 text-primary" />
                          <span className="font-medium">{listing.phone}</span>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div className="flex items-center gap-3 text-slate-600">
                          <Clock className="h-5 w-5 text-emerald-500" />
                          <span className="font-medium">Open Now: 9:00 AM - 10:00 PM</span>
                        </div>
                        <div className="flex items-center gap-3 text-slate-600">
                          <Calendar className="h-5 w-5 text-primary" />
                          <span className="font-medium">Open All Days</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Reviews Section Placeholder */}
              <div className="bg-white rounded-2xl p-8 shadow-sm border">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-2xl font-bold font-headline">Customer Reviews</h2>
                  <Button variant="outline" className="rounded-xl font-bold">Write a Review</Button>
                </div>
                <div className="text-center py-10 text-slate-400">
                  <Star className="h-12 w-12 mx-auto mb-4 opacity-20" />
                  <p>No reviews yet. Be the first to review this business!</p>
                </div>
              </div>
            </div>

            {/* Sidebar (Right 1/3) */}
            <div className="space-y-8">
              {/* Trust Badge */}
              <div className="bg-primary text-white p-8 rounded-2xl shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <ShieldCheck className="h-24 w-24" />
                </div>
                <div className="relative z-10">
                  <h3 className="text-xl font-bold mb-4 text-accent">Trust Verified</h3>
                  <p className="text-primary-foreground/80 text-sm mb-6 leading-relaxed">
                    This business has been verified by the VentureVista team for authenticity and service quality.
                  </p>
                  <div className="flex items-center gap-2 font-bold">
                    <CheckCircle2 className="h-5 w-5 fill-white text-primary" />
                    <span>Quality Guaranteed</span>
                  </div>
                </div>
              </div>

              {/* Related Listings Placeholder */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border">
                <h3 className="font-bold text-lg mb-6 font-headline">You Might Also Like</h3>
                <div className="space-y-6">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex gap-4 group cursor-pointer">
                      <div className="h-16 w-16 rounded-lg bg-slate-100 shrink-0 overflow-hidden relative">
                        <Image src={`https://picsum.photos/seed/rel${i}/100/100`} alt="Rel" fill className="object-cover" />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm group-hover:text-primary transition-colors line-clamp-1">Related Business {i}</h4>
                        <p className="text-xs text-slate-400 mt-1">Chandigarh, India</p>
                        <div className="flex items-center gap-1 mt-1 text-emerald-600 font-bold text-[10px]">
                          4.2 <Star className="h-2 w-2 fill-emerald-600" />
                        </div>
                      </div>
                    </div>
                  ))}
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
