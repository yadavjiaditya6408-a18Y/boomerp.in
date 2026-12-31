import Link from "next/link";

import {
  ArrowUp,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";

const footerLinks = [
  {
    title: "Products & Solutions",
    links: [
      { name: "Our Products", href: "/#products" },
      { name: "Business Solutions", href: "/#solutions" },
      { name: "ERP Modules", href: "/#erp-modules" },
      { name: "Industry Solutions", href: "/#industries" },
      { name: "Marketplace", href: "/marketplace" },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "About Us", href: "/about" },
      { name: "Customer Stories", href: "/customer-stories" },
      { name: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { name: "ERP Guides & Articles", href: "/resources" },
      { name: "Request a Demo", href: "/#demo" },
    ],
  },
];

export default function Footer() {

  return (
    <footer className="relative isolate overflow-hidden bg-[#0B1224] text-white">

      {/* Top Gradient Line */}

      <div
        aria-hidden="true"
        className="h-1 bg-linear-to-r from-blue-600 via-violet-500 to-orange-400"
      />

      {/* Background Glow */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-blue-600/15 blur-[140px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 -z-10 h-96 w-96 rounded-full bg-violet-600/15 blur-[140px]"
      />

      <div className="mx-auto max-w-7xl px-6 pb-8 pt-14">

        {/* Top Footer CTA */}

        <div className="mb-16 flex flex-col items-start justify-between gap-7 rounded-3xl border border-white/10 bg-linear-to-r from-blue-950 to-indigo-950 p-7 md:flex-row md:items-center md:p-10">

          <div>

            <h2 className="text-2xl font-bold tracking-tight text-white md:text-3xl">

              Ready to transform your business?

            </h2>

            <p className="mt-3 max-w-xl leading-7 text-slate-300">

              Explore how Boom ERP can help connect your
              business operations through one integrated platform.

            </p>

          </div>

          <Link
            href="/#demo"
            className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300"
          >

            Request Free Demo

            <ArrowRight
              size={20}
              aria-hidden="true"
              className="transition-transform motion-safe:group-hover:translate-x-1"
            />

          </Link>

        </div>

        {/* Main Footer Content */}

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_0.8fr_0.9fr]">

          {/* Company Information */}

          <div>

            {/* Brand Logo */}

            <Link
              href="/"
              className="inline-flex items-center gap-2 text-3xl font-extrabold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300"
            >

              <span className="text-blue-400">

                Boom

              </span>

              <span className="text-orange-400">

                ERP

              </span>

            </Link>

            <p className="mt-5 max-w-xs leading-7 text-slate-400">

              Connecting finance, inventory, sales,
              procurement and business operations through
              integrated ERP solutions.

            </p>

            {/* Contact Link */}

            <Link
              href="/contact"
              className="group mt-6 inline-flex items-center gap-2 font-semibold text-blue-300 transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300"
            >

              Connect With Our Team

              <ArrowUpRight
                size={18}
                aria-hidden="true"
                className="transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
              />

            </Link>

          </div>

          {/* Footer Navigation */}

          {footerLinks.map((group) => (

            <nav
              key={group.title}
              aria-label={`Footer ${group.title}`}
            >

              <h3 className="mb-3 text-lg font-bold text-white">

                {group.title}

              </h3>

              <div
                aria-hidden="true"
                className="mb-6 h-0.5 w-9 rounded-full bg-linear-to-r from-blue-400 to-violet-400"
              />

              <ul className="space-y-4">

                {group.links.map((link) => (

                  <li key={link.name}>

                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-2 text-sm leading-6 text-slate-400 transition-colors hover:text-blue-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300"
                    >

                      {link.name}

                      <ArrowUpRight
                        size={14}
                        aria-hidden="true"
                        className="opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                      />

                    </Link>

                  </li>

                ))}

              </ul>

            </nav>

          ))}

        </div>

        {/* Bottom Divider */}

        <div className="mb-7 mt-14 border-t border-white/10" />

        {/* Bottom Footer */}

        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">

          {/* Copyright */}

          <p className="text-center text-sm text-slate-400 sm:text-left">

            © 2026 Boom ERP. All rights reserved.

          </p>

          {/* Back to Top */}

          <Link
            href="/#top"
            className="group inline-flex items-center gap-3 text-sm font-semibold text-slate-300 transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300"
          >

            Back to Top

            <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-blue-300 transition-colors group-hover:border-blue-600 group-hover:bg-blue-600 group-hover:text-white">

              <ArrowUp
                size={21}
                aria-hidden="true"
              />

            </span>

          </Link>

        </div>

      </div>

    </footer>
  );
}