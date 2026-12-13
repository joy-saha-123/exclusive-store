import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-[1170px] px-4 py-12">
      <nav
        aria-label="Breadcrumb"
        className="mb-20 flex items-center gap-2 text-sm text-black/50 sm:mb-28"
      >
        <Link href="/" className="hover:text-black">
          Home
        </Link>
        <span>/</span>
        <span className="font-medium text-black">404 Error</span>
      </nav>

      <div className="mx-auto flex max-w-[760px] flex-col items-center pb-16 text-center sm:pb-24">
        <h1 className="text-5xl font-medium tracking-wider text-black sm:text-7xl md:text-[88px] md:leading-[1.15]">
          404 Not Found
        </h1>

        <p className="mt-8 text-sm text-black sm:text-base">
          Your visited page not found. You may go home page.
        </p>

        <Link
          href="/"
          className="mt-12 inline-flex h-12 items-center justify-center rounded bg-[#DB4444] px-10 text-sm font-medium text-white transition hover:bg-[#c93838] sm:h-14 sm:px-12 sm:text-base"
        >
          Back to home page
        </Link>
      </div>
    </section>
  );
}