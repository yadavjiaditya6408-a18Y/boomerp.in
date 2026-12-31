 "use client";

import { useState } from "react";
import type { FormEvent } from "react";

import {
  CircleCheck,
  MonitorPlay,
  ArrowRight,
  UserRound,
  Mail,
  Phone,
  Building2,
  Layers3,
  Info,
} from "lucide-react";

const products = [
  "Cloud ERP",
  "Small Business ERP",
  "Human Resource Management",
  "Point of Sale",
  "Warehouse Management",
  "Sales Force Automation",
];

const benefits = [
  "Personalized Product Demonstration",
  "Explore ERP Features",
  "Discuss Business Requirements",
  "Find Suitable ERP Solutions",
];

const inputStyle =
  "mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-900 placeholder:text-slate-500 transition focus:border-blue-500 focus:bg-white focus:outline-2 focus:outline-blue-500";

const labelStyle =
  "flex items-center gap-2 text-sm font-semibold text-slate-700";

export default function DemoForm() {

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {

    event.preventDefault();

    setSubmitted(true);

  };

  return (
    <section
      id="demo"
      className="relative isolate scroll-mt-28 overflow-hidden bg-slate-950 px-6 py-20 lg:py-28"
    >

      {/* Premium Gradient Background */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-br from-[#0B1224] via-blue-950 to-indigo-950"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-0 -z-10 h-96 w-96 rounded-full bg-blue-600/30 blur-[130px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-violet-600/30 blur-[130px]"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">

        {/* Left Side - Demo Information */}

        <div className="text-white">

          <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-300">

            <MonitorPlay
              size={20}
              aria-hidden="true"
              className="text-orange-300"
            />

            Product Demonstration

          </div>

          {/* Main Heading */}

          <h2 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">

            See Boom ERP

            <span className="mt-2 block bg-linear-to-r from-blue-400 via-sky-300 to-violet-400 bg-clip-text text-transparent">

              in Action.

            </span>

          </h2>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">

            Discover how ERP solutions can simplify your business
            operations, connect departments and support your
            growing organization.

          </p>

          {/* Demo Benefits */}

          <div className="mt-10 space-y-4">

            {benefits.map((benefit) => (

              <div
                key={benefit}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm"
              >

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300">

                  <CircleCheck
                    size={23}
                    aria-hidden="true"
                  />

                </div>

                <p className="font-medium text-slate-200">

                  {benefit}

                </p>

              </div>

            ))}

          </div>

          {/* Demo Summary */}

          <div className="mt-8 rounded-2xl border border-blue-400/20 bg-blue-500/10 p-5">

            <div className="flex items-start gap-4">

              <Layers3
                size={25}
                aria-hidden="true"
                className="mt-1 shrink-0 text-blue-300"
              />

              <div>

                <h3 className="font-bold text-white">

                  Explore {products.length} ERP Products

                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-300">

                  Discover solutions aligned with your business
                  requirements and operational goals.

                </p>

              </div>

            </div>

          </div>

        </div>

        {/* Right Side - Premium Demo Form */}

        <div className="relative rounded-3xl bg-white p-6 shadow-2xl md:p-10">

          {/* Form Top Gradient */}

          <div
            aria-hidden="true"
            className="absolute inset-x-8 top-0 h-1 rounded-b-full bg-linear-to-r from-blue-600 via-violet-500 to-orange-400"
          />

          {/* Form Heading */}

          <div className="mb-7">

            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">

              <MonitorPlay size={28} aria-hidden="true" />

            </div>

            <h3 className="text-3xl font-bold tracking-tight text-slate-900">

              Request a Free Demo

            </h3>

            <p className="mt-3 leading-7 text-slate-600">

              Fill in the details below. Fields marked * are required.

            </p>

          </div>

          {/* Preview Notice */}

          <div
            id="demo-preview-notice"
            className="mb-6 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-amber-900"
          >

            <Info
              size={21}
              aria-hidden="true"
              className="mt-0.5 shrink-0"
            />

            <p className="text-sm leading-6">

              This is a preview form. Request delivery is not
              enabled yet. Please use sample information only.

            </p>

          </div>

          {/* Form */}

          <form
            onSubmit={handleSubmit}
            onChange={() => setSubmitted(false)}
            aria-describedby="demo-preview-notice"
            className="space-y-6"
          >

            <div className="grid gap-5 sm:grid-cols-2">

              {/* Full Name */}

              <div>

                <label
                  htmlFor="fullName"
                  className={labelStyle}
                >

                  <UserRound
                    size={17}
                    aria-hidden="true"
                    className="text-blue-600"
                  />

                  Full Name *

                </label>

                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  placeholder="Enter your name"
                  autoComplete="name"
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
                  htmlFor="email"
                  className={labelStyle}
                >

                  <Mail
                    size={17}
                    aria-hidden="true"
                    className="text-blue-600"
                  />

                  Email Address *

                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="name@example.com"
                  required
                  className={inputStyle}
                />

              </div>

              {/* Mobile Number */}

              <div>

                <label
                  htmlFor="mobile"
                  className={labelStyle}
                >

                  <Phone
                    size={17}
                    aria-hidden="true"
                    className="text-blue-600"
                  />

                  Mobile Number *

                </label>

                <input
                  id="mobile"
                  name="mobile"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  placeholder="10-digit mobile number"
                  pattern="[0-9]{10}"
                  title="Enter exactly 10 digits"
                  maxLength={10}
                  required
                  className={inputStyle}
                />

              </div>

              {/* Company Name */}

              <div>

                <label
                  htmlFor="company"
                  className={labelStyle}
                >

                  <Building2
                    size={17}
                    aria-hidden="true"
                    className="text-blue-600"
                  />

                  Company Name *

                </label>

                <input
                  id="company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  placeholder="Company name"
                  minLength={2}
                  maxLength={150}
                  pattern=".*\S.*"
                  required
                  className={inputStyle}
                />

              </div>

            </div>

            {/* Product Selection */}

            <div>

              <label
                htmlFor="product"
                className={labelStyle}
              >

                <Layers3
                  size={18}
                  aria-hidden="true"
                  className="text-blue-600"
                />

                Select Product *

              </label>

              <select
                id="product"
                name="product"
                defaultValue=""
                required
                className={inputStyle}
              >

                <option value="" disabled>

                  Choose a product

                </option>

                {products.map((product) => (

                  <option key={product} value={product}>

                    {product}

                  </option>

                ))}

              </select>

            </div>

            {/* Business Requirements */}

            <div>

              <label
                htmlFor="requirements"
                className={labelStyle}
              >

                Business Requirements

              </label>

              <textarea
                id="requirements"
                name="requirements"
                rows={4}
                maxLength={1000}
                placeholder="Tell us about your business..."
                className={`${inputStyle} resize-y`}
              />

            </div>

            {/* Submit Button */}

            <button
              type="submit"
              className="group flex w-full items-center justify-center gap-3 rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 px-6 py-4 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:from-blue-700 hover:to-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
            >

              Validate Demo Request

              <ArrowRight
                size={20}
                aria-hidden="true"
                className="transition-transform motion-safe:group-hover:translate-x-1"
              />

            </button>

            {/* Validation Success */}

            {submitted && (

              <div
                role="status"
                className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-800"
              >

                <CircleCheck
                  size={24}
                  aria-hidden="true"
                  className="shrink-0"
                />

                <div>

                  <p className="font-semibold">

                    Validation successful!

                  </p>

                  <p className="mt-2 text-sm leading-6">

                    The sample form has passed validation.
                    No demo request has been sent or saved
                    to a database.

                  </p>

                </div>

              </div>

            )}

          </form>

        </div>

      </div>

    </section>
  );
}