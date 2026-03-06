
"use client"

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Phone, MapPin, Eye, ThumbsUp, CheckCircle2, MessageSquare } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Listing } from '@/lib/types';
import { cn } from '@/lib/utils';

interface ListingCardProps {
  listing: Partial<Listing>;
}

export function ListingCard({ listing }: ListingCardProps) {
  // Mock data for display if missing
  const rating = 4.0;
  const ratingCount = 397;
  const isVerified = true;
  const isOpen = true;

  return (
    <Card className="overflow-hidden border-none shadow-sm hover:shadow-md transition-all duration-300 bg-white mb-4">
      <CardContent className="p-0">
        <div className="flex flex-col md:flex-row p-4 gap-6">
          {/* Left: Image Section */}
          <div className="w-full md:w-64 h-48 relative rounded-xl overflow-hidden shrink-0 border border-slate-100 bg-slate-50">
            <Image
              src={listing.featuredImage || "https://picsum.photos/seed/biz/600/400"}
              alt={listing.businessName || "Business"}
              fill
              className="object-cover"
            />
          </div>

          {/* Right: Info Section */}
          <div className="flex-1 flex flex-col justify-between">
            <div>
              {/* Title and Verified Badge */}
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <ThumbsUp className="h-5 w-5 text-slate-700" />
                <h3 className="text-xl font-bold font-headline text-slate-900 line-clamp-1">
                  {listing.businessName || listing.title}
                </h3>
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
                  {listing.categoryId?.replace('-', ' ') || 'QA Tester'}
                </Badge>
                <Badge variant="outline" className="text-slate-500 border-slate-200 bg-slate-50/50 font-normal">
                  Company Authorised
                </Badge>
                <Badge variant="outline" className="text-slate-500 border-slate-200 bg-slate-50/50 font-normal">
                  Premium Listing
                </Badge>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 mt-auto">
              <Button className="bg-[#007bff] hover:bg-[#0069d9] text-white rounded-lg gap-2 font-bold px-6">
                <Phone className="h-4 w-4" />
                Call Now
              </Button>
              <Button className="bg-[#25d366] hover:bg-[#21bd5c] text-white rounded-lg gap-2 font-bold px-6">
                <MessageSquare className="h-4 w-4" />
                WhatsApp
              </Button>
              <Link href={`/listings/${listing.id || '1'}`}>
                <Button className="bg-[#ff4d4d] hover:bg-[#e64545] text-white rounded-lg gap-2 font-bold px-6">
                  <Eye className="h-4 w-4" />
                  View Details
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
