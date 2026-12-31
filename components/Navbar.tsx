"use client";

import {
  useState,
  useEffect,
  useRef,
  useId,
} from "react";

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
    color: "bg-blue-100 text-blue-700",
  },
  {
    name: "Small Business ERP",
    description: "Flexible ERP for growing businesses.",
    icon: BriefcaseBusiness,
    href: "/products/small-business-erp",
    color: "bg-violet-100 text-violet-700",
  },
  {
    name: "Human Resource Management",
    description: "Manage employees and HR operations.",
    icon: Users,
    href: "/products/hrm",
    color: "bg-pink-100 text-pink-700",
  },
  {
    name: "Point of Sale",
    description: "Simplify billing and retail sales.",
    icon: Store,
    href: "/products/pos",
    color: "bg-orange-100 text-orange-700",
  },
  {
    name: "Warehouse Management",
    description: "Manage stock and warehouse operations.",
    icon: Warehouse,
    href: "/products/warehouse-management",
    color: "bg-teal-100 text-teal-700",
  },
  {
    name: "Sales Force Automation",
    description: "Improve sales activities and planning.",
    icon: TrendingUp,
    href: "/products/sfa",
    color: "bg-emerald-100 text-emerald-700",
  },
];

const solutions = [
  {
    name: "Finance & Accounting",
    description: "Manage business finances.",
    icon: Calculator,
    href: "/solution/finance-accounting",
    color: "bg-blue-100 text-blue-700",
  },
  {
    name: "Procurement",
    description: "Manage purchasing and suppliers.",
    icon: ShoppingBag,
    href: "/solution/procurement",
    color: "bg-violet-100 text-violet-700",
  },
  {
    name: "Inventory Management",
    description: "Track and control business stock.",
    icon: Boxes,
    href: "/solution/inventory-management",
    color: "bg-emerald-100 text-emerald-700",
  },
  {
    name: "Manufacturing",
    description: "Simplify production management.",
    icon: Factory,
    href: "/solution/manufacturing",
    color: "bg-orange-100 text-orange-700",
  },
  {
    name: "Sales Management",
    description: "Manage orders and sales activities.",
    icon: TrendingUp,
    href: "/solution/sales-management",
    color: "bg-indigo-100 text-indigo-700",
  },
];

const resources = [
  {
    name: "Blogs & Articles",
    description: "Explore ERP guides and insights.",
    icon: BookOpen,
    href: "/resources",
    color: "bg-blue-100 text-blue-700",
  },
  {
    name: "Customer Stories",
    description: "Explore ERP business use cases.",
    icon: MessageSquare,
    href: "/customer-stories",
    color: "bg-violet-100 text-violet-700",
  },
];

const menuData = {
  products: {
    heading: "Explore Our Products",
    items: products,
  },
  solutions: {
    heading: "Explore Our Solutions",
    items: solutions,
  },
  resources: {
    heading: "Resources & Insights",
    items: resources,
  },
};

type MenuName = keyof typeof menuData;

type NavigationItem =
  | { name: string; menu: MenuName }
  | { name: string; href: string };

const navigation: NavigationItem[] = [
  { name: "Products", menu: "products" },
  { name: "Solutions", menu: "solutions" },
  { name: "Marketplace", href: "/marketplace" },
  { name: "About Us", href: "/about" },
  { name: "Resources", menu: "resources" },
  { name: "Contact Us", href: "/contact" },
];

