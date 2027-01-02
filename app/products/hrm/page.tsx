"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "../../../components/Navbar";

import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Building2,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  ClipboardList,
  FileText,
  GraduationCap,
  LayoutDashboard,
  ShieldCheck,
  Store,
  Truck,
  Factory,
  HardHat,
  Users,
  Wallet,
  UserRound,
  CircleDollarSign,
  TrendingUp,
  Target,
  Smartphone,
  Plus,
  Minus,
  Copy,
  Briefcase,
  Settings,
} from "lucide-react";

/* ========================================
   HRM FEATURE DATA
======================================== */

const features = [
  {
    title: "Workforce Management",
    icon: Users,
    description:
      "Organize your workforce and simplify everyday HR operations.",
    items: [
      {
        title: "Centralized Employee Records",
        text: "Maintain employee information, documents, job details and organizational structures in one place.",
      },
      {
        title: "Attendance & Leave",
        text: "Manage attendance, leave balances, holiday calendars and approval workflows.",
      },
      {
        title: "Shift & Workforce Planning",
        text: "Organize shift schedules and monitor employee availability across departments.",
      },
    ],
  },
  {
    title: "Employee Empowerment",
    icon: UserRound,
    description:
      "Give employees convenient access to their HR information.",
    items: [
      {
        title: "Employee Self Service",
        text: "Enable employees to access personal information and submit HR requests.",
      },
      {
        title: "Learning & Development",
        text: "Track training requirements, employee skills and professional development.",
      },
      {
        title: "Performance Management",
        text: "Manage employee objectives, evaluations and performance reviews.",
      },
    ],
  },
  {
    title: "Data Driven Insights",
    icon: BarChart3,
    description:
      "Make informed decisions with centralized workforce information.",
    items: [
      {
        title: "HR Analytics",
        text: "Monitor headcount, workforce distribution and employee trends.",
      },
      {
        title: "Payroll Reporting",
        text: "Review salary information, allowances, deductions and payroll summaries.",
      },
      {
        title: "Management Reports",
        text: "Access consolidated reports for attendance, employee costs and HR operations.",
      },
    ],
  },
];

/* ========================================
   HRM MODULES
======================================== */

const modules = [
  {
    title: "HR Dashboards",
    icon: LayoutDashboard,
    text: "Workforce KPIs and management insights.",
  },
  {
    title: "Employee Management",
    icon: Users,
    text: "Centralized employee information.",
  },
  {
    title: "Leave Management",
    icon: CalendarDays,
    text: "Leave requests, balances and approvals.",
  },
  {
    title: "Payroll Management",
    icon: Wallet,
    text: "Salary processing and payroll records.",
  },
  {
    title: "Attendance Management",
    icon: Clock3,
    text: "Working hours and attendance tracking.",
  },
  {
    title: "Employee Self Service",
    icon: Smartphone,
    text: "Employee access to HR information.",
  },
  {
    title: "Loans & Advances",
    icon: CircleDollarSign,
    text: "Employee loans and repayment records.",
  },
  {
    title: "Performance Management",
    icon: Target,
    text: "Objectives, reviews and evaluations.",
  },
  {
    title: "Training Management",
    icon: GraduationCap,
    text: "Skills and employee development.",
  },
  {
    title: "Employee Profiles",
    icon: UserRound,
    text: "Personal and employment details.",
  },
  {
    title: "Recruitment",
    icon: Briefcase,
    text: "Candidate and recruitment tracking.",
  },
  {
    title: "Shift Management",
    icon: ClipboardList,
    text: "Shift allocation and scheduling.",
  },
  {
    title: "Expense Management",
    icon: FileText,
    text: "Employee expenses and reimbursements.",
  },
  {
    title: "Organization Structure",
    icon: Building2,
    text: "Departments and reporting structures.",
  },
  {
    title: "HR Reports",
    icon: BarChart3,
    text: "Employee and workforce reporting.",
  },
  {
    title: "HR Administration",
    icon: Settings,
    text: "HR configurations and policies.",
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
    text: "Coordinate production teams, factory shifts, attendance and workforce costs.",
  },
  {
    title: "Distribution",
    icon: Truck,
    href: "/industries/wholesale-distribution",
    text: "Manage distributed teams, warehouse employees and operational schedules.",
  },
  {
    title: "Retail & E-commerce",
    icon: Store,
    href: "/industries/retail-ecommerce",
    text: "Organize store employees, working hours and multi-location operations.",
  },
  {
    title: "Construction",
    icon: HardHat,
    href: "/industries/construction",
    text: "Track site employees, project teams and workforce deployment.",
  },
  {
    title: "Engineering",
    icon: Building2,
    href: "/industries/engineering-infrastructure",
    text: "Manage technical employees, assignments and project-based teams.",
  },
  {
    title: "Agriculture",
    icon: Users,
    href: "/industries/agriculture",
    text: "Coordinate seasonal workers, field teams and workforce availability.",
  },
  {
    title: "Public Sector & NGOs",
    icon: Briefcase,
    href: "/industries/public-sector-ngos",
    text: "Maintain employee records and coordinate departmental HR activities.",
  },
];

