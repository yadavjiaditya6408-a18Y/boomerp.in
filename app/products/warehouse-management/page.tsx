"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "../../../components/Navbar";

import {
  ArrowRight,
  ArrowUpRight,
  Warehouse,
  Package,
  PackageCheck,
  PackagePlus,
  Truck,
  Barcode,
  ScanLine,
  Layers,
  MapPin,
  ClipboardList,
  BarChart3,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Factory,
  Store,
  HardHat,
  Building2,
  ShieldCheck,
  TrendingUp,
  Settings,
  RefreshCw,
  Boxes,
  ShoppingCart,
  Clock3,
  Plus,
  Minus,
  Copy,
} from "lucide-react";

/* ========================================
   WAREHOUSE FEATURES
======================================== */

const features = [
  {
    title: "Inbound Management",
    icon: PackagePlus,
    items: [
      {
        title: "Goods Receiving",
        text: "Receive goods against purchase orders and maintain accurate receiving records.",
      },
      {
        title: "Quality Inspection",
        text: "Record inspection results and organize accepted, rejected and quarantine stock.",
      },
      {
        title: "Putaway Management",
        text: "Allocate received inventory to appropriate warehouse locations and storage bins.",
      },
    ],
  },
  {
    title: "Inventory Management",
    icon: Boxes,
    items: [
      {
        title: "Real-Time Stock Visibility",
        text: "Monitor stock quantities, availability and location-wise inventory information.",
      },
      {
        title: "Batch & Serial Tracking",
        text: "Maintain batch numbers, serial numbers and expiry information for traceability.",
      },
      {
        title: "Stock Counting",
        text: "Organize cycle counting, physical inventory and stock reconciliation.",
      },
    ],
  },
  {
    title: "Outbound Management",
    icon: Truck,
    items: [
      {
        title: "Order Picking",
        text: "Organize inventory picking based on sales orders and warehouse locations.",
      },
      {
        title: "Packing Management",
        text: "Prepare picked products for packing, verification and dispatch.",
      },
      {
        title: "Shipment & Dispatch",
        text: "Coordinate shipment preparation, delivery documentation and dispatch records.",
      },
    ],
  },
];

/* ========================================
   WMS MODULES
======================================== */

const modules = [
  {
    title: "Warehouse Dashboard",
    icon: BarChart3,
    text: "Inventory KPIs and warehouse performance.",
  },
  {
    title: "Goods Receiving",
    icon: PackagePlus,
    text: "Purchase receipts and inbound inventory.",
  },
  {
    title: "Putaway Management",
    icon: MapPin,
    text: "Warehouse bin and location allocation.",
  },
  {
    title: "Inventory Management",
    icon: Boxes,
    text: "Stock availability and movement.",
  },
  {
    title: "Bin Management",
    icon: Layers,
    text: "Organized warehouse storage locations.",
  },
  {
    title: "Barcode & QR Scanning",
    icon: Barcode,
    text: "Product identification and tracking.",
  },
  {
    title: "Batch & Serial Tracking",
    icon: ScanLine,
    text: "Product traceability and identification.",
  },
  {
    title: "Order Picking",
    icon: ShoppingCart,
    text: "Warehouse picking operations.",
  },
  {
    title: "Packing Management",
    icon: PackageCheck,
    text: "Order packing and verification.",
  },
  {
    title: "Dispatch Management",
    icon: Truck,
    text: "Shipment preparation and delivery.",
  },
  {
    title: "Stock Transfer",
    icon: RefreshCw,
    text: "Inter-warehouse inventory movement.",
  },
  {
    title: "Cycle Counting",
    icon: ClipboardList,
    text: "Physical stock count and reconciliation.",
  },
  {
    title: "Quality Control",
    icon: ShieldCheck,
    text: "Inspection and inventory quality records.",
  },
  {
    title: "Returns Management",
    icon: Package,
    text: "Customer returns and rejected stock.",
  },
  {
    title: "Expiry Management",
    icon: Clock3,
    text: "Shelf-life and expiry-date monitoring.",
  },
  {
    title: "Warehouse Reports",
    icon: BarChart3,
    text: "Operational and inventory reporting.",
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
    text: "Manage raw materials, production inventory and finished goods.",
  },
  {
    title: "Distribution",
    icon: Truck,
    href: "/industries/wholesale-distribution",
    text: "Coordinate inventory across distribution centers and warehouses.",
  },
  {
    title: "Retail & E-commerce",
    icon: Store,
    href: "/industries/retail-ecommerce",
    text: "Manage product availability and order fulfillment.",
  },
  {
    title: "Construction",
    icon: HardHat,
    href: "/industries/construction",
    text: "Track construction materials and project inventory.",
  },
  {
    title: "Engineering",
    icon: Building2,
    href: "/industries/engineering-infrastructure",
    text: "Organize equipment, components and spare parts.",
  },
  {
    title: "Agriculture",
    icon: Layers,
    href: "/industries/agriculture",
    text: "Manage agricultural inventory and batch traceability.",
  },
];

