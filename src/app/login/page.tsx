
"use client"

import React from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { LogIn, Github, Mail } from 'lucide-react';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export default function LoginPage() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = (data: z.infer<typeof loginSchema>) => {
    toast({
      title: "Login Successful",
      description: "Welcome back to VentureVista!",
    });
  };

  return (
    <>
      <Navbar />
      <main className="min-h-[calc(100vh-64px)] bg-slate-50 flex items-center justify-center py-12 px-4">
        <Card className="w-full max-w-md border-none shadow-xl rounded-3xl overflow-hidden bg-white">
          <CardHeader className="space-y-1 text-center pt-10">
            <CardTitle className="text-3xl font-extrabold font-headline">Welcome Back</CardTitle>
            <CardDescription className="text-muted-foreground font-medium">
              Enter your credentials to access your account
            </CardDescription>
          </CardHeader>
          <CardContent className="p-8">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-bold text-slate-700">Email Address</FormLabel>
                      <FormControl>
                        <Input placeholder="name@example.com" className="h-12 rounded-xl border-slate-200" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <div className="flex items-center justify-between">
                        <FormLabel className="font-bold text-slate-700">Password</FormLabel>
                        <Link href="#" className="text-xs text-primary font-bold hover:underline">Forgot password?</Link>
                      </div>
                      <FormControl>
                        <Input type="password" placeholder="••••••••" className="h-12 rounded-xl border-slate-200" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full h-12 bg-primary hover:bg-primary/90 text-white font-bold rounded-xl shadow-lg shadow-primary/20 gap-2 mt-2">
                  <LogIn className="h-4 w-4" /> Sign In
                </Button>
              </form>
            </Form>

            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-slate-100"></span>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-2 text-muted-foreground font-bold tracking-widest">Or continue with</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Button variant="outline" className="h-12 rounded-xl border-slate-200 gap-2 font-bold hover:bg-slate-50">
                <Github className="h-4 w-4" /> GitHub
              </Button>
              <Button variant="outline" className="h-12 rounded-xl border-slate-200 gap-2 font-bold hover:bg-slate-50">
                <Mail className="h-4 w-4" /> Google
              </Button>
            </div>

            <p className="mt-8 text-center text-sm text-muted-foreground font-medium">
              Don't have an account?{' '}
              <Link href="/register" className="text-primary font-bold hover:underline">
                Create an account
              </Link>
            </p>
          </CardContent>
        </Card>
      </main>
      <Footer />
    </>
  );
}
