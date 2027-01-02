"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";

import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";

import {
  ArrowRight,
  ArrowUpRight,
  Cloud,
  Wallet,
  Building2,
  BarChart3,
  TrendingUp,
  CircleDollarSign,
  ClipboardList,
  Warehouse,
  Factory,
  Users,
  ShoppingCart,
  Store,
  Truck,
  HardHat,
  Package,
  Layers,
  Settings,
  ShieldCheck,
  FileText,
  Target,
  Smartphone,
  RefreshCw,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Plus,
  Minus,
  Copy,
  Briefcase,
  LayoutDashboard,
} from "lucide-react";

/* ========================================
   CENTRALIZED ERP FEATURES
======================================== */

const features = [
  {
    title: "Centralized Business Solution",
    icon: Building2,
    items: [
      {
        title: "Connected Business Processes",
        text: "Bring finance, procurement, sales, inventory and workforce management together within a centralized business environment.",
      },
      {
        title: "Integrated Department Management",
        text: "Connect departmental workflows and organize business information across your enterprise.",
      },
      {
        title: "Unified Information Access",
        text: "Access consolidated business records and management information from one platform.",
      },
    ],
  },
  {
    title: "Advanced Business Insights",
    icon: BarChart3,
    items: [
      {
        title: "Financial Analytics",
        text: "Review financial performance, revenue, expenses, profitability and budget information.",
      },
      {
        title: "Management Dashboards",
        text: "Monitor business activities through visual reports and key performance indicators.",
      },
      {
        title: "Informed Decision-Making",
        text: "Identify business trends and evaluate operational performance using consolidated information.",
      },
    ],
  },
  {
    title: "Streamlined Operations",
    icon: Settings,
    items: [
      {
        title: "Business Process Automation",
        text: "Organize repetitive business activities through configurable workflows and approval processes.",
      },
      {
        title: "Inventory & Supply Chain",
        text: "Coordinate purchasing, stock management, manufacturing and order fulfillment.",
      },
      {
        title: "Operational Collaboration",
        text: "Improve coordination between business departments, warehouses and organizational locations.",
      },
    ],
  },
];

/* ========================================
   CLOUD ERP MODULES
======================================== */

const modules = [
  {
    title: "Finance & Accounting",
    icon: Wallet,
    href: "/solution/finance-accounting",
    text: "General ledger, accounts payable, receivable and financial reporting.",
  },
  {
    title: "Procurement Management",
    icon: ClipboardList,
    href: "/solution/procurement",
    text: "Purchase requisitions, supplier management and purchase orders.",
  },
  {
    title: "Warehouse Management",
    icon: Warehouse,
    href: "/products/warehouse-management",
    text: "Receiving, storage, picking, packing and dispatch.",
  },
  {
    title: "Manufacturing Management",
    icon: Factory,
    href: "/solution/manufacturing",
    text: "Production planning, BOM and manufacturing operations.",
  },
  {
    title: "Fixed Assets Management",
    icon: Building2,
    href: "/solution/fixed-assets",
    text: "Asset acquisition, depreciation and lifecycle management.",
  },
  {
    title: "Human Resource Management",
    icon: Users,
    href: "/products/hrm",
    text: "Employees, attendance, payroll and workforce administration.",
  },
  {
    title: "Sales Management",
    icon: TrendingUp,
    href: "/solution/sales-management",
    text: "Quotations, sales orders and customer transactions.",
  },
  {
    title: "Point of Sale",
    icon: Store,
    href: "/products/pos",
    text: "Retail billing and point of sale operations.",
  },
  {
    title: "Online Order Management",
    icon: ShoppingCart,
    href: "/solution/online-order-management",
    text: "Online orders, fulfillment and customer purchases.",
  },
  {
    title: "Pipeline Management",
    icon: Target,
    href: "/solution/pipeline-management",
    text: "Business opportunities and sales pipeline tracking.",
  },
  {
    title: "Sales Force Automation",
    icon: Smartphone,
    href: "/products/sfa",
    text: "Field sales, customers, sales activities and performance.",
  },
  {
    title: "Workshop Management",
    icon: Settings,
    href: "/solution/workshop-management",
    text: "Maintenance, service jobs and workshop resources.",
  },
  {
    title: "Project Management",
    icon: Briefcase,
    href: "/solution/project-management",
    text: "Project planning, budgets and resource coordination.",
  },
  {
    title: "Quantity Surveying",
    icon: FileText,
    href: "/solution/quantity-surveying",
    text: "Quantity estimation, project measurement and cost planning.",
  },
  {
    title: "Task Management",
    icon: CheckCircle2,
    href: "/solution/task-management",
    text: "Task allocation, progress monitoring and team activities.",
  },
  {
    title: "Inventory Management",
    icon: Package,
    href: "/solution/inventory-management",
    text: "Stock control, inventory movements and product availability.",
  },
];

/* ========================================
   INDUSTRY SOLUTIONS
======================================== */

