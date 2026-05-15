import { useEffect, useState } from "react";
import { ButtonLink } from "./ButtonLink";
import { BrandLogo } from "./BrandLogo";

const navLinks = [
  { href: "#mission", label: "Mission" },
  { href: "#story", label: "Story" },
  { href: "#impact", label: "Impact" },
  { href: "#pathways", label: "Pathways" },
  { href: "#programs", label: "Programs" },
  { href: "#camps", label: "Camps" },
  { href: "#donate", label: "Support" },
  { href: "#partner", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-navy-200 bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-10">
        <a
          href="#top"
          className="group flex min-w-0 items-center gap-2.5 font-display text-sm font-bold tracking-tight text-navy-900 sm:gap-3 sm:text-base"
        >
          <BrandLogo />
          <span className="hidden min-w-0 leading-tight sm:inline">
            <span className="block truncate">Layers</span>
            <span className="block truncate text-[10px] font-bold uppercase tracking-[0.2em] text-navy-600">
              Beyond Limits
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="px-2.5 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-navy-800 transition hover:text-navy-950 xl:px-3 xl:text-[11px]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          <ButtonLink href="#camps" variant="ghost" className="!px-5 !py-3">
            Camps
          </ButtonLink>
          <ButtonLink href="#partner" variant="primary" className="!px-5 !py-3">
            Join us
          </ButtonLink>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center border border-navy-200 bg-white px-3 py-2 text-xs font-bold uppercase tracking-[0.14em] text-navy-900 lg:hidden"
          aria-expanded={open}
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          {open ? "Close" : "Menu"}
        </button>
      </nav>

      {open ? (
        <div className="border-t border-navy-200 bg-white px-4 py-4 lg:hidden">
          <ul className="flex max-h-[70vh] flex-col gap-0 overflow-y-auto">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block border-b border-navy-100 py-3 text-xs font-bold uppercase tracking-[0.14em] text-navy-800"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-4">
              <ButtonLink href="#partner" variant="primary" className="w-full text-center">
                Join us
              </ButtonLink>
            </li>
          </ul>
        </div>
      ) : null}
    </header>
  );
}
