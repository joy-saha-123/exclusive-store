"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const CATEGORIES = [
  {
    name: "Woman’s Fashion",
    href: "/products?category=Woman's%20Fashion",
    sub: [
      { name: "Dresses", href: "/category/women/dresses" },
      { name: "Sarees", href: "/category/women/sarees" },
      { name: "Tops & Tees", href: "/category/women/tops" },
      { name: "Kurtis", href: "/category/women/kurtis" },
      { name: "Jeans & Pants", href: "/category/women/pants" },
    ],
  },
  {
    name: "Men’s Fashion",
    href: "/products?category=Men's%20Fashion",
    sub: [
      { name: "Shirts", href: "/category/men/shirts" },
      { name: "T-Shirts", href: "/category/men/t-shirts" },
      { name: "Panjabi", href: "/category/men/panjabi" },
      { name: "Jeans & Pants", href: "/category/men/pants" },
      { name: "Jackets", href: "/category/men/jackets" },
    ],
  },
  { name: "Electronics", href: "/category/electronics" },
  { name: "Home & Lifestyle", href: "/category/home-lifestyle" },
  { name: "Medicine", href: "/category/medicine" },
  { name: "Sports & Outdoor", href: "/category/sports" },
  { name: "Baby’s & Toys", href: "/category/toys" },
  { name: "Groceries & Pets", href: "/category/groceries" },
  { name: "Health & Beauty", href: "/category/beauty" },
];

function Arrow({ open }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`transition-transform duration-200 ${open ? "rotate-90" : ""}`}
    >
      <path d="M9 6l6 6-6 6" />
    </svg>
  );
}

function ChevronDown({ open }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export default function HeroSection() {
  const [openIndex, setOpenIndex] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const sidebarRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (sidebarRef.current && !sidebarRef.current.contains(e.target)) {
        setOpenIndex(null);
      }
    };

    const handleEsc = (e) => {
      if (e.key === "Escape") {
        setOpenIndex(null);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    window.addEventListener("keydown", handleEsc);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      window.removeEventListener("keydown", handleEsc);
    };
  }, []);

  const toggle = (i) => {
    setOpenIndex((prev) => (prev === i ? null : i));
  };

  const closeAll = () => {
    setOpenIndex(null);
    setMobileOpen(false);
  };

  return (
    <section className="mx-auto max-w-[1170px] px-4">
      <div className="flex flex-col gap-4 md:flex-row md:gap-6">
        {/* Left: Category Sidebar + Dropdown */}
        <aside
          ref={sidebarRef}
          className="relative w-full shrink-0 border-black/20 pt-3 sm:pt-4 md:w-[217px] md:border-r md:pt-10"
        >
          {/* Mobile only: button to show / hide the category list */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            className="flex w-full cursor-pointer items-center justify-between rounded-md border border-black/15 bg-white px-4 py-3 text-left text-sm font-medium text-black shadow-2xs transition hover:border-black/30 md:hidden"
          >
            <span>Categories</span>
            <ChevronDown open={mobileOpen} />
          </button>

          <ul
            className={`mt-2 flex-col gap-1 rounded-md border border-black/10 bg-white p-2 md:mt-0 md:flex md:rounded-none md:border-0 md:bg-transparent md:p-0 ${
              mobileOpen ? "flex" : "hidden"
            }`}
          >
            {CATEGORIES.map((cat, i) => {
              const isOpen = openIndex === i;
              const hasSub = Array.isArray(cat.sub) && cat.sub.length > 0;

              return (
                <li key={cat.name} className="relative">
                  {hasSub ? (
                    <>
                      <div className="flex items-center justify-between pr-2 md:pr-4">
                        <Link
                          href={cat.href}
                          onClick={closeAll}
                          className="flex-1 py-2 text-left text-sm text-black transition hover:text-[#DB4444] md:text-base"
                        >
                          {cat.name}
                        </Link>

                        <button
                          type="button"
                          onClick={() => toggle(i)}
                          aria-expanded={isOpen}
                          aria-label={`${cat.name} subcategories`}
                          className="flex h-7 w-7 cursor-pointer items-center justify-center rounded text-black transition hover:bg-[#F5F5F5]"
                        >
                          <Arrow open={isOpen} />
                        </button>
                      </div>

                      {isOpen && (
                        <div className="z-30 mb-2 ml-3 mt-1 border-l border-black/20 pl-4 md:absolute md:left-full md:top-0 md:mb-0 md:ml-2 md:mt-0 md:w-52 md:rounded md:border md:border-black/15 md:bg-white md:p-3 md:pl-3 md:shadow-lg">
                          <p className="mb-1.5 hidden text-xs font-semibold text-black/50 md:block">
                            {cat.name}
                          </p>
                          <ul className="flex flex-col gap-1">
                            {cat.sub.map((s) => (
                              <li key={s.name}>
                                <Link
                                  href={s.href}
                                  onClick={closeAll}
                                  className="block rounded px-2 py-1.5 text-sm text-black/80 transition hover:bg-[#F5F5F5] hover:text-[#DB4444]"
                                >
                                  {s.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      href={cat.href}
                      onClick={closeAll}
                      className="block py-2 pr-4 text-sm text-black transition hover:text-[#DB4444] md:text-base"
                    >
                      {cat.name}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </aside>

        {/* Right: Banner */}
        <div className="flex-1 overflow-hidden rounded-lg bg-black md:mt-10 md:rounded-none md:bg-transparent">
          <Link
            href="/products"
            aria-label="Shop iPhone 14 Series - Up to 10% off Voucher"
            className="group block w-full overflow-hidden rounded-lg md:rounded-none"
          >
            <Image
              src="/banner.png"
              alt="iPhone 14 Series - Up to 10% off Voucher"
              width={892}
              height={344}
              className="aspect-16/9 max-h-[240px] w-full object-contain transition duration-300 group-hover:scale-[1.015] group-hover:opacity-95 sm:max-h-[300px] sm:object-cover md:aspect-auto md:max-h-none md:h-auto md:object-contain"
              priority
            />
          </Link>
        </div>
      </div>
    </section>
  );
}