import React from "react";
import { Monitor } from "lucide-react";
import Navbar from "@/src/components/Navbar";
import Login from "@/src/components/Admin/Login";
const page = () => {
  return (
    <>
      {/* Mobile / Tablet Screen */}
      <div className="min-h-screen w-full flex lg:hidden items-center justify-center bg-linear-to-br from-[#fff1eb] via-white to-[#ace0f9] px-6 py-12">
        <div className="w-full max-w-md text-center">
          {/* Icon */}
          <div className="mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-2xl border border-white/80 bg-white/70 shadow-lg shadow-slate-200/40 backdrop-blur">
            <Monitor className="h-9 w-9 text-slate-800" strokeWidth={1.6} />
          </div>

          {/* Content */}
          <span className="mb-4 inline-flex items-center rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-xs font-medium tracking-wide text-slate-600">
            DESKTOP EXPERIENCE
          </span>

          <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            A bigger screen,
            <br />a better experience.
          </h1>

          <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-slate-600 sm:text-base">
            Our admin dashboard is designed for desktop screens. Please switch
            to a PC or laptop to access your account and manage everything
            seamlessly.
          </p>

          {/* Footer */}
          <div className="mt-8 flex items-center justify-center gap-2 text-xs text-slate-500">
            <Monitor size={14} />
            <span>Available on desktop and laptop</span>
          </div>
        </div>
      </div>

      {/* Desktop Login */}
      <div className="w-screen h-screen hidden lg:flex flex-col justify-center items-center bg-linear-to-t from-[#fff1eb] to-[#ace0f9] lg:px-16 lg:py-5">
        <Navbar />
        <Login />
      </div>
    </>
  );
};

export default page;
