import Link from "next/link";

import {
  ArrowUp,
  ArrowRight,
  ArrowUpRight,
  Mail,
} from "lucide-react";

/* Footer Navigation Links */

const footerLinks = [
  {
    title: "Products",
    links: [
      {
        name: "Boom Cloud ERP",
        href: "/products/cloud-erp",
      },
      {
        name: "Small Business ERP",
        href: "/products/small-business-erp",
      },
      {
        name: "Human Resource Management (HRM)",
        href: "/products/hrm",
      },
      {
        name: "Sales Force Automation (SFA)",
        href: "/products/sfa",
      },
      {
        name: "Warehouse Management (WMS)",
        href: "/products/warehouse-management",
      },
      {
        name: "Point of Sale (POS)",
        href: "/products/pos",
      },
    ],
  },
  {
    title: "Quick Links",
    links: [
      {
        name: "Home",
        href: "/",
      },
      {
        name: "Our Products",
        href: "/#products",
      },
      {
        name: "Business Solutions",
        href: "/#solutions",
      },
      {
        name: "ERP Modules",
        href: "/#erp-modules",
      },
      {
        name: "Industry Solutions",
        href: "/#industries",
      },
      {
        name: "Marketplace",
        href: "/marketplace",
      },
    ],
  },
  {
    title: "Resources",
    links: [
      {
        name: "About Boom ERP",
        href: "/about",
      },
      {
        name: "Customer Stories",
        href: "/customer-stories",
      },
      {
        name: "ERP Guides & Articles",
        href: "/resources",
      },
      {
        name: "Contact Us",
        href: "/contact",
      },
      {
        name: "Request Free Demo",
        href: "/#demo",
      },
    ],
  },
];

/* Main Footer Component */

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#0B1928] text-white">

      {/* Main Footer */}

      <div className="mx-auto max-w-[1400px] px-6 pb-14 pt-16 md:px-10 lg:pb-16 lg:pt-20">

        <div className="grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-[1.35fr_1.2fr_0.85fr_0.85fr]">

          {/* Company & Contact Information */}

          <div>

            {/* Boom ERP Logo */}

            <Link
              href="/"
              aria-label="Boom ERP Home"
              className="inline-flex items-center gap-1.5 text-3xl font-extrabold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFD447]"
            >

              <span className="text-white">
                Boom
              </span>

              <span className="text-[#FFD447]">
                ERP
              </span>

            </Link>

            <p className="mt-2 text-xs font-medium tracking-wider text-[#A7BCCD]">

              INTEGRATED BUSINESS SOLUTIONS

            </p>

            <p className="mt-5 max-w-sm text-sm leading-7 text-[#A7BCCD]">

              Connect your finance, procurement,
              inventory, sales and business operations
              through a unified ERP platform.

            </p>

            {/* Contact Us */}

            <Link
              href="/contact"
              className="group mt-6 inline-flex items-center gap-3 text-sm font-semibold text-[#D5E3EE] transition-colors duration-300 hover:text-[#FFD447] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFD447]"
            >

              <Mail
                size={18}
                aria-hidden="true"
              />

              Contact Our Team

              <ArrowUpRight
                size={15}
                aria-hidden="true"
                className="transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
              />

            </Link>

            {/* Free Demo Button */}

            <div className="mt-7">

              <Link
                href="/#demo"
                className="group inline-flex items-center justify-center gap-3 rounded-lg bg-[#FFD447] px-5 py-3 text-sm font-bold text-[#17345A] transition-colors duration-300 hover:bg-[#F4C32D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >

                Request Free Demo

                <ArrowRight
                  size={17}
                  aria-hidden="true"
                  className="transition-transform duration-300 motion-safe:group-hover:translate-x-1"
                />

              </Link>

            </div>

          </div>

          {/* Navigation Columns */}

          {footerLinks.map((group) => (

            <nav
              key={group.title}
              aria-label={`Footer ${group.title}`}
            >

              <h3 className="text-lg font-semibold tracking-tight text-white">

                {group.title}

              </h3>

              {/* Golden Accent Line */}

              <div
                aria-hidden="true"
                className="mb-6 mt-3 h-0.5 w-8 rounded-full bg-[#FFD447]"
              />

              <ul className="space-y-3">

                {group.links.map((link) => (

                  <li key={link.name}>

                    <Link
                      href={link.href}
                      className="group relative inline-flex items-center gap-2 text-sm leading-6 text-[#A7BCCD] transition-colors duration-300 hover:text-[#FFD447] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFD447]"
                    >

                      <span className="transition-transform duration-300 motion-safe:group-hover:translate-x-1">

                        {link.name}

                      </span>

                      <ArrowUpRight
                        size={13}
                        aria-hidden="true"
                        className="shrink-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                      />

                    </Link>

                  </li>

                ))}

              </ul>

            </nav>

          ))}

        </div>

      </div>

      {/* Bottom Footer */}

      <div className="border-t border-white/10 bg-[#081420]">

        <div className="mx-auto max-w-[1400px] px-6 py-6 md:px-10">

          <div className="flex flex-col items-center justify-between gap-5 sm:flex-row">

            {/* Copyright */}

            <p className="text-center text-sm leading-6 text-[#A7BCCD] sm:text-left">

              © 2027 Boom ERP. All rights reserved.

            </p>

            {/* Bottom Navigation */}

            <div className="flex flex-wrap items-center justify-center gap-5">

              <Link
                href="/about"
                className="text-sm text-[#A7BCCD] transition-colors duration-300 hover:text-[#FFD447] focus-visible:outline-2 focus-visible:outline-[#FFD447]"
              >

                About Us

              </Link>

              <span
                aria-hidden="true"
                className="h-4 w-px bg-white/15"
              />

              <Link
                href="/contact"
                className="text-sm text-[#A7BCCD] transition-colors duration-300 hover:text-[#FFD447] focus-visible:outline-2 focus-visible:outline-[#FFD447]"
              >

                Contact Us

              </Link>

              {/* Back to Top */}

              <a
                href="#"
                aria-label="Back to top of page"
                className="group flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-[#D5E3EE] transition-all duration-300 hover:border-[#FFD447] hover:bg-[#FFD447] hover:text-[#17345A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFD447]"
              >

                <ArrowUp
                  size={19}
                  aria-hidden="true"
                  className="transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5"
                />

              </a>

            </div>

          </div>

        </div>

      </div>

    </footer>
  );
}