/* ========================================
   BENEFITS
======================================== */

const benefits = [
  {
    title: "Improved Inventory Accuracy",
    icon: CheckCircle2,
    text: "Reduce discrepancies through structured inventory tracking.",
  },
  {
    title: "Efficient Warehouse Operations",
    icon: Settings,
    text: "Organize receiving, storage, picking and dispatch workflows.",
  },
  {
    title: "Better Space Utilization",
    icon: Warehouse,
    text: "Manage warehouse locations and improve storage organization.",
  },
  {
    title: "Faster Order Fulfillment",
    icon: Truck,
    text: "Coordinate picking, packing and delivery preparation.",
  },
  {
    title: "Inventory Traceability",
    icon: ScanLine,
    text: "Maintain product movement, batch and serial information.",
  },
  {
    title: "Data Driven Decisions",
    icon: TrendingUp,
    text: "Monitor warehouse activity and inventory performance.",
  },
];

/* ========================================
   FAQ
======================================== */

const faqs = [
  {
    question: "What is a Warehouse Management System?",
    answer:
      "A Warehouse Management System helps businesses manage inventory, receiving, storage locations, picking, packing and dispatch operations.",
  },
  {
    question: "What is the difference between ERP and WMS?",
    answer:
      "ERP connects business processes across departments, while WMS focuses on warehouse operations and detailed inventory movements.",
  },
  {
    question: "Can WMS manage multiple warehouses?",
    answer:
      "Warehouse management systems can organize inventory by warehouse, storage zone and bin. Request a Boom ERP demo to confirm available configurations.",
  },
  {
    question: "Can WMS support barcode and QR code scanning?",
    answer:
      "Barcode and QR identification can simplify receiving, picking and inventory counting. Available device integrations can be discussed during the demo.",
  },
  {
    question: "How can I request a Boom ERP WMS demonstration?",
    answer:
      "Complete the enquiry form and share your prepared request with the Boom ERP team to discuss your warehouse requirements.",
  },
];

/* ========================================
   WAREHOUSE DASHBOARD
======================================== */

