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
    <span className="flex text-base leading-none sm:text-lg">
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

  // Popup: close with Esc, and stop the page behind from scrolling
  useEffect(() => {
    if (!preview) return;
    const onKey = (e) => {
      if (e.key === "Escape") setPreview(null);
    };
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = oldOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [preview]);

  const arrowBtn =
    "flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#F5F5F5] transition hover:bg-[#DB4444] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-[#F5F5F5] disabled:hover:text-inherit sm:h-[46px] sm:w-[46px]";
  const iconBtn =
    "flex h-[34px] w-[34px] cursor-pointer items-center justify-center rounded-full bg-white text-black shadow-sm transition hover:scale-110";

  return (
    <section className="mx-auto max-w-[1170px] px-4 py-10 sm:py-16">
      {/* Heading */}
      <div className="mb-4 flex items-center gap-4">
        <span className="h-10 w-5 rounded bg-[#DB4444]" />
        <p className="font-semibold text-[#DB4444]">Our Products</p>
      </div>

      <div className="mb-6 flex items-center justify-between gap-4 sm:mb-12">
        <h2 className="text-2xl font-semibold tracking-wide sm:text-3xl md:text-4xl">
          Explore Our Products
        </h2>

        {/* Arrows only when there is more than one page */}
        {totalPages > 1 && (
          <div className="flex shrink-0 gap-2">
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
        )}
      </div>

      {/* Product grid: 2 columns on phone, 4 on tablet and laptop */}
      <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-4 lg:gap-x-[30px] lg:gap-y-[60px]">
        {visible.map((p) => {
          const activeHeart = inWishlist(p.name);
          return (
            <div key={p.id} className="min-w-0">
              <div className="group relative flex h-[170px] items-center justify-center overflow-hidden rounded bg-[#F5F5F5] sm:h-[220px] lg:h-[250px]">
                <Link
                  href="/products"
                  aria-label={`View ${p.name}`}
                  className="flex h-full w-full items-center justify-center p-4"
                >
                  <Image
                    src={p.image}
                    alt={p.name}
                    width={190}
                    height={180}
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="h-auto max-h-[95px] w-auto max-w-[70%] object-contain sm:max-h-[140px] lg:max-h-[180px]"
                  />
                </Link>

                {/* Heart + Eye */}
                <div className="absolute right-2 top-2 flex flex-col gap-2 sm:right-3 sm:top-3">
                  <button
                    type="button"
                    aria-label={activeHeart ? "Remove from wishlist" : "Add to wishlist"}
                    aria-pressed={activeHeart}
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

                {/* Add To Cart: slides up on hover / keyboard focus, always visible on touch screens */}
                <button
                  type="button"
                  onClick={() => handleAdd(p)}
                  className="absolute bottom-0 left-0 w-full translate-y-full cursor-pointer bg-black py-2 text-xs text-white transition-transform duration-300 focus-visible:translate-y-0 group-hover:translate-y-0 sm:py-2.5 sm:text-base [@media(hover:none)]:translate-y-0"
                >
                  {added === p.id ? "Added ✓" : "Add To Cart"}
                </button>
              </div>

              <Link href="/products">
                <h3 className="mt-3 line-clamp-2 text-sm font-medium hover:text-[#DB4444] sm:mt-4 sm:text-base">
                  {p.name}
                </h3>
              </Link>
              <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 sm:mt-2">
                <span className="font-medium text-[#DB4444]">${p.price}</span>
                <Stars rating={p.rating} />
                <span className="text-xs font-semibold text-gray-500 sm:text-sm">
                  ({p.reviews})
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* View all */}
      <div className="mt-10 flex justify-center sm:mt-16">
        <Link
          href="/products"
          className="w-full rounded bg-[#DB4444] px-12 py-3.5 text-center font-medium text-white transition hover:bg-[#c23636] sm:w-auto sm:py-4"
        >
          View All Products
        </Link>
      </div>

      {/* Screen reader message when a product is added */}
      <p className="sr-only" role="status" aria-live="polite">
        {added ? "Added to cart" : ""}
      </p>

      {/* Eye popup */}
      {preview && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 sm:items-center sm:p-4"
          onClick={() => setPreview(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={preview.name}
            className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-t-2xl bg-white p-5 sm:rounded-lg sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close"
              autoFocus
              onClick={() => setPreview(null)}
              className="absolute right-3 top-3 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#F5F5F5] hover:bg-[#DB4444] hover:text-white"
            >
              ✕
            </button>

            <div className="flex h-56 items-center justify-center rounded bg-[#F5F5F5] sm:h-72">
              <Image
                src={preview.image}
                alt={preview.name}
                width={320}
                height={280}
                className="h-auto max-h-[200px] w-auto max-w-[80%] object-contain sm:max-h-[260px]"
              />
            </div>

            <h3 className="mt-4 pr-8 text-lg font-semibold sm:text-xl">{preview.name}</h3>
            <div className="mt-2 flex items-center gap-2">
              <Stars rating={preview.rating} />
              <span className="text-sm font-semibold text-gray-500">
                ({preview.reviews} Reviews)
              </span>
            </div>
            <p className="mt-2 text-2xl text-[#DB4444]">${preview.price}</p>

            <button
              type="button"
              onClick={() => handleAdd(preview)}
              className="mt-4 w-full cursor-pointer rounded bg-[#DB4444] py-3 font-medium text-white transition hover:bg-[#c23636]"
            >
              {added === preview.id ? "Added ✓" : "Add To Cart"}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}