"use client";

import Image from "next/image";
import { useState } from "react";

const customerLogos = [
  { name: "", src: "/images/customers/client-01.png" },
  { name: "", src: "/images/customers/client-02.png" },
  { name: "", src: "/images/customers/client-03.png" },
  { name: "", src: "/images/customers/client-04.png" },
  { name: "", src: "/images/customers/client-05.png" },
  { name: "", src: "/images/customers/client-06.png" },
  { name: "", src: "/images/customers/client-07.png" },
  { name: "", src: "/images/customers/client-08.png" },
  { name: "", src: "/images/customers/client-09.png" },
  { name: "", src: "/images/customers/client-10.png" },
  { name: "", src: "/images/customers/client-11.png" },
  { name: "", src: "/images/customers/client-12.png" },
].filter((logo) => logo.name.trim() !== "");

export default function CustomerLogoStrip() {
  const [paused, setPaused] = useState(false);

  if (customerLogos.length === 0) return null;

  const moving = customerLogos.length >= 9;

  return (
    <section
      aria-label="Boom ERP customers"
      className="overflow-hidden bg-white py-12 lg:py-16"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-8">

        <div className="boom-logo-window overflow-hidden">

          <div
            className={
              moving
                ? `boom-logo-track flex w-max ${
                    paused ? "is-paused" : ""
                  }`
                : "flex flex-wrap justify-center"
            }
          >

            {Array.from(
              { length: moving ? 2 : 1 },
              (_, copy) => (
                <ul
                  key={copy}
                  aria-hidden={
                    copy === 1 ? true : undefined
                  }
                  className={
                    moving
                      ? "boom-logo-group flex shrink-0 items-center"
                      : "flex flex-wrap items-center justify-center"
                  }
                >
                  {customerLogos.map((logo) => (
                    <li
                      key={logo.src}
                      className="flex h-[110px] w-[160px] shrink-0 items-center justify-center px-4 lg:w-[176px]"
                    >
                      <Image
                        src={logo.src}
                        alt={copy === 1 ? "" : logo.name}
                        width={144}
                        height={76}
                        className="h-[76px] w-[144px] object-contain grayscale opacity-75 transition-[filter,opacity] duration-300 hover:grayscale-0 hover:opacity-100"
                      />
                    </li>
                  ))}
                </ul>
              )
            )}

          </div>

        </div>

        {moving && (
          <div className="mt-1 flex justify-end motion-reduce:hidden">
            <button
              type="button"
              onClick={() =>
                setPaused((value) => !value)
              }
              className="rounded px-2 py-1 text-xs text-slate-500 hover:text-[#17345A] focus-visible:outline-2 focus-visible:outline-[#17345A]"
              aria-label={
                paused
                  ? "Resume logo scrolling"
                  : "Pause logo scrolling"
              }
            >
              {paused ? "Resume" : "Pause"}
            </button>
          </div>
        )}

      </div>

      <style>{`
        @keyframes boomLogoScroll {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(-50%);
          }
        }

        .boom-logo-track {
          animation: boomLogoScroll 38s linear infinite;
        }

        .boom-logo-window:hover .boom-logo-track,
        .boom-logo-track.is-paused {
          animation-play-state: paused;
        }

        @media (prefers-reduced-motion: reduce) {
          .boom-logo-track {
            animation: none;
            width: 100%;
          }

          .boom-logo-group {
            flex-wrap: wrap;
            justify-content: center;
            width: 100%;
          }

          .boom-logo-group[aria-hidden="true"] {
            display: none;
          }
        }
      `}</style>

    </section>
  );
}