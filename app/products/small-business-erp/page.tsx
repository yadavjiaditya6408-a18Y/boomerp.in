"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";

import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import ContactUs from "../../../components/ContactUs";

import {
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  Calculator,
  Receipt,
  Boxes,
  ShoppingBag,
  Users,
  BarChart3,
  Factory,
  HardHat,
  Building2,
  Tractor,
  Store,
  Truck,
  Landmark,
  ChevronDown,
  CheckCircle2,
  TrendingUp,
  Wallet,
  Layers,
  Zap,
  ShieldCheck,
  LayoutDashboard,
  Copy,
  Maximize2,
  MousePointer2,
} from "lucide-react";

/* ==================== MODULES ==================== */

const modules = [
  {
    title: "Accounting Management",
    description: "Manage financial records, income and expenses.",
    icon: Calculator,
    href: "/solution/finance-accounting",
  },
  {
    title: "Billing & Invoicing",
    description: "Simplify customer billing and invoice management.",
    icon: Receipt,
    href: "/solution/sales-management",
  },
  {
    title: "Inventory Management",
    description: "Monitor inventory levels and stock movement.",
    icon: Boxes,
    href: "/solution/inventory-management",
  },
  {
    title: "Purchase Management",
    description: "Organize suppliers, purchasing and purchase orders.",
    icon: ShoppingBag,
    href: "/solution/procurement",
  },
  {
    title: "Customer Management",
    description: "Connect customer information and sales records.",
    icon: Users,
    href: "/solution/sales-management",
  },
  {
    title: "Business Reporting",
    description: "Understand financial and operational performance.",
    icon: BarChart3,
    href: "/solution/finance-accounting",
  },
];

/* ==================== INDUSTRIES ==================== */

const industries = [
  {
    title: "Manufacturing",
    description: "Connect purchasing, inventory and production costs.",
    icon: Factory,
    href: "/industries/manufacturing",
  },
  {
    title: "Construction",
    description: "Manage project expenses, materials and suppliers.",
    icon: HardHat,
    href: "/industries/construction",
  },
  {
    title: "Engineering",
    description: "Organize project costs and business resources.",
    icon: Building2,
    href: "/industries/engineering-infrastructure",
  },
  {
    title: "Distribution",
    description: "Coordinate stock, orders and distribution operations.",
    icon: Truck,
    href: "/industries/wholesale-distribution",
  },
  {
    title: "Agriculture",
    description: "Manage purchasing, expenses and inventory.",
    icon: Tractor,
    href: "/industries/agriculture",
  },
  {
    title: "Retail & E-commerce",
    description: "Connect sales, billing, purchases and inventory.",
    icon: Store,
    href: "/industries/retail-ecommerce",
  },
  {
    title: "Public & Non-Profit",
    description: "Improve visibility into financial and operational records.",
    icon: Landmark,
    href: "/industries/public-sector-ngos",
  },
];

/* ==================== BENEFITS ==================== */

const benefitTabs = [
  {
    title: "Enhanced Productivity",
    icon: Zap,
    points: [
      {
        title: "Reduce manual tasks",
        description:
          "Streamline daily workflows and reduce repetitive manual activities.",
      },
      {
        title: "Access critical information",
        description:
          "Connect financial, inventory and customer information.",
      },
      {
        title: "Improve workflow efficiency",
        description:
          "Coordinate business operations through one integrated platform.",
      },
    ],
  },
  {
    title: "Better Cost Control",
    icon: Wallet,
    points: [
      {
        title: "Monitor operational expenses",
        description:
          "Maintain visibility over purchasing and financial transactions.",
      },
      {
        title: "Improve inventory planning",
        description:
          "Review stock information and make informed purchasing decisions.",
      },
      {
        title: "Understand business costs",
        description:
          "Review reports to identify operational areas that need attention.",
      },
    ],
  },
  {
    title: "Business Visibility",
    icon: TrendingUp,
    points: [
      {
        title: "Centralized information",
        description:
          "Access connected business information from one platform.",
      },
      {
        title: "Monitor performance",
        description:
          "Review financial, sales and purchasing performance.",
      },
      {
        title: "Make informed decisions",
        description:
          "Use organized information to support business growth.",
      },
    ],
  },
];

/* ==================== ADVANTAGES ==================== */