export default function Navbar() {

  const [activeMenu, setActiveMenu] =
    useState<MenuName | null>(null);

  const [mobileOpen, setMobileOpen] = useState(false);

  const headerRef = useRef<HTMLElement>(null);

  const mobileButtonRef = useRef<HTMLButtonElement>(null);

  const menuId = useId();

  const closeMenu = () => {
    setActiveMenu(null);
    setMobileOpen(false);
  };

  const toggleMenu = (menu: MenuName) => {
    setActiveMenu((current) =>
      current === menu ? null : menu
    );
  };

  /* Outside Click and Escape Key */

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

        if (mobileOpen) {
          mobileButtonRef.current?.focus();
        } else if (activeMenu) {
          document
            .getElementById(`${menuId}-${activeMenu}-button`)
            ?.focus();
        }

        setActiveMenu(null);
        setMobileOpen(false);

      }

    };

    document.addEventListener(
      "mousedown",
      handleOutsideClick
    );

    document.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {

      document.removeEventListener(
        "mousedown",
        handleOutsideClick
      );

      document.removeEventListener(
        "keydown",
        handleEscape
      );

    };

  }, [activeMenu, mobileOpen, menuId]);

  /* Mega Menu Function */

  const renderMenu = (
    menu: MenuName,
    mobile = false
  ) => {

    const data = menuData[menu];

    return (

      <div
        id={`${menuId}-${mobile ? "mobile-" : ""}${menu}-panel`}
        className={
          mobile
            ? "mt-2 rounded-xl bg-slate-50 p-3 text-slate-900"
            : "absolute inset-x-4 top-full mx-auto max-h-[75vh] max-w-7xl overflow-y-auto rounded-b-3xl border border-slate-200 bg-white p-7 text-slate-900 shadow-2xl shadow-slate-900/20"
        }
      >

        {/* Mega Menu Heading */}

        {!mobile && (

          <div className="mb-6 flex items-center justify-between">

            <h2 className="text-2xl font-bold tracking-tight text-slate-900">

              {data.heading}

            </h2>

            <button
              type="button"
              aria-label="Close menu"
              onClick={() => {

                setActiveMenu(null);

                document
                  .getElementById(
                    `${menuId}-${menu}-button`
                  )
                  ?.focus();

              }}
              className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-blue-700"
            >

              <X size={22} />

            </button>

          </div>

        )}

        {/* Mega Menu Layout */}

        <div
          className={`grid gap-5 ${
            menu === "products" && !mobile
              ? "lg:grid-cols-[2fr_1fr]"
              : "grid-cols-1"
          }`}
        >

          {/* Product and Solution Cards */}

          <div
            className={`grid content-start gap-3 ${
              mobile
                ? "grid-cols-1"
                : "sm:grid-cols-2"
            }`}
          >

            {data.items.map((item) => {

              const Icon = item.icon;

              return (

                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="group flex items-start gap-4 rounded-2xl border border-transparent bg-slate-50 p-4 transition duration-300 hover:border-blue-200 hover:bg-blue-50/70 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-blue-600"
                >

                  {/* Multicolour Icons */}

                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 motion-safe:group-hover:scale-105 ${item.color}`}
                  >

                    <Icon
                      size={24}
                      aria-hidden="true"
                    />

                  </div>

                  {/* Menu Information */}

                  <div className="min-w-0 flex-1">

                    <h3 className="mb-1 text-sm font-bold text-slate-900 group-hover:text-blue-700 md:text-base">

                      {item.name}

                    </h3>

                    <p className="text-sm leading-6 text-slate-600">

                      {item.description}

                    </p>

                  </div>

                  <ArrowRight
                    size={18}
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-slate-400 transition-all group-hover:translate-x-1 group-hover:text-blue-600"
                  />

                </Link>

              );
            })}

          </div>

          {/* Featured Product */}

          {menu === "products" && !mobile && (

            <div className="rounded-2xl bg-linear-to-br from-[#0B1224] via-blue-950 to-indigo-900 p-5 text-white">

              <Image
                src="/images/hero.png"
                alt="Business professionals managing warehouse operations"
                width={600}
                height={400}
                className="mb-5 h-44 w-full rounded-xl object-cover"
              />

              <h3 className="mb-3 text-2xl font-bold">

                Boom ERP Cloud ERP

              </h3>

              <p className="mb-5 text-sm leading-7 text-slate-300">

                Connect finance, inventory, procurement
                and sales through one ERP platform.

              </p>

              <Link
                href="/products/cloud-erp"
                onClick={closeMenu}
                className="group inline-flex items-center gap-3 rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >

                Explore Product

                <ArrowRight
                  size={18}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1"
                />

              </Link>

            </div>

          )}

        </div>

      </div>

    );
  };

  return (

    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-blue-300/15 bg-[#0B1224]/95 text-white shadow-lg shadow-slate-950/15 backdrop-blur-xl"
    >

      <div className="mx-auto max-w-7xl px-6">

        {/* Main Navbar */}

        <div className="flex min-h-20 items-center justify-between gap-4">

          {/* Premium Logo */}

          <Link
            href="/"
            onClick={closeMenu}
            aria-label="Boom ERP home"
            className="shrink-0 rounded-md text-2xl font-extrabold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300 md:text-3xl"
          >

            <span className="text-[#60A5FA]">

              Boom

            </span>

            <span className="ml-1.5 text-[#FB923C]">

              ERP

            </span>

          </Link>

          {/* Desktop Navigation */}

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 xl:flex xl:gap-3"
          >

            {navigation.map((item) => {

              if ("menu" in item) {

                const menu = item.menu;

                const isActive = activeMenu === menu;

                return (

                  <div key={item.name}>

                    <button
                      id={`${menuId}-${menu}-button`}
                      type="button"
                      aria-expanded={isActive}
                      aria-controls={
                        isActive
                          ? `${menuId}-${menu}-panel`
                          : undefined
                      }
                      onClick={() => toggleMenu(menu)}
                      className={`flex items-center gap-2 rounded-lg px-3 py-3 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-blue-300 ${
                        isActive
                          ? "bg-blue-400/15 text-blue-200"
                          : "text-slate-200 hover:bg-white/10 hover:text-blue-200"
                      }`}
                    >

                      {item.name}

                      <ChevronDown
                        size={16}
                        aria-hidden="true"
                        className={`transition-transform duration-300 ${
                          isActive ? "rotate-180" : ""
                        }`}
                      />

                    </button>

                    {isActive && renderMenu(menu)}

                  </div>

                );

              }

              return (

                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="rounded-lg px-3 py-3 text-sm font-semibold text-slate-200 transition hover:bg-white/10 hover:text-blue-200 focus-visible:outline-2 focus-visible:outline-blue-300"
                >

                  {item.name}

                </Link>

              );

            })}

          </nav>

          {/* Premium Demo Button */}

          <Link
            href="/#demo"
            onClick={closeMenu}
            className="group hidden shrink-0 items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition duration-300 hover:bg-blue-700 motion-safe:hover:-translate-y-0.5 xl:inline-flex"
          >

            Request Free Demo

            <ArrowRight
              size={17}
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-1"
            />

          </Link>

          {/* Mobile Menu Button */}

          <button
            ref={mobileButtonRef}
            type="button"
            aria-label={
              mobileOpen
                ? "Close navigation"
                : "Open navigation"
            }
            aria-expanded={mobileOpen}
            aria-controls={
              mobileOpen
                ? `${menuId}-mobile-navigation`
                : undefined
            }
            onClick={() => {
              setMobileOpen(!mobileOpen);
              setActiveMenu(null);
            }}
            className="rounded-xl border border-blue-300/25 bg-blue-400/10 p-3 text-blue-200 transition hover:bg-blue-400/20 xl:hidden"
          >

            {mobileOpen
              ? <X size={26} />
              : <Menu size={26} />
            }

          </button>

        </div>

        {/* Mobile Navigation */}

        {mobileOpen && (

          <nav
            id={`${menuId}-mobile-navigation`}
            aria-label="Mobile navigation"
            className="max-h-[calc(100dvh-5rem)] space-y-2 overflow-y-auto border-t border-white/15 py-5 xl:hidden"
          >

            {navigation.map((item) => {

              if ("menu" in item) {

                const menu = item.menu;

                const isActive = activeMenu === menu;

                return (

                  <div key={item.name}>

                    <button
                      type="button"
                      aria-expanded={isActive}
                      aria-controls={
                        isActive
                          ? `${menuId}-mobile-${menu}-panel`
                          : undefined
                      }
                      onClick={() => toggleMenu(menu)}
                      className={`flex w-full items-center justify-between rounded-xl px-4 py-3 font-semibold transition ${
                        isActive
                          ? "bg-blue-400/15 text-blue-200"
                          : "text-slate-200 hover:bg-white/10"
                      }`}
                    >

                      {item.name}

                      <ChevronDown
                        size={18}
                        aria-hidden="true"
                        className={`transition-transform ${
                          isActive ? "rotate-180" : ""
                        }`}
                      />

                    </button>

                    {isActive && renderMenu(menu, true)}

                  </div>

                );

              }

              return (

                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="block rounded-xl px-4 py-3 font-semibold text-slate-200 transition hover:bg-white/10 hover:text-blue-200"
                >

                  {item.name}

                </Link>

              );

            })}

            {/* Mobile Demo Button */}

            <Link
              href="/#demo"
              onClick={closeMenu}
              className="mt-4 flex items-center justify-center gap-3 rounded-xl bg-blue-600 px-5 py-4 font-semibold text-white hover:bg-blue-700"
            >

              Request Free Demo

              <ArrowRight
                size={20}
                aria-hidden="true"
              />

            </Link>

          </nav>

        )}

      </div>

    </header>

  );
}