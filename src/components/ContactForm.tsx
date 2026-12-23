import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

interface ContactFormProps {
  compact?: boolean;
}

export const ContactForm: React.FC<ContactFormProps> = ({ compact = false }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = 'Please enter your name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (phone.trim() && !/^[+\d\s-]{8,15}$/.test(phone.trim())) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (!message.trim() || message.trim().length < 10) {
      next.message = 'Please share a short message (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  if (submitted) {
    return (
      <div className="bg-[#FFFFFF] border border-[#E4DAD0] p-8 text-center animate-fade-in-soft">
        <CheckCircle2 className="w-10 h-10 text-[#C5A059] mx-auto mb-3" strokeWidth={1.5} />
        <h3 className="font-serif text-2xl text-[#1C1917]">Message Received</h3>
        <p className="mt-2 text-sm text-[#5C544E] max-w-md mx-auto leading-relaxed">
          Thank you for reaching out to Aurelia. Our styling desk will reply to your inquiry within 24 hours.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 px-6 py-2.5 border border-[#1C1917] text-[#1C1917] text-xs font-medium tracking-[0.08em] uppercase hover:bg-[#1C1917] hover:text-[#FFFFFF] transition-colors cursor-pointer"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`bg-[#FFFFFF] border border-[#E4DAD0] ${compact ? 'p-6 sm:p-8' : 'p-6 sm:p-10'} space-y-5`}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-name" className="block text-xs uppercase tracking-[0.08em] text-[#5C544E] mb-1.5">
            Your Name *
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Priya Nair"
            className="w-full h-11 px-3.5 bg-[#FBF9F5] border border-[#DDD3C7] text-sm text-[#1C1917] focus:outline-none focus:border-[#C5A059]"
          />
          {errors.name && <p className="mt-1 text-xs text-[#9A2C2C]">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-xs uppercase tracking-[0.08em] text-[#5C544E] mb-1.5">
            Email Address *
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full h-11 px-3.5 bg-[#FBF9F5] border border-[#DDD3C7] text-sm text-[#1C1917] focus:outline-none focus:border-[#C5A059]"
          />
          {errors.email && <p className="mt-1 text-xs text-[#9A2C2C]">{errors.email}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="contact-phone" className="block text-xs uppercase tracking-[0.08em] text-[#5C544E] mb-1.5">
          Phone Number (Optional)
        </label>
        <input
          id="contact-phone"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+91 98000 00000"
          className="w-full h-11 px-3.5 bg-[#FBF9F5] border border-[#DDD3C7] text-sm text-[#1C1917] focus:outline-none focus:border-[#C5A059]"
        />
        {errors.phone && <p className="mt-1 text-xs text-[#9A2C2C]">{errors.phone}</p>}
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-xs uppercase tracking-[0.08em] text-[#5C544E] mb-1.5">
          Message *
        </label>
        <textarea
          id="contact-message"
          rows={compact ? 3 : 4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about sizing, styling advice, or your order inquiry..."
          className="w-full p-3.5 bg-[#FBF9F5] border border-[#DDD3C7] text-sm text-[#1C1917] focus:outline-none focus:border-[#C5A059] resize-none"
        />
        {errors.message && <p className="mt-1 text-xs text-[#9A2C2C]">{errors.message}</p>}
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto px-8 h-12 bg-[#1C1917] text-[#FFFFFF] text-xs font-medium tracking-[0.12em] uppercase hover:bg-[#312B27] transition-colors cursor-pointer"
      >
        Send Message
      </button>
    </form>
  );
};
