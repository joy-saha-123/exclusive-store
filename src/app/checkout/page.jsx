"use client";

import { useState } from "react";
import Link from "next/link";
import { useShop } from "@/context/ShopContext";

export default function CheckoutPage() {
  const { cart, clearCart } = useShop();

  const [billing, setBilling] = useState({
    firstName: "",
    companyName: "",
    streetAddress: "",
    apartment: "",
    townCity: "",
    phoneNumber: "",
    emailAddress: "",
    saveInfo: true,
  });

  const [paymentMethod, setPaymentMethod] = useState("cod"); // "bank" | "cod"
  const [couponCode, setCouponCode] = useState("");
  const [discountRate, setDiscountRate] = useState(0);
  const [couponMessage, setCouponMessage] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(false);

  const itemsToRender =
    cart && cart.length > 0
      ? cart
      : [
          {
            name: "LCD Monitor",
            price: 650,
            qty: 1,
            image: "/monitor.png",
          },
          {
            name: "H1 Gamepad",
            price: 1100,
            qty: 1,
            image: "/gamepad.png",
          },
        ];

  const subtotal = itemsToRender.reduce(
    (sum, item) => sum + Number(item.price || 0) * Number(item.qty || 1),
    0
  );
  const discountAmount = Math.round(subtotal * discountRate);
  const total = Math.max(0, subtotal - discountAmount);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setBilling((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const code = couponCode.trim().toUpperCase();
    if (!code) {
      setCouponMessage("Please enter a coupon code.");
      return;
    }
    if (code === "SAVE10") {
      setDiscountRate(0.1);
      setCouponMessage("10% discount applied!");
    } else {
      setDiscountRate(0);
      setCouponMessage("Invalid coupon code.");
    }
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (
      !billing.firstName.trim() ||
      !billing.streetAddress.trim() ||
      !billing.townCity.trim() ||
      !billing.phoneNumber.trim() ||
      !billing.emailAddress.trim()
    ) {
      return;
    }

    if (billing.saveInfo && typeof window !== "undefined") {
      localStorage.setItem("exclusive_billing", JSON.stringify(billing));
    }

    clearCart?.();
    setOrderPlaced(true);
  };

  return (
    <section className="mx-auto max-w-[1170px] px-4 py-12">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-12 flex flex-wrap items-center gap-2 text-sm text-black/50"
      >
        <Link href="/account" className="hover:text-black">
          Account
        </Link>
        <span>/</span>
        <Link href="/account" className="hover:text-black">
          My Account
        </Link>
        <span>/</span>
        <Link href="/products" className="hover:text-black">
          Product
        </Link>
        <span>/</span>
        <Link href="/cart" className="hover:text-black">
          View Cart
        </Link>
        <span>/</span>
        <span className="font-medium text-black">CheckOut</span>
      </nav>

      {orderPlaced ? (
        <div className="rounded border border-black/15 bg-[#F5F5F5] p-8 text-center">
          <h2 className="text-2xl font-semibold text-black">
            Order Placed Successfully!
          </h2>
          <p className="mt-2 text-sm text-black/70">
            Thank you for shopping with Exclusive. Your order has been recorded.
          </p>
          <Link
            href="/products"
            className="mt-6 inline-block rounded bg-[#DB4444] px-8 py-3 text-sm font-medium text-white transition hover:bg-[#c93838]"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <form
          onSubmit={handlePlaceOrder}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16"
        >
          {/* Left Column: Billing Details */}
          <div className="lg:col-span-6">
            <h1 className="mb-8 text-3xl font-medium tracking-wide text-black">
              Billing Details
            </h1>

            <div className="space-y-6">
              <div>
                <label
                  htmlFor="firstName"
                  className="mb-2 block text-sm text-black/50"
                >
                  First Name<span className="text-[#DB4444]">*</span>
                </label>
                <input
                  id="firstName"
                  name="firstName"
                  type="text"
                  required
                  value={billing.firstName}
                  onChange={handleChange}
                  className="h-12 w-full rounded bg-[#F5F5F5] px-4 text-sm text-black outline-none focus:ring-1 focus:ring-black/30"
                />
              </div>

              <div>
                <label
                  htmlFor="companyName"
                  className="mb-2 block text-sm text-black/50"
                >
                  Company Name
                </label>
                <input
                  id="companyName"
                  name="companyName"
                  type="text"
                  value={billing.companyName}
                  onChange={handleChange}
                  className="h-12 w-full rounded bg-[#F5F5F5] px-4 text-sm text-black outline-none focus:ring-1 focus:ring-black/30"
                />
              </div>

              <div>
                <label
                  htmlFor="streetAddress"
                  className="mb-2 block text-sm text-black/50"
                >
                  Street Address<span className="text-[#DB4444]">*</span>
                </label>
                <input
                  id="streetAddress"
                  name="streetAddress"
                  type="text"
                  required
                  value={billing.streetAddress}
                  onChange={handleChange}
                  className="h-12 w-full rounded bg-[#F5F5F5] px-4 text-sm text-black outline-none focus:ring-1 focus:ring-black/30"
                />
              </div>

              <div>
                <label
                  htmlFor="apartment"
                  className="mb-2 block text-sm text-black/50"
                >
                  Apartment, floor, etc. (optional)
                </label>
                <input
                  id="apartment"
                  name="apartment"
                  type="text"
                  value={billing.apartment}
                  onChange={handleChange}
                  className="h-12 w-full rounded bg-[#F5F5F5] px-4 text-sm text-black outline-none focus:ring-1 focus:ring-black/30"
                />
              </div>

              <div>
                <label
                  htmlFor="townCity"
                  className="mb-2 block text-sm text-black/50"
                >
                  Town/City<span className="text-[#DB4444]">*</span>
                </label>
                <input
                  id="townCity"
                  name="townCity"
                  type="text"
                  required
                  value={billing.townCity}
                  onChange={handleChange}
                  className="h-12 w-full rounded bg-[#F5F5F5] px-4 text-sm text-black outline-none focus:ring-1 focus:ring-black/30"
                />
              </div>

              <div>
                <label
                  htmlFor="phoneNumber"
                  className="mb-2 block text-sm text-black/50"
                >
                  Phone Number<span className="text-[#DB4444]">*</span>
                </label>
                <input
                  id="phoneNumber"
                  name="phoneNumber"
                  type="tel"
                  required
                  value={billing.phoneNumber}
                  onChange={handleChange}
                  className="h-12 w-full rounded bg-[#F5F5F5] px-4 text-sm text-black outline-none focus:ring-1 focus:ring-black/30"
                />
              </div>

              <div>
                <label
                  htmlFor="emailAddress"
                  className="mb-2 block text-sm text-black/50"
                >
                  Email Address<span className="text-[#DB4444]">*</span>
                </label>
                <input
                  id="emailAddress"
                  name="emailAddress"
                  type="email"
                  required
                  value={billing.emailAddress}
                  onChange={handleChange}
                  className="h-12 w-full rounded bg-[#F5F5F5] px-4 text-sm text-black outline-none focus:ring-1 focus:ring-black/30"
                />
              </div>

              <label className="flex cursor-pointer items-center gap-3 pt-1 text-sm text-black">
                <input
                  type="checkbox"
                  name="saveInfo"
                  checked={billing.saveInfo}
                  onChange={handleChange}
                  className="h-4 w-4 accent-[#DB4444]"
                />
                <span>Save this information for faster check-out next time</span>
              </label>
            </div>
          </div>

          {/* Right Column: Order Summary, Payment & Coupon */}
          <div className="pt-2 lg:col-span-6 lg:pt-14">
            <div className="max-w-[460px] space-y-6">
              {/* Cart Items */}
              <div className="space-y-5">
                {itemsToRender.map((item, idx) => {
                  const lineTotal =
                    Number(item.price || 0) * Number(item.qty || 1);
                  return (
                    <div
                      key={`${item.name}-${idx}`}
                      className="flex items-center justify-between gap-4 text-sm text-black"
                    >
                      <div className="flex items-center gap-4">
                        <img
                          src={item.image || "/monitor.png"}
                          alt={item.name}
                          className="h-12 w-12 object-contain"
                        />
                        <span>
                          {item.name}
                          {item.qty > 1 ? ` × ${item.qty}` : ""}
                        </span>
                      </div>
                      <span>${lineTotal}</span>
                    </div>
                  );
                })}
              </div>

              {/* Totals */}
              <div className="space-y-4 pt-2 text-sm text-black">
                <div className="flex items-center justify-between border-b border-black/20 pb-4">
                  <span>Subtotal:</span>
                  <span>${subtotal}</span>
                </div>

                {discountAmount > 0 && (
                  <div className="flex items-center justify-between border-b border-black/20 pb-4 text-[#DB4444]">
                    <span>Discount:</span>
                    <span>-${discountAmount}</span>
                  </div>
                )}

                <div className="flex items-center justify-between border-b border-black/20 pb-4">
                  <span>Shipping:</span>
                  <span>Free</span>
                </div>

                <div className="flex items-center justify-between text-base font-medium">
                  <span>Total:</span>
                  <span>${total}</span>
                </div>
              </div>

              {/* Payment Method */}
              <div className="space-y-4 pt-2 text-sm text-black">
                <div className="flex items-center justify-between gap-3">
                  <label className="flex cursor-pointer items-center gap-3">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="bank"
                      checked={paymentMethod === "bank"}
                      onChange={() => setPaymentMethod("bank")}
                      className="h-4 w-4 accent-black"
                    />
                    <span>Bank</span>
                  </label>

                  <div className="flex items-center gap-2 text-xs font-semibold">
                    <span className="rounded border border-black/15 px-1.5 py-0.5 text-[#E2136E]">
                      bKash
                    </span>
                    <span className="rounded border border-black/15 px-1.5 py-0.5 text-[#1A1F71]">
                      VISA
                    </span>
                    <span className="rounded border border-black/15 px-1.5 py-0.5 text-[#EB001B]">
                      MasterCard
                    </span>
                    <span className="rounded border border-black/15 px-1.5 py-0.5 text-[#F6921E]">
                      নগদ
                    </span>
                  </div>
                </div>

                <label className="flex cursor-pointer items-center gap-3">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={paymentMethod === "cod"}
                    onChange={() => setPaymentMethod("cod")}
                    className="h-4 w-4 accent-black"
                  />
                  <span>Cash on delivery</span>
                </label>
              </div>

              {/* Coupon Row */}
              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                <input
                  type="text"
                  placeholder="Coupon Code"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="h-12 flex-1 rounded border border-black/60 px-4 text-sm text-black outline-none focus:border-black"
                />
                <button
                  type="button"
                  onClick={handleApplyCoupon}
                  className="h-12 cursor-pointer rounded bg-[#DB4444] px-7 text-sm font-medium text-white transition hover:bg-[#c93838]"
                >
                  Apply Coupon
                </button>
              </div>
              {couponMessage && (
                <p className="text-xs text-black/70">{couponMessage}</p>
              )}

              {/* Place Order Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="h-12 cursor-pointer rounded bg-[#DB4444] px-11 text-sm font-medium text-white transition hover:bg-[#c93838]"
                >
                  Place Order
                </button>
              </div>
            </div>
          </div>
        </form>
      )}
    </section>
  );
}