const industries = [
  {
    title: "Manufacturing",
    icon: Factory,
    href: "/industries/manufacturing",
    text: "Connect production, materials, inventory, finance and manufacturing costs.",
  },
  {
    title: "Construction",
    icon: HardHat,
    href: "/industries/construction",
    text: "Coordinate projects, resources, procurement, budgets and project costs.",
  },
  {
    title: "Engineering & Infrastructure",
    icon: Building2,
    href: "/industries/engineering-infrastructure",
    text: "Manage engineering projects, assets and complex operational requirements.",
  },
  {
    title: "Trading & Distribution",
    icon: Truck,
    href: "/industries/wholesale-distribution",
    text: "Organize purchasing, sales, inventory and distribution operations.",
  },
  {
    title: "Retail & E-commerce",
    icon: Store,
    href: "/industries/retail-ecommerce",
    text: "Connect retail transactions, online orders and multi-location stock.",
  },
  {
    title: "Agriculture",
    icon: Layers,
    href: "/industries/agriculture",
    text: "Manage agricultural supplies, stock, purchasing and operational records.",
  },
  {
    title: "Public Sector & NGOs",
    icon: Briefcase,
    href: "/industries/public-sector-ngos",
    text: "Organize projects, expenditure, procurement and institutional resources.",
  },
];

/* ========================================
   WHY CHOOSE BOOM ERP
======================================== */

const benefits = [
  {
    title: "Flexible Cloud Deployment",
    icon: Cloud,
    text: "Explore cloud-based deployment options that suit your organization and operational requirements.",
  },
  {
    title: "Connected Implementation",
    icon: Settings,
    text: "Plan a structured implementation around your departments, processes and business priorities.",
  },
  {
    title: "Access & Security",
    icon: ShieldCheck,
    text: "Discuss role-based access, data protection and security requirements during implementation.",
  },
  {
    title: "Business Process Automation",
    icon: RefreshCw,
    text: "Reduce repetitive administrative work through structured and configurable business workflows.",
  },
  {
    title: "Flexibility & Scalability",
    icon: TrendingUp,
    text: "Organize ERP requirements around expanding teams, locations and business operations.",
  },
  {
    title: "Advanced Business Reporting",
    icon: BarChart3,
    text: "Review consolidated business information and performance using management reporting.",
  },
];

/* ========================================
   FAQ
======================================== */

const faqs = [
  {
    question: "What is Boom ERP Cloud ERP?",
    answer:
      "Boom ERP Cloud ERP is an enterprise business management solution designed to connect finance, procurement, inventory, sales, manufacturing and other operational functions within a centralized platform.",
  },
  {
    question: "Which industries can use Boom ERP Cloud ERP?",
    answer:
      "Cloud ERP can support business requirements across manufacturing, construction, engineering, distribution, retail, agriculture and other industries. Available industry configurations can be discussed during a demonstration.",
  },
  {
    question: "Is Boom ERP Cloud ERP suitable for growing businesses?",
    answer:
      "ERP solutions can be configured around changing business requirements, additional departments, locations and users. Contact the Boom ERP team to discuss the appropriate deployment options.",
  },
  {
    question: "What are the pricing options for Boom ERP Cloud ERP?",
    answer:
      "Pricing depends on your required modules, number of users, deployment requirements and implementation scope. Request a demonstration to discuss a suitable commercial proposal.",
  },
  {
    question: "What business processes does Cloud ERP manage?",
    answer:
      "Cloud ERP brings together business functions such as finance, purchasing, inventory, sales, manufacturing, human resources and management reporting, depending on the implemented modules.",
  },
  {
    question: "What is the difference between Cloud ERP and traditional ERP?",
    answer:
      "Cloud ERP is hosted in a cloud environment, while traditional on-premises ERP is hosted on infrastructure managed by the organization. The appropriate choice depends on business, security and infrastructure requirements.",
  },
];

/* ========================================
   FINANCE DASHBOARD PREVIEW
======================================== */

const dashboardViews = [
  {
    title: "Financial Performance",
    primaryLabel: "Revenue",
    secondaryLabel: "Expenses",
    primary: [48, 65, 58, 76, 84, 95],
    secondary: [32, 40, 38, 48, 58, 63],
  },
  {
    title: "Sales & Budget Analysis",
    primaryLabel: "Sales",
    secondaryLabel: "Budget",
    primary: [45, 58, 73, 69, 85, 94],
    secondary: [50, 55, 65, 75, 80, 90],
  },
  {
    title: "Operational Activity",
    primaryLabel: "Purchasing",
    secondaryLabel: "Order Fulfillment",
    primary: [55, 62, 84, 75, 92, 82],
    secondary: [48, 58, 69, 63, 78, 90],
  },
];

