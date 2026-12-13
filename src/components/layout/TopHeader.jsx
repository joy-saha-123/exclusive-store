"use client";

import { useState } from "react";
import Link from "next/link";

export default function TopHeader() {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState("English");

  return (
    <div className="h-12 w-full bg-black text-white">
      <div className="relative mx-auto flex h-full max-w-[1440px] items-center justify-center">
        {/* Center text */}
        <p className="text-sm leading-[21px]">
          Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!
          <Link
            href="/products"
            className="ml-2 font-semibold underline underline-offset-2"
          >
            ShopNow
          </Link>
        </p>

        {/* Language dropdown */}
        <div className="absolute right-[135px]">
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="flex cursor-pointer items-center gap-2 text-sm"
          >
            {lang}
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={`transition-transform ${open ? "rotate-180" : ""}`}
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>

          {open && (
            <ul className="absolute right-0 top-full z-10 mt-2 w-28 rounded bg-white text-black shadow">
              {["English", "বাংলা"].map((l) => (
                <li key={l}>
                  <button
                    type="button"
                    onClick={() => {
                      setLang(l);
                      setOpen(false);
                    }}
                    className="w-full cursor-pointer px-3 py-2 text-left text-sm hover:bg-gray-100"
                  >
                    {l}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}