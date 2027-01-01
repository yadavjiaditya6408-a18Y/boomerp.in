"use client";

import { useState } from "react";
import type { FormEvent } from "react";

import {
  ArrowRight,
  CircleCheck,
  Info,
  LayoutDashboard,
  BarChart3,
  Boxes,
  ShoppingCart,
  Users,
} from "lucide-react";

const products = [
  "Cloud ERP",
  "Small Business ERP",
  "Human Resource Management",
  "Point of Sale",
  "Warehouse Management",
  "Sales Force Automation",
];

const countries = [
  { name: "India", code: "+91", flag: "🇮🇳" },
  { name: "United States / Canada", code: "+1", flag: "🇺🇸" },
  { name: "United Kingdom", code: "+44", flag: "🇬🇧" },
  { name: "United Arab Emirates", code: "+971", flag: "🇦🇪" },
  { name: "Australia", code: "+61", flag: "🇦🇺" },
  { name: "Singapore", code: "+65", flag: "🇸🇬" },
  { name: "Sri Lanka", code: "+94", flag: "🇱🇰" },
  { name: "Guinea", code: "+224", flag: "🇬🇳" },
  { name: "South Africa", code: "+27", flag: "🇿🇦" },
];

const chartData = [35, 58, 43, 78, 64, 91, 70, 85];

const inputStyle =
  "w-full min-w-0 rounded-xl border border-[#CBD9E5] bg-white px-4 py-3.5 text-sm text-[#17345A] placeholder:text-slate-400 transition-all duration-300 focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/10";

const labelStyle =
  "mb-2 block text-sm font-semibold text-[#17345A]";

/* Original Boom ERP Dashboard Illustration */

