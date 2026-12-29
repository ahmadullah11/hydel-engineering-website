"use client";

import { Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { buttonBase, buttonStyles } from "@/components/ui/button-link";
import { Modal } from "@/components/ui/modal";
import { company, navLinks } from "@/data/company";

/** Contact has its own button, so the inline links leave it out. */
const inlineLinks = navLinks.filter((link) => link.href !== "/contact");

export function Navbar({ logo }: { logo: ReactNode }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeDrawer = () => setDrawerOpen(false);

  return (
    <header
      className={`on-dark fixed inset-x-0 top-0 z-40 text-white transition-[background-color,box-shadow] duration-300 ${
        scrolled ? "bg-navy shadow-[0_1px_0_rgb(255_255_255/0.14)]" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" aria-label={`${company.logoText}, home`} className="shrink-0">
          {logo}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          <ul className="flex items-center gap-7">
            {inlineLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className="group relative block py-2 font-medium"
                  >
                    {link.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 bottom-0 h-0.5 origin-left -skew-x-[30deg] bg-sky transition-transform duration-200 ${
                        active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link
            href="/contact"
            aria-current={pathname === "/contact" ? "page" : undefined}
            className={`${buttonBase} ${buttonStyles.sky} !min-h-11 !px-5 !py-2`}
          >
            Contact Us
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          aria-haspopup="dialog"
          aria-expanded={drawerOpen}
          className="-mr-2 grid size-12 place-items-center lg:hidden"
        >
          <Menu aria-hidden="true" className="size-7" />
          <span className="sr-only">Open menu</span>
        </button>
      </div>

      <Modal
        open={drawerOpen}
        onClose={closeDrawer}
        label="Menu"
        className="drawer on-dark fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(22rem,88vw)] max-w-none bg-navy p-0 text-white"
      >
        <div className="flex min-h-full flex-col px-6 pb-8">
          <div className="flex h-20 items-center justify-end">
            <button type="button" onClick={closeDrawer} className="-mr-3 grid size-12 place-items-center">
              <X aria-hidden="true" className="size-7" />
              <span className="sr-only">Close menu</span>
            </button>
          </div>
          <nav aria-label="Mobile">
            <ul>
              {inlineLinks.map((link) => {
                const active = pathname === link.href;
                return (
                  <li key={link.href} className="border-b border-white/15">
                    <Link
                      href={link.href}
                      onClick={closeDrawer}
                      aria-current={active ? "page" : undefined}
                      className={`flex min-h-14 items-center font-display text-xl font-semibold ${
                        active ? "text-sky" : "text-white"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <Link href="/contact" onClick={closeDrawer} className={`${buttonBase} ${buttonStyles.sky} mt-8`}>
            Contact Us
          </Link>
          <ul className="mt-auto space-y-1 pt-10">
            {company.phones.map((phone) => (
              <li key={phone.href}>
                <a href={phone.href} className="flex min-h-11 items-center gap-3 text-white/90 hover:text-white">
                  <Phone aria-hidden="true" className="size-4 text-sky" />
                  {phone.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Modal>
    </header>
  );
}
