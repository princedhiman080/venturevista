
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Phone, MapPin, ExternalLink, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Listing } from '@/lib/types';

interface ListingCardProps {
  listing: Partial<Listing>;
}

export function ListingCard({ listing }: ListingCardProps) {
  return (
    <Card className="overflow-hidden group hover:shadow-xl transition-all duration-300 border-none bg-white">
      <div className="relative h-52 overflow-hidden">
        <Image
          src={listing.featuredImage || "https://picsum.photos/seed/biz/600/400"}
          alt={listing.businessName || "Business"}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <Badge className="absolute top-3 left-3 bg-primary text-white border-none">
          Featured
        </Badge>
      </div>
      <CardContent className="p-5">
        <div className="flex items-center gap-1 text-xs font-semibold text-accent mb-2 uppercase tracking-wider">
          <MapPin className="h-3 w-3" />
          {listing.locationId?.replace('-', ' ')}
        </div>
        <h3 className="text-xl font-bold font-headline mb-2 line-clamp-1 group-hover:text-primary transition-colors">
          {listing.title || listing.businessName}
        </h3>
        <p className="text-muted-foreground text-sm line-clamp-2 mb-4 leading-relaxed">
          {listing.shortDescription}
        </p>
        
        {listing.phone && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <Phone className="h-4 w-4 text-primary" />
            <span>{listing.phone}</span>
          </div>
        )}
      </CardContent>
      <CardFooter className="px-5 pb-5 pt-0 flex justify-between items-center">
        <Button variant="ghost" className="p-0 h-auto text-primary font-bold hover:bg-transparent group/btn">
          View Details <ArrowRight className="h-4 w-4 ml-1 transition-transform group-hover/btn:translate-x-1" />
        </Button>
        <Link href={listing.websiteUrl || "#"} target="_blank">
          <Button size="icon" variant="outline" className="rounded-full h-8 w-8 hover:bg-primary hover:text-white transition-colors">
            <ExternalLink className="h-4 w-4" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
