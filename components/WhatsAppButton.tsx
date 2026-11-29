"use client";

import { MessageCircle } from "lucide-react";
import { contact } from "@/lib/content";

export default function WhatsAppButton() {
  if (!contact.whatsappNumber) return null;

  const href = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
    contact.whatsappMessage
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      aria-label="Chat with Weavora on WhatsApp"
      className="fixed bottom-6 right-6 z-40 flex items-center justify-center w-14 h-14 rounded-full bg-[#2b3820] text-ivory shadow-[0_8px_24px_rgba(43,56,32,0.35)] hover:scale-105 transition-transform duration-300 ease-organic"
    >
      <MessageCircle size={26} />
    </a>
  );
}
