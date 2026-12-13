"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const products = [
  { id: 1, name: "HAVIT HV-G92 Gamepad", image: "/game-pad.png", price: 120, oldPrice: 160, discount: 40, rating: 5, reviews: 88 },
  { id: 2, name: "AK-900 Wired Keyboard", image: "/keyboard.png", price: 960, oldPrice: 1160, discount: 35, rating: 4, reviews: 75 },
  { id: 3, name: "IPS LCD Gaming Monitor", image: "/tele.png", price: 370, oldPrice: 400, discount: 30, rating: 5, reviews: 99 },
  { id: 4, name: "S-Series Comfort Chair", image: "/chair.png", price: 375, oldPrice: 400, discount: 25, rating: 4.5, reviews: 99 },
  // Niche 4 ta shudhu arrow slide dekhanor jonno, pore nijer product diye replace koro
  { id: 5, name: "HAVIT HV-G92 Gamepad", image: "/game-pad.png", price: 120, oldPrice: 160, discount: 40, rating: 5, reviews: 88 },
  { id: 6, name: "AK-900 Wired Keyboard", image: "/keyboard.png", price: 960, oldPrice: 1160, discount: 35, rating: 4, reviews: 75 },
  { id: 7, name: "IPS LCD Gaming Monitor", image: "/tele.png", price: 370, oldPrice: 400, discount: 30, rating: 5, reviews: 99 },
  { id: 8, name: "S-Series Comfort Chair", image: "/chair.png", price: 375, oldPrice: 400, discount: 25, rating: 4.5, reviews: 99 },
];

const GAP = 30;
const pad = (n) => String(n).padStart(2, "0");

function Stars({ rating }) {
  return (
    <span className="relative inline-block text-xl leading-none">
      <span className="text-gray-300">★★★★★</span>
      <span
        className="absolute left-0 top-0 overflow-hidden whitespace-nowrap text-[#FFAD33]"
        style={{ width: `${(rating / 5) * 100}%` }}
      >
        ★★★★★
      </span>
    </span>
  );
}

function TimeBox({ label, value, last }) {
  return (
    <div className="flex items-end gap-3 sm:gap-4">
      <div>
        <p className="text-xs font-medium">{label}</p>
        <p className="text-2xl font-bold tracking-wider sm:text-[32px] sm:leading-[30px]">
          {value}
        </p>
      </div>
      {!last && <span className="pb-1 text-xl font-bold text-[#DB4444]">:</span>}
    </div>
  );
}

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

