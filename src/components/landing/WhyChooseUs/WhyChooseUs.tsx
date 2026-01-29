
'use client';

import React from "react";

export default function ProblemsAndTrustSideBySideBalanced({
  className = "",
}: {
  className?: string;
}) {
  return (
    <section className={["bg-white", className].join(" ")}>
      <div className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid items-stretch gap-14 lg:grid-cols-2 lg:gap-20">
          {/* ================= LEFT ================= */}
          <Column
            title="The old way is broken"
            subtitle="Traditional vehicle repair wastes your time, money, and patience."
          >
            <div className="mt-10 space-y-6">
              <Card
                tone="danger"
                title="Hidden costs & surprise charges"
                desc="You bring your vehicle in for one issue and end up with a bill that's double what you expected."
              />
              <Card
                tone="danger"
                title="Wasted time & uncertainty"
                desc="Calling around, waiting for callbacks, taking time off work just to get a simple quote."
              />
              <Card
                tone="danger"
                title="Zero transparency"
                desc="No idea what you're paying for, when it'll be done, or if you're getting a fair price."
              />
              <Card
                tone="danger"
                title="Communication breakdown"
                desc="Your mechanic never calls back, or you can't explain the problem without showing them."
              />
            </div>
          </Column>

          {/* ================= RIGHT ================= */}
          <Column
            title="Trust & transparency"
            subtitle="Our foundation — not just a feature."
          >
            <div className="mt-10 space-y-6">
              <Card
                tone="success"
                title="Price transparency"
                desc="See costs upfront or negotiate. You approve before work begins."
              />
              <Card
                tone="success"
                title="Mutual agreement"
                desc="Both parties confirm service details. Everything documented in-app."
              />
              <Card
                tone="success"
                title="Verified reviews"
                desc="Only completed bookings can leave feedback."
              />
              <Card
                tone="success"
                title="Secure platform"
                desc="Bank-level encryption protects your data and payments."
              />
            </div>
          </Column>
        </div>
      </div>
    </section>
  );
}

/* ================= SHARED COLUMN HEADER (same rhythm) ================= */

function Column({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="h-full">
      {/* header block with consistent height to balance both sides */}
      <div className="min-h-[108px]">
        <h2 className="text-4xl font-semibold tracking-tight text-slate-900">
          {title}
        </h2>
        <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">
          {subtitle}
        </p>
      </div>

      {children}
    </div>
  );
}

/* ================= CARD (used for both sides) ================= */

function Card({
  tone,
  title,
  desc,
}: {
  tone: "danger" | "success";
  title: string;
  desc: string;
}) {
  const isDanger = tone === "danger";

  return (
    <div className="flex gap-4 rounded-xl border border-slate-200 bg-slate-50 p-6">
      <div
        className={[
          "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
          isDanger ? "bg-red-50 text-red-600" : "bg-emerald-50 text-emerald-600",
        ].join(" ")}
      >
        {isDanger ? <XIcon /> : <CheckIcon />}
      </div>

      <div className="min-w-0">
        <div className="text-base font-semibold text-slate-900">{title}</div>
        <p className="mt-2 text-sm leading-6 text-slate-600">{desc}</p>
      </div>
    </div>
  );
}

/* ================= ICONS ================= */

function XIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path
        d="M7 7l10 10M17 7L7 17"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path
        d="M5 13l4 4L19 7"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