const advantages = [
  {
    title: "Simplicity & Efficiency",
    description:
      "Simplify everyday operations through connected workflows and organized information.",
    icon: Layers,
  },
  {
    title: "Better Financial Control",
    description:
      "Connect accounting, purchasing and operational records to support financial decisions.",
    icon: Wallet,
  },
  {
    title: "Designed for Growth",
    description:
      "Review additional business requirements as your organization expands.",
    icon: Maximize2,
  },
  {
    title: "User-Friendly Experience",
    description:
      "Navigate structured business workflows with an accessible ERP experience.",
    icon: MousePointer2,
  },
];

/* ==================== FAQ ==================== */

const faqs = [
  {
    question: "What is Boom ERP for Small Business?",
    answer:
      "Boom ERP for Small Business connects accounting, inventory, billing, purchasing, customer management and reporting in one integrated platform.",
  },
  {
    question: "Can ERP be used for small businesses?",
    answer:
      "Yes. ERP helps small businesses organize information, simplify daily activities and coordinate business operations.",
  },
  {
    question: "How many users can access Boom ERP?",
    answer:
      "User access depends on your selected configuration and business requirements. Contact our team for more information.",
  },
  {
    question: "What is the pricing model for Boom ERP?",
    answer:
      "Pricing depends on the required modules, number of users and implementation requirements.",
  },
  {
    question: "Which ERP modules are available?",
    answer:
      "Core areas include accounting, billing, inventory, purchasing, customer management and reporting. Our team can confirm your required configuration.",
  },
  {
    question: "How do I choose the right ERP?",
    answer:
      "Consider your business processes, budget, required integrations, users and future growth plans.",
  },
  {
    question: "How much does ERP implementation cost?",
    answer:
      "Implementation costs depend on configuration, customization, data migration, training and business requirements.",
  },
  {
    question: "Can first-time business owners use ERP?",
    answer:
      "Yes. ERP can help new businesses establish structured financial and operational processes.",
  },
];

/* ==================== ANIMATED DASHBOARD ==================== */

