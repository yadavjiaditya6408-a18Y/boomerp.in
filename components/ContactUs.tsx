"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";

import {
  BriefcaseBusiness,
  Headset,
  MessageSquare,
  Send,
  CircleCheck,
  ArrowRight,
  UserRound,
  Mail,
  Info,
  MonitorPlay,
} from "lucide-react";

const contactOptions = [
  {
    title: "Sales Enquiries",
    description:
      "Discuss ERP products and suitable solutions for your business.",
    value: "sales",
    icon: BriefcaseBusiness,
    iconStyle: "bg-blue-100 text-blue-700",
    background: "bg-blue-50",
    border: "border-blue-100 hover:border-blue-400",
    accent: "text-blue-700",
  },
  {
    title: "Technical Support",
    description:
      "Ask questions about ERP features and technical requirements.",
    value: "support",
    icon: Headset,
    iconStyle: "bg-violet-100 text-violet-700",
    background: "bg-violet-50",
    border: "border-violet-100 hover:border-violet-400",
    accent: "text-violet-700",
  },
  {
    title: "General Enquiries",
    description:
      "Contact us for general information and business enquiries.",
    value: "general",
    icon: MessageSquare,
    iconStyle: "bg-orange-100 text-orange-700",
    background: "bg-orange-50",
    border: "border-orange-100 hover:border-orange-400",
    accent: "text-orange-700",
  },
];

const inputStyle =
  "mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-900 placeholder:text-slate-500 transition focus:border-blue-500 focus:bg-white focus:outline-2 focus:outline-blue-500";

const labelStyle =
  "flex items-center gap-2 text-sm font-semibold text-slate-700";

