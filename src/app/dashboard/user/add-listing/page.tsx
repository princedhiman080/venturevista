
"use client"

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Sparkles, Image as ImageIcon, Plus, Info, Globe, Phone, MessageSquare } from 'lucide-react';
import { suggestListingContent } from '@/ai/flows/ai-suggest-listing-content';
import { refineListingDescription } from '@/ai/flows/refine-listing-description-flow';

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
  const [isSuggesting, setIsSuggesting] = useState(false);
  const [isRefining, setIsRefining] = useState(false);

  const form = useForm<z.infer<typeof listingSchema>>({
    resolver: zodResolver(listingSchema),
    defaultValues: {
      businessName: '',
      title: '',
      description: '',
      category: '',
      location: '',
      websiteUrl: '',
    },
  });

  const handleAISuggest = async () => {
    const businessName = form.getValues('businessName');
    const category = form.getValues('category');

    if (!businessName || !category) {
      toast({
        variant: "destructive",
        title: "Missing Information",
        description: "Please enter Business Name and Category first for AI suggestions.",
      });
      return;
    }

    setIsSuggesting(true);
    try {
      const result = await suggestListingContent({ businessName, category });
      form.setValue('title', result.seoTitle);
      toast({
        title: "AI Suggestion Applied",
        description: "We've optimized your listing title using AI.",
      });
    } catch (err) {
      toast({ variant: "destructive", title: "AI Error", description: "Failed to get suggestions." });
    } finally {
      setIsSuggesting(false);
    }
  };

  const handleAIRefine = async () => {
    const description = form.getValues('description');
    if (description.length < 20) {
      toast({ variant: "destructive", title: "Short Description", description: "Write at least 20 characters before refining." });
      return;
    }

    setIsRefining(true);
    try {
      const result = await refineListingDescription({ shortDescription: description });
      form.setValue('description', result.refinedDescription);
      toast({ title: "AI Refinement Applied", description: "Your description is now more engaging and detailed." });
    } catch (err) {
      toast({ variant: "destructive", title: "AI Error", description: "Failed to refine description." });
    } finally {
      setIsRefining(false);
    }
  };

  const onSubmit = (data: z.infer<typeof listingSchema>) => {
    toast({
      title: "Listing Submitted",
      description: "Your business listing has been sent for admin approval.",
    });
    form.reset();
  };

  return (
    <div>
      <div className="mb-8 border-b pb-6">
        <h1 className="text-3xl font-extrabold font-headline mb-2">Publish New Listing</h1>
        <p className="text-muted-foreground">Share your business with the world. Complete the fields below to get started.</p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-10">
          {/* Basic Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <h2 className="text-lg font-bold flex items-center gap-2">
                <Info className="h-5 w-5 text-primary" /> Basic Information
              </h2>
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
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="space-y-6">
              <h2 className="text-lg font-bold flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-accent" /> Listing Content
              </h2>
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <div className="flex items-center justify-between mb-1">
                      <FormLabel className="mb-0">Listing Title (SEO)</FormLabel>
                      <Button 
                        type="button" 
                        variant="ghost" 
                        size="sm" 
                        className="h-7 text-[10px] font-bold text-accent hover:text-accent border border-accent/20 rounded-full gap-1"
                        onClick={handleAISuggest}
                        disabled={isSuggesting}
                      >
                        <Sparkles className="h-3 w-3" /> {isSuggesting ? 'Suggesting...' : 'AI Suggest'}
                      </Button>
                    </div>
                    <FormControl>
                      <Input placeholder="Optimized SEO title for search engines" {...field} />
                    </FormControl>
                    <FormDescription>Used as the main heading in search results.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <div className="flex items-center justify-between mb-1">
                      <FormLabel className="mb-0">Full Business Description</FormLabel>
                      <Button 
                        type="button" 
                        variant="ghost" 
                        size="sm" 
                        className="h-7 text-[10px] font-bold text-accent hover:text-accent border border-accent/20 rounded-full gap-1"
                        onClick={handleAIRefine}
                        disabled={isRefining}
                      >
                        <Sparkles className="h-3 w-3" /> {isRefining ? 'Refining...' : 'AI Refine'}
                      </Button>
                    </div>
                    <FormControl>
                      <Textarea placeholder="Describe your services, history, and unique features..." className="min-h-[150px]" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t">
            {/* Contact Info */}
            <div className="space-y-6">
              <h2 className="text-lg font-bold flex items-center gap-2">
                <Phone className="h-5 w-5 text-primary" /> Contact Details
              </h2>
              <div className="grid grid-cols-1 gap-4">
                <FormField
                  control={form.control}
                  name="websiteUrl"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Website URL</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Globe className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                          <Input className="pl-10" placeholder="https://..." {...field} />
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
                          <Input placeholder="+1..." {...field} />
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

            {/* Media */}
            <div className="space-y-6">
              <h2 className="text-lg font-bold flex items-center gap-2">
                <ImageIcon className="h-5 w-5 text-primary" /> Featured Media
              </h2>
              <div className="border-2 border-dashed border-muted-foreground/20 rounded-2xl p-8 flex flex-col items-center justify-center text-center hover:border-primary/50 transition-colors cursor-pointer bg-slate-50">
                <div className="h-12 w-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-4">
                  <Plus className="h-6 w-6 text-primary" />
                </div>
                <h4 className="font-bold mb-1">Upload Featured Image</h4>
                <p className="text-xs text-muted-foreground max-w-[200px]">Click to browse or drag and drop. Best size: 1200x800px.</p>
              </div>
            </div>
          </div>

          <div className="pt-8 flex items-center justify-end gap-4 border-t">
            <Button variant="ghost" type="button" onClick={() => form.reset()} className="rounded-xl px-8 h-12">Cancel</Button>
            <Button type="submit" className="bg-primary hover:bg-primary/90 text-white font-bold rounded-xl px-12 h-12">Publish Listing</Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
