import Link from "next/link";
import { Instagram, Linkedin } from "lucide-react";
import Logo from "./ui/Logo";
import { brand, footerNav, contact } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="bg-forest text-ivory relative overflow-hidden">
      <div className="container-edge py-16 lg:py-20 relative">
        <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr_1fr] gap-12 lg:gap-8">
          <div>
            <Logo color="rgb(var(--ivory))" />
            <p className="mt-5 font-display text-2xl italic text-ivory/90">{brand.tagline}</p>
            <p className="mt-4 font-sans text-sm text-ivory/60 max-w-xs leading-relaxed">
              {brand.description}
            </p>
            <div className="flex items-center gap-4 mt-6">
              {contact.instagram && (
                <a
                  href={contact.instagram}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="Weavora on Instagram"
                  className="p-2 border border-ivory/25 rounded-full hover:bg-ivory/10 transition-colors"
                >
                  <Instagram size={16} />
                </a>
              )}
              {contact.linkedin && (
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="Weavora on LinkedIn"
                  className="p-2 border border-ivory/25 rounded-full hover:bg-ivory/10 transition-colors"
                >
                  <Linkedin size={16} />
                </a>
              )}
            </div>
          </div>

          <div>
            <p className="eyebrow text-gold/80 mb-5">Explore</p>
            <ul className="space-y-3">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="link-underline font-sans text-sm text-ivory/75 hover:text-ivory">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow text-gold/80 mb-5">Reach Us</p>
            <address className="not-italic font-sans text-sm text-ivory/75 space-y-2 leading-relaxed">
              <p>{brand.location}</p>
              <p>
                <a href={`mailto:${contact.email}`} className="link-underline">
                  {contact.email}
                </a>
              </p>
              <p>
                <a href={`tel:${contact.phone}`} className="link-underline">
                  {contact.phone}
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-ivory/15 flex flex-col sm:flex-row items-center justify-between gap-4 font-sans text-xs text-ivory/50">
          <p>&copy; {new Date().getFullYear()} Weavora. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="link-underline hover:text-ivory/80">
              Privacy Policy
            </Link>
            <Link href="/terms" className="link-underline hover:text-ivory/80">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
