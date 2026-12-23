import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1C1917] text-[#FBF9F5] border-t border-[#2E2926]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 pt-16 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 pb-12 border-b border-[#332E2A]">
          {/* Brand Column */}
          <div>
            <Link
              to="/"
              className="font-serif text-[28px] font-semibold tracking-[0.14em] text-[#FFFFFF] inline-block mb-4"
            >
              AURELIA
            </Link>
            <p className="text-sm text-[#CFC7BE] leading-relaxed max-w-xs mb-6">
              Modern women&apos;s fashion bringing together contemporary silhouettes, handwoven
              Indian elegance, and effortless daily comfort.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full border border-[#443D37] flex items-center justify-center text-[#E8DED2] hover:border-[#C5A059] hover:text-[#C5A059] transition-colors"
              >
                <Instagram className="w-4 h-4" strokeWidth={1.6} />
              </a>
              <a
                href="https://wa.me/919800000000"
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-full border border-[#443D37] flex items-center justify-center text-[#E8DED2] hover:border-[#C5A059] hover:text-[#C5A059] transition-colors"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.6} />
              </a>
              <a
                href="mailto:care@aureliafashion.example"
                aria-label="Email Us"
                className="w-10 h-10 rounded-full border border-[#443D37] flex items-center justify-center text-[#E8DED2] hover:border-[#C5A059] hover:text-[#C5A059] transition-colors"
              >
                <Mail className="w-4 h-4" strokeWidth={1.6} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-sans text-[12px] font-semibold tracking-[0.14em] uppercase text-[#C5A059] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-[#DDD6CE]">
              <li>
                <Link to="/" className="hover:text-[#FFFFFF] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/new-arrivals" className="hover:text-[#FFFFFF] transition-colors">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link to="/western-wear" className="hover:text-[#FFFFFF] transition-colors">
                  Western Wear
                </Link>
              </li>
              <li>
                <Link to="/ethnic-wear" className="hover:text-[#FFFFFF] transition-colors">
                  Ethnic Wear
                </Link>
              </li>
              <li>
                <Link to="/dresses" className="hover:text-[#FFFFFF] transition-colors">
                  Dresses
                </Link>
              </li>
              <li>
                <Link to="/collections" className="hover:text-[#FFFFFF] transition-colors">
                  Collections
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="font-sans text-[12px] font-semibold tracking-[0.14em] uppercase text-[#C5A059] mb-4">
              Customer Support
            </h3>
            <ul className="space-y-2.5 text-sm text-[#DDD6CE]">
              <li>
                <Link to="/about" className="hover:text-[#FFFFFF] transition-colors">
                  About Our Store
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#FFFFFF] transition-colors">
                  Contact &amp; Styling Help
                </Link>
              </li>
              <li className="flex items-start gap-2 pt-1 text-[#CFC7BE]">
                <Phone className="w-4 h-4 mt-0.5 text-[#C5A059] shrink-0" strokeWidth={1.6} />
                <span className="tabular-nums">+91 98000 00000</span>
              </li>
              <li className="flex items-start gap-2 text-[#CFC7BE]">
                <Mail className="w-4 h-4 mt-0.5 text-[#C5A059] shrink-0" strokeWidth={1.6} />
                <span>care@aureliafashion.example</span>
              </li>
              <li className="flex items-start gap-2 text-[#CFC7BE]">
                <MapPin className="w-4 h-4 mt-0.5 text-[#C5A059] shrink-0" strokeWidth={1.6} />
                <span>Kala Ghoda, Mumbai · Mon–Sat, 10 AM – 8 PM</span>
              </li>
            </ul>
          </div>

          {/* Shopping Information */}
          <div>
            <h3 className="font-sans text-[12px] font-semibold tracking-[0.14em] uppercase text-[#C5A059] mb-4">
              Shopping Information
            </h3>
            <ul className="space-y-2.5 text-sm text-[#DDD6CE]">
              <li>Complimentary shipping over ₹2,999</li>
              <li>Easy 14-day size exchange</li>
              <li>Cash on Delivery available (demo)</li>
              <li>Cart &amp; wishlist saved in your browser</li>
              <li>
                <Link to="/shop/sarees" className="hover:text-[#FFFFFF] transition-colors">
                  Shop Handwoven Sarees
                </Link>
              </li>
              <li>
                <Link to="/shop/accessories" className="hover:text-[#FFFFFF] transition-colors">
                  Shop Curated Accessories
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#AEA59B]">
          <p>© {new Date().getFullYear()} Aurelia Modern Women&apos;s Fashion. All rights reserved.</p>
          <p className="tracking-wide">Frontend demonstration storefront · LocalStorage persistence</p>
        </div>
      </div>
    </footer>
  );
};
