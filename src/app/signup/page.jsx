"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

// Save the user so the Header shows the account icon (same as Login)
function saveUser(user) {
  localStorage.setItem("exclusive_user", JSON.stringify({ ...user, loggedIn: true }));
  window.dispatchEvent(new Event("auth-change"));
}

export default function SignUpPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    contact: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.contact.trim() || !form.password.trim()) {
      setError("Please fill in Name, Email or Phone Number, and Password.");
      return;
    }

    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    // Create the account + log in
    saveUser({ name: form.name.trim(), contact: form.contact.trim() });

    setSubmitted(true);
    setTimeout(() => {
      router.push("/products");
    }, 1000);
  };

  const handleGoogleSignUp = () => {
    saveUser({ name: "Google User", contact: "" });

    setSubmitted(true);
    setTimeout(() => {
      router.push("/products");
    }, 800);
  };

  return (
    <section className="mx-auto max-w-[1440px] py-10 lg:py-16">
      <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-16 xl:gap-24">
        {/* Left Side Image */}
        <div className="w-full overflow-hidden rounded-r bg-[#CBE4E8] lg:w-[54%] xl:w-[56%]">
          <Image
            src="/Side-Image.jpg"
            alt="Create an account - Exclusive shopping"
            width={805}
            height={780}
            className="h-[360px] w-full object-cover sm:h-[520px] lg:h-[680px]"
            priority
          />
        </div>

        {/* Right Side Form */}
        <div className="w-full max-w-[371px] px-4 sm:px-0 lg:w-[40%]">
          <h1 className="text-3xl font-medium tracking-[0.04em] text-black sm:text-[36px] sm:leading-[38px]">
            Create an account
          </h1>
          <p className="mt-3 text-base text-black">Enter your details below</p>

          <form onSubmit={handleSubmit} className="mt-9 space-y-8" noValidate>
            <div>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Name"
                className="w-full border-b border-[#808080] pb-2 text-base text-black placeholder-[#7D8184] outline-none transition focus:border-black"
              />
            </div>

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

            {submitted && (
              <p className="text-sm font-medium text-emerald-600">
                Account created! Redirecting...
              </p>
            )}

            <div className="space-y-4 pt-1">
              <button
                type="submit"
                className="h-[56px] w-full cursor-pointer rounded bg-[#DB4444] text-base font-medium text-white transition hover:bg-[#c93838]"
              >
                Create Account
              </button>

              <button
                type="button"
                onClick={handleGoogleSignUp}
                className="flex h-[56px] w-full cursor-pointer items-center justify-center gap-4 rounded border border-[#999999] bg-white text-base text-black transition hover:bg-gray-50"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.5-1.14 2.77-2.4 3.62v3.01h3.88c2.27-2.09 3.54-5.17 3.54-8.87z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.01c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.26v3.11C3.23 21.3 7.28 24 12 24z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.28 14.28c-.24-.72-.38-1.49-.38-2.28s.14-1.56.38-2.28V6.61H1.26C.46 8.2 0 10.04 0 12s.46 3.8 1.26 5.39l4.02-3.11z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.28 0 3.23 2.7 1.26 6.61l4.02 3.11c.95-2.85 3.6-4.97 6.72-4.97z"
                  />
                </svg>
                <span>Sign up with Google</span>
              </button>
            </div>
          </form>

          <p className="mt-8 text-center text-base text-[#4D4D4D]">
            Already have account?{" "}
            <Link
              href="/login"
              className="ml-2 border-b border-[#4D4D4D] pb-0.5 font-medium text-black transition hover:border-black"
            >
              Log in
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}