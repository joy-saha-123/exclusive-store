"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useShop } from "@/context/ShopContext";

const JUST_FOR_YOU = [
  { id: 11, name: "ASUS FHD Gaming Laptop", price: 960, oldPrice: 1160, off: 35, rating: 5, reviews: 65, image: "/laptop.png" },
  { id: 12, name: "IPS LCD Gaming Monitor", price: 1160, rating: 5, reviews: 65, image: "/tele.png" },
  { id: 13, name: "Dareu H100 Gamepad", price: 560, isNew: true, rating: 5, reviews: 65, image: "/game-pad.png" },
  { id: 14, name: "AK-900 Wired Keyboard", price: 200, rating: 5, reviews: 65, image: "/keyboard.png" },
];

// Trash icon = /distbin.png
function TrashIcon() {
  return <Image src="/distbin.png" alt="" width={20} height={20} className="h-5 w-5 object-contain" />;
}

// Eye icon = /eye.png
function EyeIcon() {
  return <Image src="/eye.png" alt="" width={26} height={26} className="h-6 w-6 object-contain" />;
}

function HeartIcon({ liked }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill={liked ? "#DB4444" : "none"}
      stroke={liked ? "#DB4444" : "#000000"}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20.8 5.6a5 5 0 0 0-7.1 0L12 7.3l-1.7-1.7a5 5 0 0 0-7.1 7.1l1.7 1.7L12 21.5l7.1-7.1 1.7-1.7a5 5 0 0 0 0-7.1z" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="20" r="1.5" />
      <circle cx="18" cy="20" r="1.5" />
      <path d="M2 3h3l2.7 12.4a1 1 0 0 0 1 .8h8.6a1 1 0 0 0 1-.8L20 7H6" />
    </svg>
  );
}

function Stars({ rating }) {
  return (
    <span className="flex text-base leading-none sm:text-lg">
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className={n <= rating ? "text-[#FFAD33]" : "text-[#BFBFBF]"}>
          ★
        </span>
      ))}
    </span>
  );
}

// Product image. If the file name is wrong, "No image" is shown instead of a broken image.
function ProductImage({ src, alt, className = "max-h-36 sm:max-h-40" }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed || !src) {
    return <div className="text-sm text-gray-400">No image</div>;
  }
  return (
    <Image
      src={src}
      alt={alt}
      width={200}
      height={200}
      onError={() => setFailed(true)}
      className={`w-auto object-contain ${className}`}
    />
  );
}

function Card({ p, topRightActions, onAdd, added }) {
  return (
    <div className="min-w-0">
      <div className="group relative flex h-[215px] items-center justify-center overflow-hidden rounded bg-[#F5F5F5] p-4 sm:h-[250px]">
        {p.off && (
          <span className="absolute left-2.5 top-2.5 rounded bg-[#DB4444] px-2.5 py-1 text-xs text-white sm:left-3 sm:top-3 sm:px-3">
            -{p.off}%
          </span>
        )}
        {p.isNew && (
          <span className="absolute left-2.5 top-2.5 rounded bg-[#00FF66] px-2.5 py-1 text-xs text-white sm:left-3 sm:top-3 sm:px-3">
            NEW
          </span>
        )}

        <ProductImage src={p.image} alt={p.name} />

        <div className="absolute right-2.5 top-2.5 flex flex-col gap-2 sm:right-3 sm:top-3">
          {topRightActions}
        </div>

        {/* Add To Cart */}
        <button
          type="button"
          onClick={onAdd}
          className="absolute bottom-0 left-0 flex w-full translate-y-full cursor-pointer items-center justify-center gap-2 bg-black py-2 text-xs text-white transition-transform duration-300 hover:bg-gray-800 group-hover:translate-y-0 sm:py-2.5 sm:text-sm"
        >
          <CartIcon />
          {added ? "Added ✓" : "Add To Cart"}
        </button>
      </div>

      <h3 className="mt-3 truncate text-sm font-medium text-black sm:mt-4 sm:text-base">
        {p.name}
      </h3>
      <div className="mt-1.5 flex items-center gap-3 text-sm sm:mt-2 sm:text-base">
        <span className="font-medium text-[#DB4444]">${p.price}</span>
        {p.oldPrice && <span className="text-gray-400 line-through">${p.oldPrice}</span>}
      </div>
      {p.rating && (
        <div className="mt-1.5 flex items-center gap-2">
          <Stars rating={p.rating} />
          <span className="text-xs font-semibold text-gray-500 sm:text-sm">({p.reviews})</span>
        </div>
      )}
    </div>
  );
}

