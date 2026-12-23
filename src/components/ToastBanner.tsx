import React from 'react';
import { Check } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const ToastBanner: React.FC = () => {
  const { toast } = useStore();
  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 bg-[#1C1917] text-[#FFFFFF] px-4 py-3 text-sm shadow-lg border border-[#342E2A] animate-fade-in-soft max-w-[calc(100vw-2.5rem)]"
    >
      <Check className="w-4 h-4 text-[#C5A059] shrink-0" strokeWidth={2} />
      <span className="truncate">{toast.text}</span>
    </div>
  );
};
