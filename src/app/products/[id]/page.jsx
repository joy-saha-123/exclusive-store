"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound, useParams, useRouter } from "next/navigation";
import { getProductByIdOrSlug, PRODUCTS } from "@/data/shop";
import { useShop } from "@/context/ShopContext";

const COLOURS = [
  { name: "Blue", hex: "#A0BCE0" },
  { name: "Red", hex: "#E07575" },
  { name: "Black", hex: "#111111" },
];

const SIZES = ["XS", "S", "M", "L", "XL"];

function Stars({ rating }) {
  return (
    <span className="flex text-lg leading-none">
      {[1, 2, 3, 4, 5].map((n) => (
        <span
          key={n}
          className={n <= Math.round(rating) ? "text-[#FFAD33]" : "text-[#BFBFBF]"}
        >
          ★
        </span>
      ))}
    </span>
  );
}

function HeartIcon({ active, size = 22 }) {
  if (active) {
    return (
      <svg
        width={size + 2}
        height={size + 2}
        viewBox="0 0 24 24"
        style={{ fill: "#DB4444", stroke: "#DB4444" }}
        strokeWidth="1"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
      </svg>
    );
  }
  return (
    <Image
      src="/love-2.png"
      alt=""
      width={size}
      height={size}
      style={{ width: size, height: size }}
    />
  );
}

function EyeIcon() {
  return (
    <Image
      src="/eye.png"
      alt=""
      width={28}
      height={28}
      style={{ width: 28, height: 28 }}
    />
  );
}

function IconImg({ src, fallback }) {
  const [failed, setFailed] = useState(false);
  if (failed) return fallback;
  return (
    <Image
      src={src}
      alt=""
      width={40}
      height={40}
      onError={() => setFailed(true)}
      style={{ width: "auto", height: "40px" }}
    />
  );
}

function DeliveryIcon() {
  return (
    <IconImg
      src="/icon-delivery.png"
      fallback={
        <svg
          width="40"
          height="40"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="7" cy="18" r="2" />
          <circle cx="17" cy="18" r="2" />
          <path d="M9 18h6M5 18H3V6h11v12M14 9h4l3 4v5h-2" />
        </svg>
      }
    />
  );
}

function ReturnIcon() {
  return (
    <IconImg
      src="/Icon-return.png"
      fallback={
        <svg
          width="40"
          height="40"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 12a9 9 0 0 1 15.5-6.2L21 8M21 3v5h-5" />
          <path d="M21 12a9 9 0 0 1-15.5 6.2L3 16M3 21v-5h5" />
        </svg>
      }
    />
  );
}