export default function FlashSales() {
  const scrollRef = useRef(null);
  const [timeLeft, setTimeLeft] = useState(3 * 86400 + 23 * 3600 + 19 * 60 + 56);
  const [liked, setLiked] = useState([]);
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    const t = setInterval(() => setTimeLeft((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setPreview(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const days = Math.floor(timeLeft / 86400);
  const hours = Math.floor((timeLeft % 86400) / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;

  // Slide by exactly one card (card width changes with the screen size)
  const slide = (dir) => {
    const el = scrollRef.current;
    if (!el) return;
    const card = el.firstElementChild;
    const step = (card ? card.offsetWidth : 270) + GAP;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const toggleLike = (id) =>
    setLiked((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

  return (
    <section className="mx-auto mt-20 max-w-[1202px] px-4">
      {/* Label */}
      <div className="flex items-center gap-4">
        <span className="h-10 w-5 rounded bg-[#DB4444]" />
        <span className="font-semibold text-[#DB4444]">Today’s</span>
      </div>

      {/* Title + timer + arrows */}
      <div className="mt-5 flex flex-wrap items-end justify-between gap-6">
        <div className="flex flex-wrap items-end gap-8 sm:gap-20">
          <h2 className="text-3xl font-semibold tracking-wider sm:text-4xl">
            Flash Sales
          </h2>
          <div className="flex items-end gap-3 sm:gap-4">
            <TimeBox label="Days" value={pad(days)} />
            <TimeBox label="Hours" value={pad(hours)} />
            <TimeBox label="Minutes" value={pad(minutes)} />
            <TimeBox label="Seconds" value={pad(seconds)} last />
          </div>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => slide(-1)}
            aria-label="Previous"
            className="flex h-[46px] w-[46px] cursor-pointer items-center justify-center rounded-full bg-[#F5F5F5] hover:bg-gray-200"
          >
            <ArrowIcon dir="left" />
          </button>
          <button
            type="button"
            onClick={() => slide(1)}
            aria-label="Next"
            className="flex h-[46px] w-[46px] cursor-pointer items-center justify-center rounded-full bg-[#F5F5F5] hover:bg-gray-200"
          >
            <ArrowIcon dir="right" />
          </button>
        </div>
      </div>

      {/* Products slider: 4 cards (large), 3 (medium), 2 (small), 1 (mobile) */}
      <div
        ref={scrollRef}
        className="mt-10 flex gap-[30px] overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {products.map((p) => (
          <div
            key={p.id}
            className="shrink-0 basis-full sm:basis-[calc((100%_-_30px)/2)] md:basis-[calc((100%_-_60px)/3)] lg:basis-[calc((100%_-_90px)/4)]"
          >
            {/* Image box */}
            <div className="group relative flex h-[250px] w-full items-center justify-center overflow-hidden rounded bg-[#F5F5F5]">
              <span className="absolute left-3 top-3 rounded bg-[#DB4444] px-3 py-1 text-xs text-white">
                -{p.discount}%
              </span>

              {/* Heart + Eye */}
              <div className="absolute right-3 top-3 z-10 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => toggleLike(p.id)}
                  aria-label="Add to wishlist"
                  className="flex h-[34px] w-[34px] cursor-pointer items-center justify-center rounded-full bg-white"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill={liked.includes(p.id) ? "#DB4444" : "none"}
                    stroke={liked.includes(p.id) ? "#DB4444" : "currentColor"}
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  >
                    <path d="M20.8 5.6a5 5 0 0 0-7.1 0L12 7.3l-1.7-1.7a5 5 0 0 0-7.1 7.1l1.7 1.7L12 21.5l7.1-7.1 1.7-1.7a5 5 0 0 0 0-7.1z" />
                  </svg>
                </button>

                <button
                  type="button"
                  onClick={() => setPreview(p)}
                  aria-label="Quick view"
                  className="flex h-[34px] w-[34px] cursor-pointer items-center justify-center rounded-full bg-white"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </button>
              </div>

              <Image
                src={p.image}
                alt={p.name}
                width={190}
                height={180}
                className="h-auto max-h-[180px] w-auto max-w-[70%] object-contain"
              />

              {/* Add To Cart (hover korle ashbe) */}
              <button
                type="button"
                className="absolute bottom-0 left-0 h-[41px] w-full translate-y-full cursor-pointer bg-black text-white transition-transform duration-300 group-hover:translate-y-0"
              >
                Add To Cart
              </button>
            </div>

            {/* Info */}
            <h3 className="mt-4 font-medium">{p.name}</h3>
            <div className="mt-2 flex gap-3">
              <span className="font-medium text-[#DB4444]">${p.price}</span>
              <span className="font-medium text-black/50 line-through">
                ${p.oldPrice}
              </span>
            </div>
            <div className="mt-2 flex items-center gap-2">
              <Stars rating={p.rating} />
              <span className="text-sm font-semibold text-black/50">
                ({p.reviews})
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* View all */}
      <div className="mt-10 flex justify-center border-b border-black/20 pb-16">
        <Link
          href="/products"
          className="rounded bg-[#DB4444] px-12 py-4 font-medium text-white hover:bg-[#c33a3a]"
        >
          View All Products
        </Link>
      </div>

      {/* Eye popup */}
      {preview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={() => setPreview(null)}
        >
          <div
            className="relative w-full max-w-md rounded bg-white p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPreview(null)}
              aria-label="Close"
              className="absolute right-3 top-3 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#F5F5F5] text-xl hover:bg-gray-200"
            >
              ×
            </button>

            <div className="flex h-[320px] items-center justify-center rounded bg-[#F5F5F5]">
              <Image
                src={preview.image}
                alt={preview.name}
                width={320}
                height={300}
                className="h-auto max-h-[280px] w-auto max-w-[280px] object-contain"
              />
            </div>

            <h3 className="mt-4 text-lg font-semibold">{preview.name}</h3>
            <div className="mt-1 flex gap-3">
              <span className="font-medium text-[#DB4444]">${preview.price}</span>
              <span className="font-medium text-black/50 line-through">
                ${preview.oldPrice}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}