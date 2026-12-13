"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const CATEGORIES = [
  {
    name: "Woman's Fashion",
    subcategories: ["Dresses", "Tops & Tees", "Shoes", "Bags & Accessories"],
  },
  {
    name: "Men's Fashion",
    subcategories: ["Shirts", "T-Shirts", "Jackets", "Sneakers"],
  },
  {
    name: "Electronics",
    subcategories: ["Smartphones", "Laptops", "Headphones", "Gaming"],
  },
  {
    name: "Home & Lifestyle",
    subcategories: ["Furniture", "Lighting", "Decor", "Kitchen"],
  },
  {
    name: "Medicine",
    subcategories: ["First Aid", "Supplements", "Personal Care"],
  },
  {
    name: "Sports & Outdoor",
    subcategories: ["Fitness", "Football", "Cycling", "Camping"],
  },
  {
    name: "Baby's & Toys",
    subcategories: ["Toys", "Baby Care", "Kids Clothing"],
  },
  {
    name: "Groceries & Pets",
    subcategories: ["Snacks", "Beverages", "Pet Food", "Pet Supplies"],
  },
  {
    name: "Health & Beauty",
    subcategories: ["Skincare", "Makeup", "Fragrances", "Haircare"],
  },
];

export default function CategoryDropdown() {
  const [openCategory, setOpenCategory] = useState(null);
  const [mobileListOpen, setMobileListOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpenCategory(null);
      }
    };
    const handleEsc = (e) => {
      if (e.key === "Escape") {
        setOpenCategory(null);
        setMobileListOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutside);
    window.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("keydown", handleEsc);
    };
  }, []);

  const toggleCategory = (name) => {
    setOpenCategory((prev) => (prev === name ? null : name));
  };

  return (
    <aside
      ref={containerRef}
      className="relative w-full border-b border-black/20 bg-white pb-4 pt-4 md:w-[235px] md:shrink-0 md:border-b-0 md:border-r md:pb-0 md:pr-4 md:pt-6"
    >
      {/* Mobile toggle header */}
      <button
        type="button"
        aria-expanded={mobileListOpen}
        onClick={() => setMobileListOpen((prev) => !prev)}
        className="flex w-full cursor-pointer items-center justify-between rounded bg-[#F5F5F5] px-3.5 py-2.5 text-sm font-medium text-black md:hidden"
      >
        <span>Categories</span>
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`transition-transform ${mobileListOpen ? "rotate-180" : ""}`}
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {/* Category list */}
      <ul
        className={`mt-3 space-y-2.5 md:mt-0 md:block md:space-y-3 ${
          mobileListOpen ? "block" : "hidden"
        }`}
      >
        {CATEGORIES.map((category) => {
          const isOpen = openCategory === category.name;
          const hasSub = category.subcategories.length > 0;

          return (
            <li key={category.name} className="relative">
              <div className="flex items-center justify-between gap-2">
                <Link
                  href={`/products?category=${encodeURIComponent(category.name)}`}
                  onClick={() => {
                    setOpenCategory(null);
                    setMobileListOpen(false);
                  }}
                  className="text-sm text-black transition hover:text-[#DB4444] sm:text-base"
                >
                  {category.name}
                </Link>

                {hasSub && (
                  <button
                    type="button"
                    aria-label={`${category.name} subcategories`}
                    aria-expanded={isOpen}
                    onClick={() => toggleCategory(category.name)}
                    className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded text-black transition hover:bg-gray-100 md:h-6 md:w-6"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={`transition-transform ${isOpen ? "rotate-90" : ""}`}
                    >
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                  </button>
                )}
              </div>

              {isOpen && hasSub && (
                <div className="z-30 mt-2 rounded border border-gray-200 bg-[#FAFAFA] p-3 shadow-sm md:ml-2 md:mt-0 md:w-52 md:bg-white md:shadow-lg md:absolute md:left-full md:top-0">
                  <p className="mb-2 text-xs font-semibold text-[#7D8184]">
                    {category.name}
                  </p>
                  <ul className="space-y-1">
                    {category.subcategories.map((sub) => (
                      <li key={sub}>
                        <Link
                          href={`/products?category=${encodeURIComponent(
                            category.name
                          )}&sub=${encodeURIComponent(sub)}`}
                          onClick={() => {
                            setOpenCategory(null);
                            setMobileListOpen(false);
                          }}
                          className="block rounded px-2 py-1.5 text-sm text-black transition hover:bg-[#F5F5F5] hover:text-[#DB4444]"
                        >
                          {sub}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </aside>
  );
}