export default function ProductDetailPage() {
  const params = useParams();
  const id = params?.id;
  const router = useRouter();
  const { addToCart, toggleWishlist, inWishlist } = useShop();

  // "prod-1" -> 1, "prod-2" -> 2 ইত্যাদি সাপোর্ট করার জন্য normalizedId
  const normalizedId =
    typeof id === "string" && id.toLowerCase().startsWith("prod-")
      ? id.slice(5)
      : id;

  const product =
    getProductByIdOrSlug(id) || getProductByIdOrSlug(normalizedId);

  const relatedItems = PRODUCTS.filter((p) => p.id !== product?.id).slice(0, 4);

  const [activeImg, setActiveImg] = useState(0);
  const [colour, setColour] = useState(0);
  const [size, setSize] = useState("M");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(null);
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    if (!preview) return;
    const onKey = (e) => {
      if (e.key === "Escape") setPreview(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [preview]);

  if (!product) notFound();

  const gallery = [product.image, product.image, product.image, product.image];
  const rating = product.rating ?? 4;
  const reviews = product.reviews ?? 150;
  const desc =
    product.desc ??
    "PlayStation 5 Controller Skin High quality vinyl with air channel adhesive for easy bubble free install & mess free removal Pressure sensitive.";

  const buyNow = () => {
    addToCart(product, qty);
    router.push("/cart");
  };

  const addRelated = (item) => {
    addToCart(item, 1);
    setAdded(item.name);
    setTimeout(() => setAdded(null), 1500);
  };

  return (
    <div className="mx-auto max-w-[1170px] px-4 py-10">
      {/* Breadcrumb */}
      <p className="mb-20 text-sm text-gray-500">
        <Link href="/" className="hover:underline">
          Home
        </Link>
        <span className="mx-3">/</span>
        <Link href="/products" className="hover:underline">
          {product.category || "Gaming"}
        </Link>
        <span className="mx-3">/</span>
        <span className="text-black">{product.name}</span>
      </p>

      {/* Product */}
      <div className="grid gap-8 lg:grid-cols-[170px_minmax(0,500px)_1fr]">
        {/* Thumbnails */}
        <div className="order-2 flex gap-4 lg:order-1 lg:flex-col">
          {gallery.map((src, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActiveImg(i)}
              aria-label={`Image ${i + 1}`}
              className={`flex h-[110px] w-[110px] shrink-0 cursor-pointer items-center justify-center rounded bg-[#F5F5F5] lg:h-[138px] lg:w-full ${
                activeImg === i ? "ring-2 ring-[#DB4444]" : ""
              }`}
            >
              <Image
                src={src}
                alt=""
                width={120}
                height={100}
                style={{ width: "auto", height: "90px" }}
                className="object-contain"
              />
            </button>
          ))}
        </div>

        {/* Main image */}
        <div className="order-1 flex h-[400px] items-center justify-center rounded bg-[#F5F5F5] lg:order-2 lg:h-[600px]">
          <Image
            src={gallery[activeImg]}
            alt={product.name}
            width={446}
            height={315}
            style={{ width: "auto", height: "315px" }}
            className="object-contain"
            priority
          />
        </div>

        {/* Info */}
        <div className="order-3 lg:pl-4">
          <h1 className="text-2xl font-semibold tracking-wide">
            {product.name}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
            <Stars rating={rating} />
            <span className="text-gray-500">({reviews} Reviews)</span>
            <span className="text-gray-300">|</span>
            <span className="text-[#00FF66]">In Stock</span>
          </div>

          <p className="mt-4 text-2xl">${Number(product.price).toFixed(2)}</p>

          <p className="mt-6 border-b border-black/50 pb-6 text-sm leading-6">
            {desc}
          </p>

          {/* Colours */}
          <div className="mt-6 flex items-center gap-6">
            <span className="text-xl">Colours:</span>
            <div className="flex gap-2">
              {COLOURS.map((c, i) => (
                <button
                  key={c.name}
                  type="button"
                  aria-label={c.name}
                  onClick={() => setColour(i)}
                  className={`h-5 w-5 cursor-pointer rounded-full ${
                    colour === i ? "ring-2 ring-black ring-offset-2" : ""
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          </div>

          {/* Size */}
          <div className="mt-6 flex items-center gap-6">
            <span className="text-xl">Size:</span>
            <div className="flex gap-4">
              {SIZES.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSize(s)}
                  className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded border text-sm transition ${
                    size === s
                      ? "border-[#DB4444] bg-[#DB4444] text-white"
                      : "border-black/50 hover:border-[#DB4444]"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity + Buy Now + Heart */}
          <div className="mt-6 flex items-center gap-4">
            <div className="flex h-11 items-center overflow-hidden rounded border border-black/50">
              <button
                type="button"
                aria-label="Decrease"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="flex h-full w-10 cursor-pointer items-center justify-center text-xl hover:bg-gray-100"
              >
                −
              </button>
              <span className="flex h-full w-20 items-center justify-center border-x border-black/50 text-xl">
                {qty}
              </span>
              <button
                type="button"
                aria-label="Increase"
                onClick={() => setQty((q) => q + 1)}
                className="flex h-full w-10 cursor-pointer items-center justify-center bg-[#DB4444] text-xl text-white hover:bg-[#c23636]"
              >
                +
              </button>
            </div>

            <button
              type="button"
              onClick={buyNow}
              className="h-11 flex-1 cursor-pointer rounded bg-[#DB4444] px-8 font-medium text-white transition hover:bg-[#c23636]"
            >
              Buy Now
            </button>

            <button
              type="button"
              aria-label="Wishlist"
              onClick={() => toggleWishlist(product)}
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded border border-black/50 bg-white transition hover:border-black"
            >
              <HeartIcon active={inWishlist(product.name)} />
            </button>
          </div>

          {/* Delivery info */}
          <div className="mt-10 rounded border border-black/50">
            <div className="flex items-center gap-4 border-b border-black/50 p-4">
              <DeliveryIcon />
              <div>
                <p className="font-medium">Free Delivery</p>
                <p className="text-xs underline">
                  Enter your postal code for Delivery Availability
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4">
              <ReturnIcon />
              <div>
                <p className="font-medium">Return Delivery</p>
                <p className="text-xs">
                  Free 30 Days Delivery Returns.{" "}
                  <span className="underline">Details</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related items */}
      <div className="mb-12 mt-32 flex items-center gap-4">
        <span className="h-10 w-5 rounded bg-[#DB4444]" />
        <h2 className="font-semibold text-[#DB4444]">Related Item</h2>
      </div>

      <div className="grid grid-cols-1 gap-[30px] sm:grid-cols-2 lg:grid-cols-4">
        {relatedItems.map((item) => (
          <div key={item.id}>
            <div className="group relative flex h-[250px] items-center justify-center overflow-hidden rounded bg-[#F5F5F5]">
              {item.discount && (
                <span className="absolute left-3 top-3 rounded bg-[#DB4444] px-3 py-1 text-xs text-white">
                  {item.discount}
                </span>
              )}
              <Link
                href={`/products/${item.id}`}
                className="flex h-full w-full items-center justify-center p-4"
              >
                <Image
                  src={item.image}
                  alt={item.name}
                  width={190}
                  height={150}
                  style={{ width: "auto", height: "150px" }}
                  className="object-contain"
                />
              </Link>

              <div className="absolute right-3 top-3 flex flex-col gap-2">
                <button
                  type="button"
                  aria-label="Wishlist"
                  onClick={() => toggleWishlist(item)}
                  className="flex h-[34px] w-[34px] cursor-pointer items-center justify-center rounded-full bg-white shadow-sm transition hover:scale-110"
                >
                  <HeartIcon active={inWishlist(item.name)} size={20} />
                </button>
                <button
                  type="button"
                  aria-label="Quick view"
                  onClick={() => setPreview(item)}
                  className="flex h-[34px] w-[34px] cursor-pointer items-center justify-center rounded-full bg-white shadow-sm transition hover:scale-110"
                >
                  <EyeIcon />
                </button>
              </div>

              <button
                type="button"
                onClick={() => addRelated(item)}
                className="absolute bottom-0 left-0 w-full translate-y-full cursor-pointer bg-black py-2.5 text-white transition-transform duration-300 group-hover:translate-y-0"
              >
                {added === item.name ? "Added ✓" : "Add To Cart"}
              </button>
            </div>

            <Link href={`/products/${item.id}`}>
              <h3 className="mt-4 font-medium hover:text-[#DB4444]">
                {item.name}
              </h3>
            </Link>
            <div className="mt-2 flex items-center gap-3">
              <span className="text-[#DB4444]">${item.price}</span>
              {item.oldPrice && (
                <span className="text-gray-400 line-through">
                  ${item.oldPrice}
                </span>
              )}
            </div>
            <div className="mt-1 flex items-center gap-2">
              <Stars rating={item.rating} />
              <span className="text-sm font-semibold text-gray-500">
                ({item.reviews})
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Eye popup */}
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
    </div>
  );
}