import Image from "next/image";
import Link from "next/link";

function Card({
  image,
  alt,
  title,
  description,
  href = "/products",
  className = "",
  bg = "bg-black",
  imgClass = "object-contain",
  sizes = "(max-width: 1024px) 100vw, 570px",
  hoverOnly = true,
}) {
  // Laptop: text shows on hover. Touch screen (phone/tablet): text is always visible.
  const reveal = hoverOnly
    ? "opacity-0 group-hover:opacity-100 [@media(hover:none)]:opacity-100"
    : "opacity-100";

  return (
    <div className={`group relative overflow-hidden rounded ${bg} ${className}`}>
      <Image
        src={image}
        alt={alt}
        fill
        sizes={sizes}
        className={`transition-transform duration-500 group-hover:scale-105 ${imgClass}`}
      />

      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent transition-opacity duration-300 ${reveal}`}
      />

      <div
        className={`relative z-10 flex h-full flex-col justify-end p-4 text-white transition-opacity duration-300 sm:p-6 ${reveal}`}
      >
        {title && (
          <h3 className="text-lg font-semibold tracking-wide sm:text-xl">
            {title}
          </h3>
        )}
        {description && (
          <p className="mt-1.5 max-w-[260px] text-sm text-white/80">
            {description}
          </p>
        )}
        <Link
          href={href}
          className="mt-3 inline-block w-fit border-b border-white/80 pb-0.5 text-sm font-medium text-white transition hover:border-white hover:text-white/80"
        >
          Shop Now
        </Link>
      </div>
    </div>
  );
}

export default function NewArrival() {
  return (
    <section className="mx-auto max-w-[1170px] px-4 py-10 sm:py-16">
      <div className="mb-4 flex items-center gap-4">
        <span className="h-10 w-5 rounded bg-[#DB4444]" />
        <p className="font-semibold text-[#DB4444]">Featured</p>
      </div>
      <h2 className="mb-8 text-2xl font-semibold tracking-wide sm:mb-12 md:text-4xl">
        New Arrival
      </h2>

      <div className="grid gap-4 sm:gap-[30px] lg:grid-cols-2">
        {/* Left: big card */}
        <Card
          image="/ps5.png"
          alt="PlayStation 5"
          title="PlayStation 5"
          description="Black and White version of the PS5 coming out on sale."
          href="/products?category=Electronics"
          className="h-[320px] sm:h-[400px] lg:h-[598px]"
          imgClass="object-contain object-bottom p-6"
          sizes="(max-width: 1024px) 100vw, 570px"
        />

        {/* Right: 1 wide card + 2 small cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-[30px]">
          <Card
            image="/balck-lady.png"
            alt="Women's Collections"
            title="Women’s Collections"
            description="Featured woman collections that give you another vibe."
            href="/products?category=Woman's%20Fashion"
            bg="bg-[#0d0d0d]"
            className="h-[240px] sm:h-[284px] sm:col-span-2"
            imgClass="object-contain object-right pt-4"
            sizes="(max-width: 1024px) 100vw, 570px"
          />
          <Card
            image="/new-speaker.png"
            alt="Speakers"
            title="Speakers"
            description="Amazon wireless speakers"
            href="/products?category=Electronics"
            bg="bg-[#1f1f1f]"
            className="h-[240px] sm:h-[284px]"
            imgClass="object-contain p-6"
            sizes="(max-width: 1024px) 50vw, 270px"
          />
          <Card
            image="/perfume.png"
            alt="Perfume"
            title="Perfume"
            description="GUCCI INTENSE OUD EDP"
            href="/products?category=Health%20%26%20Beauty"
            bg="bg-[#1a1a1a]"
            className="h-[240px] sm:h-[284px]"
            imgClass="object-contain p-6"
            sizes="(max-width: 1024px) 50vw, 270px"
          />
        </div>
      </div>
    </section>
  );
}