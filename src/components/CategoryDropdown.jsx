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
  const containerRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpenCategory(null);
      }
    };
    const handleEsc = (e) => {
      if (e.key === "Escape") setOpenCategory(null);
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
      className="relative w-full border-r border-black/20 bg-white pr-4 pt-6 md:w-[235px]"
    >
      <ul className="space-y-3">
        {CATEGORIES.map((category) => {
          const isOpen = openCategory === category.name;
          const hasSub = category.subcategories.length > 0;

          return (
            <li key={category.name} className="relative">
              <div className="flex items-center justify-between">
                <Link
                  href={`/products?category=${encodeURIComponent(category.name)}`}
                  onClick={() => setOpenCategory(null)}
                  className="text-base text-black transition hover:text-[#DB4444]"
                >
                  {category.name}
                </Link>

                {hasSub && (
                  <button
                    type="button"
                    aria-label={`${category.name} subcategories`}
                    aria-expanded={isOpen}
                    onClick={() => toggleCategory(category.name)}
                    className="flex h-6 w-6 cursor-pointer items-center justify-center rounded text-black transition hover:bg-gray-100"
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
                <div className="z-30 mt-2 rounded border border-gray-200 bg-white p-3 shadow-lg md:absolute md:left-full md:top-0 md:ml-2 md:mt-0 md:w-52">
                  <p className="mb-2 text-xs font-semibold text-[#7D8184]">
                    {category.name}
                  </p>
                  <ul className="space-y-1.5">
                    {category.subcategories.map((sub) => (
                      <li key={sub}>
                        <Link
                          href={`/products?category=${encodeURIComponent(
                            category.name
                          )}&sub=${encodeURIComponent(sub)}`}
                          onClick={() => setOpenCategory(null)}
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