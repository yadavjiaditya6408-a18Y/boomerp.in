"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";

import {
  Cloud,
  BriefcaseBusiness,
  Users,
  Store,
  Warehouse,
  TrendingUp,
  Calculator,
  ShoppingBag,
  Boxes,
  Factory,
  BookOpen,
  MessageSquare,
  ChevronDown,
  ArrowRight,
  Menu,
  X,
} from "lucide-react";

const products = [
  {
    name: "Cloud ERP",
    description: "Integrated cloud business management.",
    icon: Cloud,
    href: "/products/cloud-erp",
  },
  {
    name: "Small Business ERP",
    description: "Flexible ERP for growing businesses.",
    icon: BriefcaseBusiness,
   href: "/products/small-business-erp",
  },
  {
  name: "Human Resource Management",
  description: "Manage employees and HR operations.",
  icon: Users,
  href: "/products/hrm",
},
  {
  name: "Point of Sale",
  description: "Simplify billing and retail sales.",
  icon: Store,
  href: "/products/pos",
},
  {
  name: "Warehouse Management",
  description: "Manage stock and warehouse operations.",
  icon: Warehouse,
  href: "/products/warehouse-management",
},
  {
  name: "Sales Force Automation",
  description: "Improve sales activities and planning.",
  icon: TrendingUp,
  href: "/products/sfa",
},
];

const solutions = [
  {
    name: "Finance & Accounting",
    description: "Manage business finances.",
    icon: Calculator,
    href: "/solution/finance-accounting",
  },
  {
  name: "Procurement",
  description: "Manage purchasing and suppliers.",
  icon: ShoppingBag,
  href: "/solution/procurement",
},  
  {
    name: "Inventory Management",
    description: "Track and control business stock.",
    icon: Boxes,
    href: "/solution/inventory-management",
  },
  {
    name: "Manufacturing",
    description: "Simplify production management.",
    icon: Factory,
    href: "/solution/manufacturing",
  },
  {
    name: "Sales Management",
    description: "Manage orders and sales activities.",
    icon: TrendingUp,
    href: "/solution/sales-management",
  },
];

const resources = [
  {
    name: "Blogs & Articles",
    description: "Explore ERP guides and insights.",
    icon: BookOpen,
    href: "/#resources",
  },
  {
    name: "Customer Stories",
    description: "Explore ERP business use cases.",
    icon: MessageSquare,
    href: "/#customer-stories",
  },
];

type MenuName = "products" | "solutions" | "resources";

