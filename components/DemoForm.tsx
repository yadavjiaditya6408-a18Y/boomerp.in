"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { CircleCheck } from "lucide-react";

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
  "mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 focus:border-teal-600 focus:outline-2 focus:outline-teal-600";

export default function DemoForm() {

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {

    event.preventDefault();

    setSubmitted(true);

  };

  return (
    <section
      id="demo"
      className="scroll-mt-28 bg-teal-800 px-6 py-24"
    >

      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

        {/* Left Side */}

        <div className="text-white">

          <h2 className="mb-6 text-4xl font-bold leading-tight md:text-6xl">

            See ERP Studio in Action.

          </h2>

          <p className="mb-10 text-lg leading-8 text-teal-50">

            Discover how ERP solutions can simplify your business
            operations and connect your departments through one platform.

          </p>

          <div className="space-y-6">

            {benefits.map((benefit) => (

              <div key={benefit} className="flex items-center gap-3">

                <CircleCheck
                  size={26}
                  className="shrink-0 text-teal-200"
                />

                <p className="text-lg">{benefit}</p>

              </div>

            ))}

          </div>

        </div>

        {/* Right Side - Form */}

        <div className="rounded-3xl bg-white p-6 shadow-xl md:p-10">

          <h3 className="mb-3 text-3xl font-bold text-slate-900">

            Request a Free Demo

          </h3>

          <p className="mb-6 text-slate-600">

            Fill in the details below. Fields marked * are required.

          </p>

          <form
            onSubmit={handleSubmit}
            onChange={() => setSubmitted(false)}
            className="space-y-6"
          >

            <div className="grid gap-5 sm:grid-cols-2">

              {/* Full Name */}

              <div>

                <label
                  htmlFor="fullName"
                  className="font-semibold text-slate-700"
                >
                  Full Name *
                </label>

                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  placeholder="Enter your name"
                  autoComplete="name"
                  minLength={2}
                  pattern=".*\S.*"
                  maxLength={100}
                  required
                  className={inputStyle}
                />

              </div>

              {/* Email Address */}

              <div>

                <label
                  htmlFor="email"
                  className="font-semibold text-slate-700"
                >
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
                  className="font-semibold text-slate-700"
                >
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
                  className="font-semibold text-slate-700"
                >
                  Company Name *
                </label>

                <input
                  id="company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  placeholder="Company name"
                  minLength={2}
                  pattern=".*\S.*"
                  maxLength={150}
                  required
                  className={inputStyle}
                />

              </div>

            </div>

            {/* Product Selection */}

            <div>

              <label
                htmlFor="product"
                className="font-semibold text-slate-700"
              >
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
                className="font-semibold text-slate-700"
              >
                Business Requirements
              </label>

              <textarea
                id="requirements"
                name="requirements"
                rows={4}
                maxLength={1000}
                placeholder="Tell us about your business..."
                className={inputStyle}
              />

            </div>

            {/* Submit Button */}

            <button
              type="submit"
              className="w-full rounded-lg bg-teal-800 px-6 py-4 font-semibold text-white transition hover:bg-teal-900"
            >

              Request Free Demo

            </button>

            {/* Validation Message */}

            {submitted && (

              <div
                role="status"
                className="rounded-lg border border-green-300 bg-green-50 p-4 text-green-800"
              >

                <p className="font-semibold">
                  Validation successful!
                </p>

                <p className="mt-1 text-sm">
                  This is a demo form. No request has been sent
                  or saved to a database yet.
                </p>

              </div>

            )}

          </form>

        </div>

      </div>

    </section>
  );
}