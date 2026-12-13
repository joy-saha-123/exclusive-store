import Link from "next/link";

export default function BestSelling() {
  return (
    <section className="mx-auto mt-20 max-w-[1202px] px-4">
      <div className="pb-16">
        {/* Label */}
        <div className="flex items-center gap-4">
          <span className="h-10 w-5 rounded bg-[#DB4444]" />
          <span className="font-semibold text-[#DB4444]">This Month</span>
        </div>

        {/* Title + View All */}
        <div className="mt-5 flex items-end justify-between gap-6">
          <h2 className="text-3xl font-semibold tracking-wider sm:text-4xl">
            Best Selling Products
          </h2>

          <Link
            href="/products"
            className="rounded bg-[#DB4444] px-12 py-4 font-medium text-white hover:bg-[#c33a3a]"
          >
            View All
          </Link>
        </div>

        {/* Product cards pore ekhane boshbe */}
      </div>
    </section>
  );
}