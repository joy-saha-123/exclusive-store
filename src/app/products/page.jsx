"use client";

import { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useShop } from "@/context/ShopContext";

export const CATEGORIES = [
  { name: "Woman's Fashion", sub: ["Dresses", "Tops", "Shoes", "Bags"] },
  { name: "Men's Fashion", sub: ["Shirts", "Jackets", "Trousers", "Shoes"] },
  { name: "Electronics", sub: ["Monitors", "Keyboards", "Cooling", "SmartWatches"] },
  { name: "Home & Lifestyle", sub: ["Chairs", "Tables", "Decor"] },
  { name: "Medicine", sub: [] },
  { name: "Sports & Outdoor", sub: [] },
  { name: "Baby's & Toys", sub: [] },
  { name: "Groceries & Pets", sub: [] },
  { name: "Health & Beauty", sub: [] },
];

export const COLORS = [
  { name: "Black", dot: "#000000" },
  { name: "Red", dot: "#DB4444" },
  { name: "Blue", dot: "#3B82F6" },
  { name: "Silver", dot: "#9CA3AF" },
  { name: "Green", dot: "#10B981" },
];

const BASE_PRODUCTS = [
  {
    id: 2,
    name: "AK-900 Wired Keyboard",
    price: 960,
    oldPrice: 1160,
    discount: "-35%",
    rating: 4.5,
    reviews: 75,
    category: "Electronics",
    sub: "Keyboards",
    color: "Black",
    image: "/keyboard.png",
  },
  {
    id: 3,
    name: "IPS LCD Gaming Monitor",
    price: 370,
    oldPrice: 400,
    discount: "-30%",
    rating: 5,
    reviews: 99,
    category: "Electronics",
    sub: "Monitors",
    color: "Black",
    image: "/tele.png",
  },
  {
    id: 4,
    name: "RGB Liquid CPU Cooler",
    price: 160,
    oldPrice: 170,
    discount: "-25%",
    rating: 5,
    reviews: 65,
    category: "Electronics",
    sub: "Cooling",
    color: "Blue",
    image: "/air-cooler.png",
  },
];

// ৩ লাইন গ্রিড দেখানোর জন্য ৩ বার রিপিট করা হলো
export const PRODUCTS = Array.from({ length: 3 }, (_, rowIndex) =>
  BASE_PRODUCTS.map((item, colIndex) => ({
    ...item,
    uid: `${rowIndex + 1}-${colIndex + 1}`,
  }))
).flat();