function Dashboard({ variant = 0 }: { variant?: number }) {
  const values = [
    [35, 62, 44, 79, 65, 94, 82],
    [28, 45, 72, 63, 84, 75, 95],
    [42, 55, 70, 57, 79, 85, 96],
  ][variant % 3];

  return (
    <div className="boom-dashboard overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-2xl">

      <div className="flex items-center gap-2 bg-[#17345A] px-4 py-3">

        <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-green-400" />

        <span className="ml-3 text-xs text-white/80">
          Boom ERP Finance Dashboard
        </span>

      </div>

      <div className="flex">

        <aside className="hidden w-12 shrink-0 flex-col items-center gap-5 bg-slate-100 py-5 sm:flex">

          {[
            LayoutDashboard,
            Calculator,
            Receipt,
            Boxes,
            ShoppingBag,
            Users,
            BarChart3,
          ].map((Icon, index) => (
            <Icon
              key={index}
              size={17}
              className="text-slate-500"
            />
          ))}

        </aside>

        <div className="min-w-0 flex-1 bg-slate-50 p-3 sm:p-4">

          <div className="mb-4 flex items-center justify-between gap-2">

            <div>

              <h3 className="text-sm font-bold">
                Business Performance
              </h3>

              <p className="mt-1 text-[10px] text-slate-500">
                Illustrative dashboard data
              </p>

            </div>

            <span className="rounded bg-blue-100 px-2 py-1 text-[10px] font-medium text-blue-700">

              Monthly Overview

            </span>

          </div>

          <div className="grid grid-cols-3 gap-2">

            {[
              ["Revenue", "₹8.42L", "+12.4%"],
              ["Expenses", "₹4.18L", "-4.2%"],
              ["Net Profit", "₹4.24L", "+18.6%"],
            ].map(([title, value, growth]) => (

              <div
                key={title}
                className="rounded-lg border border-slate-200 bg-white p-3"
              >

                <p className="text-[10px] text-slate-500">
                  {title}
                </p>

                <h4 className="mt-2 text-sm font-bold text-[#17345A] md:text-lg">
                  {value}
                </h4>

                <p className="mt-1 text-[10px] text-green-700">
                  {growth}
                </p>

              </div>

            ))}

          </div>

          <div className="mt-3 grid gap-3 sm:grid-cols-2">

            <div className="rounded-xl border border-slate-200 bg-white p-4">

              <h4 className="text-xs font-bold">
                Revenue Analysis
              </h4>

              <div className="mt-5 flex h-32 items-end gap-2 border-b border-slate-200">

                {values.map((value, index) => (

                  <div
                    key={index}
                    className="boom-chart-bar w-full rounded-t bg-linear-to-t from-[#17345A] to-blue-400 transition-all duration-700"
                    style={{ height: `${value}%` }}
                  />

                ))}

              </div>

              <div className="mt-2 flex justify-between text-[9px] text-slate-500">

                {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"].map(
                  (month) => (
                    <span key={month}>
                      {month}
                    </span>
                  )
                )}

              </div>

            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-4">

              <h4 className="text-xs font-bold">
                Sales Distribution
              </h4>

              <div className="relative mx-auto mt-5 h-28 w-28 rounded-full bg-[conic-gradient(#17345A_0%_45%,#14B8A6_45%_72%,#F5B544_72%_89%,#93C5FD_89%_100%)]">

                <div className="absolute inset-6 flex items-center justify-center rounded-full bg-white text-xs font-bold text-[#17345A]">

                  Sales

                </div>

              </div>

              <div className="mt-4 grid grid-cols-2 gap-1 text-[9px] text-slate-500">

                <span>● Products</span>
                <span>● Services</span>
                <span>● Retail</span>
                <span>● Others</span>

              </div>

            </div>

          </div>

          <div className="mt-3 grid grid-cols-3 gap-3">

            {[
              {
                title: "Inventory",
                color:
                  "conic-gradient(#17345A 0% 76%, #E2E8F0 76% 100%)",
                value: "76%",
              },
              {
                title: "Purchasing",
                color:
                  "conic-gradient(#14B8A6 0% 85%, #E2E8F0 85% 100%)",
                value: "85%",
              },
              {
                title: "Sales Orders",
                color:
                  "conic-gradient(#F5B544 0% 68%, #E2E8F0 68% 100%)",
                value: "68%",
              },
            ].map((item) => (

              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-white p-3 text-center"
              >

                <h4 className="text-[10px] font-semibold">
                  {item.title}
                </h4>

                <div
                  className="relative mx-auto mt-3 h-14 w-14 rounded-full sm:h-20 sm:w-20"
                  style={{
                    background: item.color,
                  }}
                >

                  <div className="absolute inset-3 flex items-center justify-center rounded-full bg-white text-[10px] font-bold">

                    {item.value}

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>

    </div>
  );
}

/* ==================== DEMO FORM ==================== */

function SmallBusinessDemoForm() {
  const [summary, setSummary] = useState("");
  const [copied, setCopied] = useState(false);

  const inputClass =
    "w-full rounded-xl border border-slate-300 bg-white px-5 py-4 text-base text-[#17345A] outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-200";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);

    setSummary(
      [
        "Boom ERP - Small Business Demo Request",
        `Name: ${data.get("name")}`,
        `Email: ${data.get("email")}`,
        `Phone: ${data.get("country")} ${data.get("phone")}`,
        `Company: ${data.get("company")}`,
        `Number of users: ${data.get("users")}`,
      ].join("\n")
    );

    setCopied(false);
  }

  async function copyRequest() {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (

    <div
      id="small-business-demo"
      className="scroll-mt-28 rounded-3xl border border-white/30 bg-[#E6EEF7]/95 p-6 text-[#17345A] shadow-2xl sm:p-9"
    >

      <h2 className="text-3xl font-bold md:text-4xl">

        Get Your Free Demo

      </h2>

      <p className="mt-3 leading-6 text-slate-600">

        Experience Boom ERP for your business.

      </p>

      <form
        method="post"
        onSubmit={handleSubmit}
        className="mt-8 space-y-6"
      >

        <input
          name="name"
          autoComplete="name"
          aria-label="Your name"
          placeholder="Your Name*"
          className={inputClass}
          required
        />

        <input
          name="email"
          type="email"
          autoComplete="email"
          aria-label="Your email address"
          placeholder="Your Email ID*"
          className={inputClass}
          required
        />

        <div className="flex overflow-hidden rounded-xl border border-slate-300 bg-white focus-within:ring-2 focus-within:ring-blue-200">

          <select
            name="country"
            defaultValue="+91"
            aria-label="Country calling code"
            className="w-24 shrink-0 bg-white px-3 text-[#17345A] outline-none"
          >

            <option value="+91">🇮🇳 +91</option>
            <option value="+44">🇬🇧 +44</option>
            <option value="+1">🇺🇸 +1</option>
            <option value="+971">🇦🇪 +971</option>
            <option value="+224">🇬🇳 +224</option>
            <option value="+94">🇱🇰 +94</option>
            <option value="+61">🇦🇺 +61</option>

          </select>

          <input
            name="phone"
            type="tel"
            autoComplete="tel-national"
            aria-label="Phone number"
            placeholder="Phone Number*"
            required
            className="min-w-0 flex-1 bg-white px-3 py-4 text-[#17345A] outline-none"
          />

        </div>

        <input
          name="company"
          autoComplete="organization"
          aria-label="Company name"
          placeholder="Company Name*"
          required
          className={inputClass}
        />

        <input
          name="users"
          type="number"
          min="1"
          step="1"
          aria-label="Number of users"
          placeholder="Number of Users*"
          required
          className={inputClass}
        />

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#FFD447] py-4 font-bold text-[#17345A] transition hover:bg-amber-400"
        >

          Prepare Demo Request

          <ArrowRight size={20} />

        </button>

        <p className="text-xs leading-5 text-slate-600">

          Prepare your details and continue to our contact section.

        </p>

      </form>

      {summary && (

        <div
          role="status"
          className="mt-5 rounded-xl border border-teal-200 bg-white p-4"
        >

          <p className="flex items-center gap-2 font-semibold text-teal-800">

            <CheckCircle2 size={19} />

            Request details prepared.

          </p>

          <p className="mt-2 text-xs text-slate-600">

            Your request has not been sent yet.

          </p>

          <textarea
            readOnly
            aria-label="Prepared request details"
            value={summary}
            rows={6}
            className="mt-3 w-full rounded-lg border p-3 text-xs"
          />

          <div className="mt-3 flex flex-wrap gap-3">

            <button
              type="button"
              onClick={copyRequest}
              className="flex items-center gap-2 rounded-lg border border-teal-700 px-3 py-2 text-xs font-semibold text-teal-800"
            >

              <Copy size={15} />

              {copied ? "Copied" : "Copy Details"}

            </button>

            <a
              href="#small-business-contact"
              className="rounded-lg bg-teal-800 px-3 py-2 text-xs font-semibold text-white"
            >

              Continue to Contact

            </a>

          </div>

        </div>

      )}

    </div>

  );
}

/* ==================== MAIN PAGE ==================== */

export default function SmallBusinessERPPage() {
  const [activeTab, setActiveTab] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const industryRef = useRef<HTMLDivElement>(null);

  function scrollIndustries(direction: number) {
    industryRef.current?.scrollBy({
      left: direction * 330,
      behavior: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
        ? "auto"
        : "smooth",
    });
  }

  return (

    <div className="min-h-screen bg-white text-[#17345A]">

      <Navbar />

      <main>

        {/* ==================== NEW HERO SECTION ==================== */}

        <section
          className="relative isolate overflow-hidden bg-[#10243F] bg-cover bg-center bg-no-repeat px-6 py-16 text-white lg:py-20"
          style={{
            backgroundImage:
              "url('/images/small-business-bg.png')",
          }}
        >

          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.3fr_1fr]">

            {/* LEFT HERO CONTENT */}

            <div className="boom-content-enter">

              <h1 className="text-4xl font-bold leading-tight md:text-5xl">

                Boom ERP for Small Businesses

              </h1>

              <h2 className="mt-4 text-xl font-semibold leading-snug text-[#F5B544] md:text-2xl">

                Cloud ERP for Startups & Growing Enterprises

              </h2>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/90">

                Simplify business operations with integrated
                accounting, inventory, purchasing, billing and
                customer management through Boom ERP.

              </p>

              <div className="mt-9 flex flex-wrap gap-4 text-sm">

                {[
                  "Integrated Finance",
                  "Connected Operations",
                  "Business Visibility",
                ].map((item) => (

                  <span
                    key={item}
                    className="flex items-center gap-2"
                  >

                    <CheckCircle2
                      size={19}
                      className="text-teal-300"
                    />

                    {item}

                  </span>

                ))}

              </div>

              <div className="mt-10 max-w-[640px]">

                <Dashboard />

              </div>

            </div>

            {/* RIGHT DEMO FORM */}

            <SmallBusinessDemoForm />

          </div>

        </section>

        {/* ==================== PRODUCT HIGHLIGHTS ==================== */}

        <section className="border-b border-slate-200 bg-[#F4F8FC] px-6 py-9">

          <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {[
              {
                title: "Integrated Finance",
                icon: Calculator,
              },
              {
                title: "Connected Inventory",
                icon: Boxes,
              },
              {
                title: "Business Insights",
                icon: BarChart3,
              },
              {
                title: "Structured Operations",
                icon: ShieldCheck,
              },
            ].map(({ title, icon: Icon }) => (

              <div
                key={title}
                className="flex items-center justify-center gap-3 font-semibold"
              >

                <Icon
                  size={25}
                  className="text-teal-700"
                />

                {title}

              </div>

            ))}

          </div>

        </section>

        {/* ==================== ERP OVERVIEW ==================== */}

        <section className="px-6 py-24">

          <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

            <div>

              <h2 className="text-4xl font-bold leading-tight md:text-5xl">

                Streamlined ERP for Growing Businesses

              </h2>

              <p className="mt-7 text-lg leading-8 text-slate-600">

                Boom ERP for Small Business brings essential
                operational and financial functions together
                in one integrated platform.

              </p>

              <p className="mt-5 text-lg leading-8 text-slate-600">

                Manage accounting, purchasing, inventory,
                customer information, sales and business
                reporting through connected workflows.

              </p>

              <p className="mt-5 text-lg leading-8 text-slate-600">

                Designed to help businesses reduce manual work,
                organize information and improve decision-making.

              </p>

              <a
                href="#small-business-demo"
                className="mt-8 inline-flex items-center gap-3 rounded-xl bg-[#FFD447] px-7 py-4 font-bold text-[#17345A] transition hover:bg-amber-400"
              >

                Get Free Demo

                <ArrowRight size={20} />

              </a>

            </div>

            <Dashboard variant={1} />

          </div>

        </section>

        {/* ==================== PRODUCTIVITY TABS ==================== */}

        <section className="bg-[#F3F7FA] px-6 py-20">

          <div className="mx-auto max-w-7xl">

            <h2 className="text-center text-4xl font-bold md:text-5xl">

              Better Business Performance

            </h2>

            <div className="mt-12 grid gap-3 rounded-2xl border bg-white p-3 md:grid-cols-3">

              {benefitTabs.map(({ title, icon: Icon }, index) => (

                <button
                  type="button"
                  key={title}
                  aria-pressed={activeTab === index}
                  onClick={() => setActiveTab(index)}
                  className={`flex items-center justify-center gap-3 rounded-xl px-5 py-5 font-bold transition ${
                    activeTab === index
                      ? "bg-[#17345A] text-white"
                      : "text-[#17345A] hover:bg-blue-50"
                  }`}
                >

                  <Icon size={22} />

                  {title}

                </button>

              ))}

            </div>

            <div className="mt-12 grid items-center gap-12 lg:grid-cols-2">

              <div
                key={activeTab}
                className="boom-content-enter space-y-8"
              >

                {benefitTabs[activeTab].points.map((point) => (

                  <div
                    key={point.title}
                    className="flex gap-4"
                  >

                    <CheckCircle2
                      size={24}
                      className="mt-1 shrink-0 text-teal-700"
                    />

                    <div>

                      <h3 className="text-xl font-bold">

                        {point.title}

                      </h3>

                      <p className="mt-3 leading-7 text-slate-600">

                        {point.description}

                      </p>

                    </div>

                  </div>

                ))}

                <a
                  href="#small-business-demo"
                  className="inline-flex items-center gap-3 rounded-xl bg-[#FFD447] px-7 py-4 font-bold"
                >

                  Get Free Demo

                  <ArrowRight size={19} />

                </a>

              </div>

              <Dashboard variant={activeTab} />

            </div>

          </div>

        </section>

        {/* ==================== KEY MODULES ==================== */}

        <section className="px-6 py-24">

          <div className="mx-auto max-w-7xl">

            <h2 className="text-center text-4xl font-bold md:text-5xl">

              Key ERP Modules

            </h2>

            <p className="mx-auto mt-5 max-w-3xl text-center text-lg leading-8 text-slate-600">

              Essential modules designed to organize
              and simplify small business operations.

            </p>

            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

              {modules.map(({ title, description, icon: Icon, href }) => (

                <Link
                  key={title}
                  href={href}
                  className="group flex items-start gap-5 rounded-2xl border border-slate-200 bg-[#EAF2F8] p-6 transition-all hover:-translate-y-1 hover:bg-[#17345A] hover:text-white hover:shadow-xl motion-reduce:transform-none"
                >

                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white text-[#17345A]">

                    <Icon
                      size={27}
                      strokeWidth={1.8}
                    />

                  </div>

                  <div>

                    <h3 className="font-bold">

                      {title}

                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-600 group-hover:text-white/80">

                      {description}

                    </p>

                  </div>

                  <ArrowUpRight
                    size={17}
                    className="ml-auto shrink-0"
                  />

                </Link>

              ))}

            </div>

          </div>

        </section>

        {/* ==================== INDUSTRY CAROUSEL ==================== */}

        <section className="overflow-hidden bg-[#17345A] px-6 py-20 text-white">

          <div className="mx-auto max-w-7xl">

            <div className="flex flex-wrap items-end justify-between gap-6">

              <div className="max-w-3xl">

                <h2 className="text-4xl font-bold leading-tight md:text-5xl">

                  Small Business ERP Across Key Industries

                </h2>

                <p className="mt-5 leading-8 text-blue-100">

                  Explore connected business solutions
                  for different industries.

                </p>

              </div>

              <div className="flex gap-3">

                <button
                  type="button"
                  aria-label="Previous industries"
                  onClick={() => scrollIndustries(-1)}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 transition hover:bg-white hover:text-[#17345A]"
                >

                  <ArrowLeft size={22} />

                </button>

                <button
                  type="button"
                  aria-label="Next industries"
                  onClick={() => scrollIndustries(1)}
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FFD447] text-[#17345A]"
                >

                  <ArrowRight size={22} />

                </button>

              </div>

            </div>

            <div
              ref={industryRef}
              className="boom-industry-scroll mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-5"
            >

              {industries.map(({ title, description, icon: Icon, href }) => (

                <Link
                  key={title}
                  href={href}
                  className="flex min-h-[260px] w-[280px] shrink-0 snap-start flex-col rounded-2xl border border-white/15 bg-white/10 p-6 transition hover:bg-white/20 sm:w-[305px]"
                >

                  <Icon
                    size={36}
                    className="text-[#FFD447]"
                  />

                  <h3 className="mt-6 text-xl font-bold">

                    {title}

                  </h3>

                  <p className="mt-4 grow leading-7 text-blue-100">

                    {description}

                  </p>

                  <span className="mt-5 flex items-center gap-2 text-sm font-semibold text-[#FFD447]">

                    Learn More

                    <ArrowRight size={16} />

                  </span>

                </Link>

              ))}

            </div>

          </div>

        </section>

        {/* ==================== WHY CHOOSE ==================== */}

        <section className="bg-[#EAF2F8] px-6 py-24">

          <div className="mx-auto max-w-7xl">

            <h2 className="mx-auto max-w-4xl text-center text-4xl font-bold leading-tight md:text-5xl">

              Why Choose Boom ERP for Small Businesses?

            </h2>

            <p className="mx-auto mt-5 max-w-3xl text-center text-lg leading-8 text-slate-600">

              Connect your business operations and build
              a stronger foundation for future growth.

            </p>

            <div className="mt-14 grid gap-6 md:grid-cols-2">

              {advantages.map(({ title, description, icon: Icon }) => (

                <article
                  key={title}
                  className="rounded-2xl border border-white bg-white/70 p-8 transition hover:bg-white hover:shadow-xl"
                >

                  <Icon
                    size={35}
                    className="text-amber-600"
                  />

                  <h3 className="mt-5 text-xl font-bold">

                    {title}

                  </h3>

                  <p className="mt-4 leading-8 text-slate-600">

                    {description}

                  </p>

                </article>

              ))}

            </div>

          </div>

        </section>

        {/* ==================== BUSINESS OVERVIEW ==================== */}

        <section className="px-6 py-20">

          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

            <div className="relative min-h-[350px] overflow-hidden rounded-3xl bg-slate-200">

              <Image
                src="/images/hero.png"
                alt="Business professionals reviewing operations"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />

            </div>

            <div>

              <h2 className="text-4xl font-bold">

                One Connected Business

              </h2>

              <p className="mt-5 text-lg leading-8 text-slate-600">

                Explore how ERP can connect manufacturing,
                retail, distribution and other business operations.

              </p>

              <Link
                href="/customer-stories"
                className="mt-7 inline-flex items-center gap-3 rounded-xl bg-[#17345A] px-7 py-4 font-semibold text-white transition hover:bg-teal-800"
              >

                Explore Customer Stories

                <ArrowRight size={20} />

              </Link>

            </div>

          </div>

        </section>

        {/* ==================== CONTACT US ==================== */}

        <section
          id="small-business-contact"
          className="scroll-mt-28"
        >

          <ContactUs />

        </section>

        {/* ==================== FAQ ==================== */}

        <section className="bg-slate-50 px-6 py-24">

          <div className="mx-auto max-w-6xl">

            <h2 className="text-center text-4xl font-bold md:text-5xl">

              Frequently Asked Questions

            </h2>

            <p className="mt-5 text-center text-lg text-slate-600">

              Get answers to common ERP questions.

            </p>

            <div className="mt-14 space-y-4">

              {faqs.map((item, index) => {

                const isOpen = openFaq === index;

                return (

                  <div
                    key={item.question}
                    className={`overflow-hidden rounded-2xl border bg-white transition ${
                      isOpen
                        ? "border-teal-400 shadow-md"
                        : "border-slate-200"
                    }`}
                  >

                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${index}`}
                      onClick={() =>
                        setOpenFaq(isOpen ? null : index)
                      }
                      className="flex w-full items-center justify-between gap-5 px-7 py-6 text-left"
                    >

                      <span
                        className={`text-lg font-bold ${
                          isOpen
                            ? "text-teal-700"
                            : "text-[#17345A]"
                        }`}
                      >

                        {item.question}

                      </span>

                      <ChevronDown
                        size={24}
                        className={`shrink-0 transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />

                    </button>

                    <div
                      id={`faq-answer-${index}`}
                      hidden={!isOpen}
                      className="border-t border-slate-100 bg-[#EAF2F8] px-7 py-6 leading-8 text-slate-600"
                    >

                      {item.answer}

                    </div>

                  </div>

                );
              })}

            </div>

          </div>

        </section>

        {/* ==================== FINAL CTA ==================== */}

        <section className="bg-[#10243F] px-6 py-14 text-white">

          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-7">

            <div>

              <h2 className="text-3xl font-bold">

                Ready to Grow Your Business?

              </h2>

              <p className="mt-3 text-slate-300">

                Discover what Boom ERP can do for your business.

              </p>

            </div>

            <a
              href="#small-business-demo"
              className="inline-flex items-center gap-3 rounded-xl bg-[#FFD447] px-8 py-4 font-bold text-[#17345A]"
            >

              Request Free Demo

              <ArrowRight size={20} />

            </a>

          </div>

        </section>

      </main>

      <Footer />

      {/* ==================== CSS ANIMATIONS ==================== */}

      <style>{`

        @keyframes boomContentEnter {

          from {
            opacity: 0;
            transform: translateY(20px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }

        }

        @keyframes boomChartGrow {

          from {
            transform: scaleY(0);
          }

          to {
            transform: scaleY(1);
          }

        }

        .boom-content-enter {
          animation: boomContentEnter 0.7s ease-out both;
        }

        .boom-dashboard {
          animation: boomContentEnter 0.9s ease-out both;
        }

        .boom-chart-bar {
          transform-origin: bottom;
          animation: boomChartGrow 0.9s ease-out both;
        }

        .boom-industry-scroll {
          scrollbar-width: thin;
          scrollbar-color: #FFD447 #24456C;
        }

        @media (prefers-reduced-motion: reduce) {

          .boom-content-enter,
          .boom-dashboard,
          .boom-chart-bar {
            animation: none;
          }

        }

      `}</style>

    </div>

  );
}