/* ========================================
   HRM BENEFITS
======================================== */

const benefits = [
  {
    title: "Automated HR Operations",
    icon: Settings,
    text: "Reduce repetitive administrative activities through structured HR workflows.",
  },
  {
    title: "Improved Productivity",
    icon: TrendingUp,
    text: "Spend less time on manual records and more time developing your workforce.",
  },
  {
    title: "Better Workforce Visibility",
    icon: BarChart3,
    text: "Understand workforce information through dashboards and consolidated reports.",
  },
  {
    title: "Employee Experience",
    icon: Smartphone,
    text: "Simplify employee access to HR information and everyday requests.",
  },
  {
    title: "Controlled Access",
    icon: ShieldCheck,
    text: "Support structured access to sensitive employee information.",
  },
  {
    title: "Scalable HR Processes",
    icon: Building2,
    text: "Organize HR operations as your business, locations and teams expand.",
  },
];

/* ========================================
   FAQ
======================================== */

const faqs = [
  {
    question: "What is a Human Resource Management System?",
    answer:
      "An HRMS is a centralized software platform for managing employee information, attendance, leave, payroll, recruitment, performance and other human resource activities.",
  },
  {
    question: "What does Boom ERP HRM offer?",
    answer:
      "The HRM solution is designed to bring workforce administration, employee information, reporting and HR workflows together within an integrated business platform. Request a demo to confirm available modules.",
  },
  {
    question: "Can HRM support multiple departments and locations?",
    answer:
      "HRM can be configured around organizational structures such as departments, locations and reporting relationships. Discuss your requirements during the product demonstration.",
  },
  {
    question: "What is Employee Self Service?",
    answer:
      "Employee Self Service allows employees to access their HR information and perform activities such as submitting leave requests and viewing employment records, depending on the configured features.",
  },
  {
    question: "Can I request a Boom ERP HRM demonstration?",
    answer:
      "Yes. Prepare your company and employee requirements using the demo enquiry form and share them with the Boom ERP team.",
  },
];

/* ========================================
   HRM DASHBOARD PREVIEW
======================================== */

