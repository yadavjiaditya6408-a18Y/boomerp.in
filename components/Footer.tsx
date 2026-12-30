import Link from "next/link";
import { ArrowUp } from "lucide-react";

const footerLinks = [
  {
    title: "Products & Solutions",
    links: [
      { name: "Our Products", href: "/#products" },
      { name: "Business Solutions", href: "/#solutions" },
      { name: "ERP Modules", href: "/#erp-modules" },
      { name: "Industry Solutions", href: "/#industries" },
      { name: "Marketplace", href: "/#marketplace" },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "About Us", href: "/#about" },
      { name: "Customer Stories", href: "/#customer-stories" },
      { name: "Contact Us", href: "/#contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { name: "ERP Guides & Articles", href: "/#resources" },
      { name: "Request a Demo", href: "/#demo" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="mx-auto max-w-7xl px-6 pb-8 pt-16">

        {/* Main Footer Content */}

        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">

          {/* Company Information */}

          <div>
            <Link
              href="/#top"
              className="text-3xl font-bold text-teal-300"
            >
              Boom ERP
            </Link>

            <p className="mt-5 leading-7 text-slate-300">
              Connecting finance, inventory, sales,
              procurement and business operations through
              integrated ERP solutions.
            </p>

            <Link
              href="/#demo"
              className="mt-6 inline-block rounded-lg bg-teal-700 px-5 py-3 font-semibold text-white transition hover:bg-teal-600"
            >
              Request Free Demo
            </Link>
          </div>

          {/* Footer Navigation Links */}

          {footerLinks.map((group) => (
            <nav
              key={group.title}
              aria-label={group.title}
            >
              <h3 className="mb-6 text-lg font-bold text-white">
                {group.title}
              </h3>

              <ul className="space-y-4">
                {group.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-slate-300 transition hover:text-teal-300 hover:underline"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

        </div>

        {/* Footer Divider */}

        <div className="mb-8 mt-14 border-t border-slate-700" />

        {/* Bottom Footer */}

        <div className="flex flex-col items-center justify-between gap-5 sm:flex-row">

          <p className="text-sm text-slate-400">
            © 2026 Boom ERP.
          </p>

          {/* Back to Top */}

          <Link
            href="/#top"
            className="flex items-center gap-2 font-medium text-teal-300 hover:text-white"
          >
            Back to Top
            <ArrowUp size={20} />
          </Link>

        </div>
      </div>
    </footer>
  );
}