function DevicePreview() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto mt-10 aspect-[5/4] w-full max-w-[640px]"
    >
      {/* Decorative Background */}

      <div className="absolute bottom-[12%] right-[5%] h-[76%] w-[73%] -rotate-12 rounded-[28%] bg-linear-to-br from-[#FFE894] via-[#FFD447] to-[#E8A623] shadow-xl" />

      <div className="absolute left-[6%] top-[10%] h-[35%] w-[35%] rounded-full bg-blue-200/60 blur-3xl" />

      <div className="absolute inset-x-[10%] bottom-[5%] h-[8%] rounded-full bg-[#17345A]/20 blur-xl" />

      {/* Desktop Monitor */}

      <div className="boom-desktop absolute left-[2%] top-[12%] w-[83%]">

        <div className="overflow-hidden rounded-xl border-[7px] border-[#263649] bg-white shadow-2xl">

          {/* Dashboard Header */}

          <div className="flex items-center justify-between border-b border-slate-200 bg-white px-3 py-2">

            <div className="text-[10px] font-extrabold text-[#17345A] sm:text-sm">
              Boom<span className="text-[#D98B16]"> ERP</span>
            </div>

            <div className="flex gap-1.5">
              <span className="h-2 w-2 rounded-full bg-blue-400" />
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
            </div>

          </div>

          <div className="flex">

            {/* Dashboard Sidebar */}

            <div className="flex shrink-0 flex-col items-center gap-4 bg-[#17345A] px-2 py-4 text-blue-100 sm:px-3">

              <LayoutDashboard size={15} />
              <BarChart3 size={15} />
              <Boxes size={15} />
              <ShoppingCart size={15} />
              <Users size={15} />

            </div>

            {/* Dashboard Content */}

            <div className="min-w-0 flex-1 bg-[#F5F8FC] p-3 sm:p-4">

              <h3 className="text-[10px] font-bold text-[#17345A] sm:text-base">
                Business Overview
              </h3>

              {/* KPI Cards */}

              <div className="mt-3 grid grid-cols-3 gap-2">

                {[
                  {
                    title: "Revenue",
                    value: "₹24.8L",
                    color: "text-blue-600",
                  },
                  {
                    title: "Orders",
                    value: "1,248",
                    color: "text-emerald-600",
                  },
                  {
                    title: "Expenses",
                    value: "₹8.2L",
                    color: "text-orange-600",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-md border border-slate-100 bg-white p-2 shadow-sm"
                  >
                    <p className="text-[7px] text-slate-500 sm:text-[9px]">
                      {item.title}
                    </p>

                    <p
                      className={`mt-1 text-[10px] font-bold sm:text-sm ${item.color}`}
                    >
                      {item.value}
                    </p>
                  </div>
                ))}

              </div>

              {/* Charts */}

              <div className="mt-3 grid grid-cols-[1.5fr_1fr] gap-2">

                {/* Bar Chart */}

                <div className="rounded-lg bg-white p-2 shadow-sm">

                  <p className="text-[8px] font-semibold text-[#17345A] sm:text-[10px]">
                    Revenue Trend
                  </p>

                  <div className="mt-3 flex h-16 items-end justify-between gap-1 border-b border-slate-200 sm:h-24">

                    {chartData.map((value, index) => (
                      <div
                        key={index}
                        className="w-full rounded-t-sm bg-linear-to-t from-[#17345A] to-blue-400"
                        style={{ height: `${value}%` }}
                      />
                    ))}

                  </div>

                </div>

                {/* Donut Chart */}

                <div className="flex flex-col items-center rounded-lg bg-white p-2 shadow-sm">

                  <p className="self-start text-[8px] font-semibold text-[#17345A] sm:text-[10px]">
                    Sales Mix
                  </p>

                  <div
                    className="relative mt-3 aspect-square w-[72%] max-w-24 rounded-full"
                    style={{
                      background:
                        "conic-gradient(#17345A 0% 42%, #3B82F6 42% 68%, #FFD447 68% 86%, #14B8A6 86% 100%)",
                    }}
                  >
                    <div className="absolute inset-[26%] rounded-full bg-white" />
                  </div>

                </div>

              </div>

              {/* Recent Transactions */}

              <div className="mt-3 rounded-lg bg-white p-2 shadow-sm">

                <p className="mb-2 text-[8px] font-semibold text-[#17345A] sm:text-[10px]">
                  Recent Transactions
                </p>

                {[1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 border-t border-slate-100 py-1.5"
                  >
                    <div className="h-2 w-2 rounded-full bg-blue-200" />
                    <div className="h-1.5 w-2/5 rounded bg-slate-200" />
                    <div className="ml-auto h-1.5 w-1/5 rounded bg-emerald-200" />
                  </div>
                ))}

              </div>

            </div>

          </div>

        </div>

        {/* Monitor Stand */}

        <div className="mx-auto h-8 w-[14%] bg-linear-to-r from-slate-500 via-slate-300 to-slate-500 sm:h-12" />

        <div className="mx-auto h-2 w-[32%] rounded-t-md bg-slate-400 shadow-lg sm:h-3" />

      </div>

      {/* Laptop */}

      <div className="boom-laptop absolute bottom-[6%] right-0 z-10 w-[48%]">

        <div className="overflow-hidden rounded-t-lg border-[5px] border-[#263649] bg-white shadow-lg">

          <div className="flex items-center justify-between border-b border-slate-200 px-2 py-1.5">

            <div className="text-[8px] font-extrabold text-[#17345A] sm:text-[10px]">
              Boom<span className="text-orange-500"> ERP</span>
            </div>

            <div className="h-1.5 w-8 rounded bg-blue-100" />

          </div>

          <div className="bg-slate-50 p-2">

            <p className="text-[8px] font-bold text-[#17345A]">
              Financial Summary
            </p>

            <div className="mt-2 grid grid-cols-2 gap-1.5">

              <div className="rounded-md bg-white p-2">

                <div className="flex h-10 items-end gap-1 sm:h-16">

                  {[30, 45, 36, 65, 82, 100].map(
                    (height, index) => (
                      <div
                        key={index}
                        className="w-full rounded-t-sm bg-blue-500"
                        style={{ height: `${height}%` }}
                      />
                    )
                  )}

                </div>

              </div>

              <div className="flex items-center justify-center rounded-md bg-white p-2">

                <div
                  className="relative aspect-square w-full max-w-16 rounded-full"
                  style={{
                    background:
                      "conic-gradient(#17345A 0% 55%, #FFD447 55% 80%, #60A5FA 80% 100%)",
                  }}
                >
                  <div className="absolute inset-[27%] rounded-full bg-white" />
                </div>

              </div>

            </div>

            <div className="mt-2 space-y-1.5 rounded bg-white p-2">

              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="flex justify-between gap-2"
                >
                  <div className="h-1 w-2/5 rounded bg-slate-200" />
                  <div className="h-1 w-1/5 rounded bg-blue-200" />
                </div>
              ))}

            </div>

          </div>

        </div>

        {/* Laptop Base */}

        <div className="-mx-[4%] h-2 rounded-b-xl bg-linear-to-r from-slate-500 via-slate-300 to-slate-500 shadow-lg" />

      </div>

      {/* Floating Decorative Element */}

      <div className="boom-orb absolute bottom-[7%] left-[4%] z-10 aspect-square w-[17%] rounded-full bg-linear-to-br from-sky-100 via-[#63A8CD] to-[#17345A] shadow-xl" />

    </div>
  );
}

