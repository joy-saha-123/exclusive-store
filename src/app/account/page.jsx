"use client";

import { useState } from "react";
import Link from "next/link";

export default function AccountPage() {
  const [activeTab, setActiveTab] = useState("profile");

  const [profile, setProfile] = useState({
    firstName: "Md",
    lastName: "Rimel",
    email: "rimel1111@gmail.com",
    address: "Kingston, 5236, United State",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [statusMessage, setStatusMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
    if (statusMessage) setStatusMessage("");
  };

  const handleCancel = () => {
    setProfile((prev) => ({
      ...prev,
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    }));
    setStatusMessage("Changes cancelled.");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      profile.newPassword &&
      profile.newPassword !== profile.confirmPassword
    ) {
      setStatusMessage("New password and confirm password do not match.");
      return;
    }

    setStatusMessage("Profile changes saved!");
    setProfile((prev) => ({
      ...prev,
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    }));
  };

  return (
    <section className="mx-auto max-w-[1170px] px-4 py-12">
      {/* Top Breadcrumb + Welcome */}
      <div className="mb-12 flex flex-wrap items-center justify-between gap-4 text-sm">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-black/50"
        >
          <Link href="/" className="hover:text-black">
            Home
          </Link>
          <span>/</span>
          <span className="font-medium text-black">My Account</span>
        </nav>

        <p className="text-black">
          Welcome!{" "}
          <span className="font-medium text-[#DB4444]">
            {profile.firstName} {profile.lastName}
          </span>
        </p>
      </div>

      <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
        {/* Left Sidebar: Manage My Account */}
        <aside className="space-y-6 md:col-span-3">
          <div>
            <h2 className="mb-3 text-sm font-semibold text-black">
              Manage My Account
            </h2>
            <ul className="space-y-2 pl-5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => setActiveTab("profile")}
                  className={`cursor-pointer text-left transition ${
                    activeTab === "profile"
                      ? "font-medium text-[#DB4444]"
                      : "text-black/60 hover:text-black"
                  }`}
                >
                  My Profile
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActiveTab("address")}
                  className={`cursor-pointer text-left transition ${
                    activeTab === "address"
                      ? "font-medium text-[#DB4444]"
                      : "text-black/60 hover:text-black"
                  }`}
                >
                  Address Book
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActiveTab("payment")}
                  className={`cursor-pointer text-left transition ${
                    activeTab === "payment"
                      ? "font-medium text-[#DB4444]"
                      : "text-black/60 hover:text-black"
                  }`}
                >
                  My Payment Options
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="mb-3 text-sm font-semibold text-black">
              My Orders
            </h2>
            <ul className="space-y-2 pl-5 text-sm text-black/60">
              <li>
                <button
                  type="button"
                  onClick={() => setActiveTab("returns")}
                  className={`cursor-pointer text-left transition ${
                    activeTab === "returns"
                      ? "font-medium text-[#DB4444]"
                      : "hover:text-black"
                  }`}
                >
                  My Returns
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActiveTab("cancellations")}
                  className={`cursor-pointer text-left transition ${
                    activeTab === "cancellations"
                      ? "font-medium text-[#DB4444]"
                      : "hover:text-black"
                  }`}
                >
                  My Cancellations
                </button>
              </li>
            </ul>
          </div>

          <div>
            <Link
              href="/wishlist"
              className="block text-sm font-semibold text-black transition hover:text-[#DB4444]"
            >
              My WishList
            </Link>
          </div>
        </aside>

        {/* Right Main Area */}
        <div className="md:col-span-9">
          {activeTab === "profile" ? (
            <div className="rounded bg-white px-6 py-8 shadow-[0_1px_13px_rgba(0,0,0,0.05)] sm:px-14 sm:py-10">
              <h1 className="mb-6 text-xl font-medium text-[#DB4444]">
                Edit Your Profile
              </h1>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* First Name & Last Name */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-10">
                  <div>
                    <label
                      htmlFor="firstName"
                      className="mb-2 block text-sm text-black"
                    >
                      First Name
                    </label>
                    <input
                      id="firstName"
                      name="firstName"
                      type="text"
                      value={profile.firstName}
                      onChange={handleChange}
                      className="h-12 w-full rounded bg-[#F5F5F5] px-4 text-sm text-black outline-none focus:ring-1 focus:ring-black/25"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="lastName"
                      className="mb-2 block text-sm text-black"
                    >
                      Last Name
                    </label>
                    <input
                      id="lastName"
                      name="lastName"
                      type="text"
                      value={profile.lastName}
                      onChange={handleChange}
                      className="h-12 w-full rounded bg-[#F5F5F5] px-4 text-sm text-black outline-none focus:ring-1 focus:ring-black/25"
                    />
                  </div>
                </div>

                {/* Email & Address */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-10">
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm text-black"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={profile.email}
                      onChange={handleChange}
                      className="h-12 w-full rounded bg-[#F5F5F5] px-4 text-sm text-black outline-none focus:ring-1 focus:ring-black/25"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="address"
                      className="mb-2 block text-sm text-black"
                    >
                      Address
                    </label>
                    <input
                      id="address"
                      name="address"
                      type="text"
                      value={profile.address}
                      onChange={handleChange}
                      className="h-12 w-full rounded bg-[#F5F5F5] px-4 text-sm text-black outline-none focus:ring-1 focus:ring-black/25"
                    />
                  </div>
                </div>

                {/* Password Changes */}
                <div className="space-y-4 pt-1">
                  <label className="block text-sm text-black">
                    Password Changes
                  </label>

                  <input
                    name="currentPassword"
                    type="password"
                    placeholder="Current Passwod"
                    value={profile.currentPassword}
                    onChange={handleChange}
                    className="h-12 w-full rounded bg-[#F5F5F5] px-4 text-sm text-black placeholder:text-black/45 outline-none focus:ring-1 focus:ring-black/25"
                  />

                  <input
                    name="newPassword"
                    type="password"
                    placeholder="New Passwod"
                    value={profile.newPassword}
                    onChange={handleChange}
                    className="h-12 w-full rounded bg-[#F5F5F5] px-4 text-sm text-black placeholder:text-black/45 outline-none focus:ring-1 focus:ring-black/25"
                  />

                  <input
                    name="confirmPassword"
                    type="password"
                    placeholder="Confirm New Passwod"
                    value={profile.confirmPassword}
                    onChange={handleChange}
                    className="h-12 w-full rounded bg-[#F5F5F5] px-4 text-sm text-black placeholder:text-black/45 outline-none focus:ring-1 focus:ring-black/25"
                  />
                </div>

                {statusMessage && (
                  <p className="text-sm font-medium text-[#DB4444]">
                    {statusMessage}
                  </p>
                )}

                {/* Actions */}
                <div className="flex items-center justify-end gap-6 pt-2">
                  <button
                    type="button"
                    onClick={handleCancel}
                    className="cursor-pointer text-sm text-black transition hover:text-black/70"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="h-12 cursor-pointer rounded bg-[#DB4444] px-10 text-sm font-medium text-white transition hover:bg-[#c93838]"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <div className="rounded bg-white px-6 py-8 shadow-[0_1px_13px_rgba(0,0,0,0.05)] sm:px-14 sm:py-10">
              <h2 className="text-xl font-medium capitalize text-[#DB4444]">
                {activeTab.replace("-", " ")}
              </h2>
              <p className="mt-3 text-sm text-black/65">
                No items or saved details to display in this section yet.
              </p>
              <button
                type="button"
                onClick={() => setActiveTab("profile")}
                className="mt-6 cursor-pointer rounded bg-black px-6 py-2.5 text-sm font-medium text-white transition hover:bg-black/85"
              >
                Back to My Profile
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}