"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

// Image names must match the files inside /public exactly (capital letters matter on Vercel)
const ACCOUNT_LINKS = [
  { label: "My Account", href: "/account" },
  { label: "Login / Register", href: "/login" },
  { label: "Cart", href: "/cart" },
  { label: "Wishlist", href: "/wishlist" },
  { label: "Shop", href: "/products" },
];

const QUICK_LINKS = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms Of Use", href: "/terms" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

const SOCIALS = [
  { name: "Facebook", image: "/Icon-Facebook.png", href: "#" },
  { name: "Twitter", image: "/Icon-Twitter.png", href: "#" },
  { name: "Instagram", image: "/icon-instagram.png", href: "#" },
  { name: "LinkedIn", image: "/Icon-Linkedin.png", href: "#" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const subscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setDone(true);
    setEmail("");
    setTimeout(() => setDone(false), 2500);
  };

  const linkClass = "transition hover:text-gray-300";

  return (
    <footer className="bg-black text-white">
      <div className="mx-auto grid max-w-[1170px] gap-10 px-4 pb-16 pt-20 sm:grid-cols-2 lg:grid-cols-[1.3fr_1.2fr_1fr_1fr_1.1fr]">
        {/* Exclusive + Subscribe */}
        <div>
          <h2 className="mb-6 text-2xl font-bold tracking-wide">Exclusive</h2>
          <h3 className="mb-4 text-xl">Subscribe</h3>
          <p className="mb-4">Get 10% off your first order</p>
          <form
            onSubmit={subscribe}
            className="flex w-full max-w-[217px] items-center rounded border border-white px-3 py-2.5"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full bg-transparent text-sm outline-none placeholder:text-gray-400"
            />
            <button type="submit" aria-label="Subscribe">
              <Image src="/icon-send.png" alt="" width={24} height={24} />
            </button>
          </form>
          {done && <p className="mt-2 text-sm text-green-400">Subscribed! ✓</p>}
        </div>

        {/* Support */}
        <div>
          <h3 className="mb-6 text-xl">Support</h3>
          <ul className="space-y-3">
            <li className="max-w-[175px]">111 Bijoy sarani, Dhaka, DH 1515, Bangladesh.</li>
            <li>exclusive@gmail.com</li>
            <li>+88015-88888-9999</li>
          </ul>
        </div>

        {/* Account */}
        <div>
          <h3 className="mb-6 text-xl">Account</h3>
          <ul className="space-y-4">
            {ACCOUNT_LINKS.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Link */}
        <div>
          <h3 className="mb-6 text-xl">Quick Link</h3>
          <ul className="space-y-4">
            {QUICK_LINKS.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Download App */}
        <div>
          <h3 className="mb-6 text-xl">Download App</h3>
          <p className="mb-2 text-xs text-gray-400">Save $3 with App New User Only</p>
          <div className="flex gap-2">
            <Image src="/Qr-Code.png" alt="QR code" width={80} height={80} className="h-20 w-20" />
            <div className="flex flex-col justify-between">
              <Image src="/google-play.png" alt="Get it on Google Play" width={106} height={32} className="h-auto w-[106px]" />
              <Image src="/download-appstore.png" alt="Download on the App Store" width={106} height={34} className="h-auto w-[106px]" />
            </div>
          </div>
          <div className="mt-6 flex items-center gap-6">
            {SOCIALS.map((s) => (
              <a key={s.name} href={s.href} aria-label={s.name} className="transition hover:opacity-70">
                <Image src={s.image} alt={s.name} width={24} height={24} />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10 py-4 text-center text-base text-white/30">
        <span className="mr-2">©</span>Copyright Rimel 2022. All right reserved
      </div>
    </footer>
  );
}