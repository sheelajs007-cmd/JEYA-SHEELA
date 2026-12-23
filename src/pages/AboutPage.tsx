import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { IMAGES } from '../data/catalog';
import { ImageWithFallback } from '../components/ImageWithFallback';

const PILLARS = [
  {
    num: '01.',
    title: 'Thoughtful Fabrics',
    body: 'We select breathable Belgian linen, pure Chanderi cotton-silk, matte silk satin, and handwoven Banarasi tissue designed to feel effortless across seasons.',
  },
  {
    num: '02.',
    title: 'Timeless Silhouettes',
    body: 'Clean architectural tailoring meets soft Indian draping—created to transition seamlessly from quiet mornings to celebratory evenings.',
  },
  {
    num: '03.',
    title: 'Conscious Small Runs',
    body: 'Each collection is produced in modest quantities with artisan workshops to uphold stitch integrity, rich drape, and lasting quality.',
  },
];

export const AboutPage: React.FC = () => {
  return (
    <main className="w-full">
      <section className="max-w-[1440px] mx-auto px-6 lg:px-10 py-14 lg:py-22 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center">
          <p className="text-[12px] uppercase tracking-[0.2em] text-[#9E7B34] mb-3">Our Story</p>
          <h1 className="font-serif text-[38px] lg:text-[54px] font-medium text-[#1C1917] leading-[1.08]">
            ABOUT OUR STORE
          </h1>
          <p className="mt-6 text-[17px] text-[#3F3934] leading-[1.8] max-w-xl">
            Welcome to our modern women&apos;s fashion store. We bring together trendy, elegant and
            comfortable fashion collections designed to make every woman feel confident and stylish.
          </p>
          <p className="mt-4 text-[15px] text-[#5C544E] leading-[1.75] max-w-xl">
            From handwoven tissue sarees and tonal Chanderi kurtis to crisp linen co-ords and
            bias-cut evening dresses, every Aurelia piece balances modern proportion with enduring
            warmth.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              to="/new-arrivals"
              className="h-12 px-8 bg-[#1C1917] text-[#FFFFFF] text-xs font-medium tracking-[0.14em] uppercase inline-flex items-center gap-2 hover:bg-[#312B27] transition-colors"
            >
              Shop New Arrivals
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="h-12 px-8 border border-[#1C1917] text-[#1C1917] text-xs font-medium tracking-[0.14em] uppercase inline-flex items-center hover:bg-[#1C1917] hover:text-[#FFFFFF] transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6 grid grid-cols-2 gap-4 items-stretch min-h-[380px]">
          <div className="overflow-hidden bg-[#F3EDE4] aspect-[3/4]">
            <ImageWithFallback
              src={IMAGES.kurti}
              alt="Ivory Chanderi festive kurti editorial"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div className="overflow-hidden bg-[#F3EDE4] aspect-[3/4] sm:mt-8">
            <ImageWithFallback
              src={IMAGES.coord}
              alt="Tailored beige linen co-ord editorial"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
      </section>

      <section className="w-full bg-[#FFFFFF] border-y border-[#EAE2D8]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-16 lg:py-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14">
            {PILLARS.map((item) => (
              <div key={item.num} className="pt-6 border-t border-[#C5A059]/60">
                <span className="font-serif text-2xl text-[#C5A059] tabular-nums">{item.num}</span>
                <h2 className="mt-2 font-serif text-2xl font-medium text-[#1C1917]">{item.title}</h2>
                <p className="mt-3 text-sm text-[#5C544E] leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};