function WMSDashboard({
  view = 0,
}: {
  view?: number;
}) {

  const chartData = [
    [65, 82, 56, 92, 76, 88],
    [78, 61, 92, 72, 85, 96],
    [45, 76, 68, 90, 82, 94],
  ];

  const metrics = [
    {
      title: "Total Products",
      value: "2,480",
      icon: Package,
      color: "bg-blue-100 text-blue-700",
    },
    {
      title: "Stock Available",
      value: "18,650",
      icon: Boxes,
      color: "bg-emerald-100 text-emerald-700",
    },
    {
      title: "Pending Orders",
      value: "124",
      icon: ShoppingCart,
      color: "bg-amber-100 text-amber-700",
    },
    {
      title: "Dispatched",
      value: "368",
      icon: Truck,
      color: "bg-violet-100 text-violet-700",
    },
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white text-[#17345A] shadow-2xl">

      {/* DASHBOARD HEADER */}

      <div className="flex items-center justify-between border-b border-slate-200 p-5">

        <div>
          <h3 className="text-xl font-extrabold">
            Boom <span className="text-[#D97706]">ERP</span>
          </h3>

          <p className="text-xs text-slate-500">
            Warehouse Management Dashboard
          </p>
        </div>

        <span className="rounded-full bg-slate-100 px-3 py-1 text-[10px] text-slate-600">
          Sample data
        </span>

      </div>

      <div className="p-4">

        {/* KPI CARDS */}

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">

          {metrics.map((metric) => (

            <div
              key={metric.title}
              className="rounded-xl border border-slate-200 p-3"
            >

              <div
                className={`mb-3 flex h-9 w-9 items-center justify-center rounded-lg ${metric.color}`}
              >
                <metric.icon size={17} />
              </div>

              <p className="text-[11px] text-slate-500">
                {metric.title}
              </p>

              <h4 className="mt-1 text-xl font-bold">
                {metric.value}
              </h4>

            </div>

          ))}

        </div>

        {/* INVENTORY CHARTS */}

        <div className="mt-4 grid gap-3 sm:grid-cols-[1.4fr_1fr]">

          <div className="rounded-xl border border-slate-200 p-4">

            <h4 className="text-xs font-bold">
              Warehouse Activity
            </h4>

            <div className="mt-6 flex h-36 items-end justify-around gap-2 border-b border-slate-200">

              {chartData[view].map((height, index) => (

                <div
                  key={index}
                  className="flex h-full flex-1 items-end justify-center gap-1"
                >

                  <div
                    className="w-3 rounded-t bg-[#17345A] transition-all duration-700 sm:w-5"
                    style={{ height: `${height}%` }}
                  />

                  <div
                    className="w-3 rounded-t bg-[#FFD447] transition-all duration-700 sm:w-5"
                    style={{ height: `${height * 0.65}%` }}
                  />

                </div>

              ))}

            </div>

            <div className="mt-3 flex justify-around text-[10px] text-slate-500">
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
                (day) => <span key={day}>{day}</span>
              )}
            </div>

            <div className="mt-4 flex gap-4 text-[11px]">

              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#17345A]" />
                Inbound
              </span>

              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#FFD447]" />
                Outbound
              </span>

            </div>

          </div>

          {/* STOCK UTILIZATION */}

          <div className="rounded-xl border border-slate-200 p-4">

            <h4 className="text-xs font-bold">
              Warehouse Utilization
            </h4>

            <div
              role="img"
              aria-label="Sample warehouse utilization: 76 percent"
              className="mx-auto mt-5 flex h-32 w-32 items-center justify-center rounded-full"
              style={{
                background:
                  "conic-gradient(#17345A 0% 76%, #E2E8F0 76% 100%)",
              }}
            >

              <div className="flex h-[78%] w-[78%] flex-col items-center justify-center rounded-full bg-white">

                <span className="text-2xl font-extrabold">
                  76%
                </span>

                <span className="text-[10px] text-slate-500">
                  Space Utilized
                </span>

              </div>

            </div>

            <div className="mt-5 flex justify-between text-xs">

              <span>Occupied</span>

              <span className="font-semibold">
                76%
              </span>

            </div>

          </div>

        </div>

        {/* RECENT WAREHOUSE TRANSACTIONS */}

        <div className="mt-4 rounded-xl border border-slate-200 p-4">

          <h4 className="mb-3 text-xs font-bold">
            Recent Warehouse Transactions
          </h4>

          {[
            ["GRN-10024", "Goods Receipt", "Completed"],
            ["PK-10018", "Order Picking", "In Progress"],
            ["DSP-10032", "Dispatch", "Completed"],
          ].map(([number, name, status]) => (

            <div
              key={number}
              className="grid grid-cols-3 gap-2 border-t border-slate-100 py-3 text-[10px] sm:text-xs"
            >

              <span className="font-semibold">
                {number}
              </span>

              <span>{name}</span>

              <span className="text-right text-emerald-700">
                {status}
              </span>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

/* ========================================
   DEMO FORM
======================================== */

function DemoForm() {

  const [request, setRequest] = useState("");
  const [status, setStatus] = useState("");

  const inputClass =
    "w-full rounded-xl border border-slate-300 bg-white px-4 py-3.5 text-sm text-[#17345A] outline-none transition focus:border-[#17345A] focus:ring-2 focus:ring-blue-100";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {

    event.preventDefault();

    const data = new FormData(event.currentTarget);

    setRequest(
      [
        "Boom ERP WMS - Demo Request",
        `Name: ${data.get("name")}`,
        `Email: ${data.get("email")}`,
        `Phone: ${data.get("phone")}`,
        `Company: ${data.get("company")}`,
        `Warehouses: ${data.get("warehouses")}`,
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
      setStatus("Please copy the request manually.");
    }

  }

  return (

    <form onSubmit={handleSubmit} className="space-y-4">

      <label className="block space-y-2">

        <span className="text-sm font-semibold">
          Full Name *
        </span>

        <input
          name="name"
          placeholder="Enter your name"
          required
          autoComplete="name"
          className={inputClass}
        />

      </label>

      <label className="block space-y-2">

        <span className="text-sm font-semibold">
          Business Email *
        </span>

        <input
          name="email"
          type="email"
          placeholder="Enter your email"
          required
          autoComplete="email"
          className={inputClass}
        />

      </label>

      <div className="grid gap-4 sm:grid-cols-2">

        <label className="space-y-2">

          <span className="text-sm font-semibold">
            Phone Number *
          </span>

          <input
            name="phone"
            type="tel"
            placeholder="+91"
            required
            autoComplete="tel"
            className={inputClass}
          />

        </label>

        <label className="space-y-2">

          <span className="text-sm font-semibold">
            Company Name *
          </span>

          <input
            name="company"
            placeholder="Company name"
            required
            autoComplete="organization"
            className={inputClass}
          />

        </label>

      </div>

      <label className="block space-y-2">

        <span className="text-sm font-semibold">
          Number of Warehouses *
        </span>

        <select
          name="warehouses"
          required
          defaultValue=""
          className={inputClass}
        >

          <option value="" disabled>
            Select warehouse count
          </option>

          <option>1</option>
          <option>2 - 5</option>
          <option>6 - 10</option>
          <option>11 - 25</option>
          <option>25+</option>

        </select>

      </label>

      <label className="block space-y-2">

        <span className="text-sm font-semibold">
          Your Requirements
        </span>

        <textarea
          name="message"
          rows={3}
          placeholder="Tell us about your warehouse operations..."
          className={inputClass}
        />

      </label>

      <button
        type="submit"
        className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#FFD447] px-6 py-4 font-bold text-[#17345A] transition hover:bg-amber-300"
      >
        Prepare Demo Request
        <ArrowRight size={19} />
      </button>

      {request && (

        <div className="space-y-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4">

          <p className="font-semibold text-emerald-800">
            Your enquiry is ready.
          </p>

          <p className="text-sm text-slate-600">
            No message has been sent yet. Copy and share your
            request with the Boom ERP team.
          </p>

          <textarea
            value={request}
            readOnly
            rows={7}
            aria-label="Prepared demo enquiry"
            className={inputClass}
          />

          <button
            type="button"
            onClick={copyRequest}
            className="inline-flex items-center gap-2 rounded-lg bg-[#17345A] px-4 py-2 text-white"
          >
            <Copy size={16} />
            Copy Request
          </button>

          <p role="status" className="text-sm text-emerald-800">
            {status}
          </p>

          <Link
            href="/contact"
            className="block font-semibold text-[#17345A] underline"
          >
            Contact Boom ERP
          </Link>

        </div>

      )}

    </form>
  );
}

/* ========================================
   MAIN WMS PAGE
======================================== */

export default function WarehouseManagementPage() {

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

      {/* TOP NAVIGATION MENU */}

      <Navbar />

      <main className="overflow-hidden bg-white text-[#17345A]">

        {/* ==================================
            FULL WIDTH WAREHOUSE HERO SECTION
        ================================== */}

        <section className="relative isolate w-full overflow-hidden bg-[#102741] py-14 text-white lg:py-20">

          {/* FULL WIDTH WAREHOUSE BACKGROUND */}

          <Image
            src="/images/wms-bg.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="pointer-events-none z-0 object-cover object-center"
          />

          {/* SINGLE LIGHT TRANSPARENT BLUE OVERLAY */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10"
            style={{
              background:
                "linear-gradient(90deg, rgba(16,39,65,0.65) 0%, rgba(16,39,65,0.40) 50%, rgba(16,39,65,0.18) 100%)",
            }}
          />

          {/* HERO CONTENT */}

          <div className="relative z-20 mx-auto grid max-w-[1400px] items-center gap-10 px-6 lg:grid-cols-2 lg:px-10">

            <div>

              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm">

                <Warehouse
                  size={18}
                  className="text-[#FFD447]"
                />

                Boom ERP WMS

              </div>

              <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl xl:text-6xl">

                Warehouse

                <span className="block text-[#FFD447]">
                  Management System
                </span>

              </h1>

              <p className="mt-6 max-w-xl text-lg leading-8 text-blue-100">

                Connect your inventory, warehouse operations,
                receiving, storage, picking and dispatch through
                one integrated management platform.

              </p>

              <div className="mt-7 flex flex-wrap gap-4">

                <a
                  href="#wms-demo"
                  className="inline-flex items-center gap-3 rounded-xl bg-[#FFD447] px-6 py-4 font-bold text-[#17345A] transition hover:bg-amber-300"
                >
                  Request Free Demo
                  <ArrowRight size={20} />
                </a>

                <a
                  href="#wms-modules"
                  className="inline-flex items-center rounded-xl border border-white/30 px-6 py-4 font-semibold transition hover:bg-white/10"
                >
                  Explore Modules
                </a>

              </div>

              <div className="mt-8 flex flex-wrap gap-5 text-sm text-blue-100">

                {["Inventory", "Barcode Tracking", "Order Fulfillment"].map(
                  (item) => (

                    <span
                      key={item}
                      className="flex items-center gap-2"
                    >

                      <CheckCircle2
                        size={17}
                        className="text-[#FFD447]"
                      />

                      {item}

                    </span>

                  )
                )}

              </div>

            </div>

            {/* WAREHOUSE DASHBOARD */}

            <WMSDashboard />

          </div>

        </section>

        {/* ==================================
            WAREHOUSE PROCESS FLOW
        ================================== */}

        <section className="border-b border-slate-200 bg-[#EDF4FA] py-8">

          <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-4 px-6 md:grid-cols-3 xl:grid-cols-6">

            {[
              { title: "Receive", icon: PackagePlus },
              { title: "Inspect", icon: ShieldCheck },
              { title: "Putaway", icon: MapPin },
              { title: "Pick", icon: ScanLine },
              { title: "Pack", icon: PackageCheck },
              { title: "Dispatch", icon: Truck },
            ].map((step) => (

              <div
                key={step.title}
                className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm"
              >

                <step.icon
                  size={25}
                  className="shrink-0 text-[#D97706]"
                />

                <span className="font-bold">
                  {step.title}
                </span>

              </div>

            ))}

          </div>
        </section>

        {/* ==================================
            WMS INTRODUCTION
        ================================== */}

        <section className="py-20">

          <div className="mx-auto grid max-w-[1400px] items-center gap-14 px-6 lg:grid-cols-2">

            <div>

              <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">

                Smarter Warehouses.

                <span className="block text-[#D97706]">
                  Connected Inventory.
                </span>

              </h2>

              <p className="mt-6 text-lg leading-8 text-slate-600">

                Boom ERP WMS is designed around the complete
                warehouse lifecycle, from receiving goods to
                fulfilling customer orders.

              </p>

              <p className="mt-5 text-lg leading-8 text-slate-600">

                Organize inventory across warehouse locations,
                maintain stock movement records and improve
                visibility into warehouse operations.

              </p>

              <a
                href="#wms-demo"
                className="mt-7 inline-flex items-center gap-2 font-bold text-[#D97706]"
              >
                Discover Boom ERP WMS
                <ArrowRight size={20} />
              </a>

            </div>

            <div className="rounded-3xl bg-[#EDF4FA] p-5 sm:p-8">

              <WMSDashboard view={1} />

            </div>

          </div>

        </section>

        {/* ==================================
            INTERACTIVE WMS FEATURES
        ================================== */}

        <section className="bg-[#F4F7FB] py-20">

          <div className="mx-auto max-w-[1400px] px-6">

            <h2 className="mb-10 text-center text-3xl font-extrabold sm:text-4xl">

              Complete Warehouse Operations

            </h2>

            <div className="mb-8 grid gap-4 md:grid-cols-3">

              {features.map((feature, index) => (

                <button
                  type="button"
                  key={feature.title}
                  aria-pressed={activeTab === index}
                  onClick={() => setActiveTab(index)}
                  className={`flex items-center justify-center gap-3 rounded-xl border px-5 py-5 font-bold transition-all ${
                    activeTab === index
                      ? "border-[#17345A] bg-[#17345A] text-white shadow-lg"
                      : "border-slate-200 bg-white hover:border-[#D97706]"
                  }`}
                >

                  <feature.icon size={22} />

                  {feature.title}

                </button>

              ))}

            </div>

            <div className="grid items-center gap-10 rounded-2xl border border-slate-200 bg-white p-6 lg:grid-cols-2 lg:p-10">

              <div className="space-y-7">

                {features[activeTab].items.map((item) => (

                  <div
                    key={item.title}
                    className="flex items-start gap-4"
                  >

                    <CheckCircle2
                      size={23}
                      className="mt-1 shrink-0 text-[#D97706]"
                    />

                    <div>

                      <h3 className="text-xl font-bold">
                        {item.title}
                      </h3>

                      <p className="mt-3 leading-7 text-slate-600">
                        {item.text}
                      </p>

                    </div>

                  </div>

                ))}

                <a
                  href="#wms-demo"
                  className="inline-flex items-center gap-3 rounded-xl bg-[#FFD447] px-6 py-4 font-bold"
                >
                  Get Free Demo
                  <ArrowRight size={19} />
                </a>

              </div>

              <WMSDashboard view={activeTab} />

            </div>

          </div>

        </section>

        {/* ==================================
            WMS MODULES
        ================================== */}

        <section
          id="wms-modules"
          className="scroll-mt-28 py-20"
        >

          <div className="mx-auto max-w-[1400px] px-6">

            <div className="mb-12 text-center">

              <h2 className="text-3xl font-extrabold sm:text-4xl lg:text-5xl">

                Warehouse Management Modules

              </h2>

              <p className="mt-5 text-lg text-slate-600">

                Explore the capabilities across warehouse and
                inventory operations.

              </p>

            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

              {modules.map((module) => (

                <article
                  key={module.title}
                  className="group rounded-2xl border border-slate-200 bg-[#F4F8FC] p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl"
                >

                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#17345A] text-white transition group-hover:bg-[#D97706]">

                    <module.icon size={24} />

                  </div>

                  <h3 className="font-bold">
                    {module.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {module.text}
                  </p>

                </article>

              ))}

            </div>

          </div>

        </section>

        {/* ==================================
            INDUSTRY SOLUTIONS
        ================================== */}

        <section className="bg-[#EDF4FA] py-20">

          <div className="mx-auto max-w-[1400px] px-6">

            <div className="mb-10 flex flex-wrap items-center justify-between gap-6">

              <div>

                <h2 className="text-3xl font-extrabold sm:text-4xl">

                  Warehouse Solutions for Every Industry

                </h2>

                <p className="mt-4 text-lg text-slate-600">

                  Explore warehouse management across different
                  business environments.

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
              className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4"
            >

              {industries.map((industry) => (

                <Link
                  key={industry.title}
                  href={industry.href}
                  className="group flex min-w-[265px] max-w-[320px] flex-1 shrink-0 snap-start flex-col rounded-2xl border border-slate-200 bg-white p-7 transition hover:shadow-lg"
                >

                  <industry.icon
                    size={32}
                    className="mb-6 text-[#D97706]"
                  />

                  <h3 className="text-xl font-bold">
                    {industry.title}
                  </h3>

                  <p className="mb-6 mt-4 flex-1 leading-7 text-slate-600">
                    {industry.text}
                  </p>

                  <span className="flex items-center gap-2 text-sm font-semibold text-[#D97706]">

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

        <section className="bg-[#17345A] py-20 text-white">

          <div className="mx-auto max-w-[1400px] px-6">

            <div className="mb-12 text-center">

              <h2 className="text-3xl font-extrabold sm:text-5xl">

                Why Choose

                <span className="block text-[#FFD447]">
                  Boom ERP WMS?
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

                  <p className="mt-4 leading-7 text-blue-100">
                    {benefit.text}
                  </p>

                </article>

              ))}

            </div>

          </div>

        </section>

        {/* ==================================
            DEMO AND CONTACT SECTION
        ================================== */}

        <section
          id="wms-demo"
          className="scroll-mt-28 py-20"
        >

          <div className="mx-auto grid max-w-[1300px] gap-10 px-6 lg:grid-cols-2">

            <div className="relative flex min-h-[350px] items-end overflow-hidden rounded-3xl bg-[#17345A] p-8">

              <Image
                src="/images/hero.png"
                alt="Warehouse business operations"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#102741] via-[#102741]/60 to-transparent" />

              <div className="relative text-white">

                <Warehouse
                  size={42}
                  className="mb-6 text-[#FFD447]"
                />

                <h2 className="text-4xl font-extrabold">

                  Transform Your Warehouse Operations

                </h2>

                <p className="mt-5 text-lg leading-8 text-blue-100">

                  Discuss your inventory, warehouse and order
                  fulfillment requirements with Boom ERP.

                </p>

              </div>

            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#F4F8FC] p-7 shadow-sm sm:p-10">

              <h2 className="mb-6 text-3xl font-extrabold">

                Request Your Free Demo

              </h2>

              <DemoForm />

            </div>

          </div>

        </section>

        {/* ==================================
            FAQ SECTION
        ================================== */}

        <section className="bg-[#F4F7FB] py-20">

          <div className="mx-auto max-w-[1100px] px-6">

            <div className="mb-10 text-center">

              <h2 className="text-3xl font-extrabold sm:text-4xl">

                Frequently Asked Questions

              </h2>

              <p className="mt-4 text-lg text-slate-600">

                Learn more about warehouse management.

              </p>

            </div>

            <div className="space-y-4">

              {faqs.map((faq, index) => (

                <div
                  key={faq.question}
                  className="overflow-hidden rounded-xl border border-slate-200 bg-white"
                >

                  <button
                    type="button"
                    aria-expanded={openFaq === index}
                    aria-controls={`wms-faq-${index}`}
                    onClick={() =>
                      setOpenFaq(openFaq === index ? null : index)
                    }
                    className={`flex w-full items-center justify-between gap-5 p-6 text-left font-bold sm:text-lg ${
                      openFaq === index
                        ? "text-[#D97706]"
                        : "text-[#17345A]"
                    }`}
                  >

                    {faq.question}

                    {openFaq === index ? (
                      <Minus size={23} className="shrink-0" />
                    ) : (
                      <Plus size={23} className="shrink-0" />
                    )}

                  </button>

                  <div
                    id={`wms-faq-${index}`}
                    hidden={openFaq !== index}
                    className="border-t border-slate-200 bg-blue-50/50 p-6 leading-8 text-slate-600"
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

        <section className="bg-[#102741] px-6 py-16 text-center text-white">

          <h2 className="text-3xl font-extrabold sm:text-4xl">

            Take Control of Your Warehouse

          </h2>

          <p className="mt-4 text-lg text-blue-100">

            Discover a connected approach to warehouse management.

          </p>

          <a
            href="#wms-demo"
            className="mt-7 inline-flex items-center gap-3 rounded-xl bg-[#FFD447] px-7 py-4 font-bold text-[#17345A] transition hover:bg-amber-300"
          >

            Request Free Demo

            <ArrowRight size={20} />

          </a>

        </section>

      </main>

    </>
  );
}