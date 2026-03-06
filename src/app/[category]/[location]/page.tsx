
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ListingCard } from '@/components/listings/ListingCard';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Info, Filter } from 'lucide-react';
import Link from 'next/link';

interface SearchPageProps {
  params: Promise<{
    category: string;
    location: string;
  }>;
}

const mockListings = [
  { id: '1', businessName: 'The Modern Bistro', shortDescription: 'An upscale dining experience in the heart of the city.', locationId: 'new-york', categoryId: 'restaurants', featuredImage: 'https://picsum.photos/seed/biz1/600/400' },
  { id: '2', businessName: 'Pasta Heaven', shortDescription: 'Authentic Italian recipes passed down through generations.', locationId: 'new-york', categoryId: 'restaurants', featuredImage: 'https://picsum.photos/seed/biz5/600/400' },
  { id: '3', businessName: 'Sushi Zen', shortDescription: 'Minimalist sushi bar focusing on fresh seasonal ingredients.', locationId: 'new-york', categoryId: 'restaurants', featuredImage: 'https://picsum.photos/seed/biz6/600/400' },
  { id: '4', businessName: 'Burger Junction', shortDescription: 'Classic american burgers and artisanal shakes.', locationId: 'new-york', categoryId: 'restaurants', featuredImage: 'https://picsum.photos/seed/biz7/600/400' },
];

export default async function SearchResultsPage({ params }: SearchPageProps) {
  const { category, location } = await params;

  return (
    <>
      <Navbar />
      <div className="bg-slate-100 py-10 border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <nav className="flex items-center text-sm text-muted-foreground mb-2 gap-2">
                <Link href="/" className="hover:text-primary transition-colors">Home</Link>
                <span>/</span>
                <span className="capitalize">{category.replace('-', ' ')}</span>
                <span>/</span>
                <span className="capitalize">{location.replace('-', ' ')}</span>
              </nav>
              <h1 className="text-3xl md:text-4xl font-extrabold font-headline capitalize text-slate-900">
                {category.replace('-', ' ')} in {location.replace('-', ' ')}
              </h1>
              <p className="text-muted-foreground mt-2 font-medium">Showing the top verified results for your search criteria.</p>
            </div>
          </div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-10">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="w-full lg:w-80 space-y-8 order-2 lg:order-1">
            <Card className="border-none shadow-sm overflow-hidden bg-white">
              <CardHeader className="bg-primary text-white">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Filter className="h-5 w-5" /> Refine Search
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-bold block mb-2">Category</label>
                    <Select defaultValue={category}>
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="restaurants">Restaurants</SelectItem>
                        <SelectItem value="hotels">Hotels</SelectItem>
                        <SelectItem value="dentists">Dentists</SelectItem>
                        <SelectItem value="auto-services">Auto Services</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-bold block mb-2">Location</label>
                    <Select defaultValue={location}>
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="new-york">New York</SelectItem>
                        <SelectItem value="london">London</SelectItem>
                        <SelectItem value="tokyo">Tokyo</SelectItem>
                        <SelectItem value="los-angeles">Los Angeles</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button className="w-full bg-accent hover:bg-accent/90 text-white font-bold h-12 rounded-xl">Update Results</Button>
                </div>
              </CardContent>
            </Card>

            {/* Ad Box */}
            <div className="rounded-xl overflow-hidden shadow-sm border bg-white">
              <div className="bg-slate-50 p-2 text-[10px] text-center text-muted-foreground font-bold uppercase tracking-widest">Advertisement</div>
              <div className="p-8 border-t border-dashed border-slate-200 text-center">
                <span className="text-slate-400 italic text-sm font-medium">Your Ad Placement Space</span>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1 order-1 lg:order-2">
            <div className="flex items-center justify-between mb-8">
              <span className="font-bold text-slate-900">Found {mockListings.length} Results</span>
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground font-medium">Sort By:</span>
                <Select defaultValue="newest">
                  <SelectTrigger className="w-40 bg-white border-none shadow-sm">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">Newest First</SelectItem>
                    <SelectItem value="rating">Top Rated</SelectItem>
                    <SelectItem value="popular">Most Popular</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {mockListings.map((listing) => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-12 flex justify-center gap-2">
              <Button variant="outline" className="rounded-xl h-10 px-4" disabled>Previous</Button>
              <Button variant="outline" className="rounded-xl h-10 px-4 bg-primary text-white border-primary hover:bg-primary/90">1</Button>
              <Button variant="outline" className="rounded-xl h-10 px-4">2</Button>
              <Button variant="outline" className="rounded-xl h-10 px-4">3</Button>
              <Button variant="outline" className="rounded-xl h-10 px-4">Next</Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
