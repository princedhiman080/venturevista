
"use client"

import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Mail, 
  Phone, 
  MapPin, 
  MessageSquare, 
  Clock, 
  Globe,
  Send
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function ContactPage() {
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "We've received your inquiry and will get back to you within 24 hours.",
    });
  };

  return (
    <>
      <Navbar />
      <main className="bg-slate-50 min-h-screen">
        {/* Header */}
        <div className="bg-primary py-20 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/contact-bg/1920/1080')] opacity-10 bg-cover bg-center" />
          <div className="container mx-auto px-4 relative z-10 text-center">
            <h1 className="text-4xl md:text-6xl font-extrabold font-headline mb-6">Get in Touch</h1>
            <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto font-medium">
              Have questions about listing your business or need help finding a service? Our team is here to help you.
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-20 -mt-10 relative z-20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Info Cards */}
            <div className="lg:col-span-1 space-y-6">
              <Card className="border-none shadow-md rounded-3xl overflow-hidden bg-white">
                <CardContent className="p-8">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="h-12 w-12 rounded-2xl bg-primary/5 flex items-center justify-center text-primary">
                      <Mail className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-bold">Email Us</h4>
                      <p className="text-sm text-muted-foreground">support@venturevista.com</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 mb-8">
                    <div className="h-12 w-12 rounded-2xl bg-primary/5 flex items-center justify-center text-primary">
                      <Phone className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-bold">Call Us</h4>
                      <p className="text-sm text-muted-foreground">+1 (555) 123-4567</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-2xl bg-primary/5 flex items-center justify-center text-primary">
                      <MapPin className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-bold">Our Office</h4>
                      <p className="text-sm text-muted-foreground">123 Venture Way, NY 10001</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-none shadow-md rounded-3xl overflow-hidden bg-primary text-white">
                <CardContent className="p-8 space-y-6">
                  <h3 className="text-xl font-bold font-headline text-accent">Working Hours</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-sm border-b border-white/10 pb-3">
                      <span className="text-white/60">Monday - Friday</span>
                      <span className="font-bold">9:00 AM - 6:00 PM</span>
                    </div>
                    <div className="flex justify-between items-center text-sm border-b border-white/10 pb-3">
                      <span className="text-white/60">Saturday</span>
                      <span className="font-bold">10:00 AM - 4:00 PM</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-white/60">Sunday</span>
                      <span className="font-bold text-accent">Closed</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden bg-white">
                <CardContent className="p-10 md:p-16">
                  <h2 className="text-3xl font-extrabold font-headline mb-4 text-slate-900">Send us a Message</h2>
                  <p className="text-muted-foreground mb-12 font-medium">
                    Fill out the form below and we'll connect you with the right department.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700">Full Name</label>
                        <Input placeholder="John Doe" className="h-14 rounded-xl border-slate-200" required />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700">Email Address</label>
                        <Input type="email" placeholder="john@example.com" className="h-14 rounded-xl border-slate-200" required />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Subject</label>
                      <Input placeholder="How can we help?" className="h-14 rounded-xl border-slate-200" required />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Your Message</label>
                      <Textarea placeholder="Write your message here..." className="min-h-[180px] rounded-2xl border-slate-200 p-4" required />
                    </div>
                    <Button type="submit" className="w-full h-16 bg-primary hover:bg-primary/90 text-white font-bold rounded-2xl text-lg shadow-lg shadow-primary/20 gap-3">
                      <Send className="h-5 w-5" />
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Map Section Placeholder */}
        <section className="pb-20">
          <div className="container mx-auto px-4">
            <div className="h-[400px] bg-slate-200 rounded-[3rem] relative overflow-hidden group border-4 border-white shadow-xl">
               <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/map/1200/800')] bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-700" />
               <div className="absolute inset-0 bg-primary/20" />
               <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white p-6 rounded-3xl shadow-2xl animate-bounce">
                    <MapPin className="h-8 w-8 text-primary" />
                  </div>
               </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
