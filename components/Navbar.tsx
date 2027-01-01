"use client";

import { useState, useEffect, useRef, useId } from "react";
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
  type LucideIcon,
} from "lucide-react";

type MenuItem = {
  name: string;
  description: string;
  icon: LucideIcon;
  href: string;
  color: string;
};

/* ================= PRODUCTS ================= */

const products: MenuItem[] = [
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

/* ================= SOLUTIONS ================= */

const solutions: MenuItem[] = [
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

/* ================= INDUSTRIES ================= */

const industries: MenuItem[] = [
  {
    name: "Manufacturing",
    description: "Connect production and supply chain.",
    icon: Factory,
    href: "/industries/manufacturing",
    color: "bg-blue-100 text-blue-700",
  },
  {
    name: "Construction",
    description: "Coordinate projects, materials and costs.",
    icon: BriefcaseBusiness,
    href: "/industries/construction",
    color: "bg-orange-100 text-orange-700",
  },
  {
    name: "Engineering & Infrastructure",
    description: "Manage projects and resources.",
    icon: BriefcaseBusiness,
    href: "/industries/engineering-infrastructure",
    color: "bg-violet-100 text-violet-700",
  },
  {
    name: "Agriculture",
    description: "Organize agricultural operations.",
    icon: Warehouse,
    href: "/industries/agriculture",
    color: "bg-emerald-100 text-emerald-700",
  },
  {
    name: "Trading & Distribution",
    description: "Manage purchasing, sales and distribution.",
    icon: Boxes,
    href: "/industries/wholesale-distribution",
    color: "bg-teal-100 text-teal-700",
  },
  {
    name: "Retail & E-commerce",
    description: "Connect stores, orders and inventory.",
    icon: Store,
    href: "/industries/retail-ecommerce",
    color: "bg-pink-100 text-pink-700",
  },
  {
    name: "Public Sector & NGOs",
    description: "Manage budgets and resources.",
    icon: Users,
    href: "/industries/public-sector-ngos",
    color: "bg-indigo-100 text-indigo-700",
  },
];

/* ================= RESOURCES ================= */

const resources: MenuItem[] = [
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

/* ================= MENU DATA ================= */

const menuData = {
  products: {
    heading: "Discover the right ERP",
    items: products,
  },

  solutions: {
    heading: "Solutions for your business",
    items: [...solutions, ...industries],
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

const focusClass =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700";

/* ================= NAVBAR ================= */

export default function Navbar() {
  const [activeMenu, setActiveMenu] =
    useState<MenuName | null>(null);

  const [previewHref, setPreviewHref] =
    useState<string | null>(null);

  const [mobileOpen, setMobileOpen] = useState(false);

  const headerRef = useRef<HTMLElement>(null);

  const mobileButtonRef =
    useRef<HTMLButtonElement>(null);

  const menuId = useId();

  const closeMenu = () => {
    setActiveMenu(null);
    setPreviewHref(null);
    setMobileOpen(false);
  };

  const openMenu = (menu: MenuName) => {
    setActiveMenu(menu);
    setPreviewHref(menuData[menu].items[0].href);
  };

  const toggleMenu = (menu: MenuName) => {
    if (activeMenu === menu) {
      setActiveMenu(null);
      setPreviewHref(null);
    } else {
      openMenu(menu);
    }
  };

  /* ========== OUTSIDE CLICK & ESCAPE ========== */

  useEffect(() => {
    const handleOutsideClick = (
      event: PointerEvent
    ) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(
          event.target as Node
        )
      ) {
        setActiveMenu(null);
        setPreviewHref(null);
        setMobileOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;

      if (mobileOpen) {
        mobileButtonRef.current?.focus();
      } else if (activeMenu) {
        document
          .getElementById(
            `${menuId}-${activeMenu}-button`
          )
          ?.focus();
      }

      setActiveMenu(null);
      setPreviewHref(null);
      setMobileOpen(false);
    };

    document.addEventListener(
      "pointerdown",
      handleOutsideClick
    );

    document.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutsideClick
      );

      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, [activeMenu, mobileOpen, menuId]);

  /* ========== RESPONSIVE RESET ========== */

  useEffect(() => {
    const desktop = window.matchMedia(
      "(min-width: 1280px)"
    );

    const handleBreakpoint = (
      event: MediaQueryListEvent
    ) => {
      if (event.matches) {
        setMobileOpen(false);
        setActiveMenu(null);
        setPreviewHref(null);
      }
    };

    desktop.addEventListener(
      "change",
      handleBreakpoint
    );

    return () => {
      desktop.removeEventListener(
        "change",
        handleBreakpoint
      );
    };
  }, []);

  /* ========== MENU ITEM ========== */

  const renderItem = (
    item: MenuItem,
    mobile: boolean
  ) => {
    const Icon = item.icon;

    const selected = previewHref === item.href;

    return (
      <Link
        key={item.href}
        href={item.href}
        onClick={closeMenu}
        onPointerEnter={() => {
          if (!mobile) setPreviewHref(item.href);
        }}
        onFocus={() => {
          if (!mobile) setPreviewHref(item.href);
        }}
        className={`group flex min-w-0 items-center gap-3 rounded-xl px-3 py-3 transition-colors duration-200 ${focusClass} ${
          !mobile && selected
            ? "bg-blue-50 ring-1 ring-blue-100"
            : "hover:bg-slate-100"
        }`}
      >
        <span
          className={`flex size-10 shrink-0 items-center justify-center rounded-lg ${item.color}`}
        >
          <Icon
            size={20}
            strokeWidth={1.8}
            aria-hidden="true"
          />
        </span>

        <span className="min-w-0 flex-1">
          <span className="block text-sm font-semibold leading-5 text-[#17345A]">
            {item.name}
          </span>

          <span className="mt-0.5 block text-xs leading-5 text-slate-600">
            {item.description}
          </span>
        </span>

        <ArrowRight
          size={16}
          aria-hidden="true"
          className="shrink-0 text-blue-600 opacity-70 transition-transform motion-safe:group-hover:translate-x-1"
        />
      </Link>
    );
  };

  /* ========== MEGA MENU ========== */

  const renderMenu = (
    menu: MenuName,
    mobile = false
  ) => {
    const data = menuData[menu];

    const preview =
      data.items.find(
        (item) => item.href === previewHref
      ) ?? data.items[0];

    const PreviewIcon = preview.icon;

    return (
      <div
        id={`${menuId}-${mobile ? "mobile-" : ""}${menu}-panel`}
        className={
          mobile
            ? "mt-1 rounded-xl border border-slate-200 bg-slate-50 p-2"
            : "absolute inset-x-4 top-full mx-auto max-h-[calc(100dvh-6rem)] max-w-[1240px] overflow-y-auto rounded-b-2xl border border-t-0 border-slate-200 bg-white p-6 text-slate-900 shadow-[0_20px_55px_rgba(23,52,90,0.13)]"
        }
      >
        {!mobile && (
          <div className="mb-5 flex items-center justify-between border-b border-slate-100 pb-4">
            <h2 className="text-xl font-bold tracking-tight text-[#17345A]">
              {data.heading}
            </h2>

            <button
              type="button"
              aria-label="Close menu"
              onClick={() => {
                setActiveMenu(null);
                setPreviewHref(null);

                document
                  .getElementById(
                    `${menuId}-${menu}-button`
                  )
                  ?.focus();
              }}
              className={`rounded-md p-2 text-slate-500 transition hover:bg-slate-100 hover:text-blue-700 ${focusClass}`}
            >
              <X size={19} aria-hidden="true" />
            </button>
          </div>
        )}

        <div
          className={
            mobile
              ? "space-y-3"
              : "grid grid-cols-[minmax(0,1fr)_280px] gap-6"
          }
        >
          <div className="min-w-0">
            {menu === "solutions" ? (
              <div
                className={
                  mobile
                    ? "space-y-4"
                    : "grid grid-cols-2 gap-5"
                }
              >
                {/* BUSINESS SOLUTIONS */}

                <div>
                  <h3 className="mb-2 px-3 text-sm font-bold text-[#17345A]">
                    By Business Function
                  </h3>

                  <div className="space-y-0.5">
                    {solutions.map((item) =>
                      renderItem(item, mobile)
                    )}
                  </div>

                  <Link
                    href="/#erp-modules"
                    onClick={closeMenu}
                    className={`mt-2 inline-flex items-center gap-2 px-3 py-2 text-sm font-semibold text-blue-700 hover:underline ${focusClass}`}
                  >
                    Explore All ERP Modules

                    <ArrowRight
                      size={15}
                      aria-hidden="true"
                    />
                  </Link>
                </div>

                {/* INDUSTRY SOLUTIONS */}

                <div>
                  <h3 className="mb-2 px-3 text-sm font-bold text-[#17345A]">
                    By Industry
                  </h3>

                  <div className="space-y-0.5">
                    {industries.map((item) =>
                      renderItem(item, mobile)
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div
                className={
                  mobile
                    ? "space-y-1"
                    : "grid grid-cols-2 content-start gap-2"
                }
              >
                {data.items.map((item) =>
                  renderItem(item, mobile)
                )}
              </div>
            )}
          </div>

          {/* DYNAMIC PREVIEW PANEL */}

          {!mobile && (
            <div className="flex min-h-64 flex-col rounded-2xl border border-blue-100 bg-linear-to-br from-[#eef6fc] via-white to-[#fff7eb] p-5">
              {preview.href ===
              "/products/cloud-erp" ? (
                <Image
                  src="/images/hero.png"
                  alt="Business team reviewing warehouse operations"
                  width={600}
                  height={400}
                  className="mb-4 h-32 w-full rounded-xl object-cover"
                />
              ) : (
                <div className="mb-4 flex h-32 items-center justify-center rounded-xl bg-white/90">
                  <span
                    className={`flex size-20 items-center justify-center rounded-2xl ${preview.color}`}
                  >
                    <PreviewIcon
                      size={38}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </span>
                </div>
              )}

              <div className="mb-2 h-0.5 w-8 rounded-full bg-orange-400" />

              <h3 className="text-lg font-bold leading-snug text-[#17345A]">
                {preview.name}
              </h3>

              <p className="mb-4 mt-2 text-sm leading-6 text-slate-600">
                {preview.description}
              </p>

              <Link
                href={preview.href}
                onClick={closeMenu}
                className={`group mt-auto inline-flex w-fit items-center gap-2 rounded-lg bg-[#17345A] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 ${focusClass}`}
              >
                Explore

                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform motion-safe:group-hover:translate-x-1"
                />
              </Link>
            </div>
          )}
        </div>
      </div>
    );
  };

  /* ================= MAIN HEADER ================= */

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-slate-200/75 bg-white/95 text-[#17345A] shadow-[0_3px_14px_rgba(23,52,90,0.05)] backdrop-blur-md"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 xl:px-10">
        <div className="flex min-h-20 items-center justify-between gap-4">

          {/* BOOM ERP LOGO */}

          <Link
            href="/"
            onClick={closeMenu}
            aria-label="Boom ERP home"
            className={`shrink-0 rounded-sm text-[27px] font-extrabold leading-none tracking-tight ${focusClass}`}
          >
            <span className="text-[#17345A]">
              Boom
            </span>

            <span className="ml-1 text-[#D97706]">
              ERP
            </span>
          </Link>

          {/* DESKTOP NAVIGATION */}

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 xl:flex 2xl:gap-3"
            onBlur={(event) => {
              if (
                !event.currentTarget.contains(
                  event.relatedTarget as Node | null
                )
              ) {
                setActiveMenu(null);
                setPreviewHref(null);
              }
            }}
          >
            {navigation.map((item) => {
              if ("menu" in item) {
                const menu = item.menu;

                const isActive =
                  activeMenu === menu;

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
                      onPointerEnter={(event) => {
                        if (
                          event.pointerType === "mouse" &&
                          activeMenu &&
                          activeMenu !== menu
                        ) {
                          openMenu(menu);
                        }
                      }}
                      className={`flex items-center gap-1.5 rounded-md px-3 py-3 text-sm font-semibold transition-colors ${focusClass} ${
                        isActive
                          ? "bg-blue-50 text-blue-700"
                          : "text-[#17345A] hover:text-blue-700"
                      }`}
                    >
                      {item.name}

                      <ChevronDown
                        size={15}
                        aria-hidden="true"
                        className={`transition-transform duration-200 ${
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
                  onPointerEnter={() => {
                    setActiveMenu(null);
                    setPreviewHref(null);
                  }}
                  className={`rounded-md px-3 py-3 text-sm font-semibold text-[#17345A] transition-colors hover:text-blue-700 ${focusClass}`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* REQUEST DEMO BUTTON */}

          <Link
            href="/#demo"
            onClick={closeMenu}
            className={`group hidden shrink-0 items-center gap-2 rounded-lg bg-[#17345A] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 xl:inline-flex ${focusClass}`}
          >
            Request Free Demo

            <ArrowRight
              size={16}
              aria-hidden="true"
              className="transition-transform motion-safe:group-hover:translate-x-1"
            />
          </Link>

          {/* MOBILE MENU BUTTON */}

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
              setMobileOpen(
                (current) => !current
              );

              setActiveMenu(null);
              setPreviewHref(null);
            }}
            className={`rounded-lg border border-slate-200 p-2.5 text-[#17345A] transition hover:bg-blue-50 xl:hidden ${focusClass}`}
          >
            {mobileOpen ? (
              <X size={24} aria-hidden="true" />
            ) : (
              <Menu size={24} aria-hidden="true" />
            )}
          </button>
        </div>

        {/* MOBILE NAVIGATION */}

        {mobileOpen && (
          <nav
            id={`${menuId}-mobile-navigation`}
            aria-label="Mobile navigation"
            className="max-h-[calc(100dvh-5rem)] space-y-1 overflow-y-auto border-t border-slate-200 pb-5 pt-3 xl:hidden"
          >
            {navigation.map((item) => {
              if ("menu" in item) {
                const menu = item.menu;

                const isActive =
                  activeMenu === menu;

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
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-3 text-sm font-semibold ${focusClass} ${
                        isActive
                          ? "bg-blue-50 text-blue-700"
                          : "text-[#17345A] hover:bg-slate-100"
                      }`}
                    >
                      {item.name}

                      <ChevronDown
                        size={17}
                        aria-hidden="true"
                        className={`transition-transform ${
                          isActive ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {isActive &&
                      renderMenu(menu, true)}
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className={`block rounded-lg px-3 py-3 text-sm font-semibold text-[#17345A] transition hover:bg-slate-100 ${focusClass}`}
                >
                  {item.name}
                </Link>
              );
            })}

            <Link
              href="/#demo"
              onClick={closeMenu}
              className={`mt-4 flex items-center justify-center gap-2 rounded-lg bg-[#17345A] px-5 py-3 font-semibold text-white transition hover:bg-blue-700 ${focusClass}`}
            >
              Request Free Demo

              <ArrowRight
                size={18}
                aria-hidden="true"
              />
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}