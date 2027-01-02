"use client";

import Image from "next/image";
import Link from "next/link";

import {
  useState,
  useRef,
  type FormEvent,
} from "react";

import {
  ArrowRight,
  TrendingUp,
  Target,
  Users,
  MapPin,
  Route,
  ClipboardList,
  FileText,
  BarChart3,
  CheckCircle2,
  ShoppingCart,
  CalendarCheck,
  Factory,
  HardHat,
  Building2,
  Wrench,
  Truck,
  Store,
  Briefcase,
  Cloud,
  Settings,
  ShieldCheck,
  Headphones,
  Zap,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
} from "lucide-react";

import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";

const container =
  "mx-auto w-full max-w-[1450px] px-6 lg:px-10";

const primaryButton =
  "inline-flex items-center justify-center gap-3 rounded-xl bg-[#FFD447] px-7 py-4 font-bold text-[#17345A] transition hover:bg-[#FFC52F]";

const inputClass =
  "w-full min-w-0 rounded-xl border border-slate-200 bg-white px-4 py-4 text-[#17345A] outline-none transition placeholder:text-slate-400 focus:border-[#17345A] focus:ring-2 focus:ring-blue-100";

// ============================================
// SAMPLE SALES DASHBOARD DATA
// ============================================

const territories = [
  {
    name: "West",
    sales: 18.2,
    target: 20,
    orders: 62,
    visits: 46,
    plannedVisits: 55,
    opportunities: 36,
    won: 12,
  },
  {
    name: "North",
    sales: 12.8,
    target: 15,
    orders: 44,
    visits: 32,
    plannedVisits: 40,
    opportunities: 28,
    won: 9,
  },
  {
    name: "South",
    sales: 11.4,
    target: 12,
    orders: 39,
    visits: 28,
    plannedVisits: 35,
    opportunities: 24,
    won: 8,
  },
  {
    name: "East",
    sales: 6.2,
    target: 8,
    orders: 20,
    visits: 18,
    plannedVisits: 25,
    opportunities: 18,
    won: 5,
  },
];

type DashboardView = "sales" | "visits" | "pipeline";

type NumericKey = keyof Omit<
  (typeof territories)[number],
  "name"
>;

const dashboardConfig: Record<
  DashboardView,
  {
    title: string;
    actual: NumericKey;
    target: NumericKey;
    actualLabel: string;
    targetLabel: string;
    rateLabel: string;
  }
> = {
  sales: {
    title: "Sales Performance by Territory",
    actual: "sales",
    target: "target",
    actualLabel: "Actual Sales",
    targetLabel: "Sales Target",
    rateLabel: "Achievement",
  },
  visits: {
    title: "Field Visit Performance",
    actual: "visits",
    target: "plannedVisits",
    actualLabel: "Completed Visits",
    targetLabel: "Planned Visits",
    rateLabel: "Visit Completion",
  },
  pipeline: {
    title: "Opportunity Performance",
    actual: "won",
    target: "opportunities",
    actualLabel: "Won Opportunities",
    targetLabel: "Total Opportunities",
    rateLabel: "Won Share",
  },
};

// ============================================
// SFA MODULES
// ============================================

const modules = [
  {
    title: "Sales Budgeting",
    description:
      "Plan sales targets by territory, team, customer and product category.",
    icon: Target,
    href: "#sfa-contact",
  },
  {
    title: "Territory Management",
    description:
      "Organize sales regions, representatives, dealer networks and customer assignments.",
    icon: Route,
    href: "#sfa-contact",
  },
  {
    title: "Geo Location & Field Visits",
    description:
      "Explore authorized location-based attendance, visit planning and field sales activity.",
    icon: MapPin,
    href: "#sfa-contact",
  },
  {
    title: "Activity & Task Management",
    description:
      "Plan appointments, follow-ups, daily activities and sales responsibilities.",
    icon: ClipboardList,
    href: "/solution/task-management",
  },
  {
    title: "Sales Document Management",
    description:
      "Coordinate quotations, sales orders and related business documents.",
    icon: FileText,
    href: "/solution/sales-management",
  },
  {
    title: "Sales Reporting",
    description:
      "Evaluate sales performance, targets, territory coverage and business results.",
    icon: BarChart3,
    href: "#sfa-performance",
  },
];

// ============================================
// FEATURE TABS
// ============================================

