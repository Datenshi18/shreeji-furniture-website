'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { RevealSection } from '@/components/layout/RevealSection';

export default function ContactPage() {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    // Simulate API call
    setTimeout(() => {
      setFormStatus('success');
    }, 1500);
  };

  return (
    <RevealSection className="pt-32 pb-section container mx-auto px-6 lg:px-12 min-h-[80vh] flex items-center">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 w-full">

        {/* Contact Information */}
        <div className="flex flex-col justify-center">
          <h1 className="text-5xl md:text-7xl font-serif mb-8">Get In Touch</h1>
          <p className="text-lg opacity-80 mb-12 max-w-md leading-relaxed">
            Whether you have a question about our collections or wish to commission a bespoke piece, we invite you to start a conversation.
          </p>

          <div className="flex flex-col gap-8 mb-12 lg:mb-0">
            <div>
              <h3 className="text-xs uppercase tracking-widest opacity-60 mb-2">Showroom</h3>
              <p className="text-lg font-serif">By Appointment Only</p>
              <p className="opacity-80">Gate No 2, Venice Mall, Gr.Noida, 201310.</p>
            </div>

            <div>
              <h3 className="text-xs uppercase tracking-widest opacity-60 mb-2">Direct Contact</h3>
              <p className="text-lg mb-1"><a href="mailto:shreejifurniture2024@gmail.com" className="hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/50 rounded-sm">shreejifurniture2024@gmail.com</a></p>
              <p className="text-lg"><a href="tel:+917668287273" className="hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/50 rounded-sm">+91 76682 87273</a></p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-card p-8 md:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.04)] h-full flex flex-col justify-center rounded-sm">
          {formStatus === 'success' ? (
            <div className="text-center py-12">
              <h3 className="text-3xl font-serif mb-4">Thank You</h3>
              <p className="opacity-70 mb-8">We have received your message and our team will respond within 48 hours.</p>
              <Button onClick={() => setFormStatus('idle')} variant="outline">Send Another</Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div>
                <label className="block text-xs tracking-widest uppercase opacity-70 mb-2" htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  aria-label="Your Name"
                  required
                  className="w-full bg-transparent border-b border-foreground/20 py-3 focus-visible:outline-none focus-visible:border-accent focus-visible:ring-0 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs tracking-widest uppercase opacity-70 mb-2" htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  required
                  className="w-full bg-transparent border-b border-foreground/20 py-3 focus:outline-none focus:border-accent transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs tracking-widest uppercase opacity-70 mb-2" htmlFor="phone">Phone (Optional)</label>
                <input
                  type="tel"
                  id="phone"
                  className="w-full bg-transparent border-b border-foreground/20 py-3 focus:outline-none focus:border-accent transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs tracking-widest uppercase opacity-70 mb-2" htmlFor="message">Message</label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  className="w-full bg-transparent border-b border-foreground/20 py-3 focus:outline-none focus:border-accent transition-colors resize-none"
                ></textarea>
              </div>

              <div className="mt-4">
                <Button
                  type="submit"
                  className="w-full"
                  disabled={formStatus === 'submitting'}
                >
                  {formStatus === 'submitting' ? 'Sending...' : 'Submit Enquiry'}
                </Button>
              </div>
            </form>
          )}
        </div>

      </div>
    </RevealSection>
  );
}
// test coderabbit