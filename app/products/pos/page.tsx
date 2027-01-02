"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  ShoppingCart,
  ShoppingBag,
  Store,
  Coffee,
  Croissant,
  Sandwich,
  Milk,
  Apple,
  Cookie,
  Barcode,
  CreditCard,
  Banknote,
  Receipt,
  Search,
  Plus,
  Minus,
  CheckCircle2,
  Package,
  Users,
  BarChart3,
  Settings,
  ShieldCheck,
  Cloud,
  Hotel,
  Utensils,
  Percent,
  Network,
  ClipboardList,
  Layers,
  Globe,
  Zap,
  ChevronDown,
  Headphones,
} from "lucide-react";

import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";

const container = "mx-auto w-full max-w-[1450px] px-6 lg:px-10";

const primaryButton =
  "inline-flex items-center justify-center gap-3 rounded-xl bg-[#FFD447] px-7 py-4 font-bold text-[#17345A] transition hover:bg-[#FFC52F]";

const inputClass =
  "w-full min-w-0 rounded-xl border border-slate-200 bg-white px-4 py-4 text-[#17345A] outline-none transition placeholder:text-slate-400 focus:border-[#17345A] focus:ring-2 focus:ring-blue-100";

const products = [
  {
    id: 1,
    name: "Cappuccino",
    category: "Beverages",
    price: 120,
    icon: Coffee,
    color: "bg-amber-100 text-amber-800",
  },
  {
    id: 2,
    name: "Croissant",
    category: "Bakery",
    price: 85,
    icon: Croissant,
    color: "bg-orange-100 text-orange-700",
  },
  {
    id: 3,
    name: "Sandwich",
    category: "Food",
    price: 150,
    icon: Sandwich,
    color: "bg-green-100 text-green-700",
  },
  {
    id: 4,
    name: "Fresh Milk",
    category: "Grocery",
    price: 65,
    icon: Milk,
    color: "bg-blue-100 text-blue-700",
  },
  {
    id: 5,
    name: "Fresh Apple",
    category: "Grocery",
    price: 45,
    icon: Apple,
    color: "bg-red-100 text-red-700",
  },
  {
    id: 6,
    name: "Cookies",
    category: "Bakery",
    price: 90,
    icon: Cookie,
    color: "bg-yellow-100 text-yellow-800",
  },
];

const categories = [
  "All",
  "Beverages",
  "Bakery",
  "Food",
  "Grocery",
];

const modules = [
  {
    title: "Order Management",
    description:
      "Organize counter sales, customer orders and fulfilment.",
    icon: ShoppingCart,
    href: "/solution/online-order-management",
  },
  {
    title: "E-Commerce",
    description:
      "Explore connected online and in-store sales workflows.",
    icon: Globe,
    href: "/marketplace/e-commerce",
  },
  {
    title: "Customer Loyalty",
    description:
      "Manage customer profiles, rewards and repeat purchases.",
    icon: Users,
    href: "#pos-contact",
  },
  {
    title: "Hospitality Management",
    description:
      "Explore restaurant, hotel and food service operations.",
    icon: Hotel,
    href: "#pos-contact",
  },
  {
    title: "Front-End Operations",
    description:
      "Manage billing, cashier activities and counter transactions.",
    icon: Receipt,
    href: "#pos-demo",
  },
  {
    title: "Promotions & Discounts",
    description:
      "Configure offers, pricing rules and promotional campaigns.",
    icon: Percent,
    href: "#pos-contact",
  },
  {
    title: "Inventory Management",
    description:
      "Maintain stock visibility and product availability.",
    icon: Package,
    href: "/solution/inventory-management",
  },
  {
    title: "Procurement Management",
    description:
      "Connect purchasing requirements with inventory planning.",
    icon: ClipboardList,
    href: "/solution/procurement",
  },
  {
    title: "Item & Barcode Controls",
    description:
      "Organize product codes, categories, pricing and barcodes.",
    icon: Barcode,
    href: "#pos-contact",
  },
  {
    title: "Business Integrations",
    description:
      "Explore connections with ERP and external business systems.",
    icon: Network,
    href: "/marketplace",
  },
];