export default function ContactUs() {

  const [submitted, setSubmitted] = useState(false);

  const [subject, setSubject] = useState("");

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>
  ) => {

    event.preventDefault();

    setSubmitted(true);

  };

  return (
    <section
      id="contact"
      className="relative isolate scroll-mt-28 overflow-hidden bg-slate-50 px-6 py-20 lg:py-28"
    >

      {/* Background Effects */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-0 -z-10 h-96 w-96 rounded-full bg-blue-100/70 blur-[120px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-violet-100/60 blur-[120px]"
      />

      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}

        <div className="mb-14 text-center">

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">

            <MessageSquare
              size={18}
              aria-hidden="true"
            />

            Contact Boom ERP

          </div>

          <h2 className="text-4xl font-bold leading-tight tracking-tight text-slate-900 md:text-5xl">

            Let&apos;s Connect.

            <span className="mt-2 block bg-linear-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">

              Let&apos;s Grow Together.

            </span>

          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-600">

            Have questions about Boom ERP? Discuss your business
            requirements, product enquiries and technical needs.

          </p>

        </div>

        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">

          {/* Left Side - Contact Options */}

          <div className="space-y-5">

            <div className="mb-7">

              <h3 className="text-3xl font-bold tracking-tight text-slate-900">

                How Can We Help You?

              </h3>

              <p className="mt-3 leading-7 text-slate-600">

                Select an enquiry type to get started.

              </p>

            </div>

            {contactOptions.map((option) => {

              const Icon = option.icon;

              const isSelected = subject === option.value;

              return (

                <button
                  key={option.value}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => {
                    setSubject(option.value);
                    setSubmitted(false);
                  }}
                  className={`group flex w-full items-start gap-4 rounded-2xl border p-5 text-left shadow-sm transition-all duration-300 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 md:gap-5 md:p-6 ${option.background} ${
                    isSelected
                      ? "border-blue-500 ring-2 ring-blue-100"
                      : option.border
                  }`}
                >

                  {/* Contact Icon */}

                  <div
                    className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl transition-colors ${
                      isSelected
                        ? "bg-blue-600 text-white"
                        : option.iconStyle
                    }`}
                  >

                    <Icon
                      size={28}
                      aria-hidden="true"
                    />

                  </div>

                  {/* Contact Information */}

                  <div className="min-w-0 flex-1">

                    <h4 className="text-xl font-bold text-slate-900">

                      {option.title}

                    </h4>

                    <p className="mt-2 text-sm leading-7 text-slate-600">

                      {option.description}

                    </p>

                  </div>

                  {/* Selection Indicator */}

                  {isSelected ? (

                    <CircleCheck
                      size={24}
                      aria-hidden="true"
                      className="shrink-0 text-blue-600"
                    />

                  ) : (

                    <ArrowRight
                      size={20}
                      aria-hidden="true"
                      className={`shrink-0 transition-transform motion-safe:group-hover:translate-x-1 ${option.accent}`}
                    />

                  )}

                </button>

              );

            })}

            {/* Premium Demo CTA */}

            <div className="relative isolate overflow-hidden rounded-3xl bg-linear-to-br from-slate-950 via-blue-950 to-indigo-900 p-7 text-white shadow-xl">

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 -z-10 h-56 w-56 rounded-full bg-blue-500/25 blur-3xl"
              />

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-blue-300">

                <MonitorPlay
                  size={28}
                  aria-hidden="true"
                />

              </div>

              <h4 className="mt-5 text-2xl font-bold">

                Interested in Boom ERP?

              </h4>

              <p className="mt-3 leading-7 text-slate-300">

                Discover our ERP solutions through a personalized
                product demonstration.

              </p>

              <Link
                href="/#demo"
                className="group mt-6 inline-flex items-center gap-3 rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300"
              >

                Request Free Demo

                <ArrowRight
                  size={19}
                  aria-hidden="true"
                  className="transition-transform motion-safe:group-hover:translate-x-1"
                />

              </Link>

            </div>

          </div>

          {/* Right Side - Contact Form */}

          <div className="relative rounded-3xl border border-slate-200 bg-white p-6 shadow-xl md:p-10">

            {/* Gradient Top Line */}

            <div
              aria-hidden="true"
              className="absolute inset-x-8 top-0 h-1 rounded-b-full bg-linear-to-r from-blue-600 via-violet-500 to-orange-400"
            />

            <div className="mb-6">

              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">

                <MessageSquare
                  size={28}
                  aria-hidden="true"
                />

              </div>

              <h3 className="text-3xl font-bold tracking-tight text-slate-900">

                Send a Message

              </h3>

              <p className="mt-3 text-slate-600">

                Fields marked * are required.

              </p>

            </div>

            {/* Preview Notice */}

            <div
              id="contact-preview-notice"
              className="mb-7 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-amber-900"
            >

              <Info
                size={20}
                aria-hidden="true"
                className="mt-0.5 shrink-0"
              />

              <p className="text-sm leading-6">

                This is a preview form. Message delivery is not
                enabled yet. Please use sample information only.

              </p>

            </div>

            {/* Contact Form */}

            <form
              onSubmit={handleSubmit}
              onChange={() => setSubmitted(false)}
              aria-describedby="contact-preview-notice"
              className="space-y-6"
            >

              {/* Full Name */}

              <div>

                <label
                  htmlFor="contactName"
                  className={labelStyle}
                >

                  <UserRound
                    size={18}
                    aria-hidden="true"
                    className="text-blue-600"
                  />

                  Full Name *

                </label>

                <input
                  id="contactName"
                  name="fullName"
                  type="text"
                  placeholder="Enter your name"
                  autoComplete="name"
                  minLength={2}
                  maxLength={100}
                  pattern={".*\\S.*"}
                  required
                  className={inputStyle}
                />

              </div>

              {/* Email Address */}

              <div>

                <label
                  htmlFor="contactEmail"
                  className={labelStyle}
                >

                  <Mail
                    size={18}
                    aria-hidden="true"
                    className="text-blue-600"
                  />

                  Email Address *

                </label>

                <input
                  id="contactEmail"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="name@example.com"
                  required
                  className={inputStyle}
                />

              </div>

              {/* Subject */}

              <div>

                <label
                  htmlFor="subject"
                  className={labelStyle}
                >

                  <BriefcaseBusiness
                    size={18}
                    aria-hidden="true"
                    className="text-blue-600"
                  />

                  Subject *

                </label>

                <select
                  id="subject"
                  name="subject"
                  value={subject}
                  onChange={(event) => {
                    setSubject(event.target.value);
                    setSubmitted(false);
                  }}
                  required
                  className={inputStyle}
                >

                  <option value="" disabled>

                    Select subject

                  </option>

                  <option value="sales">

                    Sales Enquiry

                  </option>

                  <option value="support">

                    Technical Support

                  </option>

                  <option value="partnership">

                    Partnership Enquiry

                  </option>

                  <option value="general">

                    General Enquiry

                  </option>

                </select>

              </div>

              {/* Message */}

              <div>

                <label
                  htmlFor="contactMessage"
                  className={labelStyle}
                >

                  <MessageSquare
                    size={18}
                    aria-hidden="true"
                    className="text-blue-600"
                  />

                  Message *

                </label>

                <textarea
                  id="contactMessage"
                  name="message"
                  rows={5}
                  minLength={10}
                  maxLength={2000}
                  placeholder="Write your message here..."
                  required
                  className={`${inputStyle} resize-y`}
                />

              </div>

              {/* Submit Button */}

              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 px-6 py-4 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:from-blue-700 hover:to-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
              >

                <Send
                  size={20}
                  aria-hidden="true"
                />

                Validate Message

              </button>

              {/* Validation Result */}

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

                      This is a preview form. Your message
                      has not been sent or saved to a database.

                    </p>

                  </div>

                </div>

              )}

            </form>

          </div>

        </div>

      </div>

    </section>
  );
}