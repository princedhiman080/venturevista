
import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main className="bg-white py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-extrabold font-headline mb-8 text-slate-900">Privacy Policy</h1>
          <p className="text-muted-foreground mb-12 font-medium">Last updated: October 24, 2024</p>
          
          <div className="prose prose-slate prose-lg max-w-none text-slate-600 leading-relaxed space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">1. Information We Collect</h2>
              <p>
                We collect information you provide directly to us when you create an account, list a business, or contact us. This may include:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-4">
                <li>Name, email address, and phone number.</li>
                <li>Business details and location information.</li>
                <li>Communication history with our support team.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">2. How We Use Your Information</h2>
              <p>
                We use the information we collect to:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-4">
                <li>Provide, maintain, and improve our services.</li>
                <li>Verify business listings for authenticity.</li>
                <li>Send you technical notices and support messages.</li>
                <li>Communicate with you about new features and opportunities.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">3. Sharing of Information</h2>
              <p>
                We do not sell your personal information. We may share your information with service providers who perform tasks on our behalf, or when required by law. Business listing information is publicly visible by design.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">4. Cookies and Tracking</h2>
              <p>
                We use cookies to improve your browsing experience and analyze our traffic. You can control cookie settings in your browser at any time.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">5. Data Security</h2>
              <p>
                We take reasonable measures to help protect information about you from loss, theft, misuse, and unauthorized access. However, no data transmission over the internet can be guaranteed as 100% secure.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">6. Contact Us</h2>
              <p>
                If you have any questions about this Privacy Policy, please contact us at privacy@venturevista.com.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