const features: {
  name: string;
  view: DashboardView;
  icon: typeof TrendingUp;
  heading: string;
  items: {
    title: string;
    text: string;
  }[];
}[] = [
  {
    name: "Sales Intelligence",
    view: "sales",
    icon: TrendingUp,
    heading: "Turn sales information into better decisions",
    items: [
      {
        title: "Guided Selling & Sales Insights",
        text: "Understand customer requirements, sales opportunities and performance indicators to support informed selling decisions.",
      },
      {
        title: "Automated Sales Workflows",
        text: "Explore connected processes for quotations, order entry and sales follow-ups to reduce repetitive activities.",
      },
      {
        title: "Target & Achievement Monitoring",
        text: "Compare sales targets and actual performance across teams, products and business territories.",
      },
    ],
  },
  {
    name: "Field Sales Operations",
    view: "visits",
    icon: MapPin,
    heading: "Coordinate your field sales activities",
    items: [
      {
        title: "Territory & Route Planning",
        text: "Organize customer visits and sales activities around defined business regions.",
      },
      {
        title: "Sales Representative Activities",
        text: "Plan visits, appointments, attendance and follow-ups with appropriate authorization.",
      },
      {
        title: "Dealer & Customer Coverage",
        text: "Review planned and completed customer visits to identify opportunities for better coverage.",
      },
    ],
  },
  {
    name: "Pipeline & Performance",
    view: "pipeline",
    icon: Target,
    heading: "Build a more structured sales pipeline",
    items: [
      {
        title: "Opportunity Management",
        text: "Organize prospective customers, sales opportunities and follow-up requirements.",
      },
      {
        title: "Pipeline Visibility",
        text: "Review opportunity stages and potential business outcomes to prioritize sales activities.",
      },
      {
        title: "Sales Forecasting",
        text: "Use historical results, targets and opportunity information to support sales planning.",
      },
    ],
  },
];

// ============================================
// INDUSTRY SOLUTIONS
// ============================================

const industries = [
  {
    title: "Manufacturing",
    icon: Factory,
    description:
      "Coordinate dealer networks, industrial sales, order management and customer requirements.",
    href: "/industries/manufacturing",
  },
  {
    title: "Construction",
    icon: HardHat,
    description:
      "Organize project opportunities, contractor relationships and construction material sales.",
    href: "/industries/construction",
  },
  {
    title: "Engineering",
    icon: Wrench,
    description:
      "Manage technical sales opportunities, quotations and engineering customer relationships.",
    href: "/industries/engineering-infrastructure",
  },
  {
    title: "Infrastructure",
    icon: Building2,
    description:
      "Coordinate long-term sales opportunities, project requirements and business development.",
    href: "/industries/engineering-infrastructure",
  },
  {
    title: "Services",
    icon: Briefcase,
    description:
      "Organize client engagements, sales follow-ups and service-related opportunities.",
    href: "#sfa-contact",
  },
  {
    title: "Distribution",
    icon: Truck,
    description:
      "Coordinate distributor networks, field visits, dealer orders and territory coverage.",
    href: "/industries/wholesale-distribution",
  },
  {
    title: "Retail & E-Commerce",
    icon: Store,
    description:
      "Explore connected sales channels, customer activities and retail performance.",
    href: "/industries/retail-ecommerce",
  },
];

// ============================================
// BENEFITS
// ============================================

const benefits = [
  {
    title: "Improve Sales Productivity",
    icon: Zap,
    description:
      "Reduce repetitive sales activities and help teams focus on customer engagement and business development.",
  },
  {
    title: "Strengthen Customer Relationships",
    icon: Users,
    description:
      "Organize customer information, interactions, appointments and follow-ups in a structured business workflow.",
  },
  {
    title: "Better Sales Forecasting",
    icon: TrendingUp,
    description:
      "Support business planning with sales targets, historical performance and opportunity visibility.",
  },
  {
    title: "Integration & Scalability",
    icon: Cloud,
    description:
      "Plan connected sales, inventory, finance and ERP workflows as your business expands.",
  },
  {
    title: "Operational Efficiency",
    icon: Settings,
    description:
      "Coordinate sales processes and reduce duplicate data entry through suitable automation.",
  },
  {
    title: "Business Controls & Support",
    icon: ShieldCheck,
    description:
      "Explore access controls, sales approvals, accountability and implementation requirements.",
  },
];

// ============================================
// FAQ
// ============================================

const faqs = [
  {
    question: "What is Sales Force Automation?",
    answer:
      "Sales Force Automation (SFA) is software that helps businesses organize and automate sales activities such as lead management, sales order entry, customer visits, follow-ups, forecasting and performance reporting.",
  },
  {
    question: "What does Sales Force Automation software do?",
    answer:
      "SFA software helps sales teams manage opportunities, customer information, daily activities, territory assignments and sales performance using structured digital workflows.",
  },
  {
    question: "Is SFA part of CRM?",
    answer:
      "SFA is commonly a component of Customer Relationship Management. It focuses on sales activities and productivity, while CRM may also include marketing, customer service and broader relationship management.",
  },
  {
    question: "What is the difference between CRM and SFA?",
    answer:
      "CRM covers customer relationships throughout the customer lifecycle. SFA focuses specifically on automating and organizing sales processes, opportunities, field activities and sales reporting.",
  },
  {
    question: "What support is available after implementation?",
    answer:
      "Implementation, training, maintenance and support requirements can be discussed with the Boom ERP team. The applicable services depend on the agreed implementation scope.",
  },
  {
    question: "What is an example of sales automation?",
    answer:
      "A typical example is a sales representative recording a customer visit, preparing a quotation and scheduling a follow-up, with relevant information available for management reporting.",
  },
  {
    question: "How can SFA help with sales forecasting?",
    answer:
      "Sales forecasting can use historical sales performance, open opportunities, targets and expected closing information. Available forecasting and integration features should be confirmed during the product demonstration.",
  },
];

// ============================================
// INTERACTIVE SALES DASHBOARD
// ============================================