function FinanceDashboard({
  view = 0,
}: {
  view?: number;
}) {
  const chart = dashboardViews[view];

  const metrics = [
    {
      title: "Total Revenue",
      value: "₹48.6L",
      icon: TrendingUp,
      color: "bg-emerald-100 text-emerald-700",
    },
    {
      title: "Total Expenses",
      value: "₹31.2L",
      icon: Wallet,
      color: "bg-blue-100 text-blue-700",
    },
    {
      title: "Net Profit",
      value: "₹17.4L",
      icon: CircleDollarSign,
      color: "bg-amber-100 text-amber-700",
    },
    {
      title: "Open Orders",
      value: "248",
      icon: ShoppingCart,
      color: "bg-violet-100 text-violet-700",
    },
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white text-[#17345A] shadow-xl">

      {/* DASHBOARD HEADER */}

      <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-4 py-4 sm:px-5">

        <div>
          <h3 className="text-lg font-extrabold">
            Boom <span className="text-[#D97706]">ERP</span>
          </h3>

          <p className="text-xs text-slate-500">
            Enterprise Finance Dashboard
          </p>
        </div>

        <span className="shrink-0 rounded-full bg-slate-100 px-3 py-1 text-[10px] font-medium text-slate-600">
          Sample data
        </span>

      </div>

      <div className="p-3 sm:p-5">

        {/* FINANCIAL KPI CARDS */}

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">

          {metrics.map((metric) => (

            <article
              key={metric.title}
              className="rounded-xl border border-slate-200 p-3"
            >

              <div className={`mb-3 flex h-8 w-8 items-center justify-center rounded-lg ${metric.color}`}>
                <metric.icon size={16} />
              </div>

              <p className="text-[10px] text-slate-500">
                {metric.title}
              </p>

              <h4 className="mt-1 text-lg font-extrabold sm:text-xl">
                {metric.value}
              </h4>

            </article>

          ))}

        </div>

        {/* CHARTS */}

        <div className="mt-4 grid gap-3 sm:grid-cols-[1.5fr_1fr]">

          <div className="rounded-xl border border-slate-200 p-4">

            <h4 className="text-xs font-bold">
              {chart.title}
            </h4>

            <p className="mt-1 text-[10px] text-slate-500">
              Illustrative monthly activity index
            </p>

            <div className="mt-5 flex h-36 items-end justify-around gap-2 border-b border-slate-200">

              {chart.primary.map((value, index) => (

                <div
                  key={index}
                  className="flex h-full flex-1 items-end justify-center gap-1"
                >

                  <div
                    className="w-3 rounded-t bg-[#17345A] transition-all duration-700 sm:w-5"
                    style={{ height: `${value}%` }}
                  />

                  <div
                    className="w-3 rounded-t bg-[#F5B544] transition-all duration-700 sm:w-5"
                    style={{
                      height: `${chart.secondary[index]}%`,
                    }}
                  />

                </div>

              ))}

            </div>

            <div className="mt-2 flex justify-around text-[10px] text-slate-500">

              {["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map(
                (month) => (

                  <span key={month}>
                    {month}
                  </span>

                )
              )}

            </div>

            <div className="mt-4 flex flex-wrap gap-3 text-[10px]">

              <span className="flex items-center gap-1">

                <span className="h-2 w-2 rounded-full bg-[#17345A]" />

                {chart.primaryLabel}

              </span>

              <span className="flex items-center gap-1">

                <span className="h-2 w-2 rounded-full bg-[#F5B544]" />

                {chart.secondaryLabel}

              </span>

            </div>

          </div>

          {/* DONUT CHART */}

          <div className="rounded-xl border border-slate-200 p-4">

            <h4 className="text-xs font-bold">
              Revenue Distribution
            </h4>

            <div
              className="mx-auto mt-5 flex h-28 w-28 items-center justify-center rounded-full sm:h-32 sm:w-32"
              role="img"
              aria-label="Sample revenue distribution: Manufacturing 45%, Trading 30%, Retail 15%, Others 10%"
              style={{
                background:
                  "conic-gradient(#17345A 0% 45%, #3B82F6 45% 75%, #F5B544 75% 90%, #CBD5E1 90% 100%)",
              }}
            >

              <div className="flex h-[74%] w-[74%] flex-col items-center justify-center rounded-full bg-white">

                <span className="text-lg font-extrabold">
                  ₹48.6L
                </span>

                <span className="text-[10px] text-slate-500">
                  Revenue
                </span>

              </div>

            </div>

            <div className="mt-4 grid grid-cols-2 gap-2 text-[10px]">

              {[
                ["Manufacturing", "45%", "bg-[#17345A]"],
                ["Trading", "30%", "bg-blue-500"],
                ["Retail", "15%", "bg-[#F5B544]"],
                ["Others", "10%", "bg-slate-300"],
              ].map(([label, value, color]) => (

                <div
                  key={label}
                  className="flex items-center gap-1"
                >

                  <span className={`h-2 w-2 shrink-0 rounded-full ${color}`} />

                  <span>
                    {label} {value}
                  </span>

                </div>

              ))}

            </div>

          </div>

        </div>

        {/* RECENT TRANSACTIONS */}

        <div className="mt-4 rounded-xl border border-slate-200 p-4">

          <h4 className="mb-3 text-xs font-bold">
            Recent Business Transactions
          </h4>

          {[
            ["INV-10248", "Sales Invoice", "₹82,500"],
            ["PO-10036", "Purchase Order", "₹64,200"],
            ["PAY-10216", "Vendor Payment", "₹45,000"],
          ].map(([number, name, amount]) => (

            <div
              key={number}
              className="grid grid-cols-3 gap-2 border-t border-slate-100 py-2.5 text-[10px] sm:text-xs"
            >

              <span className="font-semibold">
                {number}
              </span>

              <span className="text-slate-500">
                {name}
              </span>

              <span className="text-right font-semibold">
                {amount}
              </span>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

/* ========================================
   DEMO AND CONTACT FORM
======================================== */

function ERPEnquiryForm({
  kind = "demo",
}: {
  kind?: "demo" | "contact";
}) {

  const [request, setRequest] = useState("");
  const [status, setStatus] = useState("");

  const inputClass =
    "w-full min-w-0 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#17345A] outline-none transition placeholder:text-slate-400 focus:border-[#17345A] focus:ring-2 focus:ring-blue-100";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {

    event.preventDefault();

    const data = new FormData(event.currentTarget);

    setRequest(
      [
        `Boom ERP Cloud ERP - ${kind === "demo" ? "Demo Request" : "Contact Enquiry"}`,
        `Name: ${data.get("name")}`,
        `Email: ${data.get("email")}`,
        `Phone: ${data.get("country")} ${data.get("phone")}`,
        `Company: ${data.get("company")}`,
        `Users: ${data.get("users")}`,
        `Industry: ${data.get("industry")}`,
        `Requirements: ${data.get("message") || "-"}`,
      ].join("\n")
    );

    setStatus("");

  }

  async function copyRequest() {

    try {

      await navigator.clipboard.writeText(request);

      setStatus("Request copied successfully.");

    } catch {

      setStatus("Please select and copy the request manually.");

    }

  }

  return (

    <form onSubmit={handleSubmit} className="space-y-4">

      <label className="block space-y-1.5">

        <span className="text-sm font-semibold">
          Full Name *
        </span>

        <input
          name="name"
          required
          autoComplete="name"
          placeholder="Enter your name"
          className={inputClass}
        />

      </label>

      <label className="block space-y-1.5">

        <span className="text-sm font-semibold">
          Business Email *
        </span>

        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="name@company.com"
          className={inputClass}
        />

      </label>

      <div className="space-y-1.5">

        <label
          htmlFor={`cloud-phone-${kind}`}
          className="text-sm font-semibold"
        >
          Phone Number *
        </label>

        <div className="flex gap-2">

          <select
            name="country"
            defaultValue="+91"
            aria-label="Country calling code"
            className="w-24 shrink-0 rounded-xl border border-slate-300 bg-white px-2 text-sm"
          >

            <option value="+91">IN +91</option>
            <option value="+224">GN +224</option>
            <option value="+971">AE +971</option>
            <option value="+44">UK +44</option>
            <option value="+1">US +1</option>
            <option value="+94">LK +94</option>

          </select>

          <input
            id={`cloud-phone-${kind}`}
            name="phone"
            type="tel"
            autoComplete="tel-national"
            required
            placeholder="Phone number"
            className={inputClass}
          />

        </div>

      </div>

      <label className="block space-y-1.5">

        <span className="text-sm font-semibold">
          Company Name *
        </span>

        <input
          name="company"
          required
          autoComplete="organization"
          placeholder="Company name"
          className={inputClass}
        />

      </label>

      <div className="grid gap-4 sm:grid-cols-2">

        <label className="space-y-1.5">

          <span className="text-sm font-semibold">
            Number of Users *
          </span>

          <select
            name="users"
            required
            defaultValue=""
            className={inputClass}
          >

            <option value="" disabled>
              Select users
            </option>

            <option>1 - 10</option>
            <option>11 - 50</option>
            <option>51 - 100</option>
            <option>101 - 250</option>
            <option>251 - 500</option>
            <option>500+</option>

          </select>

        </label>

        <label className="space-y-1.5">

          <span className="text-sm font-semibold">
            Industry *
          </span>

          <select
            name="industry"
            required
            defaultValue=""
            className={inputClass}
          >

            <option value="" disabled>
              Select industry
            </option>

            {industries.map((industry) => (

              <option key={industry.title}>
                {industry.title}
              </option>

            ))}

            <option>Other</option>

          </select>

        </label>

      </div>

      <label className="block space-y-1.5">

        <span className="text-sm font-semibold">
          Your Requirements
        </span>

        <textarea
          name="message"
          rows={3}
          placeholder="Tell us about your ERP requirements..."
          className={inputClass}
        />

      </label>

      <button
        type="submit"
        className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#FFD447] px-6 py-4 font-bold text-[#17345A] transition hover:bg-amber-300"
      >

        {kind === "demo"
          ? "Prepare Free Demo Request"
          : "Prepare Enquiry"}

        <ArrowRight size={19} />

      </button>

      {request && (

        <div className="space-y-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4">

          <p className="flex items-center gap-2 font-semibold text-emerald-800">

            <CheckCircle2 size={18} />

            Your request is ready.

          </p>

          <p className="text-sm leading-6 text-slate-600">

            No message has been sent yet. Copy the request
            and share it with the Boom ERP team.

          </p>

          <textarea
            value={request}
            readOnly
            rows={8}
            aria-label="Prepared ERP enquiry"
            className={inputClass}
          />

          <button
            type="button"
            onClick={copyRequest}
            className="inline-flex items-center gap-2 rounded-lg bg-[#17345A] px-4 py-2 text-sm text-white"
          >

            <Copy size={16} />

            Copy Request

          </button>

          <p role="status" className="text-sm text-emerald-800">

            {status}

          </p>

          <Link
            href="/contact"
            className="block text-sm font-semibold underline"
          >

            Contact Boom ERP

          </Link>

        </div>

      )}

    </form>

  );
}

/* ========================================
   MAIN CLOUD ERP PAGE
======================================== */

export default function CloudERPPage() {

  const [activeTab, setActiveTab] = useState(0);

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const industryRef = useRef<HTMLDivElement>(null);

  function scrollIndustries(direction: number) {

    industryRef.current?.scrollBy({

      left: direction * 320,

      behavior: "smooth",

    });

  }

  return (

    <>

      <Navbar />

      <main className="overflow-hidden bg-white text-[#17345A]">

        {/* ==================================
            CLOUD ERP HERO SECTION
        ================================== */}

        <section className="relative isolate overflow-hidden bg-[#102741] py-12 lg:py-20">

  {/* FULL WIDTH CORPORATE BACKGROUND */}

  <Image
    src="/images/cloud-erp-bg.png"
    alt="Boom ERP enterprise corporate business meeting"
    fill
    priority
    sizes="100vw"
    className="object-cover object-center"
  />

  {/* NAVY BLUE GRADIENT OVERLAY */}

  <div className="absolute inset-0 bg-gradient-to-r from-[#102741]/85 via-[#102741]/55 to-[#17345A]/35" />

  {/* HERO CONTENT AND DEMO FORM */}

  <div className="relative z-10 mx-auto grid max-w-[1450px] items-center gap-10 px-6 lg:grid-cols-[1.3fr_0.8fr] lg:px-10">

    {/* HERO CONTENT */}

    <div className="relative p-2 text-white sm:p-4">

      <div className="relative">
                <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-[#FFD447]">

                  <Cloud size={20} />

                  Enterprise Cloud Platform

                </div>

                <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl xl:text-6xl">

                  Boom ERP

                  <span className="block text-[#FFD447]">
                    Cloud ERP
                  </span>

                </h1>

                <h2 className="mt-4 text-xl font-semibold sm:text-2xl">

                  Connected Business Management for Modern Enterprises

                </h2>

                <p className="mt-4 max-w-2xl text-base leading-7 text-blue-100">

                  Connect finance, procurement, sales, manufacturing,
                  inventory and people through one integrated
                  enterprise business platform.

                </p>

                <div className="my-6 flex flex-wrap gap-4">

                  <a
                    href="#cloud-demo"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#FFD447] px-6 py-3.5 font-bold text-[#17345A] transition hover:bg-amber-300"
                  >

                    Request Free Demo

                    <ArrowRight size={19} />

                  </a>

                  <a
                    href="#cloud-modules"
                    className="inline-flex items-center rounded-xl border border-white/30 px-6 py-3.5 font-semibold transition hover:bg-white/10"
                  >

                    Explore Modules

                  </a>

                </div>

                <FinanceDashboard />

              </div>

            </div>

            {/* FREE DEMO FORM */}

            <div
              id="cloud-demo"
              className="scroll-mt-28 rounded-3xl border border-white/30 bg-[#EDF4FA]/95 p-6 shadow-2xl backdrop-blur-md sm:p-8"
            >

              <h2 className="text-3xl font-extrabold">

                Get Your Free Demo

              </h2>

              <p className="mb-6 mt-3 text-sm leading-6 text-slate-600">

                Explore Cloud ERP and discuss your business requirements.

              </p>

              <ERPEnquiryForm />

            </div>

          </div>

        </section>

        {/* ==================================
            CONNECTED BUSINESS FUNCTIONS
        ================================== */}

        <section className="border-b border-slate-200 bg-white py-8">

          <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-4 px-6 lg:grid-cols-4">

            {[
              {
                title: "Financial Management",
                icon: Wallet,
              },
              {
                title: "Supply Chain",
                icon: Warehouse,
              },
              {
                title: "Sales & Operations",
                icon: TrendingUp,
              },
              {
                title: "Business Intelligence",
                icon: BarChart3,
              },
            ].map((item) => (

              <div
                key={item.title}
                className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 sm:p-5"
              >

                <item.icon
                  size={25}
                  className="shrink-0 text-[#D97706]"
                />

                <span className="text-sm font-bold sm:text-base">

                  {item.title}

                </span>

              </div>

            ))}

          </div>

        </section>

        {/* ==================================
            CLOUD ERP OVERVIEW
        ================================== */}

        <section className="py-20 lg:py-24">

          <div className="mx-auto grid max-w-[1400px] items-center gap-14 px-6 lg:grid-cols-2">

            <div>

              <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">

                One Platform.

                <span className="block text-[#D97706]">

                  Your Entire Enterprise.

                </span>

              </h2>

              <p className="mt-6 text-lg leading-8 text-slate-600">

                Boom ERP Cloud ERP is designed to connect
                essential business operations within a centralized
                enterprise management environment.

              </p>

              <p className="mt-5 text-lg leading-8 text-slate-600">

                Organize financial information, inventory,
                purchasing, sales, manufacturing and workforce
                activities while improving visibility across
                business departments.

              </p>

              <div className="mt-7 space-y-4">

                {[
                  "Centralized business information",
                  "Integrated operational workflows",
                  "Management dashboards and reports",
                  "Configurable enterprise requirements",
                ].map((item) => (

                  <div
                    key={item}
                    className="flex items-center gap-3"
                  >

                    <CheckCircle2
                      size={20}
                      className="shrink-0 text-[#D97706]"
                    />

                    <span className="font-semibold">

                      {item}

                    </span>

                  </div>

                ))}

              </div>

              <a
                href="#cloud-features"
                className="mt-7 inline-flex items-center gap-2 font-bold text-[#D97706]"
              >

                Discover Cloud ERP

                <ArrowRight size={20} />

              </a>

            </div>

            <div className="rounded-3xl bg-[#EDF4FA] p-4 sm:p-8">

              <FinanceDashboard view={1} />

            </div>

          </div>

        </section>

        {/* ==================================
            INTERACTIVE FEATURE TABS
        ================================== */}

        <section
          id="cloud-features"
          className="scroll-mt-28 bg-[#F4F7FB] py-20"
        >

          <div className="mx-auto max-w-[1400px] px-6">

            <div className="mb-10 text-center">

              <h2 className="text-3xl font-extrabold sm:text-4xl">

                Connect Every Part of Your Business

              </h2>

            </div>

            <div className="grid gap-6 lg:grid-cols-[300px_1fr]">

              {/* FEATURE BUTTONS */}

              <div className="flex flex-col gap-3">

                {features.map((feature, index) => (

                  <button
                    key={feature.title}
                    type="button"
                    aria-pressed={activeTab === index}
                    onClick={() => setActiveTab(index)}
                    className={`flex items-center gap-4 rounded-xl border p-5 text-left font-bold transition-all duration-300 ${
                      activeTab === index
                        ? "border-[#17345A] bg-[#17345A] text-white shadow-lg"
                        : "border-slate-200 bg-white hover:border-[#D97706]"
                    }`}
                  >

                    <feature.icon
                      size={23}
                      className={
                        activeTab === index
                          ? "shrink-0 text-[#FFD447]"
                          : "shrink-0"
                      }
                    />

                    <span className="flex-1">

                      {feature.title}

                    </span>

                    <ChevronRight
                      size={18}
                      className="shrink-0"
                    />

                  </button>

                ))}

              </div>

              {/* FEATURE CONTENT */}

              <div className="grid items-center gap-8 rounded-2xl border border-slate-200 bg-white p-6 xl:grid-cols-2 xl:p-8">

                <div>

                  <h3 className="mb-7 text-2xl font-extrabold">

                    {features[activeTab].title}

                  </h3>

                  <div className="space-y-6">

                    {features[activeTab].items.map((item) => (

                      <div
                        key={item.title}
                        className="flex items-start gap-3"
                      >

                        <CheckCircle2
                          size={21}
                          className="mt-1 shrink-0 text-[#D97706]"
                        />

                        <div>

                          <h4 className="font-bold">

                            {item.title}

                          </h4>

                          <p className="mt-2 text-sm leading-6 text-slate-600">

                            {item.text}

                          </p>

                        </div>

                      </div>

                    ))}

                  </div>

                  <a
                    href="#cloud-demo"
                    className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#FFD447] px-6 py-3.5 font-bold transition hover:bg-amber-300"
                  >

                    Get Free Demo

                    <ArrowRight size={18} />

                  </a>

                </div>

                <FinanceDashboard view={activeTab} />

              </div>

            </div>

          </div>

        </section>

        {/* ==================================
            KEY ERP MODULES
        ================================== */}

        <section
          id="cloud-modules"
          className="scroll-mt-28 py-20 lg:py-24"
        >

          <div className="mx-auto max-w-[1400px] px-6">

            <div className="mx-auto mb-12 max-w-3xl text-center">

              <h2 className="text-3xl font-extrabold sm:text-4xl lg:text-5xl">

                Key Cloud ERP Modules

              </h2>

              <p className="mt-5 text-lg leading-relaxed text-slate-600">

                Explore integrated business solutions across
                your enterprise.

              </p>

            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

              {modules.map((module) => (

                <Link
                  key={module.title}
                  href={module.href}
                  className="group flex flex-col rounded-2xl border border-slate-200 bg-[#F4F8FC] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:bg-white hover:shadow-xl"
                >

                  <div className="mb-5 flex items-start justify-between gap-3">

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#17345A] text-white transition group-hover:bg-[#D97706]">

                      <module.icon
                        size={24}
                        strokeWidth={1.8}
                      />

                    </div>

                    <ArrowUpRight
                      size={19}
                      className="text-slate-400 transition group-hover:text-[#D97706]"
                    />

                  </div>

                  <h3 className="text-base font-bold">

                    {module.title}

                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">

                    {module.text}

                  </p>

                  <span className="mt-5 text-sm font-semibold text-[#D97706]">

                    Explore Module

                  </span>

                </Link>

              ))}

            </div>

          </div>

        </section>

        {/* ==================================
            INDUSTRY CAROUSEL
        ================================== */}

        <section className="bg-[#EDF4FA] py-20">

          <div className="mx-auto max-w-[1400px] px-6">

            <div className="mb-10 flex flex-wrap items-end justify-between gap-6">

              <div className="max-w-3xl">

                <h2 className="text-3xl font-extrabold sm:text-4xl">

                  Cloud ERP for Every Industry

                </h2>

                <p className="mt-4 text-lg leading-relaxed text-slate-600">

                  Explore industry-specific business needs and
                  connected operational solutions.

                </p>

              </div>

              <div className="flex gap-3">

                <button
                  type="button"
                  aria-label="Previous industries"
                  onClick={() => scrollIndustries(-1)}
                  className="rounded-full border border-[#17345A] bg-white p-3 transition hover:bg-[#17345A] hover:text-white"
                >

                  <ChevronLeft size={24} />

                </button>

                <button
                  type="button"
                  aria-label="Next industries"
                  onClick={() => scrollIndustries(1)}
                  className="rounded-full border border-[#17345A] bg-white p-3 transition hover:bg-[#17345A] hover:text-white"
                >

                  <ChevronRight size={24} />

                </button>

              </div>

            </div>

            <div
              ref={industryRef}
              className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-5"
            >

              {industries.map((industry) => (

                <Link
                  key={industry.title}
                  href={industry.href}
                  className="group flex min-w-[265px] max-w-[320px] flex-1 shrink-0 snap-start flex-col rounded-2xl border border-slate-200 bg-white p-7 transition hover:shadow-lg"
                >

                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#EDF4FA] text-[#17345A] transition group-hover:bg-[#17345A] group-hover:text-white">

                    <industry.icon size={25} />

                  </div>

                  <h3 className="text-xl font-bold">

                    {industry.title}

                  </h3>

                  <p className="mb-6 mt-4 flex-1 leading-7 text-slate-600">

                    {industry.text}

                  </p>

                  <span className="flex items-center gap-2 text-sm font-bold text-[#D97706]">

                    Explore Industry

                    <ArrowUpRight size={17} />

                  </span>

                </Link>

              ))}

            </div>

          </div>

        </section>

        {/* ==================================
            WHY CHOOSE BOOM ERP
        ================================== */}

        <section className="bg-[#17345A] py-20 text-white lg:py-24">

          <div className="mx-auto max-w-[1400px] px-6">

            <div className="mx-auto mb-12 max-w-3xl text-center">

              <h2 className="text-3xl font-extrabold sm:text-4xl lg:text-5xl">

                Why Choose

                <span className="block text-[#FFD447]">

                  Boom ERP Cloud ERP?

                </span>

              </h2>

            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

              {benefits.map((benefit) => (

                <article
                  key={benefit.title}
                  className="rounded-2xl border border-white/15 bg-white/5 p-7 transition hover:bg-white/10"
                >

                  <benefit.icon
                    size={30}
                    className="mb-5 text-[#FFD447]"
                  />

                  <h3 className="text-lg font-bold">

                    {benefit.title}

                  </h3>

                  <p className="mt-3 leading-7 text-blue-100">

                    {benefit.text}

                  </p>

                </article>

              ))}

            </div>

          </div>

        </section>

        {/* ==================================
            CUSTOMER STORIES
        ================================== */}

        <section className="py-12">

          <div className="mx-auto flex max-w-[1300px] flex-wrap items-center justify-between gap-6 px-6">

            <div className="flex items-start gap-4">

              <div className="rounded-xl bg-[#EDF4FA] p-4">

                <LayoutDashboard
                  size={28}
                  className="text-[#17345A]"
                />

              </div>

              <div>

                <h2 className="text-2xl font-extrabold">

                  Explore Business Use Cases

                </h2>

                <p className="mt-2 leading-7 text-slate-600">

                  Discover ERP applications across different
                  business environments.

                </p>

              </div>

            </div>

            <Link
              href="/customer-stories"
              className="inline-flex items-center gap-3 rounded-xl border border-[#17345A] px-6 py-3.5 font-bold transition hover:bg-[#17345A] hover:text-white"
            >

              Customer Stories

              <ArrowRight size={19} />

            </Link>

          </div>

        </section>

        {/* ==================================
            CONTACT US
        ================================== */}

        <section className="border-t border-slate-200 bg-[#F4F7FB] py-20">

          <div className="mx-auto grid max-w-[1350px] gap-10 px-6 lg:grid-cols-2">

            <div className="relative flex min-h-[380px] items-end overflow-hidden rounded-3xl bg-[#17345A] p-8 sm:p-10">

              <Image
  src="/images/cloud-erp-bg.png"
  alt="Enterprise corporate office"
  fill
  priority
  sizes="(max-width: 1024px) 100vw, 60vw"
  className="object-cover object-center brightness-125"
/>

              <div className="absolute inset-0 bg-gradient-to-t from-[#102741] via-[#102741]/65 to-transparent" />

              <div className="relative text-white">

                <Cloud
                  size={42}
                  className="mb-6 text-[#FFD447]"
                />

                <h2 className="text-3xl font-extrabold sm:text-4xl">

                  Build Your Connected Enterprise

                </h2>

                <p className="mt-5 max-w-lg text-lg leading-8 text-blue-100">

                  Discuss your business processes, implementation
                  requirements and ERP goals with the Boom ERP team.

                </p>

              </div>

            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">

              <h2 className="text-3xl font-extrabold">

                Contact Us

              </h2>

              <p className="mb-7 mt-3 leading-7 text-slate-600">

                Have questions about Boom ERP Cloud ERP?
                Prepare your requirements below.

              </p>

              <ERPEnquiryForm kind="contact" />

            </div>

          </div>

        </section>

        {/* ==================================
            FAQ SECTION
        ================================== */}

        <section className="bg-white py-20 lg:py-24">

          <div className="mx-auto max-w-[1100px] px-6">

            <div className="mb-12 text-center">

              <h2 className="text-3xl font-extrabold sm:text-4xl lg:text-5xl">

                Frequently Asked Questions

              </h2>

              <p className="mt-4 text-lg text-slate-600">

                Learn more about Boom ERP Cloud ERP.

              </p>

            </div>

            <div className="space-y-4">

              {faqs.map((faq, index) => (

                <div
                  key={faq.question}
                  className={`overflow-hidden rounded-xl border bg-white transition ${
                    openFaq === index
                      ? "border-[#17345A]"
                      : "border-slate-200"
                  }`}
                >

                  <button
                    type="button"
                    aria-expanded={openFaq === index}
                    aria-controls={`cloud-faq-${index}`}
                    onClick={() =>
                      setOpenFaq(
                        openFaq === index ? null : index
                      )
                    }
                    className={`flex w-full items-center justify-between gap-5 px-6 py-6 text-left font-bold sm:text-lg ${
                      openFaq === index
                        ? "text-[#D97706]"
                        : "text-[#17345A]"
                    }`}
                  >

                    <span>{faq.question}</span>

                    {openFaq === index ? (

                      <Minus
                        size={24}
                        className="shrink-0"
                      />

                    ) : (

                      <Plus
                        size={24}
                        className="shrink-0"
                      />

                    )}

                  </button>

                  <div
                    id={`cloud-faq-${index}`}
                    hidden={openFaq !== index}
                    className="border-t border-slate-200 bg-[#EDF4FA] px-6 py-6 leading-8 text-slate-600"
                  >

                    {faq.answer}

                  </div>

                </div>

              ))}

            </div>

          </div>

        </section>

        {/* ==================================
            FINAL CALL TO ACTION
        ================================== */}

        <section className="bg-white px-6 pb-16">

          <div className="mx-auto flex max-w-[1300px] flex-col items-start justify-between gap-6 rounded-3xl bg-[#102741] px-8 py-12 text-white lg:flex-row lg:items-center lg:px-14">

            <div>

              <h2 className="text-3xl font-extrabold sm:text-4xl">

                Transform Your Business With Cloud ERP

              </h2>

              <p className="mt-4 max-w-2xl leading-relaxed text-blue-100">

                Connect your business processes and discover
                a more integrated approach to enterprise management.

              </p>

            </div>

            <a
              href="#cloud-demo"
              className="inline-flex shrink-0 items-center gap-3 rounded-xl bg-[#FFD447] px-7 py-4 font-bold text-[#17345A] transition hover:bg-amber-300"
            >

              Request Free Demo

              <ArrowRight size={20} />

            </a>

          </div>

        </section>

      </main>

      <Footer />

    </>

  );

}