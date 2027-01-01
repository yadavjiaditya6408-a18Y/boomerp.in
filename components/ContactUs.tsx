"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";

import {
  BriefcaseBusiness,
  Headset,
  Handshake,
  MessageSquare,
  Send,
  CircleCheck,
  ArrowRight,
  Info,
  MapPin,
  Phone,
  Mail,
  Building2,
} from "lucide-react";

/* Contact Categories */

const contactOptions = [
  {
    title: "Sales Inquiry",
    description:
      "Explore our ERP products and discuss the right solution for your business.",
    value: "sales",
    icon: BriefcaseBusiness,
    button: "Talk to Sales",
  },
  {
    title: "Customer Support",
    description:
      "Get guidance regarding ERP functionality, implementation and technical requirements.",
    value: "support",
    icon: Headset,
    button: "Support Enquiry",
  },
  {
    title: "Partner Inquiry",
    description:
      "Explore business collaboration and partnership opportunities with Boom ERP.",
    value: "partnership",
    icon: Handshake,
    button: "Get in Touch",
  },
  {
    title: "General Inquiry",
    description:
      "Contact us for general questions and additional business information.",
    value: "general",
    icon: MessageSquare,
    button: "Contact Us",
  },
];

/* Office Information */

type Office = {
  name: string;
  country: string;
  flag: string;
  address: string;
  phone: string;
  email: string;
};

/*
  Add confirmed company office details here.
  The section stays hidden while this array is empty.
*/

const offices: Office[] = [];

/* Form Styles */

const inputStyle =
  "w-full min-w-0 rounded-xl border border-[#CFDCE8] bg-white px-4 py-3.5 text-sm text-[#17345A] placeholder:text-slate-400 transition-all duration-300 focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/10";

const labelStyle =
  "mb-2 block text-sm font-semibold text-[#17345A]";

/* Component */

