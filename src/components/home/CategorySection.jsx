"use client";

import { useState } from "react";
import Image from "next/image";

const categories = [
  { name: "Phones", icon: "/mobile.svg" },
  { name: "Computers", icon: "/comp.svg" },
  { name: "SmartWatch", icon: "/SmartWatch.png" },
  { name: "Camera", icon: "/Camera.png", whiteIcon: true },
  { name: "HeadPhones", icon: "/Headphone.png" },
  { name: "Gaming", icon: "/Gamepad-2.svg" },
];

function ArrowIcon({ dir }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {dir === "left" ? (
        <path d="M19 12H5M12 19l-7-7 7-7" />
      ) : (
        <path d="M5 12h14M12 5l7 7-7 7" />
      )}
    </svg>
  );
}

export default function CategorySection() {
  const [active, setActive] = useState("Camera");

  const arrowClass =
    "flex h-[46px] w-[46px] cursor-pointer items-center justify-center rounded-full bg-[#F5F5F5] transition hover:bg-gray-200";

  const iconClass = (c, isActive) => {
    if (c.whiteIcon) {
      // Camera.png sada icon: lal background e sada, sada background e kalo
      return isActive ? "" : "brightness-0 group-hover:brightness-100";
    }
    // Baki icon kalo: lal background e sada
    return isActive
      ? "brightness-0 invert"
      : "group-hover:brightness-0 group-hover:invert";
  };

  const stepCategory = (dir) => {
    const currentIndex = categories.findIndex((c) => c.name === active);
    const baseIndex = currentIndex === -1 ? 0 : currentIndex;
    const nextIndex =
      (baseIndex + dir + categories.length) % categories.length;
    setActive(categories[nextIndex].name);
  };

  return (
    <section className="mx-auto mt-20 max-w-[1202px] px-4">
      <div className="border-b border-black/20 pb-16">
        <div className="flex items-center gap-4">
          <span className="h-10 w-5 rounded bg-[#DB4444]" />
          <span className="font-semibold text-[#DB4444]">Categories</span>
        </div>

        <div className="mt-5 flex items-end justify-between gap-6">
          <h2 className="text-3xl font-semibold tracking-wider sm:text-4xl">
            Browse By Category
          </h2>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => stepCategory(-1)}
              aria-label="Previous"
              className={arrowClass}
            >
              <ArrowIcon dir="left" />
            </button>
            <button
              type="button"
              onClick={() => stepCategory(1)}
              aria-label="Next"
              className={arrowClass}
            >
              <ArrowIcon dir="right" />
            </button>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6 md:gap-5 lg:gap-[30px]">
          {categories.map((c) => {
            const isActive = active === c.name;
            return (
              <button
                key={c.name}
                type="button"
                onClick={() => setActive(c.name)}
                className={`group flex h-[145px] w-full cursor-pointer flex-col items-center justify-center gap-4 rounded border transition-colors ${
                  isActive
                    ? "border-[#DB4444] bg-[#DB4444] text-white"
                    : "border-black/30 bg-white text-black hover:border-[#DB4444] hover:bg-[#DB4444] hover:text-white"
                }`}
              >
                <Image
                  src={c.icon}
                  alt={c.name}
                  width={56}
                  height={56}
                  className={`h-14 w-14 object-contain transition ${iconClass(
                    c,
                    isActive
                  )}`}
                />
                <span className="text-base">{c.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}