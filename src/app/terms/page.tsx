
import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main className="bg-white py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-extrabold font-headline mb-8 text-slate-900">Terms of Service</h1>
          <p className="text-muted-foreground mb-12 font-medium">Last updated: October 24, 2024</p>
          
          <div className="prose prose-slate prose-lg max-w-none text-slate-600 leading-relaxed space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">1. Acceptance of Terms</h2>
              <p>
                By accessing and using VentureVista, you agree to comply with and be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">2. User Account and Security</h2>
              <p>
                You are responsible for maintaining the confidentiality of your account information, including your password, and for all activity that occurs under your account. You agree to notify us immediately of any unauthorized use of your account.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">3. Business Listings</h2>
              <p>
                Users who list their businesses are responsible for the accuracy and legality of the information provided. VentureVista reserves the right to remove any listing that violates our community standards or legal requirements.
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-4">
                <li>Listings must contain accurate contact information.</li>
                <li>Prohibited services or products are strictly forbidden.</li>
                <li>Spam or duplicate listings will be removed.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">4. Intellectual Property</h2>
              <p>
                All content on this website, including text, graphics, logos, and images, is the property of VentureVista or its content suppliers and is protected by international copyright laws.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">5. Limitation of Liability</h2>
              <p>
                VentureVista shall not be liable for any direct, indirect, incidental, special, or consequential damages resulting from the use or inability to use our services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">6. Changes to Terms</h2>
              <p>
                We reserve the right to modify these terms at any time. Your continued use of the site following any changes signifies your acceptance of the new terms.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
