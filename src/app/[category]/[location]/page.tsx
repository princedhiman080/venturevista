
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ListingCard } from '@/components/listings/ListingCard';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Info, Filter, HelpCircle, Star, ShieldCheck } from 'lucide-react';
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
                <Link href="/" className="hover:text-primary transition-colors font-bold">Home</Link>
                <span>/</span>
                <span className="capitalize font-bold">{category.replace('-', ' ')}</span>
                <span>/</span>
                <span className="capitalize font-bold text-primary">{location.replace('-', ' ')}</span>
              </nav>
              <h1 className="text-3xl md:text-4xl font-extrabold font-headline capitalize text-slate-900">
                Top {category.replace('-', ' ')} in {location.replace('-', ' ')}
              </h1>
              <p className="text-muted-foreground mt-2 font-medium">Browse our hand-picked selection of verified businesses and local services.</p>
            </div>
          </div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-10">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Main Content (Left side on desktop) */}
          <div className="flex-1 order-1">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
              <span className="font-bold text-slate-900 text-lg">Found {mockListings.length} Results</span>
              <div className="flex items-center gap-3">
                <span className="text-sm text-muted-foreground font-bold">Sort By:</span>
                <Select defaultValue="newest">
                  <SelectTrigger className="w-44 bg-white border-slate-200 shadow-sm rounded-xl">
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

            <div className="grid grid-cols-1 gap-6">
              {mockListings.map((listing) => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>

            {/* Pagination UI */}
            <div className="mt-12 flex items-center justify-center gap-2 border-t pt-8">
              <Button variant="outline" className="rounded-xl h-10 px-4 font-bold border-slate-200" disabled>Previous</Button>
              <Button variant="outline" className="rounded-xl h-10 w-10 p-0 font-bold bg-primary text-white border-primary hover:bg-primary/90">1</Button>
              <Button variant="outline" className="rounded-xl h-10 w-10 p-0 font-bold hover:bg-secondary">2</Button>
              <Button variant="outline" className="rounded-xl h-10 w-10 p-0 font-bold hover:bg-secondary">3</Button>
              <span className="px-2 text-muted-foreground">...</span>
              <Button variant="outline" className="rounded-xl h-10 w-10 p-0 font-bold hover:bg-secondary">12</Button>
              <Button variant="outline" className="rounded-xl h-10 px-4 font-bold border-slate-200 hover:bg-secondary">Next</Button>
            </div>
          </div>

          {/* Sidebar (Right side on desktop) */}
          <aside className="w-full lg:w-80 space-y-8 order-2">
            <Card className="border-none shadow-md overflow-hidden bg-white rounded-3xl">
              <CardHeader className="bg-primary text-white py-6">
                <CardTitle className="text-xl flex items-center gap-2">
                  <Filter className="h-5 w-5" /> Refine Search
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8 space-y-6">
                <div className="space-y-6">
                  <div>
                    <label className="text-xs font-bold block mb-2 uppercase tracking-widest text-muted-foreground">Category</label>
                    <Select defaultValue={category}>
                      <SelectTrigger className="w-full rounded-xl border-slate-200 bg-slate-50">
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
                    <label className="text-xs font-bold block mb-2 uppercase tracking-widest text-muted-foreground">Location</label>
                    <Select defaultValue={location}>
                      <SelectTrigger className="w-full rounded-xl border-slate-200 bg-slate-50">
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
                  <Button className="w-full bg-accent hover:bg-accent/90 text-primary font-bold h-14 rounded-xl shadow-lg shadow-accent/20 text-lg transition-all hover:scale-[1.02] active:scale-[0.98]">
                    Update Results
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Ad Box */}
            <div className="rounded-3xl overflow-hidden shadow-sm border bg-white border-dashed border-slate-300">
              <div className="bg-slate-50 p-2 text-[10px] text-center text-muted-foreground font-bold uppercase tracking-widest">Advertisement</div>
              <div className="p-12 text-center">
                <span className="text-slate-400 italic text-sm font-medium">Your Premium Ad Placement</span>
              </div>
            </div>

            {/* Quick Stats/Info */}
            <Card className="border-none shadow-sm rounded-3xl bg-slate-50 p-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-white flex items-center justify-center text-primary shadow-sm">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm">Safe & Verified</h4>
                  <p className="text-xs text-muted-foreground">All businesses are vetted</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-white flex items-center justify-center text-primary shadow-sm">
                  <Star className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm">Top Rated</h4>
                  <p className="text-xs text-muted-foreground">Based on real user reviews</p>
                </div>
              </div>
            </Card>
          </aside>
        </div>

        {/* Content Section Below Listings - Updated to be full width within the container */}
        <section className="mt-20 border-t pt-16">
          <div className="w-full">
            <h2 className="text-3xl font-extrabold font-headline mb-8 text-slate-900">
              Everything you need to know about {category.replace('-', ' ')} in {location.replace('-', ' ')}
            </h2>
            <div className="prose prose-slate max-w-none text-muted-foreground space-y-6 text-lg leading-relaxed font-medium">
              <p>
                Finding the right service provider can be a daunting task, especially in a bustling city like {location.replace('-', ' ')}. 
                Whether you are a local resident or just visiting, our comprehensive directory of {category.replace('-', ' ')} is designed to 
                help you make informed decisions quickly and easily.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-10">
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                  <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <HelpCircle className="h-5 w-5 text-primary" /> Why choose our listings?
                  </h3>
                  <p className="text-base">
                    Every business on VentureVista goes through a rigorous verification process. We check their credentials, 
                    location, and contact information to ensure you are connecting with legitimate, high-quality service providers.
                  </p>
                </div>
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                  <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <Info className="h-5 w-5 text-primary" /> How to book?
                  </h3>
                  <p className="text-base">
                    You can contact these businesses directly using the "Call Now" or "WhatsApp" buttons provided. We don't act 
                    as a middleman, ensuring you get the best rates and direct communication with the business owner.
                  </p>
                </div>
              </div>
              <p>
                Our directory is updated daily to provide you with the most current information. If you own a business and 
                would like to be featured in our {category.replace('-', ' ')} section for {location.replace('-', ' ')}, please head over 
                to our dashboard and submit your listing today!
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
