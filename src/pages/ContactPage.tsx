import React from 'react';
import { Clock, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { ContactForm } from '../components/ContactForm';

export const ContactPage: React.FC = () => {
  return (
    <main className="max-w-[1440px] mx-auto px-6 lg:px-10 py-14 lg:py-20">
      <div className="pb-10 border-b border-[#E4DAD0] max-w-2xl">
        <p className="text-[12px] uppercase tracking-[0.2em] text-[#9E7B34] mb-2">
          Client Concierge
        </p>
        <h1 className="font-serif text-[38px] lg:text-[52px] font-medium text-[#1C1917] leading-tight">
          Contact Us
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#5C544E] leading-relaxed">
          We are delighted to assist with sizing advice, bridal &amp; festive trousseau curation, or
          general boutique inquiries.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-5 text-sm">
            <div className="flex items-start gap-3.5 pb-5 border-b border-[#EAE2D8]">
              <Mail className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" strokeWidth={1.6} />
              <div>
                <p className="text-xs uppercase tracking-[0.08em] text-[#645A52]">Email</p>
                <a
                  href="mailto:care@aureliafashion.example"
                  className="text-base text-[#1C1917] hover:text-[#9E7B34] transition-colors"
                >
                  care@aureliafashion.example
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3.5 pb-5 border-b border-[#EAE2D8]">
              <Phone className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" strokeWidth={1.6} />
              <div>
                <p className="text-xs uppercase tracking-[0.08em] text-[#645A52]">Phone</p>
                <a
                  href="tel:+919800000000"
                  className="text-base text-[#1C1917] hover:text-[#9E7B34] transition-colors tabular-nums"
                >
                  +91 98000 00000
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3.5 pb-5 border-b border-[#EAE2D8]">
              <MapPin className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" strokeWidth={1.6} />
              <div>
                <p className="text-xs uppercase tracking-[0.08em] text-[#645A52]">Flagship Studio</p>
                <p className="text-base text-[#1C1917]">
                  14 Rope Walk Lane, Kala Ghoda, Mumbai 400001
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Clock className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" strokeWidth={1.6} />
              <div>
                <p className="text-xs uppercase tracking-[0.08em] text-[#645A52]">Boutique Hours</p>
                <p className="text-base text-[#1C1917]">Monday – Saturday, 10:00 AM – 8:00 PM IST</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="https://wa.me/919800000000?text=Hello%20Aurelia%2C%20I%20would%20like%20assistance%20with%20an%20order."
              target="_blank"
              rel="noreferrer"
              className="h-12 px-6 bg-[#1C1917] text-[#FFFFFF] text-xs font-medium tracking-[0.12em] uppercase inline-flex items-center gap-2 hover:bg-[#312B27] transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#C5A059]" strokeWidth={1.7} />
              Chat on WhatsApp
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="h-12 px-6 border border-[#1C1917] text-[#1C1917] text-xs font-medium tracking-[0.12em] uppercase inline-flex items-center gap-2 hover:bg-[#1C1917] hover:text-[#FFFFFF] transition-colors"
            >
              <Instagram className="w-4 h-4" strokeWidth={1.7} />
              @aurelia.fashion
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </main>
  );
};
