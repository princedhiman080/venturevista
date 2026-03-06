
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { CheckCircle2, Globe, Users, Trophy } from 'lucide-react';
import Image from 'next/image';

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="bg-primary py-20 text-white text-center">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-extrabold font-headline mb-6">Our Mission is to Connect</h1>
            <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
              VentureVista is built with one goal: to empower local businesses and help communities thrive by making quality services easy to find.
            </p>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl font-bold font-headline mb-6">A Legacy of Trusted Business Connections</h2>
                <div className="space-y-6 text-muted-foreground leading-relaxed">
                  <p>
                    Founded in 2024, VentureVista has quickly grown into the preferred choice for business discovery. We believe that every small business deserves a global stage, and every consumer deserves access to vetted, reliable options.
                  </p>
                  <p>
                    Our platform uses advanced search technology combined with a dedicated moderation team to ensure that only the highest quality listings make it to our directory.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-6 mt-10">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-6 w-6 text-primary" />
                    <span className="font-bold">Verified Listings</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-6 w-6 text-primary" />
                    <span className="font-bold">24/7 Support</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-6 w-6 text-primary" />
                    <span className="font-bold">Global Reach</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-6 w-6 text-primary" />
                    <span className="font-bold">SEO Optimized</span>
                  </div>
                </div>
              </div>
              <div className="relative h-[400px] lg:h-[500px] rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="https://picsum.photos/seed/about/800/1000"
                  alt="Team working together"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="h-16 w-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-4 text-primary">
                  <Users className="h-8 w-8" />
                </div>
                <h3 className="text-3xl font-extrabold font-headline">500k+</h3>
                <p className="text-muted-foreground">Monthly Visitors</p>
              </div>
              <div className="text-center">
                <div className="h-16 w-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-4 text-primary">
                  <Globe className="h-8 w-8" />
                </div>
                <h3 className="text-3xl font-extrabold font-headline">120+</h3>
                <p className="text-muted-foreground">Countries Served</p>
              </div>
              <div className="text-center">
                <div className="h-16 w-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-4 text-primary">
                  <Trophy className="h-8 w-8" />
                </div>
                <h3 className="text-3xl font-extrabold font-headline">25k+</h3>
                <p className="text-muted-foreground">Successful Listings</p>
              </div>
              <div className="text-center">
                <div className="h-16 w-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-4 text-primary">
                  <Users className="h-8 w-8" />
                </div>
                <h3 className="text-3xl font-extrabold font-headline">4.9/5</h3>
                <p className="text-muted-foreground">User Satisfaction</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
