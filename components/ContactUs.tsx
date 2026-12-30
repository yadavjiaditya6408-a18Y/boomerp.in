"use client";

import { useState } from "react";
import type { FormEvent } from "react";

import {
  BriefcaseBusiness,
  Headset,
  MessageSquare,
  Send,
  CircleCheck,
} from "lucide-react";

const contactOptions = [
  {
    title: "Sales Enquiries",
    description:
      "Discuss ERP products and suitable solutions for your business.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Technical Support",
    description:
      "Ask questions about ERP features and technical requirements.",
    icon: Headset,
  },
  {
    title: "General Enquiries",
    description:
      "Contact us for general information and business enquiries.",
    icon: MessageSquare,
  },
];

const inputStyle =
  "mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 focus:border-teal-600 focus:outline-2 focus:outline-teal-600";

export default function ContactUs() {

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {

    event.preventDefault();

    setSubmitted(true);

  };

  return (
    <section
      id="contact"
      className="scroll-mt-28 bg-slate-50 px-6 py-20"
    >

      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}

        <div className="mb-14 text-center">

          <h2 className="text-3xl font-bold text-slate-900 md:text-5xl">

            Let&apos;s Get in Touch

          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-600">

            Have questions about Boom ERP? Tell us about your
            business requirements and enquiries.

          </p>

        </div>

        <div className="grid items-start gap-12 lg:grid-cols-2">

          {/* Left Side - Contact Options */}

          <div className="space-y-6">

            <h3 className="mb-6 text-3xl font-bold text-slate-900">

              How Can We Help You?

            </h3>

            {contactOptions.map((option) => {

              const Icon = option.icon;

              return (

                <article
                  key={option.title}
                  className="flex items-start gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >

                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-700">

                    <Icon size={30} />

                  </div>

                  <div>

                    <h4 className="mb-2 text-xl font-bold text-slate-900">

                      {option.title}

                    </h4>

                    <p className="leading-7 text-slate-600">

                      {option.description}

                    </p>

                  </div>

                </article>

              );
            })}

            {/* Demo Link */}

            <div className="rounded-2xl bg-teal-100 p-6">

              <h4 className="mb-3 text-xl font-bold text-teal-900">

                Interested in Boom ERP?

              </h4>

              <p className="mb-4 leading-7 text-teal-900">

                Explore our ERP solutions through a product demonstration.

              </p>

              <a
                href="#demo"
                className="inline-block rounded-lg bg-teal-800 px-5 py-3 font-semibold text-white hover:bg-teal-900"
              >

                Request Free Demo

              </a>

            </div>

          </div>

          {/* Right Side - Contact Form */}

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-md md:p-10">

            <h3 className="mb-3 text-3xl font-bold text-slate-900">

              Send a Message

            </h3>

            <p className="mb-8 text-slate-600">

              Fields marked * are required.

            </p>

            <form
              onSubmit={handleSubmit}
              onChange={() => setSubmitted(false)}
              className="space-y-6"
            >

              {/* Full Name */}

              <div>

                <label
                  htmlFor="contactName"
                  className="font-semibold text-slate-700"
                >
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
                  pattern=".*\S.*"
                  required
                  className={inputStyle}
                />

              </div>

              {/* Email Address */}

              <div>

                <label
                  htmlFor="contactEmail"
                  className="font-semibold text-slate-700"
                >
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
                  className="font-semibold text-slate-700"
                >
                  Subject *
                </label>

                <select
                  id="subject"
                  name="subject"
                  defaultValue=""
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
                  className="font-semibold text-slate-700"
                >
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
                  className={inputStyle}
                />

              </div>

              {/* Submit Button */}

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 rounded-lg bg-teal-800 px-6 py-4 font-semibold text-white transition hover:bg-teal-900"
              >

                <Send size={20} />

                Send Message

              </button>

              {/* Validation Success Message */}

              {submitted && (

                <div
                  role="status"
                  className="flex items-start gap-3 rounded-xl border border-green-300 bg-green-50 p-4 text-green-800"
                >

                  <CircleCheck size={24} className="shrink-0" />

                  <div>

                    <p className="font-semibold">
                      Validation successful!
                    </p>

                    <p className="mt-1 text-sm">
                      This is a demo form. Your message has not
                      been sent or saved yet.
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