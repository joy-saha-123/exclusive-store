"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [statusMessage, setStatusMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (statusMessage) {
      setStatusMessage("");
      setIsError(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim()
    ) {
      setIsError(true);
      setStatusMessage("Please fill in Name, Email, and Phone fields.");
      return;
    }

    setIsError(false);
    setStatusMessage(
      "Your message has been sent! We will contact you within 24 hours."
    );
    setFormData({
      name: "",
      email: "",
      phone: "",
      message: "",
    });
  };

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
        <span className="font-medium text-black">Contact</span>
      </nav>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Info Card: Call To Us & Write To US */}
        <aside className="rounded bg-white px-8 py-10 shadow-[0_1px_13px_rgba(0,0,0,0.05)] lg:col-span-4">
          {/* Call To Us */}
          <div className="pb-8">
            <div className="mb-6 flex items-center gap-4">
              <Image
                src="/icons-phone.png"
                alt="Call To Us"
                width={40}
                height={40}
                className="h-10 w-10 object-contain"
              />
              <h2 className="text-base font-medium text-black">Call To Us</h2>
            </div>

            <p className="text-sm leading-6 text-black">
              We are available 24/7, 7 days a week.
            </p>
            <p className="mt-3 text-sm text-black">Phone: +8801611112222</p>
          </div>

          <hr className="border-black/25" />

          {/* Write To US */}
          <div className="pt-8">
            <div className="mb-6 flex items-center gap-4">
              <Image
                src="/icons-mail.png"
                alt="Write To US"
                width={40}
                height={40}
                className="h-10 w-10 object-contain"
              />
              <h2 className="text-base font-medium text-black">Write To US</h2>
            </div>

            <p className="text-sm leading-6 text-black">
              Fill out our form and we will contact you within 24 hours.
            </p>
            <p className="mt-4 text-sm text-black">
              Emails: customer@exclusive.com
            </p>
            <p className="mt-3 text-sm text-black">
              Emails: support@exclusive.com
            </p>
          </div>
        </aside>

        {/* Right Contact Form */}
        <div className="rounded bg-white px-6 py-8 shadow-[0_1px_13px_rgba(0,0,0,0.05)] sm:px-8 sm:py-10 lg:col-span-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name *"
                aria-label="Your Name"
                className="h-12 w-full rounded bg-[#F5F5F5] px-4 text-sm text-black placeholder:text-black/45 outline-none focus:ring-1 focus:ring-black/25"
              />

              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="Your Email *"
                aria-label="Your Email"
                className="h-12 w-full rounded bg-[#F5F5F5] px-4 text-sm text-black placeholder:text-black/45 outline-none focus:ring-1 focus:ring-black/25"
              />

              <input
                type="tel"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="Your Phone *"
                aria-label="Your Phone"
                className="h-12 w-full rounded bg-[#F5F5F5] px-4 text-sm text-black placeholder:text-black/45 outline-none focus:ring-1 focus:ring-black/25"
              />
            </div>

            <div>
              <textarea
                name="message"
                rows={8}
                value={formData.message}
                onChange={handleChange}
                placeholder="Your Message"
                aria-label="Your Message"
                className="w-full resize-none rounded bg-[#F5F5F5] p-4 text-sm text-black placeholder:text-black/45 outline-none focus:ring-1 focus:ring-black/25"
              />
            </div>

            {statusMessage && (
              <p
                className={`text-sm font-medium ${
                  isError ? "text-[#DB4444]" : "text-emerald-600"
                }`}
              >
                {statusMessage}
              </p>
            )}

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className="h-12 cursor-pointer rounded bg-[#DB4444] px-11 text-sm font-medium text-white transition hover:bg-[#c93838]"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}