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
  HardHat,
  Wheat,
  Landmark,
  Truck,
  Building2,
  type LucideIcon,
} from "lucide-react";

type MenuItem = {
  name: string;
  description: string;
  icon: LucideIcon;
  href: string;
  color: string;
  image?: string;
};

const products: MenuItem[] = [
  {
    name: "Boom ERP for Small Business",
    description:
      "Flexible business management for startups and growing businesses.",
    icon: BriefcaseBusiness,
    href: "/products/small-business-erp",
    color: "bg-amber-100 text-amber-700",
  },
  {
    name: "Boom Cloud ERP",
    description:
      "Integrated cloud-based enterprise business management.",
    icon: Cloud,
    href: "/products/cloud-erp",
    color: "bg-blue-100 text-blue-700",
  },
  {
    name: "Human Resource Management (HRM)",
    description: "Manage employees, workforce and HR operations.",
    icon: Users,
    href: "/products/hrm",
    color: "bg-violet-100 text-violet-700",
  },
  {
    name: "Warehouse Management (WMS)",
    description: "Streamline inventory and warehouse operations.",
    icon: Warehouse,
    href: "/products/warehouse-management",
    color: "bg-teal-100 text-teal-700",
  },
  {
    name: "Point of Sale (POS)",
    description: "Simplify retail billing and sales transactions.",
    icon: Store,
    href: "/products/pos",
    color: "bg-orange-100 text-orange-700",
  },
  {
    name: "Sales Force Automation (SFA)",
    description: "Connect sales teams, activities and business opportunities.",
    icon: TrendingUp,
    href: "/products/sfa",
    color: "bg-emerald-100 text-emerald-700",
  },
];

