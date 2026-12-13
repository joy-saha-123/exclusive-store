"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useShop } from "@/context/ShopContext";

// Test coupon: type EXCLUSIVE10 for 10% off
const COUPONS = { EXCLUSIVE10: 10 };

function Stepper({ value, onChange }) {
  return (
    <div className="flex h-11 w-[74px] items-center justify-between rounded border border-black/40 px-3">
      <span>{String(value).padStart(2, "0")}</span>
      <span className="flex flex-col">
        <button
          type="button"
          aria-label="Increase"
          onClick={() => onChange(value + 1)}
          className="cursor-pointer leading-none"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 15l6-6 6 6" />
          </svg>
        </button>
        <button
          type="button"
          aria-label="Decrease"
          onClick={() => onChange(Math.max(1, value - 1))}
          className="cursor-pointer leading-none"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>
      </span>
    </div>
  );
}

function getFallbackImage(name = "") {
  const lower = name.toLowerCase();
  if (lower.includes("speaker")) return "/new-speaker.png";
  if (lower.includes("keyboard")) return "/keyboard.png";
  if (lower.includes("telephone") || lower.includes("monitor")) return "/tele.png";
  return "/new-speaker.png";
}

function CartItemImage({ src, alt }) {
  const fallbackSrc = getFallbackImage(alt);
  const [imgSrc, setImgSrc] = useState(src || fallbackSrc);

  useEffect(() => {
    setImgSrc(src || fallbackSrc);
  }, [src, fallbackSrc]);

  return (
    <Image
      src={imgSrc}
      alt={alt}
      width={54}
      height={54}
      onError={() => {
        if (imgSrc !== fallbackSrc) {
          setImgSrc(fallbackSrc);
        }
      }}
      style={{ width: "54px", height: "54px" }}
      className="object-contain"
    />
  );
}

export default function CartPage() {
  const { cart, setQty, removeFromCart, ready } = useShop();
  const [code, setCode] = useState("");
  const [discount, setDiscount] = useState(0); // percent
  const [msg, setMsg] = useState("");
  const [updated, setUpdated] = useState(false);

  // Wait until saved cart is loaded (avoids a flash of "cart is empty")
  if (!ready) return <div className="min-h-[60vh]" />;

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const activeDiscount = cart.length === 0 ? 0 : discount;
  const discountAmount = Math.round((subtotal * activeDiscount) / 100);
  const total = subtotal - discountAmount;

  const applyCoupon = () => {
    const pct = COUPONS[code.trim().toUpperCase()];
    if (pct) {
      setDiscount(pct);
      setMsg(`Coupon applied: ${pct}% off`);
    } else {
      setDiscount(0);
      setMsg("Invalid coupon code");
    }
  };

  const updateCart = () => {
    setUpdated(true);
    setTimeout(() => setUpdated(false), 1500);
  };

  const rowClass =
    "grid grid-cols-2 items-center gap-4 rounded px-6 py-6 shadow-[0_1px_13px_rgba(0,0,0,0.08)] md:grid-cols-4";
  const outlineBtn =
    "rounded border border-black/50 px-12 py-4 font-medium transition hover:bg-black hover:text-white";

  return (
    <div className="mx-auto max-w-[1170px] px-4 py-10">
      {/* Breadcrumb */}
      <p className="mb-20 text-sm text-gray-500">
        <Link href="/" className="hover:underline">
          Home
        </Link>
        <span className="mx-3">/</span>
        <span className="text-black">Cart</span>
      </p>

      {cart.length === 0 ? (
        <div className="py-20 text-center">
          <h1 className="mb-6 text-2xl font-medium">Your cart is empty</h1>
          <Link href="/products" className={`inline-block ${outlineBtn}`}>
            Return To Shop
          </Link>
        </div>
      ) : (
        <>
          {/* Table header */}
          <div className={`${rowClass} hidden md:grid`}>
            <span>Product</span>
            <span>Price</span>
            <span>Quantity</span>
            <span className="text-right">Subtotal</span>
          </div>

          {/* Items */}
          <div className="mt-10 space-y-10">
            {cart.map((item) => (
              <div key={item.name} className={rowClass}>
                <div className="flex items-center gap-5">
                  <div className="relative">
                    <CartItemImage src={item.image} alt={item.name} />
                    <button
                      type="button"
                      aria-label="Remove item"
                      onClick={() => removeFromCart(item.name)}
                      className="absolute -left-2 -top-2 flex h-[18px] w-[18px] cursor-pointer items-center justify-center rounded-full bg-[#DB4444] text-[10px] text-white"
                    >
                      ✕
                    </button>
                  </div>
                  <span>{item.name}</span>
                </div>
                <span>${item.price}</span>
                <Stepper value={item.qty} onChange={(q) => setQty(item.name, q)} />
                <span className="md:text-right">${item.price * item.qty}</span>
              </div>
            ))}
          </div>

          {/* Buttons */}
          <div className="mt-6 flex flex-wrap justify-between gap-4">
            <Link href="/products" className={outlineBtn}>
              Return To Shop
            </Link>
            <button
              type="button"
              onClick={updateCart}
              className={`${outlineBtn} cursor-pointer`}
            >
              {updated ? "Cart Updated ✓" : "Update Cart"}
            </button>
          </div>

          {/* Coupon + total */}
          <div className="mt-20 flex flex-col justify-between gap-10 lg:flex-row">
            <div>
              <div className="flex flex-wrap gap-4">
                <input
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="Coupon Code"
                  className="h-14 w-[300px] rounded border border-black px-6 outline-none placeholder:text-gray-400"
                />
                <button
                  type="button"
                  onClick={applyCoupon}
                  className="h-14 cursor-pointer rounded bg-[#DB4444] px-12 font-medium text-white transition hover:bg-[#c23636]"
                >
                  Apply Coupon
                </button>
              </div>
              {msg && (
                <p
                  className={`mt-3 text-sm ${
                    activeDiscount ? "text-green-600" : "text-[#DB4444]"
                  }`}
                >
                  {msg}
                </p>
              )}
            </div>

            <div className="w-full max-w-[470px] rounded border border-black p-6">
              <h2 className="mb-6 text-xl font-medium">Cart Total</h2>
              <div className="flex justify-between border-b border-black/40 pb-4">
                <span>Subtotal:</span>
                <span>${subtotal}</span>
              </div>
              {activeDiscount > 0 && (
                <div className="flex justify-between border-b border-black/40 py-4 text-green-600">
                  <span>Discount ({activeDiscount}%):</span>
                  <span>-${discountAmount}</span>
                </div>
              )}
              <div className="flex justify-between border-b border-black/40 py-4">
                <span>Shipping:</span>
                <span>Free</span>
              </div>
              <div className="flex justify-between py-4">
                <span>Total:</span>
                <span>${total}</span>
              </div>
              <div className="flex justify-center">
                <Link
                  href="/checkout"
                  className="rounded bg-[#DB4444] px-12 py-4 font-medium text-white transition hover:bg-[#c23636]"
                >
                  Proceed to checkout
                </Link>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}