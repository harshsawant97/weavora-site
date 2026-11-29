import type { Metadata } from "next";
import { Mail, Phone, MessageCircle, Instagram, Linkedin, MapPin } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/ui/Reveal";
import { brand, contact } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Weavora — Pune, Maharashtra, India.",
};

export default function ContactPage() {
  const whatsappHref = contact.whatsappNumber
    ? `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(contact.whatsappMessage)}`
    : null;

  const rows = [
    { icon: MapPin, label: "Location", value: brand.location, href: undefined },
    { icon: Mail, label: "Email", value: contact.email, href: `mailto:${contact.email}` },
    { icon: Phone, label: "Phone", value: contact.phone, href: `tel:${contact.phone}` },
    ...(whatsappHref ? [{ icon: MessageCircle, label: "WhatsApp", value: "Chat with us", href: whatsappHref }] : []),
  ];

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title={<>Let&rsquo;s talk packaging.</>}
        description="Reach out about bulk orders, samples, or anything else — we're based in Pune and happy to help."
      />

      <section className="bg-ivory py-16 lg:py-24">
        <div className="container-edge grid lg:grid-cols-2 gap-16">
          <div>
            <ul className="space-y-8">
              {rows.map((row, i) => (
                <Reveal key={row.label} delay={i * 0.08}>
                  <li className="flex items-start gap-5 border-b border-forest/10 pb-8">
                    <span className="p-3 rounded-full bg-forest/10 text-forest shrink-0">
                      <row.icon size={20} />
                    </span>
                    <div>
                      <p className="eyebrow mb-1">{row.label}</p>
                      {row.href ? (
                        <a
                          href={row.href}
                          target={row.href.startsWith("http") ? "_blank" : undefined}
                          rel={row.href.startsWith("http") ? "noreferrer noopener" : undefined}
                          className="font-display text-xl text-forest link-underline"
                        >
                          {row.value}
                        </a>
                      ) : (
                        <p className="font-display text-xl text-forest">{row.value}</p>
                      )}
                    </div>
                  </li>
                </Reveal>
              ))}
            </ul>

            <Reveal delay={0.3}>
              <div className="flex items-center gap-4 mt-10">
                {contact.instagram && (
                  <a
                    href={contact.instagram}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label="Weavora on Instagram"
                    className="p-3 border border-forest/20 rounded-full text-forest hover:bg-forest hover:text-ivory transition-colors"
                  >
                    <Instagram size={18} />
                  </a>
                )}
                {contact.linkedin && (
                  <a
                    href={contact.linkedin}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label="Weavora on LinkedIn"
                    className="p-3 border border-forest/20 rounded-full text-forest hover:bg-forest hover:text-ivory transition-colors"
                  >
                    <Linkedin size={18} />
                  </a>
                )}
              </div>
            </Reveal>
          </div>

          <Reveal as="scale" delay={0.1}>
            <div className="relative aspect-square lg:aspect-auto lg:h-full min-h-[320px] rounded-[2rem] bg-forest flex items-center justify-center p-10 text-center overflow-hidden">
              <div className="grain-overlay opacity-10" />
              <p className="font-display text-ivory text-2xl sm:text-3xl italic leading-relaxed relative">
                &ldquo;Turning Waste
                <br />
                Into Worth.&rdquo;
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