export default function Navbar() {

  const [activeMenu, setActiveMenu] =
    useState<MenuName | null>(null);

  const [mobileOpen, setMobileOpen] = useState(false);

  const headerRef = useRef<HTMLElement>(null);

  const closeMenu = () => {
    setActiveMenu(null);
    setMobileOpen(false);
  };

  const toggleMenu = (menu: MenuName) => {
    setActiveMenu((current) =>
      current === menu ? null : menu
    );
  };

  useEffect(() => {

    const handleOutsideClick = (event: MouseEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setActiveMenu(null);
        setMobileOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveMenu(null);
        setMobileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };

  }, []);

  const menuItems =
    activeMenu === "products"
      ? products
      : activeMenu === "solutions"
      ? solutions
      : resources;

  const menuHeading =
    activeMenu === "products"
      ? "Explore Our Products"
      : activeMenu === "solutions"
      ? "Explore Our Solutions"
      : "Resources & Insights";

  const menuButtonStyle =
    "flex items-center gap-2 py-2 font-medium text-slate-700 hover:text-teal-700";

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 bg-white shadow-sm"
    >

      <div className="mx-auto max-w-7xl px-6">

        {/* Main Navbar */}

        <div className="flex items-center justify-between gap-6 py-5">

          {/* Logo */}

          <Link
            href="/"
            onClick={closeMenu}
            className="shrink-0 text-2xl font-bold text-teal-800"
          >
            ERP Studio
          </Link>

          {/* Desktop Navigation */}

          <nav className="hidden items-center gap-6 text-sm lg:flex">

            <button
              type="button"
              onClick={() => toggleMenu("products")}
              aria-expanded={activeMenu === "products"}
              className={menuButtonStyle}
            >
              Products
              <ChevronDown
                size={16}
                className={
                  activeMenu === "products"
                    ? "rotate-180 transition"
                    : "transition"
                }
              />
            </button>

            <button
              type="button"
              onClick={() => toggleMenu("solutions")}
              aria-expanded={activeMenu === "solutions"}
              className={menuButtonStyle}
            >
              Solutions
              <ChevronDown
                size={16}
                className={
                  activeMenu === "solutions"
                    ? "rotate-180 transition"
                    : "transition"
                }
              />
            </button>

            <Link
              href="/#marketplace"
              onClick={closeMenu}
              className="font-medium text-slate-700 hover:text-teal-700"
            >
              Marketplace
            </Link>

            <Link
              href="/#about"
              onClick={closeMenu}
              className="font-medium text-slate-700 hover:text-teal-700"
            >
              About Us
            </Link>

            <button
              type="button"
              onClick={() => toggleMenu("resources")}
              aria-expanded={activeMenu === "resources"}
              className={menuButtonStyle}
            >
              Resources
              <ChevronDown
                size={16}
                className={
                  activeMenu === "resources"
                    ? "rotate-180 transition"
                    : "transition"
                }
              />
            </button>

            <Link
              href="/#contact"
              onClick={closeMenu}
              className="font-medium text-slate-700 hover:text-teal-700"
            >
              Contact Us
            </Link>

          </nav>

          {/* Desktop Demo Button */}

          <Link
            href="/#demo"
            onClick={closeMenu}
            className="hidden shrink-0 rounded-lg bg-teal-800 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-900 lg:block"
          >
            Request Free Demo
          </Link>

          {/* Mobile Menu Button */}

          <button
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={mobileOpen}
            onClick={() => {
              setMobileOpen(!mobileOpen);
              setActiveMenu(null);
            }}
            className="rounded-lg p-2 text-teal-800 lg:hidden"
          >
            {mobileOpen ? <X size={28} /> : <Menu size={28} />}
          </button>

        </div>

        {/* Mobile Navigation */}

        {mobileOpen && (

          <nav className="space-y-4 border-t border-slate-200 py-5 lg:hidden">

            <button
              onClick={() => toggleMenu("products")}
              aria-expanded={activeMenu === "products"}
              className={menuButtonStyle}
            >
              Products <ChevronDown size={18} />
            </button>

            <button
              onClick={() => toggleMenu("solutions")}
              aria-expanded={activeMenu === "solutions"}
              className={menuButtonStyle}
            >
              Solutions <ChevronDown size={18} />
            </button>

            <Link href="/#marketplace" onClick={closeMenu} className="block">
              Marketplace
            </Link>

            <Link href="/#about" onClick={closeMenu} className="block">
              About Us
            </Link>

            <button
              onClick={() => toggleMenu("resources")}
              aria-expanded={activeMenu === "resources"}
              className={menuButtonStyle}
            >
              Resources <ChevronDown size={18} />
            </button>

            <Link href="/#contact" onClick={closeMenu} className="block">
              Contact Us
            </Link>

            <Link
              href="/#demo"
              onClick={closeMenu}
              className="block rounded-lg bg-teal-800 px-5 py-3 text-center font-semibold text-white"
            >
              Request Free Demo
            </Link>

          </nav>

        )}

        {/* Mega Menu */}

        {activeMenu && (

          <div
            className={`${
              mobileOpen ? "block" : "hidden"
            } max-h-[65vh] overflow-y-auto rounded-2xl border border-teal-100 bg-teal-50 p-5 shadow-2xl lg:absolute lg:inset-x-6 lg:top-full lg:mx-auto lg:block lg:max-w-7xl lg:p-8`}
          >

            {/* Mega Menu Heading */}

            <div className="mb-6 flex items-center justify-between">

              <h2 className="text-2xl font-bold text-teal-900">

                {menuHeading}

              </h2>

              <button
                type="button"
                aria-label="Close mega menu"
                onClick={() => setActiveMenu(null)}
                className="rounded-lg p-2 text-teal-800 hover:bg-teal-100"
              >
                <X size={22} />
              </button>

            </div>

            <div
              className={`grid gap-8 ${
                activeMenu === "products"
                  ? "lg:grid-cols-[2fr_1fr]"
                  : "lg:grid-cols-1"
              }`}
            >

              {/* Menu Items */}

              <div className="grid content-start gap-4 sm:grid-cols-2">

                {menuItems.map((item) => {

                  const Icon = item.icon;

                  return (

                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={closeMenu}
                      className="group flex items-start gap-4 rounded-xl border border-transparent bg-white p-5 transition hover:border-teal-400 hover:shadow-md"
                    >

                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-700 group-hover:bg-teal-800 group-hover:text-white">

                        <Icon size={25} />

                      </div>

                      <div>

                        <h3 className="mb-2 font-bold text-slate-900 group-hover:text-teal-700">

                          {item.name}

                        </h3>

                        <p className="text-sm leading-6 text-slate-600">

                          {item.description}

                        </p>

                      </div>

                    </Link>

                  );
                })}

              </div>

              {/* Featured Product */}

              {activeMenu === "products" && (

                <div className="rounded-2xl bg-teal-800 p-5 text-white">

                  <Image
                    src="/images/hero.png"
                    alt="Business professionals managing warehouse operations"
                    width={600}
                    height={400}
                    className="mb-5 h-44 w-full rounded-xl object-cover"
                  />

                  <h3 className="mb-3 text-2xl font-bold">

                    ERP Studio Cloud ERP

                  </h3>

                  <p className="mb-5 leading-7 text-teal-50">

                    Connect finance, inventory, procurement
                    and sales through one ERP platform.

                  </p>

                  <Link
                    href="/products/cloud-erp"
                    onClick={closeMenu}
                    className="inline-flex items-center gap-2 font-semibold text-white hover:underline"
                  >

                    Explore Product

                    <ArrowRight size={20} />

                  </Link>

                </div>

              )}

            </div>

          </div>

        )}

      </div>

    </header>
  );
}