function HRDashboard({ view = 0 }: { view?: number }) {
  const chartData = [
    [62, 80, 71, 91, 76, 95],
    [44, 72, 61, 85, 76, 92],
    [55, 68, 81, 74, 87, 96],
  ];

  const labels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const metrics = [
    {
      title: "Employees",
      value: "248",
      icon: Users,
      color: "bg-blue-100 text-blue-700",
    },
    {
      title: "Present Today",
      value: "232",
      icon: CheckCircle2,
      color: "bg-emerald-100 text-emerald-700",
    },
    {
      title: "On Leave",
      value: "12",
      icon: CalendarDays,
      color: "bg-amber-100 text-amber-700",
    },
    {
      title: "Open Requests",
      value: "08",
      icon: ClipboardList,
      color: "bg-violet-100 text-violet-700",
    },
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-2xl transition duration-500">

      {/* Dashboard Header */}

      <div className="flex items-center justify-between border-b border-slate-200 px-4 py-4 sm:px-6">
        <div>
          <div className="text-lg font-extrabold text-[#17345A]">
            Boom <span className="text-[#D97706]">ERP</span>
          </div>

          <p className="text-xs text-slate-500">
            People & Workforce Dashboard
          </p>
        </div>

        <span className="rounded-full bg-slate-100 px-3 py-1 text-[10px] font-medium text-slate-600">
          Sample data
        </span>
      </div>

      <div className="p-3 sm:p-5">

        {/* KPI Cards */}

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {metrics.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 p-3"
            >
              <div
                className={`mb-2 flex h-8 w-8 items-center justify-center rounded-lg ${item.color}`}
              >
                <item.icon size={16} />
              </div>

              <p className="text-[10px] text-slate-500">
                {item.title}
              </p>

              <h3 className="mt-1 text-xl font-bold text-[#17345A]">
                {item.value}
              </h3>
            </div>
          ))}
        </div>

        {/* Charts */}

        <div className="mt-4 grid gap-3 sm:grid-cols-[1.4fr_1fr]">

          <div className="rounded-xl border border-slate-200 p-4">

            <h3 className="text-xs font-bold">
              Weekly Workforce Activity
            </h3>

            <div className="mt-5 flex h-36 items-end justify-around gap-2 border-b border-slate-200">

              {chartData[view].map((height, index) => (
                <div
                  key={index}
                  className="flex h-full w-full items-end justify-center gap-1"
                  aria-label={`${labels[index]}: ${height}%`}
                >
                  <div
                    className="w-3 rounded-t bg-[#17345A] transition-all duration-700 sm:w-5"
                    style={{ height: `${height}%` }}
                  />

                  <div
                    className="w-3 rounded-t bg-[#F5B544] transition-all duration-700 sm:w-5"
                    style={{ height: `${height * 0.7}%` }}
                  />
                </div>
              ))}
            </div>

            <div className="mt-2 flex justify-around text-[10px] text-slate-500">
              {labels.map((label) => (
                <span key={label}>{label}</span>
              ))}
            </div>

            <div className="mt-4 flex gap-4 text-[10px]">

              <span className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-[#17345A]" />
                Attendance
              </span>

              <span className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-[#F5B544]" />
                Activity
              </span>
            </div>
          </div>

          {/* Donut Chart */}

          <div className="rounded-xl border border-slate-200 p-4">

            <h3 className="text-xs font-bold">
              Workforce Distribution
            </h3>

            <div
              className="relative mx-auto mt-5 flex h-28 w-28 items-center justify-center rounded-full sm:h-32 sm:w-32"
              style={{
                background:
                  "conic-gradient(#17345A 0% 48%, #3B82F6 48% 76%, #F5B544 76% 90%, #CBD5E1 90% 100%)",
              }}
              role="img"
              aria-label="Sample department distribution"
            >
              <div className="flex h-[72%] w-[72%] flex-col items-center justify-center rounded-full bg-white">

                <span className="text-xl font-bold text-[#17345A]">
                  248
                </span>

                <span className="text-[9px] text-slate-500">
                  Employees
                </span>

              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2 text-[10px]">
              {["Operations", "Sales", "Finance", "Admin"].map(
                (department) => (
                  <span key={department}>{department}</span>
                )
              )}
            </div>
          </div>
        </div>

        {/* Recent Requests */}

        <div className="mt-4 rounded-xl border border-slate-200 p-4">

          <h3 className="mb-3 text-xs font-bold">
            Recent HR Requests
          </h3>

          {[
            ["Annual Leave", "Approved"],
            ["Shift Change", "Pending"],
            ["Expense Claim", "In Review"],
          ].map(([name, status]) => (
            <div
              key={name}
              className="flex items-center justify-between border-t border-slate-100 py-2 text-xs"
            >
              <span>{name}</span>

              <span className="rounded-full bg-slate-100 px-2 py-1 text-[10px]">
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
   DEMO AND CONTACT FORM
======================================== */

function EnquiryForm({
  kind = "demo",
}: {
  kind?: "demo" | "contact";
}) {
  const [request, setRequest] = useState("");
  const [copyStatus, setCopyStatus] = useState("");

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-[#17345A] outline-none transition placeholder:text-slate-400 focus:border-[#17345A] focus:ring-2 focus:ring-blue-100";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);

    const message = [
      `Boom ERP HRM - ${kind === "demo" ? "Demo Request" : "Contact Enquiry"}`,
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Phone: ${data.get("countryCode")} ${data.get("phone")}`,
      `Company: ${data.get("company")}`,
      `Number of users: ${data.get("users")}`,
      `Message: ${data.get("message") || "-"}`,
    ].join("\n");

    setRequest(message);
    setCopyStatus("");
  }

  async function copyRequest() {
    try {
      await navigator.clipboard.writeText(request);
      setCopyStatus("Request copied successfully.");
    } catch {
      setCopyStatus("Please select and copy the request manually.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">

      <div className="grid gap-4 sm:grid-cols-2">

        <label className="space-y-2">

          <span className="text-sm font-medium text-[#17345A]">
            Full Name *
          </span>

          <input
            name="name"
            autoComplete="name"
            required
            placeholder="Enter your name"
            className={inputClass}
          />

        </label>

        <label className="space-y-2">

          <span className="text-sm font-medium text-[#17345A]">
            Business Email *
          </span>

          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="name@company.com"
            className={inputClass}
          />

        </label>

        <div className="space-y-2">

          <label
            htmlFor={`hrm-phone-${kind}`}
            className="text-sm font-medium text-[#17345A]"
          >
            Phone Number *
          </label>

          <div className="flex gap-2">

            <select
              name="countryCode"
              aria-label="Country calling code"
              defaultValue="+91"
              className="w-24 rounded-lg border border-slate-300 bg-white px-2 text-sm text-[#17345A]"
            >
              <option value="+91">IN +91</option>
              <option value="+224">GN +224</option>
              <option value="+971">AE +971</option>
              <option value="+44">UK +44</option>
              <option value="+1">US +1</option>
              <option value="+94">LK +94</option>
            </select>

            <input
              id={`hrm-phone-${kind}`}
              name="phone"
              type="tel"
              autoComplete="tel-national"
              required
              placeholder="Phone number"
              className={inputClass}
            />

          </div>
        </div>

        <label className="space-y-2">

          <span className="text-sm font-medium text-[#17345A]">
            Company Name *
          </span>

          <input
            name="company"
            autoComplete="organization"
            required
            placeholder="Company name"
            className={inputClass}
          />

        </label>
      </div>

      <label className="block space-y-2">

        <span className="text-sm font-medium text-[#17345A]">
          Number of Users *
        </span>

        <select
          name="users"
          required
          defaultValue=""
          className={inputClass}
        >
          <option value="" disabled>
            Select number of users
          </option>

          <option>1 - 10</option>
          <option>11 - 50</option>
          <option>51 - 100</option>
          <option>101 - 250</option>
          <option>251 - 500</option>
          <option>500+</option>
        </select>
      </label>

      <label className="block space-y-2">

        <span className="text-sm font-medium text-[#17345A]">
          Your Requirements
        </span>

        <textarea
          name="message"
          rows={3}
          placeholder="Tell us about your HRM requirements..."
          className={inputClass}
        />
      </label>

      <button
        type="submit"
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#FFD447] px-6 py-4 font-bold text-[#17345A] transition hover:bg-[#F5BC2E]"
      >
        {kind === "demo"
          ? "Prepare Demo Request"
          : "Prepare Enquiry"}

        <ArrowRight size={18} />
      </button>

      {request && (
        <div className="space-y-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4">

          <p className="flex items-center gap-2 text-sm font-semibold text-emerald-800">
            <CheckCircle2 size={18} />
            Your request is ready.
          </p>

          <p className="text-xs text-slate-600">
            No message has been sent yet. Copy your details and
            share them with the Boom ERP team.
          </p>

          <textarea
            readOnly
            value={request}
            rows={7}
            aria-label="Prepared enquiry"
            className={inputClass}
          />

          <div className="flex flex-wrap gap-3">

            <button
              type="button"
              onClick={copyRequest}
              className="flex items-center gap-2 rounded-lg bg-[#17345A] px-4 py-2 text-sm text-white"
            >
              <Copy size={15} />
              Copy Request
            </button>

            <Link
              href="/contact"
              className="rounded-lg border border-[#17345A] px-4 py-2 text-sm text-[#17345A]"
            >
              Contact Us
            </Link>

          </div>

          <p role="status" className="text-xs text-emerald-800">
            {copyStatus}
          </p>

        </div>
      )}
    </form>
  );
}

/* ========================================
   MAIN HRM PAGE
======================================== */

export default function HRMPage() {
  const [activeTab, setActiveTab] = useState(0);

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const industryRef = useRef<HTMLDivElement>(null);

  const currentFeature = features[activeTab];

  function scrollIndustries(direction: number) {
    industryRef.current?.scrollBy({
      left: direction * 320,
      behavior: "smooth",
    });
  }

  return (
    <>

      {/* MAIN WEBSITE NAVIGATION */}

      <Navbar />

      <main className="overflow-hidden bg-white text-[#17345A]">

        {/* ==================================
            FULL WIDTH HERO SECTION
        ================================== */}

        <section className="relative isolate w-full overflow-hidden bg-[#102741] py-16 text-white lg:py-24">

          {/* FULL WIDTH BACKGROUND PHOTO */}

<Image
  src="/images/hrm-bg.png"
  alt=""
  fill
  priority
  sizes="100vw"
  className="pointer-events-none z-0 object-cover object-center"
/>

{/* DARK BLUE TRANSPARENT OVERLAY */}

<div
  aria-hidden="true"
  className="pointer-events-none absolute inset-0 z-10"
  style={{
    background:
      "linear-gradient(90deg, rgba(16,39,65,0.68) 0%, rgba(16,39,65,0.46) 52%, rgba(16,39,65,0.22) 100%)",
  }}
/>

          <Image
            src="/images/small-business-bg.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="pointer-events-none z-0 object-cover object-center"
          />

          {/* DARK BLUE BACKGROUND OVERLAY */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10"
            style={{
              background:
                "linear-gradient(90deg, rgba(16,39,65,0.82) 0%, rgba(16,39,65,0.58) 55%, rgba(23,52,90,0.38) 100%)",
            }}
          />

          {/* HERO CONTENT */}

          <div className="relative z-20 mx-auto grid max-w-[1440px] items-center gap-12 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-12">

            <div>

              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm">

                <Users size={17} className="text-[#FFD447]" />

                Boom ERP HRM

              </div>

              <h1 className="text-4xl font-extrabold leading-[1.15] sm:text-5xl xl:text-6xl">

                Human Resource

                <span className="block text-[#FFD447]">
                  Management
                </span>

              </h1>

              <p className="mt-6 max-w-xl text-lg leading-relaxed text-blue-100/80">

                Bring your people, payroll, attendance and workforce
                operations together with an integrated approach to
                human resource management.

              </p>

              <div className="mt-8 flex flex-wrap gap-4">

                <a
                  href="#hrm-demo"
                  className="inline-flex items-center gap-3 rounded-lg bg-[#FFD447] px-7 py-4 font-bold text-[#17345A] transition hover:-translate-y-1 hover:bg-amber-300"
                >
                  Request Free Demo

                  <ArrowRight size={20} />
                </a>

                <a
                  href="#hrm-modules"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-7 py-4 font-semibold transition hover:bg-white/10"
                >
                  Explore Modules
                </a>

              </div>

              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-blue-100">

                {[
                  "Workforce Management",
                  "HR Analytics",
                  "Employee Self Service",
                ].map((item) => (
                  <span
                    key={item}
                    className="flex items-center gap-2"
                  >
                    <CheckCircle2
                      size={16}
                      className="text-[#FFD447]"
                    />

                    {item}
                  </span>
                ))}

              </div>

            </div>

            {/* HRM DASHBOARD */}

            <div className="relative rounded-3xl border border-white/15 bg-white/5 p-3 sm:p-6">

              <HRDashboard />

            </div>

          </div>
        </section>

        {/* ==================================
            REQUEST FREE DEMO
        ================================== */}

        <section
          id="hrm-demo"
          className="scroll-mt-28 bg-[#EDF4FA] py-14"
        >
          <div className="mx-auto grid max-w-[1300px] items-center gap-12 px-6 lg:grid-cols-[0.8fr_1.2fr]">

            <div>

              <h2 className="text-3xl font-extrabold sm:text-4xl">
                Experience Boom ERP HRM
              </h2>

              <p className="mt-5 text-lg leading-relaxed text-slate-600">

                Explore how a connected workforce management solution
                can support your business requirements.

              </p>

              <div className="mt-7 space-y-4">

                {[
                  "Explore HRM capabilities",
                  "Discuss your business requirements",
                  "Discover employee management workflows",
                  "Understand available product configurations",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3"
                  >

                    <CheckCircle2
                      size={20}
                      className="text-[#D97706]"
                    />

                    <span className="font-medium">{item}</span>

                  </div>
                ))}

              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-9">

              <h2 className="mb-6 text-2xl font-bold">
                Request Your Free Demo
              </h2>

              <EnquiryForm kind="demo" />

            </div>
          </div>
        </section>

        {/* ==================================
            HRM OVERVIEW
        ================================== */}

        <section className="py-20 lg:py-28">

          <div className="mx-auto grid max-w-[1400px] items-center gap-14 px-6 lg:grid-cols-2">

            <div className="rounded-3xl bg-[#EDF4FA] p-4 sm:p-8">

              <HRDashboard view={2} />

            </div>

            <div>

              <p className="mb-4 text-sm font-bold uppercase tracking-widest text-[#D97706]">
                Connected HR Management
              </p>

              <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
                A Smarter Approach to Managing Your People
              </h2>

              <p className="mt-6 text-lg leading-8 text-slate-600">

                Human resource management is more than maintaining
                employee records. It connects your people,
                organizational processes and business objectives.

              </p>

              <p className="mt-5 text-lg leading-8 text-slate-600">

                Boom ERP HRM brings together workforce information,
                operational workflows and management insights to
                support a more organized employee experience.

              </p>

              <a
                href="#hrm-features"
                className="mt-7 inline-flex items-center gap-3 font-bold text-[#D97706] hover:text-[#17345A]"
              >
                Discover HRM Features

                <ArrowRight size={20} />
              </a>

            </div>

          </div>
        </section>

        {/* ==================================
            INTERACTIVE FEATURE TABS
        ================================== */}

        <section
          id="hrm-features"
          className="scroll-mt-28 bg-[#F4F7FB] py-20"
        >
          <div className="mx-auto max-w-[1400px] px-6">

            <div className="mb-12 max-w-3xl">

              <h2 className="text-3xl font-extrabold sm:text-4xl">
                Manage Every Stage of the Employee Journey
              </h2>

            </div>

            <div className="grid gap-8 lg:grid-cols-[300px_1fr]">

              {/* Feature Navigation */}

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
                          ? "text-[#FFD447]"
                          : "text-[#17345A]"
                      }
                    />

                    <span className="flex-1">
                      {feature.title}
                    </span>

                    <ChevronRight size={18} />

                  </button>
                ))}

              </div>

              {/* Feature Content */}

              <div className="grid items-center gap-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm xl:grid-cols-2 xl:p-8">

                <div>

                  <h3 className="text-2xl font-bold">
                    {currentFeature.title}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-600">
                    {currentFeature.description}
                  </p>

                  <div className="mt-7 space-y-6">

                    {currentFeature.items.map((item) => (
                      <div
                        key={item.title}
                        className="flex items-start gap-3"
                      >

                        <CheckCircle2
                          size={20}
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
                    href="#hrm-demo"
                    className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#FFD447] px-5 py-3 font-bold transition hover:bg-amber-300"
                  >
                    Get Free Demo

                    <ArrowRight size={18} />
                  </a>

                </div>

                <HRDashboard view={activeTab} />

              </div>
            </div>
          </div>
        </section>

        {/* ==================================
            HRM MODULES
        ================================== */}

        <section
          id="hrm-modules"
          className="scroll-mt-28 py-20 lg:py-28"
        >
          <div className="mx-auto max-w-[1400px] px-6">

            <div className="mx-auto mb-12 max-w-3xl text-center">

              <h2 className="text-3xl font-extrabold sm:text-4xl lg:text-5xl">
                Human Resource Management Modules
              </h2>

              <p className="mt-5 text-lg leading-relaxed text-slate-600">
                Explore HR capabilities across the employee lifecycle.
              </p>

            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

              {modules.map((module) => (
                <article
                  key={module.title}
                  className="group rounded-2xl border border-slate-200 bg-[#F4F8FC] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:bg-white hover:shadow-xl"
                >

                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#17345A] text-white transition duration-300 group-hover:bg-[#D97706]">

                    <module.icon size={24} strokeWidth={1.8} />

                  </div>

                  <h3 className="text-base font-bold">
                    {module.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {module.text}
                  </p>

                </article>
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
                  HRM Solutions Across Industries
                </h2>

                <p className="mt-4 text-lg leading-relaxed text-slate-600">

                  Discover workforce management requirements across
                  different business environments.

                </p>

              </div>

              <div className="flex gap-3">

                <button
                  type="button"
                  aria-label="Previous industries"
                  onClick={() => scrollIndustries(-1)}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-[#17345A] bg-white transition hover:bg-[#17345A] hover:text-white"
                >
                  <ChevronLeft size={25} />
                </button>

                <button
                  type="button"
                  aria-label="Next industries"
                  onClick={() => scrollIndustries(1)}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-[#17345A] bg-white transition hover:bg-[#17345A] hover:text-white"
                >
                  <ChevronRight size={25} />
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
                  className="group flex min-w-[260px] max-w-[320px] flex-1 shrink-0 snap-start flex-col rounded-2xl border border-slate-200 bg-white p-7 transition hover:shadow-lg"
                >

                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#EDF4FA] text-[#17345A]">

                    <industry.icon size={26} />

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
                  Boom ERP HRM?
                </span>

              </h2>

              <p className="mt-5 text-lg leading-relaxed text-blue-100/80">

                Build a more connected, organized and productive
                workforce.

              </p>

            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

              {benefits.map((benefit) => (
                <div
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

                  <p className="mt-3 leading-7 text-blue-100/80">
                    {benefit.text}
                  </p>

                </div>
              ))}

            </div>
          </div>
        </section>

        {/* ==================================
            CONTACT US SECTION
        ================================== */}

        <section className="py-20 lg:py-28">

          <div className="mx-auto grid max-w-[1350px] gap-12 px-6 lg:grid-cols-2">

            <div className="relative flex min-h-[380px] items-end overflow-hidden rounded-3xl bg-[#17345A] p-8 sm:p-12">

              <Image
                src="/images/small-business-bg.png"
                alt="Professional corporate office"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#102741] via-[#102741]/65 to-transparent" />

              <div className="relative text-white">

                <Users
                  size={40}
                  className="mb-5 text-[#FFD447]"
                />

                <h2 className="text-3xl font-extrabold sm:text-4xl">
                  Connect With Our HRM Team
                </h2>

                <p className="mt-5 max-w-lg text-lg leading-relaxed text-blue-100">

                  Let us understand your workforce and HR management
                  requirements.

                </p>

              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 p-6 shadow-sm sm:p-9">

              <h2 className="text-3xl font-extrabold">
                Contact Us
              </h2>

              <p className="mb-7 mt-3 leading-relaxed text-slate-600">

                Have questions about Boom ERP HRM? Prepare your
                enquiry below.

              </p>

              <EnquiryForm kind="contact" />

            </div>

          </div>
        </section>

        {/* ==================================
            FAQ SECTION
        ================================== */}

        <section className="bg-[#F4F7FB] py-20">

          <div className="mx-auto max-w-[1100px] px-6">

            <div className="mb-12 text-center">

              <h2 className="text-3xl font-extrabold sm:text-4xl">
                Frequently Asked Questions
              </h2>

              <p className="mt-4 text-lg text-slate-600">
                Learn more about human resource management.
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
                    aria-controls={`hrm-faq-${index}`}
                    onClick={() =>
                      setOpenFaq(
                        openFaq === index ? null : index
                      )
                    }
                    className={`flex w-full items-center justify-between gap-5 px-6 py-6 text-left text-base font-bold sm:text-lg ${
                      openFaq === index
                        ? "text-[#D97706]"
                        : "text-[#17345A]"
                    }`}
                  >

                    <span>{faq.question}</span>

                    {openFaq === index ? (
                      <Minus size={22} className="shrink-0" />
                    ) : (
                      <Plus size={22} className="shrink-0" />
                    )}

                  </button>

                  <div
                    id={`hrm-faq-${index}`}
                    hidden={openFaq !== index}
                    className="border-t border-slate-200 bg-blue-50/50 px-6 py-6 leading-8 text-slate-600"
                  >

                    {faq.answer}

                  </div>
                </div>
              ))}

            </div>
          </div>
        </section>

        {/* ==================================
            FINAL CTA
        ================================== */}

        <section className="bg-white py-14">

          <div className="mx-auto flex max-w-[1300px] flex-col items-center justify-between gap-6 rounded-3xl bg-[#102741] px-8 py-12 text-white sm:mx-auto lg:flex-row lg:px-14">

            <div>

              <h2 className="text-2xl font-extrabold sm:text-3xl">
                Transform Your Workforce Management
              </h2>

              <p className="mt-3 text-blue-100">
                Explore how Boom ERP HRM can support your business.
              </p>

            </div>

            <a
              href="#hrm-demo"
              className="inline-flex shrink-0 items-center gap-3 rounded-lg bg-[#FFD447] px-7 py-4 font-bold text-[#17345A] transition hover:bg-amber-300"
            >

              Request Free Demo

              <ArrowRight size={19} />

            </a>

          </div>
        </section>

      </main>
    </>
  );
}