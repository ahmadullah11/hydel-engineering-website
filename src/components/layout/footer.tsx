import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { AccentLine } from "@/components/ui/accent-line";
import { OfficeAddress } from "@/components/ui/office-address";
import { WaveLines } from "@/components/ui/wave-lines";
import { company, navLinks } from "@/data/company";
import { services } from "@/data/services";
import { Logo } from "./logo";

const linkClass = "inline-block py-1.5 text-white/85 underline-offset-4 hover:text-white hover:underline";

export function Footer() {
  return (
    <footer className="on-dark relative overflow-hidden bg-navy text-white">
      <WaveLines className="inset-x-0 top-0 h-64 w-full text-sky/25" phase={3.4} lines={6} />
      <div className="relative mx-auto max-w-7xl px-5 pt-16 pb-8 sm:px-8 lg:pt-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.6fr_1.5fr_1.2fr]">
          <div>
            <Link href="/" aria-label={`${company.logoText}, home`} className="inline-block">
              <Logo />
            </Link>
            <AccentLine onDark className="mt-5" />
            <p className="mt-5 max-w-xs text-white/85">{company.description}</p>
          </div>

          <nav aria-label="Quick links">
            <h2 className="text-lg font-semibold tracking-normal">Quick links</h2>
            <ul className="mt-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services">
            <h2 className="text-lg font-semibold tracking-normal">Services</h2>
            <ul className="mt-3">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services#${service.slug}`} className={linkClass}>
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-lg font-semibold tracking-normal">Contact</h2>
            <address className="mt-4 space-y-4 text-white/85 not-italic">
              <p className="flex gap-3">
                <MapPin aria-hidden="true" className="mt-1 size-4 shrink-0 text-sky" />
                <OfficeAddress />
              </p>
              <p className="flex gap-3">
                <Mail aria-hidden="true" className="mt-1 size-4 shrink-0 text-sky" />
                <a
                  href={`mailto:${company.email}`}
                  className="min-w-0 break-words underline-offset-4 hover:text-white hover:underline"
                >
                  {company.email}
                </a>
              </p>
              {company.phones.map((phone) => (
                <p key={phone.href} className="flex gap-3">
                  <Phone aria-hidden="true" className="mt-1 size-4 shrink-0 text-sky" />
                  <a href={phone.href} className="underline-offset-4 hover:text-white hover:underline">
                    {phone.label}
                  </a>
                </p>
              ))}
            </address>
          </div>
        </div>
        <p className="mt-14 border-t border-white/15 pt-6 text-sm text-white/75">
          © {new Date().getFullYear()} {company.name} All rights reserved.
        </p>
      </div>
    </footer>
  );
}
