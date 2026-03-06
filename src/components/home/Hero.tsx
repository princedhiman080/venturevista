
"use client"

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, MapPin, Grid } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const categories = [
  { id: 'restaurants', name: 'Restaurants' },
  { id: 'hotels', name: 'Hotels' },
  { id: 'dentists', name: 'Dentists' },
  { id: 'auto-services', name: 'Auto Services' },
];

const locations = [
  { id: 'new-york', name: 'New York' },
  { id: 'london', name: 'London' },
  { id: 'los-angeles', name: 'Los Angeles' },
  { id: 'tokyo', name: 'Tokyo' },
];

export function Hero() {
  const router = useRouter();
  const [category, setCategory] = useState<string>('');
  const [location, setLocation] = useState<string>('');

  const handleSearch = () => {
    if (category && location) {
      router.push(`/${category}/${location}`);
    }
  };

  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-bg');

  return (
    <div className="relative h-[600px] w-full overflow-hidden flex items-center justify-center">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src={heroImage?.imageUrl || "https://picsum.photos/seed/hero/1920/1080"}
          alt="Business background"
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage?.imageHint}
        />
        <div className="absolute inset-0 bg-primary/40 backdrop-blur-[2px]" />
      </div>

      <div className="container relative z-10 px-4 text-center text-white">
        <h1 className="text-4xl md:text-6xl font-extrabold font-headline mb-6 drop-shadow-lg">
          Connect with the Best Businesses Globally
        </h1>
        <p className="text-lg md:text-xl mb-10 text-white/90 max-w-2xl mx-auto drop-shadow-md">
          Discover trusted services, top-rated products, and exciting opportunities in your city.
        </p>

        {/* Search System */}
        <div className="bg-white/95 p-4 md:p-6 rounded-2xl shadow-2xl flex flex-col md:flex-row gap-4 max-w-4xl mx-auto items-stretch md:items-center">
          <div className="flex-1">
            <div className="relative">
              <Select onValueChange={setCategory}>
                <SelectTrigger className="w-full bg-transparent border-none focus:ring-0 text-foreground h-12 text-base shadow-none">
                  <div className="flex items-center gap-2">
                    <Grid className="h-5 w-5 text-primary" />
                    <SelectValue placeholder="Select Category" />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="hidden md:block w-px h-8 bg-gray-200" />

          <div className="flex-1">
            <div className="relative">
              <Select onValueChange={setLocation}>
                <SelectTrigger className="w-full bg-transparent border-none focus:ring-0 text-foreground h-12 text-base shadow-none">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-primary" />
                    <SelectValue placeholder="Select Location" />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  {locations.map((loc) => (
                    <SelectItem key={loc.id} value={loc.id}>{loc.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button 
            onClick={handleSearch}
            className="h-12 px-10 text-lg font-semibold bg-accent hover:bg-accent/90 transition-all rounded-xl gap-2"
          >
            <Search className="h-5 w-5" />
            Search Now
          </Button>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm font-medium">
          <span className="text-white/80">Trending:</span>
          <Link href="/restaurants/new-york" className="hover:text-accent underline transition-colors">Restaurants in NY</Link>
          <Link href="/hotels/london" className="hover:text-accent underline transition-colors">Hotels in London</Link>
          <Link href="/dentists/tokyo" className="hover:text-accent underline transition-colors">Dentists in Tokyo</Link>
        </div>
      </div>
    </div>
  );
}

import Link from 'next/link';
