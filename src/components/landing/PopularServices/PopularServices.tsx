

'use client';

import React from "react";
import Image from "next/image";

export default function BuiltForConvenience({
  className = "",
}: {
  className?: string;
}) {
  return (
    <section className={["bg-white", className].join(" ")}>
      <div className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* ================= LEFT CONTENT ================= */}
          <div>
            {/* badge */}
            <div className="inline-flex rounded-xl bg-emerald-50 px-4 py-1 text-xs font-semibold text-emerald-700">
              SMART FEATURES
            </div>

            <h2 className="mt-6 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
              Built for your convenience
            </h2>
            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-[#00A592]" />


            <p className="mt-6 max-w-lg text-base leading-7 text-slate-600">
              Every feature designed to save you time and give you peace of mind.
            </p>

            <div className="mt-12 space-y-10">
              <Feature
                n="01"
                title="Real-time notifications"
                desc="Get instant updates when mechanics accept your booking or send messages."
              />
              <Feature
                n="02"
                title="Multi-vehicle profiles"
                desc="Save all your vehicles and switch between them with a single tap."
              />
              <Feature
                n="03"
                title="Payment protection"
                desc="Secure in-app payments with price guarantees and dispute resolution."
              />
            </div>
          </div>

          {/* ================= RIGHT IMAGE + CTA ================= */}
          <div className="relative flex flex-col items-center">
            <div className="relative">
              {/* background soft shape */}
              <div className="absolute -inset-6 rounded-3xl bg-slate-100" />

              <Image
                src="/pic.png"
                alt="App preview"
                width={740}
                height={520}
                className="relative rounded-3xl shadow-2xl"
                priority
              />
            </div>

            {/* CTA BUTTON */}
            <a
              href="https://app.vehicli.com"
              className="
                group mt-12 inline-flex items-center gap-2
                rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600
                px-10 py-4 text-base font-semibold text-white
                shadow-lg shadow-emerald-500/30
                transition-all duration-300
                hover:-translate-y-0.5 hover:shadow-xl hover:shadow-emerald-500/40
                active:translate-y-0
              "
            >
              Booking now
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}

/* ================= FEATURE ITEM ================= */

function Feature({
  n,
  title,
  desc,
}: {
  n: string;
  title: string;
  desc: string;
}) {
  return (
    <div className="flex gap-5">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700 font-semibold">
        {n}
      </div>
      <div>
        <div className="text-base font-semibold text-slate-900">
          {title}
        </div>
        <p className="mt-2 max-w-md text-sm leading-6 text-slate-600">
          {desc}
        </p>
      </div>
    </div>
  );
}
