import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { STUDIO_CONFIG } from "@/config/studio";

const FOOTER_NAVIGATION = [
  { label: "Projects", href: "/#projects" },
  { label: "Studio", href: "/#studio" },
  { label: "Services", href: "/#services" },
  { label: "Process", href: "/#process" },
  { label: "Contact", href: "/#contact" },
];

const CONCEPT_LINKS = [
  { label: "The Ivory Residence", href: "/projects/the-ivory-residence" },
  { label: "The Earth House", href: "/projects/the-earth-house" },
  { label: "The Urban Retreat", href: "/projects/the-urban-retreat" },
];

export function Footer() {
  return (
    <footer className="border-t border-forest bg-botanical pt-16 pb-[calc(5rem+env(safe-area-inset-bottom))] text-chalk sm:pt-20 sm:pb-16">
      <Container className="max-w-[1440px]">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          <div className="sm:col-span-2 lg:col-span-4">
            <Link
              href="/"
              aria-label="The Space Studio home"
              className="inline-flex items-center gap-4"
            >
              <span className="inline-flex h-14 w-14 shrink-0 overflow-hidden rounded-full ring-1 ring-white/25 sm:h-16 sm:w-16">
                <Image
                  src="/assets/logodemo.png"
                  alt="THE SPACE STUDIO"
                  width={1254}
                  height={1254}
                  className="h-full w-full object-cover"
                />
              </span>
              <span className="font-serif text-sm tracking-[0.22em] text-white uppercase sm:text-base">
                The Space Studio
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-sage/85 sm:text-sm">
              {STUDIO_CONFIG.tagline} Interior architecture, residential spaces,
              commercial environments, and bespoke styling.
            </p>
          </div>

          <div className="lg:col-span-2">
            <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-moss">
              Studio
            </p>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_NAVIGATION.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-block py-0.5 text-[13px] uppercase tracking-[0.18em] text-chalk/85 transition-colors hover:text-moss sm:text-xs"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-moss">
              Concept Studies
            </p>
            <ul className="mt-4 space-y-2.5">
              {CONCEPT_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-block py-0.5 text-[13px] uppercase tracking-[0.16em] text-chalk/85 transition-colors hover:text-moss sm:text-xs"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="sm:col-span-2 lg:col-span-3">
            <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-moss">
              Enquiries
            </p>
            <ul className="mt-4 space-y-2.5 text-[13px] leading-relaxed text-chalk/85 sm:text-xs">
              <li>
                <a
                  href={`mailto:${STUDIO_CONFIG.emailPlaceholder}`}
                  className="transition-colors hover:text-moss"
                >
                  {STUDIO_CONFIG.emailPlaceholder}
                </a>
              </li>
              <li>{STUDIO_CONFIG.phonePlaceholder}</li>
              <li className="text-sage/75">{STUDIO_CONFIG.addressPlaceholder}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-white/15 pt-8 text-[11px] uppercase tracking-[0.18em] text-sage/70 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {STUDIO_CONFIG.name}. All rights
            reserved.
          </p>
          <p>Spaces that feel like you.</p>
        </div>
      </Container>
    </footer>
  );
}