const features = [
  {
    name: "Efficiency & Productivity",
    icon: Zap,
    heading: "Make every checkout more efficient",
    items: [
      {
        title: "Simplified Billing",
        text: "Reduce repetitive counter activities with an organized, intuitive billing workflow.",
      },
      {
        title: "Connected Inventory",
        text: "Keep product information, sales activity and stock management connected.",
      },
      {
        title: "Business Reporting",
        text: "Review transactions, sales trends and daily operating performance.",
      },
    ],
    stats: [
      ["Sales Today", "₹48,650"],
      ["Transactions", "186"],
      ["Average Bill", "₹261.56"],
    ],
    chart: [42, 58, 48, 76, 61, 89, 72],
    chartTitle: "Weekly sales activity",
  },
  {
    name: "Customer Experience",
    icon: Users,
    heading: "Deliver a better shopping experience",
    items: [
      {
        title: "Quick Checkout",
        text: "Make product selection, billing and payment workflows convenient for customers.",
      },
      {
        title: "Customer Management",
        text: "Organize customer information and purchase history.",
      },
      {
        title: "Promotions & Rewards",
        text: "Explore customer engagement through targeted offers and loyalty programmes.",
      },
    ],
    stats: [
      ["Customers", "248"],
      ["Repeat Visits", "56%"],
      ["Transactions", "186"],
    ],
    chart: [35, 47, 62, 54, 77, 83, 94],
    chartTitle: "Customer activity",
  },
  {
    name: "Scalability & Control",
    icon: Layers,
    heading: "Grow with a connected business",
    items: [
      {
        title: "Multi-Store Operations",
        text: "Organize operations across outlets, registers and business locations.",
      },
      {
        title: "Centralized Management",
        text: "Coordinate product masters, prices, inventory and reporting from a unified approach.",
      },
      {
        title: "Operational Controls",
        text: "Explore role-based access, transaction controls and approval requirements.",
      },
    ],
    stats: [
      ["Stores", "8"],
      ["Registers", "24"],
      ["Active Items", "3,250"],
    ],
    chart: [35, 45, 58, 65, 72, 84, 96],
    chartTitle: "Illustrative store growth",
  },
];

const benefits = [
  {
    icon: Zap,
    title: "Efficient Checkout",
    text: "Simplify daily billing and reduce repetitive work at the sales counter.",
  },
  {
    icon: Settings,
    title: "Flexible Configuration",
    text: "Explore workflows suited to your business type, product catalogue and operating model.",
  },
  {
    icon: Cloud,
    title: "Connected Business",
    text: "Bring sales, inventory, procurement and finance into a coordinated business environment.",
  },
  {
    icon: BarChart3,
    title: "Business Visibility",
    text: "Review operating information and understand sales performance across locations.",
  },
  {
    icon: ShieldCheck,
    title: "Operational Controls",
    text: "Plan reliable access controls, approval workflows and transaction accountability.",
  },
  {
    icon: Headphones,
    title: "Implementation Support",
    text: "Discuss your business requirements, migration needs and rollout plan with our team.",
  },
];

const faqs = [
  {
    question: "What is a Point of Sale system?",
    answer:
      "A POS system combines software and checkout equipment to record sales, calculate transaction totals, manage payments and maintain transaction information.",
  },
  {
    question: "What businesses can use a POS system?",
    answer:
      "POS systems are useful for supermarkets, retail shops, restaurants, cafés, pharmacies, fashion stores and many other customer-facing businesses.",
  },
  {
    question: "How does a POS transaction work?",
    answer:
      "A cashier selects or scans products, reviews quantities and applicable prices, collects payment and generates a transaction receipt.",
  },
  {
    question: "Can POS connect with inventory and finance?",
    answer:
      "An integrated POS architecture can connect sales transactions with inventory movements and accounting processes. Discuss the required configuration during your Boom ERP demonstration.",
  },
  {
    question: "Which payment and e-commerce integrations are available?",
    answer:
      "Payment gateway, hardware and e-commerce integration requirements should be reviewed during implementation to confirm compatibility and availability.",
  },
  {
    question: "Can POS support multiple stores?",
    answer:
      "Multi-store configurations can be planned around outlet structures, warehouses, cashier registers, pricing policies and centralized reporting requirements.",
  },
  {
    question: "How can I request a Boom ERP POS demonstration?",
    answer:
      "Use the demo request section to prepare your business requirements, or visit our Contact Us page to discuss a suitable POS solution.",
  },
];

const currency = (amount: number) =>
  `₹${amount.toLocaleString("en-IN")}`;

// ==================================================
// INTERACTIVE POS PREVIEW
// ==================================================

