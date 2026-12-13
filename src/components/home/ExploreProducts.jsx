"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useShop } from "@/context/ShopContext";

// Image names must match the files inside /public EXACTLY (capital letters matter on Vercel)
const BASE_PRODUCTS = [
  { name: "Breed Dry Dog Food", price: 100, rating: 3, reviews: 35, image: "/dog-food.png" },
  { name: "CANON EOS DSLR Camera", price: 360, rating: 4, reviews: 95, image: "/new-camera.png" },
  { name: "ASUS FHD Gaming Laptop", price: 700, rating: 5, reviews: 325, image: "/laptop.png" },
  { name: "Curology Product Set", price: 500, rating: 4, reviews: 145, image: "/curology.png" },
];

const PRODUCTS = [...BASE_PRODUCTS, ...BASE_PRODUCTS].map((p, i) => ({
  ...p,
  id: `explore-${i + 1}`,
}));

const PER_PAGE = 8;

function Stars({ rating }) {
  return (
    <span className="flex text-lg leading-none">
      {[1, 2, 3, 4, 5].map((n) => (
        <span
          key={n}
          className={n <= rating ? "text-[#FFAD33]" : "text-[#BFBFBF]"}
        >
          ★
        </span>
      ))}
    </span>
  );
}

function HeartIcon({ active }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill={active ? "#DB4444" : "none"}
      stroke={active ? "#DB4444" : "currentColor"}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}

function EyeIcon() {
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
    >
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function ArrowIcon({ dir }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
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

export default function ExploreProducts() {
  const { addToCart, toggleWishlist, inWishlist } = useShop();

  const [page, setPage] = useState(0);
  const [preview, setPreview] = useState(null);
  const [added, setAdded] = useState(null);

  const totalPages = Math.ceil(PRODUCTS.length / PER_PAGE);
  const visible = PRODUCTS.slice(page * PER_PAGE, page * PER_PAGE + PER_PAGE);

  const handleAdd = (product) => {
    addToCart(product);
    setAdded(product.id);
    setTimeout(() => setAdded(null), 1500);
  };

  useEffect(() => {
    if (!preview) return;
    const onKey = (e) => {
      if (e.key === "Escape") setPreview(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [preview]);

  const arrowBtn =
    "flex h-[46px] w-[46px] cursor-pointer items-center justify-center rounded-full bg-[#F5F5F5] transition hover:bg-[#DB4444] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-[#F5F5F5] disabled:hover:text-inherit";
  const iconBtn =
    "flex h-[34px] w-[34px] cursor-pointer items-center justify-center rounded-full bg-white text-black shadow-sm transition hover:scale-110";

  return (
    <section className="mx-auto max-w-[1170px] px-4 py-16">
      {/* Heading */}
      <div className="mb-4 flex items-center gap-4">
        <span className="h-10 w-5 rounded bg-[#DB4444]" />
        <p className="font-semibold text-[#DB4444]">Our Products</p>
      </div>

      <div className="mb-12 flex items-center justify-between">
        <h2 className="text-3xl font-semibold tracking-wide md:text-4xl">
          Explore Our Products
        </h2>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Previous"
            className={arrowBtn}
            onClick={() => setPage((p) => p - 1)}
            disabled={page === 0}
          >
            <ArrowIcon dir="left" />
          </button>
          <button
            type="button"
            aria-label="Next"
            className={arrowBtn}
            onClick={() => setPage((p) => p + 1)}
            disabled={page === totalPages - 1}
          >
            <ArrowIcon dir="right" />
          </button>
        </div>
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-1 gap-x-[30px] gap-y-[60px] sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((p) => {
          const activeHeart = inWishlist(p.name);
          return (
            <div key={p.id}>
              <div className="group relative flex h-[250px] items-center justify-center overflow-hidden rounded bg-[#F5F5F5]">
                <Link
                  href="/products"
                  className="flex h-full w-full items-center justify-center p-4"
                >
                  <Image
                    src={p.image}
                    alt={p.name}
                    width={190}
                    height={180}
                    style={{ width: "auto", height: "180px" }}
                    className="object-contain"
                  />
                </Link>

                {/* Heart + Eye */}
                <div className="absolute right-3 top-3 flex flex-col gap-2">
                  <button
                    type="button"
                    aria-label={activeHeart ? "Remove from wishlist" : "Add to wishlist"}
                    onClick={() => toggleWishlist(p)}
                    className={iconBtn}
                  >
                    <HeartIcon active={activeHeart} />
                  </button>
                  <button
                    type="button"
                    aria-label="Quick view"
                    onClick={() => setPreview(p)}
                    className={iconBtn}
                  >
                    <EyeIcon />
                  </button>
                </div>

                {/* Add To Cart (slides up on hover) */}
                <button
                  type="button"
                  onClick={() => handleAdd(p)}
                  className="absolute bottom-0 left-0 w-full translate-y-full cursor-pointer bg-black py-2.5 text-white transition-transform duration-300 group-hover:translate-y-0"
                >
                  {added === p.id ? "Added ✓" : "Add To Cart"}
                </button>
              </div>

              <Link href="/products">
                <h3 className="mt-4 font-medium hover:text-[#DB4444]">
                  {p.name}
                </h3>
              </Link>
              <div className="mt-2 flex items-center gap-2">
                <span className="font-medium text-[#DB4444]">${p.price}</span>
                <Stars rating={p.rating} />
                <span className="text-sm font-semibold text-gray-500">
                  ({p.reviews})
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* View all */}
      <div className="mt-16 flex justify-center">
        <Link
          href="/products"
          className="rounded bg-[#DB4444] px-12 py-4 font-medium text-white transition hover:bg-[#c23636]"
        >
          View All Products
        </Link>
      </div>

      {/* Eye popup: shows the big image */}
      {preview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={() => setPreview(null)}
        >
          <div
            className="relative w-full max-w-md rounded-lg bg-white p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close"
              onClick={() => setPreview(null)}
              className="absolute right-3 top-3 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#F5F5F5] hover:bg-[#DB4444] hover:text-white"
            >
              ✕
            </button>
            <div className="flex h-72 items-center justify-center rounded bg-[#F5F5F5]">
              <Image
                src={preview.image}
                alt={preview.name}
                width={320}
                height={280}
                style={{ width: "auto", height: "260px" }}
                className="object-contain"
              />
            </div>
            <h3 className="mt-4 text-xl font-semibold">{preview.name}</h3>
            <div className="mt-2 flex items-center gap-2">
              <Stars rating={preview.rating} />
              <span className="text-sm font-semibold text-gray-500">
                ({preview.reviews} Reviews)
              </span>
            </div>
            <p className="mt-2 text-2xl text-[#DB4444]">${preview.price}</p>
          </div>
        </div>
      )}
    </section>
  );
}