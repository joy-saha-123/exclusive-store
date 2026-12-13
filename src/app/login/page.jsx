"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    contact: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.contact.trim() || !form.password.trim()) {
      setError("Please enter your Email or Phone Number and Password.");
      return;
    }

    localStorage.setItem(
      "exclusive_user",
      JSON.stringify({
        loggedIn: true,
        contact: form.contact.trim(),
      })
    );
    window.dispatchEvent(new Event("auth-change"));

    setError("");
    setLoggedIn(true);

    setTimeout(() => {
      router.push("/products");
    }, 800);
  };

  return (
    <section className="mx-auto max-w-[1440px] py-10 lg:py-16">
      <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-16 xl:gap-24">
        <div className="w-full overflow-hidden rounded-r bg-[#CBE4E8] lg:w-[54%] xl:w-[56%]">
          <Image
            src="/Side-Image.jpg"
            alt="Log in to Exclusive"
            width={805}
            height={780}
            className="h-[360px] w-full object-cover sm:h-[520px] lg:h-[680px]"
            priority
          />
        </div>

        <div className="w-full max-w-[371px] px-4 sm:px-0 lg:w-[40%]">
          <h1 className="text-3xl font-medium tracking-[0.04em] text-black sm:text-[36px] sm:leading-[38px]">
            Log in to Exclusive
          </h1>
          <p className="mt-3 text-base text-black">Enter your details below</p>

          <form onSubmit={handleSubmit} className="mt-9 space-y-8" noValidate>
            <div>
              <input
                type="text"
                name="contact"
                value={form.contact}
                onChange={handleChange}
                placeholder="Email or Phone Number"
                className="w-full border-b border-[#808080] pb-2 text-base text-black placeholder-[#7D8184] outline-none transition focus:border-black"
              />
            </div>

            <div className="relative flex items-center border-b border-[#808080] pb-2 transition focus-within:border-black">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Password"
                className="w-full pr-14 text-base text-black placeholder-[#7D8184] outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="cursor-pointer text-xs font-medium text-[#7D8184] hover:text-black"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            {error && <p className="text-sm text-[#DB4444]">{error}</p>}

            {loggedIn && (
              <p className="text-sm font-medium text-emerald-600">
                Logged in successfully! Redirecting...
              </p>
            )}

            <div className="flex items-center justify-between gap-4 pt-1">
              <button
                type="submit"
                className="h-[56px] w-[143px] cursor-pointer rounded bg-[#DB4444] text-base font-medium text-white transition hover:bg-[#c93838]"
              >
                Log In
              </button>

              <Link
                href="/forgot-password"
                className="text-base text-[#DB4444] transition hover:underline"
              >
                Forget Password?
              </Link>
            </div>
          </form>

          <p className="mt-8 text-sm text-[#4D4D4D]">
            Don&apos;t have an account?{" "}
            <Link
              href="/signup"
              className="ml-1 border-b border-[#4D4D4D] pb-0.5 font-medium text-black transition hover:border-black"
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}