export default function ContactUs({
  standalone = false,
}: {
  standalone?: boolean;
}) {
  const [submitted, setSubmitted] = useState(false);
  const [subject, setSubject] = useState("");

  const formRef = useRef<HTMLFormElement>(null);
  const subjectRef = useRef<HTMLSelectElement>(null);

  const Heading = standalone ? "h1" : "h2";
  const Subheading = standalone ? "h2" : "h3";

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    setSubmitted(true);
  };

  const selectInquiry = (value: string) => {
    setSubject(value);
    setSubmitted(false);

    subjectRef.current?.focus({
      preventScroll: true,
    });

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    formRef.current?.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <section
      id="contact"
      className="scroll-mt-28 overflow-hidden bg-white"
    >

      {/* Hero and Contact Form */}

      <div className="relative isolate overflow-hidden bg-linear-to-b from-[#DCEAF5] via-[#EFF5FA] to-white px-5 pb-16 pt-16 md:px-8 lg:pb-24 lg:pt-20">

        {/* Background Decorations */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(#8BA9C2 1.3px, transparent 1.3px)",
            backgroundSize: "22px 22px",
            maskImage:
              "linear-gradient(to bottom, black, transparent 65%)",
          }}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-16 -z-10 h-96 w-96 rounded-full bg-blue-200/50 blur-[100px]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 top-24 -z-10 h-96 w-96 rounded-full bg-amber-100/70 blur-[100px]"
        />

        <div className="mx-auto max-w-7xl">

          {/* Hero Heading */}

          <div className="boom-contact-reveal mx-auto mb-12 max-w-4xl text-center lg:mb-16">

            <div className="mx-auto mb-6 h-1.5 w-16 rounded-full bg-[#FFD447]" />

            <Heading className="text-4xl font-bold leading-tight tracking-tight text-[#17345A] md:text-6xl lg:text-7xl">

              Get in Touch

            </Heading>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#486681] md:text-lg">

              Have questions about Boom ERP? Explore
              our business solutions, discuss your
              requirements and find the right ERP
              technology for your organization.

            </p>

          </div>

          {/* Contact Form Card */}

          <div className="boom-contact-reveal grid overflow-hidden rounded-[26px] border border-white bg-white shadow-[0_20px_60px_rgba(23,52,90,0.12)] lg:grid-cols-[0.85fr_1.15fr]">

            {/* Left Side - Corporate Photograph */}

            <div className="group relative isolate flex min-h-[340px] flex-col justify-end overflow-hidden bg-[#17345A] p-7 md:p-10 lg:min-h-full">

              <Image
                src="/images/hero.png"
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="-z-20 object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
              />

              {/* Navy Gradient Overlay */}

              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-linear-to-t from-[#0A203B] via-[#17345A]/65 to-[#17345A]/5"
              />

              <div className="max-w-md text-white">

                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/15 backdrop-blur-md">

                  <Building2
                    size={28}
                    aria-hidden="true"
                    className="text-[#FFD447]"
                  />

                </div>

                <Subheading className="text-3xl font-bold leading-tight md:text-4xl">

                  Let&apos;s Build a Smarter Business.

                </Subheading>

                <p className="mt-5 text-base leading-7 text-blue-50">

                  Discover how integrated ERP solutions
                  can connect your teams, simplify
                  operations and support business growth.

                </p>

                <Link
                  href="/#demo"
                  className="group inline-flex items-center gap-3 rounded-xl bg-[#FFD447] px-6 py-3.5 font-bold text-[#17345A] transition-colors hover:bg-[#F4C32D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >

                  Request Free Demo

                  <ArrowRight
                    size={20}
                    aria-hidden="true"
                    className="transition-transform motion-safe:group-hover:translate-x-1"
                  />

                </Link>

              </div>

            </div>

            {/* Right Side - Contact Form */}

            <div className="p-6 sm:p-8 lg:p-12">

              <Subheading className="text-3xl font-bold tracking-tight text-[#17345A] md:text-4xl">

                Send Us an Enquiry

              </Subheading>

              <p className="mt-3 text-sm leading-6 text-slate-600">

                Complete the form below to describe
                your business requirements.

              </p>

              {/* Preview Notice */}

              <div
                id="contact-preview-notice"
                className="mt-6 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-amber-900"
              >

                <Info
                  size={18}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0"
                />

                <p className="text-xs leading-5">

                  Preview mode. Please use sample
                  information only. Message delivery
                  is not enabled yet.

                </p>

              </div>

              <form
                ref={formRef}
                onSubmit={handleSubmit}
                onChange={() => setSubmitted(false)}
                aria-describedby="contact-preview-notice"
                className="mt-6 scroll-mt-32 space-y-5"
              >

                {/* Full Name */}

                <div>

                  <label
                    htmlFor="contactName"
                    className={labelStyle}
                  >
                    Your Name *
                  </label>

                  <input
                    id="contactName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    placeholder="Enter your full name"
                    minLength={2}
                    maxLength={100}
                    pattern={".*\\S.*"}
                    required
                    className={inputStyle}
                  />

                </div>

                {/* Email */}

                <div>

                  <label
                    htmlFor="contactEmail"
                    className={labelStyle}
                  >
                    Your Email ID *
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

                {/* Phone Number */}

                <div>

                  <label
                    htmlFor="contactPhone"
                    className={labelStyle}
                  >
                    Phone Number (Optional)
                  </label>

                  <input
                    id="contactPhone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="e.g. +919876543210"
                    pattern={"\\+?[0-9]{7,15}"}
                    title="Enter 7 to 15 digits with an optional leading +"
                    maxLength={16}
                    className={inputStyle}
                  />

                </div>

                {/* Company and Users */}

                <div className="grid gap-5 sm:grid-cols-2">

                  <div>

                    <label
                      htmlFor="contactCompany"
                      className={labelStyle}
                    >
                      Company Name
                    </label>

                    <input
                      id="contactCompany"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      placeholder="Your company"
                      maxLength={150}
                      className={inputStyle}
                    />

                  </div>

                  <div>

                    <label
                      htmlFor="contactUsers"
                      className={labelStyle}
                    >
                      Number of Users
                    </label>

                    <input
                      id="contactUsers"
                      name="numberOfUsers"
                      type="number"
                      min={1}
                      step={1}
                      placeholder="e.g. 50"
                      className={inputStyle}
                    />

                  </div>

                </div>

                {/* Subject */}

                <div>

                  <label
                    htmlFor="contactSubject"
                    className={labelStyle}
                  >
                    Enquiry Type *
                  </label>

                  <select
                    ref={subjectRef}
                    id="contactSubject"
                    name="subject"
                    value={subject}
                    onChange={(event) =>
                      setSubject(event.target.value)
                    }
                    required
                    className={inputStyle}
                  >

                    <option value="" disabled>
                      Select enquiry type
                    </option>

                    {contactOptions.map((option) => (
                      <option
                        key={option.value}
                        value={option.value}
                      >
                        {option.title}
                      </option>
                    ))}

                  </select>

                </div>

                {/* Message */}

                <div>

                  <label
                    htmlFor="contactMessage"
                    className={labelStyle}
                  >
                    Your Message *
                  </label>

                  <textarea
                    id="contactMessage"
                    name="message"
                    rows={4}
                    minLength={10}
                    maxLength={2000}
                    placeholder="Tell us how we can help..."
                    required
                    className={`${inputStyle} resize-y`}
                  />

                </div>

                {/* Submit Button */}

                <button
                  type="submit"
                  className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#17345A] px-6 py-4 font-bold text-white transition-all duration-300 hover:bg-[#244D7A] hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#17345A]"
                >

                  <Send
                    size={19}
                    aria-hidden="true"
                  />

                  Validate Enquiry

                  <ArrowRight
                    size={19}
                    aria-hidden="true"
                    className="transition-transform motion-safe:group-hover:translate-x-1"
                  />

                </button>

                {/* Validation Result */}

                {submitted && (

                  <div
                    role="status"
                    className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-800"
                  >

                    <CircleCheck
                      size={22}
                      aria-hidden="true"
                      className="shrink-0"
                    />

                    <div>

                      <p className="font-semibold">

                        Validation successful!

                      </p>

                      <p className="mt-2 text-sm leading-6">

                        Your sample enquiry passed
                        validation. No message has
                        been sent or saved.

                      </p>

                    </div>

                  </div>

                )}

              </form>

            </div>

          </div>

        </div>

      </div>

      {/* Our Offices - Shows Only Confirmed Data */}

      {offices.length > 0 && (

        <div className="mx-auto max-w-7xl px-6 py-16 lg:py-20">

          <Subheading className="text-center text-4xl font-bold text-[#17345A] md:text-5xl">

            Our Offices

          </Subheading>

          <div className="mt-12 grid gap-6 md:grid-cols-2">

            {offices.map((office) => (

              <article
                key={`${office.name}-${office.address}`}
                className="rounded-3xl border border-[#D9E5EE] bg-[#EDF4FA] p-7 transition-shadow duration-300 hover:shadow-lg md:p-9"
              >

                <div className="flex items-center justify-between gap-4">

                  <div className="text-2xl font-extrabold text-[#17345A]">

                    Boom
                    <span className="ml-1 text-[#D98B16]">
                      ERP
                    </span>

                  </div>

                  <span
                    className="text-4xl"
                    aria-label={office.country}
                  >
                    {office.flag}
                  </span>

                </div>

                <h3 className="mt-7 text-xl font-bold text-[#17345A]">

                  {office.name}

                </h3>

                <p className="mt-5 flex items-start gap-3 text-sm leading-7 text-[#486681]">

                  <MapPin
                    size={20}
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-[#17345A]"
                  />

                  {office.address}

                </p>

                <a
                  href={`tel:${office.phone.replace(/\s/g, "")}`}
                  className="mt-4 flex items-center gap-3 text-sm font-medium text-[#17345A] hover:underline"
                >

                  <Phone
                    size={18}
                    aria-hidden="true"
                  />

                  {office.phone}

                </a>

                <a
                  href={`mailto:${office.email}`}
                  className="mt-3 flex items-center gap-3 break-all text-sm font-medium text-[#17345A] hover:underline"
                >

                  <Mail
                    size={18}
                    aria-hidden="true"
                    className="shrink-0"
                  />

                  {office.email}

                </a>

              </article>

            ))}

          </div>

        </div>

      )}

      {/* Contact Categories */}

      <div className="mx-auto max-w-[1400px] px-6 pb-20 pt-6 lg:pb-24">

        <div className="mb-10 text-center">

          <Subheading className="text-3xl font-bold tracking-tight text-[#17345A] md:text-4xl">

            How Can We Help You?

          </Subheading>

          <p className="mt-3 text-base leading-7 text-slate-600">

            Choose the type of enquiry that matches
            your requirements.

          </p>

        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {contactOptions.map((option) => {

            const Icon = option.icon;

            const isSelected =
              subject === option.value;

            return (

              <article
                key={option.value}
                className={`group flex h-full flex-col rounded-2xl border p-6 transition-all duration-300 motion-safe:hover:-translate-y-1 hover:shadow-lg ${
                  isSelected
                    ? "border-[#17345A] bg-[#E2EEF8] ring-2 ring-[#17345A]/10"
                    : "border-[#DCE6EE] bg-[#F0F5FA]"
                }`}
              >

                {/* Compact Icon */}

                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl transition-all duration-300 ${
                    isSelected
                      ? "bg-[#17345A] text-white"
                      : "bg-white text-[#17345A] group-hover:bg-[#17345A] group-hover:text-white"
                  }`}
                >

                  <Icon
                    size={24}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />

                </div>

                <h3 className="mt-5 text-xl font-bold text-[#17345A]">

                  {option.title}

                </h3>

                <p className="mb-6 mt-3 text-sm leading-7 text-[#486681]">

                  {option.description}

                </p>

                <button
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() =>
                    selectInquiry(option.value)
                  }
                  className="mt-auto inline-flex items-center justify-center gap-2 rounded-lg bg-[#FFD447] px-4 py-3 text-sm font-bold text-[#17345A] transition-colors duration-300 hover:bg-[#F4C32D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#17345A]"
                >

                  {option.button}

                  {isSelected ? (
                    <CircleCheck
                      size={17}
                      aria-hidden="true"
                    />
                  ) : (
                    <ArrowRight
                      size={17}
                      aria-hidden="true"
                    />
                  )}

                </button>

              </article>

            );
          })}

        </div>

      </div>

      {/* Animations */}

      <style>{`

        @keyframes boom-contact-enter {

          from {
            opacity: 0;
            transform: translateY(24px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }

        }

        .boom-contact-reveal {
          animation: boom-contact-enter 0.85s ease-out both;
        }

        @media (prefers-reduced-motion: reduce) {

          .boom-contact-reveal {
            animation: none !important;
          }

        }

      `}</style>

    </section>
  );
}