"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useShop } from "@/context/ShopContext";

const products = [
  { id: 1, name: "The north coat", image: "/jacket.png", price: 260, oldPrice: 360, rating: 5, reviews: 65 },
  { id: 2, name: "Gucci duffle bag", image: "/bag.png", price: 960, oldPrice: 1160, rating: 4.5, reviews: 65 },
  { id: 3, name: "RGB liquid CPU Cooler", image: "/air-cooler.png", price: 160, oldPrice: 170, rating: 4.5, reviews: 65 },
  { id: 4, name: "Small BookSelf", image: "/table.png", price: 360, oldPrice: null, rating: 5, reviews: 65 },
];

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

export default function BestSellingProducts() {
  const { toggleWishlist, inWishlist } = useShop();
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setPreview(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleHeartClick = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <>
      {/* 4 cards (large), 3 (medium), 2 (small), 1 (mobile, swipe) */}
      <div className="mt-8 flex snap-x snap-mandatory gap-[30px] overflow-x-auto [scrollbar-width:none] sm:mt-16 [&::-webkit-scrollbar]:hidden">
        {products.map((p) => {
          const isLiked = inWishlist(p.name);
          return (
            <div
              key={p.id}
              className="shrink-0 basis-full snap-start sm:basis-[calc((100%_-_30px)/2)] md:basis-[calc((100%_-_60px)/3)] lg:basis-[calc((100%_-_90px)/4)]"
            >
              <div className="relative flex h-[250px] w-full items-center justify-center overflow-hidden rounded bg-[#F5F5F5]">
                {/* Heart + Eye */}
                <div className="absolute right-3 top-3 z-10 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={(e) => handleHeartClick(e, p)}
                    aria-label="Toggle wishlist"
                    aria-pressed={isLiked}
                    className="flex h-[34px] w-[34px] cursor-pointer items-center justify-center rounded-full bg-white"
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill={isLiked ? "#DB4444" : "none"}
                      stroke={isLiked ? "#DB4444" : "black"}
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
              </div>

              <h3 className="mt-4 font-medium">{p.name}</h3>
              <div className="mt-2 flex gap-3">
                <span className="font-medium text-[#DB4444]">${p.price}</span>
                {p.oldPrice && (
                  <span className="font-medium text-black/50 line-through">
                    ${p.oldPrice}
                  </span>
                )}
              </div>
              <div className="mt-2 flex items-center gap-2">
                <Stars rating={p.rating} />
                <span className="text-sm font-semibold text-black/50">
                  ({p.reviews})
                </span>
              </div>
            </div>
          );
        })}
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
              className="absolute right-3 top-3 z-10 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white text-xl shadow hover:bg-gray-200"
            >
              ×
            </button>

            <div className="flex h-[260px] items-center justify-center rounded bg-[#F5F5F5] sm:h-[320px]">
              <Image
                src={preview.image}
                alt={preview.name}
                width={320}
                height={300}
                className="h-auto max-h-[220px] w-auto max-w-[80%] object-contain sm:max-h-[280px]"
              />
            </div>

            <h3 className="mt-4 text-lg font-semibold">{preview.name}</h3>
            <div className="mt-1 flex gap-3">
              <span className="font-medium text-[#DB4444]">${preview.price}</span>
              {preview.oldPrice && (
                <span className="font-medium text-black/50 line-through">
                  ${preview.oldPrice}
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}