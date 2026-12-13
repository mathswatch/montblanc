import React from "react";
import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/447301237069?text=Hello%20Montblanc%20Bathrooms%2C%20I'd%20like%20to%20enquire%20about%20a%20bathroom%20project."
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-4 right-4 z-40 flex items-center gap-2 bg-[#25D366] px-3 py-2.5 text-white shadow-lg transition-transform hover:scale-[1.03] sm:bottom-6 sm:right-6 sm:gap-3 sm:px-5 sm:py-4"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="fill-white h-5 w-5 sm:h-6 sm:w-6" />
      <span className="text-xs font-semibold uppercase tracking-[0.1em] sm:text-sm">Chat on WhatsApp</span>
    </a>
  );
}