function POSPreview() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<Record<number, number>>({
    1: 1,
    2: 2,
  });
  const [payment, setPayment] = useState("Cash");
  const [receipt, setReceipt] = useState("");

  const filteredProducts = products.filter(
    (product) =>
      (category === "All" || product.category === category) &&
      product.name.toLowerCase().includes(search.toLowerCase())
  );

  const cartItems = products.filter(
    (product) => (cart[product.id] || 0) > 0
  );

  const total = cartItems.reduce(
    (sum, product) =>
      sum + product.price * (cart[product.id] || 0),
    0
  );

  const itemCount = cartItems.reduce(
    (sum, product) => sum + (cart[product.id] || 0),
    0
  );

  function updateCart(id: number, difference: number) {
    setReceipt("");

    setCart((previous) => ({
      ...previous,
      [id]: Math.max(
        0,
        (previous[id] || 0) + difference
      ),
    }));
  }

  function checkout() {
    if (!itemCount) return;

    setReceipt(
      `Sample receipt: ${currency(total)} · ${payment} · ${itemCount} items`
    );

    setCart({});
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-white/30 bg-white text-[#17345A] shadow-2xl">

      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#17345A] px-4 py-3 text-white">

        <div className="flex items-center gap-3">

          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </div>

          <span className="text-xs font-semibold sm:text-sm">
            Boom ERP POS
          </span>

        </div>

        <span className="rounded-md bg-white/10 px-2 py-1 text-[10px]">
          Interactive demo
        </span>

      </div>

      <div className="grid min-w-0 gap-3 bg-slate-50 p-3 sm:grid-cols-[1.15fr_1fr]">

        {/* PRODUCT CATALOGUE */}

        <div className="min-w-0">

          <div className="mb-3 flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2">

            <Search size={15} className="shrink-0 text-slate-400" />

            <input
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              placeholder="Search products"
              aria-label="Search sample products"
              className="w-full min-w-0 bg-transparent text-xs outline-none"
            />

          </div>

          <div className="mb-3 flex flex-wrap gap-1.5">

            {categories.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
                className={`rounded-md px-2.5 py-2 text-[10px] font-semibold transition ${
                  category === item
                    ? "bg-[#17345A] text-white"
                    : "border border-slate-200 bg-white hover:bg-blue-50"
                }`}
              >
                {item}
              </button>
            ))}

          </div>

          <div className="grid grid-cols-2 gap-2 lg:grid-cols-3">

            {filteredProducts.map((product) => (
              <button
                key={product.id}
                type="button"
                onClick={() =>
                  updateCart(product.id, 1)
                }
                className="group rounded-xl border border-slate-200 bg-white p-2 text-left transition hover:-translate-y-0.5 hover:border-[#D97706] hover:shadow-md"
              >

                <div
                  className={`mb-2 flex h-14 items-center justify-center rounded-lg ${product.color}`}
                >
                  <product.icon
                    size={28}
                    strokeWidth={1.7}
                  />
                </div>

                <p className="text-[11px] font-semibold">
                  {product.name}
                </p>

                <div className="mt-1 flex items-center justify-between">

                  <span className="text-xs font-bold">
                    {currency(product.price)}
                  </span>

                  <Plus
                    size={13}
                    className="text-[#D97706]"
                  />

                </div>

              </button>
            ))}

          </div>

          {filteredProducts.length === 0 && (
            <p className="py-7 text-center text-xs text-slate-500">
              No products found.
            </p>
          )}

        </div>

        {/* BILLING CART */}

        <div className="flex min-w-0 flex-col rounded-xl border border-slate-200 bg-white p-3">

          <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-3">

            <div className="flex items-center gap-2">

              <ShoppingCart size={17} />

              <span className="text-sm font-bold">
                Current Order
              </span>

            </div>

            <span className="text-[11px] text-slate-500">
              {itemCount} items
            </span>

          </div>

          <div className="min-h-[110px] flex-1 space-y-2">

            {cartItems.map((product) => (
              <div
                key={product.id}
                className="rounded-lg bg-slate-50 p-2"
              >

                <div className="flex items-center justify-between gap-1">

                  <span className="text-[11px] font-semibold">
                    {product.name}
                  </span>

                  <span className="text-[11px] font-bold">
                    {currency(
                      product.price * cart[product.id]
                    )}
                  </span>

                </div>

                <div className="mt-2 flex items-center gap-2">

                  <button
                    type="button"
                    aria-label={`Remove one ${product.name}`}
                    onClick={() =>
                      updateCart(product.id, -1)
                    }
                    className="rounded border border-slate-200 bg-white p-1"
                  >
                    <Minus size={12} />
                  </button>

                  <span className="text-xs font-semibold">
                    {cart[product.id]}
                  </span>

                  <button
                    type="button"
                    aria-label={`Add one ${product.name}`}
                    onClick={() =>
                      updateCart(product.id, 1)
                    }
                    className="rounded border border-slate-200 bg-white p-1"
                  >
                    <Plus size={12} />
                  </button>

                </div>

              </div>
            ))}

            {itemCount === 0 && (
              <div className="py-7 text-center text-xs text-slate-500">
                Select products to start an order.
              </div>
            )}

          </div>

          <div className="mt-3 border-t border-slate-200 pt-3">

            <div className="flex justify-between text-xs text-slate-500">
              <span>Subtotal</span>
              <span>{currency(total)}</span>
            </div>

            <div className="my-3 flex items-center justify-between">
              <span className="text-sm font-bold">
                Total
              </span>

              <span className="text-xl font-black">
                {currency(total)}
              </span>
            </div>

            <div className="mb-3 grid grid-cols-2 gap-2">

              {[
                { name: "Cash", icon: Banknote },
                { name: "Card", icon: CreditCard },
              ].map((method) => (
                <button
                  type="button"
                  key={method.name}
                  aria-pressed={payment === method.name}
                  onClick={() =>
                    setPayment(method.name)
                  }
                  className={`flex items-center justify-center gap-1.5 rounded-lg border py-2 text-[11px] font-medium ${
                    payment === method.name
                      ? "border-[#17345A] bg-blue-50"
                      : "border-slate-200 bg-white"
                  }`}
                >
                  <method.icon size={14} />
                  {method.name}
                </button>
              ))}

            </div>

            <button
              type="button"
              disabled={!itemCount}
              onClick={checkout}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 py-3 text-xs font-bold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Receipt size={15} />
              Demo Checkout
            </button>

            {receipt && (
              <p
                role="status"
                className="mt-3 rounded-lg bg-green-50 p-2 text-[11px] text-green-800"
              >
                {receipt}. No real payment processed.
              </p>
            )}

          </div>

        </div>

      </div>

      <div className="flex items-center justify-between gap-3 border-t border-slate-200 px-4 py-3 text-[10px] text-slate-500">

        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          Sample register
        </span>

        <span>
          Illustrative products and prices
        </span>

      </div>

    </div>
  );
}