function Stars({ rating }) {
  return (
    <span className="flex text-sm leading-none">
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

function ProductsContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "";
  const initialSub = searchParams.get("sub") || "";
  const searchQuery = (searchParams.get("search") || "").toLowerCase();

  const { addToCart, toggleWishlist, inWishlist } = useShop();

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedSub, setSelectedSub] = useState(initialSub);
  const [selectedColor, setSelectedColor] = useState("");
  const [perPage, setPerPage] = useState(9);
  const [page, setPage] = useState(1);
  const [addedUid, setAddedUid] = useState(null);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((item) => {
      const matchCat = selectedCategory
        ? item.category.toLowerCase() === selectedCategory.toLowerCase()
        : true;
      const matchSub = selectedSub
        ? (item.sub || "").toLowerCase() === selectedSub.toLowerCase()
        : true;
      const matchColor = selectedColor
        ? (item.color || "").toLowerCase() === selectedColor.toLowerCase()
        : true;
      const matchSearch = searchQuery
        ? item.name.toLowerCase().includes(searchQuery) ||
          item.category.toLowerCase().includes(searchQuery)
        : true;
      return matchCat && matchSub && matchColor && matchSearch;
    });
  }, [selectedCategory, selectedSub, selectedColor, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / perPage));
  const currentPage = Math.min(page, totalPages);
  const visibleProducts = filteredProducts.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage
  );

  const handleAdd = (product) => {
    addToCart(product, 1);
    setAddedUid(product.uid);
    setTimeout(() => setAddedUid(null), 1500);
  };

  return (
    <section className="mx-auto max-w-[1170px] px-4 py-10">
      {/* Breadcrumb */}
      <div className="mb-8 flex items-center gap-2 text-sm text-black/60">
        <Link href="/" className="hover:text-black">
          Home
        </Link>
        <span>/</span>
        <span className="text-black">Shop</span>
      </div>

      <div className="flex flex-col gap-8 md:flex-row">
        {/* Left Sidebar: Shop by Category & Shop by Color */}
        <aside className="w-full shrink-0 space-y-8 md:w-[220px]">
          <div>
            <h2 className="mb-4 text-base font-bold text-black">
              Shop by Category
            </h2>
            <ul className="space-y-2.5 text-sm">
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat.name;
                return (
                  <li key={cat.name}>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCategory(active ? "" : cat.name);
                        setSelectedSub("");
                        setPage(1);
                      }}
                      className={`cursor-pointer text-left transition ${
                        active
                          ? "font-semibold text-[#DB4444]"
                          : "text-black hover:text-[#DB4444]"
                      }`}
                    >
                      {cat.name}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-base font-bold text-black">
              Shop by Color
            </h2>
            <ul className="space-y-3 text-sm">
              {COLORS.map((c) => {
                const active = selectedColor === c.name;
                return (
                  <li key={c.name}>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedColor(active ? "" : c.name);
                        setPage(1);
                      }}
                      className={`flex cursor-pointer items-center gap-3 transition ${
                        active
                          ? "font-semibold text-[#DB4444]"
                          : "text-black hover:text-[#DB4444]"
                      }`}
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-black/20"
                        style={{ backgroundColor: c.dot }}
                      />
                      <span>{c.name}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>

        {/* Right Product Grid */}
        <div className="flex-1">
          <div className="mb-6 flex items-center justify-end gap-3 text-sm">
            <label htmlFor="show-count" className="text-black/70">
              Show:
            </label>
            <input
              id="show-count"
              type="number"
              min={1}
              max={20}
              value={perPage}
              onChange={(e) => {
                const val = Number(e.target.value) || 9;
                setPerPage(Math.max(1, val));
                setPage(1);
              }}
              className="w-14 rounded border border-black/20 px-2 py-1 text-center text-sm outline-none"
            />
          </div>

          {visibleProducts.length === 0 ? (
            <div className="flex h-56 flex-col items-center justify-center rounded bg-[#F5F5F5] p-6 text-center">
              <p className="text-sm font-medium text-black">
                এই ফিল্টারে কোনো প্রোডাক্ট পাওয়া যায়নি।
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("");
                  setSelectedSub("");
                  setSelectedColor("");
                  setPage(1);
                }}
                className="mt-4 cursor-pointer rounded bg-[#DB4444] px-5 py-2 text-sm font-medium text-white hover:bg-[#c23636]"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visibleProducts.map((product) => {
                const isWished = inWishlist(product.name);
                return (
                  <div key={product.uid} className="group">
                    <div className="relative flex h-[250px] items-center justify-center overflow-hidden rounded bg-[#F5F5F5] p-6">
                      {product.discount && (
                        <span className="absolute left-3 top-3 rounded bg-[#DB4444] px-3 py-1 text-xs font-medium text-white">
                          {product.discount}
                        </span>
                      )}

                      <div className="absolute right-3 top-3 flex flex-col gap-2">
                        <button
                          type="button"
                          onClick={() => toggleWishlist(product)}
                          aria-label="Add to wishlist"
                          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white text-black shadow-sm"
                        >
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill={isWished ? "#DB4444" : "none"}
                            stroke={isWished ? "#DB4444" : "currentColor"}
                            strokeWidth="1.8"
                          >
                            <path d="M20.8 5.6a5 5 0 0 0-7.1 0L12 7.3l-1.7-1.7a5 5 0 0 0-7.1 7.1l1.7 1.7L12 21.5l7.1-7.1 1.7-1.7a5 5 0 0 0 0-7.1z" />
                          </svg>
                        </button>

                        <Link
                          href={`/products/${product.id}`}
                          aria-label="View product"
                          className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-black shadow-sm"
                        >
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                          >
                            <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
                            <circle cx="12" cy="12" r="3" />
                          </svg>
                        </Link>
                      </div>

                      <Link
                        href={`/products/${product.id}`}
                        className="flex h-full w-full items-center justify-center"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="max-h-40 object-contain"
                        />
                      </Link>

                      <button
                        type="button"
                        onClick={() => handleAdd(product)}
                        className="absolute bottom-0 left-0 right-0 translate-y-full cursor-pointer bg-black py-2.5 text-sm font-medium text-white transition group-hover:translate-y-0"
                      >
                        {addedUid === product.uid ? "Added ✓" : "Add To Cart"}
                      </button>
                    </div>

                    <div className="mt-3 space-y-1.5">
                      <Link href={`/products/${product.id}`}>
                        <h3 className="text-base font-medium text-black hover:text-[#DB4444]">
                          {product.name}
                        </h3>
                      </Link>
                      <div className="flex items-center gap-3 text-sm font-medium">
                        <span className="text-[#DB4444]">${product.price}</span>
                        {product.oldPrice && (
                          <span className="text-black/50 line-through">
                            ${product.oldPrice}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <Stars rating={product.rating} />
                        <span className="text-xs text-black/60">
                          ({product.reviews})
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Pagination */}
          <div className="mt-12 flex items-center justify-center gap-2">
            {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
              (num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setPage(num)}
                  className={`h-9 w-9 cursor-pointer rounded text-sm font-medium transition ${
                    currentPage === num
                      ? "bg-[#DB4444] text-white"
                      : "border border-black/20 text-black hover:bg-gray-100"
                  }`}
                >
                  {num}
                </button>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1170px] px-4 py-10">Loading...</div>
      }
    >
      <ProductsContent />
    </Suspense>
  );
}