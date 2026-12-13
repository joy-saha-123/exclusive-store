"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const STATS = [
  {
    id: "sellers",
    value: "10.5k",
    label: "Sellers active our site",
    image: "/Services-4.png",
  },
  {
    id: "sales",
    value: "33k",
    label: "Monthly Product Sale",
    image: "/Services-5.png",
  },
  {
    id: "customers",
    value: "45.5k",
    label: "Customer active in our site",
    image: "/Services-6.png",
  },
  {
    id: "annual",
    value: "25k",
    label: "Anual gross sale in our site",
    image: "/Services-7.png",
  },
];

const TEAM = [
  {
    name: "Tom Cruise",
    role: "Founder & Chairman",
    image: "/model-1.png",
  },
  {
    name: "Emma Watson",
    role: "Managing Director",
    image: "/model-2.png",
  },
  {
    name: "Will Smith",
    role: "Product Designer",
    image: "/model-3.png",
  },
];

const SERVICES = [
  {
    title: "FREE AND FAST DELIVERY",
    subtitle: "Free delivery for all orders over $140",
    image: "/Services-1.png",
  },
  {
    title: "24/7 CUSTOMER SERVICE",
    subtitle: "Friendly 24/7 customer support",
    image: "/Services-2.png",
  },
  {
    title: "MONEY BACK GUARANTEE",
    subtitle: "We reurn money within 30 days",
    image: "/Services-3.png",
  },
];

export default function AboutPage() {
  const [selectedStat, setSelectedStat] = useState("sellers");

  return (
    <section className="mx-auto max-w-[1170px] px-4 py-12">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-12 flex items-center gap-2 text-sm text-black/50"
      >
        <Link href="/" className="hover:text-black">
          Home
        </Link>
        <span>/</span>
        <span className="font-medium text-black">About</span>
      </nav>

      {/* Our Story Section */}
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="space-y-6 lg:col-span-6">
          <h1 className="text-4xl font-semibold tracking-wider text-black sm:text-5xl">
            Our Story
          </h1>
          <p className="text-base leading-7 text-black/85">
            Launced in 2015, Exclusive is South Asia’s premier online shopping
            makterplace with an active presense in Bangladesh. Supported by wide
            range of tailored marketing, data and service solutions, Exclusive
            has 10,500 sallers and 300 brands and serves 3 millioons customers
            across the region.
          </p>
          <p className="text-base leading-7 text-black/85">
            Exclusive has more than 1 Million products to offer, growing at a
            very fast. Exclusive offers a diverse assotment in categories
            ranging from consumer.
          </p>
        </div>

        <div className="lg:col-span-6">
          <div className="relative h-[340px] w-full overflow-hidden rounded bg-[#EB7EA8] sm:h-[460px]">
            <Image
              src="/Side-Image-2.png"
              alt="Two women shopping with bags"
              fill
              sizes="(max-width: 1024px) 100vw, 570px"
              className="object-cover object-top"
              priority
            />
          </div>
        </div>
      </div>

      {/* Stats Grid (Services-4.png to Services-7.png) */}
      <div className="mt-24 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map((stat) => {
          const isActive = selectedStat === stat.id;
          return (
            <button
              key={stat.id}
              type="button"
              onClick={() => setSelectedStat(stat.id)}
              className={`flex cursor-pointer flex-col items-center justify-center rounded border px-4 py-8 text-center transition ${
                isActive
                  ? "border-[#DB4444] bg-[#DB4444] text-white shadow-md"
                  : "border-black/20 bg-white text-black hover:border-black/40"
              }`}
            >
              <div className="mb-4 flex h-16 w-16 items-center justify-center">
                <Image
                  src={stat.image}
                  alt={stat.label}
                  width={64}
                  height={64}
                  className="h-16 w-16 object-contain"
                />
              </div>

              <span className="text-2xl font-bold tracking-wide sm:text-3xl">
                {stat.value}
              </span>
              <span
                className={`mt-2 text-sm ${
                  isActive ? "text-white/95" : "text-black/80"
                }`}
              >
                {stat.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Team Section */}
      <div className="mt-24 grid grid-cols-1 gap-8 md:grid-cols-3">
        {TEAM.map((member) => (
          <div key={member.name} className="group">
            <div className="relative h-[380px] w-full overflow-hidden rounded bg-[#F5F5F5]">
              <Image
                src={member.image}
                alt={member.name}
                fill
                sizes="(max-width: 768px) 100vw, 370px"
                className="object-contain object-bottom pt-6 transition duration-300 group-hover:scale-105"
              />
            </div>

            <div className="mt-6">
              <h2 className="text-2xl font-medium tracking-wide text-black">
                {member.name}
              </h2>
              <p className="mt-1 text-sm text-black/80">{member.role}</p>

              {/* Social Icons */}
              <div className="mt-4 flex items-center gap-4 text-black">
                <a
                  href="#"
                  aria-label={`${member.name} Twitter`}
                  className="transition hover:text-[#DB4444]"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                  </svg>
                </a>

                <a
                  href="#"
                  aria-label={`${member.name} Instagram`}
                  className="transition hover:text-[#DB4444]"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>

                <a
                  href="#"
                  aria-label={`${member.name} LinkedIn`}
                  className="transition hover:text-[#DB4444]"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect width="4" height="12" x="2" y="9" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Services Section (Services-1.png to Services-3.png) */}
      <div className="mx-auto mt-28 grid max-w-[940px] grid-cols-1 gap-10 text-center sm:grid-cols-3">
        {SERVICES.map((srv) => (
          <div key={srv.title} className="flex flex-col items-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center">
              <Image
                src={srv.image}
                alt={srv.title}
                width={64}
                height={64}
                className="h-16 w-16 object-contain"
              />
            </div>

            <h3 className="text-base font-semibold tracking-wide text-black">
              {srv.title}
            </h3>
            <p className="mt-1.5 text-sm text-black/80">{srv.subtitle}</p>
          </div>
        ))}
      </div>
    </section>
  );
}