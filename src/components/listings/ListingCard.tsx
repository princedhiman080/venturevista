"use client"

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Phone, MapPin, Eye, ThumbsUp, CheckCircle2, MessageSquare } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Listing } from '@/lib/types';

interface ListingCardProps {
  listing: Partial<Listing>;
}

export function ListingCard({ listing }: ListingCardProps) {
  // Mock data for display if missing
  const rating = 4.0;
  const ratingCount = 397;
  const isVerified = true;
  const isOpen = true;
  const listingId = listing.id || '1';
  const phoneNumber = listing.phone || '+919876543210';
  const whatsappNumber = listing.whatsapp || phoneNumber.replace(/\s+/g, '').replace('+', '');

  return (
    <Card className="overflow-hidden border-none shadow-sm hover:shadow-md transition-all duration-300 bg-white mb-4">
      <CardContent className="p-0">
        <div className="flex flex-col md:flex-row p-4 gap-6">
          {/* Left: Image Section - Clickable */}
          <Link 
            href={`/listings/${listingId}`}
            className="w-full md:w-64 h-48 relative rounded-xl overflow-hidden shrink-0 border border-slate-100 bg-slate-50 block group"
          >
            <Image
              src={listing.featuredImage || "https://picsum.photos/seed/biz/600/400"}
              alt={listing.businessName || "Business"}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </Link>

          {/* Right: Info Section */}
          <div className="flex-1 flex flex-col justify-between">
            <div>
              {/* Title and Verified Badge - Title Clickable */}
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <ThumbsUp className="h-5 w-5 text-slate-700" />
                <Link href={`/listings/${listingId}`} className="hover:text-primary transition-colors">
                  <h3 className="text-xl font-bold font-headline text-slate-900 line-clamp-1">
                    {listing.businessName || listing.title}
                  </h3>
                </Link>
                {isVerified && (
                  <div className="flex items-center gap-1 text-[#007bff] text-xs font-bold">
                    <CheckCircle2 className="h-4 w-4 fill-[#007bff] text-white" />
                    <span>Verified</span>
                  </div>
                )}
              </div>

              {/* Rating and Tags */}
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <div className="flex items-center gap-1 bg-emerald-600 text-white px-2 py-0.5 rounded text-sm font-bold">
                  {rating.toFixed(1)}
                  <span className="text-[10px]">★</span>
                </div>
                <span className="text-slate-400 text-sm">{ratingCount} Ratings</span>
                <Badge variant="secondary" className="bg-slate-100 text-slate-500 font-medium hover:bg-slate-100 border-none rounded-full px-3">
                  Popular
                </Badge>
              </div>

              {/* Location and Status */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-4 text-sm font-medium">
                <div className="flex items-center gap-1.5 text-slate-500">
                  <MapPin className="h-4 w-4" />
                  <span>{listing.locationId?.replace('-', ', ') || 'Chandigarh, India'}</span>
                </div>
                <div className="w-px h-3 bg-slate-200 hidden sm:block" />
                {isOpen && (
                  <span className="text-emerald-500 font-bold">Open Now</span>
                )}
              </div>

              {/* Category Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                <Badge variant="outline" className="text-slate-500 border-slate-200 bg-slate-50/50 font-normal">
                  {listing.categoryId?.replace('-', ' ') || 'Service Provider'}
                </Badge>
                <Badge variant="outline" className="text-slate-500 border-slate-200 bg-slate-50/50 font-normal">
                  Verified Vendor
                </Badge>
                <Badge variant="outline" className="text-slate-500 border-slate-200 bg-slate-50/50 font-normal">
                  Top Listed
                </Badge>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 mt-auto">
              <Button 
                asChild
                className="bg-[#007bff] hover:bg-[#0069d9] text-white rounded-lg gap-2 font-bold px-6"
              >
                <a href={`tel:${phoneNumber}`}>
                  <Phone className="h-4 w-4" />
                  Call Now
                </a>
              </Button>
              <Button 
                asChild
                className="bg-[#25d366] hover:bg-[#21bd5c] text-white rounded-lg gap-2 font-bold px-6"
              >
                <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer">
                  <MessageSquare className="h-4 w-4" />
                  WhatsApp
                </a>
              </Button>
              <Button asChild className="bg-[#ff4d4d] hover:bg-[#e64545] text-white rounded-lg gap-2 font-bold px-6">
                <Link href={`/listings/${listingId}`}>
                  <Eye className="h-4 w-4" />
                  View Details
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