// ==================================================
// DEMO REQUEST / CONTACT FORM
// ==================================================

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
      "Boom ERP POS Enquiry",
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Phone: ${data.get("country")} ${data.get("phone")}`,
      `Company: ${data.get("company")}`,
      `Number of Users: ${data.get("users")}`,
      `Industry: ${data.get("industry")}`,
      `Requirements: ${data.get("message") || "Not specified"}`,
    ].join("\n");

    setPrepared(request);
    setNotice("Request prepared. It has not been sent.");
  }

  async function copyRequest() {
    try {
      await navigator.clipboard.writeText(prepared);
      setNotice(
        "Request copied. You can now share it with the Boom ERP team."
      );
    } catch {
      setNotice(
        "Please select and manually copy the prepared request."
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
          htmlFor={contact ? "contact-phone" : "demo-phone"}
          className="mb-2 block text-sm font-semibold"
        >
          Phone Number *
        </label>

        <div className="grid grid-cols-[100px_1fr] gap-2">

          <select
            name="country"
            aria-label="Country calling code"
            defaultValue="+91"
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
            id={contact ? "contact-phone" : "demo-phone"}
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
          required
          placeholder="Company name"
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

            <option>Retail</option>
            <option>Supermarket</option>
            <option>Restaurant</option>
            <option>Hospitality</option>
            <option>Pharmacy</option>
            <option>Fashion</option>
            <option>Wholesale</option>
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
          placeholder="Tell us about your POS requirements..."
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
        Prepare your request and copy it to share with our team.
      </p>

      {prepared && (
        <div className="space-y-3 rounded-xl border border-blue-200 bg-blue-50 p-4">

          <textarea
            readOnly
            value={prepared}
            aria-label="Prepared enquiry"
            rows={5}
            className={inputClass + " text-xs"}
          />

          <button
            type="button"
            onClick={copyRequest}
            className="rounded-lg bg-[#17345A] px-4 py-2 text-sm font-semibold text-white"
          >
            Copy Request
          </button>

          <Link
            href="/contact"
            className="ml-3 text-sm font-semibold underline"
          >
            Contact Us
          </Link>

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

// ==================================================
// FEATURE DASHBOARD
// ==================================================

function FeatureDashboard({
  active,
}: {
  active: number;
}) {
  const feature = features[active];

  return (
    <div className="rounded-3xl bg-[#102741] p-3 shadow-2xl sm:p-5">

      <div className="overflow-hidden rounded-2xl bg-white">

        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-5 py-4">

          <div>

            <h3 className="text-lg font-black">
              Boom{" "}
              <span className="text-[#D97706]">
                ERP
              </span>
            </h3>

            <p className="text-xs text-slate-500">
              POS Management Dashboard
            </p>

          </div>

          <span className="rounded-full bg-slate-100 px-3 py-1 text-[10px] text-slate-500">
            Sample data
          </span>

        </div>

        <div className="p-4 sm:p-6">

          <div className="grid grid-cols-3 gap-2 sm:gap-3">

            {feature.stats.map(([label, value]) => (
              <div
                key={label}
                className="min-w-0 rounded-xl border border-slate-200 bg-slate-50 p-3"
              >

                <BarChart3
                  size={20}
                  className="mb-3 text-[#D97706]"
                />

                <p className="text-[10px] sm:text-xs text-slate-500">
                  {label}
                </p>

                <h4 className="mt-1 break-words text-sm font-black sm:text-xl">
                  {value}
                </h4>

              </div>
            ))}

          </div>

          <div className="mt-5 rounded-xl border border-slate-200 p-4">

            <h4 className="text-sm font-bold">
              {feature.chartTitle}
            </h4>

            <div className="mt-5 flex h-44 items-end justify-between gap-3">

              {feature.chart.map((height, index) => (
                <div
                  key={index}
                  className="flex h-full flex-1 flex-col justify-end"
                >

                  <div className="relative flex h-full items-end justify-center gap-1">

                    <div
                      className="w-full max-w-7 rounded-t-md bg-[#17345A] transition-all duration-700 motion-reduce:transition-none"
                      style={{
                        height: `${height}%`,
                      }}
                    />

                    <div
                      className="w-full max-w-7 rounded-t-md bg-[#FFBF47] transition-all duration-700 motion-reduce:transition-none"
                      style={{
                        height: `${height * 0.7}%`,
                      }}
                    />

                  </div>

                  <p className="mt-2 text-center text-[10px] text-slate-500">
                    {
                      ["M", "T", "W", "T", "F", "S", "S"][
                        index
                      ]
                    }
                  </p>

                </div>
              ))}

            </div>

          </div>

        </div>

      </div>

      <div className="mx-auto mt-4 h-2 w-14 rounded-full bg-slate-500" />

    </div>
  );
}

// ==================================================
// MAIN POS PAGE
// ==================================================

export default function POSPage() {
  const [activeFeature, setActiveFeature] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      <Navbar />

      <main className="overflow-hidden bg-white text-[#17345A]">

        {/* ==========================================
            FULL WIDTH PHOTO BACKGROUND HERO
        ========================================== */}

        <section className="relative isolate overflow-hidden bg-[#102741] py-14 lg:py-20">

          {/* FULL WIDTH BACKGROUND IMAGE */}

          <Image
            src="/images/pos-bg.png"
            alt="Modern retail checkout with a cashier and POS equipment"
            fill
            priority
            sizes="100vw"
            className="-z-20 object-cover object-center"
          />

          {/* DARK NAVY OVERLAY */}

          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#102741]/90 via-[#102741]/65 to-[#17345A]/40" />

          <div
            className={`${container} grid items-center gap-10 lg:grid-cols-[1.25fr_0.8fr] xl:gap-16`}
          >

            {/* LEFT CONTENT */}

            <div className="min-w-0 text-white">

              <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-[#FFD447]">

                <ShoppingCart size={21} />

                <span>
                  Boom ERP Retail Solutions
                </span>

              </div>

              <h1 className="text-5xl font-black leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">

                Point of{" "}
                <span className="text-[#FFD447]">
                  Sale
                </span>

              </h1>

              <h2 className="mt-5 text-xl font-bold leading-snug sm:text-2xl lg:text-3xl">

                Smarter checkout for modern businesses

              </h2>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">

                Connect your sales counter, inventory,
                customer operations and business
                reporting with Boom ERP Point of Sale.

              </p>

              <div className="mt-7 flex flex-wrap gap-x-5 gap-y-3 text-sm text-slate-100">

                {[
                  "Quick Billing",
                  "Stock Visibility",
                  "Connected Operations",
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
                  href="#pos-demo"
                  className={primaryButton}
                >
                  Request Free Demo
                  <ArrowRight size={19} />
                </a>

                <a
                  href="#pos-modules"
                  className="inline-flex items-center justify-center rounded-xl border border-white/40 px-6 py-4 font-semibold text-white transition hover:bg-white/10"
                >
                  Explore Modules
                </a>

              </div>

              <POSPreview />

            </div>

            {/* RIGHT SIDE DEMO FORM */}

            <div
              id="pos-demo"
              className="scroll-mt-28 rounded-3xl border border-white/40 bg-[#EDF4FA]/95 p-6 shadow-2xl backdrop-blur-md sm:p-8"
            >

              <h2 className="text-3xl font-black tracking-tight sm:text-4xl">

                Get Your Free Demo

              </h2>

              <p className="mb-7 mt-3 leading-relaxed text-slate-600">

                Discover a POS workflow suited to your
                retail or hospitality business.

              </p>

              <EnquiryForm />

            </div>

          </div>

        </section>

        {/* ==========================================
            BUSINESS CAPABILITIES STRIP
        ========================================== */}

        <section className="border-b border-slate-200 bg-[#EDF4FA]">

          <div className={`${container} grid grid-cols-2 gap-6 py-9 lg:grid-cols-4`}>

            {[
              {
                icon: ShoppingCart,
                title: "Retail Billing",
              },
              {
                icon: Package,
                title: "Stock Management",
              },
              {
                icon: Users,
                title: "Customer Operations",
              },
              {
                icon: BarChart3,
                title: "Sales Reporting",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex flex-col items-center gap-3 text-center sm:flex-row sm:text-left"
              >

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm">

                  <item.icon
                    size={24}
                    className="text-[#17345A]"
                  />

                </div>

                <span className="text-sm font-bold sm:text-base">

                  {item.title}

                </span>

              </div>
            ))}

          </div>

        </section>

        {/* ==========================================
            PRODUCT OVERVIEW
        ========================================== */}

        <section className="py-20 lg:py-28">

          <div className={`${container} grid items-center gap-12 lg:grid-cols-2`}>

            <div className="order-2 lg:order-1">

              <div className="rounded-3xl bg-[#102741] p-3 shadow-2xl sm:p-5">

                <POSPreview />

                <div className="mx-auto mt-4 h-2 w-14 rounded-full bg-slate-500" />

              </div>

              <div className="mx-auto h-12 w-24 bg-[#102741]" />

              <div className="mx-auto h-4 w-52 rounded-t-xl bg-[#17345A] shadow-lg" />

            </div>

            <div className="order-1 lg:order-2">

              <h2 className="text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">

                A better way to manage{" "}

                <span className="text-[#D97706]">
                  every sale
                </span>

              </h2>

              <p className="mt-7 text-lg leading-8 text-slate-600">

                Boom ERP Point of Sale brings together
                the essential workflows of modern
                retail, restaurants and customer-facing
                businesses.

              </p>

              <p className="mt-5 text-lg leading-8 text-slate-600">

                From product selection and billing to
                stock management and business insights,
                explore a coordinated approach to
                managing your daily sales operations.

              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">

                {[
                  "Intuitive billing interface",
                  "Product catalogue management",
                  "Multi-location planning",
                  "Integrated ERP workflows",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3"
                  >

                    <CheckCircle2
                      size={21}
                      className="mt-0.5 shrink-0 text-[#D97706]"
                    />

                    <span className="font-semibold">
                      {item}
                    </span>

                  </div>
                ))}

              </div>

              <a
                href="#pos-demo"
                className={primaryButton + " mt-8"}
              >
                Explore POS Demo
                <ArrowRight size={18} />
              </a>

            </div>

          </div>

        </section>

        {/* ==========================================
            INTERACTIVE FEATURE TABS
        ========================================== */}

        <section className="bg-[#F6F9FC] py-20">

          <div className={container}>

            <div className="mb-10 text-center">

              <h2 className="text-3xl font-black tracking-tight sm:text-5xl">

                Designed for everyday operations

              </h2>

            </div>

            <div className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-3 md:grid-cols-3">

              {features.map((feature, index) => (
                <button
                  type="button"
                  key={feature.name}
                  aria-pressed={activeFeature === index}
                  onClick={() =>
                    setActiveFeature(index)
                  }
                  className={`flex items-center justify-center gap-3 rounded-xl px-4 py-5 text-sm font-bold transition sm:text-base ${
                    activeFeature === index
                      ? "bg-[#17345A] text-white shadow-md"
                      : "text-[#17345A] hover:bg-blue-50"
                  }`}
                >

                  <feature.icon
                    size={21}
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

                  {features[activeFeature].heading}

                </h3>

                <div className="space-y-7">

                  {features[activeFeature].items.map(
                    (item) => (
                      <div
                        key={item.title}
                        className="flex gap-4"
                      >

                        <div className="shrink-0">

                          <CheckCircle2
                            size={24}
                            className="text-[#D97706]"
                          />

                        </div>

                        <div>

                          <h4 className="text-lg font-bold">
                            {item.title}
                          </h4>

                          <p className="mt-2 leading-7 text-slate-600">
                            {item.text}
                          </p>

                        </div>

                      </div>
                    )
                  )}

                </div>

                <a
                  href="#pos-demo"
                  className={primaryButton + " mt-9"}
                >

                  Get Free Demo
                  <ArrowRight size={18} />

                </a>

              </div>

              <FeatureDashboard
                active={activeFeature}
              />

            </div>

          </div>

        </section>

        {/* ==========================================
            KEY MODULES
        ========================================== */}

        <section
          id="pos-modules"
          className="scroll-mt-28 py-20 lg:py-28"
        >

          <div className={container}>

            <div className="mx-auto max-w-3xl text-center">

              <h2 className="text-4xl font-black tracking-tight sm:text-5xl">

                Key POS Modules

              </h2>

              <p className="mt-5 text-lg leading-relaxed text-slate-600">

                Explore connected capabilities for sales,
                customer management, inventory and
                business operations.

              </p>

            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

              {modules.map((module) => (
                <Link
                  key={module.title}
                  href={module.href}
                  className="group relative flex min-h-[185px] flex-col rounded-2xl border border-slate-200 bg-[#EDF4FA] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#D97706] hover:bg-[#17345A] hover:text-white hover:shadow-xl"
                >

                  <div className="mb-5 flex items-center justify-between">

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white shadow-sm">

                      <module.icon
                        size={25}
                        strokeWidth={1.8}
                        className="text-[#17345A]"
                      />

                    </div>

                    <ArrowRight
                      size={18}
                      className="text-[#D97706] transition-transform group-hover:translate-x-1 group-hover:text-[#FFD447]"
                    />

                  </div>

                  <h3 className="text-lg font-bold leading-snug">

                    {module.title}

                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-600 group-hover:text-slate-200">

                    {module.description}

                  </p>

                </Link>
              ))}

            </div>

          </div>

        </section>

        {/* ==========================================
            INDUSTRY SOLUTIONS
        ========================================== */}

        <section className="bg-[#F6F9FC] py-20">

          <div className={container}>

            <div className="grid items-end gap-5 lg:grid-cols-2">

              <h2 className="text-3xl font-black leading-tight tracking-tight sm:text-5xl">

                POS Solutions for Different Industries

              </h2>

              <p className="max-w-xl text-lg leading-8 text-slate-600">

                Explore sales workflows designed around
                your customers, products and operating
                requirements.

              </p>

            </div>

            <div className="mt-12 grid gap-7 lg:grid-cols-2">

              {/* RETAIL */}

              <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

                <div className="flex items-center gap-5 bg-[#17345A] px-7 py-7 text-white">

                  <div className="rounded-2xl bg-white/10 p-4">

                    <Store
                      size={38}
                      className="text-[#FFD447]"
                    />

                  </div>

                  <h3 className="text-3xl font-black">
                    Retail
                  </h3>

                </div>

                <div className="p-7">

                  <p className="leading-7 text-slate-600">

                    Organize billing, product catalogues,
                    customer service and inventory
                    requirements for modern retail stores.

                  </p>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">

                    {[
                      "Supermarkets",
                      "Grocery Stores",
                      "Fashion & Apparel",
                      "Hardware Stores",
                      "Pharmacies",
                      "Electronics & Mobile",
                      "Book & Stationery",
                      "Beauty & Cosmetics",
                    ].map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2 text-sm font-medium"
                      >

                        <CheckCircle2
                          size={17}
                          className="shrink-0 text-[#D97706]"
                        />

                        {item}

                      </div>
                    ))}

                  </div>

                  <Link
                    href="/industries/retail-ecommerce"
                    className="mt-8 inline-flex items-center gap-2 font-bold hover:text-[#D97706]"
                  >

                    Explore Retail Solutions
                    <ArrowRight size={18} />

                  </Link>

                </div>

              </article>

              {/* HOSPITALITY */}

              <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

                <div className="flex items-center gap-5 bg-[#17345A] px-7 py-7 text-white">

                  <div className="rounded-2xl bg-white/10 p-4">

                    <Utensils
                      size={38}
                      className="text-[#FFD447]"
                    />

                  </div>

                  <h3 className="text-3xl font-black">
                    Hospitality
                  </h3>

                </div>

                <div className="p-7">

                  <p className="leading-7 text-slate-600">

                    Explore billing, order management
                    and service workflows suited to
                    hospitality and food service businesses.

                  </p>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">

                    {[
                      "Restaurants",
                      "Cafés & Bakeries",
                      "Quick Service",
                      "Takeaway Counters",
                      "Hotels & Resorts",
                      "Food Courts",
                      "Catering Services",
                      "Recreation Centres",
                    ].map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2 text-sm font-medium"
                      >

                        <CheckCircle2
                          size={17}
                          className="shrink-0 text-[#D97706]"
                        />

                        {item}

                      </div>
                    ))}

                  </div>

                  <a
                    href="#pos-contact"
                    className="mt-8 inline-flex items-center gap-2 font-bold hover:text-[#D97706]"
                  >

                    Discuss Hospitality Solutions
                    <ArrowRight size={18} />

                  </a>

                </div>

              </article>

            </div>

          </div>

        </section>

        {/* ==========================================
            WHY CHOOSE BOOM ERP
        ========================================== */}

        <section className="bg-[#102741] py-20 text-white lg:py-24">

          <div className={container}>

            <div className="mx-auto max-w-3xl text-center">

              <h2 className="text-3xl font-black leading-tight sm:text-5xl">

                Why Choose{" "}

                <span className="text-[#FFD447]">
                  Boom ERP POS?
                </span>

              </h2>

              <p className="mt-5 text-lg leading-relaxed text-slate-300">

                A connected approach to modern sales,
                retail and hospitality operations.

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

                    {benefit.text}

                  </p>

                </article>
              ))}

            </div>

          </div>

        </section>

        {/* ==========================================
            CUSTOMER STORIES
        ========================================== */}

        <section className="border-b border-slate-200 bg-white py-12">

          <div className={`${container} flex flex-col items-start justify-between gap-6 md:flex-row md:items-center`}>

            <div className="flex items-center gap-5">

              <div className="hidden rounded-2xl bg-[#EDF4FA] p-4 sm:block">

                <ShoppingBag
                  size={32}
                  className="text-[#D97706]"
                />

              </div>

              <div>

                <h2 className="text-2xl font-black sm:text-3xl">

                  Explore business use cases

                </h2>

                <p className="mt-2 text-slate-600">

                  Discover ERP workflows across
                  different industries.

                </p>

              </div>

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

        {/* ==========================================
            CONTACT US
        ========================================== */}

        <section
          id="pos-contact"
          className="scroll-mt-28 py-20 lg:py-28"
        >

          <div className={`${container} grid items-start gap-12 lg:grid-cols-2`}>

            <div>

              <h2 className="text-4xl font-black tracking-tight sm:text-5xl">

                Contact Us

              </h2>

              <h3 className="mt-5 text-xl font-bold">

                Have questions about Point of Sale?

              </h3>

              <p className="mb-9 mt-4 max-w-xl leading-8 text-slate-600">

                Tell us about your business, number of
                outlets and operational requirements.
                Explore how Boom ERP can fit your
                sales and retail workflows.

              </p>

              <EnquiryForm contact />

            </div>

            <div className="relative min-h-[460px] overflow-hidden rounded-3xl bg-[#17345A] shadow-xl lg:min-h-[630px]">

              <Image
                src="/images/pos-bg.png"
                alt="Retail professional assisting a customer at a checkout counter"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-[65%_center]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#102741]/95 via-[#102741]/10 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-7 text-white sm:p-10">

                <h3 className="text-3xl font-black leading-tight sm:text-4xl">

                  Make every customer interaction count.

                </h3>

                <p className="mt-4 text-lg leading-relaxed text-slate-200">

                  Discuss a connected POS solution
                  for your business.

                </p>

              </div>

            </div>

          </div>

        </section>

        {/* ==========================================
            FREQUENTLY ASKED QUESTIONS
        ========================================== */}

        <section className="bg-[#F6F9FC] py-20 lg:py-24">

          <div className={`${container} !max-w-[1120px]`}>

            <div className="text-center">

              <h2 className="text-3xl font-black tracking-tight sm:text-5xl">

                Frequently Asked Questions

              </h2>

              <p className="mt-5 text-lg text-slate-600">

                Learn more about Point of Sale.

              </p>

            </div>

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
                    aria-controls={`pos-faq-${index}`}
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
                    id={`pos-faq-${index}`}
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

        {/* ==========================================
            FINAL CALL TO ACTION
        ========================================== */}

        <section className="bg-[#17345A] py-14 text-white">

          <div className={`${container} flex flex-col items-start justify-between gap-7 lg:flex-row lg:items-center`}>

            <div>

              <h2 className="text-3xl font-black sm:text-4xl">

                Ready to modernize your checkout?

              </h2>

              <p className="mt-4 text-lg text-slate-200">

                Explore Boom ERP Point of Sale for
                your business.

              </p>

            </div>

            <a
              href="#pos-demo"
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