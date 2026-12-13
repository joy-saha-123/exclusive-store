"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function TopHeader() {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState("English");
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handleOutside);
    window.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("keydown", handleEsc);
    };
  }, []);

  return (
    <header className="w-full bg-black text-white">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-center gap-2 px-3 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6 lg:relative lg:min-h-12 lg:justify-center lg:px-8 lg:py-2">
        {/* Promo text */}
        <p className="w-full text-center text-[11px] leading-[1.45] text-white sm:w-auto sm:text-left sm:text-xs sm:leading-5 lg:pr-28 lg:text-center lg:text-sm">
          <span>
            Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!
          </span>
          <Link
            href="/products"
            className="ml-1.5 inline-block font-semibold text-white underline underline-offset-2 transition hover:text-gray-200 sm:ml-2"
          >
            ShopNow
          </Link>
        </p>

        {/* Language dropdown */}
        <div
          ref={dropdownRef}
          className="relative z-30 flex shrink-0 items-center justify-center lg:absolute lg:right-8 xl:right-[135px]"
        >
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen((prev) => !prev)}
            className="flex cursor-pointer items-center gap-1 rounded border border-white/25 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-white transition hover:bg-white/15 sm:gap-1.5 sm:border-0 sm:bg-transparent sm:px-1.5 sm:py-0.5 sm:text-xs lg:text-sm"
          >
            <span>{lang}</span>
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={`h-3.5 w-3.5 transition-transform sm:h-4 sm:w-4 ${
                open ? "rotate-180" : ""
              }`}
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>

          {open && (
            <ul className="absolute left-1/2 top-full z-50 mt-2 w-28 -translate-x-1/2 rounded bg-white py-1 text-black shadow-lg sm:left-auto sm:right-0 sm:translate-x-0">
              {["English", "বাংলা"].map((l) => (
                <li key={l}>
                  <button
                    type="button"
                    onClick={() => {
                      setLang(l);
                      setOpen(false);
                    }}
                    className="w-full cursor-pointer px-3 py-2 text-left text-xs transition hover:bg-gray-100 sm:text-sm"
                  >
                    {l}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </header>
  );
}