function SalesDashboard({
  initialView = "sales",
}: {
  initialView?: DashboardView;
}) {
  const [view, setView] =
    useState<DashboardView>(initialView);

  const [region, setRegion] = useState("All");

  const config = dashboardConfig[view];

  const rows = territories.filter(
    (item) =>
      region === "All" || item.name === region
  );

  function sum(field: NumericKey) {
    return rows.reduce(
      (total, row) => total + row[field],
      0
    );
  }

  function format(value: number) {
    return view === "sales"
      ? `₹${value.toFixed(1)}L`
      : value.toLocaleString("en-IN");
  }

  const actual = sum(config.actual);
  const target = sum(config.target);

  const achievement =
    target > 0
      ? Math.round((actual / target) * 100)
      : 0;

  const chartMax = Math.max(
    1,
    ...rows.map((row) =>
      Math.max(
        row[config.actual],
        row[config.target]
      )
    )
  );

  const stats = [
    {
      title: config.actualLabel,
      value: format(actual),
      icon: TrendingUp,
      color: "bg-emerald-100 text-emerald-700",
    },
    {
      title: config.targetLabel,
      value: format(target),
      icon: Target,
      color: "bg-blue-100 text-blue-700",
    },
    {
      title: "Sales Orders",
      value: sum("orders").toString(),
      icon: ShoppingCart,
      color: "bg-amber-100 text-amber-700",
    },
    {
      title: "Field Visits",
      value: sum("visits").toString(),
      icon: MapPin,
      color: "bg-violet-100 text-violet-700",
    },
  ];

  return (
    <div className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white text-[#17345A] shadow-2xl">

      {/* Dashboard header */}

      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-4 sm:px-6">

        <div>

          <h3 className="text-xl font-black">

            Boom{" "}
            <span className="text-[#D97706]">
              ERP
            </span>

          </h3>

          <p className="mt-1 text-xs text-slate-500">

            Sales Force Dashboard

          </p>

        </div>

        <span className="rounded-full bg-slate-100 px-3 py-1.5 text-[10px] text-slate-600">

          Illustrative data

        </span>

      </div>

      {/* Filters */}

      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 px-4 py-3">

        <div className="flex flex-wrap gap-1.5">

          {[
            { label: "Sales", value: "sales" },
            { label: "Visits", value: "visits" },
            { label: "Pipeline", value: "pipeline" },
          ].map((item) => (
            <button
              key={item.value}
              type="button"
              aria-pressed={view === item.value}
              onClick={() =>
                setView(item.value as DashboardView)
              }
              className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${
                view === item.value
                  ? "bg-[#17345A] text-white"
                  : "bg-white text-slate-600 hover:bg-blue-50"
              }`}
            >

              {item.label}

            </button>
          ))}

        </div>

        <select
          aria-label="Filter sales territory"
          value={region}
          onChange={(event) =>
            setRegion(event.target.value)
          }
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium outline-none"
        >

          <option value="All">
            All Territories
          </option>

          {territories.map((item) => (
            <option
              key={item.name}
              value={item.name}
            >

              {item.name}

            </option>
          ))}

        </select>

      </div>

      <div className="space-y-4 p-4">

        {/* KPI Cards */}

        <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">

          {stats.map((item) => (
            <div
              key={item.title}
              className="min-w-0 rounded-xl border border-slate-200 p-3"
            >

              <div
                className={`mb-3 flex h-9 w-9 items-center justify-center rounded-lg ${item.color}`}
              >

                <item.icon size={19} />

              </div>

              <p className="text-[11px] leading-snug text-slate-500">

                {item.title}

              </p>

              <h4 className="mt-2 break-words text-lg font-black sm:text-xl">

                {item.value}

              </h4>

            </div>
          ))}

        </div>

        {/* Charts */}

        <div className="grid gap-3 sm:grid-cols-[1.4fr_1fr]">

          {/* Territory Bar Chart */}

          <div className="rounded-xl border border-slate-200 p-4">

            <h4 className="text-sm font-bold">

              {config.title}

            </h4>

            <div className="mt-4 space-y-4">

              {rows.map((item) => (
                <div key={item.name}>

                  <div className="mb-1 flex justify-between gap-2 text-[11px]">

                    <span className="font-semibold">

                      {item.name}

                    </span>

                    <span className="font-medium">

                      {format(item[config.actual])}

                    </span>

                  </div>

                  <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">

                    <div
                      className="h-full rounded-full bg-[#17345A] transition-all duration-700 motion-reduce:transition-none"
                      style={{
                        width: `${
                          (item[config.actual] /
                            chartMax) *
                          100
                        }%`,
                      }}
                    />

                  </div>

                  <div className="mt-1 h-2 overflow-hidden rounded-full bg-slate-100">

                    <div
                      className="h-full rounded-full bg-[#FFBF47] transition-all duration-700 motion-reduce:transition-none"
                      style={{
                        width: `${
                          (item[config.target] /
                            chartMax) *
                          100
                        }%`,
                      }}
                    />

                  </div>

                </div>
              ))}

            </div>

            <div className="mt-4 flex flex-wrap gap-3 text-[10px]">

              <span className="flex items-center gap-1.5">

                <span className="h-2.5 w-2.5 rounded bg-[#17345A]" />

                {config.actualLabel}

              </span>

              <span className="flex items-center gap-1.5">

                <span className="h-2.5 w-2.5 rounded bg-[#FFBF47]" />

                {config.targetLabel}

              </span>

            </div>

          </div>

          {/* Achievement Donut */}

          <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 p-4">

            <h4 className="self-start text-sm font-bold">

              {config.rateLabel}

            </h4>

            <div
              className="relative mt-5 flex h-32 w-32 items-center justify-center rounded-full sm:h-36 sm:w-36"
              role="img"
              aria-label={`${config.rateLabel}: ${achievement}%`}
              style={{
                background: `conic-gradient(
                  #17345A 0% ${Math.min(100, achievement)}%,
                  #E2E8F0 ${Math.min(100, achievement)}% 100%
                )`,
              }}
            >

              <div className="flex h-[74%] w-[74%] flex-col items-center justify-center rounded-full bg-white">

                <span className="text-2xl font-black">

                  {achievement}%

                </span>

                <span className="mt-1 text-[10px] text-slate-500">

                  {config.rateLabel}

                </span>

              </div>

            </div>

            <div className="mt-5 text-center">

              <p className="text-xs font-semibold">

                {format(actual)} / {format(target)}

              </p>

              <p className="mt-1 text-[10px] text-slate-500">

                {config.actualLabel} / {config.targetLabel}

              </p>

            </div>

          </div>

        </div>

        {/* Sales Territory Table */}

        <div className="overflow-hidden rounded-xl border border-slate-200">

          <div className="border-b border-slate-200 px-4 py-3">

            <h4 className="text-sm font-bold">

              Territory Summary

            </h4>

          </div>

          <div className="overflow-x-auto">

            <table className="w-full min-w-[420px] text-left text-xs">

              <thead className="bg-slate-50 text-slate-500">

                <tr>

                  <th className="px-4 py-3 font-semibold">
                    Territory
                  </th>

                  <th className="px-3 py-3 font-semibold">
                    {config.targetLabel}
                  </th>

                  <th className="px-3 py-3 font-semibold">
                    {config.actualLabel}
                  </th>

                  <th className="px-3 py-3 font-semibold">
                    Rate
                  </th>

                </tr>

              </thead>

              <tbody>

                {rows.map((item) => {
                  const rate = Math.round(
                    (item[config.actual] /
                      item[config.target]) *
                      100
                  );

                  return (
                    <tr
                      key={item.name}
                      className="border-t border-slate-100"
                    >

                      <td className="px-4 py-3 font-semibold">

                        {item.name}

                      </td>

                      <td className="px-3 py-3">

                        {format(item[config.target])}

                      </td>

                      <td className="px-3 py-3">

                        {format(item[config.actual])}

                      </td>

                      <td className="px-3 py-3">

                        <span className="rounded-md bg-blue-50 px-2 py-1 font-semibold text-blue-800">

                          {rate}%

                        </span>

                      </td>

                    </tr>
                  );
                })}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  );
}

// ============================================
// DEMO AND CONTACT FORMS
// ============================================

function EnquiryForm({
  contact = false,
}: {
  contact?: boolean;
}) {
  const [prepared, setPrepared] = useState("");
  const [notice, setNotice] = useState("");

  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);

    const request = [
      "Boom ERP Sales Force Automation Enquiry",
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Phone: ${data.get("country")} ${data.get("phone")}`,
      `Company: ${data.get("company")}`,
      `Number of Users: ${data.get("users")}`,
      `Industry: ${data.get("industry")}`,
      `Requirements: ${
        data.get("message") || "Not specified"
      }`,
    ].join("\n");

    setPrepared(request);

    setNotice(
      "Request prepared successfully. It has not been sent."
    );
  }

  async function copyRequest() {
    try {
      await navigator.clipboard.writeText(prepared);

      setNotice(
        "Request copied. You can share it with the Boom ERP team."
      );
    } catch {
      setNotice(
        "Please select and manually copy your prepared request."
      );
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      onChange={() => {
        setPrepared("");
        setNotice("");
      }}
      className="space-y-4"
    >

      <label className="block">

        <span className="mb-2 block text-sm font-semibold">

          Full Name *

        </span>

        <input
          name="name"
          autoComplete="name"
          placeholder="Enter your name"
          required
          className={inputClass}
        />

      </label>

      <label className="block">

        <span className="mb-2 block text-sm font-semibold">

          Business Email *

        </span>

        <input
          type="email"
          name="email"
          autoComplete="email"
          placeholder="name@company.com"
          required
          className={inputClass}
        />

      </label>

      <div>

        <label
          htmlFor={
            contact
              ? "sfa-contact-phone"
              : "sfa-demo-phone"
          }
          className="mb-2 block text-sm font-semibold"
        >

          Phone Number *

        </label>

        <div className="grid grid-cols-[100px_1fr] gap-2">

          <select
            name="country"
            defaultValue="+91"
            aria-label="Country calling code"
            className={inputClass + " !px-2"}
          >

            <option value="+91">IN +91</option>

            <option value="+1">US +1</option>

            <option value="+44">UK +44</option>

            <option value="+971">AE +971</option>

            <option value="+224">GN +224</option>

            <option value="+94">LK +94</option>

          </select>

          <input
            id={
              contact
                ? "sfa-contact-phone"
                : "sfa-demo-phone"
            }
            type="tel"
            name="phone"
            autoComplete="tel-national"
            placeholder="Phone number"
            required
            className={inputClass}
          />

        </div>

      </div>

      <label className="block">

        <span className="mb-2 block text-sm font-semibold">

          Company Name *

        </span>

        <input
          name="company"
          autoComplete="organization"
          placeholder="Company name"
          required
          className={inputClass}
        />

      </label>

      <div className="grid gap-4 sm:grid-cols-2">

        <label className="block min-w-0">

          <span className="mb-2 block text-sm font-semibold">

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
            <option>11 - 25</option>
            <option>26 - 50</option>
            <option>51 - 100</option>
            <option>101 - 250</option>
            <option>250+</option>

          </select>

        </label>

        <label className="block min-w-0">

          <span className="mb-2 block text-sm font-semibold">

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

            <option>Manufacturing</option>
            <option>Distribution</option>
            <option>Construction</option>
            <option>Engineering</option>
            <option>Retail</option>
            <option>Services</option>
            <option>Other</option>

          </select>

        </label>

      </div>

      <label className="block">

        <span className="mb-2 block text-sm font-semibold">

          Your Requirements

        </span>

        <textarea
          name="message"
          rows={3}
          placeholder="Tell us about your sales requirements..."
          className={inputClass + " resize-y"}
        />

      </label>

      <button
        type="submit"
        className={primaryButton + " w-full"}
      >

        {contact
          ? "Prepare Enquiry"
          : "Prepare Demo Request"}

        <ArrowRight size={18} />

      </button>

      <p className="text-center text-xs leading-relaxed text-slate-500">

        Prepare your request and copy it to share
        with our team.

      </p>

      {prepared && (
        <div className="space-y-3 rounded-xl border border-blue-200 bg-blue-50 p-4">

          <textarea
            readOnly
            value={prepared}
            aria-label="Prepared SFA enquiry"
            rows={5}
            className={inputClass + " text-xs"}
          />

          <div className="flex flex-wrap items-center gap-3">

            <button
              type="button"
              onClick={copyRequest}
              className="rounded-lg bg-[#17345A] px-4 py-2 text-sm font-semibold text-white"
            >

              Copy Request

            </button>

            <Link
              href="/contact"
              className="text-sm font-semibold underline"
            >

              Contact Us

            </Link>

          </div>

        </div>
      )}

      {notice && (
        <p
          role="status"
          className="text-sm leading-relaxed text-[#17345A]"
        >

          {notice}

        </p>
      )}

    </form>
  );
}

// ============================================
// INDUSTRY CAROUSEL
// ============================================

function IndustryCarousel() {
  const sliderRef = useRef<HTMLDivElement>(null);

  function scroll(direction: number) {
    const slider = sliderRef.current;

    if (!slider) return;

    const distance = slider.clientWidth * 0.8;

    slider.scrollBy({
      left: distance * direction,
      behavior: "smooth",
    });
  }

  return (
    <section className="bg-[#F6F9FC] py-20 lg:py-24">

      <div className={container}>

        <div className="grid items-center gap-6 lg:grid-cols-[1fr_0.7fr_auto]">

          <h2 className="text-3xl font-black leading-tight tracking-tight sm:text-5xl">

            Sales Solutions for Every Industry

          </h2>

          <p className="text-lg leading-8 text-slate-600">

            Explore industry-specific sales workflows
            for business development, customer
            engagement and operational efficiency.

          </p>

          <div className="flex gap-3">

            <button
              type="button"
              onClick={() => scroll(-1)}
              aria-label="Previous industries"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-300 bg-white transition hover:border-[#17345A] hover:bg-[#17345A] hover:text-white"
            >

              <ChevronLeft size={25} />

            </button>

            <button
              type="button"
              onClick={() => scroll(1)}
              aria-label="Next industries"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-300 bg-white transition hover:border-[#17345A] hover:bg-[#17345A] hover:text-white"
            >

              <ChevronRight size={25} />

            </button>

          </div>

        </div>

        <div
          ref={sliderRef}
          aria-label="Industry solutions"
          className="mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-5"
        >

          {industries.map((industry) => (
            <Link
              key={industry.title}
              href={industry.href}
              className="group flex min-h-[280px] w-[85%] shrink-0 snap-start flex-col rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-[#D97706] hover:shadow-lg sm:w-[48%] lg:w-[31%] xl:w-[23.5%]"
            >

              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#EDF4FA] transition group-hover:bg-[#FFD447]">

                <industry.icon
                  size={29}
                  strokeWidth={1.8}
                />

              </div>

              <h3 className="text-xl font-bold group-hover:text-[#D97706]">

                {industry.title}

              </h3>

              <p className="mt-4 flex-1 text-sm leading-7 text-slate-600">

                {industry.description}

              </p>

              <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold">

                Explore Solution
                <ArrowRight size={16} />

              </span>

            </Link>
          ))}

        </div>

      </div>

    </section>
  );
}

// ============================================
// MAIN SFA PAGE
// ============================================

export default function SFAPage() {
  const [activeFeature, setActiveFeature] =
    useState(0);

  const [openFaq, setOpenFaq] =
    useState<number | null>(0);

  const currentFeature = features[activeFeature];

  return (
    <>
      <Navbar />

      <main className="overflow-hidden bg-white text-[#17345A]">

        {/* ======================================
            FULL WIDTH HERO BACKGROUND
        ====================================== */}

        <section className="relative isolate overflow-hidden bg-[#102741] py-14 lg:py-20">

          <Image
            src="/images/sfa-bg.png"
            alt="Sales executives discussing business requirements with a customer"
            fill
            priority
            sizes="100vw"
            className="z-0 object-cover object-center"
          />

          {/* Dark Navy Overlay */}

          <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#102741]/90 via-[#102741]/65 to-[#17345A]/40" />

          <div className={`${container} relative z-20 grid items-center gap-10 lg:grid-cols-[1.3fr_0.8fr] xl:gap-16`}>

            {/* LEFT HERO CONTENT */}

            <div className="min-w-0 text-white">

              <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-[#FFD447]">

                <TrendingUp size={21} />

                Boom ERP Sales Solutions

              </div>

              <h1 className="text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">

                Sales Force{" "}

                <span className="block text-[#FFD447]">

                  Automation

                </span>

              </h1>

              <h2 className="mt-5 text-xl font-bold leading-snug sm:text-2xl lg:text-3xl">

                Empower your sales team to sell smarter

              </h2>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">

                Connect sales representatives,
                territories, customer visits,
                opportunities and business performance
                through Boom ERP Sales Force Automation.

              </p>

              <div className="mt-7 flex flex-wrap gap-x-5 gap-y-3 text-sm">

                {[
                  "Sales Visibility",
                  "Field Operations",
                  "Target Monitoring",
                ].map((item) => (
                  <span
                    key={item}
                    className="flex items-center gap-2"
                  >

                    <CheckCircle2
                      size={18}
                      className="text-[#FFD447]"
                    />

                    {item}

                  </span>
                ))}

              </div>

              <div className="my-8 flex flex-wrap gap-4">

                <a
                  href="#sfa-demo"
                  className={primaryButton}
                >

                  Request Free Demo

                  <ArrowRight size={19} />

                </a>

                <a
                  href="#sfa-modules"
                  className="inline-flex items-center justify-center rounded-xl border border-white/40 px-6 py-4 font-semibold text-white transition hover:bg-white/10"
                >

                  Explore Modules

                </a>

              </div>

              <SalesDashboard />

            </div>

            {/* RIGHT SIDE DEMO FORM */}

            <div
              id="sfa-demo"
              className="scroll-mt-28 rounded-3xl border border-white/40 bg-[#EDF4FA]/95 p-6 shadow-2xl backdrop-blur-md sm:p-8"
            >

              <h2 className="text-3xl font-black tracking-tight sm:text-4xl">

                Get Your Free Demo

              </h2>

              <p className="mb-7 mt-3 leading-relaxed text-slate-600">

                Explore how sales automation can fit
                your business operations.

              </p>

              <EnquiryForm />

            </div>

          </div>

        </section>

        {/* ======================================
            SALES CAPABILITIES STRIP
        ====================================== */}

        <section className="border-b border-slate-200 bg-[#EDF4FA]">

          <div className={`${container} grid grid-cols-2 gap-6 py-9 lg:grid-cols-4`}>

            {[
              {
                icon: Target,
                title: "Target Management",
              },
              {
                icon: MapPin,
                title: "Field Sales",
              },
              {
                icon: Users,
                title: "Customer Engagement",
              },
              {
                icon: BarChart3,
                title: "Sales Analytics",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex flex-col items-center gap-3 text-center sm:flex-row sm:text-left"
              >

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm">

                  <item.icon size={24} />

                </div>

                <span className="text-sm font-bold sm:text-base">

                  {item.title}

                </span>

              </div>
            ))}

          </div>

        </section>

        {/* ======================================
            CUSTOMER STORIES
        ====================================== */}

        <section className="border-b border-slate-100 py-10">

          <div className={`${container} flex flex-col items-start justify-between gap-6 md:flex-row md:items-center`}>

            <div>

              <h2 className="text-2xl font-black">

                Explore ERP Business Use Cases

              </h2>

              <p className="mt-2 leading-relaxed text-slate-600">

                Discover business workflows for
                manufacturing, distribution and retail.

              </p>

            </div>

            <Link
              href="/customer-stories"
              className="inline-flex items-center gap-3 rounded-xl border border-[#17345A] px-6 py-4 font-bold transition hover:bg-[#17345A] hover:text-white"
            >

              Customer Stories

              <ArrowRight size={18} />

            </Link>

          </div>

        </section>

        {/* ======================================
            PRODUCT OVERVIEW
        ====================================== */}

        <section className="py-20 lg:py-28">

          <div className={`${container} grid items-center gap-12 lg:grid-cols-2`}>

            <div>

              <h2 className="text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">

                Better Sales Performance,{" "}

                <span className="text-[#D97706]">

                  Connected Teams

                </span>

              </h2>

              <p className="mt-7 text-lg leading-8 text-slate-600">

                Sales teams need organized information,
                efficient workflows and clear business
                visibility. Boom ERP SFA brings these
                requirements into a connected approach
                to sales management.

              </p>

              <p className="mt-5 text-lg leading-8 text-slate-600">

                Explore sales planning, customer
                engagement, territory management,
                activity tracking and performance
                reporting within your business
                management environment.

              </p>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">

                {[
                  "Customer visit management",
                  "Sales order workflows",
                  "Territory assignments",
                  "Performance monitoring",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3"
                  >

                    <CheckCircle2
                      size={20}
                      className="mt-0.5 shrink-0 text-[#D97706]"
                    />

                    <span className="font-semibold">

                      {item}

                    </span>

                  </div>
                ))}

              </div>

              <a
                href="#sfa-demo"
                className={primaryButton + " mt-8"}
              >

                Explore SFA Demo

                <ArrowRight size={18} />

              </a>

            </div>

            <div className="min-w-0 rounded-3xl bg-[#EDF4FA] p-3 shadow-lg sm:p-5">

              <SalesDashboard initialView="sales" />

            </div>

          </div>

        </section>

        {/* ======================================
            INTERACTIVE FEATURE TABS
        ====================================== */}

        <section
          id="sfa-performance"
          className="scroll-mt-28 bg-[#F6F9FC] py-20"
        >

          <div className={container}>

            <h2 className="mb-10 text-center text-3xl font-black tracking-tight sm:text-5xl">

              Smarter Sales Management

            </h2>

            <div className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-3 md:grid-cols-3">

              {features.map((feature, index) => (
                <button
                  key={feature.name}
                  type="button"
                  aria-pressed={activeFeature === index}
                  onClick={() => setActiveFeature(index)}
                  className={`flex items-center justify-center gap-3 rounded-xl px-4 py-5 font-bold transition ${
                    activeFeature === index
                      ? "bg-[#17345A] text-white shadow-md"
                      : "hover:bg-blue-50"
                  }`}
                >

                  <feature.icon
                    size={22}
                    className={
                      activeFeature === index
                        ? "text-[#FFD447]"
                        : "text-[#D97706]"
                    }
                  />

                  {feature.name}

                </button>
              ))}

            </div>

            <div className="mt-14 grid items-center gap-12 lg:grid-cols-2">

              <div>

                <h3 className="mb-8 text-3xl font-black leading-tight">

                  {currentFeature.heading}

                </h3>

                <div className="space-y-7">

                  {currentFeature.items.map((item) => (
                    <div
                      key={item.title}
                      className="flex items-start gap-4"
                    >

                      <CheckCircle2
                        size={24}
                        className="mt-1 shrink-0 text-[#D97706]"
                      />

                      <div>

                        <h4 className="text-lg font-bold">

                          {item.title}

                        </h4>

                        <p className="mt-2 leading-7 text-slate-600">

                          {item.text}

                        </p>

                      </div>

                    </div>
                  ))}

                </div>

                <a
                  href="#sfa-demo"
                  className={primaryButton + " mt-9"}
                >

                  Get Free Demo

                  <ArrowRight size={18} />

                </a>

              </div>

              <div className="min-w-0">

                <SalesDashboard
                  key={currentFeature.view}
                  initialView={currentFeature.view}
                />

              </div>

            </div>

          </div>

        </section>

        {/* ======================================
            SFA MODULES
        ====================================== */}

        <section
          id="sfa-modules"
          className="scroll-mt-28 py-20 lg:py-28"
        >

          <div className={container}>

            <div className="mx-auto max-w-3xl text-center">

              <h2 className="text-4xl font-black tracking-tight sm:text-5xl">

                SFA Modules

              </h2>

              <p className="mt-5 text-lg leading-relaxed text-slate-600">

                Explore connected sales capabilities
                for budgeting, territories, field
                activities and business performance.

              </p>

            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

              {modules.map((module) => (
                <Link
                  key={module.title}
                  href={module.href}
                  className="group flex min-h-[190px] flex-col rounded-2xl border border-slate-200 bg-[#EDF4FA] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#D97706] hover:bg-[#17345A] hover:text-white hover:shadow-xl"
                >

                  <div className="mb-5 flex items-center justify-between">

                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white shadow-sm">

                      <module.icon
                        size={28}
                        strokeWidth={1.8}
                        className="text-[#17345A]"
                      />

                    </div>

                    <ArrowRight
                      size={19}
                      className="text-[#D97706] transition-transform group-hover:translate-x-1 group-hover:text-[#FFD447]"
                    />

                  </div>

                  <h3 className="text-xl font-bold">

                    {module.title}

                  </h3>

                  <p className="mt-3 leading-7 text-slate-600 group-hover:text-slate-200">

                    {module.description}

                  </p>

                </Link>
              ))}

            </div>

          </div>

        </section>

        {/* ======================================
            INDUSTRIES CAROUSEL
        ====================================== */}

        <IndustryCarousel />

        {/* ======================================
            WHY CHOOSE BOOM ERP
        ====================================== */}

        <section className="bg-[#102741] py-20 text-white lg:py-24">

          <div className={container}>

            <div className="mx-auto max-w-4xl text-center">

              <h2 className="text-3xl font-black leading-tight sm:text-5xl">

                Why Choose{" "}

                <span className="text-[#FFD447]">

                  Boom ERP Sales Force Automation?

                </span>

              </h2>

              <p className="mt-5 text-lg leading-relaxed text-slate-300">

                A connected approach to sales planning,
                customer engagement and business growth.

              </p>

            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

              {benefits.map((benefit) => (
                <article
                  key={benefit.title}
                  className="rounded-2xl border border-white/10 bg-white/5 p-7 transition hover:border-[#FFD447]/50 hover:bg-white/10"
                >

                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFD447] text-[#17345A]">

                    <benefit.icon size={25} />

                  </div>

                  <h3 className="text-xl font-bold">

                    {benefit.title}

                  </h3>

                  <p className="mt-4 leading-7 text-slate-300">

                    {benefit.description}

                  </p>

                </article>
              ))}

            </div>

          </div>

        </section>

        {/* ======================================
            CONTACT US
        ====================================== */}

        <section
          id="sfa-contact"
          className="scroll-mt-28 py-20 lg:py-28"
        >

          <div className={`${container} grid items-start gap-12 lg:grid-cols-2`}>

            <div>

              <h2 className="text-4xl font-black tracking-tight sm:text-5xl">

                Contact Us

              </h2>

              <h3 className="mt-5 text-xl font-bold">

                Have questions about Sales Force Automation?

              </h3>

              <p className="mb-8 mt-4 max-w-xl leading-8 text-slate-600">

                Tell us about your field sales teams,
                business territories and operational
                requirements. Explore how Boom ERP can
                support your sales management approach.

              </p>

              <div className="mb-8 flex flex-wrap gap-4">

                <span className="flex items-center gap-2 text-sm font-semibold">

                  <Headphones
                    size={19}
                    className="text-[#D97706]"
                  />

                  Product Consultation

                </span>

                <span className="flex items-center gap-2 text-sm font-semibold">

                  <CalendarCheck
                    size={19}
                    className="text-[#D97706]"
                  />

                  Demo Discussion

                </span>

              </div>

              <EnquiryForm contact />

            </div>

            {/* Contact Image */}

            <div className="relative min-h-[460px] overflow-hidden rounded-3xl bg-[#17345A] shadow-xl lg:min-h-[650px]">

              <Image
                src="/images/sfa-bg.png"
                alt="Professional sales consultation with a business customer"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-[65%_center]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#102741]/95 via-[#102741]/15 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-7 text-white sm:p-10">

                <h3 className="text-3xl font-black leading-tight sm:text-4xl">

                  Build stronger relationships.
                  Drive better sales.

                </h3>

                <p className="mt-4 text-lg leading-relaxed text-slate-200">

                  Explore a connected future for your
                  sales operations.

                </p>

              </div>

            </div>

          </div>

        </section>

        {/* ======================================
            FAQ SECTION
        ====================================== */}

        <section className="bg-[#F6F9FC] py-20 lg:py-24">

          <div className={`${container} !max-w-[1120px]`}>

            <h2 className="text-center text-3xl font-black tracking-tight sm:text-5xl">

              Frequently Asked Questions

            </h2>

            <p className="mt-5 text-center text-lg text-slate-600">

              Learn more about Sales Force Automation.

            </p>

            <div className="mt-12 space-y-4">

              {faqs.map((faq, index) => (
                <div
                  key={faq.question}
                  className={`overflow-hidden rounded-2xl border bg-white transition ${
                    openFaq === index
                      ? "border-[#D97706]/50 shadow-sm"
                      : "border-slate-200"
                  }`}
                >

                  <button
                    type="button"
                    aria-expanded={openFaq === index}
                    aria-controls={`sfa-faq-${index}`}
                    onClick={() =>
                      setOpenFaq(
                        openFaq === index
                          ? null
                          : index
                      )
                    }
                    className="flex w-full items-center justify-between gap-5 p-6 text-left sm:p-7"
                  >

                    <span
                      className={`text-base font-bold leading-snug sm:text-lg ${
                        openFaq === index
                          ? "text-[#B45309]"
                          : "text-[#17345A]"
                      }`}
                    >

                      {faq.question}

                    </span>

                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EDF4FA]">

                      <ChevronDown
                        size={21}
                        className={`transition-transform duration-300 ${
                          openFaq === index
                            ? "rotate-180"
                            : ""
                        }`}
                      />

                    </div>

                  </button>

                  <div
                    id={`sfa-faq-${index}`}
                    hidden={openFaq !== index}
                    className="border-t border-slate-100 bg-[#EDF4FA] px-6 py-6 text-base leading-8 text-slate-600 sm:px-7"
                  >

                    {faq.answer}

                  </div>

                </div>
              ))}

            </div>

          </div>

        </section>

        {/* ======================================
            FINAL CTA
        ====================================== */}

        <section className="bg-[#17345A] py-14 text-white">

          <div className={`${container} flex flex-col items-start justify-between gap-7 lg:flex-row lg:items-center`}>

            <div>

              <h2 className="text-3xl font-black sm:text-4xl">

                Ready to transform your sales operations?

              </h2>

              <p className="mt-4 text-lg text-slate-200">

                Explore Boom ERP Sales Force Automation
                for your business.

              </p>

            </div>

            <a
              href="#sfa-demo"
              className={primaryButton + " shrink-0"}
            >

              Request Free Demo

              <ArrowRight size={19} />

            </a>

          </div>

        </section>

      </main>

      <Footer />

    </>
  );
}