/* ================= BUSINESS FUNCTIONS ================= */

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
    description:
      "Connect production planning, materials, inventory and supply chain operations.",
    icon: Factory,
    href: "/industries/manufacturing",
    color: "bg-blue-100 text-[#17345A]",
    image: "/images/manufacturing-menu.png",
  },
  {
    name: "Construction",
    description: "Coordinate projects, materials, budgets and costs.",
    icon: HardHat,
    href: "/industries/construction",
    color: "bg-amber-100 text-amber-700",
  },
  {
    name: "Engineering & Infrastructure",
    description: "Manage complex projects and business resources.",
    icon: Building2,
    href: "/industries/engineering-infrastructure",
    color: "bg-violet-100 text-violet-700",
  },
  {
    name: "Agriculture",
    description: "Organize agricultural operations and inventory.",
    icon: Wheat,
    href: "/industries/agriculture",
    color: "bg-emerald-100 text-emerald-700",
  },
  {
    name: "Trading & Distribution",
    description: "Connect purchasing, sales and distribution.",
    icon: Truck,
    href: "/industries/wholesale-distribution",
    color: "bg-sky-100 text-sky-700",
  },
  {
    name: "Public Sector & NGOs",
    description: "Manage budgets, projects and resources.",
    icon: Landmark,
    href: "/industries/public-sector-ngos",
    color: "bg-indigo-100 text-indigo-700",
  },
  {
    name: "Retail & E-commerce",
    description: "Connect retail stores, sales and online orders.",
    icon: Store,
    href: "/industries/retail-ecommerce",
    color: "bg-orange-100 text-orange-700",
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

const menuData = {
  products: {
    heading: "Explore Boom ERP Products",
    items: products,
  },
  solutions: {
    heading: "Business & Industry Solutions",
    items: [...industries, ...solutions],
  },
  resources: {
    heading: "Resources & Insights",
    items: resources,
  },
};

type MenuName = keyof typeof menuData;

type SolutionView = "industry" | "business";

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
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";

export default function Navbar() {
  const [activeMenu, setActiveMenu] =
    useState<MenuName | null>(null);

  const [previewHref, setPreviewHref] =
    useState<string | null>(null);

  const [solutionView, setSolutionView] =
    useState<SolutionView>("industry");

  const [mobileOpen, setMobileOpen] = useState(false);

  const [heroFailed, setHeroFailed] = useState(false);

  const [manufacturingFailed, setManufacturingFailed] =
    useState(false);

  const headerRef = useRef<HTMLElement>(null);

  const mobileButtonRef = useRef<HTMLButtonElement>(null);

  const openedByHover = useRef(false);

  const menuId = useId();

  const clearPanel = () => {
    setActiveMenu(null);
    setPreviewHref(null);
    openedByHover.current = false;
  };

  const closeMenu = () => {
    clearPanel();
    setMobileOpen(false);
  };

  const openMenu = (menu: MenuName, byHover = false) => {
    setActiveMenu(menu);
    setPreviewHref(menuData[menu].items[0].href);
    openedByHover.current = byHover;

    if (menu === "solutions") {
      setSolutionView("industry");
    }
  };

  const toggleMenu = (menu: MenuName) => {
    if (activeMenu === menu) {
      if (openedByHover.current) {
        openedByHover.current = false;
        return;
      }

      clearPanel();
    } else {
      openMenu(menu);
    }
  };

  const changeSolutionView = (view: SolutionView) => {
    setSolutionView(view);

    setPreviewHref(
      view === "industry"
        ? industries[0].href
        : solutions[0].href
    );
  };

  /* ========== OUTSIDE CLICK AND ESCAPE ========== */

  useEffect(() => {
    const handleOutsideClick = (event: PointerEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setActiveMenu(null);
        setPreviewHref(null);
        setMobileOpen(false);
        openedByHover.current = false;
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;

      if (mobileOpen) {
        mobileButtonRef.current?.focus();
      } else if (activeMenu) {
        document
          .getElementById(`${menuId}-${activeMenu}-button`)
          ?.focus();
      }

      setActiveMenu(null);
      setPreviewHref(null);
      setMobileOpen(false);
      openedByHover.current = false;
    };

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [activeMenu, mobileOpen, menuId]);

  /* ========== RESPONSIVE RESET ========== */

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");

    const handleBreakpoint = () => {
      setMobileOpen(false);
      setActiveMenu(null);
      setPreviewHref(null);
      openedByHover.current = false;
    };

    desktop.addEventListener("change", handleBreakpoint);

    return () => {
      desktop.removeEventListener("change", handleBreakpoint);
    };
  }, []);

  /* ========== PRODUCT AND RESOURCE LINKS ========== */

  const renderItem = (
    item: MenuItem,
    mobile: boolean,
    productMenu = false
  ) => {
    const Icon = item.icon;
    const selected = !productMenu && previewHref === item.href;

    return (
      <Link
        key={item.href}
        href={item.href}
        onClick={closeMenu}
        onPointerEnter={() => {
          if (!mobile && !productMenu) {
            setPreviewHref(item.href);
          }
        }}
        onFocus={() => {
          if (!mobile && !productMenu) {
            setPreviewHref(item.href);
          }
        }}
        className={`group flex min-w-0 items-start gap-3 rounded-xl p-3 transition-all duration-200 ${focusClass} ${
          productMenu && !mobile
            ? "min-h-28 border border-white/70 bg-white/40 hover:border-blue-200 hover:bg-white hover:shadow-md"
            : selected && !mobile
              ? "bg-blue-50"
              : "hover:bg-slate-100"
        }`}
      >
        <span
          className={`flex size-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 motion-safe:group-hover:scale-110 ${item.color}`}
        >
          <Icon size={23} strokeWidth={1.8} aria-hidden="true" />
        </span>

        <span className="min-w-0 flex-1">
          <span className="block text-sm font-bold leading-5 text-[#17345A] group-hover:text-blue-700">
            {item.name}
          </span>

          <span className="mt-2 block text-xs leading-5 text-[#506780]">
            {item.description}
          </span>
        </span>

        <ArrowRight
          size={15}
          aria-hidden="true"
          className="mt-1 shrink-0 text-blue-700 opacity-0 transition-all group-hover:opacity-100 group-focus-visible:opacity-100 motion-safe:group-hover:translate-x-0.5"
        />
      </Link>
    );
  };

  /* ========== NEW INDUSTRY LINKS ========== */

  const renderIndustry = (item: MenuItem, mobile: boolean) => {
    const Icon = item.icon;

    const selected = previewHref === item.href;

    return (
      <Link
        key={item.href}
        href={item.href}
        onClick={closeMenu}
        onPointerEnter={() => setPreviewHref(item.href)}
        onFocus={() => setPreviewHref(item.href)}
        className={`group flex min-h-24 min-w-0 items-center gap-3 rounded-xl border p-3 transition-all duration-200 ${focusClass} ${
          !mobile && selected
            ? "border-blue-200 bg-white shadow-sm"
            : "border-white/60 bg-white/30 hover:border-blue-200 hover:bg-white"
        }`}
      >
        <span className="relative flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#17345A] text-white transition-transform duration-300 motion-safe:group-hover:scale-105">

          <Icon
            size={27}
            strokeWidth={1.8}
            aria-hidden="true"
          />

          <span
            aria-hidden="true"
            className="absolute -right-1 -top-1 size-3 rounded-full border-2 border-white bg-[#FFD447]"
          />
        </span>

        <span className="min-w-0 text-sm font-bold leading-5 text-[#17345A]">
          {item.name}
        </span>
      </Link>
    );
  };

  /* ========== PRODUCT FEATURED CARD ========== */

  const renderFeaturedProduct = () => (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl bg-linear-to-br from-[#17345A] to-[#0B1D38] p-4 text-white shadow-lg">
      <div className="relative overflow-hidden rounded-xl bg-white/10">
        {!heroFailed ? (
          <Image
            src="/images/hero.png"
            alt="Business professionals exploring ERP solutions"
            width={600}
            height={400}
            sizes="(min-width: 1536px) 320px, 290px"
            onError={() => setHeroFailed(true)}
            className="h-40 w-full object-cover"
          />
        ) : (
          <div className="flex h-40 items-center justify-center">
            <Cloud
              size={64}
              strokeWidth={1.2}
              aria-hidden="true"
              className="text-blue-200"
            />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col px-1 pb-2 pt-5">
        <div
          aria-hidden="true"
          className="mb-4 h-1 w-12 rounded-full bg-[#FFD447]"
        />

        <h3 className="text-xl font-bold text-white">
          Boom Cloud ERP
        </h3>

        <p className="mb-5 mt-3 text-sm leading-6 text-blue-100">
          Connect finance, sales, inventory and business
          operations through one integrated ERP platform.
        </p>

        <Link
          href="/products/cloud-erp"
          onClick={closeMenu}
          className={`group mt-auto inline-flex w-fit items-center gap-3 rounded-lg bg-[#FFD447] px-5 py-3 text-sm font-bold text-[#17345A] transition-colors hover:bg-amber-300 ${focusClass}`}
        >
          Read More

          <ArrowRight
            size={17}
            aria-hidden="true"
            className="transition-transform motion-safe:group-hover:translate-x-1"
          />
        </Link>
      </div>
    </div>
  );

  /* ========== SOLUTION PREVIEW CARD ========== */

  const renderSolutionPreview = (item: MenuItem) => {
    const Icon = item.icon;

    return (
      <div className="flex h-full flex-col overflow-hidden rounded-2xl bg-linear-to-br from-[#17345A] to-[#0B1D38] p-4 text-white shadow-lg">
        <div className="relative overflow-hidden rounded-xl bg-white/10">

          {item.image && !manufacturingFailed ? (
            <Image
              src={item.image}
              alt="Modern manufacturing production facility"
              width={700}
              height={400}
              sizes="(min-width: 1536px) 340px, 290px"
              onError={() => setManufacturingFailed(true)}
              className="h-40 w-full object-cover"
            />
          ) : (
            <div className="flex h-40 items-center justify-center bg-linear-to-br from-white/10 to-blue-400/15">

              <Icon
                size={72}
                strokeWidth={1.25}
                aria-hidden="true"
                className="text-[#FFD447]"
              />

            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col px-2 pb-2 pt-5">

          <h3 className="text-xl font-bold leading-snug text-white">
            {item.name}
          </h3>

          <p className="mb-5 mt-3 text-sm leading-6 text-blue-100">
            {item.description}
          </p>

          <Link
            href={item.href}
            onClick={closeMenu}
            className={`group mt-auto inline-flex w-fit items-center gap-3 rounded-lg bg-[#FFD447] px-5 py-3 text-sm font-bold text-[#17345A] transition hover:bg-amber-300 ${focusClass}`}
          >
            Read More

            <ArrowRight
              size={17}
              aria-hidden="true"
              className="transition-transform motion-safe:group-hover:translate-x-1"
            />
          </Link>

        </div>
      </div>
    );
  };

  /* ========== MEGA MENU ========== */

  const renderMenu = (menu: MenuName, mobile = false) => {
    const data = menuData[menu];

    const isProducts = menu === "products";
    const isSolutions = menu === "solutions";

    const currentItems = isSolutions
      ? solutionView === "industry"
        ? industries
        : solutions
      : data.items;

    const preview =
      currentItems.find((item) => item.href === previewHref) ??
      currentItems[0];

    const PreviewIcon = preview.icon;

    return (
      <div
        id={`${menuId}-${mobile ? "mobile-" : ""}${menu}-panel`}
        className={
          mobile
            ? "mt-1 rounded-xl border border-blue-100 bg-[#F5F9FC] p-2"
            : `boom-mega-panel absolute inset-x-5 top-full mx-auto max-h-[calc(100dvh-6rem)] max-w-[1360px] overflow-y-auto rounded-2xl border border-blue-100 p-7 shadow-[0_20px_60px_rgba(23,52,90,0.18)] ${
                isProducts || isSolutions
                  ? "bg-linear-to-br from-[#DDEAF4] to-[#F0F6FA]"
                  : "bg-white"
              }`
        }
      >
        {!mobile && (
          <div className="mb-6 flex items-center justify-between gap-4">
            <h2 className="text-2xl font-bold tracking-tight text-[#17345A]">
              {data.heading}
            </h2>

            <button
              type="button"
              aria-label="Close menu"
              onClick={() => {
                clearPanel();
                document
                  .getElementById(`${menuId}-${menu}-button`)
                  ?.focus();
              }}
              className={`flex size-9 items-center justify-center rounded-full bg-white/60 text-[#17345A] transition hover:bg-white ${focusClass}`}
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>
        )}

        <div
          className={
            mobile
              ? "space-y-3"
              : isProducts || isSolutions
                ? "grid items-stretch grid-cols-[minmax(0,1fr)_290px] gap-6 2xl:grid-cols-[minmax(0,1fr)_320px]"
                : "grid grid-cols-[minmax(0,1fr)_280px] gap-6"
          }
        >
          <div className="min-w-0">

            {/* NEW SOLUTIONS MENU */}

            {isSolutions ? (
              <div>
                <div
                  role="group"
                  aria-label="Filter solutions"
                  className="mb-5 flex flex-wrap items-center gap-2"
                >
                  <button
                    type="button"
                    aria-pressed={solutionView === "industry"}
                    onClick={() => changeSolutionView("industry")}
                    className={`rounded-lg px-4 py-2.5 text-sm font-bold transition-colors ${focusClass} ${
                      solutionView === "industry"
                        ? "bg-[#17345A] text-white"
                        : "bg-white/60 text-[#17345A] hover:bg-white"
                    }`}
                  >
                    By Industry
                  </button>

                  <button
                    type="button"
                    aria-pressed={solutionView === "business"}
                    onClick={() => changeSolutionView("business")}
                    className={`rounded-lg px-4 py-2.5 text-sm font-bold transition-colors ${focusClass} ${
                      solutionView === "business"
                        ? "bg-[#17345A] text-white"
                        : "bg-white/60 text-[#17345A] hover:bg-white"
                    }`}
                  >
                    By Business Function
                  </button>
                </div>

                <div
                  className={
                    mobile
                      ? "grid grid-cols-1 gap-2 sm:grid-cols-2"
                      : "grid grid-cols-2 content-start gap-3 xl:grid-cols-3 2xl:grid-cols-4"
                  }
                >
                  {currentItems.map((item) =>
                    renderIndustry(item, mobile)
                  )}
                </div>

                <Link
                  href="/#erp-modules"
                  onClick={closeMenu}
                  className={`group mt-5 inline-flex items-center gap-2 rounded-lg px-2 py-2 text-sm font-bold text-[#17345A] hover:text-blue-700 ${focusClass}`}
                >
                  Explore All ERP Modules

                  <ArrowRight
                    size={17}
                    aria-hidden="true"
                    className="transition-transform motion-safe:group-hover:translate-x-1"
                  />
                </Link>
              </div>
            ) : (
              <div
                className={
                  mobile
                    ? "space-y-1"
                    : isProducts
                      ? "grid grid-cols-2 content-start gap-3 2xl:grid-cols-3"
                      : "grid grid-cols-2 content-start gap-2"
                }
              >
                {data.items.map((item) =>
                  renderItem(item, mobile, isProducts)
                )}
              </div>
            )}
          </div>

          {!mobile && isProducts && renderFeaturedProduct()}

          {!mobile && isSolutions && renderSolutionPreview(preview)}

          {!mobile && !isProducts && !isSolutions && (
            <div className="flex min-h-64 flex-col rounded-2xl border border-blue-100 bg-linear-to-br from-[#EEF6FC] via-white to-[#FFF7EB] p-5">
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

              <h3 className="text-lg font-bold leading-snug text-[#17345A]">
                {preview.name}
              </h3>

              <p className="mb-4 mt-2 text-sm leading-6 text-slate-600">
                {preview.description}
              </p>

              <Link
                href={preview.href}
                onClick={closeMenu}
                className={`group mt-auto inline-flex w-fit items-center gap-2 rounded-lg bg-[#17345A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 ${focusClass}`}
              >
                Explore
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      </div>
    );
  };

  /* ================= HEADER ================= */

  return (
    <header
      ref={headerRef}
      onPointerLeave={(event) => {
        if (
          event.pointerType !== "mouse" ||
          mobileOpen ||
          !activeMenu
        ) {
          return;
        }

        const panel = document.getElementById(
          `${menuId}-${activeMenu}-panel`
        );

        if (!panel?.contains(document.activeElement)) {
          clearPanel();
        }
      }}
      className="sticky top-0 z-50 border-b border-slate-200/75 bg-white/95 text-[#17345A] shadow-[0_3px_14px_rgba(23,52,90,0.05)] backdrop-blur-md"
    >
      <style>{`
        @keyframes boomMenuReveal {
          from {
            opacity: 0;
            transform: translateY(-8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: no-preference) {
          .boom-mega-panel {
            animation: boomMenuReveal 180ms ease-out both;
          }
        }
      `}</style>

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 xl:px-10">
        <div className="flex min-h-20 items-center justify-between gap-2 xl:gap-4">
          {/* LOGO */}

          <Link
            href="/"
            onClick={closeMenu}
            aria-label="Boom ERP home"
            className={`shrink-0 rounded-sm text-[27px] font-extrabold leading-none tracking-tight ${focusClass}`}
          >
            <span className="text-[#17345A]">Boom</span>
            <span className="ml-1 text-[#D97706]">ERP</span>
          </Link>

          {/* DESKTOP NAVIGATION */}

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 lg:flex 2xl:gap-3"
            onBlur={(event) => {
              if (
                !event.currentTarget.contains(
                  event.relatedTarget as Node | null
                )
              ) {
                clearPanel();
              }
            }}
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
                      onPointerEnter={(event) => {
                        if (
                          event.pointerType === "mouse" &&
                          activeMenu !== menu
                        ) {
                          openMenu(menu, true);
                        }
                      }}
                      className={`flex items-center gap-1.5 rounded-md px-2 py-3 xl:px-3 text-sm font-semibold transition-colors ${focusClass} ${
                        isActive
                          ? "text-[#B86D0B]"
                          : "text-[#17345A] hover:text-[#B86D0B]"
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
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") {
                      clearPanel();
                    }
                  }}
                  className={`rounded-md px-2 py-3 xl:px-3 text-sm font-semibold text-[#17345A] transition-colors hover:text-[#B86D0B] ${focusClass}`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* DEMO BUTTON */}

          <Link
            href="/#demo"
            onClick={closeMenu}
          className={`group hidden shrink-0 items-center gap-2 rounded-lg bg-[#17345A] px-3 py-3 xl:px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-800 lg:inline-flex ${focusClass}`}
          >
            Request Free Demo
            <ArrowRight size={16} aria-hidden="true" />
          </Link>

          {/* MOBILE MENU BUTTON */}

          <button
            ref={mobileButtonRef}
            type="button"
            aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileOpen}
            aria-controls={
              mobileOpen
                ? `${menuId}-mobile-navigation`
                : undefined
            }
            onClick={() => {
              setMobileOpen((current) => !current);
              clearPanel();
            }}
            className={`rounded-lg border border-slate-200 p-2.5 text-[#17345A] hover:bg-blue-50 lg:hidden ${focusClass}`}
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
            className="max-h-[calc(100dvh-5rem)] space-y-1 overflow-y-auto border-t border-slate-200 pb-5 pt-3 lg:hidden"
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

                    {isActive && renderMenu(menu, true)}
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className={`block rounded-lg px-3 py-3 text-sm font-semibold text-[#17345A] hover:bg-slate-100 ${focusClass}`}
                >
                  {item.name}
                </Link>
              );
            })}

            <Link
              href="/#demo"
              onClick={closeMenu}
              className={`mt-4 flex items-center justify-center gap-2 rounded-lg bg-[#17345A] px-5 py-3 font-semibold text-white hover:bg-blue-700 ${focusClass}`}
            >
              Request Free Demo
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}