"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useShop } from "@/context/ShopContext";

const links = [
  { name: "Home", href: "/" },
  { name: "Contact", href: "/contact" },
  { name: "About", href: "/about" },
  { name: "Sign Up", href: "/signup" },
];

const ACCOUNT_ITEMS = [
  {
    label: "Manage My Account",
    href: "/account",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20 21a8 8 0 0 0-16 0" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
  {
    label: "My Order",
    href: "/orders",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
        <path d="M3 6h18" />
        <path d="M16 10a4 4 0 0 1-8 0" />
      </svg>
    ),
  },
  {
    label: "My Cancellations",
    href: "/cancellations",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="m15 9-6 6" />
        <path d="m9 9 6 6" />
      </svg>
    ),
  },
  {
    label: "My Reviews",
    href: "/reviews",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
  },
];

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { cart, wishlist } = useShop();

  const [search, setSearch] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const accountRef = useRef(null);

  // Heart icon is red when you are on the wishlist page
  const onWishlist = pathname === "/wishlist";

  useEffect(() => {
    const syncAuth = () => {
      try {
        const raw = localStorage.getItem("exclusive_user");
        const logged = Boolean(raw && JSON.parse(raw)?.loggedIn);
        setIsLoggedIn(logged);
        if (!logged) setAccountOpen(false);
      } catch {
        setIsLoggedIn(false);
        setAccountOpen(false);
      }
    };

    syncAuth();
    window.addEventListener("auth-change", syncAuth);
    window.addEventListener("storage", syncAuth);
    return () => {
      window.removeEventListener("auth-change", syncAuth);
      window.removeEventListener("storage", syncAuth);
    };
  }, [pathname]);

  useEffect(() => {
    const handleOutside = (e) => {
      if (accountRef.current && !accountRef.current.contains(e.target)) {
        setAccountOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === "Escape") setAccountOpen(false);
    };

    document.addEventListener("mousedown", handleOutside);
    window.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("keydown", handleEsc);
    };
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!search.trim()) return;
    router.push(`/products?search=${encodeURIComponent(search.trim())}`);
  };

  const handleLogout = () => {
    localStorage.removeItem("exclusive_user");
    window.dispatchEvent(new Event("auth-change"));
    setIsLoggedIn(false);
    setAccountOpen(false);
    router.push("/login");
  };

  return (
    <header className="relative z-40 border-b border-black/30 bg-white">
      <div className="mx-auto flex max-w-[1170px] items-center justify-between px-4 py-4">
        <Link href="/" className="shrink-0">
          <Image
            src="/Logo.png"
            alt="Exclusive"
            width={118}
            height={24}
            className="h-auto w-[118px]"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-12 md:flex">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`border-b pb-1 text-base text-black ${
                  active ? "border-black/50" : "border-transparent"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-5">
          <form
            onSubmit={handleSearch}
            className="hidden items-center rounded bg-[#F5F5F5] py-[7px] pl-5 pr-3 lg:flex"
          >
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="What are you looking for?"
              className="w-[190px] bg-transparent text-xs text-black outline-none placeholder:text-black/50"
            />
            <button type="submit" aria-label="Search" className="cursor-pointer">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="M21 21l-4.3-4.3" />
              </svg>
            </button>
          </form>

          {/* Heart icon -> Wishlist page, or back to Home if already on Wishlist */}
          <Link
            href={onWishlist ? "/" : "/wishlist"}
            aria-label={onWishlist ? "Back to Home" : "Wishlist"}
            title={onWishlist ? "Back to Home" : "Wishlist"}
            className="relative flex h-8 w-8 cursor-pointer items-center justify-center"
          >
            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill={onWishlist ? "#DB4444" : "none"}
              stroke={onWishlist ? "#DB4444" : "#000000"}
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20.8 5.6a5 5 0 0 0-7.1 0L12 7.3l-1.7-1.7a5 5 0 0 0-7.1 7.1l1.7 1.7L12 21.5l7.1-7.1 1.7-1.7a5 5 0 0 0 0-7.1z" />
            </svg>
            {wishlist.length > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#DB4444] text-[10px] text-white">
                {wishlist.length}
              </span>
            )}
          </Link>

          {/* Cart icon (with count badge) */}
          <Link href="/cart" aria-label="Cart" className="relative shrink-0">
            <Image src="/cart_1.png" alt="Cart" width={30} height={30} />
            {cart.length > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#DB4444] text-[10px] text-white">
                {cart.length}
              </span>
            )}
          </Link>

          {isLoggedIn && (
            <div ref={accountRef} className="relative">
              <button
                type="button"
                aria-label="Account menu"
                aria-expanded={accountOpen}
                onClick={() => setAccountOpen((prev) => !prev)}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#DB4444] text-white transition hover:bg-[#c93838]"
              >
                <svg
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 21a8 8 0 0 0-16 0" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </button>

              {accountOpen && (
                <div className="absolute right-0 mt-3 w-56 rounded bg-black/75 py-3 text-white shadow-xl backdrop-blur-md">
                  <ul className="space-y-1">
                    {ACCOUNT_ITEMS.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setAccountOpen(false)}
                          className="flex items-center gap-3 px-4 py-2 text-sm text-white transition hover:bg-white/10"
                        >
                          {item.icon}
                          <span>{item.label}</span>
                        </Link>
                      </li>
                    ))}
                    <li>
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="flex w-full cursor-pointer items-center gap-3 px-4 py-2 text-left text-sm text-white transition hover:bg-white/10"
                      >
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                          <polyline points="16 17 21 12 16 7" />
                          <line x1="21" y1="12" x2="9" y2="12" />
                        </svg>
                        <span>Logout</span>
                      </button>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}