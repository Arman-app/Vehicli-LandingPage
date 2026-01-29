

'use client';

import React from "react";

export default function HowItWorks({ className = "" }: { className?: string }) {
  const steps = [
    {
      n: "01",
      title: "Find Your Mechanic",
      desc: "Browse mechanics on the map, check ratings and reviews.",
      icon: <SearchIcon />,
    },
    {
      n: "02",
      title: "Select Service",
      desc: "Choose the service you need or describe your issue.",
      icon: <ServiceIcon />,
    },
    {
      n: "03",
      title: "Book Appointment",
      desc: "Pick your vehicle type and available time slot.",
      icon: <CalendarIcon />,
    },
    {
      n: "04",
      title: "Chat & Coordinate",
      desc: "Send photos, ask questions, request mobile service.",
      icon: <ChatIcon />,
    },
    {
      n: "05",
      title: "Get It Done",
      desc: "Meet your mechanic and pay the agreed price.",
      icon: <CheckIcon />,
    },
  ];

  return (
    <section className={[ className].join(" ")}>
      <div className="mx-auto max-w-7xl px-6 py-24">
        {/* Header */}
        <div className="text-center">
          {/* <h2 className="text-5xl font-medium tracking-tight text-slate-900 sm:text-6xl">
            How it works
          </h2> */}
          <h2 className="mt-6 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
          How it works
          </h2>
            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-[#00A592]" />
          <p className="mt-4 text-base text-slate-500">
            Five simple steps to get started
          </p>
        </div>

        {/* Steps */}
        <div className="mt-20 grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          {steps.map((s) => (
            <div key={s.n} className="text-center">
              {/* number */}
              <div className="text-6xl font-light leading-none text-emerald-200">
                {s.n}
              </div>

              {/* icon */}
              <div className="mx-auto mt-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                {s.icon}
              </div>

              {/* title */}
              <div className="mt-6 text-base font-semibold text-slate-900">
                {s.title}
              </div>

              {/* desc */}
              <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-slate-500">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= ICONS ================= */

function SearchIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path
        d="M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M16.5 16.5 21 21"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ServiceIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path
        d="M4 6h16M4 12h16M4 18h10"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path
        d="M7 3v3M17 3v3"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M4.5 9H19.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M6.5 5.5h11A2.5 2.5 0 0 1 20 8v11a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 19V8a2.5 2.5 0 0 1 2.5-2.5Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChatIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path
        d="M7 18l-3 3V6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H7Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path
        d="M5 13l4 4L19 7"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