/* Main Demo Form */

export default function DemoForm() {
  const [submitted, setSubmitted] = useState(false);
  const [countryCode, setCountryCode] = useState("+91");

  const maxPhoneLength =
    countryCode === "+91" ? 10 : 16 - countryCode.length;

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="demo"
      className="relative isolate scroll-mt-28 overflow-hidden bg-[#EAF2F8] px-5 py-16 md:px-8 lg:py-24"
    >

      {/* Background Glow */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-0 -z-10 h-[450px] w-[450px] rounded-full bg-white/75 blur-[100px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-0 -z-10 h-[400px] w-[400px] rounded-full bg-blue-200/40 blur-[110px]"
      />

      <div className="mx-auto grid max-w-[1400px] items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">

        {/* Left Side */}

        <div className="boom-demo-content">

          <div className="mb-5 h-1.5 w-16 rounded-full bg-[#FFD447]" />

          <h2 className="text-4xl font-bold leading-tight tracking-tight text-[#17345A] md:text-5xl lg:text-[52px]">
            Get Your Free Demo
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-8 text-[#365575] md:text-lg">
            Discover how Boom ERP can connect your
            business operations, simplify workflows and
            bring your departments together. Explore
            the right ERP solutions for your organization
            through a personalized product demonstration.
          </p>

          <DevicePreview />

          <p className="mt-1 text-center text-xs text-slate-500">
            Illustrative ERP dashboard preview
          </p>

        </div>

        {/* Right Side - Form */}

        <div className="boom-demo-form rounded-[28px] border border-white bg-white/90 p-6 shadow-[0_20px_70px_rgba(23,52,90,0.10)] backdrop-blur-xl sm:p-8 lg:p-10">

          <h3 className="text-2xl font-bold tracking-tight text-[#17345A] md:text-3xl">
            Request Your Demo
          </h3>

          <p className="mt-2 text-sm leading-6 text-slate-600">
            Please complete the required fields below.
          </p>

          {/* Preview Notice */}

          <div
            id="demo-preview-notice"
            className="mt-5 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-amber-900"
          >

            <Info
              size={18}
              aria-hidden="true"
              className="mt-0.5 shrink-0"
            />

            <p className="text-xs leading-5">
              Preview mode. Please use sample information
              only. Demo requests are not being sent yet.
            </p>

          </div>

          <form
            onSubmit={handleSubmit}
            onChange={() => setSubmitted(false)}
            aria-describedby="demo-preview-notice"
            className="mt-6 space-y-5"
          >

            {/* Your Name */}

            <div>

              <label
                htmlFor="demo-full-name"
                className={labelStyle}
              >
                Your Name *
              </label>

              <input
                id="demo-full-name"
                name="fullName"
                type="text"
                autoComplete="name"
                placeholder="Enter your full name"
                minLength={2}
                maxLength={100}
                pattern=".*\S.*"
                required
                className={inputStyle}
              />

            </div>

            {/* Email Address */}

            <div>

              <label
                htmlFor="demo-email"
                className={labelStyle}
              >
                Your Email ID *
              </label>

              <input
                id="demo-email"
                name="email"
                type="email"
                placeholder="name@example.com"
                autoComplete="email"
                required
                className={inputStyle}
              />

            </div>

            {/* Phone with Country Code */}

            <div>

              <label
                htmlFor="demo-mobile"
                className={labelStyle}
              >
                Phone Number *
              </label>

              <div className="flex rounded-xl border border-[#CBD9E5] bg-white transition focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10">

                <select
                  name="countryCode"
                  aria-label="Country calling code"
                  value={countryCode}
                  onChange={(event) =>
                    setCountryCode(event.target.value)
                  }
                  className="w-[100px] shrink-0 rounded-l-xl border-r border-slate-200 bg-transparent px-2 text-sm font-medium text-[#17345A] focus:outline-none"
                >

                  {countries.map((country) => (
                    <option
                      key={country.code}
                      value={country.code}
                    >
                      {country.flag} {country.code}
                    </option>
                  ))}

                </select>

                <input
                  id="demo-mobile"
                  name="mobile"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  placeholder="Enter phone number"
                  pattern={
                    countryCode === "+91"
                      ? "[0-9]{10}"
                      : `[0-9]{7,${maxPhoneLength}}`
                  }
                  title={
                    countryCode === "+91"
                      ? "Enter exactly 10 digits"
                      : `Enter 7 to ${maxPhoneLength} digits`
                  }
                  maxLength={maxPhoneLength}
                  required
                  className="min-w-0 flex-1 rounded-r-xl bg-transparent px-3 py-3.5 text-sm text-[#17345A] placeholder:text-slate-400 focus:outline-none"
                />

              </div>

            </div>

            {/* Company Name */}

            <div>

              <label
                htmlFor="demo-company"
                className={labelStyle}
              >
                Company Name *
              </label>

              <input
                id="demo-company"
                name="company"
                type="text"
                placeholder="Enter company name"
                autoComplete="organization"
                minLength={2}
                maxLength={150}
                pattern=".*\S.*"
                required
                className={inputStyle}
              />

            </div>

            {/* Number of Users and Product */}

            <div className="grid gap-5 sm:grid-cols-2">

              <div>

                <label
                  htmlFor="demo-users"
                  className={labelStyle}
                >
                  Number of Users *
                </label>

                <input
                  id="demo-users"
                  name="numberOfUsers"
                  type="number"
                  min={1}
                  step={1}
                  placeholder="e.g. 50"
                  required
                  className={inputStyle}
                />

              </div>

              <div>

                <label
                  htmlFor="demo-product"
                  className={labelStyle}
                >
                  Select Product *
                </label>

                <select
                  id="demo-product"
                  name="product"
                  defaultValue=""
                  required
                  className={inputStyle}
                >
                  <option value="" disabled>
                    Choose product
                  </option>

                  {products.map((product) => (
                    <option key={product} value={product}>
                      {product}
                    </option>
                  ))}

                </select>

              </div>

            </div>

            {/* Business Requirements */}

            <div>

              <label
                htmlFor="demo-requirements"
                className={labelStyle}
              >
                Business Requirements
                <span className="ml-1 font-normal text-slate-400">
                  (Optional)
                </span>
              </label>

              <textarea
                id="demo-requirements"
                name="requirements"
                rows={3}
                maxLength={1000}
                placeholder="Tell us about your business requirements..."
                className={`${inputStyle} resize-y`}
              />

            </div>

            {/* Submit Button */}

            <button
              type="submit"
              className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#FFD447] px-6 py-4 text-base font-bold text-[#17345A] shadow-md transition-all duration-300 hover:bg-[#F4C32D] hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#17345A]"
            >

              Validate Demo Request

              <ArrowRight
                size={20}
                aria-hidden="true"
                className="transition-transform motion-safe:group-hover:translate-x-1"
              />

            </button>

            {/* Validation Message */}

            {submitted && (
              <div
                role="status"
                className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-800"
              >

                <CircleCheck
                  size={22}
                  className="shrink-0"
                  aria-hidden="true"
                />

                <div>

                  <p className="font-semibold">
                    Validation successful!
                  </p>

                  <p className="mt-1 text-sm leading-6">
                    Your sample information passed validation.
                    No demo request has been sent or saved.
                  </p>

                </div>

              </div>
            )}

          </form>

        </div>

      </div>

      {/* Custom Animations */}

      <style>{`

        @keyframes boom-demo-reveal {
          from {
            opacity: 0;
            transform: translateY(24px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes boom-device-float {
          0%, 100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-9px);
          }
        }

        @keyframes boom-orb-float {
          0%, 100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-15px);
          }
        }

        .boom-demo-content {
          animation: boom-demo-reveal 0.8s ease-out both;
        }

        .boom-demo-form {
          animation: boom-demo-reveal 0.9s ease-out both;
        }

        .boom-desktop {
          animation: boom-device-float 6s ease-in-out infinite;
        }

        .boom-laptop {
          animation: boom-device-float 5s ease-in-out infinite;
          animation-delay: -2s;
        }

        .boom-orb {
          animation: boom-orb-float 5s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {

          .boom-demo-content,
          .boom-demo-form,
          .boom-desktop,
          .boom-laptop,
          .boom-orb {
            animation: none !important;
          }

        }

      `}</style>

    </section>
  );
}