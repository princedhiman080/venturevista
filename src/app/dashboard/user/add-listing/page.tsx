
"use client"

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Image as ImageIcon, Plus, Info, Globe, Phone, MessageSquare, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

const listingSchema = z.object({
  businessName: z.string().min(2, 'Business name is required'),
  title: z.string().min(10, 'Professional title must be at least 10 characters'),
  description: z.string().min(50, 'Full description must be at least 50 characters'),
  category: z.string().min(1, 'Please select a category'),
  location: z.string().min(1, 'Please select a location'),
  websiteUrl: z.string().url('Invalid URL').optional().or(z.literal('')),
  phone: z.string().optional(),
  whatsapp: z.string().optional(),
});

export default function AddListingPage() {
  const { toast } = useToast();

  const form = useForm<z.infer<typeof listingSchema>>({
    resolver: zodResolver(listingSchema),
    defaultValues: {
      businessName: '',
      title: '',
      description: '',
      category: '',
      location: '',
      websiteUrl: '',
      phone: '',
      whatsapp: '',
    },
  });

  const onSubmit = (data: z.infer<typeof listingSchema>) => {
    // In a real app, this would save to Firestore or your database
    toast({
      title: "Listing Submitted",
      description: "Your business listing has been sent for admin approval.",
    });
    form.reset();
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8 flex items-center justify-between border-b pb-6">
        <div>
          <Link href="/dashboard/user/listings" className="text-sm text-primary flex items-center gap-1 mb-2 hover:underline">
            <ArrowLeft className="h-3 w-3" /> Back to My Listings
          </Link>
          <h1 className="text-3xl font-extrabold font-headline mb-2">Publish New Listing</h1>
          <p className="text-muted-foreground">Share your business with our global community. Fill in the details below.</p>
        </div>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-10">
          {/* Basic Info */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="space-y-8">
              <div>
                <h2 className="text-lg font-bold flex items-center gap-2 mb-6 text-primary">
                  <Info className="h-5 w-5" /> Basic Information
                </h2>
                <div className="space-y-6">
                  <FormField
                    control={form.control}
                    name="businessName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Business Name</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g. The Coffee Corner" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="category"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Category</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Choose Category" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="restaurants">Restaurants</SelectItem>
                              <SelectItem value="hotels">Hotels</SelectItem>
                              <SelectItem value="dentists">Dentists</SelectItem>
                              <SelectItem value="auto-services">Auto Services</SelectItem>
                              <SelectItem value="beauty">Beauty & Spa</SelectItem>
                              <SelectItem value="real-estate">Real Estate</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="location"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Location</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Choose Location" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="new-york">New York</SelectItem>
                              <SelectItem value="london">London</SelectItem>
                              <SelectItem value="tokyo">Tokyo</SelectItem>
                              <SelectItem value="los-angeles">Los Angeles</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-lg font-bold flex items-center gap-2 mb-6 text-primary">
                  <Phone className="h-5 w-5" /> Contact Details
                </h2>
                <div className="space-y-6">
                  <FormField
                    control={form.control}
                    name="websiteUrl"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Website URL</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Globe className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                            <Input className="pl-10" placeholder="https://www.yourbusiness.com" {...field} />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone Number</FormLabel>
                          <FormControl>
                            <Input placeholder="+1 234 567 890" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="whatsapp"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>WhatsApp</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <MessageSquare className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                              <Input className="pl-10" placeholder="WhatsApp Number" {...field} />
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div>
                <h2 className="text-lg font-bold flex items-center gap-2 mb-6 text-primary">
                  <ImageIcon className="h-5 w-5" /> Listing Content
                </h2>
                <div className="space-y-6">
                  <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Public Title (SEO)</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g. Best Italian Restaurant in Brooklyn" {...field} />
                        </FormControl>
                        <FormDescription>This is the main headline users will see in search results.</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Business Description</FormLabel>
                        <FormControl>
                          <Textarea placeholder="Describe your services, menu, specialties, and history..." className="min-h-[220px] resize-none" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              <div>
                <h2 className="text-lg font-bold flex items-center gap-2 mb-6 text-primary">
                  <ImageIcon className="h-5 w-5" /> Featured Image
                </h2>
                <div className="border-2 border-dashed border-muted-foreground/20 rounded-2xl p-10 flex flex-col items-center justify-center text-center hover:border-primary/50 transition-all cursor-pointer bg-slate-50/50">
                  <div className="h-16 w-16 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-4">
                    <Plus className="h-8 w-8 text-primary" />
                  </div>
                  <h4 className="font-bold mb-1">Upload Business Photo</h4>
                  <p className="text-sm text-muted-foreground max-w-[250px]">Drag and drop your featured image here or click to browse files.</p>
                  <p className="text-[10px] text-muted-foreground mt-4 uppercase tracking-widest">Recommended: 1200x800px</p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-10 flex items-center justify-end gap-4 border-t">
            <Button variant="ghost" type="button" onClick={() => form.reset()} className="rounded-xl px-8 h-12">Clear Form</Button>
            <Button type="submit" className="bg-primary hover:bg-primary/90 text-white font-bold rounded-xl px-12 h-12 shadow-lg shadow-primary/20">
              Submit for Approval
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