export default function WishlistPage() {
  const shop = useShop();
  const wishlist = shop?.wishlist ?? [];
  const toggleWishlist = shop?.toggleWishlist;
  const inWishlist = shop?.inWishlist;
  const addToCart = shop?.addToCart;
  const clearWishlist = shop?.clearWishlist;
  const ready = shop?.ready ?? true;

  const [addedKey, setAddedKey] = useState(null);
  const [moved, setMoved] = useState(false);
  const [preview, setPreview] = useState(null);

  const getItemKey = (item) => item.id ?? item.name;

  const removeItem = (item) => {
    if (typeof toggleWishlist === "function") {
      toggleWishlist(item);
    }
  };

  const handleToggleHeart = (item) => {
    if (typeof toggleWishlist === "function") {
      toggleWishlist(item);
    }
  };

  const handleAdd = (item) => {
    const key = getItemKey(item);
    if (typeof addToCart === "function") {
      addToCart({ ...item, qty: item.qty || 1 }, 1);
    }
    setAddedKey(key);
    setTimeout(() => setAddedKey(null), 1500);
  };

  const moveAll = () => {
    if (wishlist.length === 0) return;

    if (typeof addToCart === "function") {
      wishlist.forEach((item) => addToCart({ ...item, qty: item.qty || 1 }, 1));
    }

    if (typeof clearWishlist === "function") {
      clearWishlist();
    } else if (typeof toggleWishlist === "function") {
      wishlist.forEach((item) => toggleWishlist(item));
    }

    setMoved(true);
    setTimeout(() => setMoved(false), 2500);
  };

  useEffect(() => {
    if (!preview) return;
    const onKey = (e) => e.key === "Escape" && setPreview(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [preview]);

  if (!ready) return <div className="min-h-[60vh]" />;

  const outlineBtn =
    "rounded border border-black/50 px-5 py-2.5 text-sm font-medium transition hover:bg-black hover:text-white sm:px-8 sm:py-3.5 sm:text-base";

  const actionBtnClass =
    "flex h-[34px] w-[34px] cursor-pointer items-center justify-center rounded-full bg-white shadow-sm transition hover:scale-110";

  return (
    <div className="mx-auto max-w-[1170px] px-4 py-10 sm:py-16">
      {/* Wishlist */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3 sm:mb-14">
        <h1 className="text-lg font-medium sm:text-xl">Wishlist ({wishlist.length})</h1>
        <button
          type="button"
          onClick={moveAll}
          disabled={wishlist.length === 0}
          className={`${outlineBtn} cursor-pointer disabled:cursor-not-allowed disabled:opacity-40`}
        >
          Move All To Bag
        </button>
      </div>

      {moved && <p className="mb-6 text-sm text-green-600 sm:text-base">All items moved to your bag ✓</p>}

      {wishlist.length === 0 ? (
        <p className="py-12 text-center text-sm text-gray-500 sm:py-16 sm:text-base">
          Your wishlist is empty. Click the heart icon on any product to save it here.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-[30px] lg:grid-cols-4">
          {wishlist.map((p) => {
            const key = getItemKey(p);
            return (
              <Card
                key={key}
                p={p}
                onAdd={() => handleAdd(p)}
                added={addedKey === key}
                topRightActions={
                  <button
                    type="button"
                    aria-label="Remove from wishlist"
                    onClick={() => removeItem(p)}
                    className={actionBtnClass}
                  >
                    <TrashIcon />
                  </button>
                }
              />
            );
          })}
        </div>
      )}

      {/* Just For You */}
      <div className="mb-8 mt-16 flex flex-wrap items-center justify-between gap-3 sm:mb-14 sm:mt-24">
        <div className="flex items-center gap-3 sm:gap-4">
          <span className="h-8 w-4 rounded bg-[#DB4444] sm:h-10 sm:w-5" />
          <h2 className="text-lg font-medium sm:text-xl">Just For You</h2>
        </div>
        <Link href="/products" className={outlineBtn}>
          See All
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-[30px] lg:grid-cols-4">
        {JUST_FOR_YOU.map((p) => {
          const key = getItemKey(p);
          const liked = typeof inWishlist === "function" ? inWishlist(p.name) : false;

          return (
            <Card
              key={key}
              p={p}
              onAdd={() => handleAdd(p)}
              added={addedKey === key}
              topRightActions={
                <>
                  <button
                    type="button"
                    aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
                    onClick={() => handleToggleHeart(p)}
                    className={actionBtnClass}
                  >
                    <HeartIcon liked={liked} />
                  </button>
                  <button
                    type="button"
                    aria-label="Quick view"
                    onClick={() => setPreview(p)}
                    className={actionBtnClass}
                  >
                    <EyeIcon />
                  </button>
                </>
              }
            />
          );
        })}
      </div>

      {/* Eye popup */}
      {preview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={() => setPreview(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-lg bg-white p-5 sm:p-6"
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
            <div className="flex h-52 items-center justify-center rounded bg-[#F5F5F5] p-4 sm:h-72">
              <ProductImage src={preview.image} alt={preview.name} className="max-h-44 sm:max-h-60" />
            </div>
            <h3 className="mt-4 text-lg font-semibold sm:text-xl">{preview.name}</h3>
            <div className="mt-2 flex items-center gap-2">
              <Stars rating={preview.rating} />
              <span className="text-xs font-semibold text-gray-500 sm:text-sm">({preview.reviews} Reviews)</span>
            </div>
            <p className="mt-2 text-xl font-medium text-[#DB4444] sm:text-2xl">${preview.price}</p>
          </div>
        </div>
      )}